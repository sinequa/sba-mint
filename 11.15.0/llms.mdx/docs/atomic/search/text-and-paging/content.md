# Text and paging (/atomic/search/text-and-paging)



A search box and a pager. The only thing that needs care is reading pagination back, because two of the useful
fields are computed by the library rather than sent by the server.

## A search box with a pager [#a-search-box-with-a-pager]

<CodeSample id="paging-complete" title="Search, page, and report the total">
  <Lang value="js">
    ```ts title="src/search-ui.ts"
    import { createAtomicClient } from "@sinequa/atomic";
    import type { Query, Result, ResultPages } from "@sinequa/atomic";

    const client = createAtomicClient({
      app: "<your-app>",
      backendUrl: "https://<your-sinequa-server>",
    });

    await client.initializeConfig();
    await client.auth.login();

    const state = { text: "", page: 1 };

    export async function search(text: string) {
      // A new search always starts at page 1: keeping the page would show an empty
      // page 7 of a result set that now has two.
      state.text = text;
      state.page = 1;
      return run();
    }

    export async function goToPage(page: number) {
      state.page = page;
      return run();
    }

    async function run() {
      const query: Query = {
        name: "<your-query>",
        text: state.text,
        page: state.page,
        pageSize: 10,
      };

      // nextPage and previousPage are computed by the library and declared in the
      // return type, so an annotation is enough.
      // Throws (ApiError, ServerError, UnauthorizedError...) when the request fails.
      const result: Result & ResultPages = await client.api.query.search(query);

      return result;
    }
    ```
  </Lang>

  <Lang value="angular">
    <Tabs items="[&#x22;search.service.ts&#x22;, &#x22;search.component.ts&#x22;]">
      <Tab value="search.service.ts">
        ```ts title="src/app/search.service.ts"
        import { Injectable, computed, inject, resource, signal } from "@angular/core";
        import { SINEQUA } from "./sinequa";

        @Injectable({ providedIn: "root" })
        export class SearchService {
          private readonly client = inject(SINEQUA);

          readonly text = signal("");
          readonly page = signal(1);

          readonly results = resource({
            params: () => ({ text: this.text(), page: this.page() }),
            loader: ({ params }) =>
              this.client.api.query.search({
                name: "<your-query>",
                text: params.text,
                page: params.page,
                pageSize: 10,
              }),
          });

          readonly total = computed(() => this.results.value()?.rowCount ?? 0);

          /** A new search resets the page: page 7 of a two-page result set is empty. */
          searchFor(text: string) {
            this.page.set(1);
            this.text.set(text);
          }
        }
        ```
      </Tab>

      <Tab value="search.component.ts">
        ```ts title="src/app/search.component.ts"
        import { ChangeDetectionStrategy, Component, inject } from "@angular/core";
        import { SearchService } from "./search.service";

        @Component({
          selector: "app-search",
          changeDetection: ChangeDetectionStrategy.OnPush,
          template: `
            <input
              [value]="search.text()"
              (change)="search.searchFor(value($event))"
              placeholder="Search…"
              aria-label="Search"
            />

            @if (search.results.isLoading()) {
              <p>Searching…</p>
            } @else if (search.results.value(); as result) {
              <p>{{ search.total() }} document(s)</p>

              <ol [attr.start]="(result.page - 1) * result.pageSize + 1">
                @for (record of result.records; track record.id) {
                  <li>{{ record.title }}</li>
                }
              </ol>

              <!-- undefined at the ends, so a falsy check is the whole guard -->
              <button type="button" [disabled]="!result.previousPage" (click)="go(result.previousPage)">
                Previous
              </button>
              <button type="button" [disabled]="!result.nextPage" (click)="go(result.nextPage)">Next</button>
            }
          `,
        })
        export class SearchComponent {
          readonly search = inject(SearchService);

          go(page: number | undefined) {
            if (page) this.search.page.set(page);
          }

          value(event: Event) {
            return (event.target as HTMLInputElement).value;
          }
        }
        ```
      </Tab>
    </Tabs>
  </Lang>

  <Lang value="react">
    ```tsx title="src/SearchUI.tsx"
    import type { Result, ResultPages } from "@sinequa/atomic";
    import { useEffect, useState } from "react";
    import { ready, sinequa } from "./sinequa";

    export function SearchUI() {
      const [text, setText] = useState("");
      const [page, setPage] = useState(1);
      const [result, setResult] = useState<Result & ResultPages>();

      useEffect(() => {
        let active = true;

        ready
          .then(
            () =>
              sinequa.api.query.search({
                name: "<your-query>",
                text,
                page,
                pageSize: 10,
              }),
          )
          .then((next) => active && setResult(next));

        return () => {
          active = false;
        };
      }, [text, page]);

      /** A new search resets the page: page 7 of a two-page result set is empty. */
      function searchFor(next: string) {
        setPage(1);
        setText(next);
      }

      if (!result) return <p>Searching…</p>;

      return (
        <>
          <input
            defaultValue={text}
            onBlur={(event) => searchFor(event.target.value)}
            placeholder="Search…"
            aria-label="Search"
          />

          <p>{result.rowCount} document(s)</p>

          <ol start={(result.page - 1) * result.pageSize + 1}>
            {result.records.map((record) => (
              <li key={record.id}>{record.title}</li>
            ))}
          </ol>

          {/* undefined at the ends, so a falsy check is the whole guard */}
          <button type="button" disabled={!result.previousPage} onClick={() => setPage(result.previousPage!)}>
            Previous
          </button>
          <button type="button" disabled={!result.nextPage} onClick={() => setPage(result.nextPage!)}>
            Next
          </button>
        </>
      );
    }
    ```
  </Lang>
</CodeSample>

## The pagination fields [#the-pagination-fields]

<TypeTable
  type="{
  page: { type: &#x22;number&#x22;, description: &#x22;The page returned, one-based.&#x22; },
  pageSize: { type: &#x22;number&#x22;, description: &#x22;As applied — the server's configured size when the query omits it.&#x22; },
  rowCount: { type: &#x22;number&#x22;, description: &#x22;Documents matching the query. The number to display.&#x22; },
  nextPage: {
    type: &#x22;number | undefined&#x22;,
    description:
      &#x22;Computed by the library from page, pageSize and rowCount. Undefined on the last page — and undefined, not NaN, when the response carries no pagination at all.&#x22;,
  },
  previousPage: { type: &#x22;number | undefined&#x22;, description: &#x22;The same, for the other direction.&#x22; },
}"
/>

`nextPage` and `previousPage` come from `resultPages()`, which the library applies to every search response. It
is exported, so you can apply it yourself to a result you obtained another way:

```ts title="computing them from any response" partial
import { resultPages } from "@sinequa/atomic";

const { nextPage, previousPage } = resultPages(result);
```

<Callout type="warn" title="Why this is not left to the caller">
  `Math.ceil(undefined / undefined)` is `NaN`, and every comparison against `NaN` is false — so a response with
  **no** pagination read exactly like one on its **last** page. Both are now reported as `undefined` explicitly,
  which a falsy check handles correctly.
</Callout>

## Accumulating pages instead of replacing them [#accumulating-pages-instead-of-replacing-them]

For an infinite scroll, keep the pages you already have. Each record carries `$page`, so you can tell where it
came from:

```ts title="appending, not replacing" partial
const next = await client.api.query.search({ ...base, page });

// $page is set by the library on every record.
records.push(...next.records);
```

## Pitfalls [#pitfalls]

<Accordions>
  <Accordion title="Keeping the page number across a new search">
    Change the text and stay on page 7, and a result set that now has two pages answers with nothing. It looks like
    "no results" for a query that has plenty.

    Reset the page whenever the text, the filters, the tab or the sort changes — anything that changes the result
    set.
  </Accordion>

  <Accordion title="Where nextPage comes from">
    It is not a server field: the library computes it from `page`, `pageSize` and `rowCount`, and declares it
    through `ResultPages` in the return type of `fetchQuery` — so `result.nextPage` type-checks as it stands.

    Before 2.5.0 the signature said `Result` alone and reaching it took a cast (`as Result & ResultPages`), which
    is why older code carries one. `resultPages(result)` computes the same fields from a bare `Result`, for a
    response that came from somewhere else.
  </Accordion>

  <Accordion title="Deriving the last page from rowCount">
    `Math.ceil(rowCount / pageSize)` is right often enough to be dangerous: `rowCount` may be capped by the engine,
    and an `aggregate` response has neither field. If you only need "is there a next page", read `nextPage`.
  </Accordion>

  <Accordion title="Searching on every keystroke">
    Each keystroke is a request, and the answers can arrive out of order — the user sees results for a prefix of
    what they typed. Debounce the input, and ignore a reply that is no longer current, as the React example does
    with its `active` flag.

    For suggestions rather than results, see [Autocomplete](/atomic/search/autocomplete), which also cancels in-flight requests.
  </Accordion>

  <Accordion title="pageSize: 0 to mean &#x22;no limit&#x22;">
    It is treated as "no pagination" rather than "everything", so `nextPage` and `previousPage` come back
    `undefined`. To fetch only facets and no documents, use `isFirstPage: true`; to read a large result set, page
    through it.
  </Accordion>
</Accordions>

## What's next [#whats-next]

<Cards>
  <Card title="Query syntax" href="/atomic/search/query-syntax">
    What the text field accepts beyond plain words.
  </Card>

  <Card title="Filtering results" href="/atomic/search/filters">
    Narrowing the result set.
  </Card>

  <Card title="URL state" href="/atomic/search/url-state">
    Putting the text and the page in the address bar.
  </Card>
</Cards>
