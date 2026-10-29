# Browser extensions (MV3 service workers)

Contents: [Status](#status) · [Why the session model does not fit](#why-the-session-model-does-not-fit) · [Using the SDK anyway](#using-the-sdk-anyway) · [Network rules](#network-rules) · [Observed sign-in and refresh flow](#observed-sign-in-and-refresh-flow) · [Proxy-protected deployments](#proxy-protected-deployments) · [Firefox](#firefox)

## Status

Everything below marked "observed" comes from one real MV3 extension (Chrome and Firefox) that does **not** use this SDK: it hand-writes a client that reproduces the SDK's payloads. The SDK has not been tested in an MV3 service worker; treat this file as design guidance, not as a tested recipe, and verify against your server.

## Why the session model does not fit

The SDK keeps its session as a CSRF token in `sessionStorage` and an HttpOnly cookie, and probes `window`. A MV3 service worker has no `window`, no `sessionStorage`, no `localStorage`, and it is stopped and restarted by the browser, so any module-level variable is lost. State must live in `chrome.storage.local` / `chrome.storage.session`, never in a global. Without `window` the SDK falls back to an in-memory store (verified in `resolveStorage`), which is therefore wiped at every service worker restart.

## Using the SDK anyway

- Pass `backendUrl` **and** `app`: `initializeConfig()` derives nothing without `window` (verified). Create one client per backend, each with its own `storagePrefix`.
- `auth.storage` (`TokenStorage`) is **synchronous**: `get(key): string | null`, `set(key, value): void`, `remove(key): void` (verified in the interface, and the token readers call it without `await`). `chrome.storage` is promise-based, so it cannot be plugged in directly: a `get` returning a `Promise` would be read as garbage. If you still use the SDK, keep an in-memory cache, hydrate it from `chrome.storage` at every service worker start **before** the first SDK call, and write through on `set` / `remove` (fire and forget). Otherwise do not use the SDK for the session part and send the few requests yourself.
- The SDK's browser-only helpers (`notify.*`, the DOM `authenticated` event, OAuth/SAML navigation) are not usable in a service worker.

## Network rules

- With `host_permissions` for the backend (static, or `optional_host_permissions` plus `chrome.permissions.request` from a user gesture), the service worker's `fetch` is not subject to CORS and can send cookies (`credentials: "include"`, which is the SDK's default `auth.credentials`).
- Content scripts are subject to the page's CORS: relay requests with `chrome.runtime.sendMessage` to the service worker, and never expose the token to the page.
- The service worker can be asleep: use `chrome.alarms` for periodic work (no `setInterval`).

## Observed sign-in and refresh flow

1. Open a normal tab on the backend's login page. On every completed navigation to the backend (tab update), try the cookie-to-JWT exchange: `api/v1/challenge?action=getCsrfToken`, then `POST api/v1/security.webtoken` with `{ action: "get", tokenInCookie: false }`; the JWT is read from the JSON answer (field name not verified: see `authentication.md`).
2. Store the JWT in `chrome.storage`, send `Authorization: Bearer <jwt>` on `api/v1/query` with `noAutoAuthentication: true` in the body.
3. Refresh before expiry: `security.webtoken` again with the bearer, scheduled by `chrome.alarms`; the response header `sinequa-jwt-refresh` is observed there. The SDK itself stores that header in the CSRF slot, not as a bearer (see `authentication.md`), so a hand-written client must decide what to do with it.
4. One backend = one client/state namespace.

## Proxy-protected deployments

Behind an authenticating reverse proxy (OIDC) you need the bearer **and** the proxy cookies on each request (`credentials: "include"`). When the proxy cookie expires the answer is an HTML page or a redirect, not a JSON 401: detect a non-JSON answer and send the user back to sign in. Observed, not verified against a server.

## Firefox

Use `background.scripts` instead of `background.service_worker` in the manifest and declare `browser_specific_settings.gecko.id`. Observed in the same extension, not verified here.
