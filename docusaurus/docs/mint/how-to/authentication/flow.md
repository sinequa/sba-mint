---
title: Flow
description: How authentication works at bootstrap — modes, detection, sign-in, session handling and error handling.
---

## Overview

Since `@sinequa/atomic` 2.0 the authentication method is a single typed value,
`globalConfig.authMode` (a discriminated union). It is the **source of truth**; the legacy booleans
`useCredentials` / `useSSO` / `useSAML` are now deprecated read-only getters derived from it.

| `authMode.kind` | Meaning |
| --- | --- |
| `credentials` | Username / password form |
| `sso` | Browser/proxy injected authentication (a CSRF token is available) |
| `oauth` | Automatic redirect to an OAuth provider |
| `saml` | Automatic redirect to a SAML provider |
| `bearer` | Server-to-server authentication with a configured bearer token |
| `unknown` | Not yet resolved — try SSO silently, then fall back to credentials |

## Bootstrap sequence

`bootstrapApp()` is the single `APP_INITIALIZER`. It resolves the mode **before** signing in, and only
initializes the authenticated application (stores, routes) once the user is authenticated.

```mermaid
sequenceDiagram
    participant Boot as bootstrapApp (APP_INITIALIZER)
    participant Init as initializeAppConfig
    participant Srv as Backend
    participant Sign as signIn
    participant Login as login

    Boot->>Init: await initializeAppConfig()
    Init->>Srv: GET api/v1/app?preLogin=true
    Srv-->>Init: providers (oauth/saml?)
    Note over Init: detectAuthMode(config, preLogin) → authMode<br/>(+ backendUrl set)
    Boot->>Boot: inject(ApplicationService) — after backendUrl is set
    Boot->>Sign: runInInjectionContext(() => signIn())
    Sign->>Login: login()
    Login->>Srv: existing session? getToken / GET challenge (getCsrfToken)
    alt Session exists
        Srv-->>Login: csrfToken → authenticated
        Login-->>Sign: true
        Sign-->>Boot: true
        Boot->>Boot: ApplicationService.initialize() (fetchApp, principal, usersettings, routes)
    else No session
        alt oauth / saml
            Login->>Srv: POST security.oauth / security.saml → redirect to provider
        else credentials / unknown
            Login-->>Sign: false (authMode resolved to credentials)
            Sign->>Sign: navigate to /login (show the form)
        end
    end
```

:::info Why detection runs before sign-in
`bootstrapApp` `await`s `initializeAppConfig()` first so that `signIn()` reads a fully resolved
`authMode` and `backendUrl` is set before any service/store is constructed. The injection context is
re-entered with `runInInjectionContext` because it does not survive an `await`.
:::

## `login()` resolution

```mermaid
flowchart TD
    A["login(credentials?)"] --> B{Credentials passed?}
    B -- Yes --> C["getJWToken (/security.webtoken) → authenticated"]
    B -- No --> D{authMode.kind}
    D -- credentials --> E["Show the login form"]
    D -- bearer --> F["getJWToken with bearer token"]
    D -- "oauth / saml / sso / unknown" --> G{"Existing session? (getToken / getCsrfToken)"}
    G -- Yes --> H["Authenticated (unknown is recorded as sso)"]
    G -- No --> I{Mode}
    I -- oauth --> J["Redirect to OAuth provider"]
    I -- saml --> K["Redirect to SAML provider"]
    I -- sso --> L["Not authenticated"]
    I -- unknown --> M["authMode = credentials → show the form"]
```

The **session check comes first**: only when there is no active session does `login()` trigger a
provider redirect. This prevents a redirect loop where a re-bootstrap after a successful OAuth/SAML
sign-in would redirect to the provider again.

## Authentication breakdown

1. **Entry point** — `bootstrapApp()` (`@sinequa/atomic-angular`) `await`s `initializeAppConfig()`
   (`@sinequa/atomic`), which resolves `authMode` from the configuration **and the backend pre-login
   response** (the server is authoritative when the app sets no provider) and sets `backendUrl`.
2. **Sign-in** — `signIn()` clears any existing session tokens, then acts on `authMode.kind`:
   `credentials` → navigate to the login form; `sso` → reload (the browser/proxy performs the
   handshake); `oauth` / `saml` / `bearer` / `unknown` → call `login()`.
3. **`login()`** (`src/authentication/session/login.ts`):
   - With credentials → `getJWToken` against `/security.webtoken`, stores the `csrfToken`, user is
     authenticated.
   - Without credentials → checks for an **existing session first** (`getToken()`, then `getCsrfToken()`
     via `/challenge`). If a token is available the user is authenticated. Otherwise it runs the
     mode-specific handshake: `oauth`/`saml` redirect (`/security.oauth` or `/security.saml`),
     `unknown` falls back to `credentials` (the form is shown), `sso` ends unauthenticated.
4. **Application initialization** — only when authenticated, `bootstrapApp` calls
   `ApplicationService.initialize()` (app config, principal, user settings, dynamic routes). When the
   user is **not** authenticated, nothing authenticated is initialized — so no doomed API calls.
5. **Session state** — an `authenticated` custom browser event is dispatched
   (`emitAuthenticatedEvent`) to signal login-status changes.
6. **Logout** — `logout()` clears tokens from storage and calls `deleteWebTokenCookie` when applicable.

## Error handling

- **A fatal (non-401) authentication error stops the bootstrap.** For example, a misconfigured
  provider (`POST security.oauth` → `500 "OAuth provider not found: …"`): `signIn()` navigates to
  `/error` with the reason and returns `false`. Because the app never reaches
  `ApplicationService.initialize()`, **no authenticated calls are fired** (no doomed `usersettings`
  → 401).
- A **401** is recoverable — `signIn()` redirects to the login form so the user can authenticate.
- The **error page** (`ErrorComponent`, used by the `error` route) displays the failure reason passed
  as a `?message=` query param, so a misconfiguration is diagnosable. In mint the application chrome
  (sidebar) is hidden on `/error`.
- The HTTP **error interceptor** refreshes auth on a 401 and retries the request **only when the
  refresh succeeded, and at most once** — so a persistent 401 cannot loop.

## Route protection (`AuthGuard`)

Protected routes use `canActivate: [AuthGuard()]` (see the `routes.ts` example in *Configurations*).
On each activation the guard:

- allows any `/login*` URL through (so the login page is reachable);
- if the user is **not authenticated** and the mode is not `sso`, redirects to `loginPath` with a
  `returnUrl` query param;
- if authenticated, initializes `PrincipalStore` when needed; if that fails — or the principal never
  reaches the `loaded` state — it redirects to the login page;
- in **credentials** mode, if the password is expired on an editable partition, redirects to the
  change-password flow (`/login?mode=changepassword&alert=passwordExpired`).

The login page (`AuthPageComponent`) hosts the sign-in, forgot-password and change-password views.

## HTTP interceptors

:::note Which requests these see
The interceptors serve the **Angular `HttpClient` channel**. The library's stores and services reach the
backend through the `@sinequa/atomic` client instead, which carries its own headers, audit information
and language — so the chain below covers the requests the client never sees: those `@sinequa/agent`,
`@sinequa/assistant` and your own code build with `HttpClient`. Both mechanisms coexist and never handle
the same request. See [The two request channels](./two-request-channels.mdx).
:::

Registered (in order) via `withInterceptors([...])` in `main.ts`:

1. **`bodyInterceptorFn`** — adds the `ui-language` field to non-GET request bodies, read from the
   **active interface language** on every request (and omitted entirely when the application has no
   `TranslocoService`). The client sends the same information from its `uiLanguage` configuration key,
   which `bootstrapApp` keeps in step with the interface.
2. **`authInterceptorFn`** — adds auth headers: `Sinequa-csrf-token` (from `getToken()`),
   `Authorization: Bearer <token>` when a `bearerToken` is configured, and
   `sinequa-override-user` / `sinequa-override-domain` when impersonation is active. It also refreshes
   the CSRF token from the response.
3. **`auditInterceptorFn`** — adds audit metadata to `api/v1` request bodies.
4. **`errorInterceptorFn`** — on **401**, runs `signIn()` and retries the request **only if it
   re-authenticated, and at most once** (an `HttpContextToken` guards against loops); **403** is a
   permanent failure.
5. **`toastInterceptorFn`** — shows toast notifications for error statuses (400/403/500/503) and the
   impersonation "cannot override user" 401.

Each has a counterpart on the client's side of the divide:

| Interceptor | Its equivalent for the client's own requests |
| --- | --- |
| `bodyInterceptorFn` | the `uiLanguage` configuration key |
| `authInterceptorFn` | the client sets the headers itself |
| `auditInterceptorFn` | the `client.api.*` functions add the audit information to their own bodies |
| `errorInterceptorFn` | the `auth.recoverFromUnauthorized` hook, which `bootstrapApp` wires to `signIn()` |
| `toastInterceptorFn` | `provideAtomicNotifications()` |

:::note
`@sinequa/atomic`'s own calls — the authentication handshake (`getCsrfToken`, `requestWebTokenSession`,
the pre-login, OAuth/SAML) **and** every API call issued through the client — use `fetch` directly, not
Angular's `HttpClient`, so they do **not** pass through these interceptors. That is why a failed CSRF
probe never triggers the 401 interceptor.
:::

## Logout

- **`logout()`** clears the stored tokens and, unless impersonating, calls `deleteWebTokenCookie`
  (`/challenge?action=deleteWebTokenCookie`). It returns the server `logoutUrl` when provided, which
  the caller can redirect to — e.g. mint's user menu does `logout().then(redirectUrl => …)`.

## Troubleshooting

| Symptom | Cause | Fix |
| --- | --- | --- |
| Requests to `https://host/undefined/api/v1/...` | A service/store captured `globalConfig.backendUrl` **at construction**, before it was set. | Keep a single `provideAppInitializer(() => bootstrapApp({ createRoutes: true }))` and do **not** eagerly `inject(ApplicationService)` in the factory (it constructs stores before detection). |
| Page reloads in a loop; `security.oauth` called repeatedly; CSRF never called; no 401 | A provider redirect was issued without checking for an existing session first, so every re-bootstrap redirects again. | Consume `@sinequa/atomic` ≥ 2.0, where `login()` checks the session (`getToken`/`getCsrfToken`) **before** any provider redirect. |
| Stuck on `/error` with `OAuth provider not found: …` (500 on `security.oauth`/`security.saml`) | `autoOAuthProvider` / `autoSAMLProvider` names a provider the backend doesn't know. | Fix (or remove) the provider in `setGlobalConfig`. The reason is shown on the error page; the app stops instead of firing further authenticated calls. |
| `NG0203: ... injection context` at bootstrap | Code using `inject()` ran after an `await`. | Capture the injector before the `await` and re-enter via `runInInjectionContext` (already handled inside `bootstrapApp`). |
| A protected request 401s in a loop | An interceptor retried after a still-failing refresh. | `errorInterceptor` retries only when `signIn()` re-authenticated, and at most once. |
| **401** on every `api/v2/agent/*` call, or the assistant's attachment upload fails, while the rest of the application works | The interceptor chain was removed on the grounds that the library goes through the atomic client. Those two packages use Angular's `HttpClient`, which the client does not see. | Keep `authInterceptorFn` and `errorInterceptorFn` registered — see [The two request channels](./two-request-channels.mdx). |
| The agent requests `undefined/api/v2/agent/...` | A client was provided at the application root. It holds a *snapshot* of the configuration, so `initializeConfig()` resolved `backendUrl` on it alone, while the agent reads `globalConfig`. | Leave the root on the default client; use `provideAtomicScope()` for a genuinely separate backend. |
| Login screen spins then lands on `/error` although there is no provider | Legacy ambiguous `useCredentials && useSSO` state read as SSO. | Resolved in 2.0: an `unknown` mode deterministically falls back to `credentials` (the form is shown). |
