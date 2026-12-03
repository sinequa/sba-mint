import{r as e}from"./rolldown-runtime-XKyaHtl9.js";import{t}from"./jsx-runtime-LKYXHABd.js";var n=e(t()),r={title:`Collections`,description:`A paginated list of the user's saved collections (baskets), with an add-to-collection dialog and a delete confirmation — built on the shared ListPanel primitives.`,icon:`Inbox`},i=`

A **collection** (the API calls it a *basket*) is a user-managed group of documents, persisted server-side
through \`UserSettingsStore\`. \`<collections>\` renders the current user's collections as a list; the
\`AddToCollection\` and \`DeleteCollection\` callables handle adding articles to one and removing one entirely.

<Callout title="Concept — basket">
  A basket is the backend's name for a collection: a named list of document ids, stored per user. \`Basket\` (from
  \`@sinequa/atomic-angular\`'s models) is \`{ name: string; ids?: string[] }\` — the type every component on this
  page reads and writes.
</Callout>

## Minimal example [#minimal-example]

<CodeSample id="collections-basic" title="The collections list">
  <Lang value="angular">
    \`\`\`ts title="sample.component.ts"
    import { Component } from "@angular/core";
    import { CollectionsComponent } from "@sinequa/atomic-angular";

    @Component({
      selector: "sample-component",
      imports: [CollectionsComponent],
      template: \`<collections />\`,
    })
    export class SampleComponent {}
    \`\`\`
  </Lang>
</CodeSample>

Clicking a collection syncs \`QueryParamsStore.basket\` and navigates to \`/search?b=<name>\` — the sync happens
**before** the navigation so a consuming app's own \`allowEmptySearch: false\` guard already sees the basket by
the time the destination page evaluates it (see [Pitfalls](#pitfalls)).
The same behavior is exported as \`injectApplyCollection()\`, which the
[collections manager](/atomic-angular/collections-and-labels/collections-manager#apply-a-collection-from-your-own-component) also uses. To manage
collections on a page (grid or list, create, delete, a detail view), use that component rather than this list.

## How it works [#how-it-works]

<Mermaid
  svg="<svg xmlns=&#x22;http://www.w3.org/2000/svg&#x22; viewBox=&#x22;0 0 558.5796666666668 600.5&#x22; width=&#x22;558.5796666666668&#x22; height=&#x22;600.5&#x22; style=&#x22;--bg:var(--color-fd-card);--fg:var(--color-fd-foreground);--line:var(--color-fd-muted-foreground);--accent:var(--color-fd-primary);--muted:var(--color-fd-muted-foreground);--surface:var(--color-fd-secondary);--border:color-mix(in oklab, var(--color-fd-muted-foreground) 70%, var(--color-fd-border))&#x22;>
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
<polyline class=&#x22;edge&#x22; data-from=&#x22;Collections&#x22; data-to=&#x22;Header&#x22; data-style=&#x22;solid&#x22; data-arrow-start=&#x22;false&#x22; data-arrow-end=&#x22;true&#x22; points=&#x22;149.36400000000003,198.10000000000002 149.36400000000003,455.6000000000001 79.363,455.6000000000001 79.363,467.6000000000001&#x22; fill=&#x22;none&#x22; stroke=&#x22;var(--_line)&#x22; stroke-width=&#x22;1&#x22; marker-end=&#x22;url(#arrowhead)&#x22; />
<polyline class=&#x22;edge&#x22; data-from=&#x22;Collections&#x22; data-to=&#x22;Panel&#x22; data-style=&#x22;solid&#x22; data-arrow-start=&#x22;false&#x22; data-arrow-end=&#x22;true&#x22; points=&#x22;163.72783333333336,161.2 163.72783333333336,149.2 121.06974999999998,149.2 121.06974999999998,80.9 157.34583333333333,80.9 157.34583333333333,44.900000000000006&#x22; fill=&#x22;none&#x22; stroke=&#x22;var(--_line)&#x22; stroke-width=&#x22;1&#x22; marker-end=&#x22;url(#arrowhead)&#x22; />
<polyline class=&#x22;edge&#x22; data-from=&#x22;Collections&#x22; data-to=&#x22;Footer&#x22; data-style=&#x22;solid&#x22; data-arrow-start=&#x22;false&#x22; data-arrow-end=&#x22;true&#x22; points=&#x22;178.0916666666667,198.10000000000002 178.0916666666667,387.30000000000007 160.726,387.30000000000007 160.726,552.5&#x22; fill=&#x22;none&#x22; stroke=&#x22;var(--_line)&#x22; stroke-width=&#x22;1&#x22; marker-end=&#x22;url(#arrowhead)&#x22; />
<polyline class=&#x22;edge&#x22; data-from=&#x22;Panel&#x22; data-to=&#x22;Collections&#x22; data-style=&#x22;solid&#x22; data-arrow-start=&#x22;false&#x22; data-arrow-end=&#x22;true&#x22; data-label=&#x22;itemClick(collection)&#x22; points=&#x22;181.91233333333332,44.900000000000006 181.91233333333332,80.9 183.56975,80.9 183.56975,149.2 206.81933333333333,149.2 206.81933333333333,161.2&#x22; fill=&#x22;none&#x22; stroke=&#x22;var(--_line)&#x22; stroke-width=&#x22;1&#x22; marker-end=&#x22;url(#arrowhead)&#x22; />
<polyline class=&#x22;edge&#x22; data-from=&#x22;Panel&#x22; data-to=&#x22;Collections&#x22; data-style=&#x22;solid&#x22; data-arrow-start=&#x22;false&#x22; data-arrow-end=&#x22;true&#x22; data-label=&#x22;delete({item, index})&#x22; points=&#x22;206.4788333333333,44.900000000000006 206.4788333333333,80.9 295.88375,80.9 295.88375,149.2 249.91083333333333,149.2 249.91083333333333,161.2&#x22; fill=&#x22;none&#x22; stroke=&#x22;var(--_line)&#x22; stroke-width=&#x22;1&#x22; marker-end=&#x22;url(#arrowhead)&#x22; />
<polyline class=&#x22;edge&#x22; data-from=&#x22;Footer&#x22; data-to=&#x22;Collections&#x22; data-style=&#x22;solid&#x22; data-arrow-start=&#x22;false&#x22; data-arrow-end=&#x22;true&#x22; data-label=&#x22;loadMore()&#x22; points=&#x22;206.81933333333333,552.5 206.81933333333333,540.5 204.77266666666665,540.5 204.77266666666665,387.30000000000007 206.81933333333333,387.30000000000007 206.81933333333333,198.10000000000002&#x22; fill=&#x22;none&#x22; stroke=&#x22;var(--_line)&#x22; stroke-width=&#x22;1&#x22; marker-end=&#x22;url(#arrowhead)&#x22; />
<polyline class=&#x22;edge&#x22; data-from=&#x22;Collections&#x22; data-to=&#x22;DeleteDialog&#x22; data-style=&#x22;solid&#x22; data-arrow-start=&#x22;false&#x22; data-arrow-end=&#x22;true&#x22; data-label=&#x22;DeleteCollection.call()&#x22; points=&#x22;235.547,198.10000000000002 235.547,234.10000000000002 302.6966666666666,234.10000000000002 302.6966666666666,302.40000000000003&#x22; fill=&#x22;none&#x22; stroke=&#x22;var(--_line)&#x22; stroke-width=&#x22;1&#x22; marker-end=&#x22;url(#arrowhead)&#x22; />
<polyline class=&#x22;edge&#x22; data-from=&#x22;Collections&#x22; data-to=&#x22;Router&#x22; data-style=&#x22;solid&#x22; data-arrow-start=&#x22;false&#x22; data-arrow-end=&#x22;true&#x22; data-label=&#x22;patch(basket) then navigate&#x22; points=&#x22;264.2746666666667,198.10000000000002 264.2746666666667,210.10000000000002 458.60266666666666,210.10000000000002 458.60266666666666,302.40000000000003&#x22; fill=&#x22;none&#x22; stroke=&#x22;var(--_line)&#x22; stroke-width=&#x22;1&#x22; marker-end=&#x22;url(#arrowhead)&#x22; />
<polyline class=&#x22;edge&#x22; data-from=&#x22;DeleteDialog&#x22; data-to=&#x22;UserSettingsStore&#x22; data-style=&#x22;solid&#x22; data-arrow-start=&#x22;false&#x22; data-arrow-end=&#x22;true&#x22; data-label=&#x22;deleteBasket(index)&#x22; points=&#x22;302.6966666666666,339.3 302.69666666666666,467.6000000000001&#x22; fill=&#x22;none&#x22; stroke=&#x22;var(--_line)&#x22; stroke-width=&#x22;1&#x22; marker-end=&#x22;url(#arrowhead)&#x22; />
<g class=&#x22;edge-label&#x22; data-from=&#x22;Panel&#x22; data-to=&#x22;Collections&#x22; data-label=&#x22;itemClick(collection)&#x22;>
  <rect x=&#x22;128.06975&#x22; y=&#x22;87.9&#x22; width=&#x22;110.31400000000002&#x22; height=&#x22;30.3&#x22; rx=&#x22;2&#x22; ry=&#x22;2&#x22; fill=&#x22;var(--bg)&#x22; stroke=&#x22;var(--_inner-stroke)&#x22; stroke-width=&#x22;1&#x22; />
  <text x=&#x22;183.22675&#x22; y=&#x22;103.05000000000001&#x22; text-anchor=&#x22;middle&#x22; font-size=&#x22;11&#x22; font-weight=&#x22;400&#x22; fill=&#x22;var(--_text-sec)&#x22; dy=&#x22;3.8499999999999996&#x22;>itemClick(collection)</text>
</g>
<g class=&#x22;edge-label&#x22; data-from=&#x22;Panel&#x22; data-to=&#x22;Collections&#x22; data-label=&#x22;delete({item, index})&#x22;>
  <rect x=&#x22;242.38375000000002&#x22; y=&#x22;87.9&#x22; width=&#x22;106.15600000000003&#x22; height=&#x22;30.3&#x22; rx=&#x22;2&#x22; ry=&#x22;2&#x22; fill=&#x22;var(--bg)&#x22; stroke=&#x22;var(--_inner-stroke)&#x22; stroke-width=&#x22;1&#x22; />
  <text x=&#x22;295.46175000000005&#x22; y=&#x22;103.05000000000001&#x22; text-anchor=&#x22;middle&#x22; font-size=&#x22;11&#x22; font-weight=&#x22;400&#x22; fill=&#x22;var(--_text-sec)&#x22; dy=&#x22;3.8499999999999996&#x22;>delete({item, index})</text>
</g>
<g class=&#x22;edge-label&#x22; data-from=&#x22;Footer&#x22; data-to=&#x22;Collections&#x22; data-label=&#x22;loadMore()&#x22;>
  <rect x=&#x22;169.77266666666662&#x22; y=&#x22;394.30000000000007&#x22; width=&#x22;69.328&#x22; height=&#x22;30.3&#x22; rx=&#x22;2&#x22; ry=&#x22;2&#x22; fill=&#x22;var(--bg)&#x22; stroke=&#x22;var(--_inner-stroke)&#x22; stroke-width=&#x22;1&#x22; />
  <text x=&#x22;204.43666666666664&#x22; y=&#x22;409.45000000000005&#x22; text-anchor=&#x22;middle&#x22; font-size=&#x22;11&#x22; font-weight=&#x22;400&#x22; fill=&#x22;var(--_text-sec)&#x22; dy=&#x22;3.8499999999999996&#x22;>loadMore()</text>
</g>
<g class=&#x22;edge-label&#x22; data-from=&#x22;Collections&#x22; data-to=&#x22;DeleteDialog&#x22; data-label=&#x22;DeleteCollection.call()&#x22;>
  <rect x=&#x22;243.19666666666666&#x22; y=&#x22;241.1&#x22; width=&#x22;118.63000000000001&#x22; height=&#x22;30.3&#x22; rx=&#x22;2&#x22; ry=&#x22;2&#x22; fill=&#x22;var(--bg)&#x22; stroke=&#x22;var(--_inner-stroke)&#x22; stroke-width=&#x22;1&#x22; />
  <text x=&#x22;302.51166666666666&#x22; y=&#x22;256.25&#x22; text-anchor=&#x22;middle&#x22; font-size=&#x22;11&#x22; font-weight=&#x22;400&#x22; fill=&#x22;var(--_text-sec)&#x22; dy=&#x22;3.8499999999999996&#x22;>DeleteCollection.call()</text>
</g>
<g class=&#x22;edge-label&#x22; data-from=&#x22;Collections&#x22; data-to=&#x22;Router&#x22; data-label=&#x22;patch(basket) then navigate&#x22;>
  <rect x=&#x22;385.60266666666666&#x22; y=&#x22;217.10000000000002&#x22; width=&#x22;145.95400000000004&#x22; height=&#x22;30.3&#x22; rx=&#x22;2&#x22; ry=&#x22;2&#x22; fill=&#x22;var(--bg)&#x22; stroke=&#x22;var(--_inner-stroke)&#x22; stroke-width=&#x22;1&#x22; />
  <text x=&#x22;458.5796666666667&#x22; y=&#x22;232.25000000000003&#x22; text-anchor=&#x22;middle&#x22; font-size=&#x22;11&#x22; font-weight=&#x22;400&#x22; fill=&#x22;var(--_text-sec)&#x22; dy=&#x22;3.8499999999999996&#x22;>patch(basket) then navigate</text>
</g>
<g class=&#x22;edge-label&#x22; data-from=&#x22;DeleteDialog&#x22; data-to=&#x22;UserSettingsStore&#x22; data-label=&#x22;deleteBasket(index)&#x22;>
  <rect x=&#x22;246.69666666666663&#x22; y=&#x22;394.30000000000007&#x22; width=&#x22;111.50200000000002&#x22; height=&#x22;30.3&#x22; rx=&#x22;2&#x22; ry=&#x22;2&#x22; fill=&#x22;var(--bg)&#x22; stroke=&#x22;var(--_inner-stroke)&#x22; stroke-width=&#x22;1&#x22; />
  <text x=&#x22;302.44766666666663&#x22; y=&#x22;409.45000000000005&#x22; text-anchor=&#x22;middle&#x22; font-size=&#x22;11&#x22; font-weight=&#x22;400&#x22; fill=&#x22;var(--_text-sec)&#x22; dy=&#x22;3.8499999999999996&#x22;>deleteBasket(index)</text>
</g>
<g class=&#x22;node&#x22; data-id=&#x22;Collections&#x22; data-label=&#x22;CollectionsComponent&#x22; data-shape=&#x22;rectangle&#x22;>
  <rect x=&#x22;120.63633333333337&#x22; y=&#x22;161.2&#x22; width=&#x22;172.36599999999996&#x22; height=&#x22;36.900000000000006&#x22; rx=&#x22;0&#x22; ry=&#x22;0&#x22; fill=&#x22;var(--_node-fill)&#x22; stroke=&#x22;var(--_node-stroke)&#x22; stroke-width=&#x22;0.75&#x22; />
  <text x=&#x22;206.81933333333336&#x22; y=&#x22;179.64999999999998&#x22; text-anchor=&#x22;middle&#x22; font-size=&#x22;13&#x22; font-weight=&#x22;500&#x22; fill=&#x22;var(--_text)&#x22; dy=&#x22;4.55&#x22;>CollectionsComponent</text>
</g>
<g class=&#x22;node&#x22; data-id=&#x22;Header&#x22; data-label=&#x22;ListPanelHeader&#x22; data-shape=&#x22;rectangle&#x22;>
  <rect x=&#x22;8&#x22; y=&#x22;467.6000000000001&#x22; width=&#x22;142.726&#x22; height=&#x22;36.900000000000006&#x22; rx=&#x22;0&#x22; ry=&#x22;0&#x22; fill=&#x22;var(--_node-fill)&#x22; stroke=&#x22;var(--_node-stroke)&#x22; stroke-width=&#x22;0.75&#x22; />
  <text x=&#x22;79.363&#x22; y=&#x22;486.05000000000007&#x22; text-anchor=&#x22;middle&#x22; font-size=&#x22;13&#x22; font-weight=&#x22;500&#x22; fill=&#x22;var(--_text)&#x22; dy=&#x22;4.55&#x22;>ListPanelHeader</text>
</g>
<g class=&#x22;node&#x22; data-id=&#x22;Panel&#x22; data-label=&#x22;ListPanel&#x22; data-shape=&#x22;rectangle&#x22;>
  <rect x=&#x22;132.77933333333334&#x22; y=&#x22;8&#x22; width=&#x22;98.266&#x22; height=&#x22;36.900000000000006&#x22; rx=&#x22;0&#x22; ry=&#x22;0&#x22; fill=&#x22;var(--_node-fill)&#x22; stroke=&#x22;var(--_node-stroke)&#x22; stroke-width=&#x22;0.75&#x22; />
  <text x=&#x22;181.91233333333335&#x22; y=&#x22;26.450000000000003&#x22; text-anchor=&#x22;middle&#x22; font-size=&#x22;13&#x22; font-weight=&#x22;500&#x22; fill=&#x22;var(--_text)&#x22; dy=&#x22;4.55&#x22;>ListPanel</text>
</g>
<g class=&#x22;node&#x22; data-id=&#x22;Footer&#x22; data-label=&#x22;ListPanelFooter&#x22; data-shape=&#x22;rectangle&#x22;>
  <rect x=&#x22;114.63266666666665&#x22; y=&#x22;552.5&#x22; width=&#x22;138.28000000000003&#x22; height=&#x22;36.900000000000006&#x22; rx=&#x22;0&#x22; ry=&#x22;0&#x22; fill=&#x22;var(--_node-fill)&#x22; stroke=&#x22;var(--_node-stroke)&#x22; stroke-width=&#x22;0.75&#x22; />
  <text x=&#x22;183.77266666666668&#x22; y=&#x22;570.95&#x22; text-anchor=&#x22;middle&#x22; font-size=&#x22;13&#x22; font-weight=&#x22;500&#x22; fill=&#x22;var(--_text)&#x22; dy=&#x22;4.55&#x22;>ListPanelFooter</text>
</g>
<g class=&#x22;node&#x22; data-id=&#x22;DeleteDialog&#x22; data-label=&#x22;DeleteCollectionDialog&#x22; data-shape=&#x22;rectangle&#x22;>
  <rect x=&#x22;215.77266666666665&#x22; y=&#x22;302.40000000000003&#x22; width=&#x22;173.84799999999998&#x22; height=&#x22;36.900000000000006&#x22; rx=&#x22;0&#x22; ry=&#x22;0&#x22; fill=&#x22;var(--_node-fill)&#x22; stroke=&#x22;var(--_node-stroke)&#x22; stroke-width=&#x22;0.75&#x22; />
  <text x=&#x22;302.69666666666666&#x22; y=&#x22;320.85&#x22; text-anchor=&#x22;middle&#x22; font-size=&#x22;13&#x22; font-weight=&#x22;500&#x22; fill=&#x22;var(--_text)&#x22; dy=&#x22;4.55&#x22;>DeleteCollectionDialog</text>
</g>
<g class=&#x22;node&#x22; data-id=&#x22;Router&#x22; data-label=&#x22;Router&#x22; data-shape=&#x22;rectangle&#x22;>
  <rect x=&#x22;417.6206666666667&#x22; y=&#x22;302.40000000000003&#x22; width=&#x22;81.964&#x22; height=&#x22;36.900000000000006&#x22; rx=&#x22;0&#x22; ry=&#x22;0&#x22; fill=&#x22;var(--_node-fill)&#x22; stroke=&#x22;var(--_node-stroke)&#x22; stroke-width=&#x22;0.75&#x22; />
  <text x=&#x22;458.60266666666666&#x22; y=&#x22;320.85&#x22; text-anchor=&#x22;middle&#x22; font-size=&#x22;13&#x22; font-weight=&#x22;500&#x22; fill=&#x22;var(--_text)&#x22; dy=&#x22;4.55&#x22;>Router</text>
</g>
<g class=&#x22;node&#x22; data-id=&#x22;UserSettingsStore&#x22; data-label=&#x22;UserSettingsStore&#x22; data-shape=&#x22;rectangle&#x22;>
  <rect x=&#x22;226.88766666666666&#x22; y=&#x22;467.6000000000001&#x22; width=&#x22;151.618&#x22; height=&#x22;36.900000000000006&#x22; rx=&#x22;0&#x22; ry=&#x22;0&#x22; fill=&#x22;var(--_node-fill)&#x22; stroke=&#x22;var(--_node-stroke)&#x22; stroke-width=&#x22;0.75&#x22; />
  <text x=&#x22;302.69666666666666&#x22; y=&#x22;486.05000000000007&#x22; text-anchor=&#x22;middle&#x22; font-size=&#x22;13&#x22; font-weight=&#x22;500&#x22; fill=&#x22;var(--_text)&#x22; dy=&#x22;4.55&#x22;>UserSettingsStore</text>
</g>
</svg>"
  chart="flowchart TD
    Collections[&#x22;CollectionsComponent&#x22;] --> Header[&#x22;ListPanelHeader&#x22;]
    Collections --> Panel[&#x22;ListPanel&#x22;]
    Collections --> Footer[&#x22;ListPanelFooter&#x22;]
    Panel -- &#x22;itemClick(collection)&#x22; --> Collections
    Panel -- &#x22;delete({item, index})&#x22; --> Collections
    Footer -- &#x22;loadMore()&#x22; --> Collections
    Collections -- &#x22;DeleteCollection.call()&#x22; --> DeleteDialog[&#x22;DeleteCollectionDialog&#x22;]
    Collections -- &#x22;patch(basket) then navigate&#x22; --> Router
    DeleteDialog -- &#x22;deleteBasket(index)&#x22; --> UserSettingsStore"
/>

\`CollectionsComponent\` itself never adds documents to a collection — that is a separate entry point, callable
from anywhere a set of articles is available (a result row, a multi-selection toolbar):

<CodeSample id="collections-add" title="Adding the current selection to a collection">
  <Lang value="angular">
    \`\`\`ts title="add-button.component.ts"
    import { Component, inject, Injector } from "@angular/core";
    import { AddToCollection } from "@sinequa/atomic-angular";
    import type { Article } from "@sinequa/atomic";

    @Component({
      selector: "add-button",
      template: \`<button (click)="add()">Add to collection…</button>\`,
    })
    export class AddButtonComponent {
      private readonly injector = inject(Injector);

      protected async add() {
        // Accepts one article or an array — a multi-selection passes the whole array at once.
        const article: Article = { id: "doc-1", title: "Q3 Report" } as Article;
        const event = await AddToCollection.call(article, { injector: this.injector });

        // "dialog-yes" (added) / "dialog-no" (removed, toggled off) / the raw close event otherwise.
        if (event === "dialog-yes" || event === "dialog-no") {
          console.log("Collections updated");
        }
      }
    }
    \`\`\`
  </Lang>
</CodeSample>

The dialog shows a checkbox per collection, checked (or indeterminate, for several articles) if the article is
already in it — ticking one toggles membership immediately, no separate "confirm" step; a "Create collection"
screen at the bottom lets the user start a brand-new one already containing the article(s).

## Keyboard [#keyboard]

Same list, same keys as [recent searches](/atomic-angular/bookmarks-and-searches/recent-searches#keyboard): \`↑\` / \`↓\` to move, \`Enter\` to open, \`Delete\` to remove
(\`Backspace\` too on a Mac). While the keyboard focus is in the list, the focused row and the footer say so — a
mouse click never shows it.

## Options [#options]

<TypeTable
  type="{
  options: {
    type: &#x22;CollectionsConfig&#x22;,
    description:
      &#x22;{ itemsPerPage?, showLoadMore?, routerLink? }. Overrides the COLLECTIONS_CONFIG-provided default (10 items, no load-more, /collections), merged over it.&#x22;,
  },
}"
/>

\`CollectionsComponent\` has no outputs — clicking a collection navigates directly via the router.

## Pitfalls [#pitfalls]

<Accordions>
  <Accordion title="Selecting a collection sometimes shows an empty result, even though the collection has documents">
    Confirm the destination search page's empty-search guard (\`allowEmptySearch: false\`) reads
    \`QueryParamsStore.basket\` rather than a component-local copy of the URL — \`CollectionsComponent.onClick()\`
    already patches the store (with \`syncUrl: false\`) before navigating, precisely so the guard sees the basket in
    time. A page that derives its own "is this search empty" check from something other than the store can still
    race the navigation.
  </Accordion>

  <Accordion title="A component reading QueryService.result() shows stale data right after selecting a collection">
    If the empty-search guard skips the query, make sure the component consuming \`QueryService.result()\` treats a
    skipped query the same as a genuinely empty result — a stale previous result left in the signal reads as "the
    collection has these documents", when in fact no query ran.
  </Accordion>
</Accordions>

## What's next [#whats-next]

<Cards>
  <Card title="Collections manager" href="/atomic-angular/collections-and-labels/collections-manager">
    A page to manage collections, with a detail view and an apply-to-filters action.
  </Card>

  <Card title="Labels" href="/atomic-angular/collections-and-labels/labels">
    Public and private labels on a document, with autosuggest and a bulk-edit dialog.
  </Card>
</Cards>
`,a={contents:[{heading:void 0,content:"A **collection** (the API calls it a *basket*) is a user-managed group of documents, persisted server-side\nthrough `UserSettingsStore`. `<collections>` renders the current user's collections as a list; the\n`AddToCollection` and `DeleteCollection` callables handle adding articles to one and removing one entirely."},{heading:void 0,content:"A basket is the backend's name for a collection: a named list of document ids, stored per user. `Basket` (from\n`@sinequa/atomic-angular`'s models) is `{ name: string; ids?: string[] }` — the type every component on this\npage reads and writes."},{heading:`minimal-example`,content:"Clicking a collection syncs `QueryParamsStore.basket` and navigates to `/search?b=<name>` — the sync happens\n**before** the navigation so a consuming app's own `allowEmptySearch: false` guard already sees the basket by\nthe time the destination page evaluates it (see Pitfalls).\nThe same behavior is exported as `injectApplyCollection()`, which the\ncollections manager also uses. To manage\ncollections on a page (grid or list, create, delete, a detail view), use that component rather than this list."},{heading:`how-it-works`,content:"`CollectionsComponent` itself never adds documents to a collection — that is a separate entry point, callable\nfrom anywhere a set of articles is available (a result row, a multi-selection toolbar):"},{heading:`how-it-works`,content:`The dialog shows a checkbox per collection, checked (or indeterminate, for several articles) if the article is
already in it — ticking one toggles membership immediately, no separate "confirm" step; a "Create collection"
screen at the bottom lets the user start a brand-new one already containing the article(s).`},{heading:`keyboard`,content:"Same list, same keys as recent searches: `↑` / `↓` to move, `Enter` to open, `Delete` to remove\n(`Backspace` too on a Mac). While the keyboard focus is in the list, the focused row and the footer say so — a\nmouse click never shows it."},{heading:`options`,content:`<TypeTable
  type="{
  options: {
    type: &#x22;CollectionsConfig&#x22;,
    description:
      &#x22;{ itemsPerPage?, showLoadMore?, routerLink? }. Overrides the COLLECTIONS_CONFIG-provided default (10 items, no load-more, /collections), merged over it.&#x22;,
  },
}"
/>`},{heading:`options`,content:"`CollectionsComponent` has no outputs — clicking a collection navigates directly via the router."},{heading:`pitfalls`,content:'Confirm the destination search page\'s empty-search guard (`allowEmptySearch: false`) reads\n`QueryParamsStore.basket` rather than a component-local copy of the URL — `CollectionsComponent.onClick()`\nalready patches the store (with `syncUrl: false`) before navigating, precisely so the guard sees the basket in\ntime. A page that derives its own "is this search empty" check from something other than the store can still\nrace the navigation.'},{heading:`pitfalls`,content:`If the empty-search guard skips the query, make sure the component consuming \`QueryService.result()\` treats a
skipped query the same as a genuinely empty result — a stale previous result left in the signal reads as "the
collection has these documents", when in fact no query ran.`},{heading:`whats-next`,content:`A page to manage collections, with a detail view and an apply-to-filters action.`},{heading:`whats-next`,content:`Public and private labels on a document, with autosuggest and a bulk-edit dialog.`}],headings:[{id:`minimal-example`,content:`Minimal example`},{id:`how-it-works`,content:`How it works`},{id:`keyboard`,content:`Keyboard`},{id:`options`,content:`Options`},{id:`pitfalls`,content:`Pitfalls`},{id:`whats-next`,content:`What's next`}]},o=[{depth:2,url:`#minimal-example`,title:(0,n.jsx)(n.Fragment,{children:`Minimal example`})},{depth:2,url:`#how-it-works`,title:(0,n.jsx)(n.Fragment,{children:`How it works`})},{depth:2,url:`#keyboard`,title:(0,n.jsx)(n.Fragment,{children:`Keyboard`})},{depth:2,url:`#options`,title:(0,n.jsx)(n.Fragment,{children:`Options`})},{depth:2,url:`#pitfalls`,title:(0,n.jsx)(n.Fragment,{children:`Pitfalls`})},{depth:2,url:`#whats-next`,title:(0,n.jsx)(n.Fragment,{children:`What's next`})}];function s(e){let t={a:`a`,code:`code`,em:`em`,h2:`h2`,p:`p`,pre:`pre`,span:`span`,strong:`strong`,...e.components},{Accordion:r,Accordions:i,Callout:a,Card:o,Cards:s,CodeSample:c,Lang:u,Mermaid:d,TypeTable:f}=t;return r||l(`Accordion`,!0),i||l(`Accordions`,!0),a||l(`Callout`,!0),o||l(`Card`,!0),s||l(`Cards`,!0),c||l(`CodeSample`,!0),u||l(`Lang`,!0),d||l(`Mermaid`,!0),f||l(`TypeTable`,!0),(0,n.jsxs)(n.Fragment,{children:[(0,n.jsxs)(t.p,{children:[`A `,(0,n.jsx)(t.strong,{children:`collection`}),` (the API calls it a `,(0,n.jsx)(t.em,{children:`basket`}),`) is a user-managed group of documents, persisted server-side
through `,(0,n.jsx)(t.code,{children:`UserSettingsStore`}),`. `,(0,n.jsx)(t.code,{children:`<collections>`}),` renders the current user's collections as a list; the
`,(0,n.jsx)(t.code,{children:`AddToCollection`}),` and `,(0,n.jsx)(t.code,{children:`DeleteCollection`}),` callables handle adding articles to one and removing one entirely.`]}),`
`,(0,n.jsx)(a,{title:`Concept — basket`,children:(0,n.jsxs)(t.p,{children:[`A basket is the backend's name for a collection: a named list of document ids, stored per user. `,(0,n.jsx)(t.code,{children:`Basket`}),` (from
`,(0,n.jsx)(t.code,{children:`@sinequa/atomic-angular`}),`'s models) is `,(0,n.jsx)(t.code,{children:`{ name: string; ids?: string[] }`}),` — the type every component on this
page reads and writes.`]})}),`
`,(0,n.jsx)(t.h2,{id:`minimal-example`,children:`Minimal example`}),`
`,(0,n.jsx)(c,{id:`collections-basic`,title:`The collections list`,children:(0,n.jsx)(u,{value:`angular`,children:(0,n.jsx)(n.Fragment,{children:(0,n.jsx)(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-light":`#24292e`,"--shiki-dark":`#e1e4e8`,"--shiki-light-bg":`#fff`,"--shiki-dark-bg":`#24292e`},tabIndex:`0`,title:`sample.component.ts`,icon:`<svg viewBox="0 0 24 24"><path d="M1.125 0C.502 0 0 .502 0 1.125v21.75C0 23.498.502 24 1.125 24h21.75c.623 0 1.125-.502 1.125-1.125V1.125C24 .502 23.498 0 22.875 0zm17.363 9.75c.612 0 1.154.037 1.627.111a6.38 6.38 0 0 1 1.306.34v2.458a3.95 3.95 0 0 0-.643-.361 5.093 5.093 0 0 0-.717-.26 5.453 5.453 0 0 0-1.426-.2c-.3 0-.573.028-.819.086a2.1 2.1 0 0 0-.623.242c-.17.104-.3.229-.393.374a.888.888 0 0 0-.14.49c0 .196.053.373.156.529.104.156.252.304.443.444s.423.276.696.41c.273.135.582.274.926.416.47.197.892.407 1.266.628.374.222.695.473.963.753.268.279.472.598.614.957.142.359.214.776.214 1.253 0 .657-.125 1.21-.373 1.656a3.033 3.033 0 0 1-1.012 1.085 4.38 4.38 0 0 1-1.487.596c-.566.12-1.163.18-1.79.18a9.916 9.916 0 0 1-1.84-.164 5.544 5.544 0 0 1-1.512-.493v-2.63a5.033 5.033 0 0 0 3.237 1.2c.333 0 .624-.03.872-.09.249-.06.456-.144.623-.25.166-.108.29-.234.373-.38a1.023 1.023 0 0 0-.074-1.089 2.12 2.12 0 0 0-.537-.5 5.597 5.597 0 0 0-.807-.444 27.72 27.72 0 0 0-1.007-.436c-.918-.383-1.602-.852-2.053-1.405-.45-.553-.676-1.222-.676-2.005 0-.614.123-1.141.369-1.582.246-.441.58-.804 1.004-1.089a4.494 4.494 0 0 1 1.47-.629 7.536 7.536 0 0 1 1.77-.201zm-15.113.188h9.563v2.166H9.506v9.646H6.789v-9.646H3.375z" fill="currentColor" /></svg>`,children:(0,n.jsxs)(t.code,{children:[(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`import`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` { Component } `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`from`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:` "@angular/core"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`;`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`import`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` { CollectionsComponent } `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`from`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:` "@sinequa/atomic-angular"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`;`})]}),`
`,(0,n.jsx)(t.span,{className:`line`}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`@`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:`Component`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`({`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`  selector: `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`"sample-component"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`,`})]}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`  imports: [CollectionsComponent],`})}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`  template: `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:"`<collections />`"}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`,`})]}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`})`})}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`export`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:` class`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:` SampleComponent`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` {}`})]})]})})})})}),`
`,(0,n.jsxs)(t.p,{children:[`Clicking a collection syncs `,(0,n.jsx)(t.code,{children:`QueryParamsStore.basket`}),` and navigates to `,(0,n.jsx)(t.code,{children:`/search?b=<name>`}),` — the sync happens
`,(0,n.jsx)(t.strong,{children:`before`}),` the navigation so a consuming app's own `,(0,n.jsx)(t.code,{children:`allowEmptySearch: false`}),` guard already sees the basket by
the time the destination page evaluates it (see `,(0,n.jsx)(t.a,{href:`#pitfalls`,children:`Pitfalls`}),`).
The same behavior is exported as `,(0,n.jsx)(t.code,{children:`injectApplyCollection()`}),`, which the
`,(0,n.jsx)(t.a,{href:`/atomic-angular/collections-and-labels/collections-manager#apply-a-collection-from-your-own-component`,children:`collections manager`}),` also uses. To manage
collections on a page (grid or list, create, delete, a detail view), use that component rather than this list.`]}),`
`,(0,n.jsx)(t.h2,{id:`how-it-works`,children:`How it works`}),`
`,(0,n.jsx)(d,{svg:`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 558.5796666666668 600.5" width="558.5796666666668" height="600.5" style="--bg:var(--color-fd-card);--fg:var(--color-fd-foreground);--line:var(--color-fd-muted-foreground);--accent:var(--color-fd-primary);--muted:var(--color-fd-muted-foreground);--surface:var(--color-fd-secondary);--border:color-mix(in oklab, var(--color-fd-muted-foreground) 70%, var(--color-fd-border))">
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
<polyline class="edge" data-from="Collections" data-to="Header" data-style="solid" data-arrow-start="false" data-arrow-end="true" points="149.36400000000003,198.10000000000002 149.36400000000003,455.6000000000001 79.363,455.6000000000001 79.363,467.6000000000001" fill="none" stroke="var(--_line)" stroke-width="1" marker-end="url(#arrowhead)" />
<polyline class="edge" data-from="Collections" data-to="Panel" data-style="solid" data-arrow-start="false" data-arrow-end="true" points="163.72783333333336,161.2 163.72783333333336,149.2 121.06974999999998,149.2 121.06974999999998,80.9 157.34583333333333,80.9 157.34583333333333,44.900000000000006" fill="none" stroke="var(--_line)" stroke-width="1" marker-end="url(#arrowhead)" />
<polyline class="edge" data-from="Collections" data-to="Footer" data-style="solid" data-arrow-start="false" data-arrow-end="true" points="178.0916666666667,198.10000000000002 178.0916666666667,387.30000000000007 160.726,387.30000000000007 160.726,552.5" fill="none" stroke="var(--_line)" stroke-width="1" marker-end="url(#arrowhead)" />
<polyline class="edge" data-from="Panel" data-to="Collections" data-style="solid" data-arrow-start="false" data-arrow-end="true" data-label="itemClick(collection)" points="181.91233333333332,44.900000000000006 181.91233333333332,80.9 183.56975,80.9 183.56975,149.2 206.81933333333333,149.2 206.81933333333333,161.2" fill="none" stroke="var(--_line)" stroke-width="1" marker-end="url(#arrowhead)" />
<polyline class="edge" data-from="Panel" data-to="Collections" data-style="solid" data-arrow-start="false" data-arrow-end="true" data-label="delete({item, index})" points="206.4788333333333,44.900000000000006 206.4788333333333,80.9 295.88375,80.9 295.88375,149.2 249.91083333333333,149.2 249.91083333333333,161.2" fill="none" stroke="var(--_line)" stroke-width="1" marker-end="url(#arrowhead)" />
<polyline class="edge" data-from="Footer" data-to="Collections" data-style="solid" data-arrow-start="false" data-arrow-end="true" data-label="loadMore()" points="206.81933333333333,552.5 206.81933333333333,540.5 204.77266666666665,540.5 204.77266666666665,387.30000000000007 206.81933333333333,387.30000000000007 206.81933333333333,198.10000000000002" fill="none" stroke="var(--_line)" stroke-width="1" marker-end="url(#arrowhead)" />
<polyline class="edge" data-from="Collections" data-to="DeleteDialog" data-style="solid" data-arrow-start="false" data-arrow-end="true" data-label="DeleteCollection.call()" points="235.547,198.10000000000002 235.547,234.10000000000002 302.6966666666666,234.10000000000002 302.6966666666666,302.40000000000003" fill="none" stroke="var(--_line)" stroke-width="1" marker-end="url(#arrowhead)" />
<polyline class="edge" data-from="Collections" data-to="Router" data-style="solid" data-arrow-start="false" data-arrow-end="true" data-label="patch(basket) then navigate" points="264.2746666666667,198.10000000000002 264.2746666666667,210.10000000000002 458.60266666666666,210.10000000000002 458.60266666666666,302.40000000000003" fill="none" stroke="var(--_line)" stroke-width="1" marker-end="url(#arrowhead)" />
<polyline class="edge" data-from="DeleteDialog" data-to="UserSettingsStore" data-style="solid" data-arrow-start="false" data-arrow-end="true" data-label="deleteBasket(index)" points="302.6966666666666,339.3 302.69666666666666,467.6000000000001" fill="none" stroke="var(--_line)" stroke-width="1" marker-end="url(#arrowhead)" />
<g class="edge-label" data-from="Panel" data-to="Collections" data-label="itemClick(collection)">
  <rect x="128.06975" y="87.9" width="110.31400000000002" height="30.3" rx="2" ry="2" fill="var(--bg)" stroke="var(--_inner-stroke)" stroke-width="1" />
  <text x="183.22675" y="103.05000000000001" text-anchor="middle" font-size="11" font-weight="400" fill="var(--_text-sec)" dy="3.8499999999999996">itemClick(collection)</text>
</g>
<g class="edge-label" data-from="Panel" data-to="Collections" data-label="delete({item, index})">
  <rect x="242.38375000000002" y="87.9" width="106.15600000000003" height="30.3" rx="2" ry="2" fill="var(--bg)" stroke="var(--_inner-stroke)" stroke-width="1" />
  <text x="295.46175000000005" y="103.05000000000001" text-anchor="middle" font-size="11" font-weight="400" fill="var(--_text-sec)" dy="3.8499999999999996">delete({item, index})</text>
</g>
<g class="edge-label" data-from="Footer" data-to="Collections" data-label="loadMore()">
  <rect x="169.77266666666662" y="394.30000000000007" width="69.328" height="30.3" rx="2" ry="2" fill="var(--bg)" stroke="var(--_inner-stroke)" stroke-width="1" />
  <text x="204.43666666666664" y="409.45000000000005" text-anchor="middle" font-size="11" font-weight="400" fill="var(--_text-sec)" dy="3.8499999999999996">loadMore()</text>
</g>
<g class="edge-label" data-from="Collections" data-to="DeleteDialog" data-label="DeleteCollection.call()">
  <rect x="243.19666666666666" y="241.1" width="118.63000000000001" height="30.3" rx="2" ry="2" fill="var(--bg)" stroke="var(--_inner-stroke)" stroke-width="1" />
  <text x="302.51166666666666" y="256.25" text-anchor="middle" font-size="11" font-weight="400" fill="var(--_text-sec)" dy="3.8499999999999996">DeleteCollection.call()</text>
</g>
<g class="edge-label" data-from="Collections" data-to="Router" data-label="patch(basket) then navigate">
  <rect x="385.60266666666666" y="217.10000000000002" width="145.95400000000004" height="30.3" rx="2" ry="2" fill="var(--bg)" stroke="var(--_inner-stroke)" stroke-width="1" />
  <text x="458.5796666666667" y="232.25000000000003" text-anchor="middle" font-size="11" font-weight="400" fill="var(--_text-sec)" dy="3.8499999999999996">patch(basket) then navigate</text>
</g>
<g class="edge-label" data-from="DeleteDialog" data-to="UserSettingsStore" data-label="deleteBasket(index)">
  <rect x="246.69666666666663" y="394.30000000000007" width="111.50200000000002" height="30.3" rx="2" ry="2" fill="var(--bg)" stroke="var(--_inner-stroke)" stroke-width="1" />
  <text x="302.44766666666663" y="409.45000000000005" text-anchor="middle" font-size="11" font-weight="400" fill="var(--_text-sec)" dy="3.8499999999999996">deleteBasket(index)</text>
</g>
<g class="node" data-id="Collections" data-label="CollectionsComponent" data-shape="rectangle">
  <rect x="120.63633333333337" y="161.2" width="172.36599999999996" height="36.900000000000006" rx="0" ry="0" fill="var(--_node-fill)" stroke="var(--_node-stroke)" stroke-width="0.75" />
  <text x="206.81933333333336" y="179.64999999999998" text-anchor="middle" font-size="13" font-weight="500" fill="var(--_text)" dy="4.55">CollectionsComponent</text>
</g>
<g class="node" data-id="Header" data-label="ListPanelHeader" data-shape="rectangle">
  <rect x="8" y="467.6000000000001" width="142.726" height="36.900000000000006" rx="0" ry="0" fill="var(--_node-fill)" stroke="var(--_node-stroke)" stroke-width="0.75" />
  <text x="79.363" y="486.05000000000007" text-anchor="middle" font-size="13" font-weight="500" fill="var(--_text)" dy="4.55">ListPanelHeader</text>
</g>
<g class="node" data-id="Panel" data-label="ListPanel" data-shape="rectangle">
  <rect x="132.77933333333334" y="8" width="98.266" height="36.900000000000006" rx="0" ry="0" fill="var(--_node-fill)" stroke="var(--_node-stroke)" stroke-width="0.75" />
  <text x="181.91233333333335" y="26.450000000000003" text-anchor="middle" font-size="13" font-weight="500" fill="var(--_text)" dy="4.55">ListPanel</text>
</g>
<g class="node" data-id="Footer" data-label="ListPanelFooter" data-shape="rectangle">
  <rect x="114.63266666666665" y="552.5" width="138.28000000000003" height="36.900000000000006" rx="0" ry="0" fill="var(--_node-fill)" stroke="var(--_node-stroke)" stroke-width="0.75" />
  <text x="183.77266666666668" y="570.95" text-anchor="middle" font-size="13" font-weight="500" fill="var(--_text)" dy="4.55">ListPanelFooter</text>
</g>
<g class="node" data-id="DeleteDialog" data-label="DeleteCollectionDialog" data-shape="rectangle">
  <rect x="215.77266666666665" y="302.40000000000003" width="173.84799999999998" height="36.900000000000006" rx="0" ry="0" fill="var(--_node-fill)" stroke="var(--_node-stroke)" stroke-width="0.75" />
  <text x="302.69666666666666" y="320.85" text-anchor="middle" font-size="13" font-weight="500" fill="var(--_text)" dy="4.55">DeleteCollectionDialog</text>
</g>
<g class="node" data-id="Router" data-label="Router" data-shape="rectangle">
  <rect x="417.6206666666667" y="302.40000000000003" width="81.964" height="36.900000000000006" rx="0" ry="0" fill="var(--_node-fill)" stroke="var(--_node-stroke)" stroke-width="0.75" />
  <text x="458.60266666666666" y="320.85" text-anchor="middle" font-size="13" font-weight="500" fill="var(--_text)" dy="4.55">Router</text>
</g>
<g class="node" data-id="UserSettingsStore" data-label="UserSettingsStore" data-shape="rectangle">
  <rect x="226.88766666666666" y="467.6000000000001" width="151.618" height="36.900000000000006" rx="0" ry="0" fill="var(--_node-fill)" stroke="var(--_node-stroke)" stroke-width="0.75" />
  <text x="302.69666666666666" y="486.05000000000007" text-anchor="middle" font-size="13" font-weight="500" fill="var(--_text)" dy="4.55">UserSettingsStore</text>
</g>
</svg>`,chart:`flowchart TD
    Collections["CollectionsComponent"] --> Header["ListPanelHeader"]
    Collections --> Panel["ListPanel"]
    Collections --> Footer["ListPanelFooter"]
    Panel -- "itemClick(collection)" --> Collections
    Panel -- "delete({item, index})" --> Collections
    Footer -- "loadMore()" --> Collections
    Collections -- "DeleteCollection.call()" --> DeleteDialog["DeleteCollectionDialog"]
    Collections -- "patch(basket) then navigate" --> Router
    DeleteDialog -- "deleteBasket(index)" --> UserSettingsStore`}),`
`,(0,n.jsxs)(t.p,{children:[(0,n.jsx)(t.code,{children:`CollectionsComponent`}),` itself never adds documents to a collection — that is a separate entry point, callable
from anywhere a set of articles is available (a result row, a multi-selection toolbar):`]}),`
`,(0,n.jsx)(c,{id:`collections-add`,title:`Adding the current selection to a collection`,children:(0,n.jsx)(u,{value:`angular`,children:(0,n.jsx)(n.Fragment,{children:(0,n.jsx)(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-light":`#24292e`,"--shiki-dark":`#e1e4e8`,"--shiki-light-bg":`#fff`,"--shiki-dark-bg":`#24292e`},tabIndex:`0`,title:`add-button.component.ts`,icon:`<svg viewBox="0 0 24 24"><path d="M1.125 0C.502 0 0 .502 0 1.125v21.75C0 23.498.502 24 1.125 24h21.75c.623 0 1.125-.502 1.125-1.125V1.125C24 .502 23.498 0 22.875 0zm17.363 9.75c.612 0 1.154.037 1.627.111a6.38 6.38 0 0 1 1.306.34v2.458a3.95 3.95 0 0 0-.643-.361 5.093 5.093 0 0 0-.717-.26 5.453 5.453 0 0 0-1.426-.2c-.3 0-.573.028-.819.086a2.1 2.1 0 0 0-.623.242c-.17.104-.3.229-.393.374a.888.888 0 0 0-.14.49c0 .196.053.373.156.529.104.156.252.304.443.444s.423.276.696.41c.273.135.582.274.926.416.47.197.892.407 1.266.628.374.222.695.473.963.753.268.279.472.598.614.957.142.359.214.776.214 1.253 0 .657-.125 1.21-.373 1.656a3.033 3.033 0 0 1-1.012 1.085 4.38 4.38 0 0 1-1.487.596c-.566.12-1.163.18-1.79.18a9.916 9.916 0 0 1-1.84-.164 5.544 5.544 0 0 1-1.512-.493v-2.63a5.033 5.033 0 0 0 3.237 1.2c.333 0 .624-.03.872-.09.249-.06.456-.144.623-.25.166-.108.29-.234.373-.38a1.023 1.023 0 0 0-.074-1.089 2.12 2.12 0 0 0-.537-.5 5.597 5.597 0 0 0-.807-.444 27.72 27.72 0 0 0-1.007-.436c-.918-.383-1.602-.852-2.053-1.405-.45-.553-.676-1.222-.676-2.005 0-.614.123-1.141.369-1.582.246-.441.58-.804 1.004-1.089a4.494 4.494 0 0 1 1.47-.629 7.536 7.536 0 0 1 1.77-.201zm-15.113.188h9.563v2.166H9.506v9.646H6.789v-9.646H3.375z" fill="currentColor" /></svg>`,children:(0,n.jsxs)(t.code,{children:[(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`import`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` { Component, inject, Injector } `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`from`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:` "@angular/core"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`;`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`import`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` { AddToCollection } `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`from`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:` "@sinequa/atomic-angular"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`;`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`import`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:` type`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` { Article } `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`from`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:` "@sinequa/atomic"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`;`})]}),`
`,(0,n.jsx)(t.span,{className:`line`}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`@`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:`Component`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`({`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`  selector: `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`"add-button"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`,`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`  template: `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:'`<button (click)="add()">Add to collection…</button>`'}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`,`})]}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`})`})}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`export`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:` class`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:` AddButtonComponent`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` {`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`  private`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:` readonly`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#E36209`,"--shiki-dark":`#FFAB70`},children:` injector`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:` =`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:` inject`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`(Injector);`})]}),`
`,(0,n.jsx)(t.span,{className:`line`}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`  protected`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:` async`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:` add`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`() {`})]}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#6A737D`,"--shiki-dark":`#6A737D`},children:`    // Accepts one article or an array — a multi-selection passes the whole array at once.`})}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`    const`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#005CC5`,"--shiki-dark":`#79B8FF`},children:` article`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`:`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:` Article`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:` =`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` { id: `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`"doc-1"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`, title: `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`"Q3 Report"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` } `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`as`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:` Article`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`;`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`    const`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#005CC5`,"--shiki-dark":`#79B8FF`},children:` event`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:` =`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:` await`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` AddToCollection.`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:`call`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`(article, { injector: `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#005CC5`,"--shiki-dark":`#79B8FF`},children:`this`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`.injector });`})]}),`
`,(0,n.jsx)(t.span,{className:`line`}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#6A737D`,"--shiki-dark":`#6A737D`},children:`    // "dialog-yes" (added) / "dialog-no" (removed, toggled off) / the raw close event otherwise.`})}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`    if`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` (event `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`===`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:` "dialog-yes"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:` ||`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` event `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`===`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:` "dialog-no"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`) {`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`      console.`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:`log`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`(`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`"Collections updated"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`);`})]}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`    }`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`  }`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`}`})})]})})})})}),`
`,(0,n.jsx)(t.p,{children:`The dialog shows a checkbox per collection, checked (or indeterminate, for several articles) if the article is
already in it — ticking one toggles membership immediately, no separate "confirm" step; a "Create collection"
screen at the bottom lets the user start a brand-new one already containing the article(s).`}),`
`,(0,n.jsx)(t.h2,{id:`keyboard`,children:`Keyboard`}),`
`,(0,n.jsxs)(t.p,{children:[`Same list, same keys as `,(0,n.jsx)(t.a,{href:`/atomic-angular/bookmarks-and-searches/recent-searches#keyboard`,children:`recent searches`}),`: `,(0,n.jsx)(t.code,{children:`↑`}),` / `,(0,n.jsx)(t.code,{children:`↓`}),` to move, `,(0,n.jsx)(t.code,{children:`Enter`}),` to open, `,(0,n.jsx)(t.code,{children:`Delete`}),` to remove
(`,(0,n.jsx)(t.code,{children:`Backspace`}),` too on a Mac). While the keyboard focus is in the list, the focused row and the footer say so — a
mouse click never shows it.`]}),`
`,(0,n.jsx)(t.h2,{id:`options`,children:`Options`}),`
`,(0,n.jsx)(f,{type:{options:{type:`CollectionsConfig`,description:`{ itemsPerPage?, showLoadMore?, routerLink? }. Overrides the COLLECTIONS_CONFIG-provided default (10 items, no load-more, /collections), merged over it.`}}}),`
`,(0,n.jsxs)(t.p,{children:[(0,n.jsx)(t.code,{children:`CollectionsComponent`}),` has no outputs — clicking a collection navigates directly via the router.`]}),`
`,(0,n.jsx)(t.h2,{id:`pitfalls`,children:`Pitfalls`}),`
`,(0,n.jsxs)(i,{children:[(0,n.jsx)(r,{title:`Selecting a collection sometimes shows an empty result, even though the collection has documents`,children:(0,n.jsxs)(t.p,{children:[`Confirm the destination search page's empty-search guard (`,(0,n.jsx)(t.code,{children:`allowEmptySearch: false`}),`) reads
`,(0,n.jsx)(t.code,{children:`QueryParamsStore.basket`}),` rather than a component-local copy of the URL — `,(0,n.jsx)(t.code,{children:`CollectionsComponent.onClick()`}),`
already patches the store (with `,(0,n.jsx)(t.code,{children:`syncUrl: false`}),`) before navigating, precisely so the guard sees the basket in
time. A page that derives its own "is this search empty" check from something other than the store can still
race the navigation.`]})}),(0,n.jsx)(r,{title:`A component reading QueryService.result() shows stale data right after selecting a collection`,children:(0,n.jsxs)(t.p,{children:[`If the empty-search guard skips the query, make sure the component consuming `,(0,n.jsx)(t.code,{children:`QueryService.result()`}),` treats a
skipped query the same as a genuinely empty result — a stale previous result left in the signal reads as "the
collection has these documents", when in fact no query ran.`]})})]}),`
`,(0,n.jsx)(t.h2,{id:`whats-next`,children:`What's next`}),`
`,(0,n.jsxs)(s,{children:[(0,n.jsx)(o,{title:`Collections manager`,href:`/atomic-angular/collections-and-labels/collections-manager`,children:(0,n.jsx)(t.p,{children:`A page to manage collections, with a detail view and an apply-to-filters action.`})}),(0,n.jsx)(o,{title:`Labels`,href:`/atomic-angular/collections-and-labels/labels`,children:(0,n.jsx)(t.p,{children:`Public and private labels on a document, with autosuggest and a bulk-edit dialog.`})})]})]})}function c(e={}){let{wrapper:t}=e.components||{};return t?(0,n.jsx)(t,{...e,children:(0,n.jsx)(s,{...e})}):s(e)}function l(e,t){throw Error(`Expected `+(t?`component`:`object`)+" `"+e+"` to be defined: you likely forgot to import, pass, or provide it.")}export{i as _markdown,c as default,r as frontmatter,a as structuredData,o as toc};