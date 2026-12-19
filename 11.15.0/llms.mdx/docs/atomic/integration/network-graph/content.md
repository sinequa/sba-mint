# Network graph (/atomic/integration/network-graph)



A network view draws the entities of the current search (people, companies, places) as nodes, and the
co-occurrences between them as edges. The data comes from aggregations; the drawing from a graph library. The
library ships both halves, in three entry points, so an application that never draws a graph loads none of it.

<Callout title="Cross-distribution">
  An aggregation computed on two columns at once (`Company_Person`), whose items are pairs of values
  ("Microsoft/Bill Gates") with the number of documents where both appear. Each item becomes two nodes and the edge
  between them.
</Callout>

```bash title="the engine you draw with, as an optional peer dependency"
npm install vis-network
# or, for the GPU engine (WebGL 2)
npm install @cosmos.gl/graph @luma.gl/core@~9.3.0 @luma.gl/engine@~9.3.0 @luma.gl/shadertools@~9.3.0 @luma.gl/webgl@~9.3.0
```

| Entry point                      | What it holds                                                                             | Third-party code                 |
| -------------------------------- | ----------------------------------------------------------------------------------------- | -------------------------------- |
| `@sinequa/atomic/network`        | The graph model, the `GraphEngine` contract, `AggregationGraphProvider`, `collapseGroups` | none                             |
| `@sinequa/atomic/network/vis`    | `VisEngine` — Canvas 2D, on `vis-network`                                                 | `vis-network`                    |
| `@sinequa/atomic/network/cosmos` | `CosmosEngine` — layout and rendering on the GPU, for large graphs                        | `@cosmos.gl/graph`, `@luma.gl/*` |

## Minimal example [#minimal-example]

<CodeSample id="network-graph-minimal" title="Load a graph for a query, expand a node on click">
  <Lang value="js">
    ```ts title="src/network.ts"
    import type { Query } from "@sinequa/atomic";
    import { AggregationGraphProvider, type AggregationEdgeType } from "@sinequa/atomic/network";
    import { VisEngine } from "@sinequa/atomic/network/vis";

    const company = { name: "company", field: "company", color: "#5cb85c" };
    const person = { name: "person", field: "person", color: "#0275d8" };

    const edgeTypes: AggregationEdgeType[] = [
      // Loaded for the query: one edge per "company/person" pair.
      { aggregation: "Company_Person", nodeTypes: [company, person], trigger: "source" },
      // Fetched for one person node, filtered on its value: the companies linked to it.
      { aggregation: "Company", nodeTypes: [person, company], trigger: "expand" },
    ];

    /** Draws the graph of a query in `container`. Returns the function that tears it down. */
    export async function drawNetwork(container: HTMLElement, query: () => Query) {
      const provider = new AggregationGraphProvider({ edgeTypes, query });
      const engine = new VisEngine();
      await engine.mount(container);

      const { nodes, edges } = await provider.load();
      engine.setData(nodes, edges);

      engine.on("nodeClick", async ({ node }) => {
        const [type] = provider.expansionTypes(node);
        if (!type) return;
        const delta = await provider.expand(node, type);
        engine.addData(delta.nodes, delta.edges);
      });

      return () => engine.destroy();
    }
    ```
  </Lang>

  <Lang value="angular">
    ```ts title="src/app/network.component.ts"
    import { Component, ElementRef, OnDestroy, afterNextRender, input, viewChild } from "@angular/core";
    import type { Query } from "@sinequa/atomic";
    import { AggregationGraphProvider, type AggregationEdgeType } from "@sinequa/atomic/network";
    import { VisEngine } from "@sinequa/atomic/network/vis";

    const company = { name: "company", field: "company", color: "#5cb85c" };
    const person = { name: "person", field: "person", color: "#0275d8" };

    const edgeTypes: AggregationEdgeType[] = [
      { aggregation: "Company_Person", nodeTypes: [company, person], trigger: "source" },
      { aggregation: "Company", nodeTypes: [person, company], trigger: "expand" },
    ];

    @Component({
      selector: "app-network",
      template: `<div #canvas class="network"></div>`,
      // The engines draw into the container: it must have a size of its own.
      styles: `.network { height: 600px; }`,
    })
    export class NetworkComponent implements OnDestroy {
      readonly query = input.required<Query>();
      private readonly canvas = viewChild.required<ElementRef<HTMLElement>>("canvas");
      private readonly engine = new VisEngine();
      private readonly provider = new AggregationGraphProvider({ edgeTypes, query: () => this.query() });

      constructor() {
        afterNextRender(async () => {
          await this.engine.mount(this.canvas().nativeElement);
          const { nodes, edges } = await this.provider.load();
          this.engine.setData(nodes, edges);

          this.engine.on("nodeClick", async ({ node }) => {
            const [type] = this.provider.expansionTypes(node);
            if (!type) return;
            const delta = await this.provider.expand(node, type);
            this.engine.addData(delta.nodes, delta.edges);
          });
        });
      }

      ngOnDestroy() {
        this.engine.destroy();
      }
    }
    ```
  </Lang>

  <Lang value="react">
    ```tsx title="src/Network.tsx"
    import { useEffect, useRef } from "react";
    import type { Query } from "@sinequa/atomic";
    import { AggregationGraphProvider, type AggregationEdgeType } from "@sinequa/atomic/network";
    import { VisEngine } from "@sinequa/atomic/network/vis";

    const company = { name: "company", field: "company", color: "#5cb85c" };
    const person = { name: "person", field: "person", color: "#0275d8" };

    const edgeTypes: AggregationEdgeType[] = [
      { aggregation: "Company_Person", nodeTypes: [company, person], trigger: "source" },
      { aggregation: "Company", nodeTypes: [person, company], trigger: "expand" },
    ];

    export function Network({ query }: { query: Query }) {
      const container = useRef<HTMLDivElement>(null);

      useEffect(() => {
        const element = container.current;
        if (!element) return;
        const engine = new VisEngine();
        const provider = new AggregationGraphProvider({ edgeTypes, query: () => query });
        let disposed = false;

        void (async () => {
          await engine.mount(element);
          const { nodes, edges } = await provider.load();
          if (disposed) return;
          engine.setData(nodes, edges);
          engine.on("nodeClick", async ({ node }) => {
            const [type] = provider.expansionTypes(node);
            if (!type) return;
            const delta = await provider.expand(node, type);
            if (!disposed) engine.addData(delta.nodes, delta.edges);
          });
        })();

        return () => {
          disposed = true;
          engine.destroy();
        };
      }, [query]);

      // The engines draw into the container: it must have a size of its own.
      return <div ref={container} style={{ height: 600 }} />;
    }
    ```
  </Lang>
</CodeSample>

## How it works [#how-it-works]

The provider and the engine never meet: the provider turns aggregation items into `GraphNode` / `GraphEdge`
objects, the application hands them to an engine. Both engines implement the same `GraphEngine` interface, so
switching to the GPU engine is a one-line change:

```ts title="the same graph, drawn on the GPU" partial
import { CosmosEngine } from "@sinequa/atomic/network/cosmos";

const engine = new CosmosEngine();
```

* `load()` starts over and fetches the first page of **every** source aggregation in a single request
  (`fetchAggregation` with an array). `loadMore()` fetches the next page of those that still have values.
* `expand(node, type)` fetches an expand aggregation on the current query **restricted to the node's value**, and
  links each value to that node. `expansionTypes(node)` lists the ones that apply to it.
* A node met again (in another item, another page, another expansion) is not duplicated: its count grows, and
  so does its size.
* `nodeFilter(node)` and `edgeFilter(edge)` return the `LegacyFilter` that restricts the search to a node, or to
  both ends of an edge (one `and` filter).
* `collapseGroups(nodes, edges, collapsed)` folds every node of a group into one aggregate node, on the data,
  before it reaches the engine.
* Hovering a node highlights its neighbourhood: every edge linked to it, in either direction, takes the edge hover
  colour (`setEdgeHoverColor`), its neighbours an accent ring, and the rest of the graph fades. `neighborIds(id)`
  lists the neighbours, to label them; `setHoverHighlight(false)` turns the highlight off. vis-network fades the
  rest only up to 2,000 nodes, since it redraws every restyled item.

## Options [#options]

<TypeTable
  type="{
  edgeTypes: {
    type: &#x22;AggregationEdgeType[]&#x22;,
    description:
      &#x22;One entry per aggregation: its name, the entity type of each dimension (`nodeTypes`), and whether it is loaded for the query (`source`) or for one node (`expand`). `count` sets its page size; `parse` decodes an item of another shape.&#x22;,
    required: true,
  },
  query: {
    type: &#x22;() => Query&#x22;,
    description: &#x22;Read at each request, so the graph follows the current search.&#x22;,
    required: true,
  },
  fetch: {
    type: &#x22;(aggregations, query, audit?, count?) => Promise<Aggregation[]>&#x22;,
    description:
      &#x22;Defaults to `fetchAggregation` on the default client. Inject it to use another client, or a fake in tests.&#x22;,
  },
  nodeSize: {
    type: &#x22;(count: number) => number&#x22;,
    description: &#x22;Node diameter from the number of documents behind it. Grows with the logarithm by default.&#x22;,
  },
}"
/>

## Pitfalls [#pitfalls]

<Accordions>
  <Accordion title="Failed to resolve import &#x22;vis-network/standalone&#x22;">
    The graph libraries are optional peer dependencies: installing `@sinequa/atomic` does not install them. Install
    the one of the entry point you import (see the command at the top of this page); the root entry point and
    `./network` never need them.
  </Accordion>

  <Accordion title="The graph is drawn, but the nodes have no names">
    By design: the engines draw no text, so that both look the same and a big graph stays fast. Labels are an
    overlay of your own — on each `viewChange` event, read `engine.visibleNodeIds()` and place each label at
    `engine.nodeScreenPosition(id)`.
  </Accordion>

  <Accordion title="Nothing shows up, and no error">
    The container has no height. Both engines fill the element they are mounted in; a `div` with no content and no
    explicit height is 0 pixels tall.
  </Accordion>
</Accordions>

## What's next [#whats-next]

<Cards>
  <Card title="Aggregations" href="/atomic/search/aggregations">
    The `fetchAggregation` paging the provider is built on.
  </Card>

  <Card title="Testing" href="/atomic/integration/testing">
    Injecting a fake `fetch` — the provider takes one the same way.
  </Card>
</Cards>
