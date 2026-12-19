import{r as e}from"./rolldown-runtime-XKyaHtl9.js";import{t}from"./jsx-runtime-LKYXHABd.js";var n=e(t()),r={title:`History panel`,description:`A side panel listing the user's recent searches, with a switch to show only the ones marked as favorite.`,icon:`RotateCcwClock`},i=`

\`<history-panel>\` is the user's search history as a panel beside the application's sidebar: the recent searches
grouped by day, a **All / Favorites** switch, a star to mark a search as favorite and a button to delete one. It
reads and writes \`UserSettingsStore\` itself and re-runs a search through the router, so the only thing to wire is
whether it is open.

## Minimal example [#minimal-example]

<CodeSample id="history-panel-basic" title="A history panel next to a sidebar">
  <Lang value="angular">
    \`\`\`ts title="sample.component.ts"
    import { Component, signal } from "@angular/core";
    import { HistoryPanelComponent } from "@sinequa/atomic-angular";

    @Component({
      selector: "sample-component",
      imports: [HistoryPanelComponent],
      template: \`
        <div class="flex h-svh">
          <nav><button type="button" (click)="open.set(!open())" [attr.aria-expanded]="open()">History</button></nav>
          <history-panel [(open)]="open" />
          <main class="flex-1">…</main>
        </div>
      \`,
    })
    export class SampleComponent {
      readonly open = signal(false);
    }
    \`\`\`
  </Lang>
</CodeSample>

## How it works [#how-it-works]

<Mermaid
  svg="<svg xmlns=&#x22;http://www.w3.org/2000/svg&#x22; viewBox=&#x22;0 0 837.3329999999999 359.3&#x22; width=&#x22;837.3329999999999&#x22; height=&#x22;359.3&#x22; style=&#x22;--bg:var(--color-fd-card);--fg:var(--color-fd-foreground);--line:var(--color-fd-muted-foreground);--accent:var(--color-fd-primary);--muted:var(--color-fd-muted-foreground);--surface:var(--color-fd-secondary);--border:color-mix(in oklab, var(--color-fd-muted-foreground) 70%, var(--color-fd-border))&#x22;>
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
<polyline class=&#x22;edge&#x22; data-from=&#x22;Store&#x22; data-to=&#x22;Panel&#x22; data-style=&#x22;solid&#x22; data-arrow-start=&#x22;false&#x22; data-arrow-end=&#x22;true&#x22; data-label=&#x22;recentSearches(), favoriteSearches()&#x22; points=&#x22;410.88599999999985,44.900000000000006 410.8859999999999,161.2&#x22; fill=&#x22;none&#x22; stroke=&#x22;var(--_line)&#x22; stroke-width=&#x22;1&#x22; marker-end=&#x22;url(#arrowhead)&#x22; />
<polyline class=&#x22;edge&#x22; data-from=&#x22;Panel&#x22; data-to=&#x22;Nav&#x22; data-style=&#x22;solid&#x22; data-arrow-start=&#x22;false&#x22; data-arrow-end=&#x22;true&#x22; data-label=&#x22;click on a search&#x22; points=&#x22;364.8304999999999,198.10000000000002 364.8304999999999,210.10000000000002 150.49899999999997,210.10000000000002 150.49899999999997,302.40000000000003&#x22; fill=&#x22;none&#x22; stroke=&#x22;var(--_line)&#x22; stroke-width=&#x22;1&#x22; marker-end=&#x22;url(#arrowhead)&#x22; />
<polyline class=&#x22;edge&#x22; data-from=&#x22;Panel&#x22; data-to=&#x22;Fav&#x22; data-style=&#x22;solid&#x22; data-arrow-start=&#x22;false&#x22; data-arrow-end=&#x22;true&#x22; data-label=&#x22;star&#x22; points=&#x22;410.8859999999999,198.10000000000002 410.8859999999999,302.40000000000003&#x22; fill=&#x22;none&#x22; stroke=&#x22;var(--_line)&#x22; stroke-width=&#x22;1&#x22; marker-end=&#x22;url(#arrowhead)&#x22; />
<polyline class=&#x22;edge&#x22; data-from=&#x22;Panel&#x22; data-to=&#x22;Del&#x22; data-style=&#x22;solid&#x22; data-arrow-start=&#x22;false&#x22; data-arrow-end=&#x22;true&#x22; data-label=&#x22;cross&#x22; points=&#x22;456.9414999999999,198.10000000000002 456.9414999999999,210.10000000000002 679.0534999999999,210.10000000000002 679.0534999999999,302.40000000000003&#x22; fill=&#x22;none&#x22; stroke=&#x22;var(--_line)&#x22; stroke-width=&#x22;1&#x22; marker-end=&#x22;url(#arrowhead)&#x22; />
<g class=&#x22;edge-label&#x22; data-from=&#x22;Store&#x22; data-to=&#x22;Panel&#x22; data-label=&#x22;recentSearches(), favoriteSearches()&#x22;>
  <rect x=&#x22;312.88599999999985&#x22; y=&#x22;87.9&#x22; width=&#x22;195.25600000000003&#x22; height=&#x22;30.3&#x22; rx=&#x22;2&#x22; ry=&#x22;2&#x22; fill=&#x22;var(--bg)&#x22; stroke=&#x22;var(--_inner-stroke)&#x22; stroke-width=&#x22;1&#x22; />
  <text x=&#x22;410.5139999999999&#x22; y=&#x22;103.05000000000001&#x22; text-anchor=&#x22;middle&#x22; font-size=&#x22;11&#x22; font-weight=&#x22;400&#x22; fill=&#x22;var(--_text-sec)&#x22; dy=&#x22;3.8499999999999996&#x22;>recentSearches(), favoriteSearches()</text>
</g>
<g class=&#x22;edge-label&#x22; data-from=&#x22;Panel&#x22; data-to=&#x22;Nav&#x22; data-label=&#x22;click on a search&#x22;>
  <rect x=&#x22;101.49899999999997&#x22; y=&#x22;217.10000000000002&#x22; width=&#x22;97.84000000000002&#x22; height=&#x22;30.3&#x22; rx=&#x22;2&#x22; ry=&#x22;2&#x22; fill=&#x22;var(--bg)&#x22; stroke=&#x22;var(--_inner-stroke)&#x22; stroke-width=&#x22;1&#x22; />
  <text x=&#x22;150.41899999999998&#x22; y=&#x22;232.25000000000003&#x22; text-anchor=&#x22;middle&#x22; font-size=&#x22;11&#x22; font-weight=&#x22;400&#x22; fill=&#x22;var(--_text-sec)&#x22; dy=&#x22;3.8499999999999996&#x22;>click on a search</text>
</g>
<g class=&#x22;edge-label&#x22; data-from=&#x22;Panel&#x22; data-to=&#x22;Fav&#x22; data-label=&#x22;star&#x22;>
  <rect x=&#x22;392.3859999999999&#x22; y=&#x22;241.1&#x22; width=&#x22;36.658&#x22; height=&#x22;30.3&#x22; rx=&#x22;2&#x22; ry=&#x22;2&#x22; fill=&#x22;var(--bg)&#x22; stroke=&#x22;var(--_inner-stroke)&#x22; stroke-width=&#x22;1&#x22; />
  <text x=&#x22;410.7149999999999&#x22; y=&#x22;256.25&#x22; text-anchor=&#x22;middle&#x22; font-size=&#x22;11&#x22; font-weight=&#x22;400&#x22; fill=&#x22;var(--_text-sec)&#x22; dy=&#x22;3.8499999999999996&#x22;>star</text>
</g>
<g class=&#x22;edge-label&#x22; data-from=&#x22;Panel&#x22; data-to=&#x22;Del&#x22; data-label=&#x22;cross&#x22;>
  <rect x=&#x22;655.5534999999999&#x22; y=&#x22;217.10000000000002&#x22; width=&#x22;46.162&#x22; height=&#x22;30.3&#x22; rx=&#x22;2&#x22; ry=&#x22;2&#x22; fill=&#x22;var(--bg)&#x22; stroke=&#x22;var(--_inner-stroke)&#x22; stroke-width=&#x22;1&#x22; />
  <text x=&#x22;678.6344999999999&#x22; y=&#x22;232.25000000000003&#x22; text-anchor=&#x22;middle&#x22; font-size=&#x22;11&#x22; font-weight=&#x22;400&#x22; fill=&#x22;var(--_text-sec)&#x22; dy=&#x22;3.8499999999999996&#x22;>cross</text>
</g>
<g class=&#x22;node&#x22; data-id=&#x22;Store&#x22; data-label=&#x22;UserSettingsStore&#x22; data-shape=&#x22;rectangle&#x22;>
  <rect x=&#x22;335.0769999999999&#x22; y=&#x22;8&#x22; width=&#x22;151.618&#x22; height=&#x22;36.900000000000006&#x22; rx=&#x22;0&#x22; ry=&#x22;0&#x22; fill=&#x22;var(--_node-fill)&#x22; stroke=&#x22;var(--_node-stroke)&#x22; stroke-width=&#x22;0.75&#x22; />
  <text x=&#x22;410.88599999999985&#x22; y=&#x22;26.450000000000003&#x22; text-anchor=&#x22;middle&#x22; font-size=&#x22;13&#x22; font-weight=&#x22;500&#x22; fill=&#x22;var(--_text)&#x22; dy=&#x22;4.55&#x22;>UserSettingsStore</text>
</g>
<g class=&#x22;node&#x22; data-id=&#x22;Panel&#x22; data-label=&#x22;HistoryPanelComponent&#x22; data-shape=&#x22;rectangle&#x22;>
  <rect x=&#x22;318.7749999999999&#x22; y=&#x22;161.2&#x22; width=&#x22;184.22199999999995&#x22; height=&#x22;36.900000000000006&#x22; rx=&#x22;0&#x22; ry=&#x22;0&#x22; fill=&#x22;var(--_node-fill)&#x22; stroke=&#x22;var(--_node-stroke)&#x22; stroke-width=&#x22;0.75&#x22; />
  <text x=&#x22;410.8859999999999&#x22; y=&#x22;179.64999999999998&#x22; text-anchor=&#x22;middle&#x22; font-size=&#x22;13&#x22; font-weight=&#x22;500&#x22; fill=&#x22;var(--_text)&#x22; dy=&#x22;4.55&#x22;>HistoryPanelComponent</text>
</g>
<g class=&#x22;node&#x22; data-id=&#x22;Nav&#x22; data-label=&#x22;navigateToSearch() then searchSelected&#x22; data-shape=&#x22;rectangle&#x22;>
  <rect x=&#x22;8&#x22; y=&#x22;302.40000000000003&#x22; width=&#x22;284.99799999999993&#x22; height=&#x22;36.900000000000006&#x22; rx=&#x22;0&#x22; ry=&#x22;0&#x22; fill=&#x22;var(--_node-fill)&#x22; stroke=&#x22;var(--_node-stroke)&#x22; stroke-width=&#x22;0.75&#x22; />
  <text x=&#x22;150.49899999999997&#x22; y=&#x22;320.85&#x22; text-anchor=&#x22;middle&#x22; font-size=&#x22;13&#x22; font-weight=&#x22;500&#x22; fill=&#x22;var(--_text)&#x22; dy=&#x22;4.55&#x22;>navigateToSearch() then searchSelected</text>
</g>
<g class=&#x22;node&#x22; data-id=&#x22;Fav&#x22; data-label=&#x22;toggleFavoriteSearch()&#x22; data-shape=&#x22;rectangle&#x22;>
  <rect x=&#x22;320.99799999999993&#x22; y=&#x22;302.40000000000003&#x22; width=&#x22;179.77599999999998&#x22; height=&#x22;36.900000000000006&#x22; rx=&#x22;0&#x22; ry=&#x22;0&#x22; fill=&#x22;var(--_node-fill)&#x22; stroke=&#x22;var(--_node-stroke)&#x22; stroke-width=&#x22;0.75&#x22; />
  <text x=&#x22;410.8859999999999&#x22; y=&#x22;320.85&#x22; text-anchor=&#x22;middle&#x22; font-size=&#x22;13&#x22; font-weight=&#x22;500&#x22; fill=&#x22;var(--_text)&#x22; dy=&#x22;4.55&#x22;>toggleFavoriteSearch()</text>
</g>
<g class=&#x22;node&#x22; data-id=&#x22;Del&#x22; data-label=&#x22;deleteRecentSearch() — drops its favorite too&#x22; data-shape=&#x22;rectangle&#x22;>
  <rect x=&#x22;528.7739999999999&#x22; y=&#x22;302.40000000000003&#x22; width=&#x22;300.5589999999999&#x22; height=&#x22;36.900000000000006&#x22; rx=&#x22;0&#x22; ry=&#x22;0&#x22; fill=&#x22;var(--_node-fill)&#x22; stroke=&#x22;var(--_node-stroke)&#x22; stroke-width=&#x22;0.75&#x22; />
  <text x=&#x22;679.0534999999999&#x22; y=&#x22;320.85&#x22; text-anchor=&#x22;middle&#x22; font-size=&#x22;13&#x22; font-weight=&#x22;500&#x22; fill=&#x22;var(--_text)&#x22; dy=&#x22;4.55&#x22;>deleteRecentSearch() — drops its favorite too</text>
</g>
</svg>"
  chart="flowchart TD
    Store[&#x22;UserSettingsStore&#x22;] -- &#x22;recentSearches(), favoriteSearches()&#x22; --> Panel[&#x22;HistoryPanelComponent&#x22;]
    Panel -- &#x22;click on a search&#x22; --> Nav[&#x22;navigateToSearch() then searchSelected&#x22;]
    Panel -- &#x22;star&#x22; --> Fav[&#x22;toggleFavoriteSearch()&#x22;]
    Panel -- &#x22;cross&#x22; --> Del[&#x22;deleteRecentSearch() — drops its favorite too&#x22;]"
/>

The panel is a flex child that grows from \`0\` to \`--history-panel-width\` (15.625rem by default) when \`open\` turns
true, so beside a sidebar it **pushes** the page content instead of covering it. Closed, it is \`inert\` and
\`aria-hidden\`. Under the mobile breakpoint it becomes a \`Sheet\` sliding from the left. \`Escape\` and the close
button write \`open\` back.

With nothing to list, each tab shows the usual empty state of the list features — a pastel icon tile (blue history icon under All, yellow star under Favorites), a short title and one hint line.

A favorite is a flag on a recent search, keyed by its query text: un-favoriting never deletes the search, and
deleting the search drops its favorite.

## Theming [#theming]

Every colour of the panel is a CSS variable with a semantic-token fallback. By default it is a plain card on the
page's layer colour; a host retints it — to sit beside a dark sidebar, say — by setting the variables on it or on an
ancestor: \`--history-panel-bg\`, \`-fg\`, \`-muted\` (header and day labels), \`-icon\`, \`-hover\`, \`-active\` (a row), \`-group\`,
\`-toggle-active\`, \`-toggle-hover\` (the All / Favorites switch), \`-fav\`, \`-fav-hover-bg\`, \`-del-hover-bg\`, \`-del-hover-fg\`,
plus \`--history-panel-width\` (15.625rem) and \`--history-panel-gap\` (the margin on its start side while open, 0 by default).

The row actions appear on hover or keyboard focus: the star adds the search to the favorites, the cross removes it from
the history. A title that is cut off scrolls while its row is hovered or focused, and a tooltip shows the whole text.

## Options [#options]

<TypeTable
  type="{
  open: { type: &#x22;boolean&#x22;, default: &#x22;false&#x22;, description: &#x22;Whether the panel is shown. Two-way: [(open)].&#x22; },
  tab: { type: '&#x22;all&#x22; | &#x22;favorites&#x22;', default: '&#x22;all&#x22;', description: &#x22;Which list is shown. Two-way: [(tab)].&#x22; },
  class: { type: &#x22;string&#x22;, description: &#x22;Extra classes for the desktop aside, merged with cn.&#x22; },
  searchSelected: { type: &#x22;OutputEmitterRef<SearchItem>&#x22;, description: &#x22;Emitted once a search has been re-run from the panel — close an overlaying host there.&#x22; },
}"
/>

## Pitfalls [#pitfalls]

<Accordions>
  <Accordion title="The panel opens but the page content does not move">
    The panel pushes its siblings only when it is a child of a flex row next to them: its width animates, it does not
    position itself. Put it in the same flex container as the sidebar and the content.
  </Accordion>

  <Accordion title="A search is not listed under Favorites after I starred it">
    Favorites are keyed by the query text, and only recent searches can be starred. A search that was deleted from the
    history loses its favorite; running it again creates a new, un-starred recent search.
  </Accordion>
</Accordions>

## What's next [#whats-next]

<Cards>
  <Card title="Recent searches" href="/atomic-angular/bookmarks-and-searches/recent-searches">
    The same history as a plain paginated list.
  </Card>

  <Card title="Saved searches" href="/atomic-angular/bookmarks-and-searches/saved-searches">
    Searches the user keeps explicitly, with a name.
  </Card>
</Cards>
`,a={contents:[{heading:void 0,content:"`<history-panel>` is the user's search history as a panel beside the application's sidebar: the recent searches\ngrouped by day, a **All / Favorites** switch, a star to mark a search as favorite and a button to delete one. It\nreads and writes `UserSettingsStore` itself and re-runs a search through the router, so the only thing to wire is\nwhether it is open."},{heading:`how-it-works`,content:"The panel is a flex child that grows from `0` to `--history-panel-width` (15.625rem by default) when `open` turns\ntrue, so beside a sidebar it **pushes** the page content instead of covering it. Closed, it is `inert` and\n`aria-hidden`. Under the mobile breakpoint it becomes a `Sheet` sliding from the left. `Escape` and the close\nbutton write `open` back."},{heading:`how-it-works`,content:`With nothing to list, each tab shows the usual empty state of the list features — a pastel icon tile (blue history icon under All, yellow star under Favorites), a short title and one hint line.`},{heading:`how-it-works`,content:`A favorite is a flag on a recent search, keyed by its query text: un-favoriting never deletes the search, and
deleting the search drops its favorite.`},{heading:`theming`,content:"Every colour of the panel is a CSS variable with a semantic-token fallback. By default it is a plain card on the\npage's layer colour; a host retints it — to sit beside a dark sidebar, say — by setting the variables on it or on an\nancestor: `--history-panel-bg`, `-fg`, `-muted` (header and day labels), `-icon`, `-hover`, `-active` (a row), `-group`,\n`-toggle-active`, `-toggle-hover` (the All / Favorites switch), `-fav`, `-fav-hover-bg`, `-del-hover-bg`, `-del-hover-fg`,\nplus `--history-panel-width` (15.625rem) and `--history-panel-gap` (the margin on its start side while open, 0 by default)."},{heading:`theming`,content:`The row actions appear on hover or keyboard focus: the star adds the search to the favorites, the cross removes it from
the history. A title that is cut off scrolls while its row is hovered or focused, and a tooltip shows the whole text.`},{heading:`options`,content:`<TypeTable
  type="{
  open: { type: &#x22;boolean&#x22;, default: &#x22;false&#x22;, description: &#x22;Whether the panel is shown. Two-way: [(open)].&#x22; },
  tab: { type: '&#x22;all&#x22; | &#x22;favorites&#x22;', default: '&#x22;all&#x22;', description: &#x22;Which list is shown. Two-way: [(tab)].&#x22; },
  class: { type: &#x22;string&#x22;, description: &#x22;Extra classes for the desktop aside, merged with cn.&#x22; },
  searchSelected: { type: &#x22;OutputEmitterRef<SearchItem>&#x22;, description: &#x22;Emitted once a search has been re-run from the panel — close an overlaying host there.&#x22; },
}"
/>`},{heading:`pitfalls`,content:`The panel pushes its siblings only when it is a child of a flex row next to them: its width animates, it does not
position itself. Put it in the same flex container as the sidebar and the content.`},{heading:`pitfalls`,content:`Favorites are keyed by the query text, and only recent searches can be starred. A search that was deleted from the
history loses its favorite; running it again creates a new, un-starred recent search.`},{heading:`whats-next`,content:`The same history as a plain paginated list.`},{heading:`whats-next`,content:`Searches the user keeps explicitly, with a name.`}],headings:[{id:`minimal-example`,content:`Minimal example`},{id:`how-it-works`,content:`How it works`},{id:`theming`,content:`Theming`},{id:`options`,content:`Options`},{id:`pitfalls`,content:`Pitfalls`},{id:`whats-next`,content:`What's next`}]},o=[{depth:2,url:`#minimal-example`,title:(0,n.jsx)(n.Fragment,{children:`Minimal example`})},{depth:2,url:`#how-it-works`,title:(0,n.jsx)(n.Fragment,{children:`How it works`})},{depth:2,url:`#theming`,title:(0,n.jsx)(n.Fragment,{children:`Theming`})},{depth:2,url:`#options`,title:(0,n.jsx)(n.Fragment,{children:`Options`})},{depth:2,url:`#pitfalls`,title:(0,n.jsx)(n.Fragment,{children:`Pitfalls`})},{depth:2,url:`#whats-next`,title:(0,n.jsx)(n.Fragment,{children:`What's next`})}];function s(e){let t={code:`code`,h2:`h2`,p:`p`,pre:`pre`,span:`span`,strong:`strong`,...e.components},{Accordion:r,Accordions:i,Card:a,Cards:o,CodeSample:s,Lang:c,Mermaid:u,TypeTable:d}=t;return r||l(`Accordion`,!0),i||l(`Accordions`,!0),a||l(`Card`,!0),o||l(`Cards`,!0),s||l(`CodeSample`,!0),c||l(`Lang`,!0),u||l(`Mermaid`,!0),d||l(`TypeTable`,!0),(0,n.jsxs)(n.Fragment,{children:[(0,n.jsxs)(t.p,{children:[(0,n.jsx)(t.code,{children:`<history-panel>`}),` is the user's search history as a panel beside the application's sidebar: the recent searches
grouped by day, a `,(0,n.jsx)(t.strong,{children:`All / Favorites`}),` switch, a star to mark a search as favorite and a button to delete one. It
reads and writes `,(0,n.jsx)(t.code,{children:`UserSettingsStore`}),` itself and re-runs a search through the router, so the only thing to wire is
whether it is open.`]}),`
`,(0,n.jsx)(t.h2,{id:`minimal-example`,children:`Minimal example`}),`
`,(0,n.jsx)(s,{id:`history-panel-basic`,title:`A history panel next to a sidebar`,children:(0,n.jsx)(c,{value:`angular`,children:(0,n.jsx)(n.Fragment,{children:(0,n.jsx)(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-light":`#24292e`,"--shiki-dark":`#e1e4e8`,"--shiki-light-bg":`#fff`,"--shiki-dark-bg":`#24292e`},tabIndex:`0`,title:`sample.component.ts`,icon:`<svg viewBox="0 0 24 24"><path d="M1.125 0C.502 0 0 .502 0 1.125v21.75C0 23.498.502 24 1.125 24h21.75c.623 0 1.125-.502 1.125-1.125V1.125C24 .502 23.498 0 22.875 0zm17.363 9.75c.612 0 1.154.037 1.627.111a6.38 6.38 0 0 1 1.306.34v2.458a3.95 3.95 0 0 0-.643-.361 5.093 5.093 0 0 0-.717-.26 5.453 5.453 0 0 0-1.426-.2c-.3 0-.573.028-.819.086a2.1 2.1 0 0 0-.623.242c-.17.104-.3.229-.393.374a.888.888 0 0 0-.14.49c0 .196.053.373.156.529.104.156.252.304.443.444s.423.276.696.41c.273.135.582.274.926.416.47.197.892.407 1.266.628.374.222.695.473.963.753.268.279.472.598.614.957.142.359.214.776.214 1.253 0 .657-.125 1.21-.373 1.656a3.033 3.033 0 0 1-1.012 1.085 4.38 4.38 0 0 1-1.487.596c-.566.12-1.163.18-1.79.18a9.916 9.916 0 0 1-1.84-.164 5.544 5.544 0 0 1-1.512-.493v-2.63a5.033 5.033 0 0 0 3.237 1.2c.333 0 .624-.03.872-.09.249-.06.456-.144.623-.25.166-.108.29-.234.373-.38a1.023 1.023 0 0 0-.074-1.089 2.12 2.12 0 0 0-.537-.5 5.597 5.597 0 0 0-.807-.444 27.72 27.72 0 0 0-1.007-.436c-.918-.383-1.602-.852-2.053-1.405-.45-.553-.676-1.222-.676-2.005 0-.614.123-1.141.369-1.582.246-.441.58-.804 1.004-1.089a4.494 4.494 0 0 1 1.47-.629 7.536 7.536 0 0 1 1.77-.201zm-15.113.188h9.563v2.166H9.506v9.646H6.789v-9.646H3.375z" fill="currentColor" /></svg>`,children:(0,n.jsxs)(t.code,{children:[(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`import`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` { Component, signal } `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`from`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:` "@angular/core"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`;`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`import`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` { HistoryPanelComponent } `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`from`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:` "@sinequa/atomic-angular"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`;`})]}),`
`,(0,n.jsx)(t.span,{className:`line`}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`@`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:`Component`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`({`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`  selector: `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`"sample-component"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`,`})]}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`  imports: [HistoryPanelComponent],`})}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`  template: `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:"`"})]}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`    <div class="flex h-svh">`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`      <nav><button type="button" (click)="open.set(!open())" [attr.aria-expanded]="open()">History</button></nav>`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`      <history-panel [(open)]="open" />`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`      <main class="flex-1">…</main>`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`    </div>`})}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:"  `"}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`,`})]}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`})`})}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`export`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:` class`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:` SampleComponent`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` {`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`  readonly`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#E36209`,"--shiki-dark":`#FFAB70`},children:` open`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:` =`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:` signal`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`(`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#005CC5`,"--shiki-dark":`#79B8FF`},children:`false`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`);`})]}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`}`})})]})})})})}),`
`,(0,n.jsx)(t.h2,{id:`how-it-works`,children:`How it works`}),`
`,(0,n.jsx)(u,{svg:`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 837.3329999999999 359.3" width="837.3329999999999" height="359.3" style="--bg:var(--color-fd-card);--fg:var(--color-fd-foreground);--line:var(--color-fd-muted-foreground);--accent:var(--color-fd-primary);--muted:var(--color-fd-muted-foreground);--surface:var(--color-fd-secondary);--border:color-mix(in oklab, var(--color-fd-muted-foreground) 70%, var(--color-fd-border))">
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
<polyline class="edge" data-from="Store" data-to="Panel" data-style="solid" data-arrow-start="false" data-arrow-end="true" data-label="recentSearches(), favoriteSearches()" points="410.88599999999985,44.900000000000006 410.8859999999999,161.2" fill="none" stroke="var(--_line)" stroke-width="1" marker-end="url(#arrowhead)" />
<polyline class="edge" data-from="Panel" data-to="Nav" data-style="solid" data-arrow-start="false" data-arrow-end="true" data-label="click on a search" points="364.8304999999999,198.10000000000002 364.8304999999999,210.10000000000002 150.49899999999997,210.10000000000002 150.49899999999997,302.40000000000003" fill="none" stroke="var(--_line)" stroke-width="1" marker-end="url(#arrowhead)" />
<polyline class="edge" data-from="Panel" data-to="Fav" data-style="solid" data-arrow-start="false" data-arrow-end="true" data-label="star" points="410.8859999999999,198.10000000000002 410.8859999999999,302.40000000000003" fill="none" stroke="var(--_line)" stroke-width="1" marker-end="url(#arrowhead)" />
<polyline class="edge" data-from="Panel" data-to="Del" data-style="solid" data-arrow-start="false" data-arrow-end="true" data-label="cross" points="456.9414999999999,198.10000000000002 456.9414999999999,210.10000000000002 679.0534999999999,210.10000000000002 679.0534999999999,302.40000000000003" fill="none" stroke="var(--_line)" stroke-width="1" marker-end="url(#arrowhead)" />
<g class="edge-label" data-from="Store" data-to="Panel" data-label="recentSearches(), favoriteSearches()">
  <rect x="312.88599999999985" y="87.9" width="195.25600000000003" height="30.3" rx="2" ry="2" fill="var(--bg)" stroke="var(--_inner-stroke)" stroke-width="1" />
  <text x="410.5139999999999" y="103.05000000000001" text-anchor="middle" font-size="11" font-weight="400" fill="var(--_text-sec)" dy="3.8499999999999996">recentSearches(), favoriteSearches()</text>
</g>
<g class="edge-label" data-from="Panel" data-to="Nav" data-label="click on a search">
  <rect x="101.49899999999997" y="217.10000000000002" width="97.84000000000002" height="30.3" rx="2" ry="2" fill="var(--bg)" stroke="var(--_inner-stroke)" stroke-width="1" />
  <text x="150.41899999999998" y="232.25000000000003" text-anchor="middle" font-size="11" font-weight="400" fill="var(--_text-sec)" dy="3.8499999999999996">click on a search</text>
</g>
<g class="edge-label" data-from="Panel" data-to="Fav" data-label="star">
  <rect x="392.3859999999999" y="241.1" width="36.658" height="30.3" rx="2" ry="2" fill="var(--bg)" stroke="var(--_inner-stroke)" stroke-width="1" />
  <text x="410.7149999999999" y="256.25" text-anchor="middle" font-size="11" font-weight="400" fill="var(--_text-sec)" dy="3.8499999999999996">star</text>
</g>
<g class="edge-label" data-from="Panel" data-to="Del" data-label="cross">
  <rect x="655.5534999999999" y="217.10000000000002" width="46.162" height="30.3" rx="2" ry="2" fill="var(--bg)" stroke="var(--_inner-stroke)" stroke-width="1" />
  <text x="678.6344999999999" y="232.25000000000003" text-anchor="middle" font-size="11" font-weight="400" fill="var(--_text-sec)" dy="3.8499999999999996">cross</text>
</g>
<g class="node" data-id="Store" data-label="UserSettingsStore" data-shape="rectangle">
  <rect x="335.0769999999999" y="8" width="151.618" height="36.900000000000006" rx="0" ry="0" fill="var(--_node-fill)" stroke="var(--_node-stroke)" stroke-width="0.75" />
  <text x="410.88599999999985" y="26.450000000000003" text-anchor="middle" font-size="13" font-weight="500" fill="var(--_text)" dy="4.55">UserSettingsStore</text>
</g>
<g class="node" data-id="Panel" data-label="HistoryPanelComponent" data-shape="rectangle">
  <rect x="318.7749999999999" y="161.2" width="184.22199999999995" height="36.900000000000006" rx="0" ry="0" fill="var(--_node-fill)" stroke="var(--_node-stroke)" stroke-width="0.75" />
  <text x="410.8859999999999" y="179.64999999999998" text-anchor="middle" font-size="13" font-weight="500" fill="var(--_text)" dy="4.55">HistoryPanelComponent</text>
</g>
<g class="node" data-id="Nav" data-label="navigateToSearch() then searchSelected" data-shape="rectangle">
  <rect x="8" y="302.40000000000003" width="284.99799999999993" height="36.900000000000006" rx="0" ry="0" fill="var(--_node-fill)" stroke="var(--_node-stroke)" stroke-width="0.75" />
  <text x="150.49899999999997" y="320.85" text-anchor="middle" font-size="13" font-weight="500" fill="var(--_text)" dy="4.55">navigateToSearch() then searchSelected</text>
</g>
<g class="node" data-id="Fav" data-label="toggleFavoriteSearch()" data-shape="rectangle">
  <rect x="320.99799999999993" y="302.40000000000003" width="179.77599999999998" height="36.900000000000006" rx="0" ry="0" fill="var(--_node-fill)" stroke="var(--_node-stroke)" stroke-width="0.75" />
  <text x="410.8859999999999" y="320.85" text-anchor="middle" font-size="13" font-weight="500" fill="var(--_text)" dy="4.55">toggleFavoriteSearch()</text>
</g>
<g class="node" data-id="Del" data-label="deleteRecentSearch() — drops its favorite too" data-shape="rectangle">
  <rect x="528.7739999999999" y="302.40000000000003" width="300.5589999999999" height="36.900000000000006" rx="0" ry="0" fill="var(--_node-fill)" stroke="var(--_node-stroke)" stroke-width="0.75" />
  <text x="679.0534999999999" y="320.85" text-anchor="middle" font-size="13" font-weight="500" fill="var(--_text)" dy="4.55">deleteRecentSearch() — drops its favorite too</text>
</g>
</svg>`,chart:`flowchart TD
    Store["UserSettingsStore"] -- "recentSearches(), favoriteSearches()" --> Panel["HistoryPanelComponent"]
    Panel -- "click on a search" --> Nav["navigateToSearch() then searchSelected"]
    Panel -- "star" --> Fav["toggleFavoriteSearch()"]
    Panel -- "cross" --> Del["deleteRecentSearch() — drops its favorite too"]`}),`
`,(0,n.jsxs)(t.p,{children:[`The panel is a flex child that grows from `,(0,n.jsx)(t.code,{children:`0`}),` to `,(0,n.jsx)(t.code,{children:`--history-panel-width`}),` (15.625rem by default) when `,(0,n.jsx)(t.code,{children:`open`}),` turns
true, so beside a sidebar it `,(0,n.jsx)(t.strong,{children:`pushes`}),` the page content instead of covering it. Closed, it is `,(0,n.jsx)(t.code,{children:`inert`}),` and
`,(0,n.jsx)(t.code,{children:`aria-hidden`}),`. Under the mobile breakpoint it becomes a `,(0,n.jsx)(t.code,{children:`Sheet`}),` sliding from the left. `,(0,n.jsx)(t.code,{children:`Escape`}),` and the close
button write `,(0,n.jsx)(t.code,{children:`open`}),` back.`]}),`
`,(0,n.jsx)(t.p,{children:`With nothing to list, each tab shows the usual empty state of the list features — a pastel icon tile (blue history icon under All, yellow star under Favorites), a short title and one hint line.`}),`
`,(0,n.jsx)(t.p,{children:`A favorite is a flag on a recent search, keyed by its query text: un-favoriting never deletes the search, and
deleting the search drops its favorite.`}),`
`,(0,n.jsx)(t.h2,{id:`theming`,children:`Theming`}),`
`,(0,n.jsxs)(t.p,{children:[`Every colour of the panel is a CSS variable with a semantic-token fallback. By default it is a plain card on the
page's layer colour; a host retints it — to sit beside a dark sidebar, say — by setting the variables on it or on an
ancestor: `,(0,n.jsx)(t.code,{children:`--history-panel-bg`}),`, `,(0,n.jsx)(t.code,{children:`-fg`}),`, `,(0,n.jsx)(t.code,{children:`-muted`}),` (header and day labels), `,(0,n.jsx)(t.code,{children:`-icon`}),`, `,(0,n.jsx)(t.code,{children:`-hover`}),`, `,(0,n.jsx)(t.code,{children:`-active`}),` (a row), `,(0,n.jsx)(t.code,{children:`-group`}),`,
`,(0,n.jsx)(t.code,{children:`-toggle-active`}),`, `,(0,n.jsx)(t.code,{children:`-toggle-hover`}),` (the All / Favorites switch), `,(0,n.jsx)(t.code,{children:`-fav`}),`, `,(0,n.jsx)(t.code,{children:`-fav-hover-bg`}),`, `,(0,n.jsx)(t.code,{children:`-del-hover-bg`}),`, `,(0,n.jsx)(t.code,{children:`-del-hover-fg`}),`,
plus `,(0,n.jsx)(t.code,{children:`--history-panel-width`}),` (15.625rem) and `,(0,n.jsx)(t.code,{children:`--history-panel-gap`}),` (the margin on its start side while open, 0 by default).`]}),`
`,(0,n.jsx)(t.p,{children:`The row actions appear on hover or keyboard focus: the star adds the search to the favorites, the cross removes it from
the history. A title that is cut off scrolls while its row is hovered or focused, and a tooltip shows the whole text.`}),`
`,(0,n.jsx)(t.h2,{id:`options`,children:`Options`}),`
`,(0,n.jsx)(d,{type:{open:{type:`boolean`,default:`false`,description:`Whether the panel is shown. Two-way: [(open)].`},tab:{type:`"all" | "favorites"`,default:`"all"`,description:`Which list is shown. Two-way: [(tab)].`},class:{type:`string`,description:`Extra classes for the desktop aside, merged with cn.`},searchSelected:{type:`OutputEmitterRef<SearchItem>`,description:`Emitted once a search has been re-run from the panel — close an overlaying host there.`}}}),`
`,(0,n.jsx)(t.h2,{id:`pitfalls`,children:`Pitfalls`}),`
`,(0,n.jsxs)(i,{children:[(0,n.jsx)(r,{title:`The panel opens but the page content does not move`,children:(0,n.jsx)(t.p,{children:`The panel pushes its siblings only when it is a child of a flex row next to them: its width animates, it does not
position itself. Put it in the same flex container as the sidebar and the content.`})}),(0,n.jsx)(r,{title:`A search is not listed under Favorites after I starred it`,children:(0,n.jsx)(t.p,{children:`Favorites are keyed by the query text, and only recent searches can be starred. A search that was deleted from the
history loses its favorite; running it again creates a new, un-starred recent search.`})})]}),`
`,(0,n.jsx)(t.h2,{id:`whats-next`,children:`What's next`}),`
`,(0,n.jsxs)(o,{children:[(0,n.jsx)(a,{title:`Recent searches`,href:`/atomic-angular/bookmarks-and-searches/recent-searches`,children:(0,n.jsx)(t.p,{children:`The same history as a plain paginated list.`})}),(0,n.jsx)(a,{title:`Saved searches`,href:`/atomic-angular/bookmarks-and-searches/saved-searches`,children:(0,n.jsx)(t.p,{children:`Searches the user keeps explicitly, with a name.`})})]})]})}function c(e={}){let{wrapper:t}=e.components||{};return t?(0,n.jsx)(t,{...e,children:(0,n.jsx)(s,{...e})}):s(e)}function l(e,t){throw Error(`Expected `+(t?`component`:`object`)+" `"+e+"` to be defined: you likely forgot to import, pass, or provide it.")}export{i as _markdown,c as default,r as frontmatter,a as structuredData,o as toc};