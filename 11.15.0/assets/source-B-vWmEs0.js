import{r as e}from"./rolldown-runtime-XKyaHtl9.js";import{t}from"./jsx-runtime-LKYXHABd.js";var n=e(t()),r={title:`Aside filters`,description:`A collapsible accordion of facets for a sidebar or drawer, with keyboard navigation jumping directly between facet headers.`,icon:`PanelLeft`},i=`

\`<aside-filters>\` stacks several [Aggregation](/atomic-angular/filters/aggregation) facets as a native \`<details>\`/\`<summary>\`
accordion — the sidebar counterpart of [Filters bar](/atomic-angular/filters/filters-bar), for a layout where facets sit in a
persistent column or drawer rather than a row of buttons.

## Minimal example [#minimal-example]

<CodeSample id="aside-filters-basic" title="A collapsible facet sidebar">
  <Lang value="angular">
    \`\`\`ts title="sample.component.ts"
    import { Component } from "@angular/core";
    import { AsideFiltersComponent } from "@sinequa/atomic-angular";

    @Component({
      selector: "sample-component",
      imports: [AsideFiltersComponent],
      template: \` <aside-filters class="w-64" /> \`,
    })
    export class SampleComponent {}
    \`\`\`
  </Lang>
</CodeSample>

By default this renders every \`"left"\`/\`"both"\` aggregation from the app's JSON configuration (excluding
admin-\`hidden\` ones), each collapsed, one open at a time (\`exclusive\`, the native \`<details name>\` behaviour).

## How it works [#how-it-works]

<Mermaid
  svg="<svg xmlns=&#x22;http://www.w3.org/2000/svg&#x22; viewBox=&#x22;0 0 513.5905 617.0999999999999&#x22; width=&#x22;513.5905&#x22; height=&#x22;617.0999999999999&#x22; style=&#x22;--bg:var(--color-fd-card);--fg:var(--color-fd-foreground);--line:var(--color-fd-muted-foreground);--accent:var(--color-fd-primary);--muted:var(--color-fd-muted-foreground);--surface:var(--color-fd-secondary);--border:color-mix(in oklab, var(--color-fd-muted-foreground) 70%, var(--color-fd-border))&#x22;>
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
<polyline class=&#x22;edge&#x22; data-from=&#x22;N&#x22; data-to=&#x22;A&#x22; data-style=&#x22;solid&#x22; data-arrow-start=&#x22;false&#x22; data-arrow-end=&#x22;true&#x22; data-label=&#x22;no&#x22; points=&#x22;233.33024999999998,44.900000000000006 233.33024999999998,80.9 188.04716666666664,80.9 188.04716666666664,161.2&#x22; fill=&#x22;none&#x22; stroke=&#x22;var(--_line)&#x22; stroke-width=&#x22;1&#x22; marker-end=&#x22;url(#arrowhead)&#x22; />
<polyline class=&#x22;edge&#x22; data-from=&#x22;N&#x22; data-to=&#x22;C&#x22; data-style=&#x22;solid&#x22; data-arrow-start=&#x22;false&#x22; data-arrow-end=&#x22;true&#x22; data-label=&#x22;yes, aggregations is ignored&#x22; points=&#x22;318.20258333333334,44.900000000000006 318.20258333333334,201.8 410.71466666666663,201.8 410.71466666666663,314.40000000000003&#x22; fill=&#x22;none&#x22; stroke=&#x22;var(--_line)&#x22; stroke-width=&#x22;1&#x22; marker-end=&#x22;url(#arrowhead)&#x22; />
<polyline class=&#x22;edge&#x22; data-from=&#x22;A&#x22; data-to=&#x22;B&#x22; data-style=&#x22;solid&#x22; data-arrow-start=&#x22;false&#x22; data-arrow-end=&#x22;true&#x22; data-label=&#x22;non-empty&#x22; points=&#x22;162.90099999999998,198.10000000000002 162.90099999999998,319 115.67199999999997,319 115.67199999999998,399.3&#x22; fill=&#x22;none&#x22; stroke=&#x22;var(--_line)&#x22; stroke-width=&#x22;1&#x22; marker-end=&#x22;url(#arrowhead)&#x22; />
<polyline class=&#x22;edge&#x22; data-from=&#x22;A&#x22; data-to=&#x22;C&#x22; data-style=&#x22;solid&#x22; data-arrow-start=&#x22;false&#x22; data-arrow-end=&#x22;true&#x22; data-label=&#x22;empty (default)&#x22; points=&#x22;213.19333333333333,198.10000000000002 213.19333333333333,234.10000000000002 292.0208333333333,234.10000000000002 292.0208333333333,302.40000000000003 323.6193333333333,302.40000000000003 323.6193333333333,314.40000000000003&#x22; fill=&#x22;none&#x22; stroke=&#x22;var(--_line)&#x22; stroke-width=&#x22;1&#x22; marker-end=&#x22;url(#arrowhead)&#x22; />
<polyline class=&#x22;edge&#x22; data-from=&#x22;C&#x22; data-to=&#x22;D&#x22; data-style=&#x22;solid&#x22; data-arrow-start=&#x22;false&#x22; data-arrow-end=&#x22;true&#x22; points=&#x22;367.167,351.3 367.167,399.3&#x22; fill=&#x22;none&#x22; stroke=&#x22;var(--_line)&#x22; stroke-width=&#x22;1&#x22; marker-end=&#x22;url(#arrowhead)&#x22; />
<polyline class=&#x22;edge&#x22; data-from=&#x22;D&#x22; data-to=&#x22;F&#x22; data-style=&#x22;solid&#x22; data-arrow-start=&#x22;false&#x22; data-arrow-end=&#x22;true&#x22; points=&#x22;367.167,436.2 367.167,484.2&#x22; fill=&#x22;none&#x22; stroke=&#x22;var(--_line)&#x22; stroke-width=&#x22;1&#x22; marker-end=&#x22;url(#arrowhead)&#x22; />
<polyline class=&#x22;edge&#x22; data-from=&#x22;F&#x22; data-to=&#x22;E&#x22; data-style=&#x22;solid&#x22; data-arrow-start=&#x22;false&#x22; data-arrow-end=&#x22;true&#x22; points=&#x22;367.167,521.1 367.167,545.0999999999999 241.41949999999997,545.0999999999999 241.41949999999997,569.0999999999999&#x22; fill=&#x22;none&#x22; stroke=&#x22;var(--_line)&#x22; stroke-width=&#x22;1&#x22; marker-end=&#x22;url(#arrowhead)&#x22; />
<polyline class=&#x22;edge&#x22; data-from=&#x22;B&#x22; data-to=&#x22;E&#x22; data-style=&#x22;solid&#x22; data-arrow-start=&#x22;false&#x22; data-arrow-end=&#x22;true&#x22; points=&#x22;115.67199999999998,436.20000000000005 115.67199999999998,545.0999999999999 241.41949999999997,545.0999999999999 241.41949999999997,569.0999999999999&#x22; fill=&#x22;none&#x22; stroke=&#x22;var(--_line)&#x22; stroke-width=&#x22;1&#x22; marker-end=&#x22;url(#arrowhead)&#x22; />
<g class=&#x22;edge-label&#x22; data-from=&#x22;N&#x22; data-to=&#x22;A&#x22; data-label=&#x22;no&#x22;>
  <rect x=&#x22;173.04716666666667&#x22; y=&#x22;87.9&#x22; width=&#x22;29.53&#x22; height=&#x22;30.3&#x22; rx=&#x22;2&#x22; ry=&#x22;2&#x22; fill=&#x22;var(--bg)&#x22; stroke=&#x22;var(--_inner-stroke)&#x22; stroke-width=&#x22;1&#x22; />
  <text x=&#x22;187.81216666666666&#x22; y=&#x22;103.05000000000001&#x22; text-anchor=&#x22;middle&#x22; font-size=&#x22;11&#x22; font-weight=&#x22;400&#x22; fill=&#x22;var(--_text-sec)&#x22; dy=&#x22;3.8499999999999996&#x22;>no</text>
</g>
<g class=&#x22;edge-label&#x22; data-from=&#x22;N&#x22; data-to=&#x22;C&#x22; data-label=&#x22;yes, aggregations is ignored&#x22;>
  <rect x=&#x22;334.71466666666663&#x22; y=&#x22;208.8&#x22; width=&#x22;151.3&#x22; height=&#x22;30.3&#x22; rx=&#x22;2&#x22; ry=&#x22;2&#x22; fill=&#x22;var(--bg)&#x22; stroke=&#x22;var(--_inner-stroke)&#x22; stroke-width=&#x22;1&#x22; />
  <text x=&#x22;410.3646666666666&#x22; y=&#x22;223.95000000000002&#x22; text-anchor=&#x22;middle&#x22; font-size=&#x22;11&#x22; font-weight=&#x22;400&#x22; fill=&#x22;var(--_text-sec)&#x22; dy=&#x22;3.8499999999999996&#x22;>yes, aggregations is ignored</text>
</g>
<g class=&#x22;edge-label&#x22; data-from=&#x22;A&#x22; data-to=&#x22;B&#x22; data-label=&#x22;non-empty&#x22;>
  <rect x=&#x22;82.67199999999997&#x22; y=&#x22;326&#x22; width=&#x22;65.76400000000001&#x22; height=&#x22;30.3&#x22; rx=&#x22;2&#x22; ry=&#x22;2&#x22; fill=&#x22;var(--bg)&#x22; stroke=&#x22;var(--_inner-stroke)&#x22; stroke-width=&#x22;1&#x22; />
  <text x=&#x22;115.55399999999997&#x22; y=&#x22;341.15&#x22; text-anchor=&#x22;middle&#x22; font-size=&#x22;11&#x22; font-weight=&#x22;400&#x22; fill=&#x22;var(--_text-sec)&#x22; dy=&#x22;3.8499999999999996&#x22;>non-empty</text>
</g>
<g class=&#x22;edge-label&#x22; data-from=&#x22;A&#x22; data-to=&#x22;C&#x22; data-label=&#x22;empty (default)&#x22;>
  <rect x=&#x22;250.02083333333334&#x22; y=&#x22;241.1&#x22; width=&#x22;83.58400000000002&#x22; height=&#x22;30.3&#x22; rx=&#x22;2&#x22; ry=&#x22;2&#x22; fill=&#x22;var(--bg)&#x22; stroke=&#x22;var(--_inner-stroke)&#x22; stroke-width=&#x22;1&#x22; />
  <text x=&#x22;291.81283333333334&#x22; y=&#x22;256.25&#x22; text-anchor=&#x22;middle&#x22; font-size=&#x22;11&#x22; font-weight=&#x22;400&#x22; fill=&#x22;var(--_text-sec)&#x22; dy=&#x22;3.8499999999999996&#x22;>empty (default)</text>
</g>
<g class=&#x22;node&#x22; data-id=&#x22;N&#x22; data-label=&#x22;includeFilters or excludeFilters set?&#x22; data-shape=&#x22;rectangle&#x22;>
  <rect x=&#x22;148.45791666666668&#x22; y=&#x22;8&#x22; width=&#x22;254.61699999999996&#x22; height=&#x22;36.900000000000006&#x22; rx=&#x22;0&#x22; ry=&#x22;0&#x22; fill=&#x22;var(--_node-fill)&#x22; stroke=&#x22;var(--_node-stroke)&#x22; stroke-width=&#x22;0.75&#x22; />
  <text x=&#x22;275.76641666666666&#x22; y=&#x22;26.450000000000003&#x22; text-anchor=&#x22;middle&#x22; font-size=&#x22;13&#x22; font-weight=&#x22;500&#x22; fill=&#x22;var(--_text)&#x22; dy=&#x22;4.55&#x22;>includeFilters or excludeFilters set?</text>
</g>
<g class=&#x22;node&#x22; data-id=&#x22;A&#x22; data-label=&#x22;aggregations input&#x22; data-shape=&#x22;rectangle&#x22;>
  <rect x=&#x22;112.60866666666664&#x22; y=&#x22;161.2&#x22; width=&#x22;150.877&#x22; height=&#x22;36.900000000000006&#x22; rx=&#x22;0&#x22; ry=&#x22;0&#x22; fill=&#x22;var(--_node-fill)&#x22; stroke=&#x22;var(--_node-stroke)&#x22; stroke-width=&#x22;0.75&#x22; />
  <text x=&#x22;188.04716666666664&#x22; y=&#x22;179.64999999999998&#x22; text-anchor=&#x22;middle&#x22; font-size=&#x22;13&#x22; font-weight=&#x22;500&#x22; fill=&#x22;var(--_text)&#x22; dy=&#x22;4.55&#x22;>aggregations input</text>
</g>
<g class=&#x22;node&#x22; data-id=&#x22;C&#x22; data-label=&#x22;AppStore.filters() with position left/both&#x22; data-shape=&#x22;rectangle&#x22;>
  <rect x=&#x22;236.524&#x22; y=&#x22;314.40000000000003&#x22; width=&#x22;261.28599999999994&#x22; height=&#x22;36.900000000000006&#x22; rx=&#x22;0&#x22; ry=&#x22;0&#x22; fill=&#x22;var(--_node-fill)&#x22; stroke=&#x22;var(--_node-stroke)&#x22; stroke-width=&#x22;0.75&#x22; />
  <text x=&#x22;367.167&#x22; y=&#x22;332.85&#x22; text-anchor=&#x22;middle&#x22; font-size=&#x22;13&#x22; font-weight=&#x22;500&#x22; fill=&#x22;var(--_text)&#x22; dy=&#x22;4.55&#x22;>AppStore.filters() with position left/both</text>
</g>
<g class=&#x22;node&#x22; data-id=&#x22;B&#x22; data-label=&#x22;render exactly these, in order&#x22; data-shape=&#x22;rectangle&#x22;>
  <rect x=&#x22;8&#x22; y=&#x22;399.3&#x22; width=&#x22;215.34399999999997&#x22; height=&#x22;36.900000000000006&#x22; rx=&#x22;0&#x22; ry=&#x22;0&#x22; fill=&#x22;var(--_node-fill)&#x22; stroke=&#x22;var(--_node-stroke)&#x22; stroke-width=&#x22;0.75&#x22; />
  <text x=&#x22;115.67199999999998&#x22; y=&#x22;417.75&#x22; text-anchor=&#x22;middle&#x22; font-size=&#x22;13&#x22; font-weight=&#x22;500&#x22; fill=&#x22;var(--_text)&#x22; dy=&#x22;4.55&#x22;>render exactly these, in order</text>
</g>
<g class=&#x22;node&#x22; data-id=&#x22;D&#x22; data-label=&#x22;rejectHidden — admin hidden rule&#x22; data-shape=&#x22;rectangle&#x22;>
  <rect x=&#x22;251.344&#x22; y=&#x22;399.3&#x22; width=&#x22;231.646&#x22; height=&#x22;36.900000000000006&#x22; rx=&#x22;0&#x22; ry=&#x22;0&#x22; fill=&#x22;var(--_node-fill)&#x22; stroke=&#x22;var(--_node-stroke)&#x22; stroke-width=&#x22;0.75&#x22; />
  <text x=&#x22;367.167&#x22; y=&#x22;417.75&#x22; text-anchor=&#x22;middle&#x22; font-size=&#x22;13&#x22; font-weight=&#x22;500&#x22; fill=&#x22;var(--_text)&#x22; dy=&#x22;4.55&#x22;>rejectHidden — admin hidden rule</text>
</g>
<g class=&#x22;node&#x22; data-id=&#x22;F&#x22; data-label=&#x22;drop excludeFilters, keep includeFilters&#x22; data-shape=&#x22;rectangle&#x22;>
  <rect x=&#x22;228.74349999999998&#x22; y=&#x22;484.2&#x22; width=&#x22;276.847&#x22; height=&#x22;36.900000000000006&#x22; rx=&#x22;0&#x22; ry=&#x22;0&#x22; fill=&#x22;var(--_node-fill)&#x22; stroke=&#x22;var(--_node-stroke)&#x22; stroke-width=&#x22;0.75&#x22; />
  <text x=&#x22;367.167&#x22; y=&#x22;502.65&#x22; text-anchor=&#x22;middle&#x22; font-size=&#x22;13&#x22; font-weight=&#x22;500&#x22; fill=&#x22;var(--_text)&#x22; dy=&#x22;4.55&#x22;>drop excludeFilters, keep includeFilters</text>
</g>
<g class=&#x22;node&#x22; data-id=&#x22;E&#x22; data-label=&#x22;one Aggregation per entry&#x22; data-shape=&#x22;rectangle&#x22;>
  <rect x=&#x22;143.75099999999998&#x22; y=&#x22;569.0999999999999&#x22; width=&#x22;195.337&#x22; height=&#x22;36.900000000000006&#x22; rx=&#x22;0&#x22; ry=&#x22;0&#x22; fill=&#x22;var(--_node-fill)&#x22; stroke=&#x22;var(--_node-stroke)&#x22; stroke-width=&#x22;0.75&#x22; />
  <text x=&#x22;241.41949999999997&#x22; y=&#x22;587.55&#x22; text-anchor=&#x22;middle&#x22; font-size=&#x22;13&#x22; font-weight=&#x22;500&#x22; fill=&#x22;var(--_text)&#x22; dy=&#x22;4.55&#x22;>one Aggregation per entry</text>
</g>
</svg>"
  chart="flowchart TD
    N[&#x22;includeFilters or excludeFilters set?&#x22;] -->|&#x22;no&#x22;| A[&#x22;aggregations input&#x22;]
    N -->|&#x22;yes, aggregations is ignored&#x22;| C[&#x22;AppStore.filters() with position left/both&#x22;]
    A -->|&#x22;non-empty&#x22;| B[&#x22;render exactly these, in order&#x22;]
    A -->|&#x22;empty (default)&#x22;| C
    C --> D[&#x22;rejectHidden — admin hidden rule&#x22;]
    D --> F[&#x22;drop excludeFilters, keep includeFilters&#x22;]
    F --> E[&#x22;one Aggregation per entry&#x22;]
    B --> E"
/>

Passing an explicit \`aggregations\` list **bypasses** the JSON \`position\`/\`hidden\` configuration entirely — the
listed aggregations render as-is, in the given order, provided they exist in the store. Resolution tries each
entry as a \`name\` first (the canonical identifier), then falls back to a \`column\` match.

\`includeFilters\` and \`excludeFilters\` are the other way to choose facets: they **narrow the JSON-driven list** by facet \`name\`
(\`excludeFilters\` wins when a name is in both). As soon as one of them is set, \`aggregations\` is **ignored** — use one
mechanism or the other, they do not combine. Since they start from the JSON list, they can only restrict it: a facet whose
\`position\` is not \`left\`/\`both\`, or that the administrator hid, stays out whatever \`includeFilters\` says. Reach for
\`aggregations\` to render a precise list (bypassing those rules), and for \`includeFilters\` / \`excludeFilters\` to trim the
configured one.

Each facet is a native \`<details>\`/\`<summary>\`. The \`<summary>\` row is **not** a keyboard stop (\`tabindex="-1"\`):
\`Tab\` goes straight to the chevron button that collapses the facet, then on to the facet's content. The chevron button is
the keyboard way to collapse a facet, and it exposes \`aria-expanded\`; clicking the row with a pointer still toggles it.

A searchable facet does not show its search field until asked: a magnifier button in the header, next to the chevron, opens it
with a short slide and puts the focus in it, and closes it again — which also clears what was typed, so no filter stays on that
you cannot see. \`Escape\` in the field does the same. The field is folded and \`inert\` in the meantime, out of the tab order and
of the accessibility tree. In a popover that holds one facet (no header), the magnifier is in the bar below instead.

Under the search field of an open facet (at the top of a date facet, which has none) a bar holds a **Clear all** button and,
while a choice is pending, **Apply**: the same bar as in the popover of a filter button, whichever way the facet is shown.
A list or tree facet adds a **Select all** row, with its checkbox, right above the items. They are not in the header.

## Recipes [#recipes]

### An explicit, developer-chosen facet list [#an-explicit-developer-chosen-facet-list]

<CodeSample id="aside-filters-explicit" title="Bypass the JSON configuration">
  <Lang value="angular">
    \`\`\`ts title="sample.component.ts"
    import { Component } from "@angular/core";
    import { AsideFiltersComponent } from "@sinequa/atomic-angular";

    @Component({
      selector: "sample-component",
      imports: [AsideFiltersComponent],
      template: \` <aside-filters [aggregations]="['Authors', 'Sources', 'Geo']" class="w-64" /> \`,
    })
    export class SampleComponent {}
    \`\`\`
  </Lang>
</CodeSample>

### Independent sections, expanded by default [#independent-sections-expanded-by-default]

<CodeSample id="aside-filters-independent" title="Every section open, none exclusive">
  <Lang value="angular">
    \`\`\`ts title="sample.component.ts"
    import { Component } from "@angular/core";
    import { AsideFiltersComponent } from "@sinequa/atomic-angular";

    @Component({
      selector: "sample-component",
      imports: [AsideFiltersComponent],
      template: \` <aside-filters [exclusive]="false" [collapsed]="false" class="w-64" /> \`,
    })
    export class SampleComponent {}
    \`\`\`
  </Lang>
</CodeSample>

## Options [#options]

<TypeTable
  type="{
  aggregations: {
    type: &#x22;string[]&#x22;,
    default: &#x22;[]&#x22;,
    description: &#x22;Explicit name/column list, bypassing the JSON position/hidden rules. Resolution tries name first, then column. Ignored when includeFilters or excludeFilters is set.&#x22;,
  },
  includeFilters: {
    type: &#x22;string[]&#x22;,
    default: &#x22;[]&#x22;,
    description: &#x22;Names of the aggregations to keep, the others are not rendered. Empty keeps them all. Narrows the JSON-driven list (position left or both, authorized, not hidden): it can only restrict, never add a facet the configuration does not show. Matches the facet name. When set, aggregations is ignored.&#x22;,
  },
  excludeFilters: {
    type: &#x22;string[]&#x22;,
    default: &#x22;[]&#x22;,
    description: &#x22;Names of the aggregations to hide. Wins over includeFilters when a name is in both. When set, aggregations is ignored.&#x22;,
  },
  exclusive: {
    type: &#x22;boolean&#x22;,
    default: &#x22;true&#x22;,
    description: &#x22;true: shared native <details name>, one section open at a time. false: each section expands independently.&#x22;,
  },
  collapsible: { type: &#x22;boolean&#x22;, default: &#x22;true&#x22;, description: &#x22;Relayed to every <Aggregation [collapsible]>.&#x22; },
  collapsed: { type: &#x22;boolean&#x22;, default: &#x22;true&#x22;, description: &#x22;Relayed to every <Aggregation [collapsed]>.&#x22; },
  hideWhenEmpty: {
    type: &#x22;boolean&#x22;,
    default: &#x22;false&#x22;,
    description: &#x22;Relayed to every <Aggregation [hideWhenEmpty]>. A missing aggregation still always hides regardless.&#x22;,
  },
}"
/>

## Pitfalls [#pitfalls]

<Accordions>
  <Accordion title="Setting collapsible=false still lets sections toggle">
    Check the input is bound with brackets (\`[collapsible]="false"\`), not passed as a bare attribute
    (\`collapsible\`) — a bare attribute is always truthy. The same applies to \`collapsed\`, \`exclusive\` and
    \`hideWhenEmpty\`, all \`booleanAttribute\`-transformed inputs.
  </Accordion>

  <Accordion title="An aggregation listed in [aggregations] never shows up">
    \`[aggregations]\` resolves each entry against the \`AggregationsStore\` **first by name, then by column** —
    it does not create an aggregation from nothing. If the store has no entry matching either, that name is
    silently dropped from the rendered list, not shown as an error. Confirm the aggregation is actually present in
    the current query's result — \`[aggregations]\` filters an existing list, it does not fetch one.
  </Accordion>

  <Accordion title="Tab skips the facet's header row and the arrow keys don't jump between facets">
    By design. The \`<summary>\` row has \`tabindex="-1"\`, so it never takes the keyboard focus, and facet headers
    are not wired into a grid: the arrow keys belong to the facet's own content (a listbox, a tree, a radio
    group). Reach the chevron with \`Tab\` and collapse the facet with it — a facet that is
    not \`collapsible\` has no chevron because there is nothing to toggle.
  </Accordion>
</Accordions>

## What's next [#whats-next]

<Cards>
  <Card title="Filters bar" href="/atomic-angular/filters/filters-bar">
    The toolbar counterpart of this sidebar accordion.
  </Card>

  <Card title="More" href="/atomic-angular/filters/more">
    The same stacked-facet accordion, shown from an overflow popover instead of a persistent sidebar.
  </Card>
</Cards>
`,a={contents:[{heading:void 0,content:"`<aside-filters>` stacks several Aggregation facets as a native `<details>`/`<summary>`\naccordion — the sidebar counterpart of Filters bar, for a layout where facets sit in a\npersistent column or drawer rather than a row of buttons."},{heading:`minimal-example`,content:'By default this renders every `"left"`/`"both"` aggregation from the app\'s JSON configuration (excluding\nadmin-`hidden` ones), each collapsed, one open at a time (`exclusive`, the native `<details name>` behaviour).'},{heading:`how-it-works`,content:"Passing an explicit `aggregations` list **bypasses** the JSON `position`/`hidden` configuration entirely — the\nlisted aggregations render as-is, in the given order, provided they exist in the store. Resolution tries each\nentry as a `name` first (the canonical identifier), then falls back to a `column` match."},{heading:`how-it-works`,content:"`includeFilters` and `excludeFilters` are the other way to choose facets: they **narrow the JSON-driven list** by facet `name`\n(`excludeFilters` wins when a name is in both). As soon as one of them is set, `aggregations` is **ignored** — use one\nmechanism or the other, they do not combine. Since they start from the JSON list, they can only restrict it: a facet whose\n`position` is not `left`/`both`, or that the administrator hid, stays out whatever `includeFilters` says. Reach for\n`aggregations` to render a precise list (bypassing those rules), and for `includeFilters` / `excludeFilters` to trim the\nconfigured one."},{heading:`how-it-works`,content:'Each facet is a native `<details>`/`<summary>`. The `<summary>` row is **not** a keyboard stop (`tabindex="-1"`):\n`Tab` goes straight to the chevron button that collapses the facet, then on to the facet\'s content. The chevron button is\nthe keyboard way to collapse a facet, and it exposes `aria-expanded`; clicking the row with a pointer still toggles it.'},{heading:`how-it-works`,content:"A searchable facet does not show its search field until asked: a magnifier button in the header, next to the chevron, opens it\nwith a short slide and puts the focus in it, and closes it again — which also clears what was typed, so no filter stays on that\nyou cannot see. `Escape` in the field does the same. The field is folded and `inert` in the meantime, out of the tab order and\nof the accessibility tree. In a popover that holds one facet (no header), the magnifier is in the bar below instead."},{heading:`how-it-works`,content:`Under the search field of an open facet (at the top of a date facet, which has none) a bar holds a **Clear all** button and,
while a choice is pending, **Apply**: the same bar as in the popover of a filter button, whichever way the facet is shown.
A list or tree facet adds a **Select all** row, with its checkbox, right above the items. They are not in the header.`},{heading:`options`,content:`<TypeTable
  type="{
  aggregations: {
    type: &#x22;string[]&#x22;,
    default: &#x22;[]&#x22;,
    description: &#x22;Explicit name/column list, bypassing the JSON position/hidden rules. Resolution tries name first, then column. Ignored when includeFilters or excludeFilters is set.&#x22;,
  },
  includeFilters: {
    type: &#x22;string[]&#x22;,
    default: &#x22;[]&#x22;,
    description: &#x22;Names of the aggregations to keep, the others are not rendered. Empty keeps them all. Narrows the JSON-driven list (position left or both, authorized, not hidden): it can only restrict, never add a facet the configuration does not show. Matches the facet name. When set, aggregations is ignored.&#x22;,
  },
  excludeFilters: {
    type: &#x22;string[]&#x22;,
    default: &#x22;[]&#x22;,
    description: &#x22;Names of the aggregations to hide. Wins over includeFilters when a name is in both. When set, aggregations is ignored.&#x22;,
  },
  exclusive: {
    type: &#x22;boolean&#x22;,
    default: &#x22;true&#x22;,
    description: &#x22;true: shared native <details name>, one section open at a time. false: each section expands independently.&#x22;,
  },
  collapsible: { type: &#x22;boolean&#x22;, default: &#x22;true&#x22;, description: &#x22;Relayed to every <Aggregation [collapsible]>.&#x22; },
  collapsed: { type: &#x22;boolean&#x22;, default: &#x22;true&#x22;, description: &#x22;Relayed to every <Aggregation [collapsed]>.&#x22; },
  hideWhenEmpty: {
    type: &#x22;boolean&#x22;,
    default: &#x22;false&#x22;,
    description: &#x22;Relayed to every <Aggregation [hideWhenEmpty]>. A missing aggregation still always hides regardless.&#x22;,
  },
}"
/>`},{heading:`pitfalls`,content:'Check the input is bound with brackets (`[collapsible]="false"`), not passed as a bare attribute\n(`collapsible`) — a bare attribute is always truthy. The same applies to `collapsed`, `exclusive` and\n`hideWhenEmpty`, all `booleanAttribute`-transformed inputs.'},{heading:`pitfalls`,content:"`[aggregations]` resolves each entry against the `AggregationsStore` **first by name, then by column** —\nit does not create an aggregation from nothing. If the store has no entry matching either, that name is\nsilently dropped from the rendered list, not shown as an error. Confirm the aggregation is actually present in\nthe current query's result — `[aggregations]` filters an existing list, it does not fetch one."},{heading:`pitfalls`,content:'By design. The `<summary>` row has `tabindex="-1"`, so it never takes the keyboard focus, and facet headers\nare not wired into a grid: the arrow keys belong to the facet\'s own content (a listbox, a tree, a radio\ngroup). Reach the chevron with `Tab` and collapse the facet with it — a facet that is\nnot `collapsible` has no chevron because there is nothing to toggle.'},{heading:`whats-next`,content:`The toolbar counterpart of this sidebar accordion.`},{heading:`whats-next`,content:`The same stacked-facet accordion, shown from an overflow popover instead of a persistent sidebar.`}],headings:[{id:`minimal-example`,content:`Minimal example`},{id:`how-it-works`,content:`How it works`},{id:`recipes`,content:`Recipes`},{id:`an-explicit-developer-chosen-facet-list`,content:`An explicit, developer-chosen facet list`},{id:`independent-sections-expanded-by-default`,content:`Independent sections, expanded by default`},{id:`options`,content:`Options`},{id:`pitfalls`,content:`Pitfalls`},{id:`whats-next`,content:`What's next`}]},o=[{depth:2,url:`#minimal-example`,title:(0,n.jsx)(n.Fragment,{children:`Minimal example`})},{depth:2,url:`#how-it-works`,title:(0,n.jsx)(n.Fragment,{children:`How it works`})},{depth:2,url:`#recipes`,title:(0,n.jsx)(n.Fragment,{children:`Recipes`})},{depth:3,url:`#an-explicit-developer-chosen-facet-list`,title:(0,n.jsx)(n.Fragment,{children:`An explicit, developer-chosen facet list`})},{depth:3,url:`#independent-sections-expanded-by-default`,title:(0,n.jsx)(n.Fragment,{children:`Independent sections, expanded by default`})},{depth:2,url:`#options`,title:(0,n.jsx)(n.Fragment,{children:`Options`})},{depth:2,url:`#pitfalls`,title:(0,n.jsx)(n.Fragment,{children:`Pitfalls`})},{depth:2,url:`#whats-next`,title:(0,n.jsx)(n.Fragment,{children:`What's next`})}];function s(e){let t={a:`a`,code:`code`,h2:`h2`,h3:`h3`,p:`p`,pre:`pre`,span:`span`,strong:`strong`,...e.components},{Accordion:r,Accordions:i,Card:a,Cards:o,CodeSample:s,Lang:c,Mermaid:u,TypeTable:d}=t;return r||l(`Accordion`,!0),i||l(`Accordions`,!0),a||l(`Card`,!0),o||l(`Cards`,!0),s||l(`CodeSample`,!0),c||l(`Lang`,!0),u||l(`Mermaid`,!0),d||l(`TypeTable`,!0),(0,n.jsxs)(n.Fragment,{children:[(0,n.jsxs)(t.p,{children:[(0,n.jsx)(t.code,{children:`<aside-filters>`}),` stacks several `,(0,n.jsx)(t.a,{href:`/atomic-angular/filters/aggregation`,children:`Aggregation`}),` facets as a native `,(0,n.jsx)(t.code,{children:`<details>`}),`/`,(0,n.jsx)(t.code,{children:`<summary>`}),`
accordion — the sidebar counterpart of `,(0,n.jsx)(t.a,{href:`/atomic-angular/filters/filters-bar`,children:`Filters bar`}),`, for a layout where facets sit in a
persistent column or drawer rather than a row of buttons.`]}),`
`,(0,n.jsx)(t.h2,{id:`minimal-example`,children:`Minimal example`}),`
`,(0,n.jsx)(s,{id:`aside-filters-basic`,title:`A collapsible facet sidebar`,children:(0,n.jsx)(c,{value:`angular`,children:(0,n.jsx)(n.Fragment,{children:(0,n.jsx)(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-light":`#24292e`,"--shiki-dark":`#e1e4e8`,"--shiki-light-bg":`#fff`,"--shiki-dark-bg":`#24292e`},tabIndex:`0`,title:`sample.component.ts`,icon:`<svg viewBox="0 0 24 24"><path d="M1.125 0C.502 0 0 .502 0 1.125v21.75C0 23.498.502 24 1.125 24h21.75c.623 0 1.125-.502 1.125-1.125V1.125C24 .502 23.498 0 22.875 0zm17.363 9.75c.612 0 1.154.037 1.627.111a6.38 6.38 0 0 1 1.306.34v2.458a3.95 3.95 0 0 0-.643-.361 5.093 5.093 0 0 0-.717-.26 5.453 5.453 0 0 0-1.426-.2c-.3 0-.573.028-.819.086a2.1 2.1 0 0 0-.623.242c-.17.104-.3.229-.393.374a.888.888 0 0 0-.14.49c0 .196.053.373.156.529.104.156.252.304.443.444s.423.276.696.41c.273.135.582.274.926.416.47.197.892.407 1.266.628.374.222.695.473.963.753.268.279.472.598.614.957.142.359.214.776.214 1.253 0 .657-.125 1.21-.373 1.656a3.033 3.033 0 0 1-1.012 1.085 4.38 4.38 0 0 1-1.487.596c-.566.12-1.163.18-1.79.18a9.916 9.916 0 0 1-1.84-.164 5.544 5.544 0 0 1-1.512-.493v-2.63a5.033 5.033 0 0 0 3.237 1.2c.333 0 .624-.03.872-.09.249-.06.456-.144.623-.25.166-.108.29-.234.373-.38a1.023 1.023 0 0 0-.074-1.089 2.12 2.12 0 0 0-.537-.5 5.597 5.597 0 0 0-.807-.444 27.72 27.72 0 0 0-1.007-.436c-.918-.383-1.602-.852-2.053-1.405-.45-.553-.676-1.222-.676-2.005 0-.614.123-1.141.369-1.582.246-.441.58-.804 1.004-1.089a4.494 4.494 0 0 1 1.47-.629 7.536 7.536 0 0 1 1.77-.201zm-15.113.188h9.563v2.166H9.506v9.646H6.789v-9.646H3.375z" fill="currentColor" /></svg>`,children:(0,n.jsxs)(t.code,{children:[(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`import`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` { Component } `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`from`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:` "@angular/core"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`;`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`import`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` { AsideFiltersComponent } `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`from`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:` "@sinequa/atomic-angular"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`;`})]}),`
`,(0,n.jsx)(t.span,{className:`line`}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`@`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:`Component`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`({`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`  selector: `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`"sample-component"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`,`})]}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`  imports: [AsideFiltersComponent],`})}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`  template: `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:'` <aside-filters class="w-64" /> `'}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`,`})]}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`})`})}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`export`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:` class`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:` SampleComponent`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` {}`})]})]})})})})}),`
`,(0,n.jsxs)(t.p,{children:[`By default this renders every `,(0,n.jsx)(t.code,{children:`"left"`}),`/`,(0,n.jsx)(t.code,{children:`"both"`}),` aggregation from the app's JSON configuration (excluding
admin-`,(0,n.jsx)(t.code,{children:`hidden`}),` ones), each collapsed, one open at a time (`,(0,n.jsx)(t.code,{children:`exclusive`}),`, the native `,(0,n.jsx)(t.code,{children:`<details name>`}),` behaviour).`]}),`
`,(0,n.jsx)(t.h2,{id:`how-it-works`,children:`How it works`}),`
`,(0,n.jsx)(u,{svg:`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 513.5905 617.0999999999999" width="513.5905" height="617.0999999999999" style="--bg:var(--color-fd-card);--fg:var(--color-fd-foreground);--line:var(--color-fd-muted-foreground);--accent:var(--color-fd-primary);--muted:var(--color-fd-muted-foreground);--surface:var(--color-fd-secondary);--border:color-mix(in oklab, var(--color-fd-muted-foreground) 70%, var(--color-fd-border))">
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
<polyline class="edge" data-from="N" data-to="A" data-style="solid" data-arrow-start="false" data-arrow-end="true" data-label="no" points="233.33024999999998,44.900000000000006 233.33024999999998,80.9 188.04716666666664,80.9 188.04716666666664,161.2" fill="none" stroke="var(--_line)" stroke-width="1" marker-end="url(#arrowhead)" />
<polyline class="edge" data-from="N" data-to="C" data-style="solid" data-arrow-start="false" data-arrow-end="true" data-label="yes, aggregations is ignored" points="318.20258333333334,44.900000000000006 318.20258333333334,201.8 410.71466666666663,201.8 410.71466666666663,314.40000000000003" fill="none" stroke="var(--_line)" stroke-width="1" marker-end="url(#arrowhead)" />
<polyline class="edge" data-from="A" data-to="B" data-style="solid" data-arrow-start="false" data-arrow-end="true" data-label="non-empty" points="162.90099999999998,198.10000000000002 162.90099999999998,319 115.67199999999997,319 115.67199999999998,399.3" fill="none" stroke="var(--_line)" stroke-width="1" marker-end="url(#arrowhead)" />
<polyline class="edge" data-from="A" data-to="C" data-style="solid" data-arrow-start="false" data-arrow-end="true" data-label="empty (default)" points="213.19333333333333,198.10000000000002 213.19333333333333,234.10000000000002 292.0208333333333,234.10000000000002 292.0208333333333,302.40000000000003 323.6193333333333,302.40000000000003 323.6193333333333,314.40000000000003" fill="none" stroke="var(--_line)" stroke-width="1" marker-end="url(#arrowhead)" />
<polyline class="edge" data-from="C" data-to="D" data-style="solid" data-arrow-start="false" data-arrow-end="true" points="367.167,351.3 367.167,399.3" fill="none" stroke="var(--_line)" stroke-width="1" marker-end="url(#arrowhead)" />
<polyline class="edge" data-from="D" data-to="F" data-style="solid" data-arrow-start="false" data-arrow-end="true" points="367.167,436.2 367.167,484.2" fill="none" stroke="var(--_line)" stroke-width="1" marker-end="url(#arrowhead)" />
<polyline class="edge" data-from="F" data-to="E" data-style="solid" data-arrow-start="false" data-arrow-end="true" points="367.167,521.1 367.167,545.0999999999999 241.41949999999997,545.0999999999999 241.41949999999997,569.0999999999999" fill="none" stroke="var(--_line)" stroke-width="1" marker-end="url(#arrowhead)" />
<polyline class="edge" data-from="B" data-to="E" data-style="solid" data-arrow-start="false" data-arrow-end="true" points="115.67199999999998,436.20000000000005 115.67199999999998,545.0999999999999 241.41949999999997,545.0999999999999 241.41949999999997,569.0999999999999" fill="none" stroke="var(--_line)" stroke-width="1" marker-end="url(#arrowhead)" />
<g class="edge-label" data-from="N" data-to="A" data-label="no">
  <rect x="173.04716666666667" y="87.9" width="29.53" height="30.3" rx="2" ry="2" fill="var(--bg)" stroke="var(--_inner-stroke)" stroke-width="1" />
  <text x="187.81216666666666" y="103.05000000000001" text-anchor="middle" font-size="11" font-weight="400" fill="var(--_text-sec)" dy="3.8499999999999996">no</text>
</g>
<g class="edge-label" data-from="N" data-to="C" data-label="yes, aggregations is ignored">
  <rect x="334.71466666666663" y="208.8" width="151.3" height="30.3" rx="2" ry="2" fill="var(--bg)" stroke="var(--_inner-stroke)" stroke-width="1" />
  <text x="410.3646666666666" y="223.95000000000002" text-anchor="middle" font-size="11" font-weight="400" fill="var(--_text-sec)" dy="3.8499999999999996">yes, aggregations is ignored</text>
</g>
<g class="edge-label" data-from="A" data-to="B" data-label="non-empty">
  <rect x="82.67199999999997" y="326" width="65.76400000000001" height="30.3" rx="2" ry="2" fill="var(--bg)" stroke="var(--_inner-stroke)" stroke-width="1" />
  <text x="115.55399999999997" y="341.15" text-anchor="middle" font-size="11" font-weight="400" fill="var(--_text-sec)" dy="3.8499999999999996">non-empty</text>
</g>
<g class="edge-label" data-from="A" data-to="C" data-label="empty (default)">
  <rect x="250.02083333333334" y="241.1" width="83.58400000000002" height="30.3" rx="2" ry="2" fill="var(--bg)" stroke="var(--_inner-stroke)" stroke-width="1" />
  <text x="291.81283333333334" y="256.25" text-anchor="middle" font-size="11" font-weight="400" fill="var(--_text-sec)" dy="3.8499999999999996">empty (default)</text>
</g>
<g class="node" data-id="N" data-label="includeFilters or excludeFilters set?" data-shape="rectangle">
  <rect x="148.45791666666668" y="8" width="254.61699999999996" height="36.900000000000006" rx="0" ry="0" fill="var(--_node-fill)" stroke="var(--_node-stroke)" stroke-width="0.75" />
  <text x="275.76641666666666" y="26.450000000000003" text-anchor="middle" font-size="13" font-weight="500" fill="var(--_text)" dy="4.55">includeFilters or excludeFilters set?</text>
</g>
<g class="node" data-id="A" data-label="aggregations input" data-shape="rectangle">
  <rect x="112.60866666666664" y="161.2" width="150.877" height="36.900000000000006" rx="0" ry="0" fill="var(--_node-fill)" stroke="var(--_node-stroke)" stroke-width="0.75" />
  <text x="188.04716666666664" y="179.64999999999998" text-anchor="middle" font-size="13" font-weight="500" fill="var(--_text)" dy="4.55">aggregations input</text>
</g>
<g class="node" data-id="C" data-label="AppStore.filters() with position left/both" data-shape="rectangle">
  <rect x="236.524" y="314.40000000000003" width="261.28599999999994" height="36.900000000000006" rx="0" ry="0" fill="var(--_node-fill)" stroke="var(--_node-stroke)" stroke-width="0.75" />
  <text x="367.167" y="332.85" text-anchor="middle" font-size="13" font-weight="500" fill="var(--_text)" dy="4.55">AppStore.filters() with position left/both</text>
</g>
<g class="node" data-id="B" data-label="render exactly these, in order" data-shape="rectangle">
  <rect x="8" y="399.3" width="215.34399999999997" height="36.900000000000006" rx="0" ry="0" fill="var(--_node-fill)" stroke="var(--_node-stroke)" stroke-width="0.75" />
  <text x="115.67199999999998" y="417.75" text-anchor="middle" font-size="13" font-weight="500" fill="var(--_text)" dy="4.55">render exactly these, in order</text>
</g>
<g class="node" data-id="D" data-label="rejectHidden — admin hidden rule" data-shape="rectangle">
  <rect x="251.344" y="399.3" width="231.646" height="36.900000000000006" rx="0" ry="0" fill="var(--_node-fill)" stroke="var(--_node-stroke)" stroke-width="0.75" />
  <text x="367.167" y="417.75" text-anchor="middle" font-size="13" font-weight="500" fill="var(--_text)" dy="4.55">rejectHidden — admin hidden rule</text>
</g>
<g class="node" data-id="F" data-label="drop excludeFilters, keep includeFilters" data-shape="rectangle">
  <rect x="228.74349999999998" y="484.2" width="276.847" height="36.900000000000006" rx="0" ry="0" fill="var(--_node-fill)" stroke="var(--_node-stroke)" stroke-width="0.75" />
  <text x="367.167" y="502.65" text-anchor="middle" font-size="13" font-weight="500" fill="var(--_text)" dy="4.55">drop excludeFilters, keep includeFilters</text>
</g>
<g class="node" data-id="E" data-label="one Aggregation per entry" data-shape="rectangle">
  <rect x="143.75099999999998" y="569.0999999999999" width="195.337" height="36.900000000000006" rx="0" ry="0" fill="var(--_node-fill)" stroke="var(--_node-stroke)" stroke-width="0.75" />
  <text x="241.41949999999997" y="587.55" text-anchor="middle" font-size="13" font-weight="500" fill="var(--_text)" dy="4.55">one Aggregation per entry</text>
</g>
</svg>`,chart:`flowchart TD
    N["includeFilters or excludeFilters set?"] -->|"no"| A["aggregations input"]
    N -->|"yes, aggregations is ignored"| C["AppStore.filters() with position left/both"]
    A -->|"non-empty"| B["render exactly these, in order"]
    A -->|"empty (default)"| C
    C --> D["rejectHidden — admin hidden rule"]
    D --> F["drop excludeFilters, keep includeFilters"]
    F --> E["one Aggregation per entry"]
    B --> E`}),`
`,(0,n.jsxs)(t.p,{children:[`Passing an explicit `,(0,n.jsx)(t.code,{children:`aggregations`}),` list `,(0,n.jsx)(t.strong,{children:`bypasses`}),` the JSON `,(0,n.jsx)(t.code,{children:`position`}),`/`,(0,n.jsx)(t.code,{children:`hidden`}),` configuration entirely — the
listed aggregations render as-is, in the given order, provided they exist in the store. Resolution tries each
entry as a `,(0,n.jsx)(t.code,{children:`name`}),` first (the canonical identifier), then falls back to a `,(0,n.jsx)(t.code,{children:`column`}),` match.`]}),`
`,(0,n.jsxs)(t.p,{children:[(0,n.jsx)(t.code,{children:`includeFilters`}),` and `,(0,n.jsx)(t.code,{children:`excludeFilters`}),` are the other way to choose facets: they `,(0,n.jsx)(t.strong,{children:`narrow the JSON-driven list`}),` by facet `,(0,n.jsx)(t.code,{children:`name`}),`
(`,(0,n.jsx)(t.code,{children:`excludeFilters`}),` wins when a name is in both). As soon as one of them is set, `,(0,n.jsx)(t.code,{children:`aggregations`}),` is `,(0,n.jsx)(t.strong,{children:`ignored`}),` — use one
mechanism or the other, they do not combine. Since they start from the JSON list, they can only restrict it: a facet whose
`,(0,n.jsx)(t.code,{children:`position`}),` is not `,(0,n.jsx)(t.code,{children:`left`}),`/`,(0,n.jsx)(t.code,{children:`both`}),`, or that the administrator hid, stays out whatever `,(0,n.jsx)(t.code,{children:`includeFilters`}),` says. Reach for
`,(0,n.jsx)(t.code,{children:`aggregations`}),` to render a precise list (bypassing those rules), and for `,(0,n.jsx)(t.code,{children:`includeFilters`}),` / `,(0,n.jsx)(t.code,{children:`excludeFilters`}),` to trim the
configured one.`]}),`
`,(0,n.jsxs)(t.p,{children:[`Each facet is a native `,(0,n.jsx)(t.code,{children:`<details>`}),`/`,(0,n.jsx)(t.code,{children:`<summary>`}),`. The `,(0,n.jsx)(t.code,{children:`<summary>`}),` row is `,(0,n.jsx)(t.strong,{children:`not`}),` a keyboard stop (`,(0,n.jsx)(t.code,{children:`tabindex="-1"`}),`):
`,(0,n.jsx)(t.code,{children:`Tab`}),` goes straight to the chevron button that collapses the facet, then on to the facet's content. The chevron button is
the keyboard way to collapse a facet, and it exposes `,(0,n.jsx)(t.code,{children:`aria-expanded`}),`; clicking the row with a pointer still toggles it.`]}),`
`,(0,n.jsxs)(t.p,{children:[`A searchable facet does not show its search field until asked: a magnifier button in the header, next to the chevron, opens it
with a short slide and puts the focus in it, and closes it again — which also clears what was typed, so no filter stays on that
you cannot see. `,(0,n.jsx)(t.code,{children:`Escape`}),` in the field does the same. The field is folded and `,(0,n.jsx)(t.code,{children:`inert`}),` in the meantime, out of the tab order and
of the accessibility tree. In a popover that holds one facet (no header), the magnifier is in the bar below instead.`]}),`
`,(0,n.jsxs)(t.p,{children:[`Under the search field of an open facet (at the top of a date facet, which has none) a bar holds a `,(0,n.jsx)(t.strong,{children:`Clear all`}),` button and,
while a choice is pending, `,(0,n.jsx)(t.strong,{children:`Apply`}),`: the same bar as in the popover of a filter button, whichever way the facet is shown.
A list or tree facet adds a `,(0,n.jsx)(t.strong,{children:`Select all`}),` row, with its checkbox, right above the items. They are not in the header.`]}),`
`,(0,n.jsx)(t.h2,{id:`recipes`,children:`Recipes`}),`
`,(0,n.jsx)(t.h3,{id:`an-explicit-developer-chosen-facet-list`,children:`An explicit, developer-chosen facet list`}),`
`,(0,n.jsx)(s,{id:`aside-filters-explicit`,title:`Bypass the JSON configuration`,children:(0,n.jsx)(c,{value:`angular`,children:(0,n.jsx)(n.Fragment,{children:(0,n.jsx)(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-light":`#24292e`,"--shiki-dark":`#e1e4e8`,"--shiki-light-bg":`#fff`,"--shiki-dark-bg":`#24292e`},tabIndex:`0`,title:`sample.component.ts`,icon:`<svg viewBox="0 0 24 24"><path d="M1.125 0C.502 0 0 .502 0 1.125v21.75C0 23.498.502 24 1.125 24h21.75c.623 0 1.125-.502 1.125-1.125V1.125C24 .502 23.498 0 22.875 0zm17.363 9.75c.612 0 1.154.037 1.627.111a6.38 6.38 0 0 1 1.306.34v2.458a3.95 3.95 0 0 0-.643-.361 5.093 5.093 0 0 0-.717-.26 5.453 5.453 0 0 0-1.426-.2c-.3 0-.573.028-.819.086a2.1 2.1 0 0 0-.623.242c-.17.104-.3.229-.393.374a.888.888 0 0 0-.14.49c0 .196.053.373.156.529.104.156.252.304.443.444s.423.276.696.41c.273.135.582.274.926.416.47.197.892.407 1.266.628.374.222.695.473.963.753.268.279.472.598.614.957.142.359.214.776.214 1.253 0 .657-.125 1.21-.373 1.656a3.033 3.033 0 0 1-1.012 1.085 4.38 4.38 0 0 1-1.487.596c-.566.12-1.163.18-1.79.18a9.916 9.916 0 0 1-1.84-.164 5.544 5.544 0 0 1-1.512-.493v-2.63a5.033 5.033 0 0 0 3.237 1.2c.333 0 .624-.03.872-.09.249-.06.456-.144.623-.25.166-.108.29-.234.373-.38a1.023 1.023 0 0 0-.074-1.089 2.12 2.12 0 0 0-.537-.5 5.597 5.597 0 0 0-.807-.444 27.72 27.72 0 0 0-1.007-.436c-.918-.383-1.602-.852-2.053-1.405-.45-.553-.676-1.222-.676-2.005 0-.614.123-1.141.369-1.582.246-.441.58-.804 1.004-1.089a4.494 4.494 0 0 1 1.47-.629 7.536 7.536 0 0 1 1.77-.201zm-15.113.188h9.563v2.166H9.506v9.646H6.789v-9.646H3.375z" fill="currentColor" /></svg>`,children:(0,n.jsxs)(t.code,{children:[(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`import`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` { Component } `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`from`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:` "@angular/core"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`;`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`import`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` { AsideFiltersComponent } `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`from`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:` "@sinequa/atomic-angular"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`;`})]}),`
`,(0,n.jsx)(t.span,{className:`line`}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`@`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:`Component`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`({`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`  selector: `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`"sample-component"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`,`})]}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`  imports: [AsideFiltersComponent],`})}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`  template: `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`\` <aside-filters [aggregations]="['Authors', 'Sources', 'Geo']" class="w-64" /> \``}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`,`})]}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`})`})}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`export`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:` class`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:` SampleComponent`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` {}`})]})]})})})})}),`
`,(0,n.jsx)(t.h3,{id:`independent-sections-expanded-by-default`,children:`Independent sections, expanded by default`}),`
`,(0,n.jsx)(s,{id:`aside-filters-independent`,title:`Every section open, none exclusive`,children:(0,n.jsx)(c,{value:`angular`,children:(0,n.jsx)(n.Fragment,{children:(0,n.jsx)(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-light":`#24292e`,"--shiki-dark":`#e1e4e8`,"--shiki-light-bg":`#fff`,"--shiki-dark-bg":`#24292e`},tabIndex:`0`,title:`sample.component.ts`,icon:`<svg viewBox="0 0 24 24"><path d="M1.125 0C.502 0 0 .502 0 1.125v21.75C0 23.498.502 24 1.125 24h21.75c.623 0 1.125-.502 1.125-1.125V1.125C24 .502 23.498 0 22.875 0zm17.363 9.75c.612 0 1.154.037 1.627.111a6.38 6.38 0 0 1 1.306.34v2.458a3.95 3.95 0 0 0-.643-.361 5.093 5.093 0 0 0-.717-.26 5.453 5.453 0 0 0-1.426-.2c-.3 0-.573.028-.819.086a2.1 2.1 0 0 0-.623.242c-.17.104-.3.229-.393.374a.888.888 0 0 0-.14.49c0 .196.053.373.156.529.104.156.252.304.443.444s.423.276.696.41c.273.135.582.274.926.416.47.197.892.407 1.266.628.374.222.695.473.963.753.268.279.472.598.614.957.142.359.214.776.214 1.253 0 .657-.125 1.21-.373 1.656a3.033 3.033 0 0 1-1.012 1.085 4.38 4.38 0 0 1-1.487.596c-.566.12-1.163.18-1.79.18a9.916 9.916 0 0 1-1.84-.164 5.544 5.544 0 0 1-1.512-.493v-2.63a5.033 5.033 0 0 0 3.237 1.2c.333 0 .624-.03.872-.09.249-.06.456-.144.623-.25.166-.108.29-.234.373-.38a1.023 1.023 0 0 0-.074-1.089 2.12 2.12 0 0 0-.537-.5 5.597 5.597 0 0 0-.807-.444 27.72 27.72 0 0 0-1.007-.436c-.918-.383-1.602-.852-2.053-1.405-.45-.553-.676-1.222-.676-2.005 0-.614.123-1.141.369-1.582.246-.441.58-.804 1.004-1.089a4.494 4.494 0 0 1 1.47-.629 7.536 7.536 0 0 1 1.77-.201zm-15.113.188h9.563v2.166H9.506v9.646H6.789v-9.646H3.375z" fill="currentColor" /></svg>`,children:(0,n.jsxs)(t.code,{children:[(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`import`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` { Component } `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`from`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:` "@angular/core"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`;`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`import`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` { AsideFiltersComponent } `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`from`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:` "@sinequa/atomic-angular"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`;`})]}),`
`,(0,n.jsx)(t.span,{className:`line`}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`@`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:`Component`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`({`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`  selector: `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`"sample-component"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`,`})]}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`  imports: [AsideFiltersComponent],`})}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`  template: `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:'` <aside-filters [exclusive]="false" [collapsed]="false" class="w-64" /> `'}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`,`})]}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`})`})}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`export`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:` class`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:` SampleComponent`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` {}`})]})]})})})})}),`
`,(0,n.jsx)(t.h2,{id:`options`,children:`Options`}),`
`,(0,n.jsx)(d,{type:{aggregations:{type:`string[]`,default:`[]`,description:`Explicit name/column list, bypassing the JSON position/hidden rules. Resolution tries name first, then column. Ignored when includeFilters or excludeFilters is set.`},includeFilters:{type:`string[]`,default:`[]`,description:`Names of the aggregations to keep, the others are not rendered. Empty keeps them all. Narrows the JSON-driven list (position left or both, authorized, not hidden): it can only restrict, never add a facet the configuration does not show. Matches the facet name. When set, aggregations is ignored.`},excludeFilters:{type:`string[]`,default:`[]`,description:`Names of the aggregations to hide. Wins over includeFilters when a name is in both. When set, aggregations is ignored.`},exclusive:{type:`boolean`,default:`true`,description:`true: shared native <details name>, one section open at a time. false: each section expands independently.`},collapsible:{type:`boolean`,default:`true`,description:`Relayed to every <Aggregation [collapsible]>.`},collapsed:{type:`boolean`,default:`true`,description:`Relayed to every <Aggregation [collapsed]>.`},hideWhenEmpty:{type:`boolean`,default:`false`,description:`Relayed to every <Aggregation [hideWhenEmpty]>. A missing aggregation still always hides regardless.`}}}),`
`,(0,n.jsx)(t.h2,{id:`pitfalls`,children:`Pitfalls`}),`
`,(0,n.jsxs)(i,{children:[(0,n.jsx)(r,{title:`Setting collapsible=false still lets sections toggle`,children:(0,n.jsxs)(t.p,{children:[`Check the input is bound with brackets (`,(0,n.jsx)(t.code,{children:`[collapsible]="false"`}),`), not passed as a bare attribute
(`,(0,n.jsx)(t.code,{children:`collapsible`}),`) — a bare attribute is always truthy. The same applies to `,(0,n.jsx)(t.code,{children:`collapsed`}),`, `,(0,n.jsx)(t.code,{children:`exclusive`}),` and
`,(0,n.jsx)(t.code,{children:`hideWhenEmpty`}),`, all `,(0,n.jsx)(t.code,{children:`booleanAttribute`}),`-transformed inputs.`]})}),(0,n.jsx)(r,{title:`An aggregation listed in [aggregations] never shows up`,children:(0,n.jsxs)(t.p,{children:[(0,n.jsx)(t.code,{children:`[aggregations]`}),` resolves each entry against the `,(0,n.jsx)(t.code,{children:`AggregationsStore`}),` `,(0,n.jsx)(t.strong,{children:`first by name, then by column`}),` —
it does not create an aggregation from nothing. If the store has no entry matching either, that name is
silently dropped from the rendered list, not shown as an error. Confirm the aggregation is actually present in
the current query's result — `,(0,n.jsx)(t.code,{children:`[aggregations]`}),` filters an existing list, it does not fetch one.`]})}),(0,n.jsx)(r,{title:`Tab skips the facet's header row and the arrow keys don't jump between facets`,children:(0,n.jsxs)(t.p,{children:[`By design. The `,(0,n.jsx)(t.code,{children:`<summary>`}),` row has `,(0,n.jsx)(t.code,{children:`tabindex="-1"`}),`, so it never takes the keyboard focus, and facet headers
are not wired into a grid: the arrow keys belong to the facet's own content (a listbox, a tree, a radio
group). Reach the chevron with `,(0,n.jsx)(t.code,{children:`Tab`}),` and collapse the facet with it — a facet that is
not `,(0,n.jsx)(t.code,{children:`collapsible`}),` has no chevron because there is nothing to toggle.`]})})]}),`
`,(0,n.jsx)(t.h2,{id:`whats-next`,children:`What's next`}),`
`,(0,n.jsxs)(o,{children:[(0,n.jsx)(a,{title:`Filters bar`,href:`/atomic-angular/filters/filters-bar`,children:(0,n.jsx)(t.p,{children:`The toolbar counterpart of this sidebar accordion.`})}),(0,n.jsx)(a,{title:`More`,href:`/atomic-angular/filters/more`,children:(0,n.jsx)(t.p,{children:`The same stacked-facet accordion, shown from an overflow popover instead of a persistent sidebar.`})})]})]})}function c(e={}){let{wrapper:t}=e.components||{};return t?(0,n.jsx)(t,{...e,children:(0,n.jsx)(s,{...e})}):s(e)}function l(e,t){throw Error(`Expected `+(t?`component`:`object`)+" `"+e+"` to be defined: you likely forgot to import, pass, or provide it.")}export{i as _markdown,c as default,r as frontmatter,a as structuredData,o as toc};