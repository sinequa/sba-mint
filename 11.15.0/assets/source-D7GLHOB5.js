import{r as e}from"./rolldown-runtime-XKyaHtl9.js";import{t}from"./jsx-runtime-LKYXHABd.js";var n=e(t()),r={title:`Toggle`,description:`A pill-shaped pressed/unpressed button, standalone or grouped into a segmented control built on @angular/aria/toolbar.`,icon:`ToggleLeft`},i=`

\`Toggle\` is a pill-shaped pressed/unpressed button. Used alone it is a self-contained two-way \`[(pressed)]\`\r
control; nested inside a \`ToggleGroup\` it becomes an item of a segmented control — \`single\` (exclusive, like a\r
radio group) or \`multi\` (independent selections).

## Minimal example [#minimal-example]

<CodeSample id="toggle-basic" title="A standalone favourite toggle">
  <Lang value="angular">
    \`\`\`ts title="favorite-toggle.component.ts"
    import { Component, signal } from "@angular/core";\r
    import { ToggleComponent, TOGGLE_ICON_CLASS, TOGGLE_LABEL_CLASS } from "@sinequa/galactik";\r
\r
    @Component({\r
      selector: "favorite-toggle",\r
      imports: [ToggleComponent],\r
      template: \`\r
        <Toggle variant="multi" [(pressed)]="bookmarked">\r
          <span [class]="iconClass">★</span>\r
          <span [class]="labelClass">Favorite</span>\r
        </Toggle>\r
      \`,\r
    })\r
    export class FavoriteToggleComponent {\r
      bookmarked = signal(false);\r
      protected readonly iconClass = TOGGLE_ICON_CLASS;\r
      protected readonly labelClass = TOGGLE_LABEL_CLASS;\r
    }
    \`\`\`
  </Lang>
</CodeSample>

## How it works [#how-it-works]

\`Toggle\` (standalone) and \`Toggle[value]\` (grouped item) are two distinct components sharing the \`Toggle\`/\r
\`toggle\` tag name, discriminated by the presence of the \`value\` attribute. Grouped items require an ancestor\r
\`<ToggleGroup>\`. The group applies \`@angular/aria/toolbar\` as a host directive, which provides the roving tabindex and\r
the arrow keys; since \`@angular/aria\` 22.2 the toolbar no longer carries a selection, so the **group owns it** (its \`value\`\r
model and \`multi\`) and the items drive it.

<Mermaid
  svg="<svg xmlns=&#x22;http://www.w3.org/2000/svg&#x22; viewBox=&#x22;0 0 742.4390000000001 209.2&#x22; width=&#x22;742.4390000000001&#x22; height=&#x22;209.2&#x22; style=&#x22;--bg:var(--color-fd-card);--fg:var(--color-fd-foreground);--line:var(--color-fd-muted-foreground);--accent:var(--color-fd-primary);--muted:var(--color-fd-muted-foreground);--surface:var(--color-fd-secondary);--border:color-mix(in oklab, var(--color-fd-muted-foreground) 70%, var(--color-fd-border))&#x22;>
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
<polyline class=&#x22;edge&#x22; data-from=&#x22;User&#x22; data-to=&#x22;ToggleItem&#x22; data-style=&#x22;solid&#x22; data-arrow-start=&#x22;false&#x22; data-arrow-end=&#x22;true&#x22; data-label=&#x22;click / Space / Enter&#x22; points=&#x22;137.09266666666662,44.900000000000006 137.09266666666662,80.9 189.38699999999994,80.9 189.38699999999994,149.2 315.032,149.2 315.032,161.2&#x22; fill=&#x22;none&#x22; stroke=&#x22;var(--_line)&#x22; stroke-width=&#x22;1&#x22; marker-end=&#x22;url(#arrowhead)&#x22; />
<polyline class=&#x22;edge&#x22; data-from=&#x22;User&#x22; data-to=&#x22;Toolbar&#x22; data-style=&#x22;solid&#x22; data-arrow-start=&#x22;false&#x22; data-arrow-end=&#x22;true&#x22; data-label=&#x22;arrow keys&#x22; points=&#x22;113.22933333333327,44.900000000000006 113.22933333333327,80.9 94.18299999999999,80.9 94.18299999999999,161.2&#x22; fill=&#x22;none&#x22; stroke=&#x22;var(--_line)&#x22; stroke-width=&#x22;1&#x22; marker-end=&#x22;url(#arrowhead)&#x22; />
<polyline class=&#x22;edge&#x22; data-from=&#x22;ToggleItem&#x22; data-to=&#x22;ToggleGroup&#x22; data-style=&#x22;solid&#x22; data-arrow-start=&#x22;false&#x22; data-arrow-end=&#x22;true&#x22; data-label=&#x22;toggle(value)&#x22; points=&#x22;339.724,161.2 339.724,137.2 287.701,137.2 287.701,68.9 447.74969999999996,68.9 447.74969999999996,44.900000000000006&#x22; fill=&#x22;none&#x22; stroke=&#x22;var(--_line)&#x22; stroke-width=&#x22;1&#x22; marker-end=&#x22;url(#arrowhead)&#x22; />
<polyline class=&#x22;edge&#x22; data-from=&#x22;ToggleGroup&#x22; data-to=&#x22;Host&#x22; data-style=&#x22;solid&#x22; data-arrow-start=&#x22;false&#x22; data-arrow-end=&#x22;true&#x22; data-label=&#x22;[(value)] / valueChange&#x22; points=&#x22;520.0473,44.900000000000006 520.0473,68.9 642.8570000000001,68.9 642.8570000000001,161.2&#x22; fill=&#x22;none&#x22; stroke=&#x22;var(--_line)&#x22; stroke-width=&#x22;1&#x22; marker-end=&#x22;url(#arrowhead)&#x22; />
<polyline class=&#x22;edge&#x22; data-from=&#x22;ToggleGroup&#x22; data-to=&#x22;ToggleItem&#x22; data-style=&#x22;solid&#x22; data-arrow-start=&#x22;false&#x22; data-arrow-end=&#x22;true&#x22; data-label=&#x22;isSelected(value) → aria-pressed&#x22; points=&#x22;471.8489,44.900000000000006 471.8489,80.9 416.43899999999996,80.9 416.43899999999996,137.2 364.41599999999994,137.2 364.41599999999994,161.2&#x22; fill=&#x22;none&#x22; stroke=&#x22;var(--_line)&#x22; stroke-width=&#x22;1&#x22; marker-end=&#x22;url(#arrowhead)&#x22; />
<polyline class=&#x22;edge&#x22; data-from=&#x22;ToggleGroup&#x22; data-to=&#x22;ToggleItem&#x22; data-style=&#x22;solid&#x22; data-arrow-start=&#x22;false&#x22; data-arrow-end=&#x22;true&#x22; data-label=&#x22;itemVariant&#x22; points=&#x22;495.9481,44.900000000000006 495.9481,80.9 540.9350000000001,80.9 540.9350000000001,149.2 389.10799999999995,149.2 389.10799999999995,161.2&#x22; fill=&#x22;none&#x22; stroke=&#x22;var(--_line)&#x22; stroke-width=&#x22;1&#x22; marker-end=&#x22;url(#arrowhead)&#x22; />
<g class=&#x22;edge-label&#x22; data-from=&#x22;User&#x22; data-to=&#x22;ToggleItem&#x22; data-label=&#x22;click / Space / Enter&#x22;>
  <rect x=&#x22;133.88699999999994&#x22; y=&#x22;87.9&#x22; width=&#x22;110.31400000000002&#x22; height=&#x22;30.3&#x22; rx=&#x22;2&#x22; ry=&#x22;2&#x22; fill=&#x22;var(--bg)&#x22; stroke=&#x22;var(--_inner-stroke)&#x22; stroke-width=&#x22;1&#x22; />
  <text x=&#x22;189.04399999999995&#x22; y=&#x22;103.05000000000001&#x22; text-anchor=&#x22;middle&#x22; font-size=&#x22;11&#x22; font-weight=&#x22;400&#x22; fill=&#x22;var(--_text-sec)&#x22; dy=&#x22;3.8499999999999996&#x22;>click / Space / Enter</text>
</g>
<g class=&#x22;edge-label&#x22; data-from=&#x22;User&#x22; data-to=&#x22;Toolbar&#x22; data-label=&#x22;arrow keys&#x22;>
  <rect x=&#x22;58.18299999999999&#x22; y=&#x22;87.9&#x22; width=&#x22;71.70400000000001&#x22; height=&#x22;30.3&#x22; rx=&#x22;2&#x22; ry=&#x22;2&#x22; fill=&#x22;var(--bg)&#x22; stroke=&#x22;var(--_inner-stroke)&#x22; stroke-width=&#x22;1&#x22; />
  <text x=&#x22;94.035&#x22; y=&#x22;103.05000000000001&#x22; text-anchor=&#x22;middle&#x22; font-size=&#x22;11&#x22; font-weight=&#x22;400&#x22; fill=&#x22;var(--_text-sec)&#x22; dy=&#x22;3.8499999999999996&#x22;>arrow keys</text>
</g>
<g class=&#x22;edge-label&#x22; data-from=&#x22;ToggleItem&#x22; data-to=&#x22;ToggleGroup&#x22; data-label=&#x22;toggle(value)&#x22;>
  <rect x=&#x22;248.20100000000005&#x22; y=&#x22;87.9&#x22; width=&#x22;78.238&#x22; height=&#x22;30.3&#x22; rx=&#x22;2&#x22; ry=&#x22;2&#x22; fill=&#x22;var(--bg)&#x22; stroke=&#x22;var(--_inner-stroke)&#x22; stroke-width=&#x22;1&#x22; />
  <text x=&#x22;287.32000000000005&#x22; y=&#x22;103.05000000000001&#x22; text-anchor=&#x22;middle&#x22; font-size=&#x22;11&#x22; font-weight=&#x22;400&#x22; fill=&#x22;var(--_text-sec)&#x22; dy=&#x22;3.8499999999999996&#x22;>toggle(value)</text>
</g>
<g class=&#x22;edge-label&#x22; data-from=&#x22;ToggleGroup&#x22; data-to=&#x22;Host&#x22; data-label=&#x22;[(value)] / valueChange&#x22;>
  <rect x=&#x22;579.8570000000001&#x22; y=&#x22;87.9&#x22; width=&#x22;125.16400000000003&#x22; height=&#x22;30.3&#x22; rx=&#x22;2&#x22; ry=&#x22;2&#x22; fill=&#x22;var(--bg)&#x22; stroke=&#x22;var(--_inner-stroke)&#x22; stroke-width=&#x22;1&#x22; />
  <text x=&#x22;642.4390000000001&#x22; y=&#x22;103.05000000000001&#x22; text-anchor=&#x22;middle&#x22; font-size=&#x22;11&#x22; font-weight=&#x22;400&#x22; fill=&#x22;var(--_text-sec)&#x22; dy=&#x22;3.8499999999999996&#x22;>[(value)] / valueChange</text>
</g>
<g class=&#x22;edge-label&#x22; data-from=&#x22;ToggleGroup&#x22; data-to=&#x22;ToggleItem&#x22; data-label=&#x22;isSelected(value) → aria-pressed&#x22;>
  <rect x=&#x22;330.43899999999996&#x22; y=&#x22;87.9&#x22; width=&#x22;171.49600000000004&#x22; height=&#x22;30.3&#x22; rx=&#x22;2&#x22; ry=&#x22;2&#x22; fill=&#x22;var(--bg)&#x22; stroke=&#x22;var(--_inner-stroke)&#x22; stroke-width=&#x22;1&#x22; />
  <text x=&#x22;416.187&#x22; y=&#x22;103.05000000000001&#x22; text-anchor=&#x22;middle&#x22; font-size=&#x22;11&#x22; font-weight=&#x22;400&#x22; fill=&#x22;var(--_text-sec)&#x22; dy=&#x22;3.8499999999999996&#x22;>isSelected(value) → aria-pressed</text>
</g>
<g class=&#x22;edge-label&#x22; data-from=&#x22;ToggleGroup&#x22; data-to=&#x22;ToggleItem&#x22; data-label=&#x22;itemVariant&#x22;>
  <rect x=&#x22;505.93499999999995&#x22; y=&#x22;87.9&#x22; width=&#x22;69.92200000000001&#x22; height=&#x22;30.3&#x22; rx=&#x22;2&#x22; ry=&#x22;2&#x22; fill=&#x22;var(--bg)&#x22; stroke=&#x22;var(--_inner-stroke)&#x22; stroke-width=&#x22;1&#x22; />
  <text x=&#x22;540.896&#x22; y=&#x22;103.05000000000001&#x22; text-anchor=&#x22;middle&#x22; font-size=&#x22;11&#x22; font-weight=&#x22;400&#x22; fill=&#x22;var(--_text-sec)&#x22; dy=&#x22;3.8499999999999996&#x22;>itemVariant</text>
</g>
<g class=&#x22;node&#x22; data-id=&#x22;User&#x22; data-label=&#x22;User&#x22; data-shape=&#x22;rectangle&#x22;>
  <rect x=&#x22;89.36599999999993&#x22; y=&#x22;8&#x22; width=&#x22;71.59&#x22; height=&#x22;36.900000000000006&#x22; rx=&#x22;0&#x22; ry=&#x22;0&#x22; fill=&#x22;var(--_node-fill)&#x22; stroke=&#x22;var(--_node-stroke)&#x22; stroke-width=&#x22;0.75&#x22; />
  <text x=&#x22;125.16099999999993&#x22; y=&#x22;26.450000000000003&#x22; text-anchor=&#x22;middle&#x22; font-size=&#x22;13&#x22; font-weight=&#x22;500&#x22; fill=&#x22;var(--_text)&#x22; dy=&#x22;4.55&#x22;>User</text>
</g>
<g class=&#x22;node&#x22; data-id=&#x22;ToggleItem&#x22; data-label=&#x22;&quot;Toggle[value&#x22; data-shape=&#x22;rectangle&#x22;>
  <rect x=&#x22;290.34&#x22; y=&#x22;161.2&#x22; width=&#x22;123.46000000000001&#x22; height=&#x22;36.900000000000006&#x22; rx=&#x22;0&#x22; ry=&#x22;0&#x22; fill=&#x22;var(--_node-fill)&#x22; stroke=&#x22;var(--_node-stroke)&#x22; stroke-width=&#x22;0.75&#x22; />
  <text x=&#x22;352.07&#x22; y=&#x22;179.64999999999998&#x22; text-anchor=&#x22;middle&#x22; font-size=&#x22;13&#x22; font-weight=&#x22;500&#x22; fill=&#x22;var(--_text)&#x22; dy=&#x22;4.55&#x22;>&quot;Toggle[value</text>
</g>
<g class=&#x22;node&#x22; data-id=&#x22;Toolbar&#x22; data-label=&#x22;Toolbar (roving focus)&#x22; data-shape=&#x22;rectangle&#x22;>
  <rect x=&#x22;8&#x22; y=&#x22;161.2&#x22; width=&#x22;172.36599999999999&#x22; height=&#x22;36.900000000000006&#x22; rx=&#x22;0&#x22; ry=&#x22;0&#x22; fill=&#x22;var(--_node-fill)&#x22; stroke=&#x22;var(--_node-stroke)&#x22; stroke-width=&#x22;0.75&#x22; />
  <text x=&#x22;94.18299999999999&#x22; y=&#x22;179.64999999999998&#x22; text-anchor=&#x22;middle&#x22; font-size=&#x22;13&#x22; font-weight=&#x22;500&#x22; fill=&#x22;var(--_text)&#x22; dy=&#x22;4.55&#x22;>Toolbar (roving focus)</text>
</g>
<g class=&#x22;node&#x22; data-id=&#x22;ToggleGroup&#x22; data-label=&#x22;ToggleGroup&#x22; data-shape=&#x22;rectangle&#x22;>
  <rect x=&#x22;423.65049999999997&#x22; y=&#x22;8&#x22; width=&#x22;120.49600000000001&#x22; height=&#x22;36.900000000000006&#x22; rx=&#x22;0&#x22; ry=&#x22;0&#x22; fill=&#x22;var(--_node-fill)&#x22; stroke=&#x22;var(--_node-stroke)&#x22; stroke-width=&#x22;0.75&#x22; />
  <text x=&#x22;483.89849999999996&#x22; y=&#x22;26.450000000000003&#x22; text-anchor=&#x22;middle&#x22; font-size=&#x22;13&#x22; font-weight=&#x22;500&#x22; fill=&#x22;var(--_text)&#x22; dy=&#x22;4.55&#x22;>ToggleGroup</text>
</g>
<g class=&#x22;node&#x22; data-id=&#x22;Host&#x22; data-label=&#x22;Host component state&#x22; data-shape=&#x22;subroutine&#x22;>
  <rect x=&#x22;560.379&#x22; y=&#x22;161.2&#x22; width=&#x22;164.95600000000002&#x22; height=&#x22;36.900000000000006&#x22; rx=&#x22;0&#x22; ry=&#x22;0&#x22; fill=&#x22;var(--_node-fill)&#x22; stroke=&#x22;var(--_node-stroke)&#x22; stroke-width=&#x22;0.75&#x22; />
  <line x1=&#x22;568.379&#x22; y1=&#x22;161.2&#x22; x2=&#x22;568.379&#x22; y2=&#x22;198.1&#x22; stroke=&#x22;var(--_node-stroke)&#x22; stroke-width=&#x22;0.75&#x22; />
  <line x1=&#x22;717.335&#x22; y1=&#x22;161.2&#x22; x2=&#x22;717.335&#x22; y2=&#x22;198.1&#x22; stroke=&#x22;var(--_node-stroke)&#x22; stroke-width=&#x22;0.75&#x22; />
  <text x=&#x22;642.857&#x22; y=&#x22;179.64999999999998&#x22; text-anchor=&#x22;middle&#x22; font-size=&#x22;13&#x22; font-weight=&#x22;500&#x22; fill=&#x22;var(--_text)&#x22; dy=&#x22;4.55&#x22;>Host component state</text>
</g>
</svg>"
  chart="flowchart TD\r
    User -- click / Space / Enter --> ToggleItem[&#x22;Toggle[value] item&#x22;]\r
    User -- arrow keys --> Toolbar[&#x22;Toolbar (roving focus)&#x22;]\r
    ToggleItem -- &#x22;toggle(value)&#x22; --> ToggleGroup\r
    ToggleGroup -- &#x22;[(value)] / valueChange&#x22; --> Host[[&#x22;Host component state&#x22;]]\r
    ToggleGroup -- &#x22;isSelected(value) → aria-pressed&#x22; --> ToggleItem\r
    ToggleGroup -- itemVariant --> ToggleItem"
/>

## Recipes [#recipes]

### A single-selection segmented control [#a-single-selection-segmented-control]

The group's \`value\` model is always a \`string[]\`, even in single-selection mode — bind an array signal.

<CodeSample id="toggle-group" title="An exclusive status filter">
  <Lang value="angular">
    \`\`\`ts title="status-filter.component.ts"
    import { Component, signal } from "@angular/core";\r
    import { ToggleGroupComponent, ToggleItemComponent } from "@sinequa/galactik";\r
\r
    @Component({\r
      selector: "status-filter",\r
      imports: [ToggleGroupComponent, ToggleItemComponent],\r
      template: \`\r
        <ToggleGroup [(value)]="selected">\r
          <Toggle value="all">All</Toggle>\r
          <Toggle value="open">Open</Toggle>\r
          <Toggle value="closed">Closed</Toggle>\r
        </ToggleGroup>\r
      \`,\r
    })\r
    export class StatusFilterComponent {\r
      selected = signal<string[]>(["all"]);\r
    }
    \`\`\`
  </Lang>
</CodeSample>

### Icon-only toggles, in a row or a column [#icon-only-toggles-in-a-row-or-a-column]

With \`iconOnly\`, each toggle is a square (24px, 36px with \`size="md"\`) and its icon is centred. In a vertical group the\r
squares stay square and are centred in the column, not stretched to its width. A vertical group fills its container, so wrap it in a \`w-fit\` box to keep it narrow. Each toggle needs an \`aria-label\`.

<CodeSample id="toggle-icon-only" title="A vertical group of icon-only toggles">
  <Lang value="angular">
    \`\`\`ts title="view-switcher.component.ts"
    import { Component, signal } from "@angular/core";\r
    import { ClockIcon, FileIcon, ToggleGroupComponent, ToggleItemComponent } from "@sinequa/galactik";\r
\r
    @Component({\r
      selector: "view-switcher",\r
      imports: [ToggleGroupComponent, ToggleItemComponent, ClockIcon, FileIcon],\r
      template: \`\r
        <div class="w-fit">\r
          <ToggleGroup orientation="vertical" aria-label="View" [(value)]="selected">\r
            <Toggle value="recent" iconOnly aria-label="Recent"><ClockIcon class="toggle-icon" /></Toggle>\r
            <Toggle value="docs" iconOnly aria-label="Documents"><FileIcon class="toggle-icon" /></Toggle>\r
          </ToggleGroup>\r
        </div>\r
      \`,\r
    })\r
    export class ViewSwitcherComponent {\r
      selected = signal<string[]>(["docs"]);\r
    }
    \`\`\`
  </Lang>
</CodeSample>

### An icon and a label [#an-icon-and-a-label]

Put the two side by side: \`class="toggle-icon"\` on the icon and \`class="toggle-label"\` on the text (\`TOGGLE_ICON_CLASS\` /\r
\`TOGGLE_LABEL_CLASS\`). Unlike \`iconOnly\`, the toggle keeps its padding and takes the width of its content, and the label is\r
the accessible name. In a vertical group each toggle fills the width, icon and label at the start.

<CodeSample id="toggle-icon-label" title="A vertical group of toggles with an icon and a label">
  <Lang value="angular">
    \`\`\`ts title="view-switcher.component.ts"
    import { Component, signal } from "@angular/core";\r
    import { ClockIcon, FileIcon, ToggleGroupComponent, ToggleItemComponent } from "@sinequa/galactik";\r
\r
    @Component({\r
      selector: "view-switcher",\r
      imports: [ToggleGroupComponent, ToggleItemComponent, ClockIcon, FileIcon],\r
      template: \`\r
        <div class="w-48">\r
          <ToggleGroup orientation="vertical" aria-label="View" [(value)]="selected">\r
            <Toggle value="recent"><ClockIcon class="toggle-icon" /><span class="toggle-label">Recent</span></Toggle>\r
            <Toggle value="docs"><FileIcon class="toggle-icon" /><span class="toggle-label">Documents</span></Toggle>\r
          </ToggleGroup>\r
        </div>\r
      \`,\r
    })\r
    export class ViewSwitcherComponent {\r
      selected = signal<string[]>(["docs"]);\r
    }
    \`\`\`
  </Lang>
</CodeSample>

### A colour theme [#a-colour-theme]

\`scheme\` colours a toggle like \`Badge\`, \`Tag\` and \`Bullet\` (twelve names, \`sage\` by default). The scheme shows **on hover**\r
and **when the toggle is pressed**: soft fill, text, ring and underline of the scheme. Set it on the \`ToggleGroup\` for all the\r
toggles, or on a single \`Toggle\` to override.

<CodeSample id="toggle-scheme" title="A group in the success scheme, one toggle in error">
  <Lang value="angular">
    \`\`\`ts title="status-filter.component.ts"
    import { Component, signal } from "@angular/core";\r
    import { ToggleGroupComponent, ToggleItemComponent } from "@sinequa/galactik";\r
\r
    @Component({\r
      selector: "status-filter",\r
      imports: [ToggleGroupComponent, ToggleItemComponent],\r
      template: \`\r
        <ToggleGroup scheme="success" aria-label="Status" [(value)]="selected">\r
          <Toggle value="ok">Healthy</Toggle>\r
          <Toggle value="warn">Degraded</Toggle>\r
          <Toggle value="ko" scheme="error">Failing</Toggle>\r
        </ToggleGroup>\r
      \`,\r
    })\r
    export class StatusFilterComponent {\r
      selected = signal<string[]>(["ok"]);\r
    }
    \`\`\`
  </Lang>
</CodeSample>

### Without the underline [#without-the-underline]

A pressed toggle with a label is underlined. \`underline="false"\` removes the line, the pressed fill and ring still mark the state.\r
Set it on the \`ToggleGroup\` for all the toggles, or on a single \`Toggle\`.

<CodeSample id="toggle-underline" title="A group without the underline">
  <Lang value="angular">
    \`\`\`ts title="content-type.component.ts"
    import { Component, signal } from "@angular/core";\r
    import { ToggleGroupComponent, ToggleItemComponent } from "@sinequa/galactik";\r
\r
    @Component({\r
      selector: "content-type",\r
      imports: [ToggleGroupComponent, ToggleItemComponent],\r
      template: \`\r
        <ToggleGroup [underline]="false" aria-label="Content type" [(value)]="selected">\r
          <Toggle value="all">All</Toggle>\r
          <Toggle value="docs">Documents</Toggle>\r
        </ToggleGroup>\r
      \`,\r
    })\r
    export class ContentTypeComponent {\r
      selected = signal<string[]>(["all"]);\r
    }
    \`\`\`
  </Lang>
</CodeSample>

## Options [#options]

<TypeTable
  type="{\r
  variant: { type: '&#x22;unique&#x22; | &#x22;multi&#x22;', default: '&#x22;unique&#x22;', description: &#x22;Color palette (\`unique\` and \`multi\` are drawn identically). A grouped item inherits its parent ToggleGroup's palette unless it sets its own.&#x22; },\r
  size: { type: '&#x22;sm&#x22; | &#x22;md&#x22;', default: '&#x22;sm&#x22;', description: '&#x22;small&#x22;/&#x22;medium&#x22; accepted as legacy aliases.' },\r
  scheme: { type: '&#x22;sage&#x22; | &#x22;almond&#x22; | &#x22;pink&#x22; | &#x22;grey&#x22; | &#x22;yellow&#x22; | &#x22;cherry&#x22; | &#x22;indigo&#x22; | &#x22;cyan&#x22; | &#x22;success&#x22; | &#x22;warning&#x22; | &#x22;info&#x22; | &#x22;error&#x22;', default: '&#x22;sage&#x22;', description: &#x22;Colour theme shown on hover and when pressed. On a ToggleGroup it is inherited by the toggles unless one sets its own.&#x22; },\r
  underline: { type: &#x22;boolean&#x22;, default: &#x22;true&#x22;, description: &#x22;Underline under the label of a pressed toggle. false removes it, the fill and the ring still mark the state. On a ToggleGroup it is inherited by the toggles unless one sets its own.&#x22; },\r
  iconOnly: { type: &#x22;boolean&#x22;, default: &#x22;false&#x22;, description: &#x22;Renders a square, icon-only pill. Give it an aria-label.&#x22; },\r
  disabled: { type: &#x22;boolean&#x22;, default: &#x22;false&#x22;, description: &#x22;Disables the toggle (aria-disabled, not focusable, click ignored). On a ToggleGroup it disables the whole group.&#x22; },\r
  class: { type: &#x22;string&#x22;, description: &#x22;Extra class(es), merged via cn.&#x22; },\r
  &#x22;ToggleGroup.multi&#x22;: { type: &#x22;boolean&#x22;, default: &#x22;false&#x22;, description: &#x22;Independent selections instead of an exclusive one.&#x22; },\r
  &#x22;ToggleGroup.value&#x22;: { type: &#x22;string[]&#x22;, default: &#x22;[]&#x22;, description: &#x22;Model — identities of the pressed toggles, two-way bindable with [(value)].&#x22; },\r
  &#x22;ToggleGroup.orientation&#x22;: { type: '&#x22;horizontal&#x22; | &#x22;vertical&#x22; | undefined', description: &#x22;Forces the arrow-key axis, aria-orientation and the layout. Absent, the group adapts to its container: a row while the toggles fit, a column otherwise.&#x22; },\r
  &#x22;ToggleGroup.shape&#x22;: { type: '&#x22;pill&#x22; | &#x22;square&#x22;', default: '&#x22;pill&#x22;', description: &#x22;Corner style: pill-shaped toggles in a group whose corners are capped at 12px (so a group that wraps onto several rows is not an ellipse), or the softer corners of the tables. Inherited by the toggles (a Toggle can set its own). Always square when the group is a column.&#x22; },\r
  pressed: { type: &#x22;boolean&#x22;, default: &#x22;false&#x22;, description: &#x22;Standalone Toggle only — two-way bindable pressed state.&#x22; },\r
  value: { type: &#x22;string&#x22;, description: &#x22;Grouped item only. Required — the widget's identity within the parent ToggleGroup's selection.&#x22; },\r
}"
/>

## Pitfalls [#pitfalls]

<Accordions>
  <Accordion title="The group is announced as a toolbar with no name, or an icon-only toggle has no name">
    \`ToggleGroup\` carries \`role="toolbar"\` but has no \`aria-label\` input: set a plain \`aria-label\` (or \`aria-labelledby\`)\r
    attribute on the group, e.g. \`<ToggleGroup aria-label="Content type">\`. A \`Toggle\` with \`iconOnly\` has no text, so give it\r
    an \`aria-label\` as well.
  </Accordion>

  <Accordion title="My toggles turn into a column (or are cut off) in a narrow container">
    With no \`orientation\`, the group follows the width of its container: a row while every toggle fits, a column when they no\r
    longer do (nothing is clipped). Set \`orientation="horizontal"\` to keep a row — the toggles then wrap onto the next row.\r
    If you still see a clip, a parent with \`overflow: hidden\` is narrower than a single toggle.
  </Accordion>

  <Accordion title="Re-clicking the active item in a single-selection group empties the whole selection">
    Intended behavior of \`ToggleGroup.toggle()\`, not a bug: in single-selection mode, re-activating\r
    the currently selected item deselects it (\`value\` becomes \`[]\`). If a view must always have exactly one active item (a view-mode\r
    switcher, say), bind the group with a one-way \`[value]\` + \`(valueChange)\` pair and reject empty emissions in\r
    the handler, rather than \`[(value)]\`.
  </Accordion>

  <Accordion title="A grouped Toggle[value] throws or reports a violation with no ancestor group">
    A grouped item requires an ancestor \`<ToggleGroup>\` (or any \`ngToolbar\`) — \`ToolbarWidget\` resolves\r
    \`inject(Toolbar)\` through the regular element-injector hierarchy, so \`<Toggle value>\` items must be light-DOM\r
    descendants of \`<ToggleGroup>\`, not children of some other wrapping component.
  </Accordion>
</Accordions>
`,a={contents:[{heading:void 0,content:"`Toggle` is a pill-shaped pressed/unpressed button. Used alone it is a self-contained two-way `[(pressed)]`\r\ncontrol; nested inside a `ToggleGroup` it becomes an item of a segmented control — `single` (exclusive, like a\r\nradio group) or `multi` (independent selections)."},{heading:`how-it-works`,content:"`Toggle` (standalone) and `Toggle[value]` (grouped item) are two distinct components sharing the `Toggle`/\r\n`toggle` tag name, discriminated by the presence of the `value` attribute. Grouped items require an ancestor\r\n`<ToggleGroup>`. The group applies `@angular/aria/toolbar` as a host directive, which provides the roving tabindex and\r\nthe arrow keys; since `@angular/aria` 22.2 the toolbar no longer carries a selection, so the **group owns it** (its `value`\r\nmodel and `multi`) and the items drive it."},{heading:`a-single-selection-segmented-control`,content:"The group's `value` model is always a `string[]`, even in single-selection mode — bind an array signal."},{heading:`icon-only-toggles-in-a-row-or-a-column`,content:'With `iconOnly`, each toggle is a square (24px, 36px with `size="md"`) and its icon is centred. In a vertical group the\r\nsquares stay square and are centred in the column, not stretched to its width. A vertical group fills its container, so wrap it in a `w-fit` box to keep it narrow. Each toggle needs an `aria-label`.'},{heading:`an-icon-and-a-label`,content:'Put the two side by side: `class="toggle-icon"` on the icon and `class="toggle-label"` on the text (`TOGGLE_ICON_CLASS` /\r\n`TOGGLE_LABEL_CLASS`). Unlike `iconOnly`, the toggle keeps its padding and takes the width of its content, and the label is\r\nthe accessible name. In a vertical group each toggle fills the width, icon and label at the start.'},{heading:`a-colour-theme`,content:"`scheme` colours a toggle like `Badge`, `Tag` and `Bullet` (twelve names, `sage` by default). The scheme shows **on hover**\r\nand **when the toggle is pressed**: soft fill, text, ring and underline of the scheme. Set it on the `ToggleGroup` for all the\r\ntoggles, or on a single `Toggle` to override."},{heading:`without-the-underline`,content:'A pressed toggle with a label is underlined. `underline="false"` removes the line, the pressed fill and ring still mark the state.\r\nSet it on the `ToggleGroup` for all the toggles, or on a single `Toggle`.'},{heading:`options`,content:`<TypeTable
  type="{\r
  variant: { type: '&#x22;unique&#x22; | &#x22;multi&#x22;', default: '&#x22;unique&#x22;', description: &#x22;Color palette (\`unique\` and \`multi\` are drawn identically). A grouped item inherits its parent ToggleGroup's palette unless it sets its own.&#x22; },\r
  size: { type: '&#x22;sm&#x22; | &#x22;md&#x22;', default: '&#x22;sm&#x22;', description: '&#x22;small&#x22;/&#x22;medium&#x22; accepted as legacy aliases.' },\r
  scheme: { type: '&#x22;sage&#x22; | &#x22;almond&#x22; | &#x22;pink&#x22; | &#x22;grey&#x22; | &#x22;yellow&#x22; | &#x22;cherry&#x22; | &#x22;indigo&#x22; | &#x22;cyan&#x22; | &#x22;success&#x22; | &#x22;warning&#x22; | &#x22;info&#x22; | &#x22;error&#x22;', default: '&#x22;sage&#x22;', description: &#x22;Colour theme shown on hover and when pressed. On a ToggleGroup it is inherited by the toggles unless one sets its own.&#x22; },\r
  underline: { type: &#x22;boolean&#x22;, default: &#x22;true&#x22;, description: &#x22;Underline under the label of a pressed toggle. false removes it, the fill and the ring still mark the state. On a ToggleGroup it is inherited by the toggles unless one sets its own.&#x22; },\r
  iconOnly: { type: &#x22;boolean&#x22;, default: &#x22;false&#x22;, description: &#x22;Renders a square, icon-only pill. Give it an aria-label.&#x22; },\r
  disabled: { type: &#x22;boolean&#x22;, default: &#x22;false&#x22;, description: &#x22;Disables the toggle (aria-disabled, not focusable, click ignored). On a ToggleGroup it disables the whole group.&#x22; },\r
  class: { type: &#x22;string&#x22;, description: &#x22;Extra class(es), merged via cn.&#x22; },\r
  &#x22;ToggleGroup.multi&#x22;: { type: &#x22;boolean&#x22;, default: &#x22;false&#x22;, description: &#x22;Independent selections instead of an exclusive one.&#x22; },\r
  &#x22;ToggleGroup.value&#x22;: { type: &#x22;string[]&#x22;, default: &#x22;[]&#x22;, description: &#x22;Model — identities of the pressed toggles, two-way bindable with [(value)].&#x22; },\r
  &#x22;ToggleGroup.orientation&#x22;: { type: '&#x22;horizontal&#x22; | &#x22;vertical&#x22; | undefined', description: &#x22;Forces the arrow-key axis, aria-orientation and the layout. Absent, the group adapts to its container: a row while the toggles fit, a column otherwise.&#x22; },\r
  &#x22;ToggleGroup.shape&#x22;: { type: '&#x22;pill&#x22; | &#x22;square&#x22;', default: '&#x22;pill&#x22;', description: &#x22;Corner style: pill-shaped toggles in a group whose corners are capped at 12px (so a group that wraps onto several rows is not an ellipse), or the softer corners of the tables. Inherited by the toggles (a Toggle can set its own). Always square when the group is a column.&#x22; },\r
  pressed: { type: &#x22;boolean&#x22;, default: &#x22;false&#x22;, description: &#x22;Standalone Toggle only — two-way bindable pressed state.&#x22; },\r
  value: { type: &#x22;string&#x22;, description: &#x22;Grouped item only. Required — the widget's identity within the parent ToggleGroup's selection.&#x22; },\r
}"
/>`},{heading:`pitfalls`,content:'`ToggleGroup` carries `role="toolbar"` but has no `aria-label` input: set a plain `aria-label` (or `aria-labelledby`)\r\nattribute on the group, e.g. `<ToggleGroup aria-label="Content type">`. A `Toggle` with `iconOnly` has no text, so give it\r\nan `aria-label` as well.'},{heading:`pitfalls`,content:'With no `orientation`, the group follows the width of its container: a row while every toggle fits, a column when they no\r\nlonger do (nothing is clipped). Set `orientation="horizontal"` to keep a row — the toggles then wrap onto the next row.\r\nIf you still see a clip, a parent with `overflow: hidden` is narrower than a single toggle.'},{heading:`pitfalls`,content:"Intended behavior of `ToggleGroup.toggle()`, not a bug: in single-selection mode, re-activating\r\nthe currently selected item deselects it (`value` becomes `[]`). If a view must always have exactly one active item (a view-mode\r\nswitcher, say), bind the group with a one-way `[value]` + `(valueChange)` pair and reject empty emissions in\r\nthe handler, rather than `[(value)]`."},{heading:`pitfalls`,content:"A grouped item requires an ancestor `<ToggleGroup>` (or any `ngToolbar`) — `ToolbarWidget` resolves\r\n`inject(Toolbar)` through the regular element-injector hierarchy, so `<Toggle value>` items must be light-DOM\r\ndescendants of `<ToggleGroup>`, not children of some other wrapping component."}],headings:[{id:`minimal-example`,content:`Minimal example`},{id:`how-it-works`,content:`How it works`},{id:`recipes`,content:`Recipes`},{id:`a-single-selection-segmented-control`,content:`A single-selection segmented control`},{id:`icon-only-toggles-in-a-row-or-a-column`,content:`Icon-only toggles, in a row or a column`},{id:`an-icon-and-a-label`,content:`An icon and a label`},{id:`a-colour-theme`,content:`A colour theme`},{id:`without-the-underline`,content:`Without the underline`},{id:`options`,content:`Options`},{id:`pitfalls`,content:`Pitfalls`}]},o=[{depth:2,url:`#minimal-example`,title:(0,n.jsx)(n.Fragment,{children:`Minimal example`})},{depth:2,url:`#how-it-works`,title:(0,n.jsx)(n.Fragment,{children:`How it works`})},{depth:2,url:`#recipes`,title:(0,n.jsx)(n.Fragment,{children:`Recipes`})},{depth:3,url:`#a-single-selection-segmented-control`,title:(0,n.jsx)(n.Fragment,{children:`A single-selection segmented control`})},{depth:3,url:`#icon-only-toggles-in-a-row-or-a-column`,title:(0,n.jsx)(n.Fragment,{children:`Icon-only toggles, in a row or a column`})},{depth:3,url:`#an-icon-and-a-label`,title:(0,n.jsx)(n.Fragment,{children:`An icon and a label`})},{depth:3,url:`#a-colour-theme`,title:(0,n.jsx)(n.Fragment,{children:`A colour theme`})},{depth:3,url:`#without-the-underline`,title:(0,n.jsx)(n.Fragment,{children:`Without the underline`})},{depth:2,url:`#options`,title:(0,n.jsx)(n.Fragment,{children:`Options`})},{depth:2,url:`#pitfalls`,title:(0,n.jsx)(n.Fragment,{children:`Pitfalls`})}];function s(e){let t={code:`code`,h2:`h2`,h3:`h3`,p:`p`,pre:`pre`,span:`span`,strong:`strong`,...e.components},{Accordion:r,Accordions:i,CodeSample:a,Lang:o,Mermaid:s,TypeTable:c}=t;return r||l(`Accordion`,!0),i||l(`Accordions`,!0),a||l(`CodeSample`,!0),o||l(`Lang`,!0),s||l(`Mermaid`,!0),c||l(`TypeTable`,!0),(0,n.jsxs)(n.Fragment,{children:[(0,n.jsxs)(t.p,{children:[(0,n.jsx)(t.code,{children:`Toggle`}),` is a pill-shaped pressed/unpressed button. Used alone it is a self-contained two-way `,(0,n.jsx)(t.code,{children:`[(pressed)]`}),`\r
control; nested inside a `,(0,n.jsx)(t.code,{children:`ToggleGroup`}),` it becomes an item of a segmented control — `,(0,n.jsx)(t.code,{children:`single`}),` (exclusive, like a\r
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
`,(0,n.jsxs)(t.p,{children:[(0,n.jsx)(t.code,{children:`Toggle`}),` (standalone) and `,(0,n.jsx)(t.code,{children:`Toggle[value]`}),` (grouped item) are two distinct components sharing the `,(0,n.jsx)(t.code,{children:`Toggle`}),`/\r
`,(0,n.jsx)(t.code,{children:`toggle`}),` tag name, discriminated by the presence of the `,(0,n.jsx)(t.code,{children:`value`}),` attribute. Grouped items require an ancestor\r
`,(0,n.jsx)(t.code,{children:`<ToggleGroup>`}),`. The group applies `,(0,n.jsx)(t.code,{children:`@angular/aria/toolbar`}),` as a host directive, which provides the roving tabindex and\r
the arrow keys; since `,(0,n.jsx)(t.code,{children:`@angular/aria`}),` 22.2 the toolbar no longer carries a selection, so the `,(0,n.jsx)(t.strong,{children:`group owns it`}),` (its `,(0,n.jsx)(t.code,{children:`value`}),`\r
model and `,(0,n.jsx)(t.code,{children:`multi`}),`) and the items drive it.`]}),`
`,(0,n.jsx)(s,{svg:`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 742.4390000000001 209.2" width="742.4390000000001" height="209.2" style="--bg:var(--color-fd-card);--fg:var(--color-fd-foreground);--line:var(--color-fd-muted-foreground);--accent:var(--color-fd-primary);--muted:var(--color-fd-muted-foreground);--surface:var(--color-fd-secondary);--border:color-mix(in oklab, var(--color-fd-muted-foreground) 70%, var(--color-fd-border))">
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
<polyline class="edge" data-from="User" data-to="ToggleItem" data-style="solid" data-arrow-start="false" data-arrow-end="true" data-label="click / Space / Enter" points="137.09266666666662,44.900000000000006 137.09266666666662,80.9 189.38699999999994,80.9 189.38699999999994,149.2 315.032,149.2 315.032,161.2" fill="none" stroke="var(--_line)" stroke-width="1" marker-end="url(#arrowhead)" />
<polyline class="edge" data-from="User" data-to="Toolbar" data-style="solid" data-arrow-start="false" data-arrow-end="true" data-label="arrow keys" points="113.22933333333327,44.900000000000006 113.22933333333327,80.9 94.18299999999999,80.9 94.18299999999999,161.2" fill="none" stroke="var(--_line)" stroke-width="1" marker-end="url(#arrowhead)" />
<polyline class="edge" data-from="ToggleItem" data-to="ToggleGroup" data-style="solid" data-arrow-start="false" data-arrow-end="true" data-label="toggle(value)" points="339.724,161.2 339.724,137.2 287.701,137.2 287.701,68.9 447.74969999999996,68.9 447.74969999999996,44.900000000000006" fill="none" stroke="var(--_line)" stroke-width="1" marker-end="url(#arrowhead)" />
<polyline class="edge" data-from="ToggleGroup" data-to="Host" data-style="solid" data-arrow-start="false" data-arrow-end="true" data-label="[(value)] / valueChange" points="520.0473,44.900000000000006 520.0473,68.9 642.8570000000001,68.9 642.8570000000001,161.2" fill="none" stroke="var(--_line)" stroke-width="1" marker-end="url(#arrowhead)" />
<polyline class="edge" data-from="ToggleGroup" data-to="ToggleItem" data-style="solid" data-arrow-start="false" data-arrow-end="true" data-label="isSelected(value) → aria-pressed" points="471.8489,44.900000000000006 471.8489,80.9 416.43899999999996,80.9 416.43899999999996,137.2 364.41599999999994,137.2 364.41599999999994,161.2" fill="none" stroke="var(--_line)" stroke-width="1" marker-end="url(#arrowhead)" />
<polyline class="edge" data-from="ToggleGroup" data-to="ToggleItem" data-style="solid" data-arrow-start="false" data-arrow-end="true" data-label="itemVariant" points="495.9481,44.900000000000006 495.9481,80.9 540.9350000000001,80.9 540.9350000000001,149.2 389.10799999999995,149.2 389.10799999999995,161.2" fill="none" stroke="var(--_line)" stroke-width="1" marker-end="url(#arrowhead)" />
<g class="edge-label" data-from="User" data-to="ToggleItem" data-label="click / Space / Enter">
  <rect x="133.88699999999994" y="87.9" width="110.31400000000002" height="30.3" rx="2" ry="2" fill="var(--bg)" stroke="var(--_inner-stroke)" stroke-width="1" />
  <text x="189.04399999999995" y="103.05000000000001" text-anchor="middle" font-size="11" font-weight="400" fill="var(--_text-sec)" dy="3.8499999999999996">click / Space / Enter</text>
</g>
<g class="edge-label" data-from="User" data-to="Toolbar" data-label="arrow keys">
  <rect x="58.18299999999999" y="87.9" width="71.70400000000001" height="30.3" rx="2" ry="2" fill="var(--bg)" stroke="var(--_inner-stroke)" stroke-width="1" />
  <text x="94.035" y="103.05000000000001" text-anchor="middle" font-size="11" font-weight="400" fill="var(--_text-sec)" dy="3.8499999999999996">arrow keys</text>
</g>
<g class="edge-label" data-from="ToggleItem" data-to="ToggleGroup" data-label="toggle(value)">
  <rect x="248.20100000000005" y="87.9" width="78.238" height="30.3" rx="2" ry="2" fill="var(--bg)" stroke="var(--_inner-stroke)" stroke-width="1" />
  <text x="287.32000000000005" y="103.05000000000001" text-anchor="middle" font-size="11" font-weight="400" fill="var(--_text-sec)" dy="3.8499999999999996">toggle(value)</text>
</g>
<g class="edge-label" data-from="ToggleGroup" data-to="Host" data-label="[(value)] / valueChange">
  <rect x="579.8570000000001" y="87.9" width="125.16400000000003" height="30.3" rx="2" ry="2" fill="var(--bg)" stroke="var(--_inner-stroke)" stroke-width="1" />
  <text x="642.4390000000001" y="103.05000000000001" text-anchor="middle" font-size="11" font-weight="400" fill="var(--_text-sec)" dy="3.8499999999999996">[(value)] / valueChange</text>
</g>
<g class="edge-label" data-from="ToggleGroup" data-to="ToggleItem" data-label="isSelected(value) → aria-pressed">
  <rect x="330.43899999999996" y="87.9" width="171.49600000000004" height="30.3" rx="2" ry="2" fill="var(--bg)" stroke="var(--_inner-stroke)" stroke-width="1" />
  <text x="416.187" y="103.05000000000001" text-anchor="middle" font-size="11" font-weight="400" fill="var(--_text-sec)" dy="3.8499999999999996">isSelected(value) → aria-pressed</text>
</g>
<g class="edge-label" data-from="ToggleGroup" data-to="ToggleItem" data-label="itemVariant">
  <rect x="505.93499999999995" y="87.9" width="69.92200000000001" height="30.3" rx="2" ry="2" fill="var(--bg)" stroke="var(--_inner-stroke)" stroke-width="1" />
  <text x="540.896" y="103.05000000000001" text-anchor="middle" font-size="11" font-weight="400" fill="var(--_text-sec)" dy="3.8499999999999996">itemVariant</text>
</g>
<g class="node" data-id="User" data-label="User" data-shape="rectangle">
  <rect x="89.36599999999993" y="8" width="71.59" height="36.900000000000006" rx="0" ry="0" fill="var(--_node-fill)" stroke="var(--_node-stroke)" stroke-width="0.75" />
  <text x="125.16099999999993" y="26.450000000000003" text-anchor="middle" font-size="13" font-weight="500" fill="var(--_text)" dy="4.55">User</text>
</g>
<g class="node" data-id="ToggleItem" data-label="&quot;Toggle[value" data-shape="rectangle">
  <rect x="290.34" y="161.2" width="123.46000000000001" height="36.900000000000006" rx="0" ry="0" fill="var(--_node-fill)" stroke="var(--_node-stroke)" stroke-width="0.75" />
  <text x="352.07" y="179.64999999999998" text-anchor="middle" font-size="13" font-weight="500" fill="var(--_text)" dy="4.55">&quot;Toggle[value</text>
</g>
<g class="node" data-id="Toolbar" data-label="Toolbar (roving focus)" data-shape="rectangle">
  <rect x="8" y="161.2" width="172.36599999999999" height="36.900000000000006" rx="0" ry="0" fill="var(--_node-fill)" stroke="var(--_node-stroke)" stroke-width="0.75" />
  <text x="94.18299999999999" y="179.64999999999998" text-anchor="middle" font-size="13" font-weight="500" fill="var(--_text)" dy="4.55">Toolbar (roving focus)</text>
</g>
<g class="node" data-id="ToggleGroup" data-label="ToggleGroup" data-shape="rectangle">
  <rect x="423.65049999999997" y="8" width="120.49600000000001" height="36.900000000000006" rx="0" ry="0" fill="var(--_node-fill)" stroke="var(--_node-stroke)" stroke-width="0.75" />
  <text x="483.89849999999996" y="26.450000000000003" text-anchor="middle" font-size="13" font-weight="500" fill="var(--_text)" dy="4.55">ToggleGroup</text>
</g>
<g class="node" data-id="Host" data-label="Host component state" data-shape="subroutine">
  <rect x="560.379" y="161.2" width="164.95600000000002" height="36.900000000000006" rx="0" ry="0" fill="var(--_node-fill)" stroke="var(--_node-stroke)" stroke-width="0.75" />
  <line x1="568.379" y1="161.2" x2="568.379" y2="198.1" stroke="var(--_node-stroke)" stroke-width="0.75" />
  <line x1="717.335" y1="161.2" x2="717.335" y2="198.1" stroke="var(--_node-stroke)" stroke-width="0.75" />
  <text x="642.857" y="179.64999999999998" text-anchor="middle" font-size="13" font-weight="500" fill="var(--_text)" dy="4.55">Host component state</text>
</g>
</svg>`,chart:`flowchart TD\r
    User -- click / Space / Enter --> ToggleItem["Toggle[value] item"]\r
    User -- arrow keys --> Toolbar["Toolbar (roving focus)"]\r
    ToggleItem -- "toggle(value)" --> ToggleGroup\r
    ToggleGroup -- "[(value)] / valueChange" --> Host[["Host component state"]]\r
    ToggleGroup -- "isSelected(value) → aria-pressed" --> ToggleItem\r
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
`,(0,n.jsx)(t.h3,{id:`icon-only-toggles-in-a-row-or-a-column`,children:`Icon-only toggles, in a row or a column`}),`
`,(0,n.jsxs)(t.p,{children:[`With `,(0,n.jsx)(t.code,{children:`iconOnly`}),`, each toggle is a square (24px, 36px with `,(0,n.jsx)(t.code,{children:`size="md"`}),`) and its icon is centred. In a vertical group the\r
squares stay square and are centred in the column, not stretched to its width. A vertical group fills its container, so wrap it in a `,(0,n.jsx)(t.code,{children:`w-fit`}),` box to keep it narrow. Each toggle needs an `,(0,n.jsx)(t.code,{children:`aria-label`}),`.`]}),`
`,(0,n.jsx)(a,{id:`toggle-icon-only`,title:`A vertical group of icon-only toggles`,children:(0,n.jsx)(o,{value:`angular`,children:(0,n.jsx)(n.Fragment,{children:(0,n.jsx)(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-light":`#24292e`,"--shiki-dark":`#e1e4e8`,"--shiki-light-bg":`#fff`,"--shiki-dark-bg":`#24292e`},tabIndex:`0`,title:`view-switcher.component.ts`,icon:`<svg viewBox="0 0 24 24"><path d="M1.125 0C.502 0 0 .502 0 1.125v21.75C0 23.498.502 24 1.125 24h21.75c.623 0 1.125-.502 1.125-1.125V1.125C24 .502 23.498 0 22.875 0zm17.363 9.75c.612 0 1.154.037 1.627.111a6.38 6.38 0 0 1 1.306.34v2.458a3.95 3.95 0 0 0-.643-.361 5.093 5.093 0 0 0-.717-.26 5.453 5.453 0 0 0-1.426-.2c-.3 0-.573.028-.819.086a2.1 2.1 0 0 0-.623.242c-.17.104-.3.229-.393.374a.888.888 0 0 0-.14.49c0 .196.053.373.156.529.104.156.252.304.443.444s.423.276.696.41c.273.135.582.274.926.416.47.197.892.407 1.266.628.374.222.695.473.963.753.268.279.472.598.614.957.142.359.214.776.214 1.253 0 .657-.125 1.21-.373 1.656a3.033 3.033 0 0 1-1.012 1.085 4.38 4.38 0 0 1-1.487.596c-.566.12-1.163.18-1.79.18a9.916 9.916 0 0 1-1.84-.164 5.544 5.544 0 0 1-1.512-.493v-2.63a5.033 5.033 0 0 0 3.237 1.2c.333 0 .624-.03.872-.09.249-.06.456-.144.623-.25.166-.108.29-.234.373-.38a1.023 1.023 0 0 0-.074-1.089 2.12 2.12 0 0 0-.537-.5 5.597 5.597 0 0 0-.807-.444 27.72 27.72 0 0 0-1.007-.436c-.918-.383-1.602-.852-2.053-1.405-.45-.553-.676-1.222-.676-2.005 0-.614.123-1.141.369-1.582.246-.441.58-.804 1.004-1.089a4.494 4.494 0 0 1 1.47-.629 7.536 7.536 0 0 1 1.77-.201zm-15.113.188h9.563v2.166H9.506v9.646H6.789v-9.646H3.375z" fill="currentColor" /></svg>`,children:(0,n.jsxs)(t.code,{children:[(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`import`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` { Component, signal } `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`from`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:` "@angular/core"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`;`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`import`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` { ClockIcon, FileIcon, ToggleGroupComponent, ToggleItemComponent } `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`from`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:` "@sinequa/galactik"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`;`})]}),`
`,(0,n.jsx)(t.span,{className:`line`}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`@`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:`Component`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`({`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`  selector: `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`"view-switcher"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`,`})]}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`  imports: [ToggleGroupComponent, ToggleItemComponent, ClockIcon, FileIcon],`})}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`  template: `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:"`"})]}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`    <div class="w-fit">`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`      <ToggleGroup orientation="vertical" aria-label="View" [(value)]="selected">`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`        <Toggle value="recent" iconOnly aria-label="Recent"><ClockIcon class="toggle-icon" /></Toggle>`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`        <Toggle value="docs" iconOnly aria-label="Documents"><FileIcon class="toggle-icon" /></Toggle>`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`      </ToggleGroup>`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`    </div>`})}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:"  `"}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`,`})]}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`})`})}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`export`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:` class`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:` ViewSwitcherComponent`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` {`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#E36209`,"--shiki-dark":`#FFAB70`},children:`  selected`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:` =`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:` signal`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`<`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#005CC5`,"--shiki-dark":`#79B8FF`},children:`string`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`[]>([`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`"docs"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`]);`})]}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`}`})})]})})})})}),`
`,(0,n.jsx)(t.h3,{id:`an-icon-and-a-label`,children:`An icon and a label`}),`
`,(0,n.jsxs)(t.p,{children:[`Put the two side by side: `,(0,n.jsx)(t.code,{children:`class="toggle-icon"`}),` on the icon and `,(0,n.jsx)(t.code,{children:`class="toggle-label"`}),` on the text (`,(0,n.jsx)(t.code,{children:`TOGGLE_ICON_CLASS`}),` /\r
`,(0,n.jsx)(t.code,{children:`TOGGLE_LABEL_CLASS`}),`). Unlike `,(0,n.jsx)(t.code,{children:`iconOnly`}),`, the toggle keeps its padding and takes the width of its content, and the label is\r
the accessible name. In a vertical group each toggle fills the width, icon and label at the start.`]}),`
`,(0,n.jsx)(a,{id:`toggle-icon-label`,title:`A vertical group of toggles with an icon and a label`,children:(0,n.jsx)(o,{value:`angular`,children:(0,n.jsx)(n.Fragment,{children:(0,n.jsx)(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-light":`#24292e`,"--shiki-dark":`#e1e4e8`,"--shiki-light-bg":`#fff`,"--shiki-dark-bg":`#24292e`},tabIndex:`0`,title:`view-switcher.component.ts`,icon:`<svg viewBox="0 0 24 24"><path d="M1.125 0C.502 0 0 .502 0 1.125v21.75C0 23.498.502 24 1.125 24h21.75c.623 0 1.125-.502 1.125-1.125V1.125C24 .502 23.498 0 22.875 0zm17.363 9.75c.612 0 1.154.037 1.627.111a6.38 6.38 0 0 1 1.306.34v2.458a3.95 3.95 0 0 0-.643-.361 5.093 5.093 0 0 0-.717-.26 5.453 5.453 0 0 0-1.426-.2c-.3 0-.573.028-.819.086a2.1 2.1 0 0 0-.623.242c-.17.104-.3.229-.393.374a.888.888 0 0 0-.14.49c0 .196.053.373.156.529.104.156.252.304.443.444s.423.276.696.41c.273.135.582.274.926.416.47.197.892.407 1.266.628.374.222.695.473.963.753.268.279.472.598.614.957.142.359.214.776.214 1.253 0 .657-.125 1.21-.373 1.656a3.033 3.033 0 0 1-1.012 1.085 4.38 4.38 0 0 1-1.487.596c-.566.12-1.163.18-1.79.18a9.916 9.916 0 0 1-1.84-.164 5.544 5.544 0 0 1-1.512-.493v-2.63a5.033 5.033 0 0 0 3.237 1.2c.333 0 .624-.03.872-.09.249-.06.456-.144.623-.25.166-.108.29-.234.373-.38a1.023 1.023 0 0 0-.074-1.089 2.12 2.12 0 0 0-.537-.5 5.597 5.597 0 0 0-.807-.444 27.72 27.72 0 0 0-1.007-.436c-.918-.383-1.602-.852-2.053-1.405-.45-.553-.676-1.222-.676-2.005 0-.614.123-1.141.369-1.582.246-.441.58-.804 1.004-1.089a4.494 4.494 0 0 1 1.47-.629 7.536 7.536 0 0 1 1.77-.201zm-15.113.188h9.563v2.166H9.506v9.646H6.789v-9.646H3.375z" fill="currentColor" /></svg>`,children:(0,n.jsxs)(t.code,{children:[(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`import`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` { Component, signal } `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`from`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:` "@angular/core"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`;`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`import`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` { ClockIcon, FileIcon, ToggleGroupComponent, ToggleItemComponent } `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`from`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:` "@sinequa/galactik"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`;`})]}),`
`,(0,n.jsx)(t.span,{className:`line`}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`@`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:`Component`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`({`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`  selector: `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`"view-switcher"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`,`})]}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`  imports: [ToggleGroupComponent, ToggleItemComponent, ClockIcon, FileIcon],`})}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`  template: `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:"`"})]}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`    <div class="w-48">`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`      <ToggleGroup orientation="vertical" aria-label="View" [(value)]="selected">`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`        <Toggle value="recent"><ClockIcon class="toggle-icon" /><span class="toggle-label">Recent</span></Toggle>`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`        <Toggle value="docs"><FileIcon class="toggle-icon" /><span class="toggle-label">Documents</span></Toggle>`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`      </ToggleGroup>`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`    </div>`})}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:"  `"}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`,`})]}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`})`})}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`export`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:` class`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:` ViewSwitcherComponent`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` {`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#E36209`,"--shiki-dark":`#FFAB70`},children:`  selected`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:` =`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:` signal`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`<`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#005CC5`,"--shiki-dark":`#79B8FF`},children:`string`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`[]>([`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`"docs"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`]);`})]}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`}`})})]})})})})}),`
`,(0,n.jsx)(t.h3,{id:`a-colour-theme`,children:`A colour theme`}),`
`,(0,n.jsxs)(t.p,{children:[(0,n.jsx)(t.code,{children:`scheme`}),` colours a toggle like `,(0,n.jsx)(t.code,{children:`Badge`}),`, `,(0,n.jsx)(t.code,{children:`Tag`}),` and `,(0,n.jsx)(t.code,{children:`Bullet`}),` (twelve names, `,(0,n.jsx)(t.code,{children:`sage`}),` by default). The scheme shows `,(0,n.jsx)(t.strong,{children:`on hover`}),`\r
and `,(0,n.jsx)(t.strong,{children:`when the toggle is pressed`}),`: soft fill, text, ring and underline of the scheme. Set it on the `,(0,n.jsx)(t.code,{children:`ToggleGroup`}),` for all the\r
toggles, or on a single `,(0,n.jsx)(t.code,{children:`Toggle`}),` to override.`]}),`
`,(0,n.jsx)(a,{id:`toggle-scheme`,title:`A group in the success scheme, one toggle in error`,children:(0,n.jsx)(o,{value:`angular`,children:(0,n.jsx)(n.Fragment,{children:(0,n.jsx)(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-light":`#24292e`,"--shiki-dark":`#e1e4e8`,"--shiki-light-bg":`#fff`,"--shiki-dark-bg":`#24292e`},tabIndex:`0`,title:`status-filter.component.ts`,icon:`<svg viewBox="0 0 24 24"><path d="M1.125 0C.502 0 0 .502 0 1.125v21.75C0 23.498.502 24 1.125 24h21.75c.623 0 1.125-.502 1.125-1.125V1.125C24 .502 23.498 0 22.875 0zm17.363 9.75c.612 0 1.154.037 1.627.111a6.38 6.38 0 0 1 1.306.34v2.458a3.95 3.95 0 0 0-.643-.361 5.093 5.093 0 0 0-.717-.26 5.453 5.453 0 0 0-1.426-.2c-.3 0-.573.028-.819.086a2.1 2.1 0 0 0-.623.242c-.17.104-.3.229-.393.374a.888.888 0 0 0-.14.49c0 .196.053.373.156.529.104.156.252.304.443.444s.423.276.696.41c.273.135.582.274.926.416.47.197.892.407 1.266.628.374.222.695.473.963.753.268.279.472.598.614.957.142.359.214.776.214 1.253 0 .657-.125 1.21-.373 1.656a3.033 3.033 0 0 1-1.012 1.085 4.38 4.38 0 0 1-1.487.596c-.566.12-1.163.18-1.79.18a9.916 9.916 0 0 1-1.84-.164 5.544 5.544 0 0 1-1.512-.493v-2.63a5.033 5.033 0 0 0 3.237 1.2c.333 0 .624-.03.872-.09.249-.06.456-.144.623-.25.166-.108.29-.234.373-.38a1.023 1.023 0 0 0-.074-1.089 2.12 2.12 0 0 0-.537-.5 5.597 5.597 0 0 0-.807-.444 27.72 27.72 0 0 0-1.007-.436c-.918-.383-1.602-.852-2.053-1.405-.45-.553-.676-1.222-.676-2.005 0-.614.123-1.141.369-1.582.246-.441.58-.804 1.004-1.089a4.494 4.494 0 0 1 1.47-.629 7.536 7.536 0 0 1 1.77-.201zm-15.113.188h9.563v2.166H9.506v9.646H6.789v-9.646H3.375z" fill="currentColor" /></svg>`,children:(0,n.jsxs)(t.code,{children:[(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`import`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` { Component, signal } `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`from`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:` "@angular/core"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`;`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`import`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` { ToggleGroupComponent, ToggleItemComponent } `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`from`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:` "@sinequa/galactik"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`;`})]}),`
`,(0,n.jsx)(t.span,{className:`line`}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`@`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:`Component`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`({`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`  selector: `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`"status-filter"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`,`})]}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`  imports: [ToggleGroupComponent, ToggleItemComponent],`})}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`  template: `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:"`"})]}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`    <ToggleGroup scheme="success" aria-label="Status" [(value)]="selected">`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`      <Toggle value="ok">Healthy</Toggle>`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`      <Toggle value="warn">Degraded</Toggle>`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`      <Toggle value="ko" scheme="error">Failing</Toggle>`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`    </ToggleGroup>`})}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:"  `"}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`,`})]}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`})`})}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`export`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:` class`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:` StatusFilterComponent`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` {`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#E36209`,"--shiki-dark":`#FFAB70`},children:`  selected`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:` =`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:` signal`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`<`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#005CC5`,"--shiki-dark":`#79B8FF`},children:`string`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`[]>([`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`"ok"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`]);`})]}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`}`})})]})})})})}),`
`,(0,n.jsx)(t.h3,{id:`without-the-underline`,children:`Without the underline`}),`
`,(0,n.jsxs)(t.p,{children:[`A pressed toggle with a label is underlined. `,(0,n.jsx)(t.code,{children:`underline="false"`}),` removes the line, the pressed fill and ring still mark the state.\r
Set it on the `,(0,n.jsx)(t.code,{children:`ToggleGroup`}),` for all the toggles, or on a single `,(0,n.jsx)(t.code,{children:`Toggle`}),`.`]}),`
`,(0,n.jsx)(a,{id:`toggle-underline`,title:`A group without the underline`,children:(0,n.jsx)(o,{value:`angular`,children:(0,n.jsx)(n.Fragment,{children:(0,n.jsx)(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-light":`#24292e`,"--shiki-dark":`#e1e4e8`,"--shiki-light-bg":`#fff`,"--shiki-dark-bg":`#24292e`},tabIndex:`0`,title:`content-type.component.ts`,icon:`<svg viewBox="0 0 24 24"><path d="M1.125 0C.502 0 0 .502 0 1.125v21.75C0 23.498.502 24 1.125 24h21.75c.623 0 1.125-.502 1.125-1.125V1.125C24 .502 23.498 0 22.875 0zm17.363 9.75c.612 0 1.154.037 1.627.111a6.38 6.38 0 0 1 1.306.34v2.458a3.95 3.95 0 0 0-.643-.361 5.093 5.093 0 0 0-.717-.26 5.453 5.453 0 0 0-1.426-.2c-.3 0-.573.028-.819.086a2.1 2.1 0 0 0-.623.242c-.17.104-.3.229-.393.374a.888.888 0 0 0-.14.49c0 .196.053.373.156.529.104.156.252.304.443.444s.423.276.696.41c.273.135.582.274.926.416.47.197.892.407 1.266.628.374.222.695.473.963.753.268.279.472.598.614.957.142.359.214.776.214 1.253 0 .657-.125 1.21-.373 1.656a3.033 3.033 0 0 1-1.012 1.085 4.38 4.38 0 0 1-1.487.596c-.566.12-1.163.18-1.79.18a9.916 9.916 0 0 1-1.84-.164 5.544 5.544 0 0 1-1.512-.493v-2.63a5.033 5.033 0 0 0 3.237 1.2c.333 0 .624-.03.872-.09.249-.06.456-.144.623-.25.166-.108.29-.234.373-.38a1.023 1.023 0 0 0-.074-1.089 2.12 2.12 0 0 0-.537-.5 5.597 5.597 0 0 0-.807-.444 27.72 27.72 0 0 0-1.007-.436c-.918-.383-1.602-.852-2.053-1.405-.45-.553-.676-1.222-.676-2.005 0-.614.123-1.141.369-1.582.246-.441.58-.804 1.004-1.089a4.494 4.494 0 0 1 1.47-.629 7.536 7.536 0 0 1 1.77-.201zm-15.113.188h9.563v2.166H9.506v9.646H6.789v-9.646H3.375z" fill="currentColor" /></svg>`,children:(0,n.jsxs)(t.code,{children:[(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`import`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` { Component, signal } `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`from`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:` "@angular/core"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`;`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`import`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` { ToggleGroupComponent, ToggleItemComponent } `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`from`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:` "@sinequa/galactik"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`;`})]}),`
`,(0,n.jsx)(t.span,{className:`line`}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`@`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:`Component`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`({`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`  selector: `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`"content-type"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`,`})]}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`  imports: [ToggleGroupComponent, ToggleItemComponent],`})}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`  template: `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:"`"})]}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`    <ToggleGroup [underline]="false" aria-label="Content type" [(value)]="selected">`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`      <Toggle value="all">All</Toggle>`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`      <Toggle value="docs">Documents</Toggle>`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`    </ToggleGroup>`})}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:"  `"}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`,`})]}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`})`})}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`export`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:` class`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:` ContentTypeComponent`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` {`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#E36209`,"--shiki-dark":`#FFAB70`},children:`  selected`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:` =`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:` signal`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`<`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#005CC5`,"--shiki-dark":`#79B8FF`},children:`string`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`[]>([`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`"all"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`]);`})]}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`}`})})]})})})})}),`
`,(0,n.jsx)(t.h2,{id:`options`,children:`Options`}),`
`,(0,n.jsx)(c,{type:{variant:{type:`"unique" | "multi"`,default:`"unique"`,description:"Color palette (`unique` and `multi` are drawn identically). A grouped item inherits its parent ToggleGroup's palette unless it sets its own."},size:{type:`"sm" | "md"`,default:`"sm"`,description:`"small"/"medium" accepted as legacy aliases.`},scheme:{type:`"sage" | "almond" | "pink" | "grey" | "yellow" | "cherry" | "indigo" | "cyan" | "success" | "warning" | "info" | "error"`,default:`"sage"`,description:`Colour theme shown on hover and when pressed. On a ToggleGroup it is inherited by the toggles unless one sets its own.`},underline:{type:`boolean`,default:`true`,description:`Underline under the label of a pressed toggle. false removes it, the fill and the ring still mark the state. On a ToggleGroup it is inherited by the toggles unless one sets its own.`},iconOnly:{type:`boolean`,default:`false`,description:`Renders a square, icon-only pill. Give it an aria-label.`},disabled:{type:`boolean`,default:`false`,description:`Disables the toggle (aria-disabled, not focusable, click ignored). On a ToggleGroup it disables the whole group.`},class:{type:`string`,description:`Extra class(es), merged via cn.`},"ToggleGroup.multi":{type:`boolean`,default:`false`,description:`Independent selections instead of an exclusive one.`},"ToggleGroup.value":{type:`string[]`,default:`[]`,description:`Model — identities of the pressed toggles, two-way bindable with [(value)].`},"ToggleGroup.orientation":{type:`"horizontal" | "vertical" | undefined`,description:`Forces the arrow-key axis, aria-orientation and the layout. Absent, the group adapts to its container: a row while the toggles fit, a column otherwise.`},"ToggleGroup.shape":{type:`"pill" | "square"`,default:`"pill"`,description:`Corner style: pill-shaped toggles in a group whose corners are capped at 12px (so a group that wraps onto several rows is not an ellipse), or the softer corners of the tables. Inherited by the toggles (a Toggle can set its own). Always square when the group is a column.`},pressed:{type:`boolean`,default:`false`,description:`Standalone Toggle only — two-way bindable pressed state.`},value:{type:`string`,description:`Grouped item only. Required — the widget's identity within the parent ToggleGroup's selection.`}}}),`
`,(0,n.jsx)(t.h2,{id:`pitfalls`,children:`Pitfalls`}),`
`,(0,n.jsxs)(i,{children:[(0,n.jsx)(r,{title:`The group is announced as a toolbar with no name, or an icon-only toggle has no name`,children:(0,n.jsxs)(t.p,{children:[(0,n.jsx)(t.code,{children:`ToggleGroup`}),` carries `,(0,n.jsx)(t.code,{children:`role="toolbar"`}),` but has no `,(0,n.jsx)(t.code,{children:`aria-label`}),` input: set a plain `,(0,n.jsx)(t.code,{children:`aria-label`}),` (or `,(0,n.jsx)(t.code,{children:`aria-labelledby`}),`)\r
attribute on the group, e.g. `,(0,n.jsx)(t.code,{children:`<ToggleGroup aria-label="Content type">`}),`. A `,(0,n.jsx)(t.code,{children:`Toggle`}),` with `,(0,n.jsx)(t.code,{children:`iconOnly`}),` has no text, so give it\r
an `,(0,n.jsx)(t.code,{children:`aria-label`}),` as well.`]})}),(0,n.jsx)(r,{title:`My toggles turn into a column (or are cut off) in a narrow container`,children:(0,n.jsxs)(t.p,{children:[`With no `,(0,n.jsx)(t.code,{children:`orientation`}),`, the group follows the width of its container: a row while every toggle fits, a column when they no\r
longer do (nothing is clipped). Set `,(0,n.jsx)(t.code,{children:`orientation="horizontal"`}),` to keep a row — the toggles then wrap onto the next row.\r
If you still see a clip, a parent with `,(0,n.jsx)(t.code,{children:`overflow: hidden`}),` is narrower than a single toggle.`]})}),(0,n.jsx)(r,{title:`Re-clicking the active item in a single-selection group empties the whole selection`,children:(0,n.jsxs)(t.p,{children:[`Intended behavior of `,(0,n.jsx)(t.code,{children:`ToggleGroup.toggle()`}),`, not a bug: in single-selection mode, re-activating\r
the currently selected item deselects it (`,(0,n.jsx)(t.code,{children:`value`}),` becomes `,(0,n.jsx)(t.code,{children:`[]`}),`). If a view must always have exactly one active item (a view-mode\r
switcher, say), bind the group with a one-way `,(0,n.jsx)(t.code,{children:`[value]`}),` + `,(0,n.jsx)(t.code,{children:`(valueChange)`}),` pair and reject empty emissions in\r
the handler, rather than `,(0,n.jsx)(t.code,{children:`[(value)]`}),`.`]})}),(0,n.jsx)(r,{title:`A grouped Toggle[value] throws or reports a violation with no ancestor group`,children:(0,n.jsxs)(t.p,{children:[`A grouped item requires an ancestor `,(0,n.jsx)(t.code,{children:`<ToggleGroup>`}),` (or any `,(0,n.jsx)(t.code,{children:`ngToolbar`}),`) — `,(0,n.jsx)(t.code,{children:`ToolbarWidget`}),` resolves\r
`,(0,n.jsx)(t.code,{children:`inject(Toolbar)`}),` through the regular element-injector hierarchy, so `,(0,n.jsx)(t.code,{children:`<Toggle value>`}),` items must be light-DOM\r
descendants of `,(0,n.jsx)(t.code,{children:`<ToggleGroup>`}),`, not children of some other wrapping component.`]})})]})]})}function c(e={}){let{wrapper:t}=e.components||{};return t?(0,n.jsx)(t,{...e,children:(0,n.jsx)(s,{...e})}):s(e)}function l(e,t){throw Error(`Expected `+(t?`component`:`object`)+" `"+e+"` to be defined: you likely forgot to import, pass, or provide it.")}export{i as _markdown,c as default,r as frontmatter,a as structuredData,o as toc};