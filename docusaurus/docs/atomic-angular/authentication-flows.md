---
title: Authentication flows
---

This page describes how `@sinequa/atomic-angular` **orchestrates** authentication: how the pieces fit
together and how every flow is handled. It is the Angular-side companion to the core state machine
documented in `@sinequa/atomic` → *Authentication flows* (detection, `login()` resolution, the
OAuth/SAML redirect loop guard, error envelopes).

## The pieces

| Piece | Role |
|---|---|
| [`bootstrapApp`](./utils/bootstrap-app.md) | `APP_INITIALIZER` — resolves config, signs in, initializes the app |
| `signIn()` (util) | Acts on `globalConfig.authMode` to start the right flow |
| [`AuthGuard`](./guards/auth.md) | Protects routes; handles unauthenticated + expired-password |
| `AuthPageComponent` | Hosts the `signin` / `changepassword` / `forgotpassword` / `signedout` views |
| `SignInComponent` | Credentials form **or** loader (external auth) |
| `SignedOutComponent` | Post-logout confirmation shown on `/logout` (no auto re-auth) |
| [`errorInterceptorFn`](./interceptors/error.md) | Retries a 401 once after re-auth |
| `ErrorComponent` | Shows a fatal error reason (`?message`) |
| `OverrideUserDialogComponent` | Admin impersonation (user override) |

## Required routes

```ts
import { AuthGuard, AuthPageComponent, ErrorComponent } from '@sinequa/atomic-angular';

export const routes: Routes = [
  { path: 'login',  component: AuthPageComponent },   // ⚠️ not SignInComponent directly
  { path: 'logout', component: AuthPageComponent },
  { path: 'error',  component: ErrorComponent },
  // ...protected routes use canActivate: [AuthGuard()]
];
```

:::warning
Route `/login` and `/logout` to **`AuthPageComponent`**, not `SignInComponent`. `AuthPageComponent`
switches between the sign-in, change-password, forgot-password and signed-out views (from the route
path and the `mode` query param); in particular `/logout` renders the signed-out confirmation, not the
sign-in form. `SignInComponent` alone only renders the credentials form and ignores this.
:::

## Bootstrap sequence

```mermaid
sequenceDiagram
    participant Main as APP_INITIALIZER
    participant Boot as bootstrapApp
    participant Init as initializeAppConfig (atomic)
    participant Sign as signIn (util)
    participant Login as login (atomic)
    participant App as ApplicationService

    Main->>Boot: provideAppInitializer(() => bootstrapApp())
    Boot->>Init: await initializeAppConfig()
    Init-->>Boot: authMode + backendUrl (or throws → /error)
    Boot->>App: inject (after backendUrl is set)
    Boot->>Sign: signIn()
    Sign->>Login: login()  (per authMode)
    Login-->>Sign: authenticated?
    alt authenticated
        Boot->>App: await initialize(createRoutes)  (→ /error on failure)
        App-->>Boot: stores + routes ready → true
    else not authenticated
        Note over Sign: navigates to /login (credentials) or reloads (sso)
        Boot-->>Main: false
    end
```

## `signIn()` per mode

`signIn()` reads `globalConfig.authMode` and acts:

| `authMode.kind` | `signIn()` does |
|---|---|
| `credentials` | navigate to `loginPath` (show the form) → `false` |
| `sso` | `window.location.reload()` so the proxy/browser performs the handshake → `false` |
| `oauth` / `saml` | delegate to `login()`, which redirects to the provider |
| `bearer` / `unknown` | delegate to `login()` (session-first; `unknown` first probes **server-side auto-authentication** — e.g. OIDC, recorded as `sso` on success — then resolves to credentials on failure) |

On a recoverable **401** it routes to `loginPath`; on a **fatal (non-401)** error it routes to
`/error` with the reason and returns `false` (so the app never fires further doomed authenticated
calls).

## Credentials + change-password

```mermaid
flowchart TD
    Form[SignInComponent: submit credentials] --> L[login username/password]
    L -->|ok| InitC[initialize] -->|ok| Go[navigate returnUrl]
    InitC -->|fail| Err[navigate /error ?message]
    L -->|401 'password expired'| CP[navigate /login?mode=changepassword]
    L -->|other error| Toast[notify error]
    Guard[AuthGuard: authenticated but password expired] --> CP
    CP --> View[AuthPageComponent shows change-password]
```

The change-password view is reached **either** from a failed credentials login (`401 password
expired`) **or** from the `AuthGuard` (already authenticated but the editable password is expired).
Both navigate to `/login?mode=changepassword`, which only renders correctly because `/login` is an
`AuthPageComponent`.

## Token expiry & 401 re-authentication

Sessions use a **sliding refresh** (handled in `@sinequa/atomic`): every response carrying a
`sinequa-jwt-refresh` header re-stores the token, so an **active** user never expires mid-use. Expiry
only happens after idle time (or server-side revocation).

When a token has expired, the next API call returns **401**. `errorInterceptorFn` catches it and calls
`signIn()` to re-authenticate, then retries the original request **at most once** (the `AUTH_RETRIED`
context guard prevents an infinite loop; if `signIn()` does not authenticate, the 401 is propagated
rather than retried).

For a user auto-authenticated server-side (OIDC, resolved to `sso`), the recovery is **silent**:

```mermaid
sequenceDiagram
    participant App
    participant EI as errorInterceptorFn
    participant Sign as signIn
    participant Boot as bootstrapApp
    participant Login as login (atomic)
    App->>EI: API call → 401 (token expired)
    EI->>Sign: signIn() (AUTH_RETRIED guard)
    Note over Sign: authMode = sso → window.location.reload()
    Sign-->>Boot: (page reloads) initializeAppConfig → unknown
    Boot->>Login: login() → unknown branch
    Login->>Login: tryAutoAuthentication() (OIDC)
    alt IdP session still valid
        Login-->>Boot: 200 → sso → authenticated (silent)
    else IdP session expired
        Login-->>Boot: credentials → login form shown
    end
```

There is **no reload loop**: after a cold reload `authMode` starts as `unknown` (not `sso`), so the
`sso → reload` branch is not re-entered; the `unknown` branch either re-authenticates via the OIDC
probe or deterministically shows the credentials form.

## User override (impersonation)

```mermaid
flowchart TD
    Open[OverrideUserDialog: enter user/domain] --> Set[setGlobalConfig userOverrideActive + userOverride]
    Set --> Init[ApplicationService.initialize]
    Init -->|ok| Welcome[notify success — UI now shows impersonated user]
    Init -->|fail| Reset[reset override + notify error]
```

Impersonation is **header-driven**: while `userOverrideActive` is set, the auth interceptor adds
`sinequa-override-user`/`-domain` to every request. The dialog therefore **re-initializes directly**
(it does **not** call `login()`, which is a no-op in credentials mode) — re-fetching the stores as the
impersonated user. Clearing the override (empty user/domain) and re-initializing returns to the admin.

## Logout

`UserMenu` → `handleLogout()` calls `logout()` (clears the local token via `deleteWebTokenCookie`).
The challenge response may carry a `logoutUrl` — the **provider end-session endpoint** for OAuth/SAML:

- **`logoutUrl` present** → `window.location.href = logoutUrl` ends the IdP session, so the next
  handshake doesn't silently re-authenticate.
- **no `logoutUrl`** (credentials, and ambient `sso`/`oidc`) → navigate to `/logout`.

`/logout` renders the **`signedout`** view, **not** the sign-in form. This matters for the external
modes (`sso`/`oauth`/`saml`): `SignInComponent` auto-initiates the handshake when `authMode` is
external, so rendering it on `/logout` would immediately re-authenticate the user (a spinner that
loops back in). `SignedOutComponent` instead shows a "signed out" confirmation with a single explicit
*Sign in* action that routes to `loginPath` (which then drives the normal sign-in handshake).

```mermaid
flowchart TD
    LO[UserMenu handleLogout → logout] --> Q{logoutUrl?}
    Q -- yes (oauth/saml) --> Prov[location.href = logoutUrl → IdP end-session]
    Q -- no --> Nav[navigate /logout]
    Nav --> SO[AuthPageComponent: routeConfig.path = 'logout' → signedout view]
    SO --> Btn[Sign in → loginPath → normal handshake]
```

> `AuthPageComponent` selects the view from `routeConfig.path` (`logout` → `signedout`) and from the
> `mode` query param (`changepassword` / `forgotpassword`), defaulting to `signin`.

## Fatal errors → the error page

When authentication succeeds but the app cannot initialize, the user is sent to `/error` with a
human-readable reason instead of a blank app:

- a bad app name returns a **500** `app not found: '<app>'` from `fetchApp` / `initializeAppConfig`
  (the message is preserved by `@sinequa/atomic`'s response handler);
- `bootstrapApp` (pre-login and post-sign-in) and the credentials login flow navigate to
  `/error?message=<reason>`;
- `ErrorComponent` reads the `message` query param and displays it.

## See also

- [`bootstrapApp`](./utils/bootstrap-app.md), [`AuthGuard`](./guards/auth.md),
  [`errorInterceptorFn`](./interceptors/error.md).
- `@sinequa/atomic` → *Authentication flows* and *AuthMode* for the core detection, `login()`
  resolution, the **OIDC / server-side auto-authentication** probe, **token-expiry re-authentication**,
  the OAuth/SAML redirect loop guard, and error envelopes.
