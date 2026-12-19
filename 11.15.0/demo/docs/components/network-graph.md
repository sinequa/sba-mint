# Network graph (POC)

Proof of concept: one `<NetworkCanvas>` component, two interchangeable engines behind a `GraphEngine` interface — **vis-network** (canvas 2D) and **cosmos.gl** (WebGL, layout on the GPU).

Pick an engine and a size, click a node to select it and show its card, then **Expand selected** to add neighbours. **Collapse Gx** folds a group into one aggregate node (click it to unfold). Click an edge to show its card, **Remove selected** to drop a node with its edges. Places, people and companies are drawn as Font Awesome icons, a few people as pictures, and the extra edges carry an arrow. The sliders are the five legacy `sq-network` physics settings, mapped to each engine.

<demo-network-graph></demo-network-graph>

```ts
const engineFactory = () => import("@sinequa/atomic-angular/network/cosmos").then(m => new m.CosmosEngine());
```

```html
<div class="h-96">
  <NetworkCanvas [engineFactory]="engineFactory" [nodes]="nodes()" [edges]="edges()" (nodeClicked)="onNode($event)" />
</div>
```

## Entities from a real backend, recorded

`AggregationGraphProvider` is the port of `sq-network`'s `AggregationProvider` on `fetchAggregation`: it loads the cross-distributions of the current query (`Geo_Person`, `Company_Person`, `Geo_Company`) in one request, and expands a node with a one-dimensional aggregation filtered on its value. The demo has no backend: it replays answers recorded from a Sinequa training backend (query "microsoft"), the one the port was checked against side by side with pepper's `sq-network`: 22 nodes (geo 11, person 5, company 6) and 30 edges on load, the same counts. The replay answers like the server — pages of 10 with a sentinel item, and each expansion for the node it filters on — for the 4 source pages and every expansion of their 46 nodes. Switch the engine, **Load more**, click a node to **Expand** it or an edge, and **Filter the search** shows the filter the application would apply (one `and` filter for an edge, "x AND y"). Hover a node to highlight its neighbourhood.

<demo-network-recorded></demo-network-recorded>

## Entry points

| Entry point                              | Imports                         | Optional peer dependencies                   |
| ---------------------------------------- | ------------------------------- | -------------------------------------------- |
| `@sinequa/atomic-angular/network`        | the component, model, interface | none                                         |
| `@sinequa/atomic-angular/network/vis`    | `VisEngine`                     | `vis-network`                                |
| `@sinequa/atomic-angular/network/cosmos` | `CosmosEngine`                  | `@cosmos.gl/graph`, four `@luma.gl/*` `~9.3` |
