import{r as e}from"./rolldown-runtime-XKyaHtl9.js";import{t}from"./jsx-runtime-LKYXHABd.js";var n=e(t()),r={title:`Dialog`,description:`Open a modal or non-modal window on the native <dialog> element, and get a typed result back from an imperative call() without wiring a viewChild by hand.`,icon:`AppWindow`},i=`

A confirmation prompt, an edit form, a notice that needs an explicit dismissal — each of those is a window
that has to sit above the rest of the page, trap focus while it is open, and hand a result back to whoever
opened it. \`Dialog\` is that window, built on the native HTML \`<dialog>\` element (or a \`[dialog]\` attribute on
any other host), and \`createCallable\`/\`injectCallRef\` is the typed call/result API most of this page teaches.

<Callout title="Concept — native top layer">
  The browser's \`<dialog>\` element renders in the **top layer**, a stacking context above everything else in the
  document — no application \`z-index\` can cover it, and none is needed to keep it on top. \`showModal()\` also
  gives it a native \`::backdrop\` pseudo-element and traps focus inside it for free. \`Dialog\` prefers a real
  \`<dialog>\` tag for exactly this reason, and falls back to a \`[dialog]\` attribute (with a manual backdrop and
  \`Escape\` handling) only for hosts that cannot be a \`<dialog>\` tag.
</Callout>

## Minimal example [#minimal-example]

The recommended, imperative way to open a dialog: bind a component once with \`createCallable\`, then \`await\` it
from anywhere. \`provideCallable()\` must be registered once at bootstrap — see [Options](#options).

<CodeSample id="dialog-basic" title="A confirm dialog, called and awaited">
  <Lang value="angular">
    <Tabs items="[&#x22;confirm-dialog.ts&#x22;, &#x22;sample.component.ts&#x22;]">
      <Tab value="confirm-dialog.ts">
        \`\`\`ts title="confirm-dialog.ts"
        import { afterNextRender, Component, viewChild } from "@angular/core";
        import {
          ButtonComponent,
          createCallable,
          DialogBodyComponent,
          DialogComponent,
          DialogContentComponent,
          DialogDescriptionComponent,
          DialogFooterComponent,
          DialogHeaderComponent,
          DialogTitleComponent,
          injectCallRef,
        } from "@sinequa/galactik";

        @Component({
          selector: "confirm-dialog",
          imports: [
            DialogComponent,
            DialogContentComponent,
            DialogHeaderComponent,
            DialogTitleComponent,
            DialogBodyComponent,
            DialogDescriptionComponent,
            DialogFooterComponent,
            ButtonComponent,
          ],
          template: \`
            <dialog #dialog="dialog" (closed)="call.end($event === 'dialog-confirm')">
              <DialogContent size="sm">
                <DialogHeader>
                  <DialogTitle>Please confirm</DialogTitle>
                </DialogHeader>
                <DialogBody>
                  <DialogDescription>{{ call.props().message }}</DialogDescription>
                </DialogBody>
                <DialogFooter>
                  <button variant="secondary" size="md" (click)="dialog.close('dialog-cancel')">Cancel</button>
                  <button variant="primary" size="md" (click)="dialog.close('dialog-confirm')">Confirm</button>
                </DialogFooter>
              </DialogContent>
            </dialog>
          \`,
        })
        export class ConfirmDialog {
          // Arguments + resolution handle, injected via CALL_REF (provided by DialogService.call()).
          protected readonly call = injectCallRef<{ message: string }, boolean>();
          private readonly dialog = viewChild.required(DialogComponent);

          constructor() {
            // The instance is mounted headless — open it once the view exists.
            afterNextRender(() => this.dialog().showModal());
          }
        }

        // Module-level singleton: bind ConfirmDialog once, call it from anywhere.
        export const Confirm = createCallable<{ message: string }, boolean>(ConfirmDialog);
        \`\`\`
      </Tab>

      <Tab value="sample.component.ts">
        \`\`\`ts title="sample.component.ts"
        import { Component, signal } from "@angular/core";
        import { ButtonComponent } from "@sinequa/galactik";
        import { Confirm } from "./confirm-dialog";

        @Component({
          selector: "sample-component",
          imports: [ButtonComponent],
          template: \`
            <button variant="primary" size="md" (click)="deleteItem()">Delete item…</button>
            @if (deleted()) {
              <p>Item was deleted.</p>
            }
          \`,
        })
        export class SampleComponent {
          protected readonly deleted = signal(false);

          protected async deleteItem() {
            const confirmed = await Confirm.call({ message: "Delete this item? This cannot be undone." });
            if (confirmed) this.deleted.set(true);
          }
        }
        \`\`\`
      </Tab>
    </Tabs>
  </Lang>
</CodeSample>

\`(closed)="call.end($event === 'dialog-confirm')"\` resolves the promise however the dialog closes — clicking
Confirm, clicking Cancel, or pressing \`Escape\` all reach the same handler, with no dedicated "Escape" branch
to write.

## How it works [#how-it-works]

Three things happen once, in order: the dialog opens through one of three methods, its content mounts, and
closing it resolves whatever awaited the call.

<Mermaid
  svg="<svg xmlns=&#x22;http://www.w3.org/2000/svg&#x22; viewBox=&#x22;0 0 924.4605416666666 532.2&#x22; width=&#x22;924.4605416666666&#x22; height=&#x22;532.2&#x22; style=&#x22;--bg:var(--color-fd-card);--fg:var(--color-fd-foreground);--line:var(--color-fd-muted-foreground);--accent:var(--color-fd-primary);--muted:var(--color-fd-muted-foreground);--surface:var(--color-fd-secondary);--border:color-mix(in oklab, var(--color-fd-muted-foreground) 70%, var(--color-fd-border))&#x22;>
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
<polyline class=&#x22;edge&#x22; data-from=&#x22;Host&#x22; data-to=&#x22;Dialog&#x22; data-style=&#x22;solid&#x22; data-arrow-start=&#x22;false&#x22; data-arrow-end=&#x22;true&#x22; data-label=&#x22;#dialog attribute&#x22; points=&#x22;665.209875,161.2 665.209875,149.2 627.0230416666666,149.2 627.0230416666666,80.9 554.278525,80.9 554.278525,44.900000000000006&#x22; fill=&#x22;none&#x22; stroke=&#x22;var(--_line)&#x22; stroke-width=&#x22;1&#x22; marker-end=&#x22;url(#arrowhead)&#x22; />
<polyline class=&#x22;edge&#x22; data-from=&#x22;Dialog&#x22; data-to=&#x22;DialogRefToken&#x22; data-style=&#x22;solid&#x22; data-arrow-start=&#x22;false&#x22; data-arrow-end=&#x22;true&#x22; data-label=&#x22;provides DIALOG_REF&#x22; points=&#x22;460.730925,44.900000000000006 460.730925,80.90000000000006 68,80.90000000000006 68,387.30000000000007 212.83887500000003,387.30000000000007 212.83887500000003,399.30000000000007&#x22; fill=&#x22;none&#x22; stroke=&#x22;var(--_line)&#x22; stroke-width=&#x22;1&#x22; marker-end=&#x22;url(#arrowhead)&#x22; />
<polyline class=&#x22;edge&#x22; data-from=&#x22;Dialog&#x22; data-to=&#x22;Content&#x22; data-style=&#x22;solid&#x22; data-arrow-start=&#x22;false&#x22; data-arrow-end=&#x22;true&#x22; data-label=&#x22;@if(isOpen())&#x22; points=&#x22;507.504725,44.900000000000006 507.504725,80.90000000000006 472.9470416666667,80.90000000000006 472.9470416666667,161.20000000000005&#x22; fill=&#x22;none&#x22; stroke=&#x22;var(--_line)&#x22; stroke-width=&#x22;1&#x22; marker-end=&#x22;url(#arrowhead)&#x22; />
<polyline class=&#x22;edge&#x22; data-from=&#x22;Content&#x22; data-to=&#x22;LabelToken&#x22; data-style=&#x22;solid&#x22; data-arrow-start=&#x22;false&#x22; data-arrow-end=&#x22;true&#x22; data-label=&#x22;provides MODAL_LABEL&#x22; points=&#x22;384.1227083333334,198.10000000000008 384.1227083333334,222.10000000000008 159.63954166666667,222.10000000000008 159.63954166666667,375.30000000000007 94.56287500000008,375.30000000000007 94.56287500000008,472.20000000000005 261.3390833333334,472.20000000000005 261.3390833333334,484.20000000000005&#x22; fill=&#x22;none&#x22; stroke=&#x22;var(--_line)&#x22; stroke-width=&#x22;1&#x22; marker-end=&#x22;url(#arrowhead)&#x22; />
<polyline class=&#x22;edge&#x22; data-from=&#x22;Content&#x22; data-to=&#x22;Header&#x22; data-style=&#x22;solid&#x22; data-arrow-start=&#x22;false&#x22; data-arrow-end=&#x22;true&#x22; points=&#x22;472.9470416666667,198.10000000000008 472.9470416666667,234.10000000000008 432.74429166666664,234.10000000000008 432.74429166666664,246.10000000000008&#x22; fill=&#x22;none&#x22; stroke=&#x22;var(--_line)&#x22; stroke-width=&#x22;1&#x22; marker-end=&#x22;url(#arrowhead)&#x22; />
<polyline class=&#x22;edge&#x22; data-from=&#x22;Header&#x22; data-to=&#x22;DialogRefToken&#x22; data-style=&#x22;solid&#x22; data-arrow-start=&#x22;false&#x22; data-arrow-end=&#x22;true&#x22; data-label=&#x22;inject(DIALOG_REF, optional) -&gt; close()&#x22; points=&#x22;412.16762499999993,283.00000000000006 412.16762499999993,319.00000000000006 385.1915416666667,319.00000000000006 385.1915416666667,387.30000000000007 253.99220833333334,387.30000000000007 253.99220833333334,399.30000000000007&#x22; fill=&#x22;none&#x22; stroke=&#x22;var(--_line)&#x22; stroke-width=&#x22;1&#x22; marker-end=&#x22;url(#arrowhead)&#x22; />
<polyline class=&#x22;edge&#x22; data-from=&#x22;Header&#x22; data-to=&#x22;Title&#x22; data-style=&#x22;solid&#x22; data-arrow-start=&#x22;false&#x22; data-arrow-end=&#x22;true&#x22; points=&#x22;453.3209583333333,283.00000000000006 453.3209583333333,319.00000000000006 560.7025416666667,319.00000000000006 560.7025416666667,343&#x22; fill=&#x22;none&#x22; stroke=&#x22;var(--_line)&#x22; stroke-width=&#x22;1&#x22; marker-end=&#x22;url(#arrowhead)&#x22; />
<polyline class=&#x22;edge&#x22; data-from=&#x22;Title&#x22; data-to=&#x22;LabelToken&#x22; data-style=&#x22;solid&#x22; data-arrow-start=&#x22;false&#x22; data-arrow-end=&#x22;true&#x22; data-label=&#x22;effect: label.titleId.set(id)&#x22; points=&#x22;560.7025416666667,379.9 560.7025416666665,472.20000000000005 331.59058333333337,472.20000000000005 331.59058333333337,484.20000000000005&#x22; fill=&#x22;none&#x22; stroke=&#x22;var(--_line)&#x22; stroke-width=&#x22;1&#x22; marker-end=&#x22;url(#arrowhead)&#x22; />
<polyline class=&#x22;edge&#x22; data-from=&#x22;LabelToken&#x22; data-to=&#x22;Content&#x22; data-style=&#x22;solid&#x22; data-arrow-start=&#x22;false&#x22; data-arrow-end=&#x22;true&#x22; data-label=&#x22;titleId()&#x22; points=&#x22;296.46483333333333,484.20000000000005 296.46483333333333,460.20000000000005 374.02204166666667,460.20000000000005 374.02204166666667,375.30000000000007 257.84154166666667,375.30000000000007 257.84154166666667,234.10000000000008 428.534875,234.10000000000008 428.534875,198.10000000000008&#x22; fill=&#x22;none&#x22; stroke=&#x22;var(--_line)&#x22; stroke-width=&#x22;1&#x22; marker-end=&#x22;url(#arrowhead)&#x22; />
<polyline class=&#x22;edge&#x22; data-from=&#x22;Content&#x22; data-to=&#x22;Body&#x22; data-style=&#x22;solid&#x22; data-arrow-start=&#x22;false&#x22; data-arrow-end=&#x22;true&#x22; points=&#x22;517.3592083333333,198.10000000000008 517.3592083333333,234.10000000000002 714.3855416666665,234.10000000000002 714.3855416666665,246.10000000000002&#x22; fill=&#x22;none&#x22; stroke=&#x22;var(--_line)&#x22; stroke-width=&#x22;1&#x22; marker-end=&#x22;url(#arrowhead)&#x22; />
<polyline class=&#x22;edge&#x22; data-from=&#x22;Body&#x22; data-to=&#x22;Description&#x22; data-style=&#x22;solid&#x22; data-arrow-start=&#x22;false&#x22; data-arrow-end=&#x22;true&#x22; points=&#x22;714.3855416666665,283 714.3855416666667,343&#x22; fill=&#x22;none&#x22; stroke=&#x22;var(--_line)&#x22; stroke-width=&#x22;1&#x22; marker-end=&#x22;url(#arrowhead)&#x22; />
<polyline class=&#x22;edge&#x22; data-from=&#x22;Content&#x22; data-to=&#x22;Footer&#x22; data-style=&#x22;solid&#x22; data-arrow-start=&#x22;false&#x22; data-arrow-end=&#x22;true&#x22; points=&#x22;561.771375,198.10000000000008 561.771375,222.10000000000002 856.9535416666665,222.10000000000002 856.9535416666665,246.10000000000002&#x22; fill=&#x22;none&#x22; stroke=&#x22;var(--_line)&#x22; stroke-width=&#x22;1&#x22; marker-end=&#x22;url(#arrowhead)&#x22; />
<polyline class=&#x22;edge&#x22; data-from=&#x22;Dialog&#x22; data-to=&#x22;Host&#x22; data-style=&#x22;solid&#x22; data-arrow-start=&#x22;false&#x22; data-arrow-end=&#x22;true&#x22; data-label=&#x22;closed (DialogEvent)&#x22; points=&#x22;601.052325,44.900000000000006 601.052325,68.9 734.4230416666667,68.9 734.4230416666667,149.2 696.2362083333333,149.2 696.2362083333333,161.2&#x22; fill=&#x22;none&#x22; stroke=&#x22;var(--_line)&#x22; stroke-width=&#x22;1&#x22; marker-end=&#x22;url(#arrowhead)&#x22; />
<g class=&#x22;edge-label&#x22; data-from=&#x22;Host&#x22; data-to=&#x22;Dialog&#x22; data-label=&#x22;#dialog attribute&#x22;>
  <rect x=&#x22;581.0230416666666&#x22; y=&#x22;87.9&#x22; width=&#x22;91.90000000000002&#x22; height=&#x22;30.3&#x22; rx=&#x22;2&#x22; ry=&#x22;2&#x22; fill=&#x22;var(--bg)&#x22; stroke=&#x22;var(--_inner-stroke)&#x22; stroke-width=&#x22;1&#x22; />
  <text x=&#x22;626.9730416666666&#x22; y=&#x22;103.05000000000001&#x22; text-anchor=&#x22;middle&#x22; font-size=&#x22;11&#x22; font-weight=&#x22;400&#x22; fill=&#x22;var(--_text-sec)&#x22; dy=&#x22;3.8499999999999996&#x22;>#dialog attribute</text>
</g>
<g class=&#x22;edge-label&#x22; data-from=&#x22;Dialog&#x22; data-to=&#x22;DialogRefToken&#x22; data-label=&#x22;provides DIALOG_REF&#x22;>
  <rect x=&#x22;4&#x22; y=&#x22;293.70000000000005&#x22; width=&#x22;127.53999999999999&#x22; height=&#x22;30.3&#x22; rx=&#x22;2&#x22; ry=&#x22;2&#x22; fill=&#x22;var(--bg)&#x22; stroke=&#x22;var(--_inner-stroke)&#x22; stroke-width=&#x22;1&#x22; />
  <text x=&#x22;67.77&#x22; y=&#x22;308.85&#x22; text-anchor=&#x22;middle&#x22; font-size=&#x22;11&#x22; font-weight=&#x22;400&#x22; fill=&#x22;var(--_text-sec)&#x22; dy=&#x22;3.8499999999999996&#x22;>provides DIALOG_REF</text>
</g>
<g class=&#x22;edge-label&#x22; data-from=&#x22;Dialog&#x22; data-to=&#x22;Content&#x22; data-label=&#x22;@if(isOpen())&#x22;>
  <rect x=&#x22;435.4470416666667&#x22; y=&#x22;87.90000000000006&#x22; width=&#x22;74.674&#x22; height=&#x22;30.3&#x22; rx=&#x22;2&#x22; ry=&#x22;2&#x22; fill=&#x22;var(--bg)&#x22; stroke=&#x22;var(--_inner-stroke)&#x22; stroke-width=&#x22;1&#x22; />
  <text x=&#x22;472.78404166666667&#x22; y=&#x22;103.05000000000007&#x22; text-anchor=&#x22;middle&#x22; font-size=&#x22;11&#x22; font-weight=&#x22;400&#x22; fill=&#x22;var(--_text-sec)&#x22; dy=&#x22;3.8499999999999996&#x22;>@if(isOpen())</text>
</g>
<g class=&#x22;edge-label&#x22; data-from=&#x22;Content&#x22; data-to=&#x22;LabelToken&#x22; data-label=&#x22;provides MODAL_LABEL&#x22;>
  <rect x=&#x22;88.63954166666669&#x22; y=&#x22;326.00000000000006&#x22; width=&#x22;141.20199999999997&#x22; height=&#x22;30.3&#x22; rx=&#x22;2&#x22; ry=&#x22;2&#x22; fill=&#x22;var(--bg)&#x22; stroke=&#x22;var(--_inner-stroke)&#x22; stroke-width=&#x22;1&#x22; />
  <text x=&#x22;159.24054166666667&#x22; y=&#x22;341.15000000000003&#x22; text-anchor=&#x22;middle&#x22; font-size=&#x22;11&#x22; font-weight=&#x22;400&#x22; fill=&#x22;var(--_text-sec)&#x22; dy=&#x22;3.8499999999999996&#x22;>provides MODAL_LABEL</text>
</g>
<g class=&#x22;edge-label&#x22; data-from=&#x22;Header&#x22; data-to=&#x22;DialogRefToken&#x22; data-label=&#x22;inject(DIALOG_REF, optional) -&gt; close()&#x22;>
  <rect x=&#x22;285.1915416666667&#x22; y=&#x22;326.00000000000006&#x22; width=&#x22;199.41399999999996&#x22; height=&#x22;30.3&#x22; rx=&#x22;2&#x22; ry=&#x22;2&#x22; fill=&#x22;var(--bg)&#x22; stroke=&#x22;var(--_inner-stroke)&#x22; stroke-width=&#x22;1&#x22; />
  <text x=&#x22;384.8985416666667&#x22; y=&#x22;341.15000000000003&#x22; text-anchor=&#x22;middle&#x22; font-size=&#x22;11&#x22; font-weight=&#x22;400&#x22; fill=&#x22;var(--_text-sec)&#x22; dy=&#x22;3.8499999999999996&#x22;>inject(DIALOG_REF, optional) -&gt; close()</text>
</g>
<g class=&#x22;edge-label&#x22; data-from=&#x22;Title&#x22; data-to=&#x22;LabelToken&#x22; data-label=&#x22;effect: label.titleId.set(id)&#x22;>
  <rect x=&#x22;497.20254166666655&#x22; y=&#x22;434.90000000000003&#x22; width=&#x22;126.35200000000003&#x22; height=&#x22;30.3&#x22; rx=&#x22;2&#x22; ry=&#x22;2&#x22; fill=&#x22;var(--bg)&#x22; stroke=&#x22;var(--_inner-stroke)&#x22; stroke-width=&#x22;1&#x22; />
  <text x=&#x22;560.3785416666666&#x22; y=&#x22;450.05&#x22; text-anchor=&#x22;middle&#x22; font-size=&#x22;11&#x22; font-weight=&#x22;400&#x22; fill=&#x22;var(--_text-sec)&#x22; dy=&#x22;3.8499999999999996&#x22;>effect: label.titleId.set(id)</text>
</g>
<g class=&#x22;edge-label&#x22; data-from=&#x22;LabelToken&#x22; data-to=&#x22;Content&#x22; data-label=&#x22;titleId()&#x22;>
  <rect x=&#x22;233.84154166666667&#x22; y=&#x22;326.00000000000006&#x22; width=&#x22;47.35&#x22; height=&#x22;30.3&#x22; rx=&#x22;2&#x22; ry=&#x22;2&#x22; fill=&#x22;var(--bg)&#x22; stroke=&#x22;var(--_inner-stroke)&#x22; stroke-width=&#x22;1&#x22; />
  <text x=&#x22;257.5165416666667&#x22; y=&#x22;341.15000000000003&#x22; text-anchor=&#x22;middle&#x22; font-size=&#x22;11&#x22; font-weight=&#x22;400&#x22; fill=&#x22;var(--_text-sec)&#x22; dy=&#x22;3.8499999999999996&#x22;>titleId()</text>
</g>
<g class=&#x22;edge-label&#x22; data-from=&#x22;Dialog&#x22; data-to=&#x22;Host&#x22; data-label=&#x22;closed (DialogEvent)&#x22;>
  <rect x=&#x22;676.9230416666667&#x22; y=&#x22;87.9&#x22; width=&#x22;114.47200000000002&#x22; height=&#x22;30.3&#x22; rx=&#x22;2&#x22; ry=&#x22;2&#x22; fill=&#x22;var(--bg)&#x22; stroke=&#x22;var(--_inner-stroke)&#x22; stroke-width=&#x22;1&#x22; />
  <text x=&#x22;734.1590416666667&#x22; y=&#x22;103.05000000000001&#x22; text-anchor=&#x22;middle&#x22; font-size=&#x22;11&#x22; font-weight=&#x22;400&#x22; fill=&#x22;var(--_text-sec)&#x22; dy=&#x22;3.8499999999999996&#x22;>closed (DialogEvent)</text>
</g>
<g class=&#x22;node&#x22; data-id=&#x22;Host&#x22; data-label=&#x22;Host app&#x22; data-shape=&#x22;rectangle&#x22;>
  <rect x=&#x22;634.1835416666667&#x22; y=&#x22;161.2&#x22; width=&#x22;93.07900000000001&#x22; height=&#x22;36.900000000000006&#x22; rx=&#x22;0&#x22; ry=&#x22;0&#x22; fill=&#x22;var(--_node-fill)&#x22; stroke=&#x22;var(--_node-stroke)&#x22; stroke-width=&#x22;0.75&#x22; />
  <text x=&#x22;680.7230416666666&#x22; y=&#x22;179.64999999999998&#x22; text-anchor=&#x22;middle&#x22; font-size=&#x22;13&#x22; font-weight=&#x22;500&#x22; fill=&#x22;var(--_text)&#x22; dy=&#x22;4.55&#x22;>Host app</text>
</g>
<g class=&#x22;node&#x22; data-id=&#x22;Dialog&#x22; data-label=&#x22;&quot;DialogComponent (dialog, [dialog&#x22; data-shape=&#x22;rectangle&#x22;>
  <rect x=&#x22;413.957125&#x22; y=&#x22;8&#x22; width=&#x22;233.86899999999994&#x22; height=&#x22;36.900000000000006&#x22; rx=&#x22;0&#x22; ry=&#x22;0&#x22; fill=&#x22;var(--_node-fill)&#x22; stroke=&#x22;var(--_node-stroke)&#x22; stroke-width=&#x22;0.75&#x22; />
  <text x=&#x22;530.891625&#x22; y=&#x22;26.450000000000003&#x22; text-anchor=&#x22;middle&#x22; font-size=&#x22;13&#x22; font-weight=&#x22;500&#x22; fill=&#x22;var(--_text)&#x22; dy=&#x22;4.55&#x22;>&quot;DialogComponent (dialog, [dialog</text>
</g>
<g class=&#x22;node&#x22; data-id=&#x22;DialogRefToken&#x22; data-label=&#x22;DIALOG_REF&#x22; data-shape=&#x22;subroutine&#x22;>
  <rect x=&#x22;171.68554166666672&#x22; y=&#x22;399.30000000000007&#x22; width=&#x22;123.45999999999998&#x22; height=&#x22;36.900000000000006&#x22; rx=&#x22;0&#x22; ry=&#x22;0&#x22; fill=&#x22;var(--_node-fill)&#x22; stroke=&#x22;var(--_node-stroke)&#x22; stroke-width=&#x22;0.75&#x22; />
  <line x1=&#x22;179.68554166666672&#x22; y1=&#x22;399.30000000000007&#x22; x2=&#x22;179.68554166666672&#x22; y2=&#x22;436.20000000000005&#x22; stroke=&#x22;var(--_node-stroke)&#x22; stroke-width=&#x22;0.75&#x22; />
  <line x1=&#x22;287.1455416666667&#x22; y1=&#x22;399.30000000000007&#x22; x2=&#x22;287.1455416666667&#x22; y2=&#x22;436.20000000000005&#x22; stroke=&#x22;var(--_node-stroke)&#x22; stroke-width=&#x22;0.75&#x22; />
  <text x=&#x22;233.4155416666667&#x22; y=&#x22;417.75000000000006&#x22; text-anchor=&#x22;middle&#x22; font-size=&#x22;13&#x22; font-weight=&#x22;500&#x22; fill=&#x22;var(--_text)&#x22; dy=&#x22;4.55&#x22;>DIALOG_REF</text>
</g>
<g class=&#x22;node&#x22; data-id=&#x22;Content&#x22; data-label=&#x22;DialogContent (role=dialog, aria-modal)&#x22; data-shape=&#x22;rectangle&#x22;>
  <rect x=&#x22;339.7105416666667&#x22; y=&#x22;161.20000000000005&#x22; width=&#x22;266.47299999999996&#x22; height=&#x22;36.900000000000006&#x22; rx=&#x22;0&#x22; ry=&#x22;0&#x22; fill=&#x22;var(--_node-fill)&#x22; stroke=&#x22;var(--_node-stroke)&#x22; stroke-width=&#x22;0.75&#x22; />
  <text x=&#x22;472.9470416666667&#x22; y=&#x22;179.65000000000003&#x22; text-anchor=&#x22;middle&#x22; font-size=&#x22;13&#x22; font-weight=&#x22;500&#x22; fill=&#x22;var(--_text)&#x22; dy=&#x22;4.55&#x22;>DialogContent (role=dialog, aria-modal)</text>
</g>
<g class=&#x22;node&#x22; data-id=&#x22;LabelToken&#x22; data-label=&#x22;MODAL_LABEL&#x22; data-shape=&#x22;subroutine&#x22;>
  <rect x=&#x22;226.21333333333337&#x22; y=&#x22;484.20000000000005&#x22; width=&#x22;140.503&#x22; height=&#x22;36.900000000000006&#x22; rx=&#x22;0&#x22; ry=&#x22;0&#x22; fill=&#x22;var(--_node-fill)&#x22; stroke=&#x22;var(--_node-stroke)&#x22; stroke-width=&#x22;0.75&#x22; />
  <line x1=&#x22;234.21333333333337&#x22; y1=&#x22;484.20000000000005&#x22; x2=&#x22;234.21333333333337&#x22; y2=&#x22;521.1&#x22; stroke=&#x22;var(--_node-stroke)&#x22; stroke-width=&#x22;0.75&#x22; />
  <line x1=&#x22;358.71633333333335&#x22; y1=&#x22;484.20000000000005&#x22; x2=&#x22;358.71633333333335&#x22; y2=&#x22;521.1&#x22; stroke=&#x22;var(--_node-stroke)&#x22; stroke-width=&#x22;0.75&#x22; />
  <text x=&#x22;296.46483333333333&#x22; y=&#x22;502.65000000000003&#x22; text-anchor=&#x22;middle&#x22; font-size=&#x22;13&#x22; font-weight=&#x22;500&#x22; fill=&#x22;var(--_text)&#x22; dy=&#x22;4.55&#x22;>MODAL_LABEL</text>
</g>
<g class=&#x22;node&#x22; data-id=&#x22;Header&#x22; data-label=&#x22;DialogHeader&#x22; data-shape=&#x22;rectangle&#x22;>
  <rect x=&#x22;371.0142916666666&#x22; y=&#x22;246.10000000000008&#x22; width=&#x22;123.46&#x22; height=&#x22;36.900000000000006&#x22; rx=&#x22;0&#x22; ry=&#x22;0&#x22; fill=&#x22;var(--_node-fill)&#x22; stroke=&#x22;var(--_node-stroke)&#x22; stroke-width=&#x22;0.75&#x22; />
  <text x=&#x22;432.74429166666664&#x22; y=&#x22;264.55000000000007&#x22; text-anchor=&#x22;middle&#x22; font-size=&#x22;13&#x22; font-weight=&#x22;500&#x22; fill=&#x22;var(--_text)&#x22; dy=&#x22;4.55&#x22;>DialogHeader</text>
</g>
<g class=&#x22;node&#x22; data-id=&#x22;Title&#x22; data-label=&#x22;DialogTitle&#x22; data-shape=&#x22;rectangle&#x22;>
  <rect x=&#x22;508.6055416666666&#x22; y=&#x22;343&#x22; width=&#x22;104.19400000000002&#x22; height=&#x22;36.900000000000006&#x22; rx=&#x22;0&#x22; ry=&#x22;0&#x22; fill=&#x22;var(--_node-fill)&#x22; stroke=&#x22;var(--_node-stroke)&#x22; stroke-width=&#x22;0.75&#x22; />
  <text x=&#x22;560.7025416666667&#x22; y=&#x22;361.45&#x22; text-anchor=&#x22;middle&#x22; font-size=&#x22;13&#x22; font-weight=&#x22;500&#x22; fill=&#x22;var(--_text)&#x22; dy=&#x22;4.55&#x22;>DialogTitle</text>
</g>
<g class=&#x22;node&#x22; data-id=&#x22;Body&#x22; data-label=&#x22;DialogBody&#x22; data-shape=&#x22;rectangle&#x22;>
  <rect x=&#x22;659.3245416666666&#x22; y=&#x22;246.10000000000002&#x22; width=&#x22;110.122&#x22; height=&#x22;36.900000000000006&#x22; rx=&#x22;0&#x22; ry=&#x22;0&#x22; fill=&#x22;var(--_node-fill)&#x22; stroke=&#x22;var(--_node-stroke)&#x22; stroke-width=&#x22;0.75&#x22; />
  <text x=&#x22;714.3855416666667&#x22; y=&#x22;264.55&#x22; text-anchor=&#x22;middle&#x22; font-size=&#x22;13&#x22; font-weight=&#x22;500&#x22; fill=&#x22;var(--_text)&#x22; dy=&#x22;4.55&#x22;>DialogBody</text>
</g>
<g class=&#x22;node&#x22; data-id=&#x22;Description&#x22; data-label=&#x22;DialogDescription&#x22; data-shape=&#x22;rectangle&#x22;>
  <rect x=&#x22;640.7995416666666&#x22; y=&#x22;343&#x22; width=&#x22;147.17200000000003&#x22; height=&#x22;36.900000000000006&#x22; rx=&#x22;0&#x22; ry=&#x22;0&#x22; fill=&#x22;var(--_node-fill)&#x22; stroke=&#x22;var(--_node-stroke)&#x22; stroke-width=&#x22;0.75&#x22; />
  <text x=&#x22;714.3855416666667&#x22; y=&#x22;361.45&#x22; text-anchor=&#x22;middle&#x22; font-size=&#x22;13&#x22; font-weight=&#x22;500&#x22; fill=&#x22;var(--_text)&#x22; dy=&#x22;4.55&#x22;>DialogDescription</text>
</g>
<g class=&#x22;node&#x22; data-id=&#x22;Footer&#x22; data-label=&#x22;DialogFooter&#x22; data-shape=&#x22;rectangle&#x22;>
  <rect x=&#x22;797.4465416666666&#x22; y=&#x22;246.10000000000002&#x22; width=&#x22;119.01400000000001&#x22; height=&#x22;36.900000000000006&#x22; rx=&#x22;0&#x22; ry=&#x22;0&#x22; fill=&#x22;var(--_node-fill)&#x22; stroke=&#x22;var(--_node-stroke)&#x22; stroke-width=&#x22;0.75&#x22; />
  <text x=&#x22;856.9535416666665&#x22; y=&#x22;264.55&#x22; text-anchor=&#x22;middle&#x22; font-size=&#x22;13&#x22; font-weight=&#x22;500&#x22; fill=&#x22;var(--_text)&#x22; dy=&#x22;4.55&#x22;>DialogFooter</text>
</g>
</svg>"
  chart="flowchart TD
    Host[&#x22;Host app&#x22;] -- &#x22;#dialog attribute&#x22; --> Dialog[&#x22;DialogComponent (dialog, [dialog])&#x22;]
    Dialog -- &#x22;provides DIALOG_REF&#x22; --> DialogRefToken[[&#x22;DIALOG_REF&#x22;]]
    Dialog -- &#x22;@if(isOpen())&#x22; --> Content[&#x22;DialogContent (role=dialog, aria-modal)&#x22;]
    Content -- &#x22;provides MODAL_LABEL&#x22; --> LabelToken[[&#x22;MODAL_LABEL&#x22;]]
    Content --> Header[&#x22;DialogHeader&#x22;]
    Header -- &#x22;inject(DIALOG_REF, optional) -> close()&#x22; --> DialogRefToken
    Header --> Title[&#x22;DialogTitle&#x22;]
    Title -- &#x22;effect: label.titleId.set(id)&#x22; --> LabelToken
    LabelToken -- &#x22;titleId()&#x22; --> Content
    Content --> Body[&#x22;DialogBody&#x22;]
    Body --> Description[&#x22;DialogDescription&#x22;]
    Content --> Footer[&#x22;DialogFooter&#x22;]
    Dialog -- &#x22;closed (DialogEvent)&#x22; --> Host"
/>

\`DialogContent\` never needs a \`for\` or an explicit id to associate its title: \`DialogTitle\` publishes its own
id (generated, or set explicitly) into the \`MODAL_LABEL\` token it shares with \`DialogContent\`, which reads it
back for \`aria-labelledby\`. The same token pattern lets \`DialogHeader\`'s built-in close button — and any
custom sub-component you project — close the dialog by injecting \`DIALOG_REF\`, without ever depending on
\`DialogComponent\` itself (see [Pitfalls](#pitfalls)).

**Three open modes**, all on the same template reference:

* \`show()\` — non-modal. On a real \`<dialog>\` tag this has **no** backdrop.
* \`showModal()\` — modal, native \`<dialog>\` semantics (native focus trap, native \`Escape\`) when applied to a
  real \`<dialog>\` tag.
* \`showPopover()\` — the native Popover API, light-dismiss.

The imperative call itself goes through \`DialogService\`, which \`createCallable\` wraps:

<Mermaid
  svg="<svg xmlns=&#x22;http://www.w3.org/2000/svg&#x22; viewBox=&#x22;0 0 722.994 590&#x22; width=&#x22;722.994&#x22; height=&#x22;590&#x22; style=&#x22;--bg:var(--color-fd-card);--fg:var(--color-fd-foreground);--line:var(--color-fd-muted-foreground);--accent:var(--color-fd-primary);--muted:var(--color-fd-muted-foreground);--surface:var(--color-fd-secondary);--border:color-mix(in oklab, var(--color-fd-muted-foreground) 70%, var(--color-fd-border))&#x22;>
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
<line class=&#x22;lifeline&#x22; data-actor=&#x22;Caller&#x22; x1=&#x22;70&#x22; y1=&#x22;70&#x22; x2=&#x22;70&#x22; y2=&#x22;560&#x22; stroke=&#x22;var(--_line)&#x22; stroke-width=&#x22;0.75&#x22; stroke-dasharray=&#x22;6 4&#x22; />
<line class=&#x22;lifeline&#x22; data-actor=&#x22;Callable&#x22; x1=&#x22;210&#x22; y1=&#x22;70&#x22; x2=&#x22;210&#x22; y2=&#x22;560&#x22; stroke=&#x22;var(--_line)&#x22; stroke-width=&#x22;0.75&#x22; stroke-dasharray=&#x22;6 4&#x22; />
<line class=&#x22;lifeline&#x22; data-actor=&#x22;Service&#x22; x1=&#x22;350&#x22; y1=&#x22;70&#x22; x2=&#x22;350&#x22; y2=&#x22;560&#x22; stroke=&#x22;var(--_line)&#x22; stroke-width=&#x22;0.75&#x22; stroke-dasharray=&#x22;6 4&#x22; />
<line class=&#x22;lifeline&#x22; data-actor=&#x22;Instance&#x22; x1=&#x22;506.942&#x22; y1=&#x22;70&#x22; x2=&#x22;506.942&#x22; y2=&#x22;560&#x22; stroke=&#x22;var(--_line)&#x22; stroke-width=&#x22;0.75&#x22; stroke-dasharray=&#x22;6 4&#x22; />
<line class=&#x22;lifeline&#x22; data-actor=&#x22;Ref&#x22; x1=&#x22;646.942&#x22; y1=&#x22;70&#x22; x2=&#x22;646.942&#x22; y2=&#x22;560&#x22; stroke=&#x22;var(--_line)&#x22; stroke-width=&#x22;0.75&#x22; stroke-dasharray=&#x22;6 4&#x22; />
<g class=&#x22;message&#x22; data-from=&#x22;Caller&#x22; data-to=&#x22;Callable&#x22; data-label=&#x22;Confirm.call(props, options?)&#x22; data-line-style=&#x22;solid&#x22; data-arrow-head=&#x22;filled&#x22; data-self=&#x22;false&#x22;>
  <line x1=&#x22;70&#x22; y1=&#x22;90&#x22; x2=&#x22;210&#x22; y2=&#x22;90&#x22; stroke=&#x22;var(--_line)&#x22; stroke-width=&#x22;1&#x22; marker-end=&#x22;url(#seq-arrow)&#x22; />
  <text x=&#x22;140&#x22; y=&#x22;80&#x22; font-size=&#x22;11&#x22; text-anchor=&#x22;middle&#x22; font-weight=&#x22;400&#x22; fill=&#x22;var(--_text-muted)&#x22; dy=&#x22;3.8499999999999996&#x22;>Confirm.call(props, options?)</text>
</g>
<g class=&#x22;message&#x22; data-from=&#x22;Callable&#x22; data-to=&#x22;Service&#x22; data-label=&#x22;dialogService.call(ConfirmDialog, props, options)&#x22; data-line-style=&#x22;solid&#x22; data-arrow-head=&#x22;filled&#x22; data-self=&#x22;false&#x22;>
  <line x1=&#x22;210&#x22; y1=&#x22;130&#x22; x2=&#x22;350&#x22; y2=&#x22;130&#x22; stroke=&#x22;var(--_line)&#x22; stroke-width=&#x22;1&#x22; marker-end=&#x22;url(#seq-arrow)&#x22; />
  <text x=&#x22;280&#x22; y=&#x22;120&#x22; font-size=&#x22;11&#x22; text-anchor=&#x22;middle&#x22; font-weight=&#x22;400&#x22; fill=&#x22;var(--_text-muted)&#x22; dy=&#x22;3.8499999999999996&#x22;>dialogService.call(ConfirmDialog, props, options)</text>
</g>
<g class=&#x22;message&#x22; data-from=&#x22;Service&#x22; data-to=&#x22;Ref&#x22; data-label=&#x22;new CallRef(), props.set(props)&#x22; data-line-style=&#x22;solid&#x22; data-arrow-head=&#x22;filled&#x22; data-self=&#x22;false&#x22;>
  <line x1=&#x22;350&#x22; y1=&#x22;170&#x22; x2=&#x22;646.942&#x22; y2=&#x22;170&#x22; stroke=&#x22;var(--_line)&#x22; stroke-width=&#x22;1&#x22; marker-end=&#x22;url(#seq-arrow)&#x22; />
  <text x=&#x22;498.471&#x22; y=&#x22;160&#x22; font-size=&#x22;11&#x22; text-anchor=&#x22;middle&#x22; font-weight=&#x22;400&#x22; fill=&#x22;var(--_text-muted)&#x22; dy=&#x22;3.8499999999999996&#x22;>new CallRef(), props.set(props)</text>
</g>
<g class=&#x22;message&#x22; data-from=&#x22;Service&#x22; data-to=&#x22;Instance&#x22; data-label=&#x22;createComponent(), providing CALL_REF&#x22; data-line-style=&#x22;solid&#x22; data-arrow-head=&#x22;filled&#x22; data-self=&#x22;false&#x22;>
  <line x1=&#x22;350&#x22; y1=&#x22;210&#x22; x2=&#x22;506.942&#x22; y2=&#x22;210&#x22; stroke=&#x22;var(--_line)&#x22; stroke-width=&#x22;1&#x22; marker-end=&#x22;url(#seq-arrow)&#x22; />
  <text x=&#x22;428.471&#x22; y=&#x22;200&#x22; font-size=&#x22;11&#x22; text-anchor=&#x22;middle&#x22; font-weight=&#x22;400&#x22; fill=&#x22;var(--_text-muted)&#x22; dy=&#x22;3.8499999999999996&#x22;>createComponent(), providing CALL_REF</text>
</g>
<g class=&#x22;message&#x22; data-from=&#x22;Instance&#x22; data-to=&#x22;Ref&#x22; data-label=&#x22;injectCallRef() reads props()&#x22; data-line-style=&#x22;solid&#x22; data-arrow-head=&#x22;filled&#x22; data-self=&#x22;false&#x22;>
  <line x1=&#x22;506.942&#x22; y1=&#x22;250&#x22; x2=&#x22;646.942&#x22; y2=&#x22;250&#x22; stroke=&#x22;var(--_line)&#x22; stroke-width=&#x22;1&#x22; marker-end=&#x22;url(#seq-arrow)&#x22; />
  <text x=&#x22;576.942&#x22; y=&#x22;240&#x22; font-size=&#x22;11&#x22; text-anchor=&#x22;middle&#x22; font-weight=&#x22;400&#x22; fill=&#x22;var(--_text-muted)&#x22; dy=&#x22;3.8499999999999996&#x22;>injectCallRef() reads props()</text>
</g>
<g class=&#x22;message&#x22; data-from=&#x22;Instance&#x22; data-to=&#x22;Instance&#x22; data-label=&#x22;afterNextRender(showModal)&#x22; data-line-style=&#x22;solid&#x22; data-arrow-head=&#x22;filled&#x22; data-self=&#x22;true&#x22;>
  <polyline points=&#x22;506.942,290 536.942,290 536.942,310 506.942,310&#x22; fill=&#x22;none&#x22; stroke=&#x22;var(--_line)&#x22; stroke-width=&#x22;1&#x22; marker-end=&#x22;url(#seq-arrow)&#x22; />
  <text x=&#x22;544.942&#x22; y=&#x22;300&#x22; font-size=&#x22;11&#x22; text-anchor=&#x22;start&#x22; font-weight=&#x22;400&#x22; fill=&#x22;var(--_text-muted)&#x22; dy=&#x22;3.8499999999999996&#x22;>afterNextRender(showModal)</text>
</g>
<g class=&#x22;message&#x22; data-from=&#x22;Caller&#x22; data-to=&#x22;Instance&#x22; data-label=&#x22;user confirms, cancels, or presses Escape&#x22; data-line-style=&#x22;dashed&#x22; data-arrow-head=&#x22;filled&#x22; data-self=&#x22;false&#x22;>
  <line x1=&#x22;70&#x22; y1=&#x22;360&#x22; x2=&#x22;506.942&#x22; y2=&#x22;360&#x22; stroke=&#x22;var(--_line)&#x22; stroke-width=&#x22;1&#x22; stroke-dasharray=&#x22;6 4&#x22; marker-end=&#x22;url(#seq-arrow)&#x22; />
  <text x=&#x22;288.471&#x22; y=&#x22;350&#x22; font-size=&#x22;11&#x22; text-anchor=&#x22;middle&#x22; font-weight=&#x22;400&#x22; fill=&#x22;var(--_text-muted)&#x22; dy=&#x22;3.8499999999999996&#x22;>user confirms, cancels, or presses Escape</text>
</g>
<g class=&#x22;message&#x22; data-from=&#x22;Instance&#x22; data-to=&#x22;Ref&#x22; data-label=&#x22;(closed) calls call.end(result)&#x22; data-line-style=&#x22;solid&#x22; data-arrow-head=&#x22;filled&#x22; data-self=&#x22;false&#x22;>
  <line x1=&#x22;506.942&#x22; y1=&#x22;400&#x22; x2=&#x22;646.942&#x22; y2=&#x22;400&#x22; stroke=&#x22;var(--_line)&#x22; stroke-width=&#x22;1&#x22; marker-end=&#x22;url(#seq-arrow)&#x22; />
  <text x=&#x22;576.942&#x22; y=&#x22;390&#x22; font-size=&#x22;11&#x22; text-anchor=&#x22;middle&#x22; font-weight=&#x22;400&#x22; fill=&#x22;var(--_text-muted)&#x22; dy=&#x22;3.8499999999999996&#x22;>(closed) calls call.end(result)</text>
</g>
<g class=&#x22;message&#x22; data-from=&#x22;Ref&#x22; data-to=&#x22;Service&#x22; data-label=&#x22;resolves the pending promise&#x22; data-line-style=&#x22;solid&#x22; data-arrow-head=&#x22;filled&#x22; data-self=&#x22;false&#x22;>
  <line x1=&#x22;646.942&#x22; y1=&#x22;440&#x22; x2=&#x22;350&#x22; y2=&#x22;440&#x22; stroke=&#x22;var(--_line)&#x22; stroke-width=&#x22;1&#x22; marker-end=&#x22;url(#seq-arrow)&#x22; />
  <text x=&#x22;498.471&#x22; y=&#x22;430&#x22; font-size=&#x22;11&#x22; text-anchor=&#x22;middle&#x22; font-weight=&#x22;400&#x22; fill=&#x22;var(--_text-muted)&#x22; dy=&#x22;3.8499999999999996&#x22;>resolves the pending promise</text>
</g>
<g class=&#x22;message&#x22; data-from=&#x22;Service&#x22; data-to=&#x22;Caller&#x22; data-label=&#x22;Promise resolves with result&#x22; data-line-style=&#x22;dashed&#x22; data-arrow-head=&#x22;filled&#x22; data-self=&#x22;false&#x22;>
  <line x1=&#x22;350&#x22; y1=&#x22;480&#x22; x2=&#x22;70&#x22; y2=&#x22;480&#x22; stroke=&#x22;var(--_line)&#x22; stroke-width=&#x22;1&#x22; stroke-dasharray=&#x22;6 4&#x22; marker-end=&#x22;url(#seq-arrow)&#x22; />
  <text x=&#x22;210&#x22; y=&#x22;470&#x22; font-size=&#x22;11&#x22; text-anchor=&#x22;middle&#x22; font-weight=&#x22;400&#x22; fill=&#x22;var(--_text-muted)&#x22; dy=&#x22;3.8499999999999996&#x22;>Promise resolves with result</text>
</g>
<g class=&#x22;message&#x22; data-from=&#x22;Service&#x22; data-to=&#x22;Instance&#x22; data-label=&#x22;after unmountDelay, destroyInstance()&#x22; data-line-style=&#x22;solid&#x22; data-arrow-head=&#x22;filled&#x22; data-self=&#x22;false&#x22;>
  <line x1=&#x22;350&#x22; y1=&#x22;520&#x22; x2=&#x22;506.942&#x22; y2=&#x22;520&#x22; stroke=&#x22;var(--_line)&#x22; stroke-width=&#x22;1&#x22; marker-end=&#x22;url(#seq-arrow)&#x22; />
  <text x=&#x22;428.471&#x22; y=&#x22;510&#x22; font-size=&#x22;11&#x22; text-anchor=&#x22;middle&#x22; font-weight=&#x22;400&#x22; fill=&#x22;var(--_text-muted)&#x22; dy=&#x22;3.8499999999999996&#x22;>after unmountDelay, destroyInstance()</text>
</g>
<g class=&#x22;actor&#x22; data-id=&#x22;Caller&#x22; data-label=&#x22;Caller&#x22; data-type=&#x22;participant&#x22;>
  <rect x=&#x22;30&#x22; y=&#x22;30&#x22; width=&#x22;80&#x22; height=&#x22;40&#x22; rx=&#x22;4&#x22; ry=&#x22;4&#x22; fill=&#x22;var(--_node-fill)&#x22; stroke=&#x22;var(--_node-stroke)&#x22; stroke-width=&#x22;1&#x22; />
  <text x=&#x22;70&#x22; y=&#x22;50&#x22; font-size=&#x22;13&#x22; text-anchor=&#x22;middle&#x22; font-weight=&#x22;500&#x22; fill=&#x22;var(--_text)&#x22; dy=&#x22;4.55&#x22;>Caller</text>
</g>
<g class=&#x22;actor&#x22; data-id=&#x22;Callable&#x22; data-label=&#x22;Confirm&#x22; data-type=&#x22;participant&#x22;>
  <rect x=&#x22;170&#x22; y=&#x22;30&#x22; width=&#x22;80&#x22; height=&#x22;40&#x22; rx=&#x22;4&#x22; ry=&#x22;4&#x22; fill=&#x22;var(--_node-fill)&#x22; stroke=&#x22;var(--_node-stroke)&#x22; stroke-width=&#x22;1&#x22; />
  <text x=&#x22;210&#x22; y=&#x22;50&#x22; font-size=&#x22;13&#x22; text-anchor=&#x22;middle&#x22; font-weight=&#x22;500&#x22; fill=&#x22;var(--_text)&#x22; dy=&#x22;4.55&#x22;>Confirm</text>
</g>
<g class=&#x22;actor&#x22; data-id=&#x22;Service&#x22; data-label=&#x22;DialogService&#x22; data-type=&#x22;participant&#x22;>
  <rect x=&#x22;290.788&#x22; y=&#x22;30&#x22; width=&#x22;118.424&#x22; height=&#x22;40&#x22; rx=&#x22;4&#x22; ry=&#x22;4&#x22; fill=&#x22;var(--_node-fill)&#x22; stroke=&#x22;var(--_node-stroke)&#x22; stroke-width=&#x22;1&#x22; />
  <text x=&#x22;350&#x22; y=&#x22;50&#x22; font-size=&#x22;13&#x22; text-anchor=&#x22;middle&#x22; font-weight=&#x22;500&#x22; fill=&#x22;var(--_text)&#x22; dy=&#x22;4.55&#x22;>DialogService</text>
</g>
<g class=&#x22;actor&#x22; data-id=&#x22;Instance&#x22; data-label=&#x22;ConfirmDialog&#x22; data-type=&#x22;participant&#x22;>
  <rect x=&#x22;449.212&#x22; y=&#x22;30&#x22; width=&#x22;115.46000000000001&#x22; height=&#x22;40&#x22; rx=&#x22;4&#x22; ry=&#x22;4&#x22; fill=&#x22;var(--_node-fill)&#x22; stroke=&#x22;var(--_node-stroke)&#x22; stroke-width=&#x22;1&#x22; />
  <text x=&#x22;506.942&#x22; y=&#x22;50&#x22; font-size=&#x22;13&#x22; text-anchor=&#x22;middle&#x22; font-weight=&#x22;500&#x22; fill=&#x22;var(--_text)&#x22; dy=&#x22;4.55&#x22;>ConfirmDialog</text>
</g>
<g class=&#x22;actor&#x22; data-id=&#x22;Ref&#x22; data-label=&#x22;CallRef&#x22; data-type=&#x22;participant&#x22;>
  <rect x=&#x22;606.942&#x22; y=&#x22;30&#x22; width=&#x22;80&#x22; height=&#x22;40&#x22; rx=&#x22;4&#x22; ry=&#x22;4&#x22; fill=&#x22;var(--_node-fill)&#x22; stroke=&#x22;var(--_node-stroke)&#x22; stroke-width=&#x22;1&#x22; />
  <text x=&#x22;646.942&#x22; y=&#x22;50&#x22; font-size=&#x22;13&#x22; text-anchor=&#x22;middle&#x22; font-weight=&#x22;500&#x22; fill=&#x22;var(--_text)&#x22; dy=&#x22;4.55&#x22;>CallRef</text>
</g>
</svg>"
  chart="sequenceDiagram
    participant Caller
    participant Callable as Confirm
    participant Service as DialogService
    participant Instance as ConfirmDialog
    participant Ref as CallRef

    Caller->>Callable: Confirm.call(props, options?)
    Callable->>Service: dialogService.call(ConfirmDialog, props, options)
    Service->>Ref: new CallRef(), props.set(props)
    Service->>Instance: createComponent(), providing CALL_REF
    Instance->>Ref: injectCallRef() reads props()
    Instance->>Instance: afterNextRender(showModal)
    Caller-->>Instance: user confirms, cancels, or presses Escape
    Instance->>Ref: (closed) calls call.end(result)
    Ref->>Service: resolves the pending promise
    Service-->>Caller: Promise resolves with result
    Service->>Instance: after unmountDelay, destroyInstance()"
/>

Calling a callable more than once mounts independent, concurrently open instances rather than replacing the
previous one — \`DialogService.call()\` stacks by design, which is what lets \`injectCallRef().index()\` and
\`.stackSize()\` drive position-aware UI in a stacked notification (see [Recipes](#recipes)).

## Recipes [#recipes]

### Compose all six slots, and the three open modes [#compose-all-six-slots-and-the-three-open-modes]

A declarative (non-callable) dialog, using every layout slot plus the three ways to open the same \`<dialog>\`
reference.

<CodeSample id="dialog-full-composition" title="All six slots, three open modes">
  <Lang value="angular">
    \`\`\`ts title="sample.component.ts"
    import { Component } from "@angular/core";
    import {
      BadgeComponent,
      ButtonComponent,
      DialogBodyComponent,
      DialogComponent,
      DialogContentComponent,
      DialogDescriptionComponent,
      DialogFooterComponent,
      DialogHeaderComponent,
      DialogTitleComponent,
    } from "@sinequa/galactik";

    @Component({
      selector: "sample-component",
      imports: [
        DialogComponent,
        DialogContentComponent,
        DialogHeaderComponent,
        DialogTitleComponent,
        DialogBodyComponent,
        DialogDescriptionComponent,
        DialogFooterComponent,
        BadgeComponent,
        ButtonComponent,
      ],
      template: \`
        <div class="flex gap-2">
          <button variant="secondary" size="md" (click)="dialog.show()">Open (non-modal)</button>
          <button variant="secondary" size="md" (click)="dialog.showModal()">Open (modal)</button>
          <button variant="secondary" size="md" (click)="dialog.showPopover()">Open (popover)</button>
        </div>

        <dialog #dialog="dialog" id="profileDialog">
          <DialogContent size="md">
            <DialogHeader>
              <badge variant="icon" scheme="info" size="md" aria-label="Information">i</badge>
              <DialogTitle>Edit profile</DialogTitle>
            </DialogHeader>
            <DialogBody>
              <DialogDescription>Make changes to your profile here. Click save when you're done.</DialogDescription>
            </DialogBody>
            <DialogFooter>
              <!-- Native Invoker Commands API — closes "profileDialog" without a click handler. -->
              <button variant="secondary" size="md" command="close" commandfor="profileDialog">Cancel</button>
              <button variant="primary" size="md" (click)="dialog.close('dialog-confirm')">Save changes</button>
            </DialogFooter>
          </DialogContent>
        </dialog>
      \`,
    })
    export class SampleComponent {}
    \`\`\`
  </Lang>
</CodeSample>

### Typed payload in, typed result out [#typed-payload-in-typed-result-out]

\`createCallable<P, R>\` types both the arguments passed into \`call(props)\` and the value the promise resolves
with — here a \`{ name: string } | null\` result, \`null\` on cancel.

<CodeSample id="dialog-typed-form" title="Editing a name, with a typed result">
  <Lang value="angular">
    \`\`\`ts title="edit-name-dialog.ts"
    import { afterNextRender, Component, signal, viewChild } from "@angular/core";
    import {
      ButtonComponent,
      createCallable,
      DialogBodyComponent,
      DialogComponent,
      DialogContentComponent,
      DialogFooterComponent,
      DialogHeaderComponent,
      DialogTitleComponent,
      injectCallRef,
      InputComponent,
      InputControlDirective,
    } from "@sinequa/galactik";

    interface EditNameProps {
      currentName: string;
    }
    type EditNameResult = { name: string } | null;

    @Component({
      selector: "edit-name-dialog",
      imports: [
        DialogComponent,
        DialogContentComponent,
        DialogHeaderComponent,
        DialogTitleComponent,
        DialogBodyComponent,
        DialogFooterComponent,
        InputComponent,
        InputControlDirective,
        ButtonComponent,
      ],
      template: \`
        <dialog #dialog="dialog" (closed)="onClosed()">
          <DialogContent size="sm">
            <DialogHeader>
              <DialogTitle>Edit name</DialogTitle>
            </DialogHeader>
            <DialogBody>
              <input-group>
                <input
                  input-control
                  type="text"
                  [value]="name()"
                  (input)="name.set($any($event.target).value)"
                  aria-label="Name"
                />
              </input-group>
            </DialogBody>
            <DialogFooter>
              <button variant="secondary" size="md" (click)="dialog.cancel()">Cancel</button>
              <button variant="primary" size="md" [disabled]="!name().trim()" (click)="save()">Save</button>
            </DialogFooter>
          </DialogContent>
        </dialog>
      \`,
    })
    export class EditNameDialog {
      protected readonly call = injectCallRef<EditNameProps, EditNameResult>();
      protected readonly name = signal("");
      private readonly dialog = viewChild.required(DialogComponent);
      private saved = false;

      constructor() {
        this.name.set(this.call.props().currentName);
        afterNextRender(() => this.dialog().showModal());
      }

      protected save() {
        this.saved = true;
        this.call.end({ name: this.name().trim() });
        this.dialog().close("dialog-confirm");
      }

      // Cancel / Escape / backdrop all land here without having gone through save().
      protected onClosed() {
        if (!this.saved) this.call.end(null);
      }
    }

    export const EditName = createCallable<EditNameProps, EditNameResult>(EditNameDialog);
    \`\`\`
  </Lang>
</CodeSample>

### Stacked, position-aware dialogs [#stacked-position-aware-dialogs]

Calling a callable several times in a row mounts independent, concurrently open instances rather than
replacing the previous one. \`injectCallRef()\` exposes \`index()\`/\`stackSize()\` for position-aware UI, and
\`ended()\` for driving an exit-animation state while teardown is pending. \`call(props, options)\` also accepts
an explicit \`injector\` — useful when \`provideCallable()\` was not registered, or from a lazily-loaded
subtree, whose route-level providers the dialog then resolves too — an \`unmountDelay\` that leaves time for a CSS exit transition before the component is destroyed, and a
\`container\` that changes where the dialog is mounted ([next recipe](#open-a-dialog-from-inside-a-native-popover--container)).

<CodeSample id="dialog-stacked" title="A stacked, dismissible notice">
  <Lang value="angular">
    \`\`\`ts title="stacked-toast-dialog.ts"
    import { afterNextRender, Component, viewChild } from "@angular/core";
    import {
      ButtonComponent,
      createCallable,
      DialogBodyComponent,
      DialogComponent,
      DialogContentComponent,
      injectCallRef,
    } from "@sinequa/galactik";

    @Component({
      selector: "stacked-toast-dialog",
      imports: [DialogComponent, DialogContentComponent, DialogBodyComponent, ButtonComponent],
      template: \`
        <!-- Plain "dialog" attribute, matching the "dialog, [dialog]" selector on any host element. -->
        <div dialog #dlg="dialog" [class.opacity-0]="call.ended()" (closed)="call.end()">
          <DialogContent size="sm">
            <DialogBody>
              <p>Notice {{ call.index() + 1 }} of {{ call.stackSize() }}</p>
              <p>{{ call.props().message }}</p>
              <button variant="primary" size="md" [disabled]="call.ended()" (click)="dlg.close()">Dismiss</button>
            </DialogBody>
          </DialogContent>
        </div>
      \`,
    })
    export class StackedToastDialog {
      // R = void here: this dialog just needs to be dismissed, no result value.
      protected readonly call = injectCallRef<{ message: string }>();
      private readonly dlg = viewChild.required(DialogComponent);

      constructor() {
        afterNextRender(() => this.dlg().show());
      }
    }

    // unmountDelay: 200 — leaves time for the opacity transition to play before teardown.
    export const Notify = createCallable<{ message: string }>(StackedToastDialog, 200);
    \`\`\`
  </Lang>
</CodeSample>

### Close the parent dialog from a projected sub-component — \`DIALOG_REF\` [#close-the-parent-dialog-from-a-projected-sub-component--dialog_ref]

Content projected into a dialog — including your own reusable pieces, not just \`DialogHeader\`'s built-in
close button — closes the parent dialog by injecting \`DIALOG_REF\`. This is exactly the pattern
\`DialogHeaderComponent\`'s own close button uses internally.

<CodeSample id="dialog-ref-subcomponent" title="A reusable close button for projected content">
  <Lang value="angular">
    \`\`\`ts title="dialog-close-button.ts"
    import { Directive, inject } from "@angular/core";
    import { DIALOG_REF } from "@sinequa/galactik";

    @Directive({
      selector: "button[dialogClose]",
      host: { "(click)": "dialogRef?.close()" },
    })
    export class DialogCloseButtonDirective {
      // Optional — injecting DIALOG_REF works whether or not this button ends up inside a Dialog.
      private readonly dialogRef = inject(DIALOG_REF, { optional: true });
    }
    \`\`\`
  </Lang>
</CodeSample>

### Open a dialog from inside a native popover — \`container\` [#open-a-dialog-from-inside-a-native-popover--container]

A callable dialog is mounted in \`document.body\`. That is a problem when the caller lives in a native
\`popover="auto"\` (the \`[popover]\` directive, a filter panel, a dropdown): \`showModal()\` hides every auto popover
that is **not an ancestor of the dialog**, so the popover closes the instant the dialog opens — and whatever
the popover rendered is destroyed with it, the dialog included.

Pass the popover element as \`container\`: the dialog is then a DOM descendant of the popover, the browser keeps
the popover open behind the modal, and the dialog still renders in the top layer above it.

<Mermaid
  svg="<svg xmlns=&#x22;http://www.w3.org/2000/svg&#x22; viewBox=&#x22;0 0 633.6280000000002 295&#x22; width=&#x22;633.6280000000002&#x22; height=&#x22;295&#x22; style=&#x22;--bg:var(--color-fd-card);--fg:var(--color-fd-foreground);--line:var(--color-fd-muted-foreground);--accent:var(--color-fd-primary);--muted:var(--color-fd-muted-foreground);--surface:var(--color-fd-secondary);--border:color-mix(in oklab, var(--color-fd-muted-foreground) 70%, var(--color-fd-border))&#x22;>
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
<line class=&#x22;lifeline&#x22; data-actor=&#x22;Facet&#x22; x1=&#x22;122.1865&#x22; y1=&#x22;70&#x22; x2=&#x22;122.1865&#x22; y2=&#x22;265&#x22; stroke=&#x22;var(--_line)&#x22; stroke-width=&#x22;0.75&#x22; stroke-dasharray=&#x22;6 4&#x22; />
<line class=&#x22;lifeline&#x22; data-actor=&#x22;Service&#x22; x1=&#x22;313.58500000000004&#x22; y1=&#x22;70&#x22; x2=&#x22;313.58500000000004&#x22; y2=&#x22;265&#x22; stroke=&#x22;var(--_line)&#x22; stroke-width=&#x22;0.75&#x22; stroke-dasharray=&#x22;6 4&#x22; />
<line class=&#x22;lifeline&#x22; data-actor=&#x22;Popover&#x22; x1=&#x22;474.97300000000007&#x22; y1=&#x22;70&#x22; x2=&#x22;474.97300000000007&#x22; y2=&#x22;265&#x22; stroke=&#x22;var(--_line)&#x22; stroke-width=&#x22;0.75&#x22; stroke-dasharray=&#x22;6 4&#x22; />
<g class=&#x22;message&#x22; data-from=&#x22;Facet&#x22; data-to=&#x22;Service&#x22; data-label=&#x22;Confirm.call(props, container = popover)&#x22; data-line-style=&#x22;solid&#x22; data-arrow-head=&#x22;filled&#x22; data-self=&#x22;false&#x22;>
  <line x1=&#x22;122.1865&#x22; y1=&#x22;90&#x22; x2=&#x22;313.58500000000004&#x22; y2=&#x22;90&#x22; stroke=&#x22;var(--_line)&#x22; stroke-width=&#x22;1&#x22; marker-end=&#x22;url(#seq-arrow)&#x22; />
  <text x=&#x22;217.88575000000003&#x22; y=&#x22;80&#x22; font-size=&#x22;11&#x22; text-anchor=&#x22;middle&#x22; font-weight=&#x22;400&#x22; fill=&#x22;var(--_text-muted)&#x22; dy=&#x22;3.8499999999999996&#x22;>Confirm.call(props, container = popover)</text>
</g>
<g class=&#x22;message&#x22; data-from=&#x22;Service&#x22; data-to=&#x22;Popover&#x22; data-label=&#x22;appendChild(dialog host)&#x22; data-line-style=&#x22;solid&#x22; data-arrow-head=&#x22;filled&#x22; data-self=&#x22;false&#x22;>
  <line x1=&#x22;313.58500000000004&#x22; y1=&#x22;130&#x22; x2=&#x22;474.97300000000007&#x22; y2=&#x22;130&#x22; stroke=&#x22;var(--_line)&#x22; stroke-width=&#x22;1&#x22; marker-end=&#x22;url(#seq-arrow)&#x22; />
  <text x=&#x22;394.27900000000005&#x22; y=&#x22;120&#x22; font-size=&#x22;11&#x22; text-anchor=&#x22;middle&#x22; font-weight=&#x22;400&#x22; fill=&#x22;var(--_text-muted)&#x22; dy=&#x22;3.8499999999999996&#x22;>appendChild(dialog host)</text>
</g>
<g class=&#x22;message&#x22; data-from=&#x22;Service&#x22; data-to=&#x22;Popover&#x22; data-label=&#x22;dialog.showModal()&#x22; data-line-style=&#x22;solid&#x22; data-arrow-head=&#x22;filled&#x22; data-self=&#x22;false&#x22;>
  <line x1=&#x22;313.58500000000004&#x22; y1=&#x22;170&#x22; x2=&#x22;474.97300000000007&#x22; y2=&#x22;170&#x22; stroke=&#x22;var(--_line)&#x22; stroke-width=&#x22;1&#x22; marker-end=&#x22;url(#seq-arrow)&#x22; />
  <text x=&#x22;394.27900000000005&#x22; y=&#x22;160&#x22; font-size=&#x22;11&#x22; text-anchor=&#x22;middle&#x22; font-weight=&#x22;400&#x22; fill=&#x22;var(--_text-muted)&#x22; dy=&#x22;3.8499999999999996&#x22;>dialog.showModal()</text>
</g>
<g class=&#x22;message&#x22; data-from=&#x22;Popover&#x22; data-to=&#x22;Facet&#x22; data-label=&#x22;call resolves, popover still open&#x22; data-line-style=&#x22;dashed&#x22; data-arrow-head=&#x22;filled&#x22; data-self=&#x22;false&#x22;>
  <line x1=&#x22;474.97300000000007&#x22; y1=&#x22;225&#x22; x2=&#x22;122.1865&#x22; y2=&#x22;225&#x22; stroke=&#x22;var(--_line)&#x22; stroke-width=&#x22;1&#x22; stroke-dasharray=&#x22;6 4&#x22; marker-end=&#x22;url(#seq-arrow)&#x22; />
  <text x=&#x22;298.57975000000005&#x22; y=&#x22;215&#x22; font-size=&#x22;11&#x22; text-anchor=&#x22;middle&#x22; font-weight=&#x22;400&#x22; fill=&#x22;var(--_text-muted)&#x22; dy=&#x22;3.8499999999999996&#x22;>call resolves, popover still open</text>
</g>
<g class=&#x22;note&#x22; data-position=&#x22;over&#x22; data-actors=&#x22;Popover&#x22;>
  <polygon points=&#x22;346.31800000000004,178 597.6280000000002,178 603.6280000000002,184 603.6280000000002,201 346.31800000000004,201&#x22; fill=&#x22;var(--bg)&#x22; stroke=&#x22;var(--_node-stroke)&#x22; stroke-width=&#x22;0.75&#x22; />
  <polygon points=&#x22;597.6280000000002,178 603.6280000000002,184 597.6280000000002,184&#x22; fill=&#x22;var(--_inner-stroke)&#x22; stroke=&#x22;var(--_node-stroke)&#x22; stroke-width=&#x22;0.75&#x22; />
  <text x=&#x22;474.97300000000007&#x22; y=&#x22;189.5&#x22; font-size=&#x22;11&#x22; text-anchor=&#x22;middle&#x22; font-weight=&#x22;400&#x22; fill=&#x22;var(--_text-muted)&#x22; dy=&#x22;3.8499999999999996&#x22;>dialog is a descendant, so the popover stays open</text>
</g>
<g class=&#x22;actor&#x22; data-id=&#x22;Facet&#x22; data-label=&#x22;Component in the popover&#x22; data-type=&#x22;participant&#x22;>
  <rect x=&#x22;30&#x22; y=&#x22;30&#x22; width=&#x22;184.373&#x22; height=&#x22;40&#x22; rx=&#x22;4&#x22; ry=&#x22;4&#x22; fill=&#x22;var(--_node-fill)&#x22; stroke=&#x22;var(--_node-stroke)&#x22; stroke-width=&#x22;1&#x22; />
  <text x=&#x22;122.1865&#x22; y=&#x22;50&#x22; font-size=&#x22;13&#x22; text-anchor=&#x22;middle&#x22; font-weight=&#x22;500&#x22; fill=&#x22;var(--_text)&#x22; dy=&#x22;4.55&#x22;>Component in the popover</text>
</g>
<g class=&#x22;actor&#x22; data-id=&#x22;Service&#x22; data-label=&#x22;DialogService&#x22; data-type=&#x22;participant&#x22;>
  <rect x=&#x22;254.37300000000005&#x22; y=&#x22;30&#x22; width=&#x22;118.424&#x22; height=&#x22;40&#x22; rx=&#x22;4&#x22; ry=&#x22;4&#x22; fill=&#x22;var(--_node-fill)&#x22; stroke=&#x22;var(--_node-stroke)&#x22; stroke-width=&#x22;1&#x22; />
  <text x=&#x22;313.58500000000004&#x22; y=&#x22;50&#x22; font-size=&#x22;13&#x22; text-anchor=&#x22;middle&#x22; font-weight=&#x22;500&#x22; fill=&#x22;var(--_text)&#x22; dy=&#x22;4.55&#x22;>DialogService</text>
</g>
<g class=&#x22;actor&#x22; data-id=&#x22;Popover&#x22; data-label=&#x22;popover=&quot;auto&quot;&#x22; data-type=&#x22;participant&#x22;>
  <rect x=&#x22;412.7970000000001&#x22; y=&#x22;30&#x22; width=&#x22;124.352&#x22; height=&#x22;40&#x22; rx=&#x22;4&#x22; ry=&#x22;4&#x22; fill=&#x22;var(--_node-fill)&#x22; stroke=&#x22;var(--_node-stroke)&#x22; stroke-width=&#x22;1&#x22; />
  <text x=&#x22;474.97300000000007&#x22; y=&#x22;50&#x22; font-size=&#x22;13&#x22; text-anchor=&#x22;middle&#x22; font-weight=&#x22;500&#x22; fill=&#x22;var(--_text)&#x22; dy=&#x22;4.55&#x22;>popover=&quot;auto&quot;</text>
</g>
</svg>"
  chart="sequenceDiagram
    participant Facet as Component in the popover
    participant Service as DialogService
    participant Popover as popover=&#x22;auto&#x22;
    Facet->>Service: Confirm.call(props, container = popover)
    Service->>Popover: appendChild(dialog host)
    Service->>Popover: dialog.showModal()
    Note over Popover: dialog is a descendant, so the popover stays open
    Popover-->>Facet: call resolves, popover still open"
/>

<CodeSample id="dialog-in-popover" title="A dialog opened from a popover, without closing it">
  <Lang value="angular">
    \`\`\`ts title="sample.component.ts"
    import { Component, ElementRef, inject } from "@angular/core";
    import { ButtonComponent } from "@sinequa/galactik";
    import { Confirm } from "./confirm-dialog";

    @Component({
      selector: "sample-component",
      imports: [ButtonComponent],
      template: \`
        <button variant="secondary" size="md" popovertarget="actions-popover">Actions</button>
        <div popover id="actions-popover" class="p-3">
          <button variant="primary" size="md" (click)="remove()">Delete item…</button>
        </div>
      \`,
    })
    export class SampleComponent {
      private readonly host = inject<ElementRef<HTMLElement>>(ElementRef);

      protected async remove() {
        const confirmed = await Confirm.call(
          { message: "Delete this item?" },
          // The nearest popover, if any: undefined falls back to document.body.
          { container: this.host.nativeElement.closest<HTMLElement>("[popover]") ?? undefined },
        );
        if (confirmed) console.log("deleted");
      }
    }
    \`\`\`
  </Lang>
</CodeSample>

\`closest("[popover]")\` keeps the component reusable: inside a popover it mounts there, anywhere else it falls
back to \`document.body\`. \`ConfirmDialog\` is the one from the [minimal example](#minimal-example) — nothing in
the dialog itself changes.

Mounting in the popover has one side effect to know: the dialog inherits whatever the popover's ancestors
do with events. A popover that stops \`click\`/\`keydown\` propagation (to isolate itself from a toolbar, say) also
isolates the dialog from those ancestors.

## Options [#options]

<TypeTable
  type="{
  size: {
    type: '&#x22;sm&#x22; | &#x22;md&#x22; | &#x22;lg&#x22; | &#x22;xl&#x22;',
    default: '&#x22;sm&#x22;',
    description:
      &#x22;Nominal width: sm 400px · md 520px · lg 720px · xl 960px. Each size yields to a viewport narrower than it — the resolved width is capped at calc(100dvw - 2rem) — so nothing overflows on a phone-width screen.&#x22;,
  },
  labelledby: {
    type: &#x22;string&#x22;,
    description:
      &#x22;Explicit aria-labelledby override, on DialogContent. Without it, DialogContent falls back to the id published by a projected DialogTitle.&#x22;,
  },
  closeLabel: {
    type: &#x22;string&#x22;,
    default: '&#x22;Close&#x22;',
    description:
      &#x22;Accessible name of the built-in close button. Set on the <dialog>, it names the button of every DialogHeader inside — the default header included. Set on a DialogHeader, it wins over the dialog's. The icon is decorative, so this label is the button's only name — translate it.&#x22;,
  },
  class: {
    type: &#x22;string&#x22;,
    description: &#x22;Additional CSS classes, merged via cn(). Available on every slot.&#x22;,
  },
}"
/>

\`provideCallable()\` — registered once at bootstrap (\`providers: [provideCallable()]\`) — captures the root
\`Injector\` so \`Callable.call(props)\` works without passing \`{ injector }\` explicitly. Without it, and with no
\`injector\` passed in \`options\`, \`call()\` throws synchronously.

## Pitfalls [#pitfalls]

<Accordions>
  <Accordion title="Crash: \`ɵcmp undefined\`, from a component projected into a dialog">
    You injected \`DialogComponent\` directly from a sub-component rendered inside the dialog — a custom footer
    button, a custom header action. \`DialogComponent\` renders the very content that would be importing it, so
    that is a circular dependency, not a plain DI mistake.

    Inject \`DIALOG_REF\` instead — see [Close the parent dialog from a projected sub-component](#close-the-parent-dialog-from-a-projected-sub-component--dialog_ref) above. It resolves to the same dialog without ever importing
    \`DialogComponent\`'s type.
  </Accordion>

  <Accordion title="A dialog opened with show() has no backdrop and Escape does nothing">
    Expected, and it depends on which host you used. On a real \`<dialog>\` tag, \`show()\` opens **non-modally** — no
    backdrop, no native \`Escape\` handling, by browser design; only \`showModal()\`/\`openModal()\` get those. On a
    \`[dialog]\` **attribute** host, there is no such distinction: the component cannot tell \`show()\` from
    \`showModal()\` there, so \`show()\` still gets the manual backdrop and the manual \`document:keydown.escape\`
    listener.

    Use a real \`<dialog>\` tag when you want a genuinely backdrop-less, \`Escape\`-inert non-modal window; use
    \`openModal()\` (which forces \`isModal\` unconditionally) when you want a \`[dialog]\` host to never close on a
    backdrop click.
  </Accordion>

  <Accordion title="A field inside the dialog forgets what the user typed on reopen">
    \`DialogComponent\`'s template wraps all projected content in \`@if (isOpen())\` — closing it fully **destroys**
    the projected tree rather than hiding it. Any local component state inside a declaratively-wired (non-callable)
    dialog body resets on every reopen.

    For state that should survive a close/reopen cycle, lift it above the dialog (a parent component field, a
    service) rather than holding it in a component that only exists while the dialog is open.
  </Accordion>

  <Accordion title="The close button is announced in English in a translated application">
    The built-in close button is named by \`closeLabel\`, which defaults to the English \`"Close"\` — the library
    translates nothing. Set it &#x2A;*once on the \`<dialog>\`** and every \`DialogHeader\` inside inherits it, including the
    default header a \`<dialog>\` renders when you project no \`DialogContent\`:
    \`<dialog closeLabel="Fermer">\`. A \`DialogHeader\` that sets its own \`closeLabel\` keeps it.

    (A dialog with no \`DialogTitle\` has no accessible name whichever header it uses: project a titled
    \`DialogContent\` rather than relying on the default one.)
  </Accordion>

  <Accordion title="I set an id on DialogDescription and aria-describedby is still missing">
    Only \`aria-labelledby\` is wired automatically, through the \`MODAL_LABEL\` token shared between \`DialogTitle\` and
    \`DialogContent\`. There is no equivalent auto-wiring for \`DialogDescription\` into \`aria-describedby\`.

    Set an explicit \`id\` directly on \`<DialogDescription id="...">\` — it is a bare \`@Directive\`, so native
    attributes pass through — and bind \`[attr.aria-describedby]\` on \`<DialogContent>\` yourself.
  </Accordion>

  <Accordion title="DialogContent's children don't behave like projected content">
    \`DialogContent\`, like \`DialogBody\`, \`DialogFooter\`, \`DialogTitle\` and \`DialogDescription\`, is a bare
    \`@Directive\`, not a \`@Component\` — it has no template of its own, so its children are the literal markup you
    wrote between the tags, not content projected through an \`<ng-content>\`. Only \`DialogHeader\` is a real
    \`@Component\`, with two \`<ng-content select>\` slots plus the built-in close button.
  </Accordion>

  <Accordion title="Stacked callable dialogs all dim the page at once">
    \`DialogService.syncStack()\` tags every instance except the bottom-most with an \`atomic-dialog--behind\` host
    class, meant to leave exactly one visible backdrop for a whole stack — but \`@sinequa/galactik\` ships no CSS for
    it. Nothing acts on that class unless your application defines the rule.

    \`\`\`css title="global stylesheet" partial
    .atomic-dialog--behind dialog::backdrop {
      background: transparent;
      backdrop-filter: none;
    }
    \`\`\`

    Add the equivalent for the manual backdrop \`<div>\` too, if you stack \`[dialog]\` attribute hosts.
  </Accordion>

  <Accordion title="The popover closes as soon as the dialog opens">
    \`showModal()\` closes every native \`popover="auto"\` that is not an **ancestor** of the dialog. A callable dialog
    is mounted in \`document.body\`, so it is never one: opening it from inside a popover hides that popover — and
    destroys whatever it rendered, the caller and the dialog with it. The symptom is a dialog that flashes and
    disappears, or never seems to open.

    Pass the popover as the call's \`container\` — see
    [Open a dialog from inside a native popover](#open-a-dialog-from-inside-a-native-popover--container). A
    popover with \`popover="manual"\` is not affected, but then it no longer closes on outside click or \`Escape\`.
  </Accordion>

  <Accordion title="The code after \`await Callable.call()\` runs on a destroyed component">
    A callable dialog outlives the component that opened it: if that component is destroyed while the dialog is
    open, the promise stays pending, and whatever eventually ends the call resumes your code on a component that no
    longer exists.

    Pass the caller's \`DestroyRef\` in the call options. When it is destroyed, the call ends and the promise
    resolves with \`undefined\` (the instance is torn down), so you can bail out:

    \`\`\`ts title="saved-chats.component.ts" partial
    const destroyRef = inject(DestroyRef);

    async rename(): Promise<void> {
      const name = await RenameDialog.call({ current: this.name() }, { destroyRef });
      if (name === undefined) return; // dismissed, or this component was destroyed
      this.save(name);
    }
    \`\`\`

    The registration is dropped as soon as the call ends normally. A result type that already uses \`undefined\`
    for "dismissed" needs no extra handling.
  </Accordion>

  <Accordion title="Two different Dialog components, same vocabulary">
    \`@sinequa/ui\`'s \`Dialog\` (the library \`@sinequa/galactik\` is replacing) is a **different implementation** with
    an overlapping vocabulary — the same \`createCallable\`/\`injectCallRef\`/\`DialogService\` concept, even the same
    \`DialogEvent\`-shaped close events — but a distinct component tree (no separate \`DialogBody\`/\`DialogDescription\`
    split) and a separate module. Check the import path before assuming two dialog-related symbols are the same
    one; do not mix imports from \`@sinequa/ui\` and \`@sinequa/galactik\` in the same file.
  </Accordion>
</Accordions>

## What's next [#whats-next]

<Cards>
  <Card title="@sinequa/galactik overview" href="/galactik">
    What this library is, what it deliberately does not do, and how it relates to atomic-angular.
  </Card>

  <Card title="Getting started" href="/galactik/start">
    Install the library and set up the tokens every component, Dialog included, renders from.
  </Card>
</Cards>
`,a={contents:[{heading:void 0,content:"A confirmation prompt, an edit form, a notice that needs an explicit dismissal — each of those is a window\nthat has to sit above the rest of the page, trap focus while it is open, and hand a result back to whoever\nopened it. `Dialog` is that window, built on the native HTML `<dialog>` element (or a `[dialog]` attribute on\nany other host), and `createCallable`/`injectCallRef` is the typed call/result API most of this page teaches."},{heading:void 0,content:"The browser's `<dialog>` element renders in the **top layer**, a stacking context above everything else in the\ndocument — no application `z-index` can cover it, and none is needed to keep it on top. `showModal()` also\ngives it a native `::backdrop` pseudo-element and traps focus inside it for free. `Dialog` prefers a real\n`<dialog>` tag for exactly this reason, and falls back to a `[dialog]` attribute (with a manual backdrop and\n`Escape` handling) only for hosts that cannot be a `<dialog>` tag."},{heading:`minimal-example`,content:"The recommended, imperative way to open a dialog: bind a component once with `createCallable`, then `await` it\nfrom anywhere. `provideCallable()` must be registered once at bootstrap — see Options."},{heading:`minimal-example`,content:`\`(closed)="call.end($event === 'dialog-confirm')"\` resolves the promise however the dialog closes — clicking
Confirm, clicking Cancel, or pressing \`Escape\` all reach the same handler, with no dedicated "Escape" branch
to write.`},{heading:`how-it-works`,content:`Three things happen once, in order: the dialog opens through one of three methods, its content mounts, and
closing it resolves whatever awaited the call.`},{heading:`how-it-works`,content:"`DialogContent` never needs a `for` or an explicit id to associate its title: `DialogTitle` publishes its own\nid (generated, or set explicitly) into the `MODAL_LABEL` token it shares with `DialogContent`, which reads it\nback for `aria-labelledby`. The same token pattern lets `DialogHeader`'s built-in close button — and any\ncustom sub-component you project — close the dialog by injecting `DIALOG_REF`, without ever depending on\n`DialogComponent` itself (see Pitfalls)."},{heading:`how-it-works`,content:`**Three open modes**, all on the same template reference:`},{heading:`how-it-works`,content:"`show()` — non-modal. On a real `<dialog>` tag this has **no** backdrop."},{heading:`how-it-works`,content:"`showModal()` — modal, native `<dialog>` semantics (native focus trap, native `Escape`) when applied to a\nreal `<dialog>` tag."},{heading:`how-it-works`,content:"`showPopover()` — the native Popover API, light-dismiss."},{heading:`how-it-works`,content:"The imperative call itself goes through `DialogService`, which `createCallable` wraps:"},{heading:`how-it-works`,content:"Calling a callable more than once mounts independent, concurrently open instances rather than replacing the\nprevious one — `DialogService.call()` stacks by design, which is what lets `injectCallRef().index()` and\n`.stackSize()` drive position-aware UI in a stacked notification (see Recipes)."},{heading:`compose-all-six-slots-and-the-three-open-modes`,content:"A declarative (non-callable) dialog, using every layout slot plus the three ways to open the same `<dialog>`\nreference."},{heading:`typed-payload-in-typed-result-out`,content:"`createCallable<P, R>` types both the arguments passed into `call(props)` and the value the promise resolves\nwith — here a `{ name: string } | null` result, `null` on cancel."},{heading:`stacked-position-aware-dialogs`,content:"Calling a callable several times in a row mounts independent, concurrently open instances rather than\nreplacing the previous one. `injectCallRef()` exposes `index()`/`stackSize()` for position-aware UI, and\n`ended()` for driving an exit-animation state while teardown is pending. `call(props, options)` also accepts\nan explicit `injector` — useful when `provideCallable()` was not registered, or from a lazily-loaded\nsubtree, whose route-level providers the dialog then resolves too — an `unmountDelay` that leaves time for a CSS exit transition before the component is destroyed, and a\n`container` that changes where the dialog is mounted (next recipe)."},{heading:`close-the-parent-dialog-from-a-projected-sub-component--dialog_ref`,content:"Content projected into a dialog — including your own reusable pieces, not just `DialogHeader`'s built-in\nclose button — closes the parent dialog by injecting `DIALOG_REF`. This is exactly the pattern\n`DialogHeaderComponent`'s own close button uses internally."},{heading:`open-a-dialog-from-inside-a-native-popover--container`,content:'A callable dialog is mounted in `document.body`. That is a problem when the caller lives in a native\n`popover="auto"` (the `[popover]` directive, a filter panel, a dropdown): `showModal()` hides every auto popover\nthat is **not an ancestor of the dialog**, so the popover closes the instant the dialog opens — and whatever\nthe popover rendered is destroyed with it, the dialog included.'},{heading:`open-a-dialog-from-inside-a-native-popover--container`,content:"Pass the popover element as `container`: the dialog is then a DOM descendant of the popover, the browser keeps\nthe popover open behind the modal, and the dialog still renders in the top layer above it."},{heading:`open-a-dialog-from-inside-a-native-popover--container`,content:'`closest("[popover]")` keeps the component reusable: inside a popover it mounts there, anywhere else it falls\nback to `document.body`. `ConfirmDialog` is the one from the minimal example — nothing in\nthe dialog itself changes.'},{heading:`open-a-dialog-from-inside-a-native-popover--container`,content:"Mounting in the popover has one side effect to know: the dialog inherits whatever the popover's ancestors\ndo with events. A popover that stops `click`/`keydown` propagation (to isolate itself from a toolbar, say) also\nisolates the dialog from those ancestors."},{heading:`options`,content:`<TypeTable
  type="{
  size: {
    type: '&#x22;sm&#x22; | &#x22;md&#x22; | &#x22;lg&#x22; | &#x22;xl&#x22;',
    default: '&#x22;sm&#x22;',
    description:
      &#x22;Nominal width: sm 400px · md 520px · lg 720px · xl 960px. Each size yields to a viewport narrower than it — the resolved width is capped at calc(100dvw - 2rem) — so nothing overflows on a phone-width screen.&#x22;,
  },
  labelledby: {
    type: &#x22;string&#x22;,
    description:
      &#x22;Explicit aria-labelledby override, on DialogContent. Without it, DialogContent falls back to the id published by a projected DialogTitle.&#x22;,
  },
  closeLabel: {
    type: &#x22;string&#x22;,
    default: '&#x22;Close&#x22;',
    description:
      &#x22;Accessible name of the built-in close button. Set on the <dialog>, it names the button of every DialogHeader inside — the default header included. Set on a DialogHeader, it wins over the dialog's. The icon is decorative, so this label is the button's only name — translate it.&#x22;,
  },
  class: {
    type: &#x22;string&#x22;,
    description: &#x22;Additional CSS classes, merged via cn(). Available on every slot.&#x22;,
  },
}"
/>`},{heading:`options`,content:"`provideCallable()` — registered once at bootstrap (`providers: [provideCallable()]`) — captures the root\n`Injector` so `Callable.call(props)` works without passing `{ injector }` explicitly. Without it, and with no\n`injector` passed in `options`, `call()` throws synchronously."},{heading:`pitfalls`,content:"You injected `DialogComponent` directly from a sub-component rendered inside the dialog — a custom footer\nbutton, a custom header action. `DialogComponent` renders the very content that would be importing it, so\nthat is a circular dependency, not a plain DI mistake."},{heading:`pitfalls`,content:"Inject `DIALOG_REF` instead — see Close the parent dialog from a projected sub-component above. It resolves to the same dialog without ever importing\n`DialogComponent`'s type."},{heading:`pitfalls`,content:"Expected, and it depends on which host you used. On a real `<dialog>` tag, `show()` opens **non-modally** — no\nbackdrop, no native `Escape` handling, by browser design; only `showModal()`/`openModal()` get those. On a\n`[dialog]` **attribute** host, there is no such distinction: the component cannot tell `show()` from\n`showModal()` there, so `show()` still gets the manual backdrop and the manual `document:keydown.escape`\nlistener."},{heading:`pitfalls`,content:"Use a real `<dialog>` tag when you want a genuinely backdrop-less, `Escape`-inert non-modal window; use\n`openModal()` (which forces `isModal` unconditionally) when you want a `[dialog]` host to never close on a\nbackdrop click."},{heading:`pitfalls`,content:"`DialogComponent`'s template wraps all projected content in `@if (isOpen())` — closing it fully **destroys**\nthe projected tree rather than hiding it. Any local component state inside a declaratively-wired (non-callable)\ndialog body resets on every reopen."},{heading:`pitfalls`,content:`For state that should survive a close/reopen cycle, lift it above the dialog (a parent component field, a
service) rather than holding it in a component that only exists while the dialog is open.`},{heading:`pitfalls`,content:'The built-in close button is named by `closeLabel`, which defaults to the English `"Close"` — the library\ntranslates nothing. Set it &#x2A;*once on the `<dialog>`** and every `DialogHeader` inside inherits it, including the\ndefault header a `<dialog>` renders when you project no `DialogContent`:\n`<dialog closeLabel="Fermer">`. A `DialogHeader` that sets its own `closeLabel` keeps it.'},{heading:`pitfalls`,content:"(A dialog with no `DialogTitle` has no accessible name whichever header it uses: project a titled\n`DialogContent` rather than relying on the default one.)"},{heading:`pitfalls`,content:"Only `aria-labelledby` is wired automatically, through the `MODAL_LABEL` token shared between `DialogTitle` and\n`DialogContent`. There is no equivalent auto-wiring for `DialogDescription` into `aria-describedby`."},{heading:`pitfalls`,content:'Set an explicit `id` directly on `<DialogDescription id="...">` — it is a bare `@Directive`, so native\nattributes pass through — and bind `[attr.aria-describedby]` on `<DialogContent>` yourself.'},{heading:`pitfalls`,content:"`DialogContent`, like `DialogBody`, `DialogFooter`, `DialogTitle` and `DialogDescription`, is a bare\n`@Directive`, not a `@Component` — it has no template of its own, so its children are the literal markup you\nwrote between the tags, not content projected through an `<ng-content>`. Only `DialogHeader` is a real\n`@Component`, with two `<ng-content select>` slots plus the built-in close button."},{heading:`pitfalls`,content:"`DialogService.syncStack()` tags every instance except the bottom-most with an `atomic-dialog--behind` host\nclass, meant to leave exactly one visible backdrop for a whole stack — but `@sinequa/galactik` ships no CSS for\nit. Nothing acts on that class unless your application defines the rule."},{heading:`pitfalls`,content:"Add the equivalent for the manual backdrop `<div>` too, if you stack `[dialog]` attribute hosts."},{heading:`pitfalls`,content:'`showModal()` closes every native `popover="auto"` that is not an **ancestor** of the dialog. A callable dialog\nis mounted in `document.body`, so it is never one: opening it from inside a popover hides that popover — and\ndestroys whatever it rendered, the caller and the dialog with it. The symptom is a dialog that flashes and\ndisappears, or never seems to open.'},{heading:`pitfalls`,content:'Pass the popover as the call\'s `container` — see\nOpen a dialog from inside a native popover. A\npopover with `popover="manual"` is not affected, but then it no longer closes on outside click or `Escape`.'},{heading:`pitfalls`,content:`A callable dialog outlives the component that opened it: if that component is destroyed while the dialog is
open, the promise stays pending, and whatever eventually ends the call resumes your code on a component that no
longer exists.`},{heading:`pitfalls`,content:"Pass the caller's `DestroyRef` in the call options. When it is destroyed, the call ends and the promise\nresolves with `undefined` (the instance is torn down), so you can bail out:"},{heading:`pitfalls`,content:'The registration is dropped as soon as the call ends normally. A result type that already uses `undefined`\nfor "dismissed" needs no extra handling.'},{heading:`pitfalls`,content:"`@sinequa/ui`'s `Dialog` (the library `@sinequa/galactik` is replacing) is a **different implementation** with\nan overlapping vocabulary — the same `createCallable`/`injectCallRef`/`DialogService` concept, even the same\n`DialogEvent`-shaped close events — but a distinct component tree (no separate `DialogBody`/`DialogDescription`\nsplit) and a separate module. Check the import path before assuming two dialog-related symbols are the same\none; do not mix imports from `@sinequa/ui` and `@sinequa/galactik` in the same file."},{heading:`whats-next`,content:`What this library is, what it deliberately does not do, and how it relates to atomic-angular.`},{heading:`whats-next`,content:`Install the library and set up the tokens every component, Dialog included, renders from.`}],headings:[{id:`minimal-example`,content:`Minimal example`},{id:`how-it-works`,content:`How it works`},{id:`recipes`,content:`Recipes`},{id:`compose-all-six-slots-and-the-three-open-modes`,content:`Compose all six slots, and the three open modes`},{id:`typed-payload-in-typed-result-out`,content:`Typed payload in, typed result out`},{id:`stacked-position-aware-dialogs`,content:`Stacked, position-aware dialogs`},{id:`close-the-parent-dialog-from-a-projected-sub-component--dialog_ref`,content:"Close the parent dialog from a projected sub-component — `DIALOG_REF`"},{id:`open-a-dialog-from-inside-a-native-popover--container`,content:"Open a dialog from inside a native popover — `container`"},{id:`options`,content:`Options`},{id:`pitfalls`,content:`Pitfalls`},{id:`whats-next`,content:`What's next`}]},o=[{depth:2,url:`#minimal-example`,title:(0,n.jsx)(n.Fragment,{children:`Minimal example`})},{depth:2,url:`#how-it-works`,title:(0,n.jsx)(n.Fragment,{children:`How it works`})},{depth:2,url:`#recipes`,title:(0,n.jsx)(n.Fragment,{children:`Recipes`})},{depth:3,url:`#compose-all-six-slots-and-the-three-open-modes`,title:(0,n.jsx)(n.Fragment,{children:`Compose all six slots, and the three open modes`})},{depth:3,url:`#typed-payload-in-typed-result-out`,title:(0,n.jsx)(n.Fragment,{children:`Typed payload in, typed result out`})},{depth:3,url:`#stacked-position-aware-dialogs`,title:(0,n.jsx)(n.Fragment,{children:`Stacked, position-aware dialogs`})},{depth:3,url:`#close-the-parent-dialog-from-a-projected-sub-component--dialog_ref`,title:(0,n.jsxs)(n.Fragment,{children:[`Close the parent dialog from a projected sub-component — `,(0,n.jsx)(`code`,{children:`DIALOG_REF`})]})},{depth:3,url:`#open-a-dialog-from-inside-a-native-popover--container`,title:(0,n.jsxs)(n.Fragment,{children:[`Open a dialog from inside a native popover — `,(0,n.jsx)(`code`,{children:`container`})]})},{depth:2,url:`#options`,title:(0,n.jsx)(n.Fragment,{children:`Options`})},{depth:2,url:`#pitfalls`,title:(0,n.jsx)(n.Fragment,{children:`Pitfalls`})},{depth:2,url:`#whats-next`,title:(0,n.jsx)(n.Fragment,{children:`What's next`})}];function s(e){let t={a:`a`,code:`code`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,pre:`pre`,span:`span`,strong:`strong`,ul:`ul`,...e.components},{Accordion:r,Accordions:i,Callout:a,Card:o,Cards:s,CodeSample:c,Lang:u,Mermaid:d,Tab:f,Tabs:p,TypeTable:m}=t;return r||l(`Accordion`,!0),i||l(`Accordions`,!0),a||l(`Callout`,!0),o||l(`Card`,!0),s||l(`Cards`,!0),c||l(`CodeSample`,!0),u||l(`Lang`,!0),d||l(`Mermaid`,!0),f||l(`Tab`,!0),p||l(`Tabs`,!0),m||l(`TypeTable`,!0),(0,n.jsxs)(n.Fragment,{children:[(0,n.jsxs)(t.p,{children:[`A confirmation prompt, an edit form, a notice that needs an explicit dismissal — each of those is a window
that has to sit above the rest of the page, trap focus while it is open, and hand a result back to whoever
opened it. `,(0,n.jsx)(t.code,{children:`Dialog`}),` is that window, built on the native HTML `,(0,n.jsx)(t.code,{children:`<dialog>`}),` element (or a `,(0,n.jsx)(t.code,{children:`[dialog]`}),` attribute on
any other host), and `,(0,n.jsx)(t.code,{children:`createCallable`}),`/`,(0,n.jsx)(t.code,{children:`injectCallRef`}),` is the typed call/result API most of this page teaches.`]}),`
`,(0,n.jsx)(a,{title:`Concept — native top layer`,children:(0,n.jsxs)(t.p,{children:[`The browser's `,(0,n.jsx)(t.code,{children:`<dialog>`}),` element renders in the `,(0,n.jsx)(t.strong,{children:`top layer`}),`, a stacking context above everything else in the
document — no application `,(0,n.jsx)(t.code,{children:`z-index`}),` can cover it, and none is needed to keep it on top. `,(0,n.jsx)(t.code,{children:`showModal()`}),` also
gives it a native `,(0,n.jsx)(t.code,{children:`::backdrop`}),` pseudo-element and traps focus inside it for free. `,(0,n.jsx)(t.code,{children:`Dialog`}),` prefers a real
`,(0,n.jsx)(t.code,{children:`<dialog>`}),` tag for exactly this reason, and falls back to a `,(0,n.jsx)(t.code,{children:`[dialog]`}),` attribute (with a manual backdrop and
`,(0,n.jsx)(t.code,{children:`Escape`}),` handling) only for hosts that cannot be a `,(0,n.jsx)(t.code,{children:`<dialog>`}),` tag.`]})}),`
`,(0,n.jsx)(t.h2,{id:`minimal-example`,children:`Minimal example`}),`
`,(0,n.jsxs)(t.p,{children:[`The recommended, imperative way to open a dialog: bind a component once with `,(0,n.jsx)(t.code,{children:`createCallable`}),`, then `,(0,n.jsx)(t.code,{children:`await`}),` it
from anywhere. `,(0,n.jsx)(t.code,{children:`provideCallable()`}),` must be registered once at bootstrap — see `,(0,n.jsx)(t.a,{href:`#options`,children:`Options`}),`.`]}),`
`,(0,n.jsx)(c,{id:`dialog-basic`,title:`A confirm dialog, called and awaited`,children:(0,n.jsx)(u,{value:`angular`,children:(0,n.jsxs)(p,{items:[`confirm-dialog.ts`,`sample.component.ts`],children:[(0,n.jsx)(f,{value:`confirm-dialog.ts`,children:(0,n.jsx)(n.Fragment,{children:(0,n.jsx)(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-light":`#24292e`,"--shiki-dark":`#e1e4e8`,"--shiki-light-bg":`#fff`,"--shiki-dark-bg":`#24292e`},tabIndex:`0`,title:`confirm-dialog.ts`,icon:`<svg viewBox="0 0 24 24"><path d="M1.125 0C.502 0 0 .502 0 1.125v21.75C0 23.498.502 24 1.125 24h21.75c.623 0 1.125-.502 1.125-1.125V1.125C24 .502 23.498 0 22.875 0zm17.363 9.75c.612 0 1.154.037 1.627.111a6.38 6.38 0 0 1 1.306.34v2.458a3.95 3.95 0 0 0-.643-.361 5.093 5.093 0 0 0-.717-.26 5.453 5.453 0 0 0-1.426-.2c-.3 0-.573.028-.819.086a2.1 2.1 0 0 0-.623.242c-.17.104-.3.229-.393.374a.888.888 0 0 0-.14.49c0 .196.053.373.156.529.104.156.252.304.443.444s.423.276.696.41c.273.135.582.274.926.416.47.197.892.407 1.266.628.374.222.695.473.963.753.268.279.472.598.614.957.142.359.214.776.214 1.253 0 .657-.125 1.21-.373 1.656a3.033 3.033 0 0 1-1.012 1.085 4.38 4.38 0 0 1-1.487.596c-.566.12-1.163.18-1.79.18a9.916 9.916 0 0 1-1.84-.164 5.544 5.544 0 0 1-1.512-.493v-2.63a5.033 5.033 0 0 0 3.237 1.2c.333 0 .624-.03.872-.09.249-.06.456-.144.623-.25.166-.108.29-.234.373-.38a1.023 1.023 0 0 0-.074-1.089 2.12 2.12 0 0 0-.537-.5 5.597 5.597 0 0 0-.807-.444 27.72 27.72 0 0 0-1.007-.436c-.918-.383-1.602-.852-2.053-1.405-.45-.553-.676-1.222-.676-2.005 0-.614.123-1.141.369-1.582.246-.441.58-.804 1.004-1.089a4.494 4.494 0 0 1 1.47-.629 7.536 7.536 0 0 1 1.77-.201zm-15.113.188h9.563v2.166H9.506v9.646H6.789v-9.646H3.375z" fill="currentColor" /></svg>`,children:(0,n.jsxs)(t.code,{children:[(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`import`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` { afterNextRender, Component, viewChild } `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`from`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:` "@angular/core"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`;`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`import`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` {`})]}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`  ButtonComponent,`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`  createCallable,`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`  DialogBodyComponent,`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`  DialogComponent,`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`  DialogContentComponent,`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`  DialogDescriptionComponent,`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`  DialogFooterComponent,`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`  DialogHeaderComponent,`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`  DialogTitleComponent,`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`  injectCallRef,`})}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`} `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`from`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:` "@sinequa/galactik"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`;`})]}),`
`,(0,n.jsx)(t.span,{className:`line`}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`@`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:`Component`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`({`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`  selector: `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`"confirm-dialog"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`,`})]}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`  imports: [`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`    DialogComponent,`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`    DialogContentComponent,`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`    DialogHeaderComponent,`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`    DialogTitleComponent,`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`    DialogBodyComponent,`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`    DialogDescriptionComponent,`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`    DialogFooterComponent,`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`    ButtonComponent,`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`  ],`})}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`  template: `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:"`"})]}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`    <dialog #dialog="dialog" (closed)="call.end($event === 'dialog-confirm')">`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`      <DialogContent size="sm">`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`        <DialogHeader>`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`          <DialogTitle>Please confirm</DialogTitle>`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`        </DialogHeader>`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`        <DialogBody>`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`          <DialogDescription>{{ call.props().message }}</DialogDescription>`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`        </DialogBody>`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`        <DialogFooter>`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`          <button variant="secondary" size="md" (click)="dialog.close('dialog-cancel')">Cancel</button>`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`          <button variant="primary" size="md" (click)="dialog.close('dialog-confirm')">Confirm</button>`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`        </DialogFooter>`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`      </DialogContent>`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`    </dialog>`})}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:"  `"}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`,`})]}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`})`})}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`export`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:` class`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:` ConfirmDialog`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` {`})]}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#6A737D`,"--shiki-dark":`#6A737D`},children:`  // Arguments + resolution handle, injected via CALL_REF (provided by DialogService.call()).`})}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`  protected`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:` readonly`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#E36209`,"--shiki-dark":`#FFAB70`},children:` call`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:` =`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:` injectCallRef`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`<{ `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#E36209`,"--shiki-dark":`#FFAB70`},children:`message`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`:`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#005CC5`,"--shiki-dark":`#79B8FF`},children:` string`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` }, `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#005CC5`,"--shiki-dark":`#79B8FF`},children:`boolean`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`>();`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`  private`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:` readonly`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#E36209`,"--shiki-dark":`#FFAB70`},children:` dialog`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:` =`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` viewChild.`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:`required`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`(DialogComponent);`})]}),`
`,(0,n.jsx)(t.span,{className:`line`}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`  constructor`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`() {`})]}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#6A737D`,"--shiki-dark":`#6A737D`},children:`    // The instance is mounted headless — open it once the view exists.`})}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:`    afterNextRender`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`(() `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`=>`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#005CC5`,"--shiki-dark":`#79B8FF`},children:` this`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`.`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:`dialog`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`().`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:`showModal`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`());`})]}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`  }`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`}`})}),`
`,(0,n.jsx)(t.span,{className:`line`}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#6A737D`,"--shiki-dark":`#6A737D`},children:`// Module-level singleton: bind ConfirmDialog once, call it from anywhere.`})}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`export`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:` const`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#005CC5`,"--shiki-dark":`#79B8FF`},children:` Confirm`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:` =`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:` createCallable`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`<{ `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#E36209`,"--shiki-dark":`#FFAB70`},children:`message`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`:`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#005CC5`,"--shiki-dark":`#79B8FF`},children:` string`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` }, `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#005CC5`,"--shiki-dark":`#79B8FF`},children:`boolean`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`>(ConfirmDialog);`})]})]})})})}),(0,n.jsx)(f,{value:`sample.component.ts`,children:(0,n.jsx)(n.Fragment,{children:(0,n.jsx)(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-light":`#24292e`,"--shiki-dark":`#e1e4e8`,"--shiki-light-bg":`#fff`,"--shiki-dark-bg":`#24292e`},tabIndex:`0`,title:`sample.component.ts`,icon:`<svg viewBox="0 0 24 24"><path d="M1.125 0C.502 0 0 .502 0 1.125v21.75C0 23.498.502 24 1.125 24h21.75c.623 0 1.125-.502 1.125-1.125V1.125C24 .502 23.498 0 22.875 0zm17.363 9.75c.612 0 1.154.037 1.627.111a6.38 6.38 0 0 1 1.306.34v2.458a3.95 3.95 0 0 0-.643-.361 5.093 5.093 0 0 0-.717-.26 5.453 5.453 0 0 0-1.426-.2c-.3 0-.573.028-.819.086a2.1 2.1 0 0 0-.623.242c-.17.104-.3.229-.393.374a.888.888 0 0 0-.14.49c0 .196.053.373.156.529.104.156.252.304.443.444s.423.276.696.41c.273.135.582.274.926.416.47.197.892.407 1.266.628.374.222.695.473.963.753.268.279.472.598.614.957.142.359.214.776.214 1.253 0 .657-.125 1.21-.373 1.656a3.033 3.033 0 0 1-1.012 1.085 4.38 4.38 0 0 1-1.487.596c-.566.12-1.163.18-1.79.18a9.916 9.916 0 0 1-1.84-.164 5.544 5.544 0 0 1-1.512-.493v-2.63a5.033 5.033 0 0 0 3.237 1.2c.333 0 .624-.03.872-.09.249-.06.456-.144.623-.25.166-.108.29-.234.373-.38a1.023 1.023 0 0 0-.074-1.089 2.12 2.12 0 0 0-.537-.5 5.597 5.597 0 0 0-.807-.444 27.72 27.72 0 0 0-1.007-.436c-.918-.383-1.602-.852-2.053-1.405-.45-.553-.676-1.222-.676-2.005 0-.614.123-1.141.369-1.582.246-.441.58-.804 1.004-1.089a4.494 4.494 0 0 1 1.47-.629 7.536 7.536 0 0 1 1.77-.201zm-15.113.188h9.563v2.166H9.506v9.646H6.789v-9.646H3.375z" fill="currentColor" /></svg>`,children:(0,n.jsxs)(t.code,{children:[(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`import`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` { Component, signal } `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`from`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:` "@angular/core"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`;`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`import`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` { ButtonComponent } `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`from`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:` "@sinequa/galactik"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`;`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`import`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` { Confirm } `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`from`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:` "./confirm-dialog"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`;`})]}),`
`,(0,n.jsx)(t.span,{className:`line`}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`@`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:`Component`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`({`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`  selector: `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`"sample-component"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`,`})]}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`  imports: [ButtonComponent],`})}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`  template: `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:"`"})]}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`    <button variant="primary" size="md" (click)="deleteItem()">Delete item…</button>`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`    @if (deleted()) {`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`      <p>Item was deleted.</p>`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`    }`})}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:"  `"}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`,`})]}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`})`})}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`export`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:` class`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:` SampleComponent`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` {`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`  protected`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:` readonly`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#E36209`,"--shiki-dark":`#FFAB70`},children:` deleted`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:` =`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:` signal`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`(`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#005CC5`,"--shiki-dark":`#79B8FF`},children:`false`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`);`})]}),`
`,(0,n.jsx)(t.span,{className:`line`}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`  protected`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:` async`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:` deleteItem`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`() {`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`    const`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#005CC5`,"--shiki-dark":`#79B8FF`},children:` confirmed`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:` =`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:` await`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` Confirm.`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:`call`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`({ message: `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`"Delete this item? This cannot be undone."`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` });`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`    if`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` (confirmed) `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#005CC5`,"--shiki-dark":`#79B8FF`},children:`this`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`.deleted.`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:`set`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`(`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#005CC5`,"--shiki-dark":`#79B8FF`},children:`true`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`);`})]}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`  }`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`}`})})]})})})})]})})}),`
`,(0,n.jsxs)(t.p,{children:[(0,n.jsx)(t.code,{children:`(closed)="call.end($event === 'dialog-confirm')"`}),` resolves the promise however the dialog closes — clicking
Confirm, clicking Cancel, or pressing `,(0,n.jsx)(t.code,{children:`Escape`}),` all reach the same handler, with no dedicated "Escape" branch
to write.`]}),`
`,(0,n.jsx)(t.h2,{id:`how-it-works`,children:`How it works`}),`
`,(0,n.jsx)(t.p,{children:`Three things happen once, in order: the dialog opens through one of three methods, its content mounts, and
closing it resolves whatever awaited the call.`}),`
`,(0,n.jsx)(d,{svg:`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 924.4605416666666 532.2" width="924.4605416666666" height="532.2" style="--bg:var(--color-fd-card);--fg:var(--color-fd-foreground);--line:var(--color-fd-muted-foreground);--accent:var(--color-fd-primary);--muted:var(--color-fd-muted-foreground);--surface:var(--color-fd-secondary);--border:color-mix(in oklab, var(--color-fd-muted-foreground) 70%, var(--color-fd-border))">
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
<polyline class="edge" data-from="Host" data-to="Dialog" data-style="solid" data-arrow-start="false" data-arrow-end="true" data-label="#dialog attribute" points="665.209875,161.2 665.209875,149.2 627.0230416666666,149.2 627.0230416666666,80.9 554.278525,80.9 554.278525,44.900000000000006" fill="none" stroke="var(--_line)" stroke-width="1" marker-end="url(#arrowhead)" />
<polyline class="edge" data-from="Dialog" data-to="DialogRefToken" data-style="solid" data-arrow-start="false" data-arrow-end="true" data-label="provides DIALOG_REF" points="460.730925,44.900000000000006 460.730925,80.90000000000006 68,80.90000000000006 68,387.30000000000007 212.83887500000003,387.30000000000007 212.83887500000003,399.30000000000007" fill="none" stroke="var(--_line)" stroke-width="1" marker-end="url(#arrowhead)" />
<polyline class="edge" data-from="Dialog" data-to="Content" data-style="solid" data-arrow-start="false" data-arrow-end="true" data-label="@if(isOpen())" points="507.504725,44.900000000000006 507.504725,80.90000000000006 472.9470416666667,80.90000000000006 472.9470416666667,161.20000000000005" fill="none" stroke="var(--_line)" stroke-width="1" marker-end="url(#arrowhead)" />
<polyline class="edge" data-from="Content" data-to="LabelToken" data-style="solid" data-arrow-start="false" data-arrow-end="true" data-label="provides MODAL_LABEL" points="384.1227083333334,198.10000000000008 384.1227083333334,222.10000000000008 159.63954166666667,222.10000000000008 159.63954166666667,375.30000000000007 94.56287500000008,375.30000000000007 94.56287500000008,472.20000000000005 261.3390833333334,472.20000000000005 261.3390833333334,484.20000000000005" fill="none" stroke="var(--_line)" stroke-width="1" marker-end="url(#arrowhead)" />
<polyline class="edge" data-from="Content" data-to="Header" data-style="solid" data-arrow-start="false" data-arrow-end="true" points="472.9470416666667,198.10000000000008 472.9470416666667,234.10000000000008 432.74429166666664,234.10000000000008 432.74429166666664,246.10000000000008" fill="none" stroke="var(--_line)" stroke-width="1" marker-end="url(#arrowhead)" />
<polyline class="edge" data-from="Header" data-to="DialogRefToken" data-style="solid" data-arrow-start="false" data-arrow-end="true" data-label="inject(DIALOG_REF, optional) -&gt; close()" points="412.16762499999993,283.00000000000006 412.16762499999993,319.00000000000006 385.1915416666667,319.00000000000006 385.1915416666667,387.30000000000007 253.99220833333334,387.30000000000007 253.99220833333334,399.30000000000007" fill="none" stroke="var(--_line)" stroke-width="1" marker-end="url(#arrowhead)" />
<polyline class="edge" data-from="Header" data-to="Title" data-style="solid" data-arrow-start="false" data-arrow-end="true" points="453.3209583333333,283.00000000000006 453.3209583333333,319.00000000000006 560.7025416666667,319.00000000000006 560.7025416666667,343" fill="none" stroke="var(--_line)" stroke-width="1" marker-end="url(#arrowhead)" />
<polyline class="edge" data-from="Title" data-to="LabelToken" data-style="solid" data-arrow-start="false" data-arrow-end="true" data-label="effect: label.titleId.set(id)" points="560.7025416666667,379.9 560.7025416666665,472.20000000000005 331.59058333333337,472.20000000000005 331.59058333333337,484.20000000000005" fill="none" stroke="var(--_line)" stroke-width="1" marker-end="url(#arrowhead)" />
<polyline class="edge" data-from="LabelToken" data-to="Content" data-style="solid" data-arrow-start="false" data-arrow-end="true" data-label="titleId()" points="296.46483333333333,484.20000000000005 296.46483333333333,460.20000000000005 374.02204166666667,460.20000000000005 374.02204166666667,375.30000000000007 257.84154166666667,375.30000000000007 257.84154166666667,234.10000000000008 428.534875,234.10000000000008 428.534875,198.10000000000008" fill="none" stroke="var(--_line)" stroke-width="1" marker-end="url(#arrowhead)" />
<polyline class="edge" data-from="Content" data-to="Body" data-style="solid" data-arrow-start="false" data-arrow-end="true" points="517.3592083333333,198.10000000000008 517.3592083333333,234.10000000000002 714.3855416666665,234.10000000000002 714.3855416666665,246.10000000000002" fill="none" stroke="var(--_line)" stroke-width="1" marker-end="url(#arrowhead)" />
<polyline class="edge" data-from="Body" data-to="Description" data-style="solid" data-arrow-start="false" data-arrow-end="true" points="714.3855416666665,283 714.3855416666667,343" fill="none" stroke="var(--_line)" stroke-width="1" marker-end="url(#arrowhead)" />
<polyline class="edge" data-from="Content" data-to="Footer" data-style="solid" data-arrow-start="false" data-arrow-end="true" points="561.771375,198.10000000000008 561.771375,222.10000000000002 856.9535416666665,222.10000000000002 856.9535416666665,246.10000000000002" fill="none" stroke="var(--_line)" stroke-width="1" marker-end="url(#arrowhead)" />
<polyline class="edge" data-from="Dialog" data-to="Host" data-style="solid" data-arrow-start="false" data-arrow-end="true" data-label="closed (DialogEvent)" points="601.052325,44.900000000000006 601.052325,68.9 734.4230416666667,68.9 734.4230416666667,149.2 696.2362083333333,149.2 696.2362083333333,161.2" fill="none" stroke="var(--_line)" stroke-width="1" marker-end="url(#arrowhead)" />
<g class="edge-label" data-from="Host" data-to="Dialog" data-label="#dialog attribute">
  <rect x="581.0230416666666" y="87.9" width="91.90000000000002" height="30.3" rx="2" ry="2" fill="var(--bg)" stroke="var(--_inner-stroke)" stroke-width="1" />
  <text x="626.9730416666666" y="103.05000000000001" text-anchor="middle" font-size="11" font-weight="400" fill="var(--_text-sec)" dy="3.8499999999999996">#dialog attribute</text>
</g>
<g class="edge-label" data-from="Dialog" data-to="DialogRefToken" data-label="provides DIALOG_REF">
  <rect x="4" y="293.70000000000005" width="127.53999999999999" height="30.3" rx="2" ry="2" fill="var(--bg)" stroke="var(--_inner-stroke)" stroke-width="1" />
  <text x="67.77" y="308.85" text-anchor="middle" font-size="11" font-weight="400" fill="var(--_text-sec)" dy="3.8499999999999996">provides DIALOG_REF</text>
</g>
<g class="edge-label" data-from="Dialog" data-to="Content" data-label="@if(isOpen())">
  <rect x="435.4470416666667" y="87.90000000000006" width="74.674" height="30.3" rx="2" ry="2" fill="var(--bg)" stroke="var(--_inner-stroke)" stroke-width="1" />
  <text x="472.78404166666667" y="103.05000000000007" text-anchor="middle" font-size="11" font-weight="400" fill="var(--_text-sec)" dy="3.8499999999999996">@if(isOpen())</text>
</g>
<g class="edge-label" data-from="Content" data-to="LabelToken" data-label="provides MODAL_LABEL">
  <rect x="88.63954166666669" y="326.00000000000006" width="141.20199999999997" height="30.3" rx="2" ry="2" fill="var(--bg)" stroke="var(--_inner-stroke)" stroke-width="1" />
  <text x="159.24054166666667" y="341.15000000000003" text-anchor="middle" font-size="11" font-weight="400" fill="var(--_text-sec)" dy="3.8499999999999996">provides MODAL_LABEL</text>
</g>
<g class="edge-label" data-from="Header" data-to="DialogRefToken" data-label="inject(DIALOG_REF, optional) -&gt; close()">
  <rect x="285.1915416666667" y="326.00000000000006" width="199.41399999999996" height="30.3" rx="2" ry="2" fill="var(--bg)" stroke="var(--_inner-stroke)" stroke-width="1" />
  <text x="384.8985416666667" y="341.15000000000003" text-anchor="middle" font-size="11" font-weight="400" fill="var(--_text-sec)" dy="3.8499999999999996">inject(DIALOG_REF, optional) -&gt; close()</text>
</g>
<g class="edge-label" data-from="Title" data-to="LabelToken" data-label="effect: label.titleId.set(id)">
  <rect x="497.20254166666655" y="434.90000000000003" width="126.35200000000003" height="30.3" rx="2" ry="2" fill="var(--bg)" stroke="var(--_inner-stroke)" stroke-width="1" />
  <text x="560.3785416666666" y="450.05" text-anchor="middle" font-size="11" font-weight="400" fill="var(--_text-sec)" dy="3.8499999999999996">effect: label.titleId.set(id)</text>
</g>
<g class="edge-label" data-from="LabelToken" data-to="Content" data-label="titleId()">
  <rect x="233.84154166666667" y="326.00000000000006" width="47.35" height="30.3" rx="2" ry="2" fill="var(--bg)" stroke="var(--_inner-stroke)" stroke-width="1" />
  <text x="257.5165416666667" y="341.15000000000003" text-anchor="middle" font-size="11" font-weight="400" fill="var(--_text-sec)" dy="3.8499999999999996">titleId()</text>
</g>
<g class="edge-label" data-from="Dialog" data-to="Host" data-label="closed (DialogEvent)">
  <rect x="676.9230416666667" y="87.9" width="114.47200000000002" height="30.3" rx="2" ry="2" fill="var(--bg)" stroke="var(--_inner-stroke)" stroke-width="1" />
  <text x="734.1590416666667" y="103.05000000000001" text-anchor="middle" font-size="11" font-weight="400" fill="var(--_text-sec)" dy="3.8499999999999996">closed (DialogEvent)</text>
</g>
<g class="node" data-id="Host" data-label="Host app" data-shape="rectangle">
  <rect x="634.1835416666667" y="161.2" width="93.07900000000001" height="36.900000000000006" rx="0" ry="0" fill="var(--_node-fill)" stroke="var(--_node-stroke)" stroke-width="0.75" />
  <text x="680.7230416666666" y="179.64999999999998" text-anchor="middle" font-size="13" font-weight="500" fill="var(--_text)" dy="4.55">Host app</text>
</g>
<g class="node" data-id="Dialog" data-label="&quot;DialogComponent (dialog, [dialog" data-shape="rectangle">
  <rect x="413.957125" y="8" width="233.86899999999994" height="36.900000000000006" rx="0" ry="0" fill="var(--_node-fill)" stroke="var(--_node-stroke)" stroke-width="0.75" />
  <text x="530.891625" y="26.450000000000003" text-anchor="middle" font-size="13" font-weight="500" fill="var(--_text)" dy="4.55">&quot;DialogComponent (dialog, [dialog</text>
</g>
<g class="node" data-id="DialogRefToken" data-label="DIALOG_REF" data-shape="subroutine">
  <rect x="171.68554166666672" y="399.30000000000007" width="123.45999999999998" height="36.900000000000006" rx="0" ry="0" fill="var(--_node-fill)" stroke="var(--_node-stroke)" stroke-width="0.75" />
  <line x1="179.68554166666672" y1="399.30000000000007" x2="179.68554166666672" y2="436.20000000000005" stroke="var(--_node-stroke)" stroke-width="0.75" />
  <line x1="287.1455416666667" y1="399.30000000000007" x2="287.1455416666667" y2="436.20000000000005" stroke="var(--_node-stroke)" stroke-width="0.75" />
  <text x="233.4155416666667" y="417.75000000000006" text-anchor="middle" font-size="13" font-weight="500" fill="var(--_text)" dy="4.55">DIALOG_REF</text>
</g>
<g class="node" data-id="Content" data-label="DialogContent (role=dialog, aria-modal)" data-shape="rectangle">
  <rect x="339.7105416666667" y="161.20000000000005" width="266.47299999999996" height="36.900000000000006" rx="0" ry="0" fill="var(--_node-fill)" stroke="var(--_node-stroke)" stroke-width="0.75" />
  <text x="472.9470416666667" y="179.65000000000003" text-anchor="middle" font-size="13" font-weight="500" fill="var(--_text)" dy="4.55">DialogContent (role=dialog, aria-modal)</text>
</g>
<g class="node" data-id="LabelToken" data-label="MODAL_LABEL" data-shape="subroutine">
  <rect x="226.21333333333337" y="484.20000000000005" width="140.503" height="36.900000000000006" rx="0" ry="0" fill="var(--_node-fill)" stroke="var(--_node-stroke)" stroke-width="0.75" />
  <line x1="234.21333333333337" y1="484.20000000000005" x2="234.21333333333337" y2="521.1" stroke="var(--_node-stroke)" stroke-width="0.75" />
  <line x1="358.71633333333335" y1="484.20000000000005" x2="358.71633333333335" y2="521.1" stroke="var(--_node-stroke)" stroke-width="0.75" />
  <text x="296.46483333333333" y="502.65000000000003" text-anchor="middle" font-size="13" font-weight="500" fill="var(--_text)" dy="4.55">MODAL_LABEL</text>
</g>
<g class="node" data-id="Header" data-label="DialogHeader" data-shape="rectangle">
  <rect x="371.0142916666666" y="246.10000000000008" width="123.46" height="36.900000000000006" rx="0" ry="0" fill="var(--_node-fill)" stroke="var(--_node-stroke)" stroke-width="0.75" />
  <text x="432.74429166666664" y="264.55000000000007" text-anchor="middle" font-size="13" font-weight="500" fill="var(--_text)" dy="4.55">DialogHeader</text>
</g>
<g class="node" data-id="Title" data-label="DialogTitle" data-shape="rectangle">
  <rect x="508.6055416666666" y="343" width="104.19400000000002" height="36.900000000000006" rx="0" ry="0" fill="var(--_node-fill)" stroke="var(--_node-stroke)" stroke-width="0.75" />
  <text x="560.7025416666667" y="361.45" text-anchor="middle" font-size="13" font-weight="500" fill="var(--_text)" dy="4.55">DialogTitle</text>
</g>
<g class="node" data-id="Body" data-label="DialogBody" data-shape="rectangle">
  <rect x="659.3245416666666" y="246.10000000000002" width="110.122" height="36.900000000000006" rx="0" ry="0" fill="var(--_node-fill)" stroke="var(--_node-stroke)" stroke-width="0.75" />
  <text x="714.3855416666667" y="264.55" text-anchor="middle" font-size="13" font-weight="500" fill="var(--_text)" dy="4.55">DialogBody</text>
</g>
<g class="node" data-id="Description" data-label="DialogDescription" data-shape="rectangle">
  <rect x="640.7995416666666" y="343" width="147.17200000000003" height="36.900000000000006" rx="0" ry="0" fill="var(--_node-fill)" stroke="var(--_node-stroke)" stroke-width="0.75" />
  <text x="714.3855416666667" y="361.45" text-anchor="middle" font-size="13" font-weight="500" fill="var(--_text)" dy="4.55">DialogDescription</text>
</g>
<g class="node" data-id="Footer" data-label="DialogFooter" data-shape="rectangle">
  <rect x="797.4465416666666" y="246.10000000000002" width="119.01400000000001" height="36.900000000000006" rx="0" ry="0" fill="var(--_node-fill)" stroke="var(--_node-stroke)" stroke-width="0.75" />
  <text x="856.9535416666665" y="264.55" text-anchor="middle" font-size="13" font-weight="500" fill="var(--_text)" dy="4.55">DialogFooter</text>
</g>
</svg>`,chart:`flowchart TD
    Host["Host app"] -- "#dialog attribute" --> Dialog["DialogComponent (dialog, [dialog])"]
    Dialog -- "provides DIALOG_REF" --> DialogRefToken[["DIALOG_REF"]]
    Dialog -- "@if(isOpen())" --> Content["DialogContent (role=dialog, aria-modal)"]
    Content -- "provides MODAL_LABEL" --> LabelToken[["MODAL_LABEL"]]
    Content --> Header["DialogHeader"]
    Header -- "inject(DIALOG_REF, optional) -> close()" --> DialogRefToken
    Header --> Title["DialogTitle"]
    Title -- "effect: label.titleId.set(id)" --> LabelToken
    LabelToken -- "titleId()" --> Content
    Content --> Body["DialogBody"]
    Body --> Description["DialogDescription"]
    Content --> Footer["DialogFooter"]
    Dialog -- "closed (DialogEvent)" --> Host`}),`
`,(0,n.jsxs)(t.p,{children:[(0,n.jsx)(t.code,{children:`DialogContent`}),` never needs a `,(0,n.jsx)(t.code,{children:`for`}),` or an explicit id to associate its title: `,(0,n.jsx)(t.code,{children:`DialogTitle`}),` publishes its own
id (generated, or set explicitly) into the `,(0,n.jsx)(t.code,{children:`MODAL_LABEL`}),` token it shares with `,(0,n.jsx)(t.code,{children:`DialogContent`}),`, which reads it
back for `,(0,n.jsx)(t.code,{children:`aria-labelledby`}),`. The same token pattern lets `,(0,n.jsx)(t.code,{children:`DialogHeader`}),`'s built-in close button — and any
custom sub-component you project — close the dialog by injecting `,(0,n.jsx)(t.code,{children:`DIALOG_REF`}),`, without ever depending on
`,(0,n.jsx)(t.code,{children:`DialogComponent`}),` itself (see `,(0,n.jsx)(t.a,{href:`#pitfalls`,children:`Pitfalls`}),`).`]}),`
`,(0,n.jsxs)(t.p,{children:[(0,n.jsx)(t.strong,{children:`Three open modes`}),`, all on the same template reference:`]}),`
`,(0,n.jsxs)(t.ul,{children:[`
`,(0,n.jsxs)(t.li,{children:[(0,n.jsx)(t.code,{children:`show()`}),` — non-modal. On a real `,(0,n.jsx)(t.code,{children:`<dialog>`}),` tag this has `,(0,n.jsx)(t.strong,{children:`no`}),` backdrop.`]}),`
`,(0,n.jsxs)(t.li,{children:[(0,n.jsx)(t.code,{children:`showModal()`}),` — modal, native `,(0,n.jsx)(t.code,{children:`<dialog>`}),` semantics (native focus trap, native `,(0,n.jsx)(t.code,{children:`Escape`}),`) when applied to a
real `,(0,n.jsx)(t.code,{children:`<dialog>`}),` tag.`]}),`
`,(0,n.jsxs)(t.li,{children:[(0,n.jsx)(t.code,{children:`showPopover()`}),` — the native Popover API, light-dismiss.`]}),`
`]}),`
`,(0,n.jsxs)(t.p,{children:[`The imperative call itself goes through `,(0,n.jsx)(t.code,{children:`DialogService`}),`, which `,(0,n.jsx)(t.code,{children:`createCallable`}),` wraps:`]}),`
`,(0,n.jsx)(d,{svg:`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 722.994 590" width="722.994" height="590" style="--bg:var(--color-fd-card);--fg:var(--color-fd-foreground);--line:var(--color-fd-muted-foreground);--accent:var(--color-fd-primary);--muted:var(--color-fd-muted-foreground);--surface:var(--color-fd-secondary);--border:color-mix(in oklab, var(--color-fd-muted-foreground) 70%, var(--color-fd-border))">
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
<line class="lifeline" data-actor="Caller" x1="70" y1="70" x2="70" y2="560" stroke="var(--_line)" stroke-width="0.75" stroke-dasharray="6 4" />
<line class="lifeline" data-actor="Callable" x1="210" y1="70" x2="210" y2="560" stroke="var(--_line)" stroke-width="0.75" stroke-dasharray="6 4" />
<line class="lifeline" data-actor="Service" x1="350" y1="70" x2="350" y2="560" stroke="var(--_line)" stroke-width="0.75" stroke-dasharray="6 4" />
<line class="lifeline" data-actor="Instance" x1="506.942" y1="70" x2="506.942" y2="560" stroke="var(--_line)" stroke-width="0.75" stroke-dasharray="6 4" />
<line class="lifeline" data-actor="Ref" x1="646.942" y1="70" x2="646.942" y2="560" stroke="var(--_line)" stroke-width="0.75" stroke-dasharray="6 4" />
<g class="message" data-from="Caller" data-to="Callable" data-label="Confirm.call(props, options?)" data-line-style="solid" data-arrow-head="filled" data-self="false">
  <line x1="70" y1="90" x2="210" y2="90" stroke="var(--_line)" stroke-width="1" marker-end="url(#seq-arrow)" />
  <text x="140" y="80" font-size="11" text-anchor="middle" font-weight="400" fill="var(--_text-muted)" dy="3.8499999999999996">Confirm.call(props, options?)</text>
</g>
<g class="message" data-from="Callable" data-to="Service" data-label="dialogService.call(ConfirmDialog, props, options)" data-line-style="solid" data-arrow-head="filled" data-self="false">
  <line x1="210" y1="130" x2="350" y2="130" stroke="var(--_line)" stroke-width="1" marker-end="url(#seq-arrow)" />
  <text x="280" y="120" font-size="11" text-anchor="middle" font-weight="400" fill="var(--_text-muted)" dy="3.8499999999999996">dialogService.call(ConfirmDialog, props, options)</text>
</g>
<g class="message" data-from="Service" data-to="Ref" data-label="new CallRef(), props.set(props)" data-line-style="solid" data-arrow-head="filled" data-self="false">
  <line x1="350" y1="170" x2="646.942" y2="170" stroke="var(--_line)" stroke-width="1" marker-end="url(#seq-arrow)" />
  <text x="498.471" y="160" font-size="11" text-anchor="middle" font-weight="400" fill="var(--_text-muted)" dy="3.8499999999999996">new CallRef(), props.set(props)</text>
</g>
<g class="message" data-from="Service" data-to="Instance" data-label="createComponent(), providing CALL_REF" data-line-style="solid" data-arrow-head="filled" data-self="false">
  <line x1="350" y1="210" x2="506.942" y2="210" stroke="var(--_line)" stroke-width="1" marker-end="url(#seq-arrow)" />
  <text x="428.471" y="200" font-size="11" text-anchor="middle" font-weight="400" fill="var(--_text-muted)" dy="3.8499999999999996">createComponent(), providing CALL_REF</text>
</g>
<g class="message" data-from="Instance" data-to="Ref" data-label="injectCallRef() reads props()" data-line-style="solid" data-arrow-head="filled" data-self="false">
  <line x1="506.942" y1="250" x2="646.942" y2="250" stroke="var(--_line)" stroke-width="1" marker-end="url(#seq-arrow)" />
  <text x="576.942" y="240" font-size="11" text-anchor="middle" font-weight="400" fill="var(--_text-muted)" dy="3.8499999999999996">injectCallRef() reads props()</text>
</g>
<g class="message" data-from="Instance" data-to="Instance" data-label="afterNextRender(showModal)" data-line-style="solid" data-arrow-head="filled" data-self="true">
  <polyline points="506.942,290 536.942,290 536.942,310 506.942,310" fill="none" stroke="var(--_line)" stroke-width="1" marker-end="url(#seq-arrow)" />
  <text x="544.942" y="300" font-size="11" text-anchor="start" font-weight="400" fill="var(--_text-muted)" dy="3.8499999999999996">afterNextRender(showModal)</text>
</g>
<g class="message" data-from="Caller" data-to="Instance" data-label="user confirms, cancels, or presses Escape" data-line-style="dashed" data-arrow-head="filled" data-self="false">
  <line x1="70" y1="360" x2="506.942" y2="360" stroke="var(--_line)" stroke-width="1" stroke-dasharray="6 4" marker-end="url(#seq-arrow)" />
  <text x="288.471" y="350" font-size="11" text-anchor="middle" font-weight="400" fill="var(--_text-muted)" dy="3.8499999999999996">user confirms, cancels, or presses Escape</text>
</g>
<g class="message" data-from="Instance" data-to="Ref" data-label="(closed) calls call.end(result)" data-line-style="solid" data-arrow-head="filled" data-self="false">
  <line x1="506.942" y1="400" x2="646.942" y2="400" stroke="var(--_line)" stroke-width="1" marker-end="url(#seq-arrow)" />
  <text x="576.942" y="390" font-size="11" text-anchor="middle" font-weight="400" fill="var(--_text-muted)" dy="3.8499999999999996">(closed) calls call.end(result)</text>
</g>
<g class="message" data-from="Ref" data-to="Service" data-label="resolves the pending promise" data-line-style="solid" data-arrow-head="filled" data-self="false">
  <line x1="646.942" y1="440" x2="350" y2="440" stroke="var(--_line)" stroke-width="1" marker-end="url(#seq-arrow)" />
  <text x="498.471" y="430" font-size="11" text-anchor="middle" font-weight="400" fill="var(--_text-muted)" dy="3.8499999999999996">resolves the pending promise</text>
</g>
<g class="message" data-from="Service" data-to="Caller" data-label="Promise resolves with result" data-line-style="dashed" data-arrow-head="filled" data-self="false">
  <line x1="350" y1="480" x2="70" y2="480" stroke="var(--_line)" stroke-width="1" stroke-dasharray="6 4" marker-end="url(#seq-arrow)" />
  <text x="210" y="470" font-size="11" text-anchor="middle" font-weight="400" fill="var(--_text-muted)" dy="3.8499999999999996">Promise resolves with result</text>
</g>
<g class="message" data-from="Service" data-to="Instance" data-label="after unmountDelay, destroyInstance()" data-line-style="solid" data-arrow-head="filled" data-self="false">
  <line x1="350" y1="520" x2="506.942" y2="520" stroke="var(--_line)" stroke-width="1" marker-end="url(#seq-arrow)" />
  <text x="428.471" y="510" font-size="11" text-anchor="middle" font-weight="400" fill="var(--_text-muted)" dy="3.8499999999999996">after unmountDelay, destroyInstance()</text>
</g>
<g class="actor" data-id="Caller" data-label="Caller" data-type="participant">
  <rect x="30" y="30" width="80" height="40" rx="4" ry="4" fill="var(--_node-fill)" stroke="var(--_node-stroke)" stroke-width="1" />
  <text x="70" y="50" font-size="13" text-anchor="middle" font-weight="500" fill="var(--_text)" dy="4.55">Caller</text>
</g>
<g class="actor" data-id="Callable" data-label="Confirm" data-type="participant">
  <rect x="170" y="30" width="80" height="40" rx="4" ry="4" fill="var(--_node-fill)" stroke="var(--_node-stroke)" stroke-width="1" />
  <text x="210" y="50" font-size="13" text-anchor="middle" font-weight="500" fill="var(--_text)" dy="4.55">Confirm</text>
</g>
<g class="actor" data-id="Service" data-label="DialogService" data-type="participant">
  <rect x="290.788" y="30" width="118.424" height="40" rx="4" ry="4" fill="var(--_node-fill)" stroke="var(--_node-stroke)" stroke-width="1" />
  <text x="350" y="50" font-size="13" text-anchor="middle" font-weight="500" fill="var(--_text)" dy="4.55">DialogService</text>
</g>
<g class="actor" data-id="Instance" data-label="ConfirmDialog" data-type="participant">
  <rect x="449.212" y="30" width="115.46000000000001" height="40" rx="4" ry="4" fill="var(--_node-fill)" stroke="var(--_node-stroke)" stroke-width="1" />
  <text x="506.942" y="50" font-size="13" text-anchor="middle" font-weight="500" fill="var(--_text)" dy="4.55">ConfirmDialog</text>
</g>
<g class="actor" data-id="Ref" data-label="CallRef" data-type="participant">
  <rect x="606.942" y="30" width="80" height="40" rx="4" ry="4" fill="var(--_node-fill)" stroke="var(--_node-stroke)" stroke-width="1" />
  <text x="646.942" y="50" font-size="13" text-anchor="middle" font-weight="500" fill="var(--_text)" dy="4.55">CallRef</text>
</g>
</svg>`,chart:`sequenceDiagram
    participant Caller
    participant Callable as Confirm
    participant Service as DialogService
    participant Instance as ConfirmDialog
    participant Ref as CallRef

    Caller->>Callable: Confirm.call(props, options?)
    Callable->>Service: dialogService.call(ConfirmDialog, props, options)
    Service->>Ref: new CallRef(), props.set(props)
    Service->>Instance: createComponent(), providing CALL_REF
    Instance->>Ref: injectCallRef() reads props()
    Instance->>Instance: afterNextRender(showModal)
    Caller-->>Instance: user confirms, cancels, or presses Escape
    Instance->>Ref: (closed) calls call.end(result)
    Ref->>Service: resolves the pending promise
    Service-->>Caller: Promise resolves with result
    Service->>Instance: after unmountDelay, destroyInstance()`}),`
`,(0,n.jsxs)(t.p,{children:[`Calling a callable more than once mounts independent, concurrently open instances rather than replacing the
previous one — `,(0,n.jsx)(t.code,{children:`DialogService.call()`}),` stacks by design, which is what lets `,(0,n.jsx)(t.code,{children:`injectCallRef().index()`}),` and
`,(0,n.jsx)(t.code,{children:`.stackSize()`}),` drive position-aware UI in a stacked notification (see `,(0,n.jsx)(t.a,{href:`#recipes`,children:`Recipes`}),`).`]}),`
`,(0,n.jsx)(t.h2,{id:`recipes`,children:`Recipes`}),`
`,(0,n.jsx)(t.h3,{id:`compose-all-six-slots-and-the-three-open-modes`,children:`Compose all six slots, and the three open modes`}),`
`,(0,n.jsxs)(t.p,{children:[`A declarative (non-callable) dialog, using every layout slot plus the three ways to open the same `,(0,n.jsx)(t.code,{children:`<dialog>`}),`
reference.`]}),`
`,(0,n.jsx)(c,{id:`dialog-full-composition`,title:`All six slots, three open modes`,children:(0,n.jsx)(u,{value:`angular`,children:(0,n.jsx)(n.Fragment,{children:(0,n.jsx)(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-light":`#24292e`,"--shiki-dark":`#e1e4e8`,"--shiki-light-bg":`#fff`,"--shiki-dark-bg":`#24292e`},tabIndex:`0`,title:`sample.component.ts`,icon:`<svg viewBox="0 0 24 24"><path d="M1.125 0C.502 0 0 .502 0 1.125v21.75C0 23.498.502 24 1.125 24h21.75c.623 0 1.125-.502 1.125-1.125V1.125C24 .502 23.498 0 22.875 0zm17.363 9.75c.612 0 1.154.037 1.627.111a6.38 6.38 0 0 1 1.306.34v2.458a3.95 3.95 0 0 0-.643-.361 5.093 5.093 0 0 0-.717-.26 5.453 5.453 0 0 0-1.426-.2c-.3 0-.573.028-.819.086a2.1 2.1 0 0 0-.623.242c-.17.104-.3.229-.393.374a.888.888 0 0 0-.14.49c0 .196.053.373.156.529.104.156.252.304.443.444s.423.276.696.41c.273.135.582.274.926.416.47.197.892.407 1.266.628.374.222.695.473.963.753.268.279.472.598.614.957.142.359.214.776.214 1.253 0 .657-.125 1.21-.373 1.656a3.033 3.033 0 0 1-1.012 1.085 4.38 4.38 0 0 1-1.487.596c-.566.12-1.163.18-1.79.18a9.916 9.916 0 0 1-1.84-.164 5.544 5.544 0 0 1-1.512-.493v-2.63a5.033 5.033 0 0 0 3.237 1.2c.333 0 .624-.03.872-.09.249-.06.456-.144.623-.25.166-.108.29-.234.373-.38a1.023 1.023 0 0 0-.074-1.089 2.12 2.12 0 0 0-.537-.5 5.597 5.597 0 0 0-.807-.444 27.72 27.72 0 0 0-1.007-.436c-.918-.383-1.602-.852-2.053-1.405-.45-.553-.676-1.222-.676-2.005 0-.614.123-1.141.369-1.582.246-.441.58-.804 1.004-1.089a4.494 4.494 0 0 1 1.47-.629 7.536 7.536 0 0 1 1.77-.201zm-15.113.188h9.563v2.166H9.506v9.646H6.789v-9.646H3.375z" fill="currentColor" /></svg>`,children:(0,n.jsxs)(t.code,{children:[(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`import`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` { Component } `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`from`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:` "@angular/core"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`;`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`import`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` {`})]}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`  BadgeComponent,`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`  ButtonComponent,`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`  DialogBodyComponent,`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`  DialogComponent,`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`  DialogContentComponent,`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`  DialogDescriptionComponent,`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`  DialogFooterComponent,`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`  DialogHeaderComponent,`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`  DialogTitleComponent,`})}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`} `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`from`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:` "@sinequa/galactik"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`;`})]}),`
`,(0,n.jsx)(t.span,{className:`line`}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`@`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:`Component`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`({`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`  selector: `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`"sample-component"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`,`})]}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`  imports: [`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`    DialogComponent,`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`    DialogContentComponent,`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`    DialogHeaderComponent,`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`    DialogTitleComponent,`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`    DialogBodyComponent,`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`    DialogDescriptionComponent,`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`    DialogFooterComponent,`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`    BadgeComponent,`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`    ButtonComponent,`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`  ],`})}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`  template: `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:"`"})]}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`    <div class="flex gap-2">`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`      <button variant="secondary" size="md" (click)="dialog.show()">Open (non-modal)</button>`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`      <button variant="secondary" size="md" (click)="dialog.showModal()">Open (modal)</button>`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`      <button variant="secondary" size="md" (click)="dialog.showPopover()">Open (popover)</button>`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`    </div>`})}),`
`,(0,n.jsx)(t.span,{className:`line`}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`    <dialog #dialog="dialog" id="profileDialog">`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`      <DialogContent size="md">`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`        <DialogHeader>`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`          <badge variant="icon" scheme="info" size="md" aria-label="Information">i</badge>`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`          <DialogTitle>Edit profile</DialogTitle>`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`        </DialogHeader>`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`        <DialogBody>`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`          <DialogDescription>Make changes to your profile here. Click save when you're done.</DialogDescription>`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`        </DialogBody>`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`        <DialogFooter>`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`          <!-- Native Invoker Commands API — closes "profileDialog" without a click handler. -->`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`          <button variant="secondary" size="md" command="close" commandfor="profileDialog">Cancel</button>`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`          <button variant="primary" size="md" (click)="dialog.close('dialog-confirm')">Save changes</button>`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`        </DialogFooter>`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`      </DialogContent>`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`    </dialog>`})}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:"  `"}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`,`})]}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`})`})}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`export`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:` class`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:` SampleComponent`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` {}`})]})]})})})})}),`
`,(0,n.jsx)(t.h3,{id:`typed-payload-in-typed-result-out`,children:`Typed payload in, typed result out`}),`
`,(0,n.jsxs)(t.p,{children:[(0,n.jsx)(t.code,{children:`createCallable<P, R>`}),` types both the arguments passed into `,(0,n.jsx)(t.code,{children:`call(props)`}),` and the value the promise resolves
with — here a `,(0,n.jsx)(t.code,{children:`{ name: string } | null`}),` result, `,(0,n.jsx)(t.code,{children:`null`}),` on cancel.`]}),`
`,(0,n.jsx)(c,{id:`dialog-typed-form`,title:`Editing a name, with a typed result`,children:(0,n.jsx)(u,{value:`angular`,children:(0,n.jsx)(n.Fragment,{children:(0,n.jsx)(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-light":`#24292e`,"--shiki-dark":`#e1e4e8`,"--shiki-light-bg":`#fff`,"--shiki-dark-bg":`#24292e`},tabIndex:`0`,title:`edit-name-dialog.ts`,icon:`<svg viewBox="0 0 24 24"><path d="M1.125 0C.502 0 0 .502 0 1.125v21.75C0 23.498.502 24 1.125 24h21.75c.623 0 1.125-.502 1.125-1.125V1.125C24 .502 23.498 0 22.875 0zm17.363 9.75c.612 0 1.154.037 1.627.111a6.38 6.38 0 0 1 1.306.34v2.458a3.95 3.95 0 0 0-.643-.361 5.093 5.093 0 0 0-.717-.26 5.453 5.453 0 0 0-1.426-.2c-.3 0-.573.028-.819.086a2.1 2.1 0 0 0-.623.242c-.17.104-.3.229-.393.374a.888.888 0 0 0-.14.49c0 .196.053.373.156.529.104.156.252.304.443.444s.423.276.696.41c.273.135.582.274.926.416.47.197.892.407 1.266.628.374.222.695.473.963.753.268.279.472.598.614.957.142.359.214.776.214 1.253 0 .657-.125 1.21-.373 1.656a3.033 3.033 0 0 1-1.012 1.085 4.38 4.38 0 0 1-1.487.596c-.566.12-1.163.18-1.79.18a9.916 9.916 0 0 1-1.84-.164 5.544 5.544 0 0 1-1.512-.493v-2.63a5.033 5.033 0 0 0 3.237 1.2c.333 0 .624-.03.872-.09.249-.06.456-.144.623-.25.166-.108.29-.234.373-.38a1.023 1.023 0 0 0-.074-1.089 2.12 2.12 0 0 0-.537-.5 5.597 5.597 0 0 0-.807-.444 27.72 27.72 0 0 0-1.007-.436c-.918-.383-1.602-.852-2.053-1.405-.45-.553-.676-1.222-.676-2.005 0-.614.123-1.141.369-1.582.246-.441.58-.804 1.004-1.089a4.494 4.494 0 0 1 1.47-.629 7.536 7.536 0 0 1 1.77-.201zm-15.113.188h9.563v2.166H9.506v9.646H6.789v-9.646H3.375z" fill="currentColor" /></svg>`,children:(0,n.jsxs)(t.code,{children:[(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`import`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` { afterNextRender, Component, signal, viewChild } `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`from`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:` "@angular/core"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`;`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`import`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` {`})]}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`  ButtonComponent,`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`  createCallable,`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`  DialogBodyComponent,`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`  DialogComponent,`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`  DialogContentComponent,`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`  DialogFooterComponent,`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`  DialogHeaderComponent,`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`  DialogTitleComponent,`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`  injectCallRef,`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`  InputComponent,`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`  InputControlDirective,`})}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`} `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`from`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:` "@sinequa/galactik"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`;`})]}),`
`,(0,n.jsx)(t.span,{className:`line`}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`interface`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:` EditNameProps`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` {`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#E36209`,"--shiki-dark":`#FFAB70`},children:`  currentName`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`:`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#005CC5`,"--shiki-dark":`#79B8FF`},children:` string`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`;`})]}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`}`})}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`type`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:` EditNameResult`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:` =`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` { `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#E36209`,"--shiki-dark":`#FFAB70`},children:`name`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`:`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#005CC5`,"--shiki-dark":`#79B8FF`},children:` string`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` } `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`|`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#005CC5`,"--shiki-dark":`#79B8FF`},children:` null`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`;`})]}),`
`,(0,n.jsx)(t.span,{className:`line`}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`@`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:`Component`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`({`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`  selector: `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`"edit-name-dialog"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`,`})]}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`  imports: [`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`    DialogComponent,`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`    DialogContentComponent,`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`    DialogHeaderComponent,`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`    DialogTitleComponent,`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`    DialogBodyComponent,`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`    DialogFooterComponent,`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`    InputComponent,`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`    InputControlDirective,`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`    ButtonComponent,`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`  ],`})}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`  template: `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:"`"})]}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`    <dialog #dialog="dialog" (closed)="onClosed()">`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`      <DialogContent size="sm">`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`        <DialogHeader>`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`          <DialogTitle>Edit name</DialogTitle>`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`        </DialogHeader>`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`        <DialogBody>`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`          <input-group>`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`            <input`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`              input-control`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`              type="text"`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`              [value]="name()"`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`              (input)="name.set($any($event.target).value)"`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`              aria-label="Name"`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`            />`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`          </input-group>`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`        </DialogBody>`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`        <DialogFooter>`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`          <button variant="secondary" size="md" (click)="dialog.cancel()">Cancel</button>`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`          <button variant="primary" size="md" [disabled]="!name().trim()" (click)="save()">Save</button>`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`        </DialogFooter>`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`      </DialogContent>`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`    </dialog>`})}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:"  `"}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`,`})]}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`})`})}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`export`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:` class`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:` EditNameDialog`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` {`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`  protected`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:` readonly`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#E36209`,"--shiki-dark":`#FFAB70`},children:` call`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:` =`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:` injectCallRef`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`<`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:`EditNameProps`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`, `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:`EditNameResult`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`>();`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`  protected`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:` readonly`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#E36209`,"--shiki-dark":`#FFAB70`},children:` name`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:` =`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:` signal`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`(`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`""`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`);`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`  private`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:` readonly`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#E36209`,"--shiki-dark":`#FFAB70`},children:` dialog`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:` =`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` viewChild.`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:`required`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`(DialogComponent);`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`  private`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#E36209`,"--shiki-dark":`#FFAB70`},children:` saved`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:` =`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#005CC5`,"--shiki-dark":`#79B8FF`},children:` false`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`;`})]}),`
`,(0,n.jsx)(t.span,{className:`line`}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`  constructor`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`() {`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#005CC5`,"--shiki-dark":`#79B8FF`},children:`    this`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`.name.`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:`set`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`(`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#005CC5`,"--shiki-dark":`#79B8FF`},children:`this`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`.call.`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:`props`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`().currentName);`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:`    afterNextRender`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`(() `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`=>`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#005CC5`,"--shiki-dark":`#79B8FF`},children:` this`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`.`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:`dialog`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`().`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:`showModal`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`());`})]}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`  }`})}),`
`,(0,n.jsx)(t.span,{className:`line`}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`  protected`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:` save`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`() {`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#005CC5`,"--shiki-dark":`#79B8FF`},children:`    this`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`.saved `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`=`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#005CC5`,"--shiki-dark":`#79B8FF`},children:` true`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`;`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#005CC5`,"--shiki-dark":`#79B8FF`},children:`    this`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`.call.`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:`end`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`({ name: `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#005CC5`,"--shiki-dark":`#79B8FF`},children:`this`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`.`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:`name`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`().`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:`trim`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`() });`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#005CC5`,"--shiki-dark":`#79B8FF`},children:`    this`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`.`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:`dialog`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`().`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:`close`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`(`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`"dialog-confirm"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`);`})]}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`  }`})}),`
`,(0,n.jsx)(t.span,{className:`line`}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#6A737D`,"--shiki-dark":`#6A737D`},children:`  // Cancel / Escape / backdrop all land here without having gone through save().`})}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`  protected`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:` onClosed`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`() {`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`    if`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` (`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`!`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#005CC5`,"--shiki-dark":`#79B8FF`},children:`this`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`.saved) `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#005CC5`,"--shiki-dark":`#79B8FF`},children:`this`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`.call.`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:`end`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`(`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#005CC5`,"--shiki-dark":`#79B8FF`},children:`null`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`);`})]}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`  }`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`}`})}),`
`,(0,n.jsx)(t.span,{className:`line`}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`export`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:` const`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#005CC5`,"--shiki-dark":`#79B8FF`},children:` EditName`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:` =`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:` createCallable`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`<`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:`EditNameProps`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`, `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:`EditNameResult`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`>(EditNameDialog);`})]})]})})})})}),`
`,(0,n.jsx)(t.h3,{id:`stacked-position-aware-dialogs`,children:`Stacked, position-aware dialogs`}),`
`,(0,n.jsxs)(t.p,{children:[`Calling a callable several times in a row mounts independent, concurrently open instances rather than
replacing the previous one. `,(0,n.jsx)(t.code,{children:`injectCallRef()`}),` exposes `,(0,n.jsx)(t.code,{children:`index()`}),`/`,(0,n.jsx)(t.code,{children:`stackSize()`}),` for position-aware UI, and
`,(0,n.jsx)(t.code,{children:`ended()`}),` for driving an exit-animation state while teardown is pending. `,(0,n.jsx)(t.code,{children:`call(props, options)`}),` also accepts
an explicit `,(0,n.jsx)(t.code,{children:`injector`}),` — useful when `,(0,n.jsx)(t.code,{children:`provideCallable()`}),` was not registered, or from a lazily-loaded
subtree, whose route-level providers the dialog then resolves too — an `,(0,n.jsx)(t.code,{children:`unmountDelay`}),` that leaves time for a CSS exit transition before the component is destroyed, and a
`,(0,n.jsx)(t.code,{children:`container`}),` that changes where the dialog is mounted (`,(0,n.jsx)(t.a,{href:`#open-a-dialog-from-inside-a-native-popover--container`,children:`next recipe`}),`).`]}),`
`,(0,n.jsx)(c,{id:`dialog-stacked`,title:`A stacked, dismissible notice`,children:(0,n.jsx)(u,{value:`angular`,children:(0,n.jsx)(n.Fragment,{children:(0,n.jsx)(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-light":`#24292e`,"--shiki-dark":`#e1e4e8`,"--shiki-light-bg":`#fff`,"--shiki-dark-bg":`#24292e`},tabIndex:`0`,title:`stacked-toast-dialog.ts`,icon:`<svg viewBox="0 0 24 24"><path d="M1.125 0C.502 0 0 .502 0 1.125v21.75C0 23.498.502 24 1.125 24h21.75c.623 0 1.125-.502 1.125-1.125V1.125C24 .502 23.498 0 22.875 0zm17.363 9.75c.612 0 1.154.037 1.627.111a6.38 6.38 0 0 1 1.306.34v2.458a3.95 3.95 0 0 0-.643-.361 5.093 5.093 0 0 0-.717-.26 5.453 5.453 0 0 0-1.426-.2c-.3 0-.573.028-.819.086a2.1 2.1 0 0 0-.623.242c-.17.104-.3.229-.393.374a.888.888 0 0 0-.14.49c0 .196.053.373.156.529.104.156.252.304.443.444s.423.276.696.41c.273.135.582.274.926.416.47.197.892.407 1.266.628.374.222.695.473.963.753.268.279.472.598.614.957.142.359.214.776.214 1.253 0 .657-.125 1.21-.373 1.656a3.033 3.033 0 0 1-1.012 1.085 4.38 4.38 0 0 1-1.487.596c-.566.12-1.163.18-1.79.18a9.916 9.916 0 0 1-1.84-.164 5.544 5.544 0 0 1-1.512-.493v-2.63a5.033 5.033 0 0 0 3.237 1.2c.333 0 .624-.03.872-.09.249-.06.456-.144.623-.25.166-.108.29-.234.373-.38a1.023 1.023 0 0 0-.074-1.089 2.12 2.12 0 0 0-.537-.5 5.597 5.597 0 0 0-.807-.444 27.72 27.72 0 0 0-1.007-.436c-.918-.383-1.602-.852-2.053-1.405-.45-.553-.676-1.222-.676-2.005 0-.614.123-1.141.369-1.582.246-.441.58-.804 1.004-1.089a4.494 4.494 0 0 1 1.47-.629 7.536 7.536 0 0 1 1.77-.201zm-15.113.188h9.563v2.166H9.506v9.646H6.789v-9.646H3.375z" fill="currentColor" /></svg>`,children:(0,n.jsxs)(t.code,{children:[(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`import`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` { afterNextRender, Component, viewChild } `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`from`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:` "@angular/core"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`;`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`import`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` {`})]}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`  ButtonComponent,`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`  createCallable,`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`  DialogBodyComponent,`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`  DialogComponent,`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`  DialogContentComponent,`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`  injectCallRef,`})}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`} `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`from`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:` "@sinequa/galactik"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`;`})]}),`
`,(0,n.jsx)(t.span,{className:`line`}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`@`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:`Component`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`({`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`  selector: `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`"stacked-toast-dialog"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`,`})]}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`  imports: [DialogComponent, DialogContentComponent, DialogBodyComponent, ButtonComponent],`})}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`  template: `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:"`"})]}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`    <!-- Plain "dialog" attribute, matching the "dialog, [dialog]" selector on any host element. -->`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`    <div dialog #dlg="dialog" [class.opacity-0]="call.ended()" (closed)="call.end()">`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`      <DialogContent size="sm">`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`        <DialogBody>`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`          <p>Notice {{ call.index() + 1 }} of {{ call.stackSize() }}</p>`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`          <p>{{ call.props().message }}</p>`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`          <button variant="primary" size="md" [disabled]="call.ended()" (click)="dlg.close()">Dismiss</button>`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`        </DialogBody>`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`      </DialogContent>`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`    </div>`})}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:"  `"}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`,`})]}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`})`})}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`export`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:` class`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:` StackedToastDialog`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` {`})]}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#6A737D`,"--shiki-dark":`#6A737D`},children:`  // R = void here: this dialog just needs to be dismissed, no result value.`})}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`  protected`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:` readonly`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#E36209`,"--shiki-dark":`#FFAB70`},children:` call`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:` =`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:` injectCallRef`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`<{ `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#E36209`,"--shiki-dark":`#FFAB70`},children:`message`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`:`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#005CC5`,"--shiki-dark":`#79B8FF`},children:` string`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` }>();`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`  private`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:` readonly`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#E36209`,"--shiki-dark":`#FFAB70`},children:` dlg`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:` =`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` viewChild.`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:`required`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`(DialogComponent);`})]}),`
`,(0,n.jsx)(t.span,{className:`line`}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`  constructor`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`() {`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:`    afterNextRender`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`(() `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`=>`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#005CC5`,"--shiki-dark":`#79B8FF`},children:` this`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`.`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:`dlg`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`().`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:`show`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`());`})]}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`  }`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`}`})}),`
`,(0,n.jsx)(t.span,{className:`line`}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#6A737D`,"--shiki-dark":`#6A737D`},children:`// unmountDelay: 200 — leaves time for the opacity transition to play before teardown.`})}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`export`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:` const`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#005CC5`,"--shiki-dark":`#79B8FF`},children:` Notify`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:` =`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:` createCallable`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`<{ `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#E36209`,"--shiki-dark":`#FFAB70`},children:`message`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`:`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#005CC5`,"--shiki-dark":`#79B8FF`},children:` string`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` }>(StackedToastDialog, `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#005CC5`,"--shiki-dark":`#79B8FF`},children:`200`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`);`})]})]})})})})}),`
`,(0,n.jsxs)(t.h3,{id:`close-the-parent-dialog-from-a-projected-sub-component--dialog_ref`,children:[`Close the parent dialog from a projected sub-component — `,(0,n.jsx)(t.code,{children:`DIALOG_REF`})]}),`
`,(0,n.jsxs)(t.p,{children:[`Content projected into a dialog — including your own reusable pieces, not just `,(0,n.jsx)(t.code,{children:`DialogHeader`}),`'s built-in
close button — closes the parent dialog by injecting `,(0,n.jsx)(t.code,{children:`DIALOG_REF`}),`. This is exactly the pattern
`,(0,n.jsx)(t.code,{children:`DialogHeaderComponent`}),`'s own close button uses internally.`]}),`
`,(0,n.jsx)(c,{id:`dialog-ref-subcomponent`,title:`A reusable close button for projected content`,children:(0,n.jsx)(u,{value:`angular`,children:(0,n.jsx)(n.Fragment,{children:(0,n.jsx)(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-light":`#24292e`,"--shiki-dark":`#e1e4e8`,"--shiki-light-bg":`#fff`,"--shiki-dark-bg":`#24292e`},tabIndex:`0`,title:`dialog-close-button.ts`,icon:`<svg viewBox="0 0 24 24"><path d="M1.125 0C.502 0 0 .502 0 1.125v21.75C0 23.498.502 24 1.125 24h21.75c.623 0 1.125-.502 1.125-1.125V1.125C24 .502 23.498 0 22.875 0zm17.363 9.75c.612 0 1.154.037 1.627.111a6.38 6.38 0 0 1 1.306.34v2.458a3.95 3.95 0 0 0-.643-.361 5.093 5.093 0 0 0-.717-.26 5.453 5.453 0 0 0-1.426-.2c-.3 0-.573.028-.819.086a2.1 2.1 0 0 0-.623.242c-.17.104-.3.229-.393.374a.888.888 0 0 0-.14.49c0 .196.053.373.156.529.104.156.252.304.443.444s.423.276.696.41c.273.135.582.274.926.416.47.197.892.407 1.266.628.374.222.695.473.963.753.268.279.472.598.614.957.142.359.214.776.214 1.253 0 .657-.125 1.21-.373 1.656a3.033 3.033 0 0 1-1.012 1.085 4.38 4.38 0 0 1-1.487.596c-.566.12-1.163.18-1.79.18a9.916 9.916 0 0 1-1.84-.164 5.544 5.544 0 0 1-1.512-.493v-2.63a5.033 5.033 0 0 0 3.237 1.2c.333 0 .624-.03.872-.09.249-.06.456-.144.623-.25.166-.108.29-.234.373-.38a1.023 1.023 0 0 0-.074-1.089 2.12 2.12 0 0 0-.537-.5 5.597 5.597 0 0 0-.807-.444 27.72 27.72 0 0 0-1.007-.436c-.918-.383-1.602-.852-2.053-1.405-.45-.553-.676-1.222-.676-2.005 0-.614.123-1.141.369-1.582.246-.441.58-.804 1.004-1.089a4.494 4.494 0 0 1 1.47-.629 7.536 7.536 0 0 1 1.77-.201zm-15.113.188h9.563v2.166H9.506v9.646H6.789v-9.646H3.375z" fill="currentColor" /></svg>`,children:(0,n.jsxs)(t.code,{children:[(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`import`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` { Directive, inject } `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`from`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:` "@angular/core"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`;`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`import`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` { DIALOG_REF } `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`from`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:` "@sinequa/galactik"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`;`})]}),`
`,(0,n.jsx)(t.span,{className:`line`}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`@`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:`Directive`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`({`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`  selector: `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`"button[dialogClose]"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`,`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`  host: { `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`"(click)"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`: `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`"dialogRef?.close()"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` },`})]}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`})`})}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`export`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:` class`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:` DialogCloseButtonDirective`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` {`})]}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#6A737D`,"--shiki-dark":`#6A737D`},children:`  // Optional — injecting DIALOG_REF works whether or not this button ends up inside a Dialog.`})}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`  private`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:` readonly`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#E36209`,"--shiki-dark":`#FFAB70`},children:` dialogRef`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:` =`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:` inject`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`(`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#005CC5`,"--shiki-dark":`#79B8FF`},children:`DIALOG_REF`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`, { optional: `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#005CC5`,"--shiki-dark":`#79B8FF`},children:`true`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` });`})]}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`}`})})]})})})})}),`
`,(0,n.jsxs)(t.h3,{id:`open-a-dialog-from-inside-a-native-popover--container`,children:[`Open a dialog from inside a native popover — `,(0,n.jsx)(t.code,{children:`container`})]}),`
`,(0,n.jsxs)(t.p,{children:[`A callable dialog is mounted in `,(0,n.jsx)(t.code,{children:`document.body`}),`. That is a problem when the caller lives in a native
`,(0,n.jsx)(t.code,{children:`popover="auto"`}),` (the `,(0,n.jsx)(t.code,{children:`[popover]`}),` directive, a filter panel, a dropdown): `,(0,n.jsx)(t.code,{children:`showModal()`}),` hides every auto popover
that is `,(0,n.jsx)(t.strong,{children:`not an ancestor of the dialog`}),`, so the popover closes the instant the dialog opens — and whatever
the popover rendered is destroyed with it, the dialog included.`]}),`
`,(0,n.jsxs)(t.p,{children:[`Pass the popover element as `,(0,n.jsx)(t.code,{children:`container`}),`: the dialog is then a DOM descendant of the popover, the browser keeps
the popover open behind the modal, and the dialog still renders in the top layer above it.`]}),`
`,(0,n.jsx)(d,{svg:`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 633.6280000000002 295" width="633.6280000000002" height="295" style="--bg:var(--color-fd-card);--fg:var(--color-fd-foreground);--line:var(--color-fd-muted-foreground);--accent:var(--color-fd-primary);--muted:var(--color-fd-muted-foreground);--surface:var(--color-fd-secondary);--border:color-mix(in oklab, var(--color-fd-muted-foreground) 70%, var(--color-fd-border))">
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
<line class="lifeline" data-actor="Facet" x1="122.1865" y1="70" x2="122.1865" y2="265" stroke="var(--_line)" stroke-width="0.75" stroke-dasharray="6 4" />
<line class="lifeline" data-actor="Service" x1="313.58500000000004" y1="70" x2="313.58500000000004" y2="265" stroke="var(--_line)" stroke-width="0.75" stroke-dasharray="6 4" />
<line class="lifeline" data-actor="Popover" x1="474.97300000000007" y1="70" x2="474.97300000000007" y2="265" stroke="var(--_line)" stroke-width="0.75" stroke-dasharray="6 4" />
<g class="message" data-from="Facet" data-to="Service" data-label="Confirm.call(props, container = popover)" data-line-style="solid" data-arrow-head="filled" data-self="false">
  <line x1="122.1865" y1="90" x2="313.58500000000004" y2="90" stroke="var(--_line)" stroke-width="1" marker-end="url(#seq-arrow)" />
  <text x="217.88575000000003" y="80" font-size="11" text-anchor="middle" font-weight="400" fill="var(--_text-muted)" dy="3.8499999999999996">Confirm.call(props, container = popover)</text>
</g>
<g class="message" data-from="Service" data-to="Popover" data-label="appendChild(dialog host)" data-line-style="solid" data-arrow-head="filled" data-self="false">
  <line x1="313.58500000000004" y1="130" x2="474.97300000000007" y2="130" stroke="var(--_line)" stroke-width="1" marker-end="url(#seq-arrow)" />
  <text x="394.27900000000005" y="120" font-size="11" text-anchor="middle" font-weight="400" fill="var(--_text-muted)" dy="3.8499999999999996">appendChild(dialog host)</text>
</g>
<g class="message" data-from="Service" data-to="Popover" data-label="dialog.showModal()" data-line-style="solid" data-arrow-head="filled" data-self="false">
  <line x1="313.58500000000004" y1="170" x2="474.97300000000007" y2="170" stroke="var(--_line)" stroke-width="1" marker-end="url(#seq-arrow)" />
  <text x="394.27900000000005" y="160" font-size="11" text-anchor="middle" font-weight="400" fill="var(--_text-muted)" dy="3.8499999999999996">dialog.showModal()</text>
</g>
<g class="message" data-from="Popover" data-to="Facet" data-label="call resolves, popover still open" data-line-style="dashed" data-arrow-head="filled" data-self="false">
  <line x1="474.97300000000007" y1="225" x2="122.1865" y2="225" stroke="var(--_line)" stroke-width="1" stroke-dasharray="6 4" marker-end="url(#seq-arrow)" />
  <text x="298.57975000000005" y="215" font-size="11" text-anchor="middle" font-weight="400" fill="var(--_text-muted)" dy="3.8499999999999996">call resolves, popover still open</text>
</g>
<g class="note" data-position="over" data-actors="Popover">
  <polygon points="346.31800000000004,178 597.6280000000002,178 603.6280000000002,184 603.6280000000002,201 346.31800000000004,201" fill="var(--bg)" stroke="var(--_node-stroke)" stroke-width="0.75" />
  <polygon points="597.6280000000002,178 603.6280000000002,184 597.6280000000002,184" fill="var(--_inner-stroke)" stroke="var(--_node-stroke)" stroke-width="0.75" />
  <text x="474.97300000000007" y="189.5" font-size="11" text-anchor="middle" font-weight="400" fill="var(--_text-muted)" dy="3.8499999999999996">dialog is a descendant, so the popover stays open</text>
</g>
<g class="actor" data-id="Facet" data-label="Component in the popover" data-type="participant">
  <rect x="30" y="30" width="184.373" height="40" rx="4" ry="4" fill="var(--_node-fill)" stroke="var(--_node-stroke)" stroke-width="1" />
  <text x="122.1865" y="50" font-size="13" text-anchor="middle" font-weight="500" fill="var(--_text)" dy="4.55">Component in the popover</text>
</g>
<g class="actor" data-id="Service" data-label="DialogService" data-type="participant">
  <rect x="254.37300000000005" y="30" width="118.424" height="40" rx="4" ry="4" fill="var(--_node-fill)" stroke="var(--_node-stroke)" stroke-width="1" />
  <text x="313.58500000000004" y="50" font-size="13" text-anchor="middle" font-weight="500" fill="var(--_text)" dy="4.55">DialogService</text>
</g>
<g class="actor" data-id="Popover" data-label="popover=&quot;auto&quot;" data-type="participant">
  <rect x="412.7970000000001" y="30" width="124.352" height="40" rx="4" ry="4" fill="var(--_node-fill)" stroke="var(--_node-stroke)" stroke-width="1" />
  <text x="474.97300000000007" y="50" font-size="13" text-anchor="middle" font-weight="500" fill="var(--_text)" dy="4.55">popover=&quot;auto&quot;</text>
</g>
</svg>`,chart:`sequenceDiagram
    participant Facet as Component in the popover
    participant Service as DialogService
    participant Popover as popover="auto"
    Facet->>Service: Confirm.call(props, container = popover)
    Service->>Popover: appendChild(dialog host)
    Service->>Popover: dialog.showModal()
    Note over Popover: dialog is a descendant, so the popover stays open
    Popover-->>Facet: call resolves, popover still open`}),`
`,(0,n.jsx)(c,{id:`dialog-in-popover`,title:`A dialog opened from a popover, without closing it`,children:(0,n.jsx)(u,{value:`angular`,children:(0,n.jsx)(n.Fragment,{children:(0,n.jsx)(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-light":`#24292e`,"--shiki-dark":`#e1e4e8`,"--shiki-light-bg":`#fff`,"--shiki-dark-bg":`#24292e`},tabIndex:`0`,title:`sample.component.ts`,icon:`<svg viewBox="0 0 24 24"><path d="M1.125 0C.502 0 0 .502 0 1.125v21.75C0 23.498.502 24 1.125 24h21.75c.623 0 1.125-.502 1.125-1.125V1.125C24 .502 23.498 0 22.875 0zm17.363 9.75c.612 0 1.154.037 1.627.111a6.38 6.38 0 0 1 1.306.34v2.458a3.95 3.95 0 0 0-.643-.361 5.093 5.093 0 0 0-.717-.26 5.453 5.453 0 0 0-1.426-.2c-.3 0-.573.028-.819.086a2.1 2.1 0 0 0-.623.242c-.17.104-.3.229-.393.374a.888.888 0 0 0-.14.49c0 .196.053.373.156.529.104.156.252.304.443.444s.423.276.696.41c.273.135.582.274.926.416.47.197.892.407 1.266.628.374.222.695.473.963.753.268.279.472.598.614.957.142.359.214.776.214 1.253 0 .657-.125 1.21-.373 1.656a3.033 3.033 0 0 1-1.012 1.085 4.38 4.38 0 0 1-1.487.596c-.566.12-1.163.18-1.79.18a9.916 9.916 0 0 1-1.84-.164 5.544 5.544 0 0 1-1.512-.493v-2.63a5.033 5.033 0 0 0 3.237 1.2c.333 0 .624-.03.872-.09.249-.06.456-.144.623-.25.166-.108.29-.234.373-.38a1.023 1.023 0 0 0-.074-1.089 2.12 2.12 0 0 0-.537-.5 5.597 5.597 0 0 0-.807-.444 27.72 27.72 0 0 0-1.007-.436c-.918-.383-1.602-.852-2.053-1.405-.45-.553-.676-1.222-.676-2.005 0-.614.123-1.141.369-1.582.246-.441.58-.804 1.004-1.089a4.494 4.494 0 0 1 1.47-.629 7.536 7.536 0 0 1 1.77-.201zm-15.113.188h9.563v2.166H9.506v9.646H6.789v-9.646H3.375z" fill="currentColor" /></svg>`,children:(0,n.jsxs)(t.code,{children:[(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`import`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` { Component, ElementRef, inject } `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`from`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:` "@angular/core"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`;`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`import`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` { ButtonComponent } `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`from`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:` "@sinequa/galactik"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`;`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`import`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` { Confirm } `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`from`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:` "./confirm-dialog"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`;`})]}),`
`,(0,n.jsx)(t.span,{className:`line`}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`@`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:`Component`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`({`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`  selector: `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`"sample-component"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`,`})]}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`  imports: [ButtonComponent],`})}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`  template: `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:"`"})]}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`    <button variant="secondary" size="md" popovertarget="actions-popover">Actions</button>`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`    <div popover id="actions-popover" class="p-3">`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`      <button variant="primary" size="md" (click)="remove()">Delete item…</button>`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`    </div>`})}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:"  `"}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`,`})]}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`})`})}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`export`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:` class`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:` SampleComponent`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` {`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`  private`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:` readonly`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#E36209`,"--shiki-dark":`#FFAB70`},children:` host`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:` =`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:` inject`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`<`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:`ElementRef`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`<`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:`HTMLElement`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`>>(ElementRef);`})]}),`
`,(0,n.jsx)(t.span,{className:`line`}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`  protected`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:` async`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:` remove`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`() {`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`    const`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#005CC5`,"--shiki-dark":`#79B8FF`},children:` confirmed`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:` =`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:` await`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` Confirm.`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:`call`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`(`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`      { message: `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`"Delete this item?"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` },`})]}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#6A737D`,"--shiki-dark":`#6A737D`},children:`      // The nearest popover, if any: undefined falls back to document.body.`})}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`      { container: `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#005CC5`,"--shiki-dark":`#79B8FF`},children:`this`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`.host.nativeElement.`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:`closest`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`<`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:`HTMLElement`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`>(`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`"[popover]"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`) `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`??`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#005CC5`,"--shiki-dark":`#79B8FF`},children:` undefined`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` },`})]}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`    );`})}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`    if`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` (confirmed) console.`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:`log`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`(`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`"deleted"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`);`})]}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`  }`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`}`})})]})})})})}),`
`,(0,n.jsxs)(t.p,{children:[(0,n.jsx)(t.code,{children:`closest("[popover]")`}),` keeps the component reusable: inside a popover it mounts there, anywhere else it falls
back to `,(0,n.jsx)(t.code,{children:`document.body`}),`. `,(0,n.jsx)(t.code,{children:`ConfirmDialog`}),` is the one from the `,(0,n.jsx)(t.a,{href:`#minimal-example`,children:`minimal example`}),` — nothing in
the dialog itself changes.`]}),`
`,(0,n.jsxs)(t.p,{children:[`Mounting in the popover has one side effect to know: the dialog inherits whatever the popover's ancestors
do with events. A popover that stops `,(0,n.jsx)(t.code,{children:`click`}),`/`,(0,n.jsx)(t.code,{children:`keydown`}),` propagation (to isolate itself from a toolbar, say) also
isolates the dialog from those ancestors.`]}),`
`,(0,n.jsx)(t.h2,{id:`options`,children:`Options`}),`
`,(0,n.jsx)(m,{type:{size:{type:`"sm" | "md" | "lg" | "xl"`,default:`"sm"`,description:`Nominal width: sm 400px · md 520px · lg 720px · xl 960px. Each size yields to a viewport narrower than it — the resolved width is capped at calc(100dvw - 2rem) — so nothing overflows on a phone-width screen.`},labelledby:{type:`string`,description:`Explicit aria-labelledby override, on DialogContent. Without it, DialogContent falls back to the id published by a projected DialogTitle.`},closeLabel:{type:`string`,default:`"Close"`,description:`Accessible name of the built-in close button. Set on the <dialog>, it names the button of every DialogHeader inside — the default header included. Set on a DialogHeader, it wins over the dialog's. The icon is decorative, so this label is the button's only name — translate it.`},class:{type:`string`,description:`Additional CSS classes, merged via cn(). Available on every slot.`}}}),`
`,(0,n.jsxs)(t.p,{children:[(0,n.jsx)(t.code,{children:`provideCallable()`}),` — registered once at bootstrap (`,(0,n.jsx)(t.code,{children:`providers: [provideCallable()]`}),`) — captures the root
`,(0,n.jsx)(t.code,{children:`Injector`}),` so `,(0,n.jsx)(t.code,{children:`Callable.call(props)`}),` works without passing `,(0,n.jsx)(t.code,{children:`{ injector }`}),` explicitly. Without it, and with no
`,(0,n.jsx)(t.code,{children:`injector`}),` passed in `,(0,n.jsx)(t.code,{children:`options`}),`, `,(0,n.jsx)(t.code,{children:`call()`}),` throws synchronously.`]}),`
`,(0,n.jsx)(t.h2,{id:`pitfalls`,children:`Pitfalls`}),`
`,(0,n.jsxs)(i,{children:[(0,n.jsxs)(r,{title:"Crash: `ɵcmp undefined`, from a component projected into a dialog",children:[(0,n.jsxs)(t.p,{children:[`You injected `,(0,n.jsx)(t.code,{children:`DialogComponent`}),` directly from a sub-component rendered inside the dialog — a custom footer
button, a custom header action. `,(0,n.jsx)(t.code,{children:`DialogComponent`}),` renders the very content that would be importing it, so
that is a circular dependency, not a plain DI mistake.`]}),(0,n.jsxs)(t.p,{children:[`Inject `,(0,n.jsx)(t.code,{children:`DIALOG_REF`}),` instead — see `,(0,n.jsx)(t.a,{href:`#close-the-parent-dialog-from-a-projected-sub-component--dialog_ref`,children:`Close the parent dialog from a projected sub-component`}),` above. It resolves to the same dialog without ever importing
`,(0,n.jsx)(t.code,{children:`DialogComponent`}),`'s type.`]})]}),(0,n.jsxs)(r,{title:`A dialog opened with show() has no backdrop and Escape does nothing`,children:[(0,n.jsxs)(t.p,{children:[`Expected, and it depends on which host you used. On a real `,(0,n.jsx)(t.code,{children:`<dialog>`}),` tag, `,(0,n.jsx)(t.code,{children:`show()`}),` opens `,(0,n.jsx)(t.strong,{children:`non-modally`}),` — no
backdrop, no native `,(0,n.jsx)(t.code,{children:`Escape`}),` handling, by browser design; only `,(0,n.jsx)(t.code,{children:`showModal()`}),`/`,(0,n.jsx)(t.code,{children:`openModal()`}),` get those. On a
`,(0,n.jsx)(t.code,{children:`[dialog]`}),` `,(0,n.jsx)(t.strong,{children:`attribute`}),` host, there is no such distinction: the component cannot tell `,(0,n.jsx)(t.code,{children:`show()`}),` from
`,(0,n.jsx)(t.code,{children:`showModal()`}),` there, so `,(0,n.jsx)(t.code,{children:`show()`}),` still gets the manual backdrop and the manual `,(0,n.jsx)(t.code,{children:`document:keydown.escape`}),`
listener.`]}),(0,n.jsxs)(t.p,{children:[`Use a real `,(0,n.jsx)(t.code,{children:`<dialog>`}),` tag when you want a genuinely backdrop-less, `,(0,n.jsx)(t.code,{children:`Escape`}),`-inert non-modal window; use
`,(0,n.jsx)(t.code,{children:`openModal()`}),` (which forces `,(0,n.jsx)(t.code,{children:`isModal`}),` unconditionally) when you want a `,(0,n.jsx)(t.code,{children:`[dialog]`}),` host to never close on a
backdrop click.`]})]}),(0,n.jsxs)(r,{title:`A field inside the dialog forgets what the user typed on reopen`,children:[(0,n.jsxs)(t.p,{children:[(0,n.jsx)(t.code,{children:`DialogComponent`}),`'s template wraps all projected content in `,(0,n.jsx)(t.code,{children:`@if (isOpen())`}),` — closing it fully `,(0,n.jsx)(t.strong,{children:`destroys`}),`
the projected tree rather than hiding it. Any local component state inside a declaratively-wired (non-callable)
dialog body resets on every reopen.`]}),(0,n.jsx)(t.p,{children:`For state that should survive a close/reopen cycle, lift it above the dialog (a parent component field, a
service) rather than holding it in a component that only exists while the dialog is open.`})]}),(0,n.jsxs)(r,{title:`The close button is announced in English in a translated application`,children:[(0,n.jsxs)(t.p,{children:[`The built-in close button is named by `,(0,n.jsx)(t.code,{children:`closeLabel`}),`, which defaults to the English `,(0,n.jsx)(t.code,{children:`"Close"`}),` — the library
translates nothing. Set it `,(0,n.jsxs)(t.strong,{children:[`once on the `,(0,n.jsx)(t.code,{children:`<dialog>`})]}),` and every `,(0,n.jsx)(t.code,{children:`DialogHeader`}),` inside inherits it, including the
default header a `,(0,n.jsx)(t.code,{children:`<dialog>`}),` renders when you project no `,(0,n.jsx)(t.code,{children:`DialogContent`}),`:
`,(0,n.jsx)(t.code,{children:`<dialog closeLabel="Fermer">`}),`. A `,(0,n.jsx)(t.code,{children:`DialogHeader`}),` that sets its own `,(0,n.jsx)(t.code,{children:`closeLabel`}),` keeps it.`]}),(0,n.jsxs)(t.p,{children:[`(A dialog with no `,(0,n.jsx)(t.code,{children:`DialogTitle`}),` has no accessible name whichever header it uses: project a titled
`,(0,n.jsx)(t.code,{children:`DialogContent`}),` rather than relying on the default one.)`]})]}),(0,n.jsxs)(r,{title:`I set an id on DialogDescription and aria-describedby is still missing`,children:[(0,n.jsxs)(t.p,{children:[`Only `,(0,n.jsx)(t.code,{children:`aria-labelledby`}),` is wired automatically, through the `,(0,n.jsx)(t.code,{children:`MODAL_LABEL`}),` token shared between `,(0,n.jsx)(t.code,{children:`DialogTitle`}),` and
`,(0,n.jsx)(t.code,{children:`DialogContent`}),`. There is no equivalent auto-wiring for `,(0,n.jsx)(t.code,{children:`DialogDescription`}),` into `,(0,n.jsx)(t.code,{children:`aria-describedby`}),`.`]}),(0,n.jsxs)(t.p,{children:[`Set an explicit `,(0,n.jsx)(t.code,{children:`id`}),` directly on `,(0,n.jsx)(t.code,{children:`<DialogDescription id="...">`}),` — it is a bare `,(0,n.jsx)(t.code,{children:`@Directive`}),`, so native
attributes pass through — and bind `,(0,n.jsx)(t.code,{children:`[attr.aria-describedby]`}),` on `,(0,n.jsx)(t.code,{children:`<DialogContent>`}),` yourself.`]})]}),(0,n.jsx)(r,{title:`DialogContent's children don't behave like projected content`,children:(0,n.jsxs)(t.p,{children:[(0,n.jsx)(t.code,{children:`DialogContent`}),`, like `,(0,n.jsx)(t.code,{children:`DialogBody`}),`, `,(0,n.jsx)(t.code,{children:`DialogFooter`}),`, `,(0,n.jsx)(t.code,{children:`DialogTitle`}),` and `,(0,n.jsx)(t.code,{children:`DialogDescription`}),`, is a bare
`,(0,n.jsx)(t.code,{children:`@Directive`}),`, not a `,(0,n.jsx)(t.code,{children:`@Component`}),` — it has no template of its own, so its children are the literal markup you
wrote between the tags, not content projected through an `,(0,n.jsx)(t.code,{children:`<ng-content>`}),`. Only `,(0,n.jsx)(t.code,{children:`DialogHeader`}),` is a real
`,(0,n.jsx)(t.code,{children:`@Component`}),`, with two `,(0,n.jsx)(t.code,{children:`<ng-content select>`}),` slots plus the built-in close button.`]})}),(0,n.jsxs)(r,{title:`Stacked callable dialogs all dim the page at once`,children:[(0,n.jsxs)(t.p,{children:[(0,n.jsx)(t.code,{children:`DialogService.syncStack()`}),` tags every instance except the bottom-most with an `,(0,n.jsx)(t.code,{children:`atomic-dialog--behind`}),` host
class, meant to leave exactly one visible backdrop for a whole stack — but `,(0,n.jsx)(t.code,{children:`@sinequa/galactik`}),` ships no CSS for
it. Nothing acts on that class unless your application defines the rule.`]}),(0,n.jsx)(n.Fragment,{children:(0,n.jsx)(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-light":`#24292e`,"--shiki-dark":`#e1e4e8`,"--shiki-light-bg":`#fff`,"--shiki-dark-bg":`#24292e`},tabIndex:`0`,title:`global stylesheet`,icon:`<svg viewBox="0 0 24 24"><path d="M 6,1 C 4.354992,1 3,2.354992 3,4 v 16 c 0,1.645008 1.354992,3 3,3 h 12 c 1.645008,0 3,-1.354992 3,-3 V 8 7 A 1.0001,1.0001 0 0 0 20.707031,6.2929687 l -5,-5 A 1.0001,1.0001 0 0 0 15,1 h -1 z m 0,2 h 7 v 3 c 0,1.645008 1.354992,3 3,3 h 3 v 11 c 0,0.564129 -0.435871,1 -1,1 H 6 C 5.4358712,21 5,20.564129 5,20 V 4 C 5,3.4358712 5.4358712,3 6,3 Z M 15,3.4140625 18.585937,7 H 16 C 15.435871,7 15,6.5641288 15,6 Z" fill="currentColor" /></svg>`,children:(0,n.jsxs)(t.code,{children:[(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:`.atomic-dialog--behind`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#22863A`,"--shiki-dark":`#85E89D`},children:` dialog`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:`::backdrop`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` {`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#005CC5`,"--shiki-dark":`#79B8FF`},children:`  background`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`: `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#005CC5`,"--shiki-dark":`#79B8FF`},children:`transparent`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`;`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#005CC5`,"--shiki-dark":`#79B8FF`},children:`  backdrop-filter`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`: `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#005CC5`,"--shiki-dark":`#79B8FF`},children:`none`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`;`})]}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`}`})})]})})}),(0,n.jsxs)(t.p,{children:[`Add the equivalent for the manual backdrop `,(0,n.jsx)(t.code,{children:`<div>`}),` too, if you stack `,(0,n.jsx)(t.code,{children:`[dialog]`}),` attribute hosts.`]})]}),(0,n.jsxs)(r,{title:`The popover closes as soon as the dialog opens`,children:[(0,n.jsxs)(t.p,{children:[(0,n.jsx)(t.code,{children:`showModal()`}),` closes every native `,(0,n.jsx)(t.code,{children:`popover="auto"`}),` that is not an `,(0,n.jsx)(t.strong,{children:`ancestor`}),` of the dialog. A callable dialog
is mounted in `,(0,n.jsx)(t.code,{children:`document.body`}),`, so it is never one: opening it from inside a popover hides that popover — and
destroys whatever it rendered, the caller and the dialog with it. The symptom is a dialog that flashes and
disappears, or never seems to open.`]}),(0,n.jsxs)(t.p,{children:[`Pass the popover as the call's `,(0,n.jsx)(t.code,{children:`container`}),` — see
`,(0,n.jsx)(t.a,{href:`#open-a-dialog-from-inside-a-native-popover--container`,children:`Open a dialog from inside a native popover`}),`. A
popover with `,(0,n.jsx)(t.code,{children:`popover="manual"`}),` is not affected, but then it no longer closes on outside click or `,(0,n.jsx)(t.code,{children:`Escape`}),`.`]})]}),(0,n.jsxs)(r,{title:"The code after `await Callable.call()` runs on a destroyed component",children:[(0,n.jsx)(t.p,{children:`A callable dialog outlives the component that opened it: if that component is destroyed while the dialog is
open, the promise stays pending, and whatever eventually ends the call resumes your code on a component that no
longer exists.`}),(0,n.jsxs)(t.p,{children:[`Pass the caller's `,(0,n.jsx)(t.code,{children:`DestroyRef`}),` in the call options. When it is destroyed, the call ends and the promise
resolves with `,(0,n.jsx)(t.code,{children:`undefined`}),` (the instance is torn down), so you can bail out:`]}),(0,n.jsx)(n.Fragment,{children:(0,n.jsx)(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-light":`#24292e`,"--shiki-dark":`#e1e4e8`,"--shiki-light-bg":`#fff`,"--shiki-dark-bg":`#24292e`},tabIndex:`0`,title:`saved-chats.component.ts`,icon:`<svg viewBox="0 0 24 24"><path d="M1.125 0C.502 0 0 .502 0 1.125v21.75C0 23.498.502 24 1.125 24h21.75c.623 0 1.125-.502 1.125-1.125V1.125C24 .502 23.498 0 22.875 0zm17.363 9.75c.612 0 1.154.037 1.627.111a6.38 6.38 0 0 1 1.306.34v2.458a3.95 3.95 0 0 0-.643-.361 5.093 5.093 0 0 0-.717-.26 5.453 5.453 0 0 0-1.426-.2c-.3 0-.573.028-.819.086a2.1 2.1 0 0 0-.623.242c-.17.104-.3.229-.393.374a.888.888 0 0 0-.14.49c0 .196.053.373.156.529.104.156.252.304.443.444s.423.276.696.41c.273.135.582.274.926.416.47.197.892.407 1.266.628.374.222.695.473.963.753.268.279.472.598.614.957.142.359.214.776.214 1.253 0 .657-.125 1.21-.373 1.656a3.033 3.033 0 0 1-1.012 1.085 4.38 4.38 0 0 1-1.487.596c-.566.12-1.163.18-1.79.18a9.916 9.916 0 0 1-1.84-.164 5.544 5.544 0 0 1-1.512-.493v-2.63a5.033 5.033 0 0 0 3.237 1.2c.333 0 .624-.03.872-.09.249-.06.456-.144.623-.25.166-.108.29-.234.373-.38a1.023 1.023 0 0 0-.074-1.089 2.12 2.12 0 0 0-.537-.5 5.597 5.597 0 0 0-.807-.444 27.72 27.72 0 0 0-1.007-.436c-.918-.383-1.602-.852-2.053-1.405-.45-.553-.676-1.222-.676-2.005 0-.614.123-1.141.369-1.582.246-.441.58-.804 1.004-1.089a4.494 4.494 0 0 1 1.47-.629 7.536 7.536 0 0 1 1.77-.201zm-15.113.188h9.563v2.166H9.506v9.646H6.789v-9.646H3.375z" fill="currentColor" /></svg>`,children:(0,n.jsxs)(t.code,{children:[(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`const`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#005CC5`,"--shiki-dark":`#79B8FF`},children:` destroyRef`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:` =`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:` inject`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`(DestroyRef);`})]}),`
`,(0,n.jsx)(t.span,{className:`line`}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`async `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:`rename`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`(): `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#005CC5`,"--shiki-dark":`#79B8FF`},children:`Promise`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`<void>`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` {`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`  const name `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`=`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:` await`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` RenameDialog.`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:`call`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`({ current: `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#005CC5`,"--shiki-dark":`#79B8FF`},children:`this`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`.`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:`name`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`() }, { destroyRef });`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:`  if`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` (`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#E36209`,"--shiki-dark":`#FFAB70`},children:`name`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` === `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#E36209`,"--shiki-dark":`#FFAB70`},children:`undefined`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`) return; `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6A737D`,"--shiki-dark":`#6A737D`},children:`// dismissed, or this component was destroyed`})]}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`  this.save(name);`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`}`})})]})})}),(0,n.jsxs)(t.p,{children:[`The registration is dropped as soon as the call ends normally. A result type that already uses `,(0,n.jsx)(t.code,{children:`undefined`}),`
for "dismissed" needs no extra handling.`]})]}),(0,n.jsx)(r,{title:`Two different Dialog components, same vocabulary`,children:(0,n.jsxs)(t.p,{children:[(0,n.jsx)(t.code,{children:`@sinequa/ui`}),`'s `,(0,n.jsx)(t.code,{children:`Dialog`}),` (the library `,(0,n.jsx)(t.code,{children:`@sinequa/galactik`}),` is replacing) is a `,(0,n.jsx)(t.strong,{children:`different implementation`}),` with
an overlapping vocabulary — the same `,(0,n.jsx)(t.code,{children:`createCallable`}),`/`,(0,n.jsx)(t.code,{children:`injectCallRef`}),`/`,(0,n.jsx)(t.code,{children:`DialogService`}),` concept, even the same
`,(0,n.jsx)(t.code,{children:`DialogEvent`}),`-shaped close events — but a distinct component tree (no separate `,(0,n.jsx)(t.code,{children:`DialogBody`}),`/`,(0,n.jsx)(t.code,{children:`DialogDescription`}),`
split) and a separate module. Check the import path before assuming two dialog-related symbols are the same
one; do not mix imports from `,(0,n.jsx)(t.code,{children:`@sinequa/ui`}),` and `,(0,n.jsx)(t.code,{children:`@sinequa/galactik`}),` in the same file.`]})})]}),`
`,(0,n.jsx)(t.h2,{id:`whats-next`,children:`What's next`}),`
`,(0,n.jsxs)(s,{children:[(0,n.jsx)(o,{title:`@sinequa/galactik overview`,href:`/galactik`,children:(0,n.jsx)(t.p,{children:`What this library is, what it deliberately does not do, and how it relates to atomic-angular.`})}),(0,n.jsx)(o,{title:`Getting started`,href:`/galactik/start`,children:(0,n.jsx)(t.p,{children:`Install the library and set up the tokens every component, Dialog included, renders from.`})})]})]})}function c(e={}){let{wrapper:t}=e.components||{};return t?(0,n.jsx)(t,{...e,children:(0,n.jsx)(s,{...e})}):s(e)}function l(e,t){throw Error(`Expected `+(t?`component`:`object`)+" `"+e+"` to be defined: you likely forgot to import, pass, or provide it.")}export{i as _markdown,c as default,r as frontmatter,a as structuredData,o as toc};