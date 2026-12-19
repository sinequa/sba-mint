import{r as e}from"./rolldown-runtime-XKyaHtl9.js";import{t}from"./jsx-runtime-LKYXHABd.js";var n=e(t()),r={title:`Filters and facets`,description:`Declare which columns the user can narrow results by, choose whether each one sits in the filter bar or the left drawer, and understand why a declared filter sometimes renders nothing.`,icon:`Funnel`},i=`

A search rarely stays a plain text query. The user ticks "PDF only", opens a folder in a tree, picks
a date range — and each of those has to reach the server as a condition on the results. In Mint you
do not write those conditions: you declare which columns are offered, and the library turns clicks
into query filters.

<Callout title="Concept — aggregation">
  A Sinequa index stores documents as rows with typed **columns** (\`docformat\`, \`treepath\`, \`modified\`,
  \`authors\`, and whatever the administrator mapped from the source). An **aggregation** is the count of
  documents per distinct value of one column, computed by the server alongside the results — that is
  what fills a facet's list of choices. A filter always names a column, never a display label.
</Callout>

## Minimal example [#minimal-example]

Filters are configuration, not code: they live in the **customization JSON** of the application, in
the Sinequa administration, under the \`filters\` key. Nothing needs to be rebuilt to add one.

\`\`\`json title="customization JSON"
{
  "filters": [
    { "name": "Treepath", "column": "treepath", "display": "Sources", "icon": "fa-folder-tree" },
    { "name": "Docformat", "column": "docformat", "display": "File type", "icon": "fa-file" },
    { "name": "Authors", "column": "authors", "display": "Authors", "searchable": true }
  ]
}
\`\`\`

**Nothing is needed on the application side.** No provider, no token, no code: the search page
already renders whatever the configuration declares and the server returns. That is worth stating
plainly, because it is the part people look for and do not find.

What does have to be true lives on the server, and there are two conditions: the column must be
**indexed**, and the query web service must **return the matching aggregation**. Declaring a filter
never causes an aggregation to be computed.

<Callout type="warn" title="This file is a whitelist, not decoration">
  An aggregation is offered to the user **only if an entry here names it**. With no \`filters\` file, or an
  empty one, the list of declared filters is empty and every match test fails — so the filter bar renders
  **nothing at all**, however many aggregations the server returned.

  That is the single most common cause of an empty filter bar, and it looks nothing like a configuration
  problem: the request is fine, the response is full, and the interface is blank.
</Callout>

## How it works [#how-it-works]

A declared filter is a *request*, not a guarantee. Four conditions decide whether the user ever sees
it, and three of them are outside this repository.

<Mermaid
  svg="<svg xmlns=&#x22;http://www.w3.org/2000/svg&#x22; viewBox=&#x22;0 0 546.1175 1499.6139999999998&#x22; width=&#x22;546.1175&#x22; height=&#x22;1499.6139999999998&#x22; style=&#x22;--bg:var(--color-fd-card);--fg:var(--color-fd-foreground);--line:var(--color-fd-muted-foreground);--accent:var(--color-fd-primary);--muted:var(--color-fd-muted-foreground);--surface:var(--color-fd-secondary);--border:color-mix(in oklab, var(--color-fd-muted-foreground) 70%, var(--color-fd-border))&#x22;>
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
<polyline class=&#x22;edge&#x22; data-from=&#x22;A&#x22; data-to=&#x22;B&#x22; data-style=&#x22;solid&#x22; data-arrow-start=&#x22;false&#x22; data-arrow-end=&#x22;true&#x22; points=&#x22;138.27249999999995,44.900000000000006 138.27249999999995,92.9&#x22; fill=&#x22;none&#x22; stroke=&#x22;var(--_line)&#x22; stroke-width=&#x22;1&#x22; marker-end=&#x22;url(#arrowhead)&#x22; />
<polyline class=&#x22;edge&#x22; data-from=&#x22;B&#x22; data-to=&#x22;Z&#x22; data-style=&#x22;solid&#x22; data-arrow-start=&#x22;false&#x22; data-arrow-end=&#x22;true&#x22; data-label=&#x22;no&#x22; points=&#x22;97.39383333333328,297.29333333333335 97.39383333333328,442.47200000000004 76.53574999999998,442.47200000000004 76.53574999999998,1265.5139999999997 101.21520833333331,1265.5139999999997 101.21520833333331,1277.5139999999997&#x22; fill=&#x22;none&#x22; stroke=&#x22;var(--_line)&#x22; stroke-width=&#x22;1&#x22; marker-end=&#x22;url(#arrowhead)&#x22; />
<polyline class=&#x22;edge&#x22; data-from=&#x22;B&#x22; data-to=&#x22;C&#x22; data-style=&#x22;solid&#x22; data-arrow-start=&#x22;false&#x22; data-arrow-end=&#x22;true&#x22; data-label=&#x22;yes&#x22; points=&#x22;179.15116666666663,297.29333333333335 179.15116666666663,374.172 249.07424999999998,374.172 249.07424999999998,454.47200000000004&#x22; fill=&#x22;none&#x22; stroke=&#x22;var(--_line)&#x22; stroke-width=&#x22;1&#x22; marker-end=&#x22;url(#arrowhead)&#x22; />
<polyline class=&#x22;edge&#x22; data-from=&#x22;C&#x22; data-to=&#x22;Z&#x22; data-style=&#x22;solid&#x22; data-arrow-start=&#x22;false&#x22; data-arrow-end=&#x22;true&#x22; data-label=&#x22;no&#x22; points=&#x22;195.22808333333333,723.7028333333334 195.22808333333333,1150.812 177.56849999999997,1150.812 177.56849999999997,1195.1119999999999 135.2294583333333,1195.1119999999999 135.2294583333333,1277.5139999999997&#x22; fill=&#x22;none&#x22; stroke=&#x22;var(--_line)&#x22; stroke-width=&#x22;1&#x22; marker-end=&#x22;url(#arrowhead)&#x22; />
<polyline class=&#x22;edge&#x22; data-from=&#x22;C&#x22; data-to=&#x22;D&#x22; data-style=&#x22;solid&#x22; data-arrow-start=&#x22;false&#x22; data-arrow-end=&#x22;true&#x22; data-label=&#x22;yes&#x22; points=&#x22;302.92041666666665,723.7028333333334 302.92041666666665,813.549 320.5799999999999,813.549 320.5799999999999,893.8489999999999&#x22; fill=&#x22;none&#x22; stroke=&#x22;var(--_line)&#x22; stroke-width=&#x22;1&#x22; marker-end=&#x22;url(#arrowhead)&#x22; />
<polyline class=&#x22;edge&#x22; data-from=&#x22;D&#x22; data-to=&#x22;Z&#x22; data-style=&#x22;solid&#x22; data-arrow-start=&#x22;false&#x22; data-arrow-end=&#x22;true&#x22; data-label=&#x22;no&#x22; points=&#x22;285.75283333333334,1067.9848333333332 285.75283333333334,1207.1119999999999 169.2437083333333,1207.1119999999999 169.2437083333333,1277.5139999999997&#x22; fill=&#x22;none&#x22; stroke=&#x22;var(--_line)&#x22; stroke-width=&#x22;1&#x22; marker-end=&#x22;url(#arrowhead)&#x22; />
<polyline class=&#x22;edge&#x22; data-from=&#x22;D&#x22; data-to=&#x22;E&#x22; data-style=&#x22;solid&#x22; data-arrow-start=&#x22;false&#x22; data-arrow-end=&#x22;true&#x22; data-label=&#x22;yes&#x22; points=&#x22;355.4071666666666,1067.9848333333332 355.4071666666666,1138.812 346.845,1138.812 346.845,1219.1119999999999&#x22; fill=&#x22;none&#x22; stroke=&#x22;var(--_line)&#x22; stroke-width=&#x22;1&#x22; marker-end=&#x22;url(#arrowhead)&#x22; />
<polyline class=&#x22;edge&#x22; data-from=&#x22;E&#x22; data-to=&#x22;F&#x22; data-style=&#x22;solid&#x22; data-arrow-start=&#x22;false&#x22; data-arrow-end=&#x22;true&#x22; data-label=&#x22;absent&#x22; points=&#x22;317.0195,1308.5884999999998 317.0195,1350.4139999999998 152.53699999999998,1350.4139999999998 152.53699999999998,1442.7139999999997&#x22; fill=&#x22;none&#x22; stroke=&#x22;var(--_line)&#x22; stroke-width=&#x22;1&#x22; marker-end=&#x22;url(#arrowhead)&#x22; />
<polyline class=&#x22;edge&#x22; data-from=&#x22;E&#x22; data-to=&#x22;G&#x22; data-style=&#x22;solid&#x22; data-arrow-start=&#x22;false&#x22; data-arrow-end=&#x22;true&#x22; data-label=&#x22;left&#x22; points=&#x22;346.845,1338.4139999999998 346.845,1374.4139999999998 277.321,1374.4139999999998 277.321,1442.7139999999997&#x22; fill=&#x22;none&#x22; stroke=&#x22;var(--_line)&#x22; stroke-width=&#x22;1&#x22; marker-end=&#x22;url(#arrowhead)&#x22; />
<polyline class=&#x22;edge&#x22; data-from=&#x22;E&#x22; data-to=&#x22;H&#x22; data-style=&#x22;solid&#x22; data-arrow-start=&#x22;false&#x22; data-arrow-end=&#x22;true&#x22; data-label=&#x22;both&#x22; points=&#x22;376.67049999999995,1308.5884999999998 376.67049999999995,1350.4139999999998 446.19449999999995,1350.4139999999998 446.19449999999995,1442.7139999999997&#x22; fill=&#x22;none&#x22; stroke=&#x22;var(--_line)&#x22; stroke-width=&#x22;1&#x22; marker-end=&#x22;url(#arrowhead)&#x22; />
<g class=&#x22;edge-label&#x22; data-from=&#x22;B&#x22; data-to=&#x22;Z&#x22; data-label=&#x22;no&#x22;>
  <rect x=&#x22;61.53574999999998&#x22; y=&#x22;1204.2139999999997&#x22; width=&#x22;29.53&#x22; height=&#x22;30.3&#x22; rx=&#x22;2&#x22; ry=&#x22;2&#x22; fill=&#x22;var(--bg)&#x22; stroke=&#x22;var(--_inner-stroke)&#x22; stroke-width=&#x22;1&#x22; />
  <text x=&#x22;76.30074999999998&#x22; y=&#x22;1219.3639999999998&#x22; text-anchor=&#x22;middle&#x22; font-size=&#x22;11&#x22; font-weight=&#x22;400&#x22; fill=&#x22;var(--_text-sec)&#x22; dy=&#x22;3.8499999999999996&#x22;>no</text>
</g>
<g class=&#x22;edge-label&#x22; data-from=&#x22;B&#x22; data-to=&#x22;C&#x22; data-label=&#x22;yes&#x22;>
  <rect x=&#x22;231.07424999999995&#x22; y=&#x22;381.172&#x22; width=&#x22;35.47&#x22; height=&#x22;30.3&#x22; rx=&#x22;2&#x22; ry=&#x22;2&#x22; fill=&#x22;var(--bg)&#x22; stroke=&#x22;var(--_inner-stroke)&#x22; stroke-width=&#x22;1&#x22; />
  <text x=&#x22;248.80924999999996&#x22; y=&#x22;396.322&#x22; text-anchor=&#x22;middle&#x22; font-size=&#x22;11&#x22; font-weight=&#x22;400&#x22; fill=&#x22;var(--_text-sec)&#x22; dy=&#x22;3.8499999999999996&#x22;>yes</text>
</g>
<g class=&#x22;edge-label&#x22; data-from=&#x22;C&#x22; data-to=&#x22;Z&#x22; data-label=&#x22;no&#x22;>
  <rect x=&#x22;162.56849999999997&#x22; y=&#x22;1157.812&#x22; width=&#x22;29.53&#x22; height=&#x22;30.3&#x22; rx=&#x22;2&#x22; ry=&#x22;2&#x22; fill=&#x22;var(--bg)&#x22; stroke=&#x22;var(--_inner-stroke)&#x22; stroke-width=&#x22;1&#x22; />
  <text x=&#x22;177.33349999999996&#x22; y=&#x22;1172.962&#x22; text-anchor=&#x22;middle&#x22; font-size=&#x22;11&#x22; font-weight=&#x22;400&#x22; fill=&#x22;var(--_text-sec)&#x22; dy=&#x22;3.8499999999999996&#x22;>no</text>
</g>
<g class=&#x22;edge-label&#x22; data-from=&#x22;C&#x22; data-to=&#x22;D&#x22; data-label=&#x22;yes&#x22;>
  <rect x=&#x22;302.5799999999999&#x22; y=&#x22;820.549&#x22; width=&#x22;35.47&#x22; height=&#x22;30.3&#x22; rx=&#x22;2&#x22; ry=&#x22;2&#x22; fill=&#x22;var(--bg)&#x22; stroke=&#x22;var(--_inner-stroke)&#x22; stroke-width=&#x22;1&#x22; />
  <text x=&#x22;320.31499999999994&#x22; y=&#x22;835.699&#x22; text-anchor=&#x22;middle&#x22; font-size=&#x22;11&#x22; font-weight=&#x22;400&#x22; fill=&#x22;var(--_text-sec)&#x22; dy=&#x22;3.8499999999999996&#x22;>yes</text>
</g>
<g class=&#x22;edge-label&#x22; data-from=&#x22;D&#x22; data-to=&#x22;Z&#x22; data-label=&#x22;no&#x22;>
  <rect x=&#x22;270.75283333333334&#x22; y=&#x22;1145.812&#x22; width=&#x22;29.53&#x22; height=&#x22;30.3&#x22; rx=&#x22;2&#x22; ry=&#x22;2&#x22; fill=&#x22;var(--bg)&#x22; stroke=&#x22;var(--_inner-stroke)&#x22; stroke-width=&#x22;1&#x22; />
  <text x=&#x22;285.51783333333333&#x22; y=&#x22;1160.962&#x22; text-anchor=&#x22;middle&#x22; font-size=&#x22;11&#x22; font-weight=&#x22;400&#x22; fill=&#x22;var(--_text-sec)&#x22; dy=&#x22;3.8499999999999996&#x22;>no</text>
</g>
<g class=&#x22;edge-label&#x22; data-from=&#x22;D&#x22; data-to=&#x22;E&#x22; data-label=&#x22;yes&#x22;>
  <rect x=&#x22;328.845&#x22; y=&#x22;1145.812&#x22; width=&#x22;35.47&#x22; height=&#x22;30.3&#x22; rx=&#x22;2&#x22; ry=&#x22;2&#x22; fill=&#x22;var(--bg)&#x22; stroke=&#x22;var(--_inner-stroke)&#x22; stroke-width=&#x22;1&#x22; />
  <text x=&#x22;346.58000000000004&#x22; y=&#x22;1160.962&#x22; text-anchor=&#x22;middle&#x22; font-size=&#x22;11&#x22; font-weight=&#x22;400&#x22; fill=&#x22;var(--_text-sec)&#x22; dy=&#x22;3.8499999999999996&#x22;>yes</text>
</g>
<g class=&#x22;edge-label&#x22; data-from=&#x22;E&#x22; data-to=&#x22;F&#x22; data-label=&#x22;absent&#x22;>
  <rect x=&#x22;127.53699999999998&#x22; y=&#x22;1357.4139999999998&#x22; width=&#x22;49.726000000000006&#x22; height=&#x22;30.3&#x22; rx=&#x22;2&#x22; ry=&#x22;2&#x22; fill=&#x22;var(--bg)&#x22; stroke=&#x22;var(--_inner-stroke)&#x22; stroke-width=&#x22;1&#x22; />
  <text x=&#x22;152.39999999999998&#x22; y=&#x22;1372.5639999999999&#x22; text-anchor=&#x22;middle&#x22; font-size=&#x22;11&#x22; font-weight=&#x22;400&#x22; fill=&#x22;var(--_text-sec)&#x22; dy=&#x22;3.8499999999999996&#x22;>absent</text>
</g>
<g class=&#x22;edge-label&#x22; data-from=&#x22;E&#x22; data-to=&#x22;G&#x22; data-label=&#x22;left&#x22;>
  <rect x=&#x22;261.821&#x22; y=&#x22;1381.4139999999998&#x22; width=&#x22;30.717999999999996&#x22; height=&#x22;30.3&#x22; rx=&#x22;2&#x22; ry=&#x22;2&#x22; fill=&#x22;var(--bg)&#x22; stroke=&#x22;var(--_inner-stroke)&#x22; stroke-width=&#x22;1&#x22; />
  <text x=&#x22;277.18&#x22; y=&#x22;1396.5639999999999&#x22; text-anchor=&#x22;middle&#x22; font-size=&#x22;11&#x22; font-weight=&#x22;400&#x22; fill=&#x22;var(--_text-sec)&#x22; dy=&#x22;3.8499999999999996&#x22;>left</text>
</g>
<g class=&#x22;edge-label&#x22; data-from=&#x22;E&#x22; data-to=&#x22;H&#x22; data-label=&#x22;both&#x22;>
  <rect x=&#x22;427.19449999999995&#x22; y=&#x22;1357.4139999999998&#x22; width=&#x22;37.846000000000004&#x22; height=&#x22;30.3&#x22; rx=&#x22;2&#x22; ry=&#x22;2&#x22; fill=&#x22;var(--bg)&#x22; stroke=&#x22;var(--_inner-stroke)&#x22; stroke-width=&#x22;1&#x22; />
  <text x=&#x22;446.11749999999995&#x22; y=&#x22;1372.5639999999999&#x22; text-anchor=&#x22;middle&#x22; font-size=&#x22;11&#x22; font-weight=&#x22;400&#x22; fill=&#x22;var(--_text-sec)&#x22; dy=&#x22;3.8499999999999996&#x22;>both</text>
</g>
<g class=&#x22;node&#x22; data-id=&#x22;A&#x22; data-label=&#x22;filters entry in the customization JSON&#x22; data-shape=&#x22;rectangle&#x22;>
  <rect x=&#x22;8&#x22; y=&#x22;8&#x22; width=&#x22;260.5449999999999&#x22; height=&#x22;36.900000000000006&#x22; rx=&#x22;0&#x22; ry=&#x22;0&#x22; fill=&#x22;var(--_node-fill)&#x22; stroke=&#x22;var(--_node-stroke)&#x22; stroke-width=&#x22;0.75&#x22; />
  <text x=&#x22;138.27249999999995&#x22; y=&#x22;26.450000000000003&#x22; text-anchor=&#x22;middle&#x22; font-size=&#x22;13&#x22; font-weight=&#x22;500&#x22; fill=&#x22;var(--_text)&#x22; dy=&#x22;4.55&#x22;>filters entry in the customization JSON</text>
</g>
<g class=&#x22;node&#x22; data-id=&#x22;B&#x22; data-label=&#x22;column indexed on the server?&#x22; data-shape=&#x22;diamond&#x22;>
  <polygon points=&#x22;138.27249999999995,92.89999999999999 260.90849999999995,215.536 138.27249999999995,338.172 15.636499999999941,215.536&#x22; fill=&#x22;var(--_node-fill)&#x22; stroke=&#x22;var(--_node-stroke)&#x22; stroke-width=&#x22;0.75&#x22; />
  <text x=&#x22;138.27249999999995&#x22; y=&#x22;215.536&#x22; text-anchor=&#x22;middle&#x22; font-size=&#x22;13&#x22; font-weight=&#x22;500&#x22; fill=&#x22;var(--_text)&#x22; dy=&#x22;4.55&#x22;>column indexed on the server?</text>
</g>
<g class=&#x22;node&#x22; data-id=&#x22;Z&#x22; data-label=&#x22;nothing renders&#x22; data-shape=&#x22;rectangle&#x22;>
  <rect x=&#x22;67.20095833333332&#x22; y=&#x22;1277.5139999999997&#x22; width=&#x22;136.057&#x22; height=&#x22;36.900000000000006&#x22; rx=&#x22;0&#x22; ry=&#x22;0&#x22; fill=&#x22;var(--_node-fill)&#x22; stroke=&#x22;var(--_node-stroke)&#x22; stroke-width=&#x22;0.75&#x22; />
  <text x=&#x22;135.2294583333333&#x22; y=&#x22;1295.9639999999997&#x22; text-anchor=&#x22;middle&#x22; font-size=&#x22;13&#x22; font-weight=&#x22;500&#x22; fill=&#x22;var(--_text)&#x22; dy=&#x22;4.55&#x22;>nothing renders</text>
</g>
<g class=&#x22;node&#x22; data-id=&#x22;C&#x22; data-label=&#x22;query web service returns the aggregation?&#x22; data-shape=&#x22;diamond&#x22;>
  <polygon points=&#x22;249.07424999999998,454.4720000000001 410.61275,616.0105000000001 249.07424999999998,777.5490000000001 87.53574999999998,616.0105000000001&#x22; fill=&#x22;var(--_node-fill)&#x22; stroke=&#x22;var(--_node-stroke)&#x22; stroke-width=&#x22;0.75&#x22; />
  <text x=&#x22;249.07424999999998&#x22; y=&#x22;616.0105000000001&#x22; text-anchor=&#x22;middle&#x22; font-size=&#x22;13&#x22; font-weight=&#x22;500&#x22; fill=&#x22;var(--_text)&#x22; dy=&#x22;4.55&#x22;>query web service returns the aggregation?</text>
</g>
<g class=&#x22;node&#x22; data-id=&#x22;D&#x22; data-label=&#x22;authorized for this user?&#x22; data-shape=&#x22;diamond&#x22;>
  <polygon points=&#x22;320.58,893.8489999999999 425.0615,998.3304999999999 320.58,1102.812 216.09849999999997,998.3304999999999&#x22; fill=&#x22;var(--_node-fill)&#x22; stroke=&#x22;var(--_node-stroke)&#x22; stroke-width=&#x22;0.75&#x22; />
  <text x=&#x22;320.58&#x22; y=&#x22;998.3304999999999&#x22; text-anchor=&#x22;middle&#x22; font-size=&#x22;13&#x22; font-weight=&#x22;500&#x22; fill=&#x22;var(--_text)&#x22; dy=&#x22;4.55&#x22;>authorized for this user?</text>
</g>
<g class=&#x22;node&#x22; data-id=&#x22;E&#x22; data-label=&#x22;position?&#x22; data-shape=&#x22;diamond&#x22;>
  <polygon points=&#x22;346.84499999999997,1219.1119999999999 406.496,1278.763 346.84499999999997,1338.414 287.19399999999996,1278.763&#x22; fill=&#x22;var(--_node-fill)&#x22; stroke=&#x22;var(--_node-stroke)&#x22; stroke-width=&#x22;0.75&#x22; />
  <text x=&#x22;346.84499999999997&#x22; y=&#x22;1278.763&#x22; text-anchor=&#x22;middle&#x22; font-size=&#x22;13&#x22; font-weight=&#x22;500&#x22; fill=&#x22;var(--_text)&#x22; dy=&#x22;4.55&#x22;>position?</text>
</g>
<g class=&#x22;node&#x22; data-id=&#x22;F&#x22; data-label=&#x22;filter bar&#x22; data-shape=&#x22;rectangle&#x22;>
  <rect x=&#x22;107.47949999999997&#x22; y=&#x22;1442.7139999999997&#x22; width=&#x22;90.11500000000001&#x22; height=&#x22;36.900000000000006&#x22; rx=&#x22;0&#x22; ry=&#x22;0&#x22; fill=&#x22;var(--_node-fill)&#x22; stroke=&#x22;var(--_node-stroke)&#x22; stroke-width=&#x22;0.75&#x22; />
  <text x=&#x22;152.53699999999998&#x22; y=&#x22;1461.1639999999998&#x22; text-anchor=&#x22;middle&#x22; font-size=&#x22;13&#x22; font-weight=&#x22;500&#x22; fill=&#x22;var(--_text)&#x22; dy=&#x22;4.55&#x22;>filter bar</text>
</g>
<g class=&#x22;node&#x22; data-id=&#x22;G&#x22; data-label=&#x22;left drawer&#x22; data-shape=&#x22;rectangle&#x22;>
  <rect x=&#x22;225.5945&#x22; y=&#x22;1442.7139999999997&#x22; width=&#x22;103.453&#x22; height=&#x22;36.900000000000006&#x22; rx=&#x22;0&#x22; ry=&#x22;0&#x22; fill=&#x22;var(--_node-fill)&#x22; stroke=&#x22;var(--_node-stroke)&#x22; stroke-width=&#x22;0.75&#x22; />
  <text x=&#x22;277.321&#x22; y=&#x22;1461.1639999999998&#x22; text-anchor=&#x22;middle&#x22; font-size=&#x22;13&#x22; font-weight=&#x22;500&#x22; fill=&#x22;var(--_text)&#x22; dy=&#x22;4.55&#x22;>left drawer</text>
</g>
<g class=&#x22;node&#x22; data-id=&#x22;H&#x22; data-label=&#x22;filter bar and left drawer&#x22; data-shape=&#x22;rectangle&#x22;>
  <rect x=&#x22;357.0475&#x22; y=&#x22;1442.7139999999997&#x22; width=&#x22;178.294&#x22; height=&#x22;36.900000000000006&#x22; rx=&#x22;0&#x22; ry=&#x22;0&#x22; fill=&#x22;var(--_node-fill)&#x22; stroke=&#x22;var(--_node-stroke)&#x22; stroke-width=&#x22;0.75&#x22; />
  <text x=&#x22;446.1945&#x22; y=&#x22;1461.1639999999998&#x22; text-anchor=&#x22;middle&#x22; font-size=&#x22;13&#x22; font-weight=&#x22;500&#x22; fill=&#x22;var(--_text)&#x22; dy=&#x22;4.55&#x22;>filter bar and left drawer</text>
</g>
</svg>"
  chart="flowchart TD
  A[&#x22;filters entry in the customization JSON&#x22;] --> B{&#x22;column indexed on the server?&#x22;}
  B -->|&#x22;no&#x22;| Z[&#x22;nothing renders&#x22;]
  B -->|&#x22;yes&#x22;| C{&#x22;query web service returns the aggregation?&#x22;}
  C -->|&#x22;no&#x22;| Z
  C -->|&#x22;yes&#x22;| D{&#x22;authorized for this user?&#x22;}
  D -->|&#x22;no&#x22;| Z
  D -->|&#x22;yes&#x22;| E{&#x22;position?&#x22;}
  E -->|&#x22;absent&#x22;| F[&#x22;filter bar&#x22;]
  E -->|&#x22;left&#x22;| G[&#x22;left drawer&#x22;]
  E -->|&#x22;both&#x22;| H[&#x22;filter bar and left drawer&#x22;]"
/>

The authorization step is \`appStore.getAuthorized()\`, which takes what was declared and returns only
the aggregations the current user may see — so the same configuration renders differently for two
users, by design.

Where a filter lands is \`position\`. There is no \`"bar"\` value: **absence means the bar**, \`"left"\`
puts it in the drawer instead, and \`"both"\` puts it in each. The left drawer itself is Mint's own —
a floating, non-modal panel, collapsed by default, which closes again when the pointer leaves it. It
exists only if at least one authorized filter asks for it.

## Recipes [#recipes]

### Put a permanent Sources filter on the left [#put-a-permanent-sources-filter-on-the-left]

The common arrangement: file type and authors stay in the bar, while the source tree gets the room a
tree needs.

\`\`\`json title="customization JSON"
{
  "filters": [
    { "name": "Treepath", "column": "treepath", "display": "Sources", "position": "left", "expandedLevel": 1 },
    { "name": "Docformat", "column": "docformat", "display": "File type" }
  ]
}
\`\`\`

\`expandedLevel\` only means anything for a tree column: it is how many levels are open when the facet
first renders.

### Show a different set of facets per tab [#show-a-different-set-of-facets-per-tab]

This one exists, and it is a backend setting rather than a key of the customisation JSON — which is
where everyone looks for it first.

A tab is a value of the tab distribution declared on the query web service, \`CCQuery.tabSearch&#x60;, and
each tab item carries an &#x2A;*\`excludedAggregations\`** field — with, above it,
\`CCTabSearch.loadAggregationsForSelectedTab\`. Since a facet only renders when its aggregation comes
back, excluding it per tab is the lever. Nothing to declare on this side.

<Callout type="warn" title="Server-side, and therefore unverified here">
  Those two fields have **no reader anywhere in the frontend** — searched across \`@sinequa/atomic\`,
  \`@sinequa/atomic-angular\` and this repository. That is consistent with them being server settings: the
  client sends one tab name and renders whatever aggregations come back. But it also means the exact
  behaviour is the query web service's, and this repository cannot demonstrate it.

  Confirm against Sinequa's server documentation before relying on it, and treat what follows as the
  shape rather than the guarantee.
</Callout>

If it has to be decided by the application rather than by the administration, \`FiltersBarComponent\`
takes \`includeFilters\` and \`excludeFilters\` inputs — a template change, and the choice can then
depend on anything the component knows.

### Turn a facet's search field off [#turn-a-facets-search-field-off]

Facets are searchable by default, which is right for a column with hundreds of values and noise on
one with five. \`searchable: false\` removes the field.

\`\`\`json title="customization JSON"
{
  "filters": [{ "name": "Docformat", "column": "docformat", "display": "File type", "searchable": false }]
}
\`\`\`

Two columns are non-searchable whatever you declare — \`concepts\` and \`size\` — because a search
field over them answers nothing useful. That list is the \`NON_SEARCHABLE_COLUMNS\` token, so an
application can change it.

### Give one value its own icon [#give-one-value-its-own-icon]

\`items\` maps a value of the column to an icon, leaving the others alone.

\`\`\`json title="customization JSON"
{
  "filters": [
    {
      "name": "Docformat",
      "column": "docformat",
      "items": [
        { "value": "pdf", "icon": "fa-file-pdf" },
        { "value": "html", "icon": "fa-file-code" }
      ]
    }
  ]
}
\`\`\`

Icons only. A \`CFilterItem\` is a \`value\` and an \`icon\`, so there is no per-value label to override
here — the labels come from the index.

## Options [#options]

Every key of one \`filters\` entry.

<TypeTable
  type="{
  name: {
    type: &#x22;string&#x22;,
    description:
      &#x22;The aggregation's name, as the query web service returns it. This is the join with the server: an entry naming an aggregation nobody returns is indistinguishable from one the user may not see.&#x22;
  },
  column: {
    type: &#x22;string&#x22;,
    description: &#x22;The indexed column the filter constrains. Never a display label.&#x22;
  },
  display: {
    type: &#x22;string&#x22;,
    description:
      &#x22;Label shown to the user. Absent, the name is shown as-is. It is a translation key, so it can be localised like any other label.&#x22;
  },
  icon: {
    type: &#x22;string&#x22;,
    description: &#x22;A FontAwesome class, shown before the label.&#x22;
  },
  searchable: {
    type: &#x22;boolean&#x22;,
    default: &#x22;true&#x22;,
    description:
      &#x22;A search field inside the facet. On by default — set it to false to remove it. The columns listed in NON_SEARCHABLE_COLUMNS (concepts and size) are forced off whatever this says.&#x22;
  },
  expandedLevel: {
    type: &#x22;number&#x22;,
    description:
      &#x22;Tree columns only — it is applied under an isTree test, so it does nothing on a flat facet. Also ignored when 0, because the check is on truthiness: there is no way to ask for a fully collapsed tree through this key.&#x22;
  },
  position: {
    type: '&#x22;left&#x22; | &#x22;both&#x22;',
    description:
      &#x22;Where the filter renders. Absent means the filter bar; \\&#x22;left\\&#x22; the drawer instead; \\&#x22;both\\&#x22; each of them. There is no \\&#x22;bar\\&#x22; value.&#x22;
  },
  hidden: {
    type: &#x22;boolean&#x22;,
    default: &#x22;false&#x22;,
    description:
      &#x22;Keeps the filter out of the interface while leaving it declared — useful to apply it from a URL or a link without offering it as a control.&#x22;
  },
  homepage: {
    type: &#x22;boolean&#x22;,
    default: &#x22;false&#x22;,
    description: &#x22;Also surfaces the facet on the home page.&#x22;
  },
  items: {
    type: &#x22;CFilterItem[]&#x22;,
    description:
      &#x22;Per-value icons, matched on the value. A CFilterItem is a value and an icon and nothing else, so this cannot relabel a value.&#x22;
  }
}"
/>

## Pitfalls [#pitfalls]

<Accordions>
  <Accordion title="A filter is declared and absolutely nothing renders">
    The usual cause is not in this repository. A filter is only a request: the column must be indexed,
    the **query web service must return its aggregation**, and the user must be authorized for it.
    Declaring \`filters\` never makes the server compute an aggregation.

    Check in that order — server first, configuration second. Inspect the result of a search and look
    for the aggregation under the exact \`name\` you declared; a mismatch there is silent, since an entry
    naming an aggregation nobody returns is indistinguishable from one the user may not see.
  </Accordion>

  <Accordion title="Below 1024px the filter bar is gone, not just narrower">
    There is no compact filter bar on mobile. The mobile branch renders none at all: the zone holds the
    drawer toggle alone, and every filter reaches the user through the drawer.

    The consequence to design for: a filter left at its default \`position\` — bar only — is reachable on
    a desktop and **not reachable at all** on a phone. If it matters on mobile, it needs \`"both"\`.
  </Accordion>

  <Accordion title="Nothing at all renders under the search field — no filters, no results, no message">
    Not a filter problem: the whole page below the search field is gated on whether the parameters
    describe a search the server would actually run. Landing on \`/search\` with no text is that case
    whenever the query web service in play does not allow an empty search — a backend setting,
    \`CCApp.queries[<query-name>].allowEmptySearch\`, not anything in this repository.

    A toast says so, once per arrival. Before that gate existed, the page rendered in full around a
    result that never existed — down to a "no results found" message blaming a search nobody had run,
    which is the worse failure of the two.
  </Accordion>

  <Accordion title="I listed filters under \`tabs\` and every tab shows the same ones">
    \`CJsonMint\` declares \`tabs.<name>.filters\` as a \`string[]\`, so it reads like a way to give each tab
    its own set of facets. &#x2A;*Nothing consumes it.** Searched across \`@sinequa/atomic\`,
    \`@sinequa/atomic-angular\` — both bundles — and this repository: no code reads that array. Declaring
    it is silent, and every tab keeps showing the facets the query returned aggregations for.

    That is worth naming rather than leaving to be rediscovered, and it is more than a curiosity: the
    customisation JSON is *meant* to be fully typed, \`CJsonMint\` being the reference for its shape. So
    this is a gap between the type and the code rather than an undocumented corner — the shape promises
    a feature the code never grew. It is recorded as a defect to report upstream.

    The facet set per tab is configured on the server instead — \`excludedAggregations\` on the tab, as
    the recipe above describes.

    And do not mistake it for the neighbouring feature flag:
    \`features.persistFiltersAcrossTabs\` keeps the filters the *user* has selected when they switch
    tabs, instead of clearing them. That is about the selection, not about which facets are offered.
  </Accordion>
</Accordions>

## What's next [#whats-next]

<Cards>
  <Card title="Typed filters, in code" href="/atomic/search/filters">
    What the library builds from those clicks: the \`filter\` helper, its operators, and the collapsing
    rules that surprise everyone once.
  </Card>

  <Card title="Where facet items come from" href="/atomic/search/aggregations">
    Aggregations themselves — paging through a long facet, and how tree facets expand.
  </Card>

  <Card title="Adding a filter, step by step" href="/mint/tutorial/filters">
    The tutorial's walkthrough, including the administration side.
  </Card>
</Cards>
`,a={contents:[{heading:void 0,content:`A search rarely stays a plain text query. The user ticks "PDF only", opens a folder in a tree, picks
a date range — and each of those has to reach the server as a condition on the results. In Mint you
do not write those conditions: you declare which columns are offered, and the library turns clicks
into query filters.`},{heading:void 0,content:"A Sinequa index stores documents as rows with typed **columns** (`docformat`, `treepath`, `modified`,\n`authors`, and whatever the administrator mapped from the source). An **aggregation** is the count of\ndocuments per distinct value of one column, computed by the server alongside the results — that is\nwhat fills a facet's list of choices. A filter always names a column, never a display label."},{heading:`minimal-example`,content:"Filters are configuration, not code: they live in the **customization JSON** of the application, in\nthe Sinequa administration, under the `filters` key. Nothing needs to be rebuilt to add one."},{heading:`minimal-example`,content:`**Nothing is needed on the application side.** No provider, no token, no code: the search page
already renders whatever the configuration declares and the server returns. That is worth stating
plainly, because it is the part people look for and do not find.`},{heading:`minimal-example`,content:`What does have to be true lives on the server, and there are two conditions: the column must be
**indexed**, and the query web service must **return the matching aggregation**. Declaring a filter
never causes an aggregation to be computed.`},{heading:`minimal-example`,content:`An aggregation is offered to the user **only if an entry here names it**. With no \`filters\` file, or an
empty one, the list of declared filters is empty and every match test fails — so the filter bar renders
**nothing at all**, however many aggregations the server returned.`},{heading:`minimal-example`,content:`That is the single most common cause of an empty filter bar, and it looks nothing like a configuration
problem: the request is fine, the response is full, and the interface is blank.`},{heading:`how-it-works`,content:`A declared filter is a *request*, not a guarantee. Four conditions decide whether the user ever sees
it, and three of them are outside this repository.`},{heading:`how-it-works`,content:`The authorization step is \`appStore.getAuthorized()\`, which takes what was declared and returns only
the aggregations the current user may see — so the same configuration renders differently for two
users, by design.`},{heading:`how-it-works`,content:'Where a filter lands is `position`. There is no `"bar"` value: **absence means the bar**, `"left"`\nputs it in the drawer instead, and `"both"` puts it in each. The left drawer itself is Mint\'s own —\na floating, non-modal panel, collapsed by default, which closes again when the pointer leaves it. It\nexists only if at least one authorized filter asks for it.'},{heading:`put-a-permanent-sources-filter-on-the-left`,content:`The common arrangement: file type and authors stay in the bar, while the source tree gets the room a
tree needs.`},{heading:`put-a-permanent-sources-filter-on-the-left`,content:"`expandedLevel` only means anything for a tree column: it is how many levels are open when the facet\nfirst renders."},{heading:`show-a-different-set-of-facets-per-tab`,content:`This one exists, and it is a backend setting rather than a key of the customisation JSON — which is
where everyone looks for it first.`},{heading:`show-a-different-set-of-facets-per-tab`,content:"A tab is a value of the tab distribution declared on the query web service, `CCQuery.tabSearch&#x60;, and\neach tab item carries an &#x2A;*`excludedAggregations`** field — with, above it,\n`CCTabSearch.loadAggregationsForSelectedTab`. Since a facet only renders when its aggregation comes\nback, excluding it per tab is the lever. Nothing to declare on this side."},{heading:`show-a-different-set-of-facets-per-tab`,content:"Those two fields have **no reader anywhere in the frontend** — searched across `@sinequa/atomic`,\n`@sinequa/atomic-angular` and this repository. That is consistent with them being server settings: the\nclient sends one tab name and renders whatever aggregations come back. But it also means the exact\nbehaviour is the query web service's, and this repository cannot demonstrate it."},{heading:`show-a-different-set-of-facets-per-tab`,content:`Confirm against Sinequa's server documentation before relying on it, and treat what follows as the
shape rather than the guarantee.`},{heading:`show-a-different-set-of-facets-per-tab`,content:"If it has to be decided by the application rather than by the administration, `FiltersBarComponent`\ntakes `includeFilters` and `excludeFilters` inputs — a template change, and the choice can then\ndepend on anything the component knows."},{heading:`turn-a-facets-search-field-off`,content:"Facets are searchable by default, which is right for a column with hundreds of values and noise on\none with five. `searchable: false` removes the field."},{heading:`turn-a-facets-search-field-off`,content:"Two columns are non-searchable whatever you declare — `concepts` and `size` — because a search\nfield over them answers nothing useful. That list is the `NON_SEARCHABLE_COLUMNS` token, so an\napplication can change it."},{heading:`give-one-value-its-own-icon`,content:"`items` maps a value of the column to an icon, leaving the others alone."},{heading:`give-one-value-its-own-icon`,content:"Icons only. A `CFilterItem` is a `value` and an `icon`, so there is no per-value label to override\nhere — the labels come from the index."},{heading:`options`,content:"Every key of one `filters` entry."},{heading:`options`,content:`<TypeTable
  type="{
  name: {
    type: &#x22;string&#x22;,
    description:
      &#x22;The aggregation's name, as the query web service returns it. This is the join with the server: an entry naming an aggregation nobody returns is indistinguishable from one the user may not see.&#x22;
  },
  column: {
    type: &#x22;string&#x22;,
    description: &#x22;The indexed column the filter constrains. Never a display label.&#x22;
  },
  display: {
    type: &#x22;string&#x22;,
    description:
      &#x22;Label shown to the user. Absent, the name is shown as-is. It is a translation key, so it can be localised like any other label.&#x22;
  },
  icon: {
    type: &#x22;string&#x22;,
    description: &#x22;A FontAwesome class, shown before the label.&#x22;
  },
  searchable: {
    type: &#x22;boolean&#x22;,
    default: &#x22;true&#x22;,
    description:
      &#x22;A search field inside the facet. On by default — set it to false to remove it. The columns listed in NON_SEARCHABLE_COLUMNS (concepts and size) are forced off whatever this says.&#x22;
  },
  expandedLevel: {
    type: &#x22;number&#x22;,
    description:
      &#x22;Tree columns only — it is applied under an isTree test, so it does nothing on a flat facet. Also ignored when 0, because the check is on truthiness: there is no way to ask for a fully collapsed tree through this key.&#x22;
  },
  position: {
    type: '&#x22;left&#x22; | &#x22;both&#x22;',
    description:
      &#x22;Where the filter renders. Absent means the filter bar; \\&#x22;left\\&#x22; the drawer instead; \\&#x22;both\\&#x22; each of them. There is no \\&#x22;bar\\&#x22; value.&#x22;
  },
  hidden: {
    type: &#x22;boolean&#x22;,
    default: &#x22;false&#x22;,
    description:
      &#x22;Keeps the filter out of the interface while leaving it declared — useful to apply it from a URL or a link without offering it as a control.&#x22;
  },
  homepage: {
    type: &#x22;boolean&#x22;,
    default: &#x22;false&#x22;,
    description: &#x22;Also surfaces the facet on the home page.&#x22;
  },
  items: {
    type: &#x22;CFilterItem[]&#x22;,
    description:
      &#x22;Per-value icons, matched on the value. A CFilterItem is a value and an icon and nothing else, so this cannot relabel a value.&#x22;
  }
}"
/>`},{heading:`pitfalls`,content:`The usual cause is not in this repository. A filter is only a request: the column must be indexed,
the **query web service must return its aggregation**, and the user must be authorized for it.
Declaring \`filters\` never makes the server compute an aggregation.`},{heading:`pitfalls`,content:`Check in that order — server first, configuration second. Inspect the result of a search and look
for the aggregation under the exact \`name\` you declared; a mismatch there is silent, since an entry
naming an aggregation nobody returns is indistinguishable from one the user may not see.`},{heading:`pitfalls`,content:`There is no compact filter bar on mobile. The mobile branch renders none at all: the zone holds the
drawer toggle alone, and every filter reaches the user through the drawer.`},{heading:`pitfalls`,content:'The consequence to design for: a filter left at its default `position` — bar only — is reachable on\na desktop and **not reachable at all** on a phone. If it matters on mobile, it needs `"both"`.'},{heading:`pitfalls`,content:"Not a filter problem: the whole page below the search field is gated on whether the parameters\ndescribe a search the server would actually run. Landing on `/search` with no text is that case\nwhenever the query web service in play does not allow an empty search — a backend setting,\n`CCApp.queries[<query-name>].allowEmptySearch`, not anything in this repository."},{heading:`pitfalls`,content:`A toast says so, once per arrival. Before that gate existed, the page rendered in full around a
result that never existed — down to a "no results found" message blaming a search nobody had run,
which is the worse failure of the two.`},{heading:`pitfalls`,content:"`CJsonMint` declares `tabs.<name>.filters` as a `string[]`, so it reads like a way to give each tab\nits own set of facets. &#x2A;*Nothing consumes it.** Searched across `@sinequa/atomic`,\n`@sinequa/atomic-angular` — both bundles — and this repository: no code reads that array. Declaring\nit is silent, and every tab keeps showing the facets the query returned aggregations for."},{heading:`pitfalls`,content:`That is worth naming rather than leaving to be rediscovered, and it is more than a curiosity: the
customisation JSON is *meant* to be fully typed, \`CJsonMint\` being the reference for its shape. So
this is a gap between the type and the code rather than an undocumented corner — the shape promises
a feature the code never grew. It is recorded as a defect to report upstream.`},{heading:`pitfalls`,content:"The facet set per tab is configured on the server instead — `excludedAggregations` on the tab, as\nthe recipe above describes."},{heading:`pitfalls`,content:`And do not mistake it for the neighbouring feature flag:
\`features.persistFiltersAcrossTabs\` keeps the filters the *user* has selected when they switch
tabs, instead of clearing them. That is about the selection, not about which facets are offered.`},{heading:`whats-next`,content:"What the library builds from those clicks: the `filter` helper, its operators, and the collapsing\nrules that surprise everyone once."},{heading:`whats-next`,content:`Aggregations themselves — paging through a long facet, and how tree facets expand.`},{heading:`whats-next`,content:`The tutorial's walkthrough, including the administration side.`}],headings:[{id:`minimal-example`,content:`Minimal example`},{id:`how-it-works`,content:`How it works`},{id:`recipes`,content:`Recipes`},{id:`put-a-permanent-sources-filter-on-the-left`,content:`Put a permanent Sources filter on the left`},{id:`show-a-different-set-of-facets-per-tab`,content:`Show a different set of facets per tab`},{id:`turn-a-facets-search-field-off`,content:`Turn a facet's search field off`},{id:`give-one-value-its-own-icon`,content:`Give one value its own icon`},{id:`options`,content:`Options`},{id:`pitfalls`,content:`Pitfalls`},{id:`whats-next`,content:`What's next`}]},o=[{depth:2,url:`#minimal-example`,title:(0,n.jsx)(n.Fragment,{children:`Minimal example`})},{depth:2,url:`#how-it-works`,title:(0,n.jsx)(n.Fragment,{children:`How it works`})},{depth:2,url:`#recipes`,title:(0,n.jsx)(n.Fragment,{children:`Recipes`})},{depth:3,url:`#put-a-permanent-sources-filter-on-the-left`,title:(0,n.jsx)(n.Fragment,{children:`Put a permanent Sources filter on the left`})},{depth:3,url:`#show-a-different-set-of-facets-per-tab`,title:(0,n.jsx)(n.Fragment,{children:`Show a different set of facets per tab`})},{depth:3,url:`#turn-a-facets-search-field-off`,title:(0,n.jsx)(n.Fragment,{children:`Turn a facet's search field off`})},{depth:3,url:`#give-one-value-its-own-icon`,title:(0,n.jsx)(n.Fragment,{children:`Give one value its own icon`})},{depth:2,url:`#options`,title:(0,n.jsx)(n.Fragment,{children:`Options`})},{depth:2,url:`#pitfalls`,title:(0,n.jsx)(n.Fragment,{children:`Pitfalls`})},{depth:2,url:`#whats-next`,title:(0,n.jsx)(n.Fragment,{children:`What's next`})}];function s(e){let t={code:`code`,em:`em`,h2:`h2`,h3:`h3`,p:`p`,pre:`pre`,span:`span`,strong:`strong`,...e.components},{Accordion:r,Accordions:i,Callout:a,Card:o,Cards:s,Mermaid:c,TypeTable:u}=t;return r||l(`Accordion`,!0),i||l(`Accordions`,!0),a||l(`Callout`,!0),o||l(`Card`,!0),s||l(`Cards`,!0),c||l(`Mermaid`,!0),u||l(`TypeTable`,!0),(0,n.jsxs)(n.Fragment,{children:[(0,n.jsx)(t.p,{children:`A search rarely stays a plain text query. The user ticks "PDF only", opens a folder in a tree, picks
a date range — and each of those has to reach the server as a condition on the results. In Mint you
do not write those conditions: you declare which columns are offered, and the library turns clicks
into query filters.`}),`
`,(0,n.jsx)(a,{title:`Concept — aggregation`,children:(0,n.jsxs)(t.p,{children:[`A Sinequa index stores documents as rows with typed `,(0,n.jsx)(t.strong,{children:`columns`}),` (`,(0,n.jsx)(t.code,{children:`docformat`}),`, `,(0,n.jsx)(t.code,{children:`treepath`}),`, `,(0,n.jsx)(t.code,{children:`modified`}),`,
`,(0,n.jsx)(t.code,{children:`authors`}),`, and whatever the administrator mapped from the source). An `,(0,n.jsx)(t.strong,{children:`aggregation`}),` is the count of
documents per distinct value of one column, computed by the server alongside the results — that is
what fills a facet's list of choices. A filter always names a column, never a display label.`]})}),`
`,(0,n.jsx)(t.h2,{id:`minimal-example`,children:`Minimal example`}),`
`,(0,n.jsxs)(t.p,{children:[`Filters are configuration, not code: they live in the `,(0,n.jsx)(t.strong,{children:`customization JSON`}),` of the application, in
the Sinequa administration, under the `,(0,n.jsx)(t.code,{children:`filters`}),` key. Nothing needs to be rebuilt to add one.`]}),`
`,(0,n.jsx)(n.Fragment,{children:(0,n.jsx)(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-light":`#24292e`,"--shiki-dark":`#e1e4e8`,"--shiki-light-bg":`#fff`,"--shiki-dark-bg":`#24292e`},tabIndex:`0`,title:`customization JSON`,icon:`<svg viewBox="0 0 24 24"><path d="M 6,1 C 4.354992,1 3,2.354992 3,4 v 16 c 0,1.645008 1.354992,3 3,3 h 12 c 1.645008,0 3,-1.354992 3,-3 V 8 7 A 1.0001,1.0001 0 0 0 20.707031,6.2929687 l -5,-5 A 1.0001,1.0001 0 0 0 15,1 h -1 z m 0,2 h 7 v 3 c 0,1.645008 1.354992,3 3,3 h 3 v 11 c 0,0.564129 -0.435871,1 -1,1 H 6 C 5.4358712,21 5,20.564129 5,20 V 4 C 5,3.4358712 5.4358712,3 6,3 Z M 15,3.4140625 18.585937,7 H 16 C 15.435871,7 15,6.5641288 15,6 Z" fill="currentColor" /></svg>`,children:(0,n.jsxs)(t.code,{children:[(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`{`})}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#005CC5`,"--shiki-dark":`#79B8FF`},children:`  "filters"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`: [`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`    { `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#005CC5`,"--shiki-dark":`#79B8FF`},children:`"name"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`: `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`"Treepath"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`, `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#005CC5`,"--shiki-dark":`#79B8FF`},children:`"column"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`: `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`"treepath"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`, `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#005CC5`,"--shiki-dark":`#79B8FF`},children:`"display"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`: `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`"Sources"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`, `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#005CC5`,"--shiki-dark":`#79B8FF`},children:`"icon"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`: `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`"fa-folder-tree"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` },`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`    { `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#005CC5`,"--shiki-dark":`#79B8FF`},children:`"name"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`: `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`"Docformat"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`, `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#005CC5`,"--shiki-dark":`#79B8FF`},children:`"column"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`: `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`"docformat"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`, `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#005CC5`,"--shiki-dark":`#79B8FF`},children:`"display"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`: `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`"File type"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`, `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#005CC5`,"--shiki-dark":`#79B8FF`},children:`"icon"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`: `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`"fa-file"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` },`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`    { `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#005CC5`,"--shiki-dark":`#79B8FF`},children:`"name"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`: `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`"Authors"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`, `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#005CC5`,"--shiki-dark":`#79B8FF`},children:`"column"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`: `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`"authors"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`, `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#005CC5`,"--shiki-dark":`#79B8FF`},children:`"display"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`: `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`"Authors"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`, `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#005CC5`,"--shiki-dark":`#79B8FF`},children:`"searchable"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`: `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#005CC5`,"--shiki-dark":`#79B8FF`},children:`true`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` }`})]}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`  ]`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`}`})})]})})}),`
`,(0,n.jsxs)(t.p,{children:[(0,n.jsx)(t.strong,{children:`Nothing is needed on the application side.`}),` No provider, no token, no code: the search page
already renders whatever the configuration declares and the server returns. That is worth stating
plainly, because it is the part people look for and do not find.`]}),`
`,(0,n.jsxs)(t.p,{children:[`What does have to be true lives on the server, and there are two conditions: the column must be
`,(0,n.jsx)(t.strong,{children:`indexed`}),`, and the query web service must `,(0,n.jsx)(t.strong,{children:`return the matching aggregation`}),`. Declaring a filter
never causes an aggregation to be computed.`]}),`
`,(0,n.jsxs)(a,{type:`warn`,title:`This file is a whitelist, not decoration`,children:[(0,n.jsxs)(t.p,{children:[`An aggregation is offered to the user `,(0,n.jsx)(t.strong,{children:`only if an entry here names it`}),`. With no `,(0,n.jsx)(t.code,{children:`filters`}),` file, or an
empty one, the list of declared filters is empty and every match test fails — so the filter bar renders
`,(0,n.jsx)(t.strong,{children:`nothing at all`}),`, however many aggregations the server returned.`]}),(0,n.jsx)(t.p,{children:`That is the single most common cause of an empty filter bar, and it looks nothing like a configuration
problem: the request is fine, the response is full, and the interface is blank.`})]}),`
`,(0,n.jsx)(t.h2,{id:`how-it-works`,children:`How it works`}),`
`,(0,n.jsxs)(t.p,{children:[`A declared filter is a `,(0,n.jsx)(t.em,{children:`request`}),`, not a guarantee. Four conditions decide whether the user ever sees
it, and three of them are outside this repository.`]}),`
`,(0,n.jsx)(c,{svg:`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 546.1175 1499.6139999999998" width="546.1175" height="1499.6139999999998" style="--bg:var(--color-fd-card);--fg:var(--color-fd-foreground);--line:var(--color-fd-muted-foreground);--accent:var(--color-fd-primary);--muted:var(--color-fd-muted-foreground);--surface:var(--color-fd-secondary);--border:color-mix(in oklab, var(--color-fd-muted-foreground) 70%, var(--color-fd-border))">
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
<polyline class="edge" data-from="A" data-to="B" data-style="solid" data-arrow-start="false" data-arrow-end="true" points="138.27249999999995,44.900000000000006 138.27249999999995,92.9" fill="none" stroke="var(--_line)" stroke-width="1" marker-end="url(#arrowhead)" />
<polyline class="edge" data-from="B" data-to="Z" data-style="solid" data-arrow-start="false" data-arrow-end="true" data-label="no" points="97.39383333333328,297.29333333333335 97.39383333333328,442.47200000000004 76.53574999999998,442.47200000000004 76.53574999999998,1265.5139999999997 101.21520833333331,1265.5139999999997 101.21520833333331,1277.5139999999997" fill="none" stroke="var(--_line)" stroke-width="1" marker-end="url(#arrowhead)" />
<polyline class="edge" data-from="B" data-to="C" data-style="solid" data-arrow-start="false" data-arrow-end="true" data-label="yes" points="179.15116666666663,297.29333333333335 179.15116666666663,374.172 249.07424999999998,374.172 249.07424999999998,454.47200000000004" fill="none" stroke="var(--_line)" stroke-width="1" marker-end="url(#arrowhead)" />
<polyline class="edge" data-from="C" data-to="Z" data-style="solid" data-arrow-start="false" data-arrow-end="true" data-label="no" points="195.22808333333333,723.7028333333334 195.22808333333333,1150.812 177.56849999999997,1150.812 177.56849999999997,1195.1119999999999 135.2294583333333,1195.1119999999999 135.2294583333333,1277.5139999999997" fill="none" stroke="var(--_line)" stroke-width="1" marker-end="url(#arrowhead)" />
<polyline class="edge" data-from="C" data-to="D" data-style="solid" data-arrow-start="false" data-arrow-end="true" data-label="yes" points="302.92041666666665,723.7028333333334 302.92041666666665,813.549 320.5799999999999,813.549 320.5799999999999,893.8489999999999" fill="none" stroke="var(--_line)" stroke-width="1" marker-end="url(#arrowhead)" />
<polyline class="edge" data-from="D" data-to="Z" data-style="solid" data-arrow-start="false" data-arrow-end="true" data-label="no" points="285.75283333333334,1067.9848333333332 285.75283333333334,1207.1119999999999 169.2437083333333,1207.1119999999999 169.2437083333333,1277.5139999999997" fill="none" stroke="var(--_line)" stroke-width="1" marker-end="url(#arrowhead)" />
<polyline class="edge" data-from="D" data-to="E" data-style="solid" data-arrow-start="false" data-arrow-end="true" data-label="yes" points="355.4071666666666,1067.9848333333332 355.4071666666666,1138.812 346.845,1138.812 346.845,1219.1119999999999" fill="none" stroke="var(--_line)" stroke-width="1" marker-end="url(#arrowhead)" />
<polyline class="edge" data-from="E" data-to="F" data-style="solid" data-arrow-start="false" data-arrow-end="true" data-label="absent" points="317.0195,1308.5884999999998 317.0195,1350.4139999999998 152.53699999999998,1350.4139999999998 152.53699999999998,1442.7139999999997" fill="none" stroke="var(--_line)" stroke-width="1" marker-end="url(#arrowhead)" />
<polyline class="edge" data-from="E" data-to="G" data-style="solid" data-arrow-start="false" data-arrow-end="true" data-label="left" points="346.845,1338.4139999999998 346.845,1374.4139999999998 277.321,1374.4139999999998 277.321,1442.7139999999997" fill="none" stroke="var(--_line)" stroke-width="1" marker-end="url(#arrowhead)" />
<polyline class="edge" data-from="E" data-to="H" data-style="solid" data-arrow-start="false" data-arrow-end="true" data-label="both" points="376.67049999999995,1308.5884999999998 376.67049999999995,1350.4139999999998 446.19449999999995,1350.4139999999998 446.19449999999995,1442.7139999999997" fill="none" stroke="var(--_line)" stroke-width="1" marker-end="url(#arrowhead)" />
<g class="edge-label" data-from="B" data-to="Z" data-label="no">
  <rect x="61.53574999999998" y="1204.2139999999997" width="29.53" height="30.3" rx="2" ry="2" fill="var(--bg)" stroke="var(--_inner-stroke)" stroke-width="1" />
  <text x="76.30074999999998" y="1219.3639999999998" text-anchor="middle" font-size="11" font-weight="400" fill="var(--_text-sec)" dy="3.8499999999999996">no</text>
</g>
<g class="edge-label" data-from="B" data-to="C" data-label="yes">
  <rect x="231.07424999999995" y="381.172" width="35.47" height="30.3" rx="2" ry="2" fill="var(--bg)" stroke="var(--_inner-stroke)" stroke-width="1" />
  <text x="248.80924999999996" y="396.322" text-anchor="middle" font-size="11" font-weight="400" fill="var(--_text-sec)" dy="3.8499999999999996">yes</text>
</g>
<g class="edge-label" data-from="C" data-to="Z" data-label="no">
  <rect x="162.56849999999997" y="1157.812" width="29.53" height="30.3" rx="2" ry="2" fill="var(--bg)" stroke="var(--_inner-stroke)" stroke-width="1" />
  <text x="177.33349999999996" y="1172.962" text-anchor="middle" font-size="11" font-weight="400" fill="var(--_text-sec)" dy="3.8499999999999996">no</text>
</g>
<g class="edge-label" data-from="C" data-to="D" data-label="yes">
  <rect x="302.5799999999999" y="820.549" width="35.47" height="30.3" rx="2" ry="2" fill="var(--bg)" stroke="var(--_inner-stroke)" stroke-width="1" />
  <text x="320.31499999999994" y="835.699" text-anchor="middle" font-size="11" font-weight="400" fill="var(--_text-sec)" dy="3.8499999999999996">yes</text>
</g>
<g class="edge-label" data-from="D" data-to="Z" data-label="no">
  <rect x="270.75283333333334" y="1145.812" width="29.53" height="30.3" rx="2" ry="2" fill="var(--bg)" stroke="var(--_inner-stroke)" stroke-width="1" />
  <text x="285.51783333333333" y="1160.962" text-anchor="middle" font-size="11" font-weight="400" fill="var(--_text-sec)" dy="3.8499999999999996">no</text>
</g>
<g class="edge-label" data-from="D" data-to="E" data-label="yes">
  <rect x="328.845" y="1145.812" width="35.47" height="30.3" rx="2" ry="2" fill="var(--bg)" stroke="var(--_inner-stroke)" stroke-width="1" />
  <text x="346.58000000000004" y="1160.962" text-anchor="middle" font-size="11" font-weight="400" fill="var(--_text-sec)" dy="3.8499999999999996">yes</text>
</g>
<g class="edge-label" data-from="E" data-to="F" data-label="absent">
  <rect x="127.53699999999998" y="1357.4139999999998" width="49.726000000000006" height="30.3" rx="2" ry="2" fill="var(--bg)" stroke="var(--_inner-stroke)" stroke-width="1" />
  <text x="152.39999999999998" y="1372.5639999999999" text-anchor="middle" font-size="11" font-weight="400" fill="var(--_text-sec)" dy="3.8499999999999996">absent</text>
</g>
<g class="edge-label" data-from="E" data-to="G" data-label="left">
  <rect x="261.821" y="1381.4139999999998" width="30.717999999999996" height="30.3" rx="2" ry="2" fill="var(--bg)" stroke="var(--_inner-stroke)" stroke-width="1" />
  <text x="277.18" y="1396.5639999999999" text-anchor="middle" font-size="11" font-weight="400" fill="var(--_text-sec)" dy="3.8499999999999996">left</text>
</g>
<g class="edge-label" data-from="E" data-to="H" data-label="both">
  <rect x="427.19449999999995" y="1357.4139999999998" width="37.846000000000004" height="30.3" rx="2" ry="2" fill="var(--bg)" stroke="var(--_inner-stroke)" stroke-width="1" />
  <text x="446.11749999999995" y="1372.5639999999999" text-anchor="middle" font-size="11" font-weight="400" fill="var(--_text-sec)" dy="3.8499999999999996">both</text>
</g>
<g class="node" data-id="A" data-label="filters entry in the customization JSON" data-shape="rectangle">
  <rect x="8" y="8" width="260.5449999999999" height="36.900000000000006" rx="0" ry="0" fill="var(--_node-fill)" stroke="var(--_node-stroke)" stroke-width="0.75" />
  <text x="138.27249999999995" y="26.450000000000003" text-anchor="middle" font-size="13" font-weight="500" fill="var(--_text)" dy="4.55">filters entry in the customization JSON</text>
</g>
<g class="node" data-id="B" data-label="column indexed on the server?" data-shape="diamond">
  <polygon points="138.27249999999995,92.89999999999999 260.90849999999995,215.536 138.27249999999995,338.172 15.636499999999941,215.536" fill="var(--_node-fill)" stroke="var(--_node-stroke)" stroke-width="0.75" />
  <text x="138.27249999999995" y="215.536" text-anchor="middle" font-size="13" font-weight="500" fill="var(--_text)" dy="4.55">column indexed on the server?</text>
</g>
<g class="node" data-id="Z" data-label="nothing renders" data-shape="rectangle">
  <rect x="67.20095833333332" y="1277.5139999999997" width="136.057" height="36.900000000000006" rx="0" ry="0" fill="var(--_node-fill)" stroke="var(--_node-stroke)" stroke-width="0.75" />
  <text x="135.2294583333333" y="1295.9639999999997" text-anchor="middle" font-size="13" font-weight="500" fill="var(--_text)" dy="4.55">nothing renders</text>
</g>
<g class="node" data-id="C" data-label="query web service returns the aggregation?" data-shape="diamond">
  <polygon points="249.07424999999998,454.4720000000001 410.61275,616.0105000000001 249.07424999999998,777.5490000000001 87.53574999999998,616.0105000000001" fill="var(--_node-fill)" stroke="var(--_node-stroke)" stroke-width="0.75" />
  <text x="249.07424999999998" y="616.0105000000001" text-anchor="middle" font-size="13" font-weight="500" fill="var(--_text)" dy="4.55">query web service returns the aggregation?</text>
</g>
<g class="node" data-id="D" data-label="authorized for this user?" data-shape="diamond">
  <polygon points="320.58,893.8489999999999 425.0615,998.3304999999999 320.58,1102.812 216.09849999999997,998.3304999999999" fill="var(--_node-fill)" stroke="var(--_node-stroke)" stroke-width="0.75" />
  <text x="320.58" y="998.3304999999999" text-anchor="middle" font-size="13" font-weight="500" fill="var(--_text)" dy="4.55">authorized for this user?</text>
</g>
<g class="node" data-id="E" data-label="position?" data-shape="diamond">
  <polygon points="346.84499999999997,1219.1119999999999 406.496,1278.763 346.84499999999997,1338.414 287.19399999999996,1278.763" fill="var(--_node-fill)" stroke="var(--_node-stroke)" stroke-width="0.75" />
  <text x="346.84499999999997" y="1278.763" text-anchor="middle" font-size="13" font-weight="500" fill="var(--_text)" dy="4.55">position?</text>
</g>
<g class="node" data-id="F" data-label="filter bar" data-shape="rectangle">
  <rect x="107.47949999999997" y="1442.7139999999997" width="90.11500000000001" height="36.900000000000006" rx="0" ry="0" fill="var(--_node-fill)" stroke="var(--_node-stroke)" stroke-width="0.75" />
  <text x="152.53699999999998" y="1461.1639999999998" text-anchor="middle" font-size="13" font-weight="500" fill="var(--_text)" dy="4.55">filter bar</text>
</g>
<g class="node" data-id="G" data-label="left drawer" data-shape="rectangle">
  <rect x="225.5945" y="1442.7139999999997" width="103.453" height="36.900000000000006" rx="0" ry="0" fill="var(--_node-fill)" stroke="var(--_node-stroke)" stroke-width="0.75" />
  <text x="277.321" y="1461.1639999999998" text-anchor="middle" font-size="13" font-weight="500" fill="var(--_text)" dy="4.55">left drawer</text>
</g>
<g class="node" data-id="H" data-label="filter bar and left drawer" data-shape="rectangle">
  <rect x="357.0475" y="1442.7139999999997" width="178.294" height="36.900000000000006" rx="0" ry="0" fill="var(--_node-fill)" stroke="var(--_node-stroke)" stroke-width="0.75" />
  <text x="446.1945" y="1461.1639999999998" text-anchor="middle" font-size="13" font-weight="500" fill="var(--_text)" dy="4.55">filter bar and left drawer</text>
</g>
</svg>`,chart:`flowchart TD
  A["filters entry in the customization JSON"] --> B{"column indexed on the server?"}
  B -->|"no"| Z["nothing renders"]
  B -->|"yes"| C{"query web service returns the aggregation?"}
  C -->|"no"| Z
  C -->|"yes"| D{"authorized for this user?"}
  D -->|"no"| Z
  D -->|"yes"| E{"position?"}
  E -->|"absent"| F["filter bar"]
  E -->|"left"| G["left drawer"]
  E -->|"both"| H["filter bar and left drawer"]`}),`
`,(0,n.jsxs)(t.p,{children:[`The authorization step is `,(0,n.jsx)(t.code,{children:`appStore.getAuthorized()`}),`, which takes what was declared and returns only
the aggregations the current user may see — so the same configuration renders differently for two
users, by design.`]}),`
`,(0,n.jsxs)(t.p,{children:[`Where a filter lands is `,(0,n.jsx)(t.code,{children:`position`}),`. There is no `,(0,n.jsx)(t.code,{children:`"bar"`}),` value: `,(0,n.jsx)(t.strong,{children:`absence means the bar`}),`, `,(0,n.jsx)(t.code,{children:`"left"`}),`
puts it in the drawer instead, and `,(0,n.jsx)(t.code,{children:`"both"`}),` puts it in each. The left drawer itself is Mint's own —
a floating, non-modal panel, collapsed by default, which closes again when the pointer leaves it. It
exists only if at least one authorized filter asks for it.`]}),`
`,(0,n.jsx)(t.h2,{id:`recipes`,children:`Recipes`}),`
`,(0,n.jsx)(t.h3,{id:`put-a-permanent-sources-filter-on-the-left`,children:`Put a permanent Sources filter on the left`}),`
`,(0,n.jsx)(t.p,{children:`The common arrangement: file type and authors stay in the bar, while the source tree gets the room a
tree needs.`}),`
`,(0,n.jsx)(n.Fragment,{children:(0,n.jsx)(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-light":`#24292e`,"--shiki-dark":`#e1e4e8`,"--shiki-light-bg":`#fff`,"--shiki-dark-bg":`#24292e`},tabIndex:`0`,title:`customization JSON`,icon:`<svg viewBox="0 0 24 24"><path d="M 6,1 C 4.354992,1 3,2.354992 3,4 v 16 c 0,1.645008 1.354992,3 3,3 h 12 c 1.645008,0 3,-1.354992 3,-3 V 8 7 A 1.0001,1.0001 0 0 0 20.707031,6.2929687 l -5,-5 A 1.0001,1.0001 0 0 0 15,1 h -1 z m 0,2 h 7 v 3 c 0,1.645008 1.354992,3 3,3 h 3 v 11 c 0,0.564129 -0.435871,1 -1,1 H 6 C 5.4358712,21 5,20.564129 5,20 V 4 C 5,3.4358712 5.4358712,3 6,3 Z M 15,3.4140625 18.585937,7 H 16 C 15.435871,7 15,6.5641288 15,6 Z" fill="currentColor" /></svg>`,children:(0,n.jsxs)(t.code,{children:[(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`{`})}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#005CC5`,"--shiki-dark":`#79B8FF`},children:`  "filters"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`: [`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`    { `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#005CC5`,"--shiki-dark":`#79B8FF`},children:`"name"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`: `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`"Treepath"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`, `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#005CC5`,"--shiki-dark":`#79B8FF`},children:`"column"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`: `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`"treepath"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`, `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#005CC5`,"--shiki-dark":`#79B8FF`},children:`"display"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`: `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`"Sources"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`, `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#005CC5`,"--shiki-dark":`#79B8FF`},children:`"position"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`: `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`"left"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`, `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#005CC5`,"--shiki-dark":`#79B8FF`},children:`"expandedLevel"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`: `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#005CC5`,"--shiki-dark":`#79B8FF`},children:`1`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` },`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`    { `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#005CC5`,"--shiki-dark":`#79B8FF`},children:`"name"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`: `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`"Docformat"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`, `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#005CC5`,"--shiki-dark":`#79B8FF`},children:`"column"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`: `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`"docformat"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`, `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#005CC5`,"--shiki-dark":`#79B8FF`},children:`"display"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`: `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`"File type"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` }`})]}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`  ]`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`}`})})]})})}),`
`,(0,n.jsxs)(t.p,{children:[(0,n.jsx)(t.code,{children:`expandedLevel`}),` only means anything for a tree column: it is how many levels are open when the facet
first renders.`]}),`
`,(0,n.jsx)(t.h3,{id:`show-a-different-set-of-facets-per-tab`,children:`Show a different set of facets per tab`}),`
`,(0,n.jsx)(t.p,{children:`This one exists, and it is a backend setting rather than a key of the customisation JSON — which is
where everyone looks for it first.`}),`
`,(0,n.jsxs)(t.p,{children:[`A tab is a value of the tab distribution declared on the query web service, `,(0,n.jsx)(t.code,{children:`CCQuery.tabSearch`}),`, and
each tab item carries an `,(0,n.jsx)(t.strong,{children:(0,n.jsx)(t.code,{children:`excludedAggregations`})}),` field — with, above it,
`,(0,n.jsx)(t.code,{children:`CCTabSearch.loadAggregationsForSelectedTab`}),`. Since a facet only renders when its aggregation comes
back, excluding it per tab is the lever. Nothing to declare on this side.`]}),`
`,(0,n.jsxs)(a,{type:`warn`,title:`Server-side, and therefore unverified here`,children:[(0,n.jsxs)(t.p,{children:[`Those two fields have `,(0,n.jsx)(t.strong,{children:`no reader anywhere in the frontend`}),` — searched across `,(0,n.jsx)(t.code,{children:`@sinequa/atomic`}),`,
`,(0,n.jsx)(t.code,{children:`@sinequa/atomic-angular`}),` and this repository. That is consistent with them being server settings: the
client sends one tab name and renders whatever aggregations come back. But it also means the exact
behaviour is the query web service's, and this repository cannot demonstrate it.`]}),(0,n.jsx)(t.p,{children:`Confirm against Sinequa's server documentation before relying on it, and treat what follows as the
shape rather than the guarantee.`})]}),`
`,(0,n.jsxs)(t.p,{children:[`If it has to be decided by the application rather than by the administration, `,(0,n.jsx)(t.code,{children:`FiltersBarComponent`}),`
takes `,(0,n.jsx)(t.code,{children:`includeFilters`}),` and `,(0,n.jsx)(t.code,{children:`excludeFilters`}),` inputs — a template change, and the choice can then
depend on anything the component knows.`]}),`
`,(0,n.jsx)(t.h3,{id:`turn-a-facets-search-field-off`,children:`Turn a facet's search field off`}),`
`,(0,n.jsxs)(t.p,{children:[`Facets are searchable by default, which is right for a column with hundreds of values and noise on
one with five. `,(0,n.jsx)(t.code,{children:`searchable: false`}),` removes the field.`]}),`
`,(0,n.jsx)(n.Fragment,{children:(0,n.jsx)(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-light":`#24292e`,"--shiki-dark":`#e1e4e8`,"--shiki-light-bg":`#fff`,"--shiki-dark-bg":`#24292e`},tabIndex:`0`,title:`customization JSON`,icon:`<svg viewBox="0 0 24 24"><path d="M 6,1 C 4.354992,1 3,2.354992 3,4 v 16 c 0,1.645008 1.354992,3 3,3 h 12 c 1.645008,0 3,-1.354992 3,-3 V 8 7 A 1.0001,1.0001 0 0 0 20.707031,6.2929687 l -5,-5 A 1.0001,1.0001 0 0 0 15,1 h -1 z m 0,2 h 7 v 3 c 0,1.645008 1.354992,3 3,3 h 3 v 11 c 0,0.564129 -0.435871,1 -1,1 H 6 C 5.4358712,21 5,20.564129 5,20 V 4 C 5,3.4358712 5.4358712,3 6,3 Z M 15,3.4140625 18.585937,7 H 16 C 15.435871,7 15,6.5641288 15,6 Z" fill="currentColor" /></svg>`,children:(0,n.jsxs)(t.code,{children:[(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`{`})}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#005CC5`,"--shiki-dark":`#79B8FF`},children:`  "filters"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`: [{ `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#005CC5`,"--shiki-dark":`#79B8FF`},children:`"name"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`: `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`"Docformat"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`, `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#005CC5`,"--shiki-dark":`#79B8FF`},children:`"column"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`: `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`"docformat"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`, `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#005CC5`,"--shiki-dark":`#79B8FF`},children:`"display"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`: `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`"File type"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`, `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#005CC5`,"--shiki-dark":`#79B8FF`},children:`"searchable"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`: `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#005CC5`,"--shiki-dark":`#79B8FF`},children:`false`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` }]`})]}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`}`})})]})})}),`
`,(0,n.jsxs)(t.p,{children:[`Two columns are non-searchable whatever you declare — `,(0,n.jsx)(t.code,{children:`concepts`}),` and `,(0,n.jsx)(t.code,{children:`size`}),` — because a search
field over them answers nothing useful. That list is the `,(0,n.jsx)(t.code,{children:`NON_SEARCHABLE_COLUMNS`}),` token, so an
application can change it.`]}),`
`,(0,n.jsx)(t.h3,{id:`give-one-value-its-own-icon`,children:`Give one value its own icon`}),`
`,(0,n.jsxs)(t.p,{children:[(0,n.jsx)(t.code,{children:`items`}),` maps a value of the column to an icon, leaving the others alone.`]}),`
`,(0,n.jsx)(n.Fragment,{children:(0,n.jsx)(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-light":`#24292e`,"--shiki-dark":`#e1e4e8`,"--shiki-light-bg":`#fff`,"--shiki-dark-bg":`#24292e`},tabIndex:`0`,title:`customization JSON`,icon:`<svg viewBox="0 0 24 24"><path d="M 6,1 C 4.354992,1 3,2.354992 3,4 v 16 c 0,1.645008 1.354992,3 3,3 h 12 c 1.645008,0 3,-1.354992 3,-3 V 8 7 A 1.0001,1.0001 0 0 0 20.707031,6.2929687 l -5,-5 A 1.0001,1.0001 0 0 0 15,1 h -1 z m 0,2 h 7 v 3 c 0,1.645008 1.354992,3 3,3 h 3 v 11 c 0,0.564129 -0.435871,1 -1,1 H 6 C 5.4358712,21 5,20.564129 5,20 V 4 C 5,3.4358712 5.4358712,3 6,3 Z M 15,3.4140625 18.585937,7 H 16 C 15.435871,7 15,6.5641288 15,6 Z" fill="currentColor" /></svg>`,children:(0,n.jsxs)(t.code,{children:[(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`{`})}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#005CC5`,"--shiki-dark":`#79B8FF`},children:`  "filters"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`: [`})]}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`    {`})}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#005CC5`,"--shiki-dark":`#79B8FF`},children:`      "name"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`: `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`"Docformat"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`,`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#005CC5`,"--shiki-dark":`#79B8FF`},children:`      "column"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`: `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`"docformat"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`,`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#005CC5`,"--shiki-dark":`#79B8FF`},children:`      "items"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`: [`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`        { `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#005CC5`,"--shiki-dark":`#79B8FF`},children:`"value"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`: `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`"pdf"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`, `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#005CC5`,"--shiki-dark":`#79B8FF`},children:`"icon"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`: `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`"fa-file-pdf"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` },`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`        { `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#005CC5`,"--shiki-dark":`#79B8FF`},children:`"value"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`: `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`"html"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`, `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#005CC5`,"--shiki-dark":`#79B8FF`},children:`"icon"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`: `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`"fa-file-code"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` }`})]}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`      ]`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`    }`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`  ]`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`}`})})]})})}),`
`,(0,n.jsxs)(t.p,{children:[`Icons only. A `,(0,n.jsx)(t.code,{children:`CFilterItem`}),` is a `,(0,n.jsx)(t.code,{children:`value`}),` and an `,(0,n.jsx)(t.code,{children:`icon`}),`, so there is no per-value label to override
here — the labels come from the index.`]}),`
`,(0,n.jsx)(t.h2,{id:`options`,children:`Options`}),`
`,(0,n.jsxs)(t.p,{children:[`Every key of one `,(0,n.jsx)(t.code,{children:`filters`}),` entry.`]}),`
`,(0,n.jsx)(u,{type:{name:{type:`string`,description:`The aggregation's name, as the query web service returns it. This is the join with the server: an entry naming an aggregation nobody returns is indistinguishable from one the user may not see.`},column:{type:`string`,description:`The indexed column the filter constrains. Never a display label.`},display:{type:`string`,description:`Label shown to the user. Absent, the name is shown as-is. It is a translation key, so it can be localised like any other label.`},icon:{type:`string`,description:`A FontAwesome class, shown before the label.`},searchable:{type:`boolean`,default:`true`,description:`A search field inside the facet. On by default — set it to false to remove it. The columns listed in NON_SEARCHABLE_COLUMNS (concepts and size) are forced off whatever this says.`},expandedLevel:{type:`number`,description:`Tree columns only — it is applied under an isTree test, so it does nothing on a flat facet. Also ignored when 0, because the check is on truthiness: there is no way to ask for a fully collapsed tree through this key.`},position:{type:`"left" | "both"`,description:`Where the filter renders. Absent means the filter bar; "left" the drawer instead; "both" each of them. There is no "bar" value.`},hidden:{type:`boolean`,default:`false`,description:`Keeps the filter out of the interface while leaving it declared — useful to apply it from a URL or a link without offering it as a control.`},homepage:{type:`boolean`,default:`false`,description:`Also surfaces the facet on the home page.`},items:{type:`CFilterItem[]`,description:`Per-value icons, matched on the value. A CFilterItem is a value and an icon and nothing else, so this cannot relabel a value.`}}}),`
`,(0,n.jsx)(t.h2,{id:`pitfalls`,children:`Pitfalls`}),`
`,(0,n.jsxs)(i,{children:[(0,n.jsxs)(r,{title:`A filter is declared and absolutely nothing renders`,children:[(0,n.jsxs)(t.p,{children:[`The usual cause is not in this repository. A filter is only a request: the column must be indexed,
the `,(0,n.jsx)(t.strong,{children:`query web service must return its aggregation`}),`, and the user must be authorized for it.
Declaring `,(0,n.jsx)(t.code,{children:`filters`}),` never makes the server compute an aggregation.`]}),(0,n.jsxs)(t.p,{children:[`Check in that order — server first, configuration second. Inspect the result of a search and look
for the aggregation under the exact `,(0,n.jsx)(t.code,{children:`name`}),` you declared; a mismatch there is silent, since an entry
naming an aggregation nobody returns is indistinguishable from one the user may not see.`]})]}),(0,n.jsxs)(r,{title:`Below 1024px the filter bar is gone, not just narrower`,children:[(0,n.jsx)(t.p,{children:`There is no compact filter bar on mobile. The mobile branch renders none at all: the zone holds the
drawer toggle alone, and every filter reaches the user through the drawer.`}),(0,n.jsxs)(t.p,{children:[`The consequence to design for: a filter left at its default `,(0,n.jsx)(t.code,{children:`position`}),` — bar only — is reachable on
a desktop and `,(0,n.jsx)(t.strong,{children:`not reachable at all`}),` on a phone. If it matters on mobile, it needs `,(0,n.jsx)(t.code,{children:`"both"`}),`.`]})]}),(0,n.jsxs)(r,{title:`Nothing at all renders under the search field — no filters, no results, no message`,children:[(0,n.jsxs)(t.p,{children:[`Not a filter problem: the whole page below the search field is gated on whether the parameters
describe a search the server would actually run. Landing on `,(0,n.jsx)(t.code,{children:`/search`}),` with no text is that case
whenever the query web service in play does not allow an empty search — a backend setting,
`,(0,n.jsx)(t.code,{children:`CCApp.queries[<query-name>].allowEmptySearch`}),`, not anything in this repository.`]}),(0,n.jsx)(t.p,{children:`A toast says so, once per arrival. Before that gate existed, the page rendered in full around a
result that never existed — down to a "no results found" message blaming a search nobody had run,
which is the worse failure of the two.`})]}),(0,n.jsxs)(r,{title:"I listed filters under `tabs` and every tab shows the same ones",children:[(0,n.jsxs)(t.p,{children:[(0,n.jsx)(t.code,{children:`CJsonMint`}),` declares `,(0,n.jsx)(t.code,{children:`tabs.<name>.filters`}),` as a `,(0,n.jsx)(t.code,{children:`string[]`}),`, so it reads like a way to give each tab
its own set of facets. `,(0,n.jsx)(t.strong,{children:`Nothing consumes it.`}),` Searched across `,(0,n.jsx)(t.code,{children:`@sinequa/atomic`}),`,
`,(0,n.jsx)(t.code,{children:`@sinequa/atomic-angular`}),` — both bundles — and this repository: no code reads that array. Declaring
it is silent, and every tab keeps showing the facets the query returned aggregations for.`]}),(0,n.jsxs)(t.p,{children:[`That is worth naming rather than leaving to be rediscovered, and it is more than a curiosity: the
customisation JSON is `,(0,n.jsx)(t.em,{children:`meant`}),` to be fully typed, `,(0,n.jsx)(t.code,{children:`CJsonMint`}),` being the reference for its shape. So
this is a gap between the type and the code rather than an undocumented corner — the shape promises
a feature the code never grew. It is recorded as a defect to report upstream.`]}),(0,n.jsxs)(t.p,{children:[`The facet set per tab is configured on the server instead — `,(0,n.jsx)(t.code,{children:`excludedAggregations`}),` on the tab, as
the recipe above describes.`]}),(0,n.jsxs)(t.p,{children:[`And do not mistake it for the neighbouring feature flag:
`,(0,n.jsx)(t.code,{children:`features.persistFiltersAcrossTabs`}),` keeps the filters the `,(0,n.jsx)(t.em,{children:`user`}),` has selected when they switch
tabs, instead of clearing them. That is about the selection, not about which facets are offered.`]})]})]}),`
`,(0,n.jsx)(t.h2,{id:`whats-next`,children:`What's next`}),`
`,(0,n.jsxs)(s,{children:[(0,n.jsx)(o,{title:`Typed filters, in code`,href:`/atomic/search/filters`,children:(0,n.jsxs)(t.p,{children:[`What the library builds from those clicks: the `,(0,n.jsx)(t.code,{children:`filter`}),` helper, its operators, and the collapsing
rules that surprise everyone once.`]})}),(0,n.jsx)(o,{title:`Where facet items come from`,href:`/atomic/search/aggregations`,children:(0,n.jsx)(t.p,{children:`Aggregations themselves — paging through a long facet, and how tree facets expand.`})}),(0,n.jsx)(o,{title:`Adding a filter, step by step`,href:`/mint/tutorial/filters`,children:(0,n.jsx)(t.p,{children:`The tutorial's walkthrough, including the administration side.`})})]})]})}function c(e={}){let{wrapper:t}=e.components||{};return t?(0,n.jsx)(t,{...e,children:(0,n.jsx)(s,{...e})}):s(e)}function l(e,t){throw Error(`Expected `+(t?`component`:`object`)+" `"+e+"` to be defined: you likely forgot to import, pass, or provide it.")}export{i as _markdown,c as default,r as frontmatter,a as structuredData,o as toc};