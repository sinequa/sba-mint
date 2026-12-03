import{r as e}from"./rolldown-runtime-XKyaHtl9.js";import{t}from"./jsx-runtime-LKYXHABd.js";var n=e(t()),r={title:`Bookmarks`,description:`A starred toggle button on any document, and a paginated list of the user's bookmarks — reopening one re-runs the query it came from to land back on the exact record.`,icon:`Bookmark`},i=`

Bookmarking marks a single document for later, independently of any collection or label. \`<bookmark-button>\`
is the toggle a result row or a preview header shows; \`<bookmarks>\` is the paginated list of everything the
user has bookmarked.

## Minimal example [#minimal-example]

<CodeSample id="bookmarks-basic" title="A bookmark toggle on a result row">
  <Lang value="angular">
    \`\`\`ts title="result-row.component.ts"
    import { Component, input } from "@angular/core";
    import { BookmarkButtonComponent } from "@sinequa/atomic-angular";
    import type { Article } from "@sinequa/atomic";

    @Component({
      selector: "result-row",
      imports: [BookmarkButtonComponent],
      template: \`<bookmark-button [article]="article()" />\`,
    })
    export class ResultRowComponent {
      readonly article = input.required<Article>();
    }
    \`\`\`
  </Lang>
</CodeSample>

The button reads its own pressed state from \`UserSettingsStore.isBookmarked(article)\` — there is nothing else
to wire for the toggle itself to reflect reality after a bookmark is added elsewhere in the app.

## How it works [#how-it-works]

<Mermaid
  svg="<svg xmlns=&#x22;http://www.w3.org/2000/svg&#x22; viewBox=&#x22;0 0 591.0701666666666 512.5&#x22; width=&#x22;591.0701666666666&#x22; height=&#x22;512.5&#x22; style=&#x22;--bg:var(--color-fd-card);--fg:var(--color-fd-foreground);--line:var(--color-fd-muted-foreground);--accent:var(--color-fd-primary);--muted:var(--color-fd-muted-foreground);--surface:var(--color-fd-secondary);--border:color-mix(in oklab, var(--color-fd-muted-foreground) 70%, var(--color-fd-border))&#x22;>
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
<polyline class=&#x22;edge&#x22; data-from=&#x22;Button&#x22; data-to=&#x22;Store&#x22; data-style=&#x22;solid&#x22; data-arrow-start=&#x22;false&#x22; data-arrow-end=&#x22;true&#x22; data-label=&#x22;isBookmarked(article)&#x22; points=&#x22;76.32333333333332,186.10000000000002 76.32333333333332,234.10000000000002 70.91166666666669,234.10000000000002 70.91166666666669,302.40000000000003 162.91675000000004,302.40000000000003 162.91675000000004,302.40000000000003&#x22; fill=&#x22;none&#x22; stroke=&#x22;var(--_line)&#x22; stroke-width=&#x22;1&#x22; marker-end=&#x22;url(#arrowhead)&#x22; />
<polyline class=&#x22;edge&#x22; data-from=&#x22;User&#x22; data-to=&#x22;Button&#x22; data-style=&#x22;solid&#x22; data-arrow-start=&#x22;false&#x22; data-arrow-end=&#x22;true&#x22; data-label=&#x22;click&#x22; points=&#x22;110.48499999999996,44.900000000000006 110.48499999999996,149.2&#x22; fill=&#x22;none&#x22; stroke=&#x22;var(--_line)&#x22; stroke-width=&#x22;1&#x22; marker-end=&#x22;url(#arrowhead)&#x22; />
<polyline class=&#x22;edge&#x22; data-from=&#x22;Button&#x22; data-to=&#x22;Store&#x22; data-style=&#x22;solid&#x22; data-arrow-start=&#x22;false&#x22; data-arrow-end=&#x22;true&#x22; data-label=&#x22;bookmark()/unbookmark()&#x22; points=&#x22;144.64666666666665,186.10000000000002 144.64666666666665,234.10000000000002 205.60566666666668,234.10000000000002 205.60566666666668,302.40000000000003 200.82125000000005,302.40000000000003 200.82125000000005,302.40000000000003&#x22; fill=&#x22;none&#x22; stroke=&#x22;var(--_line)&#x22; stroke-width=&#x22;1&#x22; marker-end=&#x22;url(#arrowhead)&#x22; />
<polyline class=&#x22;edge&#x22; data-from=&#x22;Store&#x22; data-to=&#x22;Backend&#x22; data-style=&#x22;solid&#x22; data-arrow-start=&#x22;false&#x22; data-arrow-end=&#x22;true&#x22; data-label=&#x22;persists&#x22; points=&#x22;200.82125000000005,339.3 200.82125000000008,455.6000000000001&#x22; fill=&#x22;none&#x22; stroke=&#x22;var(--_line)&#x22; stroke-width=&#x22;1&#x22; marker-end=&#x22;url(#arrowhead)&#x22; />
<polyline class=&#x22;edge&#x22; data-from=&#x22;List&#x22; data-to=&#x22;Store&#x22; data-style=&#x22;solid&#x22; data-arrow-start=&#x22;false&#x22; data-arrow-end=&#x22;true&#x22; data-label=&#x22;reads bookmarks()&#x22; points=&#x22;360.72600000000006,186.10000000000002 360.72600000000006,210.10000000000002 333.0256666666667,210.10000000000002 333.0256666666667,278.40000000000003 238.72575000000006,278.40000000000003 238.72575000000006,302.40000000000003&#x22; fill=&#x22;none&#x22; stroke=&#x22;var(--_line)&#x22; stroke-width=&#x22;1&#x22; marker-end=&#x22;url(#arrowhead)&#x22; />
<polyline class=&#x22;edge&#x22; data-from=&#x22;List&#x22; data-to=&#x22;Search&#x22; data-style=&#x22;solid&#x22; data-arrow-start=&#x22;false&#x22; data-arrow-end=&#x22;true&#x22; data-label=&#x22;itemClick(bookmark)&#x22; points=&#x22;419.1693333333334,186.10000000000002 419.1693333333334,210.10000000000002 446.8696666666667,210.10000000000002 446.8696666666667,302.40000000000003&#x22; fill=&#x22;none&#x22; stroke=&#x22;var(--_line)&#x22; stroke-width=&#x22;1&#x22; marker-end=&#x22;url(#arrowhead)&#x22; />
<polyline class=&#x22;edge&#x22; data-from=&#x22;Search&#x22; data-to=&#x22;Fallback&#x22; data-style=&#x22;solid&#x22; data-arrow-start=&#x22;false&#x22; data-arrow-end=&#x22;true&#x22; data-label=&#x22;no record found&#x22; points=&#x22;446.8696666666667,339.3 446.8696666666667,455.6000000000001&#x22; fill=&#x22;none&#x22; stroke=&#x22;var(--_line)&#x22; stroke-width=&#x22;1&#x22; marker-end=&#x22;url(#arrowhead)&#x22; />
<g class=&#x22;edge-label&#x22; data-from=&#x22;Button&#x22; data-to=&#x22;Store&#x22; data-label=&#x22;isBookmarked(article)&#x22;>
  <rect x=&#x22;9.411666666666683&#x22; y=&#x22;241.1&#x22; width=&#x22;122.19400000000003&#x22; height=&#x22;30.3&#x22; rx=&#x22;2&#x22; ry=&#x22;2&#x22; fill=&#x22;var(--bg)&#x22; stroke=&#x22;var(--_inner-stroke)&#x22; stroke-width=&#x22;1&#x22; />
  <text x=&#x22;70.5086666666667&#x22; y=&#x22;256.25&#x22; text-anchor=&#x22;middle&#x22; font-size=&#x22;11&#x22; font-weight=&#x22;400&#x22; fill=&#x22;var(--_text-sec)&#x22; dy=&#x22;3.8499999999999996&#x22;>isBookmarked(article)</text>
</g>
<g class=&#x22;edge-label&#x22; data-from=&#x22;User&#x22; data-to=&#x22;Button&#x22; data-label=&#x22;click&#x22;>
  <rect x=&#x22;89.98499999999996&#x22; y=&#x22;87.9&#x22; width=&#x22;40.221999999999994&#x22; height=&#x22;30.3&#x22; rx=&#x22;2&#x22; ry=&#x22;2&#x22; fill=&#x22;var(--bg)&#x22; stroke=&#x22;var(--_inner-stroke)&#x22; stroke-width=&#x22;1&#x22; />
  <text x=&#x22;110.09599999999995&#x22; y=&#x22;103.05000000000001&#x22; text-anchor=&#x22;middle&#x22; font-size=&#x22;11&#x22; font-weight=&#x22;400&#x22; fill=&#x22;var(--_text-sec)&#x22; dy=&#x22;3.8499999999999996&#x22;>click</text>
</g>
<g class=&#x22;edge-label&#x22; data-from=&#x22;Button&#x22; data-to=&#x22;Store&#x22; data-label=&#x22;bookmark()/unbookmark()&#x22;>
  <rect x=&#x22;135.60566666666668&#x22; y=&#x22;241.1&#x22; width=&#x22;139.42000000000002&#x22; height=&#x22;30.3&#x22; rx=&#x22;2&#x22; ry=&#x22;2&#x22; fill=&#x22;var(--bg)&#x22; stroke=&#x22;var(--_inner-stroke)&#x22; stroke-width=&#x22;1&#x22; />
  <text x=&#x22;205.3156666666667&#x22; y=&#x22;256.25&#x22; text-anchor=&#x22;middle&#x22; font-size=&#x22;11&#x22; font-weight=&#x22;400&#x22; fill=&#x22;var(--_text-sec)&#x22; dy=&#x22;3.8499999999999996&#x22;>bookmark()/unbookmark()</text>
</g>
<g class=&#x22;edge-label&#x22; data-from=&#x22;Store&#x22; data-to=&#x22;Backend&#x22; data-label=&#x22;persists&#x22;>
  <rect x=&#x22;172.32125000000008&#x22; y=&#x22;394.30000000000007&#x22; width=&#x22;56.854000000000006&#x22; height=&#x22;30.3&#x22; rx=&#x22;2&#x22; ry=&#x22;2&#x22; fill=&#x22;var(--bg)&#x22; stroke=&#x22;var(--_inner-stroke)&#x22; stroke-width=&#x22;1&#x22; />
  <text x=&#x22;200.74825000000007&#x22; y=&#x22;409.45000000000005&#x22; text-anchor=&#x22;middle&#x22; font-size=&#x22;11&#x22; font-weight=&#x22;400&#x22; fill=&#x22;var(--_text-sec)&#x22; dy=&#x22;3.8499999999999996&#x22;>persists</text>
</g>
<g class=&#x22;edge-label&#x22; data-from=&#x22;List&#x22; data-to=&#x22;Store&#x22; data-label=&#x22;reads bookmarks()&#x22;>
  <rect x=&#x22;279.0256666666667&#x22; y=&#x22;217.10000000000002&#x22; width=&#x22;107.34400000000001&#x22; height=&#x22;30.3&#x22; rx=&#x22;2&#x22; ry=&#x22;2&#x22; fill=&#x22;var(--bg)&#x22; stroke=&#x22;var(--_inner-stroke)&#x22; stroke-width=&#x22;1&#x22; />
  <text x=&#x22;332.69766666666675&#x22; y=&#x22;232.25000000000003&#x22; text-anchor=&#x22;middle&#x22; font-size=&#x22;11&#x22; font-weight=&#x22;400&#x22; fill=&#x22;var(--_text-sec)&#x22; dy=&#x22;3.8499999999999996&#x22;>reads bookmarks()</text>
</g>
<g class=&#x22;edge-label&#x22; data-from=&#x22;List&#x22; data-to=&#x22;Search&#x22; data-label=&#x22;itemClick(bookmark)&#x22;>
  <rect x=&#x22;390.3696666666667&#x22; y=&#x22;217.10000000000002&#x22; width=&#x22;112.69000000000001&#x22; height=&#x22;30.3&#x22; rx=&#x22;2&#x22; ry=&#x22;2&#x22; fill=&#x22;var(--bg)&#x22; stroke=&#x22;var(--_inner-stroke)&#x22; stroke-width=&#x22;1&#x22; />
  <text x=&#x22;446.71466666666674&#x22; y=&#x22;232.25000000000003&#x22; text-anchor=&#x22;middle&#x22; font-size=&#x22;11&#x22; font-weight=&#x22;400&#x22; fill=&#x22;var(--_text-sec)&#x22; dy=&#x22;3.8499999999999996&#x22;>itemClick(bookmark)</text>
</g>
<g class=&#x22;edge-label&#x22; data-from=&#x22;Search&#x22; data-to=&#x22;Fallback&#x22; data-label=&#x22;no record found&#x22;>
  <rect x=&#x22;400.3696666666667&#x22; y=&#x22;370.30000000000007&#x22; width=&#x22;92.49400000000001&#x22; height=&#x22;30.3&#x22; rx=&#x22;2&#x22; ry=&#x22;2&#x22; fill=&#x22;var(--bg)&#x22; stroke=&#x22;var(--_inner-stroke)&#x22; stroke-width=&#x22;1&#x22; />
  <text x=&#x22;446.61666666666673&#x22; y=&#x22;385.45000000000005&#x22; text-anchor=&#x22;middle&#x22; font-size=&#x22;11&#x22; font-weight=&#x22;400&#x22; fill=&#x22;var(--_text-sec)&#x22; dy=&#x22;3.8499999999999996&#x22;>no record found</text>
</g>
<g class=&#x22;node&#x22; data-id=&#x22;Button&#x22; data-label=&#x22;BookmarkButtonComponent&#x22; data-shape=&#x22;rectangle&#x22;>
  <rect x=&#x22;8&#x22; y=&#x22;149.2&#x22; width=&#x22;204.96999999999994&#x22; height=&#x22;36.900000000000006&#x22; rx=&#x22;0&#x22; ry=&#x22;0&#x22; fill=&#x22;var(--_node-fill)&#x22; stroke=&#x22;var(--_node-stroke)&#x22; stroke-width=&#x22;0.75&#x22; />
  <text x=&#x22;110.48499999999997&#x22; y=&#x22;167.64999999999998&#x22; text-anchor=&#x22;middle&#x22; font-size=&#x22;13&#x22; font-weight=&#x22;500&#x22; fill=&#x22;var(--_text)&#x22; dy=&#x22;4.55&#x22;>BookmarkButtonComponent</text>
</g>
<g class=&#x22;node&#x22; data-id=&#x22;Store&#x22; data-label=&#x22;UserSettingsStore&#x22; data-shape=&#x22;rectangle&#x22;>
  <rect x=&#x22;125.01225000000005&#x22; y=&#x22;302.40000000000003&#x22; width=&#x22;151.618&#x22; height=&#x22;36.900000000000006&#x22; rx=&#x22;0&#x22; ry=&#x22;0&#x22; fill=&#x22;var(--_node-fill)&#x22; stroke=&#x22;var(--_node-stroke)&#x22; stroke-width=&#x22;0.75&#x22; />
  <text x=&#x22;200.82125000000005&#x22; y=&#x22;320.85&#x22; text-anchor=&#x22;middle&#x22; font-size=&#x22;13&#x22; font-weight=&#x22;500&#x22; fill=&#x22;var(--_text)&#x22; dy=&#x22;4.55&#x22;>UserSettingsStore</text>
</g>
<g class=&#x22;node&#x22; data-id=&#x22;User&#x22; data-label=&#x22;User&#x22; data-shape=&#x22;rectangle&#x22;>
  <rect x=&#x22;74.68999999999997&#x22; y=&#x22;8&#x22; width=&#x22;71.59&#x22; height=&#x22;36.900000000000006&#x22; rx=&#x22;0&#x22; ry=&#x22;0&#x22; fill=&#x22;var(--_node-fill)&#x22; stroke=&#x22;var(--_node-stroke)&#x22; stroke-width=&#x22;0.75&#x22; />
  <text x=&#x22;110.48499999999997&#x22; y=&#x22;26.450000000000003&#x22; text-anchor=&#x22;middle&#x22; font-size=&#x22;13&#x22; font-weight=&#x22;500&#x22; fill=&#x22;var(--_text)&#x22; dy=&#x22;4.55&#x22;>User</text>
</g>
<g class=&#x22;node&#x22; data-id=&#x22;Backend&#x22; data-label=&#x22;Backend&#x22; data-shape=&#x22;rectangle&#x22;>
  <rect x=&#x22;153.17025000000007&#x22; y=&#x22;455.6000000000001&#x22; width=&#x22;95.30199999999999&#x22; height=&#x22;36.900000000000006&#x22; rx=&#x22;0&#x22; ry=&#x22;0&#x22; fill=&#x22;var(--_node-fill)&#x22; stroke=&#x22;var(--_node-stroke)&#x22; stroke-width=&#x22;0.75&#x22; />
  <text x=&#x22;200.82125000000008&#x22; y=&#x22;474.05000000000007&#x22; text-anchor=&#x22;middle&#x22; font-size=&#x22;13&#x22; font-weight=&#x22;500&#x22; fill=&#x22;var(--_text)&#x22; dy=&#x22;4.55&#x22;>Backend</text>
</g>
<g class=&#x22;node&#x22; data-id=&#x22;List&#x22; data-label=&#x22;BookmarksComponent&#x22; data-shape=&#x22;rectangle&#x22;>
  <rect x=&#x22;302.2826666666667&#x22; y=&#x22;149.2&#x22; width=&#x22;175.32999999999996&#x22; height=&#x22;36.900000000000006&#x22; rx=&#x22;0&#x22; ry=&#x22;0&#x22; fill=&#x22;var(--_node-fill)&#x22; stroke=&#x22;var(--_node-stroke)&#x22; stroke-width=&#x22;0.75&#x22; />
  <text x=&#x22;389.9476666666667&#x22; y=&#x22;167.64999999999998&#x22; text-anchor=&#x22;middle&#x22; font-size=&#x22;13&#x22; font-weight=&#x22;500&#x22; fill=&#x22;var(--_text)&#x22; dy=&#x22;4.55&#x22;>BookmarksComponent</text>
</g>
<g class=&#x22;node&#x22; data-id=&#x22;Search&#x22; data-label=&#x22;re-run bookmark.queryName, filter on id&#x22; data-shape=&#x22;rectangle&#x22;>
  <rect x=&#x22;310.6691666666668&#x22; y=&#x22;302.40000000000003&#x22; width=&#x22;272.4009999999999&#x22; height=&#x22;36.900000000000006&#x22; rx=&#x22;0&#x22; ry=&#x22;0&#x22; fill=&#x22;var(--_node-fill)&#x22; stroke=&#x22;var(--_node-stroke)&#x22; stroke-width=&#x22;0.75&#x22; />
  <text x=&#x22;446.8696666666667&#x22; y=&#x22;320.85&#x22; text-anchor=&#x22;middle&#x22; font-size=&#x22;13&#x22; font-weight=&#x22;500&#x22; fill=&#x22;var(--_text)&#x22; dy=&#x22;4.55&#x22;>re-run bookmark.queryName, filter on id</text>
</g>
<g class=&#x22;node&#x22; data-id=&#x22;Fallback&#x22; data-label=&#x22;re-run the app's default query instead&#x22; data-shape=&#x22;rectangle&#x22;>
  <rect x=&#x22;317.7086666666668&#x22; y=&#x22;455.6000000000001&#x22; width=&#x22;258.32199999999995&#x22; height=&#x22;36.900000000000006&#x22; rx=&#x22;0&#x22; ry=&#x22;0&#x22; fill=&#x22;var(--_node-fill)&#x22; stroke=&#x22;var(--_node-stroke)&#x22; stroke-width=&#x22;0.75&#x22; />
  <text x=&#x22;446.8696666666667&#x22; y=&#x22;474.05000000000007&#x22; text-anchor=&#x22;middle&#x22; font-size=&#x22;13&#x22; font-weight=&#x22;500&#x22; fill=&#x22;var(--_text)&#x22; dy=&#x22;4.55&#x22;>re-run the app&#39;s default query instead</text>
</g>
</svg>"
  chart="flowchart TD
    Button[&#x22;BookmarkButtonComponent&#x22;] -- &#x22;isBookmarked(article)&#x22; --> Store[&#x22;UserSettingsStore&#x22;]
    User -- click --> Button
    Button -- &#x22;bookmark()/unbookmark()&#x22; --> Store
    Store -- persists --> Backend

    List[&#x22;BookmarksComponent&#x22;] -- &#x22;reads bookmarks()&#x22; --> Store
    List -- &#x22;itemClick(bookmark)&#x22; --> Search[&#x22;re-run bookmark.queryName, filter on id&#x22;]
    Search -- &#x22;no record found&#x22; --> Fallback[&#x22;re-run the app's default query instead&#x22;]"
/>

Opening a bookmark from the list is a **search**, not a direct navigation to a stored document: \`<bookmarks>\`
re-runs the query the bookmark was made from (\`bookmark.queryName\`), filtered to that document's id, and makes
the first matching record the current article (\`SelectionService.setCurrentArticle\`). When that query no longer returns the record — the source query was
removed from the app, say — it falls back to the app's default query before giving up and warning the user the
bookmark looks outdated.

## Keyboard [#keyboard]

Same list, same keys as [recent searches](/atomic-angular/bookmarks-and-searches/recent-searches#keyboard): \`↑\` / \`↓\` to move, \`Enter\` to open, \`Delete\` to remove
(\`Backspace\` too on a Mac). While the keyboard focus is in the list, the focused row and the footer say so — a
mouse click never shows it.

## Options [#options]

<TypeTable
  type="{
  article: { type: &#x22;Article&#x22;, description: &#x22;BookmarkButtonComponent, required. The document the toggle bookmarks.&#x22; },
  variant: { type: &#x22;ButtonVariants[\\&#x22;variant\\&#x22;]&#x22;, default: '&#x22;tertiary&#x22;', description: &#x22;BookmarkButtonComponent.&#x22; },
  size: { type: &#x22;ButtonVariants[\\&#x22;size\\&#x22;]&#x22;, default: '&#x22;md&#x22;', description: &#x22;BookmarkButtonComponent.&#x22; },
  tabIndex: {
    type: &#x22;number | undefined&#x22;,
    description:
      &#x22;BookmarkButtonComponent. Forwarded to the inner native button — needed when a caller manages focus itself (a roving tabindex, an @angular/aria grid cell), since the host custom element itself is never focusable.&#x22;,
  },
  options: {
    type: &#x22;BookmarksConfig&#x22;,
    description: &#x22;BookmarksComponent. { itemsPerPage?, showLoadMore?, routerLink? }, merged over BOOKMARKS_CONFIG's default (10 items, load-more shown, /bookmarks).&#x22;,
  },
}"
/>

## Pitfalls [#pitfalls]

<Accordions>
  <Accordion title="A roving-tabindex list of bookmark buttons has an extra tab stop per card">
    \`<bookmark-button>\` is a custom element; only the native \`<button>\` inside it is focusable, and a caller that
    manages focus itself (an \`@angular/aria\` grid, a manual roving tabindex) can move focus onto it but not remove
    it from the natural tab order on top of that. Set \`[tabIndex]="-1"\` (or whatever the roving pattern expects)
    explicitly rather than assuming the host element's own absence from the DOM tabindex chain is enough.
  </Accordion>

  <Accordion title="Opening an old bookmark shows a &#x22;this bookmark looks outdated&#x22; warning">
    Expected once the record it points to is genuinely gone from both the original query and the app's default
    query — not a bug in the list itself. The warning is the fallback path's own signal that neither search found
    the document, distinct from a bookmark that simply has not loaded yet.
  </Accordion>
</Accordions>

## What's next [#whats-next]

<Cards>
  <Card title="Saved searches" href="/atomic-angular/bookmarks-and-searches/saved-searches">
    Name and reopen a whole search — text, filters and all — rather than a single document.
  </Card>

  <Card title="Recent searches" href="/atomic-angular/bookmarks-and-searches/recent-searches">
    The same list, populated automatically from search history.
  </Card>
</Cards>
`,a={contents:[{heading:void 0,content:"Bookmarking marks a single document for later, independently of any collection or label. `<bookmark-button>`\nis the toggle a result row or a preview header shows; `<bookmarks>` is the paginated list of everything the\nuser has bookmarked."},{heading:`minimal-example`,content:"The button reads its own pressed state from `UserSettingsStore.isBookmarked(article)` — there is nothing else\nto wire for the toggle itself to reflect reality after a bookmark is added elsewhere in the app."},{heading:`how-it-works`,content:"Opening a bookmark from the list is a **search**, not a direct navigation to a stored document: `<bookmarks>`\nre-runs the query the bookmark was made from (`bookmark.queryName`), filtered to that document's id, and makes\nthe first matching record the current article (`SelectionService.setCurrentArticle`). When that query no longer returns the record — the source query was\nremoved from the app, say — it falls back to the app's default query before giving up and warning the user the\nbookmark looks outdated."},{heading:`keyboard`,content:"Same list, same keys as recent searches: `↑` / `↓` to move, `Enter` to open, `Delete` to remove\n(`Backspace` too on a Mac). While the keyboard focus is in the list, the focused row and the footer say so — a\nmouse click never shows it."},{heading:`options`,content:`<TypeTable
  type="{
  article: { type: &#x22;Article&#x22;, description: &#x22;BookmarkButtonComponent, required. The document the toggle bookmarks.&#x22; },
  variant: { type: &#x22;ButtonVariants[\\&#x22;variant\\&#x22;]&#x22;, default: '&#x22;tertiary&#x22;', description: &#x22;BookmarkButtonComponent.&#x22; },
  size: { type: &#x22;ButtonVariants[\\&#x22;size\\&#x22;]&#x22;, default: '&#x22;md&#x22;', description: &#x22;BookmarkButtonComponent.&#x22; },
  tabIndex: {
    type: &#x22;number | undefined&#x22;,
    description:
      &#x22;BookmarkButtonComponent. Forwarded to the inner native button — needed when a caller manages focus itself (a roving tabindex, an @angular/aria grid cell), since the host custom element itself is never focusable.&#x22;,
  },
  options: {
    type: &#x22;BookmarksConfig&#x22;,
    description: &#x22;BookmarksComponent. { itemsPerPage?, showLoadMore?, routerLink? }, merged over BOOKMARKS_CONFIG's default (10 items, load-more shown, /bookmarks).&#x22;,
  },
}"
/>`},{heading:`pitfalls`,content:'`<bookmark-button>` is a custom element; only the native `<button>` inside it is focusable, and a caller that\nmanages focus itself (an `@angular/aria` grid, a manual roving tabindex) can move focus onto it but not remove\nit from the natural tab order on top of that. Set `[tabIndex]="-1"` (or whatever the roving pattern expects)\nexplicitly rather than assuming the host element\'s own absence from the DOM tabindex chain is enough.'},{heading:`pitfalls`,content:`Expected once the record it points to is genuinely gone from both the original query and the app's default
query — not a bug in the list itself. The warning is the fallback path's own signal that neither search found
the document, distinct from a bookmark that simply has not loaded yet.`},{heading:`whats-next`,content:`Name and reopen a whole search — text, filters and all — rather than a single document.`},{heading:`whats-next`,content:`The same list, populated automatically from search history.`}],headings:[{id:`minimal-example`,content:`Minimal example`},{id:`how-it-works`,content:`How it works`},{id:`keyboard`,content:`Keyboard`},{id:`options`,content:`Options`},{id:`pitfalls`,content:`Pitfalls`},{id:`whats-next`,content:`What's next`}]},o=[{depth:2,url:`#minimal-example`,title:(0,n.jsx)(n.Fragment,{children:`Minimal example`})},{depth:2,url:`#how-it-works`,title:(0,n.jsx)(n.Fragment,{children:`How it works`})},{depth:2,url:`#keyboard`,title:(0,n.jsx)(n.Fragment,{children:`Keyboard`})},{depth:2,url:`#options`,title:(0,n.jsx)(n.Fragment,{children:`Options`})},{depth:2,url:`#pitfalls`,title:(0,n.jsx)(n.Fragment,{children:`Pitfalls`})},{depth:2,url:`#whats-next`,title:(0,n.jsx)(n.Fragment,{children:`What's next`})}];function s(e){let t={a:`a`,code:`code`,h2:`h2`,p:`p`,pre:`pre`,span:`span`,strong:`strong`,...e.components},{Accordion:r,Accordions:i,Card:a,Cards:o,CodeSample:s,Lang:c,Mermaid:u,TypeTable:d}=t;return r||l(`Accordion`,!0),i||l(`Accordions`,!0),a||l(`Card`,!0),o||l(`Cards`,!0),s||l(`CodeSample`,!0),c||l(`Lang`,!0),u||l(`Mermaid`,!0),d||l(`TypeTable`,!0),(0,n.jsxs)(n.Fragment,{children:[(0,n.jsxs)(t.p,{children:[`Bookmarking marks a single document for later, independently of any collection or label. `,(0,n.jsx)(t.code,{children:`<bookmark-button>`}),`
is the toggle a result row or a preview header shows; `,(0,n.jsx)(t.code,{children:`<bookmarks>`}),` is the paginated list of everything the
user has bookmarked.`]}),`
`,(0,n.jsx)(t.h2,{id:`minimal-example`,children:`Minimal example`}),`
`,(0,n.jsx)(s,{id:`bookmarks-basic`,title:`A bookmark toggle on a result row`,children:(0,n.jsx)(c,{value:`angular`,children:(0,n.jsx)(n.Fragment,{children:(0,n.jsx)(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-light":`#24292e`,"--shiki-dark":`#e1e4e8`,"--shiki-light-bg":`#fff`,"--shiki-dark-bg":`#24292e`},tabIndex:`0`,title:`result-row.component.ts`,icon:`<svg viewBox="0 0 24 24"><path d="M1.125 0C.502 0 0 .502 0 1.125v21.75C0 23.498.502 24 1.125 24h21.75c.623 0 1.125-.502 1.125-1.125V1.125C24 .502 23.498 0 22.875 0zm17.363 9.75c.612 0 1.154.037 1.627.111a6.38 6.38 0 0 1 1.306.34v2.458a3.95 3.95 0 0 0-.643-.361 5.093 5.093 0 0 0-.717-.26 5.453 5.453 0 0 0-1.426-.2c-.3 0-.573.028-.819.086a2.1 2.1 0 0 0-.623.242c-.17.104-.3.229-.393.374a.888.888 0 0 0-.14.49c0 .196.053.373.156.529.104.156.252.304.443.444s.423.276.696.41c.273.135.582.274.926.416.47.197.892.407 1.266.628.374.222.695.473.963.753.268.279.472.598.614.957.142.359.214.776.214 1.253 0 .657-.125 1.21-.373 1.656a3.033 3.033 0 0 1-1.012 1.085 4.38 4.38 0 0 1-1.487.596c-.566.12-1.163.18-1.79.18a9.916 9.916 0 0 1-1.84-.164 5.544 5.544 0 0 1-1.512-.493v-2.63a5.033 5.033 0 0 0 3.237 1.2c.333 0 .624-.03.872-.09.249-.06.456-.144.623-.25.166-.108.29-.234.373-.38a1.023 1.023 0 0 0-.074-1.089 2.12 2.12 0 0 0-.537-.5 5.597 5.597 0 0 0-.807-.444 27.72 27.72 0 0 0-1.007-.436c-.918-.383-1.602-.852-2.053-1.405-.45-.553-.676-1.222-.676-2.005 0-.614.123-1.141.369-1.582.246-.441.58-.804 1.004-1.089a4.494 4.494 0 0 1 1.47-.629 7.536 7.536 0 0 1 1.77-.201zm-15.113.188h9.563v2.166H9.506v9.646H6.789v-9.646H3.375z" fill="currentColor" /></svg>`,children:(0,n.jsxs)(t.code,{children:[(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`import`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` { Component, input } `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`from`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:` "@angular/core"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`;`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`import`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` { BookmarkButtonComponent } `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`from`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:` "@sinequa/atomic-angular"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`;`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`import`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:` type`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` { Article } `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`from`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:` "@sinequa/atomic"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`;`})]}),`
`,(0,n.jsx)(t.span,{className:`line`}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`@`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:`Component`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`({`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`  selector: `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`"result-row"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`,`})]}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`  imports: [BookmarkButtonComponent],`})}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`  template: `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:'`<bookmark-button [article]="article()" />`'}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`,`})]}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`})`})}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`export`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:` class`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:` ResultRowComponent`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` {`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`  readonly`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#E36209`,"--shiki-dark":`#FFAB70`},children:` article`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:` =`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` input.`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:`required`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`<`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:`Article`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`>();`})]}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`}`})})]})})})})}),`
`,(0,n.jsxs)(t.p,{children:[`The button reads its own pressed state from `,(0,n.jsx)(t.code,{children:`UserSettingsStore.isBookmarked(article)`}),` — there is nothing else
to wire for the toggle itself to reflect reality after a bookmark is added elsewhere in the app.`]}),`
`,(0,n.jsx)(t.h2,{id:`how-it-works`,children:`How it works`}),`
`,(0,n.jsx)(u,{svg:`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 591.0701666666666 512.5" width="591.0701666666666" height="512.5" style="--bg:var(--color-fd-card);--fg:var(--color-fd-foreground);--line:var(--color-fd-muted-foreground);--accent:var(--color-fd-primary);--muted:var(--color-fd-muted-foreground);--surface:var(--color-fd-secondary);--border:color-mix(in oklab, var(--color-fd-muted-foreground) 70%, var(--color-fd-border))">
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
<polyline class="edge" data-from="Button" data-to="Store" data-style="solid" data-arrow-start="false" data-arrow-end="true" data-label="isBookmarked(article)" points="76.32333333333332,186.10000000000002 76.32333333333332,234.10000000000002 70.91166666666669,234.10000000000002 70.91166666666669,302.40000000000003 162.91675000000004,302.40000000000003 162.91675000000004,302.40000000000003" fill="none" stroke="var(--_line)" stroke-width="1" marker-end="url(#arrowhead)" />
<polyline class="edge" data-from="User" data-to="Button" data-style="solid" data-arrow-start="false" data-arrow-end="true" data-label="click" points="110.48499999999996,44.900000000000006 110.48499999999996,149.2" fill="none" stroke="var(--_line)" stroke-width="1" marker-end="url(#arrowhead)" />
<polyline class="edge" data-from="Button" data-to="Store" data-style="solid" data-arrow-start="false" data-arrow-end="true" data-label="bookmark()/unbookmark()" points="144.64666666666665,186.10000000000002 144.64666666666665,234.10000000000002 205.60566666666668,234.10000000000002 205.60566666666668,302.40000000000003 200.82125000000005,302.40000000000003 200.82125000000005,302.40000000000003" fill="none" stroke="var(--_line)" stroke-width="1" marker-end="url(#arrowhead)" />
<polyline class="edge" data-from="Store" data-to="Backend" data-style="solid" data-arrow-start="false" data-arrow-end="true" data-label="persists" points="200.82125000000005,339.3 200.82125000000008,455.6000000000001" fill="none" stroke="var(--_line)" stroke-width="1" marker-end="url(#arrowhead)" />
<polyline class="edge" data-from="List" data-to="Store" data-style="solid" data-arrow-start="false" data-arrow-end="true" data-label="reads bookmarks()" points="360.72600000000006,186.10000000000002 360.72600000000006,210.10000000000002 333.0256666666667,210.10000000000002 333.0256666666667,278.40000000000003 238.72575000000006,278.40000000000003 238.72575000000006,302.40000000000003" fill="none" stroke="var(--_line)" stroke-width="1" marker-end="url(#arrowhead)" />
<polyline class="edge" data-from="List" data-to="Search" data-style="solid" data-arrow-start="false" data-arrow-end="true" data-label="itemClick(bookmark)" points="419.1693333333334,186.10000000000002 419.1693333333334,210.10000000000002 446.8696666666667,210.10000000000002 446.8696666666667,302.40000000000003" fill="none" stroke="var(--_line)" stroke-width="1" marker-end="url(#arrowhead)" />
<polyline class="edge" data-from="Search" data-to="Fallback" data-style="solid" data-arrow-start="false" data-arrow-end="true" data-label="no record found" points="446.8696666666667,339.3 446.8696666666667,455.6000000000001" fill="none" stroke="var(--_line)" stroke-width="1" marker-end="url(#arrowhead)" />
<g class="edge-label" data-from="Button" data-to="Store" data-label="isBookmarked(article)">
  <rect x="9.411666666666683" y="241.1" width="122.19400000000003" height="30.3" rx="2" ry="2" fill="var(--bg)" stroke="var(--_inner-stroke)" stroke-width="1" />
  <text x="70.5086666666667" y="256.25" text-anchor="middle" font-size="11" font-weight="400" fill="var(--_text-sec)" dy="3.8499999999999996">isBookmarked(article)</text>
</g>
<g class="edge-label" data-from="User" data-to="Button" data-label="click">
  <rect x="89.98499999999996" y="87.9" width="40.221999999999994" height="30.3" rx="2" ry="2" fill="var(--bg)" stroke="var(--_inner-stroke)" stroke-width="1" />
  <text x="110.09599999999995" y="103.05000000000001" text-anchor="middle" font-size="11" font-weight="400" fill="var(--_text-sec)" dy="3.8499999999999996">click</text>
</g>
<g class="edge-label" data-from="Button" data-to="Store" data-label="bookmark()/unbookmark()">
  <rect x="135.60566666666668" y="241.1" width="139.42000000000002" height="30.3" rx="2" ry="2" fill="var(--bg)" stroke="var(--_inner-stroke)" stroke-width="1" />
  <text x="205.3156666666667" y="256.25" text-anchor="middle" font-size="11" font-weight="400" fill="var(--_text-sec)" dy="3.8499999999999996">bookmark()/unbookmark()</text>
</g>
<g class="edge-label" data-from="Store" data-to="Backend" data-label="persists">
  <rect x="172.32125000000008" y="394.30000000000007" width="56.854000000000006" height="30.3" rx="2" ry="2" fill="var(--bg)" stroke="var(--_inner-stroke)" stroke-width="1" />
  <text x="200.74825000000007" y="409.45000000000005" text-anchor="middle" font-size="11" font-weight="400" fill="var(--_text-sec)" dy="3.8499999999999996">persists</text>
</g>
<g class="edge-label" data-from="List" data-to="Store" data-label="reads bookmarks()">
  <rect x="279.0256666666667" y="217.10000000000002" width="107.34400000000001" height="30.3" rx="2" ry="2" fill="var(--bg)" stroke="var(--_inner-stroke)" stroke-width="1" />
  <text x="332.69766666666675" y="232.25000000000003" text-anchor="middle" font-size="11" font-weight="400" fill="var(--_text-sec)" dy="3.8499999999999996">reads bookmarks()</text>
</g>
<g class="edge-label" data-from="List" data-to="Search" data-label="itemClick(bookmark)">
  <rect x="390.3696666666667" y="217.10000000000002" width="112.69000000000001" height="30.3" rx="2" ry="2" fill="var(--bg)" stroke="var(--_inner-stroke)" stroke-width="1" />
  <text x="446.71466666666674" y="232.25000000000003" text-anchor="middle" font-size="11" font-weight="400" fill="var(--_text-sec)" dy="3.8499999999999996">itemClick(bookmark)</text>
</g>
<g class="edge-label" data-from="Search" data-to="Fallback" data-label="no record found">
  <rect x="400.3696666666667" y="370.30000000000007" width="92.49400000000001" height="30.3" rx="2" ry="2" fill="var(--bg)" stroke="var(--_inner-stroke)" stroke-width="1" />
  <text x="446.61666666666673" y="385.45000000000005" text-anchor="middle" font-size="11" font-weight="400" fill="var(--_text-sec)" dy="3.8499999999999996">no record found</text>
</g>
<g class="node" data-id="Button" data-label="BookmarkButtonComponent" data-shape="rectangle">
  <rect x="8" y="149.2" width="204.96999999999994" height="36.900000000000006" rx="0" ry="0" fill="var(--_node-fill)" stroke="var(--_node-stroke)" stroke-width="0.75" />
  <text x="110.48499999999997" y="167.64999999999998" text-anchor="middle" font-size="13" font-weight="500" fill="var(--_text)" dy="4.55">BookmarkButtonComponent</text>
</g>
<g class="node" data-id="Store" data-label="UserSettingsStore" data-shape="rectangle">
  <rect x="125.01225000000005" y="302.40000000000003" width="151.618" height="36.900000000000006" rx="0" ry="0" fill="var(--_node-fill)" stroke="var(--_node-stroke)" stroke-width="0.75" />
  <text x="200.82125000000005" y="320.85" text-anchor="middle" font-size="13" font-weight="500" fill="var(--_text)" dy="4.55">UserSettingsStore</text>
</g>
<g class="node" data-id="User" data-label="User" data-shape="rectangle">
  <rect x="74.68999999999997" y="8" width="71.59" height="36.900000000000006" rx="0" ry="0" fill="var(--_node-fill)" stroke="var(--_node-stroke)" stroke-width="0.75" />
  <text x="110.48499999999997" y="26.450000000000003" text-anchor="middle" font-size="13" font-weight="500" fill="var(--_text)" dy="4.55">User</text>
</g>
<g class="node" data-id="Backend" data-label="Backend" data-shape="rectangle">
  <rect x="153.17025000000007" y="455.6000000000001" width="95.30199999999999" height="36.900000000000006" rx="0" ry="0" fill="var(--_node-fill)" stroke="var(--_node-stroke)" stroke-width="0.75" />
  <text x="200.82125000000008" y="474.05000000000007" text-anchor="middle" font-size="13" font-weight="500" fill="var(--_text)" dy="4.55">Backend</text>
</g>
<g class="node" data-id="List" data-label="BookmarksComponent" data-shape="rectangle">
  <rect x="302.2826666666667" y="149.2" width="175.32999999999996" height="36.900000000000006" rx="0" ry="0" fill="var(--_node-fill)" stroke="var(--_node-stroke)" stroke-width="0.75" />
  <text x="389.9476666666667" y="167.64999999999998" text-anchor="middle" font-size="13" font-weight="500" fill="var(--_text)" dy="4.55">BookmarksComponent</text>
</g>
<g class="node" data-id="Search" data-label="re-run bookmark.queryName, filter on id" data-shape="rectangle">
  <rect x="310.6691666666668" y="302.40000000000003" width="272.4009999999999" height="36.900000000000006" rx="0" ry="0" fill="var(--_node-fill)" stroke="var(--_node-stroke)" stroke-width="0.75" />
  <text x="446.8696666666667" y="320.85" text-anchor="middle" font-size="13" font-weight="500" fill="var(--_text)" dy="4.55">re-run bookmark.queryName, filter on id</text>
</g>
<g class="node" data-id="Fallback" data-label="re-run the app's default query instead" data-shape="rectangle">
  <rect x="317.7086666666668" y="455.6000000000001" width="258.32199999999995" height="36.900000000000006" rx="0" ry="0" fill="var(--_node-fill)" stroke="var(--_node-stroke)" stroke-width="0.75" />
  <text x="446.8696666666667" y="474.05000000000007" text-anchor="middle" font-size="13" font-weight="500" fill="var(--_text)" dy="4.55">re-run the app&#39;s default query instead</text>
</g>
</svg>`,chart:`flowchart TD
    Button["BookmarkButtonComponent"] -- "isBookmarked(article)" --> Store["UserSettingsStore"]
    User -- click --> Button
    Button -- "bookmark()/unbookmark()" --> Store
    Store -- persists --> Backend

    List["BookmarksComponent"] -- "reads bookmarks()" --> Store
    List -- "itemClick(bookmark)" --> Search["re-run bookmark.queryName, filter on id"]
    Search -- "no record found" --> Fallback["re-run the app's default query instead"]`}),`
`,(0,n.jsxs)(t.p,{children:[`Opening a bookmark from the list is a `,(0,n.jsx)(t.strong,{children:`search`}),`, not a direct navigation to a stored document: `,(0,n.jsx)(t.code,{children:`<bookmarks>`}),`
re-runs the query the bookmark was made from (`,(0,n.jsx)(t.code,{children:`bookmark.queryName`}),`), filtered to that document's id, and makes
the first matching record the current article (`,(0,n.jsx)(t.code,{children:`SelectionService.setCurrentArticle`}),`). When that query no longer returns the record — the source query was
removed from the app, say — it falls back to the app's default query before giving up and warning the user the
bookmark looks outdated.`]}),`
`,(0,n.jsx)(t.h2,{id:`keyboard`,children:`Keyboard`}),`
`,(0,n.jsxs)(t.p,{children:[`Same list, same keys as `,(0,n.jsx)(t.a,{href:`/atomic-angular/bookmarks-and-searches/recent-searches#keyboard`,children:`recent searches`}),`: `,(0,n.jsx)(t.code,{children:`↑`}),` / `,(0,n.jsx)(t.code,{children:`↓`}),` to move, `,(0,n.jsx)(t.code,{children:`Enter`}),` to open, `,(0,n.jsx)(t.code,{children:`Delete`}),` to remove
(`,(0,n.jsx)(t.code,{children:`Backspace`}),` too on a Mac). While the keyboard focus is in the list, the focused row and the footer say so — a
mouse click never shows it.`]}),`
`,(0,n.jsx)(t.h2,{id:`options`,children:`Options`}),`
`,(0,n.jsx)(d,{type:{article:{type:`Article`,description:`BookmarkButtonComponent, required. The document the toggle bookmarks.`},variant:{type:`ButtonVariants["variant"]`,default:`"tertiary"`,description:`BookmarkButtonComponent.`},size:{type:`ButtonVariants["size"]`,default:`"md"`,description:`BookmarkButtonComponent.`},tabIndex:{type:`number | undefined`,description:`BookmarkButtonComponent. Forwarded to the inner native button — needed when a caller manages focus itself (a roving tabindex, an @angular/aria grid cell), since the host custom element itself is never focusable.`},options:{type:`BookmarksConfig`,description:`BookmarksComponent. { itemsPerPage?, showLoadMore?, routerLink? }, merged over BOOKMARKS_CONFIG's default (10 items, load-more shown, /bookmarks).`}}}),`
`,(0,n.jsx)(t.h2,{id:`pitfalls`,children:`Pitfalls`}),`
`,(0,n.jsxs)(i,{children:[(0,n.jsx)(r,{title:`A roving-tabindex list of bookmark buttons has an extra tab stop per card`,children:(0,n.jsxs)(t.p,{children:[(0,n.jsx)(t.code,{children:`<bookmark-button>`}),` is a custom element; only the native `,(0,n.jsx)(t.code,{children:`<button>`}),` inside it is focusable, and a caller that
manages focus itself (an `,(0,n.jsx)(t.code,{children:`@angular/aria`}),` grid, a manual roving tabindex) can move focus onto it but not remove
it from the natural tab order on top of that. Set `,(0,n.jsx)(t.code,{children:`[tabIndex]="-1"`}),` (or whatever the roving pattern expects)
explicitly rather than assuming the host element's own absence from the DOM tabindex chain is enough.`]})}),(0,n.jsx)(r,{title:`Opening an old bookmark shows a "this bookmark looks outdated" warning`,children:(0,n.jsx)(t.p,{children:`Expected once the record it points to is genuinely gone from both the original query and the app's default
query — not a bug in the list itself. The warning is the fallback path's own signal that neither search found
the document, distinct from a bookmark that simply has not loaded yet.`})})]}),`
`,(0,n.jsx)(t.h2,{id:`whats-next`,children:`What's next`}),`
`,(0,n.jsxs)(o,{children:[(0,n.jsx)(a,{title:`Saved searches`,href:`/atomic-angular/bookmarks-and-searches/saved-searches`,children:(0,n.jsx)(t.p,{children:`Name and reopen a whole search — text, filters and all — rather than a single document.`})}),(0,n.jsx)(a,{title:`Recent searches`,href:`/atomic-angular/bookmarks-and-searches/recent-searches`,children:(0,n.jsx)(t.p,{children:`The same list, populated automatically from search history.`})})]})]})}function c(e={}){let{wrapper:t}=e.components||{};return t?(0,n.jsx)(t,{...e,children:(0,n.jsx)(s,{...e})}):s(e)}function l(e,t){throw Error(`Expected `+(t?`component`:`object`)+" `"+e+"` to be defined: you likely forgot to import, pass, or provide it.")}export{i as _markdown,c as default,r as frontmatter,a as structuredData,o as toc};