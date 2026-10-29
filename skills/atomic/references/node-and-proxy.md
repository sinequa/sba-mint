# Runtime, Node, SSR, dev proxy, CORS, timeouts

Contents: [Supported runtimes and formats](#supported-runtimes-and-formats) · [Running a TypeScript/ESM script](#running-a-typescriptesm-script) · [Browser against a remote server: dev proxy](#browser-against-a-remote-server-dev-proxy) · [CORS and cookies](#cors-and-cookies) · [Several backends behind one dev origin](#several-backends-behind-one-dev-origin) · [Node and headless jobs](#node-and-headless-jobs) · [SSR and workers](#ssr-and-workers) · [Timeouts, cancellation, retries](#timeouts-cancellation-and-retries) · [Pagination](#pagination) · [Bundler notes](#bundler-notes)

## Supported runtimes and formats

- Node >= 18 or any current browser (the supported baseline; `package.json` has no `engines` field, so nothing enforces it). It needs the platform `fetch`, `Headers`, `URLSearchParams`, `AbortController`; Web Crypto only for `sha512` (use `hashString` otherwise). `navigator` is optional (absent on Node 18/20: the request `locale` is then omitted unless `uiLanguage` is set).
- Zero runtime dependencies. Types ship with the package (`dist/index.d.ts`): no `@types/*`.
- `exports`: `.` and `./spfx`, each with `import` (ESM, `dist/atomic.js`) and `require` (CJS, `dist/atomic.cjs`) conditions. Optional peer `@microsoft/sp-http` (`^1.20.0`) only for SPFx.
- The tsconfig targets ESNext. Whether the emitted JS is downleveled for old browsers is not verified: transpile `node_modules/@sinequa/atomic` in your bundler if you must support them.

## Running a TypeScript/ESM script

Minimal setup (verified with Node 24 and TypeScript 7.0.2 against the packed SDK; ts-node not tested):

```jsonc
// package.json
{ "type": "module", "devDependencies": { "tsx": "*", "typescript": "*" } }
// tsconfig.json: type-checking only (tsx does not type-check)
{ "compilerOptions": { "target": "ES2022", "module": "ESNext", "moduleResolution": "Bundler", "strict": true, "skipLibCheck": true, "noEmit": true } }
```

Run with `npx tsx script.ts` (top-level `await` works in ESM) and check types with `npx tsc -p .`.

- `.js` extensions in imports are needed only for **your own relative imports** under `NodeNext`/`Node16` (`import { x } from "./x.js"`); with tsx or `Bundler` resolution they are not. The package-name import needs no extension.
- **`moduleResolution` for the types.** Fixed after 2.11.1 (confirm the exact version at release; the build now runs `fix-dts-extensions.mjs`, which gives every relative specifier of the emitted `.d.ts` an explicit extension): both `NodeNext`/`Node16` and `Bundler` resolve the types. On versions <= 2.11.1 use `"Bundler"`: the `.d.ts` files used extensionless relative re-exports (`export * from "./authentication"`), which `NodeNext`/`Node16` cannot resolve in an ESM package, so `import { createAtomicClient } from "@sinequa/atomic"` failed with `has no exported member` (reproduced on the old build). Re-run 2026-10-28: the published 2.11.0 fails under `NodeNext` and `Node16` (`has no exported member`) and compiles under `Bundler`; a build of the working tree (packed and installed as a tarball) compiles under all three. Checked on a rebuilt `dist` (working tree, not a published release): `NodeNext`, `Node16` and `Bundler` all type-check a script importing `createAtomicClient`, `AuthMode`, `UnauthorizedError` and `HttpAdapter`.
- **Why `NodeNext` matters.** Un-bundled Node code is compiled against Node's real rules: file extensions are mandatory in relative imports, the nearest `package.json` `"type"` decides ESM or CJS, and the `exports` conditions `import` / `require` select the entry. A package whose types pass under `NodeNext` also passes under `Node16` and `Bundler` (the reverse is not true), so it is the strictest check.
- Plain JavaScript works without tsx: `node app.mjs` with `import { createAtomicClient } from "@sinequa/atomic"` (ESM) and `require("@sinequa/atomic")` from a `.cjs` file (CJS, no top-level `await`) both load (verified); so does `@sinequa/atomic/spfx` (it does not need `@microsoft/sp-http` installed to load).
- Keep `SINEQUA_URL` / `SINEQUA_TOKEN` in environment variables (`.env` can be loaded with `process.loadEnvFile()`, a Node platform API since 20.12: not part of the SDK; verified on Node 24). The SDK logs through `console` by default (including an error line when a request fails): pass `auth.logger` to keep a CLI quiet.

## Browser against a remote server: dev proxy

Served by the Sinequa server itself (production), relative URLs just work. In development the app runs on `localhost` and the server elsewhere: a cross-origin `backendUrl` fails (CORS) or, worse, succeeds with no session (third-party cookie), which looks like a login form reappearing after every successful sign-in.

Use a dev proxy and **omit `backendUrl`** (the SDK then builds relative URLs, forwarded by the dev server; the same build works in production). Setting `backendUrl` to the remote server bypasses the proxy.

```ts
// vite.config.ts (Angular: the same list in proxy.conf.json "context")
import basicSsl from "@vitejs/plugin-basic-ssl";
const PROXIED = ["/api", "/xdownload", "/auth/redirect", "/saml/redirect", "/r", "/endpoints"]; // add "/assets" if the app does not serve its own assets
export default {
  plugins: [basicSsl()], // dev server over HTTPS: the session cookie is `Secure`
  server: {
    proxy: Object.fromEntries(
      PROXIED.map((p) => [
        p,
        { target: "https://<your-sinequa-server>", changeOrigin: true, secure: true, ws: true },
      ]),
    ),
  },
};
```

- The list is the one practice settled on, not a specification: add what your deployment reaches. Missing `/auth/redirect` or `/saml/redirect` = an OAuth/SAML sign-in that never comes back (the loop guard then reports the callback is not authorised); `/xdownload` = downloads and exports; `/assets` see below.
- The dev server must be HTTPS (Angular CLI `ssl: true`, Vite `@vitejs/plugin-basic-ssl`): a `Secure` cookie is dropped on `http://`.
- `secure: false` only for a self-signed target certificate.
- Keep `backendUrl` only for: a second backend on one page, a headless consumer, a host that is not the Sinequa server.
- `initializeConfig()` derives `backendUrl = location.origin` and `app` from `/app/<name>` or `/app-debug/<name>` in the page path (browser only).
- `/endpoints/v1/*` carries SignalR/WebSocket traffic, hence `ws: true`; when you accept WebSocket upgrades yourself, check the `Origin`.
- `/assets` is only needed when the app does not serve its own assets (to test per app); without it, preview renditions that reference server assets render unstyled.
- If the app is served at the server root (not under `/app/<name>/`), `initializeConfig()` cannot derive `app`: pass it explicitly, or leave it empty if your deployment expects that (observed, not verified).
- Writing your own relay (a BFF) instead of a dev-server proxy (observed in a real dev server): drop `host`, `connection`, `content-length` and `accept-encoding` from the forwarded request, rewrite `origin` / `referer` to the target, send with `redirect: "manual"` and rewrite an absolute `Location` to a relative one, and strip `Domain=` from `Set-Cookie`.
- Direct cross-origin calls (no proxy) always trigger a CORS preflight because the SDK sends custom headers (`Sinequa-Force-Camel-Case`, `Sinequa-csrf-token`, plus `Content-Type: application/json`): the server must answer the preflight with your exact origin (no `*` with credentials) and allow those headers; Chromium's Private Network Access rules can add a further check for a public page calling a private address (observed, not verified).
- The SDK's loop guard key is `sinequa-auth-redirect-attempt` (session storage, prefixed by `storagePrefix`): clear it while debugging a sign-in that "never comes back".

## CORS and cookies

If a cross-origin deployment is unavoidable: the server must list your origin explicitly (a `*` origin is rejected by the browser when credentials are sent), the SDK sends `credentials: "include"` by default (`auth.credentials`), and the cookie must survive third-party/SameSite rules. Prefer same-origin (proxy or hosting under the server's origin). In `bearer` mode the browser-loaded resources (iframe preview, images, `/xdownload`) still need the session cookie: keep `sessionCookie` on (see `authentication.md`).

## Several backends behind one dev origin

`storagePrefix` isolates **only the CSRF token** kept in Web Storage (`<prefix>sinequa-credentials`, `<prefix>sinequa-authenticated`, ...; verified: `contextKey` prefixes exactly those keys). The JWT is an HttpOnly cookie (`tokenInCookie: true` in the SDK's sign-in calls) indexed by the browser per (domain, path, name), never by `storagePrefix`. Two backends reached through **one** dev origin that issue the same cookie name therefore share it: the second login overwrites the first and one backend's logout deletes the other's session. Full isolation needs distinct `storagePrefix` values **and** disjoint cookies: distinct hosts, or distinct cookie `Path`s rewritten by the proxy.

Proxy recipe (observed in a demo with two backends; dev-specific, single origin, not verified against a server):

```ts
// vite.config.ts: one proxy context per backend, WITH a trailing slash
const backend = (target: string, prefix: string) => ({
  target,
  changeOrigin: true,
  secure: false, // only for a self-signed certificate
  ws: true,
  rewrite: (path: string) => path.replace(new RegExp(`^${prefix}`), "/"), // "^/a/" -> "/"
  cookiePathRewrite: prefix.replace(/\/$/, ""), // string form: every Set-Cookie Path becomes "/a" (a map such as { "/": "/a" } also works)
  cookieDomainRewrite: "",
});
// server.proxy = { "/a/": backend("https://a.example", "/a/"), "/b/": backend("https://b.example", "/b/") }
// clients: createAtomicClient({ app, backendUrl: "/a", storagePrefix: "a:" }) and likewise for b
```

- The trailing slash matters: a context `"/a"` would also swallow `/assets` and `/api`.
- The cookie `Path` rewrite only applies to a cookie that already carries a `Path=` attribute.
- A relative `backendUrl` such as `"/a"` is valid behind a proxy (requests become `/a/api/v1/...`).
- Only one backend can use OAuth/SAML behind such a proxy (the provider callback is a fixed `/auth/redirect` or `/saml/redirect`); with credentials auth there is no pre-login call (`initializeConfig()` short-circuits for `AuthMode.credentials()`, verified).
- Each client signs in on its own (`Promise.allSettled`); one backend being down must not block the other. Sign-out is independent per client only when the cookies are separate.

## Node and headless jobs

- `backendUrl` and `app` are **required** (nothing is derived without `window`; `api/v1/app` without `app` answered HTTP 500 live). The default `credentials: "include"` does nothing in Node.
- Use `AuthMode.bearer(token, { sessionCookie: false })` with a Sinequa access token; `login()` throws when the token is missing or refused (the header is sent on every request even before `login()`: see `authentication.md`). Cookie-session modes (credentials) rely on cookies the Node `fetch` does not keep between requests; a real project worked around it by maintaining the jar by hand and injecting `Cookie` and `sinequa-csrf-token` through `auth.fetch` (observed, not verified against a server). Behind an authenticating reverse proxy you need the bearer and the proxy cookie on every request (`authentication.md`, "Behind an authenticating reverse proxy").
- Locale: on Node >= 21 `navigator` exists and its `language` is the machine locale, which becomes the request `locale`. Set `uiLanguage: "en"` (priority `body.locale || uiLanguage || navigator.language`, verified) instead of patching `navigator`; with `uiLanguage` set, bodies also carry `"ui-language"`.
- On versions <= 2.11.1 the process lingers up to `auth.timeoutMs` (10 s) after the last request, because the authentication requests' timer was never cleared (measured 2026-10-28: 10.8 s on 2.11.0, immediate on the working tree). Call `process.exit()` at the end of a short job there, or upgrade.
- OAuth/SAML cannot sign in without a browser (no navigation; the call only requests the URL).
- `fetchSendPasswordResetEmail` needs `changePasswordRedirectUrl` outside a browser. `notify.*` and `emitAuthenticatedEvent` need a DOM. `fetchPreview` works (no `browserUrl` sent).
- Storage falls back to an in-memory store **shared by every client of the process** (keys differ only by `storagePrefix`): give each client its own `auth.storage` (`{ session, local }`, each `{ get, set, remove }`) when they must not share tokens.

## SSR and workers

The library works without `window` (memory storage, no redirects), but: do not share one authenticated client between users across requests (the session lives in that client's storage: create one per request with its own `auth.storage`, or use bearer); an SSR pass cannot complete an OAuth/SAML sign-in; the provider redirect and `notify` events are browser-only.

## Timeouts, cancellation, retries

- Ordinary API requests have **no timeout** and are not retried. Only authentication requests use `auth.timeoutMs` (10 000 ms default).
- Which typed calls accept an `AbortSignal`, how to time out or cancel a typed search, and the `Promise.race` caveat: `examples.md`, "Cancellation and timeouts".
- `withRetry` is deprecated and was never wired in. If you retry yourself: never on 4xx (except 429), never on an abort, and note a 401 is already replayed once through `recoverFromUnauthorized`.

## Pagination

Page semantics (`page` 1-based, `nextPage`, `pageSize: 0`, reset on change) are in `pitfalls.md`, "Search and result". Workspaces: `listWorkspaces({ page, pageSize })` returns a total: display it. Facet values are paged separately (`examples.md`, "Facet load more").

## Bundler notes

`package.json` declares no `sideEffects` field; importing the root builds two singletons (the config object and the logger bindings) and nothing else, and the API is plain functions and objects, so unused code is normally dropped by tree-shaking (not measured here). In SPFx import only from `@sinequa/atomic/spfx` (see `spfx.md`).
