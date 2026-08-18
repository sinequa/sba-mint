---
title: "Authentication mode — `AuthMode` (2.0)"
---

# Authentication mode — `AuthMode` (2.0)

## Why this exists

Before 2.0, the authentication method was encoded with **overlapping booleans** on the mutable
`globalConfig` singleton: `useCredentials`, `useSSO`, `useSAML` (plus the provider/token inputs
`autoOAuthProvider`, `autoSAMLProvider`, `bearerToken`).

The combination `useCredentials === true && useSSO === true` smuggled a **third, implicit meaning**
— *"unknown: try SSO, then fall back to credentials"* — into a two-boolean space. Every consumer
interpreted that ambiguous state differently (`signIn`, `AuthGuard`, the sign-in screen), which led
to bugs such as the login screen spinning and redirecting to `/error` instead of showing the
credentials form. The SSO-resolution branch in `login()` was also **dead code**: SSO was in reality
only ever "detected" by `getCsrfToken()` succeeding.

## The model

`globalConfig.authMode` is now the **single source of truth**, a discriminated union:

```ts
type AuthMode =
  | { kind: "credentials" }              // username/password form
  | { kind: "sso" }                      // browser/proxy injected auth (CSRF token present)
  | { kind: "oauth"; provider: string }  // auto OAuth redirect
  | { kind: "saml"; provider: string }   // auto SAML redirect
  | { kind: "bearer"; token: string }    // server-to-server bearer token
  | { kind: "unknown" };                 // "try SSO, then fall back to credentials"
```

Constructors: `AuthMode.credentials()`, `AuthMode.sso()`, `AuthMode.oauth(p)`, `AuthMode.saml(p)`,
`AuthMode.bearer(t)`, `AuthMode.unknown()`.

### Detection (server authority preserved)

`detectAuthMode(config, preLogin?)` (in `authentication/session/detect-auth-mode.ts`) is a **pure**
function — no I/O, no mutation. `initializeAppConfig()` still calls `fetchAppPreLogin()` and feeds the
server response in. Precedence:

```
credentials preset > bearer token > OAuth provider > SAML provider > unknown
```

For OAuth/SAML the **config provider takes precedence, the server provider is the fallback**
(`config.autoOAuthProvider || preLogin?.autoOAuthProvider`), exactly as before — so when the
environment defines no provider (the common case), the backend remains authoritative. When neither
side declares a provider, the mode is `unknown`. OAuth wins over SAML when both are present (runtime
parity).

### Resolution in `login()`

`login()` acts on the resolved mode. With explicit credentials it authenticates directly; `credentials`
mode shows the form; `bearer` opens a session cookie from the configured token, or validates it (see
below). For `oauth` / `saml` / `sso` / `unknown` it
**checks for an existing session FIRST** — an existing token, or a successful `getCsrfToken()` (which
also covers proxy/browser SSO) ⇒ authenticated — and only runs the mode handshake when there is **no**
session:

- `oauth` / `saml` → redirect to the provider;
- `sso` → not authenticated (the CSRF probe already failed);
- `unknown` → probe for server-side auto-authentication ([`tryAutoAuthentication`](./tryAutoAuthentication.md),
  e.g. OIDC) — a `200` is recorded as `sso` — then, failing that, set `authMode = credentials` so the
  login form is shown (deterministic fallback, no UI-side timeout); a successful CSRF probe is also
  recorded as `sso`.

Checking the session **before** any provider redirect is essential: otherwise a re-bootstrap after a
successful OAuth/SAML sign-in would redirect to the provider again → reload loop (the original dead
`fetchPrincipal` branch never did this; the symptom was caught and fixed — see the post-mortem in
`@sinequa/atomic-angular`).

### The `bearer` mode

The token **is** the credential. `createHeaders` attaches it as `Authorization: Bearer <token>` to
every request, so the server authenticates each one on its own. There is consequently no session to
look for: `login()` never probes for one, and a stored token never short-circuits it.

What it does do is try to open a **session cookie**, by exchanging the token through
`security.webtoken` with `tokenInCookie` — exactly as the credentials, OAuth and SAML flows do. That
cookie is not for this library, which already authenticates itself; it is for the **browser**, and it
is the only thing that lets the browser authenticate what *it* loads on its own:

| Loaded by | Carries `Authorization`? | Needs the cookie? |
| --- | --- | --- |
| this library, or your own `fetch` | yes | no |
| `<iframe src>` document preview **and its sub-resources** | no | **yes** |
| `<img src>` thumbnail, `/xdownload` link | no | **yes** |

Measured on a live backend: the `documentCachedContentUrl` of `api/v1/preview` answers `200` with the
header and `559` ("not authenticated") without it — and so do the `file_files/*.css` and images that
preview HTML references, which the browser fetches by itself. A preview is therefore blank without a
session cookie, however well the application itself is authenticated.

**A refused exchange is not a failure.** An access token whitelists the JSON methods it may call, and
`webtoken` — the login method an access token *replaces* — is often not among them; it then answers
`errorCode 6 / "The JSON method 'webtoken' is not allowed by the access token '…'"`. That is a
supported configuration, so the sign-in **falls back to the header alone**: the token is validated
against a protected endpoint ([`tryAutoAuthentication`](./tryAutoAuthentication.md)) and the
authenticated state is recorded explicitly, the same way token-less ambient SSO does — no client token
exists on that path, so `isAuthenticated()` cannot rely on a stored CSRF token. Treating the refusal as
fatal is what took down every bearer bootstrap; the exchange is logged at `debug`, and the fallback at
`info` with what it costs.

To get previews working in `bearer` mode, allow the `webtoken` JSON method **on the access token
itself** (its own rules, not the WebApp's global list — that is what the error message names), and
publish the configuration.

Opt out when there is no browser to serve:

```ts
// A headless, server-to-server consumer: the roundtrip buys nothing, so skip it.
setGlobalConfig({ authMode: AuthMode.bearer(token, { sessionCookie: false }) });
```

Two more things worth knowing:

- **The probe endpoint must be allowed** on the fallback path. It hits `api/v1/principal` by default;
  if your token's rules exclude it, point `auth.probeEndpoint` at a method they do allow.
- **A refused or missing token throws** rather than reporting a failed sign-in: bearer has no fallback
  screen — a password form for an authentication that has no password is a dead end — so it surfaces as
  the configuration error it is.

## Backward compatibility

`useCredentials` / `useSSO` / `useSAML` are kept as **`@deprecated` read-only getters** derived from
`authMode`:

| `authMode.kind` | `useCredentials` | `useSSO` | `useSAML` |
| --- | --- | --- | --- |
| `credentials` | `true` | `false` | `false` |
| `sso` | `false` | `true` | `false` |
| `saml` | `false` | `false` | `true` |
| `unknown` | `true` | `true` | `false` |
| `oauth` / `bearer` | `false` | `false` | `false` |

`setGlobalConfig` also accepts **legacy boolean writes** and translates them into an `authMode`
(`useCredentials && useSSO → unknown`, etc.). An explicit `authMode` in the same call always wins.
Existing reads and writes therefore keep working unchanged; new code should read `authMode.kind`.

> The getters are non-enumerable accessors defined on the instance, so `Object.assign` of other keys
> never clobbers them and `{ ...globalConfig }` does not copy them. Direct assignment
> (`globalConfig.useCredentials = …`) throws — always go through `setGlobalConfig`.

## Migration notes for consumers

- Prefer `globalConfig.authMode.kind` over the deprecated booleans.
- Provider/token inputs (`autoOAuthProvider`, `autoSAMLProvider`, `bearerToken`) and impersonation
  (`userOverride` / `userOverrideActive`) are unchanged.
- `login(credentials?)`, `logout`, `clearSessionTokens`, `isAuthenticated`, `initializeAppConfig`
  (+ deprecated `appInitializerFn` alias) keep their signatures.

## See also

- [**Authentication flows**](./auth-flows.md) — every mode handled end to end, with diagrams: the
  detection decision tree, the session-first check in `login()`, the **OIDC / server-side
  auto-authentication** probe, **token-expiry re-authentication**, the OAuth/SAML **redirect loop
  guard**, impersonation, and how server errors (e.g. a bad app name → HTTP 500) are surfaced.
- [`tryAutoAuthentication`](./tryAutoAuthentication.md) — the `unknown`-mode auto-auth probe (OIDC).
