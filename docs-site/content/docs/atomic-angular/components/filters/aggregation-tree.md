---
title: AggregationTreeComponent
sidebar_class_name: update
---
The `AggregationTreeComponent` displays a hierarchical tree of aggregation nodes. Users can expand and collapse nodes, select multiple paths, and apply them as search filters.

## Features

- Multi-select tree with expand/collapse per node
- **Apply** button appears only when the selection differs from the last applied state
- Keyboard accessible: **Arrow keys** navigate, **Space** toggles a node, **Enter** applies the current selection
- Lazy loading: child nodes are fetched on demand when a node is expanded
- Auto-expand on load via `[expandedLevel]`
- Live search / suggest: type to locate nodes within the tree
- Select all / Unselect all
- Load more: paginate through root-level nodes
- Session storage persistence: the visual selection is preserved across page navigations within the same session
- Multiple instances on the same page stay in sync automatically

## Usage

### Basic Example

```ts title="sample.component.ts"
import { AggregationTreeComponent } from "@sinequa/atomic-angular";

@Component({
  selector: "sample-component",
  imports: [AggregationTreeComponent],
  template: `
    <AggregationTree
      name="Treepath"
      column="treepath"
      [expandedLevel]="2"
      [collapsible]="true"
      [showFiltersCount]="true"
      (onApply)="onFiltersApplied()" />
  `,
})
export class SampleComponent {
  onFiltersApplied() { /* triggered after each apply */ }
}
```

### Selectors

```html
<AggregationTree ... />
<aggregation-tree ... />
<aggregationtree ... />
```

### Interaction model

| Action | Result |
|---|---|
| Click a node label | Toggles node selection — *and applies it right away under the `quickFilter` flag* |
| Click anywhere else on the row *(checkbox included)* | Toggles node selection, leaving the **Apply** button to commit it |
| Click the folder / chevron button | Expands or collapses children *(does not affect selection)* |
| **Arrow keys** | Navigate between nodes |
| **Space** on a focused node | Toggles node selection |
| **Enter** on a focused node *(Apply visible)* | Applies the current selection |
| **Enter** on a focused node *(Apply not visible)* | Toggles node selection |
| Click **Apply** | Applies all selected nodes as filters |
| Click **Clear** | Removes all active filters for this aggregation |
| Click **Select all** | Selects all nodes with at least one result |
| Click **Unselect all** | Deselects all nodes |
| Click **Load more** | Fetches the next page of root-level nodes |

## API Reference

### Inputs

| Name | Type | Default | Description |
|---|---|---|---|
| `name*` | `string \| null` | *(required)* | Name of the tree aggregation as defined in the search configuration. |
| `column*` | `string \| null` | *(required)* | Column name associated with the aggregation (e.g. `treepath`). |
| `id` | `string \| null` | `null` | HTML id forwarded to the panel header. |
| `class` | `string` | `""` | Additional CSS classes applied to the host element. |
| `collapsible` | `boolean` | `false` | Whether the panel can be collapsed by clicking the header. |
| `collapsed` | `boolean` | `false` | Initial collapsed state (only when `collapsible` is `true`). |
| `searchable` | `boolean \| undefined` | `undefined` | Overrides the aggregation's own `searchable` flag. When `undefined`, the aggregation configuration is used. |
| `showFiltersCount` | `boolean` | `false` | Shows a badge in the panel header with the number of active filters. |
| `expandedLevel` | `number \| undefined` | `undefined` | Automatically expands nodes up to this depth on load. Overrides the aggregation's own `expandedLevel`. `1` expands root nodes, `2` expands root and first-level children, etc. |
| `showCheckbox` | `boolean` | `true` | Whether to render the per-node checkbox. When `false`, it is hidden but selection still toggles on row click — pair it with a custom `aggregationItem` template that reflects the `selected` context. |
| `applyOnSelect` | `boolean` | `false` | When `true`, every selection gesture — row click, checkbox click, Space/Enter on the focused node — applies the filter immediately instead of only revealing the Apply button. See [Apply on select](#apply-on-select). |
| `syncUrl` | `boolean` | `true` | When `false`, applying or clearing a filter updates the store **without** synchronizing the URL (no browser-history entry, not shareable or restorable on refresh). |

### Outputs

| Name | Payload | Description |
|---|---|---|
| `onSelect` | `AggregationItem[]` | Emitted when a node is selected or deselected. Carries the list of currently selected nodes. |
| `onApply` | `void` | Emitted when the user applies the current selection. |
| `onClear` | `void` | Emitted when the user clears all active filters. |

### CSS Custom Properties

| Property | Default | Description |
|---|---|---|
| `--scroll-height` | `20rem` | Maximum height of the scrollable item area. Accepts any valid CSS length (`px`, `rem`, `vh`, etc.). |

```html
<!-- inline style -->
<AggregationTree style="--scroll-height: 400px" ... />

<!-- Tailwind v4 arbitrary property -->
<AggregationTree class="[--scroll-height:400px]" ... />

<!-- Tailwind v4 with responsive variant -->
<AggregationTree class="[--scroll-height:20rem] lg:[--scroll-height:40rem]" ... />
```

### Feature flags *(from `AppStore`)*

| Feature | Effect |
|---|---|
| `showAggregationItemCount` | Shows the result count next to each node. |
| `filterLinkChildren` | When a parent node is selected, its children are visually highlighted to indicate they are implicitly included in the filter. |
| `quickFilter` | Makes a click **on a node label** select and apply in one go. App-wide; the per-instance equivalent for the whole row is [`applyOnSelect`](#apply-on-select), which is independent of this flag. |

## Apply on select

By default the tree only marks itself dirty and reveals the **Apply** button. With
`[applyOnSelect]="true"`, every selection gesture commits straight away.

```html
<aggregation-tree name="Departments" column="treepath" [applyOnSelect]="true" />
```

It is independent of the app-wide `quickFilter` flag: it applies with the flag off, and turning
the flag on never makes a single gesture apply twice.

What to expect:

- **The facet's own search box is kept** across an apply triggered this way, so several values can
  be ticked in a row. An explicit Apply still clears it.
- **Bulk actions are unaffected**: `Select all` / `Unselect all` still go through the Apply button.
- **Every tick issues a query** — hence the `false` default.
- **Expanded branches are preserved.** A search returns brand-new aggregation objects, which drops
  `$opened` and the children of lazily-loaded nodes; the component remembers the paths you expanded
  and reopens them, re-fetching the lazy ones (one request per lazy branch restored).
- **Zero-count nodes are inert** — clicking one neither selects nor applies.

## Schemas

### Component Interaction

```mermaid
flowchart TD
    User -- interacts --> AggregationTreeComponent
    AggregationTreeComponent -- reads --> AggregationsStore
    AggregationTreeComponent -- reads/writes --> QueryParamsStore
    AggregationTreeComponent -- calls --> AggregationsService
    AggregationTreeComponent -- reads --> AppStore
    AggregationTreeComponent -- persists selection --> sessionStorage
```

### Store Interaction

```mermaid
flowchart TD
    AggregationTreeComponent -- getState --> AggregationsStore
    AggregationTreeComponent -- getFilter / updateFilter / removeFilterByName --> QueryParamsStore
```

## Notes

- Use `AggregationTree` for **tree** aggregations only (`isTree: true`). If the aggregation is flat, use [`AggregationList`](./aggregation-list.md) instead — an error will be displayed otherwise.
- Filters are stored as `in` operators with values formatted as `/path/*` (e.g. `/Root/Documents/*`).
- Session storage is keyed by column name (`agg-<column>`). It is cleared automatically when a new search runs or when the component is destroyed.
- When multiple instances of the same aggregation coexist on the page, all instances stay in sync: applying a filter from one instance is immediately reflected in all others.
- Ticking the checkbox, clicking the row, or pressing **Space** only *selects* — the filter is committed by the **Apply** button. The `quickFilter` flag shortens the **node label** click alone; [`applyOnSelect`](#apply-on-select) is the option that makes every gesture immediate. Same contract as [`AggregationList`](./aggregation-list.md).
