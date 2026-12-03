import{r as e}from"./rolldown-runtime-XKyaHtl9.js";import{t}from"./jsx-runtime-LKYXHABd.js";var n=e(t()),r={title:`Refine`,description:`Narrow the current search by adding a mandatory term to it, with one removable chip per refine and an automatic "strict refine" when the query is configured for it.`,icon:`ListFilter`},i=`

\`<Refine>\` adds a **mandatory** term to the search in progress: \`sinequa\` refined by \`cloud\` becomes
\`+sinequa +(cloud)\`. It is a facet of its own, beside the others — the search box replaces the question, this field
narrows the answer. The refines already applied are shown by [Applied filters](/atomic-angular/filters/applied-filters), one removable chip each.

<Callout title="Concept — a refine is part of the search text">
  A refine is not a filter: it lives in the full-text query (\`QueryParamsStore.text\`), as a \`+(group)\`. The filters, the tab and
  the sort are left alone. A \`+(group)\` typed by hand counts as a refine too — the two cannot be told apart, and need not be.
</Callout>

## Minimal example [#minimal-example]

<CodeSample id="refine-basic" title="A refine field and its chips">
  <Lang value="angular">
    \`\`\`ts title="search.page.ts"
    import { Component, inject } from "@angular/core";
    import { AppliedFiltersComponent, QueryService, RefineComponent } from "@sinequa/atomic-angular";

    @Component({
      selector: "search-page",
      imports: [RefineComponent, AppliedFiltersComponent],
      template: \`
        <Refine (changed)="search()" />
        <applied-filters [showRefines]="true" (changed)="search()" />
      \`
    })
    export class SearchPage {
      private readonly queryService = inject(QueryService);

      protected search() {
        this.queryService.search().subscribe();
      }
    }
    \`\`\`
  </Lang>
</CodeSample>

Validating (Enter or the button) writes the new text to \`QueryParamsStore\`, puts the search back on its first page and records a
\`Search_Refine\` audit event. The field is emptied: what was applied is now a chip.

## Suggestions [#suggestions]

As the user types, the application's suggest queries propose **terms**, through \`AutocompleteService.suggestTerms(text)\`: one flat list, without the recent searches, saved searches or bookmarks of the [search box](/atomic-angular/bookmarks-and-searches/search-box) — those are whole searches, not terms to add. The first row is always the text **as typed**, so Enter refines with what was written and the arrows reach the proposals; a proposal that repeats the typed text (whatever its case) is left out. With no suggest query configured, \`[suggestions]="false"\`, or nothing proposed, the field is a plain one and Enter refines with the typed text. A failed query is said in the list (\`Search failed\`) and leaves Enter working; an expired session (401) starts the sign-in flow, as in the search box. A request a newer text supersedes is **cancelled** on the network (the \`signal\` goes through \`suggestTerms\` to \`client.api.suggest.list\`), and a cancellation is neither shown nor logged as a failure. The field is galactik's \`Autocomplete\`, so the keyboard, the debounce, the cancelled searches and, on a touch device, the 44px rows and the button that puts the on-screen keyboard away come with it.

## How it works [#how-it-works]

<Mermaid
  svg="<svg xmlns=&#x22;http://www.w3.org/2000/svg&#x22; viewBox=&#x22;0 0 433.192 1024.7839999999999&#x22; width=&#x22;433.192&#x22; height=&#x22;1024.7839999999999&#x22; style=&#x22;--bg:var(--color-fd-card);--fg:var(--color-fd-foreground);--line:var(--color-fd-muted-foreground);--accent:var(--color-fd-primary);--muted:var(--color-fd-muted-foreground);--surface:var(--color-fd-secondary);--border:color-mix(in oklab, var(--color-fd-muted-foreground) 70%, var(--color-fd-border))&#x22;>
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
<polyline class=&#x22;edge&#x22; data-from=&#x22;A&#x22; data-to=&#x22;B&#x22; data-style=&#x22;solid&#x22; data-arrow-start=&#x22;false&#x22; data-arrow-end=&#x22;true&#x22; points=&#x22;216.9665,44.900000000000006 216.9665,92.9&#x22; fill=&#x22;none&#x22; stroke=&#x22;var(--_line)&#x22; stroke-width=&#x22;1&#x22; marker-end=&#x22;url(#arrowhead)&#x22; />
<polyline class=&#x22;edge&#x22; data-from=&#x22;B&#x22; data-to=&#x22;C&#x22; data-style=&#x22;solid&#x22; data-arrow-start=&#x22;false&#x22; data-arrow-end=&#x22;true&#x22; points=&#x22;216.9665,129.8 216.9665,177.8&#x22; fill=&#x22;none&#x22; stroke=&#x22;var(--_line)&#x22; stroke-width=&#x22;1&#x22; marker-end=&#x22;url(#arrowhead)&#x22; />
<polyline class=&#x22;edge&#x22; data-from=&#x22;C&#x22; data-to=&#x22;D&#x22; data-style=&#x22;solid&#x22; data-arrow-start=&#x22;false&#x22; data-arrow-end=&#x22;true&#x22; points=&#x22;216.9665,214.70000000000002 216.9665,262.70000000000005&#x22; fill=&#x22;none&#x22; stroke=&#x22;var(--_line)&#x22; stroke-width=&#x22;1&#x22; marker-end=&#x22;url(#arrowhead)&#x22; />
<polyline class=&#x22;edge&#x22; data-from=&#x22;D&#x22; data-to=&#x22;E&#x22; data-style=&#x22;solid&#x22; data-arrow-start=&#x22;false&#x22; data-arrow-end=&#x22;true&#x22; points=&#x22;216.9665,299.6 216.9665,347.6&#x22; fill=&#x22;none&#x22; stroke=&#x22;var(--_line)&#x22; stroke-width=&#x22;1&#x22; marker-end=&#x22;url(#arrowhead)&#x22; />
<polyline class=&#x22;edge&#x22; data-from=&#x22;E&#x22; data-to=&#x22;F&#x22; data-style=&#x22;solid&#x22; data-arrow-start=&#x22;false&#x22; data-arrow-end=&#x22;true&#x22; points=&#x22;216.9665,384.5 216.9665,432.5&#x22; fill=&#x22;none&#x22; stroke=&#x22;var(--_line)&#x22; stroke-width=&#x22;1&#x22; marker-end=&#x22;url(#arrowhead)&#x22; />
<polyline class=&#x22;edge&#x22; data-from=&#x22;F&#x22; data-to=&#x22;G&#x22; data-style=&#x22;solid&#x22; data-arrow-start=&#x22;false&#x22; data-arrow-end=&#x22;true&#x22; points=&#x22;216.9665,469.4 216.9665,517.4000000000001&#x22; fill=&#x22;none&#x22; stroke=&#x22;var(--_line)&#x22; stroke-width=&#x22;1&#x22; marker-end=&#x22;url(#arrowhead)&#x22; />
<polyline class=&#x22;edge&#x22; data-from=&#x22;G&#x22; data-to=&#x22;H&#x22; data-style=&#x22;solid&#x22; data-arrow-start=&#x22;false&#x22; data-arrow-end=&#x22;true&#x22; data-label=&#x22;yes&#x22; points=&#x22;159.78583333333336,803.3033333333333 159.78583333333336,896.4839999999999 105.66849999999998,896.4839999999999 105.66849999999998,976.7839999999999&#x22; fill=&#x22;none&#x22; stroke=&#x22;var(--_line)&#x22; stroke-width=&#x22;1&#x22; marker-end=&#x22;url(#arrowhead)&#x22; />
<polyline class=&#x22;edge&#x22; data-from=&#x22;G&#x22; data-to=&#x22;I&#x22; data-style=&#x22;solid&#x22; data-arrow-start=&#x22;false&#x22; data-arrow-end=&#x22;true&#x22; data-label=&#x22;no&#x22; points=&#x22;274.14716666666664,803.3033333333333 274.14716666666664,896.4839999999999 328.2645,896.4839999999999 328.2645,976.7839999999999&#x22; fill=&#x22;none&#x22; stroke=&#x22;var(--_line)&#x22; stroke-width=&#x22;1&#x22; marker-end=&#x22;url(#arrowhead)&#x22; />
<g class=&#x22;edge-label&#x22; data-from=&#x22;G&#x22; data-to=&#x22;H&#x22; data-label=&#x22;yes&#x22;>
  <rect x=&#x22;87.66849999999998&#x22; y=&#x22;903.4839999999999&#x22; width=&#x22;35.47&#x22; height=&#x22;30.3&#x22; rx=&#x22;2&#x22; ry=&#x22;2&#x22; fill=&#x22;var(--bg)&#x22; stroke=&#x22;var(--_inner-stroke)&#x22; stroke-width=&#x22;1&#x22; />
  <text x=&#x22;105.40349999999998&#x22; y=&#x22;918.6339999999999&#x22; text-anchor=&#x22;middle&#x22; font-size=&#x22;11&#x22; font-weight=&#x22;400&#x22; fill=&#x22;var(--_text-sec)&#x22; dy=&#x22;3.8499999999999996&#x22;>yes</text>
</g>
<g class=&#x22;edge-label&#x22; data-from=&#x22;G&#x22; data-to=&#x22;I&#x22; data-label=&#x22;no&#x22;>
  <rect x=&#x22;313.2645&#x22; y=&#x22;903.4839999999999&#x22; width=&#x22;29.53&#x22; height=&#x22;30.3&#x22; rx=&#x22;2&#x22; ry=&#x22;2&#x22; fill=&#x22;var(--bg)&#x22; stroke=&#x22;var(--_inner-stroke)&#x22; stroke-width=&#x22;1&#x22; />
  <text x=&#x22;328.0295&#x22; y=&#x22;918.6339999999999&#x22; text-anchor=&#x22;middle&#x22; font-size=&#x22;11&#x22; font-weight=&#x22;400&#x22; fill=&#x22;var(--_text-sec)&#x22; dy=&#x22;3.8499999999999996&#x22;>no</text>
</g>
<g class=&#x22;node&#x22; data-id=&#x22;A&#x22; data-label=&#x22;user types cloud&#x22; data-shape=&#x22;rectangle&#x22;>
  <rect x=&#x22;147.08549999999997&#x22; y=&#x22;8&#x22; width=&#x22;139.762&#x22; height=&#x22;36.900000000000006&#x22; rx=&#x22;0&#x22; ry=&#x22;0&#x22; fill=&#x22;var(--_node-fill)&#x22; stroke=&#x22;var(--_node-stroke)&#x22; stroke-width=&#x22;0.75&#x22; />
  <text x=&#x22;216.96649999999997&#x22; y=&#x22;26.450000000000003&#x22; text-anchor=&#x22;middle&#x22; font-size=&#x22;13&#x22; font-weight=&#x22;500&#x22; fill=&#x22;var(--_text)&#x22; dy=&#x22;4.55&#x22;>user types cloud</text>
</g>
<g class=&#x22;node&#x22; data-id=&#x22;B&#x22; data-label=&#x22;addRefine(text, cloud)&#x22; data-shape=&#x22;rectangle&#x22;>
  <rect x=&#x22;133.37699999999995&#x22; y=&#x22;92.9&#x22; width=&#x22;167.179&#x22; height=&#x22;36.900000000000006&#x22; rx=&#x22;0&#x22; ry=&#x22;0&#x22; fill=&#x22;var(--_node-fill)&#x22; stroke=&#x22;var(--_node-stroke)&#x22; stroke-width=&#x22;0.75&#x22; />
  <text x=&#x22;216.96649999999994&#x22; y=&#x22;111.35000000000001&#x22; text-anchor=&#x22;middle&#x22; font-size=&#x22;13&#x22; font-weight=&#x22;500&#x22; fill=&#x22;var(--_text)&#x22; dy=&#x22;4.55&#x22;>addRefine(text, cloud)</text>
</g>
<g class=&#x22;node&#x22; data-id=&#x22;C&#x22; data-label=&#x22;terms already there become mandatory, - exclusions stay&#x22; data-shape=&#x22;rectangle&#x22;>
  <rect x=&#x22;30.74850000000002&#x22; y=&#x22;177.8&#x22; width=&#x22;372.4359999999999&#x22; height=&#x22;36.900000000000006&#x22; rx=&#x22;0&#x22; ry=&#x22;0&#x22; fill=&#x22;var(--_node-fill)&#x22; stroke=&#x22;var(--_node-stroke)&#x22; stroke-width=&#x22;0.75&#x22; />
  <text x=&#x22;216.9665&#x22; y=&#x22;196.25&#x22; text-anchor=&#x22;middle&#x22; font-size=&#x22;13&#x22; font-weight=&#x22;500&#x22; fill=&#x22;var(--_text)&#x22; dy=&#x22;4.55&#x22;>terms already there become mandatory, - exclusions stay</text>
</g>
<g class=&#x22;node&#x22; data-id=&#x22;D&#x22; data-label=&#x22;+sinequa +(cloud)&#x22; data-shape=&#x22;rectangle&#x22;>
  <rect x=&#x22;143.75099999999998&#x22; y=&#x22;262.70000000000005&#x22; width=&#x22;146.43099999999998&#x22; height=&#x22;36.900000000000006&#x22; rx=&#x22;0&#x22; ry=&#x22;0&#x22; fill=&#x22;var(--_node-fill)&#x22; stroke=&#x22;var(--_node-stroke)&#x22; stroke-width=&#x22;0.75&#x22; />
  <text x=&#x22;216.96649999999997&#x22; y=&#x22;281.15000000000003&#x22; text-anchor=&#x22;middle&#x22; font-size=&#x22;13&#x22; font-weight=&#x22;500&#x22; fill=&#x22;var(--_text)&#x22; dy=&#x22;4.55&#x22;>+sinequa +(cloud)</text>
</g>
<g class=&#x22;node&#x22; data-id=&#x22;E&#x22; data-label=&#x22;QueryParamsStore.patch — text, page reset, Search_Refine&#x22; data-shape=&#x22;rectangle&#x22;>
  <rect x=&#x22;22.968000000000032&#x22; y=&#x22;347.6&#x22; width=&#x22;387.9969999999999&#x22; height=&#x22;36.900000000000006&#x22; rx=&#x22;0&#x22; ry=&#x22;0&#x22; fill=&#x22;var(--_node-fill)&#x22; stroke=&#x22;var(--_node-stroke)&#x22; stroke-width=&#x22;0.75&#x22; />
  <text x=&#x22;216.9665&#x22; y=&#x22;366.05&#x22; text-anchor=&#x22;middle&#x22; font-size=&#x22;13&#x22; font-weight=&#x22;500&#x22; fill=&#x22;var(--_text)&#x22; dy=&#x22;4.55&#x22;>QueryParamsStore.patch — text, page reset, Search_Refine</text>
</g>
<g class=&#x22;node&#x22; data-id=&#x22;F&#x22; data-label=&#x22;QueryService.search()&#x22; data-shape=&#x22;rectangle&#x22;>
  <rect x=&#x22;127.07849999999998&#x22; y=&#x22;432.5&#x22; width=&#x22;179.77599999999998&#x22; height=&#x22;36.900000000000006&#x22; rx=&#x22;0&#x22; ry=&#x22;0&#x22; fill=&#x22;var(--_node-fill)&#x22; stroke=&#x22;var(--_node-stroke)&#x22; stroke-width=&#x22;0.75&#x22; />
  <text x=&#x22;216.96649999999997&#x22; y=&#x22;450.95&#x22; text-anchor=&#x22;middle&#x22; font-size=&#x22;13&#x22; font-weight=&#x22;500&#x22; fill=&#x22;var(--_text)&#x22; dy=&#x22;4.55&#x22;>QueryService.search()</text>
</g>
<g class=&#x22;node&#x22; data-id=&#x22;G&#x22; data-label=&#x22;strict refine and isRefinementOf(previous, next)?&#x22; data-shape=&#x22;diamond&#x22;>
  <polygon points=&#x22;216.9665,517.4000000000001 388.5084999999999,688.942 216.9665,860.4839999999999 45.42450000000005,688.942&#x22; fill=&#x22;var(--_node-fill)&#x22; stroke=&#x22;var(--_node-stroke)&#x22; stroke-width=&#x22;0.75&#x22; />
  <text x=&#x22;216.9665&#x22; y=&#x22;688.942&#x22; text-anchor=&#x22;middle&#x22; font-size=&#x22;13&#x22; font-weight=&#x22;500&#x22; fill=&#x22;var(--_text)&#x22; dy=&#x22;4.55&#x22;>strict refine and isRefinementOf(previous, next)?</text>
</g>
<g class=&#x22;node&#x22; data-id=&#x22;H&#x22; data-label=&#x22;send the previous queryId&#x22; data-shape=&#x22;rectangle&#x22;>
  <rect x=&#x22;8&#x22; y=&#x22;976.7839999999999&#x22; width=&#x22;195.33699999999996&#x22; height=&#x22;36.900000000000006&#x22; rx=&#x22;0&#x22; ry=&#x22;0&#x22; fill=&#x22;var(--_node-fill)&#x22; stroke=&#x22;var(--_node-stroke)&#x22; stroke-width=&#x22;0.75&#x22; />
  <text x=&#x22;105.66849999999998&#x22; y=&#x22;995.2339999999999&#x22; text-anchor=&#x22;middle&#x22; font-size=&#x22;13&#x22; font-weight=&#x22;500&#x22; fill=&#x22;var(--_text)&#x22; dy=&#x22;4.55&#x22;>send the previous queryId</text>
</g>
<g class=&#x22;node&#x22; data-id=&#x22;I&#x22; data-label=&#x22;search afresh, no queryId&#x22; data-shape=&#x22;rectangle&#x22;>
  <rect x=&#x22;231.337&#x22; y=&#x22;976.7839999999999&#x22; width=&#x22;193.85500000000002&#x22; height=&#x22;36.900000000000006&#x22; rx=&#x22;0&#x22; ry=&#x22;0&#x22; fill=&#x22;var(--_node-fill)&#x22; stroke=&#x22;var(--_node-stroke)&#x22; stroke-width=&#x22;0.75&#x22; />
  <text x=&#x22;328.2645&#x22; y=&#x22;995.2339999999999&#x22; text-anchor=&#x22;middle&#x22; font-size=&#x22;13&#x22; font-weight=&#x22;500&#x22; fill=&#x22;var(--_text)&#x22; dy=&#x22;4.55&#x22;>search afresh, no queryId</text>
</g>
</svg>"
  chart="flowchart TD
    A[&#x22;user types cloud&#x22;] --> B[&#x22;addRefine(text, cloud)&#x22;]
    B --> C[&#x22;terms already there become mandatory, - exclusions stay&#x22;]
    C --> D[&#x22;+sinequa +(cloud)&#x22;]
    D --> E[&#x22;QueryParamsStore.patch — text, page reset, Search_Refine&#x22;]
    E --> F[&#x22;QueryService.search()&#x22;]
    F --> G{&#x22;strict refine and isRefinementOf(previous, next)?&#x22;}
    G -->|&#x22;yes&#x22;| H[&#x22;send the previous queryId&#x22;]
    G -->|&#x22;no&#x22;| I[&#x22;search afresh, no queryId&#x22;]"
/>

\`addRefine\` makes the existing terms mandatory so the new search is a subset of the previous one, **except the exclusions**: \`-legacy\`
stays \`-legacy\`, since turning it into \`+legacy\` would change "without" into "with". A refine already present is not added twice, and
parentheses typed in the field are dropped (they would end the group early).

## Strict refine [#strict-refine]

When the query is configured in strict refine mode in the application (\`strictRefine\` on the query), a refined search may only return
documents the previous search already returned. The engine hands back an id (\`result.attributes.queryid\`) that the client sends on the
next search as \`query.queryId\`.

There is nothing to wire. \`QueryService\` keeps the id of the last search and sends it back **only** when the new search can only narrow
that one (\`isRefinementOf\`): same query name, tab and basket; every term still there with the same effect; every filter condition still
there unchanged. Sort and page are ignored, as they reorder or slice the same documents.

| Change from the previous search | \`queryId\` sent             |
| ------------------------------- | -------------------------- |
| A refine added                  | yes                        |
| A filter added                  | yes                        |
| Another page or another sort    | yes                        |
| New text                        | no                         |
| A refine or a filter removed    | no — it widens the results |
| Another tab, query or basket    | no                         |
| The previous search failed      | no                         |

The id is not in the URL and not in \`QueryParamsStore\`: it belongs to a result the engine holds for the session and means nothing after
a reload. It is also forgotten each time the application is (re-)initialized — a first login, a sign-in after a logout, a user override — next to the reset of \`QueryParamsStore\`, so one session's id never reaches the next one (\`StrictRefineMemory.clear()\` does it, for a host that starts sessions itself). \`AppStore.isStrictRefine(queryName?)\` tells whether a query runs in this mode.

## Recipes [#recipes]

### Chips inside the field [#chips-inside-the-field]

\`chips="inline"\` draws the refines already applied as chips **inside the field**, and Backspace in an empty field removes the last one. It is off by default, because \`<applied-filters [showRefines]>\` shows the same chips with the other filters: turn one of the two off to avoid saying it twice.

<CodeSample id="refine-inline-chips" title="Refines as chips of the field">
  <Lang value="angular">
    \`\`\`ts title="sample.component.ts"
    import { Component } from "@angular/core";
    import { RefineComponent } from "@sinequa/atomic-angular";

    @Component({
      selector: "sample-component",
      imports: [RefineComponent],
      template: \` <Refine chips="inline" (removed)="search()" /> \`
    })
    export class SampleComponent {
      protected search() {
        // re-run the query
      }
    }
    \`\`\`
  </Lang>
</CodeSample>

### The search text as a chip [#the-search-text-as-a-chip]

<CodeSample id="refine-text-chip" title="What the query is made of: text, refines and filters">
  <Lang value="angular">
    \`\`\`ts title="sample.component.ts"
    import { Component } from "@angular/core";
    import { AppliedFiltersComponent, RefineComponent } from "@sinequa/atomic-angular";

    @Component({
      selector: "sample-component",
      imports: [RefineComponent, AppliedFiltersComponent],
      template: \`
        <Refine />
        <applied-filters [showText]="true" [showRefines]="true" />
      \`
    })
    export class SampleComponent {}
    \`\`\`
  </Lang>
</CodeSample>

\`showText\` adds a chip for the text without its refines (\`+sinequa -legacy +(cloud)\` reads \`sinequa -legacy\`). Removing it empties the text
and keeps the refines. **Clear all** empties whatever is shown: the filters, the refines and, with \`showText\`, the text.

### Using the helpers [#using-the-helpers]

The helpers are pure and exported, for a host that builds its own UI.

<CodeSample id="refine-helpers" title="Add, read and remove a refine">
  <Lang value="angular">
    \`\`\`ts title="sample.ts"
    import { addRefine, getRefines, removeRefine } from "@sinequa/atomic-angular";

    const text = addRefine("sinequa -legacy", "cloud"); // "+sinequa -legacy +(cloud)"
    getRefines(text); // ["cloud"]
    removeRefine(text, "cloud"); // "+sinequa -legacy"
    \`\`\`
  </Lang>
</CodeSample>

## Options [#options]

### Refine [#refine]

<TypeTable
  type="{
  size: {
    type: '&#x22;sm&#x22; | &#x22;md&#x22; | &#x22;lg&#x22;',
    default: '&#x22;md&#x22;',
    description: &#x22;Size of the field. lg is the 44px a touch device needs.&#x22;
  },
  placeholder: {
    type: &#x22;string&#x22;,
    description: &#x22;Replaces the translated placeholder.&#x22;
  },
  syncUrl: {
    type: &#x22;boolean&#x22;,
    default: &#x22;true&#x22;,
    description: &#x22;Whether the refine is reflected in the URL.&#x22;
  },
  chips: {
    type: '&#x22;inline&#x22; | &#x22;none&#x22;',
    default: '&#x22;none&#x22;',
    description: &#x22;Draws the refines already applied as chips inside the field.&#x22;
  },
  suggestions: {
    type: &#x22;boolean&#x22;,
    default: &#x22;true&#x22;,
    description: &#x22;Whether the suggest queries propose terms as the user types.&#x22;
  },
  suggestDelay: {
    type: &#x22;number&#x22;,
    default: &#x22;300&#x22;,
    description: &#x22;Milliseconds of silence before the suggestions are asked for.&#x22;
  },
  changed: {
    type: &#x22;output<string>&#x22;,
    description: &#x22;Emitted with the refine that was added, once the search is updated.&#x22;
  },
  removed: {
    type: &#x22;output<string>&#x22;,
    description: &#x22;Emitted with the refine removed from its chip in the field (chips inline).&#x22;
  }
}"
/>

### Applied filters [#applied-filters]

<TypeTable
  type="{
  showRefines: {
    type: &#x22;boolean&#x22;,
    default: &#x22;false&#x22;,
    description: &#x22;One removable chip per refine. Always read from and written to QueryParamsStore, even with a controlled filters.&#x22;
  },
  showText: {
    type: &#x22;boolean&#x22;,
    default: &#x22;false&#x22;,
    description: &#x22;A chip for the search text apart from its refines. Removing it empties the text.&#x22;
  }
}"
/>

### Helpers [#helpers]

<TypeTable
  type="{
  addRefine: { type: &#x22;(text, refine) => string&#x22;, description: &#x22;The text once the refine is added.&#x22; },
  getRefines: { type: &#x22;(text) => string[]&#x22;, description: &#x22;The mandatory +(group) patterns, oldest first.&#x22; },
  removeRefine: { type: &#x22;(text, refine) => string&#x22;, description: &#x22;The text without one refine.&#x22; },
  clearRefines: { type: &#x22;(text) => string&#x22;, description: &#x22;The text without any refine.&#x22; },
  getBaseText: { type: &#x22;(text) => string&#x22;, description: &#x22;The text as it reads, without refines nor the + they put on terms.&#x22; },
  parseQueryText: { type: &#x22;(text) => TextPattern[]&#x22;, description: &#x22;Splits a full-text query into group, adjacent, exact, regex and token patterns.&#x22; },
  rewriteQueryText: { type: &#x22;(patterns) => string&#x22;, description: &#x22;The inverse of parseQueryText.&#x22; },
  isRefinementOf: { type: &#x22;(previous, next) => boolean&#x22;, description: &#x22;Whether the next search can only narrow the previous one.&#x22; }
}"
/>

## Pitfalls [#pitfalls]

<Accordions>
  <Accordion title="Strict refine never kicks in">
    The query is not configured for it: \`AppStore.isStrictRefine()\` reads \`strictRefine\` on the query of the application. Also check
    that the search that precedes the refine succeeded and came back with \`attributes.queryid\` — a failed search forgets the id.
  </Accordion>

  <Accordion title="The id is dropped although only a refine was added">
    \`isRefinementOf\` compares the previous **sent** query with the new one. A change in tab, query name or basket, or a filter that
    disappeared, makes the new search a different one. A filter whose value list grew (\`in\` with one more value) widens the results and
    counts as a different search too.
  </Accordion>

  <Accordion title="No suggestions appear">
    The application has no suggest query configured (\`autocomplete\` web service, \`suggestQueries\`), \`[suggestions]\` is \`false\`, or the suggest
    queries found nothing for that text — the field then says "No suggestion" and Enter still refines with the typed text. Suggestions
    are fetched once the user pauses (\`suggestDelay\`, 300 ms).
  </Accordion>

  <Accordion title="Enter refines with the text, not with a suggestion">
    The first row is the text as typed and it is the one highlighted when the list opens, so Enter refines with what was written. Press
    the down arrow to move to a proposal.
  </Accordion>

  <Accordion title="An excluded term became mandatory">
    Not with \`addRefine\`: exclusions (\`-term\`) are kept. If your own code turns every term into \`+term\`, it will change "without X" into "with X".
  </Accordion>
</Accordions>

## What's next [#whats-next]

<Cards>
  <Card title="Applied filters" href="/atomic-angular/filters/applied-filters">
    The chips that show the refines and let each one go.
  </Card>

  <Card title="Query" href="/atomic-angular/results/query">
    How a search is sent, and the result it publishes.
  </Card>
</Cards>
`,a={contents:[{heading:void 0,content:"`<Refine>` adds a **mandatory** term to the search in progress: `sinequa` refined by `cloud` becomes\n`+sinequa +(cloud)`. It is a facet of its own, beside the others — the search box replaces the question, this field\nnarrows the answer. The refines already applied are shown by Applied filters, one removable chip each."},{heading:void 0,content:"A refine is not a filter: it lives in the full-text query (`QueryParamsStore.text`), as a `+(group)`. The filters, the tab and\nthe sort are left alone. A `+(group)` typed by hand counts as a refine too — the two cannot be told apart, and need not be."},{heading:`minimal-example`,content:"Validating (Enter or the button) writes the new text to `QueryParamsStore`, puts the search back on its first page and records a\n`Search_Refine` audit event. The field is emptied: what was applied is now a chip."},{heading:`suggestions`,content:"As the user types, the application's suggest queries propose **terms**, through `AutocompleteService.suggestTerms(text)`: one flat list, without the recent searches, saved searches or bookmarks of the search box — those are whole searches, not terms to add. The first row is always the text **as typed**, so Enter refines with what was written and the arrows reach the proposals; a proposal that repeats the typed text (whatever its case) is left out. With no suggest query configured, `[suggestions]=\"false\"`, or nothing proposed, the field is a plain one and Enter refines with the typed text. A failed query is said in the list (`Search failed`) and leaves Enter working; an expired session (401) starts the sign-in flow, as in the search box. A request a newer text supersedes is **cancelled** on the network (the `signal` goes through `suggestTerms` to `client.api.suggest.list`), and a cancellation is neither shown nor logged as a failure. The field is galactik's `Autocomplete`, so the keyboard, the debounce, the cancelled searches and, on a touch device, the 44px rows and the button that puts the on-screen keyboard away come with it."},{heading:`how-it-works`,content:'`addRefine` makes the existing terms mandatory so the new search is a subset of the previous one, **except the exclusions**: `-legacy`\nstays `-legacy`, since turning it into `+legacy` would change "without" into "with". A refine already present is not added twice, and\nparentheses typed in the field are dropped (they would end the group early).'},{heading:`strict-refine`,content:"When the query is configured in strict refine mode in the application (`strictRefine` on the query), a refined search may only return\ndocuments the previous search already returned. The engine hands back an id (`result.attributes.queryid`) that the client sends on the\nnext search as `query.queryId`."},{heading:`strict-refine`,content:"There is nothing to wire. `QueryService` keeps the id of the last search and sends it back **only** when the new search can only narrow\nthat one (`isRefinementOf`): same query name, tab and basket; every term still there with the same effect; every filter condition still\nthere unchanged. Sort and page are ignored, as they reorder or slice the same documents."},{heading:`strict-refine`,content:`Change from the previous search`},{heading:`strict-refine`,content:"`queryId` sent"},{heading:`strict-refine`,content:`A refine added`},{heading:`strict-refine`,content:`yes`},{heading:`strict-refine`,content:`A filter added`},{heading:`strict-refine`,content:`yes`},{heading:`strict-refine`,content:`Another page or another sort`},{heading:`strict-refine`,content:`yes`},{heading:`strict-refine`,content:`New text`},{heading:`strict-refine`,content:`no`},{heading:`strict-refine`,content:`A refine or a filter removed`},{heading:`strict-refine`,content:`no — it widens the results`},{heading:`strict-refine`,content:`Another tab, query or basket`},{heading:`strict-refine`,content:`no`},{heading:`strict-refine`,content:`The previous search failed`},{heading:`strict-refine`,content:`no`},{heading:`strict-refine`,content:"The id is not in the URL and not in `QueryParamsStore`: it belongs to a result the engine holds for the session and means nothing after\na reload. It is also forgotten each time the application is (re-)initialized — a first login, a sign-in after a logout, a user override — next to the reset of `QueryParamsStore`, so one session's id never reaches the next one (`StrictRefineMemory.clear()` does it, for a host that starts sessions itself). `AppStore.isStrictRefine(queryName?)` tells whether a query runs in this mode."},{heading:`chips-inside-the-field`,content:'`chips="inline"` draws the refines already applied as chips **inside the field**, and Backspace in an empty field removes the last one. It is off by default, because `<applied-filters [showRefines]>` shows the same chips with the other filters: turn one of the two off to avoid saying it twice.'},{heading:`the-search-text-as-a-chip`,content:"`showText` adds a chip for the text without its refines (`+sinequa -legacy +(cloud)` reads `sinequa -legacy`). Removing it empties the text\nand keeps the refines. **Clear all** empties whatever is shown: the filters, the refines and, with `showText`, the text."},{heading:`using-the-helpers`,content:`The helpers are pure and exported, for a host that builds its own UI.`},{heading:`refine`,content:`<TypeTable
  type="{
  size: {
    type: '&#x22;sm&#x22; | &#x22;md&#x22; | &#x22;lg&#x22;',
    default: '&#x22;md&#x22;',
    description: &#x22;Size of the field. lg is the 44px a touch device needs.&#x22;
  },
  placeholder: {
    type: &#x22;string&#x22;,
    description: &#x22;Replaces the translated placeholder.&#x22;
  },
  syncUrl: {
    type: &#x22;boolean&#x22;,
    default: &#x22;true&#x22;,
    description: &#x22;Whether the refine is reflected in the URL.&#x22;
  },
  chips: {
    type: '&#x22;inline&#x22; | &#x22;none&#x22;',
    default: '&#x22;none&#x22;',
    description: &#x22;Draws the refines already applied as chips inside the field.&#x22;
  },
  suggestions: {
    type: &#x22;boolean&#x22;,
    default: &#x22;true&#x22;,
    description: &#x22;Whether the suggest queries propose terms as the user types.&#x22;
  },
  suggestDelay: {
    type: &#x22;number&#x22;,
    default: &#x22;300&#x22;,
    description: &#x22;Milliseconds of silence before the suggestions are asked for.&#x22;
  },
  changed: {
    type: &#x22;output<string>&#x22;,
    description: &#x22;Emitted with the refine that was added, once the search is updated.&#x22;
  },
  removed: {
    type: &#x22;output<string>&#x22;,
    description: &#x22;Emitted with the refine removed from its chip in the field (chips inline).&#x22;
  }
}"
/>`},{heading:`applied-filters`,content:`<TypeTable
  type="{
  showRefines: {
    type: &#x22;boolean&#x22;,
    default: &#x22;false&#x22;,
    description: &#x22;One removable chip per refine. Always read from and written to QueryParamsStore, even with a controlled filters.&#x22;
  },
  showText: {
    type: &#x22;boolean&#x22;,
    default: &#x22;false&#x22;,
    description: &#x22;A chip for the search text apart from its refines. Removing it empties the text.&#x22;
  }
}"
/>`},{heading:`helpers`,content:`<TypeTable
  type="{
  addRefine: { type: &#x22;(text, refine) => string&#x22;, description: &#x22;The text once the refine is added.&#x22; },
  getRefines: { type: &#x22;(text) => string[]&#x22;, description: &#x22;The mandatory +(group) patterns, oldest first.&#x22; },
  removeRefine: { type: &#x22;(text, refine) => string&#x22;, description: &#x22;The text without one refine.&#x22; },
  clearRefines: { type: &#x22;(text) => string&#x22;, description: &#x22;The text without any refine.&#x22; },
  getBaseText: { type: &#x22;(text) => string&#x22;, description: &#x22;The text as it reads, without refines nor the + they put on terms.&#x22; },
  parseQueryText: { type: &#x22;(text) => TextPattern[]&#x22;, description: &#x22;Splits a full-text query into group, adjacent, exact, regex and token patterns.&#x22; },
  rewriteQueryText: { type: &#x22;(patterns) => string&#x22;, description: &#x22;The inverse of parseQueryText.&#x22; },
  isRefinementOf: { type: &#x22;(previous, next) => boolean&#x22;, description: &#x22;Whether the next search can only narrow the previous one.&#x22; }
}"
/>`},{heading:`pitfalls`,content:"The query is not configured for it: `AppStore.isStrictRefine()` reads `strictRefine` on the query of the application. Also check\nthat the search that precedes the refine succeeded and came back with `attributes.queryid` — a failed search forgets the id."},{heading:`pitfalls`,content:"`isRefinementOf` compares the previous **sent** query with the new one. A change in tab, query name or basket, or a filter that\ndisappeared, makes the new search a different one. A filter whose value list grew (`in` with one more value) widens the results and\ncounts as a different search too."},{heading:`pitfalls`,content:'The application has no suggest query configured (`autocomplete` web service, `suggestQueries`), `[suggestions]` is `false`, or the suggest\nqueries found nothing for that text — the field then says "No suggestion" and Enter still refines with the typed text. Suggestions\nare fetched once the user pauses (`suggestDelay`, 300 ms).'},{heading:`pitfalls`,content:`The first row is the text as typed and it is the one highlighted when the list opens, so Enter refines with what was written. Press
the down arrow to move to a proposal.`},{heading:`pitfalls`,content:'Not with `addRefine`: exclusions (`-term`) are kept. If your own code turns every term into `+term`, it will change "without X" into "with X".'},{heading:`whats-next`,content:`The chips that show the refines and let each one go.`},{heading:`whats-next`,content:`How a search is sent, and the result it publishes.`}],headings:[{id:`minimal-example`,content:`Minimal example`},{id:`suggestions`,content:`Suggestions`},{id:`how-it-works`,content:`How it works`},{id:`strict-refine`,content:`Strict refine`},{id:`recipes`,content:`Recipes`},{id:`chips-inside-the-field`,content:`Chips inside the field`},{id:`the-search-text-as-a-chip`,content:`The search text as a chip`},{id:`using-the-helpers`,content:`Using the helpers`},{id:`options`,content:`Options`},{id:`refine`,content:`Refine`},{id:`applied-filters`,content:`Applied filters`},{id:`helpers`,content:`Helpers`},{id:`pitfalls`,content:`Pitfalls`},{id:`whats-next`,content:`What's next`}]},o=[{depth:2,url:`#minimal-example`,title:(0,n.jsx)(n.Fragment,{children:`Minimal example`})},{depth:2,url:`#suggestions`,title:(0,n.jsx)(n.Fragment,{children:`Suggestions`})},{depth:2,url:`#how-it-works`,title:(0,n.jsx)(n.Fragment,{children:`How it works`})},{depth:2,url:`#strict-refine`,title:(0,n.jsx)(n.Fragment,{children:`Strict refine`})},{depth:2,url:`#recipes`,title:(0,n.jsx)(n.Fragment,{children:`Recipes`})},{depth:3,url:`#chips-inside-the-field`,title:(0,n.jsx)(n.Fragment,{children:`Chips inside the field`})},{depth:3,url:`#the-search-text-as-a-chip`,title:(0,n.jsx)(n.Fragment,{children:`The search text as a chip`})},{depth:3,url:`#using-the-helpers`,title:(0,n.jsx)(n.Fragment,{children:`Using the helpers`})},{depth:2,url:`#options`,title:(0,n.jsx)(n.Fragment,{children:`Options`})},{depth:3,url:`#refine`,title:(0,n.jsx)(n.Fragment,{children:`Refine`})},{depth:3,url:`#applied-filters`,title:(0,n.jsx)(n.Fragment,{children:`Applied filters`})},{depth:3,url:`#helpers`,title:(0,n.jsx)(n.Fragment,{children:`Helpers`})},{depth:2,url:`#pitfalls`,title:(0,n.jsx)(n.Fragment,{children:`Pitfalls`})},{depth:2,url:`#whats-next`,title:(0,n.jsx)(n.Fragment,{children:`What's next`})}];function s(e){let t={a:`a`,code:`code`,h2:`h2`,h3:`h3`,p:`p`,pre:`pre`,span:`span`,strong:`strong`,table:`table`,tbody:`tbody`,td:`td`,th:`th`,thead:`thead`,tr:`tr`,...e.components},{Accordion:r,Accordions:i,Callout:a,Card:o,Cards:s,CodeSample:c,Lang:u,Mermaid:d,TypeTable:f}=t;return r||l(`Accordion`,!0),i||l(`Accordions`,!0),a||l(`Callout`,!0),o||l(`Card`,!0),s||l(`Cards`,!0),c||l(`CodeSample`,!0),u||l(`Lang`,!0),d||l(`Mermaid`,!0),f||l(`TypeTable`,!0),(0,n.jsxs)(n.Fragment,{children:[(0,n.jsxs)(t.p,{children:[(0,n.jsx)(t.code,{children:`<Refine>`}),` adds a `,(0,n.jsx)(t.strong,{children:`mandatory`}),` term to the search in progress: `,(0,n.jsx)(t.code,{children:`sinequa`}),` refined by `,(0,n.jsx)(t.code,{children:`cloud`}),` becomes
`,(0,n.jsx)(t.code,{children:`+sinequa +(cloud)`}),`. It is a facet of its own, beside the others — the search box replaces the question, this field
narrows the answer. The refines already applied are shown by `,(0,n.jsx)(t.a,{href:`/atomic-angular/filters/applied-filters`,children:`Applied filters`}),`, one removable chip each.`]}),`
`,(0,n.jsx)(a,{title:`Concept — a refine is part of the search text`,children:(0,n.jsxs)(t.p,{children:[`A refine is not a filter: it lives in the full-text query (`,(0,n.jsx)(t.code,{children:`QueryParamsStore.text`}),`), as a `,(0,n.jsx)(t.code,{children:`+(group)`}),`. The filters, the tab and
the sort are left alone. A `,(0,n.jsx)(t.code,{children:`+(group)`}),` typed by hand counts as a refine too — the two cannot be told apart, and need not be.`]})}),`
`,(0,n.jsx)(t.h2,{id:`minimal-example`,children:`Minimal example`}),`
`,(0,n.jsx)(c,{id:`refine-basic`,title:`A refine field and its chips`,children:(0,n.jsx)(u,{value:`angular`,children:(0,n.jsx)(n.Fragment,{children:(0,n.jsx)(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-light":`#24292e`,"--shiki-dark":`#e1e4e8`,"--shiki-light-bg":`#fff`,"--shiki-dark-bg":`#24292e`},tabIndex:`0`,title:`search.page.ts`,icon:`<svg viewBox="0 0 24 24"><path d="M1.125 0C.502 0 0 .502 0 1.125v21.75C0 23.498.502 24 1.125 24h21.75c.623 0 1.125-.502 1.125-1.125V1.125C24 .502 23.498 0 22.875 0zm17.363 9.75c.612 0 1.154.037 1.627.111a6.38 6.38 0 0 1 1.306.34v2.458a3.95 3.95 0 0 0-.643-.361 5.093 5.093 0 0 0-.717-.26 5.453 5.453 0 0 0-1.426-.2c-.3 0-.573.028-.819.086a2.1 2.1 0 0 0-.623.242c-.17.104-.3.229-.393.374a.888.888 0 0 0-.14.49c0 .196.053.373.156.529.104.156.252.304.443.444s.423.276.696.41c.273.135.582.274.926.416.47.197.892.407 1.266.628.374.222.695.473.963.753.268.279.472.598.614.957.142.359.214.776.214 1.253 0 .657-.125 1.21-.373 1.656a3.033 3.033 0 0 1-1.012 1.085 4.38 4.38 0 0 1-1.487.596c-.566.12-1.163.18-1.79.18a9.916 9.916 0 0 1-1.84-.164 5.544 5.544 0 0 1-1.512-.493v-2.63a5.033 5.033 0 0 0 3.237 1.2c.333 0 .624-.03.872-.09.249-.06.456-.144.623-.25.166-.108.29-.234.373-.38a1.023 1.023 0 0 0-.074-1.089 2.12 2.12 0 0 0-.537-.5 5.597 5.597 0 0 0-.807-.444 27.72 27.72 0 0 0-1.007-.436c-.918-.383-1.602-.852-2.053-1.405-.45-.553-.676-1.222-.676-2.005 0-.614.123-1.141.369-1.582.246-.441.58-.804 1.004-1.089a4.494 4.494 0 0 1 1.47-.629 7.536 7.536 0 0 1 1.77-.201zm-15.113.188h9.563v2.166H9.506v9.646H6.789v-9.646H3.375z" fill="currentColor" /></svg>`,children:(0,n.jsxs)(t.code,{children:[(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`import`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` { Component, inject } `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`from`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:` "@angular/core"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`;`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`import`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` { AppliedFiltersComponent, QueryService, RefineComponent } `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`from`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:` "@sinequa/atomic-angular"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`;`})]}),`
`,(0,n.jsx)(t.span,{className:`line`}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`@`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:`Component`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`({`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`  selector: `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`"search-page"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`,`})]}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`  imports: [RefineComponent, AppliedFiltersComponent],`})}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`  template: `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:"`"})]}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`    <Refine (changed)="search()" />`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`    <applied-filters [showRefines]="true" (changed)="search()" />`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:"  `"})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`})`})}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`export`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:` class`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:` SearchPage`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` {`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`  private`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:` readonly`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#E36209`,"--shiki-dark":`#FFAB70`},children:` queryService`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:` =`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:` inject`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`(QueryService);`})]}),`
`,(0,n.jsx)(t.span,{className:`line`}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`  protected`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:` search`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`() {`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#005CC5`,"--shiki-dark":`#79B8FF`},children:`    this`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`.queryService.`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:`search`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`().`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:`subscribe`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`();`})]}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`  }`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`}`})})]})})})})}),`
`,(0,n.jsxs)(t.p,{children:[`Validating (Enter or the button) writes the new text to `,(0,n.jsx)(t.code,{children:`QueryParamsStore`}),`, puts the search back on its first page and records a
`,(0,n.jsx)(t.code,{children:`Search_Refine`}),` audit event. The field is emptied: what was applied is now a chip.`]}),`
`,(0,n.jsx)(t.h2,{id:`suggestions`,children:`Suggestions`}),`
`,(0,n.jsxs)(t.p,{children:[`As the user types, the application's suggest queries propose `,(0,n.jsx)(t.strong,{children:`terms`}),`, through `,(0,n.jsx)(t.code,{children:`AutocompleteService.suggestTerms(text)`}),`: one flat list, without the recent searches, saved searches or bookmarks of the `,(0,n.jsx)(t.a,{href:`/atomic-angular/bookmarks-and-searches/search-box`,children:`search box`}),` — those are whole searches, not terms to add. The first row is always the text `,(0,n.jsx)(t.strong,{children:`as typed`}),`, so Enter refines with what was written and the arrows reach the proposals; a proposal that repeats the typed text (whatever its case) is left out. With no suggest query configured, `,(0,n.jsx)(t.code,{children:`[suggestions]="false"`}),`, or nothing proposed, the field is a plain one and Enter refines with the typed text. A failed query is said in the list (`,(0,n.jsx)(t.code,{children:`Search failed`}),`) and leaves Enter working; an expired session (401) starts the sign-in flow, as in the search box. A request a newer text supersedes is `,(0,n.jsx)(t.strong,{children:`cancelled`}),` on the network (the `,(0,n.jsx)(t.code,{children:`signal`}),` goes through `,(0,n.jsx)(t.code,{children:`suggestTerms`}),` to `,(0,n.jsx)(t.code,{children:`client.api.suggest.list`}),`), and a cancellation is neither shown nor logged as a failure. The field is galactik's `,(0,n.jsx)(t.code,{children:`Autocomplete`}),`, so the keyboard, the debounce, the cancelled searches and, on a touch device, the 44px rows and the button that puts the on-screen keyboard away come with it.`]}),`
`,(0,n.jsx)(t.h2,{id:`how-it-works`,children:`How it works`}),`
`,(0,n.jsx)(d,{svg:`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 433.192 1024.7839999999999" width="433.192" height="1024.7839999999999" style="--bg:var(--color-fd-card);--fg:var(--color-fd-foreground);--line:var(--color-fd-muted-foreground);--accent:var(--color-fd-primary);--muted:var(--color-fd-muted-foreground);--surface:var(--color-fd-secondary);--border:color-mix(in oklab, var(--color-fd-muted-foreground) 70%, var(--color-fd-border))">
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
<polyline class="edge" data-from="A" data-to="B" data-style="solid" data-arrow-start="false" data-arrow-end="true" points="216.9665,44.900000000000006 216.9665,92.9" fill="none" stroke="var(--_line)" stroke-width="1" marker-end="url(#arrowhead)" />
<polyline class="edge" data-from="B" data-to="C" data-style="solid" data-arrow-start="false" data-arrow-end="true" points="216.9665,129.8 216.9665,177.8" fill="none" stroke="var(--_line)" stroke-width="1" marker-end="url(#arrowhead)" />
<polyline class="edge" data-from="C" data-to="D" data-style="solid" data-arrow-start="false" data-arrow-end="true" points="216.9665,214.70000000000002 216.9665,262.70000000000005" fill="none" stroke="var(--_line)" stroke-width="1" marker-end="url(#arrowhead)" />
<polyline class="edge" data-from="D" data-to="E" data-style="solid" data-arrow-start="false" data-arrow-end="true" points="216.9665,299.6 216.9665,347.6" fill="none" stroke="var(--_line)" stroke-width="1" marker-end="url(#arrowhead)" />
<polyline class="edge" data-from="E" data-to="F" data-style="solid" data-arrow-start="false" data-arrow-end="true" points="216.9665,384.5 216.9665,432.5" fill="none" stroke="var(--_line)" stroke-width="1" marker-end="url(#arrowhead)" />
<polyline class="edge" data-from="F" data-to="G" data-style="solid" data-arrow-start="false" data-arrow-end="true" points="216.9665,469.4 216.9665,517.4000000000001" fill="none" stroke="var(--_line)" stroke-width="1" marker-end="url(#arrowhead)" />
<polyline class="edge" data-from="G" data-to="H" data-style="solid" data-arrow-start="false" data-arrow-end="true" data-label="yes" points="159.78583333333336,803.3033333333333 159.78583333333336,896.4839999999999 105.66849999999998,896.4839999999999 105.66849999999998,976.7839999999999" fill="none" stroke="var(--_line)" stroke-width="1" marker-end="url(#arrowhead)" />
<polyline class="edge" data-from="G" data-to="I" data-style="solid" data-arrow-start="false" data-arrow-end="true" data-label="no" points="274.14716666666664,803.3033333333333 274.14716666666664,896.4839999999999 328.2645,896.4839999999999 328.2645,976.7839999999999" fill="none" stroke="var(--_line)" stroke-width="1" marker-end="url(#arrowhead)" />
<g class="edge-label" data-from="G" data-to="H" data-label="yes">
  <rect x="87.66849999999998" y="903.4839999999999" width="35.47" height="30.3" rx="2" ry="2" fill="var(--bg)" stroke="var(--_inner-stroke)" stroke-width="1" />
  <text x="105.40349999999998" y="918.6339999999999" text-anchor="middle" font-size="11" font-weight="400" fill="var(--_text-sec)" dy="3.8499999999999996">yes</text>
</g>
<g class="edge-label" data-from="G" data-to="I" data-label="no">
  <rect x="313.2645" y="903.4839999999999" width="29.53" height="30.3" rx="2" ry="2" fill="var(--bg)" stroke="var(--_inner-stroke)" stroke-width="1" />
  <text x="328.0295" y="918.6339999999999" text-anchor="middle" font-size="11" font-weight="400" fill="var(--_text-sec)" dy="3.8499999999999996">no</text>
</g>
<g class="node" data-id="A" data-label="user types cloud" data-shape="rectangle">
  <rect x="147.08549999999997" y="8" width="139.762" height="36.900000000000006" rx="0" ry="0" fill="var(--_node-fill)" stroke="var(--_node-stroke)" stroke-width="0.75" />
  <text x="216.96649999999997" y="26.450000000000003" text-anchor="middle" font-size="13" font-weight="500" fill="var(--_text)" dy="4.55">user types cloud</text>
</g>
<g class="node" data-id="B" data-label="addRefine(text, cloud)" data-shape="rectangle">
  <rect x="133.37699999999995" y="92.9" width="167.179" height="36.900000000000006" rx="0" ry="0" fill="var(--_node-fill)" stroke="var(--_node-stroke)" stroke-width="0.75" />
  <text x="216.96649999999994" y="111.35000000000001" text-anchor="middle" font-size="13" font-weight="500" fill="var(--_text)" dy="4.55">addRefine(text, cloud)</text>
</g>
<g class="node" data-id="C" data-label="terms already there become mandatory, - exclusions stay" data-shape="rectangle">
  <rect x="30.74850000000002" y="177.8" width="372.4359999999999" height="36.900000000000006" rx="0" ry="0" fill="var(--_node-fill)" stroke="var(--_node-stroke)" stroke-width="0.75" />
  <text x="216.9665" y="196.25" text-anchor="middle" font-size="13" font-weight="500" fill="var(--_text)" dy="4.55">terms already there become mandatory, - exclusions stay</text>
</g>
<g class="node" data-id="D" data-label="+sinequa +(cloud)" data-shape="rectangle">
  <rect x="143.75099999999998" y="262.70000000000005" width="146.43099999999998" height="36.900000000000006" rx="0" ry="0" fill="var(--_node-fill)" stroke="var(--_node-stroke)" stroke-width="0.75" />
  <text x="216.96649999999997" y="281.15000000000003" text-anchor="middle" font-size="13" font-weight="500" fill="var(--_text)" dy="4.55">+sinequa +(cloud)</text>
</g>
<g class="node" data-id="E" data-label="QueryParamsStore.patch — text, page reset, Search_Refine" data-shape="rectangle">
  <rect x="22.968000000000032" y="347.6" width="387.9969999999999" height="36.900000000000006" rx="0" ry="0" fill="var(--_node-fill)" stroke="var(--_node-stroke)" stroke-width="0.75" />
  <text x="216.9665" y="366.05" text-anchor="middle" font-size="13" font-weight="500" fill="var(--_text)" dy="4.55">QueryParamsStore.patch — text, page reset, Search_Refine</text>
</g>
<g class="node" data-id="F" data-label="QueryService.search()" data-shape="rectangle">
  <rect x="127.07849999999998" y="432.5" width="179.77599999999998" height="36.900000000000006" rx="0" ry="0" fill="var(--_node-fill)" stroke="var(--_node-stroke)" stroke-width="0.75" />
  <text x="216.96649999999997" y="450.95" text-anchor="middle" font-size="13" font-weight="500" fill="var(--_text)" dy="4.55">QueryService.search()</text>
</g>
<g class="node" data-id="G" data-label="strict refine and isRefinementOf(previous, next)?" data-shape="diamond">
  <polygon points="216.9665,517.4000000000001 388.5084999999999,688.942 216.9665,860.4839999999999 45.42450000000005,688.942" fill="var(--_node-fill)" stroke="var(--_node-stroke)" stroke-width="0.75" />
  <text x="216.9665" y="688.942" text-anchor="middle" font-size="13" font-weight="500" fill="var(--_text)" dy="4.55">strict refine and isRefinementOf(previous, next)?</text>
</g>
<g class="node" data-id="H" data-label="send the previous queryId" data-shape="rectangle">
  <rect x="8" y="976.7839999999999" width="195.33699999999996" height="36.900000000000006" rx="0" ry="0" fill="var(--_node-fill)" stroke="var(--_node-stroke)" stroke-width="0.75" />
  <text x="105.66849999999998" y="995.2339999999999" text-anchor="middle" font-size="13" font-weight="500" fill="var(--_text)" dy="4.55">send the previous queryId</text>
</g>
<g class="node" data-id="I" data-label="search afresh, no queryId" data-shape="rectangle">
  <rect x="231.337" y="976.7839999999999" width="193.85500000000002" height="36.900000000000006" rx="0" ry="0" fill="var(--_node-fill)" stroke="var(--_node-stroke)" stroke-width="0.75" />
  <text x="328.2645" y="995.2339999999999" text-anchor="middle" font-size="13" font-weight="500" fill="var(--_text)" dy="4.55">search afresh, no queryId</text>
</g>
</svg>`,chart:`flowchart TD
    A["user types cloud"] --> B["addRefine(text, cloud)"]
    B --> C["terms already there become mandatory, - exclusions stay"]
    C --> D["+sinequa +(cloud)"]
    D --> E["QueryParamsStore.patch — text, page reset, Search_Refine"]
    E --> F["QueryService.search()"]
    F --> G{"strict refine and isRefinementOf(previous, next)?"}
    G -->|"yes"| H["send the previous queryId"]
    G -->|"no"| I["search afresh, no queryId"]`}),`
`,(0,n.jsxs)(t.p,{children:[(0,n.jsx)(t.code,{children:`addRefine`}),` makes the existing terms mandatory so the new search is a subset of the previous one, `,(0,n.jsx)(t.strong,{children:`except the exclusions`}),`: `,(0,n.jsx)(t.code,{children:`-legacy`}),`
stays `,(0,n.jsx)(t.code,{children:`-legacy`}),`, since turning it into `,(0,n.jsx)(t.code,{children:`+legacy`}),` would change "without" into "with". A refine already present is not added twice, and
parentheses typed in the field are dropped (they would end the group early).`]}),`
`,(0,n.jsx)(t.h2,{id:`strict-refine`,children:`Strict refine`}),`
`,(0,n.jsxs)(t.p,{children:[`When the query is configured in strict refine mode in the application (`,(0,n.jsx)(t.code,{children:`strictRefine`}),` on the query), a refined search may only return
documents the previous search already returned. The engine hands back an id (`,(0,n.jsx)(t.code,{children:`result.attributes.queryid`}),`) that the client sends on the
next search as `,(0,n.jsx)(t.code,{children:`query.queryId`}),`.`]}),`
`,(0,n.jsxs)(t.p,{children:[`There is nothing to wire. `,(0,n.jsx)(t.code,{children:`QueryService`}),` keeps the id of the last search and sends it back `,(0,n.jsx)(t.strong,{children:`only`}),` when the new search can only narrow
that one (`,(0,n.jsx)(t.code,{children:`isRefinementOf`}),`): same query name, tab and basket; every term still there with the same effect; every filter condition still
there unchanged. Sort and page are ignored, as they reorder or slice the same documents.`]}),`
`,(0,n.jsxs)(t.table,{children:[(0,n.jsx)(t.thead,{children:(0,n.jsxs)(t.tr,{children:[(0,n.jsx)(t.th,{children:`Change from the previous search`}),(0,n.jsxs)(t.th,{children:[(0,n.jsx)(t.code,{children:`queryId`}),` sent`]})]})}),(0,n.jsxs)(t.tbody,{children:[(0,n.jsxs)(t.tr,{children:[(0,n.jsx)(t.td,{children:`A refine added`}),(0,n.jsx)(t.td,{children:`yes`})]}),(0,n.jsxs)(t.tr,{children:[(0,n.jsx)(t.td,{children:`A filter added`}),(0,n.jsx)(t.td,{children:`yes`})]}),(0,n.jsxs)(t.tr,{children:[(0,n.jsx)(t.td,{children:`Another page or another sort`}),(0,n.jsx)(t.td,{children:`yes`})]}),(0,n.jsxs)(t.tr,{children:[(0,n.jsx)(t.td,{children:`New text`}),(0,n.jsx)(t.td,{children:`no`})]}),(0,n.jsxs)(t.tr,{children:[(0,n.jsx)(t.td,{children:`A refine or a filter removed`}),(0,n.jsx)(t.td,{children:`no — it widens the results`})]}),(0,n.jsxs)(t.tr,{children:[(0,n.jsx)(t.td,{children:`Another tab, query or basket`}),(0,n.jsx)(t.td,{children:`no`})]}),(0,n.jsxs)(t.tr,{children:[(0,n.jsx)(t.td,{children:`The previous search failed`}),(0,n.jsx)(t.td,{children:`no`})]})]})]}),`
`,(0,n.jsxs)(t.p,{children:[`The id is not in the URL and not in `,(0,n.jsx)(t.code,{children:`QueryParamsStore`}),`: it belongs to a result the engine holds for the session and means nothing after
a reload. It is also forgotten each time the application is (re-)initialized — a first login, a sign-in after a logout, a user override — next to the reset of `,(0,n.jsx)(t.code,{children:`QueryParamsStore`}),`, so one session's id never reaches the next one (`,(0,n.jsx)(t.code,{children:`StrictRefineMemory.clear()`}),` does it, for a host that starts sessions itself). `,(0,n.jsx)(t.code,{children:`AppStore.isStrictRefine(queryName?)`}),` tells whether a query runs in this mode.`]}),`
`,(0,n.jsx)(t.h2,{id:`recipes`,children:`Recipes`}),`
`,(0,n.jsx)(t.h3,{id:`chips-inside-the-field`,children:`Chips inside the field`}),`
`,(0,n.jsxs)(t.p,{children:[(0,n.jsx)(t.code,{children:`chips="inline"`}),` draws the refines already applied as chips `,(0,n.jsx)(t.strong,{children:`inside the field`}),`, and Backspace in an empty field removes the last one. It is off by default, because `,(0,n.jsx)(t.code,{children:`<applied-filters [showRefines]>`}),` shows the same chips with the other filters: turn one of the two off to avoid saying it twice.`]}),`
`,(0,n.jsx)(c,{id:`refine-inline-chips`,title:`Refines as chips of the field`,children:(0,n.jsx)(u,{value:`angular`,children:(0,n.jsx)(n.Fragment,{children:(0,n.jsx)(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-light":`#24292e`,"--shiki-dark":`#e1e4e8`,"--shiki-light-bg":`#fff`,"--shiki-dark-bg":`#24292e`},tabIndex:`0`,title:`sample.component.ts`,icon:`<svg viewBox="0 0 24 24"><path d="M1.125 0C.502 0 0 .502 0 1.125v21.75C0 23.498.502 24 1.125 24h21.75c.623 0 1.125-.502 1.125-1.125V1.125C24 .502 23.498 0 22.875 0zm17.363 9.75c.612 0 1.154.037 1.627.111a6.38 6.38 0 0 1 1.306.34v2.458a3.95 3.95 0 0 0-.643-.361 5.093 5.093 0 0 0-.717-.26 5.453 5.453 0 0 0-1.426-.2c-.3 0-.573.028-.819.086a2.1 2.1 0 0 0-.623.242c-.17.104-.3.229-.393.374a.888.888 0 0 0-.14.49c0 .196.053.373.156.529.104.156.252.304.443.444s.423.276.696.41c.273.135.582.274.926.416.47.197.892.407 1.266.628.374.222.695.473.963.753.268.279.472.598.614.957.142.359.214.776.214 1.253 0 .657-.125 1.21-.373 1.656a3.033 3.033 0 0 1-1.012 1.085 4.38 4.38 0 0 1-1.487.596c-.566.12-1.163.18-1.79.18a9.916 9.916 0 0 1-1.84-.164 5.544 5.544 0 0 1-1.512-.493v-2.63a5.033 5.033 0 0 0 3.237 1.2c.333 0 .624-.03.872-.09.249-.06.456-.144.623-.25.166-.108.29-.234.373-.38a1.023 1.023 0 0 0-.074-1.089 2.12 2.12 0 0 0-.537-.5 5.597 5.597 0 0 0-.807-.444 27.72 27.72 0 0 0-1.007-.436c-.918-.383-1.602-.852-2.053-1.405-.45-.553-.676-1.222-.676-2.005 0-.614.123-1.141.369-1.582.246-.441.58-.804 1.004-1.089a4.494 4.494 0 0 1 1.47-.629 7.536 7.536 0 0 1 1.77-.201zm-15.113.188h9.563v2.166H9.506v9.646H6.789v-9.646H3.375z" fill="currentColor" /></svg>`,children:(0,n.jsxs)(t.code,{children:[(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`import`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` { Component } `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`from`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:` "@angular/core"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`;`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`import`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` { RefineComponent } `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`from`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:` "@sinequa/atomic-angular"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`;`})]}),`
`,(0,n.jsx)(t.span,{className:`line`}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`@`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:`Component`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`({`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`  selector: `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`"sample-component"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`,`})]}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`  imports: [RefineComponent],`})}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`  template: `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:'` <Refine chips="inline" (removed)="search()" /> `'})]}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`})`})}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`export`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:` class`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:` SampleComponent`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` {`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`  protected`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:` search`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`() {`})]}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#6A737D`,"--shiki-dark":`#6A737D`},children:`    // re-run the query`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`  }`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`}`})})]})})})})}),`
`,(0,n.jsx)(t.h3,{id:`the-search-text-as-a-chip`,children:`The search text as a chip`}),`
`,(0,n.jsx)(c,{id:`refine-text-chip`,title:`What the query is made of: text, refines and filters`,children:(0,n.jsx)(u,{value:`angular`,children:(0,n.jsx)(n.Fragment,{children:(0,n.jsx)(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-light":`#24292e`,"--shiki-dark":`#e1e4e8`,"--shiki-light-bg":`#fff`,"--shiki-dark-bg":`#24292e`},tabIndex:`0`,title:`sample.component.ts`,icon:`<svg viewBox="0 0 24 24"><path d="M1.125 0C.502 0 0 .502 0 1.125v21.75C0 23.498.502 24 1.125 24h21.75c.623 0 1.125-.502 1.125-1.125V1.125C24 .502 23.498 0 22.875 0zm17.363 9.75c.612 0 1.154.037 1.627.111a6.38 6.38 0 0 1 1.306.34v2.458a3.95 3.95 0 0 0-.643-.361 5.093 5.093 0 0 0-.717-.26 5.453 5.453 0 0 0-1.426-.2c-.3 0-.573.028-.819.086a2.1 2.1 0 0 0-.623.242c-.17.104-.3.229-.393.374a.888.888 0 0 0-.14.49c0 .196.053.373.156.529.104.156.252.304.443.444s.423.276.696.41c.273.135.582.274.926.416.47.197.892.407 1.266.628.374.222.695.473.963.753.268.279.472.598.614.957.142.359.214.776.214 1.253 0 .657-.125 1.21-.373 1.656a3.033 3.033 0 0 1-1.012 1.085 4.38 4.38 0 0 1-1.487.596c-.566.12-1.163.18-1.79.18a9.916 9.916 0 0 1-1.84-.164 5.544 5.544 0 0 1-1.512-.493v-2.63a5.033 5.033 0 0 0 3.237 1.2c.333 0 .624-.03.872-.09.249-.06.456-.144.623-.25.166-.108.29-.234.373-.38a1.023 1.023 0 0 0-.074-1.089 2.12 2.12 0 0 0-.537-.5 5.597 5.597 0 0 0-.807-.444 27.72 27.72 0 0 0-1.007-.436c-.918-.383-1.602-.852-2.053-1.405-.45-.553-.676-1.222-.676-2.005 0-.614.123-1.141.369-1.582.246-.441.58-.804 1.004-1.089a4.494 4.494 0 0 1 1.47-.629 7.536 7.536 0 0 1 1.77-.201zm-15.113.188h9.563v2.166H9.506v9.646H6.789v-9.646H3.375z" fill="currentColor" /></svg>`,children:(0,n.jsxs)(t.code,{children:[(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`import`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` { Component } `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`from`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:` "@angular/core"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`;`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`import`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` { AppliedFiltersComponent, RefineComponent } `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`from`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:` "@sinequa/atomic-angular"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`;`})]}),`
`,(0,n.jsx)(t.span,{className:`line`}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`@`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:`Component`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`({`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`  selector: `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`"sample-component"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`,`})]}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`  imports: [RefineComponent, AppliedFiltersComponent],`})}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`  template: `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:"`"})]}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`    <Refine />`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`    <applied-filters [showText]="true" [showRefines]="true" />`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:"  `"})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`})`})}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`export`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:` class`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:` SampleComponent`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` {}`})]})]})})})})}),`
`,(0,n.jsxs)(t.p,{children:[(0,n.jsx)(t.code,{children:`showText`}),` adds a chip for the text without its refines (`,(0,n.jsx)(t.code,{children:`+sinequa -legacy +(cloud)`}),` reads `,(0,n.jsx)(t.code,{children:`sinequa -legacy`}),`). Removing it empties the text
and keeps the refines. `,(0,n.jsx)(t.strong,{children:`Clear all`}),` empties whatever is shown: the filters, the refines and, with `,(0,n.jsx)(t.code,{children:`showText`}),`, the text.`]}),`
`,(0,n.jsx)(t.h3,{id:`using-the-helpers`,children:`Using the helpers`}),`
`,(0,n.jsx)(t.p,{children:`The helpers are pure and exported, for a host that builds its own UI.`}),`
`,(0,n.jsx)(c,{id:`refine-helpers`,title:`Add, read and remove a refine`,children:(0,n.jsx)(u,{value:`angular`,children:(0,n.jsx)(n.Fragment,{children:(0,n.jsx)(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-light":`#24292e`,"--shiki-dark":`#e1e4e8`,"--shiki-light-bg":`#fff`,"--shiki-dark-bg":`#24292e`},tabIndex:`0`,title:`sample.ts`,icon:`<svg viewBox="0 0 24 24"><path d="M1.125 0C.502 0 0 .502 0 1.125v21.75C0 23.498.502 24 1.125 24h21.75c.623 0 1.125-.502 1.125-1.125V1.125C24 .502 23.498 0 22.875 0zm17.363 9.75c.612 0 1.154.037 1.627.111a6.38 6.38 0 0 1 1.306.34v2.458a3.95 3.95 0 0 0-.643-.361 5.093 5.093 0 0 0-.717-.26 5.453 5.453 0 0 0-1.426-.2c-.3 0-.573.028-.819.086a2.1 2.1 0 0 0-.623.242c-.17.104-.3.229-.393.374a.888.888 0 0 0-.14.49c0 .196.053.373.156.529.104.156.252.304.443.444s.423.276.696.41c.273.135.582.274.926.416.47.197.892.407 1.266.628.374.222.695.473.963.753.268.279.472.598.614.957.142.359.214.776.214 1.253 0 .657-.125 1.21-.373 1.656a3.033 3.033 0 0 1-1.012 1.085 4.38 4.38 0 0 1-1.487.596c-.566.12-1.163.18-1.79.18a9.916 9.916 0 0 1-1.84-.164 5.544 5.544 0 0 1-1.512-.493v-2.63a5.033 5.033 0 0 0 3.237 1.2c.333 0 .624-.03.872-.09.249-.06.456-.144.623-.25.166-.108.29-.234.373-.38a1.023 1.023 0 0 0-.074-1.089 2.12 2.12 0 0 0-.537-.5 5.597 5.597 0 0 0-.807-.444 27.72 27.72 0 0 0-1.007-.436c-.918-.383-1.602-.852-2.053-1.405-.45-.553-.676-1.222-.676-2.005 0-.614.123-1.141.369-1.582.246-.441.58-.804 1.004-1.089a4.494 4.494 0 0 1 1.47-.629 7.536 7.536 0 0 1 1.77-.201zm-15.113.188h9.563v2.166H9.506v9.646H6.789v-9.646H3.375z" fill="currentColor" /></svg>`,children:(0,n.jsxs)(t.code,{children:[(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`import`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` { addRefine, getRefines, removeRefine } `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`from`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:` "@sinequa/atomic-angular"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`;`})]}),`
`,(0,n.jsx)(t.span,{className:`line`}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`const`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#005CC5`,"--shiki-dark":`#79B8FF`},children:` text`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:` =`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:` addRefine`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`(`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`"sinequa -legacy"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`, `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`"cloud"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`); `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6A737D`,"--shiki-dark":`#6A737D`},children:`// "+sinequa -legacy +(cloud)"`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:`getRefines`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`(text); `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6A737D`,"--shiki-dark":`#6A737D`},children:`// ["cloud"]`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:`removeRefine`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`(text, `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`"cloud"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`); `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6A737D`,"--shiki-dark":`#6A737D`},children:`// "+sinequa -legacy"`})]})]})})})})}),`
`,(0,n.jsx)(t.h2,{id:`options`,children:`Options`}),`
`,(0,n.jsx)(t.h3,{id:`refine`,children:`Refine`}),`
`,(0,n.jsx)(f,{type:{size:{type:`"sm" | "md" | "lg"`,default:`"md"`,description:`Size of the field. lg is the 44px a touch device needs.`},placeholder:{type:`string`,description:`Replaces the translated placeholder.`},syncUrl:{type:`boolean`,default:`true`,description:`Whether the refine is reflected in the URL.`},chips:{type:`"inline" | "none"`,default:`"none"`,description:`Draws the refines already applied as chips inside the field.`},suggestions:{type:`boolean`,default:`true`,description:`Whether the suggest queries propose terms as the user types.`},suggestDelay:{type:`number`,default:`300`,description:`Milliseconds of silence before the suggestions are asked for.`},changed:{type:`output<string>`,description:`Emitted with the refine that was added, once the search is updated.`},removed:{type:`output<string>`,description:`Emitted with the refine removed from its chip in the field (chips inline).`}}}),`
`,(0,n.jsx)(t.h3,{id:`applied-filters`,children:`Applied filters`}),`
`,(0,n.jsx)(f,{type:{showRefines:{type:`boolean`,default:`false`,description:`One removable chip per refine. Always read from and written to QueryParamsStore, even with a controlled filters.`},showText:{type:`boolean`,default:`false`,description:`A chip for the search text apart from its refines. Removing it empties the text.`}}}),`
`,(0,n.jsx)(t.h3,{id:`helpers`,children:`Helpers`}),`
`,(0,n.jsx)(f,{type:{addRefine:{type:`(text, refine) => string`,description:`The text once the refine is added.`},getRefines:{type:`(text) => string[]`,description:`The mandatory +(group) patterns, oldest first.`},removeRefine:{type:`(text, refine) => string`,description:`The text without one refine.`},clearRefines:{type:`(text) => string`,description:`The text without any refine.`},getBaseText:{type:`(text) => string`,description:`The text as it reads, without refines nor the + they put on terms.`},parseQueryText:{type:`(text) => TextPattern[]`,description:`Splits a full-text query into group, adjacent, exact, regex and token patterns.`},rewriteQueryText:{type:`(patterns) => string`,description:`The inverse of parseQueryText.`},isRefinementOf:{type:`(previous, next) => boolean`,description:`Whether the next search can only narrow the previous one.`}}}),`
`,(0,n.jsx)(t.h2,{id:`pitfalls`,children:`Pitfalls`}),`
`,(0,n.jsxs)(i,{children:[(0,n.jsx)(r,{title:`Strict refine never kicks in`,children:(0,n.jsxs)(t.p,{children:[`The query is not configured for it: `,(0,n.jsx)(t.code,{children:`AppStore.isStrictRefine()`}),` reads `,(0,n.jsx)(t.code,{children:`strictRefine`}),` on the query of the application. Also check
that the search that precedes the refine succeeded and came back with `,(0,n.jsx)(t.code,{children:`attributes.queryid`}),` — a failed search forgets the id.`]})}),(0,n.jsx)(r,{title:`The id is dropped although only a refine was added`,children:(0,n.jsxs)(t.p,{children:[(0,n.jsx)(t.code,{children:`isRefinementOf`}),` compares the previous `,(0,n.jsx)(t.strong,{children:`sent`}),` query with the new one. A change in tab, query name or basket, or a filter that
disappeared, makes the new search a different one. A filter whose value list grew (`,(0,n.jsx)(t.code,{children:`in`}),` with one more value) widens the results and
counts as a different search too.`]})}),(0,n.jsx)(r,{title:`No suggestions appear`,children:(0,n.jsxs)(t.p,{children:[`The application has no suggest query configured (`,(0,n.jsx)(t.code,{children:`autocomplete`}),` web service, `,(0,n.jsx)(t.code,{children:`suggestQueries`}),`), `,(0,n.jsx)(t.code,{children:`[suggestions]`}),` is `,(0,n.jsx)(t.code,{children:`false`}),`, or the suggest
queries found nothing for that text — the field then says "No suggestion" and Enter still refines with the typed text. Suggestions
are fetched once the user pauses (`,(0,n.jsx)(t.code,{children:`suggestDelay`}),`, 300 ms).`]})}),(0,n.jsx)(r,{title:`Enter refines with the text, not with a suggestion`,children:(0,n.jsx)(t.p,{children:`The first row is the text as typed and it is the one highlighted when the list opens, so Enter refines with what was written. Press
the down arrow to move to a proposal.`})}),(0,n.jsx)(r,{title:`An excluded term became mandatory`,children:(0,n.jsxs)(t.p,{children:[`Not with `,(0,n.jsx)(t.code,{children:`addRefine`}),`: exclusions (`,(0,n.jsx)(t.code,{children:`-term`}),`) are kept. If your own code turns every term into `,(0,n.jsx)(t.code,{children:`+term`}),`, it will change "without X" into "with X".`]})})]}),`
`,(0,n.jsx)(t.h2,{id:`whats-next`,children:`What's next`}),`
`,(0,n.jsxs)(s,{children:[(0,n.jsx)(o,{title:`Applied filters`,href:`/atomic-angular/filters/applied-filters`,children:(0,n.jsx)(t.p,{children:`The chips that show the refines and let each one go.`})}),(0,n.jsx)(o,{title:`Query`,href:`/atomic-angular/results/query`,children:(0,n.jsx)(t.p,{children:`How a search is sent, and the result it publishes.`})})]})]})}function c(e={}){let{wrapper:t}=e.components||{};return t?(0,n.jsx)(t,{...e,children:(0,n.jsx)(s,{...e})}):s(e)}function l(e,t){throw Error(`Expected `+(t?`component`:`object`)+" `"+e+"` to be defined: you likely forgot to import, pass, or provide it.")}export{i as _markdown,c as default,r as frontmatter,a as structuredData,o as toc};