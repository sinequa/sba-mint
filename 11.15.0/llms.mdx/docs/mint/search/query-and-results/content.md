# Query and results (/mint/search/query-and-results)



No component in Mint calls the search endpoint. A search page describes what it wants, a gate
decides whether that description is worth sending, and a query hook does the rest — caching,
paging and error handling included. Knowing where each step lives is what makes the page
predictable.

<Callout title="Concept — query web service">
  A **query web service** is a named search configuration on the server: which index it looks at,
  which aggregations it computes, how many rows a page holds, and whether it accepts a search with
  no text at all. A query carries its `name` — that is the web service, never the text being
  searched for.
</Callout>

## How it works [#how-it-works]

Five steps, and two of them can stop everything.

```mermaid
flowchart TD
  A["URL parameters"] --> B["input signals, via withComponentInputBinding()"]
  B --> C["QueryParamsStore"]
  C --> D{"canSearch()?"}
  D -->|"no"| E["nothing below the search field renders, one toast"]
  D -->|"yes"| F["injectInfiniteQuery, enabled"]
  F --> G["fetchServerPage"]
  G --> H{"the server would refuse it?"}
  H -->|"yes"| I["reject — no request leaves"]
  H -->|"no"| J["QueryService.search()"]
  J --> K["records, aggregations — into the stores, then rendered"]
```

**The gate is `canSearch()`, and it gates the whole page.** When it is false, nothing below the
search field renders: no categories, no filters, no options, no result list.
Because there is no search — and a page rendered around a result that never existed is worse than
an empty one.

**The same rule lives in two places on purpose.** `canRunQuery()` is exported from
`src/config/fetch-server-page.ts` and used by both the page and the fetch function: one must
render nothing, the other must not fire a request the server would refuse with a 500, and the two
answers must never drift.

The rule is deliberately **not** strict. Text is enough, but so is a basket, and so is an applied
filter — each carries a scope of its own, so a text-less query is legitimate there. Only a query
with nothing at all needs the server's permission. A stricter version once made
`/search?b=<basket>` and filter-only searches resolve to "no results" on apps that refuse empty
searches.

**That permission is a backend setting, and it is per query.** It arrives in the app configuration
the client fetches at start-up — `CCApp.queries[<query-name>].allowEmptySearch`, a boolean — and
the application reads it through `appStore.allowEmptySearch(queryName)`. So two query web services
on the same app can disagree, and the gate answers differently depending on which one the route
resolves to. Nothing in this repository decides it; the administration does.

**Paging is a TanStack infinite query.** The key is the tab, the current parameters and the
impersonation state, so any of the three changing is a different search rather than a mutation of
this one. `enabled: canSearch()` is what keeps the request from leaving.

## Recipes [#recipes]

### Read the current result [#read-the-current-result]

The result belongs to the query, not to a store you have to find:

```ts title="src/app/pages/search/example.ts" partial
// Inside the search page component.
protected readonly total = computed(() => this.query.data()?.pages.at(0)?.rowCount ?? 0);
protected readonly records = computed(() => this.query.data()?.pages.flatMap(page => page.records ?? []) ?? []);
```

`pages` is every page fetched so far, in order — flatten it rather than reading the last one, or
infinite scroll shows only the most recent batch.

### Ask for the next page [#ask-for-the-next-page]

```ts title="src/app/pages/search/example.ts" partial
protected loadMore(): void {
  if (this.query.hasNextPage() && !this.query.isFetchingNextPage()) {
    void this.query.fetchNextPage();
  }
}
```

The guard matters: without it a scroll event fires several overlapping requests for the same page.

### Run a second, independent search [#run-a-second-independent-search]

Give it its own key. Anything sharing a key shares a cache entry, and two searches that differ
only in text with the same key overwrite each other's results.

## Pitfalls [#pitfalls]

<Accordions>
  <Accordion title="A broken backend renders as a page with no results">
    `QueryService.search()` **emits even when the request failed**, carrying the error as `$error` on
    the result rather than erroring the observable. TanStack Query signals failure by *rejecting*, so
    the two contracts have to be bridged — `fetchServerPage` throws `result.$error` explicitly.

    Resolve with the empty result instead and a 500 from the server arrives as a page that loaded
    correctly and found nothing. The user reads "no results found" and concludes their search was bad.
  </Accordion>

  <Accordion title="Every render throws, several times a second, until the page is closed">
    The historical shape of this: a refusal that *resolved* with `{} as Result`. That cast claims every
    field of the type — `records` and `aggregations` are not optional in it — while carrying none, so
    TanStack reported a **successful** search. The page then pushed the phantom result into the root
    `AggregationsStore`, calling `update(undefined)` on a signal typed `Aggregation[]`, and every
    consumer reading `aggregations().length` — Mint's own and the library's filter bar alike — threw on
    the next render. Once per change-detection tick, for as long as the page stayed open.

    Both refusals in `fetchServerPage` now **reject**. "No data" and "data that happens to be empty"
    have to stay tellable apart, and a cast that lies about a type is how they stop being.
  </Accordion>

  <Accordion title="A URL parameter is ignored, and only that one">
    Look for `??` where `||` was needed. The stores default several fields to the empty string rather
    than to `undefined` — `basket` is the one that bites — so a nullish fallback keeps `""` and never
    reaches the URL value behind it. `keys.basket || this.b()` is correct; `keys.basket ?? this.b()`
    silently ignores `?b=`.

    The general form: `??` is right when absent means undefined, wrong when absent means empty.
  </Accordion>

  <Accordion title="The first render fires a search with no text">
    Undefined parameters are **not** an empty search — they mean the URL has not been read yet. The
    page distinguishes the two: `currentKeys()` being `undefined` disables the query and suppresses the
    toast, because nothing has been refused yet.

    Treating that first tick as an empty search sends a query with no text at all, which is the exact
    request the gate exists to prevent.
  </Accordion>

  <Accordion title="The toast about empty searches shows a translation key">
    `searchBox.allowEmptySearch` instead of a sentence. The message is issued while the route is
    resolving, before the component that provides the `search-box` translation scope (provided by the library's search box) exists, and
    `translate` is synchronous — so it returns the key. `selectTranslate` loads the scope and then
    emits, which is why the notification uses it.
  </Accordion>
</Accordions>

## What's next [#whats-next]

<Cards>
  <Card title="The URL as state" href="/mint/search/url-state">
    The eight parameters, and the round trip between the address bar and the store.
  </Card>

  <Card title="Filters and facets" href="/mint/search/filters-and-facets">
    Where the `filters` part of a query comes from.
  </Card>

  <Card title="Text and paging, in the library" href="/atomic/search/text-and-paging">
    What the query object itself carries, and how to read pagination back from a result.
  </Card>
</Cards>
