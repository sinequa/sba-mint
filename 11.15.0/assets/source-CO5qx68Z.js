import{r as e}from"./rolldown-runtime-XKyaHtl9.js";import{t}from"./jsx-runtime-LKYXHABd.js";var n=e(t()),r={title:`Aggregation Chart`,description:`A Sinequa aggregation as a bar, pie or doughnut chart, on Chart.js — an optional peer dependency, from a separate entry point.`,icon:`ChartPie`},i=`

The classic chart view of a facet: a bar, pie or doughnut over an aggregation's items, with a click on a
slice or bar reporting its label back so it can become a filter.

<Callout title="Optional peer dependency">
  This component ships from \`@sinequa/atomic-angular/charts\`, a **secondary entry point** — an application that
  never imports from it does not need \`chart.js\` installed, and npm will not warn about it.

  \`\`\`bash
  npm i chart.js
  \`\`\`
</Callout>

## Minimal example [#minimal-example]

<CodeSample id="aggregation-chart-basic" title="Top formats as a bar chart">
  <Lang value="angular">
    \`\`\`ts title="sample.component.ts"
    import { Component, signal } from "@angular/core";
    import { AggregationChartComponent } from "@sinequa/atomic-angular/charts";
    import type { AggregationLike } from "@sinequa/atomic-angular";

    @Component({
      selector: "sample-component",
      imports: [AggregationChartComponent],
      template: \`
        <div class="h-64">
          <AggregationChart [aggregation]="formats()" label="Documents" (itemSelected)="onSelect($event)" />
        </div>
      \`,
    })
    export class SampleComponent {
      readonly formats = signal<AggregationLike | undefined>(undefined);

      protected onSelect(label: string) {
        console.log("Filter on", label);
      }
    }
    \`\`\`
  </Lang>
</CodeSample>

## How it works [#how-it-works]

\`<AggregationChart>\` does three things only: \`toSeries()\` turns the aggregation into two parallel arrays
(pure, testable, no dependency of its own), a \`computed()\` builds a Chart.js \`ChartConfiguration\` from them, and
[\`<ChartCanvas>\`](#chartcanvas-the-shared-lifecycle) owns the actual canvas lifecycle. It never fetches and
never touches the DOM directly.

### \`<ChartCanvas>\` — the shared lifecycle [#chartcanvas--the-shared-lifecycle]

Every chart in this entry point renders through the same \`<ChartCanvas>\`, which enforces four rules no caller
has to think about: create the Chart.js instance only after the first render (a canvas created earlier
measures as 0×0); always destroy it on teardown; rebuild when the chart \`type\` changes (Chart.js cannot swap
controllers on a live instance); and rebuild when the color theme flips (\`Chart.defaults\` is read once, at
construction).

**The host must have a resolved height** — Chart.js measures the canvas' parent box, and a blank chart is
almost always a container with no height (\`class="h-64"\` above).

## Options [#options]

<TypeTable
  type="{
  aggregation: { type: &#x22;AggregationLike | undefined&#x22;, description: &#x22;The aggregation to render.&#x22; },
  type: { type: '&#x22;bar&#x22; | &#x22;pie&#x22; | &#x22;doughnut&#x22;', default: '&#x22;bar&#x22;', description: &#x22;Chart type.&#x22; },
  label: { type: &#x22;string&#x22;, default: '&#x22;&#x22;', description: &#x22;Dataset label, shown in the legend and the tooltip.&#x22; },
  limit: { type: &#x22;number&#x22;, default: &#x22;10&#x22;, description: &#x22;Items kept, largest first. Charts stop being readable long before the data runs out.&#x22; },
  asPercentage: { type: &#x22;boolean&#x22;, default: &#x22;false&#x22;, description: &#x22;Plot each item as a share of the total instead of a raw count.&#x22; },
  weightField: { type: &#x22;string | undefined&#x22;, description: &#x22;Read operatorResults[weightField] instead of count — for an average response time, say.&#x22; },
  emptyLabel: { type: &#x22;string&#x22;, default: '&#x22;No data&#x22;', description: &#x22;Shown when the aggregation resolves to no items.&#x22; },
}"
/>

## Pitfalls [#pitfalls]

<Accordions>
  <Accordion title="The chart area stays blank">
    Almost always a container with no resolved height — Chart.js sizes the canvas from its parent's box. Give the
    host (or its wrapper) an explicit height, as the examples on this page do with \`class="h-64"\`.
  </Accordion>

  <Accordion title="Setting scales.x.type = &#x22;time&#x22; throws at runtime, even though it compiled">
    This library ships no date adapter, and Chart.js only validates that at runtime, not at compile time. Every
    chart in this entry point uses a \`category\` axis instead — see
    [Aggregation Timeline](/atomic-angular/dataviz/aggregation-timeline) for the time-series case.
  </Accordion>
</Accordions>

## What's next [#whats-next]

<Cards>
  <Card title="Aggregation Timeline" href="/atomic-angular/dataviz/aggregation-timeline">
    A time series with a drag-to-select range brush, on the same ChartCanvas foundation.
  </Card>

  <Card title="Aggregation Heatmap" href="/atomic-angular/dataviz/aggregation-heatmap">
    A two-dimensional distribution on canvas, for matrices too large for the DOM.
  </Card>
</Cards>
`,a={contents:[{heading:void 0,content:`The classic chart view of a facet: a bar, pie or doughnut over an aggregation's items, with a click on a
slice or bar reporting its label back so it can become a filter.`},{heading:void 0,content:"This component ships from `@sinequa/atomic-angular/charts`, a **secondary entry point** — an application that\nnever imports from it does not need `chart.js` installed, and npm will not warn about it."},{heading:`how-it-works`,content:"`<AggregationChart>` does three things only: `toSeries()` turns the aggregation into two parallel arrays\n(pure, testable, no dependency of its own), a `computed()` builds a Chart.js `ChartConfiguration` from them, and\n`<ChartCanvas>` owns the actual canvas lifecycle. It never fetches and\nnever touches the DOM directly."},{heading:`chartcanvas--the-shared-lifecycle`,content:"Every chart in this entry point renders through the same `<ChartCanvas>`, which enforces four rules no caller\nhas to think about: create the Chart.js instance only after the first render (a canvas created earlier\nmeasures as 0×0); always destroy it on teardown; rebuild when the chart `type` changes (Chart.js cannot swap\ncontrollers on a live instance); and rebuild when the color theme flips (`Chart.defaults` is read once, at\nconstruction)."},{heading:`chartcanvas--the-shared-lifecycle`,content:`**The host must have a resolved height** — Chart.js measures the canvas' parent box, and a blank chart is
almost always a container with no height (\`class="h-64"\` above).`},{heading:`options`,content:`<TypeTable
  type="{
  aggregation: { type: &#x22;AggregationLike | undefined&#x22;, description: &#x22;The aggregation to render.&#x22; },
  type: { type: '&#x22;bar&#x22; | &#x22;pie&#x22; | &#x22;doughnut&#x22;', default: '&#x22;bar&#x22;', description: &#x22;Chart type.&#x22; },
  label: { type: &#x22;string&#x22;, default: '&#x22;&#x22;', description: &#x22;Dataset label, shown in the legend and the tooltip.&#x22; },
  limit: { type: &#x22;number&#x22;, default: &#x22;10&#x22;, description: &#x22;Items kept, largest first. Charts stop being readable long before the data runs out.&#x22; },
  asPercentage: { type: &#x22;boolean&#x22;, default: &#x22;false&#x22;, description: &#x22;Plot each item as a share of the total instead of a raw count.&#x22; },
  weightField: { type: &#x22;string | undefined&#x22;, description: &#x22;Read operatorResults[weightField] instead of count — for an average response time, say.&#x22; },
  emptyLabel: { type: &#x22;string&#x22;, default: '&#x22;No data&#x22;', description: &#x22;Shown when the aggregation resolves to no items.&#x22; },
}"
/>`},{heading:`pitfalls`,content:`Almost always a container with no resolved height — Chart.js sizes the canvas from its parent's box. Give the
host (or its wrapper) an explicit height, as the examples on this page do with \`class="h-64"\`.`},{heading:`pitfalls`,content:`This library ships no date adapter, and Chart.js only validates that at runtime, not at compile time. Every
chart in this entry point uses a \`category\` axis instead — see
Aggregation Timeline for the time-series case.`},{heading:`whats-next`,content:`A time series with a drag-to-select range brush, on the same ChartCanvas foundation.`},{heading:`whats-next`,content:`A two-dimensional distribution on canvas, for matrices too large for the DOM.`}],headings:[{id:`minimal-example`,content:`Minimal example`},{id:`how-it-works`,content:`How it works`},{id:`chartcanvas--the-shared-lifecycle`,content:"`<ChartCanvas>` — the shared lifecycle"},{id:`options`,content:`Options`},{id:`pitfalls`,content:`Pitfalls`},{id:`whats-next`,content:`What's next`}]},o=[{depth:2,url:`#minimal-example`,title:(0,n.jsx)(n.Fragment,{children:`Minimal example`})},{depth:2,url:`#how-it-works`,title:(0,n.jsx)(n.Fragment,{children:`How it works`})},{depth:3,url:`#chartcanvas--the-shared-lifecycle`,title:(0,n.jsxs)(n.Fragment,{children:[(0,n.jsx)(`code`,{children:`<ChartCanvas>`}),` — the shared lifecycle`]})},{depth:2,url:`#options`,title:(0,n.jsx)(n.Fragment,{children:`Options`})},{depth:2,url:`#pitfalls`,title:(0,n.jsx)(n.Fragment,{children:`Pitfalls`})},{depth:2,url:`#whats-next`,title:(0,n.jsx)(n.Fragment,{children:`What's next`})}];function s(e){let t={a:`a`,code:`code`,h2:`h2`,h3:`h3`,p:`p`,pre:`pre`,span:`span`,strong:`strong`,...e.components},{Accordion:r,Accordions:i,Callout:a,Card:o,Cards:s,CodeSample:c,Lang:u,TypeTable:d}=t;return r||l(`Accordion`,!0),i||l(`Accordions`,!0),a||l(`Callout`,!0),o||l(`Card`,!0),s||l(`Cards`,!0),c||l(`CodeSample`,!0),u||l(`Lang`,!0),d||l(`TypeTable`,!0),(0,n.jsxs)(n.Fragment,{children:[(0,n.jsx)(t.p,{children:`The classic chart view of a facet: a bar, pie or doughnut over an aggregation's items, with a click on a
slice or bar reporting its label back so it can become a filter.`}),`
`,(0,n.jsxs)(a,{title:`Optional peer dependency`,children:[(0,n.jsxs)(t.p,{children:[`This component ships from `,(0,n.jsx)(t.code,{children:`@sinequa/atomic-angular/charts`}),`, a `,(0,n.jsx)(t.strong,{children:`secondary entry point`}),` — an application that
never imports from it does not need `,(0,n.jsx)(t.code,{children:`chart.js`}),` installed, and npm will not warn about it.`]}),(0,n.jsx)(n.Fragment,{children:(0,n.jsx)(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-light":`#24292e`,"--shiki-dark":`#e1e4e8`,"--shiki-light-bg":`#fff`,"--shiki-dark-bg":`#24292e`},tabIndex:`0`,icon:`<svg viewBox="0 0 24 24"><path d="m 4,4 a 1,1 0 0 0 -0.7070312,0.2929687 1,1 0 0 0 0,1.4140625 L 8.5859375,11 3.2929688,16.292969 a 1,1 0 0 0 0,1.414062 1,1 0 0 0 1.4140624,0 l 5.9999998,-6 a 1.0001,1.0001 0 0 0 0,-1.414062 L 4.7070312,4.2929687 A 1,1 0 0 0 4,4 Z m 8,14 a 1,1 0 0 0 -1,1 1,1 0 0 0 1,1 h 8 a 1,1 0 0 0 1,-1 1,1 0 0 0 -1,-1 z" fill="currentColor" /></svg>`,children:(0,n.jsx)(t.code,{children:(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:`npm`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:` i`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:` chart.js`})]})})})})]}),`
`,(0,n.jsx)(t.h2,{id:`minimal-example`,children:`Minimal example`}),`
`,(0,n.jsx)(c,{id:`aggregation-chart-basic`,title:`Top formats as a bar chart`,children:(0,n.jsx)(u,{value:`angular`,children:(0,n.jsx)(n.Fragment,{children:(0,n.jsx)(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-light":`#24292e`,"--shiki-dark":`#e1e4e8`,"--shiki-light-bg":`#fff`,"--shiki-dark-bg":`#24292e`},tabIndex:`0`,title:`sample.component.ts`,icon:`<svg viewBox="0 0 24 24"><path d="M1.125 0C.502 0 0 .502 0 1.125v21.75C0 23.498.502 24 1.125 24h21.75c.623 0 1.125-.502 1.125-1.125V1.125C24 .502 23.498 0 22.875 0zm17.363 9.75c.612 0 1.154.037 1.627.111a6.38 6.38 0 0 1 1.306.34v2.458a3.95 3.95 0 0 0-.643-.361 5.093 5.093 0 0 0-.717-.26 5.453 5.453 0 0 0-1.426-.2c-.3 0-.573.028-.819.086a2.1 2.1 0 0 0-.623.242c-.17.104-.3.229-.393.374a.888.888 0 0 0-.14.49c0 .196.053.373.156.529.104.156.252.304.443.444s.423.276.696.41c.273.135.582.274.926.416.47.197.892.407 1.266.628.374.222.695.473.963.753.268.279.472.598.614.957.142.359.214.776.214 1.253 0 .657-.125 1.21-.373 1.656a3.033 3.033 0 0 1-1.012 1.085 4.38 4.38 0 0 1-1.487.596c-.566.12-1.163.18-1.79.18a9.916 9.916 0 0 1-1.84-.164 5.544 5.544 0 0 1-1.512-.493v-2.63a5.033 5.033 0 0 0 3.237 1.2c.333 0 .624-.03.872-.09.249-.06.456-.144.623-.25.166-.108.29-.234.373-.38a1.023 1.023 0 0 0-.074-1.089 2.12 2.12 0 0 0-.537-.5 5.597 5.597 0 0 0-.807-.444 27.72 27.72 0 0 0-1.007-.436c-.918-.383-1.602-.852-2.053-1.405-.45-.553-.676-1.222-.676-2.005 0-.614.123-1.141.369-1.582.246-.441.58-.804 1.004-1.089a4.494 4.494 0 0 1 1.47-.629 7.536 7.536 0 0 1 1.77-.201zm-15.113.188h9.563v2.166H9.506v9.646H6.789v-9.646H3.375z" fill="currentColor" /></svg>`,children:(0,n.jsxs)(t.code,{children:[(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`import`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` { Component, signal } `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`from`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:` "@angular/core"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`;`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`import`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` { AggregationChartComponent } `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`from`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:` "@sinequa/atomic-angular/charts"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`;`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`import`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:` type`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` { AggregationLike } `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`from`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:` "@sinequa/atomic-angular"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`;`})]}),`
`,(0,n.jsx)(t.span,{className:`line`}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`@`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:`Component`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`({`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`  selector: `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`"sample-component"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`,`})]}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`  imports: [AggregationChartComponent],`})}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`  template: `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:"`"})]}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`    <div class="h-64">`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`      <AggregationChart [aggregation]="formats()" label="Documents" (itemSelected)="onSelect($event)" />`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`    </div>`})}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:"  `"}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`,`})]}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`})`})}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`export`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:` class`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:` SampleComponent`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` {`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`  readonly`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#E36209`,"--shiki-dark":`#FFAB70`},children:` formats`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:` =`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:` signal`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`<`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:`AggregationLike`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:` |`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#005CC5`,"--shiki-dark":`#79B8FF`},children:` undefined`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`>(`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#005CC5`,"--shiki-dark":`#79B8FF`},children:`undefined`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`);`})]}),`
`,(0,n.jsx)(t.span,{className:`line`}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`  protected`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:` onSelect`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`(`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#E36209`,"--shiki-dark":`#FFAB70`},children:`label`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`:`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#005CC5`,"--shiki-dark":`#79B8FF`},children:` string`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`) {`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`    console.`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:`log`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`(`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`"Filter on"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`, label);`})]}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`  }`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`}`})})]})})})})}),`
`,(0,n.jsx)(t.h2,{id:`how-it-works`,children:`How it works`}),`
`,(0,n.jsxs)(t.p,{children:[(0,n.jsx)(t.code,{children:`<AggregationChart>`}),` does three things only: `,(0,n.jsx)(t.code,{children:`toSeries()`}),` turns the aggregation into two parallel arrays
(pure, testable, no dependency of its own), a `,(0,n.jsx)(t.code,{children:`computed()`}),` builds a Chart.js `,(0,n.jsx)(t.code,{children:`ChartConfiguration`}),` from them, and
`,(0,n.jsx)(t.a,{href:`#chartcanvas-the-shared-lifecycle`,children:(0,n.jsx)(t.code,{children:`<ChartCanvas>`})}),` owns the actual canvas lifecycle. It never fetches and
never touches the DOM directly.`]}),`
`,(0,n.jsxs)(t.h3,{id:`chartcanvas--the-shared-lifecycle`,children:[(0,n.jsx)(t.code,{children:`<ChartCanvas>`}),` — the shared lifecycle`]}),`
`,(0,n.jsxs)(t.p,{children:[`Every chart in this entry point renders through the same `,(0,n.jsx)(t.code,{children:`<ChartCanvas>`}),`, which enforces four rules no caller
has to think about: create the Chart.js instance only after the first render (a canvas created earlier
measures as 0×0); always destroy it on teardown; rebuild when the chart `,(0,n.jsx)(t.code,{children:`type`}),` changes (Chart.js cannot swap
controllers on a live instance); and rebuild when the color theme flips (`,(0,n.jsx)(t.code,{children:`Chart.defaults`}),` is read once, at
construction).`]}),`
`,(0,n.jsxs)(t.p,{children:[(0,n.jsx)(t.strong,{children:`The host must have a resolved height`}),` — Chart.js measures the canvas' parent box, and a blank chart is
almost always a container with no height (`,(0,n.jsx)(t.code,{children:`class="h-64"`}),` above).`]}),`
`,(0,n.jsx)(t.h2,{id:`options`,children:`Options`}),`
`,(0,n.jsx)(d,{type:{aggregation:{type:`AggregationLike | undefined`,description:`The aggregation to render.`},type:{type:`"bar" | "pie" | "doughnut"`,default:`"bar"`,description:`Chart type.`},label:{type:`string`,default:`""`,description:`Dataset label, shown in the legend and the tooltip.`},limit:{type:`number`,default:`10`,description:`Items kept, largest first. Charts stop being readable long before the data runs out.`},asPercentage:{type:`boolean`,default:`false`,description:`Plot each item as a share of the total instead of a raw count.`},weightField:{type:`string | undefined`,description:`Read operatorResults[weightField] instead of count — for an average response time, say.`},emptyLabel:{type:`string`,default:`"No data"`,description:`Shown when the aggregation resolves to no items.`}}}),`
`,(0,n.jsx)(t.h2,{id:`pitfalls`,children:`Pitfalls`}),`
`,(0,n.jsxs)(i,{children:[(0,n.jsx)(r,{title:`The chart area stays blank`,children:(0,n.jsxs)(t.p,{children:[`Almost always a container with no resolved height — Chart.js sizes the canvas from its parent's box. Give the
host (or its wrapper) an explicit height, as the examples on this page do with `,(0,n.jsx)(t.code,{children:`class="h-64"`}),`.`]})}),(0,n.jsx)(r,{title:`Setting scales.x.type = "time" throws at runtime, even though it compiled`,children:(0,n.jsxs)(t.p,{children:[`This library ships no date adapter, and Chart.js only validates that at runtime, not at compile time. Every
chart in this entry point uses a `,(0,n.jsx)(t.code,{children:`category`}),` axis instead — see
`,(0,n.jsx)(t.a,{href:`/atomic-angular/dataviz/aggregation-timeline`,children:`Aggregation Timeline`}),` for the time-series case.`]})})]}),`
`,(0,n.jsx)(t.h2,{id:`whats-next`,children:`What's next`}),`
`,(0,n.jsxs)(s,{children:[(0,n.jsx)(o,{title:`Aggregation Timeline`,href:`/atomic-angular/dataviz/aggregation-timeline`,children:(0,n.jsx)(t.p,{children:`A time series with a drag-to-select range brush, on the same ChartCanvas foundation.`})}),(0,n.jsx)(o,{title:`Aggregation Heatmap`,href:`/atomic-angular/dataviz/aggregation-heatmap`,children:(0,n.jsx)(t.p,{children:`A two-dimensional distribution on canvas, for matrices too large for the DOM.`})})]})]})}function c(e={}){let{wrapper:t}=e.components||{};return t?(0,n.jsx)(t,{...e,children:(0,n.jsx)(s,{...e})}):s(e)}function l(e,t){throw Error(`Expected `+(t?`component`:`object`)+" `"+e+"` to be defined: you likely forgot to import, pass, or provide it.")}export{i as _markdown,c as default,r as frontmatter,a as structuredData,o as toc};