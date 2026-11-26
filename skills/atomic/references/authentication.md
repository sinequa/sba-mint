# Authentication

Contents: [Flow](#flow) · [login() semantics](#login-semantics) · [AuthMode](#authmode) · [Boot recipes per mode](#boot-recipes-per-mode) · [Bearer in Node: transports, Authorization, invalid tokens](#bearer-in-node-transports-authorization-header-invalid-tokens) · [Bearer lifetime, renewal and getting a token](#bearer-lifetime-renewal-and-getting-a-token) · [Behind an authenticating reverse proxy](#behind-an-authenticating-reverse-proxy) · [Functions](#functions) · [Events](#events) · [Recovering from a 401](#recovering-from-a-401) · [AuthOptions](#authoptions) · [Storage and session](#storage-and-session) · [Impersonation](#impersonation) · [Password endpoints](#password-endpoints)

## Flow

1. `initializeConfig()` / `initializeAppConfig()`: derives missing `backendUrl`/`app`/`apiPrefix` (browser only; `apiPrefix` = path before `/app/`, only when `backendUrl` is not set either), then reads the pre-login response (GET `api/v1/app?preLogin=true`) and settles `authMode`. It rejects if that request fails. When `authMode` is already `credentials` it makes no request and clears `autoOAuthProvider`, `autoSAMLProvider` and `bearerToken`.
2. `login(credentials?)` (or `client.auth.login`): reuses an existing session, otherwise switches on `authMode.kind`. Explicit credentials bypass mode detection.
3. `logout()` resolves the provider `logoutUrl` (`string | undefined`). It clears the local session, emits `loggedOut`, and deletes the web-token cookie, except while impersonating (`userOverrideActive`), where the cookie is kept and the result is `undefined`. It also resolves `undefined` if the cookie deletion fails. The deletion is `GET api/v1/challenge?action=deleteWebTokenCookie` and `logoutUrl` is read from its answer (plumbing verified with a fake server; what a real server returns is not).

```ts
import { isAuthenticated, login, logout } from "@sinequa/atomic";
if (!isAuthenticated()) await login(); // or login({ username: "alice", password: "..." })
const logoutUrl = await logout(); // navigate to it when defined
```

## login() semantics

| Situation                                             | Result                                                                                                                                                                                                                                                                                                                                                                                                                                    |
| ----------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Explicit `{ username, password }` accepted            | `true`                                                                                                                                                                                                                                                                                                                                                                                                                                    |
| Explicit credentials rejected by the server           | **throws** (`UnauthorizedError`), emits `authenticated: false`                                                                                                                                                                                                                                                                                                                                                                            |
| Credentials object with an empty username or password | `false`                                                                                                                                                                                                                                                                                                                                                                                                                                   |
| A session already exists (any mode but bearer)        | `true`                                                                                                                                                                                                                                                                                                                                                                                                                                    |
| `credentials` mode, no session                        | `false`: render your form, then call `login({ username, password })`                                                                                                                                                                                                                                                                                                                                                                      |
| `oauth` / `saml`, no session                          | POSTs `security.oauth` / `security.saml`, navigates to the returned `redirectUrl` and resolves `false` (the page is usually left). **Throws** `Error` if no provider is configured, or if a redirect was already attempted in this browser session and no session exists (loop guard, see below). With no `window` (Node) it cannot navigate: it only requests the URL (no loop guard is recorded there: a second call requests it again) |
| `sso`, `unknown`                                      | probes the server for ambient authentication (`auth.probeEndpoint`, default `api/v1/principal`, `redirect: "manual"`); success -> `true` and the mode becomes `sso`; failure -> `false`. `unknown` then falls back to mode `credentials` (so the next `login()` is a form)                                                                                                                                                                |
| `bearer`                                              | validates the token; **throws** if no token is configured or the server refuses it; otherwise `true`                                                                                                                                                                                                                                                                                                                                      |

`isAuthenticated()` is synchronous: true when a CSRF token is stored or a token-less session was recorded (ambient SSO issues no client token). It does not ask the server; `hasSession()` does (and never redirects).

## AuthMode

```ts
setGlobalConfig({ authMode: AuthMode.credentials() }); // username/password form
setGlobalConfig({ authMode: AuthMode.sso() }); // browser/proxy-injected auth (IIS Windows auth, reverse proxy, OIDC server-side)
setGlobalConfig({ authMode: AuthMode.oauth("provider") });
setGlobalConfig({ authMode: AuthMode.saml("provider") });
setGlobalConfig({ authMode: AuthMode.bearer(token) }); // Sinequa access token
setGlobalConfig({ authMode: AuthMode.bearer(token, { sessionCookie: false }) }); // headless / Node
setGlobalConfig({ authMode: AuthMode.unknown() }); // default: try SSO, then credentials
```

`globalConfig.authMode?.kind` is `'credentials' | 'sso' | 'oauth' | 'saml' | 'bearer' | 'unknown'`. `AuthMode.oauth/saml` carry their provider; `bearer` carries the token (`bearerToken` / `autoOAuthProvider` / `autoSAMLProvider` keys are legacy fallbacks; `resolveBearerToken`, `resolveOAuthProvider`, `resolveSAMLProvider` read both). When `initializeConfig()` runs with no explicit mode, `detectAuthMode(config, preLogin)` (pure) picks one from the config and the server's declared providers; config-provided providers win. 1.x booleans (`useCredentials`, `useSSO`, `useSAML`) are deprecated read-only getters; writing them through `setGlobalConfig` is translated to `authMode` (never on a client config, which excludes them). Never assign to them directly (getter, no setter).

`isExternalAuthMode(mode?)` is true for `sso`, `oauth`, `saml`, `bearer` (no credentials form): use it to choose between a loader and a form, and to hide change-password UI.

A configured transport (`httpAdapter` or the SPFx client) settles an ambiguous mode as `sso`.

## Boot recipes per mode

Credentials / unknown (browser):

```ts
await client.initializeConfig();
if (!(await client.auth.login()))
  showLoginForm((u, p) => client.auth.login({ username: u, password: p }));
```

OAuth / SAML (the page leaves and comes back; the second boot must **probe**, not redirect again):

```ts
const client = createAtomicClient({ app, backendUrl, authMode: AuthMode.oauth("my-provider") });
await client.initializeConfig();
if (await client.auth.hasSession()) start(); // back from the provider, never redirects
else if (client.auth.isRedirectPending())
  showError("Signed in at the provider but no session reached this app");
else await client.auth.login(); // first visit: navigates away
```

`isRedirectPending()` is a one-shot loop guard (session-storage key `sinequa-auth-redirect-attempt`, set right before the redirect, cleared once a session exists or on `logout()`). If it is true after returning, the provider never produced a session: its callback is probably not authorised for this app, or `/auth/redirect` / `/saml/redirect` are not proxied in dev. A further `login()` then throws instead of redirecting again, so call `hasSession()` / `isRedirectPending()` first as above.

Bearer, browser (default `sessionCookie: true`): `login()` also trades the token for a session cookie through `security.webtoken`. Keep it: iframes (document preview), thumbnails and `/xdownload` links are loaded by the browser and cannot send `Authorization`; without the cookie they fail (the server answers 559/401 while the API calls work). If the server refuses the exchange (e.g. errorCode 6, "method 'webtoken' is not allowed by the access token"), `login()` continues on the header alone: widen the token's allowed JSON methods to get the cookie. A token shipped to a browser is readable by every visitor.

Bearer, Node/job: `AuthMode.bearer(token, { sessionCookie: false })` skips the useless exchange (the complete job is in SKILL.md, "Headless Node job"); `login()` throws when the token is missing or refused. Cookie-session modes do not persist across requests in Node (no cookie jar): see "Behind an authenticating reverse proxy" below.

## Bearer in Node: transports, Authorization header, invalid tokens

Every request the SDK makes goes through the same transport, `login()` and `initializeConfig()` included: the pre-login GET `api/v1/app?app=..&preLogin=true`, the session probe GET `api/v1/principal?action=get`, `security.webtoken`, the CSRF challenge. So an injected `httpAdapter` or `auth.fetch` sees all of them (verified at runtime with a stub, Node 24, SDK 2.11).

| Transport                       | Receives                                                                                                                                 | `Authorization: Bearer` header                                                                                                                        |
| ------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------- |
| none (global `fetch`)           | `fetch(url: string, init)` with `credentials: "include"`, `redirect` (`"manual"` on the probe), `signal`, headers                        | added by the SDK in bearer mode                                                                                                                       |
| `auth.fetch` (a `typeof fetch`) | same as above (`input` is a `string`)                                                                                                    | added by the SDK: the stub can assert it                                                                                                              |
| `httpAdapter`                   | `fetch(url: string, { method: string, headers: Headers, body?: string, signal?: AbortSignal })`: **no** `credentials`, **no** `redirect` | **never added by the SDK** (`createHeaders` skips it when an adapter is configured, because the SPFx client adds its own). The adapter must attach it |

Consequences: a production Node adapter must set the header itself (`const h = new Headers(headers); h.set("Authorization", "Bearer " + token); return fetch(url, { method, headers: h, body, signal })`). A test asserting the header on the wire should use `auth.fetch`, not `httpAdapter`. `url` is always a `string` (absolute when `backendUrl` is set, relative otherwise). `body` is always a JSON string or absent. The adapter must resolve a `Response` or an object with `status`, `headers.get(name)`, `text()`, `json()` (plus `blob()`/`arrayBuffer()` for those response types); `new Response(JSON.stringify(data), { status })` is enough.

Mode resolution with a transport: an explicit `AuthMode.bearer(...)` is never changed (`detectAuthMode` returns an explicit non-`unknown` mode as is). Only an `unknown` mode is ambiguous: with no session it is probed as SSO then falls back to `credentials`, and once a session is confirmed an adapter settles it as `sso` (a plain `fetch` consults the "last sign-in was a form" marker instead). In Node, always set `authMode` explicitly.

Minimal bearer sequence with `sessionCookie: false`: `initializeConfig()` -> pre-login GET (any 2xx JSON, `{}` is enough) -> `login()` -> probe GET `api/v1/principal` (2xx = signed in; no CSRF token is stored, `isAuthenticated()` is true through the token-less flag). With the default `sessionCookie: true`, `login()` first POSTs `security.webtoken`; a body with `csrfToken` ends the sign-in there, any error or a body without it falls through to the probe.

Invalid or expired bearer token (Node, no browser):

- `login()`: the webtoken 401 (if `sessionCookie` is on) is swallowed, then the probe 401 makes `login()` **throw** `Error("The server refused the configured bearer token ...")`, and emits `authenticated: false`. Both 401s emit `requestFailed` and `unauthorized`. `sessionLost` does not fire and `recoverFromUnauthorized` is not called: these requests are flagged `noRecovery`.
- `client.auth.hasSession()` resolves `false` (stored CSRF token, else a challenge request whose failure counts as "no session"). It cannot tell you the token is bad, only that no session exists.
- A later ordinary request answering 401 (token revoked or expired after login): `requestFailed`, `unauthorized`, then, with no hook, `sessionLost` with `reason: "noHook"`, and `UnauthorizedError` rejects. With a hook: it is called once (concurrent 401s share it); `false`/throw -> `sessionLost` `refused`; `true` -> the request is replayed once and a second 401 gives `sessionLost` `replayUnauthorized`.
- **A recovery hook cannot swap a bearer token.** The replay reuses the original request headers and only refreshes `Sinequa-csrf-token`, so a token you set with `client.configure({ authMode: AuthMode.bearer(fresh) })` inside the hook is not used by that replay (verified against a local fake server on 2026-10-28: the hook renewed, the replay still carried the old bearer): it fails again with `replayUnauthorized`. For token rotation catch `UnauthorizedError`, call `client.configure({ authMode: AuthMode.bearer(fresh, { sessionCookie: false }) })` and re-issue the call yourself. With an `httpAdapter` the adapter owns the header, so rotate the token it reads.

## Bearer lifetime, renewal and getting a token

- **The header needs no sign-in.** With `AuthMode.bearer(token)` (or the legacy `bearerToken` key) configured, `createHeaders` puts `Authorization: Bearer <token>` on every request, with or without `initializeConfig()` or `login()` (verified at runtime on a free function with a stubbed global `fetch`). `login()` only validates the token and, unless `sessionCookie: false`, exchanges it for a session cookie. `initializeConfig()` is only needed for the pre-login data (not available to restricted tokens, see below).
- **The SDK never renews the configured bearer token.** The `sinequa-jwt-refresh` response header is stored by `handleResponse` in the **CSRF slot** (`getToken()`, `Sinequa-csrf-token` request header; `tokenRefreshed` event): it is not put into `Authorization`. Two real projects instead treat that header as a new JWT and replay it through an `auth.fetch` wrapper. verified live (read-only) against a Sinequa demo backend on 2026-10-28: every authenticated response carried `sinequa-jwt-refresh` (a three-segment JWT of about 255 characters, a different value on each response, absent on a 401); sent back as `Authorization: Bearer` it was accepted (200) and the SDK stored it in the CSRF slot (`tokenRefreshed`). That is one deployment behind a dev proxy: keep the explicit renewal below as the portable path.
- **Renewal** (SDK side verified; server side verified live (read-only) against a Sinequa demo backend on 2026-10-28: `POST api/v1/security.webtoken` with `{ action: "get", tokenInCookie: false }` and the bearer answered `{ webToken: "<jwt>", methodresult: "ok" }` (the JWT field is `webToken`, no `csrfToken`), the new JWT was accepted as `Authorization: Bearer` by `login()` and by a search, the previous JWT stayed accepted after renewal (no rotation), and the recipe below worked unchanged without `noAutoAuthentication`. The lifetime is still not verified: the dev proxy's own token did expire during a long session). What the SDK guarantees: `client.configure({ authMode: AuthMode.bearer(fresh, { sessionCookie: false }) })` is read when the **next** request builds its headers (verified end to end with a stub: the retry carried the new `Authorization`). What it does not do: it never renews for you, and a `recoverFromUnauthorized` hook cannot swap the token (the replay reuses the old headers). So renew yourself, either on a timer or on `UnauthorizedError`:

```ts
import { AuthMode, UnauthorizedError, type AtomicClient, type Query } from "@sinequa/atomic";

// The field that holds the JWT is not stable in what real projects saw: take the first string with 3 dot-separated segments.
function findJwt(v: unknown): string | undefined {
  if (typeof v === "string") return /^[\w-]+\.[\w-]+\.[\w-]+$/.test(v) ? v : undefined;
  if (v && typeof v === "object")
    for (const x of Object.values(v)) {
      const r = findJwt(x);
      if (r) return r;
    }
  return undefined;
}

export async function renewBearer(client: AtomicClient, signal?: AbortSignal): Promise<void> {
  const body = await client.http.post<unknown>(
    "api/v1/security.webtoken",
    { action: "get", tokenInCookie: false },
    { noRecovery: true, signal }, // see below
  );
  const jwt = findJwt(body);
  if (!jwt) throw new Error("no JWT in the renewal answer"); // never put the token in the message or the logs
  client.configure({ authMode: AuthMode.bearer(jwt, { sessionCookie: false }) });
  // validate before trusting it: await client.api.query.search({ name: "<known-query>", isFirstPage: true })
  // and keep the old mode to roll back if that throws
}

// On demand: renew once and retry once
export async function withRenewal<T>(client: AtomicClient, call: () => Promise<T>): Promise<T> {
  try {
    return await call();
  } catch (e) {
    if (!(e instanceof UnauthorizedError)) throw e;
    await renewBearer(client);
    return call();
  }
}

// Scheduled: a setTimeout chain, unref'd so it never keeps the process alive, cancellable, no overlapping ticks
export function scheduleRenewal(
  client: AtomicClient,
  everyMs: number,
  onError: (e: unknown) => void,
): () => void {
  const stop = new AbortController();
  let timer: ReturnType<typeof setTimeout> | undefined;
  const arm = () => {
    if (!stop.signal.aborted) {
      timer = setTimeout(tick, everyMs);
      (timer as { unref?: () => void }).unref?.();
    }
  };
  const tick = async () => {
    try {
      await renewBearer(client, stop.signal);
    } catch (e) {
      if (!stop.signal.aborted) onError(e);
    }
    arm();
  };
  arm();
  return () => {
    stop.abort();
    clearTimeout(timer);
  }; // call on shutdown
}
```

Verified with a stub fetch and a local fake HTTP server (Node 24, 2026-10-28): the timer ticks, a failing renewal reaches `onError` and the chain keeps ticking, after `stop()` no further renewal request is sent; the snippet type-checks with or without `@types/node`. Choose `everyMs` below the JWT lifetime (30 minutes was observed behind a proxy); renewing needs a bearer that is still valid.
**`{ noRecovery: true }` is legitimate and advisable on the renewal call.** It is a request that is part of keeping the session alive: without the flag, a 401 on it would enter the recovery path (call your `recoverFromUnauthorized` hook if any; with a hook that itself renews, the nested 401 would wait on the recovery already in flight, i.e. on itself) and would emit `sessionLost`. With the flag, its 401 simply rejects as `UnauthorizedError`. Note that the failing ordinary call (the one that triggered `withRenewal`) still emits `requestFailed`, `unauthorized` and `sessionLost` with reason `noHook` even though you recover by hand: do not drive a "session expired" screen from `sessionLost` in a bearer job that renews. The SDK's own bearer exchange passes `noAutoAuthentication: false`; whether the renewal call needs it is not verified.

- **Restricted access token** (search and preview only, observed): it may not read `api/v1/app` or `api/v1/principal`, so `initializeConfig()` / `app.get()` / `login()` probes can fail. Set the query web service name yourself and skip them; a 401 is an `UnauthorizedError` (`error.status === 401`). Validate a token with a cheap real call such as `fetchQuery({ name: "<known-query>", isFirstPage: true })` before storing it. Never log or persist the token in clear text.
- **Getting a token without a browser inside your process** (both observed in real projects, not verified against a server):
  1. Loopback login (RFC 8252): start a local HTTP listener, `await client.http.post("api/v1/security.oauth", { action: "getcode", provider, tokenInCookie: true, originalUrl: "http://127.0.0.1:<port>/callback" })` (the SDK's own OAuth redirect posts the same `action`/`provider`/`tokenInCookie`/`originalUrl`; `security.saml` uses `action: "getresponse"`), open the returned `redirectUrl` in the user's browser, and on the callback page request the challenge (`api/v1/challenge?action=getCsrfToken`) then `security.webtoken` with `{ action: "get", tokenInCookie: false }`.
  2. Driven browser (Playwright): persistent profile, headless first and a visible window only if interactive sign-in is required; run the exchange **inside the page** so its cookies apply; HttpOnly cookies can be read through the DevTools protocol.

## Behind an authenticating reverse proxy

Observed in a real project (an OIDC proxy in front of Sinequa), not verified against a server: no API answers without the proxy's HttpOnly session cookie, there is no pre-login (so `initializeConfig()` rejects), and failures are HTML or IdP redirects, not necessarily `UnauthorizedError` (a `200` HTML page rejected with a raw `SyntaxError` on <= 2.11.1; fixed after 2.11.1, confirm the exact version at release: an `ApiError` with status 200, a message naming the endpoint and content-type, `cause` = the `SyntaxError`). Live check (2026-10-28), a bearer-authenticated backend behind a dev proxy: a request with an invalid or expired token and `Accept: application/json` (the SDK always sends it) got HTTP 401 with a JSON envelope `{ methodresult: "error", errorCode, errorCodeText, errorMessage }` (PascalCase keys unless `Sinequa-Force-Camel-Case: true`, which the SDK sends) and a `WWW-Authenticate: Bearer` header; an expired token gave `errorCode` 6, `errorCodeText` "login", message "token has expired"; the same request without an `Accept` header got an empty `302` to the identity provider (text/plain). Through the SDK an invalid bearer gave `UnauthorizedError` (401) with `requestFailed`, `unauthorized`, `sessionLost` (`noHook`), and `login()` threw the "refused the configured bearer token" error. Such a deployment needs the bearer **and** the proxy cookie on every request; the proxy cookie expires separately from the JWT. In Node, inject both with `auth.fetch` (it receives **every** API call, including the login ones, so it is the single place to add per-request headers/cookies; use `AsyncLocalStorage` to carry a per-caller identity through one shared client) and set `auth.credentials: "omit"` so the runtime does not interfere:

```ts
import { AsyncLocalStorage } from "node:async_hooks";
const identity = new AsyncLocalStorage<{ cookie: string }>();
const client = createAtomicClient({
  app,
  backendUrl,
  authMode: AuthMode.bearer(token, { sessionCookie: false }),
  auth: {
    credentials: "omit",
    fetch: (input, init) => {
      const headers = new Headers(init?.headers);
      const id = identity.getStore();
      if (id) headers.set("Cookie", id.cookie); // Node's fetch accepts a manual Cookie header (observed)
      return globalThis.fetch(input, { ...init, headers });
    },
  },
});
await identity.run({ cookie: proxyCookie }, () => client.api.query.search(query));
```

The per-caller `Cookie` injection above was run against a local fake server (2026-10-28): each call carried its caller's cookie plus the bearer. Cookie-session modes (credentials, OAuth/SAML result) in Node: a real project works around the missing cookie jar by keeping the jar by hand and injecting the `Cookie` and `sinequa-csrf-token` headers through `auth.fetch` (observed, not verified against a server). Expiry of the proxy cookie shows up as an HTML/redirect answer: treat a non-JSON answer as "re-authenticate at the proxy".

## Functions

`isAuthenticated()`, `hasSession()` (stored token, else CSRF probe; never redirects), `login`, `logout`, `clearSessionTokens()` (local only, emits `authenticated: false`), `detectAuthMode(config, preLogin?)` (pure), `getToken` / `setToken` (the CSRF token, not the access token), `getCsrfToken()` (`null` on a token-less 200), `requestWebTokenSession(credentials?)` (POST `security.webtoken`; returns the CSRF token, the JWT stays in an HTTP-only cookie; omit credentials to use the configured bearer token; deprecated alias `getJWToken`), `deleteWebTokenCookie()`, `tryAutoAuthentication()` (never throws), `isRedirectPending()`, `tryOAuthAuthentication` / `trySAMLAuthentication`, `emitAuthenticatedEvent(bool)` (dispatches a DOM `authenticated` CustomEvent on `document`, bubbling to `window`: needs a DOM).

## Events

`onAuthEvent(name, handler)` (default client) or `client.auth.on(name, handler)` returns an unsubscribe function: keep and call it when the subscriber goes away (a remounting component otherwise stacks handlers). Handler exceptions are swallowed.

| Event            | Payload                       | Fires when                                                                                                                                                                                                                                             |
| ---------------- | ----------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| `authenticated`  | `{ authenticated }`           | a sign-in completes or fails, or the local session is cleared                                                                                                                                                                                          |
| `unauthorized`   | `{ endpoint, error }`         | a request got 401, before any recovery                                                                                                                                                                                                                 |
| `sessionLost`    | `{ endpoint, error, reason }` | a 401 reached the caller (`reason`: `noHook` / `refused` / `replayUnauthorized`); once per lost session; never for `noRecovery` requests, requests behind a deliberate `logout()`, or aborted requests; re-armed when the session is shown alive again |
| `requestFailed`  | `{ endpoint, status, error }` | a response with an error status was received, 401 included. **Not** for timeouts, aborts or network errors (those reject without a response)                                                                                                           |
| `tokenRefreshed` | `{ token }`                   | the token changed (`sinequa-jwt-refresh` response header, only when it differs from the current CSRF token or bearer)                                                                                                                                  |
| `loggedOut`      | `{}`                          | `logout()` finished local cleanup                                                                                                                                                                                                                      |

## Recovering from a 401

```ts
client.configure({
  auth: {
    ...client.config.auth, // configure() replaces nested objects wholesale
    recoverFromUnauthorized: async ({ endpoint, error }) => client.auth.hasSession(),
  },
});
```

The hook re-establishes the session and returns `true`; the failed request is then replayed **once**, with the same headers except a refreshed CSRF token (a changed bearer token is not picked up by the replay: see "Bearer in Node"). Guarantees: concurrent 401s share one hook call; a hook that throws or rejects counts as `false`; with no hook the 401 surfaces as `UnauthorizedError` and `sessionLost` fires with `noHook`. Requests flagged `noRecovery` (sign-in, session probes, logout, audit) never trigger it: **any probe request you write that is part of establishing a session must pass `{ noRecovery: true }`**, or the recovery waits on itself. After a deliberate `logout()` no recovery is attempted until the next successful sign-in. Use `sessionLost` (not `unauthorized`) to show "session expired". To react in the UI, the hook can show a login form and resolve when it succeeds.

## AuthOptions

`timeoutMs` (10 000 ms; applies to authentication requests only, not to API calls), `probeEndpoint` (`"api/v1/principal"`), `storage: { session?, local? }` (`TokenStorage`: `get/set/remove`), `logger` (`AtomicLogger`), `fetch` (bind it: `globalThis.fetch.bind(globalThis)`), `credentials` (fetch credentials mode, default `"include"`, which carries the session cookie cross-origin), `recoverFromUnauthorized`.

## Storage and session

The CSRF token lives in sessionStorage (key `sinequa-credentials`, per tab: a new tab has the cookie but no token until `hasSession()`/`login()` fetches one); the token-less authenticated flag in sessionStorage (`sinequa-authenticated`); the "last sign-in was a credentials form" marker in localStorage (`sinequa-last-auth-mode`, per origin: it disambiguates `unknown`); the redirect guard in sessionStorage. All are prefixed by the client's `storagePrefix`. Without `window` (Node, SSR, workers) an in-memory fallback is used; `auth.storage` replaces it everywhere.

## Impersonation

`userOverride: { username, domain }` + `userOverrideActive: true` (both required; the headers `sinequa-override-user` / `-domain` are only sent when active, and the server must grant the right). `login({ username, password })` switches the override off for the exchange and restores it afterwards. A refused override throws `UnauthorizedError` with a message ending "User override failed." (or the server's own message) through a dedicated branch; in 2.11 it emits `requestFailed` and `unauthorized` like any 401 (older versions emitted neither). Catch it at the call site and read the message. Stopping impersonation is `userOverrideActive: false`, not `logout()`. Writes (labels, settings, profile) made under an override are attributed to the impersonated user.

## Password endpoints

`fetchChangePassword(newPassword, currentPassword?)` and `fetchSendPasswordResetEmail(userName, changePasswordRedirectUrl?)` do not apply to `sso` / `oauth` / `saml` deployments (check `isExternalAuthMode`). Outside a browser the reset-email call needs `changePasswordRedirectUrl`. Read the `success` / `message` fields of the response instead of assuming a resolved promise means success, and show the same message whether or not the account exists.
