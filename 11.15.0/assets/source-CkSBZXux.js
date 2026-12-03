import{r as e}from"./rolldown-runtime-XKyaHtl9.js";import{t}from"./jsx-runtime-LKYXHABd.js";var n=e(t()),r={title:`Toggle`,description:`A pill-shaped pressed/unpressed button, standalone or grouped into a segmented control built on @angular/aria/toolbar.`,icon:`ToggleLeft`},i=`

\`Toggle\` is a pill-shaped pressed/unpressed button. Used alone it is a self-contained two-way \`[(pressed)]\`
control; nested inside a \`ToggleGroup\` it becomes an item of a segmented control — \`single\` (exclusive, like a
radio group) or \`multi\` (independent selections).

## Minimal example [#minimal-example]

<CodeSample id="toggle-basic" title="A standalone favourite toggle">
  <Lang value="angular">
    \`\`\`ts title="favorite-toggle.component.ts"
    import { Component, signal } from "@angular/core";
    import { ToggleComponent, TOGGLE_ICON_CLASS, TOGGLE_LABEL_CLASS } from "@sinequa/galactik";

    @Component({
      selector: "favorite-toggle",
      imports: [ToggleComponent],
      template: \`
        <Toggle variant="multi" [(pressed)]="bookmarked">
          <span [class]="iconClass">★</span>
          <span [class]="labelClass">Favorite</span>
        </Toggle>
      \`,
    })
    export class FavoriteToggleComponent {
      bookmarked = signal(false);
      protected readonly iconClass = TOGGLE_ICON_CLASS;
      protected readonly labelClass = TOGGLE_LABEL_CLASS;
    }
    \`\`\`
  </Lang>
</CodeSample>

## How it works [#how-it-works]

\`Toggle\` (standalone) and \`Toggle[value]\` (grouped item) are two distinct components sharing the \`Toggle\`/
\`toggle\` tag name, discriminated by the presence of the \`value\` attribute. Grouped items require an ancestor
\`<ToggleGroup>\` — its selection model comes entirely from \`@angular/aria/toolbar\` (roving tabindex, arrow keys,
typeahead, all free).

<Mermaid
  svg="<svg xmlns=&#x22;http://www.w3.org/2000/svg&#x22; viewBox=&#x22;0 0 528.655 209.2&#x22; width=&#x22;528.655&#x22; height=&#x22;209.2&#x22; style=&#x22;--bg:var(--color-fd-card);--fg:var(--color-fd-foreground);--line:var(--color-fd-muted-foreground);--accent:var(--color-fd-primary);--muted:var(--color-fd-muted-foreground);--surface:var(--color-fd-secondary);--border:color-mix(in oklab, var(--color-fd-muted-foreground) 70%, var(--color-fd-border))&#x22;>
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
<polyline class=&#x22;edge&#x22; data-from=&#x22;User&#x22; data-to=&#x22;ToggleItem&#x22; data-style=&#x22;solid&#x22; data-arrow-start=&#x22;false&#x22; data-arrow-end=&#x22;true&#x22; data-label=&#x22;click / arrow keys&#x22; points=&#x22;54.5,44.900000000000006 54.5,149.2 293.13100000000003,149.2 293.13100000000003,161.2&#x22; fill=&#x22;none&#x22; stroke=&#x22;var(--_line)&#x22; stroke-width=&#x22;1&#x22; marker-end=&#x22;url(#arrowhead)&#x22; />
<polyline class=&#x22;edge&#x22; data-from=&#x22;ToggleItem&#x22; data-to=&#x22;ToggleGroup&#x22; data-style=&#x22;solid&#x22; data-arrow-start=&#x22;false&#x22; data-arrow-end=&#x22;true&#x22; data-label=&#x22;ToolbarWidget selection&#x22; points=&#x22;323.99600000000004,161.2 323.99600000000004,80.9 341.2610000000001,80.9 341.2610000000001,44.900000000000006&#x22; fill=&#x22;none&#x22; stroke=&#x22;var(--_line)&#x22; stroke-width=&#x22;1&#x22; marker-end=&#x22;url(#arrowhead)&#x22; />
<polyline class=&#x22;edge&#x22; data-from=&#x22;ToggleGroup&#x22; data-to=&#x22;Host&#x22; data-style=&#x22;solid&#x22; data-arrow-start=&#x22;false&#x22; data-arrow-end=&#x22;true&#x22; data-label=&#x22;[(value)] / valueChange&#x22; points=&#x22;311.13700000000006,44.900000000000006 311.13700000000006,80.9 171.81,80.9 171.81,137.2 151.78800000000004,137.2 151.78800000000004,161.2&#x22; fill=&#x22;none&#x22; stroke=&#x22;var(--_line)&#x22; stroke-width=&#x22;1&#x22; marker-end=&#x22;url(#arrowhead)&#x22; />
<polyline class=&#x22;edge&#x22; data-from=&#x22;ToggleGroup&#x22; data-to=&#x22;ToggleItem&#x22; data-style=&#x22;solid&#x22; data-arrow-start=&#x22;false&#x22; data-arrow-end=&#x22;true&#x22; data-label=&#x22;itemVariant&#x22; points=&#x22;371.38500000000005,44.900000000000006 371.38500000000005,80.9 428.694,80.9 428.694,149.2 354.86100000000005,149.2 354.86100000000005,161.2&#x22; fill=&#x22;none&#x22; stroke=&#x22;var(--_line)&#x22; stroke-width=&#x22;1&#x22; marker-end=&#x22;url(#arrowhead)&#x22; />
<g class=&#x22;edge-label&#x22; data-from=&#x22;User&#x22; data-to=&#x22;ToggleItem&#x22; data-label=&#x22;click / arrow keys&#x22;>
  <rect x=&#x22;4&#x22; y=&#x22;87.9&#x22; width=&#x22;100.81000000000002&#x22; height=&#x22;30.3&#x22; rx=&#x22;2&#x22; ry=&#x22;2&#x22; fill=&#x22;var(--bg)&#x22; stroke=&#x22;var(--_inner-stroke)&#x22; stroke-width=&#x22;1&#x22; />
  <text x=&#x22;54.40500000000001&#x22; y=&#x22;103.05000000000001&#x22; text-anchor=&#x22;middle&#x22; font-size=&#x22;11&#x22; font-weight=&#x22;400&#x22; fill=&#x22;var(--_text-sec)&#x22; dy=&#x22;3.8499999999999996&#x22;>click / arrow keys</text>
</g>
<g class=&#x22;edge-label&#x22; data-from=&#x22;ToggleItem&#x22; data-to=&#x22;ToggleGroup&#x22; data-label=&#x22;ToolbarWidget selection&#x22;>
  <rect x=&#x22;257.99600000000004&#x22; y=&#x22;87.9&#x22; width=&#x22;131.69799999999998&#x22; height=&#x22;30.3&#x22; rx=&#x22;2&#x22; ry=&#x22;2&#x22; fill=&#x22;var(--bg)&#x22; stroke=&#x22;var(--_inner-stroke)&#x22; stroke-width=&#x22;1&#x22; />
  <text x=&#x22;323.845&#x22; y=&#x22;103.05000000000001&#x22; text-anchor=&#x22;middle&#x22; font-size=&#x22;11&#x22; font-weight=&#x22;400&#x22; fill=&#x22;var(--_text-sec)&#x22; dy=&#x22;3.8499999999999996&#x22;>ToolbarWidget selection</text>
</g>
<g class=&#x22;edge-label&#x22; data-from=&#x22;ToggleGroup&#x22; data-to=&#x22;Host&#x22; data-label=&#x22;[(value)] / valueChange&#x22;>
  <rect x=&#x22;108.81&#x22; y=&#x22;87.9&#x22; width=&#x22;125.16400000000003&#x22; height=&#x22;30.3&#x22; rx=&#x22;2&#x22; ry=&#x22;2&#x22; fill=&#x22;var(--bg)&#x22; stroke=&#x22;var(--_inner-stroke)&#x22; stroke-width=&#x22;1&#x22; />
  <text x=&#x22;171.39200000000002&#x22; y=&#x22;103.05000000000001&#x22; text-anchor=&#x22;middle&#x22; font-size=&#x22;11&#x22; font-weight=&#x22;400&#x22; fill=&#x22;var(--_text-sec)&#x22; dy=&#x22;3.8499999999999996&#x22;>[(value)] / valueChange</text>
</g>
<g class=&#x22;edge-label&#x22; data-from=&#x22;ToggleGroup&#x22; data-to=&#x22;ToggleItem&#x22; data-label=&#x22;itemVariant&#x22;>
  <rect x=&#x22;393.694&#x22; y=&#x22;111.9&#x22; width=&#x22;69.92200000000001&#x22; height=&#x22;30.3&#x22; rx=&#x22;2&#x22; ry=&#x22;2&#x22; fill=&#x22;var(--bg)&#x22; stroke=&#x22;var(--_inner-stroke)&#x22; stroke-width=&#x22;1&#x22; />
  <text x=&#x22;428.65500000000003&#x22; y=&#x22;127.05000000000001&#x22; text-anchor=&#x22;middle&#x22; font-size=&#x22;11&#x22; font-weight=&#x22;400&#x22; fill=&#x22;var(--_text-sec)&#x22; dy=&#x22;3.8499999999999996&#x22;>itemVariant</text>
</g>
<g class=&#x22;node&#x22; data-id=&#x22;User&#x22; data-label=&#x22;User&#x22; data-shape=&#x22;rectangle&#x22;>
  <rect x=&#x22;18.704999999999984&#x22; y=&#x22;8&#x22; width=&#x22;71.59&#x22; height=&#x22;36.900000000000006&#x22; rx=&#x22;0&#x22; ry=&#x22;0&#x22; fill=&#x22;var(--_node-fill)&#x22; stroke=&#x22;var(--_node-stroke)&#x22; stroke-width=&#x22;0.75&#x22; />
  <text x=&#x22;54.499999999999986&#x22; y=&#x22;26.450000000000003&#x22; text-anchor=&#x22;middle&#x22; font-size=&#x22;13&#x22; font-weight=&#x22;500&#x22; fill=&#x22;var(--_text)&#x22; dy=&#x22;4.55&#x22;>User</text>
</g>
<g class=&#x22;node&#x22; data-id=&#x22;ToggleItem&#x22; data-label=&#x22;&quot;Toggle[value&#x22; data-shape=&#x22;rectangle&#x22;>
  <rect x=&#x22;262.266&#x22; y=&#x22;161.2&#x22; width=&#x22;123.46000000000001&#x22; height=&#x22;36.900000000000006&#x22; rx=&#x22;0&#x22; ry=&#x22;0&#x22; fill=&#x22;var(--_node-fill)&#x22; stroke=&#x22;var(--_node-stroke)&#x22; stroke-width=&#x22;0.75&#x22; />
  <text x=&#x22;323.99600000000004&#x22; y=&#x22;179.64999999999998&#x22; text-anchor=&#x22;middle&#x22; font-size=&#x22;13&#x22; font-weight=&#x22;500&#x22; fill=&#x22;var(--_text)&#x22; dy=&#x22;4.55&#x22;>&quot;Toggle[value</text>
</g>
<g class=&#x22;node&#x22; data-id=&#x22;ToggleGroup&#x22; data-label=&#x22;ToggleGroup&#x22; data-shape=&#x22;rectangle&#x22;>
  <rect x=&#x22;281.01300000000003&#x22; y=&#x22;8&#x22; width=&#x22;120.49600000000001&#x22; height=&#x22;36.900000000000006&#x22; rx=&#x22;0&#x22; ry=&#x22;0&#x22; fill=&#x22;var(--_node-fill)&#x22; stroke=&#x22;var(--_node-stroke)&#x22; stroke-width=&#x22;0.75&#x22; />
  <text x=&#x22;341.261&#x22; y=&#x22;26.450000000000003&#x22; text-anchor=&#x22;middle&#x22; font-size=&#x22;13&#x22; font-weight=&#x22;500&#x22; fill=&#x22;var(--_text)&#x22; dy=&#x22;4.55&#x22;>ToggleGroup</text>
</g>
<g class=&#x22;node&#x22; data-id=&#x22;Host&#x22; data-label=&#x22;Host component state&#x22; data-shape=&#x22;subroutine&#x22;>
  <rect x=&#x22;69.31000000000003&#x22; y=&#x22;161.2&#x22; width=&#x22;164.95600000000002&#x22; height=&#x22;36.900000000000006&#x22; rx=&#x22;0&#x22; ry=&#x22;0&#x22; fill=&#x22;var(--_node-fill)&#x22; stroke=&#x22;var(--_node-stroke)&#x22; stroke-width=&#x22;0.75&#x22; />
  <line x1=&#x22;77.31000000000003&#x22; y1=&#x22;161.2&#x22; x2=&#x22;77.31000000000003&#x22; y2=&#x22;198.1&#x22; stroke=&#x22;var(--_node-stroke)&#x22; stroke-width=&#x22;0.75&#x22; />
  <line x1=&#x22;226.26600000000005&#x22; y1=&#x22;161.2&#x22; x2=&#x22;226.26600000000005&#x22; y2=&#x22;198.1&#x22; stroke=&#x22;var(--_node-stroke)&#x22; stroke-width=&#x22;0.75&#x22; />
  <text x=&#x22;151.78800000000004&#x22; y=&#x22;179.64999999999998&#x22; text-anchor=&#x22;middle&#x22; font-size=&#x22;13&#x22; font-weight=&#x22;500&#x22; fill=&#x22;var(--_text)&#x22; dy=&#x22;4.55&#x22;>Host component state</text>
</g>
</svg>"
  chart="flowchart TD
    User -- click / arrow keys --> ToggleItem[&#x22;Toggle[value] item&#x22;]
    ToggleItem -- ToolbarWidget selection --> ToggleGroup
    ToggleGroup -- &#x22;[(value)] / valueChange&#x22; --> Host[[&#x22;Host component state&#x22;]]
    ToggleGroup -- itemVariant --> ToggleItem"
/>

## Recipes [#recipes]

### A single-selection segmented control [#a-single-selection-segmented-control]

The group's \`value\` model is always a \`string[]\`, even in single-selection mode — bind an array signal.

<CodeSample id="toggle-group" title="An exclusive status filter">
  <Lang value="angular">
    \`\`\`ts title="status-filter.component.ts"
    import { Component, signal } from "@angular/core";
    import { ToggleGroupComponent, ToggleItemComponent } from "@sinequa/galactik";

    @Component({
      selector: "status-filter",
      imports: [ToggleGroupComponent, ToggleItemComponent],
      template: \`
        <ToggleGroup [(value)]="selected">
          <Toggle value="all">All</Toggle>
          <Toggle value="open">Open</Toggle>
          <Toggle value="closed">Closed</Toggle>
        </ToggleGroup>
      \`,
    })
    export class StatusFilterComponent {
      selected = signal<string[]>(["all"]);
    }
    \`\`\`
  </Lang>
</CodeSample>

## Options [#options]

<TypeTable
  type="{
  variant: { type: '&#x22;unique&#x22; | &#x22;multi&#x22;', default: '&#x22;unique&#x22;', description: &#x22;Color palette. A grouped item inherits its parent ToggleGroup's palette unless it sets its own.&#x22; },
  size: { type: '&#x22;sm&#x22; | &#x22;md&#x22;', default: '&#x22;sm&#x22;', description: '&#x22;small&#x22;/&#x22;medium&#x22; accepted as legacy aliases.' },
  iconOnly: { type: &#x22;boolean&#x22;, default: &#x22;false&#x22;, description: &#x22;Renders a square, icon-only pill.&#x22; },
  pressed: { type: &#x22;boolean&#x22;, default: &#x22;false&#x22;, description: &#x22;Standalone Toggle only — two-way bindable pressed state.&#x22; },
  value: { type: &#x22;string&#x22;, description: &#x22;Grouped item only. Required — the widget's identity within the parent ToggleGroup's selection.&#x22; },
}"
/>

## Pitfalls [#pitfalls]

<Accordions>
  <Accordion title="Re-clicking the active item in a single-selection group empties the whole selection">
    Standard \`@angular/aria/toolbar\` selection-group behavior, not a bug: in single-selection mode, re-activating
    the currently selected item deselects it. If a view must always have exactly one active item (a view-mode
    switcher, say), bind the group with a one-way \`[value]\` + \`(valueChange)\` pair and reject empty emissions in
    the handler, rather than \`[(value)]\`.
  </Accordion>

  <Accordion title="A grouped Toggle[value] throws or reports a violation with no ancestor group">
    A grouped item requires an ancestor \`<ToggleGroup>\` (or any \`ngToolbar\`) — \`ToolbarWidget\` resolves
    \`inject(Toolbar)\` through the regular element-injector hierarchy, so \`<Toggle value>\` items must be light-DOM
    descendants of \`<ToggleGroup>\`, not children of some other wrapping component.
  </Accordion>
</Accordions>
`,a={contents:[{heading:void 0,content:"`Toggle` is a pill-shaped pressed/unpressed button. Used alone it is a self-contained two-way `[(pressed)]`\ncontrol; nested inside a `ToggleGroup` it becomes an item of a segmented control — `single` (exclusive, like a\nradio group) or `multi` (independent selections)."},{heading:`how-it-works`,content:"`Toggle` (standalone) and `Toggle[value]` (grouped item) are two distinct components sharing the `Toggle`/\n`toggle` tag name, discriminated by the presence of the `value` attribute. Grouped items require an ancestor\n`<ToggleGroup>` — its selection model comes entirely from `@angular/aria/toolbar` (roving tabindex, arrow keys,\ntypeahead, all free)."},{heading:`a-single-selection-segmented-control`,content:"The group's `value` model is always a `string[]`, even in single-selection mode — bind an array signal."},{heading:`options`,content:`<TypeTable
  type="{
  variant: { type: '&#x22;unique&#x22; | &#x22;multi&#x22;', default: '&#x22;unique&#x22;', description: &#x22;Color palette. A grouped item inherits its parent ToggleGroup's palette unless it sets its own.&#x22; },
  size: { type: '&#x22;sm&#x22; | &#x22;md&#x22;', default: '&#x22;sm&#x22;', description: '&#x22;small&#x22;/&#x22;medium&#x22; accepted as legacy aliases.' },
  iconOnly: { type: &#x22;boolean&#x22;, default: &#x22;false&#x22;, description: &#x22;Renders a square, icon-only pill.&#x22; },
  pressed: { type: &#x22;boolean&#x22;, default: &#x22;false&#x22;, description: &#x22;Standalone Toggle only — two-way bindable pressed state.&#x22; },
  value: { type: &#x22;string&#x22;, description: &#x22;Grouped item only. Required — the widget's identity within the parent ToggleGroup's selection.&#x22; },
}"
/>`},{heading:`pitfalls`,content:"Standard `@angular/aria/toolbar` selection-group behavior, not a bug: in single-selection mode, re-activating\nthe currently selected item deselects it. If a view must always have exactly one active item (a view-mode\nswitcher, say), bind the group with a one-way `[value]` + `(valueChange)` pair and reject empty emissions in\nthe handler, rather than `[(value)]`."},{heading:`pitfalls`,content:"A grouped item requires an ancestor `<ToggleGroup>` (or any `ngToolbar`) — `ToolbarWidget` resolves\n`inject(Toolbar)` through the regular element-injector hierarchy, so `<Toggle value>` items must be light-DOM\ndescendants of `<ToggleGroup>`, not children of some other wrapping component."}],headings:[{id:`minimal-example`,content:`Minimal example`},{id:`how-it-works`,content:`How it works`},{id:`recipes`,content:`Recipes`},{id:`a-single-selection-segmented-control`,content:`A single-selection segmented control`},{id:`options`,content:`Options`},{id:`pitfalls`,content:`Pitfalls`}]},o=[{depth:2,url:`#minimal-example`,title:(0,n.jsx)(n.Fragment,{children:`Minimal example`})},{depth:2,url:`#how-it-works`,title:(0,n.jsx)(n.Fragment,{children:`How it works`})},{depth:2,url:`#recipes`,title:(0,n.jsx)(n.Fragment,{children:`Recipes`})},{depth:3,url:`#a-single-selection-segmented-control`,title:(0,n.jsx)(n.Fragment,{children:`A single-selection segmented control`})},{depth:2,url:`#options`,title:(0,n.jsx)(n.Fragment,{children:`Options`})},{depth:2,url:`#pitfalls`,title:(0,n.jsx)(n.Fragment,{children:`Pitfalls`})}];function s(e){let t={code:`code`,h2:`h2`,h3:`h3`,p:`p`,pre:`pre`,span:`span`,...e.components},{Accordion:r,Accordions:i,CodeSample:a,Lang:o,Mermaid:s,TypeTable:c}=t;return r||l(`Accordion`,!0),i||l(`Accordions`,!0),a||l(`CodeSample`,!0),o||l(`Lang`,!0),s||l(`Mermaid`,!0),c||l(`TypeTable`,!0),(0,n.jsxs)(n.Fragment,{children:[(0,n.jsxs)(t.p,{children:[(0,n.jsx)(t.code,{children:`Toggle`}),` is a pill-shaped pressed/unpressed button. Used alone it is a self-contained two-way `,(0,n.jsx)(t.code,{children:`[(pressed)]`}),`
control; nested inside a `,(0,n.jsx)(t.code,{children:`ToggleGroup`}),` it becomes an item of a segmented control — `,(0,n.jsx)(t.code,{children:`single`}),` (exclusive, like a
radio group) or `,(0,n.jsx)(t.code,{children:`multi`}),` (independent selections).`]}),`
`,(0,n.jsx)(t.h2,{id:`minimal-example`,children:`Minimal example`}),`
`,(0,n.jsx)(a,{id:`toggle-basic`,title:`A standalone favourite toggle`,children:(0,n.jsx)(o,{value:`angular`,children:(0,n.jsx)(n.Fragment,{children:(0,n.jsx)(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-light":`#24292e`,"--shiki-dark":`#e1e4e8`,"--shiki-light-bg":`#fff`,"--shiki-dark-bg":`#24292e`},tabIndex:`0`,title:`favorite-toggle.component.ts`,icon:`<svg viewBox="0 0 24 24"><path d="M1.125 0C.502 0 0 .502 0 1.125v21.75C0 23.498.502 24 1.125 24h21.75c.623 0 1.125-.502 1.125-1.125V1.125C24 .502 23.498 0 22.875 0zm17.363 9.75c.612 0 1.154.037 1.627.111a6.38 6.38 0 0 1 1.306.34v2.458a3.95 3.95 0 0 0-.643-.361 5.093 5.093 0 0 0-.717-.26 5.453 5.453 0 0 0-1.426-.2c-.3 0-.573.028-.819.086a2.1 2.1 0 0 0-.623.242c-.17.104-.3.229-.393.374a.888.888 0 0 0-.14.49c0 .196.053.373.156.529.104.156.252.304.443.444s.423.276.696.41c.273.135.582.274.926.416.47.197.892.407 1.266.628.374.222.695.473.963.753.268.279.472.598.614.957.142.359.214.776.214 1.253 0 .657-.125 1.21-.373 1.656a3.033 3.033 0 0 1-1.012 1.085 4.38 4.38 0 0 1-1.487.596c-.566.12-1.163.18-1.79.18a9.916 9.916 0 0 1-1.84-.164 5.544 5.544 0 0 1-1.512-.493v-2.63a5.033 5.033 0 0 0 3.237 1.2c.333 0 .624-.03.872-.09.249-.06.456-.144.623-.25.166-.108.29-.234.373-.38a1.023 1.023 0 0 0-.074-1.089 2.12 2.12 0 0 0-.537-.5 5.597 5.597 0 0 0-.807-.444 27.72 27.72 0 0 0-1.007-.436c-.918-.383-1.602-.852-2.053-1.405-.45-.553-.676-1.222-.676-2.005 0-.614.123-1.141.369-1.582.246-.441.58-.804 1.004-1.089a4.494 4.494 0 0 1 1.47-.629 7.536 7.536 0 0 1 1.77-.201zm-15.113.188h9.563v2.166H9.506v9.646H6.789v-9.646H3.375z" fill="currentColor" /></svg>`,children:(0,n.jsxs)(t.code,{children:[(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`import`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` { Component, signal } `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`from`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:` "@angular/core"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`;`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`import`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` { ToggleComponent, TOGGLE_ICON_CLASS, TOGGLE_LABEL_CLASS } `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`from`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:` "@sinequa/galactik"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`;`})]}),`
`,(0,n.jsx)(t.span,{className:`line`}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`@`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:`Component`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`({`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`  selector: `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`"favorite-toggle"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`,`})]}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`  imports: [ToggleComponent],`})}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`  template: `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:"`"})]}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`    <Toggle variant="multi" [(pressed)]="bookmarked">`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`      <span [class]="iconClass">★</span>`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`      <span [class]="labelClass">Favorite</span>`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`    </Toggle>`})}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:"  `"}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`,`})]}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`})`})}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`export`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:` class`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:` FavoriteToggleComponent`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` {`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#E36209`,"--shiki-dark":`#FFAB70`},children:`  bookmarked`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:` =`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:` signal`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`(`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#005CC5`,"--shiki-dark":`#79B8FF`},children:`false`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`);`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`  protected`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:` readonly`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#E36209`,"--shiki-dark":`#FFAB70`},children:` iconClass`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:` =`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#005CC5`,"--shiki-dark":`#79B8FF`},children:` TOGGLE_ICON_CLASS`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`;`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`  protected`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:` readonly`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#E36209`,"--shiki-dark":`#FFAB70`},children:` labelClass`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:` =`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#005CC5`,"--shiki-dark":`#79B8FF`},children:` TOGGLE_LABEL_CLASS`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`;`})]}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`}`})})]})})})})}),`
`,(0,n.jsx)(t.h2,{id:`how-it-works`,children:`How it works`}),`
`,(0,n.jsxs)(t.p,{children:[(0,n.jsx)(t.code,{children:`Toggle`}),` (standalone) and `,(0,n.jsx)(t.code,{children:`Toggle[value]`}),` (grouped item) are two distinct components sharing the `,(0,n.jsx)(t.code,{children:`Toggle`}),`/
`,(0,n.jsx)(t.code,{children:`toggle`}),` tag name, discriminated by the presence of the `,(0,n.jsx)(t.code,{children:`value`}),` attribute. Grouped items require an ancestor
`,(0,n.jsx)(t.code,{children:`<ToggleGroup>`}),` — its selection model comes entirely from `,(0,n.jsx)(t.code,{children:`@angular/aria/toolbar`}),` (roving tabindex, arrow keys,
typeahead, all free).`]}),`
`,(0,n.jsx)(s,{svg:`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 528.655 209.2" width="528.655" height="209.2" style="--bg:var(--color-fd-card);--fg:var(--color-fd-foreground);--line:var(--color-fd-muted-foreground);--accent:var(--color-fd-primary);--muted:var(--color-fd-muted-foreground);--surface:var(--color-fd-secondary);--border:color-mix(in oklab, var(--color-fd-muted-foreground) 70%, var(--color-fd-border))">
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
<polyline class="edge" data-from="User" data-to="ToggleItem" data-style="solid" data-arrow-start="false" data-arrow-end="true" data-label="click / arrow keys" points="54.5,44.900000000000006 54.5,149.2 293.13100000000003,149.2 293.13100000000003,161.2" fill="none" stroke="var(--_line)" stroke-width="1" marker-end="url(#arrowhead)" />
<polyline class="edge" data-from="ToggleItem" data-to="ToggleGroup" data-style="solid" data-arrow-start="false" data-arrow-end="true" data-label="ToolbarWidget selection" points="323.99600000000004,161.2 323.99600000000004,80.9 341.2610000000001,80.9 341.2610000000001,44.900000000000006" fill="none" stroke="var(--_line)" stroke-width="1" marker-end="url(#arrowhead)" />
<polyline class="edge" data-from="ToggleGroup" data-to="Host" data-style="solid" data-arrow-start="false" data-arrow-end="true" data-label="[(value)] / valueChange" points="311.13700000000006,44.900000000000006 311.13700000000006,80.9 171.81,80.9 171.81,137.2 151.78800000000004,137.2 151.78800000000004,161.2" fill="none" stroke="var(--_line)" stroke-width="1" marker-end="url(#arrowhead)" />
<polyline class="edge" data-from="ToggleGroup" data-to="ToggleItem" data-style="solid" data-arrow-start="false" data-arrow-end="true" data-label="itemVariant" points="371.38500000000005,44.900000000000006 371.38500000000005,80.9 428.694,80.9 428.694,149.2 354.86100000000005,149.2 354.86100000000005,161.2" fill="none" stroke="var(--_line)" stroke-width="1" marker-end="url(#arrowhead)" />
<g class="edge-label" data-from="User" data-to="ToggleItem" data-label="click / arrow keys">
  <rect x="4" y="87.9" width="100.81000000000002" height="30.3" rx="2" ry="2" fill="var(--bg)" stroke="var(--_inner-stroke)" stroke-width="1" />
  <text x="54.40500000000001" y="103.05000000000001" text-anchor="middle" font-size="11" font-weight="400" fill="var(--_text-sec)" dy="3.8499999999999996">click / arrow keys</text>
</g>
<g class="edge-label" data-from="ToggleItem" data-to="ToggleGroup" data-label="ToolbarWidget selection">
  <rect x="257.99600000000004" y="87.9" width="131.69799999999998" height="30.3" rx="2" ry="2" fill="var(--bg)" stroke="var(--_inner-stroke)" stroke-width="1" />
  <text x="323.845" y="103.05000000000001" text-anchor="middle" font-size="11" font-weight="400" fill="var(--_text-sec)" dy="3.8499999999999996">ToolbarWidget selection</text>
</g>
<g class="edge-label" data-from="ToggleGroup" data-to="Host" data-label="[(value)] / valueChange">
  <rect x="108.81" y="87.9" width="125.16400000000003" height="30.3" rx="2" ry="2" fill="var(--bg)" stroke="var(--_inner-stroke)" stroke-width="1" />
  <text x="171.39200000000002" y="103.05000000000001" text-anchor="middle" font-size="11" font-weight="400" fill="var(--_text-sec)" dy="3.8499999999999996">[(value)] / valueChange</text>
</g>
<g class="edge-label" data-from="ToggleGroup" data-to="ToggleItem" data-label="itemVariant">
  <rect x="393.694" y="111.9" width="69.92200000000001" height="30.3" rx="2" ry="2" fill="var(--bg)" stroke="var(--_inner-stroke)" stroke-width="1" />
  <text x="428.65500000000003" y="127.05000000000001" text-anchor="middle" font-size="11" font-weight="400" fill="var(--_text-sec)" dy="3.8499999999999996">itemVariant</text>
</g>
<g class="node" data-id="User" data-label="User" data-shape="rectangle">
  <rect x="18.704999999999984" y="8" width="71.59" height="36.900000000000006" rx="0" ry="0" fill="var(--_node-fill)" stroke="var(--_node-stroke)" stroke-width="0.75" />
  <text x="54.499999999999986" y="26.450000000000003" text-anchor="middle" font-size="13" font-weight="500" fill="var(--_text)" dy="4.55">User</text>
</g>
<g class="node" data-id="ToggleItem" data-label="&quot;Toggle[value" data-shape="rectangle">
  <rect x="262.266" y="161.2" width="123.46000000000001" height="36.900000000000006" rx="0" ry="0" fill="var(--_node-fill)" stroke="var(--_node-stroke)" stroke-width="0.75" />
  <text x="323.99600000000004" y="179.64999999999998" text-anchor="middle" font-size="13" font-weight="500" fill="var(--_text)" dy="4.55">&quot;Toggle[value</text>
</g>
<g class="node" data-id="ToggleGroup" data-label="ToggleGroup" data-shape="rectangle">
  <rect x="281.01300000000003" y="8" width="120.49600000000001" height="36.900000000000006" rx="0" ry="0" fill="var(--_node-fill)" stroke="var(--_node-stroke)" stroke-width="0.75" />
  <text x="341.261" y="26.450000000000003" text-anchor="middle" font-size="13" font-weight="500" fill="var(--_text)" dy="4.55">ToggleGroup</text>
</g>
<g class="node" data-id="Host" data-label="Host component state" data-shape="subroutine">
  <rect x="69.31000000000003" y="161.2" width="164.95600000000002" height="36.900000000000006" rx="0" ry="0" fill="var(--_node-fill)" stroke="var(--_node-stroke)" stroke-width="0.75" />
  <line x1="77.31000000000003" y1="161.2" x2="77.31000000000003" y2="198.1" stroke="var(--_node-stroke)" stroke-width="0.75" />
  <line x1="226.26600000000005" y1="161.2" x2="226.26600000000005" y2="198.1" stroke="var(--_node-stroke)" stroke-width="0.75" />
  <text x="151.78800000000004" y="179.64999999999998" text-anchor="middle" font-size="13" font-weight="500" fill="var(--_text)" dy="4.55">Host component state</text>
</g>
</svg>`,chart:`flowchart TD
    User -- click / arrow keys --> ToggleItem["Toggle[value] item"]
    ToggleItem -- ToolbarWidget selection --> ToggleGroup
    ToggleGroup -- "[(value)] / valueChange" --> Host[["Host component state"]]
    ToggleGroup -- itemVariant --> ToggleItem`}),`
`,(0,n.jsx)(t.h2,{id:`recipes`,children:`Recipes`}),`
`,(0,n.jsx)(t.h3,{id:`a-single-selection-segmented-control`,children:`A single-selection segmented control`}),`
`,(0,n.jsxs)(t.p,{children:[`The group's `,(0,n.jsx)(t.code,{children:`value`}),` model is always a `,(0,n.jsx)(t.code,{children:`string[]`}),`, even in single-selection mode — bind an array signal.`]}),`
`,(0,n.jsx)(a,{id:`toggle-group`,title:`An exclusive status filter`,children:(0,n.jsx)(o,{value:`angular`,children:(0,n.jsx)(n.Fragment,{children:(0,n.jsx)(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-light":`#24292e`,"--shiki-dark":`#e1e4e8`,"--shiki-light-bg":`#fff`,"--shiki-dark-bg":`#24292e`},tabIndex:`0`,title:`status-filter.component.ts`,icon:`<svg viewBox="0 0 24 24"><path d="M1.125 0C.502 0 0 .502 0 1.125v21.75C0 23.498.502 24 1.125 24h21.75c.623 0 1.125-.502 1.125-1.125V1.125C24 .502 23.498 0 22.875 0zm17.363 9.75c.612 0 1.154.037 1.627.111a6.38 6.38 0 0 1 1.306.34v2.458a3.95 3.95 0 0 0-.643-.361 5.093 5.093 0 0 0-.717-.26 5.453 5.453 0 0 0-1.426-.2c-.3 0-.573.028-.819.086a2.1 2.1 0 0 0-.623.242c-.17.104-.3.229-.393.374a.888.888 0 0 0-.14.49c0 .196.053.373.156.529.104.156.252.304.443.444s.423.276.696.41c.273.135.582.274.926.416.47.197.892.407 1.266.628.374.222.695.473.963.753.268.279.472.598.614.957.142.359.214.776.214 1.253 0 .657-.125 1.21-.373 1.656a3.033 3.033 0 0 1-1.012 1.085 4.38 4.38 0 0 1-1.487.596c-.566.12-1.163.18-1.79.18a9.916 9.916 0 0 1-1.84-.164 5.544 5.544 0 0 1-1.512-.493v-2.63a5.033 5.033 0 0 0 3.237 1.2c.333 0 .624-.03.872-.09.249-.06.456-.144.623-.25.166-.108.29-.234.373-.38a1.023 1.023 0 0 0-.074-1.089 2.12 2.12 0 0 0-.537-.5 5.597 5.597 0 0 0-.807-.444 27.72 27.72 0 0 0-1.007-.436c-.918-.383-1.602-.852-2.053-1.405-.45-.553-.676-1.222-.676-2.005 0-.614.123-1.141.369-1.582.246-.441.58-.804 1.004-1.089a4.494 4.494 0 0 1 1.47-.629 7.536 7.536 0 0 1 1.77-.201zm-15.113.188h9.563v2.166H9.506v9.646H6.789v-9.646H3.375z" fill="currentColor" /></svg>`,children:(0,n.jsxs)(t.code,{children:[(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`import`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` { Component, signal } `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`from`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:` "@angular/core"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`;`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`import`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` { ToggleGroupComponent, ToggleItemComponent } `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`from`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:` "@sinequa/galactik"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`;`})]}),`
`,(0,n.jsx)(t.span,{className:`line`}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`@`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:`Component`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`({`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`  selector: `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`"status-filter"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`,`})]}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`  imports: [ToggleGroupComponent, ToggleItemComponent],`})}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`  template: `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:"`"})]}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`    <ToggleGroup [(value)]="selected">`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`      <Toggle value="all">All</Toggle>`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`      <Toggle value="open">Open</Toggle>`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`      <Toggle value="closed">Closed</Toggle>`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`    </ToggleGroup>`})}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:"  `"}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`,`})]}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`})`})}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`export`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:` class`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:` StatusFilterComponent`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` {`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#E36209`,"--shiki-dark":`#FFAB70`},children:`  selected`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:` =`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:` signal`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`<`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#005CC5`,"--shiki-dark":`#79B8FF`},children:`string`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`[]>([`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`"all"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`]);`})]}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`}`})})]})})})})}),`
`,(0,n.jsx)(t.h2,{id:`options`,children:`Options`}),`
`,(0,n.jsx)(c,{type:{variant:{type:`"unique" | "multi"`,default:`"unique"`,description:`Color palette. A grouped item inherits its parent ToggleGroup's palette unless it sets its own.`},size:{type:`"sm" | "md"`,default:`"sm"`,description:`"small"/"medium" accepted as legacy aliases.`},iconOnly:{type:`boolean`,default:`false`,description:`Renders a square, icon-only pill.`},pressed:{type:`boolean`,default:`false`,description:`Standalone Toggle only — two-way bindable pressed state.`},value:{type:`string`,description:`Grouped item only. Required — the widget's identity within the parent ToggleGroup's selection.`}}}),`
`,(0,n.jsx)(t.h2,{id:`pitfalls`,children:`Pitfalls`}),`
`,(0,n.jsxs)(i,{children:[(0,n.jsx)(r,{title:`Re-clicking the active item in a single-selection group empties the whole selection`,children:(0,n.jsxs)(t.p,{children:[`Standard `,(0,n.jsx)(t.code,{children:`@angular/aria/toolbar`}),` selection-group behavior, not a bug: in single-selection mode, re-activating
the currently selected item deselects it. If a view must always have exactly one active item (a view-mode
switcher, say), bind the group with a one-way `,(0,n.jsx)(t.code,{children:`[value]`}),` + `,(0,n.jsx)(t.code,{children:`(valueChange)`}),` pair and reject empty emissions in
the handler, rather than `,(0,n.jsx)(t.code,{children:`[(value)]`}),`.`]})}),(0,n.jsx)(r,{title:`A grouped Toggle[value] throws or reports a violation with no ancestor group`,children:(0,n.jsxs)(t.p,{children:[`A grouped item requires an ancestor `,(0,n.jsx)(t.code,{children:`<ToggleGroup>`}),` (or any `,(0,n.jsx)(t.code,{children:`ngToolbar`}),`) — `,(0,n.jsx)(t.code,{children:`ToolbarWidget`}),` resolves
`,(0,n.jsx)(t.code,{children:`inject(Toolbar)`}),` through the regular element-injector hierarchy, so `,(0,n.jsx)(t.code,{children:`<Toggle value>`}),` items must be light-DOM
descendants of `,(0,n.jsx)(t.code,{children:`<ToggleGroup>`}),`, not children of some other wrapping component.`]})})]})]})}function c(e={}){let{wrapper:t}=e.components||{};return t?(0,n.jsx)(t,{...e,children:(0,n.jsx)(s,{...e})}):s(e)}function l(e,t){throw Error(`Expected `+(t?`component`:`object`)+" `"+e+"` to be defined: you likely forgot to import, pass, or provide it.")}export{i as _markdown,c as default,r as frontmatter,a as structuredData,o as toc};