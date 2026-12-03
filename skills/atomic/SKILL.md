---
name: atomic
description: Build on @sinequa/atomic, the headless TypeScript SDK for the Sinequa REST API (no UI, no framework). Use when code imports or mentions @sinequa/atomic, createAtomicClient, fetchQuery, AuthMode, setGlobalConfig, recoverFromUnauthorized, the `filter` builder, or the SharePoint entry point @sinequa/atomic/spfx (createSpfxHttpAdapter, initializeAadHttpClient); covers Sinequa authentication (credentials, SSO, OAuth, SAML, bearer), search, aggregations, preview, suggest, labels, user settings, workspaces, Node/proxy setup and 1.x to 2.x migration. For Angular projects that use @sinequa/atomic-angular or @sinequa/galactik, use the `atomic-angular` skill instead (`npx skills add sinequa/sba-mint --skill atomic-angular`).
---

# @sinequa/atomic

Headless, framework-free TypeScript SDK for the Sinequa REST API: authentication (credentials, SSO, OAuth, SAML, bearer), typed wrappers for the v1/v2 endpoints, Sinequa domain types and helpers (filters, metadata, pagination, URL state). No components, no state, no runtime dependency. ESM + CJS, two entry points: `@sinequa/atomic` and `@sinequa/atomic/spfx`. Written against 2.11.x.

## When to use

- Any TypeScript/JavaScript code (browser app, Node job, Angular without `@sinequa/atomic-angular`, SharePoint web part) that talks to a Sinequa server.
- Angular apps on `@sinequa/atomic-angular` / `@sinequa/galactik`: load the `atomic-angular` skill; come back here for raw client, auth or filter questions.
- Not for rendering UI, building query strings by hand (filters are typed objects), or raw `fetch` to Sinequa (you lose session, CSRF and error mapping). Exception: runtimes where its session model cannot run (extension service worker): `references/browser-extensions.md`.

## Install and minimal setup

```bash
npm install @sinequa/atomic
npm install @microsoft/sp-http   # SharePoint (SPFx) only, optional peer
```

```ts
import { createAtomicClient } from "@sinequa/atomic"; // `@experimental` in its JSDoc, the only form for several backends / injected transports

export const client = createAtomicClient({
  app: "my-app",
  backendUrl: "https://my-sinequa-server",
});
await client.initializeConfig(); // derives missing backendUrl/app (browser only), resolves authMode
const signedIn = await client.auth.login(); // false = show a credentials form (references/authentication.md)
const { records, aggregations, nextPage } = await client.api.query.search({
  name: "<your-query>",
  text: "hello",
  pageSize: 10,
});
```

API not at the server root (`https://host/sinequa/api/v1/...`): `apiPrefix: "/sinequa"` in the config. `initializeConfig()` derives it from the page URL (path before `/app/`) in a browser when neither `backendUrl` nor `apiPrefix` is set; `apiPrefix: ""` opts out; set it yourself outside a browser.

Free-function form (stable, same session): `setGlobalConfig({ app, backendUrl })`, `await initializeAppConfig()`, `login()`, `fetchQuery(query)`.

## Headless Node job in 20 lines

Setup: `"type": "module"`, `npx tsx job.ts`; type-check with `@types/node` and `moduleResolution: Bundler` or, **after the fix (fixed after 2.11.1: confirm the exact version at release), also `NodeNext`/`Node16`**; on older versions only `Bundler` resolves the types (`references/node-and-proxy.md`). Verified with a stub transport and a local fake HTTP server (2026-10-28), not a real server. On <= 2.11.1 the process lingers about 10 s after the last request (auth timer).

```ts
import { createAtomicClient, AuthMode, ApiError, UnauthorizedError } from "@sinequa/atomic";
import { scheduleRenewal, withRenewal } from "./renewal.js"; // code in references/authentication.md ("Bearer lifetime, renewal ...")

const client = createAtomicClient({
  app: process.env.SINEQUA_APP!,
  backendUrl: process.env.SINEQUA_URL!, // mandatory outside a browser
  uiLanguage: "en", // else Node >= 21 sends the machine locale
  authMode: AuthMode.bearer(process.env.SINEQUA_TOKEN ?? "", { sessionCookie: false }), // header sent on every request
});
await client.initializeConfig(); // skip for a restricted token that cannot read api/v1/app
await client.auth.login(); // throws if the token is missing or refused
const stopRenewal = scheduleRenewal(client, 20 * 60_000, (e) =>
  console.error("renewal failed", String(e)),
);
try {
  const name = process.env.SINEQUA_QUERY || (await client.api.app.get()).defaultQueryName; // may be empty
  const res = await withRenewal(client, () =>
    client.api.query.search({ name, text: "report", pageSize: 10 }),
  );
  console.log(res.rowCount, res.nextPage); // empty records without an exception = 0 results
} catch (e) {
  if (e instanceof UnauthorizedError) console.error("token refused"); // e.status === 401
  else if (e instanceof ApiError)
    console.error(e.status, (e.cause as { errorCodeText?: string } | undefined)?.errorCodeText);
  else throw e; // network failure (TypeError) or abort
} finally {
  stopRenewal();
}
```

Read on demand: `references/api.md` (signatures, exports, types, error constructors), `authentication.md` (modes, login semantics, bearer, renewal, proxies, 401), `examples.md` (recipes, tests, query/facet name discovery), `pitfalls.md` (traps by area), `node-and-proxy.md` (Node, ESM, dev proxy, CORS, several backends), `spfx.md`, `migration.md` (1.x to 2.x, versions), `browser-extensions.md`.

## Hard rules

- A failed request **throws** (`UnauthorizedError` 401, `ServerError` 500, plain `ApiError` otherwise). `Result.$error` is never set by `@sinequa/atomic`; only `@sinequa/atomic-angular`'s `QueryService` sets it (see the `atomic-angular` skill). On versions <= 2.11.1 its JSDoc said "Set by the client", which is wrong.
- `initializeConfig()` (free functions: `initializeAppConfig()`) before `login()`; otherwise `authMode` is `unknown` and `login()` falls back to a password form.
- Bearer: `Authorization` goes on every request even without `login()`; the SDK never renews the token and an injected `httpAdapter` gets no `Authorization` (`auth.fetch` does): `references/authentication.md`.
- `storagePrefix` (default `""`) isolates **only the CSRF token**; the JWT cookie is shared per (domain, path, name). Several backends need distinct prefixes **and** disjoint cookies: `references/node-and-proxy.md`.
- Filters via `filter`, never strings; field = index **column** (`resolveToColumnName`); `filter.distribution(column, item.value)` for buckets. Aggregations come with the search: `fetchAggregation` only pages one; declare `aggregationCounts`; compare items with `aggregationItemStrictCompare`.
- `authMode` (`AuthMode.credentials() | sso() | oauth(p) | saml(p) | bearer(token, {sessionCookie?}) | unknown()`) is the source of truth; `useCredentials/useSSO/useSAML` are deprecated getters.
- `configure()` / `setGlobalConfig()` shallow-merge: spread nested objects (`auth: { ...client.config.auth, ... }`). In SPFx import only from `@sinequa/atomic/spfx`.
- Logging: `configureLogger({ level })`; `setGlobalConfig({ logLevel })` also applies it, `client.configure` and `createAtomicClient({ logLevel })` do not (use `auth.logger`). `loginPath` / `createRoutes`: read by nothing in `@sinequa/atomic` (deprecated), but `@sinequa/atomic-angular` reads them.

## Common mistakes

- Keeping `page` when text/filters/tab/sort change (reset to 1); `pageSize: 0` gives the server default page, not all rows; read `nextPage`; facets only: `isFirstPage: true`.
- Searching or suggesting on every keystroke without debounce **and** a stale-reply guard (`examples.md`, "Suggest as you type"); `x && filter.eq(...)` drops `0` / `false` / `""`.
- "Session expired" on `unauthorized` (use `sessionLost`); `requestFailed` never fires for timeouts, aborts or network errors. Typed searches take no `AbortSignal` (`examples.md`, "Cancellation and timeouts").
- `logout()` resolves the provider `logoutUrl` (or `undefined`). A cross-origin dev `backendUrl` loses the session cookie: proxy over HTTPS, omit `backendUrl`.
- Removed `container*` names (now `*Workspace*` / `api.workspaces` since 2.9); `getJWToken`, `appInitializerFn`, `fetchSuggestQuery`, `fetchSuggest` (`suggest.get`, use `fetchSuggestions` / `suggest.list`) are deprecated.
- Needed on <= 2.11.x, fixed after 2.11.1 (confirm the exact version at release): `client.api.labels.*` (not `rights`), `workspaces.list`, `dataset.get` call the default client unless every optional argument is passed (`references/api.md`); `resolveToColumnName` misses aliases after `", "`; `userSettings.save` without `audit` throws; a `200` HTML page rejects with a raw `SyntaxError`. Always: query services are `Object.keys(app.queries)`, not `app.webServices`.
- Tests: one client per test (own `storagePrefix`), inject `auth.fetch` / `httpAdapter` / `auth.storage` / `auth.logger` (`examples.md`, "Testing").
