# Pitfalls by area

Contents: [Client and config](#client-and-config) · [Errors and events](#errors-and-events) · [Search and result](#search-and-result) · [Filters](#filters) · [Aggregations](#aggregations) · [Suggest](#suggest) · [Preview and chunks](#preview-and-chunks) · [Export and labels](#export-and-labels) · [Users, settings, principals](#users-settings-principals) · [Workspaces](#workspaces) · [Audit, notifications, logging](#audit-notifications-logging) · [Testing](#testing) · [Where the other traps live](#where-the-other-traps-live)

Each item was checked against the package sources unless marked otherwise. A fact lives in one file; other files point to it by section title.

## Client and config

- `login()` before `initializeConfig()`: `authMode` is still `unknown`, so the SDK probes SSO then falls back to a credentials form, even for an app that does not use passwords. Always initialise first.
- Create a client once (module scope or your framework's injector), not per request or component: each owns a session, an event bus and a storage namespace.
- `configure()` / `setGlobalConfig()` merge shallowly: `auth: { recoverFromUnauthorized }` alone **replaces** the whole `auth` object (timeout, storage, logger, fetch are lost). Spread `client.config.auth`.
- Unknown config keys are accepted but read back as `unknown`; describe your own keys with `AppGlobalConfig<{ myFlag: boolean }>`.
- `userOverride` alone does nothing: `userOverrideActive: true` is required. Set `uiLanguage` before the first requests; a per-request `locale` in a body beats it.
- Needed on <= 2.11.x; fixed after 2.11.1 (confirm the exact version at release): `client.api.labels.*` (except `rights`), `workspaces.list` and `dataset.get` ignore the client and call the default one unless every optional argument is passed (`api.md`, "`client.api` namespaces").
- `client.context` is internal. `AuthOptions.fetch` must be bound (`globalThis.fetch.bind(globalThis)`) to avoid "Illegal invocation".

## Errors and events

- A failed request throws. `Result.$error` is never set by `@sinequa/atomic`; the `QueryService` of `@sinequa/atomic-angular` does set it (it catches the error and returns `{ $error }`), so Angular templates read it there: see the `atomic-angular` skill. On versions <= 2.11.1 the JSDoc of `$error` said "Set by the client", which is wrong.
- `ServerError` (500) is usually your request (e.g. a distribution expression passed to `filter.eq` gives `Field type error`): read `error.cause.errorCodeText` first (class details: `api.md`, "Errors").
- Handlers registered with `on()` stack up when a component remounts: keep the unsubscribe function and call it. Event semantics, `sessionLost` vs `unauthorized`, impersonation errors: `authentication.md`, "Events" and "Impersonation".

## Search and result

- `name` is a query web service **name**, not the app name: `examples.md`, "Finding the query name".
- `page` is 1-based; reset it to 1 on any change of text/filters/tab/scope/sort. `getQueryPageFromUrl` returns 0 when `p` is absent: `|| 1`.
- `pageSize: 0` does **not** disable pagination: live the server answered its default page (20 rows, `pageSize` 20, `nextPage` 2); `resultPages` only returns no `nextPage` when the response says `pageSize` 0. Never derive the last page from `rowCount`: read `nextPage`.
- `sort` takes a sorting-choice name from the app config (`CCSortingChoice`), not an `ORDER BY` clause. `orderBy` / `groupBy` are separate raw clauses. `strictRefine` is only useful together with the `queryId` the previous result returned in its `attributes`.
- `Result` fields not always present: `queryIntents?`, `answers?` (can be `null`), `topPassages?` (can be `null`), `didYouMean?`, `queryAnalysis?`. A first-page-only query returns aggregations and no records.
- Prefer `filters` over `select` / legacy filters for new code. An array in `filters` is an AND.

## Filters

- Field = index **column**, not the UI alias (`resolveToColumnName`, `examples.md`, "Finding facet and column names"); a wrong name silently matches nothing. On <= 2.11.x `resolveToColumnName` does not trim the comma-separated aliases (`"treepath, source"` only resolves `treepath`); fixed after 2.11.1 (confirm the exact version at release): see the same section.
- `0`, `false`, `""` are valid `FilterValue`s: `x && filter.eq(...)` drops them (and `string | undefined && ...` does not typecheck). Use `x === undefined ? undefined : filter.eq(f, x)`; for lists test `values.length > 0`.
- `filter.and` / `or` return `undefined` for no operand and the operand itself for one: assign directly, do not guard. Operator signatures: `api.md`, "Filters".

## Aggregations

- They come with the search; a second `aggregate` call for the first render doubles the work. `fetchAggregation` only pages one received aggregation (recipe and semantics: `examples.md`, "Facet load more").
- Trees expand with `action: "open"` and `open: [{ aggregation, expression }]` (`Open`); the `expression` value is not documented in the SDK sources.

## Suggest

- `fetchSuggestions` (`suggest.list`; `fetchSuggest`/`suggest.get` are its deprecated positional form) wants one of the suggest queries listed by the autocomplete web service, not `app.autocomplete` itself (`examples.md`, "Suggest as you type"). It logs the error with `console.error` and rethrows. `category` is a multilingual label (`sysLang`).

## Preview and chunks

- Pass the originating query to `fetchPreview` (highlights of the search terms); only `name` and `text` are sent in browsers.
- Blank iframe while the API works: iframes, images and downloads are loaded by the browser, which sends no `Authorization`: they need the session cookie (bearer with `sessionCookie` on, proxied `/assets` where needed, HTTPS dev server).
- Highlight navigation: `highlightsPerLocation` (sort by `start`), not `highlightsPerCategory`. Not every document has a cached rendition (`conversions`). Text chunks: `examples.md`, "Preview, highlights and text chunks".

## Export and labels

- `fetchQueryExport` is typed `Promise<Response>` but resolves a `Blob` (or `undefined` on a 204 / empty body) at runtime: cast it, see `api.md`, "Free functions" (the JSDoc says the same on versions after 2.11.1). There is no page-sized export (`export: "Result"` = the whole result set up to `maxcount`).
- Labels: `publicOnly` defaults to `true`; `bulkAdd` / `bulkRemove` apply to the whole result set of the query; `rename` / `delete` are global; values are multilingual (`sysLang`, pass `locale` to `get`). Errors surface at the call site.

## Users, settings, principals

- `patchUserProfile` / `deleteUserProfileProperty` need `userProfile.data.id` (they throw before sending otherwise); the profile is not the user settings. For `customData`, `propertyName` is a hierarchical path (`"a/b"` or `["a", "b"]`, split on `/`; use the array for a key containing `/`), server 11.14.0+; `data` stays flat. Server 11.15.0+ / 26.0.1+ (ES-34373): every value route answers with the **value alone** (`patchUserProfile` resolves to it, not to a profile; no `{ customData: … }` / `{ data: { id, … } }` wrapper), a `data` property not set is `null`, a `data` name outside the schema is a **404** on get/patch/delete, and no response carries `created`/`modified` (use `userProfile.getTimestamps(userId)`).
- `userSettings.reset()` is `save({})`. Do not read settings before the session exists. Do not store anything sensitive or large in them.
- `fetchPrincipal` once per session, not per view. For pickers use `searchPrincipals({ offset, limit, search }, signal)` and show `pagination.total`; `fetchPrincipalList` is not for pickers. `fetchPrincipalUserid(s)` reject on empty input.
- Change/reset password: not on `sso` / `oauth` / `saml` (`isExternalAuthMode`); show the server message; do not reveal whether an account exists.

## Workspaces

- `deleteWorkspaces(ids)` is bulk and per-id: read `succeeded` and `failed`. The list calls are paginated: show the total. A locked workspace answers HTTP 409 with the legacy code `container_locked` (server side, not verified from SDK code): "busy", not a failure. Hide edit controls for readers using `currentUserRole`. Signatures: `api.md`, "Agent Workspace".

## Audit, notifications, logging

- `Audit.notify(events, addUrl = true)` runs on the default client, is flagged `noRecovery`, and its session id is module-wide (shared by all clients; regenerated after 10 minutes of inactivity). Do not put sensitive data in `detail`; do not await it in a click handler. `fetchQuery` and `fetchAggregation` take an optional `audit` argument sent as `$auditRecord`: use it instead of a separate `Audit.notify` for the same action.
- `notify.success/info/warning/error(message, options)` dispatches a `notification` CustomEvent on `window` (not `document`): needs a DOM; register the listener once, not in a remounting component.
- Logger: `debug/info/warn/error` are live bindings bound to `console.*` when configured: a console spy installed later is bypassed; destructuring them early freezes the level. `configureLogger({ level })` is process-wide; per client use `auth.logger`. `setGlobalConfig({ logLevel })` also applies it; `client.configure({ logLevel })` and `createAtomicClient({ logLevel })` do not (verified 2026-10-28).

## Testing

- One client per test with its own `storagePrefix`, a stub `fetch` returning real `Response` objects and throwing on unmatched URLs, silence via `auth.logger` (never a console spy). Recipes: `examples.md`, "Testing". An `httpAdapter` receives no `Authorization` header (`authentication.md`, "Bearer in Node").

## Where the other traps live

| Trap                                               | Section                                                                               |
| -------------------------------------------------- | ------------------------------------------------------------------------------------- |
| Bearer header, token renewal, 401 replay, adapters | `authentication.md`: "Bearer in Node", "Bearer lifetime, renewal and getting a token" |
| `storagePrefix` vs cookies, several backends       | `node-and-proxy.md`: "Several backends behind one dev origin"                         |
| `NodeNext` types, ESM/tsx, locale on Node          | `node-and-proxy.md`: "Running a TypeScript/ESM script", "Node and headless jobs"      |
| Cancelling or timing out a typed search            | `examples.md`: "Cancellation and timeouts"                                            |
| Facet names, columns, default query name           | `examples.md`: "Finding the query name", "Finding facet and column names"             |
