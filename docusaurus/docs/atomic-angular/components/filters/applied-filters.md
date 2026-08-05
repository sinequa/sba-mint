---
title: AppliedFilters
sidebar_class_name: new
---

Shows what the query is filtered **by**, as one removable chip per value.

`filters-bar` shows the aggregations a user can filter *on*; this shows the result of those choices, and
lets each value go independently.

## Features

- One chip per applied **value**, not per stored filter — several values of the same aggregation appear
  separately, and can be removed separately
- Removing one value rebuilds its entry without it, leaving the aggregation's other selections in place
- A `clear all` action once more than one chip is applied
- Reads and writes `QueryParamsStore` by default; a `filters` input switches to controlled mode
- `syncUrl` can be turned off, which is what two backends on one screen require
- Chips are galactik `tag`s, so `scheme` and `size` follow the design tokens

## Usage

### Basic Example

```ts title="search.page.ts"
import { AppliedFiltersComponent } from "@sinequa/atomic-angular";

@Component({
  imports: [AppliedFiltersComponent],
  template: `<applied-filters (changed)="search()" />`
})
export class SearchPage {
  private readonly queryService = inject(QueryService);
  search() {
    this.queryService.search().subscribe();
  }
}
```

`changed` fires on any mutation, removal or clear alike — a host that only needs to re-run its query can
ignore the more precise `removed` and `cleared`.

### Two backends on one screen

Both scopes share a single URL, so both writing to it would make them fight over the query parameters
they have in common. Turn the synchronisation off, exactly as with the store's own mutations:

```html
<applied-filters [syncUrl]="false" (changed)="search()" />
```

### Controlled

Pass `filters` and the component writes nothing to the store: it renders what it is given and emits what
the caller should keep.

```html
<applied-filters
  [filters]="applied()"
  (filtersChange)="applied.set($event)"
  (changed)="search()" />
```

### Appearance

The tag's whole variant surface is passed through, so the chips can be dressed to match the screen they
sit on without reaching past the component.

```html
<applied-filters variant="secondary" scheme="indigo" size="md" [showField]="false" />
<applied-filters scheme="cherry" chipClass="uppercase" />
```

## API Reference

### Inputs

| Name | Type | Default | Description |
| --- | --- | --- | --- |
| `filters` | `LegacyFilter[] \| undefined` | `undefined` | The filters to show. Omit to read `QueryParamsStore`; provide to take control |
| `syncUrl` | `boolean` | `true` | Whether a removal is reflected in the URL |
| `showField` | `boolean` | `true` | Whether each chip is prefixed with its aggregation (or field) name |
| `variant` | `TagVariants["variant"]` | `undefined` (the tag's own default) | Chip fill. Passing `null` opts out of the variant, which also neutralises `scheme` — the colours are `variant` × `scheme` pairs |
| `scheme` | `TagVariants["scheme"]` | `"grey"` | Chip colour scheme, passed to galactik's `tag` |
| `size` | `TagVariants["size"]` | `"sm"` | Chip size, passed to galactik's `tag` |
| `chipClass` | `string` | `""` | Extra classes for each chip, merged by galactik's `tag` |

### Outputs

| Name | Payload | Description |
| --- | --- | --- |
| `changed` | `void` | Something changed, whichever way — the one to bind for re-running a search |
| `removed` | `AppliedFilterChip` | One value was removed |
| `cleared` | `void` | Every value was removed |
| `filtersChange` | `LegacyFilter[]` | The applied filters after the change — what a controlled caller stores |

### Exports

| Symbol | Description |
| --- | --- |
| `AppliedFilterChip` | `{ field, name?, value, display, source }` — one rendered value |
| `rebuildWithout(filter, value)` | The filter left once a value is dropped, or `undefined` when none remains |
| `filterValues(filter)` | Every value a stored filter carries, flattening trees and lists |
| `filterLeaves(filter)` | The leaf filters of an entry, flattening a nested `and`/`or` tree |
| `filterKey(leaf)` | A leaf's stable identity — `field\|operator\|value\|values` |

:::note Reconciling a facet list
A chip reports what **the filter** holds — a parsed date bound, for instance — not the aggregation item
that produced it. A host that lights its facet list from its own selection must therefore reconcile after
a removal, and neither the value nor the object reference is enough to do it:

- a date distribution's two bounds **share a value** — "This year" is `>= 2026-01-01`, "Before this year"
  is `< 2026-01-01`. Comparing values keeps both lit after one is removed;
- references do not survive the round-trip: the store rebuilds entries by spreading them.

`filterKey` is the identity that holds:

```ts
const inStore = new Set(this.queryParamsStore.filters().flatMap(filterLeaves).map(filterKey));
this.selection.update((current) => current.filter((s) => inStore.has(filterKey(s.filter))));
```
:::

## Schemas

### Component Interaction

```mermaid
flowchart TD
  A[QueryParamsStore.filters] -->|one entry per field/aggregation| B[expand]
  B -->|one chip per value| C[tag ×N]
  C -->|click ×| D[rebuildWithout]
  D -->|values left| E[updateFilter / addFilter]
  D -->|nothing left| F[removeFilterByName / removeFilter]
  E --> G[changed]
  F --> G
  G -->|host| H[QueryService.search]
```

### Store Interaction

```mermaid
sequenceDiagram
  participant U as User
  participant AF as AppliedFilters
  participant QP as QueryParamsStore
  participant QS as QueryService

  U->>AF: click × on one chip
  AF->>AF: rebuildWithout(source, value)
  alt the entry has a name
    AF->>QP: updateFilter({...rebuilt, name}) — replaces
  else no name
    AF->>QP: removeFilter(field) then addFilter(rebuilt)
  end
  AF-->>U: changed
  U->>QS: search()
  QS->>QP: getQuery()
```

## Notes

- **Why the expansion matters.** `QueryParamsStore` keeps one entry per field or per aggregation, so
  three selected authors are a single `values` array, and two selected date buckets are a nested `or`
  tree. Rendering the store's filters directly shows one chip for three choices, and removing it drops
  all three.
- **Why a named entry is replaced rather than patched.** `updateFilter` *merges* by field: it can only
  ever grow a selection. Shrinking one means replacing the entry, which the store does when the filter
  carries a `name` — the aggregation's name. Without one, the entry is removed and re-added.
- An `in` list or an `or` tree that comes down to a single member collapses to that member, so the query
  returns to the shape it had before the extra value was ever added.
- Chip labels go through the `syslang` pipe, so Sinequa's multilingual values (`Since yesterday[fr]Depuis
  hier`) read as labels.
- The host is hidden while nothing is applied, so no gap is left in a flex or grid layout.
