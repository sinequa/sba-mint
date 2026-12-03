import{r as e}from"./rolldown-runtime-XKyaHtl9.js";import{t}from"./jsx-runtime-LKYXHABd.js";var n=e(t()),r={title:`Button`,description:`Restyle native <button> elements as a Galactik button — six variants, four sizes, icon-only mode — with no wrapper component and no change to native button behavior.`,icon:`SquareMousePointer`},i=`

\`Button\` is a directive on the native \`button\` selector, not a wrapped component: importing it into a
component's \`imports\` restyles every \`<button>\` that component's own template renders directly, while leaving
\`type\`, \`disabled\`, form association and keyboard behavior exactly as the platform provides them.

## Minimal example [#minimal-example]

<CodeSample id="button-basic" title="A primary button">
  <Lang value="angular">
    \`\`\`ts title="sample.component.ts"
    import { Component } from "@angular/core";
    import { ButtonComponent } from "@sinequa/galactik";

    @Component({
      selector: "sample-component",
      imports: [ButtonComponent],
      template: \`<button variant="primary" (click)="onSave()">Save</button>\`,
    })
    export class SampleComponent {
      onSave() {
        /* ... */
      }
    }
    \`\`\`
  </Lang>
</CodeSample>

## How it works [#how-it-works]

<Mermaid
  svg="<svg xmlns=&#x22;http://www.w3.org/2000/svg&#x22; viewBox=&#x22;0 0 556.495 338.40000000000003&#x22; width=&#x22;556.495&#x22; height=&#x22;338.40000000000003&#x22; style=&#x22;--bg:var(--color-fd-card);--fg:var(--color-fd-foreground);--line:var(--color-fd-muted-foreground);--accent:var(--color-fd-primary);--muted:var(--color-fd-muted-foreground);--surface:var(--color-fd-secondary);--border:color-mix(in oklab, var(--color-fd-muted-foreground) 70%, var(--color-fd-border))&#x22;>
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
<polyline class=&#x22;edge&#x22; data-from=&#x22;Host&#x22; data-to=&#x22;Directive&#x22; data-style=&#x22;solid&#x22; data-arrow-start=&#x22;false&#x22; data-arrow-end=&#x22;true&#x22; data-label=&#x22;variant / scheme / size / iconOnly / class&#x22; points=&#x22;210.9550833333333,44.900000000000006 210.9550833333333,80.9 138.27249999999998,80.9 138.27249999999998,149.2&#x22; fill=&#x22;none&#x22; stroke=&#x22;var(--_line)&#x22; stroke-width=&#x22;1&#x22; marker-end=&#x22;url(#arrowhead)&#x22; />
<polyline class=&#x22;edge&#x22; data-from=&#x22;Directive&#x22; data-to=&#x22;Native&#x22; data-style=&#x22;solid&#x22; data-arrow-start=&#x22;false&#x22; data-arrow-end=&#x22;true&#x22; data-label=&#x22;computed variants()&#x22; points=&#x22;138.27249999999998,186.10000000000002 138.27249999999998,278.40000000000003 297.32224999999994,278.40000000000003 297.32224999999994,290.40000000000003&#x22; fill=&#x22;none&#x22; stroke=&#x22;var(--_line)&#x22; stroke-width=&#x22;1&#x22; marker-end=&#x22;url(#arrowhead)&#x22; />
<polyline class=&#x22;edge&#x22; data-from=&#x22;User&#x22; data-to=&#x22;Native&#x22; data-style=&#x22;solid&#x22; data-arrow-start=&#x22;false&#x22; data-arrow-end=&#x22;true&#x22; data-label=&#x22;click, Space, Enter&#x22; points=&#x22;456.714,186.10000000000002 456.714,278.40000000000003 392.76775,278.40000000000003 392.76775,290.40000000000003&#x22; fill=&#x22;none&#x22; stroke=&#x22;var(--_line)&#x22; stroke-width=&#x22;1&#x22; marker-end=&#x22;url(#arrowhead)&#x22; />
<polyline class=&#x22;edge&#x22; data-from=&#x22;Native&#x22; data-to=&#x22;Host&#x22; data-style=&#x22;solid&#x22; data-arrow-start=&#x22;false&#x22; data-arrow-end=&#x22;true&#x22; data-label=&#x22;native (click) event&#x22; points=&#x22;345.04499999999996,290.40000000000003 345.04499999999996,149.2 272.3624166666666,149.2 272.3624166666666,44.900000000000006&#x22; fill=&#x22;none&#x22; stroke=&#x22;var(--_line)&#x22; stroke-width=&#x22;1&#x22; marker-end=&#x22;url(#arrowhead)&#x22; />
<g class=&#x22;edge-label&#x22; data-from=&#x22;Host&#x22; data-to=&#x22;Directive&#x22; data-label=&#x22;variant / scheme / size / iconOnly / class&#x22;>
  <rect x=&#x22;37.272499999999965&#x22; y=&#x22;87.9&#x22; width=&#x22;201.79&#x22; height=&#x22;30.3&#x22; rx=&#x22;2&#x22; ry=&#x22;2&#x22; fill=&#x22;var(--bg)&#x22; stroke=&#x22;var(--_inner-stroke)&#x22; stroke-width=&#x22;1&#x22; />
  <text x=&#x22;138.16749999999996&#x22; y=&#x22;103.05000000000001&#x22; text-anchor=&#x22;middle&#x22; font-size=&#x22;11&#x22; font-weight=&#x22;400&#x22; fill=&#x22;var(--_text-sec)&#x22; dy=&#x22;3.8499999999999996&#x22;>variant / scheme / size / iconOnly / class</text>
</g>
<g class=&#x22;edge-label&#x22; data-from=&#x22;Directive&#x22; data-to=&#x22;Native&#x22; data-label=&#x22;computed variants()&#x22;>
  <rect x=&#x22;83.27249999999998&#x22; y=&#x22;241.1&#x22; width=&#x22;109.72000000000003&#x22; height=&#x22;30.3&#x22; rx=&#x22;2&#x22; ry=&#x22;2&#x22; fill=&#x22;var(--bg)&#x22; stroke=&#x22;var(--_inner-stroke)&#x22; stroke-width=&#x22;1&#x22; />
  <text x=&#x22;138.1325&#x22; y=&#x22;256.25&#x22; text-anchor=&#x22;middle&#x22; font-size=&#x22;11&#x22; font-weight=&#x22;400&#x22; fill=&#x22;var(--_text-sec)&#x22; dy=&#x22;3.8499999999999996&#x22;>computed variants()</text>
</g>
<g class=&#x22;edge-label&#x22; data-from=&#x22;User&#x22; data-to=&#x22;Native&#x22; data-label=&#x22;click, Space, Enter&#x22;>
  <rect x=&#x22;403.714&#x22; y=&#x22;217.10000000000002&#x22; width=&#x22;105.56200000000001&#x22; height=&#x22;30.3&#x22; rx=&#x22;2&#x22; ry=&#x22;2&#x22; fill=&#x22;var(--bg)&#x22; stroke=&#x22;var(--_inner-stroke)&#x22; stroke-width=&#x22;1&#x22; />
  <text x=&#x22;456.495&#x22; y=&#x22;232.25000000000003&#x22; text-anchor=&#x22;middle&#x22; font-size=&#x22;11&#x22; font-weight=&#x22;400&#x22; fill=&#x22;var(--_text-sec)&#x22; dy=&#x22;3.8499999999999996&#x22;>click, Space, Enter</text>
</g>
<g class=&#x22;edge-label&#x22; data-from=&#x22;Native&#x22; data-to=&#x22;Host&#x22; data-label=&#x22;native (click) event&#x22;>
  <rect x=&#x22;292.54499999999996&#x22; y=&#x22;217.10000000000002&#x22; width=&#x22;104.37400000000002&#x22; height=&#x22;30.3&#x22; rx=&#x22;2&#x22; ry=&#x22;2&#x22; fill=&#x22;var(--bg)&#x22; stroke=&#x22;var(--_inner-stroke)&#x22; stroke-width=&#x22;1&#x22; />
  <text x=&#x22;344.73199999999997&#x22; y=&#x22;232.25000000000003&#x22; text-anchor=&#x22;middle&#x22; font-size=&#x22;11&#x22; font-weight=&#x22;400&#x22; fill=&#x22;var(--_text-sec)&#x22; dy=&#x22;3.8499999999999996&#x22;>native (click) event</text>
</g>
<g class=&#x22;node&#x22; data-id=&#x22;Host&#x22; data-label=&#x22;Host component template&#x22; data-shape=&#x22;rectangle&#x22;>
  <rect x=&#x22;149.54774999999998&#x22; y=&#x22;8&#x22; width=&#x22;184.22199999999998&#x22; height=&#x22;36.900000000000006&#x22; rx=&#x22;0&#x22; ry=&#x22;0&#x22; fill=&#x22;var(--_node-fill)&#x22; stroke=&#x22;var(--_node-stroke)&#x22; stroke-width=&#x22;0.75&#x22; />
  <text x=&#x22;241.65874999999997&#x22; y=&#x22;26.450000000000003&#x22; text-anchor=&#x22;middle&#x22; font-size=&#x22;13&#x22; font-weight=&#x22;500&#x22; fill=&#x22;var(--_text)&#x22; dy=&#x22;4.55&#x22;>Host component template</text>
</g>
<g class=&#x22;node&#x22; data-id=&#x22;Directive&#x22; data-label=&#x22;ButtonComponent (directive on button)&#x22; data-shape=&#x22;rectangle&#x22;>
  <rect x=&#x22;8&#x22; y=&#x22;149.2&#x22; width=&#x22;260.54499999999996&#x22; height=&#x22;36.900000000000006&#x22; rx=&#x22;0&#x22; ry=&#x22;0&#x22; fill=&#x22;var(--_node-fill)&#x22; stroke=&#x22;var(--_node-stroke)&#x22; stroke-width=&#x22;0.75&#x22; />
  <text x=&#x22;138.27249999999998&#x22; y=&#x22;167.64999999999998&#x22; text-anchor=&#x22;middle&#x22; font-size=&#x22;13&#x22; font-weight=&#x22;500&#x22; fill=&#x22;var(--_text)&#x22; dy=&#x22;4.55&#x22;>ButtonComponent (directive on button)</text>
</g>
<g class=&#x22;node&#x22; data-id=&#x22;Native&#x22; data-label=&#x22;Native button host element&#x22; data-shape=&#x22;subroutine&#x22;>
  <rect x=&#x22;249.59949999999998&#x22; y=&#x22;290.40000000000003&#x22; width=&#x22;190.89099999999996&#x22; height=&#x22;36.900000000000006&#x22; rx=&#x22;0&#x22; ry=&#x22;0&#x22; fill=&#x22;var(--_node-fill)&#x22; stroke=&#x22;var(--_node-stroke)&#x22; stroke-width=&#x22;0.75&#x22; />
  <line x1=&#x22;257.5995&#x22; y1=&#x22;290.40000000000003&#x22; x2=&#x22;257.5995&#x22; y2=&#x22;327.30000000000007&#x22; stroke=&#x22;var(--_node-stroke)&#x22; stroke-width=&#x22;0.75&#x22; />
  <line x1=&#x22;432.49049999999994&#x22; y1=&#x22;290.40000000000003&#x22; x2=&#x22;432.49049999999994&#x22; y2=&#x22;327.30000000000007&#x22; stroke=&#x22;var(--_node-stroke)&#x22; stroke-width=&#x22;0.75&#x22; />
  <text x=&#x22;345.04499999999996&#x22; y=&#x22;308.85&#x22; text-anchor=&#x22;middle&#x22; font-size=&#x22;13&#x22; font-weight=&#x22;500&#x22; fill=&#x22;var(--_text)&#x22; dy=&#x22;4.55&#x22;>Native button host element</text>
</g>
<g class=&#x22;node&#x22; data-id=&#x22;User&#x22; data-label=&#x22;User&#x22; data-shape=&#x22;rectangle&#x22;>
  <rect x=&#x22;420.919&#x22; y=&#x22;149.2&#x22; width=&#x22;71.59&#x22; height=&#x22;36.900000000000006&#x22; rx=&#x22;0&#x22; ry=&#x22;0&#x22; fill=&#x22;var(--_node-fill)&#x22; stroke=&#x22;var(--_node-stroke)&#x22; stroke-width=&#x22;0.75&#x22; />
  <text x=&#x22;456.714&#x22; y=&#x22;167.64999999999998&#x22; text-anchor=&#x22;middle&#x22; font-size=&#x22;13&#x22; font-weight=&#x22;500&#x22; fill=&#x22;var(--_text)&#x22; dy=&#x22;4.55&#x22;>User</text>
</g>
</svg>"
  chart="flowchart TD
    Host[&#x22;Host component template&#x22;] -- &#x22;variant / scheme / size / iconOnly / class&#x22; --> Directive[&#x22;ButtonComponent (directive on button)&#x22;]
    Directive -- &#x22;computed variants()&#x22; --> Native[[&#x22;Native button host element&#x22;]]
    User -- &#x22;click, Space, Enter&#x22; --> Native
    Native -- &#x22;native (click) event&#x22; --> Host"
/>

Because there is no dedicated tag, \`ButtonComponent\` only activates on \`<button>\` elements the *importing*
component's own template renders — a nested child component must import it itself too, exactly like any other
Angular directive.

## Recipes [#recipes]

### Variants, sizes and icon-only [#variants-sizes-and-icon-only]

<CodeSample id="button-variants" title="Every variant, size and an icon-only pair">
  <Lang value="angular">
    \`\`\`ts title="button-gallery.component.ts"
    import { Component } from "@angular/core";
    import { ButtonComponent, PlusIcon, XMarkIcon } from "@sinequa/galactik";

    @Component({
      selector: "button-gallery",
      imports: [ButtonComponent, PlusIcon, XMarkIcon],
      template: \`
        <div class="flex flex-wrap items-center gap-3">
          <button variant="primary">Primary</button>
          <button variant="secondary">Secondary</button>
          <button variant="tertiary">Tertiary</button>
          <button variant="accent">Accent</button>
          <button variant="light-accent">Light accent</button>
          <button variant="link">Link</button>
          <button variant="none" class="underline">None (unstyled)</button>
        </div>

        <div class="flex flex-wrap items-end gap-3">
          <button variant="primary" size="xs">Extra small</button>
          <button variant="primary" size="sm">Small</button>
          <button variant="primary" size="md">Medium</button>
          <button variant="primary" size="lg">Large</button>
        </div>

        <div class="flex flex-wrap items-end gap-3">
          <!-- A real variant + [iconOnly]="true" — variant="none" would strip size/iconOnly too, see Pitfalls. -->
          <button variant="tertiary" [iconOnly]="true" size="md" aria-label="Add item">
            <PlusIcon />
          </button>
          <button variant="secondary" [iconOnly]="true" size="lg" aria-label="Delete item">
            <XMarkIcon />
          </button>
        </div>
      \`,
    })
    export class ButtonGalleryComponent {}
    \`\`\`
  </Lang>
</CodeSample>

### Colour schemes [#colour-schemes]

\`scheme\` takes the same twelve names as [\`Badge\`](/galactik/display/badge), [\`Tag\`](/galactik/display/tag) and
[\`Bullet\`](/galactik/display/bullet) and colours the \`primary\` (filled, same colours as \`Tag\`), \`secondary\` (outline) and \`tertiary\`
(text-only) variants. Hover and pressed states are derived from the scheme colour.

<CodeSample id="button-schemes" title="A scheme across the three variants">
  <Lang value="angular">
    \`\`\`ts title="button-schemes.component.ts"
    import { Component } from "@angular/core";
    import { ButtonComponent } from "@sinequa/galactik";

    @Component({
      selector: "button-schemes",
      imports: [ButtonComponent],
      template: \`
        <div class="flex flex-wrap items-center gap-3">
          <button variant="primary" scheme="success">Approve</button>
          <button variant="secondary" scheme="error">Reject</button>
          <button variant="tertiary" scheme="info">Details</button>
        </div>
      \`,
    })
    export class ButtonSchemesComponent {}
    \`\`\`
  </Lang>
</CodeSample>

### Long labels [#long-labels]

A button keeps one line and a fixed height, so a long translated label (German, Japanese) overflows a narrow container.
Add \`wrap\` so the label flows onto several lines and is never cut — this also holds under browser text zoom.

<CodeSample id="button-wrap" title="A long label that wraps">
  <Lang value="angular">
    \`\`\`ts title="button-wrap.component.ts"
    import { Component } from "@angular/core";
    import { ButtonComponent } from "@sinequa/galactik";

    @Component({
      selector: "button-wrap",
      imports: [ButtonComponent],
      template: \`
        <div class="w-56">
          <button variant="secondary" size="sm" wrap>Als Schnellfilter speichern</button>
        </div>
      \`,
    })
    export class ButtonWrapComponent {}
    \`\`\`
  </Lang>
</CodeSample>

## Options [#options]

<TypeTable
  type="{
  variant: {
    type: '&#x22;primary&#x22; | &#x22;secondary&#x22; | &#x22;tertiary&#x22; | &#x22;accent&#x22; | &#x22;light-accent&#x22; | &#x22;link&#x22; | &#x22;none&#x22;',
    default: '&#x22;primary&#x22;',
    description: '&#x22;link&#x22; is a button that looks like a \`Link\` (no box, same colours and states), for an action inside a sentence; it ignores \`scheme\`. &#x22;none&#x22; returns only class(), bypassing size/scheme/iconOnly entirely — see Pitfalls.',
  },
  scheme: {
    type: '&#x22;default&#x22; | &#x22;neutral&#x22; | &#x22;sage&#x22; | &#x22;almond&#x22; | &#x22;pink&#x22; | &#x22;grey&#x22; | &#x22;success&#x22; | &#x22;warning&#x22; | &#x22;info&#x22; | &#x22;error&#x22; | &#x22;cyan&#x22; | &#x22;yellow&#x22; | &#x22;cherry&#x22; | &#x22;indigo&#x22;',
    default: '&#x22;default&#x22;',
    description: &#x22;Colours primary, secondary and tertiary (same names as Badge, Tag and Bullet). \\&#x22;default\\&#x22; = sage; \\&#x22;neutral\\&#x22; only affects tertiary; no effect on accent, light-accent, link or none.&#x22;,
  },
  size: {
    type: '&#x22;xs&#x22; | &#x22;sm&#x22; | &#x22;md&#x22; | &#x22;lg&#x22;',
    default: '&#x22;md&#x22;',
    description: '&#x22;xsmall&#x22;/&#x22;small&#x22;/&#x22;medium&#x22;/&#x22;large&#x22; accepted as byte-identical aliases.',
  },
  iconOnly: {
    type: &#x22;boolean&#x22;,
    default: &#x22;false&#x22;,
    description: &#x22;Renders a square button matching size, no horizontal padding. Pair with an explicit aria-label.&#x22;,
  },
  wrap: {
    type: &#x22;boolean&#x22;,
    default: &#x22;false&#x22;,
    description: &#x22;Lets the label wrap onto several lines instead of overflowing; the height of size becomes a minimum height. Use it for translated or user-provided labels.&#x22;,
  },
  class: { type: &#x22;string | undefined&#x22;, description: &#x22;Merged (via cn()) into the computed variant classes.&#x22; },
}"
/>

This component has no outputs of its own — use the native \`(click)\` and other native button/keyboard events
directly.

## Pitfalls [#pitfalls]

<Accordions>
  <Accordion title="An icon-only button rendered with variant=&#x22;none&#x22; ignores size and iconOnly">
    \`variant="none"\` short-circuits the whole variant computation and returns \`class()\` alone — \`size\`, \`iconOnly\`
    and \`scheme\` are silently ignored whenever \`variant\` is \`"none"\`. For an icon-only button, keep a real variant
    (commonly \`"tertiary"\`) together with \`[iconOnly]="true"\`; never rely on \`variant="none"\` to get a bare icon
    button.
  </Accordion>

  <Accordion title="Icons don't scale automatically with the button's size">
    The icon-slot compound variants (\`.btn-icon-left\`/\`.btn-icon-right\`/\`.btn-icon-solo\`) only apply to an icon
    element that already carries one of those marker classes — and the constants that name them
    (\`BUTTON_ICON_LEFT_CLASS\` and friends) are **not** part of the public API (only \`ButtonComponent\` and the
    \`ButtonVariants\` type are exported). An icon placed inside a \`<button>\` keeps its own intrinsic size unless you
    apply the matching class yourself as a literal string.
  </Accordion>

  <Accordion title="Two different Button directives, same selector">
    \`@sinequa/ui\` (the library Galactik replaces) also exports a class named \`ButtonComponent\` on the same global
    \`button\` selector — importing both in one file requires aliasing one of them
    (\`import { ButtonComponent as UiButton } from "@sinequa/ui"\`). The two are not interchangeable: \`@sinequa/ui\`'s
    variant vocabulary is much larger and shares no compatible values with Galactik's \`Button\`. Always check the
    import path.
  </Accordion>
</Accordions>

## What's next [#whats-next]

<Cards>
  <Card title="Toggle" href="/galactik/buttons/toggle">
    A pressed/unpressed pill, standalone or grouped into a segmented control.
  </Card>
</Cards>
`,a={contents:[{heading:void 0,content:"`Button` is a directive on the native `button` selector, not a wrapped component: importing it into a\ncomponent's `imports` restyles every `<button>` that component's own template renders directly, while leaving\n`type`, `disabled`, form association and keyboard behavior exactly as the platform provides them."},{heading:`how-it-works`,content:"Because there is no dedicated tag, `ButtonComponent` only activates on `<button>` elements the *importing*\ncomponent's own template renders — a nested child component must import it itself too, exactly like any other\nAngular directive."},{heading:`colour-schemes`,content:"`scheme` takes the same twelve names as `Badge`, `Tag` and\n`Bullet` and colours the `primary` (filled, same colours as `Tag`), `secondary` (outline) and `tertiary`\n(text-only) variants. Hover and pressed states are derived from the scheme colour."},{heading:`long-labels`,content:"A button keeps one line and a fixed height, so a long translated label (German, Japanese) overflows a narrow container.\nAdd `wrap` so the label flows onto several lines and is never cut — this also holds under browser text zoom."},{heading:`options`,content:`<TypeTable
  type="{
  variant: {
    type: '&#x22;primary&#x22; | &#x22;secondary&#x22; | &#x22;tertiary&#x22; | &#x22;accent&#x22; | &#x22;light-accent&#x22; | &#x22;link&#x22; | &#x22;none&#x22;',
    default: '&#x22;primary&#x22;',
    description: '&#x22;link&#x22; is a button that looks like a \`Link\` (no box, same colours and states), for an action inside a sentence; it ignores \`scheme\`. &#x22;none&#x22; returns only class(), bypassing size/scheme/iconOnly entirely — see Pitfalls.',
  },
  scheme: {
    type: '&#x22;default&#x22; | &#x22;neutral&#x22; | &#x22;sage&#x22; | &#x22;almond&#x22; | &#x22;pink&#x22; | &#x22;grey&#x22; | &#x22;success&#x22; | &#x22;warning&#x22; | &#x22;info&#x22; | &#x22;error&#x22; | &#x22;cyan&#x22; | &#x22;yellow&#x22; | &#x22;cherry&#x22; | &#x22;indigo&#x22;',
    default: '&#x22;default&#x22;',
    description: &#x22;Colours primary, secondary and tertiary (same names as Badge, Tag and Bullet). \\&#x22;default\\&#x22; = sage; \\&#x22;neutral\\&#x22; only affects tertiary; no effect on accent, light-accent, link or none.&#x22;,
  },
  size: {
    type: '&#x22;xs&#x22; | &#x22;sm&#x22; | &#x22;md&#x22; | &#x22;lg&#x22;',
    default: '&#x22;md&#x22;',
    description: '&#x22;xsmall&#x22;/&#x22;small&#x22;/&#x22;medium&#x22;/&#x22;large&#x22; accepted as byte-identical aliases.',
  },
  iconOnly: {
    type: &#x22;boolean&#x22;,
    default: &#x22;false&#x22;,
    description: &#x22;Renders a square button matching size, no horizontal padding. Pair with an explicit aria-label.&#x22;,
  },
  wrap: {
    type: &#x22;boolean&#x22;,
    default: &#x22;false&#x22;,
    description: &#x22;Lets the label wrap onto several lines instead of overflowing; the height of size becomes a minimum height. Use it for translated or user-provided labels.&#x22;,
  },
  class: { type: &#x22;string | undefined&#x22;, description: &#x22;Merged (via cn()) into the computed variant classes.&#x22; },
}"
/>`},{heading:`options`,content:"This component has no outputs of its own — use the native `(click)` and other native button/keyboard events\ndirectly."},{heading:`pitfalls`,content:'`variant="none"` short-circuits the whole variant computation and returns `class()` alone — `size`, `iconOnly`\nand `scheme` are silently ignored whenever `variant` is `"none"`. For an icon-only button, keep a real variant\n(commonly `"tertiary"`) together with `[iconOnly]="true"`; never rely on `variant="none"` to get a bare icon\nbutton.'},{heading:`pitfalls`,content:"The icon-slot compound variants (`.btn-icon-left`/`.btn-icon-right`/`.btn-icon-solo`) only apply to an icon\nelement that already carries one of those marker classes — and the constants that name them\n(`BUTTON_ICON_LEFT_CLASS` and friends) are **not** part of the public API (only `ButtonComponent` and the\n`ButtonVariants` type are exported). An icon placed inside a `<button>` keeps its own intrinsic size unless you\napply the matching class yourself as a literal string."},{heading:`pitfalls`,content:"`@sinequa/ui` (the library Galactik replaces) also exports a class named `ButtonComponent` on the same global\n`button` selector — importing both in one file requires aliasing one of them\n(`import { ButtonComponent as UiButton } from \"@sinequa/ui\"`). The two are not interchangeable: `@sinequa/ui`'s\nvariant vocabulary is much larger and shares no compatible values with Galactik's `Button`. Always check the\nimport path."},{heading:`whats-next`,content:`A pressed/unpressed pill, standalone or grouped into a segmented control.`}],headings:[{id:`minimal-example`,content:`Minimal example`},{id:`how-it-works`,content:`How it works`},{id:`recipes`,content:`Recipes`},{id:`variants-sizes-and-icon-only`,content:`Variants, sizes and icon-only`},{id:`colour-schemes`,content:`Colour schemes`},{id:`long-labels`,content:`Long labels`},{id:`options`,content:`Options`},{id:`pitfalls`,content:`Pitfalls`},{id:`whats-next`,content:`What's next`}]},o=[{depth:2,url:`#minimal-example`,title:(0,n.jsx)(n.Fragment,{children:`Minimal example`})},{depth:2,url:`#how-it-works`,title:(0,n.jsx)(n.Fragment,{children:`How it works`})},{depth:2,url:`#recipes`,title:(0,n.jsx)(n.Fragment,{children:`Recipes`})},{depth:3,url:`#variants-sizes-and-icon-only`,title:(0,n.jsx)(n.Fragment,{children:`Variants, sizes and icon-only`})},{depth:3,url:`#colour-schemes`,title:(0,n.jsx)(n.Fragment,{children:`Colour schemes`})},{depth:3,url:`#long-labels`,title:(0,n.jsx)(n.Fragment,{children:`Long labels`})},{depth:2,url:`#options`,title:(0,n.jsx)(n.Fragment,{children:`Options`})},{depth:2,url:`#pitfalls`,title:(0,n.jsx)(n.Fragment,{children:`Pitfalls`})},{depth:2,url:`#whats-next`,title:(0,n.jsx)(n.Fragment,{children:`What's next`})}];function s(e){let t={a:`a`,code:`code`,em:`em`,h2:`h2`,h3:`h3`,p:`p`,pre:`pre`,span:`span`,strong:`strong`,...e.components},{Accordion:r,Accordions:i,Card:a,Cards:o,CodeSample:s,Lang:c,Mermaid:u,TypeTable:d}=t;return r||l(`Accordion`,!0),i||l(`Accordions`,!0),a||l(`Card`,!0),o||l(`Cards`,!0),s||l(`CodeSample`,!0),c||l(`Lang`,!0),u||l(`Mermaid`,!0),d||l(`TypeTable`,!0),(0,n.jsxs)(n.Fragment,{children:[(0,n.jsxs)(t.p,{children:[(0,n.jsx)(t.code,{children:`Button`}),` is a directive on the native `,(0,n.jsx)(t.code,{children:`button`}),` selector, not a wrapped component: importing it into a
component's `,(0,n.jsx)(t.code,{children:`imports`}),` restyles every `,(0,n.jsx)(t.code,{children:`<button>`}),` that component's own template renders directly, while leaving
`,(0,n.jsx)(t.code,{children:`type`}),`, `,(0,n.jsx)(t.code,{children:`disabled`}),`, form association and keyboard behavior exactly as the platform provides them.`]}),`
`,(0,n.jsx)(t.h2,{id:`minimal-example`,children:`Minimal example`}),`
`,(0,n.jsx)(s,{id:`button-basic`,title:`A primary button`,children:(0,n.jsx)(c,{value:`angular`,children:(0,n.jsx)(n.Fragment,{children:(0,n.jsx)(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-light":`#24292e`,"--shiki-dark":`#e1e4e8`,"--shiki-light-bg":`#fff`,"--shiki-dark-bg":`#24292e`},tabIndex:`0`,title:`sample.component.ts`,icon:`<svg viewBox="0 0 24 24"><path d="M1.125 0C.502 0 0 .502 0 1.125v21.75C0 23.498.502 24 1.125 24h21.75c.623 0 1.125-.502 1.125-1.125V1.125C24 .502 23.498 0 22.875 0zm17.363 9.75c.612 0 1.154.037 1.627.111a6.38 6.38 0 0 1 1.306.34v2.458a3.95 3.95 0 0 0-.643-.361 5.093 5.093 0 0 0-.717-.26 5.453 5.453 0 0 0-1.426-.2c-.3 0-.573.028-.819.086a2.1 2.1 0 0 0-.623.242c-.17.104-.3.229-.393.374a.888.888 0 0 0-.14.49c0 .196.053.373.156.529.104.156.252.304.443.444s.423.276.696.41c.273.135.582.274.926.416.47.197.892.407 1.266.628.374.222.695.473.963.753.268.279.472.598.614.957.142.359.214.776.214 1.253 0 .657-.125 1.21-.373 1.656a3.033 3.033 0 0 1-1.012 1.085 4.38 4.38 0 0 1-1.487.596c-.566.12-1.163.18-1.79.18a9.916 9.916 0 0 1-1.84-.164 5.544 5.544 0 0 1-1.512-.493v-2.63a5.033 5.033 0 0 0 3.237 1.2c.333 0 .624-.03.872-.09.249-.06.456-.144.623-.25.166-.108.29-.234.373-.38a1.023 1.023 0 0 0-.074-1.089 2.12 2.12 0 0 0-.537-.5 5.597 5.597 0 0 0-.807-.444 27.72 27.72 0 0 0-1.007-.436c-.918-.383-1.602-.852-2.053-1.405-.45-.553-.676-1.222-.676-2.005 0-.614.123-1.141.369-1.582.246-.441.58-.804 1.004-1.089a4.494 4.494 0 0 1 1.47-.629 7.536 7.536 0 0 1 1.77-.201zm-15.113.188h9.563v2.166H9.506v9.646H6.789v-9.646H3.375z" fill="currentColor" /></svg>`,children:(0,n.jsxs)(t.code,{children:[(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`import`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` { Component } `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`from`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:` "@angular/core"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`;`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`import`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` { ButtonComponent } `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`from`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:` "@sinequa/galactik"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`;`})]}),`
`,(0,n.jsx)(t.span,{className:`line`}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`@`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:`Component`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`({`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`  selector: `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`"sample-component"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`,`})]}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`  imports: [ButtonComponent],`})}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`  template: `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:'`<button variant="primary" (click)="onSave()">Save</button>`'}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`,`})]}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`})`})}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`export`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:` class`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:` SampleComponent`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` {`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:`  onSave`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`() {`})]}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#6A737D`,"--shiki-dark":`#6A737D`},children:`    /* ... */`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`  }`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`}`})})]})})})})}),`
`,(0,n.jsx)(t.h2,{id:`how-it-works`,children:`How it works`}),`
`,(0,n.jsx)(u,{svg:`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 556.495 338.40000000000003" width="556.495" height="338.40000000000003" style="--bg:var(--color-fd-card);--fg:var(--color-fd-foreground);--line:var(--color-fd-muted-foreground);--accent:var(--color-fd-primary);--muted:var(--color-fd-muted-foreground);--surface:var(--color-fd-secondary);--border:color-mix(in oklab, var(--color-fd-muted-foreground) 70%, var(--color-fd-border))">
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
<polyline class="edge" data-from="Host" data-to="Directive" data-style="solid" data-arrow-start="false" data-arrow-end="true" data-label="variant / scheme / size / iconOnly / class" points="210.9550833333333,44.900000000000006 210.9550833333333,80.9 138.27249999999998,80.9 138.27249999999998,149.2" fill="none" stroke="var(--_line)" stroke-width="1" marker-end="url(#arrowhead)" />
<polyline class="edge" data-from="Directive" data-to="Native" data-style="solid" data-arrow-start="false" data-arrow-end="true" data-label="computed variants()" points="138.27249999999998,186.10000000000002 138.27249999999998,278.40000000000003 297.32224999999994,278.40000000000003 297.32224999999994,290.40000000000003" fill="none" stroke="var(--_line)" stroke-width="1" marker-end="url(#arrowhead)" />
<polyline class="edge" data-from="User" data-to="Native" data-style="solid" data-arrow-start="false" data-arrow-end="true" data-label="click, Space, Enter" points="456.714,186.10000000000002 456.714,278.40000000000003 392.76775,278.40000000000003 392.76775,290.40000000000003" fill="none" stroke="var(--_line)" stroke-width="1" marker-end="url(#arrowhead)" />
<polyline class="edge" data-from="Native" data-to="Host" data-style="solid" data-arrow-start="false" data-arrow-end="true" data-label="native (click) event" points="345.04499999999996,290.40000000000003 345.04499999999996,149.2 272.3624166666666,149.2 272.3624166666666,44.900000000000006" fill="none" stroke="var(--_line)" stroke-width="1" marker-end="url(#arrowhead)" />
<g class="edge-label" data-from="Host" data-to="Directive" data-label="variant / scheme / size / iconOnly / class">
  <rect x="37.272499999999965" y="87.9" width="201.79" height="30.3" rx="2" ry="2" fill="var(--bg)" stroke="var(--_inner-stroke)" stroke-width="1" />
  <text x="138.16749999999996" y="103.05000000000001" text-anchor="middle" font-size="11" font-weight="400" fill="var(--_text-sec)" dy="3.8499999999999996">variant / scheme / size / iconOnly / class</text>
</g>
<g class="edge-label" data-from="Directive" data-to="Native" data-label="computed variants()">
  <rect x="83.27249999999998" y="241.1" width="109.72000000000003" height="30.3" rx="2" ry="2" fill="var(--bg)" stroke="var(--_inner-stroke)" stroke-width="1" />
  <text x="138.1325" y="256.25" text-anchor="middle" font-size="11" font-weight="400" fill="var(--_text-sec)" dy="3.8499999999999996">computed variants()</text>
</g>
<g class="edge-label" data-from="User" data-to="Native" data-label="click, Space, Enter">
  <rect x="403.714" y="217.10000000000002" width="105.56200000000001" height="30.3" rx="2" ry="2" fill="var(--bg)" stroke="var(--_inner-stroke)" stroke-width="1" />
  <text x="456.495" y="232.25000000000003" text-anchor="middle" font-size="11" font-weight="400" fill="var(--_text-sec)" dy="3.8499999999999996">click, Space, Enter</text>
</g>
<g class="edge-label" data-from="Native" data-to="Host" data-label="native (click) event">
  <rect x="292.54499999999996" y="217.10000000000002" width="104.37400000000002" height="30.3" rx="2" ry="2" fill="var(--bg)" stroke="var(--_inner-stroke)" stroke-width="1" />
  <text x="344.73199999999997" y="232.25000000000003" text-anchor="middle" font-size="11" font-weight="400" fill="var(--_text-sec)" dy="3.8499999999999996">native (click) event</text>
</g>
<g class="node" data-id="Host" data-label="Host component template" data-shape="rectangle">
  <rect x="149.54774999999998" y="8" width="184.22199999999998" height="36.900000000000006" rx="0" ry="0" fill="var(--_node-fill)" stroke="var(--_node-stroke)" stroke-width="0.75" />
  <text x="241.65874999999997" y="26.450000000000003" text-anchor="middle" font-size="13" font-weight="500" fill="var(--_text)" dy="4.55">Host component template</text>
</g>
<g class="node" data-id="Directive" data-label="ButtonComponent (directive on button)" data-shape="rectangle">
  <rect x="8" y="149.2" width="260.54499999999996" height="36.900000000000006" rx="0" ry="0" fill="var(--_node-fill)" stroke="var(--_node-stroke)" stroke-width="0.75" />
  <text x="138.27249999999998" y="167.64999999999998" text-anchor="middle" font-size="13" font-weight="500" fill="var(--_text)" dy="4.55">ButtonComponent (directive on button)</text>
</g>
<g class="node" data-id="Native" data-label="Native button host element" data-shape="subroutine">
  <rect x="249.59949999999998" y="290.40000000000003" width="190.89099999999996" height="36.900000000000006" rx="0" ry="0" fill="var(--_node-fill)" stroke="var(--_node-stroke)" stroke-width="0.75" />
  <line x1="257.5995" y1="290.40000000000003" x2="257.5995" y2="327.30000000000007" stroke="var(--_node-stroke)" stroke-width="0.75" />
  <line x1="432.49049999999994" y1="290.40000000000003" x2="432.49049999999994" y2="327.30000000000007" stroke="var(--_node-stroke)" stroke-width="0.75" />
  <text x="345.04499999999996" y="308.85" text-anchor="middle" font-size="13" font-weight="500" fill="var(--_text)" dy="4.55">Native button host element</text>
</g>
<g class="node" data-id="User" data-label="User" data-shape="rectangle">
  <rect x="420.919" y="149.2" width="71.59" height="36.900000000000006" rx="0" ry="0" fill="var(--_node-fill)" stroke="var(--_node-stroke)" stroke-width="0.75" />
  <text x="456.714" y="167.64999999999998" text-anchor="middle" font-size="13" font-weight="500" fill="var(--_text)" dy="4.55">User</text>
</g>
</svg>`,chart:`flowchart TD
    Host["Host component template"] -- "variant / scheme / size / iconOnly / class" --> Directive["ButtonComponent (directive on button)"]
    Directive -- "computed variants()" --> Native[["Native button host element"]]
    User -- "click, Space, Enter" --> Native
    Native -- "native (click) event" --> Host`}),`
`,(0,n.jsxs)(t.p,{children:[`Because there is no dedicated tag, `,(0,n.jsx)(t.code,{children:`ButtonComponent`}),` only activates on `,(0,n.jsx)(t.code,{children:`<button>`}),` elements the `,(0,n.jsx)(t.em,{children:`importing`}),`
component's own template renders — a nested child component must import it itself too, exactly like any other
Angular directive.`]}),`
`,(0,n.jsx)(t.h2,{id:`recipes`,children:`Recipes`}),`
`,(0,n.jsx)(t.h3,{id:`variants-sizes-and-icon-only`,children:`Variants, sizes and icon-only`}),`
`,(0,n.jsx)(s,{id:`button-variants`,title:`Every variant, size and an icon-only pair`,children:(0,n.jsx)(c,{value:`angular`,children:(0,n.jsx)(n.Fragment,{children:(0,n.jsx)(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-light":`#24292e`,"--shiki-dark":`#e1e4e8`,"--shiki-light-bg":`#fff`,"--shiki-dark-bg":`#24292e`},tabIndex:`0`,title:`button-gallery.component.ts`,icon:`<svg viewBox="0 0 24 24"><path d="M1.125 0C.502 0 0 .502 0 1.125v21.75C0 23.498.502 24 1.125 24h21.75c.623 0 1.125-.502 1.125-1.125V1.125C24 .502 23.498 0 22.875 0zm17.363 9.75c.612 0 1.154.037 1.627.111a6.38 6.38 0 0 1 1.306.34v2.458a3.95 3.95 0 0 0-.643-.361 5.093 5.093 0 0 0-.717-.26 5.453 5.453 0 0 0-1.426-.2c-.3 0-.573.028-.819.086a2.1 2.1 0 0 0-.623.242c-.17.104-.3.229-.393.374a.888.888 0 0 0-.14.49c0 .196.053.373.156.529.104.156.252.304.443.444s.423.276.696.41c.273.135.582.274.926.416.47.197.892.407 1.266.628.374.222.695.473.963.753.268.279.472.598.614.957.142.359.214.776.214 1.253 0 .657-.125 1.21-.373 1.656a3.033 3.033 0 0 1-1.012 1.085 4.38 4.38 0 0 1-1.487.596c-.566.12-1.163.18-1.79.18a9.916 9.916 0 0 1-1.84-.164 5.544 5.544 0 0 1-1.512-.493v-2.63a5.033 5.033 0 0 0 3.237 1.2c.333 0 .624-.03.872-.09.249-.06.456-.144.623-.25.166-.108.29-.234.373-.38a1.023 1.023 0 0 0-.074-1.089 2.12 2.12 0 0 0-.537-.5 5.597 5.597 0 0 0-.807-.444 27.72 27.72 0 0 0-1.007-.436c-.918-.383-1.602-.852-2.053-1.405-.45-.553-.676-1.222-.676-2.005 0-.614.123-1.141.369-1.582.246-.441.58-.804 1.004-1.089a4.494 4.494 0 0 1 1.47-.629 7.536 7.536 0 0 1 1.77-.201zm-15.113.188h9.563v2.166H9.506v9.646H6.789v-9.646H3.375z" fill="currentColor" /></svg>`,children:(0,n.jsxs)(t.code,{children:[(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`import`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` { Component } `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`from`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:` "@angular/core"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`;`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`import`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` { ButtonComponent, PlusIcon, XMarkIcon } `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`from`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:` "@sinequa/galactik"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`;`})]}),`
`,(0,n.jsx)(t.span,{className:`line`}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`@`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:`Component`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`({`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`  selector: `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`"button-gallery"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`,`})]}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`  imports: [ButtonComponent, PlusIcon, XMarkIcon],`})}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`  template: `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:"`"})]}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`    <div class="flex flex-wrap items-center gap-3">`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`      <button variant="primary">Primary</button>`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`      <button variant="secondary">Secondary</button>`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`      <button variant="tertiary">Tertiary</button>`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`      <button variant="accent">Accent</button>`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`      <button variant="light-accent">Light accent</button>`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`      <button variant="link">Link</button>`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`      <button variant="none" class="underline">None (unstyled)</button>`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`    </div>`})}),`
`,(0,n.jsx)(t.span,{className:`line`}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`    <div class="flex flex-wrap items-end gap-3">`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`      <button variant="primary" size="xs">Extra small</button>`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`      <button variant="primary" size="sm">Small</button>`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`      <button variant="primary" size="md">Medium</button>`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`      <button variant="primary" size="lg">Large</button>`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`    </div>`})}),`
`,(0,n.jsx)(t.span,{className:`line`}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`    <div class="flex flex-wrap items-end gap-3">`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`      <!-- A real variant + [iconOnly]="true" — variant="none" would strip size/iconOnly too, see Pitfalls. -->`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`      <button variant="tertiary" [iconOnly]="true" size="md" aria-label="Add item">`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`        <PlusIcon />`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`      </button>`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`      <button variant="secondary" [iconOnly]="true" size="lg" aria-label="Delete item">`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`        <XMarkIcon />`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`      </button>`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`    </div>`})}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:"  `"}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`,`})]}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`})`})}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`export`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:` class`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:` ButtonGalleryComponent`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` {}`})]})]})})})})}),`
`,(0,n.jsx)(t.h3,{id:`colour-schemes`,children:`Colour schemes`}),`
`,(0,n.jsxs)(t.p,{children:[(0,n.jsx)(t.code,{children:`scheme`}),` takes the same twelve names as `,(0,n.jsx)(t.a,{href:`/galactik/display/badge`,children:(0,n.jsx)(t.code,{children:`Badge`})}),`, `,(0,n.jsx)(t.a,{href:`/galactik/display/tag`,children:(0,n.jsx)(t.code,{children:`Tag`})}),` and
`,(0,n.jsx)(t.a,{href:`/galactik/display/bullet`,children:(0,n.jsx)(t.code,{children:`Bullet`})}),` and colours the `,(0,n.jsx)(t.code,{children:`primary`}),` (filled, same colours as `,(0,n.jsx)(t.code,{children:`Tag`}),`), `,(0,n.jsx)(t.code,{children:`secondary`}),` (outline) and `,(0,n.jsx)(t.code,{children:`tertiary`}),`
(text-only) variants. Hover and pressed states are derived from the scheme colour.`]}),`
`,(0,n.jsx)(s,{id:`button-schemes`,title:`A scheme across the three variants`,children:(0,n.jsx)(c,{value:`angular`,children:(0,n.jsx)(n.Fragment,{children:(0,n.jsx)(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-light":`#24292e`,"--shiki-dark":`#e1e4e8`,"--shiki-light-bg":`#fff`,"--shiki-dark-bg":`#24292e`},tabIndex:`0`,title:`button-schemes.component.ts`,icon:`<svg viewBox="0 0 24 24"><path d="M1.125 0C.502 0 0 .502 0 1.125v21.75C0 23.498.502 24 1.125 24h21.75c.623 0 1.125-.502 1.125-1.125V1.125C24 .502 23.498 0 22.875 0zm17.363 9.75c.612 0 1.154.037 1.627.111a6.38 6.38 0 0 1 1.306.34v2.458a3.95 3.95 0 0 0-.643-.361 5.093 5.093 0 0 0-.717-.26 5.453 5.453 0 0 0-1.426-.2c-.3 0-.573.028-.819.086a2.1 2.1 0 0 0-.623.242c-.17.104-.3.229-.393.374a.888.888 0 0 0-.14.49c0 .196.053.373.156.529.104.156.252.304.443.444s.423.276.696.41c.273.135.582.274.926.416.47.197.892.407 1.266.628.374.222.695.473.963.753.268.279.472.598.614.957.142.359.214.776.214 1.253 0 .657-.125 1.21-.373 1.656a3.033 3.033 0 0 1-1.012 1.085 4.38 4.38 0 0 1-1.487.596c-.566.12-1.163.18-1.79.18a9.916 9.916 0 0 1-1.84-.164 5.544 5.544 0 0 1-1.512-.493v-2.63a5.033 5.033 0 0 0 3.237 1.2c.333 0 .624-.03.872-.09.249-.06.456-.144.623-.25.166-.108.29-.234.373-.38a1.023 1.023 0 0 0-.074-1.089 2.12 2.12 0 0 0-.537-.5 5.597 5.597 0 0 0-.807-.444 27.72 27.72 0 0 0-1.007-.436c-.918-.383-1.602-.852-2.053-1.405-.45-.553-.676-1.222-.676-2.005 0-.614.123-1.141.369-1.582.246-.441.58-.804 1.004-1.089a4.494 4.494 0 0 1 1.47-.629 7.536 7.536 0 0 1 1.77-.201zm-15.113.188h9.563v2.166H9.506v9.646H6.789v-9.646H3.375z" fill="currentColor" /></svg>`,children:(0,n.jsxs)(t.code,{children:[(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`import`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` { Component } `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`from`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:` "@angular/core"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`;`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`import`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` { ButtonComponent } `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`from`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:` "@sinequa/galactik"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`;`})]}),`
`,(0,n.jsx)(t.span,{className:`line`}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`@`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:`Component`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`({`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`  selector: `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`"button-schemes"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`,`})]}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`  imports: [ButtonComponent],`})}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`  template: `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:"`"})]}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`    <div class="flex flex-wrap items-center gap-3">`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`      <button variant="primary" scheme="success">Approve</button>`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`      <button variant="secondary" scheme="error">Reject</button>`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`      <button variant="tertiary" scheme="info">Details</button>`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`    </div>`})}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:"  `"}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`,`})]}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`})`})}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`export`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:` class`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:` ButtonSchemesComponent`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` {}`})]})]})})})})}),`
`,(0,n.jsx)(t.h3,{id:`long-labels`,children:`Long labels`}),`
`,(0,n.jsxs)(t.p,{children:[`A button keeps one line and a fixed height, so a long translated label (German, Japanese) overflows a narrow container.
Add `,(0,n.jsx)(t.code,{children:`wrap`}),` so the label flows onto several lines and is never cut — this also holds under browser text zoom.`]}),`
`,(0,n.jsx)(s,{id:`button-wrap`,title:`A long label that wraps`,children:(0,n.jsx)(c,{value:`angular`,children:(0,n.jsx)(n.Fragment,{children:(0,n.jsx)(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-light":`#24292e`,"--shiki-dark":`#e1e4e8`,"--shiki-light-bg":`#fff`,"--shiki-dark-bg":`#24292e`},tabIndex:`0`,title:`button-wrap.component.ts`,icon:`<svg viewBox="0 0 24 24"><path d="M1.125 0C.502 0 0 .502 0 1.125v21.75C0 23.498.502 24 1.125 24h21.75c.623 0 1.125-.502 1.125-1.125V1.125C24 .502 23.498 0 22.875 0zm17.363 9.75c.612 0 1.154.037 1.627.111a6.38 6.38 0 0 1 1.306.34v2.458a3.95 3.95 0 0 0-.643-.361 5.093 5.093 0 0 0-.717-.26 5.453 5.453 0 0 0-1.426-.2c-.3 0-.573.028-.819.086a2.1 2.1 0 0 0-.623.242c-.17.104-.3.229-.393.374a.888.888 0 0 0-.14.49c0 .196.053.373.156.529.104.156.252.304.443.444s.423.276.696.41c.273.135.582.274.926.416.47.197.892.407 1.266.628.374.222.695.473.963.753.268.279.472.598.614.957.142.359.214.776.214 1.253 0 .657-.125 1.21-.373 1.656a3.033 3.033 0 0 1-1.012 1.085 4.38 4.38 0 0 1-1.487.596c-.566.12-1.163.18-1.79.18a9.916 9.916 0 0 1-1.84-.164 5.544 5.544 0 0 1-1.512-.493v-2.63a5.033 5.033 0 0 0 3.237 1.2c.333 0 .624-.03.872-.09.249-.06.456-.144.623-.25.166-.108.29-.234.373-.38a1.023 1.023 0 0 0-.074-1.089 2.12 2.12 0 0 0-.537-.5 5.597 5.597 0 0 0-.807-.444 27.72 27.72 0 0 0-1.007-.436c-.918-.383-1.602-.852-2.053-1.405-.45-.553-.676-1.222-.676-2.005 0-.614.123-1.141.369-1.582.246-.441.58-.804 1.004-1.089a4.494 4.494 0 0 1 1.47-.629 7.536 7.536 0 0 1 1.77-.201zm-15.113.188h9.563v2.166H9.506v9.646H6.789v-9.646H3.375z" fill="currentColor" /></svg>`,children:(0,n.jsxs)(t.code,{children:[(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`import`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` { Component } `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`from`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:` "@angular/core"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`;`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`import`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` { ButtonComponent } `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`from`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:` "@sinequa/galactik"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`;`})]}),`
`,(0,n.jsx)(t.span,{className:`line`}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`@`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:`Component`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`({`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`  selector: `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`"button-wrap"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`,`})]}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`  imports: [ButtonComponent],`})}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`  template: `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:"`"})]}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`    <div class="w-56">`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`      <button variant="secondary" size="sm" wrap>Als Schnellfilter speichern</button>`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`    </div>`})}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:"  `"}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`,`})]}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`})`})}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`export`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:` class`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:` ButtonWrapComponent`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` {}`})]})]})})})})}),`
`,(0,n.jsx)(t.h2,{id:`options`,children:`Options`}),`
`,(0,n.jsx)(d,{type:{variant:{type:`"primary" | "secondary" | "tertiary" | "accent" | "light-accent" | "link" | "none"`,default:`"primary"`,description:'"link" is a button that looks like a `Link` (no box, same colours and states), for an action inside a sentence; it ignores `scheme`. "none" returns only class(), bypassing size/scheme/iconOnly entirely — see Pitfalls.'},scheme:{type:`"default" | "neutral" | "sage" | "almond" | "pink" | "grey" | "success" | "warning" | "info" | "error" | "cyan" | "yellow" | "cherry" | "indigo"`,default:`"default"`,description:`Colours primary, secondary and tertiary (same names as Badge, Tag and Bullet). "default" = sage; "neutral" only affects tertiary; no effect on accent, light-accent, link or none.`},size:{type:`"xs" | "sm" | "md" | "lg"`,default:`"md"`,description:`"xsmall"/"small"/"medium"/"large" accepted as byte-identical aliases.`},iconOnly:{type:`boolean`,default:`false`,description:`Renders a square button matching size, no horizontal padding. Pair with an explicit aria-label.`},wrap:{type:`boolean`,default:`false`,description:`Lets the label wrap onto several lines instead of overflowing; the height of size becomes a minimum height. Use it for translated or user-provided labels.`},class:{type:`string | undefined`,description:`Merged (via cn()) into the computed variant classes.`}}}),`
`,(0,n.jsxs)(t.p,{children:[`This component has no outputs of its own — use the native `,(0,n.jsx)(t.code,{children:`(click)`}),` and other native button/keyboard events
directly.`]}),`
`,(0,n.jsx)(t.h2,{id:`pitfalls`,children:`Pitfalls`}),`
`,(0,n.jsxs)(i,{children:[(0,n.jsx)(r,{title:`An icon-only button rendered with variant="none" ignores size and iconOnly`,children:(0,n.jsxs)(t.p,{children:[(0,n.jsx)(t.code,{children:`variant="none"`}),` short-circuits the whole variant computation and returns `,(0,n.jsx)(t.code,{children:`class()`}),` alone — `,(0,n.jsx)(t.code,{children:`size`}),`, `,(0,n.jsx)(t.code,{children:`iconOnly`}),`
and `,(0,n.jsx)(t.code,{children:`scheme`}),` are silently ignored whenever `,(0,n.jsx)(t.code,{children:`variant`}),` is `,(0,n.jsx)(t.code,{children:`"none"`}),`. For an icon-only button, keep a real variant
(commonly `,(0,n.jsx)(t.code,{children:`"tertiary"`}),`) together with `,(0,n.jsx)(t.code,{children:`[iconOnly]="true"`}),`; never rely on `,(0,n.jsx)(t.code,{children:`variant="none"`}),` to get a bare icon
button.`]})}),(0,n.jsx)(r,{title:`Icons don't scale automatically with the button's size`,children:(0,n.jsxs)(t.p,{children:[`The icon-slot compound variants (`,(0,n.jsx)(t.code,{children:`.btn-icon-left`}),`/`,(0,n.jsx)(t.code,{children:`.btn-icon-right`}),`/`,(0,n.jsx)(t.code,{children:`.btn-icon-solo`}),`) only apply to an icon
element that already carries one of those marker classes — and the constants that name them
(`,(0,n.jsx)(t.code,{children:`BUTTON_ICON_LEFT_CLASS`}),` and friends) are `,(0,n.jsx)(t.strong,{children:`not`}),` part of the public API (only `,(0,n.jsx)(t.code,{children:`ButtonComponent`}),` and the
`,(0,n.jsx)(t.code,{children:`ButtonVariants`}),` type are exported). An icon placed inside a `,(0,n.jsx)(t.code,{children:`<button>`}),` keeps its own intrinsic size unless you
apply the matching class yourself as a literal string.`]})}),(0,n.jsx)(r,{title:`Two different Button directives, same selector`,children:(0,n.jsxs)(t.p,{children:[(0,n.jsx)(t.code,{children:`@sinequa/ui`}),` (the library Galactik replaces) also exports a class named `,(0,n.jsx)(t.code,{children:`ButtonComponent`}),` on the same global
`,(0,n.jsx)(t.code,{children:`button`}),` selector — importing both in one file requires aliasing one of them
(`,(0,n.jsx)(t.code,{children:`import { ButtonComponent as UiButton } from "@sinequa/ui"`}),`). The two are not interchangeable: `,(0,n.jsx)(t.code,{children:`@sinequa/ui`}),`'s
variant vocabulary is much larger and shares no compatible values with Galactik's `,(0,n.jsx)(t.code,{children:`Button`}),`. Always check the
import path.`]})})]}),`
`,(0,n.jsx)(t.h2,{id:`whats-next`,children:`What's next`}),`
`,(0,n.jsx)(o,{children:(0,n.jsx)(a,{title:`Toggle`,href:`/galactik/buttons/toggle`,children:(0,n.jsx)(t.p,{children:`A pressed/unpressed pill, standalone or grouped into a segmented control.`})})})]})}function c(e={}){let{wrapper:t}=e.components||{};return t?(0,n.jsx)(t,{...e,children:(0,n.jsx)(s,{...e})}):s(e)}function l(e,t){throw Error(`Expected `+(t?`component`:`object`)+" `"+e+"` to be defined: you likely forgot to import, pass, or provide it.")}export{i as _markdown,c as default,r as frontmatter,a as structuredData,o as toc};