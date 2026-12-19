import{r as e}from"./rolldown-runtime-XKyaHtl9.js";import{t}from"./jsx-runtime-LKYXHABd.js";var n=e(t()),r={title:`Collections manager`,description:`A page to manage the user's collections — grid or list, filter, create, delete — with a detail view of one collection (rename it, preview its documents) and an action that applies it to the filters.`,icon:`LayoutGrid`},i=`

\`<collections-manager>\` is the page-sized way to manage collections: every collection as a grid or a list, a
filter, creation and deletion, and a detail view that lists the documents of one collection: the user can rename the
collection, preview a document beside the list, and take documents out. From the list or from the detail, a collection can be **applied to the filters**, which opens the search
page scoped to it. For a compact list in a popover, use the [collections list](/atomic-angular/collections-and-labels/collections) instead.

<Callout title="Concept — apply to the filters">
  Applying a collection means opening \`/search?b=<name>\`: the search page then only returns the documents that are in
  that collection. \`b\` is the URL key of \`QueryParamsStore.basket\`, and the store is written **before** navigating
  (see [Pitfalls](#pitfalls)).
</Callout>

## Minimal example [#minimal-example]

<CodeSample id="collections-manager-basic" title="The collections manager">
  <Lang value="angular">
    \`\`\`ts title="sample.component.ts"
    import { Component } from "@angular/core";
    import { CollectionsManager } from "@sinequa/atomic-angular";

    @Component({
      selector: "sample-component",
      imports: [CollectionsManager],
      // The component fills the height of its parent and scrolls its own content: give it a height.
      host: { class: "block h-screen" },
      template: \`<collections-manager />\`,
    })
    export class SampleComponent {}
    \`\`\`
  </Lang>
</CodeSample>

It reads \`UserSettingsStore.baskets\`, so nothing needs to be passed in. The user's settings must be loaded, as for
every collections feature.

## How it works [#how-it-works]

<Mermaid
  svg="<svg xmlns=&#x22;http://www.w3.org/2000/svg&#x22; viewBox=&#x22;0 0 1257.9596666666666 597.4000000000001&#x22; width=&#x22;1257.9596666666666&#x22; height=&#x22;597.4000000000001&#x22; style=&#x22;--bg:var(--color-fd-card);--fg:var(--color-fd-foreground);--line:var(--color-fd-muted-foreground);--accent:var(--color-fd-primary);--muted:var(--color-fd-muted-foreground);--surface:var(--color-fd-secondary);--border:color-mix(in oklab, var(--color-fd-muted-foreground) 70%, var(--color-fd-border))&#x22;>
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
<polyline class=&#x22;edge&#x22; data-from=&#x22;Manager&#x22; data-to=&#x22;List&#x22; data-style=&#x22;solid&#x22; data-arrow-start=&#x22;false&#x22; data-arrow-end=&#x22;true&#x22; points=&#x22;458.58849999999995,44.900000000000006 458.58849999999995,68.9 381.96849999999995,68.9 381.96849999999995,92.9&#x22; fill=&#x22;none&#x22; stroke=&#x22;var(--_line)&#x22; stroke-width=&#x22;1&#x22; marker-end=&#x22;url(#arrowhead)&#x22; />
<polyline class=&#x22;edge&#x22; data-from=&#x22;Manager&#x22; data-to=&#x22;Detail&#x22; data-style=&#x22;solid&#x22; data-arrow-start=&#x22;false&#x22; data-arrow-end=&#x22;true&#x22; points=&#x22;458.58849999999995,44.900000000000006 458.58849999999995,68.9 576.8768333333333,68.9 576.8768333333333,240.10000000000014&#x22; fill=&#x22;none&#x22; stroke=&#x22;var(--_line)&#x22; stroke-width=&#x22;1&#x22; marker-end=&#x22;url(#arrowhead)&#x22; />
<polyline class=&#x22;edge&#x22; data-from=&#x22;List&#x22; data-to=&#x22;Detail&#x22; data-style=&#x22;solid&#x22; data-arrow-start=&#x22;false&#x22; data-arrow-end=&#x22;true&#x22; data-label=&#x22;click on a card&#x22; points=&#x22;410.6165,129.8 410.6165,165.8 554.8181666666667,165.8 554.8181666666666,240.10000000000014&#x22; fill=&#x22;none&#x22; stroke=&#x22;var(--_line)&#x22; stroke-width=&#x22;1&#x22; marker-end=&#x22;url(#arrowhead)&#x22; />
<polyline class=&#x22;edge&#x22; data-from=&#x22;List&#x22; data-to=&#x22;Apply&#x22; data-style=&#x22;solid&#x22; data-arrow-start=&#x22;false&#x22; data-arrow-end=&#x22;true&#x22; data-label=&#x22;Apply&#x22; points=&#x22;296.0245,129.8 296.0245,234.10000000000002 175.68425000000002,234.10000000000002 175.68425000000002,387.30000000000007 181.13758333333337,387.30000000000007 181.13758333333337,393.3000000000001&#x22; fill=&#x22;none&#x22; stroke=&#x22;var(--_line)&#x22; stroke-width=&#x22;1&#x22; marker-end=&#x22;url(#arrowhead)&#x22; />
<polyline class=&#x22;edge&#x22; data-from=&#x22;Detail&#x22; data-to=&#x22;Apply&#x22; data-style=&#x22;solid&#x22; data-arrow-start=&#x22;false&#x22; data-arrow-end=&#x22;true&#x22; data-label=&#x22;Apply to the filters&#x22; points=&#x22;532.7594999999999,277.0000000000001 532.7594999999999,307 232.68425000000002,307 232.68425000000002,387.30000000000007 227.2309166666667,387.30000000000007 227.2309166666667,393.3000000000001&#x22; fill=&#x22;none&#x22; stroke=&#x22;var(--_line)&#x22; stroke-width=&#x22;1&#x22; marker-end=&#x22;url(#arrowhead)&#x22; />
<polyline class=&#x22;edge&#x22; data-from=&#x22;Apply&#x22; data-to=&#x22;Host&#x22; data-style=&#x22;solid&#x22; data-arrow-start=&#x22;false&#x22; data-arrow-end=&#x22;true&#x22; data-label=&#x22;applied output&#x22; points=&#x22;181.13758333333337,430.2000000000001 181.13758333333337,448.20000000000005 75.28749999999997,448.20000000000005 75.28750000000001,540.5000000000001&#x22; fill=&#x22;none&#x22; stroke=&#x22;var(--_line)&#x22; stroke-width=&#x22;1&#x22; marker-end=&#x22;url(#arrowhead)&#x22; />
<polyline class=&#x22;edge&#x22; data-from=&#x22;Apply&#x22; data-to=&#x22;Search&#x22; data-style=&#x22;solid&#x22; data-arrow-start=&#x22;false&#x22; data-arrow-end=&#x22;true&#x22; data-label=&#x22;navigateOnApply&#x22; points=&#x22;227.2309166666667,430.2000000000001 227.2309166666667,472.20000000000005 333.081,472.20000000000005 333.081,540.5000000000001&#x22; fill=&#x22;none&#x22; stroke=&#x22;var(--_line)&#x22; stroke-width=&#x22;1&#x22; marker-end=&#x22;url(#arrowhead)&#x22; />
<polyline class=&#x22;edge&#x22; data-from=&#x22;List&#x22; data-to=&#x22;Create&#x22; data-style=&#x22;solid&#x22; data-arrow-start=&#x22;false&#x22; data-arrow-end=&#x22;true&#x22; data-label=&#x22;New collection&#x22; points=&#x22;353.3205,129.8 353.3205,165.8 368.5535,165.8 368.5535,240.10000000000014&#x22; fill=&#x22;none&#x22; stroke=&#x22;var(--_line)&#x22; stroke-width=&#x22;1&#x22; marker-end=&#x22;url(#arrowhead)&#x22; />
<polyline class=&#x22;edge&#x22; data-from=&#x22;List&#x22; data-to=&#x22;Delete&#x22; data-style=&#x22;solid&#x22; data-arrow-start=&#x22;false&#x22; data-arrow-end=&#x22;true&#x22; data-label=&#x22;cross or swipe&#x22; points=&#x22;467.91249999999997,129.8 467.91249999999997,153.8 758.3473333333332,153.8 758.3473333333333,240.10000000000014&#x22; fill=&#x22;none&#x22; stroke=&#x22;var(--_line)&#x22; stroke-width=&#x22;1&#x22; marker-end=&#x22;url(#arrowhead)&#x22; />
<polyline class=&#x22;edge&#x22; data-from=&#x22;Detail&#x22; data-to=&#x22;Remove&#x22; data-style=&#x22;solid&#x22; data-arrow-start=&#x22;false&#x22; data-arrow-end=&#x22;true&#x22; data-label=&#x22;cross on a document&#x22; points=&#x22;554.8181666666666,277.0000000000001 554.8181666666666,319 380.83825,319 380.83825,393.3000000000001&#x22; fill=&#x22;none&#x22; stroke=&#x22;var(--_line)&#x22; stroke-width=&#x22;1&#x22; marker-end=&#x22;url(#arrowhead)&#x22; />
<polyline class=&#x22;edge&#x22; data-from=&#x22;Detail&#x22; data-to=&#x22;Rename&#x22; data-style=&#x22;solid&#x22; data-arrow-start=&#x22;false&#x22; data-arrow-end=&#x22;true&#x22; data-label=&#x22;pencil next to the name&#x22; points=&#x22;576.8768333333333,277.0000000000001 576.8768333333333,387.30000000000007 550.0822499999999,387.30000000000007 550.0822499999999,467.60000000000014&#x22; fill=&#x22;none&#x22; stroke=&#x22;var(--_line)&#x22; stroke-width=&#x22;1&#x22; marker-end=&#x22;url(#arrowhead)&#x22; />
<polyline class=&#x22;edge&#x22; data-from=&#x22;Detail&#x22; data-to=&#x22;Preview&#x22; data-style=&#x22;solid&#x22; data-arrow-start=&#x22;false&#x22; data-arrow-end=&#x22;true&#x22; data-label=&#x22;click on a document&#x22; points=&#x22;598.9354999999999,277.0000000000001 598.9354999999999,307.0000000000001 761.0381666666667,307.0000000000001 761.0381666666667,375.3000000000002 775.862,375.3000000000002 775.862,393.3000000000001&#x22; fill=&#x22;none&#x22; stroke=&#x22;var(--_line)&#x22; stroke-width=&#x22;1&#x22; marker-end=&#x22;url(#arrowhead)&#x22; />
<polyline class=&#x22;edge&#x22; data-from=&#x22;Bookmarks&#x22; data-to=&#x22;Preview&#x22; data-style=&#x22;solid&#x22; data-arrow-start=&#x22;false&#x22; data-arrow-end=&#x22;true&#x22; data-label=&#x22;click on a bookmark&#x22; points=&#x22;1019.1920833333334,277.0000000000001 1019.1920833333334,307.0000000000001 911.9117499999999,307.0000000000001 911.9117499999999,375.3000000000002 859.7463333333333,375.3000000000002 859.7463333333333,393.3000000000001&#x22; fill=&#x22;none&#x22; stroke=&#x22;var(--_line)&#x22; stroke-width=&#x22;1&#x22; marker-end=&#x22;url(#arrowhead)&#x22; />
<polyline class=&#x22;edge&#x22; data-from=&#x22;Detail&#x22; data-to=&#x22;Query&#x22; data-style=&#x22;solid&#x22; data-arrow-start=&#x22;false&#x22; data-arrow-end=&#x22;true&#x22; data-label=&#x22;documents&#x22; points=&#x22;620.9941666666666,277.0000000000001 620.9941666666666,295.0000000000001 1110.7951666666668,295.0000000000001 1110.7951666666668,393.3000000000001&#x22; fill=&#x22;none&#x22; stroke=&#x22;var(--_line)&#x22; stroke-width=&#x22;1&#x22; marker-end=&#x22;url(#arrowhead)&#x22; />
<g class=&#x22;edge-label&#x22; data-from=&#x22;List&#x22; data-to=&#x22;Detail&#x22; data-label=&#x22;click on a card&#x22;>
  <rect x=&#x22;511.8181666666667&#x22; y=&#x22;172.80000000000013&#x22; width=&#x22;85.96000000000001&#x22; height=&#x22;30.3&#x22; rx=&#x22;2&#x22; ry=&#x22;2&#x22; fill=&#x22;var(--bg)&#x22; stroke=&#x22;var(--_inner-stroke)&#x22; stroke-width=&#x22;1&#x22; />
  <text x=&#x22;554.7981666666667&#x22; y=&#x22;187.95000000000013&#x22; text-anchor=&#x22;middle&#x22; font-size=&#x22;11&#x22; font-weight=&#x22;400&#x22; fill=&#x22;var(--_text-sec)&#x22; dy=&#x22;3.8499999999999996&#x22;>click on a card</text>
</g>
<g class=&#x22;edge-label&#x22; data-from=&#x22;List&#x22; data-to=&#x22;Apply&#x22; data-label=&#x22;Apply&#x22;>
  <rect x=&#x22;153.18425000000002&#x22; y=&#x22;293.70000000000005&#x22; width=&#x22;44.974&#x22; height=&#x22;30.3&#x22; rx=&#x22;2&#x22; ry=&#x22;2&#x22; fill=&#x22;var(--bg)&#x22; stroke=&#x22;var(--_inner-stroke)&#x22; stroke-width=&#x22;1&#x22; />
  <text x=&#x22;175.67125000000001&#x22; y=&#x22;308.85&#x22; text-anchor=&#x22;middle&#x22; font-size=&#x22;11&#x22; font-weight=&#x22;400&#x22; fill=&#x22;var(--_text-sec)&#x22; dy=&#x22;3.8499999999999996&#x22;>Apply</text>
</g>
<g class=&#x22;edge-label&#x22; data-from=&#x22;Detail&#x22; data-to=&#x22;Apply&#x22; data-label=&#x22;Apply to the filters&#x22;>
  <rect x=&#x22;182.68425000000002&#x22; y=&#x22;326&#x22; width=&#x22;99.02800000000003&#x22; height=&#x22;30.3&#x22; rx=&#x22;2&#x22; ry=&#x22;2&#x22; fill=&#x22;var(--bg)&#x22; stroke=&#x22;var(--_inner-stroke)&#x22; stroke-width=&#x22;1&#x22; />
  <text x=&#x22;232.19825000000003&#x22; y=&#x22;341.15&#x22; text-anchor=&#x22;middle&#x22; font-size=&#x22;11&#x22; font-weight=&#x22;400&#x22; fill=&#x22;var(--_text-sec)&#x22; dy=&#x22;3.8499999999999996&#x22;>Apply to the filters</text>
</g>
<g class=&#x22;edge-label&#x22; data-from=&#x22;Apply&#x22; data-to=&#x22;Host&#x22; data-label=&#x22;applied output&#x22;>
  <rect x=&#x22;33.787499999999966&#x22; y=&#x22;455.20000000000005&#x22; width=&#x22;82.39600000000002&#x22; height=&#x22;30.3&#x22; rx=&#x22;2&#x22; ry=&#x22;2&#x22; fill=&#x22;var(--bg)&#x22; stroke=&#x22;var(--_inner-stroke)&#x22; stroke-width=&#x22;1&#x22; />
  <text x=&#x22;74.98549999999997&#x22; y=&#x22;470.35&#x22; text-anchor=&#x22;middle&#x22; font-size=&#x22;11&#x22; font-weight=&#x22;400&#x22; fill=&#x22;var(--_text-sec)&#x22; dy=&#x22;3.8499999999999996&#x22;>applied output</text>
</g>
<g class=&#x22;edge-label&#x22; data-from=&#x22;Apply&#x22; data-to=&#x22;Search&#x22; data-label=&#x22;navigateOnApply&#x22;>
  <rect x=&#x22;283.581&#x22; y=&#x22;479.20000000000005&#x22; width=&#x22;98.43400000000001&#x22; height=&#x22;30.3&#x22; rx=&#x22;2&#x22; ry=&#x22;2&#x22; fill=&#x22;var(--bg)&#x22; stroke=&#x22;var(--_inner-stroke)&#x22; stroke-width=&#x22;1&#x22; />
  <text x=&#x22;332.798&#x22; y=&#x22;494.35&#x22; text-anchor=&#x22;middle&#x22; font-size=&#x22;11&#x22; font-weight=&#x22;400&#x22; fill=&#x22;var(--_text-sec)&#x22; dy=&#x22;3.8499999999999996&#x22;>navigateOnApply</text>
</g>
<g class=&#x22;edge-label&#x22; data-from=&#x22;List&#x22; data-to=&#x22;Create&#x22; data-label=&#x22;New collection&#x22;>
  <rect x=&#x22;326.0535&#x22; y=&#x22;172.8&#x22; width=&#x22;84.77200000000002&#x22; height=&#x22;30.3&#x22; rx=&#x22;2&#x22; ry=&#x22;2&#x22; fill=&#x22;var(--bg)&#x22; stroke=&#x22;var(--_inner-stroke)&#x22; stroke-width=&#x22;1&#x22; />
  <text x=&#x22;368.4395&#x22; y=&#x22;187.95000000000002&#x22; text-anchor=&#x22;middle&#x22; font-size=&#x22;11&#x22; font-weight=&#x22;400&#x22; fill=&#x22;var(--_text-sec)&#x22; dy=&#x22;3.8499999999999996&#x22;>New collection</text>
</g>
<g class=&#x22;edge-label&#x22; data-from=&#x22;List&#x22; data-to=&#x22;Delete&#x22; data-label=&#x22;cross or swipe&#x22;>
  <rect x=&#x22;714.3473333333332&#x22; y=&#x22;160.80000000000013&#x22; width=&#x22;87.742&#x22; height=&#x22;30.3&#x22; rx=&#x22;2&#x22; ry=&#x22;2&#x22; fill=&#x22;var(--bg)&#x22; stroke=&#x22;var(--_inner-stroke)&#x22; stroke-width=&#x22;1&#x22; />
  <text x=&#x22;758.2183333333331&#x22; y=&#x22;175.95000000000013&#x22; text-anchor=&#x22;middle&#x22; font-size=&#x22;11&#x22; font-weight=&#x22;400&#x22; fill=&#x22;var(--_text-sec)&#x22; dy=&#x22;3.8499999999999996&#x22;>cross or swipe</text>
</g>
<g class=&#x22;edge-label&#x22; data-from=&#x22;Detail&#x22; data-to=&#x22;Remove&#x22; data-label=&#x22;cross on a document&#x22;>
  <rect x=&#x22;323.33825&#x22; y=&#x22;326&#x22; width=&#x22;114.472&#x22; height=&#x22;30.3&#x22; rx=&#x22;2&#x22; ry=&#x22;2&#x22; fill=&#x22;var(--bg)&#x22; stroke=&#x22;var(--_inner-stroke)&#x22; stroke-width=&#x22;1&#x22; />
  <text x=&#x22;380.57425&#x22; y=&#x22;341.15&#x22; text-anchor=&#x22;middle&#x22; font-size=&#x22;11&#x22; font-weight=&#x22;400&#x22; fill=&#x22;var(--_text-sec)&#x22; dy=&#x22;3.8499999999999996&#x22;>cross on a document</text>
</g>
<g class=&#x22;edge-label&#x22; data-from=&#x22;Detail&#x22; data-to=&#x22;Rename&#x22; data-label=&#x22;pencil next to the name&#x22;>
  <rect x=&#x22;489.08224999999993&#x22; y=&#x22;394.30000000000007&#x22; width=&#x22;121.00600000000004&#x22; height=&#x22;30.3&#x22; rx=&#x22;2&#x22; ry=&#x22;2&#x22; fill=&#x22;var(--bg)&#x22; stroke=&#x22;var(--_inner-stroke)&#x22; stroke-width=&#x22;1&#x22; />
  <text x=&#x22;549.58525&#x22; y=&#x22;409.45000000000005&#x22; text-anchor=&#x22;middle&#x22; font-size=&#x22;11&#x22; font-weight=&#x22;400&#x22; fill=&#x22;var(--_text-sec)&#x22; dy=&#x22;3.8499999999999996&#x22;>pencil next to the name</text>
</g>
<g class=&#x22;edge-label&#x22; data-from=&#x22;Detail&#x22; data-to=&#x22;Preview&#x22; data-label=&#x22;click on a document&#x22;>
  <rect x=&#x22;706.5381666666667&#x22; y=&#x22;314.0000000000001&#x22; width=&#x22;108.532&#x22; height=&#x22;30.3&#x22; rx=&#x22;2&#x22; ry=&#x22;2&#x22; fill=&#x22;var(--bg)&#x22; stroke=&#x22;var(--_inner-stroke)&#x22; stroke-width=&#x22;1&#x22; />
  <text x=&#x22;760.8041666666667&#x22; y=&#x22;329.1500000000001&#x22; text-anchor=&#x22;middle&#x22; font-size=&#x22;11&#x22; font-weight=&#x22;400&#x22; fill=&#x22;var(--_text-sec)&#x22; dy=&#x22;3.8499999999999996&#x22;>click on a document</text>
</g>
<g class=&#x22;edge-label&#x22; data-from=&#x22;Bookmarks&#x22; data-to=&#x22;Preview&#x22; data-label=&#x22;click on a bookmark&#x22;>
  <rect x=&#x22;856.4117499999999&#x22; y=&#x22;314.0000000000001&#x22; width=&#x22;110.908&#x22; height=&#x22;30.3&#x22; rx=&#x22;2&#x22; ry=&#x22;2&#x22; fill=&#x22;var(--bg)&#x22; stroke=&#x22;var(--_inner-stroke)&#x22; stroke-width=&#x22;1&#x22; />
  <text x=&#x22;911.8657499999998&#x22; y=&#x22;329.1500000000001&#x22; text-anchor=&#x22;middle&#x22; font-size=&#x22;11&#x22; font-weight=&#x22;400&#x22; fill=&#x22;var(--_text-sec)&#x22; dy=&#x22;3.8499999999999996&#x22;>click on a bookmark</text>
</g>
<g class=&#x22;edge-label&#x22; data-from=&#x22;Detail&#x22; data-to=&#x22;Query&#x22; data-label=&#x22;documents&#x22;>
  <rect x=&#x22;1076.2951666666668&#x22; y=&#x22;314.0000000000001&#x22; width=&#x22;68.73400000000001&#x22; height=&#x22;30.3&#x22; rx=&#x22;2&#x22; ry=&#x22;2&#x22; fill=&#x22;var(--bg)&#x22; stroke=&#x22;var(--_inner-stroke)&#x22; stroke-width=&#x22;1&#x22; />
  <text x=&#x22;1110.6621666666667&#x22; y=&#x22;329.1500000000001&#x22; text-anchor=&#x22;middle&#x22; font-size=&#x22;11&#x22; font-weight=&#x22;400&#x22; fill=&#x22;var(--_text-sec)&#x22; dy=&#x22;3.8499999999999996&#x22;>documents</text>
</g>
<g class=&#x22;node&#x22; data-id=&#x22;Manager&#x22; data-label=&#x22;CollectionsManager&#x22; data-shape=&#x22;rectangle&#x22;>
  <rect x=&#x22;377.96299999999997&#x22; y=&#x22;8&#x22; width=&#x22;161.251&#x22; height=&#x22;36.900000000000006&#x22; rx=&#x22;0&#x22; ry=&#x22;0&#x22; fill=&#x22;var(--_node-fill)&#x22; stroke=&#x22;var(--_node-stroke)&#x22; stroke-width=&#x22;0.75&#x22; />
  <text x=&#x22;458.58849999999995&#x22; y=&#x22;26.450000000000003&#x22; text-anchor=&#x22;middle&#x22; font-size=&#x22;13&#x22; font-weight=&#x22;500&#x22; fill=&#x22;var(--_text)&#x22; dy=&#x22;4.55&#x22;>CollectionsManager</text>
</g>
<g class=&#x22;node&#x22; data-id=&#x22;List&#x22; data-label=&#x22;List view: CollectionCard or CollectionRow&#x22; data-shape=&#x22;rectangle&#x22;>
  <rect x=&#x22;238.7285&#x22; y=&#x22;92.9&#x22; width=&#x22;286.47999999999996&#x22; height=&#x22;36.900000000000006&#x22; rx=&#x22;0&#x22; ry=&#x22;0&#x22; fill=&#x22;var(--_node-fill)&#x22; stroke=&#x22;var(--_node-stroke)&#x22; stroke-width=&#x22;0.75&#x22; />
  <text x=&#x22;381.96849999999995&#x22; y=&#x22;111.35000000000001&#x22; text-anchor=&#x22;middle&#x22; font-size=&#x22;13&#x22; font-weight=&#x22;500&#x22; fill=&#x22;var(--_text)&#x22; dy=&#x22;4.55&#x22;>List view: CollectionCard or CollectionRow</text>
</g>
<g class=&#x22;node&#x22; data-id=&#x22;Detail&#x22; data-label=&#x22;CollectionDetail&#x22; data-shape=&#x22;rectangle&#x22;>
  <rect x=&#x22;510.70083333333326&#x22; y=&#x22;240.10000000000014&#x22; width=&#x22;132.352&#x22; height=&#x22;36.900000000000006&#x22; rx=&#x22;0&#x22; ry=&#x22;0&#x22; fill=&#x22;var(--_node-fill)&#x22; stroke=&#x22;var(--_node-stroke)&#x22; stroke-width=&#x22;0.75&#x22; />
  <text x=&#x22;576.8768333333333&#x22; y=&#x22;258.5500000000001&#x22; text-anchor=&#x22;middle&#x22; font-size=&#x22;13&#x22; font-weight=&#x22;500&#x22; fill=&#x22;var(--_text)&#x22; dy=&#x22;4.55&#x22;>CollectionDetail</text>
</g>
<g class=&#x22;node&#x22; data-id=&#x22;Apply&#x22; data-label=&#x22;apply(collection)&#x22; data-shape=&#x22;rectangle&#x22;>
  <rect x=&#x22;135.04425000000003&#x22; y=&#x22;393.3000000000001&#x22; width=&#x22;138.28000000000003&#x22; height=&#x22;36.900000000000006&#x22; rx=&#x22;0&#x22; ry=&#x22;0&#x22; fill=&#x22;var(--_node-fill)&#x22; stroke=&#x22;var(--_node-stroke)&#x22; stroke-width=&#x22;0.75&#x22; />
  <text x=&#x22;204.18425000000005&#x22; y=&#x22;411.7500000000001&#x22; text-anchor=&#x22;middle&#x22; font-size=&#x22;13&#x22; font-weight=&#x22;500&#x22; fill=&#x22;var(--_text)&#x22; dy=&#x22;4.55&#x22;>apply(collection)</text>
</g>
<g class=&#x22;node&#x22; data-id=&#x22;Host&#x22; data-label=&#x22;Host application&#x22; data-shape=&#x22;rectangle&#x22;>
  <rect x=&#x22;8&#x22; y=&#x22;540.5000000000001&#x22; width=&#x22;134.57500000000002&#x22; height=&#x22;36.900000000000006&#x22; rx=&#x22;0&#x22; ry=&#x22;0&#x22; fill=&#x22;var(--_node-fill)&#x22; stroke=&#x22;var(--_node-stroke)&#x22; stroke-width=&#x22;0.75&#x22; />
  <text x=&#x22;75.28750000000001&#x22; y=&#x22;558.9500000000002&#x22; text-anchor=&#x22;middle&#x22; font-size=&#x22;13&#x22; font-weight=&#x22;500&#x22; fill=&#x22;var(--_text)&#x22; dy=&#x22;4.55&#x22;>Host application</text>
</g>
<g class=&#x22;node&#x22; data-id=&#x22;Search&#x22; data-label=&#x22;patch QueryParamsStore, then /search?b=name&#x22; data-shape=&#x22;rectangle&#x22;>
  <rect x=&#x22;170.57500000000005&#x22; y=&#x22;540.5000000000001&#x22; width=&#x22;325.012&#x22; height=&#x22;36.900000000000006&#x22; rx=&#x22;0&#x22; ry=&#x22;0&#x22; fill=&#x22;var(--_node-fill)&#x22; stroke=&#x22;var(--_node-stroke)&#x22; stroke-width=&#x22;0.75&#x22; />
  <text x=&#x22;333.081&#x22; y=&#x22;558.9500000000002&#x22; text-anchor=&#x22;middle&#x22; font-size=&#x22;13&#x22; font-weight=&#x22;500&#x22; fill=&#x22;var(--_text)&#x22; dy=&#x22;4.55&#x22;>patch QueryParamsStore, then /search?b=name</text>
</g>
<g class=&#x22;node&#x22; data-id=&#x22;Create&#x22; data-label=&#x22;CreateCollection dialog&#x22; data-shape=&#x22;rectangle&#x22;>
  <rect x=&#x22;279.777&#x22; y=&#x22;240.10000000000014&#x22; width=&#x22;177.55299999999997&#x22; height=&#x22;36.900000000000006&#x22; rx=&#x22;0&#x22; ry=&#x22;0&#x22; fill=&#x22;var(--_node-fill)&#x22; stroke=&#x22;var(--_node-stroke)&#x22; stroke-width=&#x22;0.75&#x22; />
  <text x=&#x22;368.5535&#x22; y=&#x22;258.5500000000001&#x22; text-anchor=&#x22;middle&#x22; font-size=&#x22;13&#x22; font-weight=&#x22;500&#x22; fill=&#x22;var(--_text)&#x22; dy=&#x22;4.55&#x22;>CreateCollection dialog</text>
</g>
<g class=&#x22;node&#x22; data-id=&#x22;Delete&#x22; data-label=&#x22;DeleteCollection dialog&#x22; data-shape=&#x22;rectangle&#x22;>
  <rect x=&#x22;671.0528333333332&#x22; y=&#x22;240.10000000000014&#x22; width=&#x22;174.589&#x22; height=&#x22;36.900000000000006&#x22; rx=&#x22;0&#x22; ry=&#x22;0&#x22; fill=&#x22;var(--_node-fill)&#x22; stroke=&#x22;var(--_node-stroke)&#x22; stroke-width=&#x22;0.75&#x22; />
  <text x=&#x22;758.3473333333332&#x22; y=&#x22;258.5500000000001&#x22; text-anchor=&#x22;middle&#x22; font-size=&#x22;13&#x22; font-weight=&#x22;500&#x22; fill=&#x22;var(--_text)&#x22; dy=&#x22;4.55&#x22;>DeleteCollection dialog</text>
</g>
<g class=&#x22;node&#x22; data-id=&#x22;Remove&#x22; data-label=&#x22;removeFromBasket&#x22; data-shape=&#x22;rectangle&#x22;>
  <rect x=&#x22;301.32425&#x22; y=&#x22;393.3000000000001&#x22; width=&#x22;159.02799999999996&#x22; height=&#x22;36.900000000000006&#x22; rx=&#x22;0&#x22; ry=&#x22;0&#x22; fill=&#x22;var(--_node-fill)&#x22; stroke=&#x22;var(--_node-stroke)&#x22; stroke-width=&#x22;0.75&#x22; />
  <text x=&#x22;380.83825&#x22; y=&#x22;411.7500000000001&#x22; text-anchor=&#x22;middle&#x22; font-size=&#x22;13&#x22; font-weight=&#x22;500&#x22; fill=&#x22;var(--_text)&#x22; dy=&#x22;4.55&#x22;>removeFromBasket</text>
</g>
<g class=&#x22;node&#x22; data-id=&#x22;Rename&#x22; data-label=&#x22;updateBasket&#x22; data-shape=&#x22;rectangle&#x22;>
  <rect x=&#x22;488.35224999999997&#x22; y=&#x22;467.60000000000014&#x22; width=&#x22;123.46000000000001&#x22; height=&#x22;36.900000000000006&#x22; rx=&#x22;0&#x22; ry=&#x22;0&#x22; fill=&#x22;var(--_node-fill)&#x22; stroke=&#x22;var(--_node-stroke)&#x22; stroke-width=&#x22;0.75&#x22; />
  <text x=&#x22;550.0822499999999&#x22; y=&#x22;486.0500000000001&#x22; text-anchor=&#x22;middle&#x22; font-size=&#x22;13&#x22; font-weight=&#x22;500&#x22; fill=&#x22;var(--_text)&#x22; dy=&#x22;4.55&#x22;>updateBasket</text>
</g>
<g class=&#x22;node&#x22; data-id=&#x22;Preview&#x22; data-label=&#x22;preview-content in a resizable panel&#x22; data-shape=&#x22;rectangle&#x22;>
  <rect x=&#x22;691.9776666666667&#x22; y=&#x22;393.3000000000001&#x22; width=&#x22;251.653&#x22; height=&#x22;36.900000000000006&#x22; rx=&#x22;0&#x22; ry=&#x22;0&#x22; fill=&#x22;var(--_node-fill)&#x22; stroke=&#x22;var(--_node-stroke)&#x22; stroke-width=&#x22;0.75&#x22; />
  <text x=&#x22;817.8041666666667&#x22; y=&#x22;411.7500000000001&#x22; text-anchor=&#x22;middle&#x22; font-size=&#x22;13&#x22; font-weight=&#x22;500&#x22; fill=&#x22;var(--_text)&#x22; dy=&#x22;4.55&#x22;>preview-content in a resizable panel</text>
</g>
<g class=&#x22;node&#x22; data-id=&#x22;Bookmarks&#x22; data-label=&#x22;Bookmarks tab&#x22; data-shape=&#x22;rectangle&#x22;>
  <rect x=&#x22;954.1275833333333&#x22; y=&#x22;240.10000000000014&#x22; width=&#x22;130.12900000000002&#x22; height=&#x22;36.900000000000006&#x22; rx=&#x22;0&#x22; ry=&#x22;0&#x22; fill=&#x22;var(--_node-fill)&#x22; stroke=&#x22;var(--_node-stroke)&#x22; stroke-width=&#x22;0.75&#x22; />
  <text x=&#x22;1019.1920833333334&#x22; y=&#x22;258.5500000000001&#x22; text-anchor=&#x22;middle&#x22; font-size=&#x22;13&#x22; font-weight=&#x22;500&#x22; fill=&#x22;var(--_text)&#x22; dy=&#x22;4.55&#x22;>Bookmarks tab</text>
</g>
<g class=&#x22;node&#x22; data-id=&#x22;Query&#x22; data-label=&#x22;QueryService.search scoped by basket&#x22; data-shape=&#x22;rectangle&#x22;>
  <rect x=&#x22;971.6306666666667&#x22; y=&#x22;393.3000000000001&#x22; width=&#x22;278.329&#x22; height=&#x22;36.900000000000006&#x22; rx=&#x22;0&#x22; ry=&#x22;0&#x22; fill=&#x22;var(--_node-fill)&#x22; stroke=&#x22;var(--_node-stroke)&#x22; stroke-width=&#x22;0.75&#x22; />
  <text x=&#x22;1110.7951666666668&#x22; y=&#x22;411.7500000000001&#x22; text-anchor=&#x22;middle&#x22; font-size=&#x22;13&#x22; font-weight=&#x22;500&#x22; fill=&#x22;var(--_text)&#x22; dy=&#x22;4.55&#x22;>QueryService.search scoped by basket</text>
</g>
</svg>"
  chart="flowchart TD
    Manager[&#x22;CollectionsManager&#x22;] --> List[&#x22;List view: CollectionCard or CollectionRow&#x22;]
    Manager --> Detail[&#x22;CollectionDetail&#x22;]
    List -- &#x22;click on a card&#x22; --> Detail
    List -- &#x22;Apply&#x22; --> Apply[&#x22;apply(collection)&#x22;]
    Detail -- &#x22;Apply to the filters&#x22; --> Apply
    Apply -- &#x22;applied output&#x22; --> Host[&#x22;Host application&#x22;]
    Apply -- &#x22;navigateOnApply&#x22; --> Search[&#x22;patch QueryParamsStore, then /search?b=name&#x22;]
    List -- &#x22;New collection&#x22; --> Create[&#x22;CreateCollection dialog&#x22;]
    List -- &#x22;cross or swipe&#x22; --> Delete[&#x22;DeleteCollection dialog&#x22;]
    Detail -- &#x22;cross on a document&#x22; --> Remove[&#x22;removeFromBasket&#x22;]
    Detail -- &#x22;pencil next to the name&#x22; --> Rename[&#x22;updateBasket&#x22;]
    Detail -- &#x22;click on a document&#x22; --> Preview[&#x22;preview-content in a resizable panel&#x22;]
    Bookmarks[&#x22;Bookmarks tab&#x22;] -- &#x22;click on a bookmark&#x22; --> Preview
    Detail -- &#x22;documents&#x22; --> Query[&#x22;QueryService.search scoped by basket&#x22;]"
/>

* **The list** shows a card per collection (a row in list mode) with its name, the number of documents, an **Apply**
  button and a delete cross. A click on the card, or on its name, opens the detail. The cross shows on hover; on a
  touch screen a row is deleted by dragging it to the left, and the cross stays in the page for screen readers.
* **The width.** The manager fills its parent. The list views (the grid, the list, their header and toolbar) are
  centered and stop at \`max-w-(--content-max-width,56rem)\`: 56rem unless the host sets the \`--content-max-width\` CSS variable (Mint sets it from the user's content width setting), however wide the parent is: a row stretched over a very wide screen puts
  the name and its delete cross a screen apart. The detail caps and centers only its head (back, name, count, apply) and its rows: the head stays in place when a
  preview opens, only the list slides, and the preview can use the room. The scrollbar
  of the list stays at the edge of the parent. The Bookmarks tab follows the detail: its rows stop at the same width, centered when alone and moved to the
  left, with the same slide, when a preview opens, so that the preview can use the room.
* **The filter** matches names ignoring case and accents, and marks the match in the name.
* **A long name** takes two lines, then is cut. A tooltip with the whole name shows only when the name is actually
  cut, and the full name shows while the name has the keyboard focus.
* **The detail** loads the documents of the collection through a query scoped by \`basket\` (100 at most): the user's
  settings only keep their ids. Taking a document out writes the store, and the list follows without another
  request.
* **Renaming** a collection: the pencil next to its name turns the name into a field. Enter or the check saves
  (\`UserSettingsStore.updateBasket\`), Escape or the cross gives up. A name another collection already has is refused
  as it is typed, however it is cased, and so is an empty one. The detail stays open on the renamed collection.
* **Previewing** a document: a click on a document opens \`<preview-content>\` on the right of the list, in a
  resizable panel. The user drags the handle (or uses the arrow keys on it) to give the preview more or less room;
  the list never goes under a third of the width, and the chosen layout is remembered in \`localStorage\` under
  \`collection-detail\`. The preview closes with its cross, with the Escape key (not while the focus is inside the
  document itself, an iframe, which keeps the key), or when its document is taken out of the collection. When a
  preview opens, the list slides from the center to the left, and back to the center when it closes, unless the user
  asked for reduced motion. On a detail narrower than 640px (the width of the component, not of the window) there is
  no room for both: the preview replaces the list. The preview shows the document alone: its action bar (search,
  zoom, pages) is hidden with \`showActions\`.
* **Empty states** all show an icon on a colored tile with a message: no collection yet, no collection matching the
  filter, an empty collection.

## Recipes [#recipes]

### Apply a collection yourself [#apply-a-collection-yourself]

Set \`navigateOnApply\` to \`false\` and handle \`applied\`. Use it when the application opens its search page another
way, or needs to do something else first.

<CodeSample id="collections-manager-applied" title="Handling the apply action in the application">
  <Lang value="angular">
    \`\`\`ts title="sample.component.ts"
    import { Component, inject } from "@angular/core";
    import { Router } from "@angular/router";
    import { type Basket, CollectionsManager } from "@sinequa/atomic-angular";

    @Component({
      selector: "sample-component",
      imports: [CollectionsManager],
      host: { class: "block h-screen" },
      template: \`<collections-manager [navigateOnApply]="false" (applied)="open($event)" />\`,
    })
    export class SampleComponent {
      private readonly router = inject(Router);

      protected open(collection: Basket): void {
        void this.router.navigate(["/results"], { queryParams: { b: collection.name } });
      }
    }
    \`\`\`
  </Lang>
</CodeSample>

### Apply a collection from your own component [#apply-a-collection-from-your-own-component]

\`injectApplyCollection()\` is the function the manager and \`<collections>\` use. It writes the basket into
\`QueryParamsStore\`, then navigates to \`/search?b=<name>\`.

<CodeSample id="collections-manager-apply-fn" title="A button that applies a collection">
  <Lang value="angular">
    \`\`\`ts title="apply-button.component.ts"
    import { Component, input } from "@angular/core";
    import { injectApplyCollection } from "@sinequa/atomic-angular";

    @Component({
      selector: "apply-button",
      template: \`<button type="button" (click)="apply()">Show this collection</button>\`,
    })
    export class ApplyButtonComponent {
      readonly name = input.required<string>();

      private readonly applyCollection = injectApplyCollection(); // an injection context: a field initializer

      protected apply(): void {
        void this.applyCollection({ name: this.name() });
      }
    }
    \`\`\`
  </Lang>
</CodeSample>

### Open the creation dialog [#open-the-creation-dialog]

The **New collection** button opens \`CreateCollection\`, a callable like \`AddToCollection\` and \`DeleteCollection\`. It
names an empty collection and resolves \`"dialog-yes"\` once it is created.

<CodeSample id="collections-manager-create" title="Creating a collection from a button">
  <Lang value="angular">
    \`\`\`ts title="new-collection-button.component.ts"
    import { Component, inject, Injector } from "@angular/core";
    import { CreateCollection } from "@sinequa/atomic-angular";

    @Component({
      selector: "new-collection-button",
      template: \`<button type="button" (click)="create()">New collection</button>\`,
    })
    export class NewCollectionButtonComponent {
      private readonly injector = inject(Injector);

      protected async create(): Promise<void> {
        const result = await CreateCollection.call({}, { injector: this.injector });
        if (result === "dialog-yes") console.log("Collection created");
      }
    }
    \`\`\`
  </Lang>
</CodeSample>

An empty name is reported only once **Create** is pressed, not when the field loses the focus (leaving it for
**Cancel** is not an error). A name that is already taken is reported as it is typed, whatever its case.

## Moving documents and migrating bookmarks [#moving-documents-and-migrating-bookmarks]

In the detail of a collection, tick documents and choose &#x2A;*Move to…**: the panel lists the other collections, and
offers to create one. The documents are added to the chosen collection first, then taken out of the source, so a
failure never loses them.

While the user still has bookmarks, a **Bookmarks** tab sits above the list. A click on a bookmark opens its document in
the same preview as a document of a collection: \`<preview-content>\` on the right of the list, in a resizable panel,
replacing the list when the component is narrow. A bookmark only keeps what the old list showed (id, label, source,
author), so the preview looks the document up by its id, with the current query of the application, not the one the
bookmark was made from. Bookmarks can also be ticked and moved to a collection the same way, which is how old
bookmarks are migrated; the tab disappears with the last bookmark. A moved document is loaded again by the
collection's detail, with the default query of the application.

To make the bookmark button of a result write to the collections instead, set \`target\`:

\`\`\`html
<bookmark-button [article]="article" target="collections" />
\`\`\`

## Options [#options]

<TypeTable
  type="{
  navigateOnApply: {
    type: &#x22;boolean&#x22;,
    default: &#x22;true&#x22;,
    description:
      &#x22;Input. Open /search?b=<name> when a collection is applied. Set to false to handle the applied output yourself.&#x22;,
  },
  applied: {
    type: &#x22;OutputEmitterRef<Basket>&#x22;,
    description: &#x22;Output. The user applied this collection to the filters, from the list or from its detail.&#x22;,
  },
}"
/>

## Pitfalls [#pitfalls]

<Accordions>
  <Accordion title="The component is blank, or its list does not scroll">
    The manager fills the height of its parent (\`h-full\`) and scrolls its own content. In a parent with no height, it
    collapses to nothing. Give the parent a height (\`h-screen\`, a flex child with \`min-h-0 flex-1\`, a fixed height in a
    demo).
  </Accordion>

  <Accordion title="Applying a collection shows an empty result">
    \`injectApplyCollection()\` writes \`QueryParamsStore.basket\` (with \`syncUrl: false\`) **before** navigating: the store
    update is synchronous, the navigation is not, and the search page must see the basket when it fires its first
    query. If you handle \`applied\` yourself, do the same, or the page may evaluate its empty-search guard without the
    basket. See the pitfalls of the [collections list](/atomic-angular/collections-and-labels/collections#pitfalls).
  </Accordion>

  <Accordion title="Opening a collection shows a loading error, or fewer documents than its counter">
    The documents come from \`QueryService.search\` with the default query of the application (\`basket\` set, empty
    text), 100 at most. A failed request shows an error with a **Retry** button. The counter comes from the ids stored
    in the user's settings, so a document that no longer exists, or that the user cannot read any more, is counted but
    not listed; the detail then says how many more documents the collection holds. The search also overwrites
    \`QueryService.result()\`, which the search page does anyway on arrival.
  </Accordion>
</Accordions>

## What's next [#whats-next]

<Cards>
  <Card title="Collections list" href="/atomic-angular/collections-and-labels/collections">
    The compact list for a popover, and the add-to-collection dialog.
  </Card>

  <Card title="Multi-selection toolbar" href="/atomic-angular/bookmarks-and-searches/multi-selection-toolbar">
    Add the selected documents to a collection.
  </Card>
</Cards>
`,a={contents:[{heading:void 0,content:`\`<collections-manager>\` is the page-sized way to manage collections: every collection as a grid or a list, a
filter, creation and deletion, and a detail view that lists the documents of one collection: the user can rename the
collection, preview a document beside the list, and take documents out. From the list or from the detail, a collection can be **applied to the filters**, which opens the search
page scoped to it. For a compact list in a popover, use the collections list instead.`},{heading:void 0,content:"Applying a collection means opening `/search?b=<name>`: the search page then only returns the documents that are in\nthat collection. `b` is the URL key of `QueryParamsStore.basket`, and the store is written **before** navigating\n(see Pitfalls)."},{heading:`minimal-example`,content:"It reads `UserSettingsStore.baskets`, so nothing needs to be passed in. The user's settings must be loaded, as for\nevery collections feature."},{heading:`how-it-works`,content:`**The list** shows a card per collection (a row in list mode) with its name, the number of documents, an **Apply**
button and a delete cross. A click on the card, or on its name, opens the detail. The cross shows on hover; on a
touch screen a row is deleted by dragging it to the left, and the cross stays in the page for screen readers.`},{heading:`how-it-works`,content:`**The width.** The manager fills its parent. The list views (the grid, the list, their header and toolbar) are
centered and stop at \`max-w-(--content-max-width,56rem)\`: 56rem unless the host sets the \`--content-max-width\` CSS variable (Mint sets it from the user's content width setting), however wide the parent is: a row stretched over a very wide screen puts
the name and its delete cross a screen apart. The detail caps and centers only its head (back, name, count, apply) and its rows: the head stays in place when a
preview opens, only the list slides, and the preview can use the room. The scrollbar
of the list stays at the edge of the parent. The Bookmarks tab follows the detail: its rows stop at the same width, centered when alone and moved to the
left, with the same slide, when a preview opens, so that the preview can use the room.`},{heading:`how-it-works`,content:`**The filter** matches names ignoring case and accents, and marks the match in the name.`},{heading:`how-it-works`,content:`**A long name** takes two lines, then is cut. A tooltip with the whole name shows only when the name is actually
cut, and the full name shows while the name has the keyboard focus.`},{heading:`how-it-works`,content:`**The detail** loads the documents of the collection through a query scoped by \`basket\` (100 at most): the user's
settings only keep their ids. Taking a document out writes the store, and the list follows without another
request.`},{heading:`how-it-works`,content:`**Renaming** a collection: the pencil next to its name turns the name into a field. Enter or the check saves
(\`UserSettingsStore.updateBasket\`), Escape or the cross gives up. A name another collection already has is refused
as it is typed, however it is cased, and so is an empty one. The detail stays open on the renamed collection.`},{heading:`how-it-works`,content:`**Previewing** a document: a click on a document opens \`<preview-content>\` on the right of the list, in a
resizable panel. The user drags the handle (or uses the arrow keys on it) to give the preview more or less room;
the list never goes under a third of the width, and the chosen layout is remembered in \`localStorage\` under
\`collection-detail\`. The preview closes with its cross, with the Escape key (not while the focus is inside the
document itself, an iframe, which keeps the key), or when its document is taken out of the collection. When a
preview opens, the list slides from the center to the left, and back to the center when it closes, unless the user
asked for reduced motion. On a detail narrower than 640px (the width of the component, not of the window) there is
no room for both: the preview replaces the list. The preview shows the document alone: its action bar (search,
zoom, pages) is hidden with \`showActions\`.`},{heading:`how-it-works`,content:`**Empty states** all show an icon on a colored tile with a message: no collection yet, no collection matching the
filter, an empty collection.`},{heading:`apply-a-collection-yourself`,content:"Set `navigateOnApply` to `false` and handle `applied`. Use it when the application opens its search page another\nway, or needs to do something else first."},{heading:`apply-a-collection-from-your-own-component`,content:"`injectApplyCollection()` is the function the manager and `<collections>` use. It writes the basket into\n`QueryParamsStore`, then navigates to `/search?b=<name>`."},{heading:`open-the-creation-dialog`,content:'The **New collection** button opens `CreateCollection`, a callable like `AddToCollection` and `DeleteCollection`. It\nnames an empty collection and resolves `"dialog-yes"` once it is created.'},{heading:`open-the-creation-dialog`,content:`An empty name is reported only once **Create** is pressed, not when the field loses the focus (leaving it for
**Cancel** is not an error). A name that is already taken is reported as it is typed, whatever its case.`},{heading:`moving-documents-and-migrating-bookmarks`,content:`In the detail of a collection, tick documents and choose &#x2A;*Move to…**: the panel lists the other collections, and
offers to create one. The documents are added to the chosen collection first, then taken out of the source, so a
failure never loses them.`},{heading:`moving-documents-and-migrating-bookmarks`,content:`While the user still has bookmarks, a **Bookmarks** tab sits above the list. A click on a bookmark opens its document in
the same preview as a document of a collection: \`<preview-content>\` on the right of the list, in a resizable panel,
replacing the list when the component is narrow. A bookmark only keeps what the old list showed (id, label, source,
author), so the preview looks the document up by its id, with the current query of the application, not the one the
bookmark was made from. Bookmarks can also be ticked and moved to a collection the same way, which is how old
bookmarks are migrated; the tab disappears with the last bookmark. A moved document is loaded again by the
collection's detail, with the default query of the application.`},{heading:`moving-documents-and-migrating-bookmarks`,content:"To make the bookmark button of a result write to the collections instead, set `target`:"},{heading:`options`,content:`<TypeTable
  type="{
  navigateOnApply: {
    type: &#x22;boolean&#x22;,
    default: &#x22;true&#x22;,
    description:
      &#x22;Input. Open /search?b=<name> when a collection is applied. Set to false to handle the applied output yourself.&#x22;,
  },
  applied: {
    type: &#x22;OutputEmitterRef<Basket>&#x22;,
    description: &#x22;Output. The user applied this collection to the filters, from the list or from its detail.&#x22;,
  },
}"
/>`},{heading:`pitfalls`,content:"The manager fills the height of its parent (`h-full`) and scrolls its own content. In a parent with no height, it\ncollapses to nothing. Give the parent a height (`h-screen`, a flex child with `min-h-0 flex-1`, a fixed height in a\ndemo)."},{heading:`pitfalls`,content:"`injectApplyCollection()` writes `QueryParamsStore.basket` (with `syncUrl: false`) **before** navigating: the store\nupdate is synchronous, the navigation is not, and the search page must see the basket when it fires its first\nquery. If you handle `applied` yourself, do the same, or the page may evaluate its empty-search guard without the\nbasket. See the pitfalls of the collections list."},{heading:`pitfalls`,content:"The documents come from `QueryService.search` with the default query of the application (`basket` set, empty\ntext), 100 at most. A failed request shows an error with a **Retry** button. The counter comes from the ids stored\nin the user's settings, so a document that no longer exists, or that the user cannot read any more, is counted but\nnot listed; the detail then says how many more documents the collection holds. The search also overwrites\n`QueryService.result()`, which the search page does anyway on arrival."},{heading:`whats-next`,content:`The compact list for a popover, and the add-to-collection dialog.`},{heading:`whats-next`,content:`Add the selected documents to a collection.`}],headings:[{id:`minimal-example`,content:`Minimal example`},{id:`how-it-works`,content:`How it works`},{id:`recipes`,content:`Recipes`},{id:`apply-a-collection-yourself`,content:`Apply a collection yourself`},{id:`apply-a-collection-from-your-own-component`,content:`Apply a collection from your own component`},{id:`open-the-creation-dialog`,content:`Open the creation dialog`},{id:`moving-documents-and-migrating-bookmarks`,content:`Moving documents and migrating bookmarks`},{id:`options`,content:`Options`},{id:`pitfalls`,content:`Pitfalls`},{id:`whats-next`,content:`What's next`}]},o=[{depth:2,url:`#minimal-example`,title:(0,n.jsx)(n.Fragment,{children:`Minimal example`})},{depth:2,url:`#how-it-works`,title:(0,n.jsx)(n.Fragment,{children:`How it works`})},{depth:2,url:`#recipes`,title:(0,n.jsx)(n.Fragment,{children:`Recipes`})},{depth:3,url:`#apply-a-collection-yourself`,title:(0,n.jsx)(n.Fragment,{children:`Apply a collection yourself`})},{depth:3,url:`#apply-a-collection-from-your-own-component`,title:(0,n.jsx)(n.Fragment,{children:`Apply a collection from your own component`})},{depth:3,url:`#open-the-creation-dialog`,title:(0,n.jsx)(n.Fragment,{children:`Open the creation dialog`})},{depth:2,url:`#moving-documents-and-migrating-bookmarks`,title:(0,n.jsx)(n.Fragment,{children:`Moving documents and migrating bookmarks`})},{depth:2,url:`#options`,title:(0,n.jsx)(n.Fragment,{children:`Options`})},{depth:2,url:`#pitfalls`,title:(0,n.jsx)(n.Fragment,{children:`Pitfalls`})},{depth:2,url:`#whats-next`,title:(0,n.jsx)(n.Fragment,{children:`What's next`})}];function s(e){let t={a:`a`,code:`code`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,pre:`pre`,span:`span`,strong:`strong`,ul:`ul`,...e.components},{Accordion:r,Accordions:i,Callout:a,Card:o,Cards:s,CodeSample:c,Lang:u,Mermaid:d,TypeTable:f}=t;return r||l(`Accordion`,!0),i||l(`Accordions`,!0),a||l(`Callout`,!0),o||l(`Card`,!0),s||l(`Cards`,!0),c||l(`CodeSample`,!0),u||l(`Lang`,!0),d||l(`Mermaid`,!0),f||l(`TypeTable`,!0),(0,n.jsxs)(n.Fragment,{children:[(0,n.jsxs)(t.p,{children:[(0,n.jsx)(t.code,{children:`<collections-manager>`}),` is the page-sized way to manage collections: every collection as a grid or a list, a
filter, creation and deletion, and a detail view that lists the documents of one collection: the user can rename the
collection, preview a document beside the list, and take documents out. From the list or from the detail, a collection can be `,(0,n.jsx)(t.strong,{children:`applied to the filters`}),`, which opens the search
page scoped to it. For a compact list in a popover, use the `,(0,n.jsx)(t.a,{href:`/atomic-angular/collections-and-labels/collections`,children:`collections list`}),` instead.`]}),`
`,(0,n.jsx)(a,{title:`Concept — apply to the filters`,children:(0,n.jsxs)(t.p,{children:[`Applying a collection means opening `,(0,n.jsx)(t.code,{children:`/search?b=<name>`}),`: the search page then only returns the documents that are in
that collection. `,(0,n.jsx)(t.code,{children:`b`}),` is the URL key of `,(0,n.jsx)(t.code,{children:`QueryParamsStore.basket`}),`, and the store is written `,(0,n.jsx)(t.strong,{children:`before`}),` navigating
(see `,(0,n.jsx)(t.a,{href:`#pitfalls`,children:`Pitfalls`}),`).`]})}),`
`,(0,n.jsx)(t.h2,{id:`minimal-example`,children:`Minimal example`}),`
`,(0,n.jsx)(c,{id:`collections-manager-basic`,title:`The collections manager`,children:(0,n.jsx)(u,{value:`angular`,children:(0,n.jsx)(n.Fragment,{children:(0,n.jsx)(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-light":`#24292e`,"--shiki-dark":`#e1e4e8`,"--shiki-light-bg":`#fff`,"--shiki-dark-bg":`#24292e`},tabIndex:`0`,title:`sample.component.ts`,icon:`<svg viewBox="0 0 24 24"><path d="M1.125 0C.502 0 0 .502 0 1.125v21.75C0 23.498.502 24 1.125 24h21.75c.623 0 1.125-.502 1.125-1.125V1.125C24 .502 23.498 0 22.875 0zm17.363 9.75c.612 0 1.154.037 1.627.111a6.38 6.38 0 0 1 1.306.34v2.458a3.95 3.95 0 0 0-.643-.361 5.093 5.093 0 0 0-.717-.26 5.453 5.453 0 0 0-1.426-.2c-.3 0-.573.028-.819.086a2.1 2.1 0 0 0-.623.242c-.17.104-.3.229-.393.374a.888.888 0 0 0-.14.49c0 .196.053.373.156.529.104.156.252.304.443.444s.423.276.696.41c.273.135.582.274.926.416.47.197.892.407 1.266.628.374.222.695.473.963.753.268.279.472.598.614.957.142.359.214.776.214 1.253 0 .657-.125 1.21-.373 1.656a3.033 3.033 0 0 1-1.012 1.085 4.38 4.38 0 0 1-1.487.596c-.566.12-1.163.18-1.79.18a9.916 9.916 0 0 1-1.84-.164 5.544 5.544 0 0 1-1.512-.493v-2.63a5.033 5.033 0 0 0 3.237 1.2c.333 0 .624-.03.872-.09.249-.06.456-.144.623-.25.166-.108.29-.234.373-.38a1.023 1.023 0 0 0-.074-1.089 2.12 2.12 0 0 0-.537-.5 5.597 5.597 0 0 0-.807-.444 27.72 27.72 0 0 0-1.007-.436c-.918-.383-1.602-.852-2.053-1.405-.45-.553-.676-1.222-.676-2.005 0-.614.123-1.141.369-1.582.246-.441.58-.804 1.004-1.089a4.494 4.494 0 0 1 1.47-.629 7.536 7.536 0 0 1 1.77-.201zm-15.113.188h9.563v2.166H9.506v9.646H6.789v-9.646H3.375z" fill="currentColor" /></svg>`,children:(0,n.jsxs)(t.code,{children:[(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`import`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` { Component } `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`from`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:` "@angular/core"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`;`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`import`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` { CollectionsManager } `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`from`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:` "@sinequa/atomic-angular"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`;`})]}),`
`,(0,n.jsx)(t.span,{className:`line`}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`@`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:`Component`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`({`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`  selector: `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`"sample-component"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`,`})]}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`  imports: [CollectionsManager],`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#6A737D`,"--shiki-dark":`#6A737D`},children:`  // The component fills the height of its parent and scrolls its own content: give it a height.`})}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`  host: { class: `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`"block h-screen"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` },`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`  template: `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:"`<collections-manager />`"}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`,`})]}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`})`})}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`export`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:` class`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:` SampleComponent`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` {}`})]})]})})})})}),`
`,(0,n.jsxs)(t.p,{children:[`It reads `,(0,n.jsx)(t.code,{children:`UserSettingsStore.baskets`}),`, so nothing needs to be passed in. The user's settings must be loaded, as for
every collections feature.`]}),`
`,(0,n.jsx)(t.h2,{id:`how-it-works`,children:`How it works`}),`
`,(0,n.jsx)(d,{svg:`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1257.9596666666666 597.4000000000001" width="1257.9596666666666" height="597.4000000000001" style="--bg:var(--color-fd-card);--fg:var(--color-fd-foreground);--line:var(--color-fd-muted-foreground);--accent:var(--color-fd-primary);--muted:var(--color-fd-muted-foreground);--surface:var(--color-fd-secondary);--border:color-mix(in oklab, var(--color-fd-muted-foreground) 70%, var(--color-fd-border))">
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
<polyline class="edge" data-from="Manager" data-to="List" data-style="solid" data-arrow-start="false" data-arrow-end="true" points="458.58849999999995,44.900000000000006 458.58849999999995,68.9 381.96849999999995,68.9 381.96849999999995,92.9" fill="none" stroke="var(--_line)" stroke-width="1" marker-end="url(#arrowhead)" />
<polyline class="edge" data-from="Manager" data-to="Detail" data-style="solid" data-arrow-start="false" data-arrow-end="true" points="458.58849999999995,44.900000000000006 458.58849999999995,68.9 576.8768333333333,68.9 576.8768333333333,240.10000000000014" fill="none" stroke="var(--_line)" stroke-width="1" marker-end="url(#arrowhead)" />
<polyline class="edge" data-from="List" data-to="Detail" data-style="solid" data-arrow-start="false" data-arrow-end="true" data-label="click on a card" points="410.6165,129.8 410.6165,165.8 554.8181666666667,165.8 554.8181666666666,240.10000000000014" fill="none" stroke="var(--_line)" stroke-width="1" marker-end="url(#arrowhead)" />
<polyline class="edge" data-from="List" data-to="Apply" data-style="solid" data-arrow-start="false" data-arrow-end="true" data-label="Apply" points="296.0245,129.8 296.0245,234.10000000000002 175.68425000000002,234.10000000000002 175.68425000000002,387.30000000000007 181.13758333333337,387.30000000000007 181.13758333333337,393.3000000000001" fill="none" stroke="var(--_line)" stroke-width="1" marker-end="url(#arrowhead)" />
<polyline class="edge" data-from="Detail" data-to="Apply" data-style="solid" data-arrow-start="false" data-arrow-end="true" data-label="Apply to the filters" points="532.7594999999999,277.0000000000001 532.7594999999999,307 232.68425000000002,307 232.68425000000002,387.30000000000007 227.2309166666667,387.30000000000007 227.2309166666667,393.3000000000001" fill="none" stroke="var(--_line)" stroke-width="1" marker-end="url(#arrowhead)" />
<polyline class="edge" data-from="Apply" data-to="Host" data-style="solid" data-arrow-start="false" data-arrow-end="true" data-label="applied output" points="181.13758333333337,430.2000000000001 181.13758333333337,448.20000000000005 75.28749999999997,448.20000000000005 75.28750000000001,540.5000000000001" fill="none" stroke="var(--_line)" stroke-width="1" marker-end="url(#arrowhead)" />
<polyline class="edge" data-from="Apply" data-to="Search" data-style="solid" data-arrow-start="false" data-arrow-end="true" data-label="navigateOnApply" points="227.2309166666667,430.2000000000001 227.2309166666667,472.20000000000005 333.081,472.20000000000005 333.081,540.5000000000001" fill="none" stroke="var(--_line)" stroke-width="1" marker-end="url(#arrowhead)" />
<polyline class="edge" data-from="List" data-to="Create" data-style="solid" data-arrow-start="false" data-arrow-end="true" data-label="New collection" points="353.3205,129.8 353.3205,165.8 368.5535,165.8 368.5535,240.10000000000014" fill="none" stroke="var(--_line)" stroke-width="1" marker-end="url(#arrowhead)" />
<polyline class="edge" data-from="List" data-to="Delete" data-style="solid" data-arrow-start="false" data-arrow-end="true" data-label="cross or swipe" points="467.91249999999997,129.8 467.91249999999997,153.8 758.3473333333332,153.8 758.3473333333333,240.10000000000014" fill="none" stroke="var(--_line)" stroke-width="1" marker-end="url(#arrowhead)" />
<polyline class="edge" data-from="Detail" data-to="Remove" data-style="solid" data-arrow-start="false" data-arrow-end="true" data-label="cross on a document" points="554.8181666666666,277.0000000000001 554.8181666666666,319 380.83825,319 380.83825,393.3000000000001" fill="none" stroke="var(--_line)" stroke-width="1" marker-end="url(#arrowhead)" />
<polyline class="edge" data-from="Detail" data-to="Rename" data-style="solid" data-arrow-start="false" data-arrow-end="true" data-label="pencil next to the name" points="576.8768333333333,277.0000000000001 576.8768333333333,387.30000000000007 550.0822499999999,387.30000000000007 550.0822499999999,467.60000000000014" fill="none" stroke="var(--_line)" stroke-width="1" marker-end="url(#arrowhead)" />
<polyline class="edge" data-from="Detail" data-to="Preview" data-style="solid" data-arrow-start="false" data-arrow-end="true" data-label="click on a document" points="598.9354999999999,277.0000000000001 598.9354999999999,307.0000000000001 761.0381666666667,307.0000000000001 761.0381666666667,375.3000000000002 775.862,375.3000000000002 775.862,393.3000000000001" fill="none" stroke="var(--_line)" stroke-width="1" marker-end="url(#arrowhead)" />
<polyline class="edge" data-from="Bookmarks" data-to="Preview" data-style="solid" data-arrow-start="false" data-arrow-end="true" data-label="click on a bookmark" points="1019.1920833333334,277.0000000000001 1019.1920833333334,307.0000000000001 911.9117499999999,307.0000000000001 911.9117499999999,375.3000000000002 859.7463333333333,375.3000000000002 859.7463333333333,393.3000000000001" fill="none" stroke="var(--_line)" stroke-width="1" marker-end="url(#arrowhead)" />
<polyline class="edge" data-from="Detail" data-to="Query" data-style="solid" data-arrow-start="false" data-arrow-end="true" data-label="documents" points="620.9941666666666,277.0000000000001 620.9941666666666,295.0000000000001 1110.7951666666668,295.0000000000001 1110.7951666666668,393.3000000000001" fill="none" stroke="var(--_line)" stroke-width="1" marker-end="url(#arrowhead)" />
<g class="edge-label" data-from="List" data-to="Detail" data-label="click on a card">
  <rect x="511.8181666666667" y="172.80000000000013" width="85.96000000000001" height="30.3" rx="2" ry="2" fill="var(--bg)" stroke="var(--_inner-stroke)" stroke-width="1" />
  <text x="554.7981666666667" y="187.95000000000013" text-anchor="middle" font-size="11" font-weight="400" fill="var(--_text-sec)" dy="3.8499999999999996">click on a card</text>
</g>
<g class="edge-label" data-from="List" data-to="Apply" data-label="Apply">
  <rect x="153.18425000000002" y="293.70000000000005" width="44.974" height="30.3" rx="2" ry="2" fill="var(--bg)" stroke="var(--_inner-stroke)" stroke-width="1" />
  <text x="175.67125000000001" y="308.85" text-anchor="middle" font-size="11" font-weight="400" fill="var(--_text-sec)" dy="3.8499999999999996">Apply</text>
</g>
<g class="edge-label" data-from="Detail" data-to="Apply" data-label="Apply to the filters">
  <rect x="182.68425000000002" y="326" width="99.02800000000003" height="30.3" rx="2" ry="2" fill="var(--bg)" stroke="var(--_inner-stroke)" stroke-width="1" />
  <text x="232.19825000000003" y="341.15" text-anchor="middle" font-size="11" font-weight="400" fill="var(--_text-sec)" dy="3.8499999999999996">Apply to the filters</text>
</g>
<g class="edge-label" data-from="Apply" data-to="Host" data-label="applied output">
  <rect x="33.787499999999966" y="455.20000000000005" width="82.39600000000002" height="30.3" rx="2" ry="2" fill="var(--bg)" stroke="var(--_inner-stroke)" stroke-width="1" />
  <text x="74.98549999999997" y="470.35" text-anchor="middle" font-size="11" font-weight="400" fill="var(--_text-sec)" dy="3.8499999999999996">applied output</text>
</g>
<g class="edge-label" data-from="Apply" data-to="Search" data-label="navigateOnApply">
  <rect x="283.581" y="479.20000000000005" width="98.43400000000001" height="30.3" rx="2" ry="2" fill="var(--bg)" stroke="var(--_inner-stroke)" stroke-width="1" />
  <text x="332.798" y="494.35" text-anchor="middle" font-size="11" font-weight="400" fill="var(--_text-sec)" dy="3.8499999999999996">navigateOnApply</text>
</g>
<g class="edge-label" data-from="List" data-to="Create" data-label="New collection">
  <rect x="326.0535" y="172.8" width="84.77200000000002" height="30.3" rx="2" ry="2" fill="var(--bg)" stroke="var(--_inner-stroke)" stroke-width="1" />
  <text x="368.4395" y="187.95000000000002" text-anchor="middle" font-size="11" font-weight="400" fill="var(--_text-sec)" dy="3.8499999999999996">New collection</text>
</g>
<g class="edge-label" data-from="List" data-to="Delete" data-label="cross or swipe">
  <rect x="714.3473333333332" y="160.80000000000013" width="87.742" height="30.3" rx="2" ry="2" fill="var(--bg)" stroke="var(--_inner-stroke)" stroke-width="1" />
  <text x="758.2183333333331" y="175.95000000000013" text-anchor="middle" font-size="11" font-weight="400" fill="var(--_text-sec)" dy="3.8499999999999996">cross or swipe</text>
</g>
<g class="edge-label" data-from="Detail" data-to="Remove" data-label="cross on a document">
  <rect x="323.33825" y="326" width="114.472" height="30.3" rx="2" ry="2" fill="var(--bg)" stroke="var(--_inner-stroke)" stroke-width="1" />
  <text x="380.57425" y="341.15" text-anchor="middle" font-size="11" font-weight="400" fill="var(--_text-sec)" dy="3.8499999999999996">cross on a document</text>
</g>
<g class="edge-label" data-from="Detail" data-to="Rename" data-label="pencil next to the name">
  <rect x="489.08224999999993" y="394.30000000000007" width="121.00600000000004" height="30.3" rx="2" ry="2" fill="var(--bg)" stroke="var(--_inner-stroke)" stroke-width="1" />
  <text x="549.58525" y="409.45000000000005" text-anchor="middle" font-size="11" font-weight="400" fill="var(--_text-sec)" dy="3.8499999999999996">pencil next to the name</text>
</g>
<g class="edge-label" data-from="Detail" data-to="Preview" data-label="click on a document">
  <rect x="706.5381666666667" y="314.0000000000001" width="108.532" height="30.3" rx="2" ry="2" fill="var(--bg)" stroke="var(--_inner-stroke)" stroke-width="1" />
  <text x="760.8041666666667" y="329.1500000000001" text-anchor="middle" font-size="11" font-weight="400" fill="var(--_text-sec)" dy="3.8499999999999996">click on a document</text>
</g>
<g class="edge-label" data-from="Bookmarks" data-to="Preview" data-label="click on a bookmark">
  <rect x="856.4117499999999" y="314.0000000000001" width="110.908" height="30.3" rx="2" ry="2" fill="var(--bg)" stroke="var(--_inner-stroke)" stroke-width="1" />
  <text x="911.8657499999998" y="329.1500000000001" text-anchor="middle" font-size="11" font-weight="400" fill="var(--_text-sec)" dy="3.8499999999999996">click on a bookmark</text>
</g>
<g class="edge-label" data-from="Detail" data-to="Query" data-label="documents">
  <rect x="1076.2951666666668" y="314.0000000000001" width="68.73400000000001" height="30.3" rx="2" ry="2" fill="var(--bg)" stroke="var(--_inner-stroke)" stroke-width="1" />
  <text x="1110.6621666666667" y="329.1500000000001" text-anchor="middle" font-size="11" font-weight="400" fill="var(--_text-sec)" dy="3.8499999999999996">documents</text>
</g>
<g class="node" data-id="Manager" data-label="CollectionsManager" data-shape="rectangle">
  <rect x="377.96299999999997" y="8" width="161.251" height="36.900000000000006" rx="0" ry="0" fill="var(--_node-fill)" stroke="var(--_node-stroke)" stroke-width="0.75" />
  <text x="458.58849999999995" y="26.450000000000003" text-anchor="middle" font-size="13" font-weight="500" fill="var(--_text)" dy="4.55">CollectionsManager</text>
</g>
<g class="node" data-id="List" data-label="List view: CollectionCard or CollectionRow" data-shape="rectangle">
  <rect x="238.7285" y="92.9" width="286.47999999999996" height="36.900000000000006" rx="0" ry="0" fill="var(--_node-fill)" stroke="var(--_node-stroke)" stroke-width="0.75" />
  <text x="381.96849999999995" y="111.35000000000001" text-anchor="middle" font-size="13" font-weight="500" fill="var(--_text)" dy="4.55">List view: CollectionCard or CollectionRow</text>
</g>
<g class="node" data-id="Detail" data-label="CollectionDetail" data-shape="rectangle">
  <rect x="510.70083333333326" y="240.10000000000014" width="132.352" height="36.900000000000006" rx="0" ry="0" fill="var(--_node-fill)" stroke="var(--_node-stroke)" stroke-width="0.75" />
  <text x="576.8768333333333" y="258.5500000000001" text-anchor="middle" font-size="13" font-weight="500" fill="var(--_text)" dy="4.55">CollectionDetail</text>
</g>
<g class="node" data-id="Apply" data-label="apply(collection)" data-shape="rectangle">
  <rect x="135.04425000000003" y="393.3000000000001" width="138.28000000000003" height="36.900000000000006" rx="0" ry="0" fill="var(--_node-fill)" stroke="var(--_node-stroke)" stroke-width="0.75" />
  <text x="204.18425000000005" y="411.7500000000001" text-anchor="middle" font-size="13" font-weight="500" fill="var(--_text)" dy="4.55">apply(collection)</text>
</g>
<g class="node" data-id="Host" data-label="Host application" data-shape="rectangle">
  <rect x="8" y="540.5000000000001" width="134.57500000000002" height="36.900000000000006" rx="0" ry="0" fill="var(--_node-fill)" stroke="var(--_node-stroke)" stroke-width="0.75" />
  <text x="75.28750000000001" y="558.9500000000002" text-anchor="middle" font-size="13" font-weight="500" fill="var(--_text)" dy="4.55">Host application</text>
</g>
<g class="node" data-id="Search" data-label="patch QueryParamsStore, then /search?b=name" data-shape="rectangle">
  <rect x="170.57500000000005" y="540.5000000000001" width="325.012" height="36.900000000000006" rx="0" ry="0" fill="var(--_node-fill)" stroke="var(--_node-stroke)" stroke-width="0.75" />
  <text x="333.081" y="558.9500000000002" text-anchor="middle" font-size="13" font-weight="500" fill="var(--_text)" dy="4.55">patch QueryParamsStore, then /search?b=name</text>
</g>
<g class="node" data-id="Create" data-label="CreateCollection dialog" data-shape="rectangle">
  <rect x="279.777" y="240.10000000000014" width="177.55299999999997" height="36.900000000000006" rx="0" ry="0" fill="var(--_node-fill)" stroke="var(--_node-stroke)" stroke-width="0.75" />
  <text x="368.5535" y="258.5500000000001" text-anchor="middle" font-size="13" font-weight="500" fill="var(--_text)" dy="4.55">CreateCollection dialog</text>
</g>
<g class="node" data-id="Delete" data-label="DeleteCollection dialog" data-shape="rectangle">
  <rect x="671.0528333333332" y="240.10000000000014" width="174.589" height="36.900000000000006" rx="0" ry="0" fill="var(--_node-fill)" stroke="var(--_node-stroke)" stroke-width="0.75" />
  <text x="758.3473333333332" y="258.5500000000001" text-anchor="middle" font-size="13" font-weight="500" fill="var(--_text)" dy="4.55">DeleteCollection dialog</text>
</g>
<g class="node" data-id="Remove" data-label="removeFromBasket" data-shape="rectangle">
  <rect x="301.32425" y="393.3000000000001" width="159.02799999999996" height="36.900000000000006" rx="0" ry="0" fill="var(--_node-fill)" stroke="var(--_node-stroke)" stroke-width="0.75" />
  <text x="380.83825" y="411.7500000000001" text-anchor="middle" font-size="13" font-weight="500" fill="var(--_text)" dy="4.55">removeFromBasket</text>
</g>
<g class="node" data-id="Rename" data-label="updateBasket" data-shape="rectangle">
  <rect x="488.35224999999997" y="467.60000000000014" width="123.46000000000001" height="36.900000000000006" rx="0" ry="0" fill="var(--_node-fill)" stroke="var(--_node-stroke)" stroke-width="0.75" />
  <text x="550.0822499999999" y="486.0500000000001" text-anchor="middle" font-size="13" font-weight="500" fill="var(--_text)" dy="4.55">updateBasket</text>
</g>
<g class="node" data-id="Preview" data-label="preview-content in a resizable panel" data-shape="rectangle">
  <rect x="691.9776666666667" y="393.3000000000001" width="251.653" height="36.900000000000006" rx="0" ry="0" fill="var(--_node-fill)" stroke="var(--_node-stroke)" stroke-width="0.75" />
  <text x="817.8041666666667" y="411.7500000000001" text-anchor="middle" font-size="13" font-weight="500" fill="var(--_text)" dy="4.55">preview-content in a resizable panel</text>
</g>
<g class="node" data-id="Bookmarks" data-label="Bookmarks tab" data-shape="rectangle">
  <rect x="954.1275833333333" y="240.10000000000014" width="130.12900000000002" height="36.900000000000006" rx="0" ry="0" fill="var(--_node-fill)" stroke="var(--_node-stroke)" stroke-width="0.75" />
  <text x="1019.1920833333334" y="258.5500000000001" text-anchor="middle" font-size="13" font-weight="500" fill="var(--_text)" dy="4.55">Bookmarks tab</text>
</g>
<g class="node" data-id="Query" data-label="QueryService.search scoped by basket" data-shape="rectangle">
  <rect x="971.6306666666667" y="393.3000000000001" width="278.329" height="36.900000000000006" rx="0" ry="0" fill="var(--_node-fill)" stroke="var(--_node-stroke)" stroke-width="0.75" />
  <text x="1110.7951666666668" y="411.7500000000001" text-anchor="middle" font-size="13" font-weight="500" fill="var(--_text)" dy="4.55">QueryService.search scoped by basket</text>
</g>
</svg>`,chart:`flowchart TD
    Manager["CollectionsManager"] --> List["List view: CollectionCard or CollectionRow"]
    Manager --> Detail["CollectionDetail"]
    List -- "click on a card" --> Detail
    List -- "Apply" --> Apply["apply(collection)"]
    Detail -- "Apply to the filters" --> Apply
    Apply -- "applied output" --> Host["Host application"]
    Apply -- "navigateOnApply" --> Search["patch QueryParamsStore, then /search?b=name"]
    List -- "New collection" --> Create["CreateCollection dialog"]
    List -- "cross or swipe" --> Delete["DeleteCollection dialog"]
    Detail -- "cross on a document" --> Remove["removeFromBasket"]
    Detail -- "pencil next to the name" --> Rename["updateBasket"]
    Detail -- "click on a document" --> Preview["preview-content in a resizable panel"]
    Bookmarks["Bookmarks tab"] -- "click on a bookmark" --> Preview
    Detail -- "documents" --> Query["QueryService.search scoped by basket"]`}),`
`,(0,n.jsxs)(t.ul,{children:[`
`,(0,n.jsxs)(t.li,{children:[(0,n.jsx)(t.strong,{children:`The list`}),` shows a card per collection (a row in list mode) with its name, the number of documents, an `,(0,n.jsx)(t.strong,{children:`Apply`}),`
button and a delete cross. A click on the card, or on its name, opens the detail. The cross shows on hover; on a
touch screen a row is deleted by dragging it to the left, and the cross stays in the page for screen readers.`]}),`
`,(0,n.jsxs)(t.li,{children:[(0,n.jsx)(t.strong,{children:`The width.`}),` The manager fills its parent. The list views (the grid, the list, their header and toolbar) are
centered and stop at `,(0,n.jsx)(t.code,{children:`max-w-(--content-max-width,56rem)`}),`: 56rem unless the host sets the `,(0,n.jsx)(t.code,{children:`--content-max-width`}),` CSS variable (Mint sets it from the user's content width setting), however wide the parent is: a row stretched over a very wide screen puts
the name and its delete cross a screen apart. The detail caps and centers only its head (back, name, count, apply) and its rows: the head stays in place when a
preview opens, only the list slides, and the preview can use the room. The scrollbar
of the list stays at the edge of the parent. The Bookmarks tab follows the detail: its rows stop at the same width, centered when alone and moved to the
left, with the same slide, when a preview opens, so that the preview can use the room.`]}),`
`,(0,n.jsxs)(t.li,{children:[(0,n.jsx)(t.strong,{children:`The filter`}),` matches names ignoring case and accents, and marks the match in the name.`]}),`
`,(0,n.jsxs)(t.li,{children:[(0,n.jsx)(t.strong,{children:`A long name`}),` takes two lines, then is cut. A tooltip with the whole name shows only when the name is actually
cut, and the full name shows while the name has the keyboard focus.`]}),`
`,(0,n.jsxs)(t.li,{children:[(0,n.jsx)(t.strong,{children:`The detail`}),` loads the documents of the collection through a query scoped by `,(0,n.jsx)(t.code,{children:`basket`}),` (100 at most): the user's
settings only keep their ids. Taking a document out writes the store, and the list follows without another
request.`]}),`
`,(0,n.jsxs)(t.li,{children:[(0,n.jsx)(t.strong,{children:`Renaming`}),` a collection: the pencil next to its name turns the name into a field. Enter or the check saves
(`,(0,n.jsx)(t.code,{children:`UserSettingsStore.updateBasket`}),`), Escape or the cross gives up. A name another collection already has is refused
as it is typed, however it is cased, and so is an empty one. The detail stays open on the renamed collection.`]}),`
`,(0,n.jsxs)(t.li,{children:[(0,n.jsx)(t.strong,{children:`Previewing`}),` a document: a click on a document opens `,(0,n.jsx)(t.code,{children:`<preview-content>`}),` on the right of the list, in a
resizable panel. The user drags the handle (or uses the arrow keys on it) to give the preview more or less room;
the list never goes under a third of the width, and the chosen layout is remembered in `,(0,n.jsx)(t.code,{children:`localStorage`}),` under
`,(0,n.jsx)(t.code,{children:`collection-detail`}),`. The preview closes with its cross, with the Escape key (not while the focus is inside the
document itself, an iframe, which keeps the key), or when its document is taken out of the collection. When a
preview opens, the list slides from the center to the left, and back to the center when it closes, unless the user
asked for reduced motion. On a detail narrower than 640px (the width of the component, not of the window) there is
no room for both: the preview replaces the list. The preview shows the document alone: its action bar (search,
zoom, pages) is hidden with `,(0,n.jsx)(t.code,{children:`showActions`}),`.`]}),`
`,(0,n.jsxs)(t.li,{children:[(0,n.jsx)(t.strong,{children:`Empty states`}),` all show an icon on a colored tile with a message: no collection yet, no collection matching the
filter, an empty collection.`]}),`
`]}),`
`,(0,n.jsx)(t.h2,{id:`recipes`,children:`Recipes`}),`
`,(0,n.jsx)(t.h3,{id:`apply-a-collection-yourself`,children:`Apply a collection yourself`}),`
`,(0,n.jsxs)(t.p,{children:[`Set `,(0,n.jsx)(t.code,{children:`navigateOnApply`}),` to `,(0,n.jsx)(t.code,{children:`false`}),` and handle `,(0,n.jsx)(t.code,{children:`applied`}),`. Use it when the application opens its search page another
way, or needs to do something else first.`]}),`
`,(0,n.jsx)(c,{id:`collections-manager-applied`,title:`Handling the apply action in the application`,children:(0,n.jsx)(u,{value:`angular`,children:(0,n.jsx)(n.Fragment,{children:(0,n.jsx)(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-light":`#24292e`,"--shiki-dark":`#e1e4e8`,"--shiki-light-bg":`#fff`,"--shiki-dark-bg":`#24292e`},tabIndex:`0`,title:`sample.component.ts`,icon:`<svg viewBox="0 0 24 24"><path d="M1.125 0C.502 0 0 .502 0 1.125v21.75C0 23.498.502 24 1.125 24h21.75c.623 0 1.125-.502 1.125-1.125V1.125C24 .502 23.498 0 22.875 0zm17.363 9.75c.612 0 1.154.037 1.627.111a6.38 6.38 0 0 1 1.306.34v2.458a3.95 3.95 0 0 0-.643-.361 5.093 5.093 0 0 0-.717-.26 5.453 5.453 0 0 0-1.426-.2c-.3 0-.573.028-.819.086a2.1 2.1 0 0 0-.623.242c-.17.104-.3.229-.393.374a.888.888 0 0 0-.14.49c0 .196.053.373.156.529.104.156.252.304.443.444s.423.276.696.41c.273.135.582.274.926.416.47.197.892.407 1.266.628.374.222.695.473.963.753.268.279.472.598.614.957.142.359.214.776.214 1.253 0 .657-.125 1.21-.373 1.656a3.033 3.033 0 0 1-1.012 1.085 4.38 4.38 0 0 1-1.487.596c-.566.12-1.163.18-1.79.18a9.916 9.916 0 0 1-1.84-.164 5.544 5.544 0 0 1-1.512-.493v-2.63a5.033 5.033 0 0 0 3.237 1.2c.333 0 .624-.03.872-.09.249-.06.456-.144.623-.25.166-.108.29-.234.373-.38a1.023 1.023 0 0 0-.074-1.089 2.12 2.12 0 0 0-.537-.5 5.597 5.597 0 0 0-.807-.444 27.72 27.72 0 0 0-1.007-.436c-.918-.383-1.602-.852-2.053-1.405-.45-.553-.676-1.222-.676-2.005 0-.614.123-1.141.369-1.582.246-.441.58-.804 1.004-1.089a4.494 4.494 0 0 1 1.47-.629 7.536 7.536 0 0 1 1.77-.201zm-15.113.188h9.563v2.166H9.506v9.646H6.789v-9.646H3.375z" fill="currentColor" /></svg>`,children:(0,n.jsxs)(t.code,{children:[(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`import`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` { Component, inject } `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`from`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:` "@angular/core"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`;`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`import`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` { Router } `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`from`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:` "@angular/router"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`;`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`import`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` { `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`type`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` Basket, CollectionsManager } `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`from`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:` "@sinequa/atomic-angular"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`;`})]}),`
`,(0,n.jsx)(t.span,{className:`line`}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`@`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:`Component`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`({`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`  selector: `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`"sample-component"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`,`})]}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`  imports: [CollectionsManager],`})}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`  host: { class: `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`"block h-screen"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` },`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`  template: `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:'`<collections-manager [navigateOnApply]="false" (applied)="open($event)" />`'}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`,`})]}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`})`})}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`export`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:` class`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:` SampleComponent`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` {`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`  private`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:` readonly`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#E36209`,"--shiki-dark":`#FFAB70`},children:` router`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:` =`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:` inject`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`(Router);`})]}),`
`,(0,n.jsx)(t.span,{className:`line`}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`  protected`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:` open`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`(`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#E36209`,"--shiki-dark":`#FFAB70`},children:`collection`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`:`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:` Basket`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`)`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`:`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#005CC5`,"--shiki-dark":`#79B8FF`},children:` void`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` {`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`    void`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#005CC5`,"--shiki-dark":`#79B8FF`},children:` this`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`.router.`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:`navigate`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`([`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`"/results"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`], { queryParams: { b: collection.name } });`})]}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`  }`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`}`})})]})})})})}),`
`,(0,n.jsx)(t.h3,{id:`apply-a-collection-from-your-own-component`,children:`Apply a collection from your own component`}),`
`,(0,n.jsxs)(t.p,{children:[(0,n.jsx)(t.code,{children:`injectApplyCollection()`}),` is the function the manager and `,(0,n.jsx)(t.code,{children:`<collections>`}),` use. It writes the basket into
`,(0,n.jsx)(t.code,{children:`QueryParamsStore`}),`, then navigates to `,(0,n.jsx)(t.code,{children:`/search?b=<name>`}),`.`]}),`
`,(0,n.jsx)(c,{id:`collections-manager-apply-fn`,title:`A button that applies a collection`,children:(0,n.jsx)(u,{value:`angular`,children:(0,n.jsx)(n.Fragment,{children:(0,n.jsx)(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-light":`#24292e`,"--shiki-dark":`#e1e4e8`,"--shiki-light-bg":`#fff`,"--shiki-dark-bg":`#24292e`},tabIndex:`0`,title:`apply-button.component.ts`,icon:`<svg viewBox="0 0 24 24"><path d="M1.125 0C.502 0 0 .502 0 1.125v21.75C0 23.498.502 24 1.125 24h21.75c.623 0 1.125-.502 1.125-1.125V1.125C24 .502 23.498 0 22.875 0zm17.363 9.75c.612 0 1.154.037 1.627.111a6.38 6.38 0 0 1 1.306.34v2.458a3.95 3.95 0 0 0-.643-.361 5.093 5.093 0 0 0-.717-.26 5.453 5.453 0 0 0-1.426-.2c-.3 0-.573.028-.819.086a2.1 2.1 0 0 0-.623.242c-.17.104-.3.229-.393.374a.888.888 0 0 0-.14.49c0 .196.053.373.156.529.104.156.252.304.443.444s.423.276.696.41c.273.135.582.274.926.416.47.197.892.407 1.266.628.374.222.695.473.963.753.268.279.472.598.614.957.142.359.214.776.214 1.253 0 .657-.125 1.21-.373 1.656a3.033 3.033 0 0 1-1.012 1.085 4.38 4.38 0 0 1-1.487.596c-.566.12-1.163.18-1.79.18a9.916 9.916 0 0 1-1.84-.164 5.544 5.544 0 0 1-1.512-.493v-2.63a5.033 5.033 0 0 0 3.237 1.2c.333 0 .624-.03.872-.09.249-.06.456-.144.623-.25.166-.108.29-.234.373-.38a1.023 1.023 0 0 0-.074-1.089 2.12 2.12 0 0 0-.537-.5 5.597 5.597 0 0 0-.807-.444 27.72 27.72 0 0 0-1.007-.436c-.918-.383-1.602-.852-2.053-1.405-.45-.553-.676-1.222-.676-2.005 0-.614.123-1.141.369-1.582.246-.441.58-.804 1.004-1.089a4.494 4.494 0 0 1 1.47-.629 7.536 7.536 0 0 1 1.77-.201zm-15.113.188h9.563v2.166H9.506v9.646H6.789v-9.646H3.375z" fill="currentColor" /></svg>`,children:(0,n.jsxs)(t.code,{children:[(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`import`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` { Component, input } `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`from`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:` "@angular/core"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`;`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`import`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` { injectApplyCollection } `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`from`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:` "@sinequa/atomic-angular"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`;`})]}),`
`,(0,n.jsx)(t.span,{className:`line`}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`@`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:`Component`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`({`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`  selector: `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`"apply-button"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`,`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`  template: `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:'`<button type="button" (click)="apply()">Show this collection</button>`'}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`,`})]}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`})`})}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`export`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:` class`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:` ApplyButtonComponent`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` {`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`  readonly`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#E36209`,"--shiki-dark":`#FFAB70`},children:` name`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:` =`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` input.`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:`required`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`<`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#005CC5`,"--shiki-dark":`#79B8FF`},children:`string`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`>();`})]}),`
`,(0,n.jsx)(t.span,{className:`line`}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`  private`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:` readonly`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#E36209`,"--shiki-dark":`#FFAB70`},children:` applyCollection`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:` =`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:` injectApplyCollection`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`(); `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6A737D`,"--shiki-dark":`#6A737D`},children:`// an injection context: a field initializer`})]}),`
`,(0,n.jsx)(t.span,{className:`line`}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`  protected`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:` apply`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`()`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`:`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#005CC5`,"--shiki-dark":`#79B8FF`},children:` void`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` {`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`    void`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#005CC5`,"--shiki-dark":`#79B8FF`},children:` this`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`.`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:`applyCollection`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`({ name: `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#005CC5`,"--shiki-dark":`#79B8FF`},children:`this`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`.`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:`name`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`() });`})]}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`  }`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`}`})})]})})})})}),`
`,(0,n.jsx)(t.h3,{id:`open-the-creation-dialog`,children:`Open the creation dialog`}),`
`,(0,n.jsxs)(t.p,{children:[`The `,(0,n.jsx)(t.strong,{children:`New collection`}),` button opens `,(0,n.jsx)(t.code,{children:`CreateCollection`}),`, a callable like `,(0,n.jsx)(t.code,{children:`AddToCollection`}),` and `,(0,n.jsx)(t.code,{children:`DeleteCollection`}),`. It
names an empty collection and resolves `,(0,n.jsx)(t.code,{children:`"dialog-yes"`}),` once it is created.`]}),`
`,(0,n.jsx)(c,{id:`collections-manager-create`,title:`Creating a collection from a button`,children:(0,n.jsx)(u,{value:`angular`,children:(0,n.jsx)(n.Fragment,{children:(0,n.jsx)(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-light":`#24292e`,"--shiki-dark":`#e1e4e8`,"--shiki-light-bg":`#fff`,"--shiki-dark-bg":`#24292e`},tabIndex:`0`,title:`new-collection-button.component.ts`,icon:`<svg viewBox="0 0 24 24"><path d="M1.125 0C.502 0 0 .502 0 1.125v21.75C0 23.498.502 24 1.125 24h21.75c.623 0 1.125-.502 1.125-1.125V1.125C24 .502 23.498 0 22.875 0zm17.363 9.75c.612 0 1.154.037 1.627.111a6.38 6.38 0 0 1 1.306.34v2.458a3.95 3.95 0 0 0-.643-.361 5.093 5.093 0 0 0-.717-.26 5.453 5.453 0 0 0-1.426-.2c-.3 0-.573.028-.819.086a2.1 2.1 0 0 0-.623.242c-.17.104-.3.229-.393.374a.888.888 0 0 0-.14.49c0 .196.053.373.156.529.104.156.252.304.443.444s.423.276.696.41c.273.135.582.274.926.416.47.197.892.407 1.266.628.374.222.695.473.963.753.268.279.472.598.614.957.142.359.214.776.214 1.253 0 .657-.125 1.21-.373 1.656a3.033 3.033 0 0 1-1.012 1.085 4.38 4.38 0 0 1-1.487.596c-.566.12-1.163.18-1.79.18a9.916 9.916 0 0 1-1.84-.164 5.544 5.544 0 0 1-1.512-.493v-2.63a5.033 5.033 0 0 0 3.237 1.2c.333 0 .624-.03.872-.09.249-.06.456-.144.623-.25.166-.108.29-.234.373-.38a1.023 1.023 0 0 0-.074-1.089 2.12 2.12 0 0 0-.537-.5 5.597 5.597 0 0 0-.807-.444 27.72 27.72 0 0 0-1.007-.436c-.918-.383-1.602-.852-2.053-1.405-.45-.553-.676-1.222-.676-2.005 0-.614.123-1.141.369-1.582.246-.441.58-.804 1.004-1.089a4.494 4.494 0 0 1 1.47-.629 7.536 7.536 0 0 1 1.77-.201zm-15.113.188h9.563v2.166H9.506v9.646H6.789v-9.646H3.375z" fill="currentColor" /></svg>`,children:(0,n.jsxs)(t.code,{children:[(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`import`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` { Component, inject, Injector } `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`from`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:` "@angular/core"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`;`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`import`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` { CreateCollection } `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`from`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:` "@sinequa/atomic-angular"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`;`})]}),`
`,(0,n.jsx)(t.span,{className:`line`}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`@`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:`Component`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`({`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`  selector: `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`"new-collection-button"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`,`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`  template: `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:'`<button type="button" (click)="create()">New collection</button>`'}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`,`})]}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`})`})}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`export`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:` class`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:` NewCollectionButtonComponent`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` {`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`  private`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:` readonly`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#E36209`,"--shiki-dark":`#FFAB70`},children:` injector`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:` =`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:` inject`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`(Injector);`})]}),`
`,(0,n.jsx)(t.span,{className:`line`}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`  protected`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:` async`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:` create`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`()`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`:`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:` Promise`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`<`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#005CC5`,"--shiki-dark":`#79B8FF`},children:`void`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`> {`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`    const`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#005CC5`,"--shiki-dark":`#79B8FF`},children:` result`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:` =`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:` await`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` CreateCollection.`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:`call`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`({}, { injector: `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#005CC5`,"--shiki-dark":`#79B8FF`},children:`this`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`.injector });`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`    if`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` (result `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`===`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:` "dialog-yes"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`) console.`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:`log`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`(`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`"Collection created"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`);`})]}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`  }`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`}`})})]})})})})}),`
`,(0,n.jsxs)(t.p,{children:[`An empty name is reported only once `,(0,n.jsx)(t.strong,{children:`Create`}),` is pressed, not when the field loses the focus (leaving it for
`,(0,n.jsx)(t.strong,{children:`Cancel`}),` is not an error). A name that is already taken is reported as it is typed, whatever its case.`]}),`
`,(0,n.jsx)(t.h2,{id:`moving-documents-and-migrating-bookmarks`,children:`Moving documents and migrating bookmarks`}),`
`,(0,n.jsxs)(t.p,{children:[`In the detail of a collection, tick documents and choose `,(0,n.jsx)(t.strong,{children:`Move to…`}),`: the panel lists the other collections, and
offers to create one. The documents are added to the chosen collection first, then taken out of the source, so a
failure never loses them.`]}),`
`,(0,n.jsxs)(t.p,{children:[`While the user still has bookmarks, a `,(0,n.jsx)(t.strong,{children:`Bookmarks`}),` tab sits above the list. A click on a bookmark opens its document in
the same preview as a document of a collection: `,(0,n.jsx)(t.code,{children:`<preview-content>`}),` on the right of the list, in a resizable panel,
replacing the list when the component is narrow. A bookmark only keeps what the old list showed (id, label, source,
author), so the preview looks the document up by its id, with the current query of the application, not the one the
bookmark was made from. Bookmarks can also be ticked and moved to a collection the same way, which is how old
bookmarks are migrated; the tab disappears with the last bookmark. A moved document is loaded again by the
collection's detail, with the default query of the application.`]}),`
`,(0,n.jsxs)(t.p,{children:[`To make the bookmark button of a result write to the collections instead, set `,(0,n.jsx)(t.code,{children:`target`}),`:`]}),`
`,(0,n.jsx)(n.Fragment,{children:(0,n.jsx)(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-light":`#24292e`,"--shiki-dark":`#e1e4e8`,"--shiki-light-bg":`#fff`,"--shiki-dark-bg":`#24292e`},tabIndex:`0`,icon:`<svg viewBox="0 0 24 24"><path d="M 6,1 C 4.354992,1 3,2.354992 3,4 v 16 c 0,1.645008 1.354992,3 3,3 h 12 c 1.645008,0 3,-1.354992 3,-3 V 8 7 A 1.0001,1.0001 0 0 0 20.707031,6.2929687 l -5,-5 A 1.0001,1.0001 0 0 0 15,1 h -1 z m 0,2 h 7 v 3 c 0,1.645008 1.354992,3 3,3 h 3 v 11 c 0,0.564129 -0.435871,1 -1,1 H 6 C 5.4358712,21 5,20.564129 5,20 V 4 C 5,3.4358712 5.4358712,3 6,3 Z M 15,3.4140625 18.585937,7 H 16 C 15.435871,7 15,6.5641288 15,6 Z" fill="currentColor" /></svg>`,children:(0,n.jsx)(t.code,{children:(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`<`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#22863A`,"--shiki-dark":`#85E89D`},children:`bookmark-button`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:` [article]`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`=`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`"article"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:` target`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`=`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`"collections"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` />`})]})})})}),`
`,(0,n.jsx)(t.h2,{id:`options`,children:`Options`}),`
`,(0,n.jsx)(f,{type:{navigateOnApply:{type:`boolean`,default:`true`,description:`Input. Open /search?b=<name> when a collection is applied. Set to false to handle the applied output yourself.`},applied:{type:`OutputEmitterRef<Basket>`,description:`Output. The user applied this collection to the filters, from the list or from its detail.`}}}),`
`,(0,n.jsx)(t.h2,{id:`pitfalls`,children:`Pitfalls`}),`
`,(0,n.jsxs)(i,{children:[(0,n.jsx)(r,{title:`The component is blank, or its list does not scroll`,children:(0,n.jsxs)(t.p,{children:[`The manager fills the height of its parent (`,(0,n.jsx)(t.code,{children:`h-full`}),`) and scrolls its own content. In a parent with no height, it
collapses to nothing. Give the parent a height (`,(0,n.jsx)(t.code,{children:`h-screen`}),`, a flex child with `,(0,n.jsx)(t.code,{children:`min-h-0 flex-1`}),`, a fixed height in a
demo).`]})}),(0,n.jsx)(r,{title:`Applying a collection shows an empty result`,children:(0,n.jsxs)(t.p,{children:[(0,n.jsx)(t.code,{children:`injectApplyCollection()`}),` writes `,(0,n.jsx)(t.code,{children:`QueryParamsStore.basket`}),` (with `,(0,n.jsx)(t.code,{children:`syncUrl: false`}),`) `,(0,n.jsx)(t.strong,{children:`before`}),` navigating: the store
update is synchronous, the navigation is not, and the search page must see the basket when it fires its first
query. If you handle `,(0,n.jsx)(t.code,{children:`applied`}),` yourself, do the same, or the page may evaluate its empty-search guard without the
basket. See the pitfalls of the `,(0,n.jsx)(t.a,{href:`/atomic-angular/collections-and-labels/collections#pitfalls`,children:`collections list`}),`.`]})}),(0,n.jsx)(r,{title:`Opening a collection shows a loading error, or fewer documents than its counter`,children:(0,n.jsxs)(t.p,{children:[`The documents come from `,(0,n.jsx)(t.code,{children:`QueryService.search`}),` with the default query of the application (`,(0,n.jsx)(t.code,{children:`basket`}),` set, empty
text), 100 at most. A failed request shows an error with a `,(0,n.jsx)(t.strong,{children:`Retry`}),` button. The counter comes from the ids stored
in the user's settings, so a document that no longer exists, or that the user cannot read any more, is counted but
not listed; the detail then says how many more documents the collection holds. The search also overwrites
`,(0,n.jsx)(t.code,{children:`QueryService.result()`}),`, which the search page does anyway on arrival.`]})})]}),`
`,(0,n.jsx)(t.h2,{id:`whats-next`,children:`What's next`}),`
`,(0,n.jsxs)(s,{children:[(0,n.jsx)(o,{title:`Collections list`,href:`/atomic-angular/collections-and-labels/collections`,children:(0,n.jsx)(t.p,{children:`The compact list for a popover, and the add-to-collection dialog.`})}),(0,n.jsx)(o,{title:`Multi-selection toolbar`,href:`/atomic-angular/bookmarks-and-searches/multi-selection-toolbar`,children:(0,n.jsx)(t.p,{children:`Add the selected documents to a collection.`})})]})]})}function c(e={}){let{wrapper:t}=e.components||{};return t?(0,n.jsx)(t,{...e,children:(0,n.jsx)(s,{...e})}):s(e)}function l(e,t){throw Error(`Expected `+(t?`component`:`object`)+" `"+e+"` to be defined: you likely forgot to import, pass, or provide it.")}export{i as _markdown,c as default,r as frontmatter,a as structuredData,o as toc};