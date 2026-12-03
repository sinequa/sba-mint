import{r as e}from"./rolldown-runtime-XKyaHtl9.js";import{t}from"./jsx-runtime-LKYXHABd.js";var n=e(t()),r={title:`Sheet`,description:`A modal panel anchored to one edge of the viewport — the drawer pattern — built on the same native <dialog> as Dialog, with its own slide-in/out animation and scroll lock.`,icon:`PanelRight`},i=`

Filters sliding in from the right, a navigation panel from the left, a mobile action tray from the bottom —
\`Sheet\` is that edge-anchored panel. It is built on a native \`<dialog>\` opened with \`showModal()\`, exactly as
[Dialog](/galactik/overlay/dialog) is: a sheet **is** a modal dialog, only its geometry differs, so both share the same
\`DIALOG_REF\`/\`MODAL_LABEL\` tokens and the same \`DialogEvent\` close events.

<Callout title="Concept — the dialog *is* the panel">
  Unlike \`Dialog\`, \`Sheet\` has no inner content element: the \`<dialog>\` itself carries the surface, the geometry
  and the animation. A native modal \`<dialog>\` already exposes \`role="dialog"\` and \`aria-modal="true"\`, so an
  inner element repeating them would put a second, redundant dialog in the accessibility tree — and the element
  that animates has to be the one the component owns, which projected content is not.
</Callout>

## Minimal example [#minimal-example]

<CodeSample id="sheet-basic" title="A right-hand panel, opened from a button">
  <Lang value="angular">
    \`\`\`ts title="sample.component.ts"
    import { Component } from "@angular/core";
    import {
      ButtonComponent,
      DialogTitleComponent,
      SheetBodyComponent,
      SheetComponent,
      SheetHeaderComponent,
    } from "@sinequa/galactik";

    @Component({
      selector: "sample-component",
      imports: [SheetComponent, SheetHeaderComponent, SheetBodyComponent, DialogTitleComponent, ButtonComponent],
      template: \`
        <button variant="secondary" size="md" (click)="panel.open()">Open panel</button>

        <Sheet #panel="sheet" side="right" size="md">
          <SheetHeader closeLabel="Close panel">
            <DialogTitle>Document details</DialogTitle>
          </SheetHeader>
          <SheetBody>
            <p class="modal-body-text">Everything you never wanted to know about this document.</p>
          </SheetBody>
        </Sheet>
      \`,
    })
    export class SampleComponent {}
    \`\`\`
  </Lang>
</CodeSample>

\`#panel="sheet"\` reads \`SheetComponent\` off its \`exportAs\`, then \`open()\` (an alias for \`showModal()\`) shows it.
There is no intermediate content element — \`SheetHeader\`/\`SheetBody\` project straight into \`<Sheet>\`.

## How it works [#how-it-works]

\`side\` is what distinguishes a sheet from a dialog: it drives the inset, the size axis (a **width** for
\`left\`/\`right\`, a **height** for \`top\`/\`bottom\`), the border, the rounded corners (the two corners flush
against the viewport stay square) and the slide direction, all from the one input.

| \`size\`                     | \`left\` / \`right\` (width) | \`top\` / \`bottom\` (height) |
| -------------------------- | ------------------------ | ------------------------- |
| \`sm\`                       | 400px                    | 25% of the viewport       |
| \`md&#x60; &#x2A;(default)* | 520px                    | 33% of the viewport       |
| \`lg\`                       | 720px                    | 50% of the viewport       |
| \`xl\`                       | 960px                    | 75% of the viewport       |
| \`full\`                     | \`100dvw\` minus a gutter  | \`100dvh\` minus a gutter   |
| \`screen\`                   | \`100dvw\`                 | \`100dvh\`                  |

Opening and closing both come from the same two CSS declarations — no keyframes, no JavaScript timer:

<Mermaid
  svg="<svg xmlns=&#x22;http://www.w3.org/2000/svg&#x22; viewBox=&#x22;0 0 813.3249999999996 310.70000000000005&#x22; width=&#x22;813.3249999999996&#x22; height=&#x22;310.70000000000005&#x22; style=&#x22;--bg:var(--color-fd-card);--fg:var(--color-fd-foreground);--line:var(--color-fd-muted-foreground);--accent:var(--color-fd-primary);--muted:var(--color-fd-muted-foreground);--surface:var(--color-fd-secondary);--border:color-mix(in oklab, var(--color-fd-muted-foreground) 70%, var(--color-fd-border))&#x22;>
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
<polyline class=&#x22;edge&#x22; data-from=&#x22;A&#x22; data-to=&#x22;B&#x22; data-style=&#x22;solid&#x22; data-arrow-start=&#x22;false&#x22; data-arrow-end=&#x22;true&#x22; points=&#x22;204.96249999999992,44.900000000000006 204.96249999999992,92.9&#x22; fill=&#x22;none&#x22; stroke=&#x22;var(--_line)&#x22; stroke-width=&#x22;1&#x22; marker-end=&#x22;url(#arrowhead)&#x22; />
<polyline class=&#x22;edge&#x22; data-from=&#x22;B&#x22; data-to=&#x22;C&#x22; data-style=&#x22;solid&#x22; data-arrow-start=&#x22;false&#x22; data-arrow-end=&#x22;true&#x22; points=&#x22;204.96249999999992,129.8 204.96249999999992,177.8&#x22; fill=&#x22;none&#x22; stroke=&#x22;var(--_line)&#x22; stroke-width=&#x22;1&#x22; marker-end=&#x22;url(#arrowhead)&#x22; />
<polyline class=&#x22;edge&#x22; data-from=&#x22;D&#x22; data-to=&#x22;E&#x22; data-style=&#x22;solid&#x22; data-arrow-start=&#x22;false&#x22; data-arrow-end=&#x22;true&#x22; points=&#x22;609.1034999999997,44.900000000000006 609.1034999999997,92.9&#x22; fill=&#x22;none&#x22; stroke=&#x22;var(--_line)&#x22; stroke-width=&#x22;1&#x22; marker-end=&#x22;url(#arrowhead)&#x22; />
<polyline class=&#x22;edge&#x22; data-from=&#x22;E&#x22; data-to=&#x22;F&#x22; data-style=&#x22;solid&#x22; data-arrow-start=&#x22;false&#x22; data-arrow-end=&#x22;true&#x22; points=&#x22;609.1034999999997,129.8 609.1034999999997,177.8&#x22; fill=&#x22;none&#x22; stroke=&#x22;var(--_line)&#x22; stroke-width=&#x22;1&#x22; marker-end=&#x22;url(#arrowhead)&#x22; />
<polyline class=&#x22;edge&#x22; data-from=&#x22;F&#x22; data-to=&#x22;G&#x22; data-style=&#x22;solid&#x22; data-arrow-start=&#x22;false&#x22; data-arrow-end=&#x22;true&#x22; points=&#x22;609.1034999999997,214.70000000000002 609.1034999999997,262.70000000000005&#x22; fill=&#x22;none&#x22; stroke=&#x22;var(--_line)&#x22; stroke-width=&#x22;1&#x22; marker-end=&#x22;url(#arrowhead)&#x22; />
<g class=&#x22;node&#x22; data-id=&#x22;A&#x22; data-label=&#x22;showModal()&#x22; data-shape=&#x22;rectangle&#x22;>
  <rect x=&#x22;146.56699999999992&#x22; y=&#x22;8&#x22; width=&#x22;116.79099999999998&#x22; height=&#x22;36.900000000000006&#x22; rx=&#x22;0&#x22; ry=&#x22;0&#x22; fill=&#x22;var(--_node-fill)&#x22; stroke=&#x22;var(--_node-stroke)&#x22; stroke-width=&#x22;0.75&#x22; />
  <text x=&#x22;204.96249999999992&#x22; y=&#x22;26.450000000000003&#x22; text-anchor=&#x22;middle&#x22; font-size=&#x22;13&#x22; font-weight=&#x22;500&#x22; fill=&#x22;var(--_text)&#x22; dy=&#x22;4.55&#x22;>showModal()</text>
</g>
<g class=&#x22;node&#x22; data-id=&#x22;B&#x22; data-label=&#x22;native dialog opens: top layer, focus trap, ::backdrop&#x22; data-shape=&#x22;rectangle&#x22;>
  <rect x=&#x22;33.19399999999996&#x22; y=&#x22;92.9&#x22; width=&#x22;343.5369999999999&#x22; height=&#x22;36.900000000000006&#x22; rx=&#x22;0&#x22; ry=&#x22;0&#x22; fill=&#x22;var(--_node-fill)&#x22; stroke=&#x22;var(--_node-stroke)&#x22; stroke-width=&#x22;0.75&#x22; />
  <text x=&#x22;204.96249999999992&#x22; y=&#x22;111.35000000000001&#x22; text-anchor=&#x22;middle&#x22; font-size=&#x22;13&#x22; font-weight=&#x22;500&#x22; fill=&#x22;var(--_text)&#x22; dy=&#x22;4.55&#x22;>native dialog opens: top layer, focus trap, ::backdrop</text>
</g>
<g class=&#x22;node&#x22; data-id=&#x22;C&#x22; data-label=&#x22;@starting-style gives the transition a starting value -&gt; slides in&#x22; data-shape=&#x22;rectangle&#x22;>
  <rect x=&#x22;8&#x22; y=&#x22;177.8&#x22; width=&#x22;393.92499999999984&#x22; height=&#x22;36.900000000000006&#x22; rx=&#x22;0&#x22; ry=&#x22;0&#x22; fill=&#x22;var(--_node-fill)&#x22; stroke=&#x22;var(--_node-stroke)&#x22; stroke-width=&#x22;0.75&#x22; />
  <text x=&#x22;204.96249999999992&#x22; y=&#x22;196.25&#x22; text-anchor=&#x22;middle&#x22; font-size=&#x22;13&#x22; font-weight=&#x22;500&#x22; fill=&#x22;var(--_text)&#x22; dy=&#x22;4.55&#x22;>@starting-style gives the transition a starting value -&gt; slides in</text>
</g>
<g class=&#x22;node&#x22; data-id=&#x22;D&#x22; data-label=&#x22;close()&#x22; data-shape=&#x22;rectangle&#x22;>
  <rect x=&#x22;568.1214999999997&#x22; y=&#x22;8&#x22; width=&#x22;81.964&#x22; height=&#x22;36.900000000000006&#x22; rx=&#x22;0&#x22; ry=&#x22;0&#x22; fill=&#x22;var(--_node-fill)&#x22; stroke=&#x22;var(--_node-stroke)&#x22; stroke-width=&#x22;0.75&#x22; />
  <text x=&#x22;609.1034999999997&#x22; y=&#x22;26.450000000000003&#x22; text-anchor=&#x22;middle&#x22; font-size=&#x22;13&#x22; font-weight=&#x22;500&#x22; fill=&#x22;var(--_text)&#x22; dy=&#x22;4.55&#x22;>close()</text>
</g>
<g class=&#x22;node&#x22; data-id=&#x22;E&#x22; data-label=&#x22;display / overlay declared allow-discrete&#x22; data-shape=&#x22;rectangle&#x22;>
  <rect x=&#x22;469.56849999999974&#x22; y=&#x22;92.9&#x22; width=&#x22;279.06999999999994&#x22; height=&#x22;36.900000000000006&#x22; rx=&#x22;0&#x22; ry=&#x22;0&#x22; fill=&#x22;var(--_node-fill)&#x22; stroke=&#x22;var(--_node-stroke)&#x22; stroke-width=&#x22;0.75&#x22; />
  <text x=&#x22;609.1034999999997&#x22; y=&#x22;111.35000000000001&#x22; text-anchor=&#x22;middle&#x22; font-size=&#x22;13&#x22; font-weight=&#x22;500&#x22; fill=&#x22;var(--_text)&#x22; dy=&#x22;4.55&#x22;>display / overlay declared allow-discrete</text>
</g>
<g class=&#x22;node&#x22; data-id=&#x22;F&#x22; data-label=&#x22;panel stays visible and in the top layer while it slides out&#x22; data-shape=&#x22;rectangle&#x22;>
  <rect x=&#x22;429.92499999999984&#x22; y=&#x22;177.8&#x22; width=&#x22;358.35699999999986&#x22; height=&#x22;36.900000000000006&#x22; rx=&#x22;0&#x22; ry=&#x22;0&#x22; fill=&#x22;var(--_node-fill)&#x22; stroke=&#x22;var(--_node-stroke)&#x22; stroke-width=&#x22;0.75&#x22; />
  <text x=&#x22;609.1034999999997&#x22; y=&#x22;196.25&#x22; text-anchor=&#x22;middle&#x22; font-size=&#x22;13&#x22; font-weight=&#x22;500&#x22; fill=&#x22;var(--_text)&#x22; dy=&#x22;4.55&#x22;>panel stays visible and in the top layer while it slides out</text>
</g>
<g class=&#x22;node&#x22; data-id=&#x22;G&#x22; data-label=&#x22;getAnimations() + Promise.allSettled -&gt; closeEnd once settled&#x22; data-shape=&#x22;rectangle&#x22;>
  <rect x=&#x22;412.88199999999983&#x22; y=&#x22;262.70000000000005&#x22; width=&#x22;392.4429999999998&#x22; height=&#x22;36.900000000000006&#x22; rx=&#x22;0&#x22; ry=&#x22;0&#x22; fill=&#x22;var(--_node-fill)&#x22; stroke=&#x22;var(--_node-stroke)&#x22; stroke-width=&#x22;0.75&#x22; />
  <text x=&#x22;609.1034999999997&#x22; y=&#x22;281.15000000000003&#x22; text-anchor=&#x22;middle&#x22; font-size=&#x22;13&#x22; font-weight=&#x22;500&#x22; fill=&#x22;var(--_text)&#x22; dy=&#x22;4.55&#x22;>getAnimations() + Promise.allSettled -&gt; closeEnd once settled</text>
</g>
</svg>"
  chart="flowchart TD
    A[&#x22;showModal()&#x22;] --> B[&#x22;native dialog opens: top layer, focus trap, ::backdrop&#x22;]
    B --> C[&#x22;@starting-style gives the transition a starting value -> slides in&#x22;]
    D[&#x22;close()&#x22;] --> E[&#x22;display / overlay declared allow-discrete&#x22;]
    E --> F[&#x22;panel stays visible and in the top layer while it slides out&#x22;]
    F --> G[&#x22;getAnimations() + Promise.allSettled -> closeEnd once settled&#x22;]"
/>

\`getAnimations()\` rather than a \`transitionend\` listener: a transition that is **interrupted** emits
\`transitioncancel\`, never \`transitionend\`, and one that never starts — under \`prefers-reduced-motion\`, where
every duration is zero — emits nothing at all. Both were measured on a consumer, where the projected content
stayed mounted for good inside a hidden panel because \`closeEnd\` never fired to release it.

**The page scroll is locked while a sheet is open** — the one deliberate divergence from \`Dialog\`. A dialog
covers a small part of the viewport and locks nothing; a sheet covers a whole edge of it, so a wheel or touch
drag scrolling the page behind it would be disorienting. The lock is counted (\`openSheets\`), so stacked sheets
restore the previous value only once, at the last close — and it compensates for the scrollbar it removes with
an equal \`padding-right\`, so a consumer's width-based media query (a \`BreakpointObserverService\` mobile/desktop
split, say) never observes a spurious viewport-width change from opening one.

## Recipes [#recipes]

### The four sides [#the-four-sides]

<CodeSample id="sheet-sides" title="Switching side and size at runtime">
  <Lang value="angular">
    \`\`\`ts title="sample.component.ts"
    import { Component, signal } from "@angular/core";
    import {
      ButtonComponent,
      DialogTitleComponent,
      SheetBodyComponent,
      SheetComponent,
      SheetHeaderComponent,
    } from "@sinequa/galactik";

    type Side = "left" | "right" | "top" | "bottom";

    @Component({
      selector: "sample-component",
      imports: [SheetComponent, SheetHeaderComponent, SheetBodyComponent, DialogTitleComponent, ButtonComponent],
      template: \`
        @for (s of sides; track s) {
          <button variant="secondary" size="md" (click)="side.set(s)">{{ s }}</button>
        }
        <button variant="secondary" size="md" (click)="panel.open()">Open from {{ side() }}</button>

        <Sheet #panel="sheet" [side]="side()" size="md">
          <SheetHeader closeLabel="Close">
            <DialogTitle>Anchored {{ side() }}</DialogTitle>
          </SheetHeader>
          <SheetBody>
            <p class="modal-body-text">A left/right panel is sized by its width, a top/bottom one by its height.</p>
          </SheetBody>
        </Sheet>
      \`,
    })
    export class SampleComponent {
      protected readonly sides: Side[] = ["left", "right", "top", "bottom"];
      protected readonly side = signal<Side>("right");
    }
    \`\`\`
  </Lang>
</CodeSample>

### A footer with actions [#a-footer-with-actions]

\`SheetFooter\` is a right-aligned action row on a tinted band, pinned below the scrollable body. Every close
path — a footer button, the header's close button, \`Escape\`, a scrim click — lands on the same \`closed\` output.

<CodeSample id="sheet-footer" title="Filters panel with Cancel/Apply">
  <Lang value="angular">
    \`\`\`ts title="sample.component.ts"
    import { Component } from "@angular/core";
    import {
      ButtonComponent,
      type DialogEvent,
      DialogTitleComponent,
      SheetBodyComponent,
      SheetComponent,
      SheetFooterComponent,
      SheetHeaderComponent,
    } from "@sinequa/galactik";

    @Component({
      selector: "sample-component",
      imports: [
        SheetComponent,
        SheetHeaderComponent,
        SheetBodyComponent,
        SheetFooterComponent,
        DialogTitleComponent,
        ButtonComponent,
      ],
      template: \`
        <button variant="secondary" size="md" (click)="panel.open()">Edit filters</button>

        <Sheet #panel="sheet" side="right" size="md" (closed)="onClosed($event)">
          <SheetHeader closeLabel="Close">
            <DialogTitle>Filters</DialogTitle>
          </SheetHeader>
          <SheetBody>
            <p class="modal-body-text">Narrow the result set.</p>
          </SheetBody>
          <SheetFooter>
            <button variant="secondary" size="md" (click)="panel.cancel()">Cancel</button>
            <button variant="primary" size="md" (click)="panel.close('dialog-confirm')">Apply</button>
          </SheetFooter>
        </Sheet>
      \`,
    })
    export class SampleComponent {
      protected onClosed(event: DialogEvent) {
        console.log("Sheet closed with", event);
      }
    }
    \`\`\`
  </Lang>
</CodeSample>

### A panel with no visible title [#a-panel-with-no-visible-title]

A sheet still needs an accessible name with no heading in the design. \`ariaLabel\` provides it directly and
takes precedence over \`labelledby\` and over any projected title; \`closeButton\` floats a close affordance for a
full-bleed panel that carries no \`SheetHeader\` at all.

<CodeSample id="sheet-no-title" title="A full-bleed action tray">
  <Lang value="angular">
    \`\`\`ts title="sample.component.ts"
    import { Component } from "@angular/core";
    import { ButtonComponent, SheetBodyComponent, SheetComponent } from "@sinequa/galactik";

    @Component({
      selector: "sample-component",
      imports: [SheetComponent, SheetBodyComponent, ButtonComponent],
      template: \`
        <button variant="secondary" size="md" (click)="panel.open()">Quick actions</button>

        <Sheet #panel="sheet" side="bottom" size="sm" ariaLabel="Quick actions" [closeButton]="true" closeLabel="Close quick actions">
          <SheetBody>
            <button variant="secondary" size="md">Share</button>
            <button variant="secondary" size="md">Export</button>
          </SheetBody>
        </Sheet>
      \`,
    })
    export class SampleComponent {}
    \`\`\`
  </Lang>
</CodeSample>

### Returning a value — \`createCallable\` [#returning-a-value--createcallable]

A sheet that answers a question — pick a collection, confirm an export — opens imperatively and resolves,
exactly like a callable dialog: \`createCallable\` takes any standalone component, and nothing in that path
requires a \`<dialog>\` element, so a \`Sheet\` works with it unchanged. Wire \`end()\` to \`closeEnd\` rather than to
the click that closes the panel — that is what lets the exit animation play before the component is destroyed.

<CodeSample id="sheet-callable" title="Picking a collection, awaited">
  <Lang value="angular">
    \`\`\`ts title="pick-collection.sheet.ts"
    import { afterNextRender, Component, viewChild } from "@angular/core";
    import {
      createCallable,
      DialogTitleComponent,
      injectCallRef,
      SheetBodyComponent,
      SheetComponent,
      SheetFooterComponent,
      SheetHeaderComponent,
    } from "@sinequa/galactik";

    @Component({
      selector: "pick-collection-sheet",
      imports: [SheetComponent, SheetHeaderComponent, SheetBodyComponent, SheetFooterComponent, DialogTitleComponent],
      template: \`
        <Sheet #panel side="right" size="sm" (closeEnd)="call.end(picked)">
          <SheetHeader closeLabel="Close">
            <DialogTitle>{{ call.props().title }}</DialogTitle>
          </SheetHeader>

          <SheetBody>
            @for (name of call.props().collections; track name) {
              <button type="button" (click)="choose(name)">{{ name }}</button>
            }
          </SheetBody>

          <SheetFooter>
            <button type="button" (click)="panel().close()">Cancel</button>
          </SheetFooter>
        </Sheet>
      \`,
    })
    export class PickCollectionSheet {
      protected readonly call = injectCallRef<{ title: string; collections: string[] }, string | undefined>();
      protected readonly panel = viewChild.required(SheetComponent);
      protected picked: string | undefined;

      constructor() {
        // The component is created already "open" — nothing else would show it.
        afterNextRender(() => this.panel().open());
      }

      protected choose(name: string) {
        this.picked = name;
        this.panel().close();
      }
    }

    export const PickCollection = createCallable(PickCollectionSheet);
    \`\`\`
  </Lang>
</CodeSample>

Cancelling resolves with \`undefined\`, since \`picked\` was never set — the promise always settles, whichever way
the panel closed, \`Escape\` and a scrim click included. Reach for this only when the panel's *purpose* is to
produce an answer for its caller; a panel driven by state that lives elsewhere (a preview bound to the current
selection) has no result to await, and a declarative \`<Sheet>\` fits better there.

## Options [#options]

<TypeTable
  type="{
  side: {
    type: '&#x22;left&#x22; | &#x22;right&#x22; | &#x22;top&#x22; | &#x22;bottom&#x22;',
    default: '&#x22;right&#x22;',
    description: &#x22;Edge the panel is anchored to. Drives the inset, the size axis, the border, the corners and the slide direction.&#x22;,
  },
  size: {
    type: '&#x22;sm&#x22; | &#x22;md&#x22; | &#x22;lg&#x22; | &#x22;xl&#x22; | &#x22;full&#x22; | &#x22;screen&#x22;',
    default: '&#x22;md&#x22;',
    description: &#x22;Extent along the axis side implies — a width for left/right, a height for top/bottom. See the table above.&#x22;,
  },
  labelledby: {
    type: &#x22;string&#x22;,
    description: &#x22;Explicit aria-labelledby; otherwise falls back to the id published by a projected DialogTitle.&#x22;,
  },
  ariaLabel: {
    type: &#x22;string&#x22;,
    description: &#x22;Accessible name for a panel with no visible title. Takes precedence over labelledby and any projected title.&#x22;,
  },
  dismissible: {
    type: &#x22;boolean&#x22;,
    default: &#x22;true&#x22;,
    description: &#x22;Whether a click on the scrim closes the sheet. Escape closes it either way — see Pitfalls.&#x22;,
  },
  closeButton: {
    type: &#x22;boolean&#x22;,
    default: &#x22;false&#x22;,
    description: &#x22;Floats a close button over the panel, for a full-bleed sheet with no SheetHeader to carry one.&#x22;,
  },
  closeLabel: {
    type: &#x22;string&#x22;,
    default: '&#x22;Close&#x22;',
    description: &#x22;Accessible name of the close buttons: the floating one, and every SheetHeader's unless it sets its own closeLabel. Its icon is decorative — translate this.&#x22;,
  },
  class: {
    type: &#x22;string&#x22;,
    description: &#x22;Additional CSS classes, merged via cn(), onto the <dialog> itself.&#x22;,
  },
}"
/>

\`closed\` emits a \`DialogEvent\` once per close, however triggered. \`closeEnd\` emits once the exit animation has
settled and the content has left the DOM — use it, not \`closed\`, to release anything rendered inside the
panel.

## Pitfalls [#pitfalls]

<Accordions>
  <Accordion title="A panel with no title is announced as a bare &#x22;dialog&#x22; by screen readers">
    \`Sheet\` invents no default accessible name. Project a \`DialogTitle\` into \`SheetHeader\`, or set \`ariaLabel\` (or
    \`labelledby\`) — one of the three is required for an accessible sheet, and this is the single most common way
    to ship one that is not.
  </Accordion>

  <Accordion title="Escape still closes the sheet even with [dismissible]=&#x22;false&#x22;">
    Expected. \`dismissible\` only neutralizes the scrim click — \`Escape\` is native \`<dialog>\` behavior, and the
    component does not fight it. Suppressing \`Escape\` would trap a keyboard user inside the panel, which is worse
    than the dismissal you were trying to prevent.
  </Accordion>

  <Accordion title="A form inside the sheet resets every time the panel reopens">
    The projected tree is destroyed once the exit animation ends, so any state held in a component inside the body
    starts over on the next \`open()\`. Keep state that must survive a close in the host component, not in a child
    mounted only while the sheet is open.
  </Accordion>

  <Accordion title="Content briefly stays visible, or a selection driving the panel is never released">
    If you release resources or reset selection state in response to \`(closed)\`, do it in \`(closeEnd)\` instead.
    \`closed\` fires when closing **starts** — reacting to it by dropping the content a consumer renders inside the
    panel empties it while it is still sliding off-screen. \`closeEnd\` fires once the exit animation has actually
    settled (immediately, under reduced motion).
  </Accordion>

  <Accordion title="A second scrollbar, in the browser's default style, next to the list's own">
    \`SheetBody\` is \`overflow-y-auto\`. When the body holds a list that scrolls by itself (a panel also used inline, with
    \`overflow-y-auto\` on its list), the list only overflows if its wrapper has the height of the body. Without it the
    list grows to its content, the body scrolls instead, and two scrollbars show. Make the body inert and the wrapper fill it:

    \`\`\`html
    <SheetBody class="overflow-hidden!">
      <div class="flex min-h-0 flex-1 flex-col"><!-- header --><ul class="min-h-0 flex-1 overflow-y-auto">…</ul></div>
    </SheetBody>
    \`\`\`

    The \`!\` is needed: the sheet styles \`.sheet-body\` from its own root, which beats a plain \`overflow-hidden\` on the body.
    Give every scroller the galactik scrollbar, \`[scrollbar-width:thin] [scrollbar-color:color-mix(in_srgb,currentColor_40%,transparent)_transparent]\` (on \`SheetBody\` itself when it is the one that scrolls).
  </Accordion>

  <Accordion title="Tinting the sheet leaves its title and close button in the old colours">
    The surface, the title and the close button read \`--layer-page-*\` and \`--font-primary-muted\` on their own. Setting
    \`class="bg-(--x) text-(--y)"\` on the \`Sheet\` recolours the surface and the text only: add
    \`[&_.modal-title]:text-(--y)\`, \`[&_.sheet-close]:text-(--z)\` and the hover pair, or a panel tinted for a dark
    surface shows dark text on it. \`Sidebar\` tints its own sheet this way with \`--sidebar\` and \`--sidebar-foreground\`.
  </Accordion>

  <Accordion title="Two different Sheet components, same class names">
    \`@sinequa/ui\` ships its own \`Sheet\` (a Radix-style tree of \`sheet-root\`/\`sheet-content\`/… driven by a
    \`SheetService\`, no native \`<dialog>\` underneath) exporting the very same class names —
    \`SheetComponent\`/\`SheetHeaderComponent\`/\`SheetFooterComponent\` — and, critically, its root selector is the bare
    \`sheet\`, which also matches Galactik's \`Sheet, sheet\` selector pattern. That collision is why this \`Sheet\` has
    **no lowercase \`sheet\` alias yet**: importing both into the same template makes two components fight over one
    element. Always check the import path, and never import a \`Sheet*\`/\`[sheetClose]\`/\`[sheetTrigger]\` symbol from
    \`@sinequa/ui\` in a file that also uses this one.
  </Accordion>
</Accordions>

## What's next [#whats-next]

<Cards>
  <Card title="Dialog" href="/galactik/overlay/dialog">
    The tokens, close events and imperative call/result API this component shares with Sheet.
  </Card>

  <Card title="Menu" href="/galactik/overlay/menu">
    An accessible dropdown/contextual menu, itself built as a popover.
  </Card>
</Cards>
`,a={contents:[{heading:void 0,content:"Filters sliding in from the right, a navigation panel from the left, a mobile action tray from the bottom —\n`Sheet` is that edge-anchored panel. It is built on a native `<dialog>` opened with `showModal()`, exactly as\nDialog is: a sheet **is** a modal dialog, only its geometry differs, so both share the same\n`DIALOG_REF`/`MODAL_LABEL` tokens and the same `DialogEvent` close events."},{heading:void 0,content:'Unlike `Dialog`, `Sheet` has no inner content element: the `<dialog>` itself carries the surface, the geometry\nand the animation. A native modal `<dialog>` already exposes `role="dialog"` and `aria-modal="true"`, so an\ninner element repeating them would put a second, redundant dialog in the accessibility tree — and the element\nthat animates has to be the one the component owns, which projected content is not.'},{heading:`minimal-example`,content:'`#panel="sheet"` reads `SheetComponent` off its `exportAs`, then `open()` (an alias for `showModal()`) shows it.\nThere is no intermediate content element — `SheetHeader`/`SheetBody` project straight into `<Sheet>`.'},{heading:`how-it-works`,content:"`side` is what distinguishes a sheet from a dialog: it drives the inset, the size axis (a **width** for\n`left`/`right`, a **height** for `top`/`bottom`), the border, the rounded corners (the two corners flush\nagainst the viewport stay square) and the slide direction, all from the one input."},{heading:`how-it-works`,content:"`size`"},{heading:`how-it-works`,content:"`left` / `right` (width)"},{heading:`how-it-works`,content:"`top` / `bottom` (height)"},{heading:`how-it-works`,content:"`sm`"},{heading:`how-it-works`,content:`400px`},{heading:`how-it-works`,content:`25% of the viewport`},{heading:`how-it-works`,content:"`md&#x60; &#x2A;(default)*"},{heading:`how-it-works`,content:`520px`},{heading:`how-it-works`,content:`33% of the viewport`},{heading:`how-it-works`,content:"`lg`"},{heading:`how-it-works`,content:`720px`},{heading:`how-it-works`,content:`50% of the viewport`},{heading:`how-it-works`,content:"`xl`"},{heading:`how-it-works`,content:`960px`},{heading:`how-it-works`,content:`75% of the viewport`},{heading:`how-it-works`,content:"`full`"},{heading:`how-it-works`,content:"`100dvw` minus a gutter"},{heading:`how-it-works`,content:"`100dvh` minus a gutter"},{heading:`how-it-works`,content:"`screen`"},{heading:`how-it-works`,content:"`100dvw`"},{heading:`how-it-works`,content:"`100dvh`"},{heading:`how-it-works`,content:`Opening and closing both come from the same two CSS declarations — no keyframes, no JavaScript timer:`},{heading:`how-it-works`,content:"`getAnimations()` rather than a `transitionend` listener: a transition that is **interrupted** emits\n`transitioncancel`, never `transitionend`, and one that never starts — under `prefers-reduced-motion`, where\nevery duration is zero — emits nothing at all. Both were measured on a consumer, where the projected content\nstayed mounted for good inside a hidden panel because `closeEnd` never fired to release it."},{heading:`how-it-works`,content:"**The page scroll is locked while a sheet is open** — the one deliberate divergence from `Dialog`. A dialog\ncovers a small part of the viewport and locks nothing; a sheet covers a whole edge of it, so a wheel or touch\ndrag scrolling the page behind it would be disorienting. The lock is counted (`openSheets`), so stacked sheets\nrestore the previous value only once, at the last close — and it compensates for the scrollbar it removes with\nan equal `padding-right`, so a consumer's width-based media query (a `BreakpointObserverService` mobile/desktop\nsplit, say) never observes a spurious viewport-width change from opening one."},{heading:`a-footer-with-actions`,content:"`SheetFooter` is a right-aligned action row on a tinted band, pinned below the scrollable body. Every close\npath — a footer button, the header's close button, `Escape`, a scrim click — lands on the same `closed` output."},{heading:`a-panel-with-no-visible-title`,content:"A sheet still needs an accessible name with no heading in the design. `ariaLabel` provides it directly and\ntakes precedence over `labelledby` and over any projected title; `closeButton` floats a close affordance for a\nfull-bleed panel that carries no `SheetHeader` at all."},{heading:`returning-a-value--createcallable`,content:"A sheet that answers a question — pick a collection, confirm an export — opens imperatively and resolves,\nexactly like a callable dialog: `createCallable` takes any standalone component, and nothing in that path\nrequires a `<dialog>` element, so a `Sheet` works with it unchanged. Wire `end()` to `closeEnd` rather than to\nthe click that closes the panel — that is what lets the exit animation play before the component is destroyed."},{heading:`returning-a-value--createcallable`,content:"Cancelling resolves with `undefined`, since `picked` was never set — the promise always settles, whichever way\nthe panel closed, `Escape` and a scrim click included. Reach for this only when the panel's *purpose* is to\nproduce an answer for its caller; a panel driven by state that lives elsewhere (a preview bound to the current\nselection) has no result to await, and a declarative `<Sheet>` fits better there."},{heading:`options`,content:`<TypeTable
  type="{
  side: {
    type: '&#x22;left&#x22; | &#x22;right&#x22; | &#x22;top&#x22; | &#x22;bottom&#x22;',
    default: '&#x22;right&#x22;',
    description: &#x22;Edge the panel is anchored to. Drives the inset, the size axis, the border, the corners and the slide direction.&#x22;,
  },
  size: {
    type: '&#x22;sm&#x22; | &#x22;md&#x22; | &#x22;lg&#x22; | &#x22;xl&#x22; | &#x22;full&#x22; | &#x22;screen&#x22;',
    default: '&#x22;md&#x22;',
    description: &#x22;Extent along the axis side implies — a width for left/right, a height for top/bottom. See the table above.&#x22;,
  },
  labelledby: {
    type: &#x22;string&#x22;,
    description: &#x22;Explicit aria-labelledby; otherwise falls back to the id published by a projected DialogTitle.&#x22;,
  },
  ariaLabel: {
    type: &#x22;string&#x22;,
    description: &#x22;Accessible name for a panel with no visible title. Takes precedence over labelledby and any projected title.&#x22;,
  },
  dismissible: {
    type: &#x22;boolean&#x22;,
    default: &#x22;true&#x22;,
    description: &#x22;Whether a click on the scrim closes the sheet. Escape closes it either way — see Pitfalls.&#x22;,
  },
  closeButton: {
    type: &#x22;boolean&#x22;,
    default: &#x22;false&#x22;,
    description: &#x22;Floats a close button over the panel, for a full-bleed sheet with no SheetHeader to carry one.&#x22;,
  },
  closeLabel: {
    type: &#x22;string&#x22;,
    default: '&#x22;Close&#x22;',
    description: &#x22;Accessible name of the close buttons: the floating one, and every SheetHeader's unless it sets its own closeLabel. Its icon is decorative — translate this.&#x22;,
  },
  class: {
    type: &#x22;string&#x22;,
    description: &#x22;Additional CSS classes, merged via cn(), onto the <dialog> itself.&#x22;,
  },
}"
/>`},{heading:`options`,content:"`closed` emits a `DialogEvent` once per close, however triggered. `closeEnd` emits once the exit animation has\nsettled and the content has left the DOM — use it, not `closed`, to release anything rendered inside the\npanel."},{heading:`pitfalls`,content:"`Sheet` invents no default accessible name. Project a `DialogTitle` into `SheetHeader`, or set `ariaLabel` (or\n`labelledby`) — one of the three is required for an accessible sheet, and this is the single most common way\nto ship one that is not."},{heading:`pitfalls`,content:"Expected. `dismissible` only neutralizes the scrim click — `Escape` is native `<dialog>` behavior, and the\ncomponent does not fight it. Suppressing `Escape` would trap a keyboard user inside the panel, which is worse\nthan the dismissal you were trying to prevent."},{heading:`pitfalls`,content:`The projected tree is destroyed once the exit animation ends, so any state held in a component inside the body
starts over on the next \`open()\`. Keep state that must survive a close in the host component, not in a child
mounted only while the sheet is open.`},{heading:`pitfalls`,content:"If you release resources or reset selection state in response to `(closed)`, do it in `(closeEnd)` instead.\n`closed` fires when closing **starts** — reacting to it by dropping the content a consumer renders inside the\npanel empties it while it is still sliding off-screen. `closeEnd` fires once the exit animation has actually\nsettled (immediately, under reduced motion)."},{heading:`pitfalls`,content:"`SheetBody` is `overflow-y-auto`. When the body holds a list that scrolls by itself (a panel also used inline, with\n`overflow-y-auto` on its list), the list only overflows if its wrapper has the height of the body. Without it the\nlist grows to its content, the body scrolls instead, and two scrollbars show. Make the body inert and the wrapper fill it:"},{heading:`pitfalls`,content:"The `!` is needed: the sheet styles `.sheet-body` from its own root, which beats a plain `overflow-hidden` on the body.\nGive every scroller the galactik scrollbar, `[scrollbar-width:thin] [scrollbar-color:color-mix(in_srgb,currentColor_40%,transparent)_transparent]` (on `SheetBody` itself when it is the one that scrolls)."},{heading:`pitfalls`,content:'The surface, the title and the close button read `--layer-page-*` and `--font-primary-muted` on their own. Setting\n`class="bg-(--x) text-(--y)"` on the `Sheet` recolours the surface and the text only: add\n`[&_.modal-title]:text-(--y)`, `[&_.sheet-close]:text-(--z)` and the hover pair, or a panel tinted for a dark\nsurface shows dark text on it. `Sidebar` tints its own sheet this way with `--sidebar` and `--sidebar-foreground`.'},{heading:`pitfalls`,content:"`@sinequa/ui` ships its own `Sheet` (a Radix-style tree of `sheet-root`/`sheet-content`/… driven by a\n`SheetService`, no native `<dialog>` underneath) exporting the very same class names —\n`SheetComponent`/`SheetHeaderComponent`/`SheetFooterComponent` — and, critically, its root selector is the bare\n`sheet`, which also matches Galactik's `Sheet, sheet` selector pattern. That collision is why this `Sheet` has\n**no lowercase `sheet` alias yet**: importing both into the same template makes two components fight over one\nelement. Always check the import path, and never import a `Sheet*`/`[sheetClose]`/`[sheetTrigger]` symbol from\n`@sinequa/ui` in a file that also uses this one."},{heading:`whats-next`,content:`The tokens, close events and imperative call/result API this component shares with Sheet.`},{heading:`whats-next`,content:`An accessible dropdown/contextual menu, itself built as a popover.`}],headings:[{id:`minimal-example`,content:`Minimal example`},{id:`how-it-works`,content:`How it works`},{id:`recipes`,content:`Recipes`},{id:`the-four-sides`,content:`The four sides`},{id:`a-footer-with-actions`,content:`A footer with actions`},{id:`a-panel-with-no-visible-title`,content:`A panel with no visible title`},{id:`returning-a-value--createcallable`,content:"Returning a value — `createCallable`"},{id:`options`,content:`Options`},{id:`pitfalls`,content:`Pitfalls`},{id:`whats-next`,content:`What's next`}]},o=[{depth:2,url:`#minimal-example`,title:(0,n.jsx)(n.Fragment,{children:`Minimal example`})},{depth:2,url:`#how-it-works`,title:(0,n.jsx)(n.Fragment,{children:`How it works`})},{depth:2,url:`#recipes`,title:(0,n.jsx)(n.Fragment,{children:`Recipes`})},{depth:3,url:`#the-four-sides`,title:(0,n.jsx)(n.Fragment,{children:`The four sides`})},{depth:3,url:`#a-footer-with-actions`,title:(0,n.jsx)(n.Fragment,{children:`A footer with actions`})},{depth:3,url:`#a-panel-with-no-visible-title`,title:(0,n.jsx)(n.Fragment,{children:`A panel with no visible title`})},{depth:3,url:`#returning-a-value--createcallable`,title:(0,n.jsxs)(n.Fragment,{children:[`Returning a value — `,(0,n.jsx)(`code`,{children:`createCallable`})]})},{depth:2,url:`#options`,title:(0,n.jsx)(n.Fragment,{children:`Options`})},{depth:2,url:`#pitfalls`,title:(0,n.jsx)(n.Fragment,{children:`Pitfalls`})},{depth:2,url:`#whats-next`,title:(0,n.jsx)(n.Fragment,{children:`What's next`})}];function s(e){let t={a:`a`,code:`code`,em:`em`,h2:`h2`,h3:`h3`,p:`p`,pre:`pre`,span:`span`,strong:`strong`,table:`table`,tbody:`tbody`,td:`td`,th:`th`,thead:`thead`,tr:`tr`,...e.components},{Accordion:r,Accordions:i,Callout:a,Card:o,Cards:s,CodeSample:c,Lang:u,Mermaid:d,TypeTable:f}=t;return r||l(`Accordion`,!0),i||l(`Accordions`,!0),a||l(`Callout`,!0),o||l(`Card`,!0),s||l(`Cards`,!0),c||l(`CodeSample`,!0),u||l(`Lang`,!0),d||l(`Mermaid`,!0),f||l(`TypeTable`,!0),(0,n.jsxs)(n.Fragment,{children:[(0,n.jsxs)(t.p,{children:[`Filters sliding in from the right, a navigation panel from the left, a mobile action tray from the bottom —
`,(0,n.jsx)(t.code,{children:`Sheet`}),` is that edge-anchored panel. It is built on a native `,(0,n.jsx)(t.code,{children:`<dialog>`}),` opened with `,(0,n.jsx)(t.code,{children:`showModal()`}),`, exactly as
`,(0,n.jsx)(t.a,{href:`/galactik/overlay/dialog`,children:`Dialog`}),` is: a sheet `,(0,n.jsx)(t.strong,{children:`is`}),` a modal dialog, only its geometry differs, so both share the same
`,(0,n.jsx)(t.code,{children:`DIALOG_REF`}),`/`,(0,n.jsx)(t.code,{children:`MODAL_LABEL`}),` tokens and the same `,(0,n.jsx)(t.code,{children:`DialogEvent`}),` close events.`]}),`
`,(0,n.jsx)(a,{title:`Concept — the dialog *is* the panel`,children:(0,n.jsxs)(t.p,{children:[`Unlike `,(0,n.jsx)(t.code,{children:`Dialog`}),`, `,(0,n.jsx)(t.code,{children:`Sheet`}),` has no inner content element: the `,(0,n.jsx)(t.code,{children:`<dialog>`}),` itself carries the surface, the geometry
and the animation. A native modal `,(0,n.jsx)(t.code,{children:`<dialog>`}),` already exposes `,(0,n.jsx)(t.code,{children:`role="dialog"`}),` and `,(0,n.jsx)(t.code,{children:`aria-modal="true"`}),`, so an
inner element repeating them would put a second, redundant dialog in the accessibility tree — and the element
that animates has to be the one the component owns, which projected content is not.`]})}),`
`,(0,n.jsx)(t.h2,{id:`minimal-example`,children:`Minimal example`}),`
`,(0,n.jsx)(c,{id:`sheet-basic`,title:`A right-hand panel, opened from a button`,children:(0,n.jsx)(u,{value:`angular`,children:(0,n.jsx)(n.Fragment,{children:(0,n.jsx)(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-light":`#24292e`,"--shiki-dark":`#e1e4e8`,"--shiki-light-bg":`#fff`,"--shiki-dark-bg":`#24292e`},tabIndex:`0`,title:`sample.component.ts`,icon:`<svg viewBox="0 0 24 24"><path d="M1.125 0C.502 0 0 .502 0 1.125v21.75C0 23.498.502 24 1.125 24h21.75c.623 0 1.125-.502 1.125-1.125V1.125C24 .502 23.498 0 22.875 0zm17.363 9.75c.612 0 1.154.037 1.627.111a6.38 6.38 0 0 1 1.306.34v2.458a3.95 3.95 0 0 0-.643-.361 5.093 5.093 0 0 0-.717-.26 5.453 5.453 0 0 0-1.426-.2c-.3 0-.573.028-.819.086a2.1 2.1 0 0 0-.623.242c-.17.104-.3.229-.393.374a.888.888 0 0 0-.14.49c0 .196.053.373.156.529.104.156.252.304.443.444s.423.276.696.41c.273.135.582.274.926.416.47.197.892.407 1.266.628.374.222.695.473.963.753.268.279.472.598.614.957.142.359.214.776.214 1.253 0 .657-.125 1.21-.373 1.656a3.033 3.033 0 0 1-1.012 1.085 4.38 4.38 0 0 1-1.487.596c-.566.12-1.163.18-1.79.18a9.916 9.916 0 0 1-1.84-.164 5.544 5.544 0 0 1-1.512-.493v-2.63a5.033 5.033 0 0 0 3.237 1.2c.333 0 .624-.03.872-.09.249-.06.456-.144.623-.25.166-.108.29-.234.373-.38a1.023 1.023 0 0 0-.074-1.089 2.12 2.12 0 0 0-.537-.5 5.597 5.597 0 0 0-.807-.444 27.72 27.72 0 0 0-1.007-.436c-.918-.383-1.602-.852-2.053-1.405-.45-.553-.676-1.222-.676-2.005 0-.614.123-1.141.369-1.582.246-.441.58-.804 1.004-1.089a4.494 4.494 0 0 1 1.47-.629 7.536 7.536 0 0 1 1.77-.201zm-15.113.188h9.563v2.166H9.506v9.646H6.789v-9.646H3.375z" fill="currentColor" /></svg>`,children:(0,n.jsxs)(t.code,{children:[(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`import`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` { Component } `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`from`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:` "@angular/core"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`;`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`import`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` {`})]}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`  ButtonComponent,`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`  DialogTitleComponent,`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`  SheetBodyComponent,`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`  SheetComponent,`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`  SheetHeaderComponent,`})}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`} `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`from`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:` "@sinequa/galactik"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`;`})]}),`
`,(0,n.jsx)(t.span,{className:`line`}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`@`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:`Component`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`({`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`  selector: `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`"sample-component"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`,`})]}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`  imports: [SheetComponent, SheetHeaderComponent, SheetBodyComponent, DialogTitleComponent, ButtonComponent],`})}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`  template: `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:"`"})]}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`    <button variant="secondary" size="md" (click)="panel.open()">Open panel</button>`})}),`
`,(0,n.jsx)(t.span,{className:`line`}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`    <Sheet #panel="sheet" side="right" size="md">`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`      <SheetHeader closeLabel="Close panel">`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`        <DialogTitle>Document details</DialogTitle>`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`      </SheetHeader>`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`      <SheetBody>`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`        <p class="modal-body-text">Everything you never wanted to know about this document.</p>`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`      </SheetBody>`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`    </Sheet>`})}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:"  `"}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`,`})]}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`})`})}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`export`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:` class`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:` SampleComponent`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` {}`})]})]})})})})}),`
`,(0,n.jsxs)(t.p,{children:[(0,n.jsx)(t.code,{children:`#panel="sheet"`}),` reads `,(0,n.jsx)(t.code,{children:`SheetComponent`}),` off its `,(0,n.jsx)(t.code,{children:`exportAs`}),`, then `,(0,n.jsx)(t.code,{children:`open()`}),` (an alias for `,(0,n.jsx)(t.code,{children:`showModal()`}),`) shows it.
There is no intermediate content element — `,(0,n.jsx)(t.code,{children:`SheetHeader`}),`/`,(0,n.jsx)(t.code,{children:`SheetBody`}),` project straight into `,(0,n.jsx)(t.code,{children:`<Sheet>`}),`.`]}),`
`,(0,n.jsx)(t.h2,{id:`how-it-works`,children:`How it works`}),`
`,(0,n.jsxs)(t.p,{children:[(0,n.jsx)(t.code,{children:`side`}),` is what distinguishes a sheet from a dialog: it drives the inset, the size axis (a `,(0,n.jsx)(t.strong,{children:`width`}),` for
`,(0,n.jsx)(t.code,{children:`left`}),`/`,(0,n.jsx)(t.code,{children:`right`}),`, a `,(0,n.jsx)(t.strong,{children:`height`}),` for `,(0,n.jsx)(t.code,{children:`top`}),`/`,(0,n.jsx)(t.code,{children:`bottom`}),`), the border, the rounded corners (the two corners flush
against the viewport stay square) and the slide direction, all from the one input.`]}),`
`,(0,n.jsxs)(t.table,{children:[(0,n.jsx)(t.thead,{children:(0,n.jsxs)(t.tr,{children:[(0,n.jsx)(t.th,{children:(0,n.jsx)(t.code,{children:`size`})}),(0,n.jsxs)(t.th,{children:[(0,n.jsx)(t.code,{children:`left`}),` / `,(0,n.jsx)(t.code,{children:`right`}),` (width)`]}),(0,n.jsxs)(t.th,{children:[(0,n.jsx)(t.code,{children:`top`}),` / `,(0,n.jsx)(t.code,{children:`bottom`}),` (height)`]})]})}),(0,n.jsxs)(t.tbody,{children:[(0,n.jsxs)(t.tr,{children:[(0,n.jsx)(t.td,{children:(0,n.jsx)(t.code,{children:`sm`})}),(0,n.jsx)(t.td,{children:`400px`}),(0,n.jsx)(t.td,{children:`25% of the viewport`})]}),(0,n.jsxs)(t.tr,{children:[(0,n.jsxs)(t.td,{children:[(0,n.jsx)(t.code,{children:`md`}),` `,(0,n.jsx)(t.em,{children:`(default)`})]}),(0,n.jsx)(t.td,{children:`520px`}),(0,n.jsx)(t.td,{children:`33% of the viewport`})]}),(0,n.jsxs)(t.tr,{children:[(0,n.jsx)(t.td,{children:(0,n.jsx)(t.code,{children:`lg`})}),(0,n.jsx)(t.td,{children:`720px`}),(0,n.jsx)(t.td,{children:`50% of the viewport`})]}),(0,n.jsxs)(t.tr,{children:[(0,n.jsx)(t.td,{children:(0,n.jsx)(t.code,{children:`xl`})}),(0,n.jsx)(t.td,{children:`960px`}),(0,n.jsx)(t.td,{children:`75% of the viewport`})]}),(0,n.jsxs)(t.tr,{children:[(0,n.jsx)(t.td,{children:(0,n.jsx)(t.code,{children:`full`})}),(0,n.jsxs)(t.td,{children:[(0,n.jsx)(t.code,{children:`100dvw`}),` minus a gutter`]}),(0,n.jsxs)(t.td,{children:[(0,n.jsx)(t.code,{children:`100dvh`}),` minus a gutter`]})]}),(0,n.jsxs)(t.tr,{children:[(0,n.jsx)(t.td,{children:(0,n.jsx)(t.code,{children:`screen`})}),(0,n.jsx)(t.td,{children:(0,n.jsx)(t.code,{children:`100dvw`})}),(0,n.jsx)(t.td,{children:(0,n.jsx)(t.code,{children:`100dvh`})})]})]})]}),`
`,(0,n.jsx)(t.p,{children:`Opening and closing both come from the same two CSS declarations — no keyframes, no JavaScript timer:`}),`
`,(0,n.jsx)(d,{svg:`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 813.3249999999996 310.70000000000005" width="813.3249999999996" height="310.70000000000005" style="--bg:var(--color-fd-card);--fg:var(--color-fd-foreground);--line:var(--color-fd-muted-foreground);--accent:var(--color-fd-primary);--muted:var(--color-fd-muted-foreground);--surface:var(--color-fd-secondary);--border:color-mix(in oklab, var(--color-fd-muted-foreground) 70%, var(--color-fd-border))">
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
<polyline class="edge" data-from="A" data-to="B" data-style="solid" data-arrow-start="false" data-arrow-end="true" points="204.96249999999992,44.900000000000006 204.96249999999992,92.9" fill="none" stroke="var(--_line)" stroke-width="1" marker-end="url(#arrowhead)" />
<polyline class="edge" data-from="B" data-to="C" data-style="solid" data-arrow-start="false" data-arrow-end="true" points="204.96249999999992,129.8 204.96249999999992,177.8" fill="none" stroke="var(--_line)" stroke-width="1" marker-end="url(#arrowhead)" />
<polyline class="edge" data-from="D" data-to="E" data-style="solid" data-arrow-start="false" data-arrow-end="true" points="609.1034999999997,44.900000000000006 609.1034999999997,92.9" fill="none" stroke="var(--_line)" stroke-width="1" marker-end="url(#arrowhead)" />
<polyline class="edge" data-from="E" data-to="F" data-style="solid" data-arrow-start="false" data-arrow-end="true" points="609.1034999999997,129.8 609.1034999999997,177.8" fill="none" stroke="var(--_line)" stroke-width="1" marker-end="url(#arrowhead)" />
<polyline class="edge" data-from="F" data-to="G" data-style="solid" data-arrow-start="false" data-arrow-end="true" points="609.1034999999997,214.70000000000002 609.1034999999997,262.70000000000005" fill="none" stroke="var(--_line)" stroke-width="1" marker-end="url(#arrowhead)" />
<g class="node" data-id="A" data-label="showModal()" data-shape="rectangle">
  <rect x="146.56699999999992" y="8" width="116.79099999999998" height="36.900000000000006" rx="0" ry="0" fill="var(--_node-fill)" stroke="var(--_node-stroke)" stroke-width="0.75" />
  <text x="204.96249999999992" y="26.450000000000003" text-anchor="middle" font-size="13" font-weight="500" fill="var(--_text)" dy="4.55">showModal()</text>
</g>
<g class="node" data-id="B" data-label="native dialog opens: top layer, focus trap, ::backdrop" data-shape="rectangle">
  <rect x="33.19399999999996" y="92.9" width="343.5369999999999" height="36.900000000000006" rx="0" ry="0" fill="var(--_node-fill)" stroke="var(--_node-stroke)" stroke-width="0.75" />
  <text x="204.96249999999992" y="111.35000000000001" text-anchor="middle" font-size="13" font-weight="500" fill="var(--_text)" dy="4.55">native dialog opens: top layer, focus trap, ::backdrop</text>
</g>
<g class="node" data-id="C" data-label="@starting-style gives the transition a starting value -&gt; slides in" data-shape="rectangle">
  <rect x="8" y="177.8" width="393.92499999999984" height="36.900000000000006" rx="0" ry="0" fill="var(--_node-fill)" stroke="var(--_node-stroke)" stroke-width="0.75" />
  <text x="204.96249999999992" y="196.25" text-anchor="middle" font-size="13" font-weight="500" fill="var(--_text)" dy="4.55">@starting-style gives the transition a starting value -&gt; slides in</text>
</g>
<g class="node" data-id="D" data-label="close()" data-shape="rectangle">
  <rect x="568.1214999999997" y="8" width="81.964" height="36.900000000000006" rx="0" ry="0" fill="var(--_node-fill)" stroke="var(--_node-stroke)" stroke-width="0.75" />
  <text x="609.1034999999997" y="26.450000000000003" text-anchor="middle" font-size="13" font-weight="500" fill="var(--_text)" dy="4.55">close()</text>
</g>
<g class="node" data-id="E" data-label="display / overlay declared allow-discrete" data-shape="rectangle">
  <rect x="469.56849999999974" y="92.9" width="279.06999999999994" height="36.900000000000006" rx="0" ry="0" fill="var(--_node-fill)" stroke="var(--_node-stroke)" stroke-width="0.75" />
  <text x="609.1034999999997" y="111.35000000000001" text-anchor="middle" font-size="13" font-weight="500" fill="var(--_text)" dy="4.55">display / overlay declared allow-discrete</text>
</g>
<g class="node" data-id="F" data-label="panel stays visible and in the top layer while it slides out" data-shape="rectangle">
  <rect x="429.92499999999984" y="177.8" width="358.35699999999986" height="36.900000000000006" rx="0" ry="0" fill="var(--_node-fill)" stroke="var(--_node-stroke)" stroke-width="0.75" />
  <text x="609.1034999999997" y="196.25" text-anchor="middle" font-size="13" font-weight="500" fill="var(--_text)" dy="4.55">panel stays visible and in the top layer while it slides out</text>
</g>
<g class="node" data-id="G" data-label="getAnimations() + Promise.allSettled -&gt; closeEnd once settled" data-shape="rectangle">
  <rect x="412.88199999999983" y="262.70000000000005" width="392.4429999999998" height="36.900000000000006" rx="0" ry="0" fill="var(--_node-fill)" stroke="var(--_node-stroke)" stroke-width="0.75" />
  <text x="609.1034999999997" y="281.15000000000003" text-anchor="middle" font-size="13" font-weight="500" fill="var(--_text)" dy="4.55">getAnimations() + Promise.allSettled -&gt; closeEnd once settled</text>
</g>
</svg>`,chart:`flowchart TD
    A["showModal()"] --> B["native dialog opens: top layer, focus trap, ::backdrop"]
    B --> C["@starting-style gives the transition a starting value -> slides in"]
    D["close()"] --> E["display / overlay declared allow-discrete"]
    E --> F["panel stays visible and in the top layer while it slides out"]
    F --> G["getAnimations() + Promise.allSettled -> closeEnd once settled"]`}),`
`,(0,n.jsxs)(t.p,{children:[(0,n.jsx)(t.code,{children:`getAnimations()`}),` rather than a `,(0,n.jsx)(t.code,{children:`transitionend`}),` listener: a transition that is `,(0,n.jsx)(t.strong,{children:`interrupted`}),` emits
`,(0,n.jsx)(t.code,{children:`transitioncancel`}),`, never `,(0,n.jsx)(t.code,{children:`transitionend`}),`, and one that never starts — under `,(0,n.jsx)(t.code,{children:`prefers-reduced-motion`}),`, where
every duration is zero — emits nothing at all. Both were measured on a consumer, where the projected content
stayed mounted for good inside a hidden panel because `,(0,n.jsx)(t.code,{children:`closeEnd`}),` never fired to release it.`]}),`
`,(0,n.jsxs)(t.p,{children:[(0,n.jsx)(t.strong,{children:`The page scroll is locked while a sheet is open`}),` — the one deliberate divergence from `,(0,n.jsx)(t.code,{children:`Dialog`}),`. A dialog
covers a small part of the viewport and locks nothing; a sheet covers a whole edge of it, so a wheel or touch
drag scrolling the page behind it would be disorienting. The lock is counted (`,(0,n.jsx)(t.code,{children:`openSheets`}),`), so stacked sheets
restore the previous value only once, at the last close — and it compensates for the scrollbar it removes with
an equal `,(0,n.jsx)(t.code,{children:`padding-right`}),`, so a consumer's width-based media query (a `,(0,n.jsx)(t.code,{children:`BreakpointObserverService`}),` mobile/desktop
split, say) never observes a spurious viewport-width change from opening one.`]}),`
`,(0,n.jsx)(t.h2,{id:`recipes`,children:`Recipes`}),`
`,(0,n.jsx)(t.h3,{id:`the-four-sides`,children:`The four sides`}),`
`,(0,n.jsx)(c,{id:`sheet-sides`,title:`Switching side and size at runtime`,children:(0,n.jsx)(u,{value:`angular`,children:(0,n.jsx)(n.Fragment,{children:(0,n.jsx)(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-light":`#24292e`,"--shiki-dark":`#e1e4e8`,"--shiki-light-bg":`#fff`,"--shiki-dark-bg":`#24292e`},tabIndex:`0`,title:`sample.component.ts`,icon:`<svg viewBox="0 0 24 24"><path d="M1.125 0C.502 0 0 .502 0 1.125v21.75C0 23.498.502 24 1.125 24h21.75c.623 0 1.125-.502 1.125-1.125V1.125C24 .502 23.498 0 22.875 0zm17.363 9.75c.612 0 1.154.037 1.627.111a6.38 6.38 0 0 1 1.306.34v2.458a3.95 3.95 0 0 0-.643-.361 5.093 5.093 0 0 0-.717-.26 5.453 5.453 0 0 0-1.426-.2c-.3 0-.573.028-.819.086a2.1 2.1 0 0 0-.623.242c-.17.104-.3.229-.393.374a.888.888 0 0 0-.14.49c0 .196.053.373.156.529.104.156.252.304.443.444s.423.276.696.41c.273.135.582.274.926.416.47.197.892.407 1.266.628.374.222.695.473.963.753.268.279.472.598.614.957.142.359.214.776.214 1.253 0 .657-.125 1.21-.373 1.656a3.033 3.033 0 0 1-1.012 1.085 4.38 4.38 0 0 1-1.487.596c-.566.12-1.163.18-1.79.18a9.916 9.916 0 0 1-1.84-.164 5.544 5.544 0 0 1-1.512-.493v-2.63a5.033 5.033 0 0 0 3.237 1.2c.333 0 .624-.03.872-.09.249-.06.456-.144.623-.25.166-.108.29-.234.373-.38a1.023 1.023 0 0 0-.074-1.089 2.12 2.12 0 0 0-.537-.5 5.597 5.597 0 0 0-.807-.444 27.72 27.72 0 0 0-1.007-.436c-.918-.383-1.602-.852-2.053-1.405-.45-.553-.676-1.222-.676-2.005 0-.614.123-1.141.369-1.582.246-.441.58-.804 1.004-1.089a4.494 4.494 0 0 1 1.47-.629 7.536 7.536 0 0 1 1.77-.201zm-15.113.188h9.563v2.166H9.506v9.646H6.789v-9.646H3.375z" fill="currentColor" /></svg>`,children:(0,n.jsxs)(t.code,{children:[(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`import`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` { Component, signal } `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`from`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:` "@angular/core"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`;`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`import`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` {`})]}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`  ButtonComponent,`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`  DialogTitleComponent,`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`  SheetBodyComponent,`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`  SheetComponent,`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`  SheetHeaderComponent,`})}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`} `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`from`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:` "@sinequa/galactik"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`;`})]}),`
`,(0,n.jsx)(t.span,{className:`line`}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`type`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:` Side`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:` =`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:` "left"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:` |`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:` "right"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:` |`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:` "top"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:` |`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:` "bottom"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`;`})]}),`
`,(0,n.jsx)(t.span,{className:`line`}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`@`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:`Component`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`({`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`  selector: `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`"sample-component"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`,`})]}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`  imports: [SheetComponent, SheetHeaderComponent, SheetBodyComponent, DialogTitleComponent, ButtonComponent],`})}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`  template: `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:"`"})]}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`    @for (s of sides; track s) {`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`      <button variant="secondary" size="md" (click)="side.set(s)">{{ s }}</button>`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`    }`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`    <button variant="secondary" size="md" (click)="panel.open()">Open from {{ side() }}</button>`})}),`
`,(0,n.jsx)(t.span,{className:`line`}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`    <Sheet #panel="sheet" [side]="side()" size="md">`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`      <SheetHeader closeLabel="Close">`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`        <DialogTitle>Anchored {{ side() }}</DialogTitle>`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`      </SheetHeader>`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`      <SheetBody>`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`        <p class="modal-body-text">A left/right panel is sized by its width, a top/bottom one by its height.</p>`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`      </SheetBody>`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`    </Sheet>`})}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:"  `"}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`,`})]}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`})`})}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`export`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:` class`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:` SampleComponent`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` {`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`  protected`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:` readonly`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#E36209`,"--shiki-dark":`#FFAB70`},children:` sides`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`:`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:` Side`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`[] `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`=`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` [`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`"left"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`, `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`"right"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`, `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`"top"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`, `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`"bottom"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`];`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`  protected`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:` readonly`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#E36209`,"--shiki-dark":`#FFAB70`},children:` side`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:` =`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:` signal`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`<`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:`Side`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`>(`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`"right"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`);`})]}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`}`})})]})})})})}),`
`,(0,n.jsx)(t.h3,{id:`a-footer-with-actions`,children:`A footer with actions`}),`
`,(0,n.jsxs)(t.p,{children:[(0,n.jsx)(t.code,{children:`SheetFooter`}),` is a right-aligned action row on a tinted band, pinned below the scrollable body. Every close
path — a footer button, the header's close button, `,(0,n.jsx)(t.code,{children:`Escape`}),`, a scrim click — lands on the same `,(0,n.jsx)(t.code,{children:`closed`}),` output.`]}),`
`,(0,n.jsx)(c,{id:`sheet-footer`,title:`Filters panel with Cancel/Apply`,children:(0,n.jsx)(u,{value:`angular`,children:(0,n.jsx)(n.Fragment,{children:(0,n.jsx)(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-light":`#24292e`,"--shiki-dark":`#e1e4e8`,"--shiki-light-bg":`#fff`,"--shiki-dark-bg":`#24292e`},tabIndex:`0`,title:`sample.component.ts`,icon:`<svg viewBox="0 0 24 24"><path d="M1.125 0C.502 0 0 .502 0 1.125v21.75C0 23.498.502 24 1.125 24h21.75c.623 0 1.125-.502 1.125-1.125V1.125C24 .502 23.498 0 22.875 0zm17.363 9.75c.612 0 1.154.037 1.627.111a6.38 6.38 0 0 1 1.306.34v2.458a3.95 3.95 0 0 0-.643-.361 5.093 5.093 0 0 0-.717-.26 5.453 5.453 0 0 0-1.426-.2c-.3 0-.573.028-.819.086a2.1 2.1 0 0 0-.623.242c-.17.104-.3.229-.393.374a.888.888 0 0 0-.14.49c0 .196.053.373.156.529.104.156.252.304.443.444s.423.276.696.41c.273.135.582.274.926.416.47.197.892.407 1.266.628.374.222.695.473.963.753.268.279.472.598.614.957.142.359.214.776.214 1.253 0 .657-.125 1.21-.373 1.656a3.033 3.033 0 0 1-1.012 1.085 4.38 4.38 0 0 1-1.487.596c-.566.12-1.163.18-1.79.18a9.916 9.916 0 0 1-1.84-.164 5.544 5.544 0 0 1-1.512-.493v-2.63a5.033 5.033 0 0 0 3.237 1.2c.333 0 .624-.03.872-.09.249-.06.456-.144.623-.25.166-.108.29-.234.373-.38a1.023 1.023 0 0 0-.074-1.089 2.12 2.12 0 0 0-.537-.5 5.597 5.597 0 0 0-.807-.444 27.72 27.72 0 0 0-1.007-.436c-.918-.383-1.602-.852-2.053-1.405-.45-.553-.676-1.222-.676-2.005 0-.614.123-1.141.369-1.582.246-.441.58-.804 1.004-1.089a4.494 4.494 0 0 1 1.47-.629 7.536 7.536 0 0 1 1.77-.201zm-15.113.188h9.563v2.166H9.506v9.646H6.789v-9.646H3.375z" fill="currentColor" /></svg>`,children:(0,n.jsxs)(t.code,{children:[(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`import`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` { Component } `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`from`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:` "@angular/core"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`;`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`import`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` {`})]}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`  ButtonComponent,`})}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`  type`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` DialogEvent,`})]}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`  DialogTitleComponent,`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`  SheetBodyComponent,`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`  SheetComponent,`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`  SheetFooterComponent,`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`  SheetHeaderComponent,`})}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`} `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`from`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:` "@sinequa/galactik"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`;`})]}),`
`,(0,n.jsx)(t.span,{className:`line`}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`@`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:`Component`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`({`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`  selector: `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`"sample-component"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`,`})]}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`  imports: [`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`    SheetComponent,`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`    SheetHeaderComponent,`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`    SheetBodyComponent,`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`    SheetFooterComponent,`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`    DialogTitleComponent,`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`    ButtonComponent,`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`  ],`})}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`  template: `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:"`"})]}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`    <button variant="secondary" size="md" (click)="panel.open()">Edit filters</button>`})}),`
`,(0,n.jsx)(t.span,{className:`line`}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`    <Sheet #panel="sheet" side="right" size="md" (closed)="onClosed($event)">`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`      <SheetHeader closeLabel="Close">`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`        <DialogTitle>Filters</DialogTitle>`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`      </SheetHeader>`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`      <SheetBody>`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`        <p class="modal-body-text">Narrow the result set.</p>`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`      </SheetBody>`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`      <SheetFooter>`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`        <button variant="secondary" size="md" (click)="panel.cancel()">Cancel</button>`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`        <button variant="primary" size="md" (click)="panel.close('dialog-confirm')">Apply</button>`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`      </SheetFooter>`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`    </Sheet>`})}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:"  `"}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`,`})]}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`})`})}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`export`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:` class`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:` SampleComponent`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` {`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`  protected`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:` onClosed`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`(`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#E36209`,"--shiki-dark":`#FFAB70`},children:`event`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`:`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:` DialogEvent`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`) {`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`    console.`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:`log`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`(`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`"Sheet closed with"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`, event);`})]}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`  }`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`}`})})]})})})})}),`
`,(0,n.jsx)(t.h3,{id:`a-panel-with-no-visible-title`,children:`A panel with no visible title`}),`
`,(0,n.jsxs)(t.p,{children:[`A sheet still needs an accessible name with no heading in the design. `,(0,n.jsx)(t.code,{children:`ariaLabel`}),` provides it directly and
takes precedence over `,(0,n.jsx)(t.code,{children:`labelledby`}),` and over any projected title; `,(0,n.jsx)(t.code,{children:`closeButton`}),` floats a close affordance for a
full-bleed panel that carries no `,(0,n.jsx)(t.code,{children:`SheetHeader`}),` at all.`]}),`
`,(0,n.jsx)(c,{id:`sheet-no-title`,title:`A full-bleed action tray`,children:(0,n.jsx)(u,{value:`angular`,children:(0,n.jsx)(n.Fragment,{children:(0,n.jsx)(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-light":`#24292e`,"--shiki-dark":`#e1e4e8`,"--shiki-light-bg":`#fff`,"--shiki-dark-bg":`#24292e`},tabIndex:`0`,title:`sample.component.ts`,icon:`<svg viewBox="0 0 24 24"><path d="M1.125 0C.502 0 0 .502 0 1.125v21.75C0 23.498.502 24 1.125 24h21.75c.623 0 1.125-.502 1.125-1.125V1.125C24 .502 23.498 0 22.875 0zm17.363 9.75c.612 0 1.154.037 1.627.111a6.38 6.38 0 0 1 1.306.34v2.458a3.95 3.95 0 0 0-.643-.361 5.093 5.093 0 0 0-.717-.26 5.453 5.453 0 0 0-1.426-.2c-.3 0-.573.028-.819.086a2.1 2.1 0 0 0-.623.242c-.17.104-.3.229-.393.374a.888.888 0 0 0-.14.49c0 .196.053.373.156.529.104.156.252.304.443.444s.423.276.696.41c.273.135.582.274.926.416.47.197.892.407 1.266.628.374.222.695.473.963.753.268.279.472.598.614.957.142.359.214.776.214 1.253 0 .657-.125 1.21-.373 1.656a3.033 3.033 0 0 1-1.012 1.085 4.38 4.38 0 0 1-1.487.596c-.566.12-1.163.18-1.79.18a9.916 9.916 0 0 1-1.84-.164 5.544 5.544 0 0 1-1.512-.493v-2.63a5.033 5.033 0 0 0 3.237 1.2c.333 0 .624-.03.872-.09.249-.06.456-.144.623-.25.166-.108.29-.234.373-.38a1.023 1.023 0 0 0-.074-1.089 2.12 2.12 0 0 0-.537-.5 5.597 5.597 0 0 0-.807-.444 27.72 27.72 0 0 0-1.007-.436c-.918-.383-1.602-.852-2.053-1.405-.45-.553-.676-1.222-.676-2.005 0-.614.123-1.141.369-1.582.246-.441.58-.804 1.004-1.089a4.494 4.494 0 0 1 1.47-.629 7.536 7.536 0 0 1 1.77-.201zm-15.113.188h9.563v2.166H9.506v9.646H6.789v-9.646H3.375z" fill="currentColor" /></svg>`,children:(0,n.jsxs)(t.code,{children:[(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`import`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` { Component } `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`from`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:` "@angular/core"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`;`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`import`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` { ButtonComponent, SheetBodyComponent, SheetComponent } `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`from`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:` "@sinequa/galactik"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`;`})]}),`
`,(0,n.jsx)(t.span,{className:`line`}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`@`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:`Component`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`({`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`  selector: `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`"sample-component"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`,`})]}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`  imports: [SheetComponent, SheetBodyComponent, ButtonComponent],`})}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`  template: `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:"`"})]}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`    <button variant="secondary" size="md" (click)="panel.open()">Quick actions</button>`})}),`
`,(0,n.jsx)(t.span,{className:`line`}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`    <Sheet #panel="sheet" side="bottom" size="sm" ariaLabel="Quick actions" [closeButton]="true" closeLabel="Close quick actions">`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`      <SheetBody>`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`        <button variant="secondary" size="md">Share</button>`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`        <button variant="secondary" size="md">Export</button>`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`      </SheetBody>`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`    </Sheet>`})}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:"  `"}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`,`})]}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`})`})}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`export`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:` class`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:` SampleComponent`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` {}`})]})]})})})})}),`
`,(0,n.jsxs)(t.h3,{id:`returning-a-value--createcallable`,children:[`Returning a value — `,(0,n.jsx)(t.code,{children:`createCallable`})]}),`
`,(0,n.jsxs)(t.p,{children:[`A sheet that answers a question — pick a collection, confirm an export — opens imperatively and resolves,
exactly like a callable dialog: `,(0,n.jsx)(t.code,{children:`createCallable`}),` takes any standalone component, and nothing in that path
requires a `,(0,n.jsx)(t.code,{children:`<dialog>`}),` element, so a `,(0,n.jsx)(t.code,{children:`Sheet`}),` works with it unchanged. Wire `,(0,n.jsx)(t.code,{children:`end()`}),` to `,(0,n.jsx)(t.code,{children:`closeEnd`}),` rather than to
the click that closes the panel — that is what lets the exit animation play before the component is destroyed.`]}),`
`,(0,n.jsx)(c,{id:`sheet-callable`,title:`Picking a collection, awaited`,children:(0,n.jsx)(u,{value:`angular`,children:(0,n.jsx)(n.Fragment,{children:(0,n.jsx)(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-light":`#24292e`,"--shiki-dark":`#e1e4e8`,"--shiki-light-bg":`#fff`,"--shiki-dark-bg":`#24292e`},tabIndex:`0`,title:`pick-collection.sheet.ts`,icon:`<svg viewBox="0 0 24 24"><path d="M1.125 0C.502 0 0 .502 0 1.125v21.75C0 23.498.502 24 1.125 24h21.75c.623 0 1.125-.502 1.125-1.125V1.125C24 .502 23.498 0 22.875 0zm17.363 9.75c.612 0 1.154.037 1.627.111a6.38 6.38 0 0 1 1.306.34v2.458a3.95 3.95 0 0 0-.643-.361 5.093 5.093 0 0 0-.717-.26 5.453 5.453 0 0 0-1.426-.2c-.3 0-.573.028-.819.086a2.1 2.1 0 0 0-.623.242c-.17.104-.3.229-.393.374a.888.888 0 0 0-.14.49c0 .196.053.373.156.529.104.156.252.304.443.444s.423.276.696.41c.273.135.582.274.926.416.47.197.892.407 1.266.628.374.222.695.473.963.753.268.279.472.598.614.957.142.359.214.776.214 1.253 0 .657-.125 1.21-.373 1.656a3.033 3.033 0 0 1-1.012 1.085 4.38 4.38 0 0 1-1.487.596c-.566.12-1.163.18-1.79.18a9.916 9.916 0 0 1-1.84-.164 5.544 5.544 0 0 1-1.512-.493v-2.63a5.033 5.033 0 0 0 3.237 1.2c.333 0 .624-.03.872-.09.249-.06.456-.144.623-.25.166-.108.29-.234.373-.38a1.023 1.023 0 0 0-.074-1.089 2.12 2.12 0 0 0-.537-.5 5.597 5.597 0 0 0-.807-.444 27.72 27.72 0 0 0-1.007-.436c-.918-.383-1.602-.852-2.053-1.405-.45-.553-.676-1.222-.676-2.005 0-.614.123-1.141.369-1.582.246-.441.58-.804 1.004-1.089a4.494 4.494 0 0 1 1.47-.629 7.536 7.536 0 0 1 1.77-.201zm-15.113.188h9.563v2.166H9.506v9.646H6.789v-9.646H3.375z" fill="currentColor" /></svg>`,children:(0,n.jsxs)(t.code,{children:[(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`import`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` { afterNextRender, Component, viewChild } `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`from`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:` "@angular/core"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`;`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`import`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` {`})]}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`  createCallable,`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`  DialogTitleComponent,`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`  injectCallRef,`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`  SheetBodyComponent,`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`  SheetComponent,`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`  SheetFooterComponent,`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`  SheetHeaderComponent,`})}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`} `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`from`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:` "@sinequa/galactik"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`;`})]}),`
`,(0,n.jsx)(t.span,{className:`line`}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`@`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:`Component`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`({`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`  selector: `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`"pick-collection-sheet"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`,`})]}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`  imports: [SheetComponent, SheetHeaderComponent, SheetBodyComponent, SheetFooterComponent, DialogTitleComponent],`})}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`  template: `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:"`"})]}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`    <Sheet #panel side="right" size="sm" (closeEnd)="call.end(picked)">`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`      <SheetHeader closeLabel="Close">`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`        <DialogTitle>{{ call.props().title }}</DialogTitle>`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`      </SheetHeader>`})}),`
`,(0,n.jsx)(t.span,{className:`line`}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`      <SheetBody>`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`        @for (name of call.props().collections; track name) {`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`          <button type="button" (click)="choose(name)">{{ name }}</button>`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`        }`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`      </SheetBody>`})}),`
`,(0,n.jsx)(t.span,{className:`line`}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`      <SheetFooter>`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`        <button type="button" (click)="panel().close()">Cancel</button>`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`      </SheetFooter>`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`    </Sheet>`})}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:"  `"}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`,`})]}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`})`})}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`export`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:` class`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:` PickCollectionSheet`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` {`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`  protected`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:` readonly`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#E36209`,"--shiki-dark":`#FFAB70`},children:` call`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:` =`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:` injectCallRef`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`<{ `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#E36209`,"--shiki-dark":`#FFAB70`},children:`title`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`:`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#005CC5`,"--shiki-dark":`#79B8FF`},children:` string`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`; `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#E36209`,"--shiki-dark":`#FFAB70`},children:`collections`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`:`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#005CC5`,"--shiki-dark":`#79B8FF`},children:` string`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`[] }, `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#005CC5`,"--shiki-dark":`#79B8FF`},children:`string`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:` |`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#005CC5`,"--shiki-dark":`#79B8FF`},children:` undefined`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`>();`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`  protected`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:` readonly`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#E36209`,"--shiki-dark":`#FFAB70`},children:` panel`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:` =`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` viewChild.`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:`required`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`(SheetComponent);`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`  protected`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#E36209`,"--shiki-dark":`#FFAB70`},children:` picked`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`:`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#005CC5`,"--shiki-dark":`#79B8FF`},children:` string`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:` |`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#005CC5`,"--shiki-dark":`#79B8FF`},children:` undefined`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`;`})]}),`
`,(0,n.jsx)(t.span,{className:`line`}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`  constructor`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`() {`})]}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#6A737D`,"--shiki-dark":`#6A737D`},children:`    // The component is created already "open" — nothing else would show it.`})}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:`    afterNextRender`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`(() `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`=>`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#005CC5`,"--shiki-dark":`#79B8FF`},children:` this`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`.`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:`panel`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`().`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:`open`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`());`})]}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`  }`})}),`
`,(0,n.jsx)(t.span,{className:`line`}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`  protected`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:` choose`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`(`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#E36209`,"--shiki-dark":`#FFAB70`},children:`name`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`:`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#005CC5`,"--shiki-dark":`#79B8FF`},children:` string`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`) {`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#005CC5`,"--shiki-dark":`#79B8FF`},children:`    this`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`.picked `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`=`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` name;`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#005CC5`,"--shiki-dark":`#79B8FF`},children:`    this`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`.`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:`panel`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`().`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:`close`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`();`})]}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`  }`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`}`})}),`
`,(0,n.jsx)(t.span,{className:`line`}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`export`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:` const`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#005CC5`,"--shiki-dark":`#79B8FF`},children:` PickCollection`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:` =`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:` createCallable`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`(PickCollectionSheet);`})]})]})})})})}),`
`,(0,n.jsxs)(t.p,{children:[`Cancelling resolves with `,(0,n.jsx)(t.code,{children:`undefined`}),`, since `,(0,n.jsx)(t.code,{children:`picked`}),` was never set — the promise always settles, whichever way
the panel closed, `,(0,n.jsx)(t.code,{children:`Escape`}),` and a scrim click included. Reach for this only when the panel's `,(0,n.jsx)(t.em,{children:`purpose`}),` is to
produce an answer for its caller; a panel driven by state that lives elsewhere (a preview bound to the current
selection) has no result to await, and a declarative `,(0,n.jsx)(t.code,{children:`<Sheet>`}),` fits better there.`]}),`
`,(0,n.jsx)(t.h2,{id:`options`,children:`Options`}),`
`,(0,n.jsx)(f,{type:{side:{type:`"left" | "right" | "top" | "bottom"`,default:`"right"`,description:`Edge the panel is anchored to. Drives the inset, the size axis, the border, the corners and the slide direction.`},size:{type:`"sm" | "md" | "lg" | "xl" | "full" | "screen"`,default:`"md"`,description:`Extent along the axis side implies — a width for left/right, a height for top/bottom. See the table above.`},labelledby:{type:`string`,description:`Explicit aria-labelledby; otherwise falls back to the id published by a projected DialogTitle.`},ariaLabel:{type:`string`,description:`Accessible name for a panel with no visible title. Takes precedence over labelledby and any projected title.`},dismissible:{type:`boolean`,default:`true`,description:`Whether a click on the scrim closes the sheet. Escape closes it either way — see Pitfalls.`},closeButton:{type:`boolean`,default:`false`,description:`Floats a close button over the panel, for a full-bleed sheet with no SheetHeader to carry one.`},closeLabel:{type:`string`,default:`"Close"`,description:`Accessible name of the close buttons: the floating one, and every SheetHeader's unless it sets its own closeLabel. Its icon is decorative — translate this.`},class:{type:`string`,description:`Additional CSS classes, merged via cn(), onto the <dialog> itself.`}}}),`
`,(0,n.jsxs)(t.p,{children:[(0,n.jsx)(t.code,{children:`closed`}),` emits a `,(0,n.jsx)(t.code,{children:`DialogEvent`}),` once per close, however triggered. `,(0,n.jsx)(t.code,{children:`closeEnd`}),` emits once the exit animation has
settled and the content has left the DOM — use it, not `,(0,n.jsx)(t.code,{children:`closed`}),`, to release anything rendered inside the
panel.`]}),`
`,(0,n.jsx)(t.h2,{id:`pitfalls`,children:`Pitfalls`}),`
`,(0,n.jsxs)(i,{children:[(0,n.jsx)(r,{title:`A panel with no title is announced as a bare "dialog" by screen readers`,children:(0,n.jsxs)(t.p,{children:[(0,n.jsx)(t.code,{children:`Sheet`}),` invents no default accessible name. Project a `,(0,n.jsx)(t.code,{children:`DialogTitle`}),` into `,(0,n.jsx)(t.code,{children:`SheetHeader`}),`, or set `,(0,n.jsx)(t.code,{children:`ariaLabel`}),` (or
`,(0,n.jsx)(t.code,{children:`labelledby`}),`) — one of the three is required for an accessible sheet, and this is the single most common way
to ship one that is not.`]})}),(0,n.jsx)(r,{title:`Escape still closes the sheet even with [dismissible]="false"`,children:(0,n.jsxs)(t.p,{children:[`Expected. `,(0,n.jsx)(t.code,{children:`dismissible`}),` only neutralizes the scrim click — `,(0,n.jsx)(t.code,{children:`Escape`}),` is native `,(0,n.jsx)(t.code,{children:`<dialog>`}),` behavior, and the
component does not fight it. Suppressing `,(0,n.jsx)(t.code,{children:`Escape`}),` would trap a keyboard user inside the panel, which is worse
than the dismissal you were trying to prevent.`]})}),(0,n.jsx)(r,{title:`A form inside the sheet resets every time the panel reopens`,children:(0,n.jsxs)(t.p,{children:[`The projected tree is destroyed once the exit animation ends, so any state held in a component inside the body
starts over on the next `,(0,n.jsx)(t.code,{children:`open()`}),`. Keep state that must survive a close in the host component, not in a child
mounted only while the sheet is open.`]})}),(0,n.jsx)(r,{title:`Content briefly stays visible, or a selection driving the panel is never released`,children:(0,n.jsxs)(t.p,{children:[`If you release resources or reset selection state in response to `,(0,n.jsx)(t.code,{children:`(closed)`}),`, do it in `,(0,n.jsx)(t.code,{children:`(closeEnd)`}),` instead.
`,(0,n.jsx)(t.code,{children:`closed`}),` fires when closing `,(0,n.jsx)(t.strong,{children:`starts`}),` — reacting to it by dropping the content a consumer renders inside the
panel empties it while it is still sliding off-screen. `,(0,n.jsx)(t.code,{children:`closeEnd`}),` fires once the exit animation has actually
settled (immediately, under reduced motion).`]})}),(0,n.jsxs)(r,{title:`A second scrollbar, in the browser's default style, next to the list's own`,children:[(0,n.jsxs)(t.p,{children:[(0,n.jsx)(t.code,{children:`SheetBody`}),` is `,(0,n.jsx)(t.code,{children:`overflow-y-auto`}),`. When the body holds a list that scrolls by itself (a panel also used inline, with
`,(0,n.jsx)(t.code,{children:`overflow-y-auto`}),` on its list), the list only overflows if its wrapper has the height of the body. Without it the
list grows to its content, the body scrolls instead, and two scrollbars show. Make the body inert and the wrapper fill it:`]}),(0,n.jsx)(n.Fragment,{children:(0,n.jsx)(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-light":`#24292e`,"--shiki-dark":`#e1e4e8`,"--shiki-light-bg":`#fff`,"--shiki-dark-bg":`#24292e`},tabIndex:`0`,icon:`<svg viewBox="0 0 24 24"><path d="M 6,1 C 4.354992,1 3,2.354992 3,4 v 16 c 0,1.645008 1.354992,3 3,3 h 12 c 1.645008,0 3,-1.354992 3,-3 V 8 7 A 1.0001,1.0001 0 0 0 20.707031,6.2929687 l -5,-5 A 1.0001,1.0001 0 0 0 15,1 h -1 z m 0,2 h 7 v 3 c 0,1.645008 1.354992,3 3,3 h 3 v 11 c 0,0.564129 -0.435871,1 -1,1 H 6 C 5.4358712,21 5,20.564129 5,20 V 4 C 5,3.4358712 5.4358712,3 6,3 Z M 15,3.4140625 18.585937,7 H 16 C 15.435871,7 15,6.5641288 15,6 Z" fill="currentColor" /></svg>`,children:(0,n.jsxs)(t.code,{children:[(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`<`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#B31D28`,"--shiki-light-font-style":`italic`,"--shiki-dark":`#FDAEB7`,"--shiki-dark-font-style":`italic`},children:`SheetBody`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:` class`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`=`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`"overflow-hidden!"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`>`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`  <`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#22863A`,"--shiki-dark":`#85E89D`},children:`div`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:` class`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`=`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`"flex min-h-0 flex-1 flex-col"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`>`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6A737D`,"--shiki-dark":`#6A737D`},children:`<!-- header -->`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`<`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#22863A`,"--shiki-dark":`#85E89D`},children:`ul`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:` class`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`=`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`"min-h-0 flex-1 overflow-y-auto"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`>…</`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#22863A`,"--shiki-dark":`#85E89D`},children:`ul`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`></`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#22863A`,"--shiki-dark":`#85E89D`},children:`div`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`>`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`</`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#B31D28`,"--shiki-light-font-style":`italic`,"--shiki-dark":`#FDAEB7`,"--shiki-dark-font-style":`italic`},children:`SheetBody`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`>`})]})]})})}),(0,n.jsxs)(t.p,{children:[`The `,(0,n.jsx)(t.code,{children:`!`}),` is needed: the sheet styles `,(0,n.jsx)(t.code,{children:`.sheet-body`}),` from its own root, which beats a plain `,(0,n.jsx)(t.code,{children:`overflow-hidden`}),` on the body.
Give every scroller the galactik scrollbar, `,(0,n.jsx)(t.code,{children:`[scrollbar-width:thin] [scrollbar-color:color-mix(in_srgb,currentColor_40%,transparent)_transparent]`}),` (on `,(0,n.jsx)(t.code,{children:`SheetBody`}),` itself when it is the one that scrolls).`]})]}),(0,n.jsx)(r,{title:`Tinting the sheet leaves its title and close button in the old colours`,children:(0,n.jsxs)(t.p,{children:[`The surface, the title and the close button read `,(0,n.jsx)(t.code,{children:`--layer-page-*`}),` and `,(0,n.jsx)(t.code,{children:`--font-primary-muted`}),` on their own. Setting
`,(0,n.jsx)(t.code,{children:`class="bg-(--x) text-(--y)"`}),` on the `,(0,n.jsx)(t.code,{children:`Sheet`}),` recolours the surface and the text only: add
`,(0,n.jsx)(t.code,{children:`[&_.modal-title]:text-(--y)`}),`, `,(0,n.jsx)(t.code,{children:`[&_.sheet-close]:text-(--z)`}),` and the hover pair, or a panel tinted for a dark
surface shows dark text on it. `,(0,n.jsx)(t.code,{children:`Sidebar`}),` tints its own sheet this way with `,(0,n.jsx)(t.code,{children:`--sidebar`}),` and `,(0,n.jsx)(t.code,{children:`--sidebar-foreground`}),`.`]})}),(0,n.jsx)(r,{title:`Two different Sheet components, same class names`,children:(0,n.jsxs)(t.p,{children:[(0,n.jsx)(t.code,{children:`@sinequa/ui`}),` ships its own `,(0,n.jsx)(t.code,{children:`Sheet`}),` (a Radix-style tree of `,(0,n.jsx)(t.code,{children:`sheet-root`}),`/`,(0,n.jsx)(t.code,{children:`sheet-content`}),`/… driven by a
`,(0,n.jsx)(t.code,{children:`SheetService`}),`, no native `,(0,n.jsx)(t.code,{children:`<dialog>`}),` underneath) exporting the very same class names —
`,(0,n.jsx)(t.code,{children:`SheetComponent`}),`/`,(0,n.jsx)(t.code,{children:`SheetHeaderComponent`}),`/`,(0,n.jsx)(t.code,{children:`SheetFooterComponent`}),` — and, critically, its root selector is the bare
`,(0,n.jsx)(t.code,{children:`sheet`}),`, which also matches Galactik's `,(0,n.jsx)(t.code,{children:`Sheet, sheet`}),` selector pattern. That collision is why this `,(0,n.jsx)(t.code,{children:`Sheet`}),` has
`,(0,n.jsxs)(t.strong,{children:[`no lowercase `,(0,n.jsx)(t.code,{children:`sheet`}),` alias yet`]}),`: importing both into the same template makes two components fight over one
element. Always check the import path, and never import a `,(0,n.jsx)(t.code,{children:`Sheet*`}),`/`,(0,n.jsx)(t.code,{children:`[sheetClose]`}),`/`,(0,n.jsx)(t.code,{children:`[sheetTrigger]`}),` symbol from
`,(0,n.jsx)(t.code,{children:`@sinequa/ui`}),` in a file that also uses this one.`]})})]}),`
`,(0,n.jsx)(t.h2,{id:`whats-next`,children:`What's next`}),`
`,(0,n.jsxs)(s,{children:[(0,n.jsx)(o,{title:`Dialog`,href:`/galactik/overlay/dialog`,children:(0,n.jsx)(t.p,{children:`The tokens, close events and imperative call/result API this component shares with Sheet.`})}),(0,n.jsx)(o,{title:`Menu`,href:`/galactik/overlay/menu`,children:(0,n.jsx)(t.p,{children:`An accessible dropdown/contextual menu, itself built as a popover.`})})]})]})}function c(e={}){let{wrapper:t}=e.components||{};return t?(0,n.jsx)(t,{...e,children:(0,n.jsx)(s,{...e})}):s(e)}function l(e,t){throw Error(`Expected `+(t?`component`:`object`)+" `"+e+"` to be defined: you likely forgot to import, pass, or provide it.")}export{i as _markdown,c as default,r as frontmatter,a as structuredData,o as toc};