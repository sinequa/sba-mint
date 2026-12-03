import{r as e}from"./rolldown-runtime-XKyaHtl9.js";import{t}from"./jsx-runtime-LKYXHABd.js";var n=e(t()),r={title:`Query`,description:`Run a search, tell a failed request apart from a genuine zero results, and page through a result — the service every result-rendering component in this library sits on top of.`,icon:`Search`},i=`

\`QueryService\` is the one place a search actually happens: it turns a \`Query\` into a request, exposes the last
\`Result\` and its failure state as signals, and moves between pages. Almost every other component in this
section — sorting, spelling correction, missing terms — reads the \`Result\` this service produced rather than
issuing a request of its own.

<Callout title="Concept — Result vs. failure">
  A search that fails still resolves to a \`Result\` — the request never throws — with the failure captured on
  \`$error\` instead. An empty \`records\` array is ambiguous by itself: it means "the corpus matched nothing" on a
  successful request, and "something went wrong" on a failed one. Check \`$error\` first, always.
</Callout>

## Minimal example [#minimal-example]

<CodeSample id="query-basic" title="Search, and tell a failure apart from zero results">
  <Lang value="angular">
    \`\`\`ts title="results.component.ts"
    import { Component, inject } from "@angular/core";
    import { QueryService } from "@sinequa/atomic-angular";

    @Component({
      selector: "results-component",
      template: \`
        @if (queryService.failure(); as error) {
          <p>Search failed: {{ error.message }}</p>
        } @else if (queryService.result().rowCount === 0) {
          <p>No results</p>
        } @else {
          <ul>
            @for (record of queryService.result().records; track record.id) {
              <li>{{ record.title }}</li>
            }
          </ul>
        }
      \`,
    })
    export class ResultsComponent {
      protected readonly queryService = inject(QueryService);

      constructor() {
        this.queryService.search({ text: "quarterly report" }).subscribe();
      }
    }
    \`\`\`
  </Lang>
</CodeSample>

## How it works [#how-it-works]

<Mermaid
  svg="<svg xmlns=&#x22;http://www.w3.org/2000/svg&#x22; viewBox=&#x22;0 0 621.406 679.079&#x22; width=&#x22;621.406&#x22; height=&#x22;679.079&#x22; style=&#x22;--bg:var(--color-fd-card);--fg:var(--color-fd-foreground);--line:var(--color-fd-muted-foreground);--accent:var(--color-fd-primary);--muted:var(--color-fd-muted-foreground);--surface:var(--color-fd-secondary);--border:color-mix(in oklab, var(--color-fd-muted-foreground) 70%, var(--color-fd-border))&#x22;>
<style>
  
  text { font-family: inherit; }
  svg {
    /* Derived from --bg and --fg (overridable via --line, --accent, etc.) */
    --_text:          var(--fg);
    --_text-sec:      var(--muted, color-mix(in srgb, var(--fg) 60%, var(--bg)));
    --_text-muted:    var(--muted, color-mix(in srgb, var(--fg) 40%, var(--bg)));
    --_text-faint:    color-mix(in srgb, var(--fg) 25%, var(--bg));
    --_line:          var(--line, color-mix(in srgb, var(--fg) 50%, var(--bg)));
    --_arrow:         var(--accent, color-mix(in srgb, var(--fg) 85%, var(--bg)));
    --_node-fill:     var(--surface, color-mix(in srgb, var(--fg) 3%, var(--bg)));
    --_node-stroke:   var(--border, color-mix(in srgb, var(--fg) 20%, var(--bg)));
    --_group-fill:    var(--bg);
    --_group-hdr:     color-mix(in srgb, var(--fg) 5%, var(--bg));
    --_inner-stroke:  color-mix(in srgb, var(--fg) 12%, var(--bg));
    --_key-badge:     color-mix(in srgb, var(--fg) 10%, var(--bg));
  }
</style>
<defs>
  <marker id=&#x22;arrowhead&#x22; markerWidth=&#x22;8&#x22; markerHeight=&#x22;5&#x22; refX=&#x22;7&#x22; refY=&#x22;2.5&#x22; orient=&#x22;auto&#x22;>
    <polygon points=&#x22;0 0, 8 2.5, 0 5&#x22; fill=&#x22;var(--_arrow)&#x22; stroke=&#x22;var(--_arrow)&#x22; stroke-width=&#x22;0.75&#x22; stroke-linejoin=&#x22;round&#x22; />
  </marker>
  <marker id=&#x22;arrowhead-start&#x22; markerWidth=&#x22;8&#x22; markerHeight=&#x22;5&#x22; refX=&#x22;1&#x22; refY=&#x22;2.5&#x22; orient=&#x22;auto-start-reverse&#x22;>
    <polygon points=&#x22;8 0, 0 2.5, 8 5&#x22; fill=&#x22;var(--_arrow)&#x22; stroke=&#x22;var(--_arrow)&#x22; stroke-width=&#x22;0.75&#x22; stroke-linejoin=&#x22;round&#x22; />
  </marker>
</defs>
<polyline class=&#x22;edge&#x22; data-from=&#x22;Call&#x22; data-to=&#x22;Merge&#x22; data-style=&#x22;solid&#x22; data-arrow-start=&#x22;false&#x22; data-arrow-end=&#x22;true&#x22; points=&#x22;294.401,44.900000000000006 294.401,92.9&#x22; fill=&#x22;none&#x22; stroke=&#x22;var(--_line)&#x22; stroke-width=&#x22;1&#x22; marker-end=&#x22;url(#arrowhead)&#x22; />
<polyline class=&#x22;edge&#x22; data-from=&#x22;Merge&#x22; data-to=&#x22;Request&#x22; data-style=&#x22;solid&#x22; data-arrow-start=&#x22;false&#x22; data-arrow-end=&#x22;true&#x22; points=&#x22;294.401,129.8 294.40099999999995,177.8&#x22; fill=&#x22;none&#x22; stroke=&#x22;var(--_line)&#x22; stroke-width=&#x22;1&#x22; marker-end=&#x22;url(#arrowhead)&#x22; />
<polyline class=&#x22;edge&#x22; data-from=&#x22;Request&#x22; data-to=&#x22;Response&#x22; data-style=&#x22;solid&#x22; data-arrow-start=&#x22;false&#x22; data-arrow-end=&#x22;true&#x22; points=&#x22;294.40099999999995,214.70000000000002 294.40099999999995,262.70000000000005&#x22; fill=&#x22;none&#x22; stroke=&#x22;var(--_line)&#x22; stroke-width=&#x22;1&#x22; marker-end=&#x22;url(#arrowhead)&#x22; />
<polyline class=&#x22;edge&#x22; data-from=&#x22;Response&#x22; data-to=&#x22;Failed&#x22; data-style=&#x22;solid&#x22; data-arrow-start=&#x22;false&#x22; data-arrow-end=&#x22;true&#x22; data-label=&#x22;no&#x22; points=&#x22;262.5378333333333,422.0158333333334 262.5378333333333,465.879 136.0495,465.879 136.0495,546.179&#x22; fill=&#x22;none&#x22; stroke=&#x22;var(--_line)&#x22; stroke-width=&#x22;1&#x22; marker-end=&#x22;url(#arrowhead)&#x22; />
<polyline class=&#x22;edge&#x22; data-from=&#x22;Response&#x22; data-to=&#x22;Ok&#x22; data-style=&#x22;solid&#x22; data-arrow-start=&#x22;false&#x22; data-arrow-end=&#x22;true&#x22; data-label=&#x22;yes&#x22; points=&#x22;326.26416666666665,422.0158333333333 326.26416666666665,465.879 452.7525,465.879 452.7525,546.179&#x22; fill=&#x22;none&#x22; stroke=&#x22;var(--_line)&#x22; stroke-width=&#x22;1&#x22; marker-end=&#x22;url(#arrowhead)&#x22; />
<polyline class=&#x22;edge&#x22; data-from=&#x22;Failed&#x22; data-to=&#x22;Signal&#x22; data-style=&#x22;solid&#x22; data-arrow-start=&#x22;false&#x22; data-arrow-end=&#x22;true&#x22; points=&#x22;136.0495,583.079 136.0495,607.079 294.40099999999995,607.079 294.40099999999995,631.079&#x22; fill=&#x22;none&#x22; stroke=&#x22;var(--_line)&#x22; stroke-width=&#x22;1&#x22; marker-end=&#x22;url(#arrowhead)&#x22; />
<polyline class=&#x22;edge&#x22; data-from=&#x22;Ok&#x22; data-to=&#x22;Signal&#x22; data-style=&#x22;solid&#x22; data-arrow-start=&#x22;false&#x22; data-arrow-end=&#x22;true&#x22; points=&#x22;452.75249999999994,583.079 452.75249999999994,607.079 294.40099999999995,607.079 294.40099999999995,631.079&#x22; fill=&#x22;none&#x22; stroke=&#x22;var(--_line)&#x22; stroke-width=&#x22;1&#x22; marker-end=&#x22;url(#arrowhead)&#x22; />
<g class=&#x22;edge-label&#x22; data-from=&#x22;Response&#x22; data-to=&#x22;Failed&#x22; data-label=&#x22;no&#x22;>
  <rect x=&#x22;121.04950000000001&#x22; y=&#x22;472.879&#x22; width=&#x22;29.53&#x22; height=&#x22;30.3&#x22; rx=&#x22;2&#x22; ry=&#x22;2&#x22; fill=&#x22;var(--bg)&#x22; stroke=&#x22;var(--_inner-stroke)&#x22; stroke-width=&#x22;1&#x22; />
  <text x=&#x22;135.8145&#x22; y=&#x22;488.029&#x22; text-anchor=&#x22;middle&#x22; font-size=&#x22;11&#x22; font-weight=&#x22;400&#x22; fill=&#x22;var(--_text-sec)&#x22; dy=&#x22;3.8499999999999996&#x22;>no</text>
</g>
<g class=&#x22;edge-label&#x22; data-from=&#x22;Response&#x22; data-to=&#x22;Ok&#x22; data-label=&#x22;yes&#x22;>
  <rect x=&#x22;434.7525&#x22; y=&#x22;472.879&#x22; width=&#x22;35.47&#x22; height=&#x22;30.3&#x22; rx=&#x22;2&#x22; ry=&#x22;2&#x22; fill=&#x22;var(--bg)&#x22; stroke=&#x22;var(--_inner-stroke)&#x22; stroke-width=&#x22;1&#x22; />
  <text x=&#x22;452.4875&#x22; y=&#x22;488.029&#x22; text-anchor=&#x22;middle&#x22; font-size=&#x22;11&#x22; font-weight=&#x22;400&#x22; fill=&#x22;var(--_text-sec)&#x22; dy=&#x22;3.8499999999999996&#x22;>yes</text>
</g>
<g class=&#x22;node&#x22; data-id=&#x22;Call&#x22; data-label=&#x22;search(partialQuery)&#x22; data-shape=&#x22;rectangle&#x22;>
  <rect x=&#x22;211.18199999999996&#x22; y=&#x22;8&#x22; width=&#x22;166.43800000000005&#x22; height=&#x22;36.900000000000006&#x22; rx=&#x22;0&#x22; ry=&#x22;0&#x22; fill=&#x22;var(--_node-fill)&#x22; stroke=&#x22;var(--_node-stroke)&#x22; stroke-width=&#x22;0.75&#x22; />
  <text x=&#x22;294.40099999999995&#x22; y=&#x22;26.450000000000003&#x22; text-anchor=&#x22;middle&#x22; font-size=&#x22;13&#x22; font-weight=&#x22;500&#x22; fill=&#x22;var(--_text)&#x22; dy=&#x22;4.55&#x22;>search(partialQuery)</text>
</g>
<g class=&#x22;node&#x22; data-id=&#x22;Merge&#x22; data-label=&#x22;merge with QueryParamsStore, unless includeQueryParams=false&#x22; data-shape=&#x22;rectangle&#x22;>
  <rect x=&#x22;79.28400000000003&#x22; y=&#x22;92.9&#x22; width=&#x22;430.2339999999999&#x22; height=&#x22;36.900000000000006&#x22; rx=&#x22;0&#x22; ry=&#x22;0&#x22; fill=&#x22;var(--_node-fill)&#x22; stroke=&#x22;var(--_node-stroke)&#x22; stroke-width=&#x22;0.75&#x22; />
  <text x=&#x22;294.401&#x22; y=&#x22;111.35000000000001&#x22; text-anchor=&#x22;middle&#x22; font-size=&#x22;13&#x22; font-weight=&#x22;500&#x22; fill=&#x22;var(--_text)&#x22; dy=&#x22;4.55&#x22;>merge with QueryParamsStore, unless includeQueryParams=false</text>
</g>
<g class=&#x22;node&#x22; data-id=&#x22;Request&#x22; data-label=&#x22;HTTP request&#x22; data-shape=&#x22;rectangle&#x22;>
  <rect x=&#x22;231.5595&#x22; y=&#x22;177.8&#x22; width=&#x22;125.68299999999998&#x22; height=&#x22;36.900000000000006&#x22; rx=&#x22;0&#x22; ry=&#x22;0&#x22; fill=&#x22;var(--_node-fill)&#x22; stroke=&#x22;var(--_node-stroke)&#x22; stroke-width=&#x22;0.75&#x22; />
  <text x=&#x22;294.401&#x22; y=&#x22;196.25&#x22; text-anchor=&#x22;middle&#x22; font-size=&#x22;13&#x22; font-weight=&#x22;500&#x22; fill=&#x22;var(--_text)&#x22; dy=&#x22;4.55&#x22;>HTTP request</text>
</g>
<g class=&#x22;node&#x22; data-id=&#x22;Response&#x22; data-label=&#x22;Request succeeded?&#x22; data-shape=&#x22;diamond&#x22;>
  <polygon points=&#x22;294.40099999999995,262.70000000000005 389.99049999999994,358.28950000000003 294.40099999999995,453.879 198.81149999999997,358.28950000000003&#x22; fill=&#x22;var(--_node-fill)&#x22; stroke=&#x22;var(--_node-stroke)&#x22; stroke-width=&#x22;0.75&#x22; />
  <text x=&#x22;294.40099999999995&#x22; y=&#x22;358.28950000000003&#x22; text-anchor=&#x22;middle&#x22; font-size=&#x22;13&#x22; font-weight=&#x22;500&#x22; fill=&#x22;var(--_text)&#x22; dy=&#x22;4.55&#x22;>Request succeeded?</text>
</g>
<g class=&#x22;node&#x22; data-id=&#x22;Failed&#x22; data-label=&#x22;Result with $error set, empty records&#x22; data-shape=&#x22;rectangle&#x22;>
  <rect x=&#x22;8&#x22; y=&#x22;546.179&#x22; width=&#x22;256.099&#x22; height=&#x22;36.900000000000006&#x22; rx=&#x22;0&#x22; ry=&#x22;0&#x22; fill=&#x22;var(--_node-fill)&#x22; stroke=&#x22;var(--_node-stroke)&#x22; stroke-width=&#x22;0.75&#x22; />
  <text x=&#x22;136.0495&#x22; y=&#x22;564.629&#x22; text-anchor=&#x22;middle&#x22; font-size=&#x22;13&#x22; font-weight=&#x22;500&#x22; fill=&#x22;var(--_text)&#x22; dy=&#x22;4.55&#x22;>Result with $error set, empty records</text>
</g>
<g class=&#x22;node&#x22; data-id=&#x22;Ok&#x22; data-label=&#x22;Result with records, rowCount, $error undefined&#x22; data-shape=&#x22;rectangle&#x22;>
  <rect x=&#x22;292.099&#x22; y=&#x22;546.179&#x22; width=&#x22;321.30699999999996&#x22; height=&#x22;36.900000000000006&#x22; rx=&#x22;0&#x22; ry=&#x22;0&#x22; fill=&#x22;var(--_node-fill)&#x22; stroke=&#x22;var(--_node-stroke)&#x22; stroke-width=&#x22;0.75&#x22; />
  <text x=&#x22;452.75249999999994&#x22; y=&#x22;564.629&#x22; text-anchor=&#x22;middle&#x22; font-size=&#x22;13&#x22; font-weight=&#x22;500&#x22; fill=&#x22;var(--_text)&#x22; dy=&#x22;4.55&#x22;>Result with records, rowCount, $error undefined</text>
</g>
<g class=&#x22;node&#x22; data-id=&#x22;Signal&#x22; data-label=&#x22;result signal / failure computed&#x22; data-shape=&#x22;rectangle&#x22;>
  <rect x=&#x22;185.61749999999998&#x22; y=&#x22;631.079&#x22; width=&#x22;217.56699999999998&#x22; height=&#x22;36.900000000000006&#x22; rx=&#x22;0&#x22; ry=&#x22;0&#x22; fill=&#x22;var(--_node-fill)&#x22; stroke=&#x22;var(--_node-stroke)&#x22; stroke-width=&#x22;0.75&#x22; />
  <text x=&#x22;294.40099999999995&#x22; y=&#x22;649.529&#x22; text-anchor=&#x22;middle&#x22; font-size=&#x22;13&#x22; font-weight=&#x22;500&#x22; fill=&#x22;var(--_text)&#x22; dy=&#x22;4.55&#x22;>result signal / failure computed</text>
</g>
</svg>"
  chart="flowchart TD
    Call[&#x22;search(partialQuery)&#x22;] --> Merge[&#x22;merge with QueryParamsStore, unless includeQueryParams=false&#x22;]
    Merge --> Request[&#x22;HTTP request&#x22;]
    Request --> Response{&#x22;Request succeeded?&#x22;}
    Response -->|no| Failed[&#x22;Result with $error set, empty records&#x22;]
    Response -->|yes| Ok[&#x22;Result with records, rowCount, $error undefined&#x22;]
    Failed --> Signal[&#x22;result signal / failure computed&#x22;]
    Ok --> Signal"
/>

\`search()\` still returns an \`Observable<Result>\` for callers that want to compose it, but the same \`Result\`
also lands on the \`result\` signal (and \`failure\`, \`result().$error\`) — which is what a template reads instead
of subscribing manually. **The observable never errors**: a failed request still emits, because throwing would
cancel the navigation of any route resolver built on this service, which historically rendered an empty page
instead.

<Callout title="A global toast is not a substitute">
  \`provideAtomicNotifications()\` (see [Notify failed requests as
  toasts](/atomic-angular/integration/atomic-notifications)) surfaces a failed request to the *user* as a toast — only for
  HTTP statuses \`400\`, \`403\`, \`500\` and \`503\`, and only if your application renders the \`notification\` event — but that leaves the *component* still rendering "0 results" underneath unless it also checks
  \`$error\` itself. The two are complementary, not either/or.
</Callout>

## Who runs the search [#who-runs-the-search]

Nothing in the library re-runs the main search when the query state changes. \`<Aggregation>\`, \`<applied-filters>\`,
\`<sort-selector>\`, \`<navbar-tabs>\` and \`gotoPage()\` only write to \`QueryParamsStore\` or to the URL (the store
mutations sync the URL unless you pass \`syncUrl: false\`); the **page** is the one that calls \`QueryService.search()\`. The pattern: the URL (route inputs or
\`queryParams\`) feeds the store, the store merges into the query, and the page triggers the search.

<CodeSample id="query-page-owns-search" title="A page that re-runs the search when the URL changes">
  <Lang value="angular">
    \`\`\`ts title="search-page.component.ts"
    import { Component, inject } from "@angular/core";
    import { takeUntilDestroyed } from "@angular/core/rxjs-interop";
    import { ActivatedRoute, Router } from "@angular/router";
    import { QueryParamsStore, QueryService } from "@sinequa/atomic-angular";

    @Component({
      selector: "search-page",
      template: \`<p>{{ queryService.result().rowCount }} results</p>\`,
    })
    export class SearchPageComponent {
      protected readonly queryService = inject(QueryService);
      private readonly queryParams = inject(QueryParamsStore);
      private readonly route = inject(ActivatedRoute);
      private readonly router = inject(Router);

      constructor() {
        this.route.queryParams.pipe(takeUntilDestroyed()).subscribe(() => {
          // URL -> store: a deep link or the back button, without writing the URL back
          this.queryParams.setFromUrl(this.router.url);
          // store -> search: the page, and only the page, runs it
          this.queryService.search().subscribe();
        });
      }
    }
    \`\`\`
  </Lang>
</CodeSample>

Every facet, filter chip, sort choice and pager then works by changing the URL, and this one subscription is the
single place a search starts. Without it, applying a filter updates the badges and the URL but the results stay
as they were.

## Recipes [#recipes]

### Paging through a result [#paging-through-a-result]

<CodeSample id="query-paging" title="Next/previous page">
  <Lang value="angular">
    \`\`\`ts title="pager.component.ts"
    import { Component, inject } from "@angular/core";
    import { QueryService } from "@sinequa/atomic-angular";

    @Component({
      selector: "pager-component",
      template: \`
        <button type="button" (click)="queryService.gotoPage(currentPage() - 1)" [disabled]="currentPage() <= 1">
          Previous
        </button>
        <button type="button" (click)="queryService.gotoPage(currentPage() + 1)">Next</button>
      \`,
    })
    export class PagerComponent {
      protected readonly queryService = inject(QueryService);
      protected readonly currentPage = () => this.queryService.result().page ?? 1;
    }
    \`\`\`
  </Lang>
</CodeSample>

### Running several queries in parallel [#running-several-queries-in-parallel]

<CodeSample id="query-bulk" title="Compare two searches at once">
  <Lang value="angular">
    \`\`\`ts title="compare.component.ts"
    import { Component, inject } from "@angular/core";
    import { QueryService } from "@sinequa/atomic-angular";
    import type { Query } from "@sinequa/atomic";

    @Component({
      selector: "compare-component",
      template: \`\`,
    })
    export class CompareComponent {
      private readonly queryService = inject(QueryService);

      protected compare(a: Query, b: Query) {
        this.queryService.bulkSearch([a, b]).subscribe(([resultA, resultB]) => {
          console.log(resultA.rowCount, resultB.rowCount);
        });
      }
    }
    \`\`\`
  </Lang>
</CodeSample>

Results come back in the same order as the input queries — index them by position, not by matching them back
to a query afterward.

## Options [#options]

<TypeTable
  type="{
  &#x22;search(q?, includeQueryParams?, audit?)&#x22;: {
    type: &#x22;(q?: Partial<Query>, includeQueryParams?: boolean, audit?: AuditEvents): Observable<Result>&#x22;,
    description: &#x22;includeQueryParams (default true) merges the current URL query params automatically.&#x22;,
  },
  &#x22;bulkSearch(q, audit?)&#x22;: { type: &#x22;(q: Query[], audit?: AuditEvents): Observable<Result[]>&#x22; },
  &#x22;gotoPage(page)&#x22;: { type: &#x22;(page: number): void&#x22;, description: &#x22;Patches the page in QueryParamsStore (and the URL). It does not search: the page must.&#x22; },
  result: { type: &#x22;Signal<Result>&#x22;, description: &#x22;The last result, whether it succeeded or failed.&#x22; },
  failure: { type: &#x22;Signal<ApiError | undefined>&#x22;, description: &#x22;result().$error — set only on a failed request.&#x22; },
}"
/>

## Pitfalls [#pitfalls]

<Accordions>
  <Accordion title="A malformed filter shows as &#x22;0 results&#x22; instead of an error">
    You checked \`records.length\` (or \`rowCount\`) without checking \`$error\` first — both a genuine zero-match and a
    failed request (a 500 on a bad filter, most often) arrive as an empty \`records\` array. Check \`failure()\`
    (or \`result().$error\`) before drawing any conclusion from an empty result.
  </Accordion>

  <Accordion title="Applying a filter, a sort or a page changes the URL but the results do not move">
    Nothing in the library runs the main search on a state change: the page must. See [Who runs the
    search](#who-runs-the-search).
  </Accordion>

  <Accordion title="QueryParamsStore.basket() is empty, not undefined">
    The store's default for \`basket\` (and \`text\`, \`sort\`, \`tab\`, \`name\`, \`id\`) is the empty string \`""\`, not
    \`undefined\`. Test it with \`||\` (\`basket() || fallback\`), not \`??\`, which keeps the \`""\`. The URL key is \`b\`.
  </Accordion>

  <Accordion title="patch({ id: undefined }) leaves ?id= in the URL">
    The store never writes \`id\` to the URL: its URL keys are \`q\`, \`f\`, \`p\`, \`s\`, \`t\`, \`b\` and \`n\`. \`patch({ id })\` and
    \`patch({ id: undefined })\` only change the store state, and with the router's \`merge\` handling an \`?id=\` already
    in the URL stays there. Remove it yourself with a navigation (\`router.navigate([], { queryParams: { id: null },
    queryParamsHandling: "merge" })\`).
  </Accordion>

  <Accordion title="Subscribing to search() throws, or the subscription silently never fires">
    It should not throw — the whole point of carrying the failure on \`$error\` is that \`search()\` never errors the
    observable. If nothing fires at all, check that the query actually reached the service (a route resolver that
    swallowed the query, most often), not this service's error handling.
  </Accordion>
</Accordions>

## What's next [#whats-next]

<Cards>
  <Card title="Autocomplete" href="/atomic-angular/results/autocomplete">
    Suggestions as the user types, before a search is even run.
  </Card>

  <Card title="Did You Mean" href="/atomic-angular/results/did-you-mean">
    Turn a corrected result's didYouMean property into the right message.
  </Card>
</Cards>
`,a={contents:[{heading:void 0,content:"`QueryService` is the one place a search actually happens: it turns a `Query` into a request, exposes the last\n`Result` and its failure state as signals, and moves between pages. Almost every other component in this\nsection — sorting, spelling correction, missing terms — reads the `Result` this service produced rather than\nissuing a request of its own."},{heading:void 0,content:'A search that fails still resolves to a `Result` — the request never throws — with the failure captured on\n`$error` instead. An empty `records` array is ambiguous by itself: it means "the corpus matched nothing" on a\nsuccessful request, and "something went wrong" on a failed one. Check `$error` first, always.'},{heading:`how-it-works`,content:"`search()` still returns an `Observable<Result>` for callers that want to compose it, but the same `Result`\nalso lands on the `result` signal (and `failure`, `result().$error`) — which is what a template reads instead\nof subscribing manually. **The observable never errors**: a failed request still emits, because throwing would\ncancel the navigation of any route resolver built on this service, which historically rendered an empty page\ninstead."},{heading:`how-it-works`,content:'`provideAtomicNotifications()` (see Notify failed requests as\ntoasts) surfaces a failed request to the *user* as a toast — only for\nHTTP statuses `400`, `403`, `500` and `503`, and only if your application renders the `notification` event — but that leaves the *component* still rendering "0 results" underneath unless it also checks\n`$error` itself. The two are complementary, not either/or.'},{heading:`who-runs-the-search`,content:"Nothing in the library re-runs the main search when the query state changes. `<Aggregation>`, `<applied-filters>`,\n`<sort-selector>`, `<navbar-tabs>` and `gotoPage()` only write to `QueryParamsStore` or to the URL (the store\nmutations sync the URL unless you pass `syncUrl: false`); the **page** is the one that calls `QueryService.search()`. The pattern: the URL (route inputs or\n`queryParams`) feeds the store, the store merges into the query, and the page triggers the search."},{heading:`who-runs-the-search`,content:`Every facet, filter chip, sort choice and pager then works by changing the URL, and this one subscription is the
single place a search starts. Without it, applying a filter updates the badges and the URL but the results stay
as they were.`},{heading:`running-several-queries-in-parallel`,content:`Results come back in the same order as the input queries — index them by position, not by matching them back
to a query afterward.`},{heading:`options`,content:`<TypeTable
  type="{
  &#x22;search(q?, includeQueryParams?, audit?)&#x22;: {
    type: &#x22;(q?: Partial<Query>, includeQueryParams?: boolean, audit?: AuditEvents): Observable<Result>&#x22;,
    description: &#x22;includeQueryParams (default true) merges the current URL query params automatically.&#x22;,
  },
  &#x22;bulkSearch(q, audit?)&#x22;: { type: &#x22;(q: Query[], audit?: AuditEvents): Observable<Result[]>&#x22; },
  &#x22;gotoPage(page)&#x22;: { type: &#x22;(page: number): void&#x22;, description: &#x22;Patches the page in QueryParamsStore (and the URL). It does not search: the page must.&#x22; },
  result: { type: &#x22;Signal<Result>&#x22;, description: &#x22;The last result, whether it succeeded or failed.&#x22; },
  failure: { type: &#x22;Signal<ApiError | undefined>&#x22;, description: &#x22;result().$error — set only on a failed request.&#x22; },
}"
/>`},{heading:`pitfalls`,content:"You checked `records.length` (or `rowCount`) without checking `$error` first — both a genuine zero-match and a\nfailed request (a 500 on a bad filter, most often) arrive as an empty `records` array. Check `failure()`\n(or `result().$error`) before drawing any conclusion from an empty result."},{heading:`pitfalls`,content:`Nothing in the library runs the main search on a state change: the page must. See Who runs the
search.`},{heading:`pitfalls`,content:'The store\'s default for `basket` (and `text`, `sort`, `tab`, `name`, `id`) is the empty string `""`, not\n`undefined`. Test it with `||` (`basket() || fallback`), not `??`, which keeps the `""`. The URL key is `b`.'},{heading:`pitfalls`,content:'The store never writes `id` to the URL: its URL keys are `q`, `f`, `p`, `s`, `t`, `b` and `n`. `patch({ id })` and\n`patch({ id: undefined })` only change the store state, and with the router\'s `merge` handling an `?id=` already\nin the URL stays there. Remove it yourself with a navigation (`router.navigate([], { queryParams: { id: null },\nqueryParamsHandling: "merge" })`).'},{heading:`pitfalls`,content:"It should not throw — the whole point of carrying the failure on `$error` is that `search()` never errors the\nobservable. If nothing fires at all, check that the query actually reached the service (a route resolver that\nswallowed the query, most often), not this service's error handling."},{heading:`whats-next`,content:`Suggestions as the user types, before a search is even run.`},{heading:`whats-next`,content:`Turn a corrected result's didYouMean property into the right message.`}],headings:[{id:`minimal-example`,content:`Minimal example`},{id:`how-it-works`,content:`How it works`},{id:`who-runs-the-search`,content:`Who runs the search`},{id:`recipes`,content:`Recipes`},{id:`paging-through-a-result`,content:`Paging through a result`},{id:`running-several-queries-in-parallel`,content:`Running several queries in parallel`},{id:`options`,content:`Options`},{id:`pitfalls`,content:`Pitfalls`},{id:`whats-next`,content:`What's next`}]},o=[{depth:2,url:`#minimal-example`,title:(0,n.jsx)(n.Fragment,{children:`Minimal example`})},{depth:2,url:`#how-it-works`,title:(0,n.jsx)(n.Fragment,{children:`How it works`})},{depth:2,url:`#who-runs-the-search`,title:(0,n.jsx)(n.Fragment,{children:`Who runs the search`})},{depth:2,url:`#recipes`,title:(0,n.jsx)(n.Fragment,{children:`Recipes`})},{depth:3,url:`#paging-through-a-result`,title:(0,n.jsx)(n.Fragment,{children:`Paging through a result`})},{depth:3,url:`#running-several-queries-in-parallel`,title:(0,n.jsx)(n.Fragment,{children:`Running several queries in parallel`})},{depth:2,url:`#options`,title:(0,n.jsx)(n.Fragment,{children:`Options`})},{depth:2,url:`#pitfalls`,title:(0,n.jsx)(n.Fragment,{children:`Pitfalls`})},{depth:2,url:`#whats-next`,title:(0,n.jsx)(n.Fragment,{children:`What's next`})}];function s(e){let t={a:`a`,code:`code`,em:`em`,h2:`h2`,h3:`h3`,p:`p`,pre:`pre`,span:`span`,strong:`strong`,...e.components},{Accordion:r,Accordions:i,Callout:a,Card:o,Cards:s,CodeSample:c,Lang:u,Mermaid:d,TypeTable:f}=t;return r||l(`Accordion`,!0),i||l(`Accordions`,!0),a||l(`Callout`,!0),o||l(`Card`,!0),s||l(`Cards`,!0),c||l(`CodeSample`,!0),u||l(`Lang`,!0),d||l(`Mermaid`,!0),f||l(`TypeTable`,!0),(0,n.jsxs)(n.Fragment,{children:[(0,n.jsxs)(t.p,{children:[(0,n.jsx)(t.code,{children:`QueryService`}),` is the one place a search actually happens: it turns a `,(0,n.jsx)(t.code,{children:`Query`}),` into a request, exposes the last
`,(0,n.jsx)(t.code,{children:`Result`}),` and its failure state as signals, and moves between pages. Almost every other component in this
section — sorting, spelling correction, missing terms — reads the `,(0,n.jsx)(t.code,{children:`Result`}),` this service produced rather than
issuing a request of its own.`]}),`
`,(0,n.jsx)(a,{title:`Concept — Result vs. failure`,children:(0,n.jsxs)(t.p,{children:[`A search that fails still resolves to a `,(0,n.jsx)(t.code,{children:`Result`}),` — the request never throws — with the failure captured on
`,(0,n.jsx)(t.code,{children:`$error`}),` instead. An empty `,(0,n.jsx)(t.code,{children:`records`}),` array is ambiguous by itself: it means "the corpus matched nothing" on a
successful request, and "something went wrong" on a failed one. Check `,(0,n.jsx)(t.code,{children:`$error`}),` first, always.`]})}),`
`,(0,n.jsx)(t.h2,{id:`minimal-example`,children:`Minimal example`}),`
`,(0,n.jsx)(c,{id:`query-basic`,title:`Search, and tell a failure apart from zero results`,children:(0,n.jsx)(u,{value:`angular`,children:(0,n.jsx)(n.Fragment,{children:(0,n.jsx)(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-light":`#24292e`,"--shiki-dark":`#e1e4e8`,"--shiki-light-bg":`#fff`,"--shiki-dark-bg":`#24292e`},tabIndex:`0`,title:`results.component.ts`,icon:`<svg viewBox="0 0 24 24"><path d="M1.125 0C.502 0 0 .502 0 1.125v21.75C0 23.498.502 24 1.125 24h21.75c.623 0 1.125-.502 1.125-1.125V1.125C24 .502 23.498 0 22.875 0zm17.363 9.75c.612 0 1.154.037 1.627.111a6.38 6.38 0 0 1 1.306.34v2.458a3.95 3.95 0 0 0-.643-.361 5.093 5.093 0 0 0-.717-.26 5.453 5.453 0 0 0-1.426-.2c-.3 0-.573.028-.819.086a2.1 2.1 0 0 0-.623.242c-.17.104-.3.229-.393.374a.888.888 0 0 0-.14.49c0 .196.053.373.156.529.104.156.252.304.443.444s.423.276.696.41c.273.135.582.274.926.416.47.197.892.407 1.266.628.374.222.695.473.963.753.268.279.472.598.614.957.142.359.214.776.214 1.253 0 .657-.125 1.21-.373 1.656a3.033 3.033 0 0 1-1.012 1.085 4.38 4.38 0 0 1-1.487.596c-.566.12-1.163.18-1.79.18a9.916 9.916 0 0 1-1.84-.164 5.544 5.544 0 0 1-1.512-.493v-2.63a5.033 5.033 0 0 0 3.237 1.2c.333 0 .624-.03.872-.09.249-.06.456-.144.623-.25.166-.108.29-.234.373-.38a1.023 1.023 0 0 0-.074-1.089 2.12 2.12 0 0 0-.537-.5 5.597 5.597 0 0 0-.807-.444 27.72 27.72 0 0 0-1.007-.436c-.918-.383-1.602-.852-2.053-1.405-.45-.553-.676-1.222-.676-2.005 0-.614.123-1.141.369-1.582.246-.441.58-.804 1.004-1.089a4.494 4.494 0 0 1 1.47-.629 7.536 7.536 0 0 1 1.77-.201zm-15.113.188h9.563v2.166H9.506v9.646H6.789v-9.646H3.375z" fill="currentColor" /></svg>`,children:(0,n.jsxs)(t.code,{children:[(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`import`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` { Component, inject } `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`from`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:` "@angular/core"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`;`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`import`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` { QueryService } `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`from`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:` "@sinequa/atomic-angular"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`;`})]}),`
`,(0,n.jsx)(t.span,{className:`line`}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`@`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:`Component`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`({`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`  selector: `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`"results-component"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`,`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`  template: `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:"`"})]}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`    @if (queryService.failure(); as error) {`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`      <p>Search failed: {{ error.message }}</p>`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`    } @else if (queryService.result().rowCount === 0) {`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`      <p>No results</p>`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`    } @else {`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`      <ul>`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`        @for (record of queryService.result().records; track record.id) {`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`          <li>{{ record.title }}</li>`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`        }`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`      </ul>`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`    }`})}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:"  `"}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`,`})]}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`})`})}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`export`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:` class`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:` ResultsComponent`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` {`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`  protected`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:` readonly`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#E36209`,"--shiki-dark":`#FFAB70`},children:` queryService`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:` =`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:` inject`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`(QueryService);`})]}),`
`,(0,n.jsx)(t.span,{className:`line`}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`  constructor`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`() {`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#005CC5`,"--shiki-dark":`#79B8FF`},children:`    this`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`.queryService.`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:`search`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`({ text: `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`"quarterly report"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` }).`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:`subscribe`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`();`})]}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`  }`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`}`})})]})})})})}),`
`,(0,n.jsx)(t.h2,{id:`how-it-works`,children:`How it works`}),`
`,(0,n.jsx)(d,{svg:`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 621.406 679.079" width="621.406" height="679.079" style="--bg:var(--color-fd-card);--fg:var(--color-fd-foreground);--line:var(--color-fd-muted-foreground);--accent:var(--color-fd-primary);--muted:var(--color-fd-muted-foreground);--surface:var(--color-fd-secondary);--border:color-mix(in oklab, var(--color-fd-muted-foreground) 70%, var(--color-fd-border))">
<style>
  
  text { font-family: inherit; }
  svg {
    /* Derived from --bg and --fg (overridable via --line, --accent, etc.) */
    --_text:          var(--fg);
    --_text-sec:      var(--muted, color-mix(in srgb, var(--fg) 60%, var(--bg)));
    --_text-muted:    var(--muted, color-mix(in srgb, var(--fg) 40%, var(--bg)));
    --_text-faint:    color-mix(in srgb, var(--fg) 25%, var(--bg));
    --_line:          var(--line, color-mix(in srgb, var(--fg) 50%, var(--bg)));
    --_arrow:         var(--accent, color-mix(in srgb, var(--fg) 85%, var(--bg)));
    --_node-fill:     var(--surface, color-mix(in srgb, var(--fg) 3%, var(--bg)));
    --_node-stroke:   var(--border, color-mix(in srgb, var(--fg) 20%, var(--bg)));
    --_group-fill:    var(--bg);
    --_group-hdr:     color-mix(in srgb, var(--fg) 5%, var(--bg));
    --_inner-stroke:  color-mix(in srgb, var(--fg) 12%, var(--bg));
    --_key-badge:     color-mix(in srgb, var(--fg) 10%, var(--bg));
  }
</style>
<defs>
  <marker id="arrowhead" markerWidth="8" markerHeight="5" refX="7" refY="2.5" orient="auto">
    <polygon points="0 0, 8 2.5, 0 5" fill="var(--_arrow)" stroke="var(--_arrow)" stroke-width="0.75" stroke-linejoin="round" />
  </marker>
  <marker id="arrowhead-start" markerWidth="8" markerHeight="5" refX="1" refY="2.5" orient="auto-start-reverse">
    <polygon points="8 0, 0 2.5, 8 5" fill="var(--_arrow)" stroke="var(--_arrow)" stroke-width="0.75" stroke-linejoin="round" />
  </marker>
</defs>
<polyline class="edge" data-from="Call" data-to="Merge" data-style="solid" data-arrow-start="false" data-arrow-end="true" points="294.401,44.900000000000006 294.401,92.9" fill="none" stroke="var(--_line)" stroke-width="1" marker-end="url(#arrowhead)" />
<polyline class="edge" data-from="Merge" data-to="Request" data-style="solid" data-arrow-start="false" data-arrow-end="true" points="294.401,129.8 294.40099999999995,177.8" fill="none" stroke="var(--_line)" stroke-width="1" marker-end="url(#arrowhead)" />
<polyline class="edge" data-from="Request" data-to="Response" data-style="solid" data-arrow-start="false" data-arrow-end="true" points="294.40099999999995,214.70000000000002 294.40099999999995,262.70000000000005" fill="none" stroke="var(--_line)" stroke-width="1" marker-end="url(#arrowhead)" />
<polyline class="edge" data-from="Response" data-to="Failed" data-style="solid" data-arrow-start="false" data-arrow-end="true" data-label="no" points="262.5378333333333,422.0158333333334 262.5378333333333,465.879 136.0495,465.879 136.0495,546.179" fill="none" stroke="var(--_line)" stroke-width="1" marker-end="url(#arrowhead)" />
<polyline class="edge" data-from="Response" data-to="Ok" data-style="solid" data-arrow-start="false" data-arrow-end="true" data-label="yes" points="326.26416666666665,422.0158333333333 326.26416666666665,465.879 452.7525,465.879 452.7525,546.179" fill="none" stroke="var(--_line)" stroke-width="1" marker-end="url(#arrowhead)" />
<polyline class="edge" data-from="Failed" data-to="Signal" data-style="solid" data-arrow-start="false" data-arrow-end="true" points="136.0495,583.079 136.0495,607.079 294.40099999999995,607.079 294.40099999999995,631.079" fill="none" stroke="var(--_line)" stroke-width="1" marker-end="url(#arrowhead)" />
<polyline class="edge" data-from="Ok" data-to="Signal" data-style="solid" data-arrow-start="false" data-arrow-end="true" points="452.75249999999994,583.079 452.75249999999994,607.079 294.40099999999995,607.079 294.40099999999995,631.079" fill="none" stroke="var(--_line)" stroke-width="1" marker-end="url(#arrowhead)" />
<g class="edge-label" data-from="Response" data-to="Failed" data-label="no">
  <rect x="121.04950000000001" y="472.879" width="29.53" height="30.3" rx="2" ry="2" fill="var(--bg)" stroke="var(--_inner-stroke)" stroke-width="1" />
  <text x="135.8145" y="488.029" text-anchor="middle" font-size="11" font-weight="400" fill="var(--_text-sec)" dy="3.8499999999999996">no</text>
</g>
<g class="edge-label" data-from="Response" data-to="Ok" data-label="yes">
  <rect x="434.7525" y="472.879" width="35.47" height="30.3" rx="2" ry="2" fill="var(--bg)" stroke="var(--_inner-stroke)" stroke-width="1" />
  <text x="452.4875" y="488.029" text-anchor="middle" font-size="11" font-weight="400" fill="var(--_text-sec)" dy="3.8499999999999996">yes</text>
</g>
<g class="node" data-id="Call" data-label="search(partialQuery)" data-shape="rectangle">
  <rect x="211.18199999999996" y="8" width="166.43800000000005" height="36.900000000000006" rx="0" ry="0" fill="var(--_node-fill)" stroke="var(--_node-stroke)" stroke-width="0.75" />
  <text x="294.40099999999995" y="26.450000000000003" text-anchor="middle" font-size="13" font-weight="500" fill="var(--_text)" dy="4.55">search(partialQuery)</text>
</g>
<g class="node" data-id="Merge" data-label="merge with QueryParamsStore, unless includeQueryParams=false" data-shape="rectangle">
  <rect x="79.28400000000003" y="92.9" width="430.2339999999999" height="36.900000000000006" rx="0" ry="0" fill="var(--_node-fill)" stroke="var(--_node-stroke)" stroke-width="0.75" />
  <text x="294.401" y="111.35000000000001" text-anchor="middle" font-size="13" font-weight="500" fill="var(--_text)" dy="4.55">merge with QueryParamsStore, unless includeQueryParams=false</text>
</g>
<g class="node" data-id="Request" data-label="HTTP request" data-shape="rectangle">
  <rect x="231.5595" y="177.8" width="125.68299999999998" height="36.900000000000006" rx="0" ry="0" fill="var(--_node-fill)" stroke="var(--_node-stroke)" stroke-width="0.75" />
  <text x="294.401" y="196.25" text-anchor="middle" font-size="13" font-weight="500" fill="var(--_text)" dy="4.55">HTTP request</text>
</g>
<g class="node" data-id="Response" data-label="Request succeeded?" data-shape="diamond">
  <polygon points="294.40099999999995,262.70000000000005 389.99049999999994,358.28950000000003 294.40099999999995,453.879 198.81149999999997,358.28950000000003" fill="var(--_node-fill)" stroke="var(--_node-stroke)" stroke-width="0.75" />
  <text x="294.40099999999995" y="358.28950000000003" text-anchor="middle" font-size="13" font-weight="500" fill="var(--_text)" dy="4.55">Request succeeded?</text>
</g>
<g class="node" data-id="Failed" data-label="Result with $error set, empty records" data-shape="rectangle">
  <rect x="8" y="546.179" width="256.099" height="36.900000000000006" rx="0" ry="0" fill="var(--_node-fill)" stroke="var(--_node-stroke)" stroke-width="0.75" />
  <text x="136.0495" y="564.629" text-anchor="middle" font-size="13" font-weight="500" fill="var(--_text)" dy="4.55">Result with $error set, empty records</text>
</g>
<g class="node" data-id="Ok" data-label="Result with records, rowCount, $error undefined" data-shape="rectangle">
  <rect x="292.099" y="546.179" width="321.30699999999996" height="36.900000000000006" rx="0" ry="0" fill="var(--_node-fill)" stroke="var(--_node-stroke)" stroke-width="0.75" />
  <text x="452.75249999999994" y="564.629" text-anchor="middle" font-size="13" font-weight="500" fill="var(--_text)" dy="4.55">Result with records, rowCount, $error undefined</text>
</g>
<g class="node" data-id="Signal" data-label="result signal / failure computed" data-shape="rectangle">
  <rect x="185.61749999999998" y="631.079" width="217.56699999999998" height="36.900000000000006" rx="0" ry="0" fill="var(--_node-fill)" stroke="var(--_node-stroke)" stroke-width="0.75" />
  <text x="294.40099999999995" y="649.529" text-anchor="middle" font-size="13" font-weight="500" fill="var(--_text)" dy="4.55">result signal / failure computed</text>
</g>
</svg>`,chart:`flowchart TD
    Call["search(partialQuery)"] --> Merge["merge with QueryParamsStore, unless includeQueryParams=false"]
    Merge --> Request["HTTP request"]
    Request --> Response{"Request succeeded?"}
    Response -->|no| Failed["Result with $error set, empty records"]
    Response -->|yes| Ok["Result with records, rowCount, $error undefined"]
    Failed --> Signal["result signal / failure computed"]
    Ok --> Signal`}),`
`,(0,n.jsxs)(t.p,{children:[(0,n.jsx)(t.code,{children:`search()`}),` still returns an `,(0,n.jsx)(t.code,{children:`Observable<Result>`}),` for callers that want to compose it, but the same `,(0,n.jsx)(t.code,{children:`Result`}),`
also lands on the `,(0,n.jsx)(t.code,{children:`result`}),` signal (and `,(0,n.jsx)(t.code,{children:`failure`}),`, `,(0,n.jsx)(t.code,{children:`result().$error`}),`) — which is what a template reads instead
of subscribing manually. `,(0,n.jsx)(t.strong,{children:`The observable never errors`}),`: a failed request still emits, because throwing would
cancel the navigation of any route resolver built on this service, which historically rendered an empty page
instead.`]}),`
`,(0,n.jsx)(a,{title:`A global toast is not a substitute`,children:(0,n.jsxs)(t.p,{children:[(0,n.jsx)(t.code,{children:`provideAtomicNotifications()`}),` (see `,(0,n.jsx)(t.a,{href:`/atomic-angular/integration/atomic-notifications`,children:`Notify failed requests as
toasts`}),`) surfaces a failed request to the `,(0,n.jsx)(t.em,{children:`user`}),` as a toast — only for
HTTP statuses `,(0,n.jsx)(t.code,{children:`400`}),`, `,(0,n.jsx)(t.code,{children:`403`}),`, `,(0,n.jsx)(t.code,{children:`500`}),` and `,(0,n.jsx)(t.code,{children:`503`}),`, and only if your application renders the `,(0,n.jsx)(t.code,{children:`notification`}),` event — but that leaves the `,(0,n.jsx)(t.em,{children:`component`}),` still rendering "0 results" underneath unless it also checks
`,(0,n.jsx)(t.code,{children:`$error`}),` itself. The two are complementary, not either/or.`]})}),`
`,(0,n.jsx)(t.h2,{id:`who-runs-the-search`,children:`Who runs the search`}),`
`,(0,n.jsxs)(t.p,{children:[`Nothing in the library re-runs the main search when the query state changes. `,(0,n.jsx)(t.code,{children:`<Aggregation>`}),`, `,(0,n.jsx)(t.code,{children:`<applied-filters>`}),`,
`,(0,n.jsx)(t.code,{children:`<sort-selector>`}),`, `,(0,n.jsx)(t.code,{children:`<navbar-tabs>`}),` and `,(0,n.jsx)(t.code,{children:`gotoPage()`}),` only write to `,(0,n.jsx)(t.code,{children:`QueryParamsStore`}),` or to the URL (the store
mutations sync the URL unless you pass `,(0,n.jsx)(t.code,{children:`syncUrl: false`}),`); the `,(0,n.jsx)(t.strong,{children:`page`}),` is the one that calls `,(0,n.jsx)(t.code,{children:`QueryService.search()`}),`. The pattern: the URL (route inputs or
`,(0,n.jsx)(t.code,{children:`queryParams`}),`) feeds the store, the store merges into the query, and the page triggers the search.`]}),`
`,(0,n.jsx)(c,{id:`query-page-owns-search`,title:`A page that re-runs the search when the URL changes`,children:(0,n.jsx)(u,{value:`angular`,children:(0,n.jsx)(n.Fragment,{children:(0,n.jsx)(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-light":`#24292e`,"--shiki-dark":`#e1e4e8`,"--shiki-light-bg":`#fff`,"--shiki-dark-bg":`#24292e`},tabIndex:`0`,title:`search-page.component.ts`,icon:`<svg viewBox="0 0 24 24"><path d="M1.125 0C.502 0 0 .502 0 1.125v21.75C0 23.498.502 24 1.125 24h21.75c.623 0 1.125-.502 1.125-1.125V1.125C24 .502 23.498 0 22.875 0zm17.363 9.75c.612 0 1.154.037 1.627.111a6.38 6.38 0 0 1 1.306.34v2.458a3.95 3.95 0 0 0-.643-.361 5.093 5.093 0 0 0-.717-.26 5.453 5.453 0 0 0-1.426-.2c-.3 0-.573.028-.819.086a2.1 2.1 0 0 0-.623.242c-.17.104-.3.229-.393.374a.888.888 0 0 0-.14.49c0 .196.053.373.156.529.104.156.252.304.443.444s.423.276.696.41c.273.135.582.274.926.416.47.197.892.407 1.266.628.374.222.695.473.963.753.268.279.472.598.614.957.142.359.214.776.214 1.253 0 .657-.125 1.21-.373 1.656a3.033 3.033 0 0 1-1.012 1.085 4.38 4.38 0 0 1-1.487.596c-.566.12-1.163.18-1.79.18a9.916 9.916 0 0 1-1.84-.164 5.544 5.544 0 0 1-1.512-.493v-2.63a5.033 5.033 0 0 0 3.237 1.2c.333 0 .624-.03.872-.09.249-.06.456-.144.623-.25.166-.108.29-.234.373-.38a1.023 1.023 0 0 0-.074-1.089 2.12 2.12 0 0 0-.537-.5 5.597 5.597 0 0 0-.807-.444 27.72 27.72 0 0 0-1.007-.436c-.918-.383-1.602-.852-2.053-1.405-.45-.553-.676-1.222-.676-2.005 0-.614.123-1.141.369-1.582.246-.441.58-.804 1.004-1.089a4.494 4.494 0 0 1 1.47-.629 7.536 7.536 0 0 1 1.77-.201zm-15.113.188h9.563v2.166H9.506v9.646H6.789v-9.646H3.375z" fill="currentColor" /></svg>`,children:(0,n.jsxs)(t.code,{children:[(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`import`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` { Component, inject } `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`from`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:` "@angular/core"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`;`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`import`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` { takeUntilDestroyed } `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`from`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:` "@angular/core/rxjs-interop"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`;`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`import`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` { ActivatedRoute, Router } `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`from`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:` "@angular/router"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`;`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`import`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` { QueryParamsStore, QueryService } `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`from`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:` "@sinequa/atomic-angular"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`;`})]}),`
`,(0,n.jsx)(t.span,{className:`line`}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`@`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:`Component`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`({`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`  selector: `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`"search-page"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`,`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`  template: `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:"`<p>{{ queryService.result().rowCount }} results</p>`"}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`,`})]}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`})`})}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`export`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:` class`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:` SearchPageComponent`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` {`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`  protected`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:` readonly`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#E36209`,"--shiki-dark":`#FFAB70`},children:` queryService`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:` =`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:` inject`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`(QueryService);`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`  private`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:` readonly`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#E36209`,"--shiki-dark":`#FFAB70`},children:` queryParams`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:` =`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:` inject`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`(QueryParamsStore);`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`  private`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:` readonly`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#E36209`,"--shiki-dark":`#FFAB70`},children:` route`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:` =`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:` inject`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`(ActivatedRoute);`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`  private`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:` readonly`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#E36209`,"--shiki-dark":`#FFAB70`},children:` router`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:` =`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:` inject`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`(Router);`})]}),`
`,(0,n.jsx)(t.span,{className:`line`}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`  constructor`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`() {`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#005CC5`,"--shiki-dark":`#79B8FF`},children:`    this`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`.route.queryParams.`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:`pipe`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`(`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:`takeUntilDestroyed`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`()).`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:`subscribe`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`(() `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`=>`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` {`})]}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#6A737D`,"--shiki-dark":`#6A737D`},children:`      // URL -> store: a deep link or the back button, without writing the URL back`})}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#005CC5`,"--shiki-dark":`#79B8FF`},children:`      this`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`.queryParams.`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:`setFromUrl`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`(`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#005CC5`,"--shiki-dark":`#79B8FF`},children:`this`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`.router.url);`})]}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#6A737D`,"--shiki-dark":`#6A737D`},children:`      // store -> search: the page, and only the page, runs it`})}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#005CC5`,"--shiki-dark":`#79B8FF`},children:`      this`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`.queryService.`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:`search`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`().`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:`subscribe`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`();`})]}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`    });`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`  }`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`}`})})]})})})})}),`
`,(0,n.jsx)(t.p,{children:`Every facet, filter chip, sort choice and pager then works by changing the URL, and this one subscription is the
single place a search starts. Without it, applying a filter updates the badges and the URL but the results stay
as they were.`}),`
`,(0,n.jsx)(t.h2,{id:`recipes`,children:`Recipes`}),`
`,(0,n.jsx)(t.h3,{id:`paging-through-a-result`,children:`Paging through a result`}),`
`,(0,n.jsx)(c,{id:`query-paging`,title:`Next/previous page`,children:(0,n.jsx)(u,{value:`angular`,children:(0,n.jsx)(n.Fragment,{children:(0,n.jsx)(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-light":`#24292e`,"--shiki-dark":`#e1e4e8`,"--shiki-light-bg":`#fff`,"--shiki-dark-bg":`#24292e`},tabIndex:`0`,title:`pager.component.ts`,icon:`<svg viewBox="0 0 24 24"><path d="M1.125 0C.502 0 0 .502 0 1.125v21.75C0 23.498.502 24 1.125 24h21.75c.623 0 1.125-.502 1.125-1.125V1.125C24 .502 23.498 0 22.875 0zm17.363 9.75c.612 0 1.154.037 1.627.111a6.38 6.38 0 0 1 1.306.34v2.458a3.95 3.95 0 0 0-.643-.361 5.093 5.093 0 0 0-.717-.26 5.453 5.453 0 0 0-1.426-.2c-.3 0-.573.028-.819.086a2.1 2.1 0 0 0-.623.242c-.17.104-.3.229-.393.374a.888.888 0 0 0-.14.49c0 .196.053.373.156.529.104.156.252.304.443.444s.423.276.696.41c.273.135.582.274.926.416.47.197.892.407 1.266.628.374.222.695.473.963.753.268.279.472.598.614.957.142.359.214.776.214 1.253 0 .657-.125 1.21-.373 1.656a3.033 3.033 0 0 1-1.012 1.085 4.38 4.38 0 0 1-1.487.596c-.566.12-1.163.18-1.79.18a9.916 9.916 0 0 1-1.84-.164 5.544 5.544 0 0 1-1.512-.493v-2.63a5.033 5.033 0 0 0 3.237 1.2c.333 0 .624-.03.872-.09.249-.06.456-.144.623-.25.166-.108.29-.234.373-.38a1.023 1.023 0 0 0-.074-1.089 2.12 2.12 0 0 0-.537-.5 5.597 5.597 0 0 0-.807-.444 27.72 27.72 0 0 0-1.007-.436c-.918-.383-1.602-.852-2.053-1.405-.45-.553-.676-1.222-.676-2.005 0-.614.123-1.141.369-1.582.246-.441.58-.804 1.004-1.089a4.494 4.494 0 0 1 1.47-.629 7.536 7.536 0 0 1 1.77-.201zm-15.113.188h9.563v2.166H9.506v9.646H6.789v-9.646H3.375z" fill="currentColor" /></svg>`,children:(0,n.jsxs)(t.code,{children:[(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`import`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` { Component, inject } `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`from`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:` "@angular/core"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`;`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`import`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` { QueryService } `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`from`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:` "@sinequa/atomic-angular"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`;`})]}),`
`,(0,n.jsx)(t.span,{className:`line`}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`@`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:`Component`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`({`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`  selector: `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`"pager-component"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`,`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`  template: `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:"`"})]}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`    <button type="button" (click)="queryService.gotoPage(currentPage() - 1)" [disabled]="currentPage() <= 1">`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`      Previous`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`    </button>`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`    <button type="button" (click)="queryService.gotoPage(currentPage() + 1)">Next</button>`})}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:"  `"}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`,`})]}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`})`})}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`export`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:` class`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:` PagerComponent`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` {`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`  protected`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:` readonly`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#E36209`,"--shiki-dark":`#FFAB70`},children:` queryService`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:` =`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:` inject`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`(QueryService);`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`  protected`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:` readonly`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:` currentPage`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:` =`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` () `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`=>`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#005CC5`,"--shiki-dark":`#79B8FF`},children:` this`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`.queryService.`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:`result`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`().page `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`??`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#005CC5`,"--shiki-dark":`#79B8FF`},children:` 1`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`;`})]}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`}`})})]})})})})}),`
`,(0,n.jsx)(t.h3,{id:`running-several-queries-in-parallel`,children:`Running several queries in parallel`}),`
`,(0,n.jsx)(c,{id:`query-bulk`,title:`Compare two searches at once`,children:(0,n.jsx)(u,{value:`angular`,children:(0,n.jsx)(n.Fragment,{children:(0,n.jsx)(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-light":`#24292e`,"--shiki-dark":`#e1e4e8`,"--shiki-light-bg":`#fff`,"--shiki-dark-bg":`#24292e`},tabIndex:`0`,title:`compare.component.ts`,icon:`<svg viewBox="0 0 24 24"><path d="M1.125 0C.502 0 0 .502 0 1.125v21.75C0 23.498.502 24 1.125 24h21.75c.623 0 1.125-.502 1.125-1.125V1.125C24 .502 23.498 0 22.875 0zm17.363 9.75c.612 0 1.154.037 1.627.111a6.38 6.38 0 0 1 1.306.34v2.458a3.95 3.95 0 0 0-.643-.361 5.093 5.093 0 0 0-.717-.26 5.453 5.453 0 0 0-1.426-.2c-.3 0-.573.028-.819.086a2.1 2.1 0 0 0-.623.242c-.17.104-.3.229-.393.374a.888.888 0 0 0-.14.49c0 .196.053.373.156.529.104.156.252.304.443.444s.423.276.696.41c.273.135.582.274.926.416.47.197.892.407 1.266.628.374.222.695.473.963.753.268.279.472.598.614.957.142.359.214.776.214 1.253 0 .657-.125 1.21-.373 1.656a3.033 3.033 0 0 1-1.012 1.085 4.38 4.38 0 0 1-1.487.596c-.566.12-1.163.18-1.79.18a9.916 9.916 0 0 1-1.84-.164 5.544 5.544 0 0 1-1.512-.493v-2.63a5.033 5.033 0 0 0 3.237 1.2c.333 0 .624-.03.872-.09.249-.06.456-.144.623-.25.166-.108.29-.234.373-.38a1.023 1.023 0 0 0-.074-1.089 2.12 2.12 0 0 0-.537-.5 5.597 5.597 0 0 0-.807-.444 27.72 27.72 0 0 0-1.007-.436c-.918-.383-1.602-.852-2.053-1.405-.45-.553-.676-1.222-.676-2.005 0-.614.123-1.141.369-1.582.246-.441.58-.804 1.004-1.089a4.494 4.494 0 0 1 1.47-.629 7.536 7.536 0 0 1 1.77-.201zm-15.113.188h9.563v2.166H9.506v9.646H6.789v-9.646H3.375z" fill="currentColor" /></svg>`,children:(0,n.jsxs)(t.code,{children:[(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`import`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` { Component, inject } `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`from`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:` "@angular/core"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`;`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`import`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` { QueryService } `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`from`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:` "@sinequa/atomic-angular"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`;`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`import`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:` type`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` { Query } `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`from`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:` "@sinequa/atomic"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`;`})]}),`
`,(0,n.jsx)(t.span,{className:`line`}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`@`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:`Component`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`({`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`  selector: `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`"compare-component"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`,`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`  template: `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:"``"}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`,`})]}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`})`})}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`export`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:` class`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:` CompareComponent`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` {`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`  private`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:` readonly`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#E36209`,"--shiki-dark":`#FFAB70`},children:` queryService`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:` =`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:` inject`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`(QueryService);`})]}),`
`,(0,n.jsx)(t.span,{className:`line`}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`  protected`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:` compare`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`(`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#E36209`,"--shiki-dark":`#FFAB70`},children:`a`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`:`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:` Query`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`, `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#E36209`,"--shiki-dark":`#FFAB70`},children:`b`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`:`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:` Query`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`) {`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#005CC5`,"--shiki-dark":`#79B8FF`},children:`    this`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`.queryService.`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:`bulkSearch`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`([a, b]).`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:`subscribe`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`(([`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#E36209`,"--shiki-dark":`#FFAB70`},children:`resultA`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`, `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#E36209`,"--shiki-dark":`#FFAB70`},children:`resultB`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`]) `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`=>`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` {`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`      console.`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:`log`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`(resultA.rowCount, resultB.rowCount);`})]}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`    });`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`  }`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`}`})})]})})})})}),`
`,(0,n.jsx)(t.p,{children:`Results come back in the same order as the input queries — index them by position, not by matching them back
to a query afterward.`}),`
`,(0,n.jsx)(t.h2,{id:`options`,children:`Options`}),`
`,(0,n.jsx)(f,{type:{"search(q?, includeQueryParams?, audit?)":{type:`(q?: Partial<Query>, includeQueryParams?: boolean, audit?: AuditEvents): Observable<Result>`,description:`includeQueryParams (default true) merges the current URL query params automatically.`},"bulkSearch(q, audit?)":{type:`(q: Query[], audit?: AuditEvents): Observable<Result[]>`},"gotoPage(page)":{type:`(page: number): void`,description:`Patches the page in QueryParamsStore (and the URL). It does not search: the page must.`},result:{type:`Signal<Result>`,description:`The last result, whether it succeeded or failed.`},failure:{type:`Signal<ApiError | undefined>`,description:`result().$error — set only on a failed request.`}}}),`
`,(0,n.jsx)(t.h2,{id:`pitfalls`,children:`Pitfalls`}),`
`,(0,n.jsxs)(i,{children:[(0,n.jsx)(r,{title:`A malformed filter shows as "0 results" instead of an error`,children:(0,n.jsxs)(t.p,{children:[`You checked `,(0,n.jsx)(t.code,{children:`records.length`}),` (or `,(0,n.jsx)(t.code,{children:`rowCount`}),`) without checking `,(0,n.jsx)(t.code,{children:`$error`}),` first — both a genuine zero-match and a
failed request (a 500 on a bad filter, most often) arrive as an empty `,(0,n.jsx)(t.code,{children:`records`}),` array. Check `,(0,n.jsx)(t.code,{children:`failure()`}),`
(or `,(0,n.jsx)(t.code,{children:`result().$error`}),`) before drawing any conclusion from an empty result.`]})}),(0,n.jsx)(r,{title:`Applying a filter, a sort or a page changes the URL but the results do not move`,children:(0,n.jsxs)(t.p,{children:[`Nothing in the library runs the main search on a state change: the page must. See `,(0,n.jsx)(t.a,{href:`#who-runs-the-search`,children:`Who runs the
search`}),`.`]})}),(0,n.jsx)(r,{title:`QueryParamsStore.basket() is empty, not undefined`,children:(0,n.jsxs)(t.p,{children:[`The store's default for `,(0,n.jsx)(t.code,{children:`basket`}),` (and `,(0,n.jsx)(t.code,{children:`text`}),`, `,(0,n.jsx)(t.code,{children:`sort`}),`, `,(0,n.jsx)(t.code,{children:`tab`}),`, `,(0,n.jsx)(t.code,{children:`name`}),`, `,(0,n.jsx)(t.code,{children:`id`}),`) is the empty string `,(0,n.jsx)(t.code,{children:`""`}),`, not
`,(0,n.jsx)(t.code,{children:`undefined`}),`. Test it with `,(0,n.jsx)(t.code,{children:`||`}),` (`,(0,n.jsx)(t.code,{children:`basket() || fallback`}),`), not `,(0,n.jsx)(t.code,{children:`??`}),`, which keeps the `,(0,n.jsx)(t.code,{children:`""`}),`. The URL key is `,(0,n.jsx)(t.code,{children:`b`}),`.`]})}),(0,n.jsx)(r,{title:`patch({ id: undefined }) leaves ?id= in the URL`,children:(0,n.jsxs)(t.p,{children:[`The store never writes `,(0,n.jsx)(t.code,{children:`id`}),` to the URL: its URL keys are `,(0,n.jsx)(t.code,{children:`q`}),`, `,(0,n.jsx)(t.code,{children:`f`}),`, `,(0,n.jsx)(t.code,{children:`p`}),`, `,(0,n.jsx)(t.code,{children:`s`}),`, `,(0,n.jsx)(t.code,{children:`t`}),`, `,(0,n.jsx)(t.code,{children:`b`}),` and `,(0,n.jsx)(t.code,{children:`n`}),`. `,(0,n.jsx)(t.code,{children:`patch({ id })`}),` and
`,(0,n.jsx)(t.code,{children:`patch({ id: undefined })`}),` only change the store state, and with the router's `,(0,n.jsx)(t.code,{children:`merge`}),` handling an `,(0,n.jsx)(t.code,{children:`?id=`}),` already
in the URL stays there. Remove it yourself with a navigation (`,(0,n.jsx)(t.code,{children:`router.navigate([], { queryParams: { id: null }, queryParamsHandling: "merge" })`}),`).`]})}),(0,n.jsx)(r,{title:`Subscribing to search() throws, or the subscription silently never fires`,children:(0,n.jsxs)(t.p,{children:[`It should not throw — the whole point of carrying the failure on `,(0,n.jsx)(t.code,{children:`$error`}),` is that `,(0,n.jsx)(t.code,{children:`search()`}),` never errors the
observable. If nothing fires at all, check that the query actually reached the service (a route resolver that
swallowed the query, most often), not this service's error handling.`]})})]}),`
`,(0,n.jsx)(t.h2,{id:`whats-next`,children:`What's next`}),`
`,(0,n.jsxs)(s,{children:[(0,n.jsx)(o,{title:`Autocomplete`,href:`/atomic-angular/results/autocomplete`,children:(0,n.jsx)(t.p,{children:`Suggestions as the user types, before a search is even run.`})}),(0,n.jsx)(o,{title:`Did You Mean`,href:`/atomic-angular/results/did-you-mean`,children:(0,n.jsx)(t.p,{children:`Turn a corrected result's didYouMean property into the right message.`})})]})]})}function c(e={}){let{wrapper:t}=e.components||{};return t?(0,n.jsx)(t,{...e,children:(0,n.jsx)(s,{...e})}):s(e)}function l(e,t){throw Error(`Expected `+(t?`component`:`object`)+" `"+e+"` to be defined: you likely forgot to import, pass, or provide it.")}export{i as _markdown,c as default,r as frontmatter,a as structuredData,o as toc};