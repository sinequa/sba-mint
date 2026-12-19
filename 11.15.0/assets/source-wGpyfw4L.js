import{r as e}from"./rolldown-runtime-XKyaHtl9.js";import{t}from"./jsx-runtime-LKYXHABd.js";var n=e(t()),r={title:`Sort Selector`,description:`A dropdown listing the sort choices a tab or query configuration actually offers, resolved from the current result rather than passed in by hand.`,icon:`ArrowDownUp`},i=`

\`<sort-selector>\` reads which sort choices apply from the **result** it is given — a tab search and a regular
query can expose different lists, and the component resolves the right one instead of the caller having to
know which applies.

## Minimal example [#minimal-example]

<CodeSample id="sort-selector-basic" title="Sorting the current result">
  <Lang value="angular">
    \`\`\`ts title="results-toolbar.component.ts"
    import { Component, signal } from "@angular/core";
    import { SortSelectorComponent } from "@sinequa/atomic-angular";
    import type { Result } from "@sinequa/atomic";
    import type { SortingChoice } from "@sinequa/atomic-angular";

    @Component({
      selector: "results-toolbar",
      imports: [SortSelectorComponent],
      template: \`
        @if (result(); as r) {
          <sort-selector [result]="r" (onSort)="applySort($event)" />
        }
      \`,
    })
    export class ResultsToolbarComponent {
      protected readonly result = signal<Result | undefined>(undefined);

      protected applySort(sort: SortingChoice) {
        console.log(sort.name, sort.$isDesc);
      }
    }
    \`\`\`
  </Lang>
</CodeSample>

## How it works [#how-it-works]

1. **Tab search** — extracts sorting choices from the specific tab's own configuration (\`tab.sortingChoices\`),
   falling back to the query's if the tab defines none.
2. **Regular query** — uses the query configuration's \`sortingChoices\` directly.
3. Either way, a choice whose \`orderByClause\` includes \`globalrelevance\` is filtered out when the result has no
   relevance score (\`!result().hasRelevance\`) — a relevance sort makes no sense without one.

<Mermaid
  svg="<svg xmlns=&#x22;http://www.w3.org/2000/svg&#x22; viewBox=&#x22;0 0 403.76174999999995 897.4999999999999&#x22; width=&#x22;403.76174999999995&#x22; height=&#x22;897.4999999999999&#x22; style=&#x22;--bg:var(--color-fd-card);--fg:var(--color-fd-foreground);--line:var(--color-fd-muted-foreground);--accent:var(--color-fd-primary);--muted:var(--color-fd-muted-foreground);--surface:var(--color-fd-secondary);--border:color-mix(in oklab, var(--color-fd-muted-foreground) 70%, var(--color-fd-border))&#x22;>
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
<polyline class=&#x22;edge&#x22; data-from=&#x22;Result&#x22; data-to=&#x22;Tab&#x22; data-style=&#x22;solid&#x22; data-arrow-start=&#x22;false&#x22; data-arrow-end=&#x22;true&#x22; points=&#x22;209.00074999999998,44.900000000000006 209.00074999999998,92.9&#x22; fill=&#x22;none&#x22; stroke=&#x22;var(--_line)&#x22; stroke-width=&#x22;1&#x22; marker-end=&#x22;url(#arrowhead)&#x22; />
<polyline class=&#x22;edge&#x22; data-from=&#x22;Tab&#x22; data-to=&#x22;TabChoices&#x22; data-style=&#x22;solid&#x22; data-arrow-start=&#x22;false&#x22; data-arrow-end=&#x22;true&#x22; data-label=&#x22;yes&#x22; points=&#x22;176.52008333333333,255.30333333333334 176.52008333333333,323.784 114.00475,323.784 114.00474999999999,404.08399999999995&#x22; fill=&#x22;none&#x22; stroke=&#x22;var(--_line)&#x22; stroke-width=&#x22;1&#x22; marker-end=&#x22;url(#arrowhead)&#x22; />
<polyline class=&#x22;edge&#x22; data-from=&#x22;Tab&#x22; data-to=&#x22;QueryChoices&#x22; data-style=&#x22;solid&#x22; data-arrow-start=&#x22;false&#x22; data-arrow-end=&#x22;true&#x22; data-label=&#x22;no&#x22; points=&#x22;241.48141666666663,255.3033333333333 241.48141666666663,323.784 303.99674999999996,323.784 303.99674999999996,404.08399999999995&#x22; fill=&#x22;none&#x22; stroke=&#x22;var(--_line)&#x22; stroke-width=&#x22;1&#x22; marker-end=&#x22;url(#arrowhead)&#x22; />
<polyline class=&#x22;edge&#x22; data-from=&#x22;TabChoices&#x22; data-to=&#x22;Filter&#x22; data-style=&#x22;solid&#x22; data-arrow-start=&#x22;false&#x22; data-arrow-end=&#x22;true&#x22; points=&#x22;114.00474999999999,440.9839999999999 114.00474999999999,464.9839999999999 209.00074999999998,464.9839999999999 209.00074999999998,488.9839999999999&#x22; fill=&#x22;none&#x22; stroke=&#x22;var(--_line)&#x22; stroke-width=&#x22;1&#x22; marker-end=&#x22;url(#arrowhead)&#x22; />
<polyline class=&#x22;edge&#x22; data-from=&#x22;QueryChoices&#x22; data-to=&#x22;Filter&#x22; data-style=&#x22;solid&#x22; data-arrow-start=&#x22;false&#x22; data-arrow-end=&#x22;true&#x22; points=&#x22;303.99675,440.9839999999999 303.99675,464.9839999999999 209.00074999999998,464.9839999999999 209.00074999999998,488.9839999999999&#x22; fill=&#x22;none&#x22; stroke=&#x22;var(--_line)&#x22; stroke-width=&#x22;1&#x22; marker-end=&#x22;url(#arrowhead)&#x22; />
<polyline class=&#x22;edge&#x22; data-from=&#x22;Filter&#x22; data-to=&#x22;Drop&#x22; data-style=&#x22;solid&#x22; data-arrow-start=&#x22;false&#x22; data-arrow-end=&#x22;true&#x22; data-label=&#x22;no&#x22; points=&#x22;182.44808333333333,621.7473333333332 182.44808333333333,684.3 117.89499999999998,684.3 117.89499999999998,764.5999999999999&#x22; fill=&#x22;none&#x22; stroke=&#x22;var(--_line)&#x22; stroke-width=&#x22;1&#x22; marker-end=&#x22;url(#arrowhead)&#x22; />
<polyline class=&#x22;edge&#x22; data-from=&#x22;Filter&#x22; data-to=&#x22;Keep&#x22; data-style=&#x22;solid&#x22; data-arrow-start=&#x22;false&#x22; data-arrow-end=&#x22;true&#x22; data-label=&#x22;yes&#x22; points=&#x22;235.55341666666664,621.7473333333332 235.55341666666664,684.3 300.1065,684.3 300.1065,764.5999999999999&#x22; fill=&#x22;none&#x22; stroke=&#x22;var(--_line)&#x22; stroke-width=&#x22;1&#x22; marker-end=&#x22;url(#arrowhead)&#x22; />
<polyline class=&#x22;edge&#x22; data-from=&#x22;Drop&#x22; data-to=&#x22;Options&#x22; data-style=&#x22;solid&#x22; data-arrow-start=&#x22;false&#x22; data-arrow-end=&#x22;true&#x22; points=&#x22;117.89499999999998,801.4999999999999 117.89499999999998,825.4999999999999 209.00074999999995,825.4999999999999 209.00074999999995,849.4999999999999&#x22; fill=&#x22;none&#x22; stroke=&#x22;var(--_line)&#x22; stroke-width=&#x22;1&#x22; marker-end=&#x22;url(#arrowhead)&#x22; />
<polyline class=&#x22;edge&#x22; data-from=&#x22;Keep&#x22; data-to=&#x22;Options&#x22; data-style=&#x22;solid&#x22; data-arrow-start=&#x22;false&#x22; data-arrow-end=&#x22;true&#x22; points=&#x22;300.1065,801.4999999999999 300.1065,825.4999999999999 209.00074999999995,825.4999999999999 209.00074999999995,849.4999999999999&#x22; fill=&#x22;none&#x22; stroke=&#x22;var(--_line)&#x22; stroke-width=&#x22;1&#x22; marker-end=&#x22;url(#arrowhead)&#x22; />
<g class=&#x22;edge-label&#x22; data-from=&#x22;Tab&#x22; data-to=&#x22;TabChoices&#x22; data-label=&#x22;yes&#x22;>
  <rect x=&#x22;96.00475&#x22; y=&#x22;330.784&#x22; width=&#x22;35.47&#x22; height=&#x22;30.3&#x22; rx=&#x22;2&#x22; ry=&#x22;2&#x22; fill=&#x22;var(--bg)&#x22; stroke=&#x22;var(--_inner-stroke)&#x22; stroke-width=&#x22;1&#x22; />
  <text x=&#x22;113.73975&#x22; y=&#x22;345.93399999999997&#x22; text-anchor=&#x22;middle&#x22; font-size=&#x22;11&#x22; font-weight=&#x22;400&#x22; fill=&#x22;var(--_text-sec)&#x22; dy=&#x22;3.8499999999999996&#x22;>yes</text>
</g>
<g class=&#x22;edge-label&#x22; data-from=&#x22;Tab&#x22; data-to=&#x22;QueryChoices&#x22; data-label=&#x22;no&#x22;>
  <rect x=&#x22;288.99674999999996&#x22; y=&#x22;330.784&#x22; width=&#x22;29.53&#x22; height=&#x22;30.3&#x22; rx=&#x22;2&#x22; ry=&#x22;2&#x22; fill=&#x22;var(--bg)&#x22; stroke=&#x22;var(--_inner-stroke)&#x22; stroke-width=&#x22;1&#x22; />
  <text x=&#x22;303.76174999999995&#x22; y=&#x22;345.93399999999997&#x22; text-anchor=&#x22;middle&#x22; font-size=&#x22;11&#x22; font-weight=&#x22;400&#x22; fill=&#x22;var(--_text-sec)&#x22; dy=&#x22;3.8499999999999996&#x22;>no</text>
</g>
<g class=&#x22;edge-label&#x22; data-from=&#x22;Filter&#x22; data-to=&#x22;Drop&#x22; data-label=&#x22;no&#x22;>
  <rect x=&#x22;102.89499999999998&#x22; y=&#x22;691.3&#x22; width=&#x22;29.53&#x22; height=&#x22;30.3&#x22; rx=&#x22;2&#x22; ry=&#x22;2&#x22; fill=&#x22;var(--bg)&#x22; stroke=&#x22;var(--_inner-stroke)&#x22; stroke-width=&#x22;1&#x22; />
  <text x=&#x22;117.65999999999998&#x22; y=&#x22;706.4499999999999&#x22; text-anchor=&#x22;middle&#x22; font-size=&#x22;11&#x22; font-weight=&#x22;400&#x22; fill=&#x22;var(--_text-sec)&#x22; dy=&#x22;3.8499999999999996&#x22;>no</text>
</g>
<g class=&#x22;edge-label&#x22; data-from=&#x22;Filter&#x22; data-to=&#x22;Keep&#x22; data-label=&#x22;yes&#x22;>
  <rect x=&#x22;282.1065&#x22; y=&#x22;691.3&#x22; width=&#x22;35.47&#x22; height=&#x22;30.3&#x22; rx=&#x22;2&#x22; ry=&#x22;2&#x22; fill=&#x22;var(--bg)&#x22; stroke=&#x22;var(--_inner-stroke)&#x22; stroke-width=&#x22;1&#x22; />
  <text x=&#x22;299.8415&#x22; y=&#x22;706.4499999999999&#x22; text-anchor=&#x22;middle&#x22; font-size=&#x22;11&#x22; font-weight=&#x22;400&#x22; fill=&#x22;var(--_text-sec)&#x22; dy=&#x22;3.8499999999999996&#x22;>yes</text>
</g>
<g class=&#x22;node&#x22; data-id=&#x22;Result&#x22; data-label=&#x22;result()&#x22; data-shape=&#x22;rectangle&#x22;>
  <rect x=&#x22;167.27774999999997&#x22; y=&#x22;8&#x22; width=&#x22;83.446&#x22; height=&#x22;36.900000000000006&#x22; rx=&#x22;0&#x22; ry=&#x22;0&#x22; fill=&#x22;var(--_node-fill)&#x22; stroke=&#x22;var(--_node-stroke)&#x22; stroke-width=&#x22;0.75&#x22; />
  <text x=&#x22;209.00074999999998&#x22; y=&#x22;26.450000000000003&#x22; text-anchor=&#x22;middle&#x22; font-size=&#x22;13&#x22; font-weight=&#x22;500&#x22; fill=&#x22;var(--_text)&#x22; dy=&#x22;4.55&#x22;>result()</text>
</g>
<g class=&#x22;node&#x22; data-id=&#x22;Tab&#x22; data-label=&#x22;isTabSearch(query)?&#x22; data-shape=&#x22;diamond&#x22;>
  <polygon points=&#x22;209.00074999999998,92.9 306.44274999999993,190.34199999999998 209.00074999999998,287.784 111.55875,190.34199999999998&#x22; fill=&#x22;var(--_node-fill)&#x22; stroke=&#x22;var(--_node-stroke)&#x22; stroke-width=&#x22;0.75&#x22; />
  <text x=&#x22;209.00074999999998&#x22; y=&#x22;190.34199999999998&#x22; text-anchor=&#x22;middle&#x22; font-size=&#x22;13&#x22; font-weight=&#x22;500&#x22; fill=&#x22;var(--_text)&#x22; dy=&#x22;4.55&#x22;>isTabSearch(query)?</text>
</g>
<g class=&#x22;node&#x22; data-id=&#x22;TabChoices&#x22; data-label=&#x22;tab.sortingChoices&#x22; data-shape=&#x22;rectangle&#x22;>
  <rect x=&#x22;37.45474999999999&#x22; y=&#x22;404.08399999999995&#x22; width=&#x22;153.1&#x22; height=&#x22;36.900000000000006&#x22; rx=&#x22;0&#x22; ry=&#x22;0&#x22; fill=&#x22;var(--_node-fill)&#x22; stroke=&#x22;var(--_node-stroke)&#x22; stroke-width=&#x22;0.75&#x22; />
  <text x=&#x22;114.00474999999999&#x22; y=&#x22;422.53399999999993&#x22; text-anchor=&#x22;middle&#x22; font-size=&#x22;13&#x22; font-weight=&#x22;500&#x22; fill=&#x22;var(--_text)&#x22; dy=&#x22;4.55&#x22;>tab.sortingChoices</text>
</g>
<g class=&#x22;node&#x22; data-id=&#x22;QueryChoices&#x22; data-label=&#x22;query.sortingChoices&#x22; data-shape=&#x22;rectangle&#x22;>
  <rect x=&#x22;218.55475&#x22; y=&#x22;404.08399999999995&#x22; width=&#x22;170.88399999999996&#x22; height=&#x22;36.900000000000006&#x22; rx=&#x22;0&#x22; ry=&#x22;0&#x22; fill=&#x22;var(--_node-fill)&#x22; stroke=&#x22;var(--_node-stroke)&#x22; stroke-width=&#x22;0.75&#x22; />
  <text x=&#x22;303.99675&#x22; y=&#x22;422.53399999999993&#x22; text-anchor=&#x22;middle&#x22; font-size=&#x22;13&#x22; font-weight=&#x22;500&#x22; fill=&#x22;var(--_text)&#x22; dy=&#x22;4.55&#x22;>query.sortingChoices</text>
</g>
<g class=&#x22;node&#x22; data-id=&#x22;Filter&#x22; data-label=&#x22;hasRelevance?&#x22; data-shape=&#x22;diamond&#x22;>
  <polygon points=&#x22;209.00074999999998,488.9839999999999 288.65875,568.6419999999999 209.00074999999998,648.3 129.34274999999997,568.6419999999999&#x22; fill=&#x22;var(--_node-fill)&#x22; stroke=&#x22;var(--_node-stroke)&#x22; stroke-width=&#x22;0.75&#x22; />
  <text x=&#x22;209.00074999999998&#x22; y=&#x22;568.6419999999999&#x22; text-anchor=&#x22;middle&#x22; font-size=&#x22;13&#x22; font-weight=&#x22;500&#x22; fill=&#x22;var(--_text)&#x22; dy=&#x22;4.55&#x22;>hasRelevance?</text>
</g>
<g class=&#x22;node&#x22; data-id=&#x22;Drop&#x22; data-label=&#x22;Drop globalrelevance choices&#x22; data-shape=&#x22;rectangle&#x22;>
  <rect x=&#x22;8&#x22; y=&#x22;764.5999999999999&#x22; width=&#x22;219.78999999999996&#x22; height=&#x22;36.900000000000006&#x22; rx=&#x22;0&#x22; ry=&#x22;0&#x22; fill=&#x22;var(--_node-fill)&#x22; stroke=&#x22;var(--_node-stroke)&#x22; stroke-width=&#x22;0.75&#x22; />
  <text x=&#x22;117.89499999999998&#x22; y=&#x22;783.05&#x22; text-anchor=&#x22;middle&#x22; font-size=&#x22;13&#x22; font-weight=&#x22;500&#x22; fill=&#x22;var(--_text)&#x22; dy=&#x22;4.55&#x22;>Drop globalrelevance choices</text>
</g>
<g class=&#x22;node&#x22; data-id=&#x22;Keep&#x22; data-label=&#x22;Keep all&#x22; data-shape=&#x22;rectangle&#x22;>
  <rect x=&#x22;255.78999999999996&#x22; y=&#x22;764.5999999999999&#x22; width=&#x22;88.63300000000001&#x22; height=&#x22;36.900000000000006&#x22; rx=&#x22;0&#x22; ry=&#x22;0&#x22; fill=&#x22;var(--_node-fill)&#x22; stroke=&#x22;var(--_node-stroke)&#x22; stroke-width=&#x22;0.75&#x22; />
  <text x=&#x22;300.1065&#x22; y=&#x22;783.05&#x22; text-anchor=&#x22;middle&#x22; font-size=&#x22;13&#x22; font-weight=&#x22;500&#x22; fill=&#x22;var(--_text)&#x22; dy=&#x22;4.55&#x22;>Keep all</text>
</g>
<g class=&#x22;node&#x22; data-id=&#x22;Options&#x22; data-label=&#x22;sortOptions()&#x22; data-shape=&#x22;rectangle&#x22;>
  <rect x=&#x22;150.23474999999996&#x22; y=&#x22;849.4999999999999&#x22; width=&#x22;117.532&#x22; height=&#x22;36.900000000000006&#x22; rx=&#x22;0&#x22; ry=&#x22;0&#x22; fill=&#x22;var(--_node-fill)&#x22; stroke=&#x22;var(--_node-stroke)&#x22; stroke-width=&#x22;0.75&#x22; />
  <text x=&#x22;209.00074999999995&#x22; y=&#x22;867.9499999999999&#x22; text-anchor=&#x22;middle&#x22; font-size=&#x22;13&#x22; font-weight=&#x22;500&#x22; fill=&#x22;var(--_text)&#x22; dy=&#x22;4.55&#x22;>sortOptions()</text>
</g>
</svg>"
  chart="flowchart TD
    Result[&#x22;result()&#x22;] --> Tab{&#x22;isTabSearch(query)?&#x22;}
    Tab -->|yes| TabChoices[&#x22;tab.sortingChoices&#x22;]
    Tab -->|no| QueryChoices[&#x22;query.sortingChoices&#x22;]
    TabChoices --> Filter{&#x22;hasRelevance?&#x22;}
    QueryChoices --> Filter
    Filter -->|no| Drop[&#x22;Drop globalrelevance choices&#x22;]
    Filter -->|yes| Keep[&#x22;Keep all&#x22;]
    Drop --> Options[&#x22;sortOptions()&#x22;]
    Keep --> Options"
/>

## Options [#options]

<TypeTable
  type="{
  result: { type: &#x22;Result&#x22;, description: &#x22;Required. Identifies the query (by name) and, for a tab search, which tab's choices apply.&#x22; },
  position: { type: &#x22;Placement&#x22;, default: '&#x22;bottom-start&#x22;', description: &#x22;Dropdown placement, from @floating-ui/dom.&#x22; },
  tabIndex: {
    type: &#x22;number | undefined&#x22;,
    description: &#x22;Set inside an ngToolbar with a roving tabindex (0 for the active widget, -1 otherwise); leave undefined outside one.&#x22;,
  },
}"
/>

\`onSort\` emits a \`SortingChoice\` (the configured choice plus a resolved \`$isDesc\` boolean) only when the user
picks a **different** option than the one currently active — reselecting the active sort emits nothing.

## Pitfalls [#pitfalls]

<Accordions>
  <Accordion title="A sort choice configured in the app doesn't appear in the dropdown">
    Check whether its \`orderByClause\` targets \`globalrelevance\` — those choices are filtered out whenever the
    current result has no relevance score (\`hasRelevance\` is \`false\`), regardless of the configuration.
  </Accordion>
</Accordions>

## What's next [#whats-next]

<Cards>
  <Card title="Query" href="/atomic-angular/results/query">
    Where the Result this component reads sortingChoices from comes from.
  </Card>
</Cards>
`,a={contents:[{heading:void 0,content:`\`<sort-selector>\` reads which sort choices apply from the **result** it is given — a tab search and a regular
query can expose different lists, and the component resolves the right one instead of the caller having to
know which applies.`},{heading:`how-it-works`,content:"**Tab search** — extracts sorting choices from the specific tab's own configuration (`tab.sortingChoices`),\nfalling back to the query's if the tab defines none."},{heading:`how-it-works`,content:"**Regular query** — uses the query configuration's `sortingChoices` directly."},{heading:`how-it-works`,content:"Either way, a choice whose `orderByClause` includes `globalrelevance` is filtered out when the result has no\nrelevance score (`!result().hasRelevance`) — a relevance sort makes no sense without one."},{heading:`options`,content:`<TypeTable
  type="{
  result: { type: &#x22;Result&#x22;, description: &#x22;Required. Identifies the query (by name) and, for a tab search, which tab's choices apply.&#x22; },
  position: { type: &#x22;Placement&#x22;, default: '&#x22;bottom-start&#x22;', description: &#x22;Dropdown placement, from @floating-ui/dom.&#x22; },
  tabIndex: {
    type: &#x22;number | undefined&#x22;,
    description: &#x22;Set inside an ngToolbar with a roving tabindex (0 for the active widget, -1 otherwise); leave undefined outside one.&#x22;,
  },
}"
/>`},{heading:`options`,content:"`onSort` emits a `SortingChoice` (the configured choice plus a resolved `$isDesc` boolean) only when the user\npicks a **different** option than the one currently active — reselecting the active sort emits nothing."},{heading:`pitfalls`,content:"Check whether its `orderByClause` targets `globalrelevance` — those choices are filtered out whenever the\ncurrent result has no relevance score (`hasRelevance` is `false`), regardless of the configuration."},{heading:`whats-next`,content:`Where the Result this component reads sortingChoices from comes from.`}],headings:[{id:`minimal-example`,content:`Minimal example`},{id:`how-it-works`,content:`How it works`},{id:`options`,content:`Options`},{id:`pitfalls`,content:`Pitfalls`},{id:`whats-next`,content:`What's next`}]},o=[{depth:2,url:`#minimal-example`,title:(0,n.jsx)(n.Fragment,{children:`Minimal example`})},{depth:2,url:`#how-it-works`,title:(0,n.jsx)(n.Fragment,{children:`How it works`})},{depth:2,url:`#options`,title:(0,n.jsx)(n.Fragment,{children:`Options`})},{depth:2,url:`#pitfalls`,title:(0,n.jsx)(n.Fragment,{children:`Pitfalls`})},{depth:2,url:`#whats-next`,title:(0,n.jsx)(n.Fragment,{children:`What's next`})}];function s(e){let t={code:`code`,h2:`h2`,li:`li`,ol:`ol`,p:`p`,pre:`pre`,span:`span`,strong:`strong`,...e.components},{Accordion:r,Accordions:i,Card:a,Cards:o,CodeSample:s,Lang:c,Mermaid:u,TypeTable:d}=t;return r||l(`Accordion`,!0),i||l(`Accordions`,!0),a||l(`Card`,!0),o||l(`Cards`,!0),s||l(`CodeSample`,!0),c||l(`Lang`,!0),u||l(`Mermaid`,!0),d||l(`TypeTable`,!0),(0,n.jsxs)(n.Fragment,{children:[(0,n.jsxs)(t.p,{children:[(0,n.jsx)(t.code,{children:`<sort-selector>`}),` reads which sort choices apply from the `,(0,n.jsx)(t.strong,{children:`result`}),` it is given — a tab search and a regular
query can expose different lists, and the component resolves the right one instead of the caller having to
know which applies.`]}),`
`,(0,n.jsx)(t.h2,{id:`minimal-example`,children:`Minimal example`}),`
`,(0,n.jsx)(s,{id:`sort-selector-basic`,title:`Sorting the current result`,children:(0,n.jsx)(c,{value:`angular`,children:(0,n.jsx)(n.Fragment,{children:(0,n.jsx)(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-light":`#24292e`,"--shiki-dark":`#e1e4e8`,"--shiki-light-bg":`#fff`,"--shiki-dark-bg":`#24292e`},tabIndex:`0`,title:`results-toolbar.component.ts`,icon:`<svg viewBox="0 0 24 24"><path d="M1.125 0C.502 0 0 .502 0 1.125v21.75C0 23.498.502 24 1.125 24h21.75c.623 0 1.125-.502 1.125-1.125V1.125C24 .502 23.498 0 22.875 0zm17.363 9.75c.612 0 1.154.037 1.627.111a6.38 6.38 0 0 1 1.306.34v2.458a3.95 3.95 0 0 0-.643-.361 5.093 5.093 0 0 0-.717-.26 5.453 5.453 0 0 0-1.426-.2c-.3 0-.573.028-.819.086a2.1 2.1 0 0 0-.623.242c-.17.104-.3.229-.393.374a.888.888 0 0 0-.14.49c0 .196.053.373.156.529.104.156.252.304.443.444s.423.276.696.41c.273.135.582.274.926.416.47.197.892.407 1.266.628.374.222.695.473.963.753.268.279.472.598.614.957.142.359.214.776.214 1.253 0 .657-.125 1.21-.373 1.656a3.033 3.033 0 0 1-1.012 1.085 4.38 4.38 0 0 1-1.487.596c-.566.12-1.163.18-1.79.18a9.916 9.916 0 0 1-1.84-.164 5.544 5.544 0 0 1-1.512-.493v-2.63a5.033 5.033 0 0 0 3.237 1.2c.333 0 .624-.03.872-.09.249-.06.456-.144.623-.25.166-.108.29-.234.373-.38a1.023 1.023 0 0 0-.074-1.089 2.12 2.12 0 0 0-.537-.5 5.597 5.597 0 0 0-.807-.444 27.72 27.72 0 0 0-1.007-.436c-.918-.383-1.602-.852-2.053-1.405-.45-.553-.676-1.222-.676-2.005 0-.614.123-1.141.369-1.582.246-.441.58-.804 1.004-1.089a4.494 4.494 0 0 1 1.47-.629 7.536 7.536 0 0 1 1.77-.201zm-15.113.188h9.563v2.166H9.506v9.646H6.789v-9.646H3.375z" fill="currentColor" /></svg>`,children:(0,n.jsxs)(t.code,{children:[(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`import`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` { Component, signal } `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`from`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:` "@angular/core"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`;`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`import`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` { SortSelectorComponent } `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`from`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:` "@sinequa/atomic-angular"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`;`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`import`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:` type`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` { Result } `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`from`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:` "@sinequa/atomic"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`;`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`import`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:` type`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` { SortingChoice } `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`from`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:` "@sinequa/atomic-angular"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`;`})]}),`
`,(0,n.jsx)(t.span,{className:`line`}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`@`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:`Component`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`({`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`  selector: `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`"results-toolbar"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`,`})]}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`  imports: [SortSelectorComponent],`})}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`  template: `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:"`"})]}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`    @if (result(); as r) {`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`      <sort-selector [result]="r" (onSort)="applySort($event)" />`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`    }`})}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:"  `"}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`,`})]}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`})`})}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`export`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:` class`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:` ResultsToolbarComponent`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` {`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`  protected`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:` readonly`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#E36209`,"--shiki-dark":`#FFAB70`},children:` result`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:` =`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:` signal`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`<`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:`Result`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:` |`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#005CC5`,"--shiki-dark":`#79B8FF`},children:` undefined`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`>(`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#005CC5`,"--shiki-dark":`#79B8FF`},children:`undefined`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`);`})]}),`
`,(0,n.jsx)(t.span,{className:`line`}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`  protected`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:` applySort`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`(`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#E36209`,"--shiki-dark":`#FFAB70`},children:`sort`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`:`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:` SortingChoice`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`) {`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`    console.`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:`log`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`(sort.name, sort.$isDesc);`})]}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`  }`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`}`})})]})})})})}),`
`,(0,n.jsx)(t.h2,{id:`how-it-works`,children:`How it works`}),`
`,(0,n.jsxs)(t.ol,{children:[`
`,(0,n.jsxs)(t.li,{children:[(0,n.jsx)(t.strong,{children:`Tab search`}),` — extracts sorting choices from the specific tab's own configuration (`,(0,n.jsx)(t.code,{children:`tab.sortingChoices`}),`),
falling back to the query's if the tab defines none.`]}),`
`,(0,n.jsxs)(t.li,{children:[(0,n.jsx)(t.strong,{children:`Regular query`}),` — uses the query configuration's `,(0,n.jsx)(t.code,{children:`sortingChoices`}),` directly.`]}),`
`,(0,n.jsxs)(t.li,{children:[`Either way, a choice whose `,(0,n.jsx)(t.code,{children:`orderByClause`}),` includes `,(0,n.jsx)(t.code,{children:`globalrelevance`}),` is filtered out when the result has no
relevance score (`,(0,n.jsx)(t.code,{children:`!result().hasRelevance`}),`) — a relevance sort makes no sense without one.`]}),`
`]}),`
`,(0,n.jsx)(u,{svg:`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 403.76174999999995 897.4999999999999" width="403.76174999999995" height="897.4999999999999" style="--bg:var(--color-fd-card);--fg:var(--color-fd-foreground);--line:var(--color-fd-muted-foreground);--accent:var(--color-fd-primary);--muted:var(--color-fd-muted-foreground);--surface:var(--color-fd-secondary);--border:color-mix(in oklab, var(--color-fd-muted-foreground) 70%, var(--color-fd-border))">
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
<polyline class="edge" data-from="Result" data-to="Tab" data-style="solid" data-arrow-start="false" data-arrow-end="true" points="209.00074999999998,44.900000000000006 209.00074999999998,92.9" fill="none" stroke="var(--_line)" stroke-width="1" marker-end="url(#arrowhead)" />
<polyline class="edge" data-from="Tab" data-to="TabChoices" data-style="solid" data-arrow-start="false" data-arrow-end="true" data-label="yes" points="176.52008333333333,255.30333333333334 176.52008333333333,323.784 114.00475,323.784 114.00474999999999,404.08399999999995" fill="none" stroke="var(--_line)" stroke-width="1" marker-end="url(#arrowhead)" />
<polyline class="edge" data-from="Tab" data-to="QueryChoices" data-style="solid" data-arrow-start="false" data-arrow-end="true" data-label="no" points="241.48141666666663,255.3033333333333 241.48141666666663,323.784 303.99674999999996,323.784 303.99674999999996,404.08399999999995" fill="none" stroke="var(--_line)" stroke-width="1" marker-end="url(#arrowhead)" />
<polyline class="edge" data-from="TabChoices" data-to="Filter" data-style="solid" data-arrow-start="false" data-arrow-end="true" points="114.00474999999999,440.9839999999999 114.00474999999999,464.9839999999999 209.00074999999998,464.9839999999999 209.00074999999998,488.9839999999999" fill="none" stroke="var(--_line)" stroke-width="1" marker-end="url(#arrowhead)" />
<polyline class="edge" data-from="QueryChoices" data-to="Filter" data-style="solid" data-arrow-start="false" data-arrow-end="true" points="303.99675,440.9839999999999 303.99675,464.9839999999999 209.00074999999998,464.9839999999999 209.00074999999998,488.9839999999999" fill="none" stroke="var(--_line)" stroke-width="1" marker-end="url(#arrowhead)" />
<polyline class="edge" data-from="Filter" data-to="Drop" data-style="solid" data-arrow-start="false" data-arrow-end="true" data-label="no" points="182.44808333333333,621.7473333333332 182.44808333333333,684.3 117.89499999999998,684.3 117.89499999999998,764.5999999999999" fill="none" stroke="var(--_line)" stroke-width="1" marker-end="url(#arrowhead)" />
<polyline class="edge" data-from="Filter" data-to="Keep" data-style="solid" data-arrow-start="false" data-arrow-end="true" data-label="yes" points="235.55341666666664,621.7473333333332 235.55341666666664,684.3 300.1065,684.3 300.1065,764.5999999999999" fill="none" stroke="var(--_line)" stroke-width="1" marker-end="url(#arrowhead)" />
<polyline class="edge" data-from="Drop" data-to="Options" data-style="solid" data-arrow-start="false" data-arrow-end="true" points="117.89499999999998,801.4999999999999 117.89499999999998,825.4999999999999 209.00074999999995,825.4999999999999 209.00074999999995,849.4999999999999" fill="none" stroke="var(--_line)" stroke-width="1" marker-end="url(#arrowhead)" />
<polyline class="edge" data-from="Keep" data-to="Options" data-style="solid" data-arrow-start="false" data-arrow-end="true" points="300.1065,801.4999999999999 300.1065,825.4999999999999 209.00074999999995,825.4999999999999 209.00074999999995,849.4999999999999" fill="none" stroke="var(--_line)" stroke-width="1" marker-end="url(#arrowhead)" />
<g class="edge-label" data-from="Tab" data-to="TabChoices" data-label="yes">
  <rect x="96.00475" y="330.784" width="35.47" height="30.3" rx="2" ry="2" fill="var(--bg)" stroke="var(--_inner-stroke)" stroke-width="1" />
  <text x="113.73975" y="345.93399999999997" text-anchor="middle" font-size="11" font-weight="400" fill="var(--_text-sec)" dy="3.8499999999999996">yes</text>
</g>
<g class="edge-label" data-from="Tab" data-to="QueryChoices" data-label="no">
  <rect x="288.99674999999996" y="330.784" width="29.53" height="30.3" rx="2" ry="2" fill="var(--bg)" stroke="var(--_inner-stroke)" stroke-width="1" />
  <text x="303.76174999999995" y="345.93399999999997" text-anchor="middle" font-size="11" font-weight="400" fill="var(--_text-sec)" dy="3.8499999999999996">no</text>
</g>
<g class="edge-label" data-from="Filter" data-to="Drop" data-label="no">
  <rect x="102.89499999999998" y="691.3" width="29.53" height="30.3" rx="2" ry="2" fill="var(--bg)" stroke="var(--_inner-stroke)" stroke-width="1" />
  <text x="117.65999999999998" y="706.4499999999999" text-anchor="middle" font-size="11" font-weight="400" fill="var(--_text-sec)" dy="3.8499999999999996">no</text>
</g>
<g class="edge-label" data-from="Filter" data-to="Keep" data-label="yes">
  <rect x="282.1065" y="691.3" width="35.47" height="30.3" rx="2" ry="2" fill="var(--bg)" stroke="var(--_inner-stroke)" stroke-width="1" />
  <text x="299.8415" y="706.4499999999999" text-anchor="middle" font-size="11" font-weight="400" fill="var(--_text-sec)" dy="3.8499999999999996">yes</text>
</g>
<g class="node" data-id="Result" data-label="result()" data-shape="rectangle">
  <rect x="167.27774999999997" y="8" width="83.446" height="36.900000000000006" rx="0" ry="0" fill="var(--_node-fill)" stroke="var(--_node-stroke)" stroke-width="0.75" />
  <text x="209.00074999999998" y="26.450000000000003" text-anchor="middle" font-size="13" font-weight="500" fill="var(--_text)" dy="4.55">result()</text>
</g>
<g class="node" data-id="Tab" data-label="isTabSearch(query)?" data-shape="diamond">
  <polygon points="209.00074999999998,92.9 306.44274999999993,190.34199999999998 209.00074999999998,287.784 111.55875,190.34199999999998" fill="var(--_node-fill)" stroke="var(--_node-stroke)" stroke-width="0.75" />
  <text x="209.00074999999998" y="190.34199999999998" text-anchor="middle" font-size="13" font-weight="500" fill="var(--_text)" dy="4.55">isTabSearch(query)?</text>
</g>
<g class="node" data-id="TabChoices" data-label="tab.sortingChoices" data-shape="rectangle">
  <rect x="37.45474999999999" y="404.08399999999995" width="153.1" height="36.900000000000006" rx="0" ry="0" fill="var(--_node-fill)" stroke="var(--_node-stroke)" stroke-width="0.75" />
  <text x="114.00474999999999" y="422.53399999999993" text-anchor="middle" font-size="13" font-weight="500" fill="var(--_text)" dy="4.55">tab.sortingChoices</text>
</g>
<g class="node" data-id="QueryChoices" data-label="query.sortingChoices" data-shape="rectangle">
  <rect x="218.55475" y="404.08399999999995" width="170.88399999999996" height="36.900000000000006" rx="0" ry="0" fill="var(--_node-fill)" stroke="var(--_node-stroke)" stroke-width="0.75" />
  <text x="303.99675" y="422.53399999999993" text-anchor="middle" font-size="13" font-weight="500" fill="var(--_text)" dy="4.55">query.sortingChoices</text>
</g>
<g class="node" data-id="Filter" data-label="hasRelevance?" data-shape="diamond">
  <polygon points="209.00074999999998,488.9839999999999 288.65875,568.6419999999999 209.00074999999998,648.3 129.34274999999997,568.6419999999999" fill="var(--_node-fill)" stroke="var(--_node-stroke)" stroke-width="0.75" />
  <text x="209.00074999999998" y="568.6419999999999" text-anchor="middle" font-size="13" font-weight="500" fill="var(--_text)" dy="4.55">hasRelevance?</text>
</g>
<g class="node" data-id="Drop" data-label="Drop globalrelevance choices" data-shape="rectangle">
  <rect x="8" y="764.5999999999999" width="219.78999999999996" height="36.900000000000006" rx="0" ry="0" fill="var(--_node-fill)" stroke="var(--_node-stroke)" stroke-width="0.75" />
  <text x="117.89499999999998" y="783.05" text-anchor="middle" font-size="13" font-weight="500" fill="var(--_text)" dy="4.55">Drop globalrelevance choices</text>
</g>
<g class="node" data-id="Keep" data-label="Keep all" data-shape="rectangle">
  <rect x="255.78999999999996" y="764.5999999999999" width="88.63300000000001" height="36.900000000000006" rx="0" ry="0" fill="var(--_node-fill)" stroke="var(--_node-stroke)" stroke-width="0.75" />
  <text x="300.1065" y="783.05" text-anchor="middle" font-size="13" font-weight="500" fill="var(--_text)" dy="4.55">Keep all</text>
</g>
<g class="node" data-id="Options" data-label="sortOptions()" data-shape="rectangle">
  <rect x="150.23474999999996" y="849.4999999999999" width="117.532" height="36.900000000000006" rx="0" ry="0" fill="var(--_node-fill)" stroke="var(--_node-stroke)" stroke-width="0.75" />
  <text x="209.00074999999995" y="867.9499999999999" text-anchor="middle" font-size="13" font-weight="500" fill="var(--_text)" dy="4.55">sortOptions()</text>
</g>
</svg>`,chart:`flowchart TD
    Result["result()"] --> Tab{"isTabSearch(query)?"}
    Tab -->|yes| TabChoices["tab.sortingChoices"]
    Tab -->|no| QueryChoices["query.sortingChoices"]
    TabChoices --> Filter{"hasRelevance?"}
    QueryChoices --> Filter
    Filter -->|no| Drop["Drop globalrelevance choices"]
    Filter -->|yes| Keep["Keep all"]
    Drop --> Options["sortOptions()"]
    Keep --> Options`}),`
`,(0,n.jsx)(t.h2,{id:`options`,children:`Options`}),`
`,(0,n.jsx)(d,{type:{result:{type:`Result`,description:`Required. Identifies the query (by name) and, for a tab search, which tab's choices apply.`},position:{type:`Placement`,default:`"bottom-start"`,description:`Dropdown placement, from @floating-ui/dom.`},tabIndex:{type:`number | undefined`,description:`Set inside an ngToolbar with a roving tabindex (0 for the active widget, -1 otherwise); leave undefined outside one.`}}}),`
`,(0,n.jsxs)(t.p,{children:[(0,n.jsx)(t.code,{children:`onSort`}),` emits a `,(0,n.jsx)(t.code,{children:`SortingChoice`}),` (the configured choice plus a resolved `,(0,n.jsx)(t.code,{children:`$isDesc`}),` boolean) only when the user
picks a `,(0,n.jsx)(t.strong,{children:`different`}),` option than the one currently active — reselecting the active sort emits nothing.`]}),`
`,(0,n.jsx)(t.h2,{id:`pitfalls`,children:`Pitfalls`}),`
`,(0,n.jsx)(i,{children:(0,n.jsx)(r,{title:`A sort choice configured in the app doesn't appear in the dropdown`,children:(0,n.jsxs)(t.p,{children:[`Check whether its `,(0,n.jsx)(t.code,{children:`orderByClause`}),` targets `,(0,n.jsx)(t.code,{children:`globalrelevance`}),` — those choices are filtered out whenever the
current result has no relevance score (`,(0,n.jsx)(t.code,{children:`hasRelevance`}),` is `,(0,n.jsx)(t.code,{children:`false`}),`), regardless of the configuration.`]})})}),`
`,(0,n.jsx)(t.h2,{id:`whats-next`,children:`What's next`}),`
`,(0,n.jsx)(o,{children:(0,n.jsx)(a,{title:`Query`,href:`/atomic-angular/results/query`,children:(0,n.jsx)(t.p,{children:`Where the Result this component reads sortingChoices from comes from.`})})})]})}function c(e={}){let{wrapper:t}=e.components||{};return t?(0,n.jsx)(t,{...e,children:(0,n.jsx)(s,{...e})}):s(e)}function l(e,t){throw Error(`Expected `+(t?`component`:`object`)+" `"+e+"` to be defined: you likely forgot to import, pass, or provide it.")}export{i as _markdown,c as default,r as frontmatter,a as structuredData,o as toc};