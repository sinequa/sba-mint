---
title: Aggregations
sidebar_class_name: update
---

The `AggregationsService` handles aggregation-related operations: loading more items in a flat aggregation or opening a node in a tree aggregation.

:::note
Retrieving sorted aggregations based on a query name is provided by [`getAuthorizedFilters()`](../stores/app.mdx#getauthorizedfilters) in `AppStore`, not in this service.
:::

## Methods

### `loadMore()`

Loads more items for a given aggregation.

```typescript
loadMore(query: Partial<Query>, aggregation: Aggregation, audit?: AuditEvents): Observable<Aggregation>
```

| Name | Type | Required | Description |
|------|------|:--------:|-------------|
| `query` | `Partial<Query>` | ✓ | The current query parameters. |
| `aggregation` | `Aggregation` | ✓ | The aggregation for which to load more items. |
| `audit` | `AuditEvents` | | Optional audit events to record. |

**Returns** `Observable<Aggregation>` — emits the updated aggregation with additional items.

**Example**

```typescript title="example.component.ts"
import { inject } from '@angular/core';
import { AggregationsService } from '@sinequa/atomic-angular';

const aggregationsService = inject(AggregationsService);

aggregationsService.loadMore(query, aggregation).subscribe(updated => {
  console.log(updated);
});
```

:::note The response is not a `Result`
`loadMore` sends `action: "aggregate"`, which the server answers with `aggregations`, `id`, `queryName` and `attributes` — no `records`, no `rowCount`, no `page`. That response is typed `AggregateResult` (from `@sinequa/atomic`), not `Result`. Unlike `QueryService.search()`, this method **errors** the observable on a failed request rather than emitting.
:::

### `toFilter()`

Converts one aggregation item into the `LegacyFilter` the stores expect.

```typescript
toFilter(item: AggregationItem, field: string, name: string, isDistribution: boolean): LegacyFilter
```

| Name | Type | Required | Description |
|------|------|:--------:|-------------|
| `item` | `AggregationItem` | ✓ | The item the user picked. |
| `field` | `string` | ✓ | The aggregation's column. |
| `name` | `string` | ✓ | The aggregation's name — carried onto every leaf. |
| `isDistribution` | `boolean` | ✓ | Whether the aggregation is a distribution (`Dates`, `Size`). |

**Returns** `LegacyFilter` — a single leaf, or an `and` of two for a bucket with both bounds.

A distribution item carries an **expression**, not a value: ``modified`This year`:>= 2026-01-01``. Sent through as a value it earns a `500 — "Field type error"`. The parsing is done by `filter.distribution` in `@sinequa/atomic` — the single implementation, recognising all four bounds. What this method adds is what a structured `Filter` has no room for and the store needs:

- **`name` on every leaf** — what makes `QueryParamsStore.updateFilter` *replace* the aggregation's entry instead of merging into it. Merging can only ever grow a selection; replacing is the only way one can shrink.
- **`display`** — the readable label, which the applied-filter chips render.

```typescript
service.toFilter(item, 'modified', 'Dates', true);
// → { field: 'modified', operator: 'gte', value: '2026-01-01', name: 'Dates', display: 'This year' }
```

Throws when `isDistribution` is `true` and the item carries no comparison at all.

### `open()`

Opens a node in a tree aggregation to reveal its children.

```typescript
open(query: Partial<Query>, aggregation: TreeAggregation, item: TreeAggregationNode): Observable<TreeAggregation>
```

| Name | Type | Required | Description |
|------|------|:--------:|-------------|
| `query` | `Partial<Query>` | ✓ | The current query parameters. |
| `aggregation` | `TreeAggregation` | ✓ | The tree aggregation containing the node to open. |
| `item` | `TreeAggregationNode` | ✓ | The node to open. |

**Returns** `Observable<TreeAggregation>` — emits the updated tree aggregation with the node opened.

**Example**

```typescript title="example.component.ts"
import { inject } from '@angular/core';
import { AggregationsService } from '@sinequa/atomic-angular';

const aggregationsService = inject(AggregationsService);

aggregationsService.open(query, treeAggregation, node).subscribe(updated => {
  console.log(updated);
});
```
