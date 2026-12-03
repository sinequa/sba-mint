# Recipes

Contents: [Finding the query name](#finding-the-query-name) · [Finding facet and column names](#finding-facet-and-column-names) · [Search with paging, filters and facets](#search-with-paging-filters-and-facets) · [Facet "load more"](#facet-load-more) · [Filter composition](#filter-composition) · [Suggest as you type](#suggest-as-you-type) · [Preview, highlights and text chunks](#preview-highlights-and-text-chunks) · [Similar documents, sponsored links](#similar-documents-and-sponsored-links) · [Export](#export-a-result-set) · [Labels](#labels) · [URL state](#url-state) · [Error handling](#error-handling) · [401 recovery](#401-recovery) · [Cancellation and timeouts](#cancellation-and-timeouts) · [Several backends](#several-backends) · [Testing](#testing) (incl. Node + bearer + httpAdapter, facet load more, 401 + renewal) · [Auth boot per mode](#auth-boot-per-mode)

`client` is a `createAtomicClient(...)` instance already initialised (`initializeConfig()` then `login()`). The same calls exist as free functions (`fetchQuery`, ...).

## Finding the query name

`Query.name` is the name of a **query web service** configured on the Sinequa application (not the app name). List them from the application configuration (needs a client the server lets read `api/v1/app`: it is not the pre-login call, and a restricted access token may be refused: then take the name from your own configuration):

```ts
import type { CCQuery } from "@sinequa/atomic";

const app = await client.api.app.get();
// The query services are the KEYS of `app.queries` (each has webServiceType "Query"); `app.webServices` lists the OTHER services
const queryNames = Object.keys(app.queries); // same as app.queryNames.split(","); app.defaultQueryName is the default one
const name = app.defaultQueryName || queryNames[0] || ""; // keep the fallback: defaultQueryName was set in the recorded real configuration, may be empty elsewhere
if (!name) throw new Error("no query web service found: set the query name in your configuration");
const queryConfig = app.queries[name] as CCQuery | undefined; // Record<string, CCQuery>: undefined under noUncheckedIndexedAccess or for an unknown key
```

Checked verified live (read-only) against a Sinequa demo backend on 2026-10-28 (and on recorded real responses): `queries` and `queryNames` list the same names, the keys of `app.queries` were lower-case, and `app.webServices` held only the non-query services (autocomplete, labels, preview, export, sponsored links), so filtering `webServices` on `webServiceType === "query"` returns nothing. The declared `CCWebService.webServiceType` union is lower-case, but the real values were mixed-case (`"Autocomplete"`, `"Preview"`, `"Query"` on `queries` entries, `"labels"`): never compare it to a lower-case literal. Other services: `app.autocomplete`, `app.labels`, `app.preview`, `app.sponsoredLinks`, `app.queryExport` hold the names of those services (keys of `app.webServices`). A name unknown to the server makes the request fail: verified live (read-only) against a Sinequa demo backend on 2026-10-28, HTTP 500 with the JSON envelope (`errorCode` 4), so `ServerError` with `cause.errorCodeText`.

## Finding facet and column names

```ts
import { resolveToColumnName } from "@sinequa/atomic";

const facets = (app.queries[name]?.aggregations ?? []).map((a) => ({
  name: a.name,
  column: a.column,
  count: a.count,
})); // CCAggregation[]
const column = resolveToColumnName("authors", app, name) ?? "authors"; // UI alias -> filterable index column
const facet = facets.find((f) => f.name === "Company"); // facet.column is what filters need; facet.count feeds aggregationCounts
```

`name` is the facet's label, `column` the index column (use it in filters), `count` the page size: **empty string `""` in the recorded real configuration** (typed `number`; empty means the default 10), so do not feed it unchecked to numeric code (`Number(a.count) || 10`; after 2.11.1 the SDK itself reads a non-numeric `count` passed to `fetchAggregation` / `aggregationHasMore` as "not declared" and falls back on 10, `aggregationCounts` already did). `resolveToColumnName(alias, app, queryName?)` looks the alias up in the query's `columnsInfo.columns[].aliases` (comma-separated), then in the merged index schema `indexes._.columns`; it returns `undefined` when the alias is unknown, including when you already pass a real column name (hence the `??` fallback). The query name is matched against the keys of `app.queries` without regard to case (an exact key wins). On <= 2.11.1 the key was compared with `queryName.toLowerCase()` as is, so only lower-case keys were found: real keys were lower-case, but a mixed-case key silently skipped the query's own columns (fixed after 2.11.1, confirm the exact version at release). Two defects on <= 2.11.x, fixed after 2.11.1 (confirm the exact version at release): the alias list was split on `","` **without trimming**, so in a real `aliases` of `"treepath, source"` only the first alias (`treepath`) resolved and `source` returned `undefined`; and the index-schema lookup used `includes` on the aliases, which is a substring match when `aliases` is a string. After the fix each item is trimmed and compared exactly (case-sensitive; checked on a working-tree build against the real shape). On <= 2.11.x, if you depend on aliases, resolve them yourself (`c.aliases?.split(",").map((s) => s.trim()).includes(alias)`) or use the column name.

## Search with paging, filters and facets

```ts
import { filter, type Aggregation, type Query } from "@sinequa/atomic";

type UiState = {
  text: string;
  tab?: string;
  sort?: string;
  page: number;
  formats: string[];
  since?: string;
};

let requestId = 0; // typed calls take no AbortSignal: ignore stale replies yourself
async function search(ui: UiState) {
  const id = ++requestId;
  const query: Query = {
    name: "<your-query>", // query web service name
    text: ui.text,
    page: ui.page, // 1-based
    pageSize: 10,
    tab: ui.tab,
    sort: ui.sort, // a sorting-choice NAME from the app config, not an SQL clause
    filters: filter.and(
      ui.formats.length > 0 && filter.in("docformat", ui.formats),
      ui.since !== undefined && filter.gte("modified", ui.since),
    ),
  };
  try {
    const res = await client.api.query.search(query); // throws on any HTTP error
    if (id !== requestId) return undefined; // a newer search started
    return {
      records: res.records,
      total: res.rowCount,
      aggregations: res.aggregations,
      next: res.nextPage,
      query,
    };
  } catch (e) {
    if (id === requestId) showError(e); // ApiError | UnauthorizedError | ServerError
    return undefined;
  }
}
// Changing text, filters, tab or sort: set ui.page = 1 before calling.
```

- `res.aggregations` (facets) arrive with the search. `isFirstPage: true` returns facets without documents (home page, advanced search): live, `records` and `rowCount` were `undefined`, `nextPage` `undefined`.
- Pagination verified live (read-only) against a Sinequa demo backend on 2026-10-28: `rowCount` equalled `totalRowCount` (total matches); `cursorRowCount` was the number of rows of the page; the last page (`ceil(rowCount / pageSize)`) returned the remainder with `nextPage` `undefined`; a page beyond it returned no records, `nextPage` `undefined`, `page` echoing the request. **`pageSize: 0` is not "no pagination"**: the server answered its default page (20 rows, `pageSize` 20, `nextPage` 2).
- `nextPage` / `previousPage` are `undefined` when there is none (also when the response carries no pagination).
- Records also carry `value` (= title) and `type: "default"` added by the client.

## Facet "load more"

```ts
// once at start-up, so `$hasMore` uses the real page size (default assumed: 10)
const app = await client.api.app.get();
client.configure({
  aggregationCounts: Object.fromEntries(
    app.queries["<your-query>"].aggregations.map((a) => [a.name, Number(a.count) || 10]), // CCQuery.aggregations: CCAggregation[]; count is "" (default) in a real configuration
  ),
});
```

```ts
const agg = res.aggregations.find((a) => a.name === "Company")!;
if (agg.$hasMore) {
  // same query, two positional args; skip = agg.items.length is computed for you
  const merged = await client.api.query.aggregate(agg, query);
  // `merged` is the SAME aggregation with the new items already appended to the old ones, $hasMore recomputed
  res.aggregations = res.aggregations.map((a) => (a.name === merged.name ? merged : a));
}
```

- `$hasMore` is a boolean threshold, not a count; it is computed only for plain lists (always `false` for distributions, whose buckets all arrive at once, and for trees).
- The extra "sentinel" item is kept in `items`: a facet configured for 20 holds 21. Trim with `resolveAggregationCount(agg.name, query, client.config.aggregationCounts)` when exact size matters.
- Selected items: compare with `aggregationItemStrictCompare(agg, a, b)`, never `a.value === b.value` (expression-valued aggregations compare on `display`).
- Filter from a facet item: `agg.isDistribution ? filter.distribution(agg.column, item.value) : filter.eq(agg.column, item.value)`. Use `column`, not `name`.
- `display` is a multilingual label (`all[fr]tous[de]alle`): render `sysLang(item.display, locale)`.
- What `aggregate` sends (verified with a stub): a POST to `api/v1/query` whose `query` is your query plus `action: "aggregate"` and `aggregations: { "<facet name>": { skip, count } }`, with `skip = aggregation.items.length` (the sentinel included: 11 items give `skip: 11`) and `count` from `resolveAggregationCount`. `skip` therefore depends only on the items the aggregation already holds; the query's `page` is sent unchanged and plays no part in it (the server ignores it: verified live (read-only) against a Sinequa demo backend on 2026-10-28, the same items came back with `page` 1 and 3). Pass the **same query** as the search that produced the aggregation: do not change `text` or `filters` in between.
- The answer is an `AggregateResult`: `{ id, queryName, attributes, aggregations: [ { name, column, items } ] }` (no `records`, no `page`; real top-level keys were `details`, `id`, `queryName`, `attributes`, `aggregations`, `totalProcessingTime`, `methodresult`). `aggregate` returns that first aggregation with its items appended to the old ones, and `$hasMore` recomputed on the newly received page only (stub: 11 + 2 items, `$hasMore` false because the new page was short). verified live (read-only) against a Sinequa demo backend on 2026-10-28: `skip` is honoured (no overlap with the held items), asking `count: 10` returned **11** items (the sentinel again), so a facet holding 11 items ended with 22 and `$hasMore` still true.

## Filter composition

```ts
import { filter, resolveToColumnName } from "@sinequa/atomic";

const app = await client.api.app.get(); // fetch once, reuse
const column = resolveToColumnName("recordType", app, "<your-query>") ?? "recordType"; // alias -> index column

const filters = filter.and(
  filter.gt("size", 1000),
  filter.or(filter.eq("treepath", "/HR/*"), filter.in("authors", ["alice", "bob"])),
  selected === undefined ? undefined : filter.eq(column, selected), // not `selected && ...`: 0, false and "" are valid values
  onlyRecent && filter.between("modified", "2024-01-01", "2024-12-31"), // a boolean flag: `&&` is fine
);
// `filters` may be undefined (no filter): assign it as is. An array of filters is an AND.
```

Alias versus column: see "Finding facet and column names". Operator signatures (`filter.in` takes `string[]`): `api.md`, "Filters".

## Suggest as you type

```ts
import type { AtomicClient, CCAutocomplete, Suggestion } from "@sinequa/atomic";

const app = await client.api.app.get();
const service = app.webServices[app.autocomplete] as unknown as CCAutocomplete; // typed CCWebService, which does not declare suggestQueries: hence the cast
const suggestQueries = service.suggestQueries.split(",").map((s) => s.trim()); // comma-separated suggest query names
const minChars = service.inputLengthTrigger || 2;

// Debounced; a superseded call resolves `undefined` (it never stays pending). Only setTimeout is used.
function makeSuggest(c: AtomicClient, queries: string[], delayMs = 250, min = 2) {
  let timer: ReturnType<typeof setTimeout> | undefined;
  let latest = 0;
  let supersede: (() => void) | undefined;
  return (text: string) =>
    new Promise<Suggestion[] | undefined>((resolve, reject) => {
      supersede?.(); // the previous call is stale
      clearTimeout(timer);
      const mine = ++latest;
      supersede = () => resolve(undefined);
      if (text.length < min) return resolve([]);
      timer = setTimeout(async () => {
        try {
          const lists = await Promise.all(queries.map((q) => c.api.suggest.list(q, text)));
          if (mine === latest) resolve(lists.flat());
          else resolve(undefined); // stale reply dropped
        } catch (e) {
          if (mine === latest) reject(e);
          else resolve(undefined);
        }
      }, delayMs);
    });
}

const suggest = makeSuggest(client, suggestQueries, 250, minChars);
// onInput: const list = await suggest(text); if (list) render(list);   // undefined = superseded, ignore
// render: sysLang(s.category, locale) and s.display
```

Run against a stub (`suggest("re")`, `suggest("rep")`, `suggest("repo")` in a row): the first two resolve `undefined`, the third returns the suggestions. Debouncing alone does not prevent out-of-order replies: the `latest` counter does. To also cancel the superseded request on the network, give each call an `AbortController` and pass `{ signal }` as the last argument (`c.api.suggest.get(q, text, undefined, undefined, undefined, { signal })`), then `abort()` it when a newer text arrives: the aborted call rejects with an `AbortError` (not logged as an error) that the `mine !== latest` branch already drops. Passing `app.autocomplete` itself as the suggest query name fails ("Suggest query ... not found in configuration"). `fetchSuggestQuery` is deprecated. `fetchSuggestField(text, fields, query?)` suggests values of given columns. Recorded real configuration (replayed by a local dev server, 2026-10-28): the autocomplete service sat under `app.webServices[app.autocomplete]` with a single `suggestQueries` name and `inputLengthTrigger: ""` (hence the `|| 2`); a suggestion carried `category`, `display`, `normalized`, `frequency`, `score`, `id`. The debounce and the `latest` guard were run against a local fake HTTP server (2026-10-28): with a 5 ms debounce both requests go out, the older one answers late and its reply is dropped; without the guard the replies arrive out of order. Passing `app.autocomplete` (the web service name) or an unknown name as the suggest query is rejected: verified live (read-only) against a Sinequa demo backend on 2026-10-28, HTTP 500 envelope (`errorCode` 4) = `ServerError`. The real `suggestQueries` was a single name different from `app.autocomplete`.

## Preview, highlights and text chunks

```ts
// `query` is the query the document came from (terms are highlighted from query.text)
const preview = await client.api.preview.get(record.id, query);
// 1. let the browser render it (carries the session cookie): <iframe src={preview.documentCachedContentUrl}>
//    prefix with backendUrl when relative; a blank iframe in bearer mode = no session cookie
// 2. or read the markup yourself
const html = await fetchPreviewUrl(preview.documentCachedContentUrl);
// next/previous occurrence: preview.highlightsPerLocation (live items: { start, enclosingLength, displayValue, values, positionInCategories }); sort by `start`.
// highlightsPerCategory groups values for a filter panel and carries no positions.
// No conversion for the format -> no cached rendition: fall back to record.url1 / record.originalUrl.

// text around passages (one call, several locations)
const { chunks } = await client.api.preview.textChunks(
  record.id,
  passages.map((p) => ({ offset: p.location[0], length: p.location[1] - p.location[0] })), // location is [start, end]
  ["term"], // highlights
  query,
  2, // sentences to the left
  2, // sentences to the right
);
chunks.sort((a, b) => a.offset - b.offset); // match/sort on offset, not array position. Guard `chunks`: live, a query the server could not match to the record gave HTTP 200 with `{ errorTryGetRecordMatchingTheQuery, methodresult }` and no `chunks`, no exception (a successful chunk answer was not obtained live)
```

Do not display `chunk.sql`. `fetchPreview` sends only `query.name` and `query.text`.

## Similar documents and sponsored links

```ts
const similar = await client.api.query.similarDocuments(record.id, "<your-query>"); // Article[]; query NAME, not an object
const links = await client.api.query.sponsoredLinks("<web-service>", query); // may be empty; the service may not exist; live it resolved `undefined`, not an array: use `?? []`
```

`similarDocuments` accepts a third `AbortSignal` argument: abort it when the selection changes.

## Export a result set

```ts
const out = await client.api.query.export({
  model: { webservice: "<export-service>", format: "Csv", export: "Result", maxcount: 1000 }, // ExportQueryModel
  appName: "my-app",
  query,
});
// Typed as Response but implemented with responseType "blob": at runtime a Blob, or undefined on a 204 / empty body (see api.md; verified against a local fake server on 2026-10-28: no `headers`, `content-disposition` unreachable).
const blob = out as unknown as Blob | undefined;
if (!blob) return; // empty export
const url = URL.createObjectURL(blob);
// trigger the download, then URL.revokeObjectURL(url)
```

`export: "Result"` exports the whole result set (bounded by `maxcount` and the server), not the current page. In bearer mode a token-only session may give an empty file (same cookie cause as blank previews).

## Labels

```ts
const list = await client.api.labels.get("pro", true); // prefix; publicOnly defaults to true. The explicit `true` is needed on <= 2.11.x (fixed after 2.11.1), where an omitted default sends the call to the default client
await client.api.labels.add(["Urgent"], [record.id]); // labels[], document ids[]
await client.api.labels.bulkAdd(["Urgent"], query); // applies to the WHOLE result set of `query`
```

`rename` / `delete` act on a label everywhere, not per document. Label values are multilingual strings: use `sysLang`. Label mutations are audited by the library.

## URL state

```ts
import {
  getQueryParamsFromUrl,
  getUrlParamsFromQueryParams,
  getQueryPageFromUrl,
} from "@sinequa/atomic";
const qp = getQueryParamsFromUrl(location.href); // QueryParams | undefined; its `filters` are LegacyFilter[] (undefined without `f`)
const page = getQueryPageFromUrl(location.href) || 1; // 0 when `p` is absent
```

Serialised filters use the legacy shape, which is **not** the `Filter` shape: a `LegacyFilter` names its column with `field` (value = the index **column** name; `column` is an aggregation property, never a legacy-filter key) next to `name`, `display`, `operator`, `value` / `values`, `start` / `end`, `filters`. The `f` URL parameter is that array as JSON and must be URL-encoded (`encodeURIComponent(JSON.stringify(filters))`); `getFiltersFromUrl` / `getFiltersFromURI` decode it once more, and on invalid JSON they log `console.error` and return `[]` (no exception: a broken `f` silently means "no filter"), but a malformed percent sequence makes `decodeURIComponent` throw a `URIError` outside their `try`. Convert stored state with `legacyFilterToFilter`. Guard against hand-edited URLs and avoid one history entry per keystroke.

## Error handling

```ts
import { ApiError, ServerError, UnauthorizedError } from "@sinequa/atomic";

try {
  await client.api.query.search(query);
} catch (e) {
  if (e instanceof UnauthorizedError) {
    /* session gone: sessionLost already fired if recovery failed */
  } else if (e instanceof ServerError) {
    // 500: usually YOUR request (e.g. a filter on the wrong column type). Read the envelope:
    console.error((e.cause as { errorCodeText?: string } | undefined)?.errorCodeText);
  } else if (e instanceof ApiError) {
    // any other HTTP status (e.status): 403, 404, 409...
  } else if ((e as Error).name === "AbortError") {
    // you aborted: not an error to report
  } else {
    // network failure (TypeError) or TimeoutError from your own createTimeoutController
  }
}
```

Central reporting (HTTP error responses only: timeouts, aborts and network failures never reach this event):

```ts
const stop = client.auth.on("requestFailed", ({ endpoint, status, error }) => {
  if (status !== 401) notify(`${endpoint} failed (${status})`);
});
// call stop() when the subscriber is disposed
```

## 401 recovery

The `recoverFromUnauthorized` hook, its guarantees, the `sessionLost` event and the `noRecovery` flag are in `authentication.md`, "Recovering from a 401". For a bearer token, renew instead: "Bearer lifetime, renewal and getting a token" there, and the end-to-end stub test under "Testing" below.

## Cancellation and timeouts

`fetchQuery`, `fetchAggregation`, `fetchPreview`, `fetchSuggest*` and `fetchTextChunks` take **no** `AbortSignal`, and `createTimeoutController` only produces a signal, so it cannot be handed to them. Options, best first:

1. Raw layer with a signal, re-applying the post-processing `fetchQuery` does (every helper below is public):

```ts
import {
  createTimeoutController,
  aggregationHasMore,
  resolveAggregationCount,
  buildPathsAndLevels,
  resultPages,
  type Query,
  type Result,
  type TreeAggregation,
} from "@sinequa/atomic";

async function searchWithSignal(query: Query, signal: AbortSignal) {
  const result = await client.http.post<Result>("api/v1/query", { query }, { signal });
  const counts = client.config.aggregationCounts;
  for (const agg of result.aggregations ?? []) {
    agg.$hasMore = aggregationHasMore(agg, resolveAggregationCount(agg.name, query, counts));
    if (agg.isTree) buildPathsAndLevels(agg as TreeAggregation); // sets $path / $level
  }
  for (const a of result.records ?? []) Object.assign(a, { value: a.title, type: "default" });
  return { ...result, ...resultPages(result) }; // nextPage / previousPage
}

const { signal, dispose } = createTimeoutController(5_000); // rejects with the SDK's TimeoutError (status 408); `dispose` needs the fix (after 2.11.1, see api.md)
// or the platform: AbortSignal.timeout(5_000) (rejects with a DOMException named "TimeoutError", not the SDK class);
// user cancel + timeout: AbortSignal.any([userController.signal, AbortSignal.timeout(5_000)]) (Node >= 20.3, platform API; verified on Node 24 against a local fake server, 2026-10-28)
try {
  const result = await searchWithSignal({ name: "<your-query>", text }, signal);
} finally {
  dispose(); // frees the timer now instead of at `ms`. On versions <= 2.11.1 `dispose` does not exist: drop this call (or use AbortSignal.timeout); left in place, the `finally` throws `TypeError: dispose is not a function` and hides the real TimeoutError (verified on 2.11.0)
}
```

Verified against a stub transport (Node 24): `createTimeoutController(150)` rejects with `TimeoutError` (`status` 408), `AbortSignal.timeout(100)` with a `TimeoutError` DOMException, `controller.abort()` with `AbortError`. Fixed after 2.11.1 (confirm the exact version at release): `createTimeoutController` returns `dispose()`, unrefs its timer under Node and clears it when the signal aborts (checked on a working-tree build: `dispose()` leaves the signal un-aborted, a timeout aborts with a 408 `TimeoutError`, and a never-disposed 5 s controller no longer holds the process, which exited after 214 ms). On versions <= 2.11.1 the timer was never cleared, so the process could stay alive up to `ms`; there, prefer `AbortSignal.timeout`. The SDK's own authentication requests (`login()`, `hasSession()`, `logout()`, `auth.timeoutMs` 10 s) had the same defect: measured 2026-10-28, a bearer job on the published 2.11.0 exited about 10 s after its last request, on the working-tree build at once. The raw call logs an error line through the SDK logger on timeout. The `audit` and `queryIntentData` arguments of `fetchQuery` are not forwarded by this helper.

2. Typed call plus `Promise.race` (simplest, **does not cancel the request**: the HTTP call keeps running and its result is discarded, so use it only as a UI timeout):

```ts
const timeout = new Promise<never>((_, reject) =>
  setTimeout(() => reject(new Error("search timed out")), 5_000),
);
const result = await Promise.race([client.api.query.search(query), timeout]);
```

3. Ignore stale replies with a counter (first recipe) when you only need "latest wins".
4. User cancellation **and** timeout on one signal (verified with a stub: aborting the user controller rejects with `AbortError`):

```ts
const user = new AbortController(); // wired to a Cancel button
const { controller, signal, dispose } = createTimeoutController(5_000);
user.signal.addEventListener("abort", () => controller.abort(user.signal.reason), { once: true });
try {
  const result = await searchWithSignal({ name, text }, signal); // rejects with AbortError (user) or TimeoutError (time)
} finally {
  dispose();
}
// platform alternative: AbortSignal.any([user.signal, AbortSignal.timeout(5_000)]) (Node >= 20.3; verified on Node 24, 2026-10-28)
```

Typed calls that do accept a signal: `searchPrincipals(params, signal?)`, `similarDocuments(id, name, signal?)`, `fetchUploadStatus(params, options)`, `principal.get(options)`. Authentication requests have their own 10 s timeout (`auth.timeoutMs`); the SDK never retries. Do not retry on 4xx; a `TimeoutError` or network error may be retried by your code.

## Several backends

```ts
const a = createAtomicClient({
  app: "a",
  backendUrl: "https://a.example.com",
  storagePrefix: "a:",
});
const b = createAtomicClient({
  app: "b",
  backendUrl: "https://b.example.com",
  storagePrefix: "b:",
});
const [ra, rb] = await Promise.allSettled([a.api.query.search(q), b.api.query.search(q)]);
```

`storagePrefix` isolates only the CSRF token in Web Storage; the JWT is an HttpOnly cookie that no prefix separates. Real isolation of two backends (distinct hosts or cookie paths, and what one logout does to the other) is explained, with a proxy recipe, in `node-and-proxy.md`, "Several backends behind one dev origin". Relevance scores are not comparable across backends. A client with no `httpAdapter` falls back to the page's SPFx client if one is registered: give a second backend its own adapter. Create clients once (module scope), not per call.

## Testing

```ts
import { createAtomicClient, AuthMode, type AtomicLogger } from "@sinequa/atomic";

const silent: AtomicLogger = { debug() {}, info() {}, warn() {}, error() {} };
const memory = () => {
  const m = new Map<string, string>();
  return {
    get: (k: string) => m.get(k) ?? null,
    set: (k: string, v: string) => void m.set(k, v),
    remove: (k: string) => void m.delete(k),
  };
};

function testClient(routes: Record<string, unknown>) {
  const calls: { url: string; body?: string }[] = [];
  const stubFetch: typeof fetch = async (input, init) => {
    const url = String(input);
    calls.push({ url, body: init?.body as string | undefined });
    const key = Object.keys(routes).find((k) => url.includes(k));
    if (!key) throw new Error(`Unstubbed request: ${url}`); // never let an unstubbed call succeed
    return new Response(JSON.stringify(routes[key]), {
      status: 200,
      headers: { "content-type": "application/json" },
    }); // a real Response, not a bare object
  };
  const client = createAtomicClient({
    app: "test",
    backendUrl: "https://backend",
    authMode: AuthMode.credentials(), // initializeConfig() then makes no request
    storagePrefix: `t${Math.random()}:`, // one prefix per test
    auth: { fetch: stubFetch, storage: { session: memory(), local: memory() }, logger: silent },
  });
  return { client, calls };
}
```

- One client per test; never share storage between tests. The stub must be a function (`typeof fetch`); bind real `fetch` if you wrap it (`globalThis.fetch.bind(globalThis)`).
- `httpAdapter` instead of `auth.fetch`: signature, what it receives and why it gets no `Authorization` header are in `authentication.md`, "Bearer in Node: transports, Authorization header, invalid tokens".
- Assert on the wire: request bodies carry `app`, `locale`, `noUserOverride`, `noAutoAuthentication` besides your payload; `api/v1/query` bodies are `{ query: {...} }`.
- Silence logging with `auth.logger` (or `configureLogger({ level: LogLevel.NONE })`), not by spying on `console` (the console methods are bound at import time).
- **Free functions and a stubbed global fetch.** The free functions (`fetchQuery`, ...) read `globalThis.fetch` at call time, so a test runner's global stub works for them (verified): `vi.stubGlobal("fetch", async (url, init) => new Response(JSON.stringify({ records: [] }), { status: 200, headers: { "Content-Type": "application/json" } }))`. It does **not** capture a client that was given `auth.fetch` or an `httpAdapter` (they bypass the global). Expect a body of `{ app, query: {...}, locale, noUserOverride: true, noAutoAuthentication: true }` (plus `"ui-language"` when `uiLanguage` is set; `locale` comes from `uiLanguage` or `navigator.language`, so set `uiLanguage: "en"` for stable tests) and the headers `Sinequa-Force-Camel-Case: true`, `accept: application/json`, `content-type: application/json` (plus `Authorization` in bearer mode without an adapter, and `Sinequa-csrf-token` once a token is stored). The mock may omit `aggregations`: `fetchQuery` post-processes them with `result.aggregations?.forEach` (verified), so a first-page-only or minimal mock works (`records` stays `undefined`, `nextPage` `undefined`).
- **Fake Sinequa over real HTTP** (proven in real projects, not tied to the SDK): start a local `http.createServer().listen(0)` that answers the few routes you need, and point a client at `http://127.0.0.1:<port>`. It exercises the real transport, headers and error mapping.
- **Record/replay (VCR, HAR)** (observed in a real project): match on method + path + normalised query/body; ignore volatile fields (`app`, `locale`, `$auditRecord`, `noAutoAuthentication`, `suppressErrors`, `t`); never replay `challenge`, `security.*`, `principal`, `usersettings`, `app` calls, nor 401/403 answers; log loudly whenever a "loose" fallback match is used.

### Node + bearer + httpAdapter (complete, runs as is with `tsx`)

```ts
import { createAtomicClient, AuthMode, UnauthorizedError, type HttpAdapter } from "@sinequa/atomic";

let tokenValid = true;
const calls: { method: string; url: string; headers: Headers; body?: string }[] = [];

const json = (data: unknown, status = 200) =>
  new Response(JSON.stringify(data), { status, headers: { "content-type": "application/json" } });

// HttpAdapter.fetch(url: string, { method: string; headers: Headers; body?: string; signal?: AbortSignal })
//   -> Promise<Response | AadHttpResponseLike>. No `credentials`, no `redirect` are passed.
const adapter: HttpAdapter = {
  async fetch(url, { method, headers, body }) {
    calls.push({ method, url, headers, body });
    const path = new URL(url, "https://backend").pathname; // url is a string, absolute when backendUrl is set
    if (!tokenValid && path !== "/api/v1/app")
      return json({ errorCode: 1, errorCodeText: "denied" }, 401);
    switch (path) {
      case "/api/v1/app":
        return json({}); // initializeConfig(): pre-login
      case "/api/v1/principal":
        return json({ name: "svc" }); // login(): probe, 2xx = signed in
      case "/api/v1/query":
        return json({
          page: 1,
          pageSize: 10,
          rowCount: 25,
          records: [{ id: "1", title: "t" }],
          aggregations: [],
        });
      default:
        throw new Error(`Unstubbed ${method} ${url}`); // fail loudly
    }
  },
};

const client = createAtomicClient({
  app: "test",
  backendUrl: "https://backend",
  authMode: AuthMode.bearer("tok", { sessionCookie: false }), // explicit: never rely on detection in Node
  httpAdapter: adapter, // with an adapter the SDK does NOT add `Authorization`: calls[i].headers.get("authorization") is null
  storagePrefix: "test:", // one per test
  auth: { logger: { debug() {}, info() {}, warn() {}, error() {} } },
});

await client.initializeConfig(); // GET /api/v1/app?app=test&preLogin=true (through the adapter)
console.log(await client.auth.login()); // true: GET /api/v1/principal?action=get; isAuthenticated() === true
const res = await client.api.query.search({ name: "q", text: "x" });
console.log(res.nextPage); // 2 (rowCount 25, pageSize 10, page 1)
// POST body: {"app":"test","query":{"name":"q","text":"x"},"locale":...,"noUserOverride":true,"noAutoAuthentication":true}

tokenValid = false; // token revoked
const events: string[] = [];
client.auth.on("sessionLost", (e) => events.push(e.reason));
await client.api.query
  .search({ name: "q" })
  .catch((e) => console.log(e instanceof UnauthorizedError)); // true
console.log(events); // ["noHook"]
```

To assert the `Authorization` header, use `auth: { fetch: stub }` instead of `httpAdapter` (the SDK then adds `Authorization: Bearer <token>`, and `stub(input: string, init)` receives it, plus `credentials: "include"` and `redirect: "manual"` on the probe). Without `sessionCookie: false`, `login()` first POSTs `security.webtoken`: answer `{ csrfToken: "x" }` (ends the sign-in) or an error status (falls through to the probe).

### Facet "load more" with a stub

```ts
const stub: typeof fetch = async (input, init) => {
  if (new URL(String(input)).pathname !== "/api/v1/query") throw new Error("unstubbed");
  const { query } = JSON.parse(String(init!.body));
  if (query.action === "aggregate") {
    // the answer of an aggregate call: no records, no page
    return json({
      id: "r",
      queryName: "q",
      attributes: {},
      aggregations: [
        {
          name: "Company",
          column: "company",
          items: [
            { value: "c11", count: 1 },
            { value: "c12", count: 1 },
          ],
        },
      ],
    });
  }
  const items = Array.from({ length: 11 }, (_, i) => ({ value: `c${i}`, count: 1 })); // count 10 asked + 1 sentinel
  return json({
    page: 3,
    pageSize: 10,
    rowCount: 100,
    records: [],
    aggregations: [{ name: "Company", column: "company", items }],
  });
};
// client = createAtomicClient({ ..., auth: { fetch: stub } }), json() as in the recipe above
// search -> agg.$hasMore === true (11 > 10); aggregate(agg, query) sends skip: 11 and returns 13 items, $hasMore false
```

### A 401 end to end: real 401, `UnauthorizedError`, renewal, retry

```ts
// renewBearer / withRenewal: the code in authentication.md ("Bearer lifetime, renewal and getting a token")
let valid = "aaa.bbb.ccc"; // the token the server now accepts
const seen: string[] = [];
const stub: typeof fetch = async (input, init) => {
  const path = new URL(String(input)).pathname;
  const auth = new Headers(init?.headers).get("authorization") ?? "";
  seen.push(`${path} ${auth}`);
  if (path === "/api/v1/security.webtoken")
    // the renewal itself: still accepted with the old bearer
    return json({ methodResult: "ok", token: { value: valid } });
  if (auth !== `Bearer ${valid}`) return json({ errorCode: 9, errorCodeText: "expired" }, 401); // a real 401 Response
  return json({ page: 1, pageSize: 10, rowCount: 0, records: [] });
};
// client = createAtomicClient({ app, backendUrl, authMode: AuthMode.bearer("old", { sessionCookie: false }), auth: { fetch: stub } })
const res = await withRenewal(client, () => client.api.query.search({ name: "q" }));
// seen: query Bearer old -> webtoken Bearer old -> query Bearer aaa.bbb.ccc ; res.rowCount === 0
```

Verified with this exact stub shape (Node 24): the first call rejects with `UnauthorizedError` (and emits `requestFailed`, `unauthorized`, `sessionLost` with `noHook`), the renewal call carries the old bearer, the retry carries the new one. To build errors by hand in a unit test without a stub fetch, see `api.md`, "Errors".

## Auth boot per mode

See `authentication.md` ("Boot recipes per mode") for credentials, OAuth/SAML return handling, SSO, bearer in browser and in Node.
