import{r as e}from"./rolldown-runtime-XKyaHtl9.js";import{t}from"./jsx-runtime-LKYXHABd.js";var n=e(t()),r={title:`Query and results`,description:`What happens between a URL and a rendered result list — the gate that decides whether the server is asked at all, the infinite query, and the two failures that used to look like success.`,icon:`ListOrdered`},i=`

No component in Mint calls the search endpoint. A search page describes what it wants, a gate
decides whether that description is worth sending, and a query hook does the rest — caching,
paging and error handling included. Knowing where each step lives is what makes the page
predictable.

<Callout title="Concept — query web service">
  A **query web service** is a named search configuration on the server: which index it looks at,
  which aggregations it computes, how many rows a page holds, and whether it accepts a search with
  no text at all. A query carries its \`name\` — that is the web service, never the text being
  searched for.
</Callout>

## How it works [#how-it-works]

Five steps, and two of them can stop everything.

<Mermaid
  svg="<svg xmlns=&#x22;http://www.w3.org/2000/svg&#x22; viewBox=&#x22;0 0 750.8584999999998 1141.5379999999998&#x22; width=&#x22;750.8584999999998&#x22; height=&#x22;1141.5379999999998&#x22; style=&#x22;--bg:var(--color-fd-card);--fg:var(--color-fd-foreground);--line:var(--color-fd-muted-foreground);--accent:var(--color-fd-primary);--muted:var(--color-fd-muted-foreground);--surface:var(--color-fd-secondary);--border:color-mix(in oklab, var(--color-fd-muted-foreground) 70%, var(--color-fd-border))&#x22;>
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
<polyline class=&#x22;edge&#x22; data-from=&#x22;A&#x22; data-to=&#x22;B&#x22; data-style=&#x22;solid&#x22; data-arrow-start=&#x22;false&#x22; data-arrow-end=&#x22;true&#x22; points=&#x22;312.926,44.900000000000006 312.926,92.9&#x22; fill=&#x22;none&#x22; stroke=&#x22;var(--_line)&#x22; stroke-width=&#x22;1&#x22; marker-end=&#x22;url(#arrowhead)&#x22; />
<polyline class=&#x22;edge&#x22; data-from=&#x22;B&#x22; data-to=&#x22;C&#x22; data-style=&#x22;solid&#x22; data-arrow-start=&#x22;false&#x22; data-arrow-end=&#x22;true&#x22; points=&#x22;312.926,129.8 312.926,177.8&#x22; fill=&#x22;none&#x22; stroke=&#x22;var(--_line)&#x22; stroke-width=&#x22;1&#x22; marker-end=&#x22;url(#arrowhead)&#x22; />
<polyline class=&#x22;edge&#x22; data-from=&#x22;C&#x22; data-to=&#x22;D&#x22; data-style=&#x22;solid&#x22; data-arrow-start=&#x22;false&#x22; data-arrow-end=&#x22;true&#x22; points=&#x22;312.926,214.70000000000002 312.926,262.7000000000001&#x22; fill=&#x22;none&#x22; stroke=&#x22;var(--_line)&#x22; stroke-width=&#x22;1&#x22; marker-end=&#x22;url(#arrowhead)&#x22; />
<polyline class=&#x22;edge&#x22; data-from=&#x22;D&#x22; data-to=&#x22;E&#x22; data-style=&#x22;solid&#x22; data-arrow-start=&#x22;false&#x22; data-arrow-end=&#x22;true&#x22; data-label=&#x22;no&#x22; points=&#x22;288.34933333333333,385.5833333333334 288.34933333333333,775.138 168.65349999999998,775.138 168.65349999999998,855.438&#x22; fill=&#x22;none&#x22; stroke=&#x22;var(--_line)&#x22; stroke-width=&#x22;1&#x22; marker-end=&#x22;url(#arrowhead)&#x22; />
<polyline class=&#x22;edge&#x22; data-from=&#x22;D&#x22; data-to=&#x22;F&#x22; data-style=&#x22;solid&#x22; data-arrow-start=&#x22;false&#x22; data-arrow-end=&#x22;true&#x22; data-label=&#x22;yes&#x22; points=&#x22;337.50266666666664,385.5833333333333 337.50266666666664,422.15999999999997 457.19849999999997,422.15999999999997 457.19849999999997,502.46000000000004&#x22; fill=&#x22;none&#x22; stroke=&#x22;var(--_line)&#x22; stroke-width=&#x22;1&#x22; marker-end=&#x22;url(#arrowhead)&#x22; />
<polyline class=&#x22;edge&#x22; data-from=&#x22;F&#x22; data-to=&#x22;G&#x22; data-style=&#x22;solid&#x22; data-arrow-start=&#x22;false&#x22; data-arrow-end=&#x22;true&#x22; points=&#x22;457.19849999999997,539.36 457.19849999999997,587.36&#x22; fill=&#x22;none&#x22; stroke=&#x22;var(--_line)&#x22; stroke-width=&#x22;1&#x22; marker-end=&#x22;url(#arrowhead)&#x22; />
<polyline class=&#x22;edge&#x22; data-from=&#x22;G&#x22; data-to=&#x22;H&#x22; data-style=&#x22;solid&#x22; data-arrow-start=&#x22;false&#x22; data-arrow-end=&#x22;true&#x22; points=&#x22;457.19849999999997,624.26 457.19849999999997,672.26&#x22; fill=&#x22;none&#x22; stroke=&#x22;var(--_line)&#x22; stroke-width=&#x22;1&#x22; marker-end=&#x22;url(#arrowhead)&#x22; />
<polyline class=&#x22;edge&#x22; data-from=&#x22;H&#x22; data-to=&#x22;I&#x22; data-style=&#x22;solid&#x22; data-arrow-start=&#x22;false&#x22; data-arrow-end=&#x22;true&#x22; data-label=&#x22;yes&#x22; points=&#x22;420.5188333333333,855.6583333333333 420.5188333333333,928.338 349.976,928.338 349.976,1008.6379999999999&#x22; fill=&#x22;none&#x22; stroke=&#x22;var(--_line)&#x22; stroke-width=&#x22;1&#x22; marker-end=&#x22;url(#arrowhead)&#x22; />
<polyline class=&#x22;edge&#x22; data-from=&#x22;H&#x22; data-to=&#x22;J&#x22; data-style=&#x22;solid&#x22; data-arrow-start=&#x22;false&#x22; data-arrow-end=&#x22;true&#x22; data-label=&#x22;no&#x22; points=&#x22;493.87816666666663,855.6583333333333 493.87816666666663,928.338 564.421,928.338 564.421,1008.6379999999999&#x22; fill=&#x22;none&#x22; stroke=&#x22;var(--_line)&#x22; stroke-width=&#x22;1&#x22; marker-end=&#x22;url(#arrowhead)&#x22; />
<polyline class=&#x22;edge&#x22; data-from=&#x22;J&#x22; data-to=&#x22;K&#x22; data-style=&#x22;solid&#x22; data-arrow-start=&#x22;false&#x22; data-arrow-end=&#x22;true&#x22; points=&#x22;564.421,1045.5379999999998 564.421,1093.5379999999998&#x22; fill=&#x22;none&#x22; stroke=&#x22;var(--_line)&#x22; stroke-width=&#x22;1&#x22; marker-end=&#x22;url(#arrowhead)&#x22; />
<g class=&#x22;edge-label&#x22; data-from=&#x22;D&#x22; data-to=&#x22;E&#x22; data-label=&#x22;no&#x22;>
  <rect x=&#x22;153.6535&#x22; y=&#x22;782.138&#x22; width=&#x22;29.53&#x22; height=&#x22;30.3&#x22; rx=&#x22;2&#x22; ry=&#x22;2&#x22; fill=&#x22;var(--bg)&#x22; stroke=&#x22;var(--_inner-stroke)&#x22; stroke-width=&#x22;1&#x22; />
  <text x=&#x22;168.4185&#x22; y=&#x22;797.288&#x22; text-anchor=&#x22;middle&#x22; font-size=&#x22;11&#x22; font-weight=&#x22;400&#x22; fill=&#x22;var(--_text-sec)&#x22; dy=&#x22;3.8499999999999996&#x22;>no</text>
</g>
<g class=&#x22;edge-label&#x22; data-from=&#x22;D&#x22; data-to=&#x22;F&#x22; data-label=&#x22;yes&#x22;>
  <rect x=&#x22;439.19849999999997&#x22; y=&#x22;429.15999999999997&#x22; width=&#x22;35.47&#x22; height=&#x22;30.3&#x22; rx=&#x22;2&#x22; ry=&#x22;2&#x22; fill=&#x22;var(--bg)&#x22; stroke=&#x22;var(--_inner-stroke)&#x22; stroke-width=&#x22;1&#x22; />
  <text x=&#x22;456.9335&#x22; y=&#x22;444.30999999999995&#x22; text-anchor=&#x22;middle&#x22; font-size=&#x22;11&#x22; font-weight=&#x22;400&#x22; fill=&#x22;var(--_text-sec)&#x22; dy=&#x22;3.8499999999999996&#x22;>yes</text>
</g>
<g class=&#x22;edge-label&#x22; data-from=&#x22;H&#x22; data-to=&#x22;I&#x22; data-label=&#x22;yes&#x22;>
  <rect x=&#x22;331.976&#x22; y=&#x22;935.338&#x22; width=&#x22;35.47&#x22; height=&#x22;30.3&#x22; rx=&#x22;2&#x22; ry=&#x22;2&#x22; fill=&#x22;var(--bg)&#x22; stroke=&#x22;var(--_inner-stroke)&#x22; stroke-width=&#x22;1&#x22; />
  <text x=&#x22;349.711&#x22; y=&#x22;950.4879999999999&#x22; text-anchor=&#x22;middle&#x22; font-size=&#x22;11&#x22; font-weight=&#x22;400&#x22; fill=&#x22;var(--_text-sec)&#x22; dy=&#x22;3.8499999999999996&#x22;>yes</text>
</g>
<g class=&#x22;edge-label&#x22; data-from=&#x22;H&#x22; data-to=&#x22;J&#x22; data-label=&#x22;no&#x22;>
  <rect x=&#x22;549.421&#x22; y=&#x22;935.338&#x22; width=&#x22;29.53&#x22; height=&#x22;30.3&#x22; rx=&#x22;2&#x22; ry=&#x22;2&#x22; fill=&#x22;var(--bg)&#x22; stroke=&#x22;var(--_inner-stroke)&#x22; stroke-width=&#x22;1&#x22; />
  <text x=&#x22;564.186&#x22; y=&#x22;950.4879999999999&#x22; text-anchor=&#x22;middle&#x22; font-size=&#x22;11&#x22; font-weight=&#x22;400&#x22; fill=&#x22;var(--_text-sec)&#x22; dy=&#x22;3.8499999999999996&#x22;>no</text>
</g>
<g class=&#x22;node&#x22; data-id=&#x22;A&#x22; data-label=&#x22;URL parameters&#x22; data-shape=&#x22;rectangle&#x22;>
  <rect x=&#x22;243.41549999999998&#x22; y=&#x22;8&#x22; width=&#x22;139.021&#x22; height=&#x22;36.900000000000006&#x22; rx=&#x22;0&#x22; ry=&#x22;0&#x22; fill=&#x22;var(--_node-fill)&#x22; stroke=&#x22;var(--_node-stroke)&#x22; stroke-width=&#x22;0.75&#x22; />
  <text x=&#x22;312.926&#x22; y=&#x22;26.450000000000003&#x22; text-anchor=&#x22;middle&#x22; font-size=&#x22;13&#x22; font-weight=&#x22;500&#x22; fill=&#x22;var(--_text)&#x22; dy=&#x22;4.55&#x22;>URL parameters</text>
</g>
<g class=&#x22;node&#x22; data-id=&#x22;B&#x22; data-label=&#x22;input signals, via withComponentInputBinding()&#x22; data-shape=&#x22;rectangle&#x22;>
  <rect x=&#x22;158.94150000000002&#x22; y=&#x22;92.9&#x22; width=&#x22;307.96899999999994&#x22; height=&#x22;36.900000000000006&#x22; rx=&#x22;0&#x22; ry=&#x22;0&#x22; fill=&#x22;var(--_node-fill)&#x22; stroke=&#x22;var(--_node-stroke)&#x22; stroke-width=&#x22;0.75&#x22; />
  <text x=&#x22;312.926&#x22; y=&#x22;111.35000000000001&#x22; text-anchor=&#x22;middle&#x22; font-size=&#x22;13&#x22; font-weight=&#x22;500&#x22; fill=&#x22;var(--_text)&#x22; dy=&#x22;4.55&#x22;>input signals, via withComponentInputBinding()</text>
</g>
<g class=&#x22;node&#x22; data-id=&#x22;C&#x22; data-label=&#x22;QueryParamsStore&#x22; data-shape=&#x22;rectangle&#x22;>
  <rect x=&#x22;234.15299999999996&#x22; y=&#x22;177.8&#x22; width=&#x22;157.546&#x22; height=&#x22;36.900000000000006&#x22; rx=&#x22;0&#x22; ry=&#x22;0&#x22; fill=&#x22;var(--_node-fill)&#x22; stroke=&#x22;var(--_node-stroke)&#x22; stroke-width=&#x22;0.75&#x22; />
  <text x=&#x22;312.92599999999993&#x22; y=&#x22;196.25&#x22; text-anchor=&#x22;middle&#x22; font-size=&#x22;13&#x22; font-weight=&#x22;500&#x22; fill=&#x22;var(--_text)&#x22; dy=&#x22;4.55&#x22;>QueryParamsStore</text>
</g>
<g class=&#x22;node&#x22; data-id=&#x22;D&#x22; data-label=&#x22;canSearch()?&#x22; data-shape=&#x22;diamond&#x22;>
  <polygon points=&#x22;312.92599999999993,262.70000000000005 386.65599999999995,336.43000000000006 312.92599999999993,410.1600000000001 239.19599999999994,336.43000000000006&#x22; fill=&#x22;var(--_node-fill)&#x22; stroke=&#x22;var(--_node-stroke)&#x22; stroke-width=&#x22;0.75&#x22; />
  <text x=&#x22;312.92599999999993&#x22; y=&#x22;336.43000000000006&#x22; text-anchor=&#x22;middle&#x22; font-size=&#x22;13&#x22; font-weight=&#x22;500&#x22; fill=&#x22;var(--_text)&#x22; dy=&#x22;4.55&#x22;>canSearch()?</text>
</g>
<g class=&#x22;node&#x22; data-id=&#x22;E&#x22; data-label=&#x22;nothing below the search field renders, one toast&#x22; data-shape=&#x22;rectangle&#x22;>
  <rect x=&#x22;8&#x22; y=&#x22;855.438&#x22; width=&#x22;321.30699999999996&#x22; height=&#x22;36.900000000000006&#x22; rx=&#x22;0&#x22; ry=&#x22;0&#x22; fill=&#x22;var(--_node-fill)&#x22; stroke=&#x22;var(--_node-stroke)&#x22; stroke-width=&#x22;0.75&#x22; />
  <text x=&#x22;168.65349999999998&#x22; y=&#x22;873.888&#x22; text-anchor=&#x22;middle&#x22; font-size=&#x22;13&#x22; font-weight=&#x22;500&#x22; fill=&#x22;var(--_text)&#x22; dy=&#x22;4.55&#x22;>nothing below the search field renders, one toast</text>
</g>
<g class=&#x22;node&#x22; data-id=&#x22;F&#x22; data-label=&#x22;injectInfiniteQuery, enabled&#x22; data-shape=&#x22;rectangle&#x22;>
  <rect x=&#x22;357.30699999999996&#x22; y=&#x22;502.46000000000004&#x22; width=&#x22;199.783&#x22; height=&#x22;36.900000000000006&#x22; rx=&#x22;0&#x22; ry=&#x22;0&#x22; fill=&#x22;var(--_node-fill)&#x22; stroke=&#x22;var(--_node-stroke)&#x22; stroke-width=&#x22;0.75&#x22; />
  <text x=&#x22;457.19849999999997&#x22; y=&#x22;520.9100000000001&#x22; text-anchor=&#x22;middle&#x22; font-size=&#x22;13&#x22; font-weight=&#x22;500&#x22; fill=&#x22;var(--_text)&#x22; dy=&#x22;4.55&#x22;>injectInfiniteQuery, enabled</text>
</g>
<g class=&#x22;node&#x22; data-id=&#x22;G&#x22; data-label=&#x22;fetchServerPage&#x22; data-shape=&#x22;rectangle&#x22;>
  <rect x=&#x22;385.0945&#x22; y=&#x22;587.36&#x22; width=&#x22;144.208&#x22; height=&#x22;36.900000000000006&#x22; rx=&#x22;0&#x22; ry=&#x22;0&#x22; fill=&#x22;var(--_node-fill)&#x22; stroke=&#x22;var(--_node-stroke)&#x22; stroke-width=&#x22;0.75&#x22; />
  <text x=&#x22;457.19849999999997&#x22; y=&#x22;605.8100000000001&#x22; text-anchor=&#x22;middle&#x22; font-size=&#x22;13&#x22; font-weight=&#x22;500&#x22; fill=&#x22;var(--_text)&#x22; dy=&#x22;4.55&#x22;>fetchServerPage</text>
</g>
<g class=&#x22;node&#x22; data-id=&#x22;H&#x22; data-label=&#x22;the server would refuse it?&#x22; data-shape=&#x22;diamond&#x22;>
  <polygon points=&#x22;457.19849999999997,672.26 567.2375,782.299 457.19849999999997,892.338 347.1595,782.299&#x22; fill=&#x22;var(--_node-fill)&#x22; stroke=&#x22;var(--_node-stroke)&#x22; stroke-width=&#x22;0.75&#x22; />
  <text x=&#x22;457.19849999999997&#x22; y=&#x22;782.299&#x22; text-anchor=&#x22;middle&#x22; font-size=&#x22;13&#x22; font-weight=&#x22;500&#x22; fill=&#x22;var(--_text)&#x22; dy=&#x22;4.55&#x22;>the server would refuse it?</text>
</g>
<g class=&#x22;node&#x22; data-id=&#x22;I&#x22; data-label=&#x22;reject — no request leaves&#x22; data-shape=&#x22;rectangle&#x22;>
  <rect x=&#x22;253.41899999999995&#x22; y=&#x22;1008.6379999999999&#x22; width=&#x22;193.114&#x22; height=&#x22;36.900000000000006&#x22; rx=&#x22;0&#x22; ry=&#x22;0&#x22; fill=&#x22;var(--_node-fill)&#x22; stroke=&#x22;var(--_node-stroke)&#x22; stroke-width=&#x22;0.75&#x22; />
  <text x=&#x22;349.97599999999994&#x22; y=&#x22;1027.088&#x22; text-anchor=&#x22;middle&#x22; font-size=&#x22;13&#x22; font-weight=&#x22;500&#x22; fill=&#x22;var(--_text)&#x22; dy=&#x22;4.55&#x22;>reject — no request leaves</text>
</g>
<g class=&#x22;node&#x22; data-id=&#x22;J&#x22; data-label=&#x22;QueryService.search()&#x22; data-shape=&#x22;rectangle&#x22;>
  <rect x=&#x22;474.533&#x22; y=&#x22;1008.6379999999999&#x22; width=&#x22;179.77599999999998&#x22; height=&#x22;36.900000000000006&#x22; rx=&#x22;0&#x22; ry=&#x22;0&#x22; fill=&#x22;var(--_node-fill)&#x22; stroke=&#x22;var(--_node-stroke)&#x22; stroke-width=&#x22;0.75&#x22; />
  <text x=&#x22;564.421&#x22; y=&#x22;1027.088&#x22; text-anchor=&#x22;middle&#x22; font-size=&#x22;13&#x22; font-weight=&#x22;500&#x22; fill=&#x22;var(--_text)&#x22; dy=&#x22;4.55&#x22;>QueryService.search()</text>
</g>
<g class=&#x22;node&#x22; data-id=&#x22;K&#x22; data-label=&#x22;records, aggregations — into the stores, then rendered&#x22; data-shape=&#x22;rectangle&#x22;>
  <rect x=&#x22;385.98350000000005&#x22; y=&#x22;1093.5379999999998&#x22; width=&#x22;356.87499999999983&#x22; height=&#x22;36.900000000000006&#x22; rx=&#x22;0&#x22; ry=&#x22;0&#x22; fill=&#x22;var(--_node-fill)&#x22; stroke=&#x22;var(--_node-stroke)&#x22; stroke-width=&#x22;0.75&#x22; />
  <text x=&#x22;564.4209999999999&#x22; y=&#x22;1111.9879999999998&#x22; text-anchor=&#x22;middle&#x22; font-size=&#x22;13&#x22; font-weight=&#x22;500&#x22; fill=&#x22;var(--_text)&#x22; dy=&#x22;4.55&#x22;>records, aggregations — into the stores, then rendered</text>
</g>
</svg>"
  chart="flowchart TD
  A[&#x22;URL parameters&#x22;] --> B[&#x22;input signals, via withComponentInputBinding()&#x22;]
  B --> C[&#x22;QueryParamsStore&#x22;]
  C --> D{&#x22;canSearch()?&#x22;}
  D -->|&#x22;no&#x22;| E[&#x22;nothing below the search field renders, one toast&#x22;]
  D -->|&#x22;yes&#x22;| F[&#x22;injectInfiniteQuery, enabled&#x22;]
  F --> G[&#x22;fetchServerPage&#x22;]
  G --> H{&#x22;the server would refuse it?&#x22;}
  H -->|&#x22;yes&#x22;| I[&#x22;reject — no request leaves&#x22;]
  H -->|&#x22;no&#x22;| J[&#x22;QueryService.search()&#x22;]
  J --> K[&#x22;records, aggregations — into the stores, then rendered&#x22;]"
/>

**The gate is \`canSearch()\`, and it gates the whole page.** When it is false, nothing below the
search field renders: no categories, no filters, no options, no result list.
Because there is no search — and a page rendered around a result that never existed is worse than
an empty one.

**The same rule lives in two places on purpose.** \`canRunQuery()\` is exported from
\`src/config/fetch-server-page.ts\` and used by both the page and the fetch function: one must
render nothing, the other must not fire a request the server would refuse with a 500, and the two
answers must never drift.

The rule is deliberately **not** strict. Text is enough, but so is a basket, and so is an applied
filter — each carries a scope of its own, so a text-less query is legitimate there. Only a query
with nothing at all needs the server's permission. A stricter version once made
\`/search?b=<basket>\` and filter-only searches resolve to "no results" on apps that refuse empty
searches.

**That permission is a backend setting, and it is per query.** It arrives in the app configuration
the client fetches at start-up — \`CCApp.queries[<query-name>].allowEmptySearch\`, a boolean — and
the application reads it through \`appStore.allowEmptySearch(queryName)\`. So two query web services
on the same app can disagree, and the gate answers differently depending on which one the route
resolves to. Nothing in this repository decides it; the administration does.

**Paging is a TanStack infinite query.** The key is the tab, the current parameters and the
impersonation state, so any of the three changing is a different search rather than a mutation of
this one. \`enabled: canSearch()\` is what keeps the request from leaving.

## Recipes [#recipes]

### Read the current result [#read-the-current-result]

The result belongs to the query, not to a store you have to find:

\`\`\`ts title="src/app/pages/search/example.ts" partial
// Inside the search page component.
protected readonly total = computed(() => this.query.data()?.pages.at(0)?.rowCount ?? 0);
protected readonly records = computed(() => this.query.data()?.pages.flatMap(page => page.records ?? []) ?? []);
\`\`\`

\`pages\` is every page fetched so far, in order — flatten it rather than reading the last one, or
infinite scroll shows only the most recent batch.

### Ask for the next page [#ask-for-the-next-page]

\`\`\`ts title="src/app/pages/search/example.ts" partial
protected loadMore(): void {
  if (this.query.hasNextPage() && !this.query.isFetchingNextPage()) {
    void this.query.fetchNextPage();
  }
}
\`\`\`

The guard matters: without it a scroll event fires several overlapping requests for the same page.

### Run a second, independent search [#run-a-second-independent-search]

Give it its own key. Anything sharing a key shares a cache entry, and two searches that differ
only in text with the same key overwrite each other's results.

## Pitfalls [#pitfalls]

<Accordions>
  <Accordion title="A broken backend renders as a page with no results">
    \`QueryService.search()\` **emits even when the request failed**, carrying the error as \`$error\` on
    the result rather than erroring the observable. TanStack Query signals failure by *rejecting*, so
    the two contracts have to be bridged — \`fetchServerPage\` throws \`result.$error\` explicitly.

    Resolve with the empty result instead and a 500 from the server arrives as a page that loaded
    correctly and found nothing. The user reads "no results found" and concludes their search was bad.
  </Accordion>

  <Accordion title="Every render throws, several times a second, until the page is closed">
    The historical shape of this: a refusal that *resolved* with \`{} as Result\`. That cast claims every
    field of the type — \`records\` and \`aggregations\` are not optional in it — while carrying none, so
    TanStack reported a **successful** search. The page then pushed the phantom result into the root
    \`AggregationsStore\`, calling \`update(undefined)\` on a signal typed \`Aggregation[]\`, and every
    consumer reading \`aggregations().length\` — Mint's own and the library's filter bar alike — threw on
    the next render. Once per change-detection tick, for as long as the page stayed open.

    Both refusals in \`fetchServerPage\` now **reject**. "No data" and "data that happens to be empty"
    have to stay tellable apart, and a cast that lies about a type is how they stop being.
  </Accordion>

  <Accordion title="A URL parameter is ignored, and only that one">
    Look for \`??\` where \`||\` was needed. The stores default several fields to the empty string rather
    than to \`undefined\` — \`basket\` is the one that bites — so a nullish fallback keeps \`""\` and never
    reaches the URL value behind it. \`keys.basket || this.b()\` is correct; \`keys.basket ?? this.b()\`
    silently ignores \`?b=\`.

    The general form: \`??\` is right when absent means undefined, wrong when absent means empty.
  </Accordion>

  <Accordion title="The first render fires a search with no text">
    Undefined parameters are **not** an empty search — they mean the URL has not been read yet. The
    page distinguishes the two: \`currentKeys()\` being \`undefined\` disables the query and suppresses the
    toast, because nothing has been refused yet.

    Treating that first tick as an empty search sends a query with no text at all, which is the exact
    request the gate exists to prevent.
  </Accordion>

  <Accordion title="The toast about empty searches shows a translation key">
    \`searchBox.allowEmptySearch\` instead of a sentence. The message is issued while the route is
    resolving, before the component that provides the \`search-box\` translation scope (provided by the library's search box) exists, and
    \`translate\` is synchronous — so it returns the key. \`selectTranslate\` loads the scope and then
    emits, which is why the notification uses it.
  </Accordion>
</Accordions>

## What's next [#whats-next]

<Cards>
  <Card title="The URL as state" href="/mint/search/url-state">
    The eight parameters, and the round trip between the address bar and the store.
  </Card>

  <Card title="Filters and facets" href="/mint/search/filters-and-facets">
    Where the \`filters\` part of a query comes from.
  </Card>

  <Card title="Text and paging, in the library" href="/atomic/search/text-and-paging">
    What the query object itself carries, and how to read pagination back from a result.
  </Card>
</Cards>
`,a={contents:[{heading:void 0,content:`No component in Mint calls the search endpoint. A search page describes what it wants, a gate
decides whether that description is worth sending, and a query hook does the rest — caching,
paging and error handling included. Knowing where each step lives is what makes the page
predictable.`},{heading:void 0,content:`A **query web service** is a named search configuration on the server: which index it looks at,
which aggregations it computes, how many rows a page holds, and whether it accepts a search with
no text at all. A query carries its \`name\` — that is the web service, never the text being
searched for.`},{heading:`how-it-works`,content:`Five steps, and two of them can stop everything.`},{heading:`how-it-works`,content:`**The gate is \`canSearch()\`, and it gates the whole page.** When it is false, nothing below the
search field renders: no categories, no filters, no options, no result list.
Because there is no search — and a page rendered around a result that never existed is worse than
an empty one.`},{heading:`how-it-works`,content:"**The same rule lives in two places on purpose.** `canRunQuery()` is exported from\n`src/config/fetch-server-page.ts` and used by both the page and the fetch function: one must\nrender nothing, the other must not fire a request the server would refuse with a 500, and the two\nanswers must never drift."},{heading:`how-it-works`,content:`The rule is deliberately **not** strict. Text is enough, but so is a basket, and so is an applied
filter — each carries a scope of its own, so a text-less query is legitimate there. Only a query
with nothing at all needs the server's permission. A stricter version once made
\`/search?b=<basket>\` and filter-only searches resolve to "no results" on apps that refuse empty
searches.`},{heading:`how-it-works`,content:`**That permission is a backend setting, and it is per query.** It arrives in the app configuration
the client fetches at start-up — \`CCApp.queries[<query-name>].allowEmptySearch\`, a boolean — and
the application reads it through \`appStore.allowEmptySearch(queryName)\`. So two query web services
on the same app can disagree, and the gate answers differently depending on which one the route
resolves to. Nothing in this repository decides it; the administration does.`},{heading:`how-it-works`,content:`**Paging is a TanStack infinite query.** The key is the tab, the current parameters and the
impersonation state, so any of the three changing is a different search rather than a mutation of
this one. \`enabled: canSearch()\` is what keeps the request from leaving.`},{heading:`read-the-current-result`,content:`The result belongs to the query, not to a store you have to find:`},{heading:`read-the-current-result`,content:"`pages` is every page fetched so far, in order — flatten it rather than reading the last one, or\ninfinite scroll shows only the most recent batch."},{heading:`ask-for-the-next-page`,content:`The guard matters: without it a scroll event fires several overlapping requests for the same page.`},{heading:`run-a-second-independent-search`,content:`Give it its own key. Anything sharing a key shares a cache entry, and two searches that differ
only in text with the same key overwrite each other's results.`},{heading:`pitfalls`,content:"`QueryService.search()` **emits even when the request failed**, carrying the error as `$error` on\nthe result rather than erroring the observable. TanStack Query signals failure by *rejecting*, so\nthe two contracts have to be bridged — `fetchServerPage` throws `result.$error` explicitly."},{heading:`pitfalls`,content:`Resolve with the empty result instead and a 500 from the server arrives as a page that loaded
correctly and found nothing. The user reads "no results found" and concludes their search was bad.`},{heading:`pitfalls`,content:"The historical shape of this: a refusal that *resolved* with `{} as Result`. That cast claims every\nfield of the type — `records` and `aggregations` are not optional in it — while carrying none, so\nTanStack reported a **successful** search. The page then pushed the phantom result into the root\n`AggregationsStore`, calling `update(undefined)` on a signal typed `Aggregation[]`, and every\nconsumer reading `aggregations().length` — Mint's own and the library's filter bar alike — threw on\nthe next render. Once per change-detection tick, for as long as the page stayed open."},{heading:`pitfalls`,content:'Both refusals in `fetchServerPage` now **reject**. "No data" and "data that happens to be empty"\nhave to stay tellable apart, and a cast that lies about a type is how they stop being.'},{heading:`pitfalls`,content:'Look for `??` where `||` was needed. The stores default several fields to the empty string rather\nthan to `undefined` — `basket` is the one that bites — so a nullish fallback keeps `""` and never\nreaches the URL value behind it. `keys.basket || this.b()` is correct; `keys.basket ?? this.b()`\nsilently ignores `?b=`.'},{heading:`pitfalls`,content:"The general form: `??` is right when absent means undefined, wrong when absent means empty."},{heading:`pitfalls`,content:"Undefined parameters are **not** an empty search — they mean the URL has not been read yet. The\npage distinguishes the two: `currentKeys()` being `undefined` disables the query and suppresses the\ntoast, because nothing has been refused yet."},{heading:`pitfalls`,content:`Treating that first tick as an empty search sends a query with no text at all, which is the exact
request the gate exists to prevent.`},{heading:`pitfalls`,content:"`searchBox.allowEmptySearch` instead of a sentence. The message is issued while the route is\nresolving, before the component that provides the `search-box` translation scope (provided by the library's search box) exists, and\n`translate` is synchronous — so it returns the key. `selectTranslate` loads the scope and then\nemits, which is why the notification uses it."},{heading:`whats-next`,content:`The eight parameters, and the round trip between the address bar and the store.`},{heading:`whats-next`,content:"Where the `filters` part of a query comes from."},{heading:`whats-next`,content:`What the query object itself carries, and how to read pagination back from a result.`}],headings:[{id:`how-it-works`,content:`How it works`},{id:`recipes`,content:`Recipes`},{id:`read-the-current-result`,content:`Read the current result`},{id:`ask-for-the-next-page`,content:`Ask for the next page`},{id:`run-a-second-independent-search`,content:`Run a second, independent search`},{id:`pitfalls`,content:`Pitfalls`},{id:`whats-next`,content:`What's next`}]},o=[{depth:2,url:`#how-it-works`,title:(0,n.jsx)(n.Fragment,{children:`How it works`})},{depth:2,url:`#recipes`,title:(0,n.jsx)(n.Fragment,{children:`Recipes`})},{depth:3,url:`#read-the-current-result`,title:(0,n.jsx)(n.Fragment,{children:`Read the current result`})},{depth:3,url:`#ask-for-the-next-page`,title:(0,n.jsx)(n.Fragment,{children:`Ask for the next page`})},{depth:3,url:`#run-a-second-independent-search`,title:(0,n.jsx)(n.Fragment,{children:`Run a second, independent search`})},{depth:2,url:`#pitfalls`,title:(0,n.jsx)(n.Fragment,{children:`Pitfalls`})},{depth:2,url:`#whats-next`,title:(0,n.jsx)(n.Fragment,{children:`What's next`})}];function s(e){let t={code:`code`,em:`em`,h2:`h2`,h3:`h3`,p:`p`,pre:`pre`,span:`span`,strong:`strong`,...e.components},{Accordion:r,Accordions:i,Callout:a,Card:o,Cards:s,Mermaid:c}=t;return r||l(`Accordion`,!0),i||l(`Accordions`,!0),a||l(`Callout`,!0),o||l(`Card`,!0),s||l(`Cards`,!0),c||l(`Mermaid`,!0),(0,n.jsxs)(n.Fragment,{children:[(0,n.jsx)(t.p,{children:`No component in Mint calls the search endpoint. A search page describes what it wants, a gate
decides whether that description is worth sending, and a query hook does the rest — caching,
paging and error handling included. Knowing where each step lives is what makes the page
predictable.`}),`
`,(0,n.jsx)(a,{title:`Concept — query web service`,children:(0,n.jsxs)(t.p,{children:[`A `,(0,n.jsx)(t.strong,{children:`query web service`}),` is a named search configuration on the server: which index it looks at,
which aggregations it computes, how many rows a page holds, and whether it accepts a search with
no text at all. A query carries its `,(0,n.jsx)(t.code,{children:`name`}),` — that is the web service, never the text being
searched for.`]})}),`
`,(0,n.jsx)(t.h2,{id:`how-it-works`,children:`How it works`}),`
`,(0,n.jsx)(t.p,{children:`Five steps, and two of them can stop everything.`}),`
`,(0,n.jsx)(c,{svg:`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 750.8584999999998 1141.5379999999998" width="750.8584999999998" height="1141.5379999999998" style="--bg:var(--color-fd-card);--fg:var(--color-fd-foreground);--line:var(--color-fd-muted-foreground);--accent:var(--color-fd-primary);--muted:var(--color-fd-muted-foreground);--surface:var(--color-fd-secondary);--border:color-mix(in oklab, var(--color-fd-muted-foreground) 70%, var(--color-fd-border))">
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
<polyline class="edge" data-from="A" data-to="B" data-style="solid" data-arrow-start="false" data-arrow-end="true" points="312.926,44.900000000000006 312.926,92.9" fill="none" stroke="var(--_line)" stroke-width="1" marker-end="url(#arrowhead)" />
<polyline class="edge" data-from="B" data-to="C" data-style="solid" data-arrow-start="false" data-arrow-end="true" points="312.926,129.8 312.926,177.8" fill="none" stroke="var(--_line)" stroke-width="1" marker-end="url(#arrowhead)" />
<polyline class="edge" data-from="C" data-to="D" data-style="solid" data-arrow-start="false" data-arrow-end="true" points="312.926,214.70000000000002 312.926,262.7000000000001" fill="none" stroke="var(--_line)" stroke-width="1" marker-end="url(#arrowhead)" />
<polyline class="edge" data-from="D" data-to="E" data-style="solid" data-arrow-start="false" data-arrow-end="true" data-label="no" points="288.34933333333333,385.5833333333334 288.34933333333333,775.138 168.65349999999998,775.138 168.65349999999998,855.438" fill="none" stroke="var(--_line)" stroke-width="1" marker-end="url(#arrowhead)" />
<polyline class="edge" data-from="D" data-to="F" data-style="solid" data-arrow-start="false" data-arrow-end="true" data-label="yes" points="337.50266666666664,385.5833333333333 337.50266666666664,422.15999999999997 457.19849999999997,422.15999999999997 457.19849999999997,502.46000000000004" fill="none" stroke="var(--_line)" stroke-width="1" marker-end="url(#arrowhead)" />
<polyline class="edge" data-from="F" data-to="G" data-style="solid" data-arrow-start="false" data-arrow-end="true" points="457.19849999999997,539.36 457.19849999999997,587.36" fill="none" stroke="var(--_line)" stroke-width="1" marker-end="url(#arrowhead)" />
<polyline class="edge" data-from="G" data-to="H" data-style="solid" data-arrow-start="false" data-arrow-end="true" points="457.19849999999997,624.26 457.19849999999997,672.26" fill="none" stroke="var(--_line)" stroke-width="1" marker-end="url(#arrowhead)" />
<polyline class="edge" data-from="H" data-to="I" data-style="solid" data-arrow-start="false" data-arrow-end="true" data-label="yes" points="420.5188333333333,855.6583333333333 420.5188333333333,928.338 349.976,928.338 349.976,1008.6379999999999" fill="none" stroke="var(--_line)" stroke-width="1" marker-end="url(#arrowhead)" />
<polyline class="edge" data-from="H" data-to="J" data-style="solid" data-arrow-start="false" data-arrow-end="true" data-label="no" points="493.87816666666663,855.6583333333333 493.87816666666663,928.338 564.421,928.338 564.421,1008.6379999999999" fill="none" stroke="var(--_line)" stroke-width="1" marker-end="url(#arrowhead)" />
<polyline class="edge" data-from="J" data-to="K" data-style="solid" data-arrow-start="false" data-arrow-end="true" points="564.421,1045.5379999999998 564.421,1093.5379999999998" fill="none" stroke="var(--_line)" stroke-width="1" marker-end="url(#arrowhead)" />
<g class="edge-label" data-from="D" data-to="E" data-label="no">
  <rect x="153.6535" y="782.138" width="29.53" height="30.3" rx="2" ry="2" fill="var(--bg)" stroke="var(--_inner-stroke)" stroke-width="1" />
  <text x="168.4185" y="797.288" text-anchor="middle" font-size="11" font-weight="400" fill="var(--_text-sec)" dy="3.8499999999999996">no</text>
</g>
<g class="edge-label" data-from="D" data-to="F" data-label="yes">
  <rect x="439.19849999999997" y="429.15999999999997" width="35.47" height="30.3" rx="2" ry="2" fill="var(--bg)" stroke="var(--_inner-stroke)" stroke-width="1" />
  <text x="456.9335" y="444.30999999999995" text-anchor="middle" font-size="11" font-weight="400" fill="var(--_text-sec)" dy="3.8499999999999996">yes</text>
</g>
<g class="edge-label" data-from="H" data-to="I" data-label="yes">
  <rect x="331.976" y="935.338" width="35.47" height="30.3" rx="2" ry="2" fill="var(--bg)" stroke="var(--_inner-stroke)" stroke-width="1" />
  <text x="349.711" y="950.4879999999999" text-anchor="middle" font-size="11" font-weight="400" fill="var(--_text-sec)" dy="3.8499999999999996">yes</text>
</g>
<g class="edge-label" data-from="H" data-to="J" data-label="no">
  <rect x="549.421" y="935.338" width="29.53" height="30.3" rx="2" ry="2" fill="var(--bg)" stroke="var(--_inner-stroke)" stroke-width="1" />
  <text x="564.186" y="950.4879999999999" text-anchor="middle" font-size="11" font-weight="400" fill="var(--_text-sec)" dy="3.8499999999999996">no</text>
</g>
<g class="node" data-id="A" data-label="URL parameters" data-shape="rectangle">
  <rect x="243.41549999999998" y="8" width="139.021" height="36.900000000000006" rx="0" ry="0" fill="var(--_node-fill)" stroke="var(--_node-stroke)" stroke-width="0.75" />
  <text x="312.926" y="26.450000000000003" text-anchor="middle" font-size="13" font-weight="500" fill="var(--_text)" dy="4.55">URL parameters</text>
</g>
<g class="node" data-id="B" data-label="input signals, via withComponentInputBinding()" data-shape="rectangle">
  <rect x="158.94150000000002" y="92.9" width="307.96899999999994" height="36.900000000000006" rx="0" ry="0" fill="var(--_node-fill)" stroke="var(--_node-stroke)" stroke-width="0.75" />
  <text x="312.926" y="111.35000000000001" text-anchor="middle" font-size="13" font-weight="500" fill="var(--_text)" dy="4.55">input signals, via withComponentInputBinding()</text>
</g>
<g class="node" data-id="C" data-label="QueryParamsStore" data-shape="rectangle">
  <rect x="234.15299999999996" y="177.8" width="157.546" height="36.900000000000006" rx="0" ry="0" fill="var(--_node-fill)" stroke="var(--_node-stroke)" stroke-width="0.75" />
  <text x="312.92599999999993" y="196.25" text-anchor="middle" font-size="13" font-weight="500" fill="var(--_text)" dy="4.55">QueryParamsStore</text>
</g>
<g class="node" data-id="D" data-label="canSearch()?" data-shape="diamond">
  <polygon points="312.92599999999993,262.70000000000005 386.65599999999995,336.43000000000006 312.92599999999993,410.1600000000001 239.19599999999994,336.43000000000006" fill="var(--_node-fill)" stroke="var(--_node-stroke)" stroke-width="0.75" />
  <text x="312.92599999999993" y="336.43000000000006" text-anchor="middle" font-size="13" font-weight="500" fill="var(--_text)" dy="4.55">canSearch()?</text>
</g>
<g class="node" data-id="E" data-label="nothing below the search field renders, one toast" data-shape="rectangle">
  <rect x="8" y="855.438" width="321.30699999999996" height="36.900000000000006" rx="0" ry="0" fill="var(--_node-fill)" stroke="var(--_node-stroke)" stroke-width="0.75" />
  <text x="168.65349999999998" y="873.888" text-anchor="middle" font-size="13" font-weight="500" fill="var(--_text)" dy="4.55">nothing below the search field renders, one toast</text>
</g>
<g class="node" data-id="F" data-label="injectInfiniteQuery, enabled" data-shape="rectangle">
  <rect x="357.30699999999996" y="502.46000000000004" width="199.783" height="36.900000000000006" rx="0" ry="0" fill="var(--_node-fill)" stroke="var(--_node-stroke)" stroke-width="0.75" />
  <text x="457.19849999999997" y="520.9100000000001" text-anchor="middle" font-size="13" font-weight="500" fill="var(--_text)" dy="4.55">injectInfiniteQuery, enabled</text>
</g>
<g class="node" data-id="G" data-label="fetchServerPage" data-shape="rectangle">
  <rect x="385.0945" y="587.36" width="144.208" height="36.900000000000006" rx="0" ry="0" fill="var(--_node-fill)" stroke="var(--_node-stroke)" stroke-width="0.75" />
  <text x="457.19849999999997" y="605.8100000000001" text-anchor="middle" font-size="13" font-weight="500" fill="var(--_text)" dy="4.55">fetchServerPage</text>
</g>
<g class="node" data-id="H" data-label="the server would refuse it?" data-shape="diamond">
  <polygon points="457.19849999999997,672.26 567.2375,782.299 457.19849999999997,892.338 347.1595,782.299" fill="var(--_node-fill)" stroke="var(--_node-stroke)" stroke-width="0.75" />
  <text x="457.19849999999997" y="782.299" text-anchor="middle" font-size="13" font-weight="500" fill="var(--_text)" dy="4.55">the server would refuse it?</text>
</g>
<g class="node" data-id="I" data-label="reject — no request leaves" data-shape="rectangle">
  <rect x="253.41899999999995" y="1008.6379999999999" width="193.114" height="36.900000000000006" rx="0" ry="0" fill="var(--_node-fill)" stroke="var(--_node-stroke)" stroke-width="0.75" />
  <text x="349.97599999999994" y="1027.088" text-anchor="middle" font-size="13" font-weight="500" fill="var(--_text)" dy="4.55">reject — no request leaves</text>
</g>
<g class="node" data-id="J" data-label="QueryService.search()" data-shape="rectangle">
  <rect x="474.533" y="1008.6379999999999" width="179.77599999999998" height="36.900000000000006" rx="0" ry="0" fill="var(--_node-fill)" stroke="var(--_node-stroke)" stroke-width="0.75" />
  <text x="564.421" y="1027.088" text-anchor="middle" font-size="13" font-weight="500" fill="var(--_text)" dy="4.55">QueryService.search()</text>
</g>
<g class="node" data-id="K" data-label="records, aggregations — into the stores, then rendered" data-shape="rectangle">
  <rect x="385.98350000000005" y="1093.5379999999998" width="356.87499999999983" height="36.900000000000006" rx="0" ry="0" fill="var(--_node-fill)" stroke="var(--_node-stroke)" stroke-width="0.75" />
  <text x="564.4209999999999" y="1111.9879999999998" text-anchor="middle" font-size="13" font-weight="500" fill="var(--_text)" dy="4.55">records, aggregations — into the stores, then rendered</text>
</g>
</svg>`,chart:`flowchart TD
  A["URL parameters"] --> B["input signals, via withComponentInputBinding()"]
  B --> C["QueryParamsStore"]
  C --> D{"canSearch()?"}
  D -->|"no"| E["nothing below the search field renders, one toast"]
  D -->|"yes"| F["injectInfiniteQuery, enabled"]
  F --> G["fetchServerPage"]
  G --> H{"the server would refuse it?"}
  H -->|"yes"| I["reject — no request leaves"]
  H -->|"no"| J["QueryService.search()"]
  J --> K["records, aggregations — into the stores, then rendered"]`}),`
`,(0,n.jsxs)(t.p,{children:[(0,n.jsxs)(t.strong,{children:[`The gate is `,(0,n.jsx)(t.code,{children:`canSearch()`}),`, and it gates the whole page.`]}),` When it is false, nothing below the
search field renders: no categories, no filters, no options, no result list.
Because there is no search — and a page rendered around a result that never existed is worse than
an empty one.`]}),`
`,(0,n.jsxs)(t.p,{children:[(0,n.jsx)(t.strong,{children:`The same rule lives in two places on purpose.`}),` `,(0,n.jsx)(t.code,{children:`canRunQuery()`}),` is exported from
`,(0,n.jsx)(t.code,{children:`src/config/fetch-server-page.ts`}),` and used by both the page and the fetch function: one must
render nothing, the other must not fire a request the server would refuse with a 500, and the two
answers must never drift.`]}),`
`,(0,n.jsxs)(t.p,{children:[`The rule is deliberately `,(0,n.jsx)(t.strong,{children:`not`}),` strict. Text is enough, but so is a basket, and so is an applied
filter — each carries a scope of its own, so a text-less query is legitimate there. Only a query
with nothing at all needs the server's permission. A stricter version once made
`,(0,n.jsx)(t.code,{children:`/search?b=<basket>`}),` and filter-only searches resolve to "no results" on apps that refuse empty
searches.`]}),`
`,(0,n.jsxs)(t.p,{children:[(0,n.jsx)(t.strong,{children:`That permission is a backend setting, and it is per query.`}),` It arrives in the app configuration
the client fetches at start-up — `,(0,n.jsx)(t.code,{children:`CCApp.queries[<query-name>].allowEmptySearch`}),`, a boolean — and
the application reads it through `,(0,n.jsx)(t.code,{children:`appStore.allowEmptySearch(queryName)`}),`. So two query web services
on the same app can disagree, and the gate answers differently depending on which one the route
resolves to. Nothing in this repository decides it; the administration does.`]}),`
`,(0,n.jsxs)(t.p,{children:[(0,n.jsx)(t.strong,{children:`Paging is a TanStack infinite query.`}),` The key is the tab, the current parameters and the
impersonation state, so any of the three changing is a different search rather than a mutation of
this one. `,(0,n.jsx)(t.code,{children:`enabled: canSearch()`}),` is what keeps the request from leaving.`]}),`
`,(0,n.jsx)(t.h2,{id:`recipes`,children:`Recipes`}),`
`,(0,n.jsx)(t.h3,{id:`read-the-current-result`,children:`Read the current result`}),`
`,(0,n.jsx)(t.p,{children:`The result belongs to the query, not to a store you have to find:`}),`
`,(0,n.jsx)(n.Fragment,{children:(0,n.jsx)(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-light":`#24292e`,"--shiki-dark":`#e1e4e8`,"--shiki-light-bg":`#fff`,"--shiki-dark-bg":`#24292e`},tabIndex:`0`,title:`src/app/pages/search/example.ts`,icon:`<svg viewBox="0 0 24 24"><path d="M1.125 0C.502 0 0 .502 0 1.125v21.75C0 23.498.502 24 1.125 24h21.75c.623 0 1.125-.502 1.125-1.125V1.125C24 .502 23.498 0 22.875 0zm17.363 9.75c.612 0 1.154.037 1.627.111a6.38 6.38 0 0 1 1.306.34v2.458a3.95 3.95 0 0 0-.643-.361 5.093 5.093 0 0 0-.717-.26 5.453 5.453 0 0 0-1.426-.2c-.3 0-.573.028-.819.086a2.1 2.1 0 0 0-.623.242c-.17.104-.3.229-.393.374a.888.888 0 0 0-.14.49c0 .196.053.373.156.529.104.156.252.304.443.444s.423.276.696.41c.273.135.582.274.926.416.47.197.892.407 1.266.628.374.222.695.473.963.753.268.279.472.598.614.957.142.359.214.776.214 1.253 0 .657-.125 1.21-.373 1.656a3.033 3.033 0 0 1-1.012 1.085 4.38 4.38 0 0 1-1.487.596c-.566.12-1.163.18-1.79.18a9.916 9.916 0 0 1-1.84-.164 5.544 5.544 0 0 1-1.512-.493v-2.63a5.033 5.033 0 0 0 3.237 1.2c.333 0 .624-.03.872-.09.249-.06.456-.144.623-.25.166-.108.29-.234.373-.38a1.023 1.023 0 0 0-.074-1.089 2.12 2.12 0 0 0-.537-.5 5.597 5.597 0 0 0-.807-.444 27.72 27.72 0 0 0-1.007-.436c-.918-.383-1.602-.852-2.053-1.405-.45-.553-.676-1.222-.676-2.005 0-.614.123-1.141.369-1.582.246-.441.58-.804 1.004-1.089a4.494 4.494 0 0 1 1.47-.629 7.536 7.536 0 0 1 1.77-.201zm-15.113.188h9.563v2.166H9.506v9.646H6.789v-9.646H3.375z" fill="currentColor" /></svg>`,children:(0,n.jsxs)(t.code,{children:[(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#6A737D`,"--shiki-dark":`#6A737D`},children:`// Inside the search page component.`})}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`protected readonly total `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`=`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:` computed`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`(() `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`=>`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#005CC5`,"--shiki-dark":`#79B8FF`},children:` this`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`.query.`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:`data`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`()?.pages.`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:`at`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`(`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#005CC5`,"--shiki-dark":`#79B8FF`},children:`0`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`)?.rowCount `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`??`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#005CC5`,"--shiki-dark":`#79B8FF`},children:` 0`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`);`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`protected readonly records `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`=`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:` computed`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`(() `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`=>`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#005CC5`,"--shiki-dark":`#79B8FF`},children:` this`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`.query.`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:`data`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`()?.pages.`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:`flatMap`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`(`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#E36209`,"--shiki-dark":`#FFAB70`},children:`page`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:` =>`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` page.records `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`??`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` []) `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`??`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` []);`})]})]})})}),`
`,(0,n.jsxs)(t.p,{children:[(0,n.jsx)(t.code,{children:`pages`}),` is every page fetched so far, in order — flatten it rather than reading the last one, or
infinite scroll shows only the most recent batch.`]}),`
`,(0,n.jsx)(t.h3,{id:`ask-for-the-next-page`,children:`Ask for the next page`}),`
`,(0,n.jsx)(n.Fragment,{children:(0,n.jsx)(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-light":`#24292e`,"--shiki-dark":`#e1e4e8`,"--shiki-light-bg":`#fff`,"--shiki-dark-bg":`#24292e`},tabIndex:`0`,title:`src/app/pages/search/example.ts`,icon:`<svg viewBox="0 0 24 24"><path d="M1.125 0C.502 0 0 .502 0 1.125v21.75C0 23.498.502 24 1.125 24h21.75c.623 0 1.125-.502 1.125-1.125V1.125C24 .502 23.498 0 22.875 0zm17.363 9.75c.612 0 1.154.037 1.627.111a6.38 6.38 0 0 1 1.306.34v2.458a3.95 3.95 0 0 0-.643-.361 5.093 5.093 0 0 0-.717-.26 5.453 5.453 0 0 0-1.426-.2c-.3 0-.573.028-.819.086a2.1 2.1 0 0 0-.623.242c-.17.104-.3.229-.393.374a.888.888 0 0 0-.14.49c0 .196.053.373.156.529.104.156.252.304.443.444s.423.276.696.41c.273.135.582.274.926.416.47.197.892.407 1.266.628.374.222.695.473.963.753.268.279.472.598.614.957.142.359.214.776.214 1.253 0 .657-.125 1.21-.373 1.656a3.033 3.033 0 0 1-1.012 1.085 4.38 4.38 0 0 1-1.487.596c-.566.12-1.163.18-1.79.18a9.916 9.916 0 0 1-1.84-.164 5.544 5.544 0 0 1-1.512-.493v-2.63a5.033 5.033 0 0 0 3.237 1.2c.333 0 .624-.03.872-.09.249-.06.456-.144.623-.25.166-.108.29-.234.373-.38a1.023 1.023 0 0 0-.074-1.089 2.12 2.12 0 0 0-.537-.5 5.597 5.597 0 0 0-.807-.444 27.72 27.72 0 0 0-1.007-.436c-.918-.383-1.602-.852-2.053-1.405-.45-.553-.676-1.222-.676-2.005 0-.614.123-1.141.369-1.582.246-.441.58-.804 1.004-1.089a4.494 4.494 0 0 1 1.47-.629 7.536 7.536 0 0 1 1.77-.201zm-15.113.188h9.563v2.166H9.506v9.646H6.789v-9.646H3.375z" fill="currentColor" /></svg>`,children:(0,n.jsxs)(t.code,{children:[(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`protected `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:`loadMore`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`(): `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`void`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` {`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`  if`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` (`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#005CC5`,"--shiki-dark":`#79B8FF`},children:`this`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`.query.`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:`hasNextPage`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`() `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`&&`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:` !`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#005CC5`,"--shiki-dark":`#79B8FF`},children:`this`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`.query.`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:`isFetchingNextPage`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`()) {`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`    void`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#005CC5`,"--shiki-dark":`#79B8FF`},children:` this`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`.query.`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:`fetchNextPage`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`();`})]}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`  }`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`}`})})]})})}),`
`,(0,n.jsx)(t.p,{children:`The guard matters: without it a scroll event fires several overlapping requests for the same page.`}),`
`,(0,n.jsx)(t.h3,{id:`run-a-second-independent-search`,children:`Run a second, independent search`}),`
`,(0,n.jsx)(t.p,{children:`Give it its own key. Anything sharing a key shares a cache entry, and two searches that differ
only in text with the same key overwrite each other's results.`}),`
`,(0,n.jsx)(t.h2,{id:`pitfalls`,children:`Pitfalls`}),`
`,(0,n.jsxs)(i,{children:[(0,n.jsxs)(r,{title:`A broken backend renders as a page with no results`,children:[(0,n.jsxs)(t.p,{children:[(0,n.jsx)(t.code,{children:`QueryService.search()`}),` `,(0,n.jsx)(t.strong,{children:`emits even when the request failed`}),`, carrying the error as `,(0,n.jsx)(t.code,{children:`$error`}),` on
the result rather than erroring the observable. TanStack Query signals failure by `,(0,n.jsx)(t.em,{children:`rejecting`}),`, so
the two contracts have to be bridged — `,(0,n.jsx)(t.code,{children:`fetchServerPage`}),` throws `,(0,n.jsx)(t.code,{children:`result.$error`}),` explicitly.`]}),(0,n.jsx)(t.p,{children:`Resolve with the empty result instead and a 500 from the server arrives as a page that loaded
correctly and found nothing. The user reads "no results found" and concludes their search was bad.`})]}),(0,n.jsxs)(r,{title:`Every render throws, several times a second, until the page is closed`,children:[(0,n.jsxs)(t.p,{children:[`The historical shape of this: a refusal that `,(0,n.jsx)(t.em,{children:`resolved`}),` with `,(0,n.jsx)(t.code,{children:`{} as Result`}),`. That cast claims every
field of the type — `,(0,n.jsx)(t.code,{children:`records`}),` and `,(0,n.jsx)(t.code,{children:`aggregations`}),` are not optional in it — while carrying none, so
TanStack reported a `,(0,n.jsx)(t.strong,{children:`successful`}),` search. The page then pushed the phantom result into the root
`,(0,n.jsx)(t.code,{children:`AggregationsStore`}),`, calling `,(0,n.jsx)(t.code,{children:`update(undefined)`}),` on a signal typed `,(0,n.jsx)(t.code,{children:`Aggregation[]`}),`, and every
consumer reading `,(0,n.jsx)(t.code,{children:`aggregations().length`}),` — Mint's own and the library's filter bar alike — threw on
the next render. Once per change-detection tick, for as long as the page stayed open.`]}),(0,n.jsxs)(t.p,{children:[`Both refusals in `,(0,n.jsx)(t.code,{children:`fetchServerPage`}),` now `,(0,n.jsx)(t.strong,{children:`reject`}),`. "No data" and "data that happens to be empty"
have to stay tellable apart, and a cast that lies about a type is how they stop being.`]})]}),(0,n.jsxs)(r,{title:`A URL parameter is ignored, and only that one`,children:[(0,n.jsxs)(t.p,{children:[`Look for `,(0,n.jsx)(t.code,{children:`??`}),` where `,(0,n.jsx)(t.code,{children:`||`}),` was needed. The stores default several fields to the empty string rather
than to `,(0,n.jsx)(t.code,{children:`undefined`}),` — `,(0,n.jsx)(t.code,{children:`basket`}),` is the one that bites — so a nullish fallback keeps `,(0,n.jsx)(t.code,{children:`""`}),` and never
reaches the URL value behind it. `,(0,n.jsx)(t.code,{children:`keys.basket || this.b()`}),` is correct; `,(0,n.jsx)(t.code,{children:`keys.basket ?? this.b()`}),`
silently ignores `,(0,n.jsx)(t.code,{children:`?b=`}),`.`]}),(0,n.jsxs)(t.p,{children:[`The general form: `,(0,n.jsx)(t.code,{children:`??`}),` is right when absent means undefined, wrong when absent means empty.`]})]}),(0,n.jsxs)(r,{title:`The first render fires a search with no text`,children:[(0,n.jsxs)(t.p,{children:[`Undefined parameters are `,(0,n.jsx)(t.strong,{children:`not`}),` an empty search — they mean the URL has not been read yet. The
page distinguishes the two: `,(0,n.jsx)(t.code,{children:`currentKeys()`}),` being `,(0,n.jsx)(t.code,{children:`undefined`}),` disables the query and suppresses the
toast, because nothing has been refused yet.`]}),(0,n.jsx)(t.p,{children:`Treating that first tick as an empty search sends a query with no text at all, which is the exact
request the gate exists to prevent.`})]}),(0,n.jsx)(r,{title:`The toast about empty searches shows a translation key`,children:(0,n.jsxs)(t.p,{children:[(0,n.jsx)(t.code,{children:`searchBox.allowEmptySearch`}),` instead of a sentence. The message is issued while the route is
resolving, before the component that provides the `,(0,n.jsx)(t.code,{children:`search-box`}),` translation scope (provided by the library's search box) exists, and
`,(0,n.jsx)(t.code,{children:`translate`}),` is synchronous — so it returns the key. `,(0,n.jsx)(t.code,{children:`selectTranslate`}),` loads the scope and then
emits, which is why the notification uses it.`]})})]}),`
`,(0,n.jsx)(t.h2,{id:`whats-next`,children:`What's next`}),`
`,(0,n.jsxs)(s,{children:[(0,n.jsx)(o,{title:`The URL as state`,href:`/mint/search/url-state`,children:(0,n.jsx)(t.p,{children:`The eight parameters, and the round trip between the address bar and the store.`})}),(0,n.jsx)(o,{title:`Filters and facets`,href:`/mint/search/filters-and-facets`,children:(0,n.jsxs)(t.p,{children:[`Where the `,(0,n.jsx)(t.code,{children:`filters`}),` part of a query comes from.`]})}),(0,n.jsx)(o,{title:`Text and paging, in the library`,href:`/atomic/search/text-and-paging`,children:(0,n.jsx)(t.p,{children:`What the query object itself carries, and how to read pagination back from a result.`})})]})]})}function c(e={}){let{wrapper:t}=e.components||{};return t?(0,n.jsx)(t,{...e,children:(0,n.jsx)(s,{...e})}):s(e)}function l(e,t){throw Error(`Expected `+(t?`component`:`object`)+" `"+e+"` to be defined: you likely forgot to import, pass, or provide it.")}export{i as _markdown,c as default,r as frontmatter,a as structuredData,o as toc};