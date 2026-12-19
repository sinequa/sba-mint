# Network Graph (/atomic-angular/dataviz/network-graph)



`<NetworkCanvas>` draws a node-link graph — people, companies, places and the documents that connect them —
and delegates the drawing to an **engine** you pick: vis-network for small and medium graphs, cosmos.gl when
the graph grows to tens of thousands of nodes.

<Callout title="Proof of concept">
  This entry point is a proof of concept: its API may change in a minor release.
</Callout>

<Callout title="Optional peer dependencies">
  The component ships from `@sinequa/atomic-angular/network`, which depends on no graph library. Each engine
  lives in its own **secondary entry point**, and its library is an optional peer dependency: install only the
  one you import.

  ```bash
  # vis-network engine
  npm i vis-network
  # cosmos.gl engine
  npm i @cosmos.gl/graph @luma.gl/core@~9.3.0 @luma.gl/engine@~9.3.0 @luma.gl/shadertools@~9.3.0 @luma.gl/webgl@~9.3.0
  ```
</Callout>

## Minimal example [#minimal-example]

<CodeSample id="network-graph-basic" title="A small graph on the GPU engine">
  <Lang value="angular">
    ```ts title="sample.component.ts"
    import { Component, signal } from "@angular/core";
    import { NetworkCanvasComponent, type GraphEdge, type GraphEngine, type GraphNode } from "@sinequa/atomic-angular/network";

    @Component({
      selector: "sample-component",
      imports: [NetworkCanvasComponent],
      template: `
        <div class="h-96">
          <NetworkCanvas [engineFactory]="engine" [nodes]="nodes()" [edges]="edges()" aria-label="Companies and people" (nodeClicked)="onNode($event)" />
        </div>
      `,
    })
    export class SampleComponent {
      /** Loaded on first render, in its own chunk: cosmos.gl is never in the initial bundle. */
      protected readonly engine = (): Promise<GraphEngine> => import("@sinequa/atomic-angular/network/cosmos").then(m => new m.CosmosEngine());

      readonly nodes = signal<GraphNode[]>([
        { id: "sinequa", label: "Sinequa", color: "#4f8cee", size: 10 },
        { id: "chapsvision", label: "ChapsVision", color: "#4f8cee", size: 10 },
        { id: "paris", label: "Paris", color: "#4caf7d" },
      ]);
      readonly edges = signal<GraphEdge[]>([
        { from: "chapsvision", to: "sinequa" },
        { from: "sinequa", to: "paris" },
      ]);

      protected onNode(node: GraphNode) {
        console.log("Filter on", node.label);
      }
    }
    ```
  </Lang>
</CodeSample>

## How it works [#how-it-works]

Only the component is Angular. The graph model, the `GraphEngine` interface, `AggregationGraphProvider` and both
engines are framework-free and live in `@sinequa/atomic` (`@sinequa/atomic/network`, `/network/vis`,
`/network/cosmos`); the entry points of this library re-export them, so either import path works.

The component never imports a graph library. It talks to a `GraphEngine` — mount, set data, add data, physics,
selection, screen positions — and the engine translates that into vis-network or cosmos.gl calls.

```mermaid
flowchart LR
  App[Your component] -->|nodes, edges, physics| Canvas[NetworkCanvas]
  Canvas -->|collapseGroups| Display[Graph actually drawn]
  Display --> Engine{GraphEngine}
  Engine --> Vis[VisEngine - vis-network, canvas 2D]
  Engine --> Cosmos[CosmosEngine - cosmos.gl, WebGL 2]
  Canvas -->|labels, keyboard list| Overlay[HTML overlay]
```

* **The engine is created once, after the first render**, from `engineFactory`, and destroyed with the
  component. Nothing runs on the server.
* **Labels are HTML**, drawn over the canvas for at most `maxLabels` of the nodes on screen: cosmos.gl draws no
  text, and a few hundred DOM labels stay cheap whatever the size of the graph. An edge with a `label` shows it at
  its middle, when that middle is on screen.
* **The same labelled nodes, plus every aggregate node, are offered as a list of buttons** to keyboards and
  screen readers, named by `aria-label`.

### Which engine [#which-engine]

Measured on the demo page (Edge, integrated GPU, frames per second once the layout has settled):

| Nodes  | vis-network | cosmos.gl |
| ------ | ----------- | --------- |
| 500    | about 37    | 60        |
| 5 000  | about 7     | 60        |
| 50 000 | about 1     | 60        |

Choose vis-network up to a few thousand nodes, cosmos.gl beyond. vis-network needs no GPU; cosmos.gl needs WebGL 2
(see the pitfalls).

## Recipes [#recipes]

### Unfold a node's neighbours [#unfold-a-nodes-neighbours]

`addData` adds nodes and edges next to a neighbour already on screen, without restarting the layout. Keep a
reference to the component with `viewChild`.

<CodeSample id="network-graph-expand" title="Add the neighbours of the clicked node">
  <Lang value="angular">
    ```ts title="sample.component.ts"
    import { Component, viewChild } from "@angular/core";
    import { NetworkCanvasComponent, type GraphEngine, type GraphNode } from "@sinequa/atomic-angular/network";

    @Component({
      selector: "sample-component",
      imports: [NetworkCanvasComponent],
      template: `
        <div class="h-96">
          <NetworkCanvas [engineFactory]="engine" [nodes]="nodes" (nodeClicked)="expand($event)" />
        </div>
      `,
    })
    export class SampleComponent {
      protected readonly engine = (): Promise<GraphEngine> => import("@sinequa/atomic-angular/network/vis").then(m => new m.VisEngine());
      protected readonly nodes: GraphNode[] = [{ id: "sinequa", label: "Sinequa" }];
      private readonly canvas = viewChild.required(NetworkCanvasComponent);

      protected expand(node: GraphNode) {
        const neighbours: GraphNode[] = [1, 2, 3].map(i => ({ id: `${node.id}-${i}`, label: `${node.label} ${i}` }));
        this.canvas().addData(
          neighbours,
          neighbours.map(n => ({ from: node.id, to: n.id })),
        );
      }
    }
    ```
  </Lang>
</CodeSample>

### Fold a group into one node [#fold-a-group-into-one-node]

Give nodes a `group`, and pass the groups to fold in `collapsedGroups`. Each folded group is drawn as one
aggregate node labelled `"<group> (<count>)"`; `isGroupNode` tells it apart in `nodeClicked`, and its `data`
lists the members.

<CodeSample id="network-graph-collapse" title="Click an aggregate to unfold it">
  <Lang value="angular">
    ```ts title="sample.component.ts"
    import { Component, signal } from "@angular/core";
    import { isGroupNode, NetworkCanvasComponent, type GraphEngine, type GraphNode } from "@sinequa/atomic-angular/network";

    @Component({
      selector: "sample-component",
      imports: [NetworkCanvasComponent],
      template: `
        <div class="h-96">
          <NetworkCanvas [engineFactory]="engine" [nodes]="nodes" [collapsedGroups]="collapsed()" (nodeClicked)="toggle($event)" />
        </div>
      `,
    })
    export class SampleComponent {
      protected readonly engine = (): Promise<GraphEngine> => import("@sinequa/atomic-angular/network/vis").then(m => new m.VisEngine());
      protected readonly nodes: GraphNode[] = [
        { id: "p1", label: "Alice", group: "People" },
        { id: "p2", label: "Bob", group: "People" },
        { id: "c1", label: "Sinequa", group: "Companies" },
      ];
      protected readonly collapsed = signal<ReadonlySet<string>>(new Set(["People"]));

      protected toggle(node: GraphNode) {
        if (!isGroupNode(node) || !node.data) return;
        const group = node.data.group;
        this.collapsed.update(set => {
          const next = new Set(set);
          if (!next.delete(group)) next.add(group);
          return next;
        });
      }
    }
    ```
  </Lang>
</CodeSample>

### Icons, pictures and arrows [#icons-pictures-and-arrows]

A node can carry an `icon` — a glyph from an icon font the page already loads, such as Font Awesome — or an
`image` URL; an edge can carry an `arrow`, at its middle or at its end.

<CodeSample id="network-graph-icons" title="Entities drawn as icons, a person as a photo">
  <Lang value="angular">
    ```ts title="sample.component.ts"
    import { Component } from "@angular/core";
    import { NetworkCanvasComponent, type GraphEdge, type GraphEngine, type GraphNode, type NodeIcon } from "@sinequa/atomic-angular/network";

    const FA = { font: "Font Awesome 6 Free", weight: 900 };
    const COMPANY: NodeIcon = { ...FA, char: "\uf1ad" };
    const PLACE: NodeIcon = { ...FA, char: "\uf0ac" };

    @Component({
      selector: "sample-component",
      imports: [NetworkCanvasComponent],
      template: `
        <div class="h-96">
          <NetworkCanvas [engineFactory]="engine" [nodes]="nodes" [edges]="edges" (edgeClicked)="onEdge($event)" />
        </div>
      `,
    })
    export class SampleComponent {
      protected readonly engine = (): Promise<GraphEngine> => import("@sinequa/atomic-angular/network/cosmos").then(m => new m.CosmosEngine());
      protected readonly nodes: GraphNode[] = [
        { id: "sinequa", label: "Sinequa", color: "#e8833a", size: 16, icon: COMPANY },
        { id: "paris", label: "Paris", color: "#4caf7d", size: 16, icon: PLACE },
        { id: "ceo", label: "A person", size: 16, image: "/assets/people/ceo.jpg" },
      ];
      protected readonly edges: GraphEdge[] = [
        { from: "sinequa", to: "paris", arrow: "middle", label: "based in" },
        { from: "ceo", to: "sinequa", arrow: "end" },
      ];

      protected onEdge(edge: GraphEdge) {
        console.log(edge.from, "to", edge.to);
      }
    }
    ```
  </Lang>
</CodeSample>

### Load entities from aggregations [#load-entities-from-aggregations]

`AggregationGraphProvider` is the port of the legacy `sq-network` aggregation provider. Its **source** edges are
cross-distributions of the current query (`Company_Person`: "Microsoft/Bill Gates"), loaded together in one
request; its **expand** edges are one-dimensional aggregations (`Company`) fetched for one node, with a filter on
that node's value — the legacy "Expand node with…" menu. It returns nodes and edges to draw; it never touches the
component.

<CodeSample id="network-graph-aggregations" title="People and companies of the current search, expandable">
  <Lang value="angular">
    ```ts title="sample.component.ts"
    import { Component, inject, signal, viewChild } from "@angular/core";
    import { QueryParamsStore } from "@sinequa/atomic-angular";
    import {
      AggregationGraphProvider,
      NetworkCanvasComponent,
      type AggregationEdgeType,
      type EntityType,
      type GraphEdge,
      type GraphEngine,
      type GraphNode,
    } from "@sinequa/atomic-angular/network";

    const person: EntityType = { name: "person", field: "person", color: "#0275d8" };
    const company: EntityType = { name: "company", field: "company", color: "#f0ad4e" };

    const edgeTypes: AggregationEdgeType[] = [
      { aggregation: "Company_Person", nodeTypes: [company, person], trigger: "source" },
      { aggregation: "Company", nodeTypes: [person, company], trigger: "expand" },
    ];

    @Component({
      selector: "sample-component",
      imports: [NetworkCanvasComponent],
      template: `
        @for (type of expansions(); track type.aggregation) {
          <button type="button" (click)="expand(type)">Expand with {{ type.aggregation }}</button>
        }
        <div class="h-96">
          <NetworkCanvas [engineFactory]="engine" [nodes]="nodes()" [edges]="edges()" (nodeClicked)="select($event)" />
        </div>
      `,
    })
    export class SampleComponent {
      private readonly queryParams = inject(QueryParamsStore);
      private readonly provider = new AggregationGraphProvider({ edgeTypes, query: () => this.queryParams.getQuery() });
      private readonly canvas = viewChild.required(NetworkCanvasComponent);
      private selected?: GraphNode;

      protected readonly engine = (): Promise<GraphEngine> => import("@sinequa/atomic-angular/network/vis").then(m => new m.VisEngine());
      protected readonly nodes = signal<GraphNode[]>([]);
      protected readonly edges = signal<GraphEdge[]>([]);
      protected readonly expansions = signal<AggregationEdgeType[]>([]);

      constructor() {
        void this.provider.load().then(() => {
          this.nodes.set(this.provider.nodes);
          this.edges.set(this.provider.edges);
        });
      }

      protected select(node: GraphNode) {
        this.selected = node;
        this.expansions.set(this.provider.expansionTypes(node));
      }

      protected async expand(type: AggregationEdgeType) {
        if (!this.selected) return;
        const delta = await this.provider.expand(this.selected, type);
        this.canvas().addData(delta.nodes, delta.edges);
      }
    }
    ```
  </Lang>
</CodeSample>

Each node carries `data` (`EntityNodeData`: `type`, `value`, `count`); its size grows with the sum of the counts of
the items naming it. `loadMore()` fetches the next page of the source aggregations, `hasMore(type, node?)` tells
whether one remains.

To filter the search on what the user picked, as the legacy "Filter the search" action did, pass
`nodeFilter(node)` — `{ field, value, display }`, the filter a metadata click applies — to
`QueryParamsStore.updateFilter()`; for an edge, apply `edgeFilter(edge)`, one `and` filter on both ends (both must be
present, as in sq-network), shown as one chip per end, "company: Google" and "person: Bill Gates". The application runs the new search; reload
the graph for it with `load()`.

## Options [#options]

<TypeTable
  type="{
  engineFactory: { type: &#x22;() => Promise<GraphEngine>&#x22;, required: true, description: &#x22;Creates the engine, once, after the first render. Use a dynamic import() so the engine is a lazy chunk.&#x22; },
  nodes: { type: &#x22;readonly GraphNode[]&#x22;, default: &#x22;[]&#x22;, description: &#x22;The nodes. Replacing the array redraws the graph and restarts the layout.&#x22; },
  edges: { type: &#x22;readonly GraphEdge[]&#x22;, default: &#x22;[]&#x22;, description: &#x22;The edges. An edge to an unknown node is ignored.&#x22; },
  collapsedGroups: { type: &#x22;ReadonlySet<string>&#x22;, default: &#x22;new Set()&#x22;, description: &#x22;Groups drawn as one aggregate node.&#x22; },
  physics: { type: &#x22;PhysicsSettings&#x22;, default: &#x22;DEFAULT_PHYSICS&#x22;, description: &#x22;Spring length, spring constant, damping, repulsion and gravity, in the units of the legacy sq-network sliders.&#x22; },
  selectedIds: { type: &#x22;readonly string[]&#x22;, default: &#x22;[]&#x22;, description: &#x22;Nodes shown as selected.&#x22; },
  showLabels: { type: &#x22;boolean&#x22;, default: &#x22;true&#x22;, description: &#x22;Draw the HTML labels over the canvas.&#x22; },
  maxLabels: { type: &#x22;number&#x22;, default: &#x22;150&#x22;, description: &#x22;Most labels drawn at once, among the nodes on screen.&#x22; },
  hoverHighlight: { type: &#x22;boolean&#x22;, default: &#x22;true&#x22;, description: &#x22;Hovering a node highlights its neighbourhood: every edge linked to it, in either direction, takes the edge hover colour, its neighbours an accent ring and a label even past maxLabels, and the rest of the graph fades (vis-network fades it only up to 2,000 nodes).&#x22; },
  edgeHoverColor: { type: &#x22;string | undefined&#x22;, default: &#x22;undefined&#x22;, description: &#x22;Colour of the edge under the pointer. Defaults to galactik's accent stroke (--stroke-accent-base), read from the host when the engine is mounted and again when the theme changes on <html>. The hovered edge is drawn opaque.&#x22; },
  &#x22;aria-label&#x22;: { type: &#x22;string | undefined&#x22;, default: &#x22;undefined&#x22;, description: &#x22;Accessible name of the list of nodes offered to keyboards and screen readers. Falls back to \&#x22;Graph nodes\&#x22;.&#x22; },
  class: { type: &#x22;string&#x22;, default: '&#x22;&#x22;', description: &#x22;Extra classes for the host.&#x22; },
  nodeClicked: { type: &#x22;output<GraphNode>&#x22;, description: &#x22;A node, or a group's aggregate node, was clicked or activated from the keyboard list.&#x22; },
  edgeClicked: { type: &#x22;output<GraphEdge>&#x22;, description: &#x22;An edge was clicked on its own (a click on a node does not count).&#x22; },
  nodeHovered: { type: &#x22;output<GraphNode | undefined>&#x22;, description: &#x22;The pointer entered a node, or left it (undefined).&#x22; },
  ready: { type: &#x22;output<void>&#x22;, description: &#x22;The engine is mounted.&#x22; },
}"
/>

The component also exposes `addData(nodes, edges)`, `removeData(nodeIds, edgeIds)` — a removed node takes its
edges with it, the other nodes do not move — `fit()`, `screenPositionOf(id)` — to place your own overlay, such as
an info card — and the `viewVersion` signal, which changes on every zoom, pan or layout step.

`GraphNode` carries `id`, `label`, `color` (hex), `size`, `group`, `icon` (`NodeIcon`: `char`, `font`, `weight`,
`color`), `image` (URL) and `data`; `GraphEdge` carries `from`, `to`, `id`, `color`, `width`, `label` and `arrow`
(`"middle"` or `"end"`). An edge without `id` is known by `edgeKey(edge)`, `"<from>→<to>"`.

## Pitfalls [#pitfalls]

<Accordions>
  <Accordion title="The graph area stays blank">
    The host has no resolved height. Both engines size their canvas from the host's box: give it, or its wrapper, an
    explicit height, as the examples do with `class="h-96"`.
  </Accordion>

  <Accordion title="cosmos.gl shows nothing on some machines">
    cosmos.gl needs WebGL 2 and floating-point textures. Without a GPU, Edge and Chrome fall back to a software
    renderer that still works, but slowly (about 18 frames per second at 5 000 nodes in our measurement); Android devices
    without `OES_texture_float` do not work at all. Remote desktops and VDI were not tested. If your users may lack a
    GPU, keep vis-network.
  </Accordion>

  <Accordion title="Existing nodes move when neighbours are added">
    With `VisEngine`, the physics keeps running after `addData`, so nodes already on screen are nudged (by about 8% of
    the layout's spread on a 500-node graph). `CosmosEngine` leaves them exactly in place.
  </Accordion>

  <Accordion title="The keyboard list does not contain every node">
    The list offers every aggregate node, plus the nodes that carry a label on screen, at most `maxLabels`. With
    cosmos.gl those are a sample of the visible nodes, so a given ordinary node may be missing. It is not yet a full
    alternative to the canvas.
  </Accordion>

  <Accordion title="A node shows a plain disc instead of its icon or picture">
    The icon font is not loaded by the page (the component does not load fonts), or the picture is cross-origin
    without CORS headers: cosmos.gl reads the picture's pixels, which the browser forbids then. The node keeps its plain
    shape. Serve pictures from the same origin, as data URLs, or with `Access-Control-Allow-Origin`.
  </Accordion>

  <Accordion title="Clicking an edge with cosmos.gl selects nothing, or a neighbouring edge">
    cosmos.gl draws edges one pixel wide and picks the edge under the pointer on the GPU: in a dense part of the graph
    a click often lands on a crossing, or on no edge at all. Zoom in before clicking.
  </Accordion>

  <Accordion title="The aggregation provider needs a recent @sinequa/atomic">
    `AggregationGraphProvider` loads several aggregations in one request through `fetchAggregation` given an array,
    which `@sinequa/atomic` supports from the release that follows 2.23.0. With an older atomic, the build fails on that
    call.
  </Accordion>

  <Accordion title="Expanding a node does not show the same values as sq-network">
    Deliberate differences with the legacy `sq-network`, which show from the second expansion of a node on:

    * **Paging.** `sq-network` skipped as many values as the node already had neighbours of that type, and never reset
      that offset when the graph was refreshed, so each expansion session moved further down the list (observed on a
      real backend: `skip: 25` on the third session). `AggregationGraphProvider` asks for the first page (`skip: 0`),
      merges the values already drawn, and pages from what it received.
    * **Counts.** `sq-network` added the expansion's counts to the expanded node too. `AggregationGraphProvider` adds
      them to the new end of each edge only, so the expanded node keeps the size the search gave it.

    On the first load, both draw the same nodes with the same counts.
  </Accordion>

  <Accordion title="A page shows 10 values when the server sent 11">
    When values remain, the server sends one item beyond the page, a sentinel that only means "there is more". The
    legacy SBA dropped it before drawing, and so does `AggregationGraphProvider`: it is left out of the graph and of the
    held items, so the next page starts with it.
  </Accordion>

  <Accordion title="Labels overlap in the dense part of the graph">
    Node and edge labels are placed at their node or edge, with no collision avoidance. Lower `maxLabels`, label fewer
    edges, or set `showLabels` to `false` and show your own overlay for the selected node only.
  </Accordion>
</Accordions>

## What's next [#whats-next]

<Cards>
  <Card title="Aggregation Heatmap" href="/atomic-angular/dataviz/aggregation-heatmap">
    A two-dimensional distribution on canvas, from the same family of optional entry points.
  </Card>

  <Card title="Aggregation Chart" href="/atomic-angular/dataviz/aggregation-chart">
    A facet as a bar, pie or doughnut chart.
  </Card>
</Cards>
