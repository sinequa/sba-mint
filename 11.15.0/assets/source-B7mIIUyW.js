import{r as e}from"./rolldown-runtime-XKyaHtl9.js";import{t}from"./jsx-runtime-LKYXHABd.js";var n=e(t()),r={title:`Saved searches`,description:`Name and store a whole search — text, filters, sort, everything the URL carries — behind a starred toggle button, and reopen it later from a paginated list.`,icon:`Star`},i=`

A bookmark remembers one document; a **saved search** remembers a whole search state — the query text, every
applied filter, the sort order — as the URL that reproduces it. \`<saved-search-popover>\` is the starred toggle
that saves or unsaves the *current* search in one click; \`<saved-searches>\` is the paginated list of everything
the user has saved.

<Callout title="Concept — a saved search is a URL">
  \`SavedSearchesService\` stores each saved search as its full URL (\`SearchItem.url\`), not as a structured filter
  object. Reopening one means navigating to that URL — \`navigateToSearch()\` parses it back into query params — so
  a saved search stays valid across app versions as long as the URL scheme itself does.
</Callout>

## Minimal example [#minimal-example]

<CodeSample id="saved-searches-toggle" title="A starred toggle for the current search">
  <Lang value="angular">
    \`\`\`ts title="search-toolbar.component.ts"
    import { Component, signal } from "@angular/core";
    import { SavedSearchPopover } from "@sinequa/atomic-angular";
    import type { SearchItem } from "@sinequa/atomic-angular";

    @Component({
      selector: "search-toolbar",
      imports: [SavedSearchPopover],
      template: \`
        <saved-search-popover [queryText]="searchInputText()" (onSavedSearch)="onSavedSearch($event)" />
      \`,
    })
    export class SearchToolbarComponent {
      protected readonly searchInputText = signal("quarterly report");

      protected onSavedSearch(search: SearchItem | undefined) {
        // Fires only when *unsaving* — saving happens inside the dialog the popover opens.
        console.log("Unsaved:", search);
      }
    }
    \`\`\`
  </Lang>
</CodeSample>

The popover reads whether the current search is already saved from \`UserSettingsStore.getSavedSearch(queryText)\`
— there is no separate "saved" input to keep in sync yourself.

## How it works [#how-it-works]

<Mermaid
  svg="<svg xmlns=&#x22;http://www.w3.org/2000/svg&#x22; viewBox=&#x22;0 0 991.2139999999998 460.79999999999995&#x22; width=&#x22;991.2139999999998&#x22; height=&#x22;460.79999999999995&#x22; style=&#x22;--bg:var(--color-fd-card);--fg:var(--color-fd-foreground);--line:var(--color-fd-muted-foreground);--accent:var(--color-fd-primary);--muted:var(--color-fd-muted-foreground);--surface:var(--color-fd-secondary);--border:color-mix(in oklab, var(--color-fd-muted-foreground) 70%, var(--color-fd-border))&#x22;>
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
<polyline class=&#x22;edge&#x22; data-from=&#x22;Popover&#x22; data-to=&#x22;Store&#x22; data-style=&#x22;solid&#x22; data-arrow-start=&#x22;false&#x22; data-arrow-end=&#x22;true&#x22; data-label=&#x22;already saved?&#x22; points=&#x22;214.86149999999998,44.900000000000006 214.86149999999998,80.9 50,80.9 50,403.9 326.45559999999995,403.9 326.45559999999995,409.9&#x22; fill=&#x22;none&#x22; stroke=&#x22;var(--_line)&#x22; stroke-width=&#x22;1&#x22; marker-end=&#x22;url(#arrowhead)&#x22; />
<polyline class=&#x22;edge&#x22; data-from=&#x22;Popover&#x22; data-to=&#x22;Dialog&#x22; data-style=&#x22;solid&#x22; data-arrow-start=&#x22;false&#x22; data-arrow-end=&#x22;true&#x22; data-label=&#x22;not saved: opens&#x22; points=&#x22;259.0645,44.900000000000006 259.06449999999995,161.2&#x22; fill=&#x22;none&#x22; stroke=&#x22;var(--_line)&#x22; stroke-width=&#x22;1&#x22; marker-end=&#x22;url(#arrowhead)&#x22; />
<polyline class=&#x22;edge&#x22; data-from=&#x22;Dialog&#x22; data-to=&#x22;Service&#x22; data-style=&#x22;solid&#x22; data-arrow-start=&#x22;false&#x22; data-arrow-end=&#x22;true&#x22; data-label=&#x22;confirm(name)&#x22; points=&#x22;259.06449999999995,198.10000000000002 259.0644999999999,331&#x22; fill=&#x22;none&#x22; stroke=&#x22;var(--_line)&#x22; stroke-width=&#x22;1&#x22; marker-end=&#x22;url(#arrowhead)&#x22; />
<polyline class=&#x22;edge&#x22; data-from=&#x22;Popover&#x22; data-to=&#x22;Service2&#x22; data-style=&#x22;solid&#x22; data-arrow-start=&#x22;false&#x22; data-arrow-end=&#x22;true&#x22; data-label=&#x22;already saved: unsaves directly&#x22; points=&#x22;303.2675,44.900000000000006 303.2675,80.9 482.6144999999999,80.9 482.6144999999999,248.4&#x22; fill=&#x22;none&#x22; stroke=&#x22;var(--_line)&#x22; stroke-width=&#x22;1&#x22; marker-end=&#x22;url(#arrowhead)&#x22; />
<polyline class=&#x22;edge&#x22; data-from=&#x22;Service&#x22; data-to=&#x22;Store&#x22; data-style=&#x22;solid&#x22; data-arrow-start=&#x22;false&#x22; data-arrow-end=&#x22;true&#x22; points=&#x22;259.0644999999999,367.9 259.0644999999999,391.9 356.77919999999995,391.9 356.77919999999995,409.9&#x22; fill=&#x22;none&#x22; stroke=&#x22;var(--_line)&#x22; stroke-width=&#x22;1&#x22; marker-end=&#x22;url(#arrowhead)&#x22; />
<polyline class=&#x22;edge&#x22; data-from=&#x22;Service2&#x22; data-to=&#x22;Store&#x22; data-style=&#x22;solid&#x22; data-arrow-start=&#x22;false&#x22; data-arrow-end=&#x22;true&#x22; points=&#x22;482.6144999999999,285.29999999999995 482.6144999999999,379.9 387.10279999999995,379.9 387.10279999999995,409.9&#x22; fill=&#x22;none&#x22; stroke=&#x22;var(--_line)&#x22; stroke-width=&#x22;1&#x22; marker-end=&#x22;url(#arrowhead)&#x22; />
<polyline class=&#x22;edge&#x22; data-from=&#x22;List&#x22; data-to=&#x22;Store&#x22; data-style=&#x22;solid&#x22; data-arrow-start=&#x22;false&#x22; data-arrow-end=&#x22;true&#x22; data-label=&#x22;reads savedSearches()&#x22; points=&#x22;736.9978333333331,285.29999999999995 736.9978333333331,323.59999999999997 711.6074999999997,323.59999999999997 711.6074999999997,391.9 417.42639999999994,391.9 417.42639999999994,409.9&#x22; fill=&#x22;none&#x22; stroke=&#x22;var(--_line)&#x22; stroke-width=&#x22;1&#x22; marker-end=&#x22;url(#arrowhead)&#x22; />
<polyline class=&#x22;edge&#x22; data-from=&#x22;List&#x22; data-to=&#x22;Navigate&#x22; data-style=&#x22;solid&#x22; data-arrow-start=&#x22;false&#x22; data-arrow-end=&#x22;true&#x22; data-label=&#x22;itemClick(search)&#x22; points=&#x22;805.3211666666665,285.29999999999995 805.3211666666665,323.59999999999997 830.7114999999999,323.59999999999997 830.7114999999998,409.9&#x22; fill=&#x22;none&#x22; stroke=&#x22;var(--_line)&#x22; stroke-width=&#x22;1&#x22; marker-end=&#x22;url(#arrowhead)&#x22; />
<g class=&#x22;edge-label&#x22; data-from=&#x22;Popover&#x22; data-to=&#x22;Store&#x22; data-label=&#x22;already saved?&#x22;>
  <rect x=&#x22;4&#x22; y=&#x22;366.59999999999997&#x22; width=&#x22;91.9&#x22; height=&#x22;30.3&#x22; rx=&#x22;2&#x22; ry=&#x22;2&#x22; fill=&#x22;var(--bg)&#x22; stroke=&#x22;var(--_inner-stroke)&#x22; stroke-width=&#x22;1&#x22; />
  <text x=&#x22;49.95&#x22; y=&#x22;381.74999999999994&#x22; text-anchor=&#x22;middle&#x22; font-size=&#x22;11&#x22; font-weight=&#x22;400&#x22; fill=&#x22;var(--_text-sec)&#x22; dy=&#x22;3.8499999999999996&#x22;>already saved?</text>
</g>
<g class=&#x22;edge-label&#x22; data-from=&#x22;Popover&#x22; data-to=&#x22;Dialog&#x22; data-label=&#x22;not saved: opens&#x22;>
  <rect x=&#x22;210.06449999999995&#x22; y=&#x22;87.9&#x22; width=&#x22;97.24600000000001&#x22; height=&#x22;30.3&#x22; rx=&#x22;2&#x22; ry=&#x22;2&#x22; fill=&#x22;var(--bg)&#x22; stroke=&#x22;var(--_inner-stroke)&#x22; stroke-width=&#x22;1&#x22; />
  <text x=&#x22;258.68749999999994&#x22; y=&#x22;103.05000000000001&#x22; text-anchor=&#x22;middle&#x22; font-size=&#x22;11&#x22; font-weight=&#x22;400&#x22; fill=&#x22;var(--_text-sec)&#x22; dy=&#x22;3.8499999999999996&#x22;>not saved: opens</text>
</g>
<g class=&#x22;edge-label&#x22; data-from=&#x22;Dialog&#x22; data-to=&#x22;Service&#x22; data-label=&#x22;confirm(name)&#x22;>
  <rect x=&#x22;217.56449999999995&#x22; y=&#x22;257.7&#x22; width=&#x22;82.99000000000001&#x22; height=&#x22;30.3&#x22; rx=&#x22;2&#x22; ry=&#x22;2&#x22; fill=&#x22;var(--bg)&#x22; stroke=&#x22;var(--_inner-stroke)&#x22; stroke-width=&#x22;1&#x22; />
  <text x=&#x22;259.05949999999996&#x22; y=&#x22;272.84999999999997&#x22; text-anchor=&#x22;middle&#x22; font-size=&#x22;11&#x22; font-weight=&#x22;400&#x22; fill=&#x22;var(--_text-sec)&#x22; dy=&#x22;3.8499999999999996&#x22;>confirm(name)</text>
</g>
<g class=&#x22;edge-label&#x22; data-from=&#x22;Popover&#x22; data-to=&#x22;Service2&#x22; data-label=&#x22;already saved: unsaves directly&#x22;>
  <rect x=&#x22;397.6144999999999&#x22; y=&#x22;87.9&#x22; width=&#x22;169.12&#x22; height=&#x22;30.3&#x22; rx=&#x22;2&#x22; ry=&#x22;2&#x22; fill=&#x22;var(--bg)&#x22; stroke=&#x22;var(--_inner-stroke)&#x22; stroke-width=&#x22;1&#x22; />
  <text x=&#x22;482.1744999999999&#x22; y=&#x22;103.05000000000001&#x22; text-anchor=&#x22;middle&#x22; font-size=&#x22;11&#x22; font-weight=&#x22;400&#x22; fill=&#x22;var(--_text-sec)&#x22; dy=&#x22;3.8499999999999996&#x22;>already saved: unsaves directly</text>
</g>
<g class=&#x22;edge-label&#x22; data-from=&#x22;List&#x22; data-to=&#x22;Store&#x22; data-label=&#x22;reads savedSearches()&#x22;>
  <rect x=&#x22;645.6074999999997&#x22; y=&#x22;330.59999999999997&#x22; width=&#x22;131.10400000000004&#x22; height=&#x22;30.3&#x22; rx=&#x22;2&#x22; ry=&#x22;2&#x22; fill=&#x22;var(--bg)&#x22; stroke=&#x22;var(--_inner-stroke)&#x22; stroke-width=&#x22;1&#x22; />
  <text x=&#x22;711.1594999999998&#x22; y=&#x22;345.74999999999994&#x22; text-anchor=&#x22;middle&#x22; font-size=&#x22;11&#x22; font-weight=&#x22;400&#x22; fill=&#x22;var(--_text-sec)&#x22; dy=&#x22;3.8499999999999996&#x22;>reads savedSearches()</text>
</g>
<g class=&#x22;edge-label&#x22; data-from=&#x22;List&#x22; data-to=&#x22;Navigate&#x22; data-label=&#x22;itemClick(search)&#x22;>
  <rect x=&#x22;780.7114999999999&#x22; y=&#x22;330.59999999999997&#x22; width=&#x22;99.62200000000001&#x22; height=&#x22;30.3&#x22; rx=&#x22;2&#x22; ry=&#x22;2&#x22; fill=&#x22;var(--bg)&#x22; stroke=&#x22;var(--_inner-stroke)&#x22; stroke-width=&#x22;1&#x22; />
  <text x=&#x22;830.5224999999999&#x22; y=&#x22;345.74999999999994&#x22; text-anchor=&#x22;middle&#x22; font-size=&#x22;11&#x22; font-weight=&#x22;400&#x22; fill=&#x22;var(--_text-sec)&#x22; dy=&#x22;3.8499999999999996&#x22;>itemClick(search)</text>
</g>
<g class=&#x22;node&#x22; data-id=&#x22;Popover&#x22; data-label=&#x22;SavedSearchPopover&#x22; data-shape=&#x22;rectangle&#x22;>
  <rect x=&#x22;170.6585&#x22; y=&#x22;8&#x22; width=&#x22;176.81199999999998&#x22; height=&#x22;36.900000000000006&#x22; rx=&#x22;0&#x22; ry=&#x22;0&#x22; fill=&#x22;var(--_node-fill)&#x22; stroke=&#x22;var(--_node-stroke)&#x22; stroke-width=&#x22;0.75&#x22; />
  <text x=&#x22;259.0645&#x22; y=&#x22;26.450000000000003&#x22; text-anchor=&#x22;middle&#x22; font-size=&#x22;13&#x22; font-weight=&#x22;500&#x22; fill=&#x22;var(--_text)&#x22; dy=&#x22;4.55&#x22;>SavedSearchPopover</text>
</g>
<g class=&#x22;node&#x22; data-id=&#x22;Store&#x22; data-label=&#x22;UserSettingsStore&#x22; data-shape=&#x22;rectangle&#x22;>
  <rect x=&#x22;296.13199999999995&#x22; y=&#x22;409.9&#x22; width=&#x22;151.618&#x22; height=&#x22;36.900000000000006&#x22; rx=&#x22;0&#x22; ry=&#x22;0&#x22; fill=&#x22;var(--_node-fill)&#x22; stroke=&#x22;var(--_node-stroke)&#x22; stroke-width=&#x22;0.75&#x22; />
  <text x=&#x22;371.9409999999999&#x22; y=&#x22;428.34999999999997&#x22; text-anchor=&#x22;middle&#x22; font-size=&#x22;13&#x22; font-weight=&#x22;500&#x22; fill=&#x22;var(--_text)&#x22; dy=&#x22;4.55&#x22;>UserSettingsStore</text>
</g>
<g class=&#x22;node&#x22; data-id=&#x22;Dialog&#x22; data-label=&#x22;SavedSearchDialog (SavedSearch.call)&#x22; data-shape=&#x22;rectangle&#x22;>
  <rect x=&#x22;119.89999999999998&#x22; y=&#x22;161.2&#x22; width=&#x22;278.32899999999995&#x22; height=&#x22;36.900000000000006&#x22; rx=&#x22;0&#x22; ry=&#x22;0&#x22; fill=&#x22;var(--_node-fill)&#x22; stroke=&#x22;var(--_node-stroke)&#x22; stroke-width=&#x22;0.75&#x22; />
  <text x=&#x22;259.06449999999995&#x22; y=&#x22;179.64999999999998&#x22; text-anchor=&#x22;middle&#x22; font-size=&#x22;13&#x22; font-weight=&#x22;500&#x22; fill=&#x22;var(--_text)&#x22; dy=&#x22;4.55&#x22;>SavedSearchDialog (SavedSearch.call)</text>
</g>
<g class=&#x22;node&#x22; data-id=&#x22;Service&#x22; data-label=&#x22;SavedSearchesService.saveSearch()&#x22; data-shape=&#x22;rectangle&#x22;>
  <rect x=&#x22;123.23449999999991&#x22; y=&#x22;331&#x22; width=&#x22;271.65999999999997&#x22; height=&#x22;36.900000000000006&#x22; rx=&#x22;0&#x22; ry=&#x22;0&#x22; fill=&#x22;var(--_node-fill)&#x22; stroke=&#x22;var(--_node-stroke)&#x22; stroke-width=&#x22;0.75&#x22; />
  <text x=&#x22;259.0644999999999&#x22; y=&#x22;349.45&#x22; text-anchor=&#x22;middle&#x22; font-size=&#x22;13&#x22; font-weight=&#x22;500&#x22; fill=&#x22;var(--_text)&#x22; dy=&#x22;4.55&#x22;>SavedSearchesService.saveSearch()</text>
</g>
<g class=&#x22;node&#x22; data-id=&#x22;Service2&#x22; data-label=&#x22;SavedSearchesService.deleteSavedSearch()&#x22; data-shape=&#x22;rectangle&#x22;>
  <rect x=&#x22;324.55449999999996&#x22; y=&#x22;248.4&#x22; width=&#x22;316.1199999999999&#x22; height=&#x22;36.900000000000006&#x22; rx=&#x22;0&#x22; ry=&#x22;0&#x22; fill=&#x22;var(--_node-fill)&#x22; stroke=&#x22;var(--_node-stroke)&#x22; stroke-width=&#x22;0.75&#x22; />
  <text x=&#x22;482.6144999999999&#x22; y=&#x22;266.85&#x22; text-anchor=&#x22;middle&#x22; font-size=&#x22;13&#x22; font-weight=&#x22;500&#x22; fill=&#x22;var(--_text)&#x22; dy=&#x22;4.55&#x22;>SavedSearchesService.deleteSavedSearch()</text>
</g>
<g class=&#x22;node&#x22; data-id=&#x22;List&#x22; data-label=&#x22;SavedSearchesComponent&#x22; data-shape=&#x22;rectangle&#x22;>
  <rect x=&#x22;668.6744999999999&#x22; y=&#x22;248.4&#x22; width=&#x22;204.96999999999997&#x22; height=&#x22;36.900000000000006&#x22; rx=&#x22;0&#x22; ry=&#x22;0&#x22; fill=&#x22;var(--_node-fill)&#x22; stroke=&#x22;var(--_node-stroke)&#x22; stroke-width=&#x22;0.75&#x22; />
  <text x=&#x22;771.1594999999999&#x22; y=&#x22;266.85&#x22; text-anchor=&#x22;middle&#x22; font-size=&#x22;13&#x22; font-weight=&#x22;500&#x22; fill=&#x22;var(--_text)&#x22; dy=&#x22;4.55&#x22;>SavedSearchesComponent</text>
</g>
<g class=&#x22;node&#x22; data-id=&#x22;Navigate&#x22; data-label=&#x22;navigateToSearch() — parses the stored URL&#x22; data-shape=&#x22;rectangle&#x22;>
  <rect x=&#x22;678.2089999999998&#x22; y=&#x22;409.9&#x22; width=&#x22;305.00500000000005&#x22; height=&#x22;36.900000000000006&#x22; rx=&#x22;0&#x22; ry=&#x22;0&#x22; fill=&#x22;var(--_node-fill)&#x22; stroke=&#x22;var(--_node-stroke)&#x22; stroke-width=&#x22;0.75&#x22; />
  <text x=&#x22;830.7114999999999&#x22; y=&#x22;428.34999999999997&#x22; text-anchor=&#x22;middle&#x22; font-size=&#x22;13&#x22; font-weight=&#x22;500&#x22; fill=&#x22;var(--_text)&#x22; dy=&#x22;4.55&#x22;>navigateToSearch() — parses the stored URL</text>
</g>
</svg>"
  chart="flowchart TD
    Popover[&#x22;SavedSearchPopover&#x22;] -- &#x22;already saved?&#x22; --> Store[&#x22;UserSettingsStore&#x22;]
    Popover -- &#x22;not saved: opens&#x22; --> Dialog[&#x22;SavedSearchDialog (SavedSearch.call)&#x22;]
    Dialog -- &#x22;confirm(name)&#x22; --> Service[&#x22;SavedSearchesService.saveSearch()&#x22;]
    Popover -- &#x22;already saved: unsaves directly&#x22; --> Service2[&#x22;SavedSearchesService.deleteSavedSearch()&#x22;]
    Service --> Store
    Service2 --> Store
    List[&#x22;SavedSearchesComponent&#x22;] -- &#x22;reads savedSearches()&#x22; --> Store
    List -- &#x22;itemClick(search)&#x22; --> Navigate[&#x22;navigateToSearch() — parses the stored URL&#x22;]"
/>

Saving and unsaving are asymmetric on purpose: saving needs a name, so it always goes through
\`SavedSearchDialog\`; unsaving an already-named search needs no further input, so the popover calls
\`SavedSearchesService.deleteSavedSearch()\` directly, with no confirmation dialog.

Audit: opening a saved search logs \`search.savedquery\` (detail \`savedquery\`: the saved search name) instead of a
plain \`search.text\`, and deleting one logs \`savedquery.delete\` (detail \`query\`), like VanillaSearch. The
\`Search_SavedQuery\` event is handed to \`QueryService.audit\` right before navigating, so the search fired by the
destination page carries it. Recent searches are not affected and stay \`Search_Text\`.

## Recipes [#recipes]

### The full list, with filter counts and relative dates [#the-full-list-with-filter-counts-and-relative-dates]

<CodeSample id="saved-searches-list" title="Every saved search, as a list">
  <Lang value="angular">
    \`\`\`ts title="sample.component.ts"
    import { Component } from "@angular/core";
    import { SavedSearchesComponent } from "@sinequa/atomic-angular";

    @Component({
      selector: "sample-component",
      imports: [SavedSearchesComponent],
      template: \`<saved-searches />\`,
    })
    export class SampleComponent {}
    \`\`\`
  </Lang>
</CodeSample>

Each row shows a badge with the number of applied filters and a relative date ("2 days ago"), both derived
from parsing the stored URL — nothing extra to compute on the caller's side.

### Naming and saving explicitly [#naming-and-saving-explicitly]

Calling \`SavedSearch\` directly — rather than through the popover — is useful from a custom "save" action that
is not a starred toggle.

<CodeSample id="saved-searches-explicit" title="A plain 'Save this search' button">
  <Lang value="angular">
    \`\`\`ts title="save-button.component.ts"
    import { Component, inject, Injector } from "@angular/core";
    import { SavedSearch } from "@sinequa/atomic-angular";

    @Component({
      selector: "save-button",
      template: \`<button (click)="save()">Save this search…</button>\`,
    })
    export class SaveButtonComponent {
      private readonly injector = inject(Injector);

      protected async save() {
        // Resolves once the dialog closes; "dialog-confirm" means the name was saved.
        const result = await SavedSearch.call("quarterly report", { injector: this.injector });
        if (result === "dialog-confirm") console.log("Saved");
      }
    }
    \`\`\`
  </Lang>
</CodeSample>

## Keyboard [#keyboard]

Same list, same keys as [recent searches](/atomic-angular/bookmarks-and-searches/recent-searches#keyboard): \`↑\` / \`↓\` to move, \`Enter\` to open, \`Delete\` to remove
(\`Backspace\` too on a Mac). While the keyboard focus is in the list, the focused row and the footer say so — a
mouse click never shows it.

## Options [#options]

<TypeTable
  type="{
  queryText: { type: &#x22;string&#x22;, default: '&#x22;&#x22;', description: &#x22;SavedSearchPopover. The current search's text, used to look it up among already-saved searches.&#x22; },
  onSavedSearch: { type: &#x22;OutputEmitterRef<SearchItem | undefined>&#x22;, description: &#x22;SavedSearchPopover. Fires only when unsaving — the SavedSearch call handles the save path internally.&#x22; },
  options: {
    type: &#x22;SearchesConfig&#x22;,
    description: &#x22;SavedSearchesComponent. { itemsPerPage?, showLoadMore?, routerLink? }, merged over SAVED_SEARCHES_CONFIG's default (10 items, load-more shown, /saved-searches).&#x22;,
  },
}"
/>

## Pitfalls [#pitfalls]

<Accordions>
  <Accordion title="The starred button never shows as already-saved, even right after saving">
    \`SavedSearchPopover.savedSearch\` recomputes from \`queryText()\` — confirm the same text that was passed to
    \`SavedSearch.call(...)\` is also what the popover's \`[queryText]\` input carries afterwards. A popover bound to a
    signal that changed shape between the two (trimmed differently, say) will not find a match even though the
    search was genuinely saved.
  </Accordion>

  <Accordion title="Deleting a saved search from the list removes the wrong row">
    \`SavedSearchesComponent.onDelete\` deletes by the **index into the raw \`userSettingsStore.savedSearches()\`
    array** (\`ListPanelDeleteEvent.index\`), not by any value comparison — this is handled correctly by the
    component itself, but a custom list built the same way must delete by that same index, not by matching on
    \`url\` or \`label\` (two saved searches can legitimately share a display label).
  </Accordion>
</Accordions>

## What's next [#whats-next]

<Cards>
  <Card title="Recent searches" href="/atomic-angular/bookmarks-and-searches/recent-searches">
    The same list shape, populated automatically instead of explicitly saved.
  </Card>

  <Card title="Bookmarks" href="/atomic-angular/bookmarks-and-searches/bookmarks">
    Remembering a single document instead of a whole search.
  </Card>
</Cards>
`,a={contents:[{heading:void 0,content:"A bookmark remembers one document; a **saved search** remembers a whole search state — the query text, every\napplied filter, the sort order — as the URL that reproduces it. `<saved-search-popover>` is the starred toggle\nthat saves or unsaves the *current* search in one click; `<saved-searches>` is the paginated list of everything\nthe user has saved."},{heading:void 0,content:"`SavedSearchesService` stores each saved search as its full URL (`SearchItem.url`), not as a structured filter\nobject. Reopening one means navigating to that URL — `navigateToSearch()` parses it back into query params — so\na saved search stays valid across app versions as long as the URL scheme itself does."},{heading:`minimal-example`,content:'The popover reads whether the current search is already saved from `UserSettingsStore.getSavedSearch(queryText)`\n— there is no separate "saved" input to keep in sync yourself.'},{heading:`how-it-works`,content:"Saving and unsaving are asymmetric on purpose: saving needs a name, so it always goes through\n`SavedSearchDialog`; unsaving an already-named search needs no further input, so the popover calls\n`SavedSearchesService.deleteSavedSearch()` directly, with no confirmation dialog."},{heading:`how-it-works`,content:"Audit: opening a saved search logs `search.savedquery` (detail `savedquery`: the saved search name) instead of a\nplain `search.text`, and deleting one logs `savedquery.delete` (detail `query`), like VanillaSearch. The\n`Search_SavedQuery` event is handed to `QueryService.audit` right before navigating, so the search fired by the\ndestination page carries it. Recent searches are not affected and stay `Search_Text`."},{heading:`the-full-list-with-filter-counts-and-relative-dates`,content:`Each row shows a badge with the number of applied filters and a relative date ("2 days ago"), both derived
from parsing the stored URL — nothing extra to compute on the caller's side.`},{heading:`naming-and-saving-explicitly`,content:'Calling `SavedSearch` directly — rather than through the popover — is useful from a custom "save" action that\nis not a starred toggle.'},{heading:`keyboard`,content:"Same list, same keys as recent searches: `↑` / `↓` to move, `Enter` to open, `Delete` to remove\n(`Backspace` too on a Mac). While the keyboard focus is in the list, the focused row and the footer say so — a\nmouse click never shows it."},{heading:`options`,content:`<TypeTable
  type="{
  queryText: { type: &#x22;string&#x22;, default: '&#x22;&#x22;', description: &#x22;SavedSearchPopover. The current search's text, used to look it up among already-saved searches.&#x22; },
  onSavedSearch: { type: &#x22;OutputEmitterRef<SearchItem | undefined>&#x22;, description: &#x22;SavedSearchPopover. Fires only when unsaving — the SavedSearch call handles the save path internally.&#x22; },
  options: {
    type: &#x22;SearchesConfig&#x22;,
    description: &#x22;SavedSearchesComponent. { itemsPerPage?, showLoadMore?, routerLink? }, merged over SAVED_SEARCHES_CONFIG's default (10 items, load-more shown, /saved-searches).&#x22;,
  },
}"
/>`},{heading:`pitfalls`,content:"`SavedSearchPopover.savedSearch` recomputes from `queryText()` — confirm the same text that was passed to\n`SavedSearch.call(...)` is also what the popover's `[queryText]` input carries afterwards. A popover bound to a\nsignal that changed shape between the two (trimmed differently, say) will not find a match even though the\nsearch was genuinely saved."},{heading:`pitfalls`,content:"`SavedSearchesComponent.onDelete` deletes by the **index into the raw `userSettingsStore.savedSearches()`\narray** (`ListPanelDeleteEvent.index`), not by any value comparison — this is handled correctly by the\ncomponent itself, but a custom list built the same way must delete by that same index, not by matching on\n`url` or `label` (two saved searches can legitimately share a display label)."},{heading:`whats-next`,content:`The same list shape, populated automatically instead of explicitly saved.`},{heading:`whats-next`,content:`Remembering a single document instead of a whole search.`}],headings:[{id:`minimal-example`,content:`Minimal example`},{id:`how-it-works`,content:`How it works`},{id:`recipes`,content:`Recipes`},{id:`the-full-list-with-filter-counts-and-relative-dates`,content:`The full list, with filter counts and relative dates`},{id:`naming-and-saving-explicitly`,content:`Naming and saving explicitly`},{id:`keyboard`,content:`Keyboard`},{id:`options`,content:`Options`},{id:`pitfalls`,content:`Pitfalls`},{id:`whats-next`,content:`What's next`}]},o=[{depth:2,url:`#minimal-example`,title:(0,n.jsx)(n.Fragment,{children:`Minimal example`})},{depth:2,url:`#how-it-works`,title:(0,n.jsx)(n.Fragment,{children:`How it works`})},{depth:2,url:`#recipes`,title:(0,n.jsx)(n.Fragment,{children:`Recipes`})},{depth:3,url:`#the-full-list-with-filter-counts-and-relative-dates`,title:(0,n.jsx)(n.Fragment,{children:`The full list, with filter counts and relative dates`})},{depth:3,url:`#naming-and-saving-explicitly`,title:(0,n.jsx)(n.Fragment,{children:`Naming and saving explicitly`})},{depth:2,url:`#keyboard`,title:(0,n.jsx)(n.Fragment,{children:`Keyboard`})},{depth:2,url:`#options`,title:(0,n.jsx)(n.Fragment,{children:`Options`})},{depth:2,url:`#pitfalls`,title:(0,n.jsx)(n.Fragment,{children:`Pitfalls`})},{depth:2,url:`#whats-next`,title:(0,n.jsx)(n.Fragment,{children:`What's next`})}];function s(e){let t={a:`a`,code:`code`,em:`em`,h2:`h2`,h3:`h3`,p:`p`,pre:`pre`,span:`span`,strong:`strong`,...e.components},{Accordion:r,Accordions:i,Callout:a,Card:o,Cards:s,CodeSample:c,Lang:u,Mermaid:d,TypeTable:f}=t;return r||l(`Accordion`,!0),i||l(`Accordions`,!0),a||l(`Callout`,!0),o||l(`Card`,!0),s||l(`Cards`,!0),c||l(`CodeSample`,!0),u||l(`Lang`,!0),d||l(`Mermaid`,!0),f||l(`TypeTable`,!0),(0,n.jsxs)(n.Fragment,{children:[(0,n.jsxs)(t.p,{children:[`A bookmark remembers one document; a `,(0,n.jsx)(t.strong,{children:`saved search`}),` remembers a whole search state — the query text, every
applied filter, the sort order — as the URL that reproduces it. `,(0,n.jsx)(t.code,{children:`<saved-search-popover>`}),` is the starred toggle
that saves or unsaves the `,(0,n.jsx)(t.em,{children:`current`}),` search in one click; `,(0,n.jsx)(t.code,{children:`<saved-searches>`}),` is the paginated list of everything
the user has saved.`]}),`
`,(0,n.jsx)(a,{title:`Concept — a saved search is a URL`,children:(0,n.jsxs)(t.p,{children:[(0,n.jsx)(t.code,{children:`SavedSearchesService`}),` stores each saved search as its full URL (`,(0,n.jsx)(t.code,{children:`SearchItem.url`}),`), not as a structured filter
object. Reopening one means navigating to that URL — `,(0,n.jsx)(t.code,{children:`navigateToSearch()`}),` parses it back into query params — so
a saved search stays valid across app versions as long as the URL scheme itself does.`]})}),`
`,(0,n.jsx)(t.h2,{id:`minimal-example`,children:`Minimal example`}),`
`,(0,n.jsx)(c,{id:`saved-searches-toggle`,title:`A starred toggle for the current search`,children:(0,n.jsx)(u,{value:`angular`,children:(0,n.jsx)(n.Fragment,{children:(0,n.jsx)(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-light":`#24292e`,"--shiki-dark":`#e1e4e8`,"--shiki-light-bg":`#fff`,"--shiki-dark-bg":`#24292e`},tabIndex:`0`,title:`search-toolbar.component.ts`,icon:`<svg viewBox="0 0 24 24"><path d="M1.125 0C.502 0 0 .502 0 1.125v21.75C0 23.498.502 24 1.125 24h21.75c.623 0 1.125-.502 1.125-1.125V1.125C24 .502 23.498 0 22.875 0zm17.363 9.75c.612 0 1.154.037 1.627.111a6.38 6.38 0 0 1 1.306.34v2.458a3.95 3.95 0 0 0-.643-.361 5.093 5.093 0 0 0-.717-.26 5.453 5.453 0 0 0-1.426-.2c-.3 0-.573.028-.819.086a2.1 2.1 0 0 0-.623.242c-.17.104-.3.229-.393.374a.888.888 0 0 0-.14.49c0 .196.053.373.156.529.104.156.252.304.443.444s.423.276.696.41c.273.135.582.274.926.416.47.197.892.407 1.266.628.374.222.695.473.963.753.268.279.472.598.614.957.142.359.214.776.214 1.253 0 .657-.125 1.21-.373 1.656a3.033 3.033 0 0 1-1.012 1.085 4.38 4.38 0 0 1-1.487.596c-.566.12-1.163.18-1.79.18a9.916 9.916 0 0 1-1.84-.164 5.544 5.544 0 0 1-1.512-.493v-2.63a5.033 5.033 0 0 0 3.237 1.2c.333 0 .624-.03.872-.09.249-.06.456-.144.623-.25.166-.108.29-.234.373-.38a1.023 1.023 0 0 0-.074-1.089 2.12 2.12 0 0 0-.537-.5 5.597 5.597 0 0 0-.807-.444 27.72 27.72 0 0 0-1.007-.436c-.918-.383-1.602-.852-2.053-1.405-.45-.553-.676-1.222-.676-2.005 0-.614.123-1.141.369-1.582.246-.441.58-.804 1.004-1.089a4.494 4.494 0 0 1 1.47-.629 7.536 7.536 0 0 1 1.77-.201zm-15.113.188h9.563v2.166H9.506v9.646H6.789v-9.646H3.375z" fill="currentColor" /></svg>`,children:(0,n.jsxs)(t.code,{children:[(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`import`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` { Component, signal } `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`from`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:` "@angular/core"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`;`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`import`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` { SavedSearchPopover } `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`from`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:` "@sinequa/atomic-angular"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`;`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`import`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:` type`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` { SearchItem } `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`from`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:` "@sinequa/atomic-angular"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`;`})]}),`
`,(0,n.jsx)(t.span,{className:`line`}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`@`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:`Component`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`({`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`  selector: `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`"search-toolbar"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`,`})]}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`  imports: [SavedSearchPopover],`})}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`  template: `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:"`"})]}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`    <saved-search-popover [queryText]="searchInputText()" (onSavedSearch)="onSavedSearch($event)" />`})}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:"  `"}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`,`})]}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`})`})}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`export`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:` class`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:` SearchToolbarComponent`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` {`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`  protected`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:` readonly`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#E36209`,"--shiki-dark":`#FFAB70`},children:` searchInputText`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:` =`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:` signal`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`(`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`"quarterly report"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`);`})]}),`
`,(0,n.jsx)(t.span,{className:`line`}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`  protected`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:` onSavedSearch`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`(`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#E36209`,"--shiki-dark":`#FFAB70`},children:`search`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`:`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:` SearchItem`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:` |`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#005CC5`,"--shiki-dark":`#79B8FF`},children:` undefined`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`) {`})]}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#6A737D`,"--shiki-dark":`#6A737D`},children:`    // Fires only when *unsaving* — saving happens inside the dialog the popover opens.`})}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`    console.`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:`log`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`(`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`"Unsaved:"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`, search);`})]}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`  }`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`}`})})]})})})})}),`
`,(0,n.jsxs)(t.p,{children:[`The popover reads whether the current search is already saved from `,(0,n.jsx)(t.code,{children:`UserSettingsStore.getSavedSearch(queryText)`}),`
— there is no separate "saved" input to keep in sync yourself.`]}),`
`,(0,n.jsx)(t.h2,{id:`how-it-works`,children:`How it works`}),`
`,(0,n.jsx)(d,{svg:`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 991.2139999999998 460.79999999999995" width="991.2139999999998" height="460.79999999999995" style="--bg:var(--color-fd-card);--fg:var(--color-fd-foreground);--line:var(--color-fd-muted-foreground);--accent:var(--color-fd-primary);--muted:var(--color-fd-muted-foreground);--surface:var(--color-fd-secondary);--border:color-mix(in oklab, var(--color-fd-muted-foreground) 70%, var(--color-fd-border))">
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
<polyline class="edge" data-from="Popover" data-to="Store" data-style="solid" data-arrow-start="false" data-arrow-end="true" data-label="already saved?" points="214.86149999999998,44.900000000000006 214.86149999999998,80.9 50,80.9 50,403.9 326.45559999999995,403.9 326.45559999999995,409.9" fill="none" stroke="var(--_line)" stroke-width="1" marker-end="url(#arrowhead)" />
<polyline class="edge" data-from="Popover" data-to="Dialog" data-style="solid" data-arrow-start="false" data-arrow-end="true" data-label="not saved: opens" points="259.0645,44.900000000000006 259.06449999999995,161.2" fill="none" stroke="var(--_line)" stroke-width="1" marker-end="url(#arrowhead)" />
<polyline class="edge" data-from="Dialog" data-to="Service" data-style="solid" data-arrow-start="false" data-arrow-end="true" data-label="confirm(name)" points="259.06449999999995,198.10000000000002 259.0644999999999,331" fill="none" stroke="var(--_line)" stroke-width="1" marker-end="url(#arrowhead)" />
<polyline class="edge" data-from="Popover" data-to="Service2" data-style="solid" data-arrow-start="false" data-arrow-end="true" data-label="already saved: unsaves directly" points="303.2675,44.900000000000006 303.2675,80.9 482.6144999999999,80.9 482.6144999999999,248.4" fill="none" stroke="var(--_line)" stroke-width="1" marker-end="url(#arrowhead)" />
<polyline class="edge" data-from="Service" data-to="Store" data-style="solid" data-arrow-start="false" data-arrow-end="true" points="259.0644999999999,367.9 259.0644999999999,391.9 356.77919999999995,391.9 356.77919999999995,409.9" fill="none" stroke="var(--_line)" stroke-width="1" marker-end="url(#arrowhead)" />
<polyline class="edge" data-from="Service2" data-to="Store" data-style="solid" data-arrow-start="false" data-arrow-end="true" points="482.6144999999999,285.29999999999995 482.6144999999999,379.9 387.10279999999995,379.9 387.10279999999995,409.9" fill="none" stroke="var(--_line)" stroke-width="1" marker-end="url(#arrowhead)" />
<polyline class="edge" data-from="List" data-to="Store" data-style="solid" data-arrow-start="false" data-arrow-end="true" data-label="reads savedSearches()" points="736.9978333333331,285.29999999999995 736.9978333333331,323.59999999999997 711.6074999999997,323.59999999999997 711.6074999999997,391.9 417.42639999999994,391.9 417.42639999999994,409.9" fill="none" stroke="var(--_line)" stroke-width="1" marker-end="url(#arrowhead)" />
<polyline class="edge" data-from="List" data-to="Navigate" data-style="solid" data-arrow-start="false" data-arrow-end="true" data-label="itemClick(search)" points="805.3211666666665,285.29999999999995 805.3211666666665,323.59999999999997 830.7114999999999,323.59999999999997 830.7114999999998,409.9" fill="none" stroke="var(--_line)" stroke-width="1" marker-end="url(#arrowhead)" />
<g class="edge-label" data-from="Popover" data-to="Store" data-label="already saved?">
  <rect x="4" y="366.59999999999997" width="91.9" height="30.3" rx="2" ry="2" fill="var(--bg)" stroke="var(--_inner-stroke)" stroke-width="1" />
  <text x="49.95" y="381.74999999999994" text-anchor="middle" font-size="11" font-weight="400" fill="var(--_text-sec)" dy="3.8499999999999996">already saved?</text>
</g>
<g class="edge-label" data-from="Popover" data-to="Dialog" data-label="not saved: opens">
  <rect x="210.06449999999995" y="87.9" width="97.24600000000001" height="30.3" rx="2" ry="2" fill="var(--bg)" stroke="var(--_inner-stroke)" stroke-width="1" />
  <text x="258.68749999999994" y="103.05000000000001" text-anchor="middle" font-size="11" font-weight="400" fill="var(--_text-sec)" dy="3.8499999999999996">not saved: opens</text>
</g>
<g class="edge-label" data-from="Dialog" data-to="Service" data-label="confirm(name)">
  <rect x="217.56449999999995" y="257.7" width="82.99000000000001" height="30.3" rx="2" ry="2" fill="var(--bg)" stroke="var(--_inner-stroke)" stroke-width="1" />
  <text x="259.05949999999996" y="272.84999999999997" text-anchor="middle" font-size="11" font-weight="400" fill="var(--_text-sec)" dy="3.8499999999999996">confirm(name)</text>
</g>
<g class="edge-label" data-from="Popover" data-to="Service2" data-label="already saved: unsaves directly">
  <rect x="397.6144999999999" y="87.9" width="169.12" height="30.3" rx="2" ry="2" fill="var(--bg)" stroke="var(--_inner-stroke)" stroke-width="1" />
  <text x="482.1744999999999" y="103.05000000000001" text-anchor="middle" font-size="11" font-weight="400" fill="var(--_text-sec)" dy="3.8499999999999996">already saved: unsaves directly</text>
</g>
<g class="edge-label" data-from="List" data-to="Store" data-label="reads savedSearches()">
  <rect x="645.6074999999997" y="330.59999999999997" width="131.10400000000004" height="30.3" rx="2" ry="2" fill="var(--bg)" stroke="var(--_inner-stroke)" stroke-width="1" />
  <text x="711.1594999999998" y="345.74999999999994" text-anchor="middle" font-size="11" font-weight="400" fill="var(--_text-sec)" dy="3.8499999999999996">reads savedSearches()</text>
</g>
<g class="edge-label" data-from="List" data-to="Navigate" data-label="itemClick(search)">
  <rect x="780.7114999999999" y="330.59999999999997" width="99.62200000000001" height="30.3" rx="2" ry="2" fill="var(--bg)" stroke="var(--_inner-stroke)" stroke-width="1" />
  <text x="830.5224999999999" y="345.74999999999994" text-anchor="middle" font-size="11" font-weight="400" fill="var(--_text-sec)" dy="3.8499999999999996">itemClick(search)</text>
</g>
<g class="node" data-id="Popover" data-label="SavedSearchPopover" data-shape="rectangle">
  <rect x="170.6585" y="8" width="176.81199999999998" height="36.900000000000006" rx="0" ry="0" fill="var(--_node-fill)" stroke="var(--_node-stroke)" stroke-width="0.75" />
  <text x="259.0645" y="26.450000000000003" text-anchor="middle" font-size="13" font-weight="500" fill="var(--_text)" dy="4.55">SavedSearchPopover</text>
</g>
<g class="node" data-id="Store" data-label="UserSettingsStore" data-shape="rectangle">
  <rect x="296.13199999999995" y="409.9" width="151.618" height="36.900000000000006" rx="0" ry="0" fill="var(--_node-fill)" stroke="var(--_node-stroke)" stroke-width="0.75" />
  <text x="371.9409999999999" y="428.34999999999997" text-anchor="middle" font-size="13" font-weight="500" fill="var(--_text)" dy="4.55">UserSettingsStore</text>
</g>
<g class="node" data-id="Dialog" data-label="SavedSearchDialog (SavedSearch.call)" data-shape="rectangle">
  <rect x="119.89999999999998" y="161.2" width="278.32899999999995" height="36.900000000000006" rx="0" ry="0" fill="var(--_node-fill)" stroke="var(--_node-stroke)" stroke-width="0.75" />
  <text x="259.06449999999995" y="179.64999999999998" text-anchor="middle" font-size="13" font-weight="500" fill="var(--_text)" dy="4.55">SavedSearchDialog (SavedSearch.call)</text>
</g>
<g class="node" data-id="Service" data-label="SavedSearchesService.saveSearch()" data-shape="rectangle">
  <rect x="123.23449999999991" y="331" width="271.65999999999997" height="36.900000000000006" rx="0" ry="0" fill="var(--_node-fill)" stroke="var(--_node-stroke)" stroke-width="0.75" />
  <text x="259.0644999999999" y="349.45" text-anchor="middle" font-size="13" font-weight="500" fill="var(--_text)" dy="4.55">SavedSearchesService.saveSearch()</text>
</g>
<g class="node" data-id="Service2" data-label="SavedSearchesService.deleteSavedSearch()" data-shape="rectangle">
  <rect x="324.55449999999996" y="248.4" width="316.1199999999999" height="36.900000000000006" rx="0" ry="0" fill="var(--_node-fill)" stroke="var(--_node-stroke)" stroke-width="0.75" />
  <text x="482.6144999999999" y="266.85" text-anchor="middle" font-size="13" font-weight="500" fill="var(--_text)" dy="4.55">SavedSearchesService.deleteSavedSearch()</text>
</g>
<g class="node" data-id="List" data-label="SavedSearchesComponent" data-shape="rectangle">
  <rect x="668.6744999999999" y="248.4" width="204.96999999999997" height="36.900000000000006" rx="0" ry="0" fill="var(--_node-fill)" stroke="var(--_node-stroke)" stroke-width="0.75" />
  <text x="771.1594999999999" y="266.85" text-anchor="middle" font-size="13" font-weight="500" fill="var(--_text)" dy="4.55">SavedSearchesComponent</text>
</g>
<g class="node" data-id="Navigate" data-label="navigateToSearch() — parses the stored URL" data-shape="rectangle">
  <rect x="678.2089999999998" y="409.9" width="305.00500000000005" height="36.900000000000006" rx="0" ry="0" fill="var(--_node-fill)" stroke="var(--_node-stroke)" stroke-width="0.75" />
  <text x="830.7114999999999" y="428.34999999999997" text-anchor="middle" font-size="13" font-weight="500" fill="var(--_text)" dy="4.55">navigateToSearch() — parses the stored URL</text>
</g>
</svg>`,chart:`flowchart TD
    Popover["SavedSearchPopover"] -- "already saved?" --> Store["UserSettingsStore"]
    Popover -- "not saved: opens" --> Dialog["SavedSearchDialog (SavedSearch.call)"]
    Dialog -- "confirm(name)" --> Service["SavedSearchesService.saveSearch()"]
    Popover -- "already saved: unsaves directly" --> Service2["SavedSearchesService.deleteSavedSearch()"]
    Service --> Store
    Service2 --> Store
    List["SavedSearchesComponent"] -- "reads savedSearches()" --> Store
    List -- "itemClick(search)" --> Navigate["navigateToSearch() — parses the stored URL"]`}),`
`,(0,n.jsxs)(t.p,{children:[`Saving and unsaving are asymmetric on purpose: saving needs a name, so it always goes through
`,(0,n.jsx)(t.code,{children:`SavedSearchDialog`}),`; unsaving an already-named search needs no further input, so the popover calls
`,(0,n.jsx)(t.code,{children:`SavedSearchesService.deleteSavedSearch()`}),` directly, with no confirmation dialog.`]}),`
`,(0,n.jsxs)(t.p,{children:[`Audit: opening a saved search logs `,(0,n.jsx)(t.code,{children:`search.savedquery`}),` (detail `,(0,n.jsx)(t.code,{children:`savedquery`}),`: the saved search name) instead of a
plain `,(0,n.jsx)(t.code,{children:`search.text`}),`, and deleting one logs `,(0,n.jsx)(t.code,{children:`savedquery.delete`}),` (detail `,(0,n.jsx)(t.code,{children:`query`}),`), like VanillaSearch. The
`,(0,n.jsx)(t.code,{children:`Search_SavedQuery`}),` event is handed to `,(0,n.jsx)(t.code,{children:`QueryService.audit`}),` right before navigating, so the search fired by the
destination page carries it. Recent searches are not affected and stay `,(0,n.jsx)(t.code,{children:`Search_Text`}),`.`]}),`
`,(0,n.jsx)(t.h2,{id:`recipes`,children:`Recipes`}),`
`,(0,n.jsx)(t.h3,{id:`the-full-list-with-filter-counts-and-relative-dates`,children:`The full list, with filter counts and relative dates`}),`
`,(0,n.jsx)(c,{id:`saved-searches-list`,title:`Every saved search, as a list`,children:(0,n.jsx)(u,{value:`angular`,children:(0,n.jsx)(n.Fragment,{children:(0,n.jsx)(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-light":`#24292e`,"--shiki-dark":`#e1e4e8`,"--shiki-light-bg":`#fff`,"--shiki-dark-bg":`#24292e`},tabIndex:`0`,title:`sample.component.ts`,icon:`<svg viewBox="0 0 24 24"><path d="M1.125 0C.502 0 0 .502 0 1.125v21.75C0 23.498.502 24 1.125 24h21.75c.623 0 1.125-.502 1.125-1.125V1.125C24 .502 23.498 0 22.875 0zm17.363 9.75c.612 0 1.154.037 1.627.111a6.38 6.38 0 0 1 1.306.34v2.458a3.95 3.95 0 0 0-.643-.361 5.093 5.093 0 0 0-.717-.26 5.453 5.453 0 0 0-1.426-.2c-.3 0-.573.028-.819.086a2.1 2.1 0 0 0-.623.242c-.17.104-.3.229-.393.374a.888.888 0 0 0-.14.49c0 .196.053.373.156.529.104.156.252.304.443.444s.423.276.696.41c.273.135.582.274.926.416.47.197.892.407 1.266.628.374.222.695.473.963.753.268.279.472.598.614.957.142.359.214.776.214 1.253 0 .657-.125 1.21-.373 1.656a3.033 3.033 0 0 1-1.012 1.085 4.38 4.38 0 0 1-1.487.596c-.566.12-1.163.18-1.79.18a9.916 9.916 0 0 1-1.84-.164 5.544 5.544 0 0 1-1.512-.493v-2.63a5.033 5.033 0 0 0 3.237 1.2c.333 0 .624-.03.872-.09.249-.06.456-.144.623-.25.166-.108.29-.234.373-.38a1.023 1.023 0 0 0-.074-1.089 2.12 2.12 0 0 0-.537-.5 5.597 5.597 0 0 0-.807-.444 27.72 27.72 0 0 0-1.007-.436c-.918-.383-1.602-.852-2.053-1.405-.45-.553-.676-1.222-.676-2.005 0-.614.123-1.141.369-1.582.246-.441.58-.804 1.004-1.089a4.494 4.494 0 0 1 1.47-.629 7.536 7.536 0 0 1 1.77-.201zm-15.113.188h9.563v2.166H9.506v9.646H6.789v-9.646H3.375z" fill="currentColor" /></svg>`,children:(0,n.jsxs)(t.code,{children:[(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`import`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` { Component } `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`from`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:` "@angular/core"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`;`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`import`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` { SavedSearchesComponent } `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`from`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:` "@sinequa/atomic-angular"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`;`})]}),`
`,(0,n.jsx)(t.span,{className:`line`}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`@`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:`Component`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`({`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`  selector: `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`"sample-component"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`,`})]}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`  imports: [SavedSearchesComponent],`})}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`  template: `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:"`<saved-searches />`"}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`,`})]}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`})`})}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`export`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:` class`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:` SampleComponent`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` {}`})]})]})})})})}),`
`,(0,n.jsx)(t.p,{children:`Each row shows a badge with the number of applied filters and a relative date ("2 days ago"), both derived
from parsing the stored URL — nothing extra to compute on the caller's side.`}),`
`,(0,n.jsx)(t.h3,{id:`naming-and-saving-explicitly`,children:`Naming and saving explicitly`}),`
`,(0,n.jsxs)(t.p,{children:[`Calling `,(0,n.jsx)(t.code,{children:`SavedSearch`}),` directly — rather than through the popover — is useful from a custom "save" action that
is not a starred toggle.`]}),`
`,(0,n.jsx)(c,{id:`saved-searches-explicit`,title:`A plain 'Save this search' button`,children:(0,n.jsx)(u,{value:`angular`,children:(0,n.jsx)(n.Fragment,{children:(0,n.jsx)(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-light":`#24292e`,"--shiki-dark":`#e1e4e8`,"--shiki-light-bg":`#fff`,"--shiki-dark-bg":`#24292e`},tabIndex:`0`,title:`save-button.component.ts`,icon:`<svg viewBox="0 0 24 24"><path d="M1.125 0C.502 0 0 .502 0 1.125v21.75C0 23.498.502 24 1.125 24h21.75c.623 0 1.125-.502 1.125-1.125V1.125C24 .502 23.498 0 22.875 0zm17.363 9.75c.612 0 1.154.037 1.627.111a6.38 6.38 0 0 1 1.306.34v2.458a3.95 3.95 0 0 0-.643-.361 5.093 5.093 0 0 0-.717-.26 5.453 5.453 0 0 0-1.426-.2c-.3 0-.573.028-.819.086a2.1 2.1 0 0 0-.623.242c-.17.104-.3.229-.393.374a.888.888 0 0 0-.14.49c0 .196.053.373.156.529.104.156.252.304.443.444s.423.276.696.41c.273.135.582.274.926.416.47.197.892.407 1.266.628.374.222.695.473.963.753.268.279.472.598.614.957.142.359.214.776.214 1.253 0 .657-.125 1.21-.373 1.656a3.033 3.033 0 0 1-1.012 1.085 4.38 4.38 0 0 1-1.487.596c-.566.12-1.163.18-1.79.18a9.916 9.916 0 0 1-1.84-.164 5.544 5.544 0 0 1-1.512-.493v-2.63a5.033 5.033 0 0 0 3.237 1.2c.333 0 .624-.03.872-.09.249-.06.456-.144.623-.25.166-.108.29-.234.373-.38a1.023 1.023 0 0 0-.074-1.089 2.12 2.12 0 0 0-.537-.5 5.597 5.597 0 0 0-.807-.444 27.72 27.72 0 0 0-1.007-.436c-.918-.383-1.602-.852-2.053-1.405-.45-.553-.676-1.222-.676-2.005 0-.614.123-1.141.369-1.582.246-.441.58-.804 1.004-1.089a4.494 4.494 0 0 1 1.47-.629 7.536 7.536 0 0 1 1.77-.201zm-15.113.188h9.563v2.166H9.506v9.646H6.789v-9.646H3.375z" fill="currentColor" /></svg>`,children:(0,n.jsxs)(t.code,{children:[(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`import`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` { Component, inject, Injector } `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`from`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:` "@angular/core"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`;`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`import`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` { SavedSearch } `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`from`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:` "@sinequa/atomic-angular"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`;`})]}),`
`,(0,n.jsx)(t.span,{className:`line`}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`@`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:`Component`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`({`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`  selector: `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`"save-button"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`,`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`  template: `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:'`<button (click)="save()">Save this search…</button>`'}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`,`})]}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`})`})}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`export`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:` class`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:` SaveButtonComponent`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` {`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`  private`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:` readonly`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#E36209`,"--shiki-dark":`#FFAB70`},children:` injector`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:` =`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:` inject`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`(Injector);`})]}),`
`,(0,n.jsx)(t.span,{className:`line`}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`  protected`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:` async`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:` save`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`() {`})]}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#6A737D`,"--shiki-dark":`#6A737D`},children:`    // Resolves once the dialog closes; "dialog-confirm" means the name was saved.`})}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`    const`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#005CC5`,"--shiki-dark":`#79B8FF`},children:` result`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:` =`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:` await`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` SavedSearch.`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:`call`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`(`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`"quarterly report"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`, { injector: `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#005CC5`,"--shiki-dark":`#79B8FF`},children:`this`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`.injector });`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`    if`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` (result `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`===`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:` "dialog-confirm"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`) console.`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:`log`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`(`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`"Saved"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`);`})]}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`  }`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`}`})})]})})})})}),`
`,(0,n.jsx)(t.h2,{id:`keyboard`,children:`Keyboard`}),`
`,(0,n.jsxs)(t.p,{children:[`Same list, same keys as `,(0,n.jsx)(t.a,{href:`/atomic-angular/bookmarks-and-searches/recent-searches#keyboard`,children:`recent searches`}),`: `,(0,n.jsx)(t.code,{children:`↑`}),` / `,(0,n.jsx)(t.code,{children:`↓`}),` to move, `,(0,n.jsx)(t.code,{children:`Enter`}),` to open, `,(0,n.jsx)(t.code,{children:`Delete`}),` to remove
(`,(0,n.jsx)(t.code,{children:`Backspace`}),` too on a Mac). While the keyboard focus is in the list, the focused row and the footer say so — a
mouse click never shows it.`]}),`
`,(0,n.jsx)(t.h2,{id:`options`,children:`Options`}),`
`,(0,n.jsx)(f,{type:{queryText:{type:`string`,default:`""`,description:`SavedSearchPopover. The current search's text, used to look it up among already-saved searches.`},onSavedSearch:{type:`OutputEmitterRef<SearchItem | undefined>`,description:`SavedSearchPopover. Fires only when unsaving — the SavedSearch call handles the save path internally.`},options:{type:`SearchesConfig`,description:`SavedSearchesComponent. { itemsPerPage?, showLoadMore?, routerLink? }, merged over SAVED_SEARCHES_CONFIG's default (10 items, load-more shown, /saved-searches).`}}}),`
`,(0,n.jsx)(t.h2,{id:`pitfalls`,children:`Pitfalls`}),`
`,(0,n.jsxs)(i,{children:[(0,n.jsx)(r,{title:`The starred button never shows as already-saved, even right after saving`,children:(0,n.jsxs)(t.p,{children:[(0,n.jsx)(t.code,{children:`SavedSearchPopover.savedSearch`}),` recomputes from `,(0,n.jsx)(t.code,{children:`queryText()`}),` — confirm the same text that was passed to
`,(0,n.jsx)(t.code,{children:`SavedSearch.call(...)`}),` is also what the popover's `,(0,n.jsx)(t.code,{children:`[queryText]`}),` input carries afterwards. A popover bound to a
signal that changed shape between the two (trimmed differently, say) will not find a match even though the
search was genuinely saved.`]})}),(0,n.jsx)(r,{title:`Deleting a saved search from the list removes the wrong row`,children:(0,n.jsxs)(t.p,{children:[(0,n.jsx)(t.code,{children:`SavedSearchesComponent.onDelete`}),` deletes by the `,(0,n.jsxs)(t.strong,{children:[`index into the raw `,(0,n.jsx)(t.code,{children:`userSettingsStore.savedSearches()`}),`
array`]}),` (`,(0,n.jsx)(t.code,{children:`ListPanelDeleteEvent.index`}),`), not by any value comparison — this is handled correctly by the
component itself, but a custom list built the same way must delete by that same index, not by matching on
`,(0,n.jsx)(t.code,{children:`url`}),` or `,(0,n.jsx)(t.code,{children:`label`}),` (two saved searches can legitimately share a display label).`]})})]}),`
`,(0,n.jsx)(t.h2,{id:`whats-next`,children:`What's next`}),`
`,(0,n.jsxs)(s,{children:[(0,n.jsx)(o,{title:`Recent searches`,href:`/atomic-angular/bookmarks-and-searches/recent-searches`,children:(0,n.jsx)(t.p,{children:`The same list shape, populated automatically instead of explicitly saved.`})}),(0,n.jsx)(o,{title:`Bookmarks`,href:`/atomic-angular/bookmarks-and-searches/bookmarks`,children:(0,n.jsx)(t.p,{children:`Remembering a single document instead of a whole search.`})})]})]})}function c(e={}){let{wrapper:t}=e.components||{};return t?(0,n.jsx)(t,{...e,children:(0,n.jsx)(s,{...e})}):s(e)}function l(e,t){throw Error(`Expected `+(t?`component`:`object`)+" `"+e+"` to be defined: you likely forgot to import, pass, or provide it.")}export{i as _markdown,c as default,r as frontmatter,a as structuredData,o as toc};