# Aggregation Tree — Hierarchical selection cascade

This page demonstrates a feature specific to `aggregation-tree`, isolated on its own page: it needs sole ownership of `appStore`'s `filterLinkChildren` feature flag, and sharing a page with another demo that also drives feature flags would make the two interfere with each other.

With the `filterLinkChildren` feature flag enabled, selecting a parent node in a tree **visually** checks all of its children too — but only the parent's own path is sent in the applied filter (`/Sources/*`, never `/Sources/Child/*`). Unselecting a child (leaf or folder) while the parent is checked un-checks it and its subtree, and the parent is replaced by its remaining siblings in the filter (`/Intranet/*` + unchecking `RH` gives `/Intranet/Juridique/*`, `/Intranet/Informatique/*`, never `/Intranet/*` + `/Intranet/RH/*`). Toggle the flag off and the checkbox no longer cascades: only the node you click reflects a check.

<demo-aggregation-link-children></demo-aggregation-link-children>

```html
<!-- appStore.general()?.features?.filterLinkChildren drives the cascade -->
<aggregation-tree name="Sources" column="source" [expandedLevel]="0" [showFiltersCount]="true" />
```

```typescript
appStore = inject(AppStore);

constructor() {
  this.appStore.update({ data: { general: { features: { filterLinkChildren: true } } } });
}
```

## Children loaded on open

A node can report children (`hasChildren`) without holding them: an `open` query fetches them when the node is expanded. They arrive already checked when the node is selected, or when one of its ancestors is: the cascade runs again on every update of the aggregation, from the selected paths, so it does not depend on which nodes are loaded. Open `HR` or `Legal` below while `Intranet` is checked. The selection and the filter do not change when a node opens, and un-checking one of the loaded children then keeps its siblings and the other branches.

The demo answers the `open` query with a local override of `AggregationsService` (a component provider), so it works without a Sinequa backend.

<demo-aggregation-link-children-lazy></demo-aggregation-link-children-lazy>

```html
<!-- Intranet is selected, HR and Legal report children they do not hold yet -->
<aggregation-tree
  name="Departments" column="treepath" [expandedLevel]="1" [searchable]="false" [showFiltersCount]="true"
  [aggregation]="tree"
  [query]="query"
  [selection]="selection()"
  (selectionChange)="selection.set($event)"
  (filtersChange)="filter.set($event)" />
```

```typescript
protected readonly selection = signal<AggregationSelection | undefined>({ kind: "paths", paths: ["/Intranet/*"] });
```

## Empty and blank values

A node whose name is empty or only whitespace gets the same treatment as in the [list](/components/aggregation-list): the row shows the translated `filters.emptyValue` label (**(Empty)**, **(Vide)**, **(Leer)**, **(空)**) instead of staying blank, and the node's `value` and path are unchanged.

<demo-aggregation-tree-blank-items></demo-aggregation-tree-blank-items>

```html
<!-- nodes: "", " " and a regular name -->
<aggregation-tree name="Departments" column="treepath" [aggregation]="tree" />
```
