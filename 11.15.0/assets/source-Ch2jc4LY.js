import{r as e}from"./rolldown-runtime-XKyaHtl9.js";import{t}from"./jsx-runtime-LKYXHABd.js";var n=e(t()),r={title:`More`,description:`The overflow surface for filters beyond the filters bar's visible count — a popover on desktop, escalating to a Dialog, and a full-height Dialog on mobile.`,icon:`EllipsisVertical`},i=`

\`<more-button>\` renders the "More" trigger [Filters bar](/atomic-angular/filters/filters-bar) shows once more filters are
authorized than fit — its content, \`<more>\`, is a list of the filters that opens one at a time (or, with
\`layout="accordion"\`, the same stacked-facet accordion as [Aside filters](/atomic-angular/filters/aside-filters)), shown inside an overlay
instead of a persistent sidebar.

## Minimal example [#minimal-example]

<CodeSample id="more-button-basic" title="The overflow button, standalone">
  <Lang value="angular">
    \`\`\`ts title="sample.component.ts"
    import { Component } from "@angular/core";
    import { MoreButtonComponent } from "@sinequa/atomic-angular";

    @Component({
      selector: "sample-component",
      imports: [MoreButtonComponent],
      template: \` <more-button [count]="3" /> \`,
    })
    export class SampleComponent {}
    \`\`\`
  </Lang>
</CodeSample>

\`count\` is how many authorized filters are already shown elsewhere (typically the bar's own \`filtersCount\`) —
\`<more-button>\` renders everything **beyond** that.

## How it works [#how-it-works]

\`<more-button>\` picks its container by context, never the same one twice on a given viewport:

<Mermaid
  svg="<svg xmlns=&#x22;http://www.w3.org/2000/svg&#x22; viewBox=&#x22;0 0 654.2979999999999 947.9149999999998&#x22; width=&#x22;654.2979999999999&#x22; height=&#x22;947.9149999999998&#x22; style=&#x22;--bg:var(--color-fd-card);--fg:var(--color-fd-foreground);--line:var(--color-fd-muted-foreground);--accent:var(--color-fd-primary);--muted:var(--color-fd-muted-foreground);--surface:var(--color-fd-secondary);--border:color-mix(in oklab, var(--color-fd-muted-foreground) 70%, var(--color-fd-border))&#x22;>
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
<polyline class=&#x22;edge&#x22; data-from=&#x22;A&#x22; data-to=&#x22;B&#x22; data-style=&#x22;solid&#x22; data-arrow-start=&#x22;false&#x22; data-arrow-end=&#x22;true&#x22; points=&#x22;288.17449999999997,44.900000000000006 288.17449999999997,92.90000000000006&#x22; fill=&#x22;none&#x22; stroke=&#x22;var(--_line)&#x22; stroke-width=&#x22;1&#x22; marker-end=&#x22;url(#arrowhead)&#x22; />
<polyline class=&#x22;edge&#x22; data-from=&#x22;B&#x22; data-to=&#x22;C&#x22; data-style=&#x22;solid&#x22; data-arrow-start=&#x22;false&#x22; data-arrow-end=&#x22;true&#x22; data-label=&#x22;yes&#x22; points=&#x22;266.43833333333333,201.58083333333332 266.43833333333333,303.617 121.60000000000001,303.617 121.60000000000001,827.0149999999999&#x22; fill=&#x22;none&#x22; stroke=&#x22;var(--_line)&#x22; stroke-width=&#x22;1&#x22; marker-end=&#x22;url(#arrowhead)&#x22; />
<polyline class=&#x22;edge&#x22; data-from=&#x22;B&#x22; data-to=&#x22;D&#x22; data-style=&#x22;solid&#x22; data-arrow-start=&#x22;false&#x22; data-arrow-end=&#x22;true&#x22; data-label=&#x22;no&#x22; points=&#x22;309.91066666666666,201.58083333333337 309.91066666666666,235.317 454.7489999999999,235.317 454.7489999999999,315.617&#x22; fill=&#x22;none&#x22; stroke=&#x22;var(--_line)&#x22; stroke-width=&#x22;1&#x22; marker-end=&#x22;url(#arrowhead)&#x22; />
<polyline class=&#x22;edge&#x22; data-from=&#x22;D&#x22; data-to=&#x22;E&#x22; data-style=&#x22;solid&#x22; data-arrow-start=&#x22;false&#x22; data-arrow-end=&#x22;true&#x22; data-label=&#x22;yes&#x22; points=&#x22;390.8993333333333,634.8653333333333 390.8993333333333,734.7149999999999 373.46149999999994,734.7149999999999 373.4614999999999,827.0149999999999&#x22; fill=&#x22;none&#x22; stroke=&#x22;var(--_line)&#x22; stroke-width=&#x22;1&#x22; marker-end=&#x22;url(#arrowhead)&#x22; />
<polyline class=&#x22;edge&#x22; data-from=&#x22;D&#x22; data-to=&#x22;F&#x22; data-style=&#x22;solid&#x22; data-arrow-start=&#x22;false&#x22; data-arrow-end=&#x22;true&#x22; data-label=&#x22;no&#x22; points=&#x22;518.5986666666666,634.8653333333332 518.5986666666666,758.7149999999999 536.0364999999999,758.7149999999999 536.0364999999999,827.0149999999999&#x22; fill=&#x22;none&#x22; stroke=&#x22;var(--_line)&#x22; stroke-width=&#x22;1&#x22; marker-end=&#x22;url(#arrowhead)&#x22; />
<polyline class=&#x22;edge&#x22; data-from=&#x22;C&#x22; data-to=&#x22;G&#x22; data-style=&#x22;solid&#x22; data-arrow-start=&#x22;false&#x22; data-arrow-end=&#x22;true&#x22; points=&#x22;121.60000000000001,863.9149999999998 121.60000000000001,881.9149999999998 373.4614999999999,881.9149999999998 373.4614999999999,899.9149999999998&#x22; fill=&#x22;none&#x22; stroke=&#x22;var(--_line)&#x22; stroke-width=&#x22;1&#x22; marker-end=&#x22;url(#arrowhead)&#x22; />
<polyline class=&#x22;edge&#x22; data-from=&#x22;E&#x22; data-to=&#x22;G&#x22; data-style=&#x22;solid&#x22; data-arrow-start=&#x22;false&#x22; data-arrow-end=&#x22;true&#x22; points=&#x22;373.4614999999999,863.9149999999998 373.4614999999999,881.9149999999998 373.4614999999999,881.9149999999998 373.4614999999999,899.9149999999998&#x22; fill=&#x22;none&#x22; stroke=&#x22;var(--_line)&#x22; stroke-width=&#x22;1&#x22; marker-end=&#x22;url(#arrowhead)&#x22; />
<polyline class=&#x22;edge&#x22; data-from=&#x22;F&#x22; data-to=&#x22;G&#x22; data-style=&#x22;solid&#x22; data-arrow-start=&#x22;false&#x22; data-arrow-end=&#x22;true&#x22; points=&#x22;536.0364999999999,863.9149999999998 536.0364999999999,881.9149999999998 373.4614999999999,881.9149999999998 373.4614999999999,899.9149999999998&#x22; fill=&#x22;none&#x22; stroke=&#x22;var(--_line)&#x22; stroke-width=&#x22;1&#x22; marker-end=&#x22;url(#arrowhead)&#x22; />
<g class=&#x22;edge-label&#x22; data-from=&#x22;B&#x22; data-to=&#x22;C&#x22; data-label=&#x22;yes&#x22;>
  <rect x=&#x22;103.60000000000001&#x22; y=&#x22;765.7149999999999&#x22; width=&#x22;35.47&#x22; height=&#x22;30.3&#x22; rx=&#x22;2&#x22; ry=&#x22;2&#x22; fill=&#x22;var(--bg)&#x22; stroke=&#x22;var(--_inner-stroke)&#x22; stroke-width=&#x22;1&#x22; />
  <text x=&#x22;121.33500000000001&#x22; y=&#x22;780.8649999999999&#x22; text-anchor=&#x22;middle&#x22; font-size=&#x22;11&#x22; font-weight=&#x22;400&#x22; fill=&#x22;var(--_text-sec)&#x22; dy=&#x22;3.8499999999999996&#x22;>yes</text>
</g>
<g class=&#x22;edge-label&#x22; data-from=&#x22;B&#x22; data-to=&#x22;D&#x22; data-label=&#x22;no&#x22;>
  <rect x=&#x22;439.7489999999999&#x22; y=&#x22;242.31699999999998&#x22; width=&#x22;29.53&#x22; height=&#x22;30.3&#x22; rx=&#x22;2&#x22; ry=&#x22;2&#x22; fill=&#x22;var(--bg)&#x22; stroke=&#x22;var(--_inner-stroke)&#x22; stroke-width=&#x22;1&#x22; />
  <text x=&#x22;454.5139999999999&#x22; y=&#x22;257.467&#x22; text-anchor=&#x22;middle&#x22; font-size=&#x22;11&#x22; font-weight=&#x22;400&#x22; fill=&#x22;var(--_text-sec)&#x22; dy=&#x22;3.8499999999999996&#x22;>no</text>
</g>
<g class=&#x22;edge-label&#x22; data-from=&#x22;D&#x22; data-to=&#x22;E&#x22; data-label=&#x22;yes&#x22;>
  <rect x=&#x22;355.46149999999994&#x22; y=&#x22;741.7149999999999&#x22; width=&#x22;35.47&#x22; height=&#x22;30.3&#x22; rx=&#x22;2&#x22; ry=&#x22;2&#x22; fill=&#x22;var(--bg)&#x22; stroke=&#x22;var(--_inner-stroke)&#x22; stroke-width=&#x22;1&#x22; />
  <text x=&#x22;373.19649999999996&#x22; y=&#x22;756.8649999999999&#x22; text-anchor=&#x22;middle&#x22; font-size=&#x22;11&#x22; font-weight=&#x22;400&#x22; fill=&#x22;var(--_text-sec)&#x22; dy=&#x22;3.8499999999999996&#x22;>yes</text>
</g>
<g class=&#x22;edge-label&#x22; data-from=&#x22;D&#x22; data-to=&#x22;F&#x22; data-label=&#x22;no&#x22;>
  <rect x=&#x22;521.0364999999999&#x22; y=&#x22;765.7149999999999&#x22; width=&#x22;29.53&#x22; height=&#x22;30.3&#x22; rx=&#x22;2&#x22; ry=&#x22;2&#x22; fill=&#x22;var(--bg)&#x22; stroke=&#x22;var(--_inner-stroke)&#x22; stroke-width=&#x22;1&#x22; />
  <text x=&#x22;535.8014999999999&#x22; y=&#x22;780.8649999999999&#x22; text-anchor=&#x22;middle&#x22; font-size=&#x22;11&#x22; font-weight=&#x22;400&#x22; fill=&#x22;var(--_text-sec)&#x22; dy=&#x22;3.8499999999999996&#x22;>no</text>
</g>
<g class=&#x22;node&#x22; data-id=&#x22;A&#x22; data-label=&#x22;more-button&#x22; data-shape=&#x22;rectangle&#x22;>
  <rect x=&#x22;232.743&#x22; y=&#x22;8&#x22; width=&#x22;110.863&#x22; height=&#x22;36.900000000000006&#x22; rx=&#x22;0&#x22; ry=&#x22;0&#x22; fill=&#x22;var(--_node-fill)&#x22; stroke=&#x22;var(--_node-stroke)&#x22; stroke-width=&#x22;0.75&#x22; />
  <text x=&#x22;288.17449999999997&#x22; y=&#x22;26.450000000000003&#x22; text-anchor=&#x22;middle&#x22; font-size=&#x22;13&#x22; font-weight=&#x22;500&#x22; fill=&#x22;var(--_text)&#x22; dy=&#x22;4.55&#x22;>more-button</text>
</g>
<g class=&#x22;node&#x22; data-id=&#x22;B&#x22; data-label=&#x22;isMobile()?&#x22; data-shape=&#x22;diamond&#x22;>
  <polygon points=&#x22;288.1745,92.89999999999999 353.38300000000004,158.1085 288.1745,223.317 222.966,158.1085&#x22; fill=&#x22;var(--_node-fill)&#x22; stroke=&#x22;var(--_node-stroke)&#x22; stroke-width=&#x22;0.75&#x22; />
  <text x=&#x22;288.1745&#x22; y=&#x22;158.1085&#x22; text-anchor=&#x22;middle&#x22; font-size=&#x22;13&#x22; font-weight=&#x22;500&#x22; fill=&#x22;var(--_text)&#x22; dy=&#x22;4.55&#x22;>isMobile()?</text>
</g>
<g class=&#x22;node&#x22; data-id=&#x22;C&#x22; data-label=&#x22;modal Dialog, full viewport height&#x22; data-shape=&#x22;rectangle&#x22;>
  <rect x=&#x22;8&#x22; y=&#x22;827.0149999999999&#x22; width=&#x22;227.20000000000002&#x22; height=&#x22;36.900000000000006&#x22; rx=&#x22;0&#x22; ry=&#x22;0&#x22; fill=&#x22;var(--_node-fill)&#x22; stroke=&#x22;var(--_node-stroke)&#x22; stroke-width=&#x22;0.75&#x22; />
  <text x=&#x22;121.60000000000001&#x22; y=&#x22;845.4649999999999&#x22; text-anchor=&#x22;middle&#x22; font-size=&#x22;13&#x22; font-weight=&#x22;500&#x22; fill=&#x22;var(--_text)&#x22; dy=&#x22;4.55&#x22;>modal Dialog, full viewport height</text>
</g>
<g class=&#x22;node&#x22; data-id=&#x22;D&#x22; data-label=&#x22;enrichedThreshold set and overflow count exceeds it?&#x22; data-shape=&#x22;diamond&#x22;>
  <polygon points=&#x22;454.7489999999999,315.61699999999996 646.2979999999999,507.16599999999994 454.7489999999999,698.7149999999999 263.19999999999993,507.16599999999994&#x22; fill=&#x22;var(--_node-fill)&#x22; stroke=&#x22;var(--_node-stroke)&#x22; stroke-width=&#x22;0.75&#x22; />
  <text x=&#x22;454.7489999999999&#x22; y=&#x22;507.16599999999994&#x22; text-anchor=&#x22;middle&#x22; font-size=&#x22;13&#x22; font-weight=&#x22;500&#x22; fill=&#x22;var(--_text)&#x22; dy=&#x22;4.55&#x22;>enrichedThreshold set and overflow count exceeds it?</text>
</g>
<g class=&#x22;node&#x22; data-id=&#x22;E&#x22; data-label=&#x22;modal Dialog&#x22; data-shape=&#x22;rectangle&#x22;>
  <rect x=&#x22;315.8069999999999&#x22; y=&#x22;827.0149999999999&#x22; width=&#x22;115.30900000000001&#x22; height=&#x22;36.900000000000006&#x22; rx=&#x22;0&#x22; ry=&#x22;0&#x22; fill=&#x22;var(--_node-fill)&#x22; stroke=&#x22;var(--_node-stroke)&#x22; stroke-width=&#x22;0.75&#x22; />
  <text x=&#x22;373.4614999999999&#x22; y=&#x22;845.4649999999999&#x22; text-anchor=&#x22;middle&#x22; font-size=&#x22;13&#x22; font-weight=&#x22;500&#x22; fill=&#x22;var(--_text)&#x22; dy=&#x22;4.55&#x22;>modal Dialog</text>
</g>
<g class=&#x22;node&#x22; data-id=&#x22;F&#x22; data-label=&#x22;anchored Popover&#x22; data-shape=&#x22;rectangle&#x22;>
  <rect x=&#x22;459.116&#x22; y=&#x22;827.0149999999999&#x22; width=&#x22;153.84099999999998&#x22; height=&#x22;36.900000000000006&#x22; rx=&#x22;0&#x22; ry=&#x22;0&#x22; fill=&#x22;var(--_node-fill)&#x22; stroke=&#x22;var(--_node-stroke)&#x22; stroke-width=&#x22;0.75&#x22; />
  <text x=&#x22;536.0364999999999&#x22; y=&#x22;845.4649999999999&#x22; text-anchor=&#x22;middle&#x22; font-size=&#x22;13&#x22; font-weight=&#x22;500&#x22; fill=&#x22;var(--_text)&#x22; dy=&#x22;4.55&#x22;>anchored Popover</text>
</g>
<g class=&#x22;node&#x22; data-id=&#x22;G&#x22; data-label=&#x22;More component&#x22; data-shape=&#x22;rectangle&#x22;>
  <rect x=&#x22;303.5804999999999&#x22; y=&#x22;899.9149999999998&#x22; width=&#x22;139.762&#x22; height=&#x22;36.900000000000006&#x22; rx=&#x22;0&#x22; ry=&#x22;0&#x22; fill=&#x22;var(--_node-fill)&#x22; stroke=&#x22;var(--_node-stroke)&#x22; stroke-width=&#x22;0.75&#x22; />
  <text x=&#x22;373.4614999999999&#x22; y=&#x22;918.3649999999999&#x22; text-anchor=&#x22;middle&#x22; font-size=&#x22;13&#x22; font-weight=&#x22;500&#x22; fill=&#x22;var(--_text)&#x22; dy=&#x22;4.55&#x22;>More component</text>
</g>
</svg>"
  chart="flowchart TD
    A[&#x22;more-button&#x22;] --> B{&#x22;isMobile()?&#x22;}
    B -->|&#x22;yes&#x22;| C[&#x22;modal Dialog, full viewport height&#x22;]
    B -->|&#x22;no&#x22;| D{&#x22;enrichedThreshold set and overflow count exceeds it?&#x22;}
    D -->|&#x22;yes&#x22;| E[&#x22;modal Dialog&#x22;]
    D -->|&#x22;no&#x22;| F[&#x22;anchored Popover&#x22;]
    C --> G[&#x22;More component&#x22;]
    E --> G
    F --> G"
/>

Above 6 overflow filters, \`<More>\` itself grows a facet-name search box, independently of which container it
renders inside — a popover with many facets is otherwise as hard to scan as a sidebar with many facets.

In the popover each facet keeps its header (its title and the chevron that collapses and expands it), without a border
between two facets. Under the search field of an open facet sits the same bar as in a filter button's popover:
**Clear all** and **Apply**, with a **Select all** row above the items of a list or tree facet; a date facet, which has no
search field, shows the bar at its top. The trigger reads
"More" (\`filters.more\`; "Plus" in French, "Mehr" in German), and its accessible name stays "More filters".

The popover can be resized in height, as a filter button's one: a handle on its top edge (which keeps the bottom edge
where it is) and one on its bottom edge (hidden when there is no room under the popover). The handles take the mouse, a
finger and the keyboard: they are focusable separators, Up and Down move them by 16px, Home goes to the smallest height and
End to the largest. The list of facets fills the height it is given and scrolls. From the first resize the popover stays
where it is while it is open, instead of flipping or shifting under the pointer; closing it, or scrolling the page, lets
Floating UI place it again, and the height the user chose is kept. The Dialog (mobile or enriched) is not resizable.

## Recipes [#recipes]

### Escalate to a modal past a threshold [#escalate-to-a-modal-past-a-threshold]

<CodeSample id="more-button-enriched" title="Popover up to 6 overflow filters, Dialog beyond">
  <Lang value="angular">
    \`\`\`ts title="sample.component.ts"
    import { Component } from "@angular/core";
    import { MoreButtonComponent } from "@sinequa/atomic-angular";

    @Component({
      selector: "sample-component",
      imports: [MoreButtonComponent],
      template: \` <more-button [count]="3" [enrichedThreshold]="6" /> \`,
    })
    export class SampleComponent {}
    \`\`\`
  </Lang>
</CodeSample>

### \`<More>\` alone, inside a custom container [#more-alone-inside-a-custom-container]

Reach for \`<more>\` directly (skipping \`<more-button>\`'s own popover/dialog selection) when it needs to
sit inside a container you already control:

<CodeSample id="more-standalone" title="The stacked facets, inside your own overlay">
  <Lang value="angular">
    \`\`\`ts title="sample.component.ts"
    import { Component } from "@angular/core";
    import { MoreComponent } from "@sinequa/atomic-angular";

    @Component({
      selector: "sample-component",
      imports: [MoreComponent],
      template: \`
        <div class="max-h-[60vh] overflow-y-auto">
          <more [count]="3" [hideWhenEmpty]="true" />
        </div>
      \`,
    })
    export class SampleComponent {}
    \`\`\`
  </Lang>
</CodeSample>

## Options [#options]

<TypeTable
  type="{
  count: { type: &#x22;number&#x22;, default: &#x22;2&#x22;, description: &#x22;Filters already shown elsewhere; everything authorized beyond this renders here.&#x22; },
  position: { type: &#x22;Placement&#x22;, default: '&#x22;bottom-end&#x22;', description: &#x22;Desktop popover placement.&#x22; },
  lockPosition: { type: &#x22;boolean&#x22;, default: &#x22;false&#x22; },
  includedFilters: { type: &#x22;string[]&#x22;, default: &#x22;[]&#x22; },
  excludedFilters: { type: &#x22;string[]&#x22;, default: &#x22;[]&#x22; },
  aggregations: { type: &#x22;Aggregation[] | undefined&#x22; },
  homepage: { type: &#x22;boolean&#x22;, default: &#x22;false&#x22; },
  hideWhenEmpty: { type: &#x22;boolean&#x22;, default: &#x22;false&#x22;, description: &#x22;Relayed to every <Aggregation [hideWhenEmpty]> in the overflow list.&#x22; },
  layout: {
    type: '&#x22;drilldown&#x22; | &#x22;accordion&#x22;',
    default: '&#x22;drilldown&#x22;',
    description: &#x22;Collapsible sections, or a list of facets that opens one at a time under a header with a back button.&#x22;,
  },
  applyOnSelect: { type: &#x22;boolean&#x22;, default: &#x22;false&#x22;, description: &#x22;Relayed to every <Aggregation [applyOnSelect]>: a gesture applies at once. In drilldown the opened facet then stays open.&#x22; },
  enrichedThreshold: {
    type: &#x22;number | undefined&#x22;,
    description: &#x22;Above this many overflow filters, escalate the desktop Popover to a modal Dialog. Unset: never escalate, whatever the count.&#x22;,
  },
}"
/>

## Layout [#layout]

By default (\`layout="drilldown"\`, \`moreLayout\` on \`<filters-bar>\`) the container has two screens: the
list of the facets (icon, name, number of values applied, chevron), then the picked facet alone, under a header with a
back button. Both screens have the same height, so the popover does not jump, and the facet's own list is the one
scroller. Applying a facet brings the list back (unless \`applyOnSelect\` is set: the facet then stays open so several
values can be ticked in a row), **Escape** closes the whole popover, the focus moves into the facet when it opens (its
search field, or its name when it has none) and returns to its row on the way back.

The name of a facet is shown in the language of the UI: it goes through \`syslang\`, then the translation, like the name on
a filter button. Add the configured name (\`Companies\`) as a key of the application's dictionary to translate it; a name
without a key is shown as configured. The facet-name search matches the displayed name as well as the configured one.

A facet with nothing to pick and nothing applied stays in the list, dimmed and inert (\`hideWhenEmpty\` removes it).

\`layout="accordion"\` keeps every filter as a collapsible section of one scrolling list. Its facet headers are dressed like
the rows of the list: same height, weight and hover tint, and a focus ring around the whole row (the chevron is the tab
stop), so the two layouts read alike.

When you use \`<more>\` alone, give it a bounded height in a flex column (\`flex h-[60vh] flex-col\`): the facet's own list is
then the one scroller. In a plain \`max-h\` + \`overflow-y-auto\` wrapper it still works, the wrapper scrolling instead.

## Pitfalls [#pitfalls]

<Accordions>
  <Accordion title="The overflow list shows the same facets already visible in the bar">
    \`count\` must match what the bar itself actually shows — typically its own \`filtersCount\` (or the app-wide
    \`FILTERS_BREAKPOINT\` it defaults to). \`<more-button>\` has no way to know what another component rendered; it
    only knows how many to skip.
  </Accordion>

  <Accordion title="The popover grows a search box I didn't ask for">
    Not configurable — it appears automatically past 6 overflow filters (\`SEARCH_THRESHOLD\`), regardless of
    container or \`enrichedThreshold\`. It exists precisely because a long facet list is hard to scan in a popover.
  </Accordion>

  <Accordion title="Setting enrichedThreshold doesn't change anything on mobile">
    Expected — mobile always uses a Dialog that takes the height of the viewport (a bottom sheet left the facet a few lines at 200% zoom), checked first and independently of \`enrichedThreshold\`. That
    input only arbitrates between the desktop Popover and the desktop Dialog.
  </Accordion>
</Accordions>

## What's next [#whats-next]

<Cards>
  <Card title="Filters bar" href="/atomic-angular/filters/filters-bar">
    Where this overflow button is normally mounted from.
  </Card>

  <Card title="Aside filters" href="/atomic-angular/filters/aside-filters">
    The same stacked-facet accordion, in a persistent sidebar instead of an overlay.
  </Card>
</Cards>
`,a={contents:[{heading:void 0,content:'`<more-button>` renders the "More" trigger Filters bar shows once more filters are\nauthorized than fit — its content, `<more>`, is a list of the filters that opens one at a time (or, with\n`layout="accordion"`, the same stacked-facet accordion as Aside filters), shown inside an overlay\ninstead of a persistent sidebar.'},{heading:`minimal-example`,content:"`count` is how many authorized filters are already shown elsewhere (typically the bar's own `filtersCount`) —\n`<more-button>` renders everything **beyond** that."},{heading:`how-it-works`,content:"`<more-button>` picks its container by context, never the same one twice on a given viewport:"},{heading:`how-it-works`,content:"Above 6 overflow filters, `<More>` itself grows a facet-name search box, independently of which container it\nrenders inside — a popover with many facets is otherwise as hard to scan as a sidebar with many facets."},{heading:`how-it-works`,content:`In the popover each facet keeps its header (its title and the chevron that collapses and expands it), without a border
between two facets. Under the search field of an open facet sits the same bar as in a filter button's popover:
**Clear all** and **Apply**, with a **Select all** row above the items of a list or tree facet; a date facet, which has no
search field, shows the bar at its top. The trigger reads
"More" (\`filters.more\`; "Plus" in French, "Mehr" in German), and its accessible name stays "More filters".`},{heading:`how-it-works`,content:`The popover can be resized in height, as a filter button's one: a handle on its top edge (which keeps the bottom edge
where it is) and one on its bottom edge (hidden when there is no room under the popover). The handles take the mouse, a
finger and the keyboard: they are focusable separators, Up and Down move them by 16px, Home goes to the smallest height and
End to the largest. The list of facets fills the height it is given and scrolls. From the first resize the popover stays
where it is while it is open, instead of flipping or shifting under the pointer; closing it, or scrolling the page, lets
Floating UI place it again, and the height the user chose is kept. The Dialog (mobile or enriched) is not resizable.`},{heading:`more-alone-inside-a-custom-container`,content:"Reach for `<more>` directly (skipping `<more-button>`'s own popover/dialog selection) when it needs to\nsit inside a container you already control:"},{heading:`options`,content:`<TypeTable
  type="{
  count: { type: &#x22;number&#x22;, default: &#x22;2&#x22;, description: &#x22;Filters already shown elsewhere; everything authorized beyond this renders here.&#x22; },
  position: { type: &#x22;Placement&#x22;, default: '&#x22;bottom-end&#x22;', description: &#x22;Desktop popover placement.&#x22; },
  lockPosition: { type: &#x22;boolean&#x22;, default: &#x22;false&#x22; },
  includedFilters: { type: &#x22;string[]&#x22;, default: &#x22;[]&#x22; },
  excludedFilters: { type: &#x22;string[]&#x22;, default: &#x22;[]&#x22; },
  aggregations: { type: &#x22;Aggregation[] | undefined&#x22; },
  homepage: { type: &#x22;boolean&#x22;, default: &#x22;false&#x22; },
  hideWhenEmpty: { type: &#x22;boolean&#x22;, default: &#x22;false&#x22;, description: &#x22;Relayed to every <Aggregation [hideWhenEmpty]> in the overflow list.&#x22; },
  layout: {
    type: '&#x22;drilldown&#x22; | &#x22;accordion&#x22;',
    default: '&#x22;drilldown&#x22;',
    description: &#x22;Collapsible sections, or a list of facets that opens one at a time under a header with a back button.&#x22;,
  },
  applyOnSelect: { type: &#x22;boolean&#x22;, default: &#x22;false&#x22;, description: &#x22;Relayed to every <Aggregation [applyOnSelect]>: a gesture applies at once. In drilldown the opened facet then stays open.&#x22; },
  enrichedThreshold: {
    type: &#x22;number | undefined&#x22;,
    description: &#x22;Above this many overflow filters, escalate the desktop Popover to a modal Dialog. Unset: never escalate, whatever the count.&#x22;,
  },
}"
/>`},{heading:`layout`,content:'By default (`layout="drilldown"`, `moreLayout` on `<filters-bar>`) the container has two screens: the\nlist of the facets (icon, name, number of values applied, chevron), then the picked facet alone, under a header with a\nback button. Both screens have the same height, so the popover does not jump, and the facet\'s own list is the one\nscroller. Applying a facet brings the list back (unless `applyOnSelect` is set: the facet then stays open so several\nvalues can be ticked in a row), **Escape** closes the whole popover, the focus moves into the facet when it opens (its\nsearch field, or its name when it has none) and returns to its row on the way back.'},{heading:`layout`,content:"The name of a facet is shown in the language of the UI: it goes through `syslang`, then the translation, like the name on\na filter button. Add the configured name (`Companies`) as a key of the application's dictionary to translate it; a name\nwithout a key is shown as configured. The facet-name search matches the displayed name as well as the configured one."},{heading:`layout`,content:"A facet with nothing to pick and nothing applied stays in the list, dimmed and inert (`hideWhenEmpty` removes it)."},{heading:`layout`,content:`\`layout="accordion"\` keeps every filter as a collapsible section of one scrolling list. Its facet headers are dressed like
the rows of the list: same height, weight and hover tint, and a focus ring around the whole row (the chevron is the tab
stop), so the two layouts read alike.`},{heading:`layout`,content:"When you use `<more>` alone, give it a bounded height in a flex column (`flex h-[60vh] flex-col`): the facet's own list is\nthen the one scroller. In a plain `max-h` + `overflow-y-auto` wrapper it still works, the wrapper scrolling instead."},{heading:`pitfalls`,content:"`count` must match what the bar itself actually shows — typically its own `filtersCount` (or the app-wide\n`FILTERS_BREAKPOINT` it defaults to). `<more-button>` has no way to know what another component rendered; it\nonly knows how many to skip."},{heading:`pitfalls`,content:"Not configurable — it appears automatically past 6 overflow filters (`SEARCH_THRESHOLD`), regardless of\ncontainer or `enrichedThreshold`. It exists precisely because a long facet list is hard to scan in a popover."},{heading:`pitfalls`,content:"Expected — mobile always uses a Dialog that takes the height of the viewport (a bottom sheet left the facet a few lines at 200% zoom), checked first and independently of `enrichedThreshold`. That\ninput only arbitrates between the desktop Popover and the desktop Dialog."},{heading:`whats-next`,content:`Where this overflow button is normally mounted from.`},{heading:`whats-next`,content:`The same stacked-facet accordion, in a persistent sidebar instead of an overlay.`}],headings:[{id:`minimal-example`,content:`Minimal example`},{id:`how-it-works`,content:`How it works`},{id:`recipes`,content:`Recipes`},{id:`escalate-to-a-modal-past-a-threshold`,content:`Escalate to a modal past a threshold`},{id:`more-alone-inside-a-custom-container`,content:"`<More>` alone, inside a custom container"},{id:`options`,content:`Options`},{id:`layout`,content:`Layout`},{id:`pitfalls`,content:`Pitfalls`},{id:`whats-next`,content:`What's next`}]},o=[{depth:2,url:`#minimal-example`,title:(0,n.jsx)(n.Fragment,{children:`Minimal example`})},{depth:2,url:`#how-it-works`,title:(0,n.jsx)(n.Fragment,{children:`How it works`})},{depth:2,url:`#recipes`,title:(0,n.jsx)(n.Fragment,{children:`Recipes`})},{depth:3,url:`#escalate-to-a-modal-past-a-threshold`,title:(0,n.jsx)(n.Fragment,{children:`Escalate to a modal past a threshold`})},{depth:3,url:`#more-alone-inside-a-custom-container`,title:(0,n.jsxs)(n.Fragment,{children:[(0,n.jsx)(`code`,{children:`<More>`}),` alone, inside a custom container`]})},{depth:2,url:`#options`,title:(0,n.jsx)(n.Fragment,{children:`Options`})},{depth:2,url:`#layout`,title:(0,n.jsx)(n.Fragment,{children:`Layout`})},{depth:2,url:`#pitfalls`,title:(0,n.jsx)(n.Fragment,{children:`Pitfalls`})},{depth:2,url:`#whats-next`,title:(0,n.jsx)(n.Fragment,{children:`What's next`})}];function s(e){let t={a:`a`,code:`code`,h2:`h2`,h3:`h3`,p:`p`,pre:`pre`,span:`span`,strong:`strong`,...e.components},{Accordion:r,Accordions:i,Card:a,Cards:o,CodeSample:s,Lang:c,Mermaid:u,TypeTable:d}=t;return r||l(`Accordion`,!0),i||l(`Accordions`,!0),a||l(`Card`,!0),o||l(`Cards`,!0),s||l(`CodeSample`,!0),c||l(`Lang`,!0),u||l(`Mermaid`,!0),d||l(`TypeTable`,!0),(0,n.jsxs)(n.Fragment,{children:[(0,n.jsxs)(t.p,{children:[(0,n.jsx)(t.code,{children:`<more-button>`}),` renders the "More" trigger `,(0,n.jsx)(t.a,{href:`/atomic-angular/filters/filters-bar`,children:`Filters bar`}),` shows once more filters are
authorized than fit — its content, `,(0,n.jsx)(t.code,{children:`<more>`}),`, is a list of the filters that opens one at a time (or, with
`,(0,n.jsx)(t.code,{children:`layout="accordion"`}),`, the same stacked-facet accordion as `,(0,n.jsx)(t.a,{href:`/atomic-angular/filters/aside-filters`,children:`Aside filters`}),`), shown inside an overlay
instead of a persistent sidebar.`]}),`
`,(0,n.jsx)(t.h2,{id:`minimal-example`,children:`Minimal example`}),`
`,(0,n.jsx)(s,{id:`more-button-basic`,title:`The overflow button, standalone`,children:(0,n.jsx)(c,{value:`angular`,children:(0,n.jsx)(n.Fragment,{children:(0,n.jsx)(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-light":`#24292e`,"--shiki-dark":`#e1e4e8`,"--shiki-light-bg":`#fff`,"--shiki-dark-bg":`#24292e`},tabIndex:`0`,title:`sample.component.ts`,icon:`<svg viewBox="0 0 24 24"><path d="M1.125 0C.502 0 0 .502 0 1.125v21.75C0 23.498.502 24 1.125 24h21.75c.623 0 1.125-.502 1.125-1.125V1.125C24 .502 23.498 0 22.875 0zm17.363 9.75c.612 0 1.154.037 1.627.111a6.38 6.38 0 0 1 1.306.34v2.458a3.95 3.95 0 0 0-.643-.361 5.093 5.093 0 0 0-.717-.26 5.453 5.453 0 0 0-1.426-.2c-.3 0-.573.028-.819.086a2.1 2.1 0 0 0-.623.242c-.17.104-.3.229-.393.374a.888.888 0 0 0-.14.49c0 .196.053.373.156.529.104.156.252.304.443.444s.423.276.696.41c.273.135.582.274.926.416.47.197.892.407 1.266.628.374.222.695.473.963.753.268.279.472.598.614.957.142.359.214.776.214 1.253 0 .657-.125 1.21-.373 1.656a3.033 3.033 0 0 1-1.012 1.085 4.38 4.38 0 0 1-1.487.596c-.566.12-1.163.18-1.79.18a9.916 9.916 0 0 1-1.84-.164 5.544 5.544 0 0 1-1.512-.493v-2.63a5.033 5.033 0 0 0 3.237 1.2c.333 0 .624-.03.872-.09.249-.06.456-.144.623-.25.166-.108.29-.234.373-.38a1.023 1.023 0 0 0-.074-1.089 2.12 2.12 0 0 0-.537-.5 5.597 5.597 0 0 0-.807-.444 27.72 27.72 0 0 0-1.007-.436c-.918-.383-1.602-.852-2.053-1.405-.45-.553-.676-1.222-.676-2.005 0-.614.123-1.141.369-1.582.246-.441.58-.804 1.004-1.089a4.494 4.494 0 0 1 1.47-.629 7.536 7.536 0 0 1 1.77-.201zm-15.113.188h9.563v2.166H9.506v9.646H6.789v-9.646H3.375z" fill="currentColor" /></svg>`,children:(0,n.jsxs)(t.code,{children:[(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`import`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` { Component } `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`from`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:` "@angular/core"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`;`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`import`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` { MoreButtonComponent } `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`from`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:` "@sinequa/atomic-angular"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`;`})]}),`
`,(0,n.jsx)(t.span,{className:`line`}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`@`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:`Component`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`({`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`  selector: `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`"sample-component"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`,`})]}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`  imports: [MoreButtonComponent],`})}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`  template: `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:'` <more-button [count]="3" /> `'}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`,`})]}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`})`})}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`export`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:` class`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:` SampleComponent`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` {}`})]})]})})})})}),`
`,(0,n.jsxs)(t.p,{children:[(0,n.jsx)(t.code,{children:`count`}),` is how many authorized filters are already shown elsewhere (typically the bar's own `,(0,n.jsx)(t.code,{children:`filtersCount`}),`) —
`,(0,n.jsx)(t.code,{children:`<more-button>`}),` renders everything `,(0,n.jsx)(t.strong,{children:`beyond`}),` that.`]}),`
`,(0,n.jsx)(t.h2,{id:`how-it-works`,children:`How it works`}),`
`,(0,n.jsxs)(t.p,{children:[(0,n.jsx)(t.code,{children:`<more-button>`}),` picks its container by context, never the same one twice on a given viewport:`]}),`
`,(0,n.jsx)(u,{svg:`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 654.2979999999999 947.9149999999998" width="654.2979999999999" height="947.9149999999998" style="--bg:var(--color-fd-card);--fg:var(--color-fd-foreground);--line:var(--color-fd-muted-foreground);--accent:var(--color-fd-primary);--muted:var(--color-fd-muted-foreground);--surface:var(--color-fd-secondary);--border:color-mix(in oklab, var(--color-fd-muted-foreground) 70%, var(--color-fd-border))">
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
<polyline class="edge" data-from="A" data-to="B" data-style="solid" data-arrow-start="false" data-arrow-end="true" points="288.17449999999997,44.900000000000006 288.17449999999997,92.90000000000006" fill="none" stroke="var(--_line)" stroke-width="1" marker-end="url(#arrowhead)" />
<polyline class="edge" data-from="B" data-to="C" data-style="solid" data-arrow-start="false" data-arrow-end="true" data-label="yes" points="266.43833333333333,201.58083333333332 266.43833333333333,303.617 121.60000000000001,303.617 121.60000000000001,827.0149999999999" fill="none" stroke="var(--_line)" stroke-width="1" marker-end="url(#arrowhead)" />
<polyline class="edge" data-from="B" data-to="D" data-style="solid" data-arrow-start="false" data-arrow-end="true" data-label="no" points="309.91066666666666,201.58083333333337 309.91066666666666,235.317 454.7489999999999,235.317 454.7489999999999,315.617" fill="none" stroke="var(--_line)" stroke-width="1" marker-end="url(#arrowhead)" />
<polyline class="edge" data-from="D" data-to="E" data-style="solid" data-arrow-start="false" data-arrow-end="true" data-label="yes" points="390.8993333333333,634.8653333333333 390.8993333333333,734.7149999999999 373.46149999999994,734.7149999999999 373.4614999999999,827.0149999999999" fill="none" stroke="var(--_line)" stroke-width="1" marker-end="url(#arrowhead)" />
<polyline class="edge" data-from="D" data-to="F" data-style="solid" data-arrow-start="false" data-arrow-end="true" data-label="no" points="518.5986666666666,634.8653333333332 518.5986666666666,758.7149999999999 536.0364999999999,758.7149999999999 536.0364999999999,827.0149999999999" fill="none" stroke="var(--_line)" stroke-width="1" marker-end="url(#arrowhead)" />
<polyline class="edge" data-from="C" data-to="G" data-style="solid" data-arrow-start="false" data-arrow-end="true" points="121.60000000000001,863.9149999999998 121.60000000000001,881.9149999999998 373.4614999999999,881.9149999999998 373.4614999999999,899.9149999999998" fill="none" stroke="var(--_line)" stroke-width="1" marker-end="url(#arrowhead)" />
<polyline class="edge" data-from="E" data-to="G" data-style="solid" data-arrow-start="false" data-arrow-end="true" points="373.4614999999999,863.9149999999998 373.4614999999999,881.9149999999998 373.4614999999999,881.9149999999998 373.4614999999999,899.9149999999998" fill="none" stroke="var(--_line)" stroke-width="1" marker-end="url(#arrowhead)" />
<polyline class="edge" data-from="F" data-to="G" data-style="solid" data-arrow-start="false" data-arrow-end="true" points="536.0364999999999,863.9149999999998 536.0364999999999,881.9149999999998 373.4614999999999,881.9149999999998 373.4614999999999,899.9149999999998" fill="none" stroke="var(--_line)" stroke-width="1" marker-end="url(#arrowhead)" />
<g class="edge-label" data-from="B" data-to="C" data-label="yes">
  <rect x="103.60000000000001" y="765.7149999999999" width="35.47" height="30.3" rx="2" ry="2" fill="var(--bg)" stroke="var(--_inner-stroke)" stroke-width="1" />
  <text x="121.33500000000001" y="780.8649999999999" text-anchor="middle" font-size="11" font-weight="400" fill="var(--_text-sec)" dy="3.8499999999999996">yes</text>
</g>
<g class="edge-label" data-from="B" data-to="D" data-label="no">
  <rect x="439.7489999999999" y="242.31699999999998" width="29.53" height="30.3" rx="2" ry="2" fill="var(--bg)" stroke="var(--_inner-stroke)" stroke-width="1" />
  <text x="454.5139999999999" y="257.467" text-anchor="middle" font-size="11" font-weight="400" fill="var(--_text-sec)" dy="3.8499999999999996">no</text>
</g>
<g class="edge-label" data-from="D" data-to="E" data-label="yes">
  <rect x="355.46149999999994" y="741.7149999999999" width="35.47" height="30.3" rx="2" ry="2" fill="var(--bg)" stroke="var(--_inner-stroke)" stroke-width="1" />
  <text x="373.19649999999996" y="756.8649999999999" text-anchor="middle" font-size="11" font-weight="400" fill="var(--_text-sec)" dy="3.8499999999999996">yes</text>
</g>
<g class="edge-label" data-from="D" data-to="F" data-label="no">
  <rect x="521.0364999999999" y="765.7149999999999" width="29.53" height="30.3" rx="2" ry="2" fill="var(--bg)" stroke="var(--_inner-stroke)" stroke-width="1" />
  <text x="535.8014999999999" y="780.8649999999999" text-anchor="middle" font-size="11" font-weight="400" fill="var(--_text-sec)" dy="3.8499999999999996">no</text>
</g>
<g class="node" data-id="A" data-label="more-button" data-shape="rectangle">
  <rect x="232.743" y="8" width="110.863" height="36.900000000000006" rx="0" ry="0" fill="var(--_node-fill)" stroke="var(--_node-stroke)" stroke-width="0.75" />
  <text x="288.17449999999997" y="26.450000000000003" text-anchor="middle" font-size="13" font-weight="500" fill="var(--_text)" dy="4.55">more-button</text>
</g>
<g class="node" data-id="B" data-label="isMobile()?" data-shape="diamond">
  <polygon points="288.1745,92.89999999999999 353.38300000000004,158.1085 288.1745,223.317 222.966,158.1085" fill="var(--_node-fill)" stroke="var(--_node-stroke)" stroke-width="0.75" />
  <text x="288.1745" y="158.1085" text-anchor="middle" font-size="13" font-weight="500" fill="var(--_text)" dy="4.55">isMobile()?</text>
</g>
<g class="node" data-id="C" data-label="modal Dialog, full viewport height" data-shape="rectangle">
  <rect x="8" y="827.0149999999999" width="227.20000000000002" height="36.900000000000006" rx="0" ry="0" fill="var(--_node-fill)" stroke="var(--_node-stroke)" stroke-width="0.75" />
  <text x="121.60000000000001" y="845.4649999999999" text-anchor="middle" font-size="13" font-weight="500" fill="var(--_text)" dy="4.55">modal Dialog, full viewport height</text>
</g>
<g class="node" data-id="D" data-label="enrichedThreshold set and overflow count exceeds it?" data-shape="diamond">
  <polygon points="454.7489999999999,315.61699999999996 646.2979999999999,507.16599999999994 454.7489999999999,698.7149999999999 263.19999999999993,507.16599999999994" fill="var(--_node-fill)" stroke="var(--_node-stroke)" stroke-width="0.75" />
  <text x="454.7489999999999" y="507.16599999999994" text-anchor="middle" font-size="13" font-weight="500" fill="var(--_text)" dy="4.55">enrichedThreshold set and overflow count exceeds it?</text>
</g>
<g class="node" data-id="E" data-label="modal Dialog" data-shape="rectangle">
  <rect x="315.8069999999999" y="827.0149999999999" width="115.30900000000001" height="36.900000000000006" rx="0" ry="0" fill="var(--_node-fill)" stroke="var(--_node-stroke)" stroke-width="0.75" />
  <text x="373.4614999999999" y="845.4649999999999" text-anchor="middle" font-size="13" font-weight="500" fill="var(--_text)" dy="4.55">modal Dialog</text>
</g>
<g class="node" data-id="F" data-label="anchored Popover" data-shape="rectangle">
  <rect x="459.116" y="827.0149999999999" width="153.84099999999998" height="36.900000000000006" rx="0" ry="0" fill="var(--_node-fill)" stroke="var(--_node-stroke)" stroke-width="0.75" />
  <text x="536.0364999999999" y="845.4649999999999" text-anchor="middle" font-size="13" font-weight="500" fill="var(--_text)" dy="4.55">anchored Popover</text>
</g>
<g class="node" data-id="G" data-label="More component" data-shape="rectangle">
  <rect x="303.5804999999999" y="899.9149999999998" width="139.762" height="36.900000000000006" rx="0" ry="0" fill="var(--_node-fill)" stroke="var(--_node-stroke)" stroke-width="0.75" />
  <text x="373.4614999999999" y="918.3649999999999" text-anchor="middle" font-size="13" font-weight="500" fill="var(--_text)" dy="4.55">More component</text>
</g>
</svg>`,chart:`flowchart TD
    A["more-button"] --> B{"isMobile()?"}
    B -->|"yes"| C["modal Dialog, full viewport height"]
    B -->|"no"| D{"enrichedThreshold set and overflow count exceeds it?"}
    D -->|"yes"| E["modal Dialog"]
    D -->|"no"| F["anchored Popover"]
    C --> G["More component"]
    E --> G
    F --> G`}),`
`,(0,n.jsxs)(t.p,{children:[`Above 6 overflow filters, `,(0,n.jsx)(t.code,{children:`<More>`}),` itself grows a facet-name search box, independently of which container it
renders inside — a popover with many facets is otherwise as hard to scan as a sidebar with many facets.`]}),`
`,(0,n.jsxs)(t.p,{children:[`In the popover each facet keeps its header (its title and the chevron that collapses and expands it), without a border
between two facets. Under the search field of an open facet sits the same bar as in a filter button's popover:
`,(0,n.jsx)(t.strong,{children:`Clear all`}),` and `,(0,n.jsx)(t.strong,{children:`Apply`}),`, with a `,(0,n.jsx)(t.strong,{children:`Select all`}),` row above the items of a list or tree facet; a date facet, which has no
search field, shows the bar at its top. The trigger reads
"More" (`,(0,n.jsx)(t.code,{children:`filters.more`}),`; "Plus" in French, "Mehr" in German), and its accessible name stays "More filters".`]}),`
`,(0,n.jsx)(t.p,{children:`The popover can be resized in height, as a filter button's one: a handle on its top edge (which keeps the bottom edge
where it is) and one on its bottom edge (hidden when there is no room under the popover). The handles take the mouse, a
finger and the keyboard: they are focusable separators, Up and Down move them by 16px, Home goes to the smallest height and
End to the largest. The list of facets fills the height it is given and scrolls. From the first resize the popover stays
where it is while it is open, instead of flipping or shifting under the pointer; closing it, or scrolling the page, lets
Floating UI place it again, and the height the user chose is kept. The Dialog (mobile or enriched) is not resizable.`}),`
`,(0,n.jsx)(t.h2,{id:`recipes`,children:`Recipes`}),`
`,(0,n.jsx)(t.h3,{id:`escalate-to-a-modal-past-a-threshold`,children:`Escalate to a modal past a threshold`}),`
`,(0,n.jsx)(s,{id:`more-button-enriched`,title:`Popover up to 6 overflow filters, Dialog beyond`,children:(0,n.jsx)(c,{value:`angular`,children:(0,n.jsx)(n.Fragment,{children:(0,n.jsx)(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-light":`#24292e`,"--shiki-dark":`#e1e4e8`,"--shiki-light-bg":`#fff`,"--shiki-dark-bg":`#24292e`},tabIndex:`0`,title:`sample.component.ts`,icon:`<svg viewBox="0 0 24 24"><path d="M1.125 0C.502 0 0 .502 0 1.125v21.75C0 23.498.502 24 1.125 24h21.75c.623 0 1.125-.502 1.125-1.125V1.125C24 .502 23.498 0 22.875 0zm17.363 9.75c.612 0 1.154.037 1.627.111a6.38 6.38 0 0 1 1.306.34v2.458a3.95 3.95 0 0 0-.643-.361 5.093 5.093 0 0 0-.717-.26 5.453 5.453 0 0 0-1.426-.2c-.3 0-.573.028-.819.086a2.1 2.1 0 0 0-.623.242c-.17.104-.3.229-.393.374a.888.888 0 0 0-.14.49c0 .196.053.373.156.529.104.156.252.304.443.444s.423.276.696.41c.273.135.582.274.926.416.47.197.892.407 1.266.628.374.222.695.473.963.753.268.279.472.598.614.957.142.359.214.776.214 1.253 0 .657-.125 1.21-.373 1.656a3.033 3.033 0 0 1-1.012 1.085 4.38 4.38 0 0 1-1.487.596c-.566.12-1.163.18-1.79.18a9.916 9.916 0 0 1-1.84-.164 5.544 5.544 0 0 1-1.512-.493v-2.63a5.033 5.033 0 0 0 3.237 1.2c.333 0 .624-.03.872-.09.249-.06.456-.144.623-.25.166-.108.29-.234.373-.38a1.023 1.023 0 0 0-.074-1.089 2.12 2.12 0 0 0-.537-.5 5.597 5.597 0 0 0-.807-.444 27.72 27.72 0 0 0-1.007-.436c-.918-.383-1.602-.852-2.053-1.405-.45-.553-.676-1.222-.676-2.005 0-.614.123-1.141.369-1.582.246-.441.58-.804 1.004-1.089a4.494 4.494 0 0 1 1.47-.629 7.536 7.536 0 0 1 1.77-.201zm-15.113.188h9.563v2.166H9.506v9.646H6.789v-9.646H3.375z" fill="currentColor" /></svg>`,children:(0,n.jsxs)(t.code,{children:[(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`import`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` { Component } `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`from`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:` "@angular/core"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`;`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`import`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` { MoreButtonComponent } `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`from`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:` "@sinequa/atomic-angular"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`;`})]}),`
`,(0,n.jsx)(t.span,{className:`line`}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`@`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:`Component`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`({`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`  selector: `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`"sample-component"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`,`})]}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`  imports: [MoreButtonComponent],`})}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`  template: `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:'` <more-button [count]="3" [enrichedThreshold]="6" /> `'}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`,`})]}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`})`})}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`export`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:` class`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:` SampleComponent`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` {}`})]})]})})})})}),`
`,(0,n.jsxs)(t.h3,{id:`more-alone-inside-a-custom-container`,children:[(0,n.jsx)(t.code,{children:`<More>`}),` alone, inside a custom container`]}),`
`,(0,n.jsxs)(t.p,{children:[`Reach for `,(0,n.jsx)(t.code,{children:`<more>`}),` directly (skipping `,(0,n.jsx)(t.code,{children:`<more-button>`}),`'s own popover/dialog selection) when it needs to
sit inside a container you already control:`]}),`
`,(0,n.jsx)(s,{id:`more-standalone`,title:`The stacked facets, inside your own overlay`,children:(0,n.jsx)(c,{value:`angular`,children:(0,n.jsx)(n.Fragment,{children:(0,n.jsx)(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-light":`#24292e`,"--shiki-dark":`#e1e4e8`,"--shiki-light-bg":`#fff`,"--shiki-dark-bg":`#24292e`},tabIndex:`0`,title:`sample.component.ts`,icon:`<svg viewBox="0 0 24 24"><path d="M1.125 0C.502 0 0 .502 0 1.125v21.75C0 23.498.502 24 1.125 24h21.75c.623 0 1.125-.502 1.125-1.125V1.125C24 .502 23.498 0 22.875 0zm17.363 9.75c.612 0 1.154.037 1.627.111a6.38 6.38 0 0 1 1.306.34v2.458a3.95 3.95 0 0 0-.643-.361 5.093 5.093 0 0 0-.717-.26 5.453 5.453 0 0 0-1.426-.2c-.3 0-.573.028-.819.086a2.1 2.1 0 0 0-.623.242c-.17.104-.3.229-.393.374a.888.888 0 0 0-.14.49c0 .196.053.373.156.529.104.156.252.304.443.444s.423.276.696.41c.273.135.582.274.926.416.47.197.892.407 1.266.628.374.222.695.473.963.753.268.279.472.598.614.957.142.359.214.776.214 1.253 0 .657-.125 1.21-.373 1.656a3.033 3.033 0 0 1-1.012 1.085 4.38 4.38 0 0 1-1.487.596c-.566.12-1.163.18-1.79.18a9.916 9.916 0 0 1-1.84-.164 5.544 5.544 0 0 1-1.512-.493v-2.63a5.033 5.033 0 0 0 3.237 1.2c.333 0 .624-.03.872-.09.249-.06.456-.144.623-.25.166-.108.29-.234.373-.38a1.023 1.023 0 0 0-.074-1.089 2.12 2.12 0 0 0-.537-.5 5.597 5.597 0 0 0-.807-.444 27.72 27.72 0 0 0-1.007-.436c-.918-.383-1.602-.852-2.053-1.405-.45-.553-.676-1.222-.676-2.005 0-.614.123-1.141.369-1.582.246-.441.58-.804 1.004-1.089a4.494 4.494 0 0 1 1.47-.629 7.536 7.536 0 0 1 1.77-.201zm-15.113.188h9.563v2.166H9.506v9.646H6.789v-9.646H3.375z" fill="currentColor" /></svg>`,children:(0,n.jsxs)(t.code,{children:[(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`import`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` { Component } `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`from`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:` "@angular/core"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`;`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`import`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` { MoreComponent } `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`from`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:` "@sinequa/atomic-angular"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`;`})]}),`
`,(0,n.jsx)(t.span,{className:`line`}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`@`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:`Component`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`({`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`  selector: `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`"sample-component"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`,`})]}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`  imports: [MoreComponent],`})}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`  template: `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:"`"})]}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`    <div class="max-h-[60vh] overflow-y-auto">`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`      <more [count]="3" [hideWhenEmpty]="true" />`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`    </div>`})}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:"  `"}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`,`})]}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`})`})}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`export`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:` class`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:` SampleComponent`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` {}`})]})]})})})})}),`
`,(0,n.jsx)(t.h2,{id:`options`,children:`Options`}),`
`,(0,n.jsx)(d,{type:{count:{type:`number`,default:`2`,description:`Filters already shown elsewhere; everything authorized beyond this renders here.`},position:{type:`Placement`,default:`"bottom-end"`,description:`Desktop popover placement.`},lockPosition:{type:`boolean`,default:`false`},includedFilters:{type:`string[]`,default:`[]`},excludedFilters:{type:`string[]`,default:`[]`},aggregations:{type:`Aggregation[] | undefined`},homepage:{type:`boolean`,default:`false`},hideWhenEmpty:{type:`boolean`,default:`false`,description:`Relayed to every <Aggregation [hideWhenEmpty]> in the overflow list.`},layout:{type:`"drilldown" | "accordion"`,default:`"drilldown"`,description:`Collapsible sections, or a list of facets that opens one at a time under a header with a back button.`},applyOnSelect:{type:`boolean`,default:`false`,description:`Relayed to every <Aggregation [applyOnSelect]>: a gesture applies at once. In drilldown the opened facet then stays open.`},enrichedThreshold:{type:`number | undefined`,description:`Above this many overflow filters, escalate the desktop Popover to a modal Dialog. Unset: never escalate, whatever the count.`}}}),`
`,(0,n.jsx)(t.h2,{id:`layout`,children:`Layout`}),`
`,(0,n.jsxs)(t.p,{children:[`By default (`,(0,n.jsx)(t.code,{children:`layout="drilldown"`}),`, `,(0,n.jsx)(t.code,{children:`moreLayout`}),` on `,(0,n.jsx)(t.code,{children:`<filters-bar>`}),`) the container has two screens: the
list of the facets (icon, name, number of values applied, chevron), then the picked facet alone, under a header with a
back button. Both screens have the same height, so the popover does not jump, and the facet's own list is the one
scroller. Applying a facet brings the list back (unless `,(0,n.jsx)(t.code,{children:`applyOnSelect`}),` is set: the facet then stays open so several
values can be ticked in a row), `,(0,n.jsx)(t.strong,{children:`Escape`}),` closes the whole popover, the focus moves into the facet when it opens (its
search field, or its name when it has none) and returns to its row on the way back.`]}),`
`,(0,n.jsxs)(t.p,{children:[`The name of a facet is shown in the language of the UI: it goes through `,(0,n.jsx)(t.code,{children:`syslang`}),`, then the translation, like the name on
a filter button. Add the configured name (`,(0,n.jsx)(t.code,{children:`Companies`}),`) as a key of the application's dictionary to translate it; a name
without a key is shown as configured. The facet-name search matches the displayed name as well as the configured one.`]}),`
`,(0,n.jsxs)(t.p,{children:[`A facet with nothing to pick and nothing applied stays in the list, dimmed and inert (`,(0,n.jsx)(t.code,{children:`hideWhenEmpty`}),` removes it).`]}),`
`,(0,n.jsxs)(t.p,{children:[(0,n.jsx)(t.code,{children:`layout="accordion"`}),` keeps every filter as a collapsible section of one scrolling list. Its facet headers are dressed like
the rows of the list: same height, weight and hover tint, and a focus ring around the whole row (the chevron is the tab
stop), so the two layouts read alike.`]}),`
`,(0,n.jsxs)(t.p,{children:[`When you use `,(0,n.jsx)(t.code,{children:`<more>`}),` alone, give it a bounded height in a flex column (`,(0,n.jsx)(t.code,{children:`flex h-[60vh] flex-col`}),`): the facet's own list is
then the one scroller. In a plain `,(0,n.jsx)(t.code,{children:`max-h`}),` + `,(0,n.jsx)(t.code,{children:`overflow-y-auto`}),` wrapper it still works, the wrapper scrolling instead.`]}),`
`,(0,n.jsx)(t.h2,{id:`pitfalls`,children:`Pitfalls`}),`
`,(0,n.jsxs)(i,{children:[(0,n.jsx)(r,{title:`The overflow list shows the same facets already visible in the bar`,children:(0,n.jsxs)(t.p,{children:[(0,n.jsx)(t.code,{children:`count`}),` must match what the bar itself actually shows — typically its own `,(0,n.jsx)(t.code,{children:`filtersCount`}),` (or the app-wide
`,(0,n.jsx)(t.code,{children:`FILTERS_BREAKPOINT`}),` it defaults to). `,(0,n.jsx)(t.code,{children:`<more-button>`}),` has no way to know what another component rendered; it
only knows how many to skip.`]})}),(0,n.jsx)(r,{title:`The popover grows a search box I didn't ask for`,children:(0,n.jsxs)(t.p,{children:[`Not configurable — it appears automatically past 6 overflow filters (`,(0,n.jsx)(t.code,{children:`SEARCH_THRESHOLD`}),`), regardless of
container or `,(0,n.jsx)(t.code,{children:`enrichedThreshold`}),`. It exists precisely because a long facet list is hard to scan in a popover.`]})}),(0,n.jsx)(r,{title:`Setting enrichedThreshold doesn't change anything on mobile`,children:(0,n.jsxs)(t.p,{children:[`Expected — mobile always uses a Dialog that takes the height of the viewport (a bottom sheet left the facet a few lines at 200% zoom), checked first and independently of `,(0,n.jsx)(t.code,{children:`enrichedThreshold`}),`. That
input only arbitrates between the desktop Popover and the desktop Dialog.`]})})]}),`
`,(0,n.jsx)(t.h2,{id:`whats-next`,children:`What's next`}),`
`,(0,n.jsxs)(o,{children:[(0,n.jsx)(a,{title:`Filters bar`,href:`/atomic-angular/filters/filters-bar`,children:(0,n.jsx)(t.p,{children:`Where this overflow button is normally mounted from.`})}),(0,n.jsx)(a,{title:`Aside filters`,href:`/atomic-angular/filters/aside-filters`,children:(0,n.jsx)(t.p,{children:`The same stacked-facet accordion, in a persistent sidebar instead of an overlay.`})})]})]})}function c(e={}){let{wrapper:t}=e.components||{};return t?(0,n.jsx)(t,{...e,children:(0,n.jsx)(s,{...e})}):s(e)}function l(e,t){throw Error(`Expected `+(t?`component`:`object`)+" `"+e+"` to be defined: you likely forgot to import, pass, or provide it.")}export{i as _markdown,c as default,r as frontmatter,a as structuredData,o as toc};