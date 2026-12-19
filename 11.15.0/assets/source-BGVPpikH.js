import{r as e}from"./rolldown-runtime-XKyaHtl9.js";import{t}from"./jsx-runtime-LKYXHABd.js";var n=e(t()),r={title:`Filter button`,description:`The single-facet popover button rendered by the filters bar — one Aggregation per button, sized to fit the viewport.`,icon:`SquareChevronDown`},i=`

\`<filter-button>\` is what [Filters bar](/atomic-angular/filters/filters-bar) renders one of, per authorized aggregation: a pill
button that opens the aggregation's facet in a native popover.

## Minimal example [#minimal-example]

<CodeSample id="filter-button-basic" title="A single facet button, standalone">
  <Lang value="angular">
    \`\`\`ts title="sample.component.ts"
    import { Component } from "@angular/core";
    import { FilterButtonComponent } from "@sinequa/atomic-angular";

    @Component({
      selector: "sample-component",
      imports: [FilterButtonComponent],
      template: \` <filter-button name="Sources" column="treepath" /> \`,
    })
    export class SampleComponent {}
    \`\`\`
  </Lang>
</CodeSample>

The button's label follows the same \`display\`/\`name\` precedence as [Aggregation](/atomic-angular/filters/aggregation), and shows
a count badge once more than one value is selected. A date column renders its currently-applied range inline
instead of a plain label.

## How it works [#how-it-works]

The popover is a native \`[popover]\` element (top layer): it can never be clipped by an ancestor's
\`overflow\`/\`z-index\`, and only the viewport itself bounds its size. Its inner \`<Aggregation>\` is capped to the
actual available space between the trigger and the viewport edge:

<Mermaid
  svg="<svg xmlns=&#x22;http://www.w3.org/2000/svg&#x22; viewBox=&#x22;0 0 358.7959999999999 395.6&#x22; width=&#x22;358.7959999999999&#x22; height=&#x22;395.6&#x22; style=&#x22;--bg:var(--color-fd-card);--fg:var(--color-fd-foreground);--line:var(--color-fd-muted-foreground);--accent:var(--color-fd-primary);--muted:var(--color-fd-muted-foreground);--surface:var(--color-fd-secondary);--border:color-mix(in oklab, var(--color-fd-muted-foreground) 70%, var(--color-fd-border))&#x22;>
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
<polyline class=&#x22;edge&#x22; data-from=&#x22;A&#x22; data-to=&#x22;B&#x22; data-style=&#x22;solid&#x22; data-arrow-start=&#x22;false&#x22; data-arrow-end=&#x22;true&#x22; points=&#x22;179.39799999999994,44.900000000000006 179.39799999999994,92.9&#x22; fill=&#x22;none&#x22; stroke=&#x22;var(--_line)&#x22; stroke-width=&#x22;1&#x22; marker-end=&#x22;url(#arrowhead)&#x22; />
<polyline class=&#x22;edge&#x22; data-from=&#x22;B&#x22; data-to=&#x22;C&#x22; data-style=&#x22;solid&#x22; data-arrow-start=&#x22;false&#x22; data-arrow-end=&#x22;true&#x22; points=&#x22;179.39799999999994,129.8 179.39799999999994,177.8&#x22; fill=&#x22;none&#x22; stroke=&#x22;var(--_line)&#x22; stroke-width=&#x22;1&#x22; marker-end=&#x22;url(#arrowhead)&#x22; />
<polyline class=&#x22;edge&#x22; data-from=&#x22;C&#x22; data-to=&#x22;D&#x22; data-style=&#x22;solid&#x22; data-arrow-start=&#x22;false&#x22; data-arrow-end=&#x22;true&#x22; points=&#x22;179.39799999999994,214.70000000000002 179.39799999999994,262.70000000000005&#x22; fill=&#x22;none&#x22; stroke=&#x22;var(--_line)&#x22; stroke-width=&#x22;1&#x22; marker-end=&#x22;url(#arrowhead)&#x22; />
<polyline class=&#x22;edge&#x22; data-from=&#x22;D&#x22; data-to=&#x22;E&#x22; data-style=&#x22;solid&#x22; data-arrow-start=&#x22;false&#x22; data-arrow-end=&#x22;true&#x22; points=&#x22;179.39799999999994,299.6 179.39799999999994,347.6&#x22; fill=&#x22;none&#x22; stroke=&#x22;var(--_line)&#x22; stroke-width=&#x22;1&#x22; marker-end=&#x22;url(#arrowhead)&#x22; />
<g class=&#x22;node&#x22; data-id=&#x22;A&#x22; data-label=&#x22;click / Space / Enter&#x22; data-shape=&#x22;rectangle&#x22;>
  <rect x=&#x22;100.62499999999994&#x22; y=&#x22;8&#x22; width=&#x22;157.546&#x22; height=&#x22;36.900000000000006&#x22; rx=&#x22;0&#x22; ry=&#x22;0&#x22; fill=&#x22;var(--_node-fill)&#x22; stroke=&#x22;var(--_node-stroke)&#x22; stroke-width=&#x22;0.75&#x22; />
  <text x=&#x22;179.39799999999994&#x22; y=&#x22;26.450000000000003&#x22; text-anchor=&#x22;middle&#x22; font-size=&#x22;13&#x22; font-weight=&#x22;500&#x22; fill=&#x22;var(--_text)&#x22; dy=&#x22;4.55&#x22;>click / Space / Enter</text>
</g>
<g class=&#x22;node&#x22; data-id=&#x22;B&#x22; data-label=&#x22;&quot;native [popover&#x22; data-shape=&#x22;rectangle&#x22;>
  <rect x=&#x22;110.62849999999995&#x22; y=&#x22;92.9&#x22; width=&#x22;137.539&#x22; height=&#x22;36.900000000000006&#x22; rx=&#x22;0&#x22; ry=&#x22;0&#x22; fill=&#x22;var(--_node-fill)&#x22; stroke=&#x22;var(--_node-stroke)&#x22; stroke-width=&#x22;0.75&#x22; />
  <text x=&#x22;179.39799999999994&#x22; y=&#x22;111.35000000000001&#x22; text-anchor=&#x22;middle&#x22; font-size=&#x22;13&#x22; font-weight=&#x22;500&#x22; fill=&#x22;var(--_text)&#x22; dy=&#x22;4.55&#x22;>&quot;native [popover</text>
</g>
<g class=&#x22;node&#x22; data-id=&#x22;C&#x22; data-label=&#x22;floating-ui size() middleware&#x22; data-shape=&#x22;rectangle&#x22;>
  <rect x=&#x22;78.76549999999995&#x22; y=&#x22;177.8&#x22; width=&#x22;201.265&#x22; height=&#x22;36.900000000000006&#x22; rx=&#x22;0&#x22; ry=&#x22;0&#x22; fill=&#x22;var(--_node-fill)&#x22; stroke=&#x22;var(--_node-stroke)&#x22; stroke-width=&#x22;0.75&#x22; />
  <text x=&#x22;179.39799999999994&#x22; y=&#x22;196.25&#x22; text-anchor=&#x22;middle&#x22; font-size=&#x22;13&#x22; font-weight=&#x22;500&#x22; fill=&#x22;var(--_text)&#x22; dy=&#x22;4.55&#x22;>floating-ui size() middleware</text>
</g>
<g class=&#x22;node&#x22; data-id=&#x22;D&#x22; data-label=&#x22;--popover-available-height CSS var&#x22; data-shape=&#x22;rectangle&#x22;>
  <rect x=&#x22;55.423999999999964&#x22; y=&#x22;262.70000000000005&#x22; width=&#x22;247.94799999999995&#x22; height=&#x22;36.900000000000006&#x22; rx=&#x22;0&#x22; ry=&#x22;0&#x22; fill=&#x22;var(--_node-fill)&#x22; stroke=&#x22;var(--_node-stroke)&#x22; stroke-width=&#x22;0.75&#x22; />
  <text x=&#x22;179.39799999999994&#x22; y=&#x22;281.15000000000003&#x22; text-anchor=&#x22;middle&#x22; font-size=&#x22;13&#x22; font-weight=&#x22;500&#x22; fill=&#x22;var(--_text)&#x22; dy=&#x22;4.55&#x22;>--popover-available-height CSS var</text>
</g>
<g class=&#x22;node&#x22; data-id=&#x22;E&#x22; data-label=&#x22;Aggregation wrapped in a scrollable div, capped to it&#x22; data-shape=&#x22;rectangle&#x22;>
  <rect x=&#x22;8&#x22; y=&#x22;347.6&#x22; width=&#x22;342.7959999999999&#x22; height=&#x22;36.900000000000006&#x22; rx=&#x22;0&#x22; ry=&#x22;0&#x22; fill=&#x22;var(--_node-fill)&#x22; stroke=&#x22;var(--_node-stroke)&#x22; stroke-width=&#x22;0.75&#x22; />
  <text x=&#x22;179.39799999999994&#x22; y=&#x22;366.05&#x22; text-anchor=&#x22;middle&#x22; font-size=&#x22;13&#x22; font-weight=&#x22;500&#x22; fill=&#x22;var(--_text)&#x22; dy=&#x22;4.55&#x22;>Aggregation wrapped in a scrollable div, capped to it</text>
</g>
</svg>"
  chart="flowchart TD
    A[&#x22;click / Space / Enter&#x22;] --> B[&#x22;native [popover] opens&#x22;]
    B --> C[&#x22;floating-ui size() middleware&#x22;]
    C --> D[&#x22;--popover-available-height CSS var&#x22;]
    D --> E[&#x22;Aggregation wrapped in a scrollable div, capped to it&#x22;]"
/>

Without this, \`flip()\`/\`shift()\` alone only reposition the popover — they never shrink it — so a facet with
many values could overflow past the viewport in the gap between the trigger and the screen edge.

When the room under the button is short (less than 240px — a short window, a 200% zoom), shrinking the popover to it would
leave a list of two lines, and \`flip()\` never fires since a shrunk popover does not overflow. The popover then covers its
button and takes the height of the viewport (\`fillViewportWhenTight\` of the galactik \`PopoverDirective\`): a short facet
stays on its button, a tall one fills the window. The \`More\` button of the bar behaves the same.

### What the popover holds [#what-the-popover-holds]

The popover shows the facet alone, \`headless\`: no icon, no title and no collapse chevron, since the button already
says which facet it is. Under the search field a bar holds a **Clear all** button and, while a choice is pending, **Apply** — without an icon.
Right above the items, a list or tree facet has a **Select all** row: its checkbox is labelled, and the label carries the
number of selected items ("Select all (3)", "Deselect all (12)" once everything is checked; a live text gives the count to
screen readers). The checkbox is mixed while only some items are selected, applied ones included. **Clear all** is disabled
while nothing is selected or applied; it empties the selection and keeps the popover open so another choice can be made.
Only **Apply** closes the popover. A date facet has no search field, so it gets the same bar at its top.

The popover can be resized in height, from a handle on its top edge (which keeps the bottom edge where it is) and one on its
bottom edge (which keeps the top edge where it is, also when the popover sits above its button; it only shortens a popover
that already reaches the bottom of the viewport, and is hidden when it has nothing left to do). The handles take the mouse, a finger and the keyboard: they are
focusable separators, and Up and Down move them by 16px, Home goes to the smallest height and End to the largest. The facet fills
the height it is given and its list scrolls. From the first resize the popover stays where it is while it is open, instead of
flipping or shifting under the pointer; closing it, or scrolling the page, lets Floating UI place it again, and the height the
user chose is kept.

## Recipes [#recipes]

### A fixed placement, ignoring available space [#a-fixed-placement-ignoring-available-space]

<CodeSample id="filter-button-locked" title="Always open below, never flipped">
  <Lang value="angular">
    \`\`\`ts title="sample.component.ts"
    import { Component } from "@angular/core";
    import { FilterButtonComponent } from "@sinequa/atomic-angular";

    @Component({
      selector: "sample-component",
      imports: [FilterButtonComponent],
      template: \` <filter-button name="Authors" column="authors" position="bottom-start" [lockPosition]="true" /> \`,
    })
    export class SampleComponent {}
    \`\`\`
  </Lang>
</CodeSample>

## Options [#options]

<TypeTable
  type="{
  name: { type: &#x22;string | undefined&#x22; },
  column: { type: &#x22;string&#x22;, description: &#x22;Required.&#x22; },
  position: { type: &#x22;Placement&#x22;, default: '&#x22;bottom-start&#x22;' },
  offset: { type: &#x22;number&#x22;, default: &#x22;8&#x22; },
  lockPosition: { type: &#x22;boolean&#x22;, default: &#x22;false&#x22; },
  expandedLevel: { type: &#x22;number | undefined&#x22;, description: &#x22;Relayed to the inner Aggregation, for a tree facet.&#x22; },
}"
/>

## Pitfalls [#pitfalls]

<Accordions>
  <Accordion title="The button renders permanently disabled">
    Check the aggregation actually has items — \`disabled\` follows \`!agg?.items?.length\`, **unless** the column is
    a date column, which is never disabled even with zero buckets (a date's custom range stays usable regardless,
    the same exemption \`<aggregation-date>\` itself has — see
    [its pitfall](/atomic-angular/filters/aggregation-date#hidewhenempty-has-no-effect-on-a-date-facet)).
  </Accordion>

  <Accordion title="Tabbing away leaves the popover open, overlaying the rest of the page">
    Also a regression to report, not expected — the component closes its own popover on \`focusout\` once focus
    genuinely leaves the button and its panel (checked via \`contains()\` on the \`relatedTarget\`). A \`null\`
    \`relatedTarget\` — focus leaving the document entirely (alt-tab, browser chrome) — is the one case where it is
    deliberately left open, so it survives a window switch.
  </Accordion>
</Accordions>

## What's next [#whats-next]

<Cards>
  <Card title="Filters bar" href="/atomic-angular/filters/filters-bar">
    Where these buttons are rendered from, and how overflow is handled.
  </Card>

  <Card title="Aggregation" href="/atomic-angular/filters/aggregation">
    What actually renders inside the popover.
  </Card>
</Cards>
`,a={contents:[{heading:void 0,content:"`<filter-button>` is what Filters bar renders one of, per authorized aggregation: a pill\nbutton that opens the aggregation's facet in a native popover."},{heading:`minimal-example`,content:"The button's label follows the same `display`/`name` precedence as Aggregation, and shows\na count badge once more than one value is selected. A date column renders its currently-applied range inline\ninstead of a plain label."},{heading:`how-it-works`,content:"The popover is a native `[popover]` element (top layer): it can never be clipped by an ancestor's\n`overflow`/`z-index`, and only the viewport itself bounds its size. Its inner `<Aggregation>` is capped to the\nactual available space between the trigger and the viewport edge:"},{heading:`how-it-works`,content:"Without this, `flip()`/`shift()` alone only reposition the popover — they never shrink it — so a facet with\nmany values could overflow past the viewport in the gap between the trigger and the screen edge."},{heading:`how-it-works`,content:"When the room under the button is short (less than 240px — a short window, a 200% zoom), shrinking the popover to it would\nleave a list of two lines, and `flip()` never fires since a shrunk popover does not overflow. The popover then covers its\nbutton and takes the height of the viewport (`fillViewportWhenTight` of the galactik `PopoverDirective`): a short facet\nstays on its button, a tall one fills the window. The `More` button of the bar behaves the same."},{heading:`what-the-popover-holds`,content:`The popover shows the facet alone, \`headless\`: no icon, no title and no collapse chevron, since the button already
says which facet it is. Under the search field a bar holds a **Clear all** button and, while a choice is pending, **Apply** — without an icon.
Right above the items, a list or tree facet has a **Select all** row: its checkbox is labelled, and the label carries the
number of selected items ("Select all (3)", "Deselect all (12)" once everything is checked; a live text gives the count to
screen readers). The checkbox is mixed while only some items are selected, applied ones included. **Clear all** is disabled
while nothing is selected or applied; it empties the selection and keeps the popover open so another choice can be made.
Only **Apply** closes the popover. A date facet has no search field, so it gets the same bar at its top.`},{heading:`what-the-popover-holds`,content:`The popover can be resized in height, from a handle on its top edge (which keeps the bottom edge where it is) and one on its
bottom edge (which keeps the top edge where it is, also when the popover sits above its button; it only shortens a popover
that already reaches the bottom of the viewport, and is hidden when it has nothing left to do). The handles take the mouse, a finger and the keyboard: they are
focusable separators, and Up and Down move them by 16px, Home goes to the smallest height and End to the largest. The facet fills
the height it is given and its list scrolls. From the first resize the popover stays where it is while it is open, instead of
flipping or shifting under the pointer; closing it, or scrolling the page, lets Floating UI place it again, and the height the
user chose is kept.`},{heading:`options`,content:`<TypeTable
  type="{
  name: { type: &#x22;string | undefined&#x22; },
  column: { type: &#x22;string&#x22;, description: &#x22;Required.&#x22; },
  position: { type: &#x22;Placement&#x22;, default: '&#x22;bottom-start&#x22;' },
  offset: { type: &#x22;number&#x22;, default: &#x22;8&#x22; },
  lockPosition: { type: &#x22;boolean&#x22;, default: &#x22;false&#x22; },
  expandedLevel: { type: &#x22;number | undefined&#x22;, description: &#x22;Relayed to the inner Aggregation, for a tree facet.&#x22; },
}"
/>`},{heading:`pitfalls`,content:"Check the aggregation actually has items — `disabled` follows `!agg?.items?.length`, **unless** the column is\na date column, which is never disabled even with zero buckets (a date's custom range stays usable regardless,\nthe same exemption `<aggregation-date>` itself has — see\nits pitfall)."},{heading:`pitfalls`,content:"Also a regression to report, not expected — the component closes its own popover on `focusout` once focus\ngenuinely leaves the button and its panel (checked via `contains()` on the `relatedTarget`). A `null`\n`relatedTarget` — focus leaving the document entirely (alt-tab, browser chrome) — is the one case where it is\ndeliberately left open, so it survives a window switch."},{heading:`whats-next`,content:`Where these buttons are rendered from, and how overflow is handled.`},{heading:`whats-next`,content:`What actually renders inside the popover.`}],headings:[{id:`minimal-example`,content:`Minimal example`},{id:`how-it-works`,content:`How it works`},{id:`what-the-popover-holds`,content:`What the popover holds`},{id:`recipes`,content:`Recipes`},{id:`a-fixed-placement-ignoring-available-space`,content:`A fixed placement, ignoring available space`},{id:`options`,content:`Options`},{id:`pitfalls`,content:`Pitfalls`},{id:`whats-next`,content:`What's next`}]},o=[{depth:2,url:`#minimal-example`,title:(0,n.jsx)(n.Fragment,{children:`Minimal example`})},{depth:2,url:`#how-it-works`,title:(0,n.jsx)(n.Fragment,{children:`How it works`})},{depth:3,url:`#what-the-popover-holds`,title:(0,n.jsx)(n.Fragment,{children:`What the popover holds`})},{depth:2,url:`#recipes`,title:(0,n.jsx)(n.Fragment,{children:`Recipes`})},{depth:3,url:`#a-fixed-placement-ignoring-available-space`,title:(0,n.jsx)(n.Fragment,{children:`A fixed placement, ignoring available space`})},{depth:2,url:`#options`,title:(0,n.jsx)(n.Fragment,{children:`Options`})},{depth:2,url:`#pitfalls`,title:(0,n.jsx)(n.Fragment,{children:`Pitfalls`})},{depth:2,url:`#whats-next`,title:(0,n.jsx)(n.Fragment,{children:`What's next`})}];function s(e){let t={a:`a`,code:`code`,h2:`h2`,h3:`h3`,p:`p`,pre:`pre`,span:`span`,strong:`strong`,...e.components},{Accordion:r,Accordions:i,Card:a,Cards:o,CodeSample:s,Lang:c,Mermaid:u,TypeTable:d}=t;return r||l(`Accordion`,!0),i||l(`Accordions`,!0),a||l(`Card`,!0),o||l(`Cards`,!0),s||l(`CodeSample`,!0),c||l(`Lang`,!0),u||l(`Mermaid`,!0),d||l(`TypeTable`,!0),(0,n.jsxs)(n.Fragment,{children:[(0,n.jsxs)(t.p,{children:[(0,n.jsx)(t.code,{children:`<filter-button>`}),` is what `,(0,n.jsx)(t.a,{href:`/atomic-angular/filters/filters-bar`,children:`Filters bar`}),` renders one of, per authorized aggregation: a pill
button that opens the aggregation's facet in a native popover.`]}),`
`,(0,n.jsx)(t.h2,{id:`minimal-example`,children:`Minimal example`}),`
`,(0,n.jsx)(s,{id:`filter-button-basic`,title:`A single facet button, standalone`,children:(0,n.jsx)(c,{value:`angular`,children:(0,n.jsx)(n.Fragment,{children:(0,n.jsx)(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-light":`#24292e`,"--shiki-dark":`#e1e4e8`,"--shiki-light-bg":`#fff`,"--shiki-dark-bg":`#24292e`},tabIndex:`0`,title:`sample.component.ts`,icon:`<svg viewBox="0 0 24 24"><path d="M1.125 0C.502 0 0 .502 0 1.125v21.75C0 23.498.502 24 1.125 24h21.75c.623 0 1.125-.502 1.125-1.125V1.125C24 .502 23.498 0 22.875 0zm17.363 9.75c.612 0 1.154.037 1.627.111a6.38 6.38 0 0 1 1.306.34v2.458a3.95 3.95 0 0 0-.643-.361 5.093 5.093 0 0 0-.717-.26 5.453 5.453 0 0 0-1.426-.2c-.3 0-.573.028-.819.086a2.1 2.1 0 0 0-.623.242c-.17.104-.3.229-.393.374a.888.888 0 0 0-.14.49c0 .196.053.373.156.529.104.156.252.304.443.444s.423.276.696.41c.273.135.582.274.926.416.47.197.892.407 1.266.628.374.222.695.473.963.753.268.279.472.598.614.957.142.359.214.776.214 1.253 0 .657-.125 1.21-.373 1.656a3.033 3.033 0 0 1-1.012 1.085 4.38 4.38 0 0 1-1.487.596c-.566.12-1.163.18-1.79.18a9.916 9.916 0 0 1-1.84-.164 5.544 5.544 0 0 1-1.512-.493v-2.63a5.033 5.033 0 0 0 3.237 1.2c.333 0 .624-.03.872-.09.249-.06.456-.144.623-.25.166-.108.29-.234.373-.38a1.023 1.023 0 0 0-.074-1.089 2.12 2.12 0 0 0-.537-.5 5.597 5.597 0 0 0-.807-.444 27.72 27.72 0 0 0-1.007-.436c-.918-.383-1.602-.852-2.053-1.405-.45-.553-.676-1.222-.676-2.005 0-.614.123-1.141.369-1.582.246-.441.58-.804 1.004-1.089a4.494 4.494 0 0 1 1.47-.629 7.536 7.536 0 0 1 1.77-.201zm-15.113.188h9.563v2.166H9.506v9.646H6.789v-9.646H3.375z" fill="currentColor" /></svg>`,children:(0,n.jsxs)(t.code,{children:[(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`import`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` { Component } `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`from`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:` "@angular/core"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`;`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`import`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` { FilterButtonComponent } `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`from`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:` "@sinequa/atomic-angular"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`;`})]}),`
`,(0,n.jsx)(t.span,{className:`line`}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`@`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:`Component`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`({`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`  selector: `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`"sample-component"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`,`})]}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`  imports: [FilterButtonComponent],`})}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`  template: `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:'` <filter-button name="Sources" column="treepath" /> `'}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`,`})]}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`})`})}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`export`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:` class`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:` SampleComponent`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` {}`})]})]})})})})}),`
`,(0,n.jsxs)(t.p,{children:[`The button's label follows the same `,(0,n.jsx)(t.code,{children:`display`}),`/`,(0,n.jsx)(t.code,{children:`name`}),` precedence as `,(0,n.jsx)(t.a,{href:`/atomic-angular/filters/aggregation`,children:`Aggregation`}),`, and shows
a count badge once more than one value is selected. A date column renders its currently-applied range inline
instead of a plain label.`]}),`
`,(0,n.jsx)(t.h2,{id:`how-it-works`,children:`How it works`}),`
`,(0,n.jsxs)(t.p,{children:[`The popover is a native `,(0,n.jsx)(t.code,{children:`[popover]`}),` element (top layer): it can never be clipped by an ancestor's
`,(0,n.jsx)(t.code,{children:`overflow`}),`/`,(0,n.jsx)(t.code,{children:`z-index`}),`, and only the viewport itself bounds its size. Its inner `,(0,n.jsx)(t.code,{children:`<Aggregation>`}),` is capped to the
actual available space between the trigger and the viewport edge:`]}),`
`,(0,n.jsx)(u,{svg:`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 358.7959999999999 395.6" width="358.7959999999999" height="395.6" style="--bg:var(--color-fd-card);--fg:var(--color-fd-foreground);--line:var(--color-fd-muted-foreground);--accent:var(--color-fd-primary);--muted:var(--color-fd-muted-foreground);--surface:var(--color-fd-secondary);--border:color-mix(in oklab, var(--color-fd-muted-foreground) 70%, var(--color-fd-border))">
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
<polyline class="edge" data-from="A" data-to="B" data-style="solid" data-arrow-start="false" data-arrow-end="true" points="179.39799999999994,44.900000000000006 179.39799999999994,92.9" fill="none" stroke="var(--_line)" stroke-width="1" marker-end="url(#arrowhead)" />
<polyline class="edge" data-from="B" data-to="C" data-style="solid" data-arrow-start="false" data-arrow-end="true" points="179.39799999999994,129.8 179.39799999999994,177.8" fill="none" stroke="var(--_line)" stroke-width="1" marker-end="url(#arrowhead)" />
<polyline class="edge" data-from="C" data-to="D" data-style="solid" data-arrow-start="false" data-arrow-end="true" points="179.39799999999994,214.70000000000002 179.39799999999994,262.70000000000005" fill="none" stroke="var(--_line)" stroke-width="1" marker-end="url(#arrowhead)" />
<polyline class="edge" data-from="D" data-to="E" data-style="solid" data-arrow-start="false" data-arrow-end="true" points="179.39799999999994,299.6 179.39799999999994,347.6" fill="none" stroke="var(--_line)" stroke-width="1" marker-end="url(#arrowhead)" />
<g class="node" data-id="A" data-label="click / Space / Enter" data-shape="rectangle">
  <rect x="100.62499999999994" y="8" width="157.546" height="36.900000000000006" rx="0" ry="0" fill="var(--_node-fill)" stroke="var(--_node-stroke)" stroke-width="0.75" />
  <text x="179.39799999999994" y="26.450000000000003" text-anchor="middle" font-size="13" font-weight="500" fill="var(--_text)" dy="4.55">click / Space / Enter</text>
</g>
<g class="node" data-id="B" data-label="&quot;native [popover" data-shape="rectangle">
  <rect x="110.62849999999995" y="92.9" width="137.539" height="36.900000000000006" rx="0" ry="0" fill="var(--_node-fill)" stroke="var(--_node-stroke)" stroke-width="0.75" />
  <text x="179.39799999999994" y="111.35000000000001" text-anchor="middle" font-size="13" font-weight="500" fill="var(--_text)" dy="4.55">&quot;native [popover</text>
</g>
<g class="node" data-id="C" data-label="floating-ui size() middleware" data-shape="rectangle">
  <rect x="78.76549999999995" y="177.8" width="201.265" height="36.900000000000006" rx="0" ry="0" fill="var(--_node-fill)" stroke="var(--_node-stroke)" stroke-width="0.75" />
  <text x="179.39799999999994" y="196.25" text-anchor="middle" font-size="13" font-weight="500" fill="var(--_text)" dy="4.55">floating-ui size() middleware</text>
</g>
<g class="node" data-id="D" data-label="--popover-available-height CSS var" data-shape="rectangle">
  <rect x="55.423999999999964" y="262.70000000000005" width="247.94799999999995" height="36.900000000000006" rx="0" ry="0" fill="var(--_node-fill)" stroke="var(--_node-stroke)" stroke-width="0.75" />
  <text x="179.39799999999994" y="281.15000000000003" text-anchor="middle" font-size="13" font-weight="500" fill="var(--_text)" dy="4.55">--popover-available-height CSS var</text>
</g>
<g class="node" data-id="E" data-label="Aggregation wrapped in a scrollable div, capped to it" data-shape="rectangle">
  <rect x="8" y="347.6" width="342.7959999999999" height="36.900000000000006" rx="0" ry="0" fill="var(--_node-fill)" stroke="var(--_node-stroke)" stroke-width="0.75" />
  <text x="179.39799999999994" y="366.05" text-anchor="middle" font-size="13" font-weight="500" fill="var(--_text)" dy="4.55">Aggregation wrapped in a scrollable div, capped to it</text>
</g>
</svg>`,chart:`flowchart TD
    A["click / Space / Enter"] --> B["native [popover] opens"]
    B --> C["floating-ui size() middleware"]
    C --> D["--popover-available-height CSS var"]
    D --> E["Aggregation wrapped in a scrollable div, capped to it"]`}),`
`,(0,n.jsxs)(t.p,{children:[`Without this, `,(0,n.jsx)(t.code,{children:`flip()`}),`/`,(0,n.jsx)(t.code,{children:`shift()`}),` alone only reposition the popover — they never shrink it — so a facet with
many values could overflow past the viewport in the gap between the trigger and the screen edge.`]}),`
`,(0,n.jsxs)(t.p,{children:[`When the room under the button is short (less than 240px — a short window, a 200% zoom), shrinking the popover to it would
leave a list of two lines, and `,(0,n.jsx)(t.code,{children:`flip()`}),` never fires since a shrunk popover does not overflow. The popover then covers its
button and takes the height of the viewport (`,(0,n.jsx)(t.code,{children:`fillViewportWhenTight`}),` of the galactik `,(0,n.jsx)(t.code,{children:`PopoverDirective`}),`): a short facet
stays on its button, a tall one fills the window. The `,(0,n.jsx)(t.code,{children:`More`}),` button of the bar behaves the same.`]}),`
`,(0,n.jsx)(t.h3,{id:`what-the-popover-holds`,children:`What the popover holds`}),`
`,(0,n.jsxs)(t.p,{children:[`The popover shows the facet alone, `,(0,n.jsx)(t.code,{children:`headless`}),`: no icon, no title and no collapse chevron, since the button already
says which facet it is. Under the search field a bar holds a `,(0,n.jsx)(t.strong,{children:`Clear all`}),` button and, while a choice is pending, `,(0,n.jsx)(t.strong,{children:`Apply`}),` — without an icon.
Right above the items, a list or tree facet has a `,(0,n.jsx)(t.strong,{children:`Select all`}),` row: its checkbox is labelled, and the label carries the
number of selected items ("Select all (3)", "Deselect all (12)" once everything is checked; a live text gives the count to
screen readers). The checkbox is mixed while only some items are selected, applied ones included. `,(0,n.jsx)(t.strong,{children:`Clear all`}),` is disabled
while nothing is selected or applied; it empties the selection and keeps the popover open so another choice can be made.
Only `,(0,n.jsx)(t.strong,{children:`Apply`}),` closes the popover. A date facet has no search field, so it gets the same bar at its top.`]}),`
`,(0,n.jsx)(t.p,{children:`The popover can be resized in height, from a handle on its top edge (which keeps the bottom edge where it is) and one on its
bottom edge (which keeps the top edge where it is, also when the popover sits above its button; it only shortens a popover
that already reaches the bottom of the viewport, and is hidden when it has nothing left to do). The handles take the mouse, a finger and the keyboard: they are
focusable separators, and Up and Down move them by 16px, Home goes to the smallest height and End to the largest. The facet fills
the height it is given and its list scrolls. From the first resize the popover stays where it is while it is open, instead of
flipping or shifting under the pointer; closing it, or scrolling the page, lets Floating UI place it again, and the height the
user chose is kept.`}),`
`,(0,n.jsx)(t.h2,{id:`recipes`,children:`Recipes`}),`
`,(0,n.jsx)(t.h3,{id:`a-fixed-placement-ignoring-available-space`,children:`A fixed placement, ignoring available space`}),`
`,(0,n.jsx)(s,{id:`filter-button-locked`,title:`Always open below, never flipped`,children:(0,n.jsx)(c,{value:`angular`,children:(0,n.jsx)(n.Fragment,{children:(0,n.jsx)(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-light":`#24292e`,"--shiki-dark":`#e1e4e8`,"--shiki-light-bg":`#fff`,"--shiki-dark-bg":`#24292e`},tabIndex:`0`,title:`sample.component.ts`,icon:`<svg viewBox="0 0 24 24"><path d="M1.125 0C.502 0 0 .502 0 1.125v21.75C0 23.498.502 24 1.125 24h21.75c.623 0 1.125-.502 1.125-1.125V1.125C24 .502 23.498 0 22.875 0zm17.363 9.75c.612 0 1.154.037 1.627.111a6.38 6.38 0 0 1 1.306.34v2.458a3.95 3.95 0 0 0-.643-.361 5.093 5.093 0 0 0-.717-.26 5.453 5.453 0 0 0-1.426-.2c-.3 0-.573.028-.819.086a2.1 2.1 0 0 0-.623.242c-.17.104-.3.229-.393.374a.888.888 0 0 0-.14.49c0 .196.053.373.156.529.104.156.252.304.443.444s.423.276.696.41c.273.135.582.274.926.416.47.197.892.407 1.266.628.374.222.695.473.963.753.268.279.472.598.614.957.142.359.214.776.214 1.253 0 .657-.125 1.21-.373 1.656a3.033 3.033 0 0 1-1.012 1.085 4.38 4.38 0 0 1-1.487.596c-.566.12-1.163.18-1.79.18a9.916 9.916 0 0 1-1.84-.164 5.544 5.544 0 0 1-1.512-.493v-2.63a5.033 5.033 0 0 0 3.237 1.2c.333 0 .624-.03.872-.09.249-.06.456-.144.623-.25.166-.108.29-.234.373-.38a1.023 1.023 0 0 0-.074-1.089 2.12 2.12 0 0 0-.537-.5 5.597 5.597 0 0 0-.807-.444 27.72 27.72 0 0 0-1.007-.436c-.918-.383-1.602-.852-2.053-1.405-.45-.553-.676-1.222-.676-2.005 0-.614.123-1.141.369-1.582.246-.441.58-.804 1.004-1.089a4.494 4.494 0 0 1 1.47-.629 7.536 7.536 0 0 1 1.77-.201zm-15.113.188h9.563v2.166H9.506v9.646H6.789v-9.646H3.375z" fill="currentColor" /></svg>`,children:(0,n.jsxs)(t.code,{children:[(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`import`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` { Component } `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`from`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:` "@angular/core"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`;`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`import`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` { FilterButtonComponent } `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`from`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:` "@sinequa/atomic-angular"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`;`})]}),`
`,(0,n.jsx)(t.span,{className:`line`}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`@`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:`Component`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`({`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`  selector: `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`"sample-component"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`,`})]}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`  imports: [FilterButtonComponent],`})}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`  template: `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:'` <filter-button name="Authors" column="authors" position="bottom-start" [lockPosition]="true" /> `'}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`,`})]}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`})`})}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`export`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:` class`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:` SampleComponent`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` {}`})]})]})})})})}),`
`,(0,n.jsx)(t.h2,{id:`options`,children:`Options`}),`
`,(0,n.jsx)(d,{type:{name:{type:`string | undefined`},column:{type:`string`,description:`Required.`},position:{type:`Placement`,default:`"bottom-start"`},offset:{type:`number`,default:`8`},lockPosition:{type:`boolean`,default:`false`},expandedLevel:{type:`number | undefined`,description:`Relayed to the inner Aggregation, for a tree facet.`}}}),`
`,(0,n.jsx)(t.h2,{id:`pitfalls`,children:`Pitfalls`}),`
`,(0,n.jsxs)(i,{children:[(0,n.jsx)(r,{title:`The button renders permanently disabled`,children:(0,n.jsxs)(t.p,{children:[`Check the aggregation actually has items — `,(0,n.jsx)(t.code,{children:`disabled`}),` follows `,(0,n.jsx)(t.code,{children:`!agg?.items?.length`}),`, `,(0,n.jsx)(t.strong,{children:`unless`}),` the column is
a date column, which is never disabled even with zero buckets (a date's custom range stays usable regardless,
the same exemption `,(0,n.jsx)(t.code,{children:`<aggregation-date>`}),` itself has — see
`,(0,n.jsx)(t.a,{href:`/atomic-angular/filters/aggregation-date#hidewhenempty-has-no-effect-on-a-date-facet`,children:`its pitfall`}),`).`]})}),(0,n.jsx)(r,{title:`Tabbing away leaves the popover open, overlaying the rest of the page`,children:(0,n.jsxs)(t.p,{children:[`Also a regression to report, not expected — the component closes its own popover on `,(0,n.jsx)(t.code,{children:`focusout`}),` once focus
genuinely leaves the button and its panel (checked via `,(0,n.jsx)(t.code,{children:`contains()`}),` on the `,(0,n.jsx)(t.code,{children:`relatedTarget`}),`). A `,(0,n.jsx)(t.code,{children:`null`}),`
`,(0,n.jsx)(t.code,{children:`relatedTarget`}),` — focus leaving the document entirely (alt-tab, browser chrome) — is the one case where it is
deliberately left open, so it survives a window switch.`]})})]}),`
`,(0,n.jsx)(t.h2,{id:`whats-next`,children:`What's next`}),`
`,(0,n.jsxs)(o,{children:[(0,n.jsx)(a,{title:`Filters bar`,href:`/atomic-angular/filters/filters-bar`,children:(0,n.jsx)(t.p,{children:`Where these buttons are rendered from, and how overflow is handled.`})}),(0,n.jsx)(a,{title:`Aggregation`,href:`/atomic-angular/filters/aggregation`,children:(0,n.jsx)(t.p,{children:`What actually renders inside the popover.`})})]})]})}function c(e={}){let{wrapper:t}=e.components||{};return t?(0,n.jsx)(t,{...e,children:(0,n.jsx)(s,{...e})}):s(e)}function l(e,t){throw Error(`Expected `+(t?`component`:`object`)+" `"+e+"` to be defined: you likely forgot to import, pass, or provide it.")}export{i as _markdown,c as default,r as frontmatter,a as structuredData,o as toc};