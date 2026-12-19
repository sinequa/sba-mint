import{r as e}from"./rolldown-runtime-XKyaHtl9.js";import{t}from"./jsx-runtime-LKYXHABd.js";var n=e(t()),r={title:`Select`,description:`A single- or multiple-choice dropdown built on the accessible @angular/aria combobox/listbox primitives, with a fully custom trigger and option rendering when the default chrome doesn't fit.`,icon:`ChevronsUpDown`},i=`

A dropdown that behaves like a native \`<select>\` — keyboard navigable, \`aria-selected\`, popup positioned near
the field — but accepts option and trigger content of any shape. \`SelectMenu\` (\`SelectComponent\`) covers both
single and multiple selection from one component.

<Callout title="Concept — FormValueControl">
  Angular Signal Forms recognizes a component as a form control when it exposes a \`value\` model matching the
  \`FormValueControl<TValue>\` contract. \`SelectMenu\` implements it through its own \`value\` model, so \`[formField]\`
  works exactly like it would on a native input — no adapter needed.
</Callout>

## Minimal example [#minimal-example]

<CodeSample id="select-basic" title="A single-choice dropdown over a plain string list">
  <Lang value="angular">
    \`\`\`ts title="fruit-select.component.ts"
    import { Component, signal } from "@angular/core";
    import { SelectComponent } from "@sinequa/galactik";

    @Component({
      selector: "fruit-select",
      imports: [SelectComponent],
      template: \`
        <SelectMenu
          [options]="fruits"
          [(value)]="fruit"
          fieldLabel="Fruit"
          placeholder="Choose a fruit…"
          hint="Pick your favorite." />
      \`,
    })
    export class FruitSelectComponent {
      fruits = ["Apple", "Banana", "Cherry", "Date", "Elderberry"];
      fruit = signal<string | null>(null);
    }
    \`\`\`
  </Lang>
</CodeSample>

## How it works [#how-it-works]

<Mermaid
  svg="<svg xmlns=&#x22;http://www.w3.org/2000/svg&#x22; viewBox=&#x22;0 0 593.365 641.7&#x22; width=&#x22;593.365&#x22; height=&#x22;641.7&#x22; style=&#x22;--bg:var(--color-fd-card);--fg:var(--color-fd-foreground);--line:var(--color-fd-muted-foreground);--accent:var(--color-fd-primary);--muted:var(--color-fd-muted-foreground);--surface:var(--color-fd-secondary);--border:color-mix(in oklab, var(--color-fd-muted-foreground) 70%, var(--color-fd-border))&#x22;>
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
<polyline class=&#x22;edge&#x22; data-from=&#x22;User&#x22; data-to=&#x22;Trigger&#x22; data-style=&#x22;solid&#x22; data-arrow-start=&#x22;false&#x22; data-arrow-end=&#x22;true&#x22; data-label=&#x22;click / Enter / Space&#x22; points=&#x22;287.8043333333333,44.900000000000006 287.8043333333333,56.900000000000006 191.32033333333337,56.900000000000006 191.32033333333337,137.2&#x22; fill=&#x22;none&#x22; stroke=&#x22;var(--_line)&#x22; stroke-width=&#x22;1&#x22; marker-end=&#x22;url(#arrowhead)&#x22; />
<polyline class=&#x22;edge&#x22; data-from=&#x22;Trigger&#x22; data-to=&#x22;Popup&#x22; data-style=&#x22;solid&#x22; data-arrow-start=&#x22;false&#x22; data-arrow-end=&#x22;true&#x22; data-label=&#x22;expand&#x22; points=&#x22;191.32033333333337,174.10000000000002 191.32033333333337,278.40000000000003 248.40783333333337,278.40000000000003 248.40783333333337,290.40000000000003&#x22; fill=&#x22;none&#x22; stroke=&#x22;var(--_line)&#x22; stroke-width=&#x22;1&#x22; marker-end=&#x22;url(#arrowhead)&#x22; />
<polyline class=&#x22;edge&#x22; data-from=&#x22;Popup&#x22; data-to=&#x22;Popup&#x22; data-style=&#x22;solid&#x22; data-arrow-start=&#x22;false&#x22; data-arrow-end=&#x22;true&#x22; data-label=&#x22;arrow keys / typeahead&#x22; points=&#x22;145.75150000000008,302.70000000000005 135.75150000000008,302.7000000000001 135.75150000000008,315.0000000000001 145.75150000000008,315.00000000000006&#x22; fill=&#x22;none&#x22; stroke=&#x22;var(--_line)&#x22; stroke-width=&#x22;1&#x22; marker-end=&#x22;url(#arrowhead)&#x22; />
<polyline class=&#x22;edge&#x22; data-from=&#x22;User&#x22; data-to=&#x22;Popup&#x22; data-style=&#x22;solid&#x22; data-arrow-start=&#x22;false&#x22; data-arrow-end=&#x22;true&#x22; data-label=&#x22;click / Enter on an option&#x22; points=&#x22;311.66766666666666,44.900000000000006 311.66766666666666,125.2 440.36233333333337,125.2 440.36233333333337,278.40000000000003 351.06416666666667,278.40000000000003 351.06416666666667,290.40000000000003&#x22; fill=&#x22;none&#x22; stroke=&#x22;var(--_line)&#x22; stroke-width=&#x22;1&#x22; marker-end=&#x22;url(#arrowhead)&#x22; />
<polyline class=&#x22;edge&#x22; data-from=&#x22;Popup&#x22; data-to=&#x22;SelectComponent&#x22; data-style=&#x22;solid&#x22; data-arrow-start=&#x22;false&#x22; data-arrow-end=&#x22;true&#x22; data-label=&#x22;onSelectionChange&#x22; points=&#x22;299.736,327.3 299.736,443.6000000000001&#x22; fill=&#x22;none&#x22; stroke=&#x22;var(--_line)&#x22; stroke-width=&#x22;1&#x22; marker-end=&#x22;url(#arrowhead)&#x22; />
<polyline class=&#x22;edge&#x22; data-from=&#x22;SelectComponent&#x22; data-to=&#x22;Host&#x22; data-style=&#x22;solid&#x22; data-arrow-start=&#x22;false&#x22; data-arrow-end=&#x22;true&#x22; data-label=&#x22;value.set(...) / [(value)]&#x22; points=&#x22;263.68399999999997,480.50000000000006 263.68399999999997,492.5000000000001 90.47800000000001,492.5000000000001 90.47800000000001,584.8000000000001&#x22; fill=&#x22;none&#x22; stroke=&#x22;var(--_line)&#x22; stroke-width=&#x22;1&#x22; marker-end=&#x22;url(#arrowhead)&#x22; />
<polyline class=&#x22;edge&#x22; data-from=&#x22;SelectComponent&#x22; data-to=&#x22;FormField&#x22; data-style=&#x22;solid&#x22; data-arrow-start=&#x22;false&#x22; data-arrow-end=&#x22;true&#x22; data-label=&#x22;touch.emit&#x22; points=&#x22;299.736,480.50000000000006 299.736,584.8000000000001&#x22; fill=&#x22;none&#x22; stroke=&#x22;var(--_line)&#x22; stroke-width=&#x22;1&#x22; marker-end=&#x22;url(#arrowhead)&#x22; />
<polyline class=&#x22;edge&#x22; data-from=&#x22;SelectComponent&#x22; data-to=&#x22;Floating&#x22; data-style=&#x22;solid&#x22; data-arrow-start=&#x22;false&#x22; data-arrow-end=&#x22;true&#x22; data-label=&#x22;autoUpdate / computePosition&#x22; points=&#x22;335.788,480.50000000000006 335.788,492.5000000000001 493.433,492.5000000000001 493.433,584.8000000000001&#x22; fill=&#x22;none&#x22; stroke=&#x22;var(--_line)&#x22; stroke-width=&#x22;1&#x22; marker-end=&#x22;url(#arrowhead)&#x22; />
<g class=&#x22;edge-label&#x22; data-from=&#x22;User&#x22; data-to=&#x22;Trigger&#x22; data-label=&#x22;click / Enter / Space&#x22;>
  <rect x=&#x22;135.82033333333337&#x22; y=&#x22;63.90000000000001&#x22; width=&#x22;110.31400000000002&#x22; height=&#x22;30.3&#x22; rx=&#x22;2&#x22; ry=&#x22;2&#x22; fill=&#x22;var(--bg)&#x22; stroke=&#x22;var(--_inner-stroke)&#x22; stroke-width=&#x22;1&#x22; />
  <text x=&#x22;190.97733333333338&#x22; y=&#x22;79.05000000000001&#x22; text-anchor=&#x22;middle&#x22; font-size=&#x22;11&#x22; font-weight=&#x22;400&#x22; fill=&#x22;var(--_text-sec)&#x22; dy=&#x22;3.8499999999999996&#x22;>click / Enter / Space</text>
</g>
<g class=&#x22;edge-label&#x22; data-from=&#x22;Trigger&#x22; data-to=&#x22;Popup&#x22; data-label=&#x22;expand&#x22;>
  <rect x=&#x22;164.32033333333337&#x22; y=&#x22;217.10000000000002&#x22; width=&#x22;53.29&#x22; height=&#x22;30.3&#x22; rx=&#x22;2&#x22; ry=&#x22;2&#x22; fill=&#x22;var(--bg)&#x22; stroke=&#x22;var(--_inner-stroke)&#x22; stroke-width=&#x22;1&#x22; />
  <text x=&#x22;190.96533333333338&#x22; y=&#x22;232.25000000000003&#x22; text-anchor=&#x22;middle&#x22; font-size=&#x22;11&#x22; font-weight=&#x22;400&#x22; fill=&#x22;var(--_text-sec)&#x22; dy=&#x22;3.8499999999999996&#x22;>expand</text>
</g>
<g class=&#x22;edge-label&#x22; data-from=&#x22;Popup&#x22; data-to=&#x22;Popup&#x22; data-label=&#x22;arrow keys / typeahead&#x22;>
  <rect x=&#x22;9.617500000000064&#x22; y=&#x22;293.70000000000005&#x22; width=&#x22;128.13400000000001&#x22; height=&#x22;30.3&#x22; rx=&#x22;2&#x22; ry=&#x22;2&#x22; fill=&#x22;var(--bg)&#x22; stroke=&#x22;var(--_inner-stroke)&#x22; stroke-width=&#x22;1&#x22; />
  <text x=&#x22;73.68450000000007&#x22; y=&#x22;308.85&#x22; text-anchor=&#x22;middle&#x22; font-size=&#x22;11&#x22; font-weight=&#x22;400&#x22; fill=&#x22;var(--_text-sec)&#x22; dy=&#x22;3.8499999999999996&#x22;>arrow keys / typeahead</text>
</g>
<g class=&#x22;edge-label&#x22; data-from=&#x22;User&#x22; data-to=&#x22;Popup&#x22; data-label=&#x22;click / Enter on an option&#x22;>
  <rect x=&#x22;374.86233333333337&#x22; y=&#x22;217.10000000000002&#x22; width=&#x22;130.51000000000002&#x22; height=&#x22;30.3&#x22; rx=&#x22;2&#x22; ry=&#x22;2&#x22; fill=&#x22;var(--bg)&#x22; stroke=&#x22;var(--_inner-stroke)&#x22; stroke-width=&#x22;1&#x22; />
  <text x=&#x22;440.11733333333336&#x22; y=&#x22;232.25000000000003&#x22; text-anchor=&#x22;middle&#x22; font-size=&#x22;11&#x22; font-weight=&#x22;400&#x22; fill=&#x22;var(--_text-sec)&#x22; dy=&#x22;3.8499999999999996&#x22;>click / Enter on an option</text>
</g>
<g class=&#x22;edge-label&#x22; data-from=&#x22;Popup&#x22; data-to=&#x22;SelectComponent&#x22; data-label=&#x22;onSelectionChange&#x22;>
  <rect x=&#x22;244.23600000000002&#x22; y=&#x22;370.30000000000007&#x22; width=&#x22;110.31400000000002&#x22; height=&#x22;30.3&#x22; rx=&#x22;2&#x22; ry=&#x22;2&#x22; fill=&#x22;var(--bg)&#x22; stroke=&#x22;var(--_inner-stroke)&#x22; stroke-width=&#x22;1&#x22; />
  <text x=&#x22;299.39300000000003&#x22; y=&#x22;385.45000000000005&#x22; text-anchor=&#x22;middle&#x22; font-size=&#x22;11&#x22; font-weight=&#x22;400&#x22; fill=&#x22;var(--_text-sec)&#x22; dy=&#x22;3.8499999999999996&#x22;>onSelectionChange</text>
</g>
<g class=&#x22;edge-label&#x22; data-from=&#x22;SelectComponent&#x22; data-to=&#x22;Host&#x22; data-label=&#x22;value.set(...) / [(value)]&#x22;>
  <rect x=&#x22;30.978000000000016&#x22; y=&#x22;499.5000000000001&#x22; width=&#x22;118.03600000000004&#x22; height=&#x22;30.3&#x22; rx=&#x22;2&#x22; ry=&#x22;2&#x22; fill=&#x22;var(--bg)&#x22; stroke=&#x22;var(--_inner-stroke)&#x22; stroke-width=&#x22;1&#x22; />
  <text x=&#x22;89.99600000000004&#x22; y=&#x22;514.6500000000001&#x22; text-anchor=&#x22;middle&#x22; font-size=&#x22;11&#x22; font-weight=&#x22;400&#x22; fill=&#x22;var(--_text-sec)&#x22; dy=&#x22;3.8499999999999996&#x22;>value.set(...) / [(value)]</text>
</g>
<g class=&#x22;edge-label&#x22; data-from=&#x22;SelectComponent&#x22; data-to=&#x22;FormField&#x22; data-label=&#x22;touch.emit&#x22;>
  <rect x=&#x22;267.736&#x22; y=&#x22;523.5000000000001&#x22; width=&#x22;63.982000000000006&#x22; height=&#x22;30.3&#x22; rx=&#x22;2&#x22; ry=&#x22;2&#x22; fill=&#x22;var(--bg)&#x22; stroke=&#x22;var(--_inner-stroke)&#x22; stroke-width=&#x22;1&#x22; />
  <text x=&#x22;299.727&#x22; y=&#x22;538.6500000000001&#x22; text-anchor=&#x22;middle&#x22; font-size=&#x22;11&#x22; font-weight=&#x22;400&#x22; fill=&#x22;var(--_text-sec)&#x22; dy=&#x22;3.8499999999999996&#x22;>touch.emit</text>
</g>
<g class=&#x22;edge-label&#x22; data-from=&#x22;SelectComponent&#x22; data-to=&#x22;Floating&#x22; data-label=&#x22;autoUpdate / computePosition&#x22;>
  <rect x=&#x22;415.933&#x22; y=&#x22;499.5000000000001&#x22; width=&#x22;154.864&#x22; height=&#x22;30.3&#x22; rx=&#x22;2&#x22; ry=&#x22;2&#x22; fill=&#x22;var(--bg)&#x22; stroke=&#x22;var(--_inner-stroke)&#x22; stroke-width=&#x22;1&#x22; />
  <text x=&#x22;493.365&#x22; y=&#x22;514.6500000000001&#x22; text-anchor=&#x22;middle&#x22; font-size=&#x22;11&#x22; font-weight=&#x22;400&#x22; fill=&#x22;var(--_text-sec)&#x22; dy=&#x22;3.8499999999999996&#x22;>autoUpdate / computePosition</text>
</g>
<g class=&#x22;node&#x22; data-id=&#x22;User&#x22; data-label=&#x22;User&#x22; data-shape=&#x22;rectangle&#x22;>
  <rect x=&#x22;263.94100000000003&#x22; y=&#x22;8&#x22; width=&#x22;71.59&#x22; height=&#x22;36.900000000000006&#x22; rx=&#x22;0&#x22; ry=&#x22;0&#x22; fill=&#x22;var(--_node-fill)&#x22; stroke=&#x22;var(--_node-stroke)&#x22; stroke-width=&#x22;0.75&#x22; />
  <text x=&#x22;299.73600000000005&#x22; y=&#x22;26.450000000000003&#x22; text-anchor=&#x22;middle&#x22; font-size=&#x22;13&#x22; font-weight=&#x22;500&#x22; fill=&#x22;var(--_text)&#x22; dy=&#x22;4.55&#x22;>User</text>
</g>
<g class=&#x22;node&#x22; data-id=&#x22;Trigger&#x22; data-label=&#x22;Trigger (ngCombobox / SelectTriggerDirective)&#x22; data-shape=&#x22;rectangle&#x22;>
  <rect x=&#x22;31.77833333333342&#x22; y=&#x22;137.2&#x22; width=&#x22;319.0839999999999&#x22; height=&#x22;36.900000000000006&#x22; rx=&#x22;0&#x22; ry=&#x22;0&#x22; fill=&#x22;var(--_node-fill)&#x22; stroke=&#x22;var(--_node-stroke)&#x22; stroke-width=&#x22;0.75&#x22; />
  <text x=&#x22;191.32033333333337&#x22; y=&#x22;155.64999999999998&#x22; text-anchor=&#x22;middle&#x22; font-size=&#x22;13&#x22; font-weight=&#x22;500&#x22; fill=&#x22;var(--_text)&#x22; dy=&#x22;4.55&#x22;>Trigger (ngCombobox / SelectTriggerDirective)</text>
</g>
<g class=&#x22;node&#x22; data-id=&#x22;Popup&#x22; data-label=&#x22;ngComboboxPopup + ngListbox (role=listbox)&#x22; data-shape=&#x22;subroutine&#x22;>
  <rect x=&#x22;145.75150000000008&#x22; y=&#x22;290.40000000000003&#x22; width=&#x22;307.9689999999999&#x22; height=&#x22;36.900000000000006&#x22; rx=&#x22;0&#x22; ry=&#x22;0&#x22; fill=&#x22;var(--_node-fill)&#x22; stroke=&#x22;var(--_node-stroke)&#x22; stroke-width=&#x22;0.75&#x22; />
  <line x1=&#x22;153.75150000000008&#x22; y1=&#x22;290.40000000000003&#x22; x2=&#x22;153.75150000000008&#x22; y2=&#x22;327.30000000000007&#x22; stroke=&#x22;var(--_node-stroke)&#x22; stroke-width=&#x22;0.75&#x22; />
  <line x1=&#x22;445.72049999999996&#x22; y1=&#x22;290.40000000000003&#x22; x2=&#x22;445.72049999999996&#x22; y2=&#x22;327.30000000000007&#x22; stroke=&#x22;var(--_node-stroke)&#x22; stroke-width=&#x22;0.75&#x22; />
  <text x=&#x22;299.736&#x22; y=&#x22;308.85&#x22; text-anchor=&#x22;middle&#x22; font-size=&#x22;13&#x22; font-weight=&#x22;500&#x22; fill=&#x22;var(--_text)&#x22; dy=&#x22;4.55&#x22;>ngComboboxPopup + ngListbox (role=listbox)</text>
</g>
<g class=&#x22;node&#x22; data-id=&#x22;SelectComponent&#x22; data-label=&#x22;SelectComponent&#x22; data-shape=&#x22;rectangle&#x22;>
  <rect x=&#x22;227.632&#x22; y=&#x22;443.6000000000001&#x22; width=&#x22;144.208&#x22; height=&#x22;36.900000000000006&#x22; rx=&#x22;0&#x22; ry=&#x22;0&#x22; fill=&#x22;var(--_node-fill)&#x22; stroke=&#x22;var(--_node-stroke)&#x22; stroke-width=&#x22;0.75&#x22; />
  <text x=&#x22;299.736&#x22; y=&#x22;462.05000000000007&#x22; text-anchor=&#x22;middle&#x22; font-size=&#x22;13&#x22; font-weight=&#x22;500&#x22; fill=&#x22;var(--_text)&#x22; dy=&#x22;4.55&#x22;>SelectComponent</text>
</g>
<g class=&#x22;node&#x22; data-id=&#x22;Host&#x22; data-label=&#x22;Host component state&#x22; data-shape=&#x22;subroutine&#x22;>
  <rect x=&#x22;8&#x22; y=&#x22;584.8000000000001&#x22; width=&#x22;164.95600000000002&#x22; height=&#x22;36.900000000000006&#x22; rx=&#x22;0&#x22; ry=&#x22;0&#x22; fill=&#x22;var(--_node-fill)&#x22; stroke=&#x22;var(--_node-stroke)&#x22; stroke-width=&#x22;0.75&#x22; />
  <line x1=&#x22;16&#x22; y1=&#x22;584.8000000000001&#x22; x2=&#x22;16&#x22; y2=&#x22;621.7&#x22; stroke=&#x22;var(--_node-stroke)&#x22; stroke-width=&#x22;0.75&#x22; />
  <line x1=&#x22;164.95600000000002&#x22; y1=&#x22;584.8000000000001&#x22; x2=&#x22;164.95600000000002&#x22; y2=&#x22;621.7&#x22; stroke=&#x22;var(--_node-stroke)&#x22; stroke-width=&#x22;0.75&#x22; />
  <text x=&#x22;90.47800000000001&#x22; y=&#x22;603.2500000000001&#x22; text-anchor=&#x22;middle&#x22; font-size=&#x22;13&#x22; font-weight=&#x22;500&#x22; fill=&#x22;var(--_text)&#x22; dy=&#x22;4.55&#x22;>Host component state</text>
</g>
<g class=&#x22;node&#x22; data-id=&#x22;FormField&#x22; data-label=&#x22;form.field (marked touched)&#x22; data-shape=&#x22;subroutine&#x22;>
  <rect x=&#x22;200.95600000000002&#x22; y=&#x22;584.8000000000001&#x22; width=&#x22;197.55999999999997&#x22; height=&#x22;36.900000000000006&#x22; rx=&#x22;0&#x22; ry=&#x22;0&#x22; fill=&#x22;var(--_node-fill)&#x22; stroke=&#x22;var(--_node-stroke)&#x22; stroke-width=&#x22;0.75&#x22; />
  <line x1=&#x22;208.95600000000002&#x22; y1=&#x22;584.8000000000001&#x22; x2=&#x22;208.95600000000002&#x22; y2=&#x22;621.7&#x22; stroke=&#x22;var(--_node-stroke)&#x22; stroke-width=&#x22;0.75&#x22; />
  <line x1=&#x22;390.51599999999996&#x22; y1=&#x22;584.8000000000001&#x22; x2=&#x22;390.51599999999996&#x22; y2=&#x22;621.7&#x22; stroke=&#x22;var(--_node-stroke)&#x22; stroke-width=&#x22;0.75&#x22; />
  <text x=&#x22;299.736&#x22; y=&#x22;603.2500000000001&#x22; text-anchor=&#x22;middle&#x22; font-size=&#x22;13&#x22; font-weight=&#x22;500&#x22; fill=&#x22;var(--_text)&#x22; dy=&#x22;4.55&#x22;>form.field (marked touched)</text>
</g>
<g class=&#x22;node&#x22; data-id=&#x22;Floating&#x22; data-label=&#x22;@floating-ui/dom&#x22; data-shape=&#x22;cylinder&#x22;>
  <rect x=&#x22;426.51599999999996&#x22; y=&#x22;591.8000000000001&#x22; width=&#x22;133.834&#x22; height=&#x22;36.900000000000006&#x22; fill=&#x22;var(--_node-fill)&#x22; stroke=&#x22;none&#x22; />
  <line x1=&#x22;426.51599999999996&#x22; y1=&#x22;591.8000000000001&#x22; x2=&#x22;426.51599999999996&#x22; y2=&#x22;628.7&#x22; stroke=&#x22;var(--_node-stroke)&#x22; stroke-width=&#x22;0.75&#x22; />
  <line x1=&#x22;560.3499999999999&#x22; y1=&#x22;591.8000000000001&#x22; x2=&#x22;560.3499999999999&#x22; y2=&#x22;628.7&#x22; stroke=&#x22;var(--_node-stroke)&#x22; stroke-width=&#x22;0.75&#x22; />
  <ellipse cx=&#x22;493.433&#x22; cy=&#x22;628.7&#x22; rx=&#x22;66.917&#x22; ry=&#x22;7&#x22; fill=&#x22;var(--_node-fill)&#x22; stroke=&#x22;var(--_node-stroke)&#x22; stroke-width=&#x22;0.75&#x22; />
  <ellipse cx=&#x22;493.433&#x22; cy=&#x22;591.8000000000001&#x22; rx=&#x22;66.917&#x22; ry=&#x22;7&#x22; fill=&#x22;var(--_node-fill)&#x22; stroke=&#x22;var(--_node-stroke)&#x22; stroke-width=&#x22;0.75&#x22; />
  <text x=&#x22;493.433&#x22; y=&#x22;610.2500000000001&#x22; text-anchor=&#x22;middle&#x22; font-size=&#x22;13&#x22; font-weight=&#x22;500&#x22; fill=&#x22;var(--_text)&#x22; dy=&#x22;4.55&#x22;>@floating-ui/dom</text>
</g>
</svg>"
  chart="flowchart TD
    User -- click / Enter / Space --> Trigger[&#x22;Trigger (ngCombobox / SelectTriggerDirective)&#x22;]
    Trigger -- expand --> Popup[[&#x22;ngComboboxPopup + ngListbox (role=listbox)&#x22;]]
    Popup -- arrow keys / typeahead --> Popup
    User -- click / Enter on an option --> Popup
    Popup -- onSelectionChange --> SelectComponent
    SelectComponent -- &#x22;value.set(...) / [(value)]&#x22; --> Host[[&#x22;Host component state&#x22;]]
    SelectComponent -- touch.emit --> FormField[[&#x22;form.field (marked touched)&#x22;]]
    SelectComponent -- &#x22;autoUpdate / computePosition&#x22; --> Floating[(&#x22;@floating-ui/dom&#x22;)]"
/>

The trigger and popup are the accessible \`@angular/aria\` combobox/listbox primitives — every role and ARIA
state (\`role="combobox"\`, \`aria-expanded\`, \`aria-haspopup="listbox"\` on the trigger; \`role="listbox"\`,
\`aria-activedescendant\`, \`aria-selected\` on the popup) comes from there, nothing to wire by hand. The popup is
positioned with \`@floating-ui/dom\` (\`offset(4)\`, \`flip()\`, \`shift({ padding: 8 })\`), its width bound to the
trigger's, and reopening it scrolls the current selection into view automatically.

The row under the mouse becomes the active row (\`pointermove\` on the \`ngListbox\`, via \`activateOnHover\`), so only one
row is highlighted at a time and the arrow keys carry on from it; a still pointer under a scrolling list changes nothing.

**Single vs. multiple** only changes the shape of \`value\` and whether the popup closes on pick: single mode
(default) is \`TOption | null\` and closes the popup once a choice is made; \`multiple\` makes \`value\` an array,
keeps the popup open across picks, and shows a check mark via the option template's \`selected\` context.

## Recipes [#recipes]

### Multiple selection [#multiple-selection]

<CodeSample id="select-multiple" title="Toggling several options without closing the popup">
  <Lang value="angular">
    \`\`\`ts title="fruits-multi-select.component.ts"
    import { Component, signal } from "@angular/core";
    import { SelectComponent } from "@sinequa/galactik";

    @Component({
      selector: "fruits-multi-select",
      imports: [SelectComponent],
      template: \`
        <SelectMenu
          multiple
          [options]="fruits"
          [(value)]="selected"
          fieldLabel="Fruits"
          placeholder="Select fruits…"
          hint="Pick one or more — the popup stays open.">
          <ng-template #selectOption let-fruit let-selected="selected">
            <span class="select-option-body">
              <span class="select-option-label">{{ fruit }}</span>
            </span>
            @if (selected) { <span class="select-option-check">✓</span> }
          </ng-template>
        </SelectMenu>
      \`,
    })
    export class FruitsMultiSelectComponent {
      fruits = ["Apple", "Banana", "Cherry", "Date", "Elderberry"];
      selected = signal<string[]>([]);
    }
    \`\`\`
  </Lang>
</CodeSample>

### Object options — custom key, label and row [#object-options--custom-key-label-and-row]

\`key\`/\`label\` default to identity/\`String(option)\`, correct only for primitive options. Any object-shaped
option needs explicit functions — otherwise the trigger prints \`[object Object]\` and selection comparisons
break (see [Pitfalls](#pitfalls)).

<CodeSample id="select-object-options" title="A country picker with a sub-label per row">
  <Lang value="angular">
    \`\`\`ts title="country-select.component.ts"
    import { Component, signal } from "@angular/core";
    import { SelectComponent } from "@sinequa/galactik";

    interface Country {
      id: string;
      label: string;
      capital: string;
    }

    const COUNTRIES: Country[] = [
      { id: "fr", label: "France", capital: "Paris" },
      { id: "de", label: "Germany", capital: "Berlin" },
      { id: "es", label: "Spain", capital: "Madrid" },
    ];

    @Component({
      selector: "country-select",
      imports: [SelectComponent],
      template: \`
        <SelectMenu
          [options]="countries"
          [(value)]="selected"
          [key]="keyOf"
          [label]="labelOf"
          fieldLabel="Country"
          placeholder="Select a country…">
          <ng-template #selectOption let-country let-selected="selected">
            <span class="select-option-body">
              <span class="select-option-label">{{ country.label }}</span>
              <span class="select-option-sublabel">{{ country.capital }}</span>
            </span>
            @if (selected) { <span class="select-option-check">✓</span> }
          </ng-template>
        </SelectMenu>
      \`,
    })
    export class CountrySelectComponent {
      countries = COUNTRIES;
      selected = signal<Country | null>(null);

      protected readonly keyOf = (c: Country) => c.id;
      protected readonly labelOf = (c: Country) => c.label;
    }
    \`\`\`
  </Lang>
</CodeSample>

### A fully custom trigger [#a-fully-custom-trigger]

Project a \`[selectTrigger]\` element to replace the default trigger entirely — useful for a compact, chrome-less
trigger such as a sort selector. \`placeholder\` and \`#selectValue\` no longer apply once a custom trigger is
projected; render the current value yourself.

<CodeSample id="select-custom-trigger" title="A chevron-only sort trigger">
  <Lang value="angular">
    \`\`\`ts title="sort-select.component.ts"
    import { Component, signal } from "@angular/core";
    import { SelectComponent, SelectTriggerDirective } from "@sinequa/galactik";

    interface SortOption {
      id: string;
      label: string;
    }

    const SORT_OPTIONS: SortOption[] = [
      { id: "relevance", label: "Relevance" },
      { id: "date-desc", label: "Newest first" },
      { id: "date-asc", label: "Oldest first" },
    ];

    @Component({
      selector: "sort-select",
      imports: [SelectComponent, SelectTriggerDirective],
      template: \`
        <SelectMenu aria-label="Sort results" [options]="sortOptions" [(value)]="sort" [key]="keyOf" [label]="labelOf">
          <button selectTrigger type="button" class="select-trigger">
            Sort: {{ labelOf(sort()) }}
          </button>
          <ng-template #selectOption let-o let-selected="selected">
            <span class="select-option-label">{{ o.label }}</span>
            @if (selected) { <span class="select-option-check">✓</span> }
          </ng-template>
        </SelectMenu>
      \`,
    })
    export class SortSelectComponent {
      sortOptions = SORT_OPTIONS;
      sort = signal<SortOption>(SORT_OPTIONS[0]);

      protected readonly keyOf = (o: SortOption) => o.id;
      protected readonly labelOf = (o: SortOption) => o.label;
    }
    \`\`\`
  </Lang>
</CodeSample>

## Options [#options]

<TypeTable
  type="{
  options: { type: &#x22;readonly TOption[]&#x22;, default: &#x22;[]&#x22;, description: &#x22;Available options.&#x22; },
  value: {
    type: &#x22;TValue&#x22;,
    default: &#x22;null&#x22;,
    description:
      &#x22;Selected value — two-way ([(value)]). Single (default): TOption | null. Multiple: value becomes TOption[]. Empty state is always null, never undefined.&#x22;,
  },
  multiple: { type: &#x22;boolean&#x22;, default: &#x22;false&#x22;, description: &#x22;Enables multi-selection; value becomes an array and the popup stays open across picks.&#x22; },
  selectionMode: {
    type: '&#x22;explicit&#x22; | &#x22;follow&#x22;',
    default: '&#x22;explicit&#x22;',
    description: &#x22;explicit: arrow keys only highlight, Enter/click commits. follow: selection follows keyboard navigation.&#x22;,
  },
  variant: { type: '&#x22;default&#x22; | &#x22;tertiary&#x22;', default: '&#x22;default&#x22;', description: &#x22;default: a bordered form field. tertiary: no box at rest, tinted on hover, like the tertiary Button — for a picker beside its label in a row of settings.&#x22; },
  size: { type: '&#x22;lg&#x22; | &#x22;md&#x22; | &#x22;sm&#x22;', default: '&#x22;md&#x22;', description: &#x22;Trigger height 44 / 36 / 24px, one ladder for text, label and gaps.&#x22; },
  placement: { type: &#x22;Placement (@floating-ui/dom)&#x22;, default: '&#x22;bottom-start&#x22;', description: &#x22;Popup placement relative to the trigger.&#x22; },
  key: { type: &#x22;(option: TOption) => unknown&#x22;, default: &#x22;(option) => option&#x22;, description: &#x22;Comparable identity of an option. Required for object options.&#x22; },
  label: { type: &#x22;(option: TOption) => string&#x22;, default: &#x22;(option) => String(option)&#x22;, description: &#x22;Text label for typeahead and the default templates.&#x22; },
  fieldLabel: { type: &#x22;string&#x22;, description: &#x22;Visible label above the trigger. It also names the default trigger and the popup's list: the trigger reads “<fieldLabel>, <value>”.&#x22; },
  &#x22;aria-label&#x22;: {
    type: &#x22;string&#x22;,
    description:
      &#x22;Accessible name when there is no visible fieldLabel (a compact sort selector, say). Bound as aria-label=\\&#x22;…\\&#x22; or [aria-label]=\\&#x22;expr\\&#x22; — translate it. With a custom [selectTrigger] it names the popup's list only: the trigger's own name stays yours.&#x22;,
  },
  disabled: { type: &#x22;boolean&#x22;, default: &#x22;false&#x22;, description: &#x22;Disables the default trigger. Ignored with a custom [selectTrigger].&#x22; },
  noOptionsText: { type: &#x22;string&#x22;, default: '&#x22;No options&#x22;', description: &#x22;Text shown in place of the list when options is empty.&#x22; },
}"
/>

## Pitfalls [#pitfalls]

<Accordions>
  <Accordion title="A select with no label is announced as its value alone">
    With neither \`fieldLabel\` nor \`aria-label\`, the default trigger has no accessible name beyond its own text — a
    screen reader says “Apple”, with no hint of what is being chosen. Give every select one of the two. The default
    trigger is then named \`aria-labelledby\` the label first and itself second (“Fruit, Apple”), so the current value
    stays part of the announcement; a native \`<label for>\` would not do that, since it replaces a button's content in
    the name. The popup's list carries the same name.

    A rich label that \`fieldLabel\` cannot express goes in a projected \`.select-label\` element, with
    \`SelectLabelDirective\` in the \`imports\` of the declaring component: the directive gives the element an id and the
    select names the trigger and the list from it (the projected label wins over \`fieldLabel\`). Without the directive
    the element is painted but is not part of the accessible name.

    A projected \`[selectTrigger]\` gets no automatic name: put an \`aria-label\` or \`aria-labelledby\` on it (for the same
    “Fruit, Apple” reading, \`aria-labelledby\` the label first and the trigger itself second). The popup's list, on the
    other hand, is named from the select: give the \`SelectMenu\` a \`fieldLabel\`, a projected \`.select-label\` or an
    \`aria-label\`, or the list is announced as a bare list.
  </Accordion>

  <Accordion title="A signal-forms field reports NG01902 (orphan field) after clearing a select">
    The empty state of \`value\` must be \`null\`, never \`undefined\` — setting it to \`undefined\` removes the property
    from the field entirely, which Signal Forms reports as an orphan field (\`NG01902\`) rather than a valid empty
    value. Type the field as \`string | null\` (or your option type \`| null\`), initial \`null\`, and never write
    \`undefined\` to it yourself.
  </Accordion>

  <Accordion title="The trigger prints [object Object], or the wrong option shows as selected">
    \`key\`/\`label\` default to identity/\`String(option)\`, which only makes sense for primitive options (strings,
    numbers). Any object-shaped option needs explicit \`[key]\` and \`[label]\` functions — see [Object
    options](#object-options--custom-key-label-and-row) above.
  </Accordion>

  <Accordion title="Changing the size or projecting a custom option doesn't move the chevron/placeholder">
    \`placeholder\`, \`size\` and the built-in chevron only apply to the **default** trigger. Once you project a
    \`[selectTrigger]\`, you own the whole trigger element — size it, disable it and render its value yourself; none
    of the default-trigger inputs apply anymore.
  </Accordion>
</Accordions>

## What's next [#whats-next]

<Cards>
  <Card title="Autocomplete" href="/galactik/form/autocomplete">
    The async, backend-searched sibling of Select — same look, always multi-selection, always tag-based.
  </Card>

  <Card title="Getting started" href="/galactik/start">
    Install galactik and set up its design tokens.
  </Card>
</Cards>
`,a={contents:[{heading:void 0,content:"A dropdown that behaves like a native `<select>` — keyboard navigable, `aria-selected`, popup positioned near\nthe field — but accepts option and trigger content of any shape. `SelectMenu` (`SelectComponent`) covers both\nsingle and multiple selection from one component."},{heading:void 0,content:"Angular Signal Forms recognizes a component as a form control when it exposes a `value` model matching the\n`FormValueControl<TValue>` contract. `SelectMenu` implements it through its own `value` model, so `[formField]`\nworks exactly like it would on a native input — no adapter needed."},{heading:`how-it-works`,content:'The trigger and popup are the accessible `@angular/aria` combobox/listbox primitives — every role and ARIA\nstate (`role="combobox"`, `aria-expanded`, `aria-haspopup="listbox"` on the trigger; `role="listbox"`,\n`aria-activedescendant`, `aria-selected` on the popup) comes from there, nothing to wire by hand. The popup is\npositioned with `@floating-ui/dom` (`offset(4)`, `flip()`, `shift({ padding: 8 })`), its width bound to the\ntrigger\'s, and reopening it scrolls the current selection into view automatically.'},{heading:`how-it-works`,content:"The row under the mouse becomes the active row (`pointermove` on the `ngListbox`, via `activateOnHover`), so only one\nrow is highlighted at a time and the arrow keys carry on from it; a still pointer under a scrolling list changes nothing."},{heading:`how-it-works`,content:"**Single vs. multiple** only changes the shape of `value` and whether the popup closes on pick: single mode\n(default) is `TOption | null` and closes the popup once a choice is made; `multiple` makes `value` an array,\nkeeps the popup open across picks, and shows a check mark via the option template's `selected` context."},{heading:`object-options--custom-key-label-and-row`,content:"`key`/`label` default to identity/`String(option)`, correct only for primitive options. Any object-shaped\noption needs explicit functions — otherwise the trigger prints `[object Object]` and selection comparisons\nbreak (see Pitfalls)."},{heading:`a-fully-custom-trigger`,content:"Project a `[selectTrigger]` element to replace the default trigger entirely — useful for a compact, chrome-less\ntrigger such as a sort selector. `placeholder` and `#selectValue` no longer apply once a custom trigger is\nprojected; render the current value yourself."},{heading:`options`,content:`<TypeTable
  type="{
  options: { type: &#x22;readonly TOption[]&#x22;, default: &#x22;[]&#x22;, description: &#x22;Available options.&#x22; },
  value: {
    type: &#x22;TValue&#x22;,
    default: &#x22;null&#x22;,
    description:
      &#x22;Selected value — two-way ([(value)]). Single (default): TOption | null. Multiple: value becomes TOption[]. Empty state is always null, never undefined.&#x22;,
  },
  multiple: { type: &#x22;boolean&#x22;, default: &#x22;false&#x22;, description: &#x22;Enables multi-selection; value becomes an array and the popup stays open across picks.&#x22; },
  selectionMode: {
    type: '&#x22;explicit&#x22; | &#x22;follow&#x22;',
    default: '&#x22;explicit&#x22;',
    description: &#x22;explicit: arrow keys only highlight, Enter/click commits. follow: selection follows keyboard navigation.&#x22;,
  },
  variant: { type: '&#x22;default&#x22; | &#x22;tertiary&#x22;', default: '&#x22;default&#x22;', description: &#x22;default: a bordered form field. tertiary: no box at rest, tinted on hover, like the tertiary Button — for a picker beside its label in a row of settings.&#x22; },
  size: { type: '&#x22;lg&#x22; | &#x22;md&#x22; | &#x22;sm&#x22;', default: '&#x22;md&#x22;', description: &#x22;Trigger height 44 / 36 / 24px, one ladder for text, label and gaps.&#x22; },
  placement: { type: &#x22;Placement (@floating-ui/dom)&#x22;, default: '&#x22;bottom-start&#x22;', description: &#x22;Popup placement relative to the trigger.&#x22; },
  key: { type: &#x22;(option: TOption) => unknown&#x22;, default: &#x22;(option) => option&#x22;, description: &#x22;Comparable identity of an option. Required for object options.&#x22; },
  label: { type: &#x22;(option: TOption) => string&#x22;, default: &#x22;(option) => String(option)&#x22;, description: &#x22;Text label for typeahead and the default templates.&#x22; },
  fieldLabel: { type: &#x22;string&#x22;, description: &#x22;Visible label above the trigger. It also names the default trigger and the popup's list: the trigger reads “<fieldLabel>, <value>”.&#x22; },
  &#x22;aria-label&#x22;: {
    type: &#x22;string&#x22;,
    description:
      &#x22;Accessible name when there is no visible fieldLabel (a compact sort selector, say). Bound as aria-label=\\&#x22;…\\&#x22; or [aria-label]=\\&#x22;expr\\&#x22; — translate it. With a custom [selectTrigger] it names the popup's list only: the trigger's own name stays yours.&#x22;,
  },
  disabled: { type: &#x22;boolean&#x22;, default: &#x22;false&#x22;, description: &#x22;Disables the default trigger. Ignored with a custom [selectTrigger].&#x22; },
  noOptionsText: { type: &#x22;string&#x22;, default: '&#x22;No options&#x22;', description: &#x22;Text shown in place of the list when options is empty.&#x22; },
}"
/>`},{heading:`pitfalls`,content:"With neither `fieldLabel` nor `aria-label`, the default trigger has no accessible name beyond its own text — a\nscreen reader says “Apple”, with no hint of what is being chosen. Give every select one of the two. The default\ntrigger is then named `aria-labelledby` the label first and itself second (“Fruit, Apple”), so the current value\nstays part of the announcement; a native `<label for>` would not do that, since it replaces a button's content in\nthe name. The popup's list carries the same name."},{heading:`pitfalls`,content:"A rich label that `fieldLabel` cannot express goes in a projected `.select-label` element, with\n`SelectLabelDirective` in the `imports` of the declaring component: the directive gives the element an id and the\nselect names the trigger and the list from it (the projected label wins over `fieldLabel`). Without the directive\nthe element is painted but is not part of the accessible name."},{heading:`pitfalls`,content:"A projected `[selectTrigger]` gets no automatic name: put an `aria-label` or `aria-labelledby` on it (for the same\n“Fruit, Apple” reading, `aria-labelledby` the label first and the trigger itself second). The popup's list, on the\nother hand, is named from the select: give the `SelectMenu` a `fieldLabel`, a projected `.select-label` or an\n`aria-label`, or the list is announced as a bare list."},{heading:`pitfalls`,content:"The empty state of `value` must be `null`, never `undefined` — setting it to `undefined` removes the property\nfrom the field entirely, which Signal Forms reports as an orphan field (`NG01902`) rather than a valid empty\nvalue. Type the field as `string | null` (or your option type `| null`), initial `null`, and never write\n`undefined` to it yourself."},{heading:`pitfalls`,content:"`key`/`label` default to identity/`String(option)`, which only makes sense for primitive options (strings,\nnumbers). Any object-shaped option needs explicit `[key]` and `[label]` functions — see Object\noptions above."},{heading:`pitfalls`,content:"`placeholder`, `size` and the built-in chevron only apply to the **default** trigger. Once you project a\n`[selectTrigger]`, you own the whole trigger element — size it, disable it and render its value yourself; none\nof the default-trigger inputs apply anymore."},{heading:`whats-next`,content:`The async, backend-searched sibling of Select — same look, always multi-selection, always tag-based.`},{heading:`whats-next`,content:`Install galactik and set up its design tokens.`}],headings:[{id:`minimal-example`,content:`Minimal example`},{id:`how-it-works`,content:`How it works`},{id:`recipes`,content:`Recipes`},{id:`multiple-selection`,content:`Multiple selection`},{id:`object-options--custom-key-label-and-row`,content:`Object options — custom key, label and row`},{id:`a-fully-custom-trigger`,content:`A fully custom trigger`},{id:`options`,content:`Options`},{id:`pitfalls`,content:`Pitfalls`},{id:`whats-next`,content:`What's next`}]},o=[{depth:2,url:`#minimal-example`,title:(0,n.jsx)(n.Fragment,{children:`Minimal example`})},{depth:2,url:`#how-it-works`,title:(0,n.jsx)(n.Fragment,{children:`How it works`})},{depth:2,url:`#recipes`,title:(0,n.jsx)(n.Fragment,{children:`Recipes`})},{depth:3,url:`#multiple-selection`,title:(0,n.jsx)(n.Fragment,{children:`Multiple selection`})},{depth:3,url:`#object-options--custom-key-label-and-row`,title:(0,n.jsx)(n.Fragment,{children:`Object options — custom key, label and row`})},{depth:3,url:`#a-fully-custom-trigger`,title:(0,n.jsx)(n.Fragment,{children:`A fully custom trigger`})},{depth:2,url:`#options`,title:(0,n.jsx)(n.Fragment,{children:`Options`})},{depth:2,url:`#pitfalls`,title:(0,n.jsx)(n.Fragment,{children:`Pitfalls`})},{depth:2,url:`#whats-next`,title:(0,n.jsx)(n.Fragment,{children:`What's next`})}];function s(e){let t={a:`a`,code:`code`,h2:`h2`,h3:`h3`,p:`p`,pre:`pre`,span:`span`,strong:`strong`,...e.components},{Accordion:r,Accordions:i,Callout:a,Card:o,Cards:s,CodeSample:c,Lang:u,Mermaid:d,TypeTable:f}=t;return r||l(`Accordion`,!0),i||l(`Accordions`,!0),a||l(`Callout`,!0),o||l(`Card`,!0),s||l(`Cards`,!0),c||l(`CodeSample`,!0),u||l(`Lang`,!0),d||l(`Mermaid`,!0),f||l(`TypeTable`,!0),(0,n.jsxs)(n.Fragment,{children:[(0,n.jsxs)(t.p,{children:[`A dropdown that behaves like a native `,(0,n.jsx)(t.code,{children:`<select>`}),` — keyboard navigable, `,(0,n.jsx)(t.code,{children:`aria-selected`}),`, popup positioned near
the field — but accepts option and trigger content of any shape. `,(0,n.jsx)(t.code,{children:`SelectMenu`}),` (`,(0,n.jsx)(t.code,{children:`SelectComponent`}),`) covers both
single and multiple selection from one component.`]}),`
`,(0,n.jsx)(a,{title:`Concept — FormValueControl`,children:(0,n.jsxs)(t.p,{children:[`Angular Signal Forms recognizes a component as a form control when it exposes a `,(0,n.jsx)(t.code,{children:`value`}),` model matching the
`,(0,n.jsx)(t.code,{children:`FormValueControl<TValue>`}),` contract. `,(0,n.jsx)(t.code,{children:`SelectMenu`}),` implements it through its own `,(0,n.jsx)(t.code,{children:`value`}),` model, so `,(0,n.jsx)(t.code,{children:`[formField]`}),`
works exactly like it would on a native input — no adapter needed.`]})}),`
`,(0,n.jsx)(t.h2,{id:`minimal-example`,children:`Minimal example`}),`
`,(0,n.jsx)(c,{id:`select-basic`,title:`A single-choice dropdown over a plain string list`,children:(0,n.jsx)(u,{value:`angular`,children:(0,n.jsx)(n.Fragment,{children:(0,n.jsx)(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-light":`#24292e`,"--shiki-dark":`#e1e4e8`,"--shiki-light-bg":`#fff`,"--shiki-dark-bg":`#24292e`},tabIndex:`0`,title:`fruit-select.component.ts`,icon:`<svg viewBox="0 0 24 24"><path d="M1.125 0C.502 0 0 .502 0 1.125v21.75C0 23.498.502 24 1.125 24h21.75c.623 0 1.125-.502 1.125-1.125V1.125C24 .502 23.498 0 22.875 0zm17.363 9.75c.612 0 1.154.037 1.627.111a6.38 6.38 0 0 1 1.306.34v2.458a3.95 3.95 0 0 0-.643-.361 5.093 5.093 0 0 0-.717-.26 5.453 5.453 0 0 0-1.426-.2c-.3 0-.573.028-.819.086a2.1 2.1 0 0 0-.623.242c-.17.104-.3.229-.393.374a.888.888 0 0 0-.14.49c0 .196.053.373.156.529.104.156.252.304.443.444s.423.276.696.41c.273.135.582.274.926.416.47.197.892.407 1.266.628.374.222.695.473.963.753.268.279.472.598.614.957.142.359.214.776.214 1.253 0 .657-.125 1.21-.373 1.656a3.033 3.033 0 0 1-1.012 1.085 4.38 4.38 0 0 1-1.487.596c-.566.12-1.163.18-1.79.18a9.916 9.916 0 0 1-1.84-.164 5.544 5.544 0 0 1-1.512-.493v-2.63a5.033 5.033 0 0 0 3.237 1.2c.333 0 .624-.03.872-.09.249-.06.456-.144.623-.25.166-.108.29-.234.373-.38a1.023 1.023 0 0 0-.074-1.089 2.12 2.12 0 0 0-.537-.5 5.597 5.597 0 0 0-.807-.444 27.72 27.72 0 0 0-1.007-.436c-.918-.383-1.602-.852-2.053-1.405-.45-.553-.676-1.222-.676-2.005 0-.614.123-1.141.369-1.582.246-.441.58-.804 1.004-1.089a4.494 4.494 0 0 1 1.47-.629 7.536 7.536 0 0 1 1.77-.201zm-15.113.188h9.563v2.166H9.506v9.646H6.789v-9.646H3.375z" fill="currentColor" /></svg>`,children:(0,n.jsxs)(t.code,{children:[(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`import`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` { Component, signal } `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`from`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:` "@angular/core"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`;`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`import`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` { SelectComponent } `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`from`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:` "@sinequa/galactik"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`;`})]}),`
`,(0,n.jsx)(t.span,{className:`line`}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`@`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:`Component`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`({`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`  selector: `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`"fruit-select"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`,`})]}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`  imports: [SelectComponent],`})}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`  template: `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:"`"})]}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`    <SelectMenu`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`      [options]="fruits"`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`      [(value)]="fruit"`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`      fieldLabel="Fruit"`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`      placeholder="Choose a fruit…"`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`      hint="Pick your favorite." />`})}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:"  `"}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`,`})]}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`})`})}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`export`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:` class`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:` FruitSelectComponent`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` {`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#E36209`,"--shiki-dark":`#FFAB70`},children:`  fruits`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:` =`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` [`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`"Apple"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`, `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`"Banana"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`, `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`"Cherry"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`, `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`"Date"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`, `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`"Elderberry"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`];`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#E36209`,"--shiki-dark":`#FFAB70`},children:`  fruit`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:` =`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:` signal`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`<`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#005CC5`,"--shiki-dark":`#79B8FF`},children:`string`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:` |`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#005CC5`,"--shiki-dark":`#79B8FF`},children:` null`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`>(`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#005CC5`,"--shiki-dark":`#79B8FF`},children:`null`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`);`})]}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`}`})})]})})})})}),`
`,(0,n.jsx)(t.h2,{id:`how-it-works`,children:`How it works`}),`
`,(0,n.jsx)(d,{svg:`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 593.365 641.7" width="593.365" height="641.7" style="--bg:var(--color-fd-card);--fg:var(--color-fd-foreground);--line:var(--color-fd-muted-foreground);--accent:var(--color-fd-primary);--muted:var(--color-fd-muted-foreground);--surface:var(--color-fd-secondary);--border:color-mix(in oklab, var(--color-fd-muted-foreground) 70%, var(--color-fd-border))">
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
<polyline class="edge" data-from="User" data-to="Trigger" data-style="solid" data-arrow-start="false" data-arrow-end="true" data-label="click / Enter / Space" points="287.8043333333333,44.900000000000006 287.8043333333333,56.900000000000006 191.32033333333337,56.900000000000006 191.32033333333337,137.2" fill="none" stroke="var(--_line)" stroke-width="1" marker-end="url(#arrowhead)" />
<polyline class="edge" data-from="Trigger" data-to="Popup" data-style="solid" data-arrow-start="false" data-arrow-end="true" data-label="expand" points="191.32033333333337,174.10000000000002 191.32033333333337,278.40000000000003 248.40783333333337,278.40000000000003 248.40783333333337,290.40000000000003" fill="none" stroke="var(--_line)" stroke-width="1" marker-end="url(#arrowhead)" />
<polyline class="edge" data-from="Popup" data-to="Popup" data-style="solid" data-arrow-start="false" data-arrow-end="true" data-label="arrow keys / typeahead" points="145.75150000000008,302.70000000000005 135.75150000000008,302.7000000000001 135.75150000000008,315.0000000000001 145.75150000000008,315.00000000000006" fill="none" stroke="var(--_line)" stroke-width="1" marker-end="url(#arrowhead)" />
<polyline class="edge" data-from="User" data-to="Popup" data-style="solid" data-arrow-start="false" data-arrow-end="true" data-label="click / Enter on an option" points="311.66766666666666,44.900000000000006 311.66766666666666,125.2 440.36233333333337,125.2 440.36233333333337,278.40000000000003 351.06416666666667,278.40000000000003 351.06416666666667,290.40000000000003" fill="none" stroke="var(--_line)" stroke-width="1" marker-end="url(#arrowhead)" />
<polyline class="edge" data-from="Popup" data-to="SelectComponent" data-style="solid" data-arrow-start="false" data-arrow-end="true" data-label="onSelectionChange" points="299.736,327.3 299.736,443.6000000000001" fill="none" stroke="var(--_line)" stroke-width="1" marker-end="url(#arrowhead)" />
<polyline class="edge" data-from="SelectComponent" data-to="Host" data-style="solid" data-arrow-start="false" data-arrow-end="true" data-label="value.set(...) / [(value)]" points="263.68399999999997,480.50000000000006 263.68399999999997,492.5000000000001 90.47800000000001,492.5000000000001 90.47800000000001,584.8000000000001" fill="none" stroke="var(--_line)" stroke-width="1" marker-end="url(#arrowhead)" />
<polyline class="edge" data-from="SelectComponent" data-to="FormField" data-style="solid" data-arrow-start="false" data-arrow-end="true" data-label="touch.emit" points="299.736,480.50000000000006 299.736,584.8000000000001" fill="none" stroke="var(--_line)" stroke-width="1" marker-end="url(#arrowhead)" />
<polyline class="edge" data-from="SelectComponent" data-to="Floating" data-style="solid" data-arrow-start="false" data-arrow-end="true" data-label="autoUpdate / computePosition" points="335.788,480.50000000000006 335.788,492.5000000000001 493.433,492.5000000000001 493.433,584.8000000000001" fill="none" stroke="var(--_line)" stroke-width="1" marker-end="url(#arrowhead)" />
<g class="edge-label" data-from="User" data-to="Trigger" data-label="click / Enter / Space">
  <rect x="135.82033333333337" y="63.90000000000001" width="110.31400000000002" height="30.3" rx="2" ry="2" fill="var(--bg)" stroke="var(--_inner-stroke)" stroke-width="1" />
  <text x="190.97733333333338" y="79.05000000000001" text-anchor="middle" font-size="11" font-weight="400" fill="var(--_text-sec)" dy="3.8499999999999996">click / Enter / Space</text>
</g>
<g class="edge-label" data-from="Trigger" data-to="Popup" data-label="expand">
  <rect x="164.32033333333337" y="217.10000000000002" width="53.29" height="30.3" rx="2" ry="2" fill="var(--bg)" stroke="var(--_inner-stroke)" stroke-width="1" />
  <text x="190.96533333333338" y="232.25000000000003" text-anchor="middle" font-size="11" font-weight="400" fill="var(--_text-sec)" dy="3.8499999999999996">expand</text>
</g>
<g class="edge-label" data-from="Popup" data-to="Popup" data-label="arrow keys / typeahead">
  <rect x="9.617500000000064" y="293.70000000000005" width="128.13400000000001" height="30.3" rx="2" ry="2" fill="var(--bg)" stroke="var(--_inner-stroke)" stroke-width="1" />
  <text x="73.68450000000007" y="308.85" text-anchor="middle" font-size="11" font-weight="400" fill="var(--_text-sec)" dy="3.8499999999999996">arrow keys / typeahead</text>
</g>
<g class="edge-label" data-from="User" data-to="Popup" data-label="click / Enter on an option">
  <rect x="374.86233333333337" y="217.10000000000002" width="130.51000000000002" height="30.3" rx="2" ry="2" fill="var(--bg)" stroke="var(--_inner-stroke)" stroke-width="1" />
  <text x="440.11733333333336" y="232.25000000000003" text-anchor="middle" font-size="11" font-weight="400" fill="var(--_text-sec)" dy="3.8499999999999996">click / Enter on an option</text>
</g>
<g class="edge-label" data-from="Popup" data-to="SelectComponent" data-label="onSelectionChange">
  <rect x="244.23600000000002" y="370.30000000000007" width="110.31400000000002" height="30.3" rx="2" ry="2" fill="var(--bg)" stroke="var(--_inner-stroke)" stroke-width="1" />
  <text x="299.39300000000003" y="385.45000000000005" text-anchor="middle" font-size="11" font-weight="400" fill="var(--_text-sec)" dy="3.8499999999999996">onSelectionChange</text>
</g>
<g class="edge-label" data-from="SelectComponent" data-to="Host" data-label="value.set(...) / [(value)]">
  <rect x="30.978000000000016" y="499.5000000000001" width="118.03600000000004" height="30.3" rx="2" ry="2" fill="var(--bg)" stroke="var(--_inner-stroke)" stroke-width="1" />
  <text x="89.99600000000004" y="514.6500000000001" text-anchor="middle" font-size="11" font-weight="400" fill="var(--_text-sec)" dy="3.8499999999999996">value.set(...) / [(value)]</text>
</g>
<g class="edge-label" data-from="SelectComponent" data-to="FormField" data-label="touch.emit">
  <rect x="267.736" y="523.5000000000001" width="63.982000000000006" height="30.3" rx="2" ry="2" fill="var(--bg)" stroke="var(--_inner-stroke)" stroke-width="1" />
  <text x="299.727" y="538.6500000000001" text-anchor="middle" font-size="11" font-weight="400" fill="var(--_text-sec)" dy="3.8499999999999996">touch.emit</text>
</g>
<g class="edge-label" data-from="SelectComponent" data-to="Floating" data-label="autoUpdate / computePosition">
  <rect x="415.933" y="499.5000000000001" width="154.864" height="30.3" rx="2" ry="2" fill="var(--bg)" stroke="var(--_inner-stroke)" stroke-width="1" />
  <text x="493.365" y="514.6500000000001" text-anchor="middle" font-size="11" font-weight="400" fill="var(--_text-sec)" dy="3.8499999999999996">autoUpdate / computePosition</text>
</g>
<g class="node" data-id="User" data-label="User" data-shape="rectangle">
  <rect x="263.94100000000003" y="8" width="71.59" height="36.900000000000006" rx="0" ry="0" fill="var(--_node-fill)" stroke="var(--_node-stroke)" stroke-width="0.75" />
  <text x="299.73600000000005" y="26.450000000000003" text-anchor="middle" font-size="13" font-weight="500" fill="var(--_text)" dy="4.55">User</text>
</g>
<g class="node" data-id="Trigger" data-label="Trigger (ngCombobox / SelectTriggerDirective)" data-shape="rectangle">
  <rect x="31.77833333333342" y="137.2" width="319.0839999999999" height="36.900000000000006" rx="0" ry="0" fill="var(--_node-fill)" stroke="var(--_node-stroke)" stroke-width="0.75" />
  <text x="191.32033333333337" y="155.64999999999998" text-anchor="middle" font-size="13" font-weight="500" fill="var(--_text)" dy="4.55">Trigger (ngCombobox / SelectTriggerDirective)</text>
</g>
<g class="node" data-id="Popup" data-label="ngComboboxPopup + ngListbox (role=listbox)" data-shape="subroutine">
  <rect x="145.75150000000008" y="290.40000000000003" width="307.9689999999999" height="36.900000000000006" rx="0" ry="0" fill="var(--_node-fill)" stroke="var(--_node-stroke)" stroke-width="0.75" />
  <line x1="153.75150000000008" y1="290.40000000000003" x2="153.75150000000008" y2="327.30000000000007" stroke="var(--_node-stroke)" stroke-width="0.75" />
  <line x1="445.72049999999996" y1="290.40000000000003" x2="445.72049999999996" y2="327.30000000000007" stroke="var(--_node-stroke)" stroke-width="0.75" />
  <text x="299.736" y="308.85" text-anchor="middle" font-size="13" font-weight="500" fill="var(--_text)" dy="4.55">ngComboboxPopup + ngListbox (role=listbox)</text>
</g>
<g class="node" data-id="SelectComponent" data-label="SelectComponent" data-shape="rectangle">
  <rect x="227.632" y="443.6000000000001" width="144.208" height="36.900000000000006" rx="0" ry="0" fill="var(--_node-fill)" stroke="var(--_node-stroke)" stroke-width="0.75" />
  <text x="299.736" y="462.05000000000007" text-anchor="middle" font-size="13" font-weight="500" fill="var(--_text)" dy="4.55">SelectComponent</text>
</g>
<g class="node" data-id="Host" data-label="Host component state" data-shape="subroutine">
  <rect x="8" y="584.8000000000001" width="164.95600000000002" height="36.900000000000006" rx="0" ry="0" fill="var(--_node-fill)" stroke="var(--_node-stroke)" stroke-width="0.75" />
  <line x1="16" y1="584.8000000000001" x2="16" y2="621.7" stroke="var(--_node-stroke)" stroke-width="0.75" />
  <line x1="164.95600000000002" y1="584.8000000000001" x2="164.95600000000002" y2="621.7" stroke="var(--_node-stroke)" stroke-width="0.75" />
  <text x="90.47800000000001" y="603.2500000000001" text-anchor="middle" font-size="13" font-weight="500" fill="var(--_text)" dy="4.55">Host component state</text>
</g>
<g class="node" data-id="FormField" data-label="form.field (marked touched)" data-shape="subroutine">
  <rect x="200.95600000000002" y="584.8000000000001" width="197.55999999999997" height="36.900000000000006" rx="0" ry="0" fill="var(--_node-fill)" stroke="var(--_node-stroke)" stroke-width="0.75" />
  <line x1="208.95600000000002" y1="584.8000000000001" x2="208.95600000000002" y2="621.7" stroke="var(--_node-stroke)" stroke-width="0.75" />
  <line x1="390.51599999999996" y1="584.8000000000001" x2="390.51599999999996" y2="621.7" stroke="var(--_node-stroke)" stroke-width="0.75" />
  <text x="299.736" y="603.2500000000001" text-anchor="middle" font-size="13" font-weight="500" fill="var(--_text)" dy="4.55">form.field (marked touched)</text>
</g>
<g class="node" data-id="Floating" data-label="@floating-ui/dom" data-shape="cylinder">
  <rect x="426.51599999999996" y="591.8000000000001" width="133.834" height="36.900000000000006" fill="var(--_node-fill)" stroke="none" />
  <line x1="426.51599999999996" y1="591.8000000000001" x2="426.51599999999996" y2="628.7" stroke="var(--_node-stroke)" stroke-width="0.75" />
  <line x1="560.3499999999999" y1="591.8000000000001" x2="560.3499999999999" y2="628.7" stroke="var(--_node-stroke)" stroke-width="0.75" />
  <ellipse cx="493.433" cy="628.7" rx="66.917" ry="7" fill="var(--_node-fill)" stroke="var(--_node-stroke)" stroke-width="0.75" />
  <ellipse cx="493.433" cy="591.8000000000001" rx="66.917" ry="7" fill="var(--_node-fill)" stroke="var(--_node-stroke)" stroke-width="0.75" />
  <text x="493.433" y="610.2500000000001" text-anchor="middle" font-size="13" font-weight="500" fill="var(--_text)" dy="4.55">@floating-ui/dom</text>
</g>
</svg>`,chart:`flowchart TD
    User -- click / Enter / Space --> Trigger["Trigger (ngCombobox / SelectTriggerDirective)"]
    Trigger -- expand --> Popup[["ngComboboxPopup + ngListbox (role=listbox)"]]
    Popup -- arrow keys / typeahead --> Popup
    User -- click / Enter on an option --> Popup
    Popup -- onSelectionChange --> SelectComponent
    SelectComponent -- "value.set(...) / [(value)]" --> Host[["Host component state"]]
    SelectComponent -- touch.emit --> FormField[["form.field (marked touched)"]]
    SelectComponent -- "autoUpdate / computePosition" --> Floating[("@floating-ui/dom")]`}),`
`,(0,n.jsxs)(t.p,{children:[`The trigger and popup are the accessible `,(0,n.jsx)(t.code,{children:`@angular/aria`}),` combobox/listbox primitives — every role and ARIA
state (`,(0,n.jsx)(t.code,{children:`role="combobox"`}),`, `,(0,n.jsx)(t.code,{children:`aria-expanded`}),`, `,(0,n.jsx)(t.code,{children:`aria-haspopup="listbox"`}),` on the trigger; `,(0,n.jsx)(t.code,{children:`role="listbox"`}),`,
`,(0,n.jsx)(t.code,{children:`aria-activedescendant`}),`, `,(0,n.jsx)(t.code,{children:`aria-selected`}),` on the popup) comes from there, nothing to wire by hand. The popup is
positioned with `,(0,n.jsx)(t.code,{children:`@floating-ui/dom`}),` (`,(0,n.jsx)(t.code,{children:`offset(4)`}),`, `,(0,n.jsx)(t.code,{children:`flip()`}),`, `,(0,n.jsx)(t.code,{children:`shift({ padding: 8 })`}),`), its width bound to the
trigger's, and reopening it scrolls the current selection into view automatically.`]}),`
`,(0,n.jsxs)(t.p,{children:[`The row under the mouse becomes the active row (`,(0,n.jsx)(t.code,{children:`pointermove`}),` on the `,(0,n.jsx)(t.code,{children:`ngListbox`}),`, via `,(0,n.jsx)(t.code,{children:`activateOnHover`}),`), so only one
row is highlighted at a time and the arrow keys carry on from it; a still pointer under a scrolling list changes nothing.`]}),`
`,(0,n.jsxs)(t.p,{children:[(0,n.jsx)(t.strong,{children:`Single vs. multiple`}),` only changes the shape of `,(0,n.jsx)(t.code,{children:`value`}),` and whether the popup closes on pick: single mode
(default) is `,(0,n.jsx)(t.code,{children:`TOption | null`}),` and closes the popup once a choice is made; `,(0,n.jsx)(t.code,{children:`multiple`}),` makes `,(0,n.jsx)(t.code,{children:`value`}),` an array,
keeps the popup open across picks, and shows a check mark via the option template's `,(0,n.jsx)(t.code,{children:`selected`}),` context.`]}),`
`,(0,n.jsx)(t.h2,{id:`recipes`,children:`Recipes`}),`
`,(0,n.jsx)(t.h3,{id:`multiple-selection`,children:`Multiple selection`}),`
`,(0,n.jsx)(c,{id:`select-multiple`,title:`Toggling several options without closing the popup`,children:(0,n.jsx)(u,{value:`angular`,children:(0,n.jsx)(n.Fragment,{children:(0,n.jsx)(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-light":`#24292e`,"--shiki-dark":`#e1e4e8`,"--shiki-light-bg":`#fff`,"--shiki-dark-bg":`#24292e`},tabIndex:`0`,title:`fruits-multi-select.component.ts`,icon:`<svg viewBox="0 0 24 24"><path d="M1.125 0C.502 0 0 .502 0 1.125v21.75C0 23.498.502 24 1.125 24h21.75c.623 0 1.125-.502 1.125-1.125V1.125C24 .502 23.498 0 22.875 0zm17.363 9.75c.612 0 1.154.037 1.627.111a6.38 6.38 0 0 1 1.306.34v2.458a3.95 3.95 0 0 0-.643-.361 5.093 5.093 0 0 0-.717-.26 5.453 5.453 0 0 0-1.426-.2c-.3 0-.573.028-.819.086a2.1 2.1 0 0 0-.623.242c-.17.104-.3.229-.393.374a.888.888 0 0 0-.14.49c0 .196.053.373.156.529.104.156.252.304.443.444s.423.276.696.41c.273.135.582.274.926.416.47.197.892.407 1.266.628.374.222.695.473.963.753.268.279.472.598.614.957.142.359.214.776.214 1.253 0 .657-.125 1.21-.373 1.656a3.033 3.033 0 0 1-1.012 1.085 4.38 4.38 0 0 1-1.487.596c-.566.12-1.163.18-1.79.18a9.916 9.916 0 0 1-1.84-.164 5.544 5.544 0 0 1-1.512-.493v-2.63a5.033 5.033 0 0 0 3.237 1.2c.333 0 .624-.03.872-.09.249-.06.456-.144.623-.25.166-.108.29-.234.373-.38a1.023 1.023 0 0 0-.074-1.089 2.12 2.12 0 0 0-.537-.5 5.597 5.597 0 0 0-.807-.444 27.72 27.72 0 0 0-1.007-.436c-.918-.383-1.602-.852-2.053-1.405-.45-.553-.676-1.222-.676-2.005 0-.614.123-1.141.369-1.582.246-.441.58-.804 1.004-1.089a4.494 4.494 0 0 1 1.47-.629 7.536 7.536 0 0 1 1.77-.201zm-15.113.188h9.563v2.166H9.506v9.646H6.789v-9.646H3.375z" fill="currentColor" /></svg>`,children:(0,n.jsxs)(t.code,{children:[(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`import`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` { Component, signal } `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`from`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:` "@angular/core"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`;`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`import`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` { SelectComponent } `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`from`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:` "@sinequa/galactik"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`;`})]}),`
`,(0,n.jsx)(t.span,{className:`line`}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`@`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:`Component`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`({`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`  selector: `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`"fruits-multi-select"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`,`})]}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`  imports: [SelectComponent],`})}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`  template: `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:"`"})]}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`    <SelectMenu`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`      multiple`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`      [options]="fruits"`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`      [(value)]="selected"`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`      fieldLabel="Fruits"`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`      placeholder="Select fruits…"`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`      hint="Pick one or more — the popup stays open.">`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`      <ng-template #selectOption let-fruit let-selected="selected">`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`        <span class="select-option-body">`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`          <span class="select-option-label">{{ fruit }}</span>`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`        </span>`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`        @if (selected) { <span class="select-option-check">✓</span> }`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`      </ng-template>`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`    </SelectMenu>`})}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:"  `"}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`,`})]}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`})`})}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`export`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:` class`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:` FruitsMultiSelectComponent`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` {`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#E36209`,"--shiki-dark":`#FFAB70`},children:`  fruits`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:` =`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` [`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`"Apple"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`, `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`"Banana"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`, `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`"Cherry"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`, `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`"Date"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`, `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`"Elderberry"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`];`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#E36209`,"--shiki-dark":`#FFAB70`},children:`  selected`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:` =`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:` signal`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`<`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#005CC5`,"--shiki-dark":`#79B8FF`},children:`string`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`[]>([]);`})]}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`}`})})]})})})})}),`
`,(0,n.jsx)(t.h3,{id:`object-options--custom-key-label-and-row`,children:`Object options — custom key, label and row`}),`
`,(0,n.jsxs)(t.p,{children:[(0,n.jsx)(t.code,{children:`key`}),`/`,(0,n.jsx)(t.code,{children:`label`}),` default to identity/`,(0,n.jsx)(t.code,{children:`String(option)`}),`, correct only for primitive options. Any object-shaped
option needs explicit functions — otherwise the trigger prints `,(0,n.jsx)(t.code,{children:`[object Object]`}),` and selection comparisons
break (see `,(0,n.jsx)(t.a,{href:`#pitfalls`,children:`Pitfalls`}),`).`]}),`
`,(0,n.jsx)(c,{id:`select-object-options`,title:`A country picker with a sub-label per row`,children:(0,n.jsx)(u,{value:`angular`,children:(0,n.jsx)(n.Fragment,{children:(0,n.jsx)(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-light":`#24292e`,"--shiki-dark":`#e1e4e8`,"--shiki-light-bg":`#fff`,"--shiki-dark-bg":`#24292e`},tabIndex:`0`,title:`country-select.component.ts`,icon:`<svg viewBox="0 0 24 24"><path d="M1.125 0C.502 0 0 .502 0 1.125v21.75C0 23.498.502 24 1.125 24h21.75c.623 0 1.125-.502 1.125-1.125V1.125C24 .502 23.498 0 22.875 0zm17.363 9.75c.612 0 1.154.037 1.627.111a6.38 6.38 0 0 1 1.306.34v2.458a3.95 3.95 0 0 0-.643-.361 5.093 5.093 0 0 0-.717-.26 5.453 5.453 0 0 0-1.426-.2c-.3 0-.573.028-.819.086a2.1 2.1 0 0 0-.623.242c-.17.104-.3.229-.393.374a.888.888 0 0 0-.14.49c0 .196.053.373.156.529.104.156.252.304.443.444s.423.276.696.41c.273.135.582.274.926.416.47.197.892.407 1.266.628.374.222.695.473.963.753.268.279.472.598.614.957.142.359.214.776.214 1.253 0 .657-.125 1.21-.373 1.656a3.033 3.033 0 0 1-1.012 1.085 4.38 4.38 0 0 1-1.487.596c-.566.12-1.163.18-1.79.18a9.916 9.916 0 0 1-1.84-.164 5.544 5.544 0 0 1-1.512-.493v-2.63a5.033 5.033 0 0 0 3.237 1.2c.333 0 .624-.03.872-.09.249-.06.456-.144.623-.25.166-.108.29-.234.373-.38a1.023 1.023 0 0 0-.074-1.089 2.12 2.12 0 0 0-.537-.5 5.597 5.597 0 0 0-.807-.444 27.72 27.72 0 0 0-1.007-.436c-.918-.383-1.602-.852-2.053-1.405-.45-.553-.676-1.222-.676-2.005 0-.614.123-1.141.369-1.582.246-.441.58-.804 1.004-1.089a4.494 4.494 0 0 1 1.47-.629 7.536 7.536 0 0 1 1.77-.201zm-15.113.188h9.563v2.166H9.506v9.646H6.789v-9.646H3.375z" fill="currentColor" /></svg>`,children:(0,n.jsxs)(t.code,{children:[(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`import`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` { Component, signal } `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`from`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:` "@angular/core"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`;`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`import`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` { SelectComponent } `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`from`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:` "@sinequa/galactik"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`;`})]}),`
`,(0,n.jsx)(t.span,{className:`line`}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`interface`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:` Country`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` {`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#E36209`,"--shiki-dark":`#FFAB70`},children:`  id`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`:`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#005CC5`,"--shiki-dark":`#79B8FF`},children:` string`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`;`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#E36209`,"--shiki-dark":`#FFAB70`},children:`  label`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`:`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#005CC5`,"--shiki-dark":`#79B8FF`},children:` string`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`;`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#E36209`,"--shiki-dark":`#FFAB70`},children:`  capital`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`:`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#005CC5`,"--shiki-dark":`#79B8FF`},children:` string`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`;`})]}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`}`})}),`
`,(0,n.jsx)(t.span,{className:`line`}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`const`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#005CC5`,"--shiki-dark":`#79B8FF`},children:` COUNTRIES`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`:`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:` Country`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`[] `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`=`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` [`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`  { id: `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`"fr"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`, label: `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`"France"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`, capital: `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`"Paris"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` },`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`  { id: `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`"de"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`, label: `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`"Germany"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`, capital: `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`"Berlin"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` },`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`  { id: `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`"es"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`, label: `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`"Spain"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`, capital: `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`"Madrid"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` },`})]}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`];`})}),`
`,(0,n.jsx)(t.span,{className:`line`}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`@`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:`Component`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`({`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`  selector: `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`"country-select"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`,`})]}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`  imports: [SelectComponent],`})}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`  template: `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:"`"})]}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`    <SelectMenu`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`      [options]="countries"`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`      [(value)]="selected"`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`      [key]="keyOf"`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`      [label]="labelOf"`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`      fieldLabel="Country"`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`      placeholder="Select a country…">`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`      <ng-template #selectOption let-country let-selected="selected">`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`        <span class="select-option-body">`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`          <span class="select-option-label">{{ country.label }}</span>`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`          <span class="select-option-sublabel">{{ country.capital }}</span>`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`        </span>`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`        @if (selected) { <span class="select-option-check">✓</span> }`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`      </ng-template>`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`    </SelectMenu>`})}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:"  `"}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`,`})]}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`})`})}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`export`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:` class`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:` CountrySelectComponent`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` {`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#E36209`,"--shiki-dark":`#FFAB70`},children:`  countries`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:` =`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#005CC5`,"--shiki-dark":`#79B8FF`},children:` COUNTRIES`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`;`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#E36209`,"--shiki-dark":`#FFAB70`},children:`  selected`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:` =`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:` signal`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`<`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:`Country`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:` |`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#005CC5`,"--shiki-dark":`#79B8FF`},children:` null`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`>(`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#005CC5`,"--shiki-dark":`#79B8FF`},children:`null`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`);`})]}),`
`,(0,n.jsx)(t.span,{className:`line`}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`  protected`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:` readonly`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:` keyOf`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:` =`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` (`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#E36209`,"--shiki-dark":`#FFAB70`},children:`c`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`:`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:` Country`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`) `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`=>`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` c.id;`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`  protected`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:` readonly`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:` labelOf`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:` =`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` (`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#E36209`,"--shiki-dark":`#FFAB70`},children:`c`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`:`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:` Country`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`) `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`=>`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` c.label;`})]}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`}`})})]})})})})}),`
`,(0,n.jsx)(t.h3,{id:`a-fully-custom-trigger`,children:`A fully custom trigger`}),`
`,(0,n.jsxs)(t.p,{children:[`Project a `,(0,n.jsx)(t.code,{children:`[selectTrigger]`}),` element to replace the default trigger entirely — useful for a compact, chrome-less
trigger such as a sort selector. `,(0,n.jsx)(t.code,{children:`placeholder`}),` and `,(0,n.jsx)(t.code,{children:`#selectValue`}),` no longer apply once a custom trigger is
projected; render the current value yourself.`]}),`
`,(0,n.jsx)(c,{id:`select-custom-trigger`,title:`A chevron-only sort trigger`,children:(0,n.jsx)(u,{value:`angular`,children:(0,n.jsx)(n.Fragment,{children:(0,n.jsx)(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-light":`#24292e`,"--shiki-dark":`#e1e4e8`,"--shiki-light-bg":`#fff`,"--shiki-dark-bg":`#24292e`},tabIndex:`0`,title:`sort-select.component.ts`,icon:`<svg viewBox="0 0 24 24"><path d="M1.125 0C.502 0 0 .502 0 1.125v21.75C0 23.498.502 24 1.125 24h21.75c.623 0 1.125-.502 1.125-1.125V1.125C24 .502 23.498 0 22.875 0zm17.363 9.75c.612 0 1.154.037 1.627.111a6.38 6.38 0 0 1 1.306.34v2.458a3.95 3.95 0 0 0-.643-.361 5.093 5.093 0 0 0-.717-.26 5.453 5.453 0 0 0-1.426-.2c-.3 0-.573.028-.819.086a2.1 2.1 0 0 0-.623.242c-.17.104-.3.229-.393.374a.888.888 0 0 0-.14.49c0 .196.053.373.156.529.104.156.252.304.443.444s.423.276.696.41c.273.135.582.274.926.416.47.197.892.407 1.266.628.374.222.695.473.963.753.268.279.472.598.614.957.142.359.214.776.214 1.253 0 .657-.125 1.21-.373 1.656a3.033 3.033 0 0 1-1.012 1.085 4.38 4.38 0 0 1-1.487.596c-.566.12-1.163.18-1.79.18a9.916 9.916 0 0 1-1.84-.164 5.544 5.544 0 0 1-1.512-.493v-2.63a5.033 5.033 0 0 0 3.237 1.2c.333 0 .624-.03.872-.09.249-.06.456-.144.623-.25.166-.108.29-.234.373-.38a1.023 1.023 0 0 0-.074-1.089 2.12 2.12 0 0 0-.537-.5 5.597 5.597 0 0 0-.807-.444 27.72 27.72 0 0 0-1.007-.436c-.918-.383-1.602-.852-2.053-1.405-.45-.553-.676-1.222-.676-2.005 0-.614.123-1.141.369-1.582.246-.441.58-.804 1.004-1.089a4.494 4.494 0 0 1 1.47-.629 7.536 7.536 0 0 1 1.77-.201zm-15.113.188h9.563v2.166H9.506v9.646H6.789v-9.646H3.375z" fill="currentColor" /></svg>`,children:(0,n.jsxs)(t.code,{children:[(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`import`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` { Component, signal } `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`from`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:` "@angular/core"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`;`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`import`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` { SelectComponent, SelectTriggerDirective } `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`from`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:` "@sinequa/galactik"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`;`})]}),`
`,(0,n.jsx)(t.span,{className:`line`}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`interface`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:` SortOption`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` {`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#E36209`,"--shiki-dark":`#FFAB70`},children:`  id`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`:`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#005CC5`,"--shiki-dark":`#79B8FF`},children:` string`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`;`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#E36209`,"--shiki-dark":`#FFAB70`},children:`  label`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`:`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#005CC5`,"--shiki-dark":`#79B8FF`},children:` string`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`;`})]}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`}`})}),`
`,(0,n.jsx)(t.span,{className:`line`}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`const`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#005CC5`,"--shiki-dark":`#79B8FF`},children:` SORT_OPTIONS`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`:`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:` SortOption`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`[] `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`=`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` [`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`  { id: `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`"relevance"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`, label: `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`"Relevance"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` },`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`  { id: `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`"date-desc"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`, label: `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`"Newest first"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` },`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`  { id: `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`"date-asc"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`, label: `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`"Oldest first"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` },`})]}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`];`})}),`
`,(0,n.jsx)(t.span,{className:`line`}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`@`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:`Component`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`({`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`  selector: `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`"sort-select"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`,`})]}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`  imports: [SelectComponent, SelectTriggerDirective],`})}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`  template: `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:"`"})]}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`    <SelectMenu aria-label="Sort results" [options]="sortOptions" [(value)]="sort" [key]="keyOf" [label]="labelOf">`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`      <button selectTrigger type="button" class="select-trigger">`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`        Sort: {{ labelOf(sort()) }}`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`      </button>`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`      <ng-template #selectOption let-o let-selected="selected">`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`        <span class="select-option-label">{{ o.label }}</span>`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`        @if (selected) { <span class="select-option-check">✓</span> }`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`      </ng-template>`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`    </SelectMenu>`})}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:"  `"}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`,`})]}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`})`})}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`export`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:` class`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:` SortSelectComponent`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` {`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#E36209`,"--shiki-dark":`#FFAB70`},children:`  sortOptions`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:` =`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#005CC5`,"--shiki-dark":`#79B8FF`},children:` SORT_OPTIONS`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`;`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#E36209`,"--shiki-dark":`#FFAB70`},children:`  sort`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:` =`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:` signal`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`<`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:`SortOption`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`>(`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#005CC5`,"--shiki-dark":`#79B8FF`},children:`SORT_OPTIONS`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`[`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#005CC5`,"--shiki-dark":`#79B8FF`},children:`0`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`]);`})]}),`
`,(0,n.jsx)(t.span,{className:`line`}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`  protected`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:` readonly`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:` keyOf`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:` =`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` (`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#E36209`,"--shiki-dark":`#FFAB70`},children:`o`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`:`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:` SortOption`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`) `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`=>`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` o.id;`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`  protected`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:` readonly`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:` labelOf`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:` =`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` (`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#E36209`,"--shiki-dark":`#FFAB70`},children:`o`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`:`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:` SortOption`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`) `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`=>`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` o.label;`})]}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`}`})})]})})})})}),`
`,(0,n.jsx)(t.h2,{id:`options`,children:`Options`}),`
`,(0,n.jsx)(f,{type:{options:{type:`readonly TOption[]`,default:`[]`,description:`Available options.`},value:{type:`TValue`,default:`null`,description:`Selected value — two-way ([(value)]). Single (default): TOption | null. Multiple: value becomes TOption[]. Empty state is always null, never undefined.`},multiple:{type:`boolean`,default:`false`,description:`Enables multi-selection; value becomes an array and the popup stays open across picks.`},selectionMode:{type:`"explicit" | "follow"`,default:`"explicit"`,description:`explicit: arrow keys only highlight, Enter/click commits. follow: selection follows keyboard navigation.`},variant:{type:`"default" | "tertiary"`,default:`"default"`,description:`default: a bordered form field. tertiary: no box at rest, tinted on hover, like the tertiary Button — for a picker beside its label in a row of settings.`},size:{type:`"lg" | "md" | "sm"`,default:`"md"`,description:`Trigger height 44 / 36 / 24px, one ladder for text, label and gaps.`},placement:{type:`Placement (@floating-ui/dom)`,default:`"bottom-start"`,description:`Popup placement relative to the trigger.`},key:{type:`(option: TOption) => unknown`,default:`(option) => option`,description:`Comparable identity of an option. Required for object options.`},label:{type:`(option: TOption) => string`,default:`(option) => String(option)`,description:`Text label for typeahead and the default templates.`},fieldLabel:{type:`string`,description:`Visible label above the trigger. It also names the default trigger and the popup's list: the trigger reads “<fieldLabel>, <value>”.`},"aria-label":{type:`string`,description:`Accessible name when there is no visible fieldLabel (a compact sort selector, say). Bound as aria-label="…" or [aria-label]="expr" — translate it. With a custom [selectTrigger] it names the popup's list only: the trigger's own name stays yours.`},disabled:{type:`boolean`,default:`false`,description:`Disables the default trigger. Ignored with a custom [selectTrigger].`},noOptionsText:{type:`string`,default:`"No options"`,description:`Text shown in place of the list when options is empty.`}}}),`
`,(0,n.jsx)(t.h2,{id:`pitfalls`,children:`Pitfalls`}),`
`,(0,n.jsxs)(i,{children:[(0,n.jsxs)(r,{title:`A select with no label is announced as its value alone`,children:[(0,n.jsxs)(t.p,{children:[`With neither `,(0,n.jsx)(t.code,{children:`fieldLabel`}),` nor `,(0,n.jsx)(t.code,{children:`aria-label`}),`, the default trigger has no accessible name beyond its own text — a
screen reader says “Apple”, with no hint of what is being chosen. Give every select one of the two. The default
trigger is then named `,(0,n.jsx)(t.code,{children:`aria-labelledby`}),` the label first and itself second (“Fruit, Apple”), so the current value
stays part of the announcement; a native `,(0,n.jsx)(t.code,{children:`<label for>`}),` would not do that, since it replaces a button's content in
the name. The popup's list carries the same name.`]}),(0,n.jsxs)(t.p,{children:[`A rich label that `,(0,n.jsx)(t.code,{children:`fieldLabel`}),` cannot express goes in a projected `,(0,n.jsx)(t.code,{children:`.select-label`}),` element, with
`,(0,n.jsx)(t.code,{children:`SelectLabelDirective`}),` in the `,(0,n.jsx)(t.code,{children:`imports`}),` of the declaring component: the directive gives the element an id and the
select names the trigger and the list from it (the projected label wins over `,(0,n.jsx)(t.code,{children:`fieldLabel`}),`). Without the directive
the element is painted but is not part of the accessible name.`]}),(0,n.jsxs)(t.p,{children:[`A projected `,(0,n.jsx)(t.code,{children:`[selectTrigger]`}),` gets no automatic name: put an `,(0,n.jsx)(t.code,{children:`aria-label`}),` or `,(0,n.jsx)(t.code,{children:`aria-labelledby`}),` on it (for the same
“Fruit, Apple” reading, `,(0,n.jsx)(t.code,{children:`aria-labelledby`}),` the label first and the trigger itself second). The popup's list, on the
other hand, is named from the select: give the `,(0,n.jsx)(t.code,{children:`SelectMenu`}),` a `,(0,n.jsx)(t.code,{children:`fieldLabel`}),`, a projected `,(0,n.jsx)(t.code,{children:`.select-label`}),` or an
`,(0,n.jsx)(t.code,{children:`aria-label`}),`, or the list is announced as a bare list.`]})]}),(0,n.jsx)(r,{title:`A signal-forms field reports NG01902 (orphan field) after clearing a select`,children:(0,n.jsxs)(t.p,{children:[`The empty state of `,(0,n.jsx)(t.code,{children:`value`}),` must be `,(0,n.jsx)(t.code,{children:`null`}),`, never `,(0,n.jsx)(t.code,{children:`undefined`}),` — setting it to `,(0,n.jsx)(t.code,{children:`undefined`}),` removes the property
from the field entirely, which Signal Forms reports as an orphan field (`,(0,n.jsx)(t.code,{children:`NG01902`}),`) rather than a valid empty
value. Type the field as `,(0,n.jsx)(t.code,{children:`string | null`}),` (or your option type `,(0,n.jsx)(t.code,{children:`| null`}),`), initial `,(0,n.jsx)(t.code,{children:`null`}),`, and never write
`,(0,n.jsx)(t.code,{children:`undefined`}),` to it yourself.`]})}),(0,n.jsx)(r,{title:`The trigger prints [object Object], or the wrong option shows as selected`,children:(0,n.jsxs)(t.p,{children:[(0,n.jsx)(t.code,{children:`key`}),`/`,(0,n.jsx)(t.code,{children:`label`}),` default to identity/`,(0,n.jsx)(t.code,{children:`String(option)`}),`, which only makes sense for primitive options (strings,
numbers). Any object-shaped option needs explicit `,(0,n.jsx)(t.code,{children:`[key]`}),` and `,(0,n.jsx)(t.code,{children:`[label]`}),` functions — see `,(0,n.jsx)(t.a,{href:`#object-options--custom-key-label-and-row`,children:`Object
options`}),` above.`]})}),(0,n.jsx)(r,{title:`Changing the size or projecting a custom option doesn't move the chevron/placeholder`,children:(0,n.jsxs)(t.p,{children:[(0,n.jsx)(t.code,{children:`placeholder`}),`, `,(0,n.jsx)(t.code,{children:`size`}),` and the built-in chevron only apply to the `,(0,n.jsx)(t.strong,{children:`default`}),` trigger. Once you project a
`,(0,n.jsx)(t.code,{children:`[selectTrigger]`}),`, you own the whole trigger element — size it, disable it and render its value yourself; none
of the default-trigger inputs apply anymore.`]})})]}),`
`,(0,n.jsx)(t.h2,{id:`whats-next`,children:`What's next`}),`
`,(0,n.jsxs)(s,{children:[(0,n.jsx)(o,{title:`Autocomplete`,href:`/galactik/form/autocomplete`,children:(0,n.jsx)(t.p,{children:`The async, backend-searched sibling of Select — same look, always multi-selection, always tag-based.`})}),(0,n.jsx)(o,{title:`Getting started`,href:`/galactik/start`,children:(0,n.jsx)(t.p,{children:`Install galactik and set up its design tokens.`})})]})]})}function c(e={}){let{wrapper:t}=e.components||{};return t?(0,n.jsx)(t,{...e,children:(0,n.jsx)(s,{...e})}):s(e)}function l(e,t){throw Error(`Expected `+(t?`component`:`object`)+" `"+e+"` to be defined: you likely forgot to import, pass, or provide it.")}export{i as _markdown,c as default,r as frontmatter,a as structuredData,o as toc};