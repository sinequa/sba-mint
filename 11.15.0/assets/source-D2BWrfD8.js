import{r as e}from"./rolldown-runtime-XKyaHtl9.js";import{t}from"./jsx-runtime-LKYXHABd.js";var n=e(t()),r={title:`Recent searches`,description:`An automatically populated, paginated list of the user's past searches — the same shape as saved searches, with nothing to save explicitly.`,icon:`RotateCcwClock`},i=`

\`<recent-searches>\` lists the searches a user has actually run, most recent first — populated automatically by
\`UserSettingsStore\` as the user searches, with no explicit "save" step. It shares its row shape (filter-count
badge, relative date) and its reopen mechanism with [saved searches](/atomic-angular/bookmarks-and-searches/saved-searches).

## Minimal example [#minimal-example]

<CodeSample id="recent-searches-basic" title="The recent-searches list">
  <Lang value="angular">
    \`\`\`ts title="sample.component.ts"
    import { Component } from "@angular/core";
    import { RecentSearchesComponent } from "@sinequa/atomic-angular";

    @Component({
      selector: "sample-component",
      imports: [RecentSearchesComponent],
      template: \`<recent-searches />\`,
    })
    export class SampleComponent {}
    \`\`\`
  </Lang>
</CodeSample>

## How it works [#how-it-works]

<Mermaid
  svg="<svg xmlns=&#x22;http://www.w3.org/2000/svg&#x22; viewBox=&#x22;0 0 668.684 314.40000000000003&#x22; width=&#x22;668.684&#x22; height=&#x22;314.40000000000003&#x22; style=&#x22;--bg:var(--color-fd-card);--fg:var(--color-fd-foreground);--line:var(--color-fd-muted-foreground);--accent:var(--color-fd-primary);--muted:var(--color-fd-muted-foreground);--surface:var(--color-fd-secondary);--border:color-mix(in oklab, var(--color-fd-muted-foreground) 70%, var(--color-fd-border))&#x22;>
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
<polyline class=&#x22;edge&#x22; data-from=&#x22;Store&#x22; data-to=&#x22;History&#x22; data-style=&#x22;solid&#x22; data-arrow-start=&#x22;false&#x22; data-arrow-end=&#x22;true&#x22; data-label=&#x22;records each run search&#x22; points=&#x22;569.106,174.10000000000002 569.106,254.40000000000003 344.3316666666667,254.40000000000003 344.3316666666667,266.40000000000003&#x22; fill=&#x22;none&#x22; stroke=&#x22;var(--_line)&#x22; stroke-width=&#x22;1&#x22; marker-end=&#x22;url(#arrowhead)&#x22; />
<polyline class=&#x22;edge&#x22; data-from=&#x22;List&#x22; data-to=&#x22;History&#x22; data-style=&#x22;solid&#x22; data-arrow-start=&#x22;false&#x22; data-arrow-end=&#x22;true&#x22; data-label=&#x22;reads recentSearches()&#x22; points=&#x22;260.81100000000004,44.900000000000006 260.81100000000004,169.5 70.5,169.5 70.5,254.40000000000003 295.2743333333333,254.40000000000003 295.2743333333333,266.40000000000003&#x22; fill=&#x22;none&#x22; stroke=&#x22;var(--_line)&#x22; stroke-width=&#x22;1&#x22; marker-end=&#x22;url(#arrowhead)&#x22; />
<polyline class=&#x22;edge&#x22; data-from=&#x22;List&#x22; data-to=&#x22;Navigate&#x22; data-style=&#x22;solid&#x22; data-arrow-start=&#x22;false&#x22; data-arrow-end=&#x22;true&#x22; data-label=&#x22;itemClick(search)&#x22; points=&#x22;312.79449999999997,44.900000000000006 312.79449999999997,181.5&#x22; fill=&#x22;none&#x22; stroke=&#x22;var(--_line)&#x22; stroke-width=&#x22;1&#x22; marker-end=&#x22;url(#arrowhead)&#x22; />
<polyline class=&#x22;edge&#x22; data-from=&#x22;List&#x22; data-to=&#x22;Store&#x22; data-style=&#x22;solid&#x22; data-arrow-start=&#x22;false&#x22; data-arrow-end=&#x22;true&#x22; data-label=&#x22;delete({item, index})&#x22; points=&#x22;364.778,44.900000000000006 364.778,56.900000000000006 569.106,56.900000000000006 569.106,137.2&#x22; fill=&#x22;none&#x22; stroke=&#x22;var(--_line)&#x22; stroke-width=&#x22;1&#x22; marker-end=&#x22;url(#arrowhead)&#x22; />
<g class=&#x22;edge-label&#x22; data-from=&#x22;Store&#x22; data-to=&#x22;History&#x22; data-label=&#x22;records each run search&#x22;>
  <rect x=&#x22;500.106&#x22; y=&#x22;217.10000000000002&#x22; width=&#x22;137.04400000000004&#x22; height=&#x22;30.3&#x22; rx=&#x22;2&#x22; ry=&#x22;2&#x22; fill=&#x22;var(--bg)&#x22; stroke=&#x22;var(--_inner-stroke)&#x22; stroke-width=&#x22;1&#x22; />
  <text x=&#x22;568.628&#x22; y=&#x22;232.25000000000003&#x22; text-anchor=&#x22;middle&#x22; font-size=&#x22;11&#x22; font-weight=&#x22;400&#x22; fill=&#x22;var(--_text-sec)&#x22; dy=&#x22;3.8499999999999996&#x22;>records each run search</text>
</g>
<g class=&#x22;edge-label&#x22; data-from=&#x22;List&#x22; data-to=&#x22;History&#x22; data-label=&#x22;reads recentSearches()&#x22;>
  <rect x=&#x22;4&#x22; y=&#x22;217.10000000000002&#x22; width=&#x22;132.29199999999997&#x22; height=&#x22;30.3&#x22; rx=&#x22;2&#x22; ry=&#x22;2&#x22; fill=&#x22;var(--bg)&#x22; stroke=&#x22;var(--_inner-stroke)&#x22; stroke-width=&#x22;1&#x22; />
  <text x=&#x22;70.14599999999999&#x22; y=&#x22;232.25000000000003&#x22; text-anchor=&#x22;middle&#x22; font-size=&#x22;11&#x22; font-weight=&#x22;400&#x22; fill=&#x22;var(--_text-sec)&#x22; dy=&#x22;3.8499999999999996&#x22;>reads recentSearches()</text>
</g>
<g class=&#x22;edge-label&#x22; data-from=&#x22;List&#x22; data-to=&#x22;Navigate&#x22; data-label=&#x22;itemClick(search)&#x22;>
  <rect x=&#x22;262.79449999999997&#x22; y=&#x22;108.20000000000002&#x22; width=&#x22;99.62200000000001&#x22; height=&#x22;30.3&#x22; rx=&#x22;2&#x22; ry=&#x22;2&#x22; fill=&#x22;var(--bg)&#x22; stroke=&#x22;var(--_inner-stroke)&#x22; stroke-width=&#x22;1&#x22; />
  <text x=&#x22;312.6055&#x22; y=&#x22;123.35000000000002&#x22; text-anchor=&#x22;middle&#x22; font-size=&#x22;11&#x22; font-weight=&#x22;400&#x22; fill=&#x22;var(--_text-sec)&#x22; dy=&#x22;3.8499999999999996&#x22;>itemClick(search)</text>
</g>
<g class=&#x22;edge-label&#x22; data-from=&#x22;List&#x22; data-to=&#x22;Store&#x22; data-label=&#x22;delete({item, index})&#x22;>
  <rect x=&#x22;515.606&#x22; y=&#x22;63.90000000000001&#x22; width=&#x22;106.15600000000003&#x22; height=&#x22;30.3&#x22; rx=&#x22;2&#x22; ry=&#x22;2&#x22; fill=&#x22;var(--bg)&#x22; stroke=&#x22;var(--_inner-stroke)&#x22; stroke-width=&#x22;1&#x22; />
  <text x=&#x22;568.684&#x22; y=&#x22;79.05000000000001&#x22; text-anchor=&#x22;middle&#x22; font-size=&#x22;11&#x22; font-weight=&#x22;400&#x22; fill=&#x22;var(--_text-sec)&#x22; dy=&#x22;3.8499999999999996&#x22;>delete({item, index})</text>
</g>
<g class=&#x22;node&#x22; data-id=&#x22;Store&#x22; data-label=&#x22;UserSettingsStore&#x22; data-shape=&#x22;rectangle&#x22;>
  <rect x=&#x22;493.297&#x22; y=&#x22;137.2&#x22; width=&#x22;151.618&#x22; height=&#x22;36.900000000000006&#x22; rx=&#x22;0&#x22; ry=&#x22;0&#x22; fill=&#x22;var(--_node-fill)&#x22; stroke=&#x22;var(--_node-stroke)&#x22; stroke-width=&#x22;0.75&#x22; />
  <text x=&#x22;569.106&#x22; y=&#x22;155.64999999999998&#x22; text-anchor=&#x22;middle&#x22; font-size=&#x22;13&#x22; font-weight=&#x22;500&#x22; fill=&#x22;var(--_text)&#x22; dy=&#x22;4.55&#x22;>UserSettingsStore</text>
</g>
<g class=&#x22;node&#x22; data-id=&#x22;History&#x22; data-label=&#x22;recentSearches()&#x22; data-shape=&#x22;rectangle&#x22;>
  <rect x=&#x22;246.21699999999998&#x22; y=&#x22;266.40000000000003&#x22; width=&#x22;147.17200000000003&#x22; height=&#x22;36.900000000000006&#x22; rx=&#x22;0&#x22; ry=&#x22;0&#x22; fill=&#x22;var(--_node-fill)&#x22; stroke=&#x22;var(--_node-stroke)&#x22; stroke-width=&#x22;0.75&#x22; />
  <text x=&#x22;319.803&#x22; y=&#x22;284.85&#x22; text-anchor=&#x22;middle&#x22; font-size=&#x22;13&#x22; font-weight=&#x22;500&#x22; fill=&#x22;var(--_text)&#x22; dy=&#x22;4.55&#x22;>recentSearches()</text>
</g>
<g class=&#x22;node&#x22; data-id=&#x22;List&#x22; data-label=&#x22;RecentSearchesComponent&#x22; data-shape=&#x22;rectangle&#x22;>
  <rect x=&#x22;208.82750000000001&#x22; y=&#x22;8&#x22; width=&#x22;207.93399999999997&#x22; height=&#x22;36.900000000000006&#x22; rx=&#x22;0&#x22; ry=&#x22;0&#x22; fill=&#x22;var(--_node-fill)&#x22; stroke=&#x22;var(--_node-stroke)&#x22; stroke-width=&#x22;0.75&#x22; />
  <text x=&#x22;312.79449999999997&#x22; y=&#x22;26.450000000000003&#x22; text-anchor=&#x22;middle&#x22; font-size=&#x22;13&#x22; font-weight=&#x22;500&#x22; fill=&#x22;var(--_text)&#x22; dy=&#x22;4.55&#x22;>RecentSearchesComponent</text>
</g>
<g class=&#x22;node&#x22; data-id=&#x22;Navigate&#x22; data-label=&#x22;navigateToSearch() — parses the stored URL&#x22; data-shape=&#x22;rectangle&#x22;>
  <rect x=&#x22;160.29199999999997&#x22; y=&#x22;181.5&#x22; width=&#x22;305.00500000000005&#x22; height=&#x22;36.900000000000006&#x22; rx=&#x22;0&#x22; ry=&#x22;0&#x22; fill=&#x22;var(--_node-fill)&#x22; stroke=&#x22;var(--_node-stroke)&#x22; stroke-width=&#x22;0.75&#x22; />
  <text x=&#x22;312.79449999999997&#x22; y=&#x22;199.95&#x22; text-anchor=&#x22;middle&#x22; font-size=&#x22;13&#x22; font-weight=&#x22;500&#x22; fill=&#x22;var(--_text)&#x22; dy=&#x22;4.55&#x22;>navigateToSearch() — parses the stored URL</text>
</g>
</svg>"
  chart="flowchart TD
    Store[&#x22;UserSettingsStore&#x22;] -- &#x22;records each run search&#x22; --> History[&#x22;recentSearches()&#x22;]
    List[&#x22;RecentSearchesComponent&#x22;] -- &#x22;reads recentSearches()&#x22; --> History
    List -- &#x22;itemClick(search)&#x22; --> Navigate[&#x22;navigateToSearch() — parses the stored URL&#x22;]
    List -- &#x22;delete({item, index})&#x22; --> Store"
/>

Reopening a recent search and deleting one both work exactly like their [saved
searches](/atomic-angular/bookmarks-and-searches/saved-searches#how-it-works) counterparts — the two components are effectively the same list
shape over two different backing arrays.

## Keyboard [#keyboard]

The list is a **single tab stop**: \`Tab\` enters it, and the keys below do the rest. Saved searches, bookmarks and
[collections](/atomic-angular/collections-and-labels/collections) share this behaviour — they are the same list.

* \`↑\` / \`↓\` move from one row to the next.
* \`Enter\` (or \`Space\`) opens the row, as a click does.
* \`Delete\` removes it, as the cross does — and \`Backspace\` too on a Mac, whose keyboard has no dedicated
  \`Delete\` key.

Nothing in a bare list says so, which is why the interface does, **only while the keyboard focus is in the list**
(a mouse click on a row never shows it):

* the row grows by one line that reads "Press \`Del\` to delete", the key drawn as a keycap, while its tag and
  cross stay centred on the whole row;
* the footer, to the left of "See all", reads "↑ ↓ to navigate" and "Enter to open", the keys drawn as keycaps.

A screen reader is told differently, so that nothing is announced twice: the row carries the delete sentence as
its description (read when the row takes focus), and the footer hint is hidden from assistive technology since the
listbox already announces its own navigation. All of it is translated (\`en\`, \`fr\`, \`de\`).

## Options [#options]

<TypeTable
  type="{
  options: {
    type: &#x22;SearchesConfig&#x22;,
    description: &#x22;{ itemsPerPage?, showLoadMore?, routerLink? }, merged over RECENT_SEARCHES_CONFIG's default (10 items, load-more shown, /recent-searches).&#x22;,
  },
}"
/>

## What's next [#whats-next]

<Cards>
  <Card title="Saved searches" href="/atomic-angular/bookmarks-and-searches/saved-searches">
    The explicitly-named counterpart — a starred toggle and a save dialog.
  </Card>
</Cards>
`,a={contents:[{heading:void 0,content:'`<recent-searches>` lists the searches a user has actually run, most recent first — populated automatically by\n`UserSettingsStore` as the user searches, with no explicit "save" step. It shares its row shape (filter-count\nbadge, relative date) and its reopen mechanism with saved searches.'},{heading:`how-it-works`,content:`Reopening a recent search and deleting one both work exactly like their saved
searches counterparts — the two components are effectively the same list
shape over two different backing arrays.`},{heading:`keyboard`,content:"The list is a **single tab stop**: `Tab` enters it, and the keys below do the rest. Saved searches, bookmarks and\ncollections share this behaviour — they are the same list."},{heading:`keyboard`,content:"`↑` / `↓` move from one row to the next."},{heading:`keyboard`,content:"`Enter` (or `Space`) opens the row, as a click does."},{heading:`keyboard`,content:"`Delete` removes it, as the cross does — and `Backspace` too on a Mac, whose keyboard has no dedicated\n`Delete` key."},{heading:`keyboard`,content:`Nothing in a bare list says so, which is why the interface does, **only while the keyboard focus is in the list**
(a mouse click on a row never shows it):`},{heading:`keyboard`,content:'the row grows by one line that reads "Press `Del` to delete", the key drawn as a keycap, while its tag and\ncross stay centred on the whole row;'},{heading:`keyboard`,content:`the footer, to the left of "See all", reads "↑ ↓ to navigate" and "Enter to open", the keys drawn as keycaps.`},{heading:`keyboard`,content:"A screen reader is told differently, so that nothing is announced twice: the row carries the delete sentence as\nits description (read when the row takes focus), and the footer hint is hidden from assistive technology since the\nlistbox already announces its own navigation. All of it is translated (`en`, `fr`, `de`)."},{heading:`options`,content:`<TypeTable
  type="{
  options: {
    type: &#x22;SearchesConfig&#x22;,
    description: &#x22;{ itemsPerPage?, showLoadMore?, routerLink? }, merged over RECENT_SEARCHES_CONFIG's default (10 items, load-more shown, /recent-searches).&#x22;,
  },
}"
/>`},{heading:`whats-next`,content:`The explicitly-named counterpart — a starred toggle and a save dialog.`}],headings:[{id:`minimal-example`,content:`Minimal example`},{id:`how-it-works`,content:`How it works`},{id:`keyboard`,content:`Keyboard`},{id:`options`,content:`Options`},{id:`whats-next`,content:`What's next`}]},o=[{depth:2,url:`#minimal-example`,title:(0,n.jsx)(n.Fragment,{children:`Minimal example`})},{depth:2,url:`#how-it-works`,title:(0,n.jsx)(n.Fragment,{children:`How it works`})},{depth:2,url:`#keyboard`,title:(0,n.jsx)(n.Fragment,{children:`Keyboard`})},{depth:2,url:`#options`,title:(0,n.jsx)(n.Fragment,{children:`Options`})},{depth:2,url:`#whats-next`,title:(0,n.jsx)(n.Fragment,{children:`What's next`})}];function s(e){let t={a:`a`,code:`code`,h2:`h2`,li:`li`,p:`p`,pre:`pre`,span:`span`,strong:`strong`,ul:`ul`,...e.components},{Card:r,Cards:i,CodeSample:a,Lang:o,Mermaid:s,TypeTable:c}=t;return r||l(`Card`,!0),i||l(`Cards`,!0),a||l(`CodeSample`,!0),o||l(`Lang`,!0),s||l(`Mermaid`,!0),c||l(`TypeTable`,!0),(0,n.jsxs)(n.Fragment,{children:[(0,n.jsxs)(t.p,{children:[(0,n.jsx)(t.code,{children:`<recent-searches>`}),` lists the searches a user has actually run, most recent first — populated automatically by
`,(0,n.jsx)(t.code,{children:`UserSettingsStore`}),` as the user searches, with no explicit "save" step. It shares its row shape (filter-count
badge, relative date) and its reopen mechanism with `,(0,n.jsx)(t.a,{href:`/atomic-angular/bookmarks-and-searches/saved-searches`,children:`saved searches`}),`.`]}),`
`,(0,n.jsx)(t.h2,{id:`minimal-example`,children:`Minimal example`}),`
`,(0,n.jsx)(a,{id:`recent-searches-basic`,title:`The recent-searches list`,children:(0,n.jsx)(o,{value:`angular`,children:(0,n.jsx)(n.Fragment,{children:(0,n.jsx)(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-light":`#24292e`,"--shiki-dark":`#e1e4e8`,"--shiki-light-bg":`#fff`,"--shiki-dark-bg":`#24292e`},tabIndex:`0`,title:`sample.component.ts`,icon:`<svg viewBox="0 0 24 24"><path d="M1.125 0C.502 0 0 .502 0 1.125v21.75C0 23.498.502 24 1.125 24h21.75c.623 0 1.125-.502 1.125-1.125V1.125C24 .502 23.498 0 22.875 0zm17.363 9.75c.612 0 1.154.037 1.627.111a6.38 6.38 0 0 1 1.306.34v2.458a3.95 3.95 0 0 0-.643-.361 5.093 5.093 0 0 0-.717-.26 5.453 5.453 0 0 0-1.426-.2c-.3 0-.573.028-.819.086a2.1 2.1 0 0 0-.623.242c-.17.104-.3.229-.393.374a.888.888 0 0 0-.14.49c0 .196.053.373.156.529.104.156.252.304.443.444s.423.276.696.41c.273.135.582.274.926.416.47.197.892.407 1.266.628.374.222.695.473.963.753.268.279.472.598.614.957.142.359.214.776.214 1.253 0 .657-.125 1.21-.373 1.656a3.033 3.033 0 0 1-1.012 1.085 4.38 4.38 0 0 1-1.487.596c-.566.12-1.163.18-1.79.18a9.916 9.916 0 0 1-1.84-.164 5.544 5.544 0 0 1-1.512-.493v-2.63a5.033 5.033 0 0 0 3.237 1.2c.333 0 .624-.03.872-.09.249-.06.456-.144.623-.25.166-.108.29-.234.373-.38a1.023 1.023 0 0 0-.074-1.089 2.12 2.12 0 0 0-.537-.5 5.597 5.597 0 0 0-.807-.444 27.72 27.72 0 0 0-1.007-.436c-.918-.383-1.602-.852-2.053-1.405-.45-.553-.676-1.222-.676-2.005 0-.614.123-1.141.369-1.582.246-.441.58-.804 1.004-1.089a4.494 4.494 0 0 1 1.47-.629 7.536 7.536 0 0 1 1.77-.201zm-15.113.188h9.563v2.166H9.506v9.646H6.789v-9.646H3.375z" fill="currentColor" /></svg>`,children:(0,n.jsxs)(t.code,{children:[(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`import`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` { Component } `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`from`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:` "@angular/core"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`;`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`import`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` { RecentSearchesComponent } `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`from`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:` "@sinequa/atomic-angular"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`;`})]}),`
`,(0,n.jsx)(t.span,{className:`line`}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`@`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:`Component`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`({`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`  selector: `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`"sample-component"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`,`})]}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`  imports: [RecentSearchesComponent],`})}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`  template: `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:"`<recent-searches />`"}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`,`})]}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`})`})}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`export`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:` class`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:` SampleComponent`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` {}`})]})]})})})})}),`
`,(0,n.jsx)(t.h2,{id:`how-it-works`,children:`How it works`}),`
`,(0,n.jsx)(s,{svg:`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 668.684 314.40000000000003" width="668.684" height="314.40000000000003" style="--bg:var(--color-fd-card);--fg:var(--color-fd-foreground);--line:var(--color-fd-muted-foreground);--accent:var(--color-fd-primary);--muted:var(--color-fd-muted-foreground);--surface:var(--color-fd-secondary);--border:color-mix(in oklab, var(--color-fd-muted-foreground) 70%, var(--color-fd-border))">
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
<polyline class="edge" data-from="Store" data-to="History" data-style="solid" data-arrow-start="false" data-arrow-end="true" data-label="records each run search" points="569.106,174.10000000000002 569.106,254.40000000000003 344.3316666666667,254.40000000000003 344.3316666666667,266.40000000000003" fill="none" stroke="var(--_line)" stroke-width="1" marker-end="url(#arrowhead)" />
<polyline class="edge" data-from="List" data-to="History" data-style="solid" data-arrow-start="false" data-arrow-end="true" data-label="reads recentSearches()" points="260.81100000000004,44.900000000000006 260.81100000000004,169.5 70.5,169.5 70.5,254.40000000000003 295.2743333333333,254.40000000000003 295.2743333333333,266.40000000000003" fill="none" stroke="var(--_line)" stroke-width="1" marker-end="url(#arrowhead)" />
<polyline class="edge" data-from="List" data-to="Navigate" data-style="solid" data-arrow-start="false" data-arrow-end="true" data-label="itemClick(search)" points="312.79449999999997,44.900000000000006 312.79449999999997,181.5" fill="none" stroke="var(--_line)" stroke-width="1" marker-end="url(#arrowhead)" />
<polyline class="edge" data-from="List" data-to="Store" data-style="solid" data-arrow-start="false" data-arrow-end="true" data-label="delete({item, index})" points="364.778,44.900000000000006 364.778,56.900000000000006 569.106,56.900000000000006 569.106,137.2" fill="none" stroke="var(--_line)" stroke-width="1" marker-end="url(#arrowhead)" />
<g class="edge-label" data-from="Store" data-to="History" data-label="records each run search">
  <rect x="500.106" y="217.10000000000002" width="137.04400000000004" height="30.3" rx="2" ry="2" fill="var(--bg)" stroke="var(--_inner-stroke)" stroke-width="1" />
  <text x="568.628" y="232.25000000000003" text-anchor="middle" font-size="11" font-weight="400" fill="var(--_text-sec)" dy="3.8499999999999996">records each run search</text>
</g>
<g class="edge-label" data-from="List" data-to="History" data-label="reads recentSearches()">
  <rect x="4" y="217.10000000000002" width="132.29199999999997" height="30.3" rx="2" ry="2" fill="var(--bg)" stroke="var(--_inner-stroke)" stroke-width="1" />
  <text x="70.14599999999999" y="232.25000000000003" text-anchor="middle" font-size="11" font-weight="400" fill="var(--_text-sec)" dy="3.8499999999999996">reads recentSearches()</text>
</g>
<g class="edge-label" data-from="List" data-to="Navigate" data-label="itemClick(search)">
  <rect x="262.79449999999997" y="108.20000000000002" width="99.62200000000001" height="30.3" rx="2" ry="2" fill="var(--bg)" stroke="var(--_inner-stroke)" stroke-width="1" />
  <text x="312.6055" y="123.35000000000002" text-anchor="middle" font-size="11" font-weight="400" fill="var(--_text-sec)" dy="3.8499999999999996">itemClick(search)</text>
</g>
<g class="edge-label" data-from="List" data-to="Store" data-label="delete({item, index})">
  <rect x="515.606" y="63.90000000000001" width="106.15600000000003" height="30.3" rx="2" ry="2" fill="var(--bg)" stroke="var(--_inner-stroke)" stroke-width="1" />
  <text x="568.684" y="79.05000000000001" text-anchor="middle" font-size="11" font-weight="400" fill="var(--_text-sec)" dy="3.8499999999999996">delete({item, index})</text>
</g>
<g class="node" data-id="Store" data-label="UserSettingsStore" data-shape="rectangle">
  <rect x="493.297" y="137.2" width="151.618" height="36.900000000000006" rx="0" ry="0" fill="var(--_node-fill)" stroke="var(--_node-stroke)" stroke-width="0.75" />
  <text x="569.106" y="155.64999999999998" text-anchor="middle" font-size="13" font-weight="500" fill="var(--_text)" dy="4.55">UserSettingsStore</text>
</g>
<g class="node" data-id="History" data-label="recentSearches()" data-shape="rectangle">
  <rect x="246.21699999999998" y="266.40000000000003" width="147.17200000000003" height="36.900000000000006" rx="0" ry="0" fill="var(--_node-fill)" stroke="var(--_node-stroke)" stroke-width="0.75" />
  <text x="319.803" y="284.85" text-anchor="middle" font-size="13" font-weight="500" fill="var(--_text)" dy="4.55">recentSearches()</text>
</g>
<g class="node" data-id="List" data-label="RecentSearchesComponent" data-shape="rectangle">
  <rect x="208.82750000000001" y="8" width="207.93399999999997" height="36.900000000000006" rx="0" ry="0" fill="var(--_node-fill)" stroke="var(--_node-stroke)" stroke-width="0.75" />
  <text x="312.79449999999997" y="26.450000000000003" text-anchor="middle" font-size="13" font-weight="500" fill="var(--_text)" dy="4.55">RecentSearchesComponent</text>
</g>
<g class="node" data-id="Navigate" data-label="navigateToSearch() — parses the stored URL" data-shape="rectangle">
  <rect x="160.29199999999997" y="181.5" width="305.00500000000005" height="36.900000000000006" rx="0" ry="0" fill="var(--_node-fill)" stroke="var(--_node-stroke)" stroke-width="0.75" />
  <text x="312.79449999999997" y="199.95" text-anchor="middle" font-size="13" font-weight="500" fill="var(--_text)" dy="4.55">navigateToSearch() — parses the stored URL</text>
</g>
</svg>`,chart:`flowchart TD
    Store["UserSettingsStore"] -- "records each run search" --> History["recentSearches()"]
    List["RecentSearchesComponent"] -- "reads recentSearches()" --> History
    List -- "itemClick(search)" --> Navigate["navigateToSearch() — parses the stored URL"]
    List -- "delete({item, index})" --> Store`}),`
`,(0,n.jsxs)(t.p,{children:[`Reopening a recent search and deleting one both work exactly like their `,(0,n.jsx)(t.a,{href:`/atomic-angular/bookmarks-and-searches/saved-searches#how-it-works`,children:`saved
searches`}),` counterparts — the two components are effectively the same list
shape over two different backing arrays.`]}),`
`,(0,n.jsx)(t.h2,{id:`keyboard`,children:`Keyboard`}),`
`,(0,n.jsxs)(t.p,{children:[`The list is a `,(0,n.jsx)(t.strong,{children:`single tab stop`}),`: `,(0,n.jsx)(t.code,{children:`Tab`}),` enters it, and the keys below do the rest. Saved searches, bookmarks and
`,(0,n.jsx)(t.a,{href:`/atomic-angular/collections-and-labels/collections`,children:`collections`}),` share this behaviour — they are the same list.`]}),`
`,(0,n.jsxs)(t.ul,{children:[`
`,(0,n.jsxs)(t.li,{children:[(0,n.jsx)(t.code,{children:`↑`}),` / `,(0,n.jsx)(t.code,{children:`↓`}),` move from one row to the next.`]}),`
`,(0,n.jsxs)(t.li,{children:[(0,n.jsx)(t.code,{children:`Enter`}),` (or `,(0,n.jsx)(t.code,{children:`Space`}),`) opens the row, as a click does.`]}),`
`,(0,n.jsxs)(t.li,{children:[(0,n.jsx)(t.code,{children:`Delete`}),` removes it, as the cross does — and `,(0,n.jsx)(t.code,{children:`Backspace`}),` too on a Mac, whose keyboard has no dedicated
`,(0,n.jsx)(t.code,{children:`Delete`}),` key.`]}),`
`]}),`
`,(0,n.jsxs)(t.p,{children:[`Nothing in a bare list says so, which is why the interface does, `,(0,n.jsx)(t.strong,{children:`only while the keyboard focus is in the list`}),`
(a mouse click on a row never shows it):`]}),`
`,(0,n.jsxs)(t.ul,{children:[`
`,(0,n.jsxs)(t.li,{children:[`the row grows by one line that reads "Press `,(0,n.jsx)(t.code,{children:`Del`}),` to delete", the key drawn as a keycap, while its tag and
cross stay centred on the whole row;`]}),`
`,(0,n.jsx)(t.li,{children:`the footer, to the left of "See all", reads "↑ ↓ to navigate" and "Enter to open", the keys drawn as keycaps.`}),`
`]}),`
`,(0,n.jsxs)(t.p,{children:[`A screen reader is told differently, so that nothing is announced twice: the row carries the delete sentence as
its description (read when the row takes focus), and the footer hint is hidden from assistive technology since the
listbox already announces its own navigation. All of it is translated (`,(0,n.jsx)(t.code,{children:`en`}),`, `,(0,n.jsx)(t.code,{children:`fr`}),`, `,(0,n.jsx)(t.code,{children:`de`}),`).`]}),`
`,(0,n.jsx)(t.h2,{id:`options`,children:`Options`}),`
`,(0,n.jsx)(c,{type:{options:{type:`SearchesConfig`,description:`{ itemsPerPage?, showLoadMore?, routerLink? }, merged over RECENT_SEARCHES_CONFIG's default (10 items, load-more shown, /recent-searches).`}}}),`
`,(0,n.jsx)(t.h2,{id:`whats-next`,children:`What's next`}),`
`,(0,n.jsx)(i,{children:(0,n.jsx)(r,{title:`Saved searches`,href:`/atomic-angular/bookmarks-and-searches/saved-searches`,children:(0,n.jsx)(t.p,{children:`The explicitly-named counterpart — a starred toggle and a save dialog.`})})})]})}function c(e={}){let{wrapper:t}=e.components||{};return t?(0,n.jsx)(t,{...e,children:(0,n.jsx)(s,{...e})}):s(e)}function l(e,t){throw Error(`Expected `+(t?`component`:`object`)+" `"+e+"` to be defined: you likely forgot to import, pass, or provide it.")}export{i as _markdown,c as default,r as frontmatter,a as structuredData,o as toc};