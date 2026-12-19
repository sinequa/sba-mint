import{r as e}from"./rolldown-runtime-XKyaHtl9.js";import{t}from"./jsx-runtime-LKYXHABd.js";var n=e(t()),r={title:`Data visualization`,description:`Render a Sinequa aggregation as a heatmap, a tag or word cloud, or a Chart.js bar/pie/doughnut/timeline — all in controlled mode, like <Aggregation>.`,icon:`ChartColumn`},i=`

Every component here follows the same contract as [\`<Aggregation>\`](/atomic-angular/filters/aggregation) in controlled
mode: it takes an \`aggregation\` (or \`aggregations\`) input, never reads or writes \`QueryParamsStore\` /
\`AggregationsStore\`, and reports interactions through outputs. A chart is therefore interchangeable with a
list facet — feed it from \`AggregationsStore\`, from \`QueryService.search()\` or from \`fetchQuery()\`, whichever
suits, and wire its output back into a filter the same way.

<Callout title="Two entry points">
  \`Heatmap\`, \`TagCloud\` and \`WordCloud\` need no charting dependency and ship from the main
  \`@sinequa/atomic-angular\` entry point. \`AggregationChart\`, \`AggregationTimeline\` and \`AggregationHeatmap\` are
  built on Chart.js, an **optional peer dependency** — they ship from a separate
  \`@sinequa/atomic-angular/charts\` entry point (and, for the matrix-based heatmap, a further
  \`@sinequa/atomic-angular/charts/heatmap\`), so an application that never imports from there never needs
  \`chart.js\` installed.
</Callout>

## What's next [#whats-next]

<Cards>
  <Card title="Heatmap" href="/atomic-angular/dataviz/heatmap">
    A two-dimensional distribution as a CSS grid — no dependency, accessible, clickable axis labels.
  </Card>

  <Card title="Tag Cloud" href="/atomic-angular/dataviz/tag-cloud">
    Aggregation values as a wrapping list of tags, sized by count.
  </Card>

  <Card title="Word Cloud" href="/atomic-angular/dataviz/word-cloud">
    The same data, packed into a compact spiral layout.
  </Card>

  <Card title="Aggregation Chart" href="/atomic-angular/dataviz/aggregation-chart">
    A bar, pie or doughnut chart, from the Chart.js entry point.
  </Card>

  <Card title="Aggregation Timeline" href="/atomic-angular/dataviz/aggregation-timeline">
    A time series with a drag-to-select range brush.
  </Card>

  <Card title="Aggregation Heatmap" href="/atomic-angular/dataviz/aggregation-heatmap">
    The canvas sibling of Heatmap, for matrices too large for the DOM.
  </Card>
</Cards>
`,a={contents:[{heading:void 0,content:"Every component here follows the same contract as `<Aggregation>` in controlled\nmode: it takes an `aggregation` (or `aggregations`) input, never reads or writes `QueryParamsStore` /\n`AggregationsStore`, and reports interactions through outputs. A chart is therefore interchangeable with a\nlist facet — feed it from `AggregationsStore`, from `QueryService.search()` or from `fetchQuery()`, whichever\nsuits, and wire its output back into a filter the same way."},{heading:void 0,content:"`Heatmap`, `TagCloud` and `WordCloud` need no charting dependency and ship from the main\n`@sinequa/atomic-angular` entry point. `AggregationChart`, `AggregationTimeline` and `AggregationHeatmap` are\nbuilt on Chart.js, an **optional peer dependency** — they ship from a separate\n`@sinequa/atomic-angular/charts` entry point (and, for the matrix-based heatmap, a further\n`@sinequa/atomic-angular/charts/heatmap`), so an application that never imports from there never needs\n`chart.js` installed."},{heading:`whats-next`,content:`A two-dimensional distribution as a CSS grid — no dependency, accessible, clickable axis labels.`},{heading:`whats-next`,content:`Aggregation values as a wrapping list of tags, sized by count.`},{heading:`whats-next`,content:`The same data, packed into a compact spiral layout.`},{heading:`whats-next`,content:`A bar, pie or doughnut chart, from the Chart.js entry point.`},{heading:`whats-next`,content:`A time series with a drag-to-select range brush.`},{heading:`whats-next`,content:`The canvas sibling of Heatmap, for matrices too large for the DOM.`}],headings:[{id:`whats-next`,content:`What's next`}]},o=[{depth:2,url:`#whats-next`,title:(0,n.jsx)(n.Fragment,{children:`What's next`})}];function s(e){let t={a:`a`,code:`code`,h2:`h2`,p:`p`,strong:`strong`,...e.components},{Callout:r,Card:i,Cards:a}=t;return r||l(`Callout`,!0),i||l(`Card`,!0),a||l(`Cards`,!0),(0,n.jsxs)(n.Fragment,{children:[(0,n.jsxs)(t.p,{children:[`Every component here follows the same contract as `,(0,n.jsx)(t.a,{href:`/atomic-angular/filters/aggregation`,children:(0,n.jsx)(t.code,{children:`<Aggregation>`})}),` in controlled
mode: it takes an `,(0,n.jsx)(t.code,{children:`aggregation`}),` (or `,(0,n.jsx)(t.code,{children:`aggregations`}),`) input, never reads or writes `,(0,n.jsx)(t.code,{children:`QueryParamsStore`}),` /
`,(0,n.jsx)(t.code,{children:`AggregationsStore`}),`, and reports interactions through outputs. A chart is therefore interchangeable with a
list facet — feed it from `,(0,n.jsx)(t.code,{children:`AggregationsStore`}),`, from `,(0,n.jsx)(t.code,{children:`QueryService.search()`}),` or from `,(0,n.jsx)(t.code,{children:`fetchQuery()`}),`, whichever
suits, and wire its output back into a filter the same way.`]}),`
`,(0,n.jsx)(r,{title:`Two entry points`,children:(0,n.jsxs)(t.p,{children:[(0,n.jsx)(t.code,{children:`Heatmap`}),`, `,(0,n.jsx)(t.code,{children:`TagCloud`}),` and `,(0,n.jsx)(t.code,{children:`WordCloud`}),` need no charting dependency and ship from the main
`,(0,n.jsx)(t.code,{children:`@sinequa/atomic-angular`}),` entry point. `,(0,n.jsx)(t.code,{children:`AggregationChart`}),`, `,(0,n.jsx)(t.code,{children:`AggregationTimeline`}),` and `,(0,n.jsx)(t.code,{children:`AggregationHeatmap`}),` are
built on Chart.js, an `,(0,n.jsx)(t.strong,{children:`optional peer dependency`}),` — they ship from a separate
`,(0,n.jsx)(t.code,{children:`@sinequa/atomic-angular/charts`}),` entry point (and, for the matrix-based heatmap, a further
`,(0,n.jsx)(t.code,{children:`@sinequa/atomic-angular/charts/heatmap`}),`), so an application that never imports from there never needs
`,(0,n.jsx)(t.code,{children:`chart.js`}),` installed.`]})}),`
`,(0,n.jsx)(t.h2,{id:`whats-next`,children:`What's next`}),`
`,(0,n.jsxs)(a,{children:[(0,n.jsx)(i,{title:`Heatmap`,href:`/atomic-angular/dataviz/heatmap`,children:(0,n.jsx)(t.p,{children:`A two-dimensional distribution as a CSS grid — no dependency, accessible, clickable axis labels.`})}),(0,n.jsx)(i,{title:`Tag Cloud`,href:`/atomic-angular/dataviz/tag-cloud`,children:(0,n.jsx)(t.p,{children:`Aggregation values as a wrapping list of tags, sized by count.`})}),(0,n.jsx)(i,{title:`Word Cloud`,href:`/atomic-angular/dataviz/word-cloud`,children:(0,n.jsx)(t.p,{children:`The same data, packed into a compact spiral layout.`})}),(0,n.jsx)(i,{title:`Aggregation Chart`,href:`/atomic-angular/dataviz/aggregation-chart`,children:(0,n.jsx)(t.p,{children:`A bar, pie or doughnut chart, from the Chart.js entry point.`})}),(0,n.jsx)(i,{title:`Aggregation Timeline`,href:`/atomic-angular/dataviz/aggregation-timeline`,children:(0,n.jsx)(t.p,{children:`A time series with a drag-to-select range brush.`})}),(0,n.jsx)(i,{title:`Aggregation Heatmap`,href:`/atomic-angular/dataviz/aggregation-heatmap`,children:(0,n.jsx)(t.p,{children:`The canvas sibling of Heatmap, for matrices too large for the DOM.`})})]})]})}function c(e={}){let{wrapper:t}=e.components||{};return t?(0,n.jsx)(t,{...e,children:(0,n.jsx)(s,{...e})}):s(e)}function l(e,t){throw Error(`Expected `+(t?`component`:`object`)+" `"+e+"` to be defined: you likely forgot to import, pass, or provide it.")}export{i as _markdown,c as default,r as frontmatter,a as structuredData,o as toc};