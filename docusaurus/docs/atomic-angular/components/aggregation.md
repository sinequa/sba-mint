---
title: Aggregation
sidebar_class_name: update
---

The `Aggregation` component allows you to display and interact with faceted filters in your Angular applications.

## Usage

```ts title="sample.component.ts"
import { AggregationComponent } from "@angular/atomic-angular";

@Component({
    selector: "sample-component",
    imports: [AggregationComponent],
    template: `
    <aggregation 
      name="People" 
      column="person" 
      [searchable]="true" 
      [showFiltersCount]="true"
      (onSelect)="handleSelection($event)" 
    />
    `,
}) export class SampleComponent {
    handleSelection(selected: boolean) {
      // Handle selection event
      console.log('Selection changed:', selected);
    }
}
```

## API Reference

### Properties

| Property | Type | Description |
|---|---|---|
| `name` | `string` | The name of the aggregation to display. |
| `column` | `string` | The column name used for the aggregation in the data source. |
| `headless` | `boolean` | When set to `true`, the component functions without rendering UI elements. Default is `false`. |
| `searchable` | `boolean \| undefined` | Enables or disables search functionality in the aggregation. If undefined, uses the value from aggregation settings. |
| `showFiltersCount` | `boolean` | Shows the count of applied filters when set to `true`. Default is `false`. |
| `showCheckbox` | `boolean` | Whether to render the per-item checkbox (list/tree). When `false`, the checkbox is hidden but selection still toggles on row click — pair it with a custom `aggregationItem` template that reflects the `selected` context. Ignored by the date variant. Default is `true`. |
| `syncUrl` | `boolean` | When `false`, applying or clearing a filter updates the store **without** synchronizing the URL (no browser history entry, not shareable/restorable on refresh). Default is `true`. |
| `query` | `Query \| undefined` | **Controlled mode.** When set, the component's own operations (load-more, search-within-facet, tree-expand) run against this query instead of reading the shared `QueryParamsStore`. Use to target a query not attached to the current app. Default is `undefined` (current behavior). |
| `aggregation` | `Aggregation \| undefined` | **Controlled mode.** When set, the component renders this aggregation object instead of reading it from the shared `AggregationsStore`. Default is `undefined` (current behavior). |
| `selection` | `AggregationSelection \| undefined` | **Controlled mode.** When set, item `$selected` state is derived from this value (list: `{ kind: "values", values }`; tree: `{ kind: "paths", paths }` in the `"/A/B/*"` format; date: `{ kind: "option", option }` for a preset or `{ kind: "range", from, to }` for a custom range) instead of the shared `QueryParamsStore` filters. Default is `undefined` (current behavior). |
| `emitOn` | `"selection" \| "apply"` | **Controlled mode, date variant only.** When emissions surface. `"selection"` (default) emits live on each preset pick / range confirm (historical date behavior); `"apply"` defers all emissions to a visible Apply button, matching the list/tree select-then-Apply flow. Ignored by list/tree (they always defer) and outside controlled mode. Default is `"selection"`. |
| `type` | `"auto" \| "list" \| "tree" \| "date"` | Which sub-component renders the aggregation. `"auto"` (default) keeps the current heuristic (`AppStore.isDateColumn` → date, `isTree` → tree, else list). Set an explicit value in controlled mode when the heuristic cannot apply — e.g. a date facet of a query unknown to the app's column map. |

### Events

| Event | Type | Description |
|---|---|---|
| `onSelect` | `EventEmitter<boolean>` | Emitted when an item in the aggregation is selected or deselected. |
| `selectionChange` | `OutputEmitterRef<AggregationSelection>` | **Controlled mode.** Emits the new selection — the counterpart of the `[selection]` input. For **list/tree** it fires on apply/clear; for the **date** (a radio list) it fires **live at selection time** (see the note below). In controlled mode this is the only way changes surface: nothing is written to the shared stores or the URL. |
| `filtersChange` | `OutputEmitterRef<Filter \| undefined>` | **Controlled mode.** Emits the selection as a structured `Filter` (the exact filter the default mode would write to the store), ready to pass as-is to `fetchQuery({ filters })`. `undefined` on clear. Emitted right after `selectionChange` (then, in list/tree, `onApply`/`onClear`). |

### Content projection

| Directive | Applies to | Description |
|---|---|---|
| `aggregationItem` | `<Aggregation>`, `<aggregation-list>`, `<aggregation-tree>` | Marks an `<ng-template>` that replaces the **content/label region** of each item. On `<Aggregation>` it is relayed to the active list/tree sub-component. See [Custom item template](#custom-item-template). |

### Features

- Supports tree and list aggregation structures
- Provides search functionality with suggestions
- Allows loading more items dynamically
- Displays applied filter count
- Supports clearing filters
- Customizable item content via a projected `aggregationItem` template

### Methods

- `clear()`: Removes all filters for the current aggregation
- `apply()`: Applies the selected filters to the query
- `loadMore()`: Loads additional aggregation items when available
- `select()`: Sets the component in a state indicating it has a selection to be applied

## Controlled mode

When any of the `query`, `aggregation`, or `selection` inputs is provided, the component switches
to **controlled mode**: it sources its data from the inputs, holds its own internal state, and
**never reads nor writes** the shared `QueryParamsStore`/`AggregationsStore`, the URL, or
`sessionStorage`. Changes surface only through `(selectionChange)` (the UI state, to round-trip
into `[selection]`) and `(filtersChange)` (the same selection as a structured `Filter`, ready for
the query). This enables several independent instances on one page — e.g. per-agent filter panels
over queries not attached to the current app.

```html
<!-- controlled: host-owned data + selection; changes surface only via the outputs -->
<Aggregation
  name="Languages" column="language"
  [aggregation]="languagesAggregation"
  [selection]="selection()"
  [query]="agentQuery"
  (selectionChange)="selection.set($event)"
  (filtersChange)="applyToQuery($event)"
/>
```

```ts
// The filtersChange payload is a structured Filter (or undefined on clear),
// built with the filter.* helpers of @sinequa/atomic — pass it straight through:
async applyToQuery(filters: Filter | undefined): Promise<void> {
  const result = await fetchQuery({ ...this.agentQuery, filters });
  // ...
}
```

Contract notes:

- The `aggregation` input is **deep-cloned** (`structuredClone`) — the host's object is never
  mutated, and two instances can safely share the same object. Provide plain JSON data (no
  functions, no class instances).
- Any reference change of the `aggregation` input **reseeds** the internal state and discards
  local enrichments (pages loaded through load-more, nodes opened in a tree).
- The facet **header label** follows the `display` precedence **app custom-JSON > the
  host-supplied `display` on the `aggregation` input > the raw `name`**. A controlled instance can
  therefore carry its own per-language label — set `display` on the object you pass to
  `[aggregation]` — without touching the app-global custom JSON. Build that object as a
  `computed`/field (a stable reference); a **new reference reseeds** the instance, so avoid an inline
  `{ ...agg, display }` literal in the template (it also trips the excess-property check, since the
  raw `Aggregation` type has no `display`). (Or project a `<label>`, see
  [Custom header label](#custom-header-label).)

  ```ts
  // stable, typed, and reseeds only when the language actually changes
  readonly labelledAgg = computed(() => ({ ...this.agg, display: this.labels[this.lang()] }));
  ```
- Tree paths use the `"/A/B/*"` format — the same format as the stored tree filter values.
- The date selection covers both usages of the component, as two mutually exclusive kinds:
  `{ kind: "option", option }` carries the `value` of the selected date option item (the real
  filter value, e.g. `"this-week"` — never its `display`, consistently with the list/tree kinds)
  and re-selects it directly on round-trip — robust across days for presets whose bounds are
  computed relative to today; `{ kind: "range", from, to }` carries the bounds of a custom range.
  A value unknown to the aggregation resets the form.
- **The date emits live at selection time by default** (`emitOn="selection"`). Being a radio list,
  the date has no apply button in controlled mode: picking a preset radio emits
  `selectionChange`/`filtersChange` immediately, and the custom range emits as soon as a real date
  is confirmed in the picker — never on merely toggling the custom-range radio (or with a stale
  range left in the form). `onApply` is therefore not emitted in this mode. The list and tree keep
  the explicit apply/clear model.
- **Set `emitOn="apply"` for a deferred date** that matches the list/tree select-then-Apply flow:
  picking a preset or confirming a custom range only marks the facet dirty and reveals the Apply
  button — nothing is emitted until it is clicked, which then emits `selectionChange`,
  `filtersChange`, and `onApply` (unlike the live mode, `onApply` **is** emitted here). Clear stays
  immediate in both modes. The input is date-only and ignored outside controlled mode.
- Load-more page size is resolved from `query.aggregations[name].count` (fallback 10) when the
  `query` input is set, since `AppStore.getAggregationCount` only knows queries attached to the
  current app.
- In controlled mode, tree-expand uses the guard-free `fetchQuery` from `@sinequa/atomic` — it
  bypasses the app-level empty-search guard and does not publish into `QueryService`'s global
  `result` signal.

## Custom item template

Project an `<ng-template aggregationItem>` into `<aggregation-list>` or `<aggregation-tree>` to own
the **content/label region** of each item. The component keeps everything structural and interactive:
the selection control (checkbox for the list, a selection indicator for the tree), click-to-select,
the count, virtualization, and — for the tree — the chevron/expand, indentation and children recursion.
When no template is projected, the default row renders unchanged. Works in both default and controlled mode.

```html
<aggregation-list name="Languages" column="language" [aggregation]="agg">
  <ng-template aggregationItem let-item let-name="name" let-count="count" let-selected="selected">
    <img [src]="flag(item.value)" class="size-4" />
    <span [class.font-semibold]="selected">{{ name }}</span>
    <span class="badge">{{ count }}</span>
  </ng-template>
</aggregation-list>

<!-- same directive on the tree; the context adds level / expanded / hasChildren -->
<aggregation-tree name="Departments" column="treepath" [aggregation]="tree">
  <ng-template aggregationItem let-node let-name="name" let-level="level" let-hasChildren="hasChildren">
    <span class="grow">{{ name }}</span>
    @if (hasChildren) { <span class="text-xs">L{{ level }}</span> }
  </ng-template>
</aggregation-tree>
```

### Context (`AggregationItemContext`)

| Variable | Type | Description |
|---|---|---|
| `$implicit` (`let-item`) | `AggregationListItem` | The item (list) or node (tree). |
| `name` | `string` | Localized display label (`display \|\| value`, run through `syslang`). |
| `count` | `number` | The item's document count. |
| `selected` | `boolean` | Whether the item is currently selected. |
| `field` | `string \| null \| undefined` | The aggregation column. |
| `searchText` | `string` | Current search-within-facet text — re-apply the `highlightWord` pipe with it if you want highlighting. |
| `level` | `number` | **Tree only** — the node's depth. |
| `expanded` | `boolean` | **Tree only** — whether the node is expanded. |
| `hasChildren` | `boolean` | **Tree only** — whether the node has (or may lazily load) children. |

Notes:

- **Typed `let-*`**: the host component must import `AggregationItemDirective`, and (for typed
  `let-*`) enable `strictTemplates`. `AggregationItemContext` / `AggregationTreeItemContext` are
  exported if you prefer to annotate the context manually.
- **Row height** — the **list** virtualizer uses a fixed estimate (~32px, no dynamic measurement):
  keep custom rows roughly uniform in height. The **tree** measures each row, so variable heights are fine.
- **Search highlight** is part of the default label; a custom template loses it. Re-apply it with the
  public `HighlightWordPipe` (`highlightWord`) over `name`, using the `searchText` from the context.
- The **quick-filter** apply-on-label-click and the per-item add/remove-filter tooltip are only on the
  default label; they are dropped for custom content (selection still toggles on the row click).
- Works on `<aggregation-list>` / `<aggregation-tree>` directly **and** through the `<Aggregation>`
  wrapper (the wrapper relays the projected template to the active list/tree sub-component). The
  `date` variant has no items, so a projected template is ignored there.

## Custom header label

Project a `<label>` into `<aggregation-list>`, `<aggregation-tree>` or `<aggregation-date>` to own
the **facet header title** — the region that otherwise renders the aggregation icon + `display`.
This is a pure-template escape hatch: it takes markup, not just a string, and is scoped to the
single instance (no app-global custom JSON, no root-catalog transloco keys).

```html
<aggregation-list name="Languages" column="language" [aggregation]="agg">
  <label>{{ 'facets.languages' | transloco }}</label>
</aggregation-list>
```

When no `<label>` is projected, the header falls back to the icon + `display` (which itself follows
the `display` precedence described in [Controlled mode](#controlled-mode)). Most controlled hosts
only need a translated string, in which case passing `display` on the `aggregation` input is
simpler; reach for the `<label>` slot when the header needs custom markup.
