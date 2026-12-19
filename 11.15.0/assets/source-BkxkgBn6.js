import{r as e}from"./rolldown-runtime-XKyaHtl9.js";import{t}from"./jsx-runtime-LKYXHABd.js";var n=e(t()),r={title:`Aggregation date`,description:`Render a date facet as preset ranges plus an optional custom range, and turn a pick into an applied filter — live or deferred, controlled or not.`,icon:`CalendarRange`},i=`

\`<aggregation-date>\` is what \`<Aggregation>\` delegates to for a date column — see
[Aggregation](/atomic-angular/filters/aggregation#how-it-works). Unlike the list and tree variants, its options are a **radio
list** (never a multi-select), and it opens a dialog for a custom range instead of paging through buckets.

<Callout title="Concept — date option vs. custom range">
  The server turns a date column's buckets into named **date options** ("Today", "This week", "This year") via
  \`translateAggregationToDateOptions\`. Picking \`"custom-range"\` is the seventh, always-present option: it opens
  the [custom-range dialog](#the-custom-range-dialog) instead of applying immediately.
</Callout>

## Minimal example [#minimal-example]

<CodeSample id="aggregation-date-basic" title="A date facet, applied on selection">
  <Lang value="angular">
    \`\`\`ts title="sample.component.ts"
    import { Component } from "@angular/core";
    import { AggregationDateComponent } from "@sinequa/atomic-angular";

    @Component({
      selector: "sample-component",
      imports: [AggregationDateComponent],
      template: \` <aggregation-date name="Modified" column="modified" [showFiltersCount]="true" /> \`,
    })
    export class SampleComponent {}
    \`\`\`
  </Lang>
</CodeSample>

Picking a preset radio, or confirming a date in the custom-range dialog, reveals the **Apply** button —
exactly like the list and tree facets — rather than applying instantly. Clicking it writes the filter to
\`QueryParamsStore\`; as with every facet, it is up to the page to call \`QueryService.search()\` afterwards (see
[Who runs the search](/atomic-angular/results/query#who-runs-the-search)).

## How it works [#how-it-works]

### The custom range dialog [#the-custom-range-dialog]

Selecting \`"custom-range"\` opens a dialog, mounted imperatively with \`AggregationDateRange.call({ min, max, lang })\` (the \`createCallable\` pattern): one calendar showing two months side by
side, in which the range is picked and stays visible — both ends, and every day in between, with a hover
preview while picking the second end. A first click sets the start, a second one closes the range (clicking an
earlier day swaps the two), and a localized summary under the calendar reads the result back. Validating after a
single click means **that day alone** (\`from\` and \`to\` are the same day); the dialog cannot pick an open-ended
range.

<Mermaid
  svg="<svg xmlns=&#x22;http://www.w3.org/2000/svg&#x22; viewBox=&#x22;0 0 425.04099999999994 681.728&#x22; width=&#x22;425.04099999999994&#x22; height=&#x22;681.728&#x22; style=&#x22;--bg:var(--color-fd-card);--fg:var(--color-fd-foreground);--line:var(--color-fd-muted-foreground);--accent:var(--color-fd-primary);--muted:var(--color-fd-muted-foreground);--surface:var(--color-fd-secondary);--border:color-mix(in oklab, var(--color-fd-muted-foreground) 70%, var(--color-fd-border))&#x22;>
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
<polyline class=&#x22;edge&#x22; data-from=&#x22;A&#x22; data-to=&#x22;B&#x22; data-style=&#x22;solid&#x22; data-arrow-start=&#x22;false&#x22; data-arrow-end=&#x22;true&#x22; points=&#x22;206.77775,44.900000000000006 206.77775,92.9&#x22; fill=&#x22;none&#x22; stroke=&#x22;var(--_line)&#x22; stroke-width=&#x22;1&#x22; marker-end=&#x22;url(#arrowhead)&#x22; />
<polyline class=&#x22;edge&#x22; data-from=&#x22;B&#x22; data-to=&#x22;C&#x22; data-style=&#x22;solid&#x22; data-arrow-start=&#x22;false&#x22; data-arrow-end=&#x22;true&#x22; points=&#x22;206.77775,129.8 206.77775,177.8&#x22; fill=&#x22;none&#x22; stroke=&#x22;var(--_line)&#x22; stroke-width=&#x22;1&#x22; marker-end=&#x22;url(#arrowhead)&#x22; />
<polyline class=&#x22;edge&#x22; data-from=&#x22;C&#x22; data-to=&#x22;D&#x22; data-style=&#x22;solid&#x22; data-arrow-start=&#x22;false&#x22; data-arrow-end=&#x22;true&#x22; points=&#x22;206.77775,214.70000000000002 206.77775,262.70000000000005&#x22; fill=&#x22;none&#x22; stroke=&#x22;var(--_line)&#x22; stroke-width=&#x22;1&#x22; marker-end=&#x22;url(#arrowhead)&#x22; />
<polyline class=&#x22;edge&#x22; data-from=&#x22;D&#x22; data-to=&#x22;E&#x22; data-style=&#x22;solid&#x22; data-arrow-start=&#x22;false&#x22; data-arrow-end=&#x22;true&#x22; data-label=&#x22;one&#x22; points=&#x22;188.62308333333334,353.47333333333336 188.62308333333334,383.62800000000004 97.51750000000001,383.62800000000004 97.5175,463.928&#x22; fill=&#x22;none&#x22; stroke=&#x22;var(--_line)&#x22; stroke-width=&#x22;1&#x22; marker-end=&#x22;url(#arrowhead)&#x22; />
<polyline class=&#x22;edge&#x22; data-from=&#x22;D&#x22; data-to=&#x22;F&#x22; data-style=&#x22;solid&#x22; data-arrow-start=&#x22;false&#x22; data-arrow-end=&#x22;true&#x22; data-label=&#x22;two&#x22; points=&#x22;224.93241666666665,353.4733333333334 224.93241666666665,383.62800000000004 316.03799999999995,383.62800000000004 316.03799999999995,463.928&#x22; fill=&#x22;none&#x22; stroke=&#x22;var(--_line)&#x22; stroke-width=&#x22;1&#x22; marker-end=&#x22;url(#arrowhead)&#x22; />
<polyline class=&#x22;edge&#x22; data-from=&#x22;E&#x22; data-to=&#x22;G&#x22; data-style=&#x22;solid&#x22; data-arrow-start=&#x22;false&#x22; data-arrow-end=&#x22;true&#x22; points=&#x22;97.5175,500.828 97.5175,524.828 206.77775,524.828 206.77775,548.828&#x22; fill=&#x22;none&#x22; stroke=&#x22;var(--_line)&#x22; stroke-width=&#x22;1&#x22; marker-end=&#x22;url(#arrowhead)&#x22; />
<polyline class=&#x22;edge&#x22; data-from=&#x22;F&#x22; data-to=&#x22;G&#x22; data-style=&#x22;solid&#x22; data-arrow-start=&#x22;false&#x22; data-arrow-end=&#x22;true&#x22; points=&#x22;316.038,500.828 316.038,524.828 206.77775,524.828 206.77775,548.828&#x22; fill=&#x22;none&#x22; stroke=&#x22;var(--_line)&#x22; stroke-width=&#x22;1&#x22; marker-end=&#x22;url(#arrowhead)&#x22; />
<polyline class=&#x22;edge&#x22; data-from=&#x22;G&#x22; data-to=&#x22;H&#x22; data-style=&#x22;solid&#x22; data-arrow-start=&#x22;false&#x22; data-arrow-end=&#x22;true&#x22; points=&#x22;206.77774999999997,585.728 206.77774999999997,633.728&#x22; fill=&#x22;none&#x22; stroke=&#x22;var(--_line)&#x22; stroke-width=&#x22;1&#x22; marker-end=&#x22;url(#arrowhead)&#x22; />
<g class=&#x22;edge-label&#x22; data-from=&#x22;D&#x22; data-to=&#x22;E&#x22; data-label=&#x22;one&#x22;>
  <rect x=&#x22;79.51750000000001&#x22; y=&#x22;390.62800000000004&#x22; width=&#x22;35.47&#x22; height=&#x22;30.3&#x22; rx=&#x22;2&#x22; ry=&#x22;2&#x22; fill=&#x22;var(--bg)&#x22; stroke=&#x22;var(--_inner-stroke)&#x22; stroke-width=&#x22;1&#x22; />
  <text x=&#x22;97.25250000000001&#x22; y=&#x22;405.778&#x22; text-anchor=&#x22;middle&#x22; font-size=&#x22;11&#x22; font-weight=&#x22;400&#x22; fill=&#x22;var(--_text-sec)&#x22; dy=&#x22;3.8499999999999996&#x22;>one</text>
</g>
<g class=&#x22;edge-label&#x22; data-from=&#x22;D&#x22; data-to=&#x22;F&#x22; data-label=&#x22;two&#x22;>
  <rect x=&#x22;299.03799999999995&#x22; y=&#x22;390.62800000000004&#x22; width=&#x22;33.094&#x22; height=&#x22;30.3&#x22; rx=&#x22;2&#x22; ry=&#x22;2&#x22; fill=&#x22;var(--bg)&#x22; stroke=&#x22;var(--_inner-stroke)&#x22; stroke-width=&#x22;1&#x22; />
  <text x=&#x22;315.585&#x22; y=&#x22;405.778&#x22; text-anchor=&#x22;middle&#x22; font-size=&#x22;11&#x22; font-weight=&#x22;400&#x22; fill=&#x22;var(--_text-sec)&#x22; dy=&#x22;3.8499999999999996&#x22;>two</text>
</g>
<g class=&#x22;node&#x22; data-id=&#x22;A&#x22; data-label=&#x22;radio: custom-range&#x22; data-shape=&#x22;rectangle&#x22;>
  <rect x=&#x22;127.26375000000002&#x22; y=&#x22;8&#x22; width=&#x22;159.02799999999996&#x22; height=&#x22;36.900000000000006&#x22; rx=&#x22;0&#x22; ry=&#x22;0&#x22; fill=&#x22;var(--_node-fill)&#x22; stroke=&#x22;var(--_node-stroke)&#x22; stroke-width=&#x22;0.75&#x22; />
  <text x=&#x22;206.77775&#x22; y=&#x22;26.450000000000003&#x22; text-anchor=&#x22;middle&#x22; font-size=&#x22;13&#x22; font-weight=&#x22;500&#x22; fill=&#x22;var(--_text)&#x22; dy=&#x22;4.55&#x22;>radio: custom-range</text>
</g>
<g class=&#x22;node&#x22; data-id=&#x22;B&#x22; data-label=&#x22;AggregationDateRange.call()&#x22; data-shape=&#x22;rectangle&#x22;>
  <rect x=&#x22;101.32875000000001&#x22; y=&#x22;92.9&#x22; width=&#x22;210.89799999999997&#x22; height=&#x22;36.900000000000006&#x22; rx=&#x22;0&#x22; ry=&#x22;0&#x22; fill=&#x22;var(--_node-fill)&#x22; stroke=&#x22;var(--_node-stroke)&#x22; stroke-width=&#x22;0.75&#x22; />
  <text x=&#x22;206.77775&#x22; y=&#x22;111.35000000000001&#x22; text-anchor=&#x22;middle&#x22; font-size=&#x22;13&#x22; font-weight=&#x22;500&#x22; fill=&#x22;var(--_text)&#x22; dy=&#x22;4.55&#x22;>AggregationDateRange.call()</text>
</g>
<g class=&#x22;node&#x22; data-id=&#x22;C&#x22; data-label=&#x22;two-month calendar, pre-filled with the applied range&#x22; data-shape=&#x22;rectangle&#x22;>
  <rect x=&#x22;37.60275000000007&#x22; y=&#x22;177.8&#x22; width=&#x22;338.34999999999985&#x22; height=&#x22;36.900000000000006&#x22; rx=&#x22;0&#x22; ry=&#x22;0&#x22; fill=&#x22;var(--_node-fill)&#x22; stroke=&#x22;var(--_node-stroke)&#x22; stroke-width=&#x22;0.75&#x22; />
  <text x=&#x22;206.77775&#x22; y=&#x22;196.25&#x22; text-anchor=&#x22;middle&#x22; font-size=&#x22;13&#x22; font-weight=&#x22;500&#x22; fill=&#x22;var(--_text)&#x22; dy=&#x22;4.55&#x22;>two-month calendar, pre-filled with the applied range</text>
</g>
<g class=&#x22;node&#x22; data-id=&#x22;D&#x22; data-label=&#x22;clicks?&#x22; data-shape=&#x22;diamond&#x22;>
  <polygon points=&#x22;206.77775,262.70000000000005 261.24175,317.16400000000004 206.77775,371.62800000000004 152.31375,317.16400000000004&#x22; fill=&#x22;var(--_node-fill)&#x22; stroke=&#x22;var(--_node-stroke)&#x22; stroke-width=&#x22;0.75&#x22; />
  <text x=&#x22;206.77775&#x22; y=&#x22;317.16400000000004&#x22; text-anchor=&#x22;middle&#x22; font-size=&#x22;13&#x22; font-weight=&#x22;500&#x22; fill=&#x22;var(--_text)&#x22; dy=&#x22;4.55&#x22;>clicks?</text>
</g>
<g class=&#x22;node&#x22; data-id=&#x22;E&#x22; data-label=&#x22;that day alone (from = to)&#x22; data-shape=&#x22;rectangle&#x22;>
  <rect x=&#x22;8&#x22; y=&#x22;463.928&#x22; width=&#x22;179.035&#x22; height=&#x22;36.900000000000006&#x22; rx=&#x22;0&#x22; ry=&#x22;0&#x22; fill=&#x22;var(--_node-fill)&#x22; stroke=&#x22;var(--_node-stroke)&#x22; stroke-width=&#x22;0.75&#x22; />
  <text x=&#x22;97.5175&#x22; y=&#x22;482.378&#x22; text-anchor=&#x22;middle&#x22; font-size=&#x22;13&#x22; font-weight=&#x22;500&#x22; fill=&#x22;var(--_text)&#x22; dy=&#x22;4.55&#x22;>that day alone (from = to)</text>
</g>
<g class=&#x22;node&#x22; data-id=&#x22;F&#x22; data-label=&#x22;range between the two days&#x22; data-shape=&#x22;rectangle&#x22;>
  <rect x=&#x22;215.035&#x22; y=&#x22;463.928&#x22; width=&#x22;202.00599999999997&#x22; height=&#x22;36.900000000000006&#x22; rx=&#x22;0&#x22; ry=&#x22;0&#x22; fill=&#x22;var(--_node-fill)&#x22; stroke=&#x22;var(--_node-stroke)&#x22; stroke-width=&#x22;0.75&#x22; />
  <text x=&#x22;316.038&#x22; y=&#x22;482.378&#x22; text-anchor=&#x22;middle&#x22; font-size=&#x22;13&#x22; font-weight=&#x22;500&#x22; fill=&#x22;var(--_text)&#x22; dy=&#x22;4.55&#x22;>range between the two days</text>
</g>
<g class=&#x22;node&#x22; data-id=&#x22;G&#x22; data-label=&#x22;confirm() -&gt; call resolves with the range&#x22; data-shape=&#x22;rectangle&#x22;>
  <rect x=&#x22;73.54125000000002&#x22; y=&#x22;548.828&#x22; width=&#x22;266.47299999999996&#x22; height=&#x22;36.900000000000006&#x22; rx=&#x22;0&#x22; ry=&#x22;0&#x22; fill=&#x22;var(--_node-fill)&#x22; stroke=&#x22;var(--_node-stroke)&#x22; stroke-width=&#x22;0.75&#x22; />
  <text x=&#x22;206.77775&#x22; y=&#x22;567.278&#x22; text-anchor=&#x22;middle&#x22; font-size=&#x22;13&#x22; font-weight=&#x22;500&#x22; fill=&#x22;var(--_text)&#x22; dy=&#x22;4.55&#x22;>confirm() -&gt; call resolves with the range</text>
</g>
<g class=&#x22;node&#x22; data-id=&#x22;H&#x22; data-label=&#x22;form seeded, Apply revealed&#x22; data-shape=&#x22;rectangle&#x22;>
  <rect x=&#x22;102.44024999999999&#x22; y=&#x22;633.728&#x22; width=&#x22;208.67499999999998&#x22; height=&#x22;36.900000000000006&#x22; rx=&#x22;0&#x22; ry=&#x22;0&#x22; fill=&#x22;var(--_node-fill)&#x22; stroke=&#x22;var(--_node-stroke)&#x22; stroke-width=&#x22;0.75&#x22; />
  <text x=&#x22;206.77774999999997&#x22; y=&#x22;652.178&#x22; text-anchor=&#x22;middle&#x22; font-size=&#x22;13&#x22; font-weight=&#x22;500&#x22; fill=&#x22;var(--_text)&#x22; dy=&#x22;4.55&#x22;>form seeded, Apply revealed</text>
</g>
</svg>"
  chart="flowchart TD
    A[&#x22;radio: custom-range&#x22;] --> B[&#x22;AggregationDateRange.call()&#x22;]
    B --> C[&#x22;two-month calendar, pre-filled with the applied range&#x22;]
    C --> D{&#x22;clicks?&#x22;}
    D -->|&#x22;one&#x22;| E[&#x22;that day alone (from = to)&#x22;]
    D -->|&#x22;two&#x22;| F[&#x22;range between the two days&#x22;]
    E --> G[&#x22;confirm() -> call resolves with the range&#x22;]
    F --> G
    G --> H[&#x22;form seeded, Apply revealed&#x22;]"
/>

Every call mounts a fresh dialog instance and tears it down on close, so no selection survives from the last
time it was used. The call resolves with the picked range, or \`undefined\` when the dialog is dismissed (cancel,
Escape, backdrop) — the facet then leaves its model untouched.

### Inside a popover [#inside-a-popover]

A facet is often rendered in a native \`popover="auto"\` — that is what [\`<filter-button>\`](/atomic-angular/filters/filter-button)
does. The custom-range dialog is modal, and \`showModal()\` **hides every auto popover that is not an ancestor of
the dialog**. Mounted in \`document.body\` like any callable dialog, it would close the popover that opened it
and destroy the facet with it, dialog included.

So \`<aggregation-date>\` mounts the dialog **inside itself**, through the call's \`container\` option, instead of in
\`document.body\`: the dialog becomes a DOM descendant of the facet, hence of the popover, which stays open behind
the modal. The dialog is still rendered in the top layer, so it is not clipped by the facet's box. Mounting it
in the facet also means the calendar inherits CSS custom properties set on the facet or above it, which is how
[a single facet's colors are restyled](#customize-the-colors).

<Mermaid
  svg="<svg xmlns=&#x22;http://www.w3.org/2000/svg&#x22; viewBox=&#x22;0 0 592.741 255&#x22; width=&#x22;592.741&#x22; height=&#x22;255&#x22; style=&#x22;--bg:var(--color-fd-card);--fg:var(--color-fd-foreground);--line:var(--color-fd-muted-foreground);--accent:var(--color-fd-primary);--muted:var(--color-fd-muted-foreground);--surface:var(--color-fd-secondary);--border:color-mix(in oklab, var(--color-fd-muted-foreground) 70%, var(--color-fd-border))&#x22;>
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
  <marker id=&#x22;seq-arrow&#x22; markerWidth=&#x22;8&#x22; markerHeight=&#x22;5&#x22; refX=&#x22;8&#x22; refY=&#x22;2.5&#x22; orient=&#x22;auto-start-reverse&#x22;>
    <polygon points=&#x22;0 0, 8 2.5, 0 5&#x22; fill=&#x22;var(--_arrow)&#x22; />
  </marker>
  <marker id=&#x22;seq-arrow-open&#x22; markerWidth=&#x22;8&#x22; markerHeight=&#x22;5&#x22; refX=&#x22;8&#x22; refY=&#x22;2.5&#x22; orient=&#x22;auto-start-reverse&#x22;>
    <polyline points=&#x22;0 0, 8 2.5, 0 5&#x22; fill=&#x22;none&#x22; stroke=&#x22;var(--_arrow)&#x22; stroke-width=&#x22;1&#x22; />
  </marker>
</defs>
<line class=&#x22;lifeline&#x22; data-actor=&#x22;Input&#x22; x1=&#x22;89.953&#x22; y1=&#x22;70&#x22; x2=&#x22;89.953&#x22; y2=&#x22;225&#x22; stroke=&#x22;var(--_line)&#x22; stroke-width=&#x22;0.75&#x22; stroke-dasharray=&#x22;6 4&#x22; />
<line class=&#x22;lifeline&#x22; data-actor=&#x22;Facet&#x22; x1=&#x22;256.8985&#x22; y1=&#x22;70&#x22; x2=&#x22;256.8985&#x22; y2=&#x22;225&#x22; stroke=&#x22;var(--_line)&#x22; stroke-width=&#x22;0.75&#x22; stroke-dasharray=&#x22;6 4&#x22; />
<line class=&#x22;lifeline&#x22; data-actor=&#x22;Popover&#x22; x1=&#x22;426.067&#x22; y1=&#x22;70&#x22; x2=&#x22;426.067&#x22; y2=&#x22;225&#x22; stroke=&#x22;var(--_line)&#x22; stroke-width=&#x22;0.75&#x22; stroke-dasharray=&#x22;6 4&#x22; />
<g class=&#x22;message&#x22; data-from=&#x22;Input&#x22; data-to=&#x22;Facet&#x22; data-label=&#x22;click or Enter&#x22; data-line-style=&#x22;solid&#x22; data-arrow-head=&#x22;filled&#x22; data-self=&#x22;false&#x22;>
  <line x1=&#x22;89.953&#x22; y1=&#x22;90&#x22; x2=&#x22;256.8985&#x22; y2=&#x22;90&#x22; stroke=&#x22;var(--_line)&#x22; stroke-width=&#x22;1&#x22; marker-end=&#x22;url(#seq-arrow)&#x22; />
  <text x=&#x22;173.42575&#x22; y=&#x22;80&#x22; font-size=&#x22;11&#x22; text-anchor=&#x22;middle&#x22; font-weight=&#x22;400&#x22; fill=&#x22;var(--_text-muted)&#x22; dy=&#x22;3.8499999999999996&#x22;>click or Enter</text>
</g>
<g class=&#x22;message&#x22; data-from=&#x22;Facet&#x22; data-to=&#x22;Popover&#x22; data-label=&#x22;mount the dialog inside the facet, then showModal()&#x22; data-line-style=&#x22;solid&#x22; data-arrow-head=&#x22;filled&#x22; data-self=&#x22;false&#x22;>
  <line x1=&#x22;256.8985&#x22; y1=&#x22;130&#x22; x2=&#x22;426.067&#x22; y2=&#x22;130&#x22; stroke=&#x22;var(--_line)&#x22; stroke-width=&#x22;1&#x22; marker-end=&#x22;url(#seq-arrow)&#x22; />
  <text x=&#x22;341.48275&#x22; y=&#x22;120&#x22; font-size=&#x22;11&#x22; text-anchor=&#x22;middle&#x22; font-weight=&#x22;400&#x22; fill=&#x22;var(--_text-muted)&#x22; dy=&#x22;3.8499999999999996&#x22;>mount the dialog inside the facet, then showModal()</text>
</g>
<g class=&#x22;message&#x22; data-from=&#x22;Popover&#x22; data-to=&#x22;Facet&#x22; data-label=&#x22;range picked, dialog closed, popover still open&#x22; data-line-style=&#x22;dashed&#x22; data-arrow-head=&#x22;filled&#x22; data-self=&#x22;false&#x22;>
  <line x1=&#x22;426.067&#x22; y1=&#x22;185&#x22; x2=&#x22;256.8985&#x22; y2=&#x22;185&#x22; stroke=&#x22;var(--_line)&#x22; stroke-width=&#x22;1&#x22; stroke-dasharray=&#x22;6 4&#x22; marker-end=&#x22;url(#seq-arrow)&#x22; />
  <text x=&#x22;341.48275&#x22; y=&#x22;175&#x22; font-size=&#x22;11&#x22; text-anchor=&#x22;middle&#x22; font-weight=&#x22;400&#x22; fill=&#x22;var(--_text-muted)&#x22; dy=&#x22;3.8499999999999996&#x22;>range picked, dialog closed, popover still open</text>
</g>
<g class=&#x22;note&#x22; data-position=&#x22;over&#x22; data-actors=&#x22;Popover&#x22;>
  <polygon points=&#x22;289.39300000000003,138 556.741,138 562.741,144 562.741,161 289.39300000000003,161&#x22; fill=&#x22;var(--bg)&#x22; stroke=&#x22;var(--_node-stroke)&#x22; stroke-width=&#x22;0.75&#x22; />
  <polygon points=&#x22;556.741,138 562.741,144 556.741,144&#x22; fill=&#x22;var(--_inner-stroke)&#x22; stroke=&#x22;var(--_node-stroke)&#x22; stroke-width=&#x22;0.75&#x22; />
  <text x=&#x22;426.067&#x22; y=&#x22;149.5&#x22; font-size=&#x22;11&#x22; text-anchor=&#x22;middle&#x22; font-weight=&#x22;400&#x22; fill=&#x22;var(--_text-muted)&#x22; dy=&#x22;3.8499999999999996&#x22;>the dialog is a descendant, so the popover stays open</text>
</g>
<g class=&#x22;actor&#x22; data-id=&#x22;Input&#x22; data-label=&#x22;From / To input&#x22; data-type=&#x22;participant&#x22;>
  <rect x=&#x22;30.000000000000007&#x22; y=&#x22;30&#x22; width=&#x22;119.90599999999999&#x22; height=&#x22;40&#x22; rx=&#x22;4&#x22; ry=&#x22;4&#x22; fill=&#x22;var(--_node-fill)&#x22; stroke=&#x22;var(--_node-stroke)&#x22; stroke-width=&#x22;1&#x22; />
  <text x=&#x22;89.953&#x22; y=&#x22;50&#x22; font-size=&#x22;13&#x22; text-anchor=&#x22;middle&#x22; font-weight=&#x22;500&#x22; fill=&#x22;var(--_text)&#x22; dy=&#x22;4.55&#x22;>From / To input</text>
</g>
<g class=&#x22;actor&#x22; data-id=&#x22;Facet&#x22; data-label=&#x22;aggregation-date&#x22; data-type=&#x22;participant&#x22;>
  <rect x=&#x22;189.906&#x22; y=&#x22;30&#x22; width=&#x22;133.985&#x22; height=&#x22;40&#x22; rx=&#x22;4&#x22; ry=&#x22;4&#x22; fill=&#x22;var(--_node-fill)&#x22; stroke=&#x22;var(--_node-stroke)&#x22; stroke-width=&#x22;1&#x22; />
  <text x=&#x22;256.8985&#x22; y=&#x22;50&#x22; font-size=&#x22;13&#x22; text-anchor=&#x22;middle&#x22; font-weight=&#x22;500&#x22; fill=&#x22;var(--_text)&#x22; dy=&#x22;4.55&#x22;>aggregation-date</text>
</g>
<g class=&#x22;actor&#x22; data-id=&#x22;Popover&#x22; data-label=&#x22;popover=&quot;auto&quot;&#x22; data-type=&#x22;participant&#x22;>
  <rect x=&#x22;363.891&#x22; y=&#x22;30&#x22; width=&#x22;124.352&#x22; height=&#x22;40&#x22; rx=&#x22;4&#x22; ry=&#x22;4&#x22; fill=&#x22;var(--_node-fill)&#x22; stroke=&#x22;var(--_node-stroke)&#x22; stroke-width=&#x22;1&#x22; />
  <text x=&#x22;426.067&#x22; y=&#x22;50&#x22; font-size=&#x22;13&#x22; text-anchor=&#x22;middle&#x22; font-weight=&#x22;500&#x22; fill=&#x22;var(--_text)&#x22; dy=&#x22;4.55&#x22;>popover=&quot;auto&quot;</text>
</g>
</svg>"
  chart="sequenceDiagram
    participant Input as From / To input
    participant Facet as aggregation-date
    participant Popover as popover=&#x22;auto&#x22;
    Input->>Facet: click or Enter
    Facet->>Popover: mount the dialog inside the facet, then showModal()
    Note over Popover: the dialog is a descendant, so the popover stays open
    Popover-->>Facet: range picked, dialog closed, popover still open"
/>

Nothing to configure: the behaviour is automatic. The same \`container\` option is available to your own dialogs:
see "Open a dialog from inside a native popover" in galactik's Dialog page.

### Controlled vs. uncontrolled, and \`emitOn\` [#controlled-vs-uncontrolled-and-emiton]

Like \`<Aggregation>\`, setting any of \`query\`, \`aggregation\` or \`selection&#x60; switches to controlled mode. Being a
radio list, controlled mode has one behaviour the list/tree variants do not: **\`emitOn="selection"\` (the
default) emits live**, at the moment a preset is picked or a custom range confirmed — there is no Apply click
to wait for. Set \`emitOn="apply"\` to defer every emission to the Apply button instead, matching the list/tree
select-then-Apply flow.

### Masked dates [#masked-dates]

A date column aggregated with a mask (\`YYYY\`, \`YYYY-MM\`) returns items such as \`{ value: "2016", count: 12 }\`,
with no \`display\`. The mask is deduced from the values, and the label is the value itself, formatted in the
active language for \`YYYY-MM\` (\`March 2024\` / \`mars 2024\`). Picking one commits the full dates of the period,
\`gte 2016-01-01\` and \`lt 2017-01-01\` (December rolls over to the next year), and puts the mask in the query's
\`aggregation_overrides\`, keyed by **aggregation name** (\`{ Modified: { mask: "YYYY" } }\`), which tells the server
how the values are built. Overrides of other aggregations are kept.

* **Default mode**: the component writes the override to \`QueryParamsStore\` itself — not to the URL, since a
  committed range is self-sufficient; only the masked aggregation values are lost after a page reload until the
  next apply — and removes it when the filter is cleared.
* **Controlled mode**: it is emitted through \`(aggregationOverridesChange)\`, right before \`(filtersChange)\`, on the
  same occasions. Assign it to the query you fetch with.

## Recipes [#recipes]

### A controlled date facet, with a live selection [#a-controlled-date-facet-with-a-live-selection]

<CodeSample id="aggregation-date-controlled" title="A date facet over an unmanaged query">
  <Lang value="angular">
    \`\`\`ts title="agent-date-facet.component.ts"
    import { Component, signal } from "@angular/core";
    import { AggregationDateComponent } from "@sinequa/atomic-angular";
    import type { AggregationSelection } from "@sinequa/atomic-angular";
    import type { Aggregation, Filter, Query } from "@sinequa/atomic";

    @Component({
      selector: "agent-date-facet",
      imports: [AggregationDateComponent],
      template: \`
        <aggregation-date
          name="Modified"
          column="modified"
          [aggregation]="modifiedAggregation()"
          [selection]="selection()"
          [query]="agentQuery"
          (selectionChange)="selection.set($event)"
          (filtersChange)="applyToQuery($event)"
        />
      \`,
    })
    export class AgentDateFacetComponent {
      private readonly agentQuery: Query = { name: "agent-query", text: "" };

      protected readonly selection = signal<AggregationSelection | undefined>(undefined);
      protected readonly modifiedAggregation = signal<Aggregation>({
        name: "Modified",
        column: "modified",
        isDistribution: true,
        items: [],
      } as unknown as Aggregation);

      protected async applyToQuery(filters: Filter | undefined) {
        console.log("Filters to send:", filters);
      }
    }
    \`\`\`
  </Lang>
</CodeSample>

The emitted \`AggregationSelection\` is \`{ kind: "option", option }\` for a preset — the item's real filter
\`value\`, never its \`display\`, so a round-trip survives across days for presets computed relative to today —
or \`{ kind: "range", from, to }\` for a custom range.

### Disable the custom range entirely [#disable-the-custom-range-entirely]

Some deployments only want the fixed presets — no "custom range" option at all.

\`\`\`ts title="app.config.ts" partial
import { FILTER_DATE_ALLOW_CUSTOM_RANGE } from "@sinequa/atomic-angular";

providers: [{ provide: FILTER_DATE_ALLOW_CUSTOM_RANGE, useValue: false }];
\`\`\`

## Options [#options]

<TypeTable
  type="{
  name: { type: &#x22;string | null&#x22; },
  column: { type: &#x22;string | null&#x22; },
  collapsible: { type: &#x22;boolean&#x22;, default: &#x22;false&#x22; },
  collapsed: { type: &#x22;boolean&#x22;, default: &#x22;false&#x22; },
  searchable: { type: &#x22;boolean | undefined&#x22;, description: &#x22;Accepted for parity with the base facet, but the date variant has no search-within-facet UI.&#x22; },
  showFiltersCount: { type: &#x22;boolean&#x22;, default: &#x22;false&#x22; },
  headless: {
    type: &#x22;boolean&#x22;,
    default: &#x22;false&#x22;,
    description:
      &#x22;Leaves out the header for a popover that holds this one facet. Clear all and Apply are not in the header whichever way the facet is shown: they sit in a bar at the top of the facet (there is no search field).&#x22;,
  },
  syncUrl: { type: &#x22;boolean&#x22;, default: &#x22;true&#x22; },
  title: {
    type: &#x22;AggregationTitle&#x22;,
    default: '{ label: &#x22;Date&#x22;, icon: &#x22;far fa-calendar-day&#x22; }',
    description: &#x22;The facet header's label and icon.&#x22;,
  },
  displayEmptyDistributionIntervals: {
    type: &#x22;boolean&#x22;,
    default: &#x22;false&#x22;,
    description: &#x22;Whether date buckets with a zero count still appear as pickable options.&#x22;,
  },
}"
/>

### Controlled mode [#controlled-mode]

<TypeTable
  type="{
  query: { type: &#x22;Query | undefined&#x22; },
  aggregation: { type: &#x22;Aggregation | undefined&#x22; },
  selection: {
    type: &#x22;AggregationSelection | undefined&#x22;,
    description: '{ kind: &#x22;option&#x22;, option } for a preset, { kind: &#x22;range&#x22;, from?, to? } for a custom range.',
  },
  emitOn: {
    type: '&#x22;selection&#x22; | &#x22;apply&#x22;',
    default: '&#x22;selection&#x22;',
    description: &#x22;selection emits live on every pick/confirm; apply defers everything to the Apply button.&#x22;,
  },
}"
/>

Outputs: \`selectionChange\` and \`filtersChange\` as described above, plus \`aggregationOverridesChange\`
(\`Record<string, { mask?: string }> | undefined\`) for [masked dates](#masked-dates).

## Set up the calendar [#set-up-the-calendar]

The custom-range dialog renders its two-month calendar with [vanilla-calendar-pro](https://vanilla-calendar.pro).
The calendar is internal to \`<aggregation-date>\` — there is no component to declare or provider to register —
but the application owns two pieces of setup.

**1. Install the peer dependency.**

\`\`\`bash title="terminal"
npm install vanilla-calendar-pro
\`\`\`

**2. Import the stylesheet once**, from the application's global stylesheet (not from a component: at 26 kB
it would break the default \`anyComponentStyle\` budget).

\`\`\`css title="styles.css"
@import "@sinequa/atomic-angular/styles/calendar.css";
\`\`\`

It bundles vanilla-calendar-pro's layout and light theme with every color mapped onto galactik's semantic
tokens, so the calendar follows the light/dark theme with no extra rule. It is a single flat file with no
nested import: without a bundler that resolves package exports, link it instead.

\`\`\`html title="index.html"
<link rel="stylesheet" href="node_modules/@sinequa/atomic-angular/styles/calendar.css" />
\`\`\`

Nothing else to configure: month and weekday names, and the first day of the week, come from the browser's
\`Intl\` API for the active Transloco language — no locale file to register.

### Customize the colors [#customize-the-colors]

Every color of the calendar is a \`--vc-*\` custom property set on the \`date-range-calendar\` element. Override
the ones to change **after** the \`@import\`, with the same selector, or scoped to one facet with a class on
\`<aggregation-date>\` since the calendar is mounted inside it (\`.my-facet date-range-calendar { … }\`). Pointing them at galactik tokens keeps the light/dark switch for free; a raw color applies to both themes.
The variables are those of [vanilla-calendar-pro](https://vanilla-calendar.pro), which remains the reference for
what each one paints.

\`\`\`css title="styles.css"
@import "@sinequa/atomic-angular/styles/calendar.css";

date-range-calendar {
  --vc-date-selected-bg: var(--bg-accent-base);
  --vc-date-range-middle-bg: var(--bg-neutral-hovered);
  --vc-date-range-middle-color: var(--font-neutral-base);
}
\`\`\`

| Property                                                     | Paints                               | Default                                        |
| ------------------------------------------------------------ | ------------------------------------ | ---------------------------------------------- |
| \`--vc-bg\` / \`--vc-color\`                                     | calendar surface and text            | \`--bg-neutral-white\` / \`--font-neutral-base\`   |
| \`--vc-date-selected-bg\` / \`--vc-date-selected-color\`         | both ends of the range               | \`--bg-primary-base\` / \`--font-neutral-white\`   |
| \`--vc-date-range-middle-bg\` / \`--vc-date-range-middle-color\` | days between the ends                | \`--bg-primary-lighter\` / \`--font-primary-base\` |
| \`--vc-date-hover-bg\` / \`--vc-date-hover-edge-bg\`             | preview while picking the second end | \`--bg-primary-lighter\` / \`--bg-primary-light\`  |
| \`--vc-date-today-bg\` / \`--vc-date-today-color\`               | today                                | \`--bg-primary-lighter\` / \`--font-primary-base\` |
| \`--vc-date-disabled-color\`                                   | disabled days                        | \`--font-neutral-disabled\`                      |
| \`--vc-focus-outline-color\`                                   | keyboard focus ring                  | \`--stroke-focus\`                               |

The full list (month/year grids, days outside the month…) is in the generated stylesheet, under the
\`date-range-calendar\` rule at its end. Layout — sizes, spacing, radii — comes from vanilla-calendar-pro and is
best left alone; the dialog sizes itself to the two months.

## Pitfalls [#pitfalls]

<Accordions>
  <Accordion title="The custom range calendar shows up unstyled, or with cyan and red days">
    Unstyled — a bare grid of buttons with no layout: \`@sinequa/atomic-angular/styles/calendar.css\` is not
    imported. Add it to the global stylesheet ([Set up the calendar](#set-up-the-calendar)).

    Laid out but in vanilla-calendar-pro's own colors (cyan selection, red weekends): the application imports one of
    the library's stylesheets (\`vanilla-calendar-pro/styles/index.css\` or a theme) on top of — or instead of — ours.
    Remove it: ours already contains the layout, and its colors come from the galactik tokens.
  </Accordion>

  <Accordion title="The popover closes as soon as the custom-range calendar opens">
    \`showModal()\` closes any native auto popover that is not an ancestor of the dialog, so a calendar mounted
    outside the popover took it down with it. \`<aggregation-date>\` mounts the dialog inside itself, which keeps it
    a descendant of whatever popover hosts the facet. If it still happens, the facet is probably not rendered in
    the popover you think it is: check that the facet element really is inside the \`[popover]\` element in the DOM.
  </Accordion>

  <Accordion title="hideWhenEmpty has no effect on a date facet">
    Expected, and not a missing feature — \`<aggregation-date>\` has no \`hideWhenEmpty\` input at all. A date facet
    has no "resolved but empty" state to gate behind one: its custom range stays usable with zero buckets, so it
    is either missing (always hidden) or present (always visible). See
    [Aggregation's missing-vs-empty rules](/atomic-angular/filters/aggregation#missing-vs-empty).
  </Accordion>

  <Accordion title="A controlled date facet keeps re-emitting, or seeding from selectionChange loops">
    Feeding \`selectionChange\`'s payload straight back into \`[selection]\` is safe: seeding the form from the
    \`[selection]\` input is guarded internally against re-triggering a live emission. If you see a loop, check that
    \`selection\` is a **stable value** between renders (built in a \`computed()\`/signal, not an inline object
    literal) — the same rule as \`<Aggregation>\`'s own \`[aggregation]\` input, see
    [its pitfall](/atomic-angular/filters/aggregation#a-controlled-instance-keeps-reseeding-or-the-template-fails-to-compile).
  </Accordion>

  <Accordion title="Toggling the &#x22;custom range&#x22; radio does nothing, in controlled mode">
    Intentional. Picking \`"custom-range"\` only opens the dialog — nothing is emitted (or applied) until a real
    date is actually confirmed in it. A stale range left over from a previous open is never surfaced by merely
    re-selecting the radio.
  </Accordion>

  <Accordion title="A preset's applied filter doesn't match after the app has been open a few days">
    Not a bug — this is why presets round-trip on the item's \`value\`, not on a resolved date. \`"This week"\`'s
    \`value\` stays a stable identifier; only its resolved bounds change day to day. A controlled \`[selection]\` of
    \`{ kind: "option", option: item.value }\` re-selects correctly regardless of when it round-trips. If you
    compare resolved dates yourself instead of the option/item value, expect drift.
  </Accordion>
</Accordions>

## What's next [#whats-next]

<Cards>
  <Card title="Aggregation" href="/atomic-angular/filters/aggregation">
    The shared missing/empty rules, controlled mode, and the list/tree variants.
  </Card>

  <Card title="Filters bar" href="/atomic-angular/filters/filters-bar">
    Where a date facet like this one is typically opened from — one popover per filter.
  </Card>
</Cards>
`,a={contents:[{heading:void 0,content:"`<aggregation-date>` is what `<Aggregation>` delegates to for a date column — see\nAggregation. Unlike the list and tree variants, its options are a **radio\nlist** (never a multi-select), and it opens a dialog for a custom range instead of paging through buckets."},{heading:void 0,content:'The server turns a date column\'s buckets into named **date options** ("Today", "This week", "This year") via\n`translateAggregationToDateOptions`. Picking `"custom-range"` is the seventh, always-present option: it opens\nthe custom-range dialog instead of applying immediately.'},{heading:`minimal-example`,content:"Picking a preset radio, or confirming a date in the custom-range dialog, reveals the **Apply** button —\nexactly like the list and tree facets — rather than applying instantly. Clicking it writes the filter to\n`QueryParamsStore`; as with every facet, it is up to the page to call `QueryService.search()` afterwards (see\nWho runs the search)."},{heading:`the-custom-range-dialog`,content:'Selecting `"custom-range"` opens a dialog, mounted imperatively with `AggregationDateRange.call({ min, max, lang })` (the `createCallable` pattern): one calendar showing two months side by\nside, in which the range is picked and stays visible — both ends, and every day in between, with a hover\npreview while picking the second end. A first click sets the start, a second one closes the range (clicking an\nearlier day swaps the two), and a localized summary under the calendar reads the result back. Validating after a\nsingle click means **that day alone** (`from` and `to` are the same day); the dialog cannot pick an open-ended\nrange.'},{heading:`the-custom-range-dialog`,content:`Every call mounts a fresh dialog instance and tears it down on close, so no selection survives from the last
time it was used. The call resolves with the picked range, or \`undefined\` when the dialog is dismissed (cancel,
Escape, backdrop) — the facet then leaves its model untouched.`},{heading:`inside-a-popover`,content:'A facet is often rendered in a native `popover="auto"` — that is what `<filter-button>`\ndoes. The custom-range dialog is modal, and `showModal()` **hides every auto popover that is not an ancestor of\nthe dialog**. Mounted in `document.body` like any callable dialog, it would close the popover that opened it\nand destroy the facet with it, dialog included.'},{heading:`inside-a-popover`,content:"So `<aggregation-date>` mounts the dialog **inside itself**, through the call's `container` option, instead of in\n`document.body`: the dialog becomes a DOM descendant of the facet, hence of the popover, which stays open behind\nthe modal. The dialog is still rendered in the top layer, so it is not clipped by the facet's box. Mounting it\nin the facet also means the calendar inherits CSS custom properties set on the facet or above it, which is how\na single facet's colors are restyled."},{heading:`inside-a-popover`,content:`Nothing to configure: the behaviour is automatic. The same \`container\` option is available to your own dialogs:
see "Open a dialog from inside a native popover" in galactik's Dialog page.`},{heading:`controlled-vs-uncontrolled-and-emiton`,content:'Like `<Aggregation>`, setting any of `query`, `aggregation` or `selection&#x60; switches to controlled mode. Being a\nradio list, controlled mode has one behaviour the list/tree variants do not: **`emitOn="selection"` (the\ndefault) emits live**, at the moment a preset is picked or a custom range confirmed — there is no Apply click\nto wait for. Set `emitOn="apply"` to defer every emission to the Apply button instead, matching the list/tree\nselect-then-Apply flow.'},{heading:`masked-dates`,content:'A date column aggregated with a mask (`YYYY`, `YYYY-MM`) returns items such as `{ value: "2016", count: 12 }`,\nwith no `display`. The mask is deduced from the values, and the label is the value itself, formatted in the\nactive language for `YYYY-MM` (`March 2024` / `mars 2024`). Picking one commits the full dates of the period,\n`gte 2016-01-01` and `lt 2017-01-01` (December rolls over to the next year), and puts the mask in the query\'s\n`aggregation_overrides`, keyed by **aggregation name** (`{ Modified: { mask: "YYYY" } }`), which tells the server\nhow the values are built. Overrides of other aggregations are kept.'},{heading:`masked-dates`,content:`**Default mode**: the component writes the override to \`QueryParamsStore\` itself — not to the URL, since a
committed range is self-sufficient; only the masked aggregation values are lost after a page reload until the
next apply — and removes it when the filter is cleared.`},{heading:`masked-dates`,content:"**Controlled mode**: it is emitted through `(aggregationOverridesChange)`, right before `(filtersChange)`, on the\nsame occasions. Assign it to the query you fetch with."},{heading:`a-controlled-date-facet-with-a-live-selection`,content:'The emitted `AggregationSelection` is `{ kind: "option", option }` for a preset — the item\'s real filter\n`value`, never its `display`, so a round-trip survives across days for presets computed relative to today —\nor `{ kind: "range", from, to }` for a custom range.'},{heading:`disable-the-custom-range-entirely`,content:`Some deployments only want the fixed presets — no "custom range" option at all.`},{heading:`options`,content:`<TypeTable
  type="{
  name: { type: &#x22;string | null&#x22; },
  column: { type: &#x22;string | null&#x22; },
  collapsible: { type: &#x22;boolean&#x22;, default: &#x22;false&#x22; },
  collapsed: { type: &#x22;boolean&#x22;, default: &#x22;false&#x22; },
  searchable: { type: &#x22;boolean | undefined&#x22;, description: &#x22;Accepted for parity with the base facet, but the date variant has no search-within-facet UI.&#x22; },
  showFiltersCount: { type: &#x22;boolean&#x22;, default: &#x22;false&#x22; },
  headless: {
    type: &#x22;boolean&#x22;,
    default: &#x22;false&#x22;,
    description:
      &#x22;Leaves out the header for a popover that holds this one facet. Clear all and Apply are not in the header whichever way the facet is shown: they sit in a bar at the top of the facet (there is no search field).&#x22;,
  },
  syncUrl: { type: &#x22;boolean&#x22;, default: &#x22;true&#x22; },
  title: {
    type: &#x22;AggregationTitle&#x22;,
    default: '{ label: &#x22;Date&#x22;, icon: &#x22;far fa-calendar-day&#x22; }',
    description: &#x22;The facet header's label and icon.&#x22;,
  },
  displayEmptyDistributionIntervals: {
    type: &#x22;boolean&#x22;,
    default: &#x22;false&#x22;,
    description: &#x22;Whether date buckets with a zero count still appear as pickable options.&#x22;,
  },
}"
/>`},{heading:`controlled-mode`,content:`<TypeTable
  type="{
  query: { type: &#x22;Query | undefined&#x22; },
  aggregation: { type: &#x22;Aggregation | undefined&#x22; },
  selection: {
    type: &#x22;AggregationSelection | undefined&#x22;,
    description: '{ kind: &#x22;option&#x22;, option } for a preset, { kind: &#x22;range&#x22;, from?, to? } for a custom range.',
  },
  emitOn: {
    type: '&#x22;selection&#x22; | &#x22;apply&#x22;',
    default: '&#x22;selection&#x22;',
    description: &#x22;selection emits live on every pick/confirm; apply defers everything to the Apply button.&#x22;,
  },
}"
/>`},{heading:`controlled-mode`,content:"Outputs: `selectionChange` and `filtersChange` as described above, plus `aggregationOverridesChange`\n(`Record<string, { mask?: string }> | undefined`) for masked dates."},{heading:`set-up-the-calendar`,content:`The custom-range dialog renders its two-month calendar with vanilla-calendar-pro.
The calendar is internal to \`<aggregation-date>\` — there is no component to declare or provider to register —
but the application owns two pieces of setup.`},{heading:`set-up-the-calendar`,content:`**1. Install the peer dependency.**`},{heading:`set-up-the-calendar`,content:"**2. Import the stylesheet once**, from the application's global stylesheet (not from a component: at 26 kB\nit would break the default `anyComponentStyle` budget)."},{heading:`set-up-the-calendar`,content:`It bundles vanilla-calendar-pro's layout and light theme with every color mapped onto galactik's semantic
tokens, so the calendar follows the light/dark theme with no extra rule. It is a single flat file with no
nested import: without a bundler that resolves package exports, link it instead.`},{heading:`set-up-the-calendar`,content:"Nothing else to configure: month and weekday names, and the first day of the week, come from the browser's\n`Intl` API for the active Transloco language — no locale file to register."},{heading:`customize-the-colors`,content:"Every color of the calendar is a `--vc-*` custom property set on the `date-range-calendar` element. Override\nthe ones to change **after** the `@import`, with the same selector, or scoped to one facet with a class on\n`<aggregation-date>` since the calendar is mounted inside it (`.my-facet date-range-calendar { … }`). Pointing them at galactik tokens keeps the light/dark switch for free; a raw color applies to both themes.\nThe variables are those of vanilla-calendar-pro, which remains the reference for\nwhat each one paints."},{heading:`customize-the-colors`,content:`Property`},{heading:`customize-the-colors`,content:`Paints`},{heading:`customize-the-colors`,content:`Default`},{heading:`customize-the-colors`,content:"`--vc-bg` / `--vc-color`"},{heading:`customize-the-colors`,content:`calendar surface and text`},{heading:`customize-the-colors`,content:"`--bg-neutral-white` / `--font-neutral-base`"},{heading:`customize-the-colors`,content:"`--vc-date-selected-bg` / `--vc-date-selected-color`"},{heading:`customize-the-colors`,content:`both ends of the range`},{heading:`customize-the-colors`,content:"`--bg-primary-base` / `--font-neutral-white`"},{heading:`customize-the-colors`,content:"`--vc-date-range-middle-bg` / `--vc-date-range-middle-color`"},{heading:`customize-the-colors`,content:`days between the ends`},{heading:`customize-the-colors`,content:"`--bg-primary-lighter` / `--font-primary-base`"},{heading:`customize-the-colors`,content:"`--vc-date-hover-bg` / `--vc-date-hover-edge-bg`"},{heading:`customize-the-colors`,content:`preview while picking the second end`},{heading:`customize-the-colors`,content:"`--bg-primary-lighter` / `--bg-primary-light`"},{heading:`customize-the-colors`,content:"`--vc-date-today-bg` / `--vc-date-today-color`"},{heading:`customize-the-colors`,content:`today`},{heading:`customize-the-colors`,content:"`--bg-primary-lighter` / `--font-primary-base`"},{heading:`customize-the-colors`,content:"`--vc-date-disabled-color`"},{heading:`customize-the-colors`,content:`disabled days`},{heading:`customize-the-colors`,content:"`--font-neutral-disabled`"},{heading:`customize-the-colors`,content:"`--vc-focus-outline-color`"},{heading:`customize-the-colors`,content:`keyboard focus ring`},{heading:`customize-the-colors`,content:"`--stroke-focus`"},{heading:`customize-the-colors`,content:`The full list (month/year grids, days outside the month…) is in the generated stylesheet, under the
\`date-range-calendar\` rule at its end. Layout — sizes, spacing, radii — comes from vanilla-calendar-pro and is
best left alone; the dialog sizes itself to the two months.`},{heading:`pitfalls`,content:"Unstyled — a bare grid of buttons with no layout: `@sinequa/atomic-angular/styles/calendar.css` is not\nimported. Add it to the global stylesheet (Set up the calendar)."},{heading:`pitfalls`,content:`Laid out but in vanilla-calendar-pro's own colors (cyan selection, red weekends): the application imports one of
the library's stylesheets (\`vanilla-calendar-pro/styles/index.css\` or a theme) on top of — or instead of — ours.
Remove it: ours already contains the layout, and its colors come from the galactik tokens.`},{heading:`pitfalls`,content:"`showModal()` closes any native auto popover that is not an ancestor of the dialog, so a calendar mounted\noutside the popover took it down with it. `<aggregation-date>` mounts the dialog inside itself, which keeps it\na descendant of whatever popover hosts the facet. If it still happens, the facet is probably not rendered in\nthe popover you think it is: check that the facet element really is inside the `[popover]` element in the DOM."},{heading:`pitfalls`,content:`Expected, and not a missing feature — \`<aggregation-date>\` has no \`hideWhenEmpty\` input at all. A date facet
has no "resolved but empty" state to gate behind one: its custom range stays usable with zero buckets, so it
is either missing (always hidden) or present (always visible). See
Aggregation's missing-vs-empty rules.`},{heading:`pitfalls`,content:"Feeding `selectionChange`'s payload straight back into `[selection]` is safe: seeding the form from the\n`[selection]` input is guarded internally against re-triggering a live emission. If you see a loop, check that\n`selection` is a **stable value** between renders (built in a `computed()`/signal, not an inline object\nliteral) — the same rule as `<Aggregation>`'s own `[aggregation]` input, see\nits pitfall."},{heading:`pitfalls`,content:`Intentional. Picking \`"custom-range"\` only opens the dialog — nothing is emitted (or applied) until a real
date is actually confirmed in it. A stale range left over from a previous open is never surfaced by merely
re-selecting the radio.`},{heading:`pitfalls`,content:'Not a bug — this is why presets round-trip on the item\'s `value`, not on a resolved date. `"This week"`\'s\n`value` stays a stable identifier; only its resolved bounds change day to day. A controlled `[selection]` of\n`{ kind: "option", option: item.value }` re-selects correctly regardless of when it round-trips. If you\ncompare resolved dates yourself instead of the option/item value, expect drift.'},{heading:`whats-next`,content:`The shared missing/empty rules, controlled mode, and the list/tree variants.`},{heading:`whats-next`,content:`Where a date facet like this one is typically opened from — one popover per filter.`}],headings:[{id:`minimal-example`,content:`Minimal example`},{id:`how-it-works`,content:`How it works`},{id:`the-custom-range-dialog`,content:`The custom range dialog`},{id:`inside-a-popover`,content:`Inside a popover`},{id:`controlled-vs-uncontrolled-and-emiton`,content:"Controlled vs. uncontrolled, and `emitOn`"},{id:`masked-dates`,content:`Masked dates`},{id:`recipes`,content:`Recipes`},{id:`a-controlled-date-facet-with-a-live-selection`,content:`A controlled date facet, with a live selection`},{id:`disable-the-custom-range-entirely`,content:`Disable the custom range entirely`},{id:`options`,content:`Options`},{id:`controlled-mode`,content:`Controlled mode`},{id:`set-up-the-calendar`,content:`Set up the calendar`},{id:`customize-the-colors`,content:`Customize the colors`},{id:`pitfalls`,content:`Pitfalls`},{id:`whats-next`,content:`What's next`}]},o=[{depth:2,url:`#minimal-example`,title:(0,n.jsx)(n.Fragment,{children:`Minimal example`})},{depth:2,url:`#how-it-works`,title:(0,n.jsx)(n.Fragment,{children:`How it works`})},{depth:3,url:`#the-custom-range-dialog`,title:(0,n.jsx)(n.Fragment,{children:`The custom range dialog`})},{depth:3,url:`#inside-a-popover`,title:(0,n.jsx)(n.Fragment,{children:`Inside a popover`})},{depth:3,url:`#controlled-vs-uncontrolled-and-emiton`,title:(0,n.jsxs)(n.Fragment,{children:[`Controlled vs. uncontrolled, and `,(0,n.jsx)(`code`,{children:`emitOn`})]})},{depth:3,url:`#masked-dates`,title:(0,n.jsx)(n.Fragment,{children:`Masked dates`})},{depth:2,url:`#recipes`,title:(0,n.jsx)(n.Fragment,{children:`Recipes`})},{depth:3,url:`#a-controlled-date-facet-with-a-live-selection`,title:(0,n.jsx)(n.Fragment,{children:`A controlled date facet, with a live selection`})},{depth:3,url:`#disable-the-custom-range-entirely`,title:(0,n.jsx)(n.Fragment,{children:`Disable the custom range entirely`})},{depth:2,url:`#options`,title:(0,n.jsx)(n.Fragment,{children:`Options`})},{depth:3,url:`#controlled-mode`,title:(0,n.jsx)(n.Fragment,{children:`Controlled mode`})},{depth:2,url:`#set-up-the-calendar`,title:(0,n.jsx)(n.Fragment,{children:`Set up the calendar`})},{depth:3,url:`#customize-the-colors`,title:(0,n.jsx)(n.Fragment,{children:`Customize the colors`})},{depth:2,url:`#pitfalls`,title:(0,n.jsx)(n.Fragment,{children:`Pitfalls`})},{depth:2,url:`#whats-next`,title:(0,n.jsx)(n.Fragment,{children:`What's next`})}];function s(e){let t={a:`a`,code:`code`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,pre:`pre`,span:`span`,strong:`strong`,table:`table`,tbody:`tbody`,td:`td`,th:`th`,thead:`thead`,tr:`tr`,ul:`ul`,...e.components},{Accordion:r,Accordions:i,Callout:a,Card:o,Cards:s,CodeSample:c,Lang:u,Mermaid:d,TypeTable:f}=t;return r||l(`Accordion`,!0),i||l(`Accordions`,!0),a||l(`Callout`,!0),o||l(`Card`,!0),s||l(`Cards`,!0),c||l(`CodeSample`,!0),u||l(`Lang`,!0),d||l(`Mermaid`,!0),f||l(`TypeTable`,!0),(0,n.jsxs)(n.Fragment,{children:[(0,n.jsxs)(t.p,{children:[(0,n.jsx)(t.code,{children:`<aggregation-date>`}),` is what `,(0,n.jsx)(t.code,{children:`<Aggregation>`}),` delegates to for a date column — see
`,(0,n.jsx)(t.a,{href:`/atomic-angular/filters/aggregation#how-it-works`,children:`Aggregation`}),`. Unlike the list and tree variants, its options are a `,(0,n.jsx)(t.strong,{children:`radio
list`}),` (never a multi-select), and it opens a dialog for a custom range instead of paging through buckets.`]}),`
`,(0,n.jsx)(a,{title:`Concept — date option vs. custom range`,children:(0,n.jsxs)(t.p,{children:[`The server turns a date column's buckets into named `,(0,n.jsx)(t.strong,{children:`date options`}),` ("Today", "This week", "This year") via
`,(0,n.jsx)(t.code,{children:`translateAggregationToDateOptions`}),`. Picking `,(0,n.jsx)(t.code,{children:`"custom-range"`}),` is the seventh, always-present option: it opens
the `,(0,n.jsx)(t.a,{href:`#the-custom-range-dialog`,children:`custom-range dialog`}),` instead of applying immediately.`]})}),`
`,(0,n.jsx)(t.h2,{id:`minimal-example`,children:`Minimal example`}),`
`,(0,n.jsx)(c,{id:`aggregation-date-basic`,title:`A date facet, applied on selection`,children:(0,n.jsx)(u,{value:`angular`,children:(0,n.jsx)(n.Fragment,{children:(0,n.jsx)(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-light":`#24292e`,"--shiki-dark":`#e1e4e8`,"--shiki-light-bg":`#fff`,"--shiki-dark-bg":`#24292e`},tabIndex:`0`,title:`sample.component.ts`,icon:`<svg viewBox="0 0 24 24"><path d="M1.125 0C.502 0 0 .502 0 1.125v21.75C0 23.498.502 24 1.125 24h21.75c.623 0 1.125-.502 1.125-1.125V1.125C24 .502 23.498 0 22.875 0zm17.363 9.75c.612 0 1.154.037 1.627.111a6.38 6.38 0 0 1 1.306.34v2.458a3.95 3.95 0 0 0-.643-.361 5.093 5.093 0 0 0-.717-.26 5.453 5.453 0 0 0-1.426-.2c-.3 0-.573.028-.819.086a2.1 2.1 0 0 0-.623.242c-.17.104-.3.229-.393.374a.888.888 0 0 0-.14.49c0 .196.053.373.156.529.104.156.252.304.443.444s.423.276.696.41c.273.135.582.274.926.416.47.197.892.407 1.266.628.374.222.695.473.963.753.268.279.472.598.614.957.142.359.214.776.214 1.253 0 .657-.125 1.21-.373 1.656a3.033 3.033 0 0 1-1.012 1.085 4.38 4.38 0 0 1-1.487.596c-.566.12-1.163.18-1.79.18a9.916 9.916 0 0 1-1.84-.164 5.544 5.544 0 0 1-1.512-.493v-2.63a5.033 5.033 0 0 0 3.237 1.2c.333 0 .624-.03.872-.09.249-.06.456-.144.623-.25.166-.108.29-.234.373-.38a1.023 1.023 0 0 0-.074-1.089 2.12 2.12 0 0 0-.537-.5 5.597 5.597 0 0 0-.807-.444 27.72 27.72 0 0 0-1.007-.436c-.918-.383-1.602-.852-2.053-1.405-.45-.553-.676-1.222-.676-2.005 0-.614.123-1.141.369-1.582.246-.441.58-.804 1.004-1.089a4.494 4.494 0 0 1 1.47-.629 7.536 7.536 0 0 1 1.77-.201zm-15.113.188h9.563v2.166H9.506v9.646H6.789v-9.646H3.375z" fill="currentColor" /></svg>`,children:(0,n.jsxs)(t.code,{children:[(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`import`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` { Component } `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`from`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:` "@angular/core"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`;`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`import`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` { AggregationDateComponent } `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`from`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:` "@sinequa/atomic-angular"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`;`})]}),`
`,(0,n.jsx)(t.span,{className:`line`}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`@`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:`Component`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`({`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`  selector: `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`"sample-component"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`,`})]}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`  imports: [AggregationDateComponent],`})}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`  template: `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:'` <aggregation-date name="Modified" column="modified" [showFiltersCount]="true" /> `'}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`,`})]}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`})`})}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`export`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:` class`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:` SampleComponent`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` {}`})]})]})})})})}),`
`,(0,n.jsxs)(t.p,{children:[`Picking a preset radio, or confirming a date in the custom-range dialog, reveals the `,(0,n.jsx)(t.strong,{children:`Apply`}),` button —
exactly like the list and tree facets — rather than applying instantly. Clicking it writes the filter to
`,(0,n.jsx)(t.code,{children:`QueryParamsStore`}),`; as with every facet, it is up to the page to call `,(0,n.jsx)(t.code,{children:`QueryService.search()`}),` afterwards (see
`,(0,n.jsx)(t.a,{href:`/atomic-angular/results/query#who-runs-the-search`,children:`Who runs the search`}),`).`]}),`
`,(0,n.jsx)(t.h2,{id:`how-it-works`,children:`How it works`}),`
`,(0,n.jsx)(t.h3,{id:`the-custom-range-dialog`,children:`The custom range dialog`}),`
`,(0,n.jsxs)(t.p,{children:[`Selecting `,(0,n.jsx)(t.code,{children:`"custom-range"`}),` opens a dialog, mounted imperatively with `,(0,n.jsx)(t.code,{children:`AggregationDateRange.call({ min, max, lang })`}),` (the `,(0,n.jsx)(t.code,{children:`createCallable`}),` pattern): one calendar showing two months side by
side, in which the range is picked and stays visible — both ends, and every day in between, with a hover
preview while picking the second end. A first click sets the start, a second one closes the range (clicking an
earlier day swaps the two), and a localized summary under the calendar reads the result back. Validating after a
single click means `,(0,n.jsx)(t.strong,{children:`that day alone`}),` (`,(0,n.jsx)(t.code,{children:`from`}),` and `,(0,n.jsx)(t.code,{children:`to`}),` are the same day); the dialog cannot pick an open-ended
range.`]}),`
`,(0,n.jsx)(d,{svg:`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 425.04099999999994 681.728" width="425.04099999999994" height="681.728" style="--bg:var(--color-fd-card);--fg:var(--color-fd-foreground);--line:var(--color-fd-muted-foreground);--accent:var(--color-fd-primary);--muted:var(--color-fd-muted-foreground);--surface:var(--color-fd-secondary);--border:color-mix(in oklab, var(--color-fd-muted-foreground) 70%, var(--color-fd-border))">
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
<polyline class="edge" data-from="A" data-to="B" data-style="solid" data-arrow-start="false" data-arrow-end="true" points="206.77775,44.900000000000006 206.77775,92.9" fill="none" stroke="var(--_line)" stroke-width="1" marker-end="url(#arrowhead)" />
<polyline class="edge" data-from="B" data-to="C" data-style="solid" data-arrow-start="false" data-arrow-end="true" points="206.77775,129.8 206.77775,177.8" fill="none" stroke="var(--_line)" stroke-width="1" marker-end="url(#arrowhead)" />
<polyline class="edge" data-from="C" data-to="D" data-style="solid" data-arrow-start="false" data-arrow-end="true" points="206.77775,214.70000000000002 206.77775,262.70000000000005" fill="none" stroke="var(--_line)" stroke-width="1" marker-end="url(#arrowhead)" />
<polyline class="edge" data-from="D" data-to="E" data-style="solid" data-arrow-start="false" data-arrow-end="true" data-label="one" points="188.62308333333334,353.47333333333336 188.62308333333334,383.62800000000004 97.51750000000001,383.62800000000004 97.5175,463.928" fill="none" stroke="var(--_line)" stroke-width="1" marker-end="url(#arrowhead)" />
<polyline class="edge" data-from="D" data-to="F" data-style="solid" data-arrow-start="false" data-arrow-end="true" data-label="two" points="224.93241666666665,353.4733333333334 224.93241666666665,383.62800000000004 316.03799999999995,383.62800000000004 316.03799999999995,463.928" fill="none" stroke="var(--_line)" stroke-width="1" marker-end="url(#arrowhead)" />
<polyline class="edge" data-from="E" data-to="G" data-style="solid" data-arrow-start="false" data-arrow-end="true" points="97.5175,500.828 97.5175,524.828 206.77775,524.828 206.77775,548.828" fill="none" stroke="var(--_line)" stroke-width="1" marker-end="url(#arrowhead)" />
<polyline class="edge" data-from="F" data-to="G" data-style="solid" data-arrow-start="false" data-arrow-end="true" points="316.038,500.828 316.038,524.828 206.77775,524.828 206.77775,548.828" fill="none" stroke="var(--_line)" stroke-width="1" marker-end="url(#arrowhead)" />
<polyline class="edge" data-from="G" data-to="H" data-style="solid" data-arrow-start="false" data-arrow-end="true" points="206.77774999999997,585.728 206.77774999999997,633.728" fill="none" stroke="var(--_line)" stroke-width="1" marker-end="url(#arrowhead)" />
<g class="edge-label" data-from="D" data-to="E" data-label="one">
  <rect x="79.51750000000001" y="390.62800000000004" width="35.47" height="30.3" rx="2" ry="2" fill="var(--bg)" stroke="var(--_inner-stroke)" stroke-width="1" />
  <text x="97.25250000000001" y="405.778" text-anchor="middle" font-size="11" font-weight="400" fill="var(--_text-sec)" dy="3.8499999999999996">one</text>
</g>
<g class="edge-label" data-from="D" data-to="F" data-label="two">
  <rect x="299.03799999999995" y="390.62800000000004" width="33.094" height="30.3" rx="2" ry="2" fill="var(--bg)" stroke="var(--_inner-stroke)" stroke-width="1" />
  <text x="315.585" y="405.778" text-anchor="middle" font-size="11" font-weight="400" fill="var(--_text-sec)" dy="3.8499999999999996">two</text>
</g>
<g class="node" data-id="A" data-label="radio: custom-range" data-shape="rectangle">
  <rect x="127.26375000000002" y="8" width="159.02799999999996" height="36.900000000000006" rx="0" ry="0" fill="var(--_node-fill)" stroke="var(--_node-stroke)" stroke-width="0.75" />
  <text x="206.77775" y="26.450000000000003" text-anchor="middle" font-size="13" font-weight="500" fill="var(--_text)" dy="4.55">radio: custom-range</text>
</g>
<g class="node" data-id="B" data-label="AggregationDateRange.call()" data-shape="rectangle">
  <rect x="101.32875000000001" y="92.9" width="210.89799999999997" height="36.900000000000006" rx="0" ry="0" fill="var(--_node-fill)" stroke="var(--_node-stroke)" stroke-width="0.75" />
  <text x="206.77775" y="111.35000000000001" text-anchor="middle" font-size="13" font-weight="500" fill="var(--_text)" dy="4.55">AggregationDateRange.call()</text>
</g>
<g class="node" data-id="C" data-label="two-month calendar, pre-filled with the applied range" data-shape="rectangle">
  <rect x="37.60275000000007" y="177.8" width="338.34999999999985" height="36.900000000000006" rx="0" ry="0" fill="var(--_node-fill)" stroke="var(--_node-stroke)" stroke-width="0.75" />
  <text x="206.77775" y="196.25" text-anchor="middle" font-size="13" font-weight="500" fill="var(--_text)" dy="4.55">two-month calendar, pre-filled with the applied range</text>
</g>
<g class="node" data-id="D" data-label="clicks?" data-shape="diamond">
  <polygon points="206.77775,262.70000000000005 261.24175,317.16400000000004 206.77775,371.62800000000004 152.31375,317.16400000000004" fill="var(--_node-fill)" stroke="var(--_node-stroke)" stroke-width="0.75" />
  <text x="206.77775" y="317.16400000000004" text-anchor="middle" font-size="13" font-weight="500" fill="var(--_text)" dy="4.55">clicks?</text>
</g>
<g class="node" data-id="E" data-label="that day alone (from = to)" data-shape="rectangle">
  <rect x="8" y="463.928" width="179.035" height="36.900000000000006" rx="0" ry="0" fill="var(--_node-fill)" stroke="var(--_node-stroke)" stroke-width="0.75" />
  <text x="97.5175" y="482.378" text-anchor="middle" font-size="13" font-weight="500" fill="var(--_text)" dy="4.55">that day alone (from = to)</text>
</g>
<g class="node" data-id="F" data-label="range between the two days" data-shape="rectangle">
  <rect x="215.035" y="463.928" width="202.00599999999997" height="36.900000000000006" rx="0" ry="0" fill="var(--_node-fill)" stroke="var(--_node-stroke)" stroke-width="0.75" />
  <text x="316.038" y="482.378" text-anchor="middle" font-size="13" font-weight="500" fill="var(--_text)" dy="4.55">range between the two days</text>
</g>
<g class="node" data-id="G" data-label="confirm() -&gt; call resolves with the range" data-shape="rectangle">
  <rect x="73.54125000000002" y="548.828" width="266.47299999999996" height="36.900000000000006" rx="0" ry="0" fill="var(--_node-fill)" stroke="var(--_node-stroke)" stroke-width="0.75" />
  <text x="206.77775" y="567.278" text-anchor="middle" font-size="13" font-weight="500" fill="var(--_text)" dy="4.55">confirm() -&gt; call resolves with the range</text>
</g>
<g class="node" data-id="H" data-label="form seeded, Apply revealed" data-shape="rectangle">
  <rect x="102.44024999999999" y="633.728" width="208.67499999999998" height="36.900000000000006" rx="0" ry="0" fill="var(--_node-fill)" stroke="var(--_node-stroke)" stroke-width="0.75" />
  <text x="206.77774999999997" y="652.178" text-anchor="middle" font-size="13" font-weight="500" fill="var(--_text)" dy="4.55">form seeded, Apply revealed</text>
</g>
</svg>`,chart:`flowchart TD
    A["radio: custom-range"] --> B["AggregationDateRange.call()"]
    B --> C["two-month calendar, pre-filled with the applied range"]
    C --> D{"clicks?"}
    D -->|"one"| E["that day alone (from = to)"]
    D -->|"two"| F["range between the two days"]
    E --> G["confirm() -> call resolves with the range"]
    F --> G
    G --> H["form seeded, Apply revealed"]`}),`
`,(0,n.jsxs)(t.p,{children:[`Every call mounts a fresh dialog instance and tears it down on close, so no selection survives from the last
time it was used. The call resolves with the picked range, or `,(0,n.jsx)(t.code,{children:`undefined`}),` when the dialog is dismissed (cancel,
Escape, backdrop) — the facet then leaves its model untouched.`]}),`
`,(0,n.jsx)(t.h3,{id:`inside-a-popover`,children:`Inside a popover`}),`
`,(0,n.jsxs)(t.p,{children:[`A facet is often rendered in a native `,(0,n.jsx)(t.code,{children:`popover="auto"`}),` — that is what `,(0,n.jsx)(t.a,{href:`/atomic-angular/filters/filter-button`,children:(0,n.jsx)(t.code,{children:`<filter-button>`})}),`
does. The custom-range dialog is modal, and `,(0,n.jsx)(t.code,{children:`showModal()`}),` `,(0,n.jsx)(t.strong,{children:`hides every auto popover that is not an ancestor of
the dialog`}),`. Mounted in `,(0,n.jsx)(t.code,{children:`document.body`}),` like any callable dialog, it would close the popover that opened it
and destroy the facet with it, dialog included.`]}),`
`,(0,n.jsxs)(t.p,{children:[`So `,(0,n.jsx)(t.code,{children:`<aggregation-date>`}),` mounts the dialog `,(0,n.jsx)(t.strong,{children:`inside itself`}),`, through the call's `,(0,n.jsx)(t.code,{children:`container`}),` option, instead of in
`,(0,n.jsx)(t.code,{children:`document.body`}),`: the dialog becomes a DOM descendant of the facet, hence of the popover, which stays open behind
the modal. The dialog is still rendered in the top layer, so it is not clipped by the facet's box. Mounting it
in the facet also means the calendar inherits CSS custom properties set on the facet or above it, which is how
`,(0,n.jsx)(t.a,{href:`#customize-the-colors`,children:`a single facet's colors are restyled`}),`.`]}),`
`,(0,n.jsx)(d,{svg:`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 592.741 255" width="592.741" height="255" style="--bg:var(--color-fd-card);--fg:var(--color-fd-foreground);--line:var(--color-fd-muted-foreground);--accent:var(--color-fd-primary);--muted:var(--color-fd-muted-foreground);--surface:var(--color-fd-secondary);--border:color-mix(in oklab, var(--color-fd-muted-foreground) 70%, var(--color-fd-border))">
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
  <marker id="seq-arrow" markerWidth="8" markerHeight="5" refX="8" refY="2.5" orient="auto-start-reverse">
    <polygon points="0 0, 8 2.5, 0 5" fill="var(--_arrow)" />
  </marker>
  <marker id="seq-arrow-open" markerWidth="8" markerHeight="5" refX="8" refY="2.5" orient="auto-start-reverse">
    <polyline points="0 0, 8 2.5, 0 5" fill="none" stroke="var(--_arrow)" stroke-width="1" />
  </marker>
</defs>
<line class="lifeline" data-actor="Input" x1="89.953" y1="70" x2="89.953" y2="225" stroke="var(--_line)" stroke-width="0.75" stroke-dasharray="6 4" />
<line class="lifeline" data-actor="Facet" x1="256.8985" y1="70" x2="256.8985" y2="225" stroke="var(--_line)" stroke-width="0.75" stroke-dasharray="6 4" />
<line class="lifeline" data-actor="Popover" x1="426.067" y1="70" x2="426.067" y2="225" stroke="var(--_line)" stroke-width="0.75" stroke-dasharray="6 4" />
<g class="message" data-from="Input" data-to="Facet" data-label="click or Enter" data-line-style="solid" data-arrow-head="filled" data-self="false">
  <line x1="89.953" y1="90" x2="256.8985" y2="90" stroke="var(--_line)" stroke-width="1" marker-end="url(#seq-arrow)" />
  <text x="173.42575" y="80" font-size="11" text-anchor="middle" font-weight="400" fill="var(--_text-muted)" dy="3.8499999999999996">click or Enter</text>
</g>
<g class="message" data-from="Facet" data-to="Popover" data-label="mount the dialog inside the facet, then showModal()" data-line-style="solid" data-arrow-head="filled" data-self="false">
  <line x1="256.8985" y1="130" x2="426.067" y2="130" stroke="var(--_line)" stroke-width="1" marker-end="url(#seq-arrow)" />
  <text x="341.48275" y="120" font-size="11" text-anchor="middle" font-weight="400" fill="var(--_text-muted)" dy="3.8499999999999996">mount the dialog inside the facet, then showModal()</text>
</g>
<g class="message" data-from="Popover" data-to="Facet" data-label="range picked, dialog closed, popover still open" data-line-style="dashed" data-arrow-head="filled" data-self="false">
  <line x1="426.067" y1="185" x2="256.8985" y2="185" stroke="var(--_line)" stroke-width="1" stroke-dasharray="6 4" marker-end="url(#seq-arrow)" />
  <text x="341.48275" y="175" font-size="11" text-anchor="middle" font-weight="400" fill="var(--_text-muted)" dy="3.8499999999999996">range picked, dialog closed, popover still open</text>
</g>
<g class="note" data-position="over" data-actors="Popover">
  <polygon points="289.39300000000003,138 556.741,138 562.741,144 562.741,161 289.39300000000003,161" fill="var(--bg)" stroke="var(--_node-stroke)" stroke-width="0.75" />
  <polygon points="556.741,138 562.741,144 556.741,144" fill="var(--_inner-stroke)" stroke="var(--_node-stroke)" stroke-width="0.75" />
  <text x="426.067" y="149.5" font-size="11" text-anchor="middle" font-weight="400" fill="var(--_text-muted)" dy="3.8499999999999996">the dialog is a descendant, so the popover stays open</text>
</g>
<g class="actor" data-id="Input" data-label="From / To input" data-type="participant">
  <rect x="30.000000000000007" y="30" width="119.90599999999999" height="40" rx="4" ry="4" fill="var(--_node-fill)" stroke="var(--_node-stroke)" stroke-width="1" />
  <text x="89.953" y="50" font-size="13" text-anchor="middle" font-weight="500" fill="var(--_text)" dy="4.55">From / To input</text>
</g>
<g class="actor" data-id="Facet" data-label="aggregation-date" data-type="participant">
  <rect x="189.906" y="30" width="133.985" height="40" rx="4" ry="4" fill="var(--_node-fill)" stroke="var(--_node-stroke)" stroke-width="1" />
  <text x="256.8985" y="50" font-size="13" text-anchor="middle" font-weight="500" fill="var(--_text)" dy="4.55">aggregation-date</text>
</g>
<g class="actor" data-id="Popover" data-label="popover=&quot;auto&quot;" data-type="participant">
  <rect x="363.891" y="30" width="124.352" height="40" rx="4" ry="4" fill="var(--_node-fill)" stroke="var(--_node-stroke)" stroke-width="1" />
  <text x="426.067" y="50" font-size="13" text-anchor="middle" font-weight="500" fill="var(--_text)" dy="4.55">popover=&quot;auto&quot;</text>
</g>
</svg>`,chart:`sequenceDiagram
    participant Input as From / To input
    participant Facet as aggregation-date
    participant Popover as popover="auto"
    Input->>Facet: click or Enter
    Facet->>Popover: mount the dialog inside the facet, then showModal()
    Note over Popover: the dialog is a descendant, so the popover stays open
    Popover-->>Facet: range picked, dialog closed, popover still open`}),`
`,(0,n.jsxs)(t.p,{children:[`Nothing to configure: the behaviour is automatic. The same `,(0,n.jsx)(t.code,{children:`container`}),` option is available to your own dialogs:
see "Open a dialog from inside a native popover" in galactik's Dialog page.`]}),`
`,(0,n.jsxs)(t.h3,{id:`controlled-vs-uncontrolled-and-emiton`,children:[`Controlled vs. uncontrolled, and `,(0,n.jsx)(t.code,{children:`emitOn`})]}),`
`,(0,n.jsxs)(t.p,{children:[`Like `,(0,n.jsx)(t.code,{children:`<Aggregation>`}),`, setting any of `,(0,n.jsx)(t.code,{children:`query`}),`, `,(0,n.jsx)(t.code,{children:`aggregation`}),` or `,(0,n.jsx)(t.code,{children:`selection`}),` switches to controlled mode. Being a
radio list, controlled mode has one behaviour the list/tree variants do not: `,(0,n.jsxs)(t.strong,{children:[(0,n.jsx)(t.code,{children:`emitOn="selection"`}),` (the
default) emits live`]}),`, at the moment a preset is picked or a custom range confirmed — there is no Apply click
to wait for. Set `,(0,n.jsx)(t.code,{children:`emitOn="apply"`}),` to defer every emission to the Apply button instead, matching the list/tree
select-then-Apply flow.`]}),`
`,(0,n.jsx)(t.h3,{id:`masked-dates`,children:`Masked dates`}),`
`,(0,n.jsxs)(t.p,{children:[`A date column aggregated with a mask (`,(0,n.jsx)(t.code,{children:`YYYY`}),`, `,(0,n.jsx)(t.code,{children:`YYYY-MM`}),`) returns items such as `,(0,n.jsx)(t.code,{children:`{ value: "2016", count: 12 }`}),`,
with no `,(0,n.jsx)(t.code,{children:`display`}),`. The mask is deduced from the values, and the label is the value itself, formatted in the
active language for `,(0,n.jsx)(t.code,{children:`YYYY-MM`}),` (`,(0,n.jsx)(t.code,{children:`March 2024`}),` / `,(0,n.jsx)(t.code,{children:`mars 2024`}),`). Picking one commits the full dates of the period,
`,(0,n.jsx)(t.code,{children:`gte 2016-01-01`}),` and `,(0,n.jsx)(t.code,{children:`lt 2017-01-01`}),` (December rolls over to the next year), and puts the mask in the query's
`,(0,n.jsx)(t.code,{children:`aggregation_overrides`}),`, keyed by `,(0,n.jsx)(t.strong,{children:`aggregation name`}),` (`,(0,n.jsx)(t.code,{children:`{ Modified: { mask: "YYYY" } }`}),`), which tells the server
how the values are built. Overrides of other aggregations are kept.`]}),`
`,(0,n.jsxs)(t.ul,{children:[`
`,(0,n.jsxs)(t.li,{children:[(0,n.jsx)(t.strong,{children:`Default mode`}),`: the component writes the override to `,(0,n.jsx)(t.code,{children:`QueryParamsStore`}),` itself — not to the URL, since a
committed range is self-sufficient; only the masked aggregation values are lost after a page reload until the
next apply — and removes it when the filter is cleared.`]}),`
`,(0,n.jsxs)(t.li,{children:[(0,n.jsx)(t.strong,{children:`Controlled mode`}),`: it is emitted through `,(0,n.jsx)(t.code,{children:`(aggregationOverridesChange)`}),`, right before `,(0,n.jsx)(t.code,{children:`(filtersChange)`}),`, on the
same occasions. Assign it to the query you fetch with.`]}),`
`]}),`
`,(0,n.jsx)(t.h2,{id:`recipes`,children:`Recipes`}),`
`,(0,n.jsx)(t.h3,{id:`a-controlled-date-facet-with-a-live-selection`,children:`A controlled date facet, with a live selection`}),`
`,(0,n.jsx)(c,{id:`aggregation-date-controlled`,title:`A date facet over an unmanaged query`,children:(0,n.jsx)(u,{value:`angular`,children:(0,n.jsx)(n.Fragment,{children:(0,n.jsx)(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-light":`#24292e`,"--shiki-dark":`#e1e4e8`,"--shiki-light-bg":`#fff`,"--shiki-dark-bg":`#24292e`},tabIndex:`0`,title:`agent-date-facet.component.ts`,icon:`<svg viewBox="0 0 24 24"><path d="M1.125 0C.502 0 0 .502 0 1.125v21.75C0 23.498.502 24 1.125 24h21.75c.623 0 1.125-.502 1.125-1.125V1.125C24 .502 23.498 0 22.875 0zm17.363 9.75c.612 0 1.154.037 1.627.111a6.38 6.38 0 0 1 1.306.34v2.458a3.95 3.95 0 0 0-.643-.361 5.093 5.093 0 0 0-.717-.26 5.453 5.453 0 0 0-1.426-.2c-.3 0-.573.028-.819.086a2.1 2.1 0 0 0-.623.242c-.17.104-.3.229-.393.374a.888.888 0 0 0-.14.49c0 .196.053.373.156.529.104.156.252.304.443.444s.423.276.696.41c.273.135.582.274.926.416.47.197.892.407 1.266.628.374.222.695.473.963.753.268.279.472.598.614.957.142.359.214.776.214 1.253 0 .657-.125 1.21-.373 1.656a3.033 3.033 0 0 1-1.012 1.085 4.38 4.38 0 0 1-1.487.596c-.566.12-1.163.18-1.79.18a9.916 9.916 0 0 1-1.84-.164 5.544 5.544 0 0 1-1.512-.493v-2.63a5.033 5.033 0 0 0 3.237 1.2c.333 0 .624-.03.872-.09.249-.06.456-.144.623-.25.166-.108.29-.234.373-.38a1.023 1.023 0 0 0-.074-1.089 2.12 2.12 0 0 0-.537-.5 5.597 5.597 0 0 0-.807-.444 27.72 27.72 0 0 0-1.007-.436c-.918-.383-1.602-.852-2.053-1.405-.45-.553-.676-1.222-.676-2.005 0-.614.123-1.141.369-1.582.246-.441.58-.804 1.004-1.089a4.494 4.494 0 0 1 1.47-.629 7.536 7.536 0 0 1 1.77-.201zm-15.113.188h9.563v2.166H9.506v9.646H6.789v-9.646H3.375z" fill="currentColor" /></svg>`,children:(0,n.jsxs)(t.code,{children:[(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`import`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` { Component, signal } `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`from`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:` "@angular/core"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`;`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`import`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` { AggregationDateComponent } `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`from`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:` "@sinequa/atomic-angular"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`;`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`import`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:` type`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` { AggregationSelection } `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`from`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:` "@sinequa/atomic-angular"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`;`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`import`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:` type`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` { Aggregation, Filter, Query } `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`from`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:` "@sinequa/atomic"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`;`})]}),`
`,(0,n.jsx)(t.span,{className:`line`}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`@`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:`Component`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`({`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`  selector: `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`"agent-date-facet"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`,`})]}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`  imports: [AggregationDateComponent],`})}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`  template: `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:"`"})]}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`    <aggregation-date`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`      name="Modified"`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`      column="modified"`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`      [aggregation]="modifiedAggregation()"`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`      [selection]="selection()"`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`      [query]="agentQuery"`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`      (selectionChange)="selection.set($event)"`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`      (filtersChange)="applyToQuery($event)"`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`    />`})}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:"  `"}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`,`})]}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`})`})}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`export`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:` class`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:` AgentDateFacetComponent`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` {`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`  private`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:` readonly`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#E36209`,"--shiki-dark":`#FFAB70`},children:` agentQuery`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`:`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:` Query`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:` =`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` { name: `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`"agent-query"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`, text: `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`""`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` };`})]}),`
`,(0,n.jsx)(t.span,{className:`line`}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`  protected`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:` readonly`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#E36209`,"--shiki-dark":`#FFAB70`},children:` selection`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:` =`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:` signal`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`<`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:`AggregationSelection`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:` |`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#005CC5`,"--shiki-dark":`#79B8FF`},children:` undefined`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`>(`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#005CC5`,"--shiki-dark":`#79B8FF`},children:`undefined`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`);`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`  protected`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:` readonly`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#E36209`,"--shiki-dark":`#FFAB70`},children:` modifiedAggregation`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:` =`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:` signal`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`<`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:`Aggregation`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`>({`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`    name: `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`"Modified"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`,`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`    column: `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`"modified"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`,`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`    isDistribution: `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#005CC5`,"--shiki-dark":`#79B8FF`},children:`true`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`,`})]}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`    items: [],`})}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`  } `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`as`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#005CC5`,"--shiki-dark":`#79B8FF`},children:` unknown`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:` as`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:` Aggregation`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`);`})]}),`
`,(0,n.jsx)(t.span,{className:`line`}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`  protected`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:` async`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:` applyToQuery`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`(`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#E36209`,"--shiki-dark":`#FFAB70`},children:`filters`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`:`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:` Filter`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:` |`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#005CC5`,"--shiki-dark":`#79B8FF`},children:` undefined`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`) {`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`    console.`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:`log`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`(`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`"Filters to send:"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`, filters);`})]}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`  }`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`}`})})]})})})})}),`
`,(0,n.jsxs)(t.p,{children:[`The emitted `,(0,n.jsx)(t.code,{children:`AggregationSelection`}),` is `,(0,n.jsx)(t.code,{children:`{ kind: "option", option }`}),` for a preset — the item's real filter
`,(0,n.jsx)(t.code,{children:`value`}),`, never its `,(0,n.jsx)(t.code,{children:`display`}),`, so a round-trip survives across days for presets computed relative to today —
or `,(0,n.jsx)(t.code,{children:`{ kind: "range", from, to }`}),` for a custom range.`]}),`
`,(0,n.jsx)(t.h3,{id:`disable-the-custom-range-entirely`,children:`Disable the custom range entirely`}),`
`,(0,n.jsx)(t.p,{children:`Some deployments only want the fixed presets — no "custom range" option at all.`}),`
`,(0,n.jsx)(n.Fragment,{children:(0,n.jsx)(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-light":`#24292e`,"--shiki-dark":`#e1e4e8`,"--shiki-light-bg":`#fff`,"--shiki-dark-bg":`#24292e`},tabIndex:`0`,title:`app.config.ts`,icon:`<svg viewBox="0 0 24 24"><path d="M1.125 0C.502 0 0 .502 0 1.125v21.75C0 23.498.502 24 1.125 24h21.75c.623 0 1.125-.502 1.125-1.125V1.125C24 .502 23.498 0 22.875 0zm17.363 9.75c.612 0 1.154.037 1.627.111a6.38 6.38 0 0 1 1.306.34v2.458a3.95 3.95 0 0 0-.643-.361 5.093 5.093 0 0 0-.717-.26 5.453 5.453 0 0 0-1.426-.2c-.3 0-.573.028-.819.086a2.1 2.1 0 0 0-.623.242c-.17.104-.3.229-.393.374a.888.888 0 0 0-.14.49c0 .196.053.373.156.529.104.156.252.304.443.444s.423.276.696.41c.273.135.582.274.926.416.47.197.892.407 1.266.628.374.222.695.473.963.753.268.279.472.598.614.957.142.359.214.776.214 1.253 0 .657-.125 1.21-.373 1.656a3.033 3.033 0 0 1-1.012 1.085 4.38 4.38 0 0 1-1.487.596c-.566.12-1.163.18-1.79.18a9.916 9.916 0 0 1-1.84-.164 5.544 5.544 0 0 1-1.512-.493v-2.63a5.033 5.033 0 0 0 3.237 1.2c.333 0 .624-.03.872-.09.249-.06.456-.144.623-.25.166-.108.29-.234.373-.38a1.023 1.023 0 0 0-.074-1.089 2.12 2.12 0 0 0-.537-.5 5.597 5.597 0 0 0-.807-.444 27.72 27.72 0 0 0-1.007-.436c-.918-.383-1.602-.852-2.053-1.405-.45-.553-.676-1.222-.676-2.005 0-.614.123-1.141.369-1.582.246-.441.58-.804 1.004-1.089a4.494 4.494 0 0 1 1.47-.629 7.536 7.536 0 0 1 1.77-.201zm-15.113.188h9.563v2.166H9.506v9.646H6.789v-9.646H3.375z" fill="currentColor" /></svg>`,children:(0,n.jsxs)(t.code,{children:[(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`import`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` { FILTER_DATE_ALLOW_CUSTOM_RANGE } `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`from`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:` "@sinequa/atomic-angular"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`;`})]}),`
`,(0,n.jsx)(t.span,{className:`line`}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:`providers`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`: [{ provide: `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#005CC5`,"--shiki-dark":`#79B8FF`},children:`FILTER_DATE_ALLOW_CUSTOM_RANGE`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`, useValue: `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#005CC5`,"--shiki-dark":`#79B8FF`},children:`false`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` }];`})]})]})})}),`
`,(0,n.jsx)(t.h2,{id:`options`,children:`Options`}),`
`,(0,n.jsx)(f,{type:{name:{type:`string | null`},column:{type:`string | null`},collapsible:{type:`boolean`,default:`false`},collapsed:{type:`boolean`,default:`false`},searchable:{type:`boolean | undefined`,description:`Accepted for parity with the base facet, but the date variant has no search-within-facet UI.`},showFiltersCount:{type:`boolean`,default:`false`},headless:{type:`boolean`,default:`false`,description:`Leaves out the header for a popover that holds this one facet. Clear all and Apply are not in the header whichever way the facet is shown: they sit in a bar at the top of the facet (there is no search field).`},syncUrl:{type:`boolean`,default:`true`},title:{type:`AggregationTitle`,default:`{ label: "Date", icon: "far fa-calendar-day" }`,description:`The facet header's label and icon.`},displayEmptyDistributionIntervals:{type:`boolean`,default:`false`,description:`Whether date buckets with a zero count still appear as pickable options.`}}}),`
`,(0,n.jsx)(t.h3,{id:`controlled-mode`,children:`Controlled mode`}),`
`,(0,n.jsx)(f,{type:{query:{type:`Query | undefined`},aggregation:{type:`Aggregation | undefined`},selection:{type:`AggregationSelection | undefined`,description:`{ kind: "option", option } for a preset, { kind: "range", from?, to? } for a custom range.`},emitOn:{type:`"selection" | "apply"`,default:`"selection"`,description:`selection emits live on every pick/confirm; apply defers everything to the Apply button.`}}}),`
`,(0,n.jsxs)(t.p,{children:[`Outputs: `,(0,n.jsx)(t.code,{children:`selectionChange`}),` and `,(0,n.jsx)(t.code,{children:`filtersChange`}),` as described above, plus `,(0,n.jsx)(t.code,{children:`aggregationOverridesChange`}),`
(`,(0,n.jsx)(t.code,{children:`Record<string, { mask?: string }> | undefined`}),`) for `,(0,n.jsx)(t.a,{href:`#masked-dates`,children:`masked dates`}),`.`]}),`
`,(0,n.jsx)(t.h2,{id:`set-up-the-calendar`,children:`Set up the calendar`}),`
`,(0,n.jsxs)(t.p,{children:[`The custom-range dialog renders its two-month calendar with `,(0,n.jsx)(t.a,{href:`https://vanilla-calendar.pro`,children:`vanilla-calendar-pro`}),`.
The calendar is internal to `,(0,n.jsx)(t.code,{children:`<aggregation-date>`}),` — there is no component to declare or provider to register —
but the application owns two pieces of setup.`]}),`
`,(0,n.jsx)(t.p,{children:(0,n.jsx)(t.strong,{children:`1. Install the peer dependency.`})}),`
`,(0,n.jsx)(n.Fragment,{children:(0,n.jsx)(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-light":`#24292e`,"--shiki-dark":`#e1e4e8`,"--shiki-light-bg":`#fff`,"--shiki-dark-bg":`#24292e`},tabIndex:`0`,title:`terminal`,icon:`<svg viewBox="0 0 24 24"><path d="m 4,4 a 1,1 0 0 0 -0.7070312,0.2929687 1,1 0 0 0 0,1.4140625 L 8.5859375,11 3.2929688,16.292969 a 1,1 0 0 0 0,1.414062 1,1 0 0 0 1.4140624,0 l 5.9999998,-6 a 1.0001,1.0001 0 0 0 0,-1.414062 L 4.7070312,4.2929687 A 1,1 0 0 0 4,4 Z m 8,14 a 1,1 0 0 0 -1,1 1,1 0 0 0 1,1 h 8 a 1,1 0 0 0 1,-1 1,1 0 0 0 -1,-1 z" fill="currentColor" /></svg>`,children:(0,n.jsx)(t.code,{children:(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:`npm`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:` install`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:` vanilla-calendar-pro`})]})})})}),`
`,(0,n.jsxs)(t.p,{children:[(0,n.jsx)(t.strong,{children:`2. Import the stylesheet once`}),`, from the application's global stylesheet (not from a component: at 26 kB
it would break the default `,(0,n.jsx)(t.code,{children:`anyComponentStyle`}),` budget).`]}),`
`,(0,n.jsx)(n.Fragment,{children:(0,n.jsx)(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-light":`#24292e`,"--shiki-dark":`#e1e4e8`,"--shiki-light-bg":`#fff`,"--shiki-dark-bg":`#24292e`},tabIndex:`0`,title:`styles.css`,icon:`<svg viewBox="0 0 24 24"><path d="M 6,1 C 4.354992,1 3,2.354992 3,4 v 16 c 0,1.645008 1.354992,3 3,3 h 12 c 1.645008,0 3,-1.354992 3,-3 V 8 7 A 1.0001,1.0001 0 0 0 20.707031,6.2929687 l -5,-5 A 1.0001,1.0001 0 0 0 15,1 h -1 z m 0,2 h 7 v 3 c 0,1.645008 1.354992,3 3,3 h 3 v 11 c 0,0.564129 -0.435871,1 -1,1 H 6 C 5.4358712,21 5,20.564129 5,20 V 4 C 5,3.4358712 5.4358712,3 6,3 Z M 15,3.4140625 18.585937,7 H 16 C 15.435871,7 15,6.5641288 15,6 Z" fill="currentColor" /></svg>`,children:(0,n.jsx)(t.code,{children:(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`@import`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:` "@sinequa/atomic-angular/styles/calendar.css"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`;`})]})})})}),`
`,(0,n.jsx)(t.p,{children:`It bundles vanilla-calendar-pro's layout and light theme with every color mapped onto galactik's semantic
tokens, so the calendar follows the light/dark theme with no extra rule. It is a single flat file with no
nested import: without a bundler that resolves package exports, link it instead.`}),`
`,(0,n.jsx)(n.Fragment,{children:(0,n.jsx)(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-light":`#24292e`,"--shiki-dark":`#e1e4e8`,"--shiki-light-bg":`#fff`,"--shiki-dark-bg":`#24292e`},tabIndex:`0`,title:`index.html`,icon:`<svg viewBox="0 0 24 24"><path d="M 6,1 C 4.354992,1 3,2.354992 3,4 v 16 c 0,1.645008 1.354992,3 3,3 h 12 c 1.645008,0 3,-1.354992 3,-3 V 8 7 A 1.0001,1.0001 0 0 0 20.707031,6.2929687 l -5,-5 A 1.0001,1.0001 0 0 0 15,1 h -1 z m 0,2 h 7 v 3 c 0,1.645008 1.354992,3 3,3 h 3 v 11 c 0,0.564129 -0.435871,1 -1,1 H 6 C 5.4358712,21 5,20.564129 5,20 V 4 C 5,3.4358712 5.4358712,3 6,3 Z M 15,3.4140625 18.585937,7 H 16 C 15.435871,7 15,6.5641288 15,6 Z" fill="currentColor" /></svg>`,children:(0,n.jsx)(t.code,{children:(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`<`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#22863A`,"--shiki-dark":`#85E89D`},children:`link`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:` rel`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`=`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`"stylesheet"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:` href`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`=`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`"node_modules/@sinequa/atomic-angular/styles/calendar.css"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` />`})]})})})}),`
`,(0,n.jsxs)(t.p,{children:[`Nothing else to configure: month and weekday names, and the first day of the week, come from the browser's
`,(0,n.jsx)(t.code,{children:`Intl`}),` API for the active Transloco language — no locale file to register.`]}),`
`,(0,n.jsx)(t.h3,{id:`customize-the-colors`,children:`Customize the colors`}),`
`,(0,n.jsxs)(t.p,{children:[`Every color of the calendar is a `,(0,n.jsx)(t.code,{children:`--vc-*`}),` custom property set on the `,(0,n.jsx)(t.code,{children:`date-range-calendar`}),` element. Override
the ones to change `,(0,n.jsx)(t.strong,{children:`after`}),` the `,(0,n.jsx)(t.code,{children:`@import`}),`, with the same selector, or scoped to one facet with a class on
`,(0,n.jsx)(t.code,{children:`<aggregation-date>`}),` since the calendar is mounted inside it (`,(0,n.jsx)(t.code,{children:`.my-facet date-range-calendar { … }`}),`). Pointing them at galactik tokens keeps the light/dark switch for free; a raw color applies to both themes.
The variables are those of `,(0,n.jsx)(t.a,{href:`https://vanilla-calendar.pro`,children:`vanilla-calendar-pro`}),`, which remains the reference for
what each one paints.`]}),`
`,(0,n.jsx)(n.Fragment,{children:(0,n.jsx)(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-light":`#24292e`,"--shiki-dark":`#e1e4e8`,"--shiki-light-bg":`#fff`,"--shiki-dark-bg":`#24292e`},tabIndex:`0`,title:`styles.css`,icon:`<svg viewBox="0 0 24 24"><path d="M 6,1 C 4.354992,1 3,2.354992 3,4 v 16 c 0,1.645008 1.354992,3 3,3 h 12 c 1.645008,0 3,-1.354992 3,-3 V 8 7 A 1.0001,1.0001 0 0 0 20.707031,6.2929687 l -5,-5 A 1.0001,1.0001 0 0 0 15,1 h -1 z m 0,2 h 7 v 3 c 0,1.645008 1.354992,3 3,3 h 3 v 11 c 0,0.564129 -0.435871,1 -1,1 H 6 C 5.4358712,21 5,20.564129 5,20 V 4 C 5,3.4358712 5.4358712,3 6,3 Z M 15,3.4140625 18.585937,7 H 16 C 15.435871,7 15,6.5641288 15,6 Z" fill="currentColor" /></svg>`,children:(0,n.jsxs)(t.code,{children:[(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`@import`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:` "@sinequa/atomic-angular/styles/calendar.css"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`;`})]}),`
`,(0,n.jsx)(t.span,{className:`line`}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#22863A`,"--shiki-dark":`#85E89D`},children:`date-range-calendar`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` {`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#E36209`,"--shiki-dark":`#FFAB70`},children:`  --vc-date-selected-bg`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`: `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#005CC5`,"--shiki-dark":`#79B8FF`},children:`var`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`(`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#E36209`,"--shiki-dark":`#FFAB70`},children:`--bg-accent-base`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`);`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#E36209`,"--shiki-dark":`#FFAB70`},children:`  --vc-date-range-middle-bg`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`: `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#005CC5`,"--shiki-dark":`#79B8FF`},children:`var`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`(`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#E36209`,"--shiki-dark":`#FFAB70`},children:`--bg-neutral-hovered`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`);`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#E36209`,"--shiki-dark":`#FFAB70`},children:`  --vc-date-range-middle-color`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`: `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#005CC5`,"--shiki-dark":`#79B8FF`},children:`var`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`(`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#E36209`,"--shiki-dark":`#FFAB70`},children:`--font-neutral-base`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`);`})]}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`}`})})]})})}),`
`,(0,n.jsxs)(t.table,{children:[(0,n.jsx)(t.thead,{children:(0,n.jsxs)(t.tr,{children:[(0,n.jsx)(t.th,{children:`Property`}),(0,n.jsx)(t.th,{children:`Paints`}),(0,n.jsx)(t.th,{children:`Default`})]})}),(0,n.jsxs)(t.tbody,{children:[(0,n.jsxs)(t.tr,{children:[(0,n.jsxs)(t.td,{children:[(0,n.jsx)(t.code,{children:`--vc-bg`}),` / `,(0,n.jsx)(t.code,{children:`--vc-color`})]}),(0,n.jsx)(t.td,{children:`calendar surface and text`}),(0,n.jsxs)(t.td,{children:[(0,n.jsx)(t.code,{children:`--bg-neutral-white`}),` / `,(0,n.jsx)(t.code,{children:`--font-neutral-base`})]})]}),(0,n.jsxs)(t.tr,{children:[(0,n.jsxs)(t.td,{children:[(0,n.jsx)(t.code,{children:`--vc-date-selected-bg`}),` / `,(0,n.jsx)(t.code,{children:`--vc-date-selected-color`})]}),(0,n.jsx)(t.td,{children:`both ends of the range`}),(0,n.jsxs)(t.td,{children:[(0,n.jsx)(t.code,{children:`--bg-primary-base`}),` / `,(0,n.jsx)(t.code,{children:`--font-neutral-white`})]})]}),(0,n.jsxs)(t.tr,{children:[(0,n.jsxs)(t.td,{children:[(0,n.jsx)(t.code,{children:`--vc-date-range-middle-bg`}),` / `,(0,n.jsx)(t.code,{children:`--vc-date-range-middle-color`})]}),(0,n.jsx)(t.td,{children:`days between the ends`}),(0,n.jsxs)(t.td,{children:[(0,n.jsx)(t.code,{children:`--bg-primary-lighter`}),` / `,(0,n.jsx)(t.code,{children:`--font-primary-base`})]})]}),(0,n.jsxs)(t.tr,{children:[(0,n.jsxs)(t.td,{children:[(0,n.jsx)(t.code,{children:`--vc-date-hover-bg`}),` / `,(0,n.jsx)(t.code,{children:`--vc-date-hover-edge-bg`})]}),(0,n.jsx)(t.td,{children:`preview while picking the second end`}),(0,n.jsxs)(t.td,{children:[(0,n.jsx)(t.code,{children:`--bg-primary-lighter`}),` / `,(0,n.jsx)(t.code,{children:`--bg-primary-light`})]})]}),(0,n.jsxs)(t.tr,{children:[(0,n.jsxs)(t.td,{children:[(0,n.jsx)(t.code,{children:`--vc-date-today-bg`}),` / `,(0,n.jsx)(t.code,{children:`--vc-date-today-color`})]}),(0,n.jsx)(t.td,{children:`today`}),(0,n.jsxs)(t.td,{children:[(0,n.jsx)(t.code,{children:`--bg-primary-lighter`}),` / `,(0,n.jsx)(t.code,{children:`--font-primary-base`})]})]}),(0,n.jsxs)(t.tr,{children:[(0,n.jsx)(t.td,{children:(0,n.jsx)(t.code,{children:`--vc-date-disabled-color`})}),(0,n.jsx)(t.td,{children:`disabled days`}),(0,n.jsx)(t.td,{children:(0,n.jsx)(t.code,{children:`--font-neutral-disabled`})})]}),(0,n.jsxs)(t.tr,{children:[(0,n.jsx)(t.td,{children:(0,n.jsx)(t.code,{children:`--vc-focus-outline-color`})}),(0,n.jsx)(t.td,{children:`keyboard focus ring`}),(0,n.jsx)(t.td,{children:(0,n.jsx)(t.code,{children:`--stroke-focus`})})]})]})]}),`
`,(0,n.jsxs)(t.p,{children:[`The full list (month/year grids, days outside the month…) is in the generated stylesheet, under the
`,(0,n.jsx)(t.code,{children:`date-range-calendar`}),` rule at its end. Layout — sizes, spacing, radii — comes from vanilla-calendar-pro and is
best left alone; the dialog sizes itself to the two months.`]}),`
`,(0,n.jsx)(t.h2,{id:`pitfalls`,children:`Pitfalls`}),`
`,(0,n.jsxs)(i,{children:[(0,n.jsxs)(r,{title:`The custom range calendar shows up unstyled, or with cyan and red days`,children:[(0,n.jsxs)(t.p,{children:[`Unstyled — a bare grid of buttons with no layout: `,(0,n.jsx)(t.code,{children:`@sinequa/atomic-angular/styles/calendar.css`}),` is not
imported. Add it to the global stylesheet (`,(0,n.jsx)(t.a,{href:`#set-up-the-calendar`,children:`Set up the calendar`}),`).`]}),(0,n.jsxs)(t.p,{children:[`Laid out but in vanilla-calendar-pro's own colors (cyan selection, red weekends): the application imports one of
the library's stylesheets (`,(0,n.jsx)(t.code,{children:`vanilla-calendar-pro/styles/index.css`}),` or a theme) on top of — or instead of — ours.
Remove it: ours already contains the layout, and its colors come from the galactik tokens.`]})]}),(0,n.jsx)(r,{title:`The popover closes as soon as the custom-range calendar opens`,children:(0,n.jsxs)(t.p,{children:[(0,n.jsx)(t.code,{children:`showModal()`}),` closes any native auto popover that is not an ancestor of the dialog, so a calendar mounted
outside the popover took it down with it. `,(0,n.jsx)(t.code,{children:`<aggregation-date>`}),` mounts the dialog inside itself, which keeps it
a descendant of whatever popover hosts the facet. If it still happens, the facet is probably not rendered in
the popover you think it is: check that the facet element really is inside the `,(0,n.jsx)(t.code,{children:`[popover]`}),` element in the DOM.`]})}),(0,n.jsx)(r,{title:`hideWhenEmpty has no effect on a date facet`,children:(0,n.jsxs)(t.p,{children:[`Expected, and not a missing feature — `,(0,n.jsx)(t.code,{children:`<aggregation-date>`}),` has no `,(0,n.jsx)(t.code,{children:`hideWhenEmpty`}),` input at all. A date facet
has no "resolved but empty" state to gate behind one: its custom range stays usable with zero buckets, so it
is either missing (always hidden) or present (always visible). See
`,(0,n.jsx)(t.a,{href:`/atomic-angular/filters/aggregation#missing-vs-empty`,children:`Aggregation's missing-vs-empty rules`}),`.`]})}),(0,n.jsx)(r,{title:`A controlled date facet keeps re-emitting, or seeding from selectionChange loops`,children:(0,n.jsxs)(t.p,{children:[`Feeding `,(0,n.jsx)(t.code,{children:`selectionChange`}),`'s payload straight back into `,(0,n.jsx)(t.code,{children:`[selection]`}),` is safe: seeding the form from the
`,(0,n.jsx)(t.code,{children:`[selection]`}),` input is guarded internally against re-triggering a live emission. If you see a loop, check that
`,(0,n.jsx)(t.code,{children:`selection`}),` is a `,(0,n.jsx)(t.strong,{children:`stable value`}),` between renders (built in a `,(0,n.jsx)(t.code,{children:`computed()`}),`/signal, not an inline object
literal) — the same rule as `,(0,n.jsx)(t.code,{children:`<Aggregation>`}),`'s own `,(0,n.jsx)(t.code,{children:`[aggregation]`}),` input, see
`,(0,n.jsx)(t.a,{href:`/atomic-angular/filters/aggregation#a-controlled-instance-keeps-reseeding-or-the-template-fails-to-compile`,children:`its pitfall`}),`.`]})}),(0,n.jsx)(r,{title:`Toggling the "custom range" radio does nothing, in controlled mode`,children:(0,n.jsxs)(t.p,{children:[`Intentional. Picking `,(0,n.jsx)(t.code,{children:`"custom-range"`}),` only opens the dialog — nothing is emitted (or applied) until a real
date is actually confirmed in it. A stale range left over from a previous open is never surfaced by merely
re-selecting the radio.`]})}),(0,n.jsx)(r,{title:`A preset's applied filter doesn't match after the app has been open a few days`,children:(0,n.jsxs)(t.p,{children:[`Not a bug — this is why presets round-trip on the item's `,(0,n.jsx)(t.code,{children:`value`}),`, not on a resolved date. `,(0,n.jsx)(t.code,{children:`"This week"`}),`'s
`,(0,n.jsx)(t.code,{children:`value`}),` stays a stable identifier; only its resolved bounds change day to day. A controlled `,(0,n.jsx)(t.code,{children:`[selection]`}),` of
`,(0,n.jsx)(t.code,{children:`{ kind: "option", option: item.value }`}),` re-selects correctly regardless of when it round-trips. If you
compare resolved dates yourself instead of the option/item value, expect drift.`]})})]}),`
`,(0,n.jsx)(t.h2,{id:`whats-next`,children:`What's next`}),`
`,(0,n.jsxs)(s,{children:[(0,n.jsx)(o,{title:`Aggregation`,href:`/atomic-angular/filters/aggregation`,children:(0,n.jsx)(t.p,{children:`The shared missing/empty rules, controlled mode, and the list/tree variants.`})}),(0,n.jsx)(o,{title:`Filters bar`,href:`/atomic-angular/filters/filters-bar`,children:(0,n.jsx)(t.p,{children:`Where a date facet like this one is typically opened from — one popover per filter.`})})]})]})}function c(e={}){let{wrapper:t}=e.components||{};return t?(0,n.jsx)(t,{...e,children:(0,n.jsx)(s,{...e})}):s(e)}function l(e,t){throw Error(`Expected `+(t?`component`:`object`)+" `"+e+"` to be defined: you likely forgot to import, pass, or provide it.")}export{i as _markdown,c as default,r as frontmatter,a as structuredData,o as toc};