# Query anatomy (/atomic/core/query)



A query is a plain object. You build it, you pass it, and nothing is hidden: there is no builder to learn and no
serialisation step of your own.

Only &#x2A;*`name`** is required. It identifies the *query web service* to run — the server-side configuration that
decides which indexes are searched, which facets are computed and which tabs exist. It does not name your
query.

```ts title="the smallest useful query" partial
const query: Query = { name: "<your-query>", text: "quarterly report" };
```

## `action` decides what comes back [#action-decides-what-comes-back]

This is the one property that changes the **type** of the response, and the one that surprises people.

```mermaid
flowchart LR
  q["Query"] --> a{"action"}
  a -->|"search (default)"| r["Result<br/><i>records + aggregations + paging</i>"]
  a -->|"aggregate"| ar["AggregateResult<br/><i>aggregations only</i>"]
  a -->|"open"| ro["Result<br/><i>one tree node expanded</i>"]
```

* **`search`** — the default. Documents *and* facet counts, with pagination.
* **`aggregate`** — pages through one aggregation's items, as a facet's "load more" does. The response carries
  `id`, `queryName`, `aggregations` and `attributes` **and nothing else**: no `records`, no `rowCount`, no
  `page`. Type it as `AggregateResult`.
* **`open`** — expands one node of a tree aggregation, listing its children.

Typing an `aggregate` response as a `Result` is how twelve absent fields come to look present. See
[Result anatomy](/atomic/core/result).

## Properties [#properties]

### Identity and text [#identity-and-text]

<TypeTable
  type="{
  name: {
    type: &#x22;string&#x22;,
    required: true,
    description: &#x22;The query web service to run. Conventionally _query; read app.defaultQueryName to be sure.&#x22;,
  },
  text: {
    type: &#x22;string&#x22;,
    description:
      &#x22;The full-text search. Accepts Sinequa's syntax: +[concept], \&#x22;exact phrase\&#x22;, /regex/, and - to exclude.&#x22;,
  },
  action: {
    type: '&#x22;&#x22; | &#x22;search&#x22; | &#x22;open&#x22; | &#x22;aggregate&#x22;',
    default: '&#x22;search&#x22;',
    description: &#x22;What to do. Changes the shape of the response — see above.&#x22;,
  },
  questionLanguage: {
    type: &#x22;string&#x22;,
    description: &#x22;The language the search terms are interpreted in, overriding automatic detection.&#x22;,
  },
  questionDefaultLanguage: {
    type: &#x22;string&#x22;,
    description: &#x22;Fallback language when questionLanguage is unset and detection is inconclusive.&#x22;,
  },
  neuralSearch: {
    type: &#x22;boolean&#x22;,
    default: &#x22;true when available&#x22;,
    description: &#x22;Turns vector retrieval and ranking off for this query. Answers and passages come from it.&#x22;,
  },
}"
/>

### Narrowing the results [#narrowing-the-results]

<TypeTable
  type="{
  filters: {
    type: &#x22;Filter | Filter[] | ExprFilter | LegacyFilter | LegacyFilter[]&#x22;,
    description:
      &#x22;The user's conditions. An array is an implicit AND. Build these with the filter helpers rather than by hand.&#x22;,
  },
  select: {
    type: &#x22;Select[]&#x22;,
    description:
      &#x22;The older mechanism: raw fielded expressions paired with a facet name. Still accepted; new code uses filters.&#x22;,
  },
  tab: {
    type: &#x22;string&#x22;,
    description: &#x22;The selected tab. Tabs come from the query web service's tabSearch configuration.&#x22;,
  },
  scope: {
    type: &#x22;string&#x22;,
    description: &#x22;A server-defined restriction of the corpus the user can switch between.&#x22;,
  },
  basket: {
    type: &#x22;string&#x22;,
    description: &#x22;Restricts results to the documents of a saved basket.&#x22;,
  },
  strictRefine: {
    type: &#x22;boolean&#x22;,
    description:
      &#x22;Keeps a filter from *enlarging* the result set — which the refine facet otherwise can. Requires queryId.&#x22;,
  },
  queryId: {
    type: &#x22;string&#x22;,
    description: &#x22;Taken from a previous result's attributes.queryid. Only meaningful with strictRefine.&#x22;,
  },
  removeDuplicates: {
    type: &#x22;boolean&#x22;,
    description: &#x22;Collapses duplicates. Requires nearhash or exacthash to be computed in the index.&#x22;,
  },
  globalRelevance: {
    type: &#x22;number&#x22;,
    description: &#x22;A relevance floor, 0 to 100, below which documents are dropped.&#x22;,
  },
}"
/>

### Paging and ordering [#paging-and-ordering]

<TypeTable
  type="{
  page: {
    type: &#x22;number&#x22;,
    default: &#x22;1&#x22;,
    description: &#x22;One-based. Page 0 does not exist.&#x22;,
  },
  pageSize: {
    type: &#x22;number&#x22;,
    description: &#x22;Documents per page. Defaults to the query web service's configured size.&#x22;,
  },
  sort: {
    type: &#x22;string&#x22;,
    description: &#x22;The name of a sorting choice from the query web service, not an SQL clause.&#x22;,
  },
  isFirstPage: {
    type: &#x22;boolean&#x22;,
    description:
      &#x22;Returns aggregations with no documents — for a home page's facets, or an advanced-search form's value lists.&#x22;,
  },
  orderBy: { type: &#x22;string&#x22;, description: &#x22;A raw ORDER BY clause. Prefer sort, which the server validates.&#x22; },
  groupBy: { type: &#x22;string&#x22;, description: &#x22;A raw GROUP BY clause.&#x22; },
}"
/>

### Aggregations [#aggregations]

<TypeTable
  type="{
  aggregations: {
    type: &#x22;Record<string, AggregationOptions> | string[]&#x22;,
    description:
      &#x22;With action: 'aggregate', an object giving skip and count per aggregation. As an array of names, the aggregations to evaluate.&#x22;,
  },
  open: {
    type: &#x22;Open[]&#x22;,
    description:
      &#x22;With action: 'open', the tree nodes whose children to return — an expression and the aggregation it belongs to.&#x22;,
  },
}"
/>

### Relevance tuning [#relevance-tuning]

Raw engine clauses, passed through untouched. Reach for them only with a reason from whoever tuned the index:
`documentWeight`, `textPartWeights`, `relevanceTransforms`, `spellingCorrectionMode`,
`spellingCorrectionFilter`.

`spellingCorrectionMode` is the one with a visible effect: it decides whether the corrected query is *run* or
merely *suggested*, which is what `result.didYouMean` reports.

## Recipes [#recipes]

### Page through the results [#page-through-the-results]

<CodeSample id="query-paging" title="Next and previous page">
  <Lang value="js">
    ```ts title="src/paging.ts"
    import { createAtomicClient } from "@sinequa/atomic";
    import type { Query, Result, ResultPages } from "@sinequa/atomic";

    const client = createAtomicClient({
      app: "<your-app>",
      backendUrl: "https://<your-sinequa-server>",
    });

    await client.initializeConfig();
    await client.auth.login();

    const base: Query = { name: "<your-query>", text: "quarterly report", pageSize: 10 };

    let page = 1;
    let result: Result & ResultPages = await client.api.query.search({ ...base, page });

    // fetchQuery computes these for you from the response — no arithmetic needed, and
    // they are undefined rather than NaN when the response carries no pagination.
    while (result.nextPage) {
      page = result.nextPage;
      result = await client.api.query.search({ ...base, page });
      console.log(`page ${result.page}: ${result.records.length} of ${result.rowCount}`);
    }
    ```
  </Lang>

  <Lang value="angular">
    ```ts title="src/app/paged-results.component.ts"
    import { ChangeDetectionStrategy, Component, inject, resource, signal } from "@angular/core";
    import { SINEQUA } from "./sinequa";

    @Component({
      selector: "app-paged-results",
      changeDetection: ChangeDetectionStrategy.OnPush,
      template: `
        @if (results.value(); as result) {
          <p>Page {{ result.page }} — {{ result.rowCount }} document(s)</p>

          <button type="button" [disabled]="!result.previousPage" (click)="go(result.previousPage)">
            Previous
          </button>
          <button type="button" [disabled]="!result.nextPage" (click)="go(result.nextPage)">Next</button>

          <ol>
            @for (record of result.records; track record.id) {
              <li>{{ record.title }}</li>
            }
          </ol>
        }
      `,
    })
    export class PagedResultsComponent {
      private readonly client = inject(SINEQUA);
      readonly page = signal(1);

      readonly results = resource({
        params: () => ({ page: this.page() }),
        loader: ({ params }) =>
          this.client.api.query.search({
            name: "<your-query>",
            text: "quarterly report",
            pageSize: 10,
            page: params.page,
          }),
      });

      /** nextPage and previousPage are undefined at the ends, so the guard is enough. */
      go(page: number | undefined) {
        if (page) this.page.set(page);
      }
    }
    ```
  </Lang>

  <Lang value="react">
    ```tsx title="src/PagedResults.tsx"
    import type { Result } from "@sinequa/atomic";
    import { useEffect, useState } from "react";
    import { ready, sinequa } from "./sinequa";

    export function PagedResults() {
      const [page, setPage] = useState(1);
      const [result, setResult] = useState<Result & { nextPage?: number; previousPage?: number }>();

      useEffect(() => {
        let active = true;
        ready
          .then(() =>
            sinequa.api.query.search({
              name: "<your-query>",
              text: "quarterly report",
              pageSize: 10,
              page,
            }),
          )
          .then((next) => active && setResult(next));
        return () => {
          active = false;
        };
      }, [page]);

      if (!result) return <p>Searching…</p>;

      return (
        <>
          <p>
            Page {result.page} — {result.rowCount} document(s)
          </p>

          {/* undefined at the ends, so disabling on falsy is correct */}
          <button type="button" disabled={!result.previousPage} onClick={() => setPage(result.previousPage!)}>
            Previous
          </button>
          <button type="button" disabled={!result.nextPage} onClick={() => setPage(result.nextPage!)}>
            Next
          </button>

          <ol>
            {result.records.map((record) => (
              <li key={record.id}>{record.title}</li>
            ))}
          </ol>
        </>
      );
    }
    ```
  </Lang>
</CodeSample>

### Facets without documents [#facets-without-documents]

A home page showing only facet counts, or an advanced-search form populating its value lists:

```ts title="aggregations only" partial
const result = await client.api.query.search({
  name: "<your-query>",
  isFirstPage: true, // no records come back; aggregations do
});
```

### Load more items of one facet [#load-more-items-of-one-facet]

This is the `aggregate` action, and the response is **not** a `Result`:

```ts title="paging one aggregation" partial
import type { Aggregation } from "@sinequa/atomic";

// `aggregate` on the client returns the aggregation, refilled with the next slice.
const more: Aggregation = await client.api.query.aggregate(aggregation, {
  name: "<your-query>",
  text: "quarterly report",
});
```

See [Aggregations](/atomic/search/aggregations) for skip, count and the `$hasMore` flag.

## Pitfalls [#pitfalls]

<Accordions>
  <Accordion title="page is one-based, and some helpers are not">
    `page: 1` is the first page. Nothing rejects `page: 0`, and it does not mean "the first page".

    Worth knowing if you serialise search state into the URL: `getQueryPageFromUrl` defaults to `0` when the
    parameter is absent, which is not a valid page. Treat a falsy value as "page 1" yourself.
  </Accordion>

  <Accordion title="An array of filters is an AND, not an OR">
    ```ts title="two conditions, both required" partial
    filters: [filter.eq("docformat", "pdf"), filter.gte("size", 1000)];
    ```

    For an OR, build it explicitly with `filter.or(...)`. For several values of the *same* column, `filter.in` is
    better than an OR of equalities.
  </Accordion>

  <Accordion title="sort takes a name, not an SQL clause">
    `sort` is the `name` of a sorting choice configured on the query web service — `"relevance"`, `"date"`,
    whatever the administrator called it. Read the list from `app.queries[name].sortingChoices`.

    `orderBy` is the raw clause, and it bypasses that configuration. Use it only when you have a reason the server
    side cannot express.
  </Accordion>

  <Accordion title="strictRefine without queryId does nothing useful">
    Strict refine keeps the result set from growing when a filter is added — the refine facet's case. It needs to
    know which result set to compare against, and that identity comes from the previous response:

    ```ts title="carrying the query id forward" partial
    const next = await client.api.query.search({
      name: "<your-query>",
      text,
      filters,
      strictRefine: true,
      queryId: previous.attributes.queryid,
    });
    ```
  </Accordion>

  <Accordion title="The response carries more than Result declares">
    `fetchQuery` — and `client.api.query.search` — return the server's `Result` **plus** `nextPage` and
    `previousPage`, computed from the response. Both are in the declared return type, so an annotation is all it
    takes:

    ```ts title="typing what comes back" partial
    import type { Result, ResultPages } from "@sinequa/atomic";

    const result: Result & ResultPages = await client.api.query.search(query);
    ```

    Before 2.5.0 the signature said `Result` alone and reaching the pagination fields took a cast
    (`as Result & ResultPages`). Existing casts still compile — they are simply redundant now.
  </Accordion>
</Accordions>

## What's next [#whats-next]

<Cards>
  <Card title="Result anatomy" href="/atomic/core/result">
    What comes back, and how a failed request differs from an empty result.
  </Card>

  <Card title="Filtering results" href="/atomic/search/filters">
    Building the filters property from user interaction.
  </Card>

  <Card title="Query syntax" href="/atomic/search/query-syntax">
    Concepts, exact phrases and exclusions inside text.
  </Card>
</Cards>
