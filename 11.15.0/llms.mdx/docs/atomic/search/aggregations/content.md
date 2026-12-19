# Aggregations (/atomic/search/aggregations)



Facet counts arrive with the search response, in `result.aggregations`. You do not request them; you render
them, and you re-run the search when one is clicked.

<Callout title="Concept — aggregation">
  An aggregation counts documents per value of an index column, computed over the whole result set. "PDF (412),
  Word (87)" in a sidebar is an aggregation on `docformat`. Which ones exist is decided by the query web service,
  not by your code.
</Callout>

## Three kinds, and how to tell them apart [#three-kinds-and-how-to-tell-them-apart]

The flags on an aggregation change what its items *mean* — read them before rendering:

| Flag                   | Items are                                                          | Filter with                    |
| ---------------------- | ------------------------------------------------------------------ | ------------------------------ |
| *(none)*               | Plain values                                                       | `filter.eq` / `filter.in`      |
| `isDistribution`       | Ranges — dates, sizes — whose `value` is a server-built expression | `filter.distribution`          |
| `isTree`               | Nodes of a hierarchy, expanded a level at a time                   | `filter.eq` on the node's path |
| `valuesAreExpressions` | Expressions; compare items on `display`, not `value`               | see below                      |

Getting this wrong has one loud symptom: `500 — "Field type error"`. See
[Filtering results](/atomic/search/filters).

## Rendering a facet [#rendering-a-facet]

<CodeSample id="agg-render" title="A facet list with selection and counts">
  <Lang value="js">
    ```ts title="src/facet.ts"
    import { aggregationItemStrictCompare, createAtomicClient, filter, sysLang } from "@sinequa/atomic";
    import type { Aggregation, AggregationItem, Filter } from "@sinequa/atomic";

    const client = createAtomicClient({
      app: "<your-app>",
      backendUrl: "https://<your-sinequa-server>",
    });

    await client.initializeConfig();
    await client.auth.login();

    const selected: AggregationItem[] = [];

    let result = await client.api.query.search({ name: "<your-query>", text: "report", pageSize: 10 });

    const formats = result.aggregations.find((a) => a.column === "docformat");
    if (formats) render(formats);

    function render(aggregation: Aggregation) {
      for (const item of aggregation.items ?? []) {
        // `display` is a multilingual string; decode it before showing it.
        const label = sysLang(String(item.display ?? item.value), navigator.language);

        // Comparing on the right field is what this helper is for: an aggregation whose
        // values are expressions must be compared on `display`.
        const isSelected = selected.some((s) => aggregationItemStrictCompare(aggregation, s, item));

        console.log(`${isSelected ? "[x]" : "[ ]"} ${label} (${item.count})`);
      }

      // More items exist than were returned — set by the library, not the server.
      if (aggregation.$hasMore) console.log("… load more");
    }

    /** The filter for one clicked item, whatever kind of facet it came from. */
    function filterFor(aggregation: Aggregation, item: AggregationItem): Filter | undefined {
      if (aggregation.isDistribution) {
        const parsed = filter.distribution(aggregation.column, item.value);
        if (parsed) return parsed;
      }
      return item.value === null
        ? filter.isNull(aggregation.column)
        : filter.eq(aggregation.column, item.value);
    }

    export async function toggle(aggregation: Aggregation, item: AggregationItem) {
      const index = selected.findIndex((s) => aggregationItemStrictCompare(aggregation, s, item));
      if (index >= 0) selected.splice(index, 1);
      else selected.push(item);

      result = await client.api.query.search({
        name: "<your-query>",
        text: "report",
        pageSize: 10,
        // `and` drops the undefined entries, so an empty selection means no filter.
        filters: filter.and(...selected.map((item) => filterFor(aggregation, item))),
      });
    }
    ```
  </Lang>

  <Lang value="angular">
    ```ts title="src/app/facet.component.ts"
    import { ChangeDetectionStrategy, Component, computed, inject, input, signal } from "@angular/core";
    import { aggregationItemStrictCompare, sysLang } from "@sinequa/atomic";
    import type { Aggregation, AggregationItem } from "@sinequa/atomic";
    import { SINEQUA } from "./sinequa";

    @Component({
      selector: "app-facet",
      changeDetection: ChangeDetectionStrategy.OnPush,
      template: `
        <h3>{{ label(aggregation().name) }}</h3>

        <ul>
          @for (item of items(); track item.value) {
            <li>
              <button type="button" [attr.aria-pressed]="isSelected(item)" (click)="toggle.emit(item)">
                {{ label(item.display ?? item.value) }} ({{ item.count }})
              </button>
            </li>
          }
        </ul>

        <!-- $hasMore is set by the library from the item count, not by the server. -->
        @if (aggregation().$hasMore) {
          <button type="button" (click)="loadMore()" [disabled]="loading()">
            {{ loading() ? 'Loading…' : 'Load more' }}
          </button>
        }
      `,
    })
    export class FacetComponent {
      private readonly client = inject(SINEQUA);

      readonly aggregation = input.required<Aggregation>();
      readonly selected = input<AggregationItem[]>([]);

      readonly loading = signal(false);
      private readonly extra = signal<AggregationItem[]>([]);

      readonly items = computed(() => [...(this.aggregation().items ?? []), ...this.extra()]);

      /** Compares on `display` or `value` depending on the aggregation — hence the helper. */
      isSelected(item: AggregationItem) {
        return this.selected().some((s) => aggregationItemStrictCompare(this.aggregation(), s, item));
      }

      label(value: unknown) {
        return sysLang(String(value ?? ""), navigator.language);
      }

      /**
       * Pages through this aggregation's items. The page size comes from the declared
       * `aggregationCounts`; pass a 4th argument to override it for this call only.
       */
      async loadMore() {
        this.loading.set(true);
        try {
          const next = await this.client.api.query.aggregate(this.aggregation(), {
            name: "<your-query>",
            text: "report",
          });
          this.extra.update((current) => [...current, ...(next.items ?? []).slice(current.length)]);
        } finally {
          this.loading.set(false);
        }
      }
    }
    ```
  </Lang>

  <Lang value="react">
    ```tsx title="src/Facet.tsx"
    import { aggregationItemStrictCompare, sysLang } from "@sinequa/atomic";
    import type { Aggregation, AggregationItem } from "@sinequa/atomic";
    import { useState } from "react";
    import { sinequa } from "./sinequa";

    export function Facet({
      aggregation,
      selected,
      onToggle,
    }: {
      aggregation: Aggregation;
      selected: AggregationItem[];
      onToggle: (item: AggregationItem) => void;
    }) {
      const [extra, setExtra] = useState<AggregationItem[]>([]);
      const [loading, setLoading] = useState(false);

      const items = [...(aggregation.items ?? []), ...extra];

      /**
       * Pages through this aggregation's items. The page size comes from the declared
       * `aggregationCounts`; pass a 4th argument to override it for this call only.
       */
      async function loadMore() {
        setLoading(true);
        try {
          const next = await sinequa.api.query.aggregate(aggregation, { name: "<your-query>", text: "report" });
          setExtra((current) => [...current, ...(next.items ?? []).slice(current.length)]);
        } finally {
          setLoading(false);
        }
      }

      return (
        <>
          <h3>{sysLang(aggregation.name, navigator.language)}</h3>

          <ul>
            {items.map((item) => (
              <li key={String(item.value)}>
                <button
                  type="button"
                  /* Compares on display or value depending on the aggregation. */
                  aria-pressed={selected.some((s) => aggregationItemStrictCompare(aggregation, s, item))}
                  onClick={() => onToggle(item)}
                >
                  {sysLang(String(item.display ?? item.value), navigator.language)} ({item.count})
                </button>
              </li>
            ))}
          </ul>

          {/* $hasMore is set by the library from the item count, not by the server. */}
          {aggregation.$hasMore && (
            <button type="button" onClick={loadMore} disabled={loading}>
              {loading ? "Loading…" : "Load more"}
            </button>
          )}
        </>
      );
    }
    ```
  </Lang>
</CodeSample>

## Restoring selection after a reload [#restoring-selection-after-a-reload]

A reloaded search — a saved search, a shared URL, `sessionStorage` — carries its selection as `query.filters`,
not as an `AggregationItem[]` you already had in memory at click time. `aggregationItemStrictCompare` cannot help
here: it compares two *items*, and a filter leaf is not one — only its `value` and `display` are.

`flattenLegacyFilterValues(filters)` flattens a `LegacyFilter` tree (`and`/`or`, the legacy `.filters` array) into
the flat list of every leaf `value` and `display` it carries, so a plain membership check restores the same
selection `aggregationItemStrictCompare` would have given at click time:

```ts title="src/restore-selection.ts" partial
import { flattenLegacyFilterValues } from "@sinequa/atomic";
import type { Aggregation, LegacyFilter } from "@sinequa/atomic";

function markSelected(aggregation: Aggregation, stored: LegacyFilter | undefined) {
  const flattened = stored ? flattenLegacyFilterValues([stored]) : [];

  for (const item of aggregation.items ?? []) {
    // Same rule as aggregationItemStrictCompare: compare on display for a distribution
    // bucket (or any valuesAreExpressions aggregation), on value otherwise.
    const key = aggregation.valuesAreExpressions ? item.display : item.value;
    item.$selected = flattened.includes(String(key ?? ""));
  }
}
```

This is what a facet built on `LegacyFilter`-shaped stored state — see [URL state](/atomic/search/url-state) — needs to
highlight the right buckets again. A plain `item.value === filter.value` fails for a distribution: the stored
filter only ever carries the bucket's numeric thresholds (`10240`, `102400`), never the expression the item
itself holds.

## Loading more items [#loading-more-items]

`client.api.query.aggregate(aggregation, query, audit?, count?)` pages through one aggregation. It computes
`skip` from how many items the aggregation already holds, asks for the next slice, and returns the aggregation
with them appended.

### The page size is the administrator's decision [#the-page-size-is-the-administrators-decision]

Each facet carries a `count` in the query web service's configuration — *the maximum number of values to
retrieve* — and **the query response does not repeat it**. There is no field on the aggregation that says how
many values were asked for, so the library cannot discover it: you tell it once.

On a real server `CCAggregation.count` is typed `number` but is an **empty string** (`""`) when the administrator
never set one. The library reads anything that is not a number as "not declared" and falls back on 10, so the
`aggregationCounts` snippets below can map `a.count` as is.

<CodeSample id="agg-declare-counts" title="Declare the real page sizes at start-up">
  <Lang value="js">
    ```ts title="src/sinequa.ts"
    import { createAtomicClient } from "@sinequa/atomic";

    export const sinequa = createAtomicClient({
      app: "<your-app>",
      backendUrl: "https://<your-sinequa-server>",
    });

    export const ready = (async () => {
      await sinequa.initializeConfig();
      await sinequa.auth.login();

      // Read the configuration once, and hand the real page sizes to the library.
      // Without this it assumes 10, which makes `$hasMore` wrong both ways.
      const app = await sinequa.api.app.get();
      const queryName = app.defaultQueryName ?? "<your-query>";

      sinequa.configure({
        aggregationCounts: Object.fromEntries(
          (app.queries[queryName].aggregations ?? []).map((a) => [a.name, a.count]),
        ),
      });
    })();
    ```
  </Lang>

  <Lang value="angular">
    ```ts title="src/app/sinequa.ts"
    import { InjectionToken, inject, provideAppInitializer } from "@angular/core";
    import { type AtomicClient, createAtomicClient } from "@sinequa/atomic";

    export const SINEQUA = new InjectionToken<AtomicClient>("Sinequa client", {
      factory: () =>
        createAtomicClient({
          app: "<your-app>",
          backendUrl: "https://<your-sinequa-server>",
        }),
    });

    export function provideSinequa() {
      return provideAppInitializer(async () => {
        const client = inject(SINEQUA);
        await client.initializeConfig();
        await client.auth.login();

        // Read the configuration once, and hand the real page sizes to the library.
        // Without this it assumes 10, which makes `$hasMore` wrong both ways.
        const app = await client.api.app.get();
        const queryName = app.defaultQueryName ?? "<your-query>";

        client.configure({
          aggregationCounts: Object.fromEntries(
            (app.queries[queryName].aggregations ?? []).map((a) => [a.name, a.count]),
          ),
        });
      });
    }
    ```
  </Lang>

  <Lang value="react">
    ```ts title="src/sinequa.ts"
    import { createAtomicClient } from "@sinequa/atomic";

    export const sinequa = createAtomicClient({
      app: "<your-app>",
      backendUrl: "https://<your-sinequa-server>",
    });

    export const ready = (async () => {
      await sinequa.initializeConfig();
      await sinequa.auth.login();

      // Read the configuration once, and hand the real page sizes to the library.
      // Without this it assumes 10, which makes `$hasMore` wrong both ways.
      const app = await sinequa.api.app.get();
      const queryName = app.defaultQueryName ?? "<your-query>";

      sinequa.configure({
        aggregationCounts: Object.fromEntries(
          (app.queries[queryName].aggregations ?? []).map((a) => [a.name, a.count]),
        ),
      });
    })();
    ```
  </Lang>
</CodeSample>

The count used for one aggregation is resolved from the most specific source available:

<TypeTable
  type="{
  &#x22;query.aggregations[name].count&#x22;: {
    type: &#x22;number&#x22;,
    description:
      &#x22;What this particular call asked for, as an action: 'aggregate' page does. Wins over everything else.&#x22;,
  },
  &#x22;aggregationCounts[name]&#x22;: {
    type: &#x22;number&#x22;,
    description: &#x22;What your application declared from the app configuration, as above.&#x22;,
  },
  DEFAULT_AGGREGATION_COUNT: {
    type: &#x22;10&#x22;,
    default: &#x22;fallback&#x22;,
    description:
      &#x22;Used when nothing is known. A fallback, not a fact: a facet configured otherwise answers identically, so the client cannot tell.&#x22;,
  },
}"
/>

`resolveAggregationCount(name, query?, counts?)` and `aggregationHasMore(aggregation, count)` are exported, for
code that needs the same reasoning outside a `fetch*` call.

### How the server signals that more exist [#how-the-server-signals-that-more-exist]

There is no "total values" field. Instead, **the server returns one item beyond the `count` it was asked for**
when values remain: ask for 10 and you receive 11, the eleventh being a sentinel that means "there is more".

That extra item is the only signal available, so the test is `items.length > count` — never an equality, which
would hold for exactly one configured count and leave every other facet silently claiming it is complete.
`$hasMore` is computed that way, and it is a client-side flag: the server never sends it.

<Callout type="warn" title="The response to an aggregate query is not a Result">
  A query with `action: "aggregate"` answers with `id`, `queryName`, `aggregations` and `attributes` — no
  `records`, no `rowCount`, no `page`. Type such a response as `AggregateResult`; see
  [Result anatomy](/atomic/core/result).
</Callout>

## Tree facets [#tree-facets]

A tree aggregation covers a hierarchical column such as `treepath`, and is expanded one level at a time with
`action: "open"`:

```ts title="expanding a node" partial
const result = await client.api.query.search({
  name: "<your-query>",
  text: "report",
  action: "open",
  open: [{ expression: "treepath:/HR/Contracts/*", aggregation: "Tree" }],
});
```

The library annotates each node as it goes: `$path` and `$level` are computed on the way back, `hasChildren`
says whether it can be expanded, and `$opened` tracks what the user unfolded. Those are the fields to render
from — you do not walk the paths yourself.

`openParentNodes(node)` reopens the ancestors of a selected node, which is what restores a tree's state after a
reload. Note that it **mutates the tree in place** rather than returning a new one.

## Pitfalls [#pitfalls]

<Accordions>
  <Accordion title="Comparing items with === on value">
    For an aggregation whose `valuesAreExpressions` is set, two different items can share a value while differing in
    `display`. Comparing on `value` then selects the wrong one.

    `aggregationItemStrictCompare(aggregation, a, b)` compares on the right field for that aggregation. Use it for
    selection state held as `AggregationItem[]`.

    When the selection you are comparing against is a stored `LegacyFilter` instead — restoring state after a
    reload — there is no second item to hand `aggregationItemStrictCompare`, and comparing an item's `value` directly
    against the filter fails outright for a distribution: the filter only ever carries the bucket's numeric
    thresholds, never the expression the item holds. `flattenLegacyFilterValues` is the equivalent for that case —
    see [Restoring selection after a reload](#restoring-selection-after-a-reload).
  </Accordion>

  <Accordion title="Showing display raw, and seeing several languages">
    Labels use Sinequa's inline multilingual format — `all[fr]tous[de]alle`. `sysLang(label, locale)` returns the
    right one and passes plain strings through unchanged. See [Localization](/atomic/integration/localization).
  </Accordion>

  <Accordion title="Requesting aggregations separately for a normal search">
    They come with the search response. Sending a second `aggregate` query for the initial render doubles the work
    for nothing.

    `aggregate` is for *paging* one aggregation. To get facets with no documents at all, use `isFirstPage: true` on
    an ordinary search.
  </Accordion>

  <Accordion title="&#x22;Load more&#x22; appears when the facet is complete, or never appears at all">
    The symptom of not declaring `aggregationCounts`. With nothing declared the library assumes a page size of 10,
    and the sentinel is then compared against the wrong number — which goes wrong in **both** directions:

    | Configured `count` | Items received   | `items.length > 10` | Reality                                             |
    | ------------------ | ---------------- | ------------------- | --------------------------------------------------- |
    | 20                 | 20 (no sentinel) | `true`              | **Wrong** — "load more" offered on a complete facet |
    | 5                  | 6 (sentinel)     | `false`             | **Wrong** — more values exist, nothing offered      |
    | 20                 | 21 (sentinel)    | `true`              | Right, but by coincidence                           |

    Declaring the real sizes fixes all three, and it is one call at start-up — see above. The fallback exists so
    the library behaves sanely with no configuration at all, not because 10 is likely to be correct.
  </Accordion>

  <Accordion title="A facet shows one more value than the page size">
    Deliberate, and worth knowing before you count rows. The sentinel item is **kept** in `items`: ask for 20 and
    the aggregation holds 21. Paging stays consistent — `skip` counts the sentinel too, so nothing is duplicated or
    skipped — but a facet configured to 20 renders 21 values.

    Trim the last one yourself when the exact page size matters visually:

    ```ts title="hiding the sentinel" partial
    const count = resolveAggregationCount(agg.name, query, client.config.aggregationCounts);
    const shown = agg.$hasMore ? agg.items.slice(0, count) : agg.items;
    ```
  </Accordion>

  <Accordion title="$hasMore is always false on distributions and trees">
    Deliberate, and easy to miss: the flag is only computed for plain aggregations. A distribution or a tree keeps
    `$hasMore: false` whatever it contains, because paging a bucket list or a hierarchy level is not the same
    operation as paging a flat value list.

    Expand a tree with `action: "open"` instead; a distribution's buckets are all returned at once.
  </Accordion>

  <Accordion title="Assuming $hasMore means a precise remaining count">
    It is a boolean derived from a threshold. It tells you to offer "load more"; it does not tell you how many are
    left, and there is no field that does.
  </Accordion>

  <Accordion title="Matching an aggregation by name when you need column">
    `name` is what the administrator called the facet; `column` is the index column it counts. A filter needs the
    column. Match on whichever you mean, and prefer `column` when building filters.
  </Accordion>
</Accordions>

## What's next [#whats-next]

<Cards>
  <Card title="Filtering results" href="/atomic/search/filters">
    Turning a clicked item into a filter, buckets included.
  </Card>

  <Card title="Tabs, scopes and sorting" href="/atomic/search/tabs-scopes-sorting">
    Tabs are a distribution too — with their own counts.
  </Card>

  <Card title="Server configuration" href="/atomic/core/server-config">
    Where the list of facets comes from.
  </Card>
</Cards>
