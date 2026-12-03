# Tabs, scopes and sorting (/atomic/search/tabs-scopes-sorting)



Three properties of a query, three server-configured lists of options, and one rule: read the options from the
configuration rather than writing them in your code. An administrator changes them, and an interface that
hardcoded a list quietly stops matching the deployment.

| Property | Restricts                                           | Options come from        |
| -------- | --------------------------------------------------- | ------------------------ |
| `tab`    | A top-level slice of the corpus, with its own count | `CCQuery.tabSearch.tabs` |
| `scope`  | A server-defined subset the user switches between   | `CCQuery.scopes`         |
| `sort`   | The ordering — **by name, not by clause**           | `CCQuery.sortingChoices` |

## Tabs [#tabs]

<Callout title="Concept — a tab">
  A tab is a distribution presented as navigation: "All (1 240)", "Documents (830)", "People (78)". The server
  counts each one, so the numbers come back with the results — you do not run a query per tab.
</Callout>

`result.tabs` carries each tab with its `count`; `result.tab` is the one that was applied.

<CodeSample id="tabs-render" title="Tabs with their counts">
  <Lang value="js">
    ```ts title="src/tabs.ts"
    import { createAtomicClient, sysLang } from "@sinequa/atomic";
    import type { Result } from "@sinequa/atomic";

    const client = createAtomicClient({
      app: "<your-app>",
      backendUrl: "https://<your-sinequa-server>",
    });

    await client.initializeConfig();
    await client.auth.login();

    const state = { text: "report", tab: undefined as string | undefined, page: 1 };

    export async function search(): Promise<Result> {
      return client.api.query.search({
        name: "<your-query>",
        text: state.text,
        tab: state.tab,
        page: state.page,
        pageSize: 10,
      });
    }

    export async function selectTab(value: string) {
      state.tab = value;
      // A different tab is a different result set: page 7 of it may not exist.
      state.page = 1;
      return search();
    }

    const result = await search();

    for (const tab of result.tabs ?? []) {
      const selected = tab.value === result.tab;
      // Labels are multilingual strings — decode before displaying.
      console.log(`${selected ? ">" : " "} ${sysLang(tab.display, "en-US")} (${tab.count})`);
    }
    ```
  </Lang>

  <Lang value="angular">
    ```ts title="src/app/tabs.component.ts"
    import { ChangeDetectionStrategy, Component, inject, resource, signal } from "@angular/core";
    import { sysLang } from "@sinequa/atomic";
    import { SINEQUA } from "./sinequa";

    @Component({
      selector: "app-tabs",
      changeDetection: ChangeDetectionStrategy.OnPush,
      template: `
        @if (results.value(); as result) {
          <nav>
            @for (tab of result.tabs ?? []; track tab.value) {
              <button
                type="button"
                [attr.aria-current]="tab.value === result.tab ? 'page' : null"
                (click)="select(tab.value)"
              >
                {{ label(tab.display) }} ({{ tab.count }})
              </button>
            }
          </nav>

          <p>{{ result.rowCount }} document(s)</p>
        }
      `,
    })
    export class TabsComponent {
      private readonly client = inject(SINEQUA);

      readonly text = signal("report");
      readonly tab = signal<string | undefined>(undefined);
      readonly page = signal(1);

      readonly results = resource({
        params: () => ({ text: this.text(), tab: this.tab(), page: this.page() }),
        loader: ({ params }) =>
          this.client.api.query.search({
            name: "<your-query>",
            text: params.text,
            tab: params.tab,
            page: params.page,
            pageSize: 10,
          }),
      });

      /** A different tab is a different result set: reset the page. */
      select(value: string) {
        this.page.set(1);
        this.tab.set(value);
      }

      label(display: string) {
        return sysLang(display, navigator.language);
      }
    }
    ```
  </Lang>

  <Lang value="react">
    ```tsx title="src/Tabs.tsx"
    import { sysLang } from "@sinequa/atomic";
    import type { Result } from "@sinequa/atomic";
    import { useEffect, useState } from "react";
    import { ready, sinequa } from "./sinequa";

    export function Tabs() {
      const [tab, setTab] = useState<string>();
      const [page, setPage] = useState(1);
      const [result, setResult] = useState<Result>();

      useEffect(() => {
        let active = true;
        ready
          .then(() =>
            sinequa.api.query.search({
              name: "<your-query>",
              text: "report",
              tab,
              page,
              pageSize: 10,
            }),
          )
          .then((next) => active && setResult(next));
        return () => {
          active = false;
        };
      }, [tab, page]);

      /** A different tab is a different result set: reset the page. */
      function select(value: string) {
        setPage(1);
        setTab(value);
      }

      if (!result) return <p>Searching…</p>;

      return (
        <>
          <nav>
            {(result.tabs ?? []).map((entry) => (
              <button
                key={entry.value}
                type="button"
                aria-current={entry.value === result.tab ? "page" : undefined}
                onClick={() => select(entry.value)}
              >
                {sysLang(entry.display, navigator.language)} ({entry.count})
              </button>
            ))}
          </nav>

          <p>{result.rowCount} document(s)</p>
        </>
      );
    }
    ```
  </Lang>
</CodeSample>

### What the tab configuration decides [#what-the-tab-configuration-decides]

`CCQuery.tabSearch` holds more than the list, and two of its keys change what you receive:

<TypeTable
  type="{
  column: {
    type: &#x22;string&#x22;,
    description: &#x22;The column the tabs distribute over — often a document type or a source.&#x22;,
  },
  tabs: {
    type: &#x22;CCTab[]&#x22;,
    description:
      &#x22;Each with `value` (what you send), `display` (a multilingual label), `isDefault`, and its own `sortingChoices`.&#x22;,
  },
  totalIsSumOfTabTotals: {
    type: &#x22;boolean&#x22;,
    description:
      &#x22;Whether the overall count is the sum of the tabs. When false, do not add the tab counts and expect rowCount.&#x22;,
  },
  loadAggregationsForSelectedTab: {
    type: &#x22;boolean&#x22;,
    description:
      &#x22;Whether facets are recomputed for the selected tab. When true, the facets you render change with the tab.&#x22;,
  },
  columnIsTree: { type: &#x22;boolean&#x22;, description: &#x22;The tab column is hierarchical.&#x22; },
}"
/>

A `CCTab` also carries `excludedAggregations` and `excludedIndices`: selecting that tab drops those facets from
the response and those indexes from the search. So a facet disappearing when a tab is selected is
configuration, not a bug.

## Scopes [#scopes]

A scope is a restriction the administrator defined and named — a subset of the corpus the user can switch
between, without expressing it as a filter. Options come from `CCQuery.scopes`, each with `name`, an optional
`display`, and `isDefault`.

```ts title="applying a scope" partial
const result = await client.api.query.search({
  name: "<your-query>",
  text: "report",
  scope: "internal-only", // a CCScope name
});
```

`result.scope` reports the one applied. Use scopes for restrictions the *server* owns, and
[filters](/atomic/search/filters) for everything the user builds.

## Sorting [#sorting]

`sort` takes the **name** of a sorting choice, not an ordering clause:

```ts title="sorting by name" partial
const app = await client.api.app.get();
const choices = app.queries["<your-query>"].sortingChoices ?? [];

// ["relevance", "date", "title"] — whatever the administrator configured
console.log(choices.map((c) => c.name));

const result = await client.api.query.search({
  name: "<your-query>",
  text: "report",
  sort: "date",
});
```

### Which choice is the default depends on the query [#which-choice-is-the-default-depends-on-the-query]

Two flags on `CCSortingChoice`, and the one that applies is decided by whether the query had text to rank by:

| Flag                     | Applies when                                                |
| ------------------------ | ----------------------------------------------------------- |
| `isDefaultWithRelevance` | The query had search text — `result.hasRelevance` is `true` |
| `isDefaultNoRelevance`   | It did not: a corpus listing has no relevance to sort on    |

So a "sort by relevance" option must be hidden, or disabled, when `hasRelevance` is `false` — there is nothing
to sort by:

```ts title="offering the right options" partial
const available = choices.filter(
  (choice) => result.hasRelevance || choice.name !== "relevance",
);

const currentDefault = choices.find((choice) =>
  result.hasRelevance ? choice.isDefaultWithRelevance : choice.isDefaultNoRelevance,
);
```

## Pitfalls [#pitfalls]

<Accordions>
  <Accordion title="Keeping the page number when the tab, scope or sort changes">
    Each of the three produces a different result set. Staying on page 7 of a set that now has two pages answers
    with nothing, and it reads as "no results" for a query that has plenty.

    Reset the page on any of them — as on a new search text or a changed filter.
  </Accordion>

  <Accordion title="Passing an ORDER BY clause to sort">
    `sort` is a **name** from `sortingChoices`. The clause itself lives server-side, in that choice's
    `orderByClause`, and the server validates what it accepts.

    `Query.orderBy` does take a raw clause, and it bypasses that configuration. Reach for it only when you have a
    reason the server side cannot express — and know that you lose the administrator's tuning.
  </Accordion>

  <Accordion title="Hardcoding the list of tabs or sort options">
    The most common version of this is a hardcoded "Relevance / Date / Title" selector. It works until the
    administrator renames a choice, adds one, or deploys against a different application — after which your
    interface sends a name the server does not know.

    Read `sortingChoices`, `scopes` and `tabSearch.tabs` from `CCApp` once at start-up. See
    [Server configuration](/atomic/core/server-config).
  </Accordion>

  <Accordion title="Offering &#x22;sort by relevance&#x22; on a query with no text">
    `hasRelevance` is `false` when the query had nothing to rank by. Sorting by relevance then orders by nothing in
    particular, and the server's own default is the `isDefaultNoRelevance` choice instead.

    Filter the options on `hasRelevance`, as above.
  </Accordion>

  <Accordion title="Tabs also carry their own sorting choices">
    `CCTab.sortingChoices` can differ from the query's. A tab of people may sort by name where documents sort by
    date, so the selector's options may need to change with the selected tab — read them from the tab when it has
    its own.
  </Accordion>

  <Accordion title="Summing tab counts to get the total">
    Only valid when `tabSearch.totalIsSumOfTabTotals` is `true`. Otherwise documents can appear in several tabs, or
    in none, and the sum is not `rowCount`.

    Display `rowCount` for the total, and each tab's `count` for the tab.
  </Accordion>
</Accordions>

## What's next [#whats-next]

<Cards>
  <Card title="Aggregations" href="/atomic/search/aggregations">
    Facets, which tabs can exclude and which may be recomputed per tab.
  </Card>

  <Card title="Server configuration" href="/atomic/core/server-config">
    Where all three lists of options come from.
  </Card>

  <Card title="URL state" href="/atomic/search/url-state">
    Keeping the tab, scope and sort in the address bar.
  </Card>
</Cards>
