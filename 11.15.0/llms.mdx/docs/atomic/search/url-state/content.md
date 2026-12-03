# URL state (/atomic/search/url-state)



A search that lives only in memory cannot be shared, bookmarked, or reached with the back button. Putting it in
the URL fixes all three, and the library ships helpers for the encoding.

<Callout type="warn" title="These helpers predate the current filter model">
  `QueryParams.filters` is typed `LegacyFilter[]`, not `Filter`. So round-tripping through these helpers converts
  your filters to the legacy shape, and you convert back with `legacyFilterToFilter`. For new applications,
  serialising your own state is often cleaner — the last section shows both.
</Callout>

## The short keys [#the-short-keys]

The encoding uses one- or two-letter parameters, so a shared URL stays readable:

| Key  | Holds                        |
| ---- | ---------------------------- |
| `q`  | The search text              |
| `f`  | The filters, as encoded JSON |
| `p`  | The page                     |
| `s`  | The sort choice name         |
| `t`  | The selected tab             |
| `n`  | The query web service name   |
| `b`  | The basket                   |
| `id` | The opened document          |

<TypeTable
  type="{
  &#x22;getQueryParamsFromUrl(url)&#x22;: {
    type: &#x22;QueryParams | undefined&#x22;,
    description: &#x22;Parses a URL back into a query-shaped object, filters included.&#x22;,
  },
  &#x22;getUrlParamsFromQueryParams(params)&#x22;: {
    type: &#x22;string&#x22;,
    description: &#x22;Builds the query string. Encodes the filters as JSON under `f`.&#x22;,
  },
  &#x22;getQueryTextFromUrl · getQueryTabFromUrl · getQueryPageFromUrl · getIdFromUrl&#x22;: {
    type: &#x22;string | number&#x22;,
    description: &#x22;Single-value readers, when you only need one parameter.&#x22;,
  },
  &#x22;getFiltersFromUrl(url)&#x22;: {
    type: &#x22;LegacyFilter[]&#x22;,
    description: &#x22;The filters alone, in the legacy shape.&#x22;,
  },
}"
/>

## A shareable search [#a-shareable-search]

<CodeSample id="url-state-roundtrip" title="Read the URL on load, write it on change">
  <Lang value="js">
    ```ts title="src/url-state.ts"
    import {
      createAtomicClient,
      filter,
      getQueryParamsFromUrl,
      getUrlParamsFromQueryParams,
      legacyFilterToFilter,
    } from "@sinequa/atomic";
    import type { Filter, Query, QueryParams } from "@sinequa/atomic";

    const client = createAtomicClient({
      app: "<your-app>",
      backendUrl: "https://<your-sinequa-server>",
    });

    await client.initializeConfig();
    await client.auth.login();

    /** The URL is the source of truth: read it, search, render. */
    export async function searchFromUrl() {
      const params = getQueryParamsFromUrl(window.location.href) ?? { filters: [] };

      const query: Query = {
        name: params.name ?? "<your-query>",
        text: params.text,
        // Falsy on a missing parameter, and `page` is one-based — see the pitfalls.
        page: params.page || 1,
        pageSize: 10,
        tab: params.tab,
        sort: params.sort,
        // The helpers hand back the legacy shape; convert it to the current model.
        filters: fromLegacy(params.filters),
      };

      return client.api.query.search(query);
    }

    /** Push the state into the URL without reloading the page. */
    export function writeUrl(params: QueryParams) {
      const search = getUrlParamsFromQueryParams(params);
      history.pushState(null, "", `${window.location.pathname}?${search}`);
    }

    function fromLegacy(legacy: QueryParams["filters"]): Filter | undefined {
      return filter.and(...(legacy ?? []).map((one) => legacyFilterToFilter(one)));
    }

    // Back and forward must re-run the search, or the view and the URL disagree.
    window.addEventListener("popstate", () => {
      void searchFromUrl();
    });
    ```
  </Lang>

  <Lang value="angular">
    <Tabs items="[&#x22;search-url.service.ts&#x22;, &#x22;results.component.ts&#x22;]">
      <Tab value="search-url.service.ts">
        ```ts title="src/app/search-url.service.ts"
        import { Injectable, inject } from "@angular/core";
        import { Router } from "@angular/router";
        import { filter, legacyFilterToFilter } from "@sinequa/atomic";
        import type { Filter, Query } from "@sinequa/atomic";

        /**
         * The router's query parameters are the source of truth. Angular already parses
         * them, so the library's URL helpers are only needed for the encoded `f` value.
         */
        @Injectable({ providedIn: "root" })
        export class SearchUrlService {
          private readonly router = inject(Router);

          toQuery(params: Record<string, string | undefined>): Query {
            return {
              name: params["n"] ?? "<your-query>",
              text: params["q"],
              // `page` is one-based: a missing parameter must not become 0.
              page: Number(params["p"]) || 1,
              pageSize: 10,
              tab: params["t"],
              sort: params["s"],
              filters: this.decodeFilters(params["f"]),
            };
          }

          /** Replaces the URL without stacking a history entry per keystroke. */
          write(params: Record<string, string | number | undefined>, replace = false) {
            return this.router.navigate([], {
              queryParams: params,
              queryParamsHandling: "merge",
              replaceUrl: replace,
            });
          }

          private decodeFilters(encoded: string | undefined): Filter | undefined {
            if (!encoded) return undefined;

            try {
              const legacy = JSON.parse(decodeURIComponent(encoded));
              // The stored shape is the legacy one; convert to the current model.
              return filter.and(...legacy.map((one: unknown) => legacyFilterToFilter(one as never)));
            } catch {
              // A hand-edited URL should degrade to "no filter", not crash the page.
              return undefined;
            }
          }
        }
        ```
      </Tab>

      <Tab value="results.component.ts">
        ```ts title="src/app/results.component.ts"
        import { ChangeDetectionStrategy, Component, inject, resource } from "@angular/core";
        import { toSignal } from "@angular/core/rxjs-interop";
        import { ActivatedRoute } from "@angular/router";
        import { SINEQUA } from "./sinequa";
        import { SearchUrlService } from "./search-url.service";

        @Component({
          selector: "app-results",
          changeDetection: ChangeDetectionStrategy.OnPush,
          template: `
            @if (results.value(); as result) {
              <p>{{ result.rowCount }} document(s) — page {{ result.page }}</p>
              <ol>
                @for (record of result.records; track record.id) {
                  <li>{{ record.title }}</li>
                }
              </ol>
            }
          `,
        })
        export class ResultsComponent {
          private readonly client = inject(SINEQUA);
          private readonly urls = inject(SearchUrlService);

          /** Query params drive the search, so back and forward work for free. */
          private readonly params = toSignal(inject(ActivatedRoute).queryParams, {
            initialValue: {} as Record<string, string>,
          });

          readonly results = resource({
            params: () => this.urls.toQuery(this.params()),
            loader: ({ params }) => this.client.api.query.search(params),
          });
        }
        ```
      </Tab>
    </Tabs>
  </Lang>

  <Lang value="react">
    ```tsx title="src/useUrlSearch.ts"
    import { filter, legacyFilterToFilter } from "@sinequa/atomic";
    import type { Filter, Result } from "@sinequa/atomic";
    import { useCallback, useEffect, useState } from "react";
    import { ready, sinequa } from "./sinequa";

    function decodeFilters(encoded: string | null): Filter | undefined {
      if (!encoded) return undefined;

      try {
        const legacy = JSON.parse(decodeURIComponent(encoded));
        // The stored shape is the legacy one; convert to the current model.
        return filter.and(...legacy.map((one: unknown) => legacyFilterToFilter(one as never)));
      } catch {
        // A hand-edited URL should degrade to "no filter", not crash the page.
        return undefined;
      }
    }

    /** The URL is the source of truth, so sharing and the back button work. */
    export function useUrlSearch() {
      const [result, setResult] = useState<Result>();
      const [href, setHref] = useState(() => window.location.href);

      // Back and forward must re-run the search.
      useEffect(() => {
        const onPop = () => setHref(window.location.href);
        window.addEventListener("popstate", onPop);
        return () => window.removeEventListener("popstate", onPop);
      }, []);

      useEffect(() => {
        const params = new URL(href).searchParams;
        let active = true;

        ready
          .then(() =>
            sinequa.api.query.search({
              name: params.get("n") ?? "<your-query>",
              text: params.get("q") ?? undefined,
              // `page` is one-based: a missing parameter must not become 0.
              page: Number(params.get("p")) || 1,
              pageSize: 10,
              tab: params.get("t") ?? undefined,
              sort: params.get("s") ?? undefined,
              filters: decodeFilters(params.get("f")),
            }),
          )
          .then((next) => active && setResult(next));

        return () => {
          active = false;
        };
      }, [href]);

      const write = useCallback((params: Record<string, string>, replace = false) => {
        const url = new URL(window.location.href);
        for (const [key, value] of Object.entries(params)) {
          if (value) url.searchParams.set(key, value);
          else url.searchParams.delete(key);
        }
        // replaceState while typing, pushState on a deliberate action.
        history[replace ? "replaceState" : "pushState"](null, "", url);
        setHref(url.href);
      }, []);

      return { result, write };
    }
    ```
  </Lang>
</CodeSample>

## Pitfalls [#pitfalls]

<Accordions>
  <Accordion title="A missing page parameter becomes page 0">
    `getQueryPageFromUrl` returns `0` when `p` is absent, but `Query.page` is **one-based** — page 0 is not the
    first page.

    Treat a falsy value as 1: `page: params.page || 1`, as every example above does.
  </Accordion>

  <Accordion title="getIdFromUrl on a URL with no id">
    It returns `undefined`, so `if (id)` behaves as you would expect.

    Before 2.5.0 it ran `decodeURIComponent(undefined)` and returned the nine-character string `"undefined"` — a
    truthy value that read as a document id. Code that guarded against that string can drop the check.
  </Accordion>

  <Accordion title="The helpers round-trip filters through the legacy shape">
    `QueryParams.filters` is `LegacyFilter[]`. A filter built with `filter.and(...)` and passed through
    `getUrlParamsFromQueryParams` comes back in the older shape, so it must go through `legacyFilterToFilter` before
    being assigned to `Query.filters`.

    That is deliberate, and it is why the conversion runs one way only. `LegacyFilter` carries `name` and
    `display` — the aggregation a filter came from and the label to show for it — which the structured `Filter`
    model has no room for. A filter panel needs both to render a chip and to know which filter to replace when the
    same field is filtered twice, so the URL shape keeps them. Going the other way would have to invent them.

    If that conversion is the only reason you are using the helpers, serialising your own state — as the Angular and
    React examples do — avoids a lossy hop.
  </Accordion>

  <Accordion title="A history entry per keystroke">
    Writing the URL with `pushState` on every input event fills the history, and the back button then walks the
    user backwards one character at a time.

    Use `replaceState` while typing and `pushState` on a deliberate action — a submitted search, a facet click, a
    page change.
  </Accordion>

  <Accordion title="The back button changes the address bar and nothing else">
    Writing the URL is half the job. Without a `popstate` listener — or a router that re-reads its parameters — the
    back button changes the address bar while the view stays put.

    The Angular example gets this for free by deriving the query from `queryParams`.
  </Accordion>

  <Accordion title="A hand-edited URL blanks the page">
    A URL is user input: it can be hand-edited, truncated by a chat client, or built by an older version of your
    application. Wrap the filter decoding in a `try`/`catch` and degrade to no filter, rather than letting a
    `JSON.parse` failure blank the page.
  </Accordion>

  <Accordion title="The search reruns from the URL, but the facet forgets what was selected">
    Converting to `Filter` for the query (via `legacyFilterToFilter`) is one thing; highlighting the right facet
    items after that search comes back is another. `Filter` has no room for `name`/`display` — see the pitfall
    above — so matching an `AggregationItem` against it directly does not work, and for a distribution bucket a plain
    `value` comparison fails outright.

    Use `getFiltersFromUrl(url)` (or `params.filters`) with `flattenLegacyFilterValues`, not the converted `Filter`,
    to mark `$selected` — see [Restoring selection after a reload](/atomic/search/aggregations#restoring-selection-after-a-reload).
  </Accordion>
</Accordions>

## What's next [#whats-next]

<Cards>
  <Card title="Filtering results" href="/atomic/search/filters">
    The current filter model, and the migration helper.
  </Card>

  <Card title="Text and paging" href="/atomic/search/text-and-paging">
    Why the page must reset when the rest of the state changes.
  </Card>

  <Card title="Tabs, scopes and sorting" href="/atomic/search/tabs-scopes-sorting">
    The other selectors worth keeping in the URL.
  </Card>
</Cards>
