import{r as e}from"./rolldown-runtime-XKyaHtl9.js";import{t}from"./jsx-runtime-LKYXHABd.js";var n=e(t()),r={title:`Heatmap`,description:`Render a two-dimensional aggregation as a grid of intensity-shaded cells — no charting dependency, real clickable buttons for cells and axis labels, readable by a screen reader.`,icon:`Grid3x3`},i=`

A two-dimensional distribution — documents by source **and** by format, say — needs more than a list: a
heatmap shows both axes at once, with colour standing in for count. \`<Heatmap>\` renders it as a CSS grid,
which is what lets every cell and every axis label be a real, clickable, keyboard-reachable \`<button>\`.

<Callout title="Concept — cross-distribution encoding">
  Sinequa encodes a two-dimensional aggregation's two axes inside each item's single \`value\` field, one of three
  ways depending on how the aggregation was configured on the server: \`"separator"\` (both values joined by a
  delimiter), \`"cooccurrence"\` (a nested structure) or \`"cross"\` (a fielded expression, where the filterable
  value differs from the displayed label). \`<Heatmap>\`'s \`encoding\` input tells it which one to parse.
</Callout>

## Minimal example [#minimal-example]

<CodeSample id="heatmap-basic" title="Sources by format">
  <Lang value="angular">
    \`\`\`ts title="sample.component.ts"
    import { Component, signal } from "@angular/core";
    import { HeatmapComponent } from "@sinequa/atomic-angular";
    import type { AggregationLike, HeatmapAxisSelection, HeatmapCellSelection } from "@sinequa/atomic-angular";

    @Component({
      selector: "sample-component",
      imports: [HeatmapComponent],
      template: \`
        <div class="h-80">
          <Heatmap
            [aggregation]="sourcesByFormat()"
            (cellSelected)="onCell($event)"
            (axisSelected)="onAxis($event)"
          />
        </div>
      \`,
    })
    export class SampleComponent {
      // Fed from AggregationsStore, QueryService.search() or fetchQuery() — the component only reads it.
      readonly sourcesByFormat = signal<AggregationLike | undefined>(undefined);

      protected onCell(selection: HeatmapCellSelection) {
        console.log(\`\${selection.x} / \${selection.y}: \${selection.count}\`);
      }

      protected onAxis(selection: HeatmapAxisSelection) {
        console.log(\`Filter the whole \${selection.axis} axis on\`, selection.value);
      }
    }
    \`\`\`
  </Lang>
</CodeSample>

The host needs a resolved height (\`class="h-80"\` above) for the same reason every chart in this section does:
the grid fills its container, and a container with no height renders nothing to see.

## How it works [#how-it-works]

\`<Heatmap>\` never fetches and never transforms the aggregation itself — \`buildHeatmap()\`, a pure function, does
both jobs: it parses \`encoding\`, ranks and caps both axes at \`maxX\`/\`maxY\`, and returns an indexed grid the
template renders directly.

<Mermaid
  svg="<svg xmlns=&#x22;http://www.w3.org/2000/svg&#x22; viewBox=&#x22;0 0 575.4639999999999 548.8000000000001&#x22; width=&#x22;575.4639999999999&#x22; height=&#x22;548.8000000000001&#x22; style=&#x22;--bg:var(--color-fd-card);--fg:var(--color-fd-foreground);--line:var(--color-fd-muted-foreground);--accent:var(--color-fd-primary);--muted:var(--color-fd-muted-foreground);--surface:var(--color-fd-secondary);--border:color-mix(in oklab, var(--color-fd-muted-foreground) 70%, var(--color-fd-border))&#x22;>
<style>
  
  text { font-family: inherit; }
  svg {
    /* Derived from --bg and --fg (overridable via --line, --accent, etc.) */
    --_text:          var(--fg);
    --_text-sec:      var(--muted, color-mix(in srgb, var(--fg) 60%, var(--bg)));
    --_text-muted:    var(--muted, color-mix(in srgb, var(--fg) 40%, var(--bg)));
    --_text-faint:    color-mix(in srgb, var(--fg) 25%, var(--bg));
    --_line:          var(--line, color-mix(in srgb, var(--fg) 50%, var(--bg)));
    --_arrow:         var(--accent, color-mix(in srgb, var(--fg) 85%, var(--bg)));
    --_node-fill:     var(--surface, color-mix(in srgb, var(--fg) 3%, var(--bg)));
    --_node-stroke:   var(--border, color-mix(in srgb, var(--fg) 20%, var(--bg)));
    --_group-fill:    var(--bg);
    --_group-hdr:     color-mix(in srgb, var(--fg) 5%, var(--bg));
    --_inner-stroke:  color-mix(in srgb, var(--fg) 12%, var(--bg));
    --_key-badge:     color-mix(in srgb, var(--fg) 10%, var(--bg));
  }
</style>
<defs>
  <marker id=&#x22;arrowhead&#x22; markerWidth=&#x22;8&#x22; markerHeight=&#x22;5&#x22; refX=&#x22;7&#x22; refY=&#x22;2.5&#x22; orient=&#x22;auto&#x22;>
    <polygon points=&#x22;0 0, 8 2.5, 0 5&#x22; fill=&#x22;var(--_arrow)&#x22; stroke=&#x22;var(--_arrow)&#x22; stroke-width=&#x22;0.75&#x22; stroke-linejoin=&#x22;round&#x22; />
  </marker>
  <marker id=&#x22;arrowhead-start&#x22; markerWidth=&#x22;8&#x22; markerHeight=&#x22;5&#x22; refX=&#x22;1&#x22; refY=&#x22;2.5&#x22; orient=&#x22;auto-start-reverse&#x22;>
    <polygon points=&#x22;8 0, 0 2.5, 8 5&#x22; fill=&#x22;var(--_arrow)&#x22; stroke=&#x22;var(--_arrow)&#x22; stroke-width=&#x22;0.75&#x22; stroke-linejoin=&#x22;round&#x22; />
  </marker>
</defs>
<polyline class=&#x22;edge&#x22; data-from=&#x22;A&#x22; data-to=&#x22;B&#x22; data-style=&#x22;solid&#x22; data-arrow-start=&#x22;false&#x22; data-arrow-end=&#x22;true&#x22; points=&#x22;288.473,44.900000000000006 288.473,92.9&#x22; fill=&#x22;none&#x22; stroke=&#x22;var(--_line)&#x22; stroke-width=&#x22;1&#x22; marker-end=&#x22;url(#arrowhead)&#x22; />
<polyline class=&#x22;edge&#x22; data-from=&#x22;B&#x22; data-to=&#x22;C&#x22; data-style=&#x22;solid&#x22; data-arrow-start=&#x22;false&#x22; data-arrow-end=&#x22;true&#x22; points=&#x22;288.473,129.8 288.473,153.8 141.607,153.8 141.607,262.70000000000005&#x22; fill=&#x22;none&#x22; stroke=&#x22;var(--_line)&#x22; stroke-width=&#x22;1&#x22; marker-end=&#x22;url(#arrowhead)&#x22; />
<polyline class=&#x22;edge&#x22; data-from=&#x22;B&#x22; data-to=&#x22;D&#x22; data-style=&#x22;solid&#x22; data-arrow-start=&#x22;false&#x22; data-arrow-end=&#x22;true&#x22; points=&#x22;288.473,129.8 288.473,153.8 435.339,153.8 435.339,177.8&#x22; fill=&#x22;none&#x22; stroke=&#x22;var(--_line)&#x22; stroke-width=&#x22;1&#x22; marker-end=&#x22;url(#arrowhead)&#x22; />
<polyline class=&#x22;edge&#x22; data-from=&#x22;D&#x22; data-to=&#x22;E&#x22; data-style=&#x22;solid&#x22; data-arrow-start=&#x22;false&#x22; data-arrow-end=&#x22;true&#x22; points=&#x22;435.339,214.70000000000002 435.33899999999994,262.70000000000005&#x22; fill=&#x22;none&#x22; stroke=&#x22;var(--_line)&#x22; stroke-width=&#x22;1&#x22; marker-end=&#x22;url(#arrowhead)&#x22; />
<polyline class=&#x22;edge&#x22; data-from=&#x22;C&#x22; data-to=&#x22;F&#x22; data-style=&#x22;solid&#x22; data-arrow-start=&#x22;false&#x22; data-arrow-end=&#x22;true&#x22; points=&#x22;141.607,299.6 141.607,323.6 288.473,323.6 288.473,347.6&#x22; fill=&#x22;none&#x22; stroke=&#x22;var(--_line)&#x22; stroke-width=&#x22;1&#x22; marker-end=&#x22;url(#arrowhead)&#x22; />
<polyline class=&#x22;edge&#x22; data-from=&#x22;E&#x22; data-to=&#x22;F&#x22; data-style=&#x22;solid&#x22; data-arrow-start=&#x22;false&#x22; data-arrow-end=&#x22;true&#x22; points=&#x22;435.33899999999994,299.6 435.33899999999994,323.6 288.473,323.6 288.473,347.6&#x22; fill=&#x22;none&#x22; stroke=&#x22;var(--_line)&#x22; stroke-width=&#x22;1&#x22; marker-end=&#x22;url(#arrowhead)&#x22; />
<polyline class=&#x22;edge&#x22; data-from=&#x22;F&#x22; data-to=&#x22;G&#x22; data-style=&#x22;solid&#x22; data-arrow-start=&#x22;false&#x22; data-arrow-end=&#x22;true&#x22; data-label=&#x22;click a cell&#x22; points=&#x22;265.42633333333333,384.5 265.42633333333333,420.50000000000006 216.0775,420.50000000000006 216.0775,500.80000000000007&#x22; fill=&#x22;none&#x22; stroke=&#x22;var(--_line)&#x22; stroke-width=&#x22;1&#x22; marker-end=&#x22;url(#arrowhead)&#x22; />
<polyline class=&#x22;edge&#x22; data-from=&#x22;F&#x22; data-to=&#x22;H&#x22; data-style=&#x22;solid&#x22; data-arrow-start=&#x22;false&#x22; data-arrow-end=&#x22;true&#x22; data-label=&#x22;click an axis label&#x22; points=&#x22;311.5196666666667,384.5 311.5196666666667,420.50000000000006 360.8685,420.50000000000006 360.8685,500.80000000000007&#x22; fill=&#x22;none&#x22; stroke=&#x22;var(--_line)&#x22; stroke-width=&#x22;1&#x22; marker-end=&#x22;url(#arrowhead)&#x22; />
<g class=&#x22;edge-label&#x22; data-from=&#x22;F&#x22; data-to=&#x22;G&#x22; data-label=&#x22;click a cell&#x22;>
  <rect x=&#x22;182.5775&#x22; y=&#x22;427.50000000000006&#x22; width=&#x22;66.358&#x22; height=&#x22;30.3&#x22; rx=&#x22;2&#x22; ry=&#x22;2&#x22; fill=&#x22;var(--bg)&#x22; stroke=&#x22;var(--_inner-stroke)&#x22; stroke-width=&#x22;1&#x22; />
  <text x=&#x22;215.7565&#x22; y=&#x22;442.65000000000003&#x22; text-anchor=&#x22;middle&#x22; font-size=&#x22;11&#x22; font-weight=&#x22;400&#x22; fill=&#x22;var(--_text-sec)&#x22; dy=&#x22;3.8499999999999996&#x22;>click a cell</text>
</g>
<g class=&#x22;edge-label&#x22; data-from=&#x22;F&#x22; data-to=&#x22;H&#x22; data-label=&#x22;click an axis label&#x22;>
  <rect x=&#x22;310.3685&#x22; y=&#x22;427.50000000000006&#x22; width=&#x22;100.21600000000001&#x22; height=&#x22;30.3&#x22; rx=&#x22;2&#x22; ry=&#x22;2&#x22; fill=&#x22;var(--bg)&#x22; stroke=&#x22;var(--_inner-stroke)&#x22; stroke-width=&#x22;1&#x22; />
  <text x=&#x22;360.4765&#x22; y=&#x22;442.65000000000003&#x22; text-anchor=&#x22;middle&#x22; font-size=&#x22;11&#x22; font-weight=&#x22;400&#x22; fill=&#x22;var(--_text-sec)&#x22; dy=&#x22;3.8499999999999996&#x22;>click an axis label</text>
</g>
<g class=&#x22;node&#x22; data-id=&#x22;A&#x22; data-label=&#x22;aggregation input (AggregationLike)&#x22; data-shape=&#x22;rectangle&#x22;>
  <rect x=&#x22;162.276&#x22; y=&#x22;8&#x22; width=&#x22;252.39399999999998&#x22; height=&#x22;36.900000000000006&#x22; rx=&#x22;0&#x22; ry=&#x22;0&#x22; fill=&#x22;var(--_node-fill)&#x22; stroke=&#x22;var(--_node-stroke)&#x22; stroke-width=&#x22;0.75&#x22; />
  <text x=&#x22;288.473&#x22; y=&#x22;26.450000000000003&#x22; text-anchor=&#x22;middle&#x22; font-size=&#x22;13&#x22; font-weight=&#x22;500&#x22; fill=&#x22;var(--_text)&#x22; dy=&#x22;4.55&#x22;>aggregation input (AggregationLike)</text>
</g>
<g class=&#x22;node&#x22; data-id=&#x22;B&#x22; data-label=&#x22;buildHeatmap(aggregation, options)&#x22; data-shape=&#x22;rectangle&#x22;>
  <rect x=&#x22;164.86950000000004&#x22; y=&#x22;92.9&#x22; width=&#x22;247.2069999999999&#x22; height=&#x22;36.900000000000006&#x22; rx=&#x22;0&#x22; ry=&#x22;0&#x22; fill=&#x22;var(--_node-fill)&#x22; stroke=&#x22;var(--_node-stroke)&#x22; stroke-width=&#x22;0.75&#x22; />
  <text x=&#x22;288.473&#x22; y=&#x22;111.35000000000001&#x22; text-anchor=&#x22;middle&#x22; font-size=&#x22;13&#x22; font-weight=&#x22;500&#x22; fill=&#x22;var(--_text)&#x22; dy=&#x22;4.55&#x22;>buildHeatmap(aggregation, options)</text>
</g>
<g class=&#x22;node&#x22; data-id=&#x22;C&#x22; data-label=&#x22;xLabels / yLabels, capped and ranked&#x22; data-shape=&#x22;rectangle&#x22;>
  <rect x=&#x22;8&#x22; y=&#x22;262.70000000000005&#x22; width=&#x22;267.214&#x22; height=&#x22;36.900000000000006&#x22; rx=&#x22;0&#x22; ry=&#x22;0&#x22; fill=&#x22;var(--_node-fill)&#x22; stroke=&#x22;var(--_node-stroke)&#x22; stroke-width=&#x22;0.75&#x22; />
  <text x=&#x22;141.607&#x22; y=&#x22;281.15000000000003&#x22; text-anchor=&#x22;middle&#x22; font-size=&#x22;13&#x22; font-weight=&#x22;500&#x22; fill=&#x22;var(--_text)&#x22; dy=&#x22;4.55&#x22;>xLabels / yLabels, capped and ranked</text>
</g>
<g class=&#x22;node&#x22; data-id=&#x22;D&#x22; data-label=&#x22;cells, indexed by 'x y'&#x22; data-shape=&#x22;rectangle&#x22;>
  <rect x=&#x22;352.861&#x22; y=&#x22;177.8&#x22; width=&#x22;164.95600000000002&#x22; height=&#x22;36.900000000000006&#x22; rx=&#x22;0&#x22; ry=&#x22;0&#x22; fill=&#x22;var(--_node-fill)&#x22; stroke=&#x22;var(--_node-stroke)&#x22; stroke-width=&#x22;0.75&#x22; />
  <text x=&#x22;435.339&#x22; y=&#x22;196.25&#x22; text-anchor=&#x22;middle&#x22; font-size=&#x22;13&#x22; font-weight=&#x22;500&#x22; fill=&#x22;var(--_text)&#x22; dy=&#x22;4.55&#x22;>cells, indexed by &#39;x y&#39;</text>
</g>
<g class=&#x22;node&#x22; data-id=&#x22;E&#x22; data-label=&#x22;quantileScale(cells) — intensity per cell&#x22; data-shape=&#x22;rectangle&#x22;>
  <rect x=&#x22;303.21399999999994&#x22; y=&#x22;262.70000000000005&#x22; width=&#x22;264.25&#x22; height=&#x22;36.900000000000006&#x22; rx=&#x22;0&#x22; ry=&#x22;0&#x22; fill=&#x22;var(--_node-fill)&#x22; stroke=&#x22;var(--_node-stroke)&#x22; stroke-width=&#x22;0.75&#x22; />
  <text x=&#x22;435.33899999999994&#x22; y=&#x22;281.15000000000003&#x22; text-anchor=&#x22;middle&#x22; font-size=&#x22;13&#x22; font-weight=&#x22;500&#x22; fill=&#x22;var(--_text)&#x22; dy=&#x22;4.55&#x22;>quantileScale(cells) — intensity per cell</text>
</g>
<g class=&#x22;node&#x22; data-id=&#x22;F&#x22; data-label=&#x22;CSS grid render&#x22; data-shape=&#x22;rectangle&#x22;>
  <rect x=&#x22;219.333&#x22; y=&#x22;347.6&#x22; width=&#x22;138.28&#x22; height=&#x22;36.900000000000006&#x22; rx=&#x22;0&#x22; ry=&#x22;0&#x22; fill=&#x22;var(--_node-fill)&#x22; stroke=&#x22;var(--_node-stroke)&#x22; stroke-width=&#x22;0.75&#x22; />
  <text x=&#x22;288.473&#x22; y=&#x22;366.05&#x22; text-anchor=&#x22;middle&#x22; font-size=&#x22;13&#x22; font-weight=&#x22;500&#x22; fill=&#x22;var(--_text)&#x22; dy=&#x22;4.55&#x22;>CSS grid render</text>
</g>
<g class=&#x22;node&#x22; data-id=&#x22;G&#x22; data-label=&#x22;cellSelected&#x22; data-shape=&#x22;subroutine&#x22;>
  <rect x=&#x22;158.7935&#x22; y=&#x22;500.80000000000007&#x22; width=&#x22;114.568&#x22; height=&#x22;36.900000000000006&#x22; rx=&#x22;0&#x22; ry=&#x22;0&#x22; fill=&#x22;var(--_node-fill)&#x22; stroke=&#x22;var(--_node-stroke)&#x22; stroke-width=&#x22;0.75&#x22; />
  <line x1=&#x22;166.7935&#x22; y1=&#x22;500.80000000000007&#x22; x2=&#x22;166.7935&#x22; y2=&#x22;537.7&#x22; stroke=&#x22;var(--_node-stroke)&#x22; stroke-width=&#x22;0.75&#x22; />
  <line x1=&#x22;265.3615&#x22; y1=&#x22;500.80000000000007&#x22; x2=&#x22;265.3615&#x22; y2=&#x22;537.7&#x22; stroke=&#x22;var(--_node-stroke)&#x22; stroke-width=&#x22;0.75&#x22; />
  <text x=&#x22;216.0775&#x22; y=&#x22;519.2500000000001&#x22; text-anchor=&#x22;middle&#x22; font-size=&#x22;13&#x22; font-weight=&#x22;500&#x22; fill=&#x22;var(--_text)&#x22; dy=&#x22;4.55&#x22;>cellSelected</text>
</g>
<g class=&#x22;node&#x22; data-id=&#x22;H&#x22; data-label=&#x22;axisSelected&#x22; data-shape=&#x22;subroutine&#x22;>
  <rect x=&#x22;301.3615&#x22; y=&#x22;500.80000000000007&#x22; width=&#x22;119.01400000000001&#x22; height=&#x22;36.900000000000006&#x22; rx=&#x22;0&#x22; ry=&#x22;0&#x22; fill=&#x22;var(--_node-fill)&#x22; stroke=&#x22;var(--_node-stroke)&#x22; stroke-width=&#x22;0.75&#x22; />
  <line x1=&#x22;309.3615&#x22; y1=&#x22;500.80000000000007&#x22; x2=&#x22;309.3615&#x22; y2=&#x22;537.7&#x22; stroke=&#x22;var(--_node-stroke)&#x22; stroke-width=&#x22;0.75&#x22; />
  <line x1=&#x22;412.3755&#x22; y1=&#x22;500.80000000000007&#x22; x2=&#x22;412.3755&#x22; y2=&#x22;537.7&#x22; stroke=&#x22;var(--_node-stroke)&#x22; stroke-width=&#x22;0.75&#x22; />
  <text x=&#x22;360.8685&#x22; y=&#x22;519.2500000000001&#x22; text-anchor=&#x22;middle&#x22; font-size=&#x22;13&#x22; font-weight=&#x22;500&#x22; fill=&#x22;var(--_text)&#x22; dy=&#x22;4.55&#x22;>axisSelected</text>
</g>
</svg>"
  chart="flowchart TD
    A[&#x22;aggregation input (AggregationLike)&#x22;] --> B[&#x22;buildHeatmap(aggregation, options)&#x22;]
    B --> C[&#x22;xLabels / yLabels, capped and ranked&#x22;]
    B --> D[&#x22;cells, indexed by 'x y'&#x22;]
    D --> E[&#x22;quantileScale(cells) — intensity per cell&#x22;]
    C --> F[&#x22;CSS grid render&#x22;]
    E --> F
    F -- &#x22;click a cell&#x22; --> G[[&#x22;cellSelected&#x22;]]
    F -- &#x22;click an axis label&#x22; --> H[[&#x22;axisSelected&#x22;]]"
/>

\`AggregationLike\` is a **structural** type, not an import of \`@sinequa/atomic\`'s \`Aggregation\` — a real
\`Aggregation\` is assignable to it with no cast, so nothing here depends on that package. The same pattern
recurs across every component in this section: a pure, dependency-free data module (\`buildHeatmap\`,
\`toSeries\`, \`buildTimeline\`, \`buildTagCloud\`) does the parsing, and the component only renders.

Colour comes from a **primitive** galactik token (\`--blue-500\`), resolved once after the first render — reading
it any earlier returns nothing useful, since \`getComputedStyle\` has nothing to compute against before styles
apply. A primitive token is invariant across themes, which is why the ramp keeps its identity when the page
flips to dark mode, unlike the semantic tokens (axis text, grid lines) the Chart.js-based charts use instead.

## Recipes [#recipes]

### Filtering from an axis label [#filtering-from-an-axis-label]

\`(axisSelected)\` reports the value **behind** the label, not the label text — under the \`"cross"\` encoding the
two differ, so always read \`.value\` when building a filter, never \`.label\`.

<CodeSample id="heatmap-filter-axis" title="Turn an axis click into a filter">
  <Lang value="angular">
    \`\`\`ts title="heatmap-facet.component.ts"
    import { Component, inject, signal } from "@angular/core";
    import { HeatmapComponent, QueryParamsStore } from "@sinequa/atomic-angular";
    import type { AggregationLike, HeatmapAxisSelection } from "@sinequa/atomic-angular";
    import type { LegacyFilter } from "@sinequa/atomic";

    @Component({
      selector: "heatmap-facet",
      imports: [HeatmapComponent],
      template: \`
        <div class="h-80">
          <Heatmap [aggregation]="data()" [encoding]="{ kind: 'cross' }" (axisSelected)="onAxis($event)" />
        </div>
      \`,
    })
    export class HeatmapFacetComponent {
      private readonly queryParams = inject(QueryParamsStore);
      readonly data = signal<AggregationLike | undefined>(undefined);

      protected onAxis(selection: HeatmapAxisSelection) {
        const field = selection.axis === "x" ? "docformat" : "sourcestr4";
        const legacyFilter: LegacyFilter = { field, operator: "eq", values: [selection.value] };
        this.queryParams.updateFilter(legacyFilter);
      }
    }
    \`\`\`
  </Lang>
</CodeSample>

## Options [#options]

<TypeTable
  type="{
  aggregation: { type: &#x22;AggregationLike | undefined&#x22;, description: &#x22;The two-dimensional aggregation to render.&#x22; },
  encoding: {
    type: '{ kind: &#x22;separator&#x22;, separator?: string } | { kind: &#x22;cooccurrence&#x22; } | { kind: &#x22;cross&#x22; }',
    default: '{ kind: &#x22;separator&#x22;, separator: &#x22;$@$&#x22; }',
    description: &#x22;How the two axes are packed into each item's value — must match the server-side configuration.&#x22;,
  },
  maxX: { type: &#x22;number&#x22;, default: &#x22;20&#x22;, description: &#x22;Columns kept, ranked by total weight.&#x22; },
  maxY: { type: &#x22;number&#x22;, default: &#x22;20&#x22;, description: &#x22;Rows kept, ranked by total weight.&#x22; },
  emptyLabel: { type: &#x22;string&#x22;, default: '&#x22;No data&#x22;', description: &#x22;Shown when the aggregation resolves to no cells.&#x22; },
  class: { type: &#x22;string&#x22;, default: '&#x22;&#x22;', description: &#x22;Extra classes on the host.&#x22; },
}"
/>

## Pitfalls [#pitfalls]

<Accordions>
  <Accordion title="The grid renders empty, or every cell looks the same faint grey">
    Check \`encoding\` against how the aggregation was actually configured on the server first — a \`"separator"\`
    aggregation parsed with \`{ kind: "cross" }\` produces no valid cells, and \`<Heatmap>\` has no way to detect the
    mismatch on its own. A faint, uniform grey grid with no data-colored cells is the same symptom as a missing
    aggregation: nothing parsed.
  </Accordion>

  <Accordion title="I need thousands of cells and the grid becomes the performance bottleneck">
    Expected — \`<Heatmap>\` is capped at 20×20 by default and is not meant to grow into the thousands: the DOM node
    count is what buys its accessibility (real buttons, screen-reader support, text selection), and that stops
    scaling long before a canvas would. Reach for
    [\`<AggregationHeatmap>\`](/atomic-angular/dataviz/aggregation-heatmap) instead — same inputs, same output payloads, an import
    change — and accept the accessibility trade-off it documents.
  </Accordion>

  <Accordion title="Filtering on the axis label's text matches nothing">
    Only under the \`"cross"\` encoding, where the displayed label (\`item.display\`) and the filterable value (a
    fielded expression) are different strings — filtering on the label sends a value the server never indexed.
    \`(axisSelected)\`'s \`.value\` field is already resolved to the right one for whichever encoding is in effect; use
    it instead of reading the label back out of the DOM or the event source.
  </Accordion>
</Accordions>

## What's next [#whats-next]

<Cards>
  <Card title="Tag Cloud" href="/atomic-angular/dataviz/tag-cloud">
    A one-dimensional aggregation as a wrapping list of tags — the lightweight option.
  </Card>

  <Card title="Aggregation Heatmap" href="/atomic-angular/dataviz/aggregation-heatmap">
    The canvas sibling, for a matrix too large for the DOM.
  </Card>
</Cards>
`,a={contents:[{heading:void 0,content:"A two-dimensional distribution — documents by source **and** by format, say — needs more than a list: a\nheatmap shows both axes at once, with colour standing in for count. `<Heatmap>` renders it as a CSS grid,\nwhich is what lets every cell and every axis label be a real, clickable, keyboard-reachable `<button>`."},{heading:void 0,content:'Sinequa encodes a two-dimensional aggregation\'s two axes inside each item\'s single `value` field, one of three\nways depending on how the aggregation was configured on the server: `"separator"` (both values joined by a\ndelimiter), `"cooccurrence"` (a nested structure) or `"cross"` (a fielded expression, where the filterable\nvalue differs from the displayed label). `<Heatmap>`\'s `encoding` input tells it which one to parse.'},{heading:`minimal-example`,content:'The host needs a resolved height (`class="h-80"` above) for the same reason every chart in this section does:\nthe grid fills its container, and a container with no height renders nothing to see.'},{heading:`how-it-works`,content:"`<Heatmap>` never fetches and never transforms the aggregation itself — `buildHeatmap()`, a pure function, does\nboth jobs: it parses `encoding`, ranks and caps both axes at `maxX`/`maxY`, and returns an indexed grid the\ntemplate renders directly."},{heading:`how-it-works`,content:"`AggregationLike` is a **structural** type, not an import of `@sinequa/atomic`'s `Aggregation` — a real\n`Aggregation` is assignable to it with no cast, so nothing here depends on that package. The same pattern\nrecurs across every component in this section: a pure, dependency-free data module (`buildHeatmap`,\n`toSeries`, `buildTimeline`, `buildTagCloud`) does the parsing, and the component only renders."},{heading:`how-it-works`,content:"Colour comes from a **primitive** galactik token (`--blue-500`), resolved once after the first render — reading\nit any earlier returns nothing useful, since `getComputedStyle` has nothing to compute against before styles\napply. A primitive token is invariant across themes, which is why the ramp keeps its identity when the page\nflips to dark mode, unlike the semantic tokens (axis text, grid lines) the Chart.js-based charts use instead."},{heading:`filtering-from-an-axis-label`,content:'`(axisSelected)` reports the value **behind** the label, not the label text — under the `"cross"` encoding the\ntwo differ, so always read `.value` when building a filter, never `.label`.'},{heading:`options`,content:`<TypeTable
  type="{
  aggregation: { type: &#x22;AggregationLike | undefined&#x22;, description: &#x22;The two-dimensional aggregation to render.&#x22; },
  encoding: {
    type: '{ kind: &#x22;separator&#x22;, separator?: string } | { kind: &#x22;cooccurrence&#x22; } | { kind: &#x22;cross&#x22; }',
    default: '{ kind: &#x22;separator&#x22;, separator: &#x22;$@$&#x22; }',
    description: &#x22;How the two axes are packed into each item's value — must match the server-side configuration.&#x22;,
  },
  maxX: { type: &#x22;number&#x22;, default: &#x22;20&#x22;, description: &#x22;Columns kept, ranked by total weight.&#x22; },
  maxY: { type: &#x22;number&#x22;, default: &#x22;20&#x22;, description: &#x22;Rows kept, ranked by total weight.&#x22; },
  emptyLabel: { type: &#x22;string&#x22;, default: '&#x22;No data&#x22;', description: &#x22;Shown when the aggregation resolves to no cells.&#x22; },
  class: { type: &#x22;string&#x22;, default: '&#x22;&#x22;', description: &#x22;Extra classes on the host.&#x22; },
}"
/>`},{heading:`pitfalls`,content:'Check `encoding` against how the aggregation was actually configured on the server first — a `"separator"`\naggregation parsed with `{ kind: "cross" }` produces no valid cells, and `<Heatmap>` has no way to detect the\nmismatch on its own. A faint, uniform grey grid with no data-colored cells is the same symptom as a missing\naggregation: nothing parsed.'},{heading:`pitfalls`,content:`Expected — \`<Heatmap>\` is capped at 20×20 by default and is not meant to grow into the thousands: the DOM node
count is what buys its accessibility (real buttons, screen-reader support, text selection), and that stops
scaling long before a canvas would. Reach for
\`<AggregationHeatmap>\` instead — same inputs, same output payloads, an import
change — and accept the accessibility trade-off it documents.`},{heading:`pitfalls`,content:'Only under the `"cross"` encoding, where the displayed label (`item.display`) and the filterable value (a\nfielded expression) are different strings — filtering on the label sends a value the server never indexed.\n`(axisSelected)`\'s `.value` field is already resolved to the right one for whichever encoding is in effect; use\nit instead of reading the label back out of the DOM or the event source.'},{heading:`whats-next`,content:`A one-dimensional aggregation as a wrapping list of tags — the lightweight option.`},{heading:`whats-next`,content:`The canvas sibling, for a matrix too large for the DOM.`}],headings:[{id:`minimal-example`,content:`Minimal example`},{id:`how-it-works`,content:`How it works`},{id:`recipes`,content:`Recipes`},{id:`filtering-from-an-axis-label`,content:`Filtering from an axis label`},{id:`options`,content:`Options`},{id:`pitfalls`,content:`Pitfalls`},{id:`whats-next`,content:`What's next`}]},o=[{depth:2,url:`#minimal-example`,title:(0,n.jsx)(n.Fragment,{children:`Minimal example`})},{depth:2,url:`#how-it-works`,title:(0,n.jsx)(n.Fragment,{children:`How it works`})},{depth:2,url:`#recipes`,title:(0,n.jsx)(n.Fragment,{children:`Recipes`})},{depth:3,url:`#filtering-from-an-axis-label`,title:(0,n.jsx)(n.Fragment,{children:`Filtering from an axis label`})},{depth:2,url:`#options`,title:(0,n.jsx)(n.Fragment,{children:`Options`})},{depth:2,url:`#pitfalls`,title:(0,n.jsx)(n.Fragment,{children:`Pitfalls`})},{depth:2,url:`#whats-next`,title:(0,n.jsx)(n.Fragment,{children:`What's next`})}];function s(e){let t={a:`a`,code:`code`,h2:`h2`,h3:`h3`,p:`p`,pre:`pre`,span:`span`,strong:`strong`,...e.components},{Accordion:r,Accordions:i,Callout:a,Card:o,Cards:s,CodeSample:c,Lang:u,Mermaid:d,TypeTable:f}=t;return r||l(`Accordion`,!0),i||l(`Accordions`,!0),a||l(`Callout`,!0),o||l(`Card`,!0),s||l(`Cards`,!0),c||l(`CodeSample`,!0),u||l(`Lang`,!0),d||l(`Mermaid`,!0),f||l(`TypeTable`,!0),(0,n.jsxs)(n.Fragment,{children:[(0,n.jsxs)(t.p,{children:[`A two-dimensional distribution — documents by source `,(0,n.jsx)(t.strong,{children:`and`}),` by format, say — needs more than a list: a
heatmap shows both axes at once, with colour standing in for count. `,(0,n.jsx)(t.code,{children:`<Heatmap>`}),` renders it as a CSS grid,
which is what lets every cell and every axis label be a real, clickable, keyboard-reachable `,(0,n.jsx)(t.code,{children:`<button>`}),`.`]}),`
`,(0,n.jsx)(a,{title:`Concept — cross-distribution encoding`,children:(0,n.jsxs)(t.p,{children:[`Sinequa encodes a two-dimensional aggregation's two axes inside each item's single `,(0,n.jsx)(t.code,{children:`value`}),` field, one of three
ways depending on how the aggregation was configured on the server: `,(0,n.jsx)(t.code,{children:`"separator"`}),` (both values joined by a
delimiter), `,(0,n.jsx)(t.code,{children:`"cooccurrence"`}),` (a nested structure) or `,(0,n.jsx)(t.code,{children:`"cross"`}),` (a fielded expression, where the filterable
value differs from the displayed label). `,(0,n.jsx)(t.code,{children:`<Heatmap>`}),`'s `,(0,n.jsx)(t.code,{children:`encoding`}),` input tells it which one to parse.`]})}),`
`,(0,n.jsx)(t.h2,{id:`minimal-example`,children:`Minimal example`}),`
`,(0,n.jsx)(c,{id:`heatmap-basic`,title:`Sources by format`,children:(0,n.jsx)(u,{value:`angular`,children:(0,n.jsx)(n.Fragment,{children:(0,n.jsx)(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-light":`#24292e`,"--shiki-dark":`#e1e4e8`,"--shiki-light-bg":`#fff`,"--shiki-dark-bg":`#24292e`},tabIndex:`0`,title:`sample.component.ts`,icon:`<svg viewBox="0 0 24 24"><path d="M1.125 0C.502 0 0 .502 0 1.125v21.75C0 23.498.502 24 1.125 24h21.75c.623 0 1.125-.502 1.125-1.125V1.125C24 .502 23.498 0 22.875 0zm17.363 9.75c.612 0 1.154.037 1.627.111a6.38 6.38 0 0 1 1.306.34v2.458a3.95 3.95 0 0 0-.643-.361 5.093 5.093 0 0 0-.717-.26 5.453 5.453 0 0 0-1.426-.2c-.3 0-.573.028-.819.086a2.1 2.1 0 0 0-.623.242c-.17.104-.3.229-.393.374a.888.888 0 0 0-.14.49c0 .196.053.373.156.529.104.156.252.304.443.444s.423.276.696.41c.273.135.582.274.926.416.47.197.892.407 1.266.628.374.222.695.473.963.753.268.279.472.598.614.957.142.359.214.776.214 1.253 0 .657-.125 1.21-.373 1.656a3.033 3.033 0 0 1-1.012 1.085 4.38 4.38 0 0 1-1.487.596c-.566.12-1.163.18-1.79.18a9.916 9.916 0 0 1-1.84-.164 5.544 5.544 0 0 1-1.512-.493v-2.63a5.033 5.033 0 0 0 3.237 1.2c.333 0 .624-.03.872-.09.249-.06.456-.144.623-.25.166-.108.29-.234.373-.38a1.023 1.023 0 0 0-.074-1.089 2.12 2.12 0 0 0-.537-.5 5.597 5.597 0 0 0-.807-.444 27.72 27.72 0 0 0-1.007-.436c-.918-.383-1.602-.852-2.053-1.405-.45-.553-.676-1.222-.676-2.005 0-.614.123-1.141.369-1.582.246-.441.58-.804 1.004-1.089a4.494 4.494 0 0 1 1.47-.629 7.536 7.536 0 0 1 1.77-.201zm-15.113.188h9.563v2.166H9.506v9.646H6.789v-9.646H3.375z" fill="currentColor" /></svg>`,children:(0,n.jsxs)(t.code,{children:[(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`import`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` { Component, signal } `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`from`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:` "@angular/core"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`;`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`import`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` { HeatmapComponent } `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`from`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:` "@sinequa/atomic-angular"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`;`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`import`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:` type`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` { AggregationLike, HeatmapAxisSelection, HeatmapCellSelection } `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`from`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:` "@sinequa/atomic-angular"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`;`})]}),`
`,(0,n.jsx)(t.span,{className:`line`}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`@`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:`Component`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`({`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`  selector: `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`"sample-component"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`,`})]}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`  imports: [HeatmapComponent],`})}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`  template: `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:"`"})]}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`    <div class="h-80">`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`      <Heatmap`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`        [aggregation]="sourcesByFormat()"`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`        (cellSelected)="onCell($event)"`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`        (axisSelected)="onAxis($event)"`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`      />`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`    </div>`})}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:"  `"}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`,`})]}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`})`})}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`export`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:` class`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:` SampleComponent`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` {`})]}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#6A737D`,"--shiki-dark":`#6A737D`},children:`  // Fed from AggregationsStore, QueryService.search() or fetchQuery() — the component only reads it.`})}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`  readonly`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#E36209`,"--shiki-dark":`#FFAB70`},children:` sourcesByFormat`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:` =`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:` signal`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`<`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:`AggregationLike`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:` |`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#005CC5`,"--shiki-dark":`#79B8FF`},children:` undefined`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`>(`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#005CC5`,"--shiki-dark":`#79B8FF`},children:`undefined`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`);`})]}),`
`,(0,n.jsx)(t.span,{className:`line`}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`  protected`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:` onCell`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`(`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#E36209`,"--shiki-dark":`#FFAB70`},children:`selection`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`:`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:` HeatmapCellSelection`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`) {`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`    console.`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:`log`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`(`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:"`${"}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`selection`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`.`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`x`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:"} / ${"}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`selection`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`.`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`y`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:"}: ${"}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`selection`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`.`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`count`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:"}`"}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`);`})]}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`  }`})}),`
`,(0,n.jsx)(t.span,{className:`line`}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`  protected`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:` onAxis`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`(`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#E36209`,"--shiki-dark":`#FFAB70`},children:`selection`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`:`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:` HeatmapAxisSelection`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`) {`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`    console.`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:`log`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`(`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:"`Filter the whole ${"}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`selection`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`.`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`axis`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:"} axis on`"}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`, selection.value);`})]}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`  }`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`}`})})]})})})})}),`
`,(0,n.jsxs)(t.p,{children:[`The host needs a resolved height (`,(0,n.jsx)(t.code,{children:`class="h-80"`}),` above) for the same reason every chart in this section does:
the grid fills its container, and a container with no height renders nothing to see.`]}),`
`,(0,n.jsx)(t.h2,{id:`how-it-works`,children:`How it works`}),`
`,(0,n.jsxs)(t.p,{children:[(0,n.jsx)(t.code,{children:`<Heatmap>`}),` never fetches and never transforms the aggregation itself — `,(0,n.jsx)(t.code,{children:`buildHeatmap()`}),`, a pure function, does
both jobs: it parses `,(0,n.jsx)(t.code,{children:`encoding`}),`, ranks and caps both axes at `,(0,n.jsx)(t.code,{children:`maxX`}),`/`,(0,n.jsx)(t.code,{children:`maxY`}),`, and returns an indexed grid the
template renders directly.`]}),`
`,(0,n.jsx)(d,{svg:`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 575.4639999999999 548.8000000000001" width="575.4639999999999" height="548.8000000000001" style="--bg:var(--color-fd-card);--fg:var(--color-fd-foreground);--line:var(--color-fd-muted-foreground);--accent:var(--color-fd-primary);--muted:var(--color-fd-muted-foreground);--surface:var(--color-fd-secondary);--border:color-mix(in oklab, var(--color-fd-muted-foreground) 70%, var(--color-fd-border))">
<style>
  
  text { font-family: inherit; }
  svg {
    /* Derived from --bg and --fg (overridable via --line, --accent, etc.) */
    --_text:          var(--fg);
    --_text-sec:      var(--muted, color-mix(in srgb, var(--fg) 60%, var(--bg)));
    --_text-muted:    var(--muted, color-mix(in srgb, var(--fg) 40%, var(--bg)));
    --_text-faint:    color-mix(in srgb, var(--fg) 25%, var(--bg));
    --_line:          var(--line, color-mix(in srgb, var(--fg) 50%, var(--bg)));
    --_arrow:         var(--accent, color-mix(in srgb, var(--fg) 85%, var(--bg)));
    --_node-fill:     var(--surface, color-mix(in srgb, var(--fg) 3%, var(--bg)));
    --_node-stroke:   var(--border, color-mix(in srgb, var(--fg) 20%, var(--bg)));
    --_group-fill:    var(--bg);
    --_group-hdr:     color-mix(in srgb, var(--fg) 5%, var(--bg));
    --_inner-stroke:  color-mix(in srgb, var(--fg) 12%, var(--bg));
    --_key-badge:     color-mix(in srgb, var(--fg) 10%, var(--bg));
  }
</style>
<defs>
  <marker id="arrowhead" markerWidth="8" markerHeight="5" refX="7" refY="2.5" orient="auto">
    <polygon points="0 0, 8 2.5, 0 5" fill="var(--_arrow)" stroke="var(--_arrow)" stroke-width="0.75" stroke-linejoin="round" />
  </marker>
  <marker id="arrowhead-start" markerWidth="8" markerHeight="5" refX="1" refY="2.5" orient="auto-start-reverse">
    <polygon points="8 0, 0 2.5, 8 5" fill="var(--_arrow)" stroke="var(--_arrow)" stroke-width="0.75" stroke-linejoin="round" />
  </marker>
</defs>
<polyline class="edge" data-from="A" data-to="B" data-style="solid" data-arrow-start="false" data-arrow-end="true" points="288.473,44.900000000000006 288.473,92.9" fill="none" stroke="var(--_line)" stroke-width="1" marker-end="url(#arrowhead)" />
<polyline class="edge" data-from="B" data-to="C" data-style="solid" data-arrow-start="false" data-arrow-end="true" points="288.473,129.8 288.473,153.8 141.607,153.8 141.607,262.70000000000005" fill="none" stroke="var(--_line)" stroke-width="1" marker-end="url(#arrowhead)" />
<polyline class="edge" data-from="B" data-to="D" data-style="solid" data-arrow-start="false" data-arrow-end="true" points="288.473,129.8 288.473,153.8 435.339,153.8 435.339,177.8" fill="none" stroke="var(--_line)" stroke-width="1" marker-end="url(#arrowhead)" />
<polyline class="edge" data-from="D" data-to="E" data-style="solid" data-arrow-start="false" data-arrow-end="true" points="435.339,214.70000000000002 435.33899999999994,262.70000000000005" fill="none" stroke="var(--_line)" stroke-width="1" marker-end="url(#arrowhead)" />
<polyline class="edge" data-from="C" data-to="F" data-style="solid" data-arrow-start="false" data-arrow-end="true" points="141.607,299.6 141.607,323.6 288.473,323.6 288.473,347.6" fill="none" stroke="var(--_line)" stroke-width="1" marker-end="url(#arrowhead)" />
<polyline class="edge" data-from="E" data-to="F" data-style="solid" data-arrow-start="false" data-arrow-end="true" points="435.33899999999994,299.6 435.33899999999994,323.6 288.473,323.6 288.473,347.6" fill="none" stroke="var(--_line)" stroke-width="1" marker-end="url(#arrowhead)" />
<polyline class="edge" data-from="F" data-to="G" data-style="solid" data-arrow-start="false" data-arrow-end="true" data-label="click a cell" points="265.42633333333333,384.5 265.42633333333333,420.50000000000006 216.0775,420.50000000000006 216.0775,500.80000000000007" fill="none" stroke="var(--_line)" stroke-width="1" marker-end="url(#arrowhead)" />
<polyline class="edge" data-from="F" data-to="H" data-style="solid" data-arrow-start="false" data-arrow-end="true" data-label="click an axis label" points="311.5196666666667,384.5 311.5196666666667,420.50000000000006 360.8685,420.50000000000006 360.8685,500.80000000000007" fill="none" stroke="var(--_line)" stroke-width="1" marker-end="url(#arrowhead)" />
<g class="edge-label" data-from="F" data-to="G" data-label="click a cell">
  <rect x="182.5775" y="427.50000000000006" width="66.358" height="30.3" rx="2" ry="2" fill="var(--bg)" stroke="var(--_inner-stroke)" stroke-width="1" />
  <text x="215.7565" y="442.65000000000003" text-anchor="middle" font-size="11" font-weight="400" fill="var(--_text-sec)" dy="3.8499999999999996">click a cell</text>
</g>
<g class="edge-label" data-from="F" data-to="H" data-label="click an axis label">
  <rect x="310.3685" y="427.50000000000006" width="100.21600000000001" height="30.3" rx="2" ry="2" fill="var(--bg)" stroke="var(--_inner-stroke)" stroke-width="1" />
  <text x="360.4765" y="442.65000000000003" text-anchor="middle" font-size="11" font-weight="400" fill="var(--_text-sec)" dy="3.8499999999999996">click an axis label</text>
</g>
<g class="node" data-id="A" data-label="aggregation input (AggregationLike)" data-shape="rectangle">
  <rect x="162.276" y="8" width="252.39399999999998" height="36.900000000000006" rx="0" ry="0" fill="var(--_node-fill)" stroke="var(--_node-stroke)" stroke-width="0.75" />
  <text x="288.473" y="26.450000000000003" text-anchor="middle" font-size="13" font-weight="500" fill="var(--_text)" dy="4.55">aggregation input (AggregationLike)</text>
</g>
<g class="node" data-id="B" data-label="buildHeatmap(aggregation, options)" data-shape="rectangle">
  <rect x="164.86950000000004" y="92.9" width="247.2069999999999" height="36.900000000000006" rx="0" ry="0" fill="var(--_node-fill)" stroke="var(--_node-stroke)" stroke-width="0.75" />
  <text x="288.473" y="111.35000000000001" text-anchor="middle" font-size="13" font-weight="500" fill="var(--_text)" dy="4.55">buildHeatmap(aggregation, options)</text>
</g>
<g class="node" data-id="C" data-label="xLabels / yLabels, capped and ranked" data-shape="rectangle">
  <rect x="8" y="262.70000000000005" width="267.214" height="36.900000000000006" rx="0" ry="0" fill="var(--_node-fill)" stroke="var(--_node-stroke)" stroke-width="0.75" />
  <text x="141.607" y="281.15000000000003" text-anchor="middle" font-size="13" font-weight="500" fill="var(--_text)" dy="4.55">xLabels / yLabels, capped and ranked</text>
</g>
<g class="node" data-id="D" data-label="cells, indexed by 'x y'" data-shape="rectangle">
  <rect x="352.861" y="177.8" width="164.95600000000002" height="36.900000000000006" rx="0" ry="0" fill="var(--_node-fill)" stroke="var(--_node-stroke)" stroke-width="0.75" />
  <text x="435.339" y="196.25" text-anchor="middle" font-size="13" font-weight="500" fill="var(--_text)" dy="4.55">cells, indexed by &#39;x y&#39;</text>
</g>
<g class="node" data-id="E" data-label="quantileScale(cells) — intensity per cell" data-shape="rectangle">
  <rect x="303.21399999999994" y="262.70000000000005" width="264.25" height="36.900000000000006" rx="0" ry="0" fill="var(--_node-fill)" stroke="var(--_node-stroke)" stroke-width="0.75" />
  <text x="435.33899999999994" y="281.15000000000003" text-anchor="middle" font-size="13" font-weight="500" fill="var(--_text)" dy="4.55">quantileScale(cells) — intensity per cell</text>
</g>
<g class="node" data-id="F" data-label="CSS grid render" data-shape="rectangle">
  <rect x="219.333" y="347.6" width="138.28" height="36.900000000000006" rx="0" ry="0" fill="var(--_node-fill)" stroke="var(--_node-stroke)" stroke-width="0.75" />
  <text x="288.473" y="366.05" text-anchor="middle" font-size="13" font-weight="500" fill="var(--_text)" dy="4.55">CSS grid render</text>
</g>
<g class="node" data-id="G" data-label="cellSelected" data-shape="subroutine">
  <rect x="158.7935" y="500.80000000000007" width="114.568" height="36.900000000000006" rx="0" ry="0" fill="var(--_node-fill)" stroke="var(--_node-stroke)" stroke-width="0.75" />
  <line x1="166.7935" y1="500.80000000000007" x2="166.7935" y2="537.7" stroke="var(--_node-stroke)" stroke-width="0.75" />
  <line x1="265.3615" y1="500.80000000000007" x2="265.3615" y2="537.7" stroke="var(--_node-stroke)" stroke-width="0.75" />
  <text x="216.0775" y="519.2500000000001" text-anchor="middle" font-size="13" font-weight="500" fill="var(--_text)" dy="4.55">cellSelected</text>
</g>
<g class="node" data-id="H" data-label="axisSelected" data-shape="subroutine">
  <rect x="301.3615" y="500.80000000000007" width="119.01400000000001" height="36.900000000000006" rx="0" ry="0" fill="var(--_node-fill)" stroke="var(--_node-stroke)" stroke-width="0.75" />
  <line x1="309.3615" y1="500.80000000000007" x2="309.3615" y2="537.7" stroke="var(--_node-stroke)" stroke-width="0.75" />
  <line x1="412.3755" y1="500.80000000000007" x2="412.3755" y2="537.7" stroke="var(--_node-stroke)" stroke-width="0.75" />
  <text x="360.8685" y="519.2500000000001" text-anchor="middle" font-size="13" font-weight="500" fill="var(--_text)" dy="4.55">axisSelected</text>
</g>
</svg>`,chart:`flowchart TD
    A["aggregation input (AggregationLike)"] --> B["buildHeatmap(aggregation, options)"]
    B --> C["xLabels / yLabels, capped and ranked"]
    B --> D["cells, indexed by 'x y'"]
    D --> E["quantileScale(cells) — intensity per cell"]
    C --> F["CSS grid render"]
    E --> F
    F -- "click a cell" --> G[["cellSelected"]]
    F -- "click an axis label" --> H[["axisSelected"]]`}),`
`,(0,n.jsxs)(t.p,{children:[(0,n.jsx)(t.code,{children:`AggregationLike`}),` is a `,(0,n.jsx)(t.strong,{children:`structural`}),` type, not an import of `,(0,n.jsx)(t.code,{children:`@sinequa/atomic`}),`'s `,(0,n.jsx)(t.code,{children:`Aggregation`}),` — a real
`,(0,n.jsx)(t.code,{children:`Aggregation`}),` is assignable to it with no cast, so nothing here depends on that package. The same pattern
recurs across every component in this section: a pure, dependency-free data module (`,(0,n.jsx)(t.code,{children:`buildHeatmap`}),`,
`,(0,n.jsx)(t.code,{children:`toSeries`}),`, `,(0,n.jsx)(t.code,{children:`buildTimeline`}),`, `,(0,n.jsx)(t.code,{children:`buildTagCloud`}),`) does the parsing, and the component only renders.`]}),`
`,(0,n.jsxs)(t.p,{children:[`Colour comes from a `,(0,n.jsx)(t.strong,{children:`primitive`}),` galactik token (`,(0,n.jsx)(t.code,{children:`--blue-500`}),`), resolved once after the first render — reading
it any earlier returns nothing useful, since `,(0,n.jsx)(t.code,{children:`getComputedStyle`}),` has nothing to compute against before styles
apply. A primitive token is invariant across themes, which is why the ramp keeps its identity when the page
flips to dark mode, unlike the semantic tokens (axis text, grid lines) the Chart.js-based charts use instead.`]}),`
`,(0,n.jsx)(t.h2,{id:`recipes`,children:`Recipes`}),`
`,(0,n.jsx)(t.h3,{id:`filtering-from-an-axis-label`,children:`Filtering from an axis label`}),`
`,(0,n.jsxs)(t.p,{children:[(0,n.jsx)(t.code,{children:`(axisSelected)`}),` reports the value `,(0,n.jsx)(t.strong,{children:`behind`}),` the label, not the label text — under the `,(0,n.jsx)(t.code,{children:`"cross"`}),` encoding the
two differ, so always read `,(0,n.jsx)(t.code,{children:`.value`}),` when building a filter, never `,(0,n.jsx)(t.code,{children:`.label`}),`.`]}),`
`,(0,n.jsx)(c,{id:`heatmap-filter-axis`,title:`Turn an axis click into a filter`,children:(0,n.jsx)(u,{value:`angular`,children:(0,n.jsx)(n.Fragment,{children:(0,n.jsx)(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-light":`#24292e`,"--shiki-dark":`#e1e4e8`,"--shiki-light-bg":`#fff`,"--shiki-dark-bg":`#24292e`},tabIndex:`0`,title:`heatmap-facet.component.ts`,icon:`<svg viewBox="0 0 24 24"><path d="M1.125 0C.502 0 0 .502 0 1.125v21.75C0 23.498.502 24 1.125 24h21.75c.623 0 1.125-.502 1.125-1.125V1.125C24 .502 23.498 0 22.875 0zm17.363 9.75c.612 0 1.154.037 1.627.111a6.38 6.38 0 0 1 1.306.34v2.458a3.95 3.95 0 0 0-.643-.361 5.093 5.093 0 0 0-.717-.26 5.453 5.453 0 0 0-1.426-.2c-.3 0-.573.028-.819.086a2.1 2.1 0 0 0-.623.242c-.17.104-.3.229-.393.374a.888.888 0 0 0-.14.49c0 .196.053.373.156.529.104.156.252.304.443.444s.423.276.696.41c.273.135.582.274.926.416.47.197.892.407 1.266.628.374.222.695.473.963.753.268.279.472.598.614.957.142.359.214.776.214 1.253 0 .657-.125 1.21-.373 1.656a3.033 3.033 0 0 1-1.012 1.085 4.38 4.38 0 0 1-1.487.596c-.566.12-1.163.18-1.79.18a9.916 9.916 0 0 1-1.84-.164 5.544 5.544 0 0 1-1.512-.493v-2.63a5.033 5.033 0 0 0 3.237 1.2c.333 0 .624-.03.872-.09.249-.06.456-.144.623-.25.166-.108.29-.234.373-.38a1.023 1.023 0 0 0-.074-1.089 2.12 2.12 0 0 0-.537-.5 5.597 5.597 0 0 0-.807-.444 27.72 27.72 0 0 0-1.007-.436c-.918-.383-1.602-.852-2.053-1.405-.45-.553-.676-1.222-.676-2.005 0-.614.123-1.141.369-1.582.246-.441.58-.804 1.004-1.089a4.494 4.494 0 0 1 1.47-.629 7.536 7.536 0 0 1 1.77-.201zm-15.113.188h9.563v2.166H9.506v9.646H6.789v-9.646H3.375z" fill="currentColor" /></svg>`,children:(0,n.jsxs)(t.code,{children:[(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`import`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` { Component, inject, signal } `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`from`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:` "@angular/core"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`;`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`import`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` { HeatmapComponent, QueryParamsStore } `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`from`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:` "@sinequa/atomic-angular"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`;`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`import`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:` type`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` { AggregationLike, HeatmapAxisSelection } `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`from`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:` "@sinequa/atomic-angular"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`;`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`import`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:` type`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` { LegacyFilter } `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`from`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:` "@sinequa/atomic"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`;`})]}),`
`,(0,n.jsx)(t.span,{className:`line`}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`@`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:`Component`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`({`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`  selector: `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`"heatmap-facet"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`,`})]}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`  imports: [HeatmapComponent],`})}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`  template: `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:"`"})]}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`    <div class="h-80">`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`      <Heatmap [aggregation]="data()" [encoding]="{ kind: 'cross' }" (axisSelected)="onAxis($event)" />`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`    </div>`})}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:"  `"}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`,`})]}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`})`})}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`export`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:` class`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:` HeatmapFacetComponent`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` {`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`  private`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:` readonly`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#E36209`,"--shiki-dark":`#FFAB70`},children:` queryParams`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:` =`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:` inject`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`(QueryParamsStore);`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`  readonly`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#E36209`,"--shiki-dark":`#FFAB70`},children:` data`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:` =`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:` signal`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`<`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:`AggregationLike`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:` |`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#005CC5`,"--shiki-dark":`#79B8FF`},children:` undefined`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`>(`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#005CC5`,"--shiki-dark":`#79B8FF`},children:`undefined`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`);`})]}),`
`,(0,n.jsx)(t.span,{className:`line`}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`  protected`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:` onAxis`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`(`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#E36209`,"--shiki-dark":`#FFAB70`},children:`selection`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`:`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:` HeatmapAxisSelection`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`) {`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`    const`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#005CC5`,"--shiki-dark":`#79B8FF`},children:` field`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:` =`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` selection.axis `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`===`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:` "x"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:` ?`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:` "docformat"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:` :`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:` "sourcestr4"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`;`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`    const`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#005CC5`,"--shiki-dark":`#79B8FF`},children:` legacyFilter`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`:`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:` LegacyFilter`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:` =`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` { field, operator: `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`"eq"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`, values: [selection.value] };`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#005CC5`,"--shiki-dark":`#79B8FF`},children:`    this`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`.queryParams.`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:`updateFilter`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`(legacyFilter);`})]}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`  }`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`}`})})]})})})})}),`
`,(0,n.jsx)(t.h2,{id:`options`,children:`Options`}),`
`,(0,n.jsx)(f,{type:{aggregation:{type:`AggregationLike | undefined`,description:`The two-dimensional aggregation to render.`},encoding:{type:`{ kind: "separator", separator?: string } | { kind: "cooccurrence" } | { kind: "cross" }`,default:`{ kind: "separator", separator: "$@$" }`,description:`How the two axes are packed into each item's value — must match the server-side configuration.`},maxX:{type:`number`,default:`20`,description:`Columns kept, ranked by total weight.`},maxY:{type:`number`,default:`20`,description:`Rows kept, ranked by total weight.`},emptyLabel:{type:`string`,default:`"No data"`,description:`Shown when the aggregation resolves to no cells.`},class:{type:`string`,default:`""`,description:`Extra classes on the host.`}}}),`
`,(0,n.jsx)(t.h2,{id:`pitfalls`,children:`Pitfalls`}),`
`,(0,n.jsxs)(i,{children:[(0,n.jsx)(r,{title:`The grid renders empty, or every cell looks the same faint grey`,children:(0,n.jsxs)(t.p,{children:[`Check `,(0,n.jsx)(t.code,{children:`encoding`}),` against how the aggregation was actually configured on the server first — a `,(0,n.jsx)(t.code,{children:`"separator"`}),`
aggregation parsed with `,(0,n.jsx)(t.code,{children:`{ kind: "cross" }`}),` produces no valid cells, and `,(0,n.jsx)(t.code,{children:`<Heatmap>`}),` has no way to detect the
mismatch on its own. A faint, uniform grey grid with no data-colored cells is the same symptom as a missing
aggregation: nothing parsed.`]})}),(0,n.jsx)(r,{title:`I need thousands of cells and the grid becomes the performance bottleneck`,children:(0,n.jsxs)(t.p,{children:[`Expected — `,(0,n.jsx)(t.code,{children:`<Heatmap>`}),` is capped at 20×20 by default and is not meant to grow into the thousands: the DOM node
count is what buys its accessibility (real buttons, screen-reader support, text selection), and that stops
scaling long before a canvas would. Reach for
`,(0,n.jsx)(t.a,{href:`/atomic-angular/dataviz/aggregation-heatmap`,children:(0,n.jsx)(t.code,{children:`<AggregationHeatmap>`})}),` instead — same inputs, same output payloads, an import
change — and accept the accessibility trade-off it documents.`]})}),(0,n.jsx)(r,{title:`Filtering on the axis label's text matches nothing`,children:(0,n.jsxs)(t.p,{children:[`Only under the `,(0,n.jsx)(t.code,{children:`"cross"`}),` encoding, where the displayed label (`,(0,n.jsx)(t.code,{children:`item.display`}),`) and the filterable value (a
fielded expression) are different strings — filtering on the label sends a value the server never indexed.
`,(0,n.jsx)(t.code,{children:`(axisSelected)`}),`'s `,(0,n.jsx)(t.code,{children:`.value`}),` field is already resolved to the right one for whichever encoding is in effect; use
it instead of reading the label back out of the DOM or the event source.`]})})]}),`
`,(0,n.jsx)(t.h2,{id:`whats-next`,children:`What's next`}),`
`,(0,n.jsxs)(s,{children:[(0,n.jsx)(o,{title:`Tag Cloud`,href:`/atomic-angular/dataviz/tag-cloud`,children:(0,n.jsx)(t.p,{children:`A one-dimensional aggregation as a wrapping list of tags — the lightweight option.`})}),(0,n.jsx)(o,{title:`Aggregation Heatmap`,href:`/atomic-angular/dataviz/aggregation-heatmap`,children:(0,n.jsx)(t.p,{children:`The canvas sibling, for a matrix too large for the DOM.`})})]})]})}function c(e={}){let{wrapper:t}=e.components||{};return t?(0,n.jsx)(t,{...e,children:(0,n.jsx)(s,{...e})}):s(e)}function l(e,t){throw Error(`Expected `+(t?`component`:`object`)+" `"+e+"` to be defined: you likely forgot to import, pass, or provide it.")}export{i as _markdown,c as default,r as frontmatter,a as structuredData,o as toc};