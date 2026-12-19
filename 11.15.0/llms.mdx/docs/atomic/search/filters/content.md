# Filtering results (/atomic/search/filters)



A search rarely stays a plain text query. The user ticks "PDF only", clicks a folder in a tree, picks "last
month" — and each of those has to reach the server as a condition on the results. That condition is the
`filters` property of the query, and the `filter` builder is what produces it.

<Callout title="Concept — fielded search">
  A Sinequa index stores documents as rows with typed **columns**: `docformat`, `modified`, `size`, `treepath`,
  `authors`, plus whatever the administrator mapped from the source. Filtering means constraining one of those
  columns — which is why a filter always names a column, never a display label.
</Callout>

## Minimal example [#minimal-example]

<CodeSample id="filters-basic" title="One search, one filter">
  <Lang value="js">
    ```ts title="src/main.ts"
    import { createAtomicClient, filter } from "@sinequa/atomic";
    import type { Query, Result } from "@sinequa/atomic";

    const client = createAtomicClient({
      app: "<your-app>",
      backendUrl: "https://<your-sinequa-server>",
    });

    async function main() {
      // Reads the server's pre-login configuration and settles how to authenticate.
      await client.initializeConfig();

      if (!(await client.auth.login())) {
        throw new Error("No session. See the Authentication guide for your deployment's mode.");
      }

      const query: Query = {
        name: "<your-query>", // the query web service configured on the server
        text: "quarterly report",
        pageSize: 10,
        filters: filter.eq("docformat", "pdf"),
      };

      try {
        render(await client.api.query.search(query));
      } catch (err) {
        // A failed request throws (ApiError, ServerError, UnauthorizedError...): it never comes back
        // as an empty result.
        console.error("Search failed:", err instanceof Error ? err.message : err);
      }
    }

    function render(result: Result) {
      for (const record of result.records) {
        console.log(`${record.title} — ${record.docformat}`);
      }
      console.log(`${result.rowCount} matching document(s)`);
    }

    main().catch((error) => console.error(error));
    ```
  </Lang>

  <Lang value="angular">
    <Tabs items="[&#x22;sinequa.ts&#x22;, &#x22;app.config.ts&#x22;, &#x22;results.component.ts&#x22;]">
      <Tab value="sinequa.ts">
        ```ts title="src/app/sinequa.ts"
        import { InjectionToken, inject, provideAppInitializer } from "@angular/core";
        import { type AtomicClient, createAtomicClient } from "@sinequa/atomic";

        /** The client, injectable anywhere. One instance for the whole application. */
        export const SINEQUA = new InjectionToken<AtomicClient>("Sinequa client", {
          factory: () =>
            createAtomicClient({
              app: "<your-app>",
              backendUrl: "https://<your-sinequa-server>",
            }),
        });

        /**
         * Resolves the configuration and the session before the first view renders, so no
         * component has to guard against an unauthenticated client.
         */
        export function provideSinequa() {
          return provideAppInitializer(async () => {
            const client = inject(SINEQUA);
            await client.initializeConfig();
            await client.auth.login();
          });
        }
        ```
      </Tab>

      <Tab value="app.config.ts">
        ```ts title="src/app/app.config.ts"
        import type { ApplicationConfig } from "@angular/core";
        import { provideSinequa } from "./sinequa";

        export const appConfig: ApplicationConfig = {
          providers: [provideSinequa()],
        };
        ```
      </Tab>

      <Tab value="results.component.ts">
        ```ts title="src/app/results.component.ts"
        import { ChangeDetectionStrategy, Component, inject, resource, signal } from "@angular/core";
        import { filter } from "@sinequa/atomic";
        import { SINEQUA } from "./sinequa";

        @Component({
          selector: "app-results",
          changeDetection: ChangeDetectionStrategy.OnPush,
          template: `
            <label>
              <input type="checkbox" [checked]="pdfOnly()" (change)="pdfOnly.set(!pdfOnly())" />
              PDF only
            </label>

            @if (results.isLoading()) {
              <p>Searching…</p>
            } @else if (results.error()) {
              <p>Search failed: {{ results.error()?.message }}</p>
            } @else {
              <p>{{ results.value()?.rowCount ?? 0 }} matching document(s)</p>
              <ul>
                @for (record of results.value()?.records ?? []; track record.id) {
                  <li>{{ record.title }} — {{ record.docformat }}</li>
                }
              </ul>
            }
          `,
        })
        export class ResultsComponent {
          private readonly client = inject(SINEQUA);

          readonly text = signal("quarterly report");
          readonly pdfOnly = signal(false);

          readonly results = resource({
            params: () => ({ text: this.text(), pdfOnly: this.pdfOnly() }),
            loader: ({ params }) =>
              this.client.api.query.search({
                name: "<your-query>",
                text: params.text,
                pageSize: 10,
                // An unchecked box is `false`, which `and` drops — no branch needed here.
                filters: filter.and(params.pdfOnly && filter.eq("docformat", "pdf")),
              }),
          });
        }
        ```
      </Tab>
    </Tabs>
  </Lang>

  <Lang value="react">
    <Tabs items="[&#x22;sinequa.ts&#x22;, &#x22;SearchResults.tsx&#x22;]">
      <Tab value="sinequa.ts">
        ```ts title="src/sinequa.ts"
        import { createAtomicClient } from "@sinequa/atomic";

        export const sinequa = createAtomicClient({
          app: "<your-app>",
          backendUrl: "https://<your-sinequa-server>",
        });

        /**
         * Started once at module load, awaited by every component that queries. Keeping it
         * a promise rather than a state flag means concurrent components share one sign-in
         * instead of racing to start their own.
         */
        export const ready = (async () => {
          await sinequa.initializeConfig();
          await sinequa.auth.login();
        })();
        ```
      </Tab>

      <Tab value="SearchResults.tsx">
        ```tsx title="src/SearchResults.tsx"
        import { filter } from "@sinequa/atomic";
        import type { Result } from "@sinequa/atomic";
        import { useEffect, useState } from "react";
        import { ready, sinequa } from "./sinequa";

        export function SearchResults() {
          const [pdfOnly, setPdfOnly] = useState(false);
          const [result, setResult] = useState<Result>();
          const [error, setError] = useState<Error>();

          useEffect(() => {
            let active = true;
            setError(undefined);

            ready
              .then(() =>
                sinequa.api.query.search({
                  name: "<your-query>",
                  text: "quarterly report",
                  pageSize: 10,
                  // An unchecked box is `false`, which `and` drops — no branch needed here.
                  filters: filter.and(pdfOnly && filter.eq("docformat", "pdf")),
                }),
              )
              .then((next) => {
                if (active) setResult(next);
              })
              .catch((cause: unknown) => {
                if (active) setError(cause as Error);
              });

            // The checkbox can flip before the previous search answers; ignore the stale one.
            return () => {
              active = false;
            };
          }, [pdfOnly]);

          if (error) return <p>Search failed: {error.message}</p>;
          if (!result) return <p>Searching…</p>;

          return (
            <>
              <label>
                <input type="checkbox" checked={pdfOnly} onChange={() => setPdfOnly(!pdfOnly)} />
                PDF only
              </label>

              <p>{result.rowCount} matching document(s)</p>
              <ul>
                {result.records.map((record) => (
                  <li key={record.id}>
                    {record.title} — {record.docformat}
                  </li>
                ))}
              </ul>
            </>
          );
        }
        ```
      </Tab>
    </Tabs>
  </Lang>
</CodeSample>

## How it works [#how-it-works]

`filter.*` returns plain objects. There is no hidden state, nothing to serialise, and no request is made — the
builder's whole job is to produce the shape the server understands, and you assign it to `filters`.

What makes it worth using over hand-written objects is how the combinators treat operands. `and`, `or` and
`not` **ignore falsy operands** and **collapse trivial cases**:

```mermaid
flowchart LR
  A["filter.and(a, false, b)"] --> B["drop falsy operands"]
  B --> C{"how many remain?"}
  C -->|"0"| D["undefined"]
  C -->|"1"| E["that operand, unwrapped"]
  C -->|"2 or more"| F["{ operator: 'and', filters: [...] }"]
```

That is what lets UI state go straight into the builder. A checkbox that is off, a date range that was never
picked, an empty selection — all contribute `false` or `undefined`, and the result is exactly the filter that
the *set* conditions describe. With no condition at all, `filters` is `undefined`, which is a query with no
filter rather than an empty node the server has to interpret.

`not` is the exception: it always keeps its node, even with a single operand, because unwrapping a negation
would invert its meaning.

### Try it [#try-it]

Edit the code and watch the object change. The collapsing rules are easier to trust once you have watched
`filter.and(false, null, undefined)` become `undefined`.

<FilterPlayground />

## Recipes [#recipes]

### Combine several facets [#combine-several-facets]

Each facet contributes independently, and `in` handles multiple values of the *same* column better than
several `eq` under an `or`.

<CodeSample id="filters-facets" title="Several facets at once">
  <Lang value="js">
    ```ts title="src/build-filters.ts"
    import { filter } from "@sinequa/atomic";
    import type { Filter } from "@sinequa/atomic";

    /** Whatever your facet UI holds. Every field is optional by nature. */
    export type FacetState = {
      formats?: string[];
      authors?: string[];
      minSize?: number;
      modifiedFrom?: string;
      modifiedTo?: string;
    };

    export function buildFilters(state: FacetState): Filter | undefined {
      return filter.and(
        // `> 0`, not just `.length`: a length is a number, and `0 && f` is `0`, which
        // is falsy but not a filter — the compiler rejects it.
        (state.formats?.length ?? 0) > 0 && filter.in("docformat", state.formats ?? []),
        (state.authors?.length ?? 0) > 0 && filter.in("authors", state.authors ?? []),
        state.minSize !== undefined && filter.gte("size", state.minSize),
        state.modifiedFrom !== undefined &&
          state.modifiedTo !== undefined &&
          filter.between("modified", state.modifiedFrom, state.modifiedTo),
      );
    }
    ```
  </Lang>

  <Lang value="angular">
    ```ts title="src/app/facets.ts"
    import { computed, signal } from "@angular/core";
    import { filter } from "@sinequa/atomic";

    export class FacetState {
      readonly formats = signal<string[]>([]);
      readonly authors = signal<string[]>([]);
      readonly minSize = signal<number | undefined>(undefined);

      /** Recomputed whenever any facet changes; feed it straight to `filters`. */
      readonly filters = computed(() =>
        filter.and(
          // `> 0`, not just `.length`: a length is a number, and `0 && f` is `0`,
          // which is falsy but not a filter — the compiler rejects it.
          this.formats().length > 0 && filter.in("docformat", this.formats()),
          this.authors().length > 0 && filter.in("authors", this.authors()),
          this.minSize() !== undefined && filter.gte("size", this.minSize()!),
        ),
      );

      toggle(list: ReturnType<typeof signal<string[]>>, value: string) {
        const current = list();
        list.set(current.includes(value) ? current.filter((v) => v !== value) : [...current, value]);
      }
    }
    ```
  </Lang>

  <Lang value="react">
    ```ts title="src/useFacetFilters.ts"
    import { filter } from "@sinequa/atomic";
    import type { Filter } from "@sinequa/atomic";
    import { useMemo, useState } from "react";

    export function useFacetFilters() {
      const [formats, setFormats] = useState<string[]>([]);
      const [authors, setAuthors] = useState<string[]>([]);
      const [minSize, setMinSize] = useState<number>();

      const filters: Filter | undefined = useMemo(
        () =>
          filter.and(
            // `> 0`, not just `.length`: a length is a number, and `0 && f` is `0`,
            // which is falsy but not a filter — the compiler rejects it.
            formats.length > 0 && filter.in("docformat", formats),
            authors.length > 0 && filter.in("authors", authors),
            minSize !== undefined && filter.gte("size", minSize),
          ),
        [formats, authors, minSize],
      );

      const toggle = (list: string[], set: (next: string[]) => void, value: string) =>
        set(list.includes(value) ? list.filter((v) => v !== value) : [...list, value]);

      return { filters, formats, setFormats, authors, setAuthors, minSize, setMinSize, toggle };
    }
    ```
  </Lang>
</CodeSample>

### Filter on a date or size bucket [#filter-on-a-date-or-size-bucket]

A facet like "Dates" or "Size" is a **distribution**: its items are ranges, not values. Their `value` is an
expression the server composed, so it needs `filter.distribution` rather than `filter.eq`.

<CodeSample id="filters-distribution" title="Clicking a bucket in a distribution facet">
  <Lang value="js">
    ```ts title="src/filter-from-item.ts"
    import { filter } from "@sinequa/atomic";
    import type { Aggregation, AggregationItem, Filter } from "@sinequa/atomic";

    /**
     * The filter for one clicked facet item, whatever kind of facet it came from.
     *
     * A distribution item's `value` looks like:
     *   modified`Since yesterday[fr]Depuis hier`:>= 2026-08-02
     * Sending that as a value earns a 500; `distribution` parses it into comparisons.
     */
    export function filterFromItem(
      aggregation: Aggregation,
      item: AggregationItem,
    ): Filter | undefined {
      if (aggregation.isDistribution) {
        const parsed = filter.distribution(aggregation.column, item.value);
        if (parsed) return parsed;
        // Not a bucket after all — fall through to the plain comparison.
      }

      return item.value === null ? filter.isNull(aggregation.column) : filter.eq(aggregation.column, item.value);
    }
    ```
  </Lang>

  <Lang value="angular">
    ```ts title="src/app/facet-item.ts"
    import { filter } from "@sinequa/atomic";
    import type { Aggregation, AggregationItem, Filter } from "@sinequa/atomic";

    export function filterFromItem(
      aggregation: Aggregation,
      item: AggregationItem,
    ): Filter | undefined {
      // Buckets carry an expression, not a value: parse it or the backend answers 500.
      if (aggregation.isDistribution) {
        const parsed = filter.distribution(aggregation.column, item.value);
        if (parsed) return parsed;
      }

      return item.value === null ? filter.isNull(aggregation.column) : filter.eq(aggregation.column, item.value);
    }
    ```
  </Lang>

  <Lang value="react">
    ```ts title="src/filterFromItem.ts"
    import { filter } from "@sinequa/atomic";
    import type { Aggregation, AggregationItem, Filter } from "@sinequa/atomic";

    export function filterFromItem(
      aggregation: Aggregation,
      item: AggregationItem,
    ): Filter | undefined {
      // Buckets carry an expression, not a value: parse it or the backend answers 500.
      if (aggregation.isDistribution) {
        const parsed = filter.distribution(aggregation.column, item.value);
        if (parsed) return parsed;
      }

      return item.value === null ? filter.isNull(aggregation.column) : filter.eq(aggregation.column, item.value);
    }
    ```
  </Lang>
</CodeSample>

### Migrate filters stored in the old shape [#migrate-filters-stored-in-the-old-shape]

State saved by an older application — a stored query, a serialised facet selection — is in the `LegacyFilter`
shape. `legacyFilterToFilter` converts it, so you migrate the data without reimplementing the mapping.

```ts title="src/migrate.ts"
import { filter, legacyFilterToFilter } from "@sinequa/atomic";
import type { Filter, LegacyFilter } from "@sinequa/atomic";

/** Several stored filters were an implicit AND; keep that meaning. */
export function migrate(stored: LegacyFilter[]): Filter | undefined {
  return filter.and(...stored.map((legacy) => legacyFilterToFilter(legacy)));
}
```

Converting to `Filter` is for the query you send — it drops `name`/`display`, which the migrated shape has no
room for. To highlight the right facet items back from that same stored state, flatten the `LegacyFilter` itself
with `flattenLegacyFilterValues` instead of the converted `Filter`; see
[Restoring selection after a reload](/atomic/search/aggregations#restoring-selection-after-a-reload).

## Operators [#operators]

<TypeTable
  type="{
  &#x22;eq · neq&#x22;: {
    type: &#x22;(field: string, value: FilterValue) => SimpleFilter&#x22;,
    description: &#x22;Equal / not equal. FilterValue is string | number | boolean.&#x22;,
  },
  &#x22;gt · gte · lt · lte&#x22;: {
    type: &#x22;(field: string, value: FilterValue) => SimpleFilter&#x22;,
    description: &#x22;Comparisons. Works on numbers and on ISO date strings.&#x22;,
  },
  &#x22;like · contains · regex&#x22;: {
    type: &#x22;(field: string, value: string) => SimpleFilter&#x22;,
    description: &#x22;Pattern match with engine wildcards, substring containment, regular expression.&#x22;,
  },
  &#x22;isNull · isNotNull&#x22;: {
    type: &#x22;(field: string) => NullFilter | NotNullFilter&#x22;,
    description: &#x22;Presence of a value. Takes no value of its own.&#x22;,
  },
  in: {
    type: &#x22;(field: string, values: string[]) => InFilter&#x22;,
    description: &#x22;Any of the values. Prefer it over several eq under an or for the same column.&#x22;,
  },
  between: {
    type: &#x22;(field: string, start: string | number, end: string | number) => BetweenFilter&#x22;,
    description: &#x22;Inclusive range, for numbers and ISO dates.&#x22;,
  },
  distribution: {
    type: &#x22;(field: string, expression: unknown) => Filter | undefined&#x22;,
    description:
      &#x22;The filter for a distribution bucket, parsed from the expression the server put in the item's value. undefined when the item is not a bucket.&#x22;,
  },
  &#x22;and · or&#x22;: {
    type: &#x22;(...filters: MaybeFilter[]) => Filter | undefined&#x22;,
    description:
      &#x22;Combine. Falsy operands are dropped; 0 operands give undefined, 1 gives that operand unwrapped.&#x22;,
  },
  not: {
    type: &#x22;(...filters: MaybeFilter[]) => ExprFilter | undefined&#x22;,
    description: &#x22;Negate. Always keeps its node, even with a single operand.&#x22;,
  },
}"
/>

## Pitfalls [#pitfalls]

<Accordions>
  <Accordion title="The request answers 500 — Field type error">
    You passed a distribution item's `value` to `filter.eq` (or straight into `filters`). That value is not a
    value: it is an expression the server composed, of the form ``modified`Since yesterday`:>= 2026-08-02``. Sent
    where the column's type is expected, it fails on the server side.

    Use `filter.distribution(aggregation.column, item.value)`, which parses the comparisons and returns `gte`/`gt`/
    `lte`/`lt` leaves — combined with `and` for a half-open range. It returns `undefined` when the item is not a
    bucket, so you can fall back to `eq`:

    ```ts title="the fix" partial
    const built = aggregation.isDistribution
      ? filter.distribution(aggregation.column, item.value)
      : undefined;

    query.filters = built ?? filter.eq(aggregation.column, item.value);
    ```

    Check the aggregation's `isDistribution` flag rather than guessing from the value's shape.
  </Accordion>

  <Accordion title="&#x22;Type '&#x22;&#x22; | SimpleFilter' is not assignable to MaybeFilter&#x22;">
    `&&` only yields a *usable* falsy value when its left side is a boolean. With anything else it yields that
    type's own falsy value, which is not a filter:

    ```ts title="what the compiler sees" partial
    const flag: boolean | undefined = …;
    flag && filter.eq("f", v);        // false | SimpleFilter        ✅
    const name: string | undefined = …;
    name && filter.eq("f", name);     // "" | SimpleFilter           ❌
    const size: number | undefined = …;
    size && filter.gte("f", size);    // 0 | SimpleFilter            ❌
    ```

    So `&&` is right for a checkbox and wrong for a value. Note that a project without `strict` does not report
    this at all — the error appears the day someone turns it on.

    But the compiler is the smaller half of the problem. &#x2A;*Read the next entry before reaching for a ternary.**
  </Accordion>

  <Accordion title="A facet on `0`, `false` or an empty value silently does nothing">
    The trap behind the previous one, and it survives the fix. A `FilterValue` is `string | number | boolean`, so
    `0`, `false` and `""` are legitimate values to filter on — a boolean flag, a zero count, an empty metadata. Both
    `&&` and a truthy ternary discard exactly those:

    ```ts title="wrong, right" partial
    // Drops a selected value of 0, false or "" — the user clicks, nothing happens.
    filters: selected ? filter.eq("docformat", selected) : undefined;

    // Filters on whatever was selected, and only skips when nothing was.
    filters: selected === undefined ? undefined : filter.eq("docformat", selected);
    ```

    Type the selection as `FilterValue | undefined` rather than `string | undefined` for the same reason, and use
    `undefined` as your "nothing selected" marker — never a falsy value of the data's own type.

    For a list of values the length *is* the right test, since an empty list genuinely means "no filter":

    ```ts title="a multi-value facet" partial
    filters: filter.and(values.length > 0 && filter.in("docformat", values));
    ```
  </Accordion>

  <Accordion title="filter.and(...) returned undefined and I expected an object">
    That is deliberate, and it is the behaviour that makes conditional composition work. With no effective operand
    there is nothing to filter on, and `filters: undefined` is a query with no filter — whereas an empty `and` node
    would be a condition the server has to make sense of.

    Assign the result directly; do not guard against `undefined`:

    ```ts title="fine as-is" partial
    const query: Query = {
      name: "<your-query>",
      filters: filter.and(maybeA, maybeB), // undefined is a valid value here
    };
    ```

    With exactly one operand you get that operand itself rather than a wrapper — the query is equivalent, so
    nothing downstream needs to care.
  </Accordion>

  <Accordion title="My filter matches nothing, and the column name looks right">
    The name in a filter is an **index column**, not the alias your interface displays. The server configuration
    maps aliases (`recordType`) to real columns (`sourcestr1`), and per query web service at that. A filter on the
    alias silently matches nothing.

    Resolve it against the application configuration first:

    ```ts title="resolving an alias" partial
    import { resolveToColumnName } from "@sinequa/atomic";

    const app = await client.api.app.get();
    const column = resolveToColumnName("recordType", app, "<your-query>") ?? "recordType";

    query.filters = filter.eq(column, "email");
    ```

    Aliases declared on the query web service win over the index schema, which is why the query name is worth
    passing.
  </Accordion>

  <Accordion title="An empty result set — is that no match, or a failed request?">
    Only the first is an empty result: a failed request — a malformed filter answering 500, typically — throws
    instead of returning one.

    A failed request **throws** (`ApiError`, `ServerError`, `UnauthorizedError`), so a result that came back with no
    records is a genuine "no match". Wrap the call in `try/catch` to handle the failure; `Result.$error` is never
    set by `@sinequa/atomic`.
  </Accordion>

  <Accordion title="Should I use `filters` or `select`?">
    `filters` — the structured model on this page. `select` is the older mechanism, carrying raw fielded
    expressions and a facet name, and it is still accepted so existing applications keep working. New code has no
    reason to reach for it: everything `select` expresses, a `Filter` expresses with type checking on the way in.

    The same goes for `LegacyFilter`, still accepted by `filters` for backward compatibility. Convert stored state
    with `legacyFilterToFilter` and keep the structured shape from there on.
  </Accordion>
</Accordions>

## What's next [#whats-next]

<Cards>
  <Card title="Aggregations" href="/atomic/search/aggregations">
    Where facet items come from, how to page through them, and how tree facets expand.
  </Card>

  <Card title="Text and paging" href="/atomic/search/text-and-paging">
    The rest of the query: search text, page size, and reading pagination back from the result.
  </Card>

  <Card title="Query anatomy" href="/atomic/core/query">
    Every property of a query, and which ones change the shape of the response.
  </Card>
</Cards>
