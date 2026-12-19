import{r as e}from"./rolldown-runtime-XKyaHtl9.js";import{t}from"./jsx-runtime-LKYXHABd.js";var n=e(t()),r={title:`Aggregation Heatmap`,description:`The canvas sibling of Heatmap, for a two-dimensional distribution too large for the DOM — same inputs, same output payloads, one import change.`,icon:`Grid3x3`},i=`

[\`<Heatmap>\`](/atomic-angular/dataviz/heatmap) is the one to reach for first — it costs no dependency and is fully accessible.
\`<AggregationHeatmap>\` exists for the case \`<Heatmap>\` cannot serve: a matrix large enough that hundreds of DOM
nodes become the bottleneck. Canvas rendering is flat in the cell count; a DOM grid is not.

<Callout title="Two costs, one thing you do not lose">
  Switching to this component costs a dependency (\`chartjs-chart-matrix\`, on top of \`chart.js\`) and it costs
  accessibility — a canvas is opaque to screen readers and to text selection, and nothing brings that back.
  What it does **not** cost is the clickable axis label: \`createAxisClickPlugin()\` reproduces it on canvas, and
  \`(axisSelected)\` emits the exact same payload shape as \`<Heatmap>\`.
</Callout>

## Minimal example [#minimal-example]

<CodeSample id="aggregation-heatmap-basic" title="A matrix too large for the DOM">
  <Lang value="angular">
    \`\`\`ts title="sample.component.ts"
    import { Component, signal } from "@angular/core";
    import { AggregationHeatmapComponent } from "@sinequa/atomic-angular/charts/heatmap";
    import type { AggregationLike, HeatmapAxisSelection, HeatmapCellSelection } from "@sinequa/atomic-angular";

    @Component({
      selector: "sample-component",
      imports: [AggregationHeatmapComponent],
      template: \`
        <div class="h-96">
          <AggregationHeatmap
            [aggregation]="matrix()"
            [maxX]="60"
            [maxY]="60"
            (cellSelected)="onCell($event)"
            (axisSelected)="onAxis($event)"
          />
        </div>
      \`,
    })
    export class SampleComponent {
      readonly matrix = signal<AggregationLike | undefined>(undefined);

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

\`\`\`bash
# only if you use @sinequa/atomic-angular/charts/heatmap
npm i chart.js chartjs-chart-matrix
\`\`\`

## How it works [#how-it-works]

\`chartjs-chart-matrix\` ships no other chart in this library needs, so it lives in its own tertiary entry point
(\`@sinequa/atomic-angular/charts/heatmap\`) rather than the shared \`/charts\` one — an application drawing only
bar charts never resolves it.

The same \`buildHeatmap()\` pure function [\`<Heatmap>\`](/atomic-angular/dataviz/heatmap) uses parses the aggregation here too, so
the two components are interchangeable: identical inputs, identical \`(cellSelected)\`/\`(axisSelected)\` payload
shapes. Swapping one for the other is an import change, nothing more.

**Clickable axis labels, reproduced on canvas.** Chart.js's own \`options.onClick\` never fires on an axis
label — it only fires inside the chart area, and labels sit outside it by construction. \`createAxisClickPlugin()\`
does its own hit test against the scale's box instead, walking \`getPixelForTick()\` rather than inverting
\`getValueForPixel()\` (which assumes uniform spacing and breaks under \`offset\`/\`autoSkip\`, both of which this
component sets).

## Options [#options]

<TypeTable
  type="{
  aggregation: { type: &#x22;AggregationLike | undefined&#x22;, description: &#x22;The two-dimensional aggregation to render.&#x22; },
  encoding: {
    type: 'HeatmapEncoding',
    default: '{ kind: &#x22;separator&#x22;, separator: &#x22;$@$&#x22; }',
    description: &#x22;Same shape and meaning as on <Heatmap> — see that page.&#x22;,
  },
  maxX: { type: &#x22;number&#x22;, default: &#x22;20&#x22;, description: &#x22;Columns kept, ranked by total weight.&#x22; },
  maxY: { type: &#x22;number&#x22;, default: &#x22;20&#x22;, description: &#x22;Rows kept, ranked by total weight.&#x22; },
  enableAxisSelection: {
    type: &#x22;boolean&#x22;,
    default: &#x22;true&#x22;,
    description: &#x22;Makes axis labels clickable. Turn off when nothing listens to axisSelected — a pointer cursor with nothing behind it is worse than none.&#x22;,
  },
  emptyLabel: { type: &#x22;string&#x22;, default: '&#x22;No data&#x22;', description: &#x22;Shown when the aggregation resolves to no cells.&#x22; },
}"
/>

## Pitfalls [#pitfalls]

<Accordions>
  <Accordion title="Clicking an axis label does nothing, even with enableAxisSelection true">
    Check that nothing overrode \`options.events\` on a custom configuration passed further down the chain — the
    same event-list requirement [\`<AggregationTimeline>\`](/atomic-angular/dataviz/aggregation-timeline)'s brush has does not apply
    here (the axis-click plugin uses a different hookup), but a heavily customized chart configuration can still
    interfere with hit testing. Confirm first with the defaults, then reintroduce customization incrementally.
  </Accordion>

  <Accordion title="I need screen-reader support or text selection and this component can't provide it">
    By design — canvas rendering is opaque to assistive technology and to text selection, and no plugin restores
    either. If accessibility matters more than raw cell count, use [\`<Heatmap>\`](/atomic-angular/dataviz/heatmap) instead; if the
    matrix is genuinely too large for a DOM grid, this trade-off is the one to accept.
  </Accordion>
</Accordions>

## What's next [#whats-next]

<Cards>
  <Card title="Heatmap" href="/atomic-angular/dataviz/heatmap">
    The accessible DOM sibling — reach for it first.
  </Card>
</Cards>
`,a={contents:[{heading:void 0,content:"`<Heatmap>` is the one to reach for first — it costs no dependency and is fully accessible.\n`<AggregationHeatmap>` exists for the case `<Heatmap>` cannot serve: a matrix large enough that hundreds of DOM\nnodes become the bottleneck. Canvas rendering is flat in the cell count; a DOM grid is not."},{heading:void 0,content:"Switching to this component costs a dependency (`chartjs-chart-matrix`, on top of `chart.js`) and it costs\naccessibility — a canvas is opaque to screen readers and to text selection, and nothing brings that back.\nWhat it does **not** cost is the clickable axis label: `createAxisClickPlugin()` reproduces it on canvas, and\n`(axisSelected)` emits the exact same payload shape as `<Heatmap>`."},{heading:`how-it-works`,content:"`chartjs-chart-matrix` ships no other chart in this library needs, so it lives in its own tertiary entry point\n(`@sinequa/atomic-angular/charts/heatmap`) rather than the shared `/charts` one — an application drawing only\nbar charts never resolves it."},{heading:`how-it-works`,content:"The same `buildHeatmap()` pure function `<Heatmap>` uses parses the aggregation here too, so\nthe two components are interchangeable: identical inputs, identical `(cellSelected)`/`(axisSelected)` payload\nshapes. Swapping one for the other is an import change, nothing more."},{heading:`how-it-works`,content:"**Clickable axis labels, reproduced on canvas.** Chart.js's own `options.onClick` never fires on an axis\nlabel — it only fires inside the chart area, and labels sit outside it by construction. `createAxisClickPlugin()`\ndoes its own hit test against the scale's box instead, walking `getPixelForTick()` rather than inverting\n`getValueForPixel()` (which assumes uniform spacing and breaks under `offset`/`autoSkip`, both of which this\ncomponent sets)."},{heading:`options`,content:`<TypeTable
  type="{
  aggregation: { type: &#x22;AggregationLike | undefined&#x22;, description: &#x22;The two-dimensional aggregation to render.&#x22; },
  encoding: {
    type: 'HeatmapEncoding',
    default: '{ kind: &#x22;separator&#x22;, separator: &#x22;$@$&#x22; }',
    description: &#x22;Same shape and meaning as on <Heatmap> — see that page.&#x22;,
  },
  maxX: { type: &#x22;number&#x22;, default: &#x22;20&#x22;, description: &#x22;Columns kept, ranked by total weight.&#x22; },
  maxY: { type: &#x22;number&#x22;, default: &#x22;20&#x22;, description: &#x22;Rows kept, ranked by total weight.&#x22; },
  enableAxisSelection: {
    type: &#x22;boolean&#x22;,
    default: &#x22;true&#x22;,
    description: &#x22;Makes axis labels clickable. Turn off when nothing listens to axisSelected — a pointer cursor with nothing behind it is worse than none.&#x22;,
  },
  emptyLabel: { type: &#x22;string&#x22;, default: '&#x22;No data&#x22;', description: &#x22;Shown when the aggregation resolves to no cells.&#x22; },
}"
/>`},{heading:`pitfalls`,content:"Check that nothing overrode `options.events` on a custom configuration passed further down the chain — the\nsame event-list requirement `<AggregationTimeline>`'s brush has does not apply\nhere (the axis-click plugin uses a different hookup), but a heavily customized chart configuration can still\ninterfere with hit testing. Confirm first with the defaults, then reintroduce customization incrementally."},{heading:`pitfalls`,content:`By design — canvas rendering is opaque to assistive technology and to text selection, and no plugin restores
either. If accessibility matters more than raw cell count, use \`<Heatmap>\` instead; if the
matrix is genuinely too large for a DOM grid, this trade-off is the one to accept.`},{heading:`whats-next`,content:`The accessible DOM sibling — reach for it first.`}],headings:[{id:`minimal-example`,content:`Minimal example`},{id:`how-it-works`,content:`How it works`},{id:`options`,content:`Options`},{id:`pitfalls`,content:`Pitfalls`},{id:`whats-next`,content:`What's next`}]},o=[{depth:2,url:`#minimal-example`,title:(0,n.jsx)(n.Fragment,{children:`Minimal example`})},{depth:2,url:`#how-it-works`,title:(0,n.jsx)(n.Fragment,{children:`How it works`})},{depth:2,url:`#options`,title:(0,n.jsx)(n.Fragment,{children:`Options`})},{depth:2,url:`#pitfalls`,title:(0,n.jsx)(n.Fragment,{children:`Pitfalls`})},{depth:2,url:`#whats-next`,title:(0,n.jsx)(n.Fragment,{children:`What's next`})}];function s(e){let t={a:`a`,code:`code`,h2:`h2`,p:`p`,pre:`pre`,span:`span`,strong:`strong`,...e.components},{Accordion:r,Accordions:i,Callout:a,Card:o,Cards:s,CodeSample:c,Lang:u,TypeTable:d}=t;return r||l(`Accordion`,!0),i||l(`Accordions`,!0),a||l(`Callout`,!0),o||l(`Card`,!0),s||l(`Cards`,!0),c||l(`CodeSample`,!0),u||l(`Lang`,!0),d||l(`TypeTable`,!0),(0,n.jsxs)(n.Fragment,{children:[(0,n.jsxs)(t.p,{children:[(0,n.jsx)(t.a,{href:`/atomic-angular/dataviz/heatmap`,children:(0,n.jsx)(t.code,{children:`<Heatmap>`})}),` is the one to reach for first — it costs no dependency and is fully accessible.
`,(0,n.jsx)(t.code,{children:`<AggregationHeatmap>`}),` exists for the case `,(0,n.jsx)(t.code,{children:`<Heatmap>`}),` cannot serve: a matrix large enough that hundreds of DOM
nodes become the bottleneck. Canvas rendering is flat in the cell count; a DOM grid is not.`]}),`
`,(0,n.jsx)(a,{title:`Two costs, one thing you do not lose`,children:(0,n.jsxs)(t.p,{children:[`Switching to this component costs a dependency (`,(0,n.jsx)(t.code,{children:`chartjs-chart-matrix`}),`, on top of `,(0,n.jsx)(t.code,{children:`chart.js`}),`) and it costs
accessibility — a canvas is opaque to screen readers and to text selection, and nothing brings that back.
What it does `,(0,n.jsx)(t.strong,{children:`not`}),` cost is the clickable axis label: `,(0,n.jsx)(t.code,{children:`createAxisClickPlugin()`}),` reproduces it on canvas, and
`,(0,n.jsx)(t.code,{children:`(axisSelected)`}),` emits the exact same payload shape as `,(0,n.jsx)(t.code,{children:`<Heatmap>`}),`.`]})}),`
`,(0,n.jsx)(t.h2,{id:`minimal-example`,children:`Minimal example`}),`
`,(0,n.jsx)(c,{id:`aggregation-heatmap-basic`,title:`A matrix too large for the DOM`,children:(0,n.jsx)(u,{value:`angular`,children:(0,n.jsx)(n.Fragment,{children:(0,n.jsx)(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-light":`#24292e`,"--shiki-dark":`#e1e4e8`,"--shiki-light-bg":`#fff`,"--shiki-dark-bg":`#24292e`},tabIndex:`0`,title:`sample.component.ts`,icon:`<svg viewBox="0 0 24 24"><path d="M1.125 0C.502 0 0 .502 0 1.125v21.75C0 23.498.502 24 1.125 24h21.75c.623 0 1.125-.502 1.125-1.125V1.125C24 .502 23.498 0 22.875 0zm17.363 9.75c.612 0 1.154.037 1.627.111a6.38 6.38 0 0 1 1.306.34v2.458a3.95 3.95 0 0 0-.643-.361 5.093 5.093 0 0 0-.717-.26 5.453 5.453 0 0 0-1.426-.2c-.3 0-.573.028-.819.086a2.1 2.1 0 0 0-.623.242c-.17.104-.3.229-.393.374a.888.888 0 0 0-.14.49c0 .196.053.373.156.529.104.156.252.304.443.444s.423.276.696.41c.273.135.582.274.926.416.47.197.892.407 1.266.628.374.222.695.473.963.753.268.279.472.598.614.957.142.359.214.776.214 1.253 0 .657-.125 1.21-.373 1.656a3.033 3.033 0 0 1-1.012 1.085 4.38 4.38 0 0 1-1.487.596c-.566.12-1.163.18-1.79.18a9.916 9.916 0 0 1-1.84-.164 5.544 5.544 0 0 1-1.512-.493v-2.63a5.033 5.033 0 0 0 3.237 1.2c.333 0 .624-.03.872-.09.249-.06.456-.144.623-.25.166-.108.29-.234.373-.38a1.023 1.023 0 0 0-.074-1.089 2.12 2.12 0 0 0-.537-.5 5.597 5.597 0 0 0-.807-.444 27.72 27.72 0 0 0-1.007-.436c-.918-.383-1.602-.852-2.053-1.405-.45-.553-.676-1.222-.676-2.005 0-.614.123-1.141.369-1.582.246-.441.58-.804 1.004-1.089a4.494 4.494 0 0 1 1.47-.629 7.536 7.536 0 0 1 1.77-.201zm-15.113.188h9.563v2.166H9.506v9.646H6.789v-9.646H3.375z" fill="currentColor" /></svg>`,children:(0,n.jsxs)(t.code,{children:[(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`import`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` { Component, signal } `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`from`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:` "@angular/core"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`;`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`import`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` { AggregationHeatmapComponent } `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`from`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:` "@sinequa/atomic-angular/charts/heatmap"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`;`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`import`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:` type`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` { AggregationLike, HeatmapAxisSelection, HeatmapCellSelection } `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`from`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:` "@sinequa/atomic-angular"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`;`})]}),`
`,(0,n.jsx)(t.span,{className:`line`}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`@`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:`Component`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`({`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`  selector: `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`"sample-component"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`,`})]}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`  imports: [AggregationHeatmapComponent],`})}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`  template: `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:"`"})]}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`    <div class="h-96">`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`      <AggregationHeatmap`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`        [aggregation]="matrix()"`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`        [maxX]="60"`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`        [maxY]="60"`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`        (cellSelected)="onCell($event)"`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`        (axisSelected)="onAxis($event)"`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`      />`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`    </div>`})}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:"  `"}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`,`})]}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`})`})}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`export`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:` class`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:` SampleComponent`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` {`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`  readonly`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#E36209`,"--shiki-dark":`#FFAB70`},children:` matrix`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:` =`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:` signal`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`<`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:`AggregationLike`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:` |`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#005CC5`,"--shiki-dark":`#79B8FF`},children:` undefined`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`>(`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#005CC5`,"--shiki-dark":`#79B8FF`},children:`undefined`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`);`})]}),`
`,(0,n.jsx)(t.span,{className:`line`}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`  protected`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:` onCell`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`(`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#E36209`,"--shiki-dark":`#FFAB70`},children:`selection`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`:`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:` HeatmapCellSelection`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`) {`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`    console.`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:`log`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`(`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:"`${"}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`selection`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`.`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`x`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:"} / ${"}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`selection`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`.`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`y`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:"}: ${"}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`selection`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`.`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`count`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:"}`"}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`);`})]}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`  }`})}),`
`,(0,n.jsx)(t.span,{className:`line`}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`  protected`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:` onAxis`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`(`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#E36209`,"--shiki-dark":`#FFAB70`},children:`selection`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`:`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:` HeatmapAxisSelection`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`) {`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`    console.`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:`log`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`(`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:"`Filter the whole ${"}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`selection`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`.`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`axis`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:"} axis on`"}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`, selection.value);`})]}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`  }`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`}`})})]})})})})}),`
`,(0,n.jsx)(n.Fragment,{children:(0,n.jsx)(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-light":`#24292e`,"--shiki-dark":`#e1e4e8`,"--shiki-light-bg":`#fff`,"--shiki-dark-bg":`#24292e`},tabIndex:`0`,icon:`<svg viewBox="0 0 24 24"><path d="m 4,4 a 1,1 0 0 0 -0.7070312,0.2929687 1,1 0 0 0 0,1.4140625 L 8.5859375,11 3.2929688,16.292969 a 1,1 0 0 0 0,1.414062 1,1 0 0 0 1.4140624,0 l 5.9999998,-6 a 1.0001,1.0001 0 0 0 0,-1.414062 L 4.7070312,4.2929687 A 1,1 0 0 0 4,4 Z m 8,14 a 1,1 0 0 0 -1,1 1,1 0 0 0 1,1 h 8 a 1,1 0 0 0 1,-1 1,1 0 0 0 -1,-1 z" fill="currentColor" /></svg>`,children:(0,n.jsxs)(t.code,{children:[(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#6A737D`,"--shiki-dark":`#6A737D`},children:`# only if you use @sinequa/atomic-angular/charts/heatmap`})}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:`npm`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:` i`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:` chart.js`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:` chartjs-chart-matrix`})]})]})})}),`
`,(0,n.jsx)(t.h2,{id:`how-it-works`,children:`How it works`}),`
`,(0,n.jsxs)(t.p,{children:[(0,n.jsx)(t.code,{children:`chartjs-chart-matrix`}),` ships no other chart in this library needs, so it lives in its own tertiary entry point
(`,(0,n.jsx)(t.code,{children:`@sinequa/atomic-angular/charts/heatmap`}),`) rather than the shared `,(0,n.jsx)(t.code,{children:`/charts`}),` one — an application drawing only
bar charts never resolves it.`]}),`
`,(0,n.jsxs)(t.p,{children:[`The same `,(0,n.jsx)(t.code,{children:`buildHeatmap()`}),` pure function `,(0,n.jsx)(t.a,{href:`/atomic-angular/dataviz/heatmap`,children:(0,n.jsx)(t.code,{children:`<Heatmap>`})}),` uses parses the aggregation here too, so
the two components are interchangeable: identical inputs, identical `,(0,n.jsx)(t.code,{children:`(cellSelected)`}),`/`,(0,n.jsx)(t.code,{children:`(axisSelected)`}),` payload
shapes. Swapping one for the other is an import change, nothing more.`]}),`
`,(0,n.jsxs)(t.p,{children:[(0,n.jsx)(t.strong,{children:`Clickable axis labels, reproduced on canvas.`}),` Chart.js's own `,(0,n.jsx)(t.code,{children:`options.onClick`}),` never fires on an axis
label — it only fires inside the chart area, and labels sit outside it by construction. `,(0,n.jsx)(t.code,{children:`createAxisClickPlugin()`}),`
does its own hit test against the scale's box instead, walking `,(0,n.jsx)(t.code,{children:`getPixelForTick()`}),` rather than inverting
`,(0,n.jsx)(t.code,{children:`getValueForPixel()`}),` (which assumes uniform spacing and breaks under `,(0,n.jsx)(t.code,{children:`offset`}),`/`,(0,n.jsx)(t.code,{children:`autoSkip`}),`, both of which this
component sets).`]}),`
`,(0,n.jsx)(t.h2,{id:`options`,children:`Options`}),`
`,(0,n.jsx)(d,{type:{aggregation:{type:`AggregationLike | undefined`,description:`The two-dimensional aggregation to render.`},encoding:{type:`HeatmapEncoding`,default:`{ kind: "separator", separator: "$@$" }`,description:`Same shape and meaning as on <Heatmap> — see that page.`},maxX:{type:`number`,default:`20`,description:`Columns kept, ranked by total weight.`},maxY:{type:`number`,default:`20`,description:`Rows kept, ranked by total weight.`},enableAxisSelection:{type:`boolean`,default:`true`,description:`Makes axis labels clickable. Turn off when nothing listens to axisSelected — a pointer cursor with nothing behind it is worse than none.`},emptyLabel:{type:`string`,default:`"No data"`,description:`Shown when the aggregation resolves to no cells.`}}}),`
`,(0,n.jsx)(t.h2,{id:`pitfalls`,children:`Pitfalls`}),`
`,(0,n.jsxs)(i,{children:[(0,n.jsx)(r,{title:`Clicking an axis label does nothing, even with enableAxisSelection true`,children:(0,n.jsxs)(t.p,{children:[`Check that nothing overrode `,(0,n.jsx)(t.code,{children:`options.events`}),` on a custom configuration passed further down the chain — the
same event-list requirement `,(0,n.jsx)(t.a,{href:`/atomic-angular/dataviz/aggregation-timeline`,children:(0,n.jsx)(t.code,{children:`<AggregationTimeline>`})}),`'s brush has does not apply
here (the axis-click plugin uses a different hookup), but a heavily customized chart configuration can still
interfere with hit testing. Confirm first with the defaults, then reintroduce customization incrementally.`]})}),(0,n.jsx)(r,{title:`I need screen-reader support or text selection and this component can't provide it`,children:(0,n.jsxs)(t.p,{children:[`By design — canvas rendering is opaque to assistive technology and to text selection, and no plugin restores
either. If accessibility matters more than raw cell count, use `,(0,n.jsx)(t.a,{href:`/atomic-angular/dataviz/heatmap`,children:(0,n.jsx)(t.code,{children:`<Heatmap>`})}),` instead; if the
matrix is genuinely too large for a DOM grid, this trade-off is the one to accept.`]})})]}),`
`,(0,n.jsx)(t.h2,{id:`whats-next`,children:`What's next`}),`
`,(0,n.jsx)(s,{children:(0,n.jsx)(o,{title:`Heatmap`,href:`/atomic-angular/dataviz/heatmap`,children:(0,n.jsx)(t.p,{children:`The accessible DOM sibling — reach for it first.`})})})]})}function c(e={}){let{wrapper:t}=e.components||{};return t?(0,n.jsx)(t,{...e,children:(0,n.jsx)(s,{...e})}):s(e)}function l(e,t){throw Error(`Expected `+(t?`component`:`object`)+" `"+e+"` to be defined: you likely forgot to import, pass, or provide it.")}export{i as _markdown,c as default,r as frontmatter,a as structuredData,o as toc};