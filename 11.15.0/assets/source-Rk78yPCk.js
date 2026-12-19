import{r as e}from"./rolldown-runtime-XKyaHtl9.js";import{t}from"./jsx-runtime-LKYXHABd.js";var n=e(t()),r={title:`Tooltip`,description:`A short description shown next to any element on hover and keyboard focus, placed in the top layer — the galactik replacement of the @sinequa/ui tooltip directive.`,icon:`MessageSquareText`},i=`

\`TooltipDirective\` (\`[tooltip]\`) shows a short text, or a template, next to the element it sits on. It opens on
hover **and** on keyboard focus, closes on \`Escape\`, on blur and on scroll, and lets the pointer move onto the
tooltip without closing it.

<Callout title="Concept — a tooltip describes, it does not name">
  The host gets \`aria-describedby\` pointing at the tooltip **while it is open**. A screen reader reads the
  description after the element's own name, so an icon-only button still needs an \`aria-label\`: the tooltip is
  never its accessible name. Keep the text short — anything the user must read or interact with belongs in a
  [Popover](/galactik/overlay/popover) or a [Dialog](/galactik/overlay/dialog).
</Callout>

## Minimal example [#minimal-example]

<CodeSample id="tooltip-basic" title="A tooltip on a button">
  <Lang value="angular">
    \`\`\`ts title="sample.component.ts"
    import { Component } from "@angular/core";
    import { TooltipDirective } from "@sinequa/galactik";

    @Component({
      selector: "sample-component",
      imports: [TooltipDirective],
      template: \`
        <button type="button" aria-label="Delete" tooltip="Delete this item" tooltipPosition="top">Delete</button>
      \`,
    })
    export class SampleComponent {}
    \`\`\`
  </Lang>
</CodeSample>

## How it works [#how-it-works]

<Mermaid
  svg="<svg xmlns=&#x22;http://www.w3.org/2000/svg&#x22; viewBox=&#x22;0 0 841.9685 430&#x22; width=&#x22;841.9685&#x22; height=&#x22;430&#x22; style=&#x22;--bg:var(--color-fd-card);--fg:var(--color-fd-foreground);--line:var(--color-fd-muted-foreground);--accent:var(--color-fd-primary);--muted:var(--color-fd-muted-foreground);--surface:var(--color-fd-secondary);--border:color-mix(in oklab, var(--color-fd-muted-foreground) 70%, var(--color-fd-border))&#x22;>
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
<line class=&#x22;lifeline&#x22; data-actor=&#x22;U&#x22; x1=&#x22;70&#x22; y1=&#x22;70&#x22; x2=&#x22;70&#x22; y2=&#x22;400&#x22; stroke=&#x22;var(--_line)&#x22; stroke-width=&#x22;0.75&#x22; stroke-dasharray=&#x22;6 4&#x22; />
<line class=&#x22;lifeline&#x22; data-actor=&#x22;H&#x22; x1=&#x22;210.69400000000002&#x22; y1=&#x22;70&#x22; x2=&#x22;210.69400000000002&#x22; y2=&#x22;400&#x22; stroke=&#x22;var(--_line)&#x22; stroke-width=&#x22;0.75&#x22; stroke-dasharray=&#x22;6 4&#x22; />
<line class=&#x22;lifeline&#x22; data-actor=&#x22;D&#x22; x1=&#x22;375.04600000000005&#x22; y1=&#x22;70&#x22; x2=&#x22;375.04600000000005&#x22; y2=&#x22;400&#x22; stroke=&#x22;var(--_line)&#x22; stroke-width=&#x22;0.75&#x22; stroke-dasharray=&#x22;6 4&#x22; />
<line class=&#x22;lifeline&#x22; data-actor=&#x22;P&#x22; x1=&#x22;530.8765000000001&#x22; y1=&#x22;70&#x22; x2=&#x22;530.8765000000001&#x22; y2=&#x22;400&#x22; stroke=&#x22;var(--_line)&#x22; stroke-width=&#x22;0.75&#x22; stroke-dasharray=&#x22;6 4&#x22; />
<g class=&#x22;message&#x22; data-from=&#x22;U&#x22; data-to=&#x22;H&#x22; data-label=&#x22;mouseenter or keyboard focus&#x22; data-line-style=&#x22;solid&#x22; data-arrow-head=&#x22;filled&#x22; data-self=&#x22;false&#x22;>
  <line x1=&#x22;70&#x22; y1=&#x22;90&#x22; x2=&#x22;210.69400000000002&#x22; y2=&#x22;90&#x22; stroke=&#x22;var(--_line)&#x22; stroke-width=&#x22;1&#x22; marker-end=&#x22;url(#seq-arrow)&#x22; />
  <text x=&#x22;140.347&#x22; y=&#x22;80&#x22; font-size=&#x22;11&#x22; text-anchor=&#x22;middle&#x22; font-weight=&#x22;400&#x22; fill=&#x22;var(--_text-muted)&#x22; dy=&#x22;3.8499999999999996&#x22;>mouseenter or keyboard focus</text>
</g>
<g class=&#x22;message&#x22; data-from=&#x22;H&#x22; data-to=&#x22;D&#x22; data-label=&#x22;event, after showDelay&#x22; data-line-style=&#x22;solid&#x22; data-arrow-head=&#x22;filled&#x22; data-self=&#x22;false&#x22;>
  <line x1=&#x22;210.69400000000002&#x22; y1=&#x22;130&#x22; x2=&#x22;375.04600000000005&#x22; y2=&#x22;130&#x22; stroke=&#x22;var(--_line)&#x22; stroke-width=&#x22;1&#x22; marker-end=&#x22;url(#seq-arrow)&#x22; />
  <text x=&#x22;292.87&#x22; y=&#x22;120&#x22; font-size=&#x22;11&#x22; text-anchor=&#x22;middle&#x22; font-weight=&#x22;400&#x22; fill=&#x22;var(--_text-muted)&#x22; dy=&#x22;3.8499999999999996&#x22;>event, after showDelay</text>
</g>
<g class=&#x22;message&#x22; data-from=&#x22;D&#x22; data-to=&#x22;P&#x22; data-label=&#x22;createComponent, appended to body&#x22; data-line-style=&#x22;solid&#x22; data-arrow-head=&#x22;filled&#x22; data-self=&#x22;false&#x22;>
  <line x1=&#x22;375.04600000000005&#x22; y1=&#x22;170&#x22; x2=&#x22;530.8765000000001&#x22; y2=&#x22;170&#x22; stroke=&#x22;var(--_line)&#x22; stroke-width=&#x22;1&#x22; marker-end=&#x22;url(#seq-arrow)&#x22; />
  <text x=&#x22;452.96125000000006&#x22; y=&#x22;160&#x22; font-size=&#x22;11&#x22; text-anchor=&#x22;middle&#x22; font-weight=&#x22;400&#x22; fill=&#x22;var(--_text-muted)&#x22; dy=&#x22;3.8499999999999996&#x22;>createComponent, appended to body</text>
</g>
<g class=&#x22;message&#x22; data-from=&#x22;P&#x22; data-to=&#x22;P&#x22; data-label=&#x22;injectFloatingPanel, top layer, autoUpdate, flip, shift&#x22; data-line-style=&#x22;solid&#x22; data-arrow-head=&#x22;filled&#x22; data-self=&#x22;true&#x22;>
  <polyline points=&#x22;530.8765000000001,210 560.8765000000001,210 560.8765000000001,230 530.8765000000001,230&#x22; fill=&#x22;none&#x22; stroke=&#x22;var(--_line)&#x22; stroke-width=&#x22;1&#x22; marker-end=&#x22;url(#seq-arrow)&#x22; />
  <text x=&#x22;568.8765000000001&#x22; y=&#x22;220&#x22; font-size=&#x22;11&#x22; text-anchor=&#x22;start&#x22; font-weight=&#x22;400&#x22; fill=&#x22;var(--_text-muted)&#x22; dy=&#x22;3.8499999999999996&#x22;>injectFloatingPanel, top layer, autoUpdate, flip, shift</text>
</g>
<g class=&#x22;message&#x22; data-from=&#x22;D&#x22; data-to=&#x22;H&#x22; data-label=&#x22;aria-describedby gets the panel id&#x22; data-line-style=&#x22;solid&#x22; data-arrow-head=&#x22;filled&#x22; data-self=&#x22;false&#x22;>
  <line x1=&#x22;375.04600000000005&#x22; y1=&#x22;280&#x22; x2=&#x22;210.69400000000002&#x22; y2=&#x22;280&#x22; stroke=&#x22;var(--_line)&#x22; stroke-width=&#x22;1&#x22; marker-end=&#x22;url(#seq-arrow)&#x22; />
  <text x=&#x22;292.87&#x22; y=&#x22;270&#x22; font-size=&#x22;11&#x22; text-anchor=&#x22;middle&#x22; font-weight=&#x22;400&#x22; fill=&#x22;var(--_text-muted)&#x22; dy=&#x22;3.8499999999999996&#x22;>aria-describedby gets the panel id</text>
</g>
<g class=&#x22;message&#x22; data-from=&#x22;U&#x22; data-to=&#x22;D&#x22; data-label=&#x22;Escape, blur, scroll, a click elsewhere, press, or the pointer leaves&#x22; data-line-style=&#x22;solid&#x22; data-arrow-head=&#x22;filled&#x22; data-self=&#x22;false&#x22;>
  <line x1=&#x22;70&#x22; y1=&#x22;320&#x22; x2=&#x22;375.04600000000005&#x22; y2=&#x22;320&#x22; stroke=&#x22;var(--_line)&#x22; stroke-width=&#x22;1&#x22; marker-end=&#x22;url(#seq-arrow)&#x22; />
  <text x=&#x22;222.52300000000002&#x22; y=&#x22;310&#x22; font-size=&#x22;11&#x22; text-anchor=&#x22;middle&#x22; font-weight=&#x22;400&#x22; fill=&#x22;var(--_text-muted)&#x22; dy=&#x22;3.8499999999999996&#x22;>Escape, blur, scroll, a click elsewhere, press, or the pointer leaves</text>
</g>
<g class=&#x22;message&#x22; data-from=&#x22;D&#x22; data-to=&#x22;P&#x22; data-label=&#x22;destroy, listeners and aria-describedby removed&#x22; data-line-style=&#x22;solid&#x22; data-arrow-head=&#x22;filled&#x22; data-self=&#x22;false&#x22;>
  <line x1=&#x22;375.04600000000005&#x22; y1=&#x22;360&#x22; x2=&#x22;530.8765000000001&#x22; y2=&#x22;360&#x22; stroke=&#x22;var(--_line)&#x22; stroke-width=&#x22;1&#x22; marker-end=&#x22;url(#seq-arrow)&#x22; />
  <text x=&#x22;452.96125000000006&#x22; y=&#x22;350&#x22; font-size=&#x22;11&#x22; text-anchor=&#x22;middle&#x22; font-weight=&#x22;400&#x22; fill=&#x22;var(--_text-muted)&#x22; dy=&#x22;3.8499999999999996&#x22;>destroy, listeners and aria-describedby removed</text>
</g>
<g class=&#x22;actor&#x22; data-id=&#x22;U&#x22; data-label=&#x22;User&#x22; data-type=&#x22;participant&#x22;>
  <rect x=&#x22;30&#x22; y=&#x22;30&#x22; width=&#x22;80&#x22; height=&#x22;40&#x22; rx=&#x22;4&#x22; ry=&#x22;4&#x22; fill=&#x22;var(--_node-fill)&#x22; stroke=&#x22;var(--_node-stroke)&#x22; stroke-width=&#x22;1&#x22; />
  <text x=&#x22;70&#x22; y=&#x22;50&#x22; font-size=&#x22;13&#x22; text-anchor=&#x22;middle&#x22; font-weight=&#x22;500&#x22; fill=&#x22;var(--_text)&#x22; dy=&#x22;4.55&#x22;>User</text>
</g>
<g class=&#x22;actor&#x22; data-id=&#x22;H&#x22; data-label=&#x22;Host with tooltip&#x22; data-type=&#x22;participant&#x22;>
  <rect x=&#x22;150&#x22; y=&#x22;30&#x22; width=&#x22;121.38800000000002&#x22; height=&#x22;40&#x22; rx=&#x22;4&#x22; ry=&#x22;4&#x22; fill=&#x22;var(--_node-fill)&#x22; stroke=&#x22;var(--_node-stroke)&#x22; stroke-width=&#x22;1&#x22; />
  <text x=&#x22;210.69400000000002&#x22; y=&#x22;50&#x22; font-size=&#x22;13&#x22; text-anchor=&#x22;middle&#x22; font-weight=&#x22;500&#x22; fill=&#x22;var(--_text)&#x22; dy=&#x22;4.55&#x22;>Host with tooltip</text>
</g>
<g class=&#x22;actor&#x22; data-id=&#x22;D&#x22; data-label=&#x22;TooltipDirective&#x22; data-type=&#x22;participant&#x22;>
  <rect x=&#x22;311.38800000000003&#x22; y=&#x22;30&#x22; width=&#x22;127.316&#x22; height=&#x22;40&#x22; rx=&#x22;4&#x22; ry=&#x22;4&#x22; fill=&#x22;var(--_node-fill)&#x22; stroke=&#x22;var(--_node-stroke)&#x22; stroke-width=&#x22;1&#x22; />
  <text x=&#x22;375.04600000000005&#x22; y=&#x22;50&#x22; font-size=&#x22;13&#x22; text-anchor=&#x22;middle&#x22; font-weight=&#x22;500&#x22; fill=&#x22;var(--_text)&#x22; dy=&#x22;4.55&#x22;>TooltipDirective</text>
</g>
<g class=&#x22;actor&#x22; data-id=&#x22;P&#x22; data-label=&#x22;tooltip-panel&#x22; data-type=&#x22;participant&#x22;>
  <rect x=&#x22;478.70400000000006&#x22; y=&#x22;30&#x22; width=&#x22;104.345&#x22; height=&#x22;40&#x22; rx=&#x22;4&#x22; ry=&#x22;4&#x22; fill=&#x22;var(--_node-fill)&#x22; stroke=&#x22;var(--_node-stroke)&#x22; stroke-width=&#x22;1&#x22; />
  <text x=&#x22;530.8765000000001&#x22; y=&#x22;50&#x22; font-size=&#x22;13&#x22; text-anchor=&#x22;middle&#x22; font-weight=&#x22;500&#x22; fill=&#x22;var(--_text)&#x22; dy=&#x22;4.55&#x22;>tooltip-panel</text>
</g>
</svg>"
  chart="sequenceDiagram
    participant U as User
    participant H as Host with tooltip
    participant D as TooltipDirective
    participant P as tooltip-panel
    U->>H: mouseenter or keyboard focus
    H->>D: event, after showDelay
    D->>P: createComponent, appended to body
    P->>P: injectFloatingPanel, top layer, autoUpdate, flip, shift
    D->>H: aria-describedby gets the panel id
    U->>D: Escape, blur, scroll, a click elsewhere, press, or the pointer leaves
    D->>P: destroy, listeners and aria-describedby removed"
/>

The panel is a \`role="tooltip"\` element created on demand — inside the closest \`<dialog>\` or \`[popover]\` when the host is in one (a modal dialog makes everything outside it \`inert\`, and a popover closes on a click outside of it: left on \`body\`, the tooltip could no longer be hovered or clicked), in \`body\` otherwise — and positioned by
[\`injectFloatingPanel\`](/galactik/overlay/floating-panel) as a manual popover: it renders in the top layer, above a \`<dialog>\`
and outside the clipping of any ancestor, with no \`z-index\`. Nothing listens on the document while the tooltip is
closed — the \`Escape\`, \`scroll\` and \`click\` listeners are added when it opens and removed when it closes.

A press on the host (\`pointerdown\`, \`click\`) closes the tooltip, and the focus that a press gives a button does
not open it again: only a keyboard focus does.

A tap does not open it: a browser follows a tap with the pretend mouse events of a mouse (a \`mouseenter\` among them), and the
tooltip ignores the one that comes after a touch \`pointerdown\`. A mouse, and a pen, which does hover, open it as usual.

A click or a tap anywhere outside the tooltip and its host closes it too. It is what makes a tooltip usable on a touch
screen, where nothing hovers and no keyboard focus ever comes: give the information a button that opens it
with \`show()\` (\`#tip="tooltip"\`, then \`(click)="tip.isOpen() ? tip.hide() : tip.show()"\`), and the next tap
elsewhere closes it. The listener is armed one task after the tooltip opens, so the click of that button never
closes what it has just opened, and a second tap on it closes the tooltip without reopening it.

## Recipes [#recipes]

### A template as the content [#a-template-as-the-content]

Pass a \`TemplateRef\`, or declare an \`<ng-template tooltip-content>\` inside the host.

<CodeSample id="tooltip-template" title="A tooltip with a template">
  <Lang value="angular">
    \`\`\`ts title="sample.component.ts"
    import { Component } from "@angular/core";
    import { KbdComponent, TooltipContentDirective, TooltipDirective } from "@sinequa/galactik";

    @Component({
      selector: "sample-component",
      imports: [KbdComponent, TooltipContentDirective, TooltipDirective],
      template: \`
        <button type="button" [tooltip]="help">Search</button>
        <ng-template #help>Press <kbd>Ctrl</kbd> + <kbd>K</kbd></ng-template>

        <button type="button" tooltip>
          Filters
          <ng-template tooltip-content><em>Narrow the results</em></ng-template>
        </button>
      \`,
    })
    export class SampleComponent {}
    \`\`\`
  </Lang>
</CodeSample>

### Delays, lifetime, and which event opens it [#delays-lifetime-and-which-event-opens-it]

<CodeSample id="tooltip-timing" title="Delays and events">
  <Lang value="angular">
    \`\`\`ts title="sample.component.ts"
    import { Component } from "@angular/core";
    import { TooltipDirective } from "@sinequa/galactik";

    @Component({
      selector: "sample-component",
      imports: [TooltipDirective],
      template: \`
        <button type="button" tooltip="Opens after 800 ms" [showDelay]="800">Slow</button>
        <button type="button" tooltip="Gone after 2 s" [life]="2000">Short-lived</button>
        <button type="button" tooltip="Closes the moment you leave" [autoHide]="false">Strict</button>
        <button type="button" tooltip="Keyboard focus only" tooltipEvent="focus">Focus</button>
      \`,
    })
    export class SampleComponent {}
    \`\`\`
  </Lang>
</CodeSample>

### Everything in one object [#everything-in-one-object]

\`[tooltipOptions]\` takes the same settings as the inputs. An input set on its own wins over the object.

<CodeSample id="tooltip-options" title="tooltipOptions">
  <Lang value="angular">
    \`\`\`ts title="sample.component.ts"
    import { Component } from "@angular/core";
    import { TooltipDirective, type TooltipOptions } from "@sinequa/galactik";

    @Component({
      selector: "sample-component",
      imports: [TooltipDirective],
      template: \`<button type="button" tooltip [tooltipOptions]="options">Save</button>\`,
    })
    export class SampleComponent {
      protected readonly options: TooltipOptions = {
        tooltipLabel: "Saves the document",
        tooltipPosition: "right",
        showDelay: 300,
      };
    }
    \`\`\`
  </Lang>
</CodeSample>

### Driving it from code [#driving-it-from-code]

\`exportAs="tooltip"\` gives the instance: \`show()\`, \`hide()\` and the \`isOpen\` signal.

<CodeSample id="tooltip-programmatic" title="Show and hide from code">
  <Lang value="angular">
    \`\`\`ts title="sample.component.ts"
    import { Component } from "@angular/core";
    import { TooltipDirective } from "@sinequa/galactik";

    @Component({
      selector: "sample-component",
      imports: [TooltipDirective],
      template: \`
        <button type="button" tooltip="Copied" #copied="tooltip" (click)="copied.show()">Copy</button>
      \`,
    })
    export class SampleComponent {}
    \`\`\`
  </Lang>
</CodeSample>

### Only when the text is cut off [#only-when-the-text-is-cut-off]

A truncated label (\`truncate\`, \`line-clamp-2\`) hides part of its text, and a tooltip is the natural way to give it back —
but a tooltip on a label that fits only repeats it. \`TruncatedDirective\` (\`[truncated]\`) measures the element and
exposes \`isTruncated()\` through \`exportAs="truncated"\`: bind its negation to \`tooltipDisabled\`.

<CodeSample id="tooltip-truncated" title="A tooltip that appears only on a cut-off text">
  <Lang value="angular">
    \`\`\`ts title="sample.component.ts"
    import { Component } from "@angular/core";
    import { TooltipDirective, TruncatedDirective } from "@sinequa/galactik";

    @Component({
      selector: "sample-component",
      imports: [TooltipDirective, TruncatedDirective],
      template: \`
        <p class="w-48">
          <span class="block truncate" truncated #cut="truncated" [tooltip]="label" [tooltipDisabled]="!cut.isTruncated()">{{ label }}</span>
        </p>
      \`,
    })
    export class SampleComponent {
      protected readonly label = "Consolidated financial statements of the european subsidiaries";
    }
    \`\`\`
  </Lang>
</CodeSample>

The measure is taken when the element is rendered and again whenever its size changes. When the element that is cut
sits inside the host (the label of a \`<ListItemText>\`, whose host is never clamped itself), give its CSS selector as
the value: \`truncated=".list-item-text"\`.

The text counts as cut when its content is larger than its box: \`scrollHeight > clientHeight + 1\` for a \`line-clamp-*\`
that hides lines, or \`scrollWidth > clientWidth + 1\` for a \`truncate\` that hides the end of a line (the \`+ 1\`
absorbs sub-pixel rounding). Nothing is measured on the server, where \`isTruncated()\` stays \`false\`, and a text that
changes without the box changing size is measured again at the next resize only.

### Only when the placeholder is cut off [#only-when-the-placeholder-is-cut-off]

\`TruncatedDirective\` cannot measure a placeholder: it is not content of the field, so the \`scrollWidth\` of an \`<input>\`
says nothing about it. \`PlaceholderClippedDirective\` (\`input[placeholderClipped]\`) measures the text with the font of the
field and compares it with the room the field leaves it. \`isClipped()\` is exposed through \`exportAs="placeholderClipped"\`.

<CodeSample id="tooltip-placeholder-clipped" title="A tooltip that gives back a cut-off placeholder">
  <Lang value="angular">
    \`\`\`ts title="sample.component.ts"
    import { Component, signal } from "@angular/core";
    import { PlaceholderClippedDirective, TooltipDirective } from "@sinequa/galactik";

    @Component({
      selector: "sample-component",
      imports: [TooltipDirective, PlaceholderClippedDirective],
      template: \`
        <input
          class="w-48"
          placeholderClipped
          #clip="placeholderClipped"
          [placeholder]="hint"
          [tooltip]="hint"
          [tooltipDisabled]="!clip.isClipped() || !!text()"
          (input)="text.set($any($event.target).value)" />
      \`,
    })
    export class SampleComponent {
      protected readonly hint = "Search by keyword, by author or by document type";
      protected readonly text = signal("");
    }
    \`\`\`
  </Lang>
</CodeSample>

The placeholder disappears as soon as the field holds a value, whatever \`isClipped()\` says: add \`!!text()\` to the
condition, as above. The measure is taken when the field is rendered, then again whenever its size or its
\`placeholder\` changes and once the fonts are loaded. It uses the canvas text metrics, with the letter spacing and the
\`uppercase\` text transform of the field, against its width minus its horizontal padding (1 px of slack). Nothing is
measured on the server, where \`isClipped()\` stays \`false\`. The placeholder is not always the accessible name of the
field: give it its own (\`aria-label\`), the tooltip being a pointer help.

## Options [#options]

<TypeTable
  type="{
  tooltip: { type: &#x22;string | TemplateRef<unknown> | null | undefined&#x22;, description: &#x22;The content. Empty or blank shows nothing.&#x22; },
  tooltipPosition: { type: &#x22;Placement&#x22;, default: '&#x22;bottom&#x22;', description: &#x22;Where it goes. top, bottom, left, right, or any Floating UI placement (top-start…).&#x22; },
  tooltipEvent: { type: '&#x22;hover&#x22; | &#x22;focus&#x22; | &#x22;both&#x22;', default: '&#x22;both&#x22;', description: &#x22;What opens it.&#x22; },
  showDelay: { type: &#x22;number&#x22;, default: &#x22;0&#x22;, description: &#x22;Milliseconds before it opens.&#x22; },
  hideDelay: { type: &#x22;number&#x22;, default: &#x22;0&#x22;, description: &#x22;Milliseconds before it closes once the pointer left. With autoHide, never below a short grace of 100 ms.&#x22; },
  life: { type: &#x22;number&#x22;, default: &#x22;0&#x22;, description: &#x22;Closes it after that many milliseconds, even if the host is still hovered. 0 = no limit.&#x22; },
  tooltipArrow: { type: &#x22;boolean&#x22;, default: &#x22;true&#x22;, description: &#x22;A small arrow pointing at the host, on the side that touches it (follows the flip). false removes it.&#x22; },
  tooltipOffset: { type: &#x22;number&#x22;, default: &#x22;8&#x22;, description: &#x22;Distance to the host, in pixels.&#x22; },
  autoHide: { type: &#x22;boolean&#x22;, default: &#x22;true&#x22;, description: &#x22;Stays open while the pointer is over the tooltip (WCAG 1.4.13). Off, it ignores the pointer.&#x22; },
  hideOnEscape: { type: &#x22;boolean&#x22;, default: &#x22;true&#x22;, description: &#x22;Closes on Escape, and keeps that Escape from also closing a dialog around it.&#x22; },
  escape: { type: &#x22;boolean&#x22;, default: &#x22;true&#x22;, description: &#x22;The content is text. false renders it as HTML, sanitized by Angular.&#x22; },
  tooltipDisabled: { type: &#x22;boolean&#x22;, default: &#x22;false&#x22;, description: &#x22;Turns it off. PrimeNG calls this disabled, which is the native attribute of a button.&#x22; },
  tooltipStyleClass: { type: &#x22;string&#x22;, description: &#x22;Classes merged last into the tooltip's own.&#x22; },
  tooltipOptions: { type: &#x22;TooltipOptions&#x22;, description: &#x22;All of the above in one object (tooltipLabel for the text, id for the element id).&#x22; },
}"
/>

The tooltip's width is capped by the \`--tooltip-max-w\` custom property (default \`20rem\`); set it on the host
or on an ancestor.

\`TruncatedDirective\` (\`[truncated]\`, \`exportAs="truncated"\`):

<TypeTable
  type="{
  truncated: { type: &#x22;string&#x22;, default: '&#x22;&#x22;', description: &#x22;CSS selector, relative to the host, of the element that is cut. Empty: the host itself.&#x22; },
  isTruncated: { type: &#x22;Signal<boolean>&#x22;, description: &#x22;Whether the text is cut off, vertically or horizontally, ignoring one pixel of rounding. Read it through the template reference.&#x22; },
}"
/>

\`PlaceholderClippedDirective\` (\`input[placeholderClipped]\`, \`exportAs="placeholderClipped"\`):

<TypeTable
  type="{
  isClipped: { type: &#x22;Signal<boolean>&#x22;, description: &#x22;Whether the placeholder is wider than the room of the field. false without a placeholder. Read it through the template reference.&#x22; },
}"
/>

## Migration from @sinequa/ui [#migration-from-sinequaui]

The selector is the same, so a consumer moves with an import change — and cannot use both directives in one
template. What changed, and why:

| \`@sinequa/ui\`                                | \`@sinequa/galactik\`                                                                     |
| -------------------------------------------- | --------------------------------------------------------------------------------------- |
| Hover only                                   | Hover **and** keyboard focus (\`tooltipEvent\`), \`Escape\` closes it                       |
| No ARIA                                      | \`role="tooltip"\` and \`aria-describedby\` while open                                      |
| \`tooltip-position\`                           | \`tooltipPosition\` (the old name still works)                                            |
| \`tooltip-delay\` (delay before hiding)        | \`hideDelay\` (the old name still works)                                                  |
| \`tooltip-offset\`                             | \`tooltipOffset\` (the old name still works)                                              |
| \`tooltip-duration\`, default 3000             | \`life\`, default 0 — **a tooltip no longer closes by itself** (the old name still works) |
| No arrow                                     | An arrow by default (\`[tooltipArrow]="false"\` removes it)                               |
| \`[strategy]\`                                 | Removed: always \`fixed\`, in the top layer                                               |
| \`.tooltip\` class styled by the application   | Styled by the library, from galactik tokens                                             |
| Appended to the closest \`<dialog>\` or \`body\` | Always in the top layer, above dialogs                                                  |
| \`document\` scroll listener never removed     | Listeners live only while the tooltip is open                                           |

## Pitfalls [#pitfalls]

<Accordions>
  <Accordion title="A tooltip does not appear on a disabled button">
    A disabled \`<button>\` receives no pointer events in most browsers, so nothing opens the tooltip. Put the
    directive on a wrapper element, or use \`aria-disabled="true"\` instead of \`disabled\`.
  </Accordion>

  <Accordion title="Pressing Escape closed the tooltip but I expected it to close my dialog too">
    By design: the first \`Escape\` dismisses the tooltip and is \`preventDefault\`-ed, so the native \`cancel\` of the
    \`<dialog>\` does not fire; a second \`Escape\` closes the dialog. Set \`[hideOnEscape]="false"\` to opt out.
  </Accordion>

  <Accordion title="The tooltip disappears before the pointer reaches it">
    With \`autoHide\` off the tooltip closes the moment the pointer leaves the host, so it cannot be hovered.
    Leave \`autoHide\` on (the default): a 100 ms grace lets the pointer cross the gap.
  </Accordion>

  <Accordion title="Tooltip text is read twice, or not at all">
    The tooltip is a *description*. If the element has no accessible name, add an \`aria-label\` (an icon-only
    button), and do not repeat the same text in both: a screen reader reads the name, then the description.
  </Accordion>

  <Accordion title="A tooltip on a cut-off text never opens from the keyboard">
    A tooltip opens on the focus of its host. A label inside a list row or a card is not focusable — the row is — so
    the keyboard never reaches the tooltip, and a sighted keyboard user would never read the cut part. Do not move the
    tooltip to the focusable row either: its \`aria-describedby\` would make a screen reader read the label twice. Lift
    the cut while the row has the focus instead, for instance \`in-focus-visible:line-clamp-none\` (and
    \`in-focus-visible:whitespace-normal\` on a one-line \`truncate\`). The full text is always in the DOM: a screen
    reader reads it whole whether or not it is cut on screen.
  </Accordion>

  <Accordion title="Not supported on this browser">
    The tooltip uses the native Popover API, like [Popover](/galactik/overlay/popover): Chrome 114+, Edge 114+, Safari 17+,
    Firefox 125+. Without it the tooltip is still positioned, but without the top layer.
  </Accordion>
</Accordions>

## What's next [#whats-next]

<Cards>
  <Card title="Floating panel" href="/galactik/overlay/floating-panel">
    The positioning helper the tooltip is placed with.
  </Card>

  <Card title="Popover" href="/galactik/overlay/popover">
    For floating content the user must read or interact with.
  </Card>
</Cards>
`,a={contents:[{heading:void 0,content:"`TooltipDirective` (`[tooltip]`) shows a short text, or a template, next to the element it sits on. It opens on\nhover **and** on keyboard focus, closes on `Escape`, on blur and on scroll, and lets the pointer move onto the\ntooltip without closing it."},{heading:void 0,content:"The host gets `aria-describedby` pointing at the tooltip **while it is open**. A screen reader reads the\ndescription after the element's own name, so an icon-only button still needs an `aria-label`: the tooltip is\nnever its accessible name. Keep the text short — anything the user must read or interact with belongs in a\nPopover or a Dialog."},{heading:`how-it-works`,content:'The panel is a `role="tooltip"` element created on demand — inside the closest `<dialog>` or `[popover]` when the host is in one (a modal dialog makes everything outside it `inert`, and a popover closes on a click outside of it: left on `body`, the tooltip could no longer be hovered or clicked), in `body` otherwise — and positioned by\n`injectFloatingPanel` as a manual popover: it renders in the top layer, above a `<dialog>`\nand outside the clipping of any ancestor, with no `z-index`. Nothing listens on the document while the tooltip is\nclosed — the `Escape`, `scroll` and `click` listeners are added when it opens and removed when it closes.'},{heading:`how-it-works`,content:"A press on the host (`pointerdown`, `click`) closes the tooltip, and the focus that a press gives a button does\nnot open it again: only a keyboard focus does."},{heading:`how-it-works`,content:"A tap does not open it: a browser follows a tap with the pretend mouse events of a mouse (a `mouseenter` among them), and the\ntooltip ignores the one that comes after a touch `pointerdown`. A mouse, and a pen, which does hover, open it as usual."},{heading:`how-it-works`,content:'A click or a tap anywhere outside the tooltip and its host closes it too. It is what makes a tooltip usable on a touch\nscreen, where nothing hovers and no keyboard focus ever comes: give the information a button that opens it\nwith `show()` (`#tip="tooltip"`, then `(click)="tip.isOpen() ? tip.hide() : tip.show()"`), and the next tap\nelsewhere closes it. The listener is armed one task after the tooltip opens, so the click of that button never\ncloses what it has just opened, and a second tap on it closes the tooltip without reopening it.'},{heading:`a-template-as-the-content`,content:"Pass a `TemplateRef`, or declare an `<ng-template tooltip-content>` inside the host."},{heading:`everything-in-one-object`,content:"`[tooltipOptions]` takes the same settings as the inputs. An input set on its own wins over the object."},{heading:`driving-it-from-code`,content:'`exportAs="tooltip"` gives the instance: `show()`, `hide()` and the `isOpen` signal.'},{heading:`only-when-the-text-is-cut-off`,content:'A truncated label (`truncate`, `line-clamp-2`) hides part of its text, and a tooltip is the natural way to give it back —\nbut a tooltip on a label that fits only repeats it. `TruncatedDirective` (`[truncated]`) measures the element and\nexposes `isTruncated()` through `exportAs="truncated"`: bind its negation to `tooltipDisabled`.'},{heading:`only-when-the-text-is-cut-off`,content:'The measure is taken when the element is rendered and again whenever its size changes. When the element that is cut\nsits inside the host (the label of a `<ListItemText>`, whose host is never clamped itself), give its CSS selector as\nthe value: `truncated=".list-item-text"`.'},{heading:`only-when-the-text-is-cut-off`,content:"The text counts as cut when its content is larger than its box: `scrollHeight > clientHeight + 1` for a `line-clamp-*`\nthat hides lines, or `scrollWidth > clientWidth + 1` for a `truncate` that hides the end of a line (the `+ 1`\nabsorbs sub-pixel rounding). Nothing is measured on the server, where `isTruncated()` stays `false`, and a text that\nchanges without the box changing size is measured again at the next resize only."},{heading:`only-when-the-placeholder-is-cut-off`,content:'`TruncatedDirective` cannot measure a placeholder: it is not content of the field, so the `scrollWidth` of an `<input>`\nsays nothing about it. `PlaceholderClippedDirective` (`input[placeholderClipped]`) measures the text with the font of the\nfield and compares it with the room the field leaves it. `isClipped()` is exposed through `exportAs="placeholderClipped"`.'},{heading:`only-when-the-placeholder-is-cut-off`,content:"The placeholder disappears as soon as the field holds a value, whatever `isClipped()` says: add `!!text()` to the\ncondition, as above. The measure is taken when the field is rendered, then again whenever its size or its\n`placeholder` changes and once the fonts are loaded. It uses the canvas text metrics, with the letter spacing and the\n`uppercase` text transform of the field, against its width minus its horizontal padding (1 px of slack). Nothing is\nmeasured on the server, where `isClipped()` stays `false`. The placeholder is not always the accessible name of the\nfield: give it its own (`aria-label`), the tooltip being a pointer help."},{heading:`options`,content:`<TypeTable
  type="{
  tooltip: { type: &#x22;string | TemplateRef<unknown> | null | undefined&#x22;, description: &#x22;The content. Empty or blank shows nothing.&#x22; },
  tooltipPosition: { type: &#x22;Placement&#x22;, default: '&#x22;bottom&#x22;', description: &#x22;Where it goes. top, bottom, left, right, or any Floating UI placement (top-start…).&#x22; },
  tooltipEvent: { type: '&#x22;hover&#x22; | &#x22;focus&#x22; | &#x22;both&#x22;', default: '&#x22;both&#x22;', description: &#x22;What opens it.&#x22; },
  showDelay: { type: &#x22;number&#x22;, default: &#x22;0&#x22;, description: &#x22;Milliseconds before it opens.&#x22; },
  hideDelay: { type: &#x22;number&#x22;, default: &#x22;0&#x22;, description: &#x22;Milliseconds before it closes once the pointer left. With autoHide, never below a short grace of 100 ms.&#x22; },
  life: { type: &#x22;number&#x22;, default: &#x22;0&#x22;, description: &#x22;Closes it after that many milliseconds, even if the host is still hovered. 0 = no limit.&#x22; },
  tooltipArrow: { type: &#x22;boolean&#x22;, default: &#x22;true&#x22;, description: &#x22;A small arrow pointing at the host, on the side that touches it (follows the flip). false removes it.&#x22; },
  tooltipOffset: { type: &#x22;number&#x22;, default: &#x22;8&#x22;, description: &#x22;Distance to the host, in pixels.&#x22; },
  autoHide: { type: &#x22;boolean&#x22;, default: &#x22;true&#x22;, description: &#x22;Stays open while the pointer is over the tooltip (WCAG 1.4.13). Off, it ignores the pointer.&#x22; },
  hideOnEscape: { type: &#x22;boolean&#x22;, default: &#x22;true&#x22;, description: &#x22;Closes on Escape, and keeps that Escape from also closing a dialog around it.&#x22; },
  escape: { type: &#x22;boolean&#x22;, default: &#x22;true&#x22;, description: &#x22;The content is text. false renders it as HTML, sanitized by Angular.&#x22; },
  tooltipDisabled: { type: &#x22;boolean&#x22;, default: &#x22;false&#x22;, description: &#x22;Turns it off. PrimeNG calls this disabled, which is the native attribute of a button.&#x22; },
  tooltipStyleClass: { type: &#x22;string&#x22;, description: &#x22;Classes merged last into the tooltip's own.&#x22; },
  tooltipOptions: { type: &#x22;TooltipOptions&#x22;, description: &#x22;All of the above in one object (tooltipLabel for the text, id for the element id).&#x22; },
}"
/>`},{heading:`options`,content:"The tooltip's width is capped by the `--tooltip-max-w` custom property (default `20rem`); set it on the host\nor on an ancestor."},{heading:`options`,content:'`TruncatedDirective` (`[truncated]`, `exportAs="truncated"`):'},{heading:`options`,content:`<TypeTable
  type="{
  truncated: { type: &#x22;string&#x22;, default: '&#x22;&#x22;', description: &#x22;CSS selector, relative to the host, of the element that is cut. Empty: the host itself.&#x22; },
  isTruncated: { type: &#x22;Signal<boolean>&#x22;, description: &#x22;Whether the text is cut off, vertically or horizontally, ignoring one pixel of rounding. Read it through the template reference.&#x22; },
}"
/>`},{heading:`options`,content:'`PlaceholderClippedDirective` (`input[placeholderClipped]`, `exportAs="placeholderClipped"`):'},{heading:`options`,content:`<TypeTable
  type="{
  isClipped: { type: &#x22;Signal<boolean>&#x22;, description: &#x22;Whether the placeholder is wider than the room of the field. false without a placeholder. Read it through the template reference.&#x22; },
}"
/>`},{heading:`migration-from-sinequaui`,content:`The selector is the same, so a consumer moves with an import change — and cannot use both directives in one
template. What changed, and why:`},{heading:`migration-from-sinequaui`,content:"`@sinequa/ui`"},{heading:`migration-from-sinequaui`,content:"`@sinequa/galactik`"},{heading:`migration-from-sinequaui`,content:`Hover only`},{heading:`migration-from-sinequaui`,content:"Hover **and** keyboard focus (`tooltipEvent`), `Escape` closes it"},{heading:`migration-from-sinequaui`,content:`No ARIA`},{heading:`migration-from-sinequaui`,content:'`role="tooltip"` and `aria-describedby` while open'},{heading:`migration-from-sinequaui`,content:"`tooltip-position`"},{heading:`migration-from-sinequaui`,content:"`tooltipPosition` (the old name still works)"},{heading:`migration-from-sinequaui`,content:"`tooltip-delay` (delay before hiding)"},{heading:`migration-from-sinequaui`,content:"`hideDelay` (the old name still works)"},{heading:`migration-from-sinequaui`,content:"`tooltip-offset`"},{heading:`migration-from-sinequaui`,content:"`tooltipOffset` (the old name still works)"},{heading:`migration-from-sinequaui`,content:"`tooltip-duration`, default 3000"},{heading:`migration-from-sinequaui`,content:"`life`, default 0 — **a tooltip no longer closes by itself** (the old name still works)"},{heading:`migration-from-sinequaui`,content:`No arrow`},{heading:`migration-from-sinequaui`,content:'An arrow by default (`[tooltipArrow]="false"` removes it)'},{heading:`migration-from-sinequaui`,content:"`[strategy]`"},{heading:`migration-from-sinequaui`,content:"Removed: always `fixed`, in the top layer"},{heading:`migration-from-sinequaui`,content:"`.tooltip` class styled by the application"},{heading:`migration-from-sinequaui`,content:`Styled by the library, from galactik tokens`},{heading:`migration-from-sinequaui`,content:"Appended to the closest `<dialog>` or `body`"},{heading:`migration-from-sinequaui`,content:`Always in the top layer, above dialogs`},{heading:`migration-from-sinequaui`,content:"`document` scroll listener never removed"},{heading:`migration-from-sinequaui`,content:`Listeners live only while the tooltip is open`},{heading:`pitfalls`,content:'A disabled `<button>` receives no pointer events in most browsers, so nothing opens the tooltip. Put the\ndirective on a wrapper element, or use `aria-disabled="true"` instead of `disabled`.'},{heading:`pitfalls`,content:'By design: the first `Escape` dismisses the tooltip and is `preventDefault`-ed, so the native `cancel` of the\n`<dialog>` does not fire; a second `Escape` closes the dialog. Set `[hideOnEscape]="false"` to opt out.'},{heading:`pitfalls`,content:"With `autoHide` off the tooltip closes the moment the pointer leaves the host, so it cannot be hovered.\nLeave `autoHide` on (the default): a 100 ms grace lets the pointer cross the gap."},{heading:`pitfalls`,content:"The tooltip is a *description*. If the element has no accessible name, add an `aria-label` (an icon-only\nbutton), and do not repeat the same text in both: a screen reader reads the name, then the description."},{heading:`pitfalls`,content:"A tooltip opens on the focus of its host. A label inside a list row or a card is not focusable — the row is — so\nthe keyboard never reaches the tooltip, and a sighted keyboard user would never read the cut part. Do not move the\ntooltip to the focusable row either: its `aria-describedby` would make a screen reader read the label twice. Lift\nthe cut while the row has the focus instead, for instance `in-focus-visible:line-clamp-none` (and\n`in-focus-visible:whitespace-normal` on a one-line `truncate`). The full text is always in the DOM: a screen\nreader reads it whole whether or not it is cut on screen."},{heading:`pitfalls`,content:`The tooltip uses the native Popover API, like Popover: Chrome 114+, Edge 114+, Safari 17+,
Firefox 125+. Without it the tooltip is still positioned, but without the top layer.`},{heading:`whats-next`,content:`The positioning helper the tooltip is placed with.`},{heading:`whats-next`,content:`For floating content the user must read or interact with.`}],headings:[{id:`minimal-example`,content:`Minimal example`},{id:`how-it-works`,content:`How it works`},{id:`recipes`,content:`Recipes`},{id:`a-template-as-the-content`,content:`A template as the content`},{id:`delays-lifetime-and-which-event-opens-it`,content:`Delays, lifetime, and which event opens it`},{id:`everything-in-one-object`,content:`Everything in one object`},{id:`driving-it-from-code`,content:`Driving it from code`},{id:`only-when-the-text-is-cut-off`,content:`Only when the text is cut off`},{id:`only-when-the-placeholder-is-cut-off`,content:`Only when the placeholder is cut off`},{id:`options`,content:`Options`},{id:`migration-from-sinequaui`,content:`Migration from @sinequa/ui`},{id:`pitfalls`,content:`Pitfalls`},{id:`whats-next`,content:`What's next`}]},o=[{depth:2,url:`#minimal-example`,title:(0,n.jsx)(n.Fragment,{children:`Minimal example`})},{depth:2,url:`#how-it-works`,title:(0,n.jsx)(n.Fragment,{children:`How it works`})},{depth:2,url:`#recipes`,title:(0,n.jsx)(n.Fragment,{children:`Recipes`})},{depth:3,url:`#a-template-as-the-content`,title:(0,n.jsx)(n.Fragment,{children:`A template as the content`})},{depth:3,url:`#delays-lifetime-and-which-event-opens-it`,title:(0,n.jsx)(n.Fragment,{children:`Delays, lifetime, and which event opens it`})},{depth:3,url:`#everything-in-one-object`,title:(0,n.jsx)(n.Fragment,{children:`Everything in one object`})},{depth:3,url:`#driving-it-from-code`,title:(0,n.jsx)(n.Fragment,{children:`Driving it from code`})},{depth:3,url:`#only-when-the-text-is-cut-off`,title:(0,n.jsx)(n.Fragment,{children:`Only when the text is cut off`})},{depth:3,url:`#only-when-the-placeholder-is-cut-off`,title:(0,n.jsx)(n.Fragment,{children:`Only when the placeholder is cut off`})},{depth:2,url:`#options`,title:(0,n.jsx)(n.Fragment,{children:`Options`})},{depth:2,url:`#migration-from-sinequaui`,title:(0,n.jsx)(n.Fragment,{children:`Migration from @sinequa/ui`})},{depth:2,url:`#pitfalls`,title:(0,n.jsx)(n.Fragment,{children:`Pitfalls`})},{depth:2,url:`#whats-next`,title:(0,n.jsx)(n.Fragment,{children:`What's next`})}];function s(e){let t={a:`a`,code:`code`,em:`em`,h2:`h2`,h3:`h3`,p:`p`,pre:`pre`,span:`span`,strong:`strong`,table:`table`,tbody:`tbody`,td:`td`,th:`th`,thead:`thead`,tr:`tr`,...e.components},{Accordion:r,Accordions:i,Callout:a,Card:o,Cards:s,CodeSample:c,Lang:u,Mermaid:d,TypeTable:f}=t;return r||l(`Accordion`,!0),i||l(`Accordions`,!0),a||l(`Callout`,!0),o||l(`Card`,!0),s||l(`Cards`,!0),c||l(`CodeSample`,!0),u||l(`Lang`,!0),d||l(`Mermaid`,!0),f||l(`TypeTable`,!0),(0,n.jsxs)(n.Fragment,{children:[(0,n.jsxs)(t.p,{children:[(0,n.jsx)(t.code,{children:`TooltipDirective`}),` (`,(0,n.jsx)(t.code,{children:`[tooltip]`}),`) shows a short text, or a template, next to the element it sits on. It opens on
hover `,(0,n.jsx)(t.strong,{children:`and`}),` on keyboard focus, closes on `,(0,n.jsx)(t.code,{children:`Escape`}),`, on blur and on scroll, and lets the pointer move onto the
tooltip without closing it.`]}),`
`,(0,n.jsx)(a,{title:`Concept — a tooltip describes, it does not name`,children:(0,n.jsxs)(t.p,{children:[`The host gets `,(0,n.jsx)(t.code,{children:`aria-describedby`}),` pointing at the tooltip `,(0,n.jsx)(t.strong,{children:`while it is open`}),`. A screen reader reads the
description after the element's own name, so an icon-only button still needs an `,(0,n.jsx)(t.code,{children:`aria-label`}),`: the tooltip is
never its accessible name. Keep the text short — anything the user must read or interact with belongs in a
`,(0,n.jsx)(t.a,{href:`/galactik/overlay/popover`,children:`Popover`}),` or a `,(0,n.jsx)(t.a,{href:`/galactik/overlay/dialog`,children:`Dialog`}),`.`]})}),`
`,(0,n.jsx)(t.h2,{id:`minimal-example`,children:`Minimal example`}),`
`,(0,n.jsx)(c,{id:`tooltip-basic`,title:`A tooltip on a button`,children:(0,n.jsx)(u,{value:`angular`,children:(0,n.jsx)(n.Fragment,{children:(0,n.jsx)(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-light":`#24292e`,"--shiki-dark":`#e1e4e8`,"--shiki-light-bg":`#fff`,"--shiki-dark-bg":`#24292e`},tabIndex:`0`,title:`sample.component.ts`,icon:`<svg viewBox="0 0 24 24"><path d="M1.125 0C.502 0 0 .502 0 1.125v21.75C0 23.498.502 24 1.125 24h21.75c.623 0 1.125-.502 1.125-1.125V1.125C24 .502 23.498 0 22.875 0zm17.363 9.75c.612 0 1.154.037 1.627.111a6.38 6.38 0 0 1 1.306.34v2.458a3.95 3.95 0 0 0-.643-.361 5.093 5.093 0 0 0-.717-.26 5.453 5.453 0 0 0-1.426-.2c-.3 0-.573.028-.819.086a2.1 2.1 0 0 0-.623.242c-.17.104-.3.229-.393.374a.888.888 0 0 0-.14.49c0 .196.053.373.156.529.104.156.252.304.443.444s.423.276.696.41c.273.135.582.274.926.416.47.197.892.407 1.266.628.374.222.695.473.963.753.268.279.472.598.614.957.142.359.214.776.214 1.253 0 .657-.125 1.21-.373 1.656a3.033 3.033 0 0 1-1.012 1.085 4.38 4.38 0 0 1-1.487.596c-.566.12-1.163.18-1.79.18a9.916 9.916 0 0 1-1.84-.164 5.544 5.544 0 0 1-1.512-.493v-2.63a5.033 5.033 0 0 0 3.237 1.2c.333 0 .624-.03.872-.09.249-.06.456-.144.623-.25.166-.108.29-.234.373-.38a1.023 1.023 0 0 0-.074-1.089 2.12 2.12 0 0 0-.537-.5 5.597 5.597 0 0 0-.807-.444 27.72 27.72 0 0 0-1.007-.436c-.918-.383-1.602-.852-2.053-1.405-.45-.553-.676-1.222-.676-2.005 0-.614.123-1.141.369-1.582.246-.441.58-.804 1.004-1.089a4.494 4.494 0 0 1 1.47-.629 7.536 7.536 0 0 1 1.77-.201zm-15.113.188h9.563v2.166H9.506v9.646H6.789v-9.646H3.375z" fill="currentColor" /></svg>`,children:(0,n.jsxs)(t.code,{children:[(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`import`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` { Component } `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`from`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:` "@angular/core"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`;`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`import`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` { TooltipDirective } `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`from`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:` "@sinequa/galactik"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`;`})]}),`
`,(0,n.jsx)(t.span,{className:`line`}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`@`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:`Component`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`({`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`  selector: `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`"sample-component"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`,`})]}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`  imports: [TooltipDirective],`})}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`  template: `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:"`"})]}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`    <button type="button" aria-label="Delete" tooltip="Delete this item" tooltipPosition="top">Delete</button>`})}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:"  `"}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`,`})]}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`})`})}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`export`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:` class`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:` SampleComponent`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` {}`})]})]})})})})}),`
`,(0,n.jsx)(t.h2,{id:`how-it-works`,children:`How it works`}),`
`,(0,n.jsx)(d,{svg:`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 841.9685 430" width="841.9685" height="430" style="--bg:var(--color-fd-card);--fg:var(--color-fd-foreground);--line:var(--color-fd-muted-foreground);--accent:var(--color-fd-primary);--muted:var(--color-fd-muted-foreground);--surface:var(--color-fd-secondary);--border:color-mix(in oklab, var(--color-fd-muted-foreground) 70%, var(--color-fd-border))">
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
<line class="lifeline" data-actor="U" x1="70" y1="70" x2="70" y2="400" stroke="var(--_line)" stroke-width="0.75" stroke-dasharray="6 4" />
<line class="lifeline" data-actor="H" x1="210.69400000000002" y1="70" x2="210.69400000000002" y2="400" stroke="var(--_line)" stroke-width="0.75" stroke-dasharray="6 4" />
<line class="lifeline" data-actor="D" x1="375.04600000000005" y1="70" x2="375.04600000000005" y2="400" stroke="var(--_line)" stroke-width="0.75" stroke-dasharray="6 4" />
<line class="lifeline" data-actor="P" x1="530.8765000000001" y1="70" x2="530.8765000000001" y2="400" stroke="var(--_line)" stroke-width="0.75" stroke-dasharray="6 4" />
<g class="message" data-from="U" data-to="H" data-label="mouseenter or keyboard focus" data-line-style="solid" data-arrow-head="filled" data-self="false">
  <line x1="70" y1="90" x2="210.69400000000002" y2="90" stroke="var(--_line)" stroke-width="1" marker-end="url(#seq-arrow)" />
  <text x="140.347" y="80" font-size="11" text-anchor="middle" font-weight="400" fill="var(--_text-muted)" dy="3.8499999999999996">mouseenter or keyboard focus</text>
</g>
<g class="message" data-from="H" data-to="D" data-label="event, after showDelay" data-line-style="solid" data-arrow-head="filled" data-self="false">
  <line x1="210.69400000000002" y1="130" x2="375.04600000000005" y2="130" stroke="var(--_line)" stroke-width="1" marker-end="url(#seq-arrow)" />
  <text x="292.87" y="120" font-size="11" text-anchor="middle" font-weight="400" fill="var(--_text-muted)" dy="3.8499999999999996">event, after showDelay</text>
</g>
<g class="message" data-from="D" data-to="P" data-label="createComponent, appended to body" data-line-style="solid" data-arrow-head="filled" data-self="false">
  <line x1="375.04600000000005" y1="170" x2="530.8765000000001" y2="170" stroke="var(--_line)" stroke-width="1" marker-end="url(#seq-arrow)" />
  <text x="452.96125000000006" y="160" font-size="11" text-anchor="middle" font-weight="400" fill="var(--_text-muted)" dy="3.8499999999999996">createComponent, appended to body</text>
</g>
<g class="message" data-from="P" data-to="P" data-label="injectFloatingPanel, top layer, autoUpdate, flip, shift" data-line-style="solid" data-arrow-head="filled" data-self="true">
  <polyline points="530.8765000000001,210 560.8765000000001,210 560.8765000000001,230 530.8765000000001,230" fill="none" stroke="var(--_line)" stroke-width="1" marker-end="url(#seq-arrow)" />
  <text x="568.8765000000001" y="220" font-size="11" text-anchor="start" font-weight="400" fill="var(--_text-muted)" dy="3.8499999999999996">injectFloatingPanel, top layer, autoUpdate, flip, shift</text>
</g>
<g class="message" data-from="D" data-to="H" data-label="aria-describedby gets the panel id" data-line-style="solid" data-arrow-head="filled" data-self="false">
  <line x1="375.04600000000005" y1="280" x2="210.69400000000002" y2="280" stroke="var(--_line)" stroke-width="1" marker-end="url(#seq-arrow)" />
  <text x="292.87" y="270" font-size="11" text-anchor="middle" font-weight="400" fill="var(--_text-muted)" dy="3.8499999999999996">aria-describedby gets the panel id</text>
</g>
<g class="message" data-from="U" data-to="D" data-label="Escape, blur, scroll, a click elsewhere, press, or the pointer leaves" data-line-style="solid" data-arrow-head="filled" data-self="false">
  <line x1="70" y1="320" x2="375.04600000000005" y2="320" stroke="var(--_line)" stroke-width="1" marker-end="url(#seq-arrow)" />
  <text x="222.52300000000002" y="310" font-size="11" text-anchor="middle" font-weight="400" fill="var(--_text-muted)" dy="3.8499999999999996">Escape, blur, scroll, a click elsewhere, press, or the pointer leaves</text>
</g>
<g class="message" data-from="D" data-to="P" data-label="destroy, listeners and aria-describedby removed" data-line-style="solid" data-arrow-head="filled" data-self="false">
  <line x1="375.04600000000005" y1="360" x2="530.8765000000001" y2="360" stroke="var(--_line)" stroke-width="1" marker-end="url(#seq-arrow)" />
  <text x="452.96125000000006" y="350" font-size="11" text-anchor="middle" font-weight="400" fill="var(--_text-muted)" dy="3.8499999999999996">destroy, listeners and aria-describedby removed</text>
</g>
<g class="actor" data-id="U" data-label="User" data-type="participant">
  <rect x="30" y="30" width="80" height="40" rx="4" ry="4" fill="var(--_node-fill)" stroke="var(--_node-stroke)" stroke-width="1" />
  <text x="70" y="50" font-size="13" text-anchor="middle" font-weight="500" fill="var(--_text)" dy="4.55">User</text>
</g>
<g class="actor" data-id="H" data-label="Host with tooltip" data-type="participant">
  <rect x="150" y="30" width="121.38800000000002" height="40" rx="4" ry="4" fill="var(--_node-fill)" stroke="var(--_node-stroke)" stroke-width="1" />
  <text x="210.69400000000002" y="50" font-size="13" text-anchor="middle" font-weight="500" fill="var(--_text)" dy="4.55">Host with tooltip</text>
</g>
<g class="actor" data-id="D" data-label="TooltipDirective" data-type="participant">
  <rect x="311.38800000000003" y="30" width="127.316" height="40" rx="4" ry="4" fill="var(--_node-fill)" stroke="var(--_node-stroke)" stroke-width="1" />
  <text x="375.04600000000005" y="50" font-size="13" text-anchor="middle" font-weight="500" fill="var(--_text)" dy="4.55">TooltipDirective</text>
</g>
<g class="actor" data-id="P" data-label="tooltip-panel" data-type="participant">
  <rect x="478.70400000000006" y="30" width="104.345" height="40" rx="4" ry="4" fill="var(--_node-fill)" stroke="var(--_node-stroke)" stroke-width="1" />
  <text x="530.8765000000001" y="50" font-size="13" text-anchor="middle" font-weight="500" fill="var(--_text)" dy="4.55">tooltip-panel</text>
</g>
</svg>`,chart:`sequenceDiagram
    participant U as User
    participant H as Host with tooltip
    participant D as TooltipDirective
    participant P as tooltip-panel
    U->>H: mouseenter or keyboard focus
    H->>D: event, after showDelay
    D->>P: createComponent, appended to body
    P->>P: injectFloatingPanel, top layer, autoUpdate, flip, shift
    D->>H: aria-describedby gets the panel id
    U->>D: Escape, blur, scroll, a click elsewhere, press, or the pointer leaves
    D->>P: destroy, listeners and aria-describedby removed`}),`
`,(0,n.jsxs)(t.p,{children:[`The panel is a `,(0,n.jsx)(t.code,{children:`role="tooltip"`}),` element created on demand — inside the closest `,(0,n.jsx)(t.code,{children:`<dialog>`}),` or `,(0,n.jsx)(t.code,{children:`[popover]`}),` when the host is in one (a modal dialog makes everything outside it `,(0,n.jsx)(t.code,{children:`inert`}),`, and a popover closes on a click outside of it: left on `,(0,n.jsx)(t.code,{children:`body`}),`, the tooltip could no longer be hovered or clicked), in `,(0,n.jsx)(t.code,{children:`body`}),` otherwise — and positioned by
`,(0,n.jsx)(t.a,{href:`/galactik/overlay/floating-panel`,children:(0,n.jsx)(t.code,{children:`injectFloatingPanel`})}),` as a manual popover: it renders in the top layer, above a `,(0,n.jsx)(t.code,{children:`<dialog>`}),`
and outside the clipping of any ancestor, with no `,(0,n.jsx)(t.code,{children:`z-index`}),`. Nothing listens on the document while the tooltip is
closed — the `,(0,n.jsx)(t.code,{children:`Escape`}),`, `,(0,n.jsx)(t.code,{children:`scroll`}),` and `,(0,n.jsx)(t.code,{children:`click`}),` listeners are added when it opens and removed when it closes.`]}),`
`,(0,n.jsxs)(t.p,{children:[`A press on the host (`,(0,n.jsx)(t.code,{children:`pointerdown`}),`, `,(0,n.jsx)(t.code,{children:`click`}),`) closes the tooltip, and the focus that a press gives a button does
not open it again: only a keyboard focus does.`]}),`
`,(0,n.jsxs)(t.p,{children:[`A tap does not open it: a browser follows a tap with the pretend mouse events of a mouse (a `,(0,n.jsx)(t.code,{children:`mouseenter`}),` among them), and the
tooltip ignores the one that comes after a touch `,(0,n.jsx)(t.code,{children:`pointerdown`}),`. A mouse, and a pen, which does hover, open it as usual.`]}),`
`,(0,n.jsxs)(t.p,{children:[`A click or a tap anywhere outside the tooltip and its host closes it too. It is what makes a tooltip usable on a touch
screen, where nothing hovers and no keyboard focus ever comes: give the information a button that opens it
with `,(0,n.jsx)(t.code,{children:`show()`}),` (`,(0,n.jsx)(t.code,{children:`#tip="tooltip"`}),`, then `,(0,n.jsx)(t.code,{children:`(click)="tip.isOpen() ? tip.hide() : tip.show()"`}),`), and the next tap
elsewhere closes it. The listener is armed one task after the tooltip opens, so the click of that button never
closes what it has just opened, and a second tap on it closes the tooltip without reopening it.`]}),`
`,(0,n.jsx)(t.h2,{id:`recipes`,children:`Recipes`}),`
`,(0,n.jsx)(t.h3,{id:`a-template-as-the-content`,children:`A template as the content`}),`
`,(0,n.jsxs)(t.p,{children:[`Pass a `,(0,n.jsx)(t.code,{children:`TemplateRef`}),`, or declare an `,(0,n.jsx)(t.code,{children:`<ng-template tooltip-content>`}),` inside the host.`]}),`
`,(0,n.jsx)(c,{id:`tooltip-template`,title:`A tooltip with a template`,children:(0,n.jsx)(u,{value:`angular`,children:(0,n.jsx)(n.Fragment,{children:(0,n.jsx)(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-light":`#24292e`,"--shiki-dark":`#e1e4e8`,"--shiki-light-bg":`#fff`,"--shiki-dark-bg":`#24292e`},tabIndex:`0`,title:`sample.component.ts`,icon:`<svg viewBox="0 0 24 24"><path d="M1.125 0C.502 0 0 .502 0 1.125v21.75C0 23.498.502 24 1.125 24h21.75c.623 0 1.125-.502 1.125-1.125V1.125C24 .502 23.498 0 22.875 0zm17.363 9.75c.612 0 1.154.037 1.627.111a6.38 6.38 0 0 1 1.306.34v2.458a3.95 3.95 0 0 0-.643-.361 5.093 5.093 0 0 0-.717-.26 5.453 5.453 0 0 0-1.426-.2c-.3 0-.573.028-.819.086a2.1 2.1 0 0 0-.623.242c-.17.104-.3.229-.393.374a.888.888 0 0 0-.14.49c0 .196.053.373.156.529.104.156.252.304.443.444s.423.276.696.41c.273.135.582.274.926.416.47.197.892.407 1.266.628.374.222.695.473.963.753.268.279.472.598.614.957.142.359.214.776.214 1.253 0 .657-.125 1.21-.373 1.656a3.033 3.033 0 0 1-1.012 1.085 4.38 4.38 0 0 1-1.487.596c-.566.12-1.163.18-1.79.18a9.916 9.916 0 0 1-1.84-.164 5.544 5.544 0 0 1-1.512-.493v-2.63a5.033 5.033 0 0 0 3.237 1.2c.333 0 .624-.03.872-.09.249-.06.456-.144.623-.25.166-.108.29-.234.373-.38a1.023 1.023 0 0 0-.074-1.089 2.12 2.12 0 0 0-.537-.5 5.597 5.597 0 0 0-.807-.444 27.72 27.72 0 0 0-1.007-.436c-.918-.383-1.602-.852-2.053-1.405-.45-.553-.676-1.222-.676-2.005 0-.614.123-1.141.369-1.582.246-.441.58-.804 1.004-1.089a4.494 4.494 0 0 1 1.47-.629 7.536 7.536 0 0 1 1.77-.201zm-15.113.188h9.563v2.166H9.506v9.646H6.789v-9.646H3.375z" fill="currentColor" /></svg>`,children:(0,n.jsxs)(t.code,{children:[(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`import`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` { Component } `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`from`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:` "@angular/core"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`;`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`import`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` { KbdComponent, TooltipContentDirective, TooltipDirective } `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`from`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:` "@sinequa/galactik"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`;`})]}),`
`,(0,n.jsx)(t.span,{className:`line`}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`@`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:`Component`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`({`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`  selector: `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`"sample-component"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`,`})]}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`  imports: [KbdComponent, TooltipContentDirective, TooltipDirective],`})}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`  template: `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:"`"})]}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`    <button type="button" [tooltip]="help">Search</button>`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`    <ng-template #help>Press <kbd>Ctrl</kbd> + <kbd>K</kbd></ng-template>`})}),`
`,(0,n.jsx)(t.span,{className:`line`}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`    <button type="button" tooltip>`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`      Filters`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`      <ng-template tooltip-content><em>Narrow the results</em></ng-template>`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`    </button>`})}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:"  `"}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`,`})]}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`})`})}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`export`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:` class`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:` SampleComponent`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` {}`})]})]})})})})}),`
`,(0,n.jsx)(t.h3,{id:`delays-lifetime-and-which-event-opens-it`,children:`Delays, lifetime, and which event opens it`}),`
`,(0,n.jsx)(c,{id:`tooltip-timing`,title:`Delays and events`,children:(0,n.jsx)(u,{value:`angular`,children:(0,n.jsx)(n.Fragment,{children:(0,n.jsx)(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-light":`#24292e`,"--shiki-dark":`#e1e4e8`,"--shiki-light-bg":`#fff`,"--shiki-dark-bg":`#24292e`},tabIndex:`0`,title:`sample.component.ts`,icon:`<svg viewBox="0 0 24 24"><path d="M1.125 0C.502 0 0 .502 0 1.125v21.75C0 23.498.502 24 1.125 24h21.75c.623 0 1.125-.502 1.125-1.125V1.125C24 .502 23.498 0 22.875 0zm17.363 9.75c.612 0 1.154.037 1.627.111a6.38 6.38 0 0 1 1.306.34v2.458a3.95 3.95 0 0 0-.643-.361 5.093 5.093 0 0 0-.717-.26 5.453 5.453 0 0 0-1.426-.2c-.3 0-.573.028-.819.086a2.1 2.1 0 0 0-.623.242c-.17.104-.3.229-.393.374a.888.888 0 0 0-.14.49c0 .196.053.373.156.529.104.156.252.304.443.444s.423.276.696.41c.273.135.582.274.926.416.47.197.892.407 1.266.628.374.222.695.473.963.753.268.279.472.598.614.957.142.359.214.776.214 1.253 0 .657-.125 1.21-.373 1.656a3.033 3.033 0 0 1-1.012 1.085 4.38 4.38 0 0 1-1.487.596c-.566.12-1.163.18-1.79.18a9.916 9.916 0 0 1-1.84-.164 5.544 5.544 0 0 1-1.512-.493v-2.63a5.033 5.033 0 0 0 3.237 1.2c.333 0 .624-.03.872-.09.249-.06.456-.144.623-.25.166-.108.29-.234.373-.38a1.023 1.023 0 0 0-.074-1.089 2.12 2.12 0 0 0-.537-.5 5.597 5.597 0 0 0-.807-.444 27.72 27.72 0 0 0-1.007-.436c-.918-.383-1.602-.852-2.053-1.405-.45-.553-.676-1.222-.676-2.005 0-.614.123-1.141.369-1.582.246-.441.58-.804 1.004-1.089a4.494 4.494 0 0 1 1.47-.629 7.536 7.536 0 0 1 1.77-.201zm-15.113.188h9.563v2.166H9.506v9.646H6.789v-9.646H3.375z" fill="currentColor" /></svg>`,children:(0,n.jsxs)(t.code,{children:[(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`import`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` { Component } `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`from`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:` "@angular/core"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`;`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`import`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` { TooltipDirective } `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`from`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:` "@sinequa/galactik"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`;`})]}),`
`,(0,n.jsx)(t.span,{className:`line`}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`@`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:`Component`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`({`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`  selector: `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`"sample-component"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`,`})]}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`  imports: [TooltipDirective],`})}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`  template: `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:"`"})]}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`    <button type="button" tooltip="Opens after 800 ms" [showDelay]="800">Slow</button>`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`    <button type="button" tooltip="Gone after 2 s" [life]="2000">Short-lived</button>`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`    <button type="button" tooltip="Closes the moment you leave" [autoHide]="false">Strict</button>`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`    <button type="button" tooltip="Keyboard focus only" tooltipEvent="focus">Focus</button>`})}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:"  `"}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`,`})]}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`})`})}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`export`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:` class`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:` SampleComponent`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` {}`})]})]})})})})}),`
`,(0,n.jsx)(t.h3,{id:`everything-in-one-object`,children:`Everything in one object`}),`
`,(0,n.jsxs)(t.p,{children:[(0,n.jsx)(t.code,{children:`[tooltipOptions]`}),` takes the same settings as the inputs. An input set on its own wins over the object.`]}),`
`,(0,n.jsx)(c,{id:`tooltip-options`,title:`tooltipOptions`,children:(0,n.jsx)(u,{value:`angular`,children:(0,n.jsx)(n.Fragment,{children:(0,n.jsx)(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-light":`#24292e`,"--shiki-dark":`#e1e4e8`,"--shiki-light-bg":`#fff`,"--shiki-dark-bg":`#24292e`},tabIndex:`0`,title:`sample.component.ts`,icon:`<svg viewBox="0 0 24 24"><path d="M1.125 0C.502 0 0 .502 0 1.125v21.75C0 23.498.502 24 1.125 24h21.75c.623 0 1.125-.502 1.125-1.125V1.125C24 .502 23.498 0 22.875 0zm17.363 9.75c.612 0 1.154.037 1.627.111a6.38 6.38 0 0 1 1.306.34v2.458a3.95 3.95 0 0 0-.643-.361 5.093 5.093 0 0 0-.717-.26 5.453 5.453 0 0 0-1.426-.2c-.3 0-.573.028-.819.086a2.1 2.1 0 0 0-.623.242c-.17.104-.3.229-.393.374a.888.888 0 0 0-.14.49c0 .196.053.373.156.529.104.156.252.304.443.444s.423.276.696.41c.273.135.582.274.926.416.47.197.892.407 1.266.628.374.222.695.473.963.753.268.279.472.598.614.957.142.359.214.776.214 1.253 0 .657-.125 1.21-.373 1.656a3.033 3.033 0 0 1-1.012 1.085 4.38 4.38 0 0 1-1.487.596c-.566.12-1.163.18-1.79.18a9.916 9.916 0 0 1-1.84-.164 5.544 5.544 0 0 1-1.512-.493v-2.63a5.033 5.033 0 0 0 3.237 1.2c.333 0 .624-.03.872-.09.249-.06.456-.144.623-.25.166-.108.29-.234.373-.38a1.023 1.023 0 0 0-.074-1.089 2.12 2.12 0 0 0-.537-.5 5.597 5.597 0 0 0-.807-.444 27.72 27.72 0 0 0-1.007-.436c-.918-.383-1.602-.852-2.053-1.405-.45-.553-.676-1.222-.676-2.005 0-.614.123-1.141.369-1.582.246-.441.58-.804 1.004-1.089a4.494 4.494 0 0 1 1.47-.629 7.536 7.536 0 0 1 1.77-.201zm-15.113.188h9.563v2.166H9.506v9.646H6.789v-9.646H3.375z" fill="currentColor" /></svg>`,children:(0,n.jsxs)(t.code,{children:[(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`import`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` { Component } `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`from`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:` "@angular/core"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`;`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`import`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` { TooltipDirective, `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`type`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` TooltipOptions } `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`from`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:` "@sinequa/galactik"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`;`})]}),`
`,(0,n.jsx)(t.span,{className:`line`}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`@`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:`Component`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`({`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`  selector: `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`"sample-component"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`,`})]}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`  imports: [TooltipDirective],`})}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`  template: `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:'`<button type="button" tooltip [tooltipOptions]="options">Save</button>`'}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`,`})]}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`})`})}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`export`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:` class`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:` SampleComponent`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` {`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`  protected`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:` readonly`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#E36209`,"--shiki-dark":`#FFAB70`},children:` options`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`:`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:` TooltipOptions`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:` =`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` {`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`    tooltipLabel: `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`"Saves the document"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`,`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`    tooltipPosition: `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`"right"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`,`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`    showDelay: `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#005CC5`,"--shiki-dark":`#79B8FF`},children:`300`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`,`})]}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`  };`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`}`})})]})})})})}),`
`,(0,n.jsx)(t.h3,{id:`driving-it-from-code`,children:`Driving it from code`}),`
`,(0,n.jsxs)(t.p,{children:[(0,n.jsx)(t.code,{children:`exportAs="tooltip"`}),` gives the instance: `,(0,n.jsx)(t.code,{children:`show()`}),`, `,(0,n.jsx)(t.code,{children:`hide()`}),` and the `,(0,n.jsx)(t.code,{children:`isOpen`}),` signal.`]}),`
`,(0,n.jsx)(c,{id:`tooltip-programmatic`,title:`Show and hide from code`,children:(0,n.jsx)(u,{value:`angular`,children:(0,n.jsx)(n.Fragment,{children:(0,n.jsx)(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-light":`#24292e`,"--shiki-dark":`#e1e4e8`,"--shiki-light-bg":`#fff`,"--shiki-dark-bg":`#24292e`},tabIndex:`0`,title:`sample.component.ts`,icon:`<svg viewBox="0 0 24 24"><path d="M1.125 0C.502 0 0 .502 0 1.125v21.75C0 23.498.502 24 1.125 24h21.75c.623 0 1.125-.502 1.125-1.125V1.125C24 .502 23.498 0 22.875 0zm17.363 9.75c.612 0 1.154.037 1.627.111a6.38 6.38 0 0 1 1.306.34v2.458a3.95 3.95 0 0 0-.643-.361 5.093 5.093 0 0 0-.717-.26 5.453 5.453 0 0 0-1.426-.2c-.3 0-.573.028-.819.086a2.1 2.1 0 0 0-.623.242c-.17.104-.3.229-.393.374a.888.888 0 0 0-.14.49c0 .196.053.373.156.529.104.156.252.304.443.444s.423.276.696.41c.273.135.582.274.926.416.47.197.892.407 1.266.628.374.222.695.473.963.753.268.279.472.598.614.957.142.359.214.776.214 1.253 0 .657-.125 1.21-.373 1.656a3.033 3.033 0 0 1-1.012 1.085 4.38 4.38 0 0 1-1.487.596c-.566.12-1.163.18-1.79.18a9.916 9.916 0 0 1-1.84-.164 5.544 5.544 0 0 1-1.512-.493v-2.63a5.033 5.033 0 0 0 3.237 1.2c.333 0 .624-.03.872-.09.249-.06.456-.144.623-.25.166-.108.29-.234.373-.38a1.023 1.023 0 0 0-.074-1.089 2.12 2.12 0 0 0-.537-.5 5.597 5.597 0 0 0-.807-.444 27.72 27.72 0 0 0-1.007-.436c-.918-.383-1.602-.852-2.053-1.405-.45-.553-.676-1.222-.676-2.005 0-.614.123-1.141.369-1.582.246-.441.58-.804 1.004-1.089a4.494 4.494 0 0 1 1.47-.629 7.536 7.536 0 0 1 1.77-.201zm-15.113.188h9.563v2.166H9.506v9.646H6.789v-9.646H3.375z" fill="currentColor" /></svg>`,children:(0,n.jsxs)(t.code,{children:[(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`import`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` { Component } `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`from`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:` "@angular/core"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`;`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`import`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` { TooltipDirective } `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`from`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:` "@sinequa/galactik"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`;`})]}),`
`,(0,n.jsx)(t.span,{className:`line`}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`@`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:`Component`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`({`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`  selector: `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`"sample-component"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`,`})]}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`  imports: [TooltipDirective],`})}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`  template: `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:"`"})]}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`    <button type="button" tooltip="Copied" #copied="tooltip" (click)="copied.show()">Copy</button>`})}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:"  `"}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`,`})]}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`})`})}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`export`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:` class`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:` SampleComponent`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` {}`})]})]})})})})}),`
`,(0,n.jsx)(t.h3,{id:`only-when-the-text-is-cut-off`,children:`Only when the text is cut off`}),`
`,(0,n.jsxs)(t.p,{children:[`A truncated label (`,(0,n.jsx)(t.code,{children:`truncate`}),`, `,(0,n.jsx)(t.code,{children:`line-clamp-2`}),`) hides part of its text, and a tooltip is the natural way to give it back —
but a tooltip on a label that fits only repeats it. `,(0,n.jsx)(t.code,{children:`TruncatedDirective`}),` (`,(0,n.jsx)(t.code,{children:`[truncated]`}),`) measures the element and
exposes `,(0,n.jsx)(t.code,{children:`isTruncated()`}),` through `,(0,n.jsx)(t.code,{children:`exportAs="truncated"`}),`: bind its negation to `,(0,n.jsx)(t.code,{children:`tooltipDisabled`}),`.`]}),`
`,(0,n.jsx)(c,{id:`tooltip-truncated`,title:`A tooltip that appears only on a cut-off text`,children:(0,n.jsx)(u,{value:`angular`,children:(0,n.jsx)(n.Fragment,{children:(0,n.jsx)(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-light":`#24292e`,"--shiki-dark":`#e1e4e8`,"--shiki-light-bg":`#fff`,"--shiki-dark-bg":`#24292e`},tabIndex:`0`,title:`sample.component.ts`,icon:`<svg viewBox="0 0 24 24"><path d="M1.125 0C.502 0 0 .502 0 1.125v21.75C0 23.498.502 24 1.125 24h21.75c.623 0 1.125-.502 1.125-1.125V1.125C24 .502 23.498 0 22.875 0zm17.363 9.75c.612 0 1.154.037 1.627.111a6.38 6.38 0 0 1 1.306.34v2.458a3.95 3.95 0 0 0-.643-.361 5.093 5.093 0 0 0-.717-.26 5.453 5.453 0 0 0-1.426-.2c-.3 0-.573.028-.819.086a2.1 2.1 0 0 0-.623.242c-.17.104-.3.229-.393.374a.888.888 0 0 0-.14.49c0 .196.053.373.156.529.104.156.252.304.443.444s.423.276.696.41c.273.135.582.274.926.416.47.197.892.407 1.266.628.374.222.695.473.963.753.268.279.472.598.614.957.142.359.214.776.214 1.253 0 .657-.125 1.21-.373 1.656a3.033 3.033 0 0 1-1.012 1.085 4.38 4.38 0 0 1-1.487.596c-.566.12-1.163.18-1.79.18a9.916 9.916 0 0 1-1.84-.164 5.544 5.544 0 0 1-1.512-.493v-2.63a5.033 5.033 0 0 0 3.237 1.2c.333 0 .624-.03.872-.09.249-.06.456-.144.623-.25.166-.108.29-.234.373-.38a1.023 1.023 0 0 0-.074-1.089 2.12 2.12 0 0 0-.537-.5 5.597 5.597 0 0 0-.807-.444 27.72 27.72 0 0 0-1.007-.436c-.918-.383-1.602-.852-2.053-1.405-.45-.553-.676-1.222-.676-2.005 0-.614.123-1.141.369-1.582.246-.441.58-.804 1.004-1.089a4.494 4.494 0 0 1 1.47-.629 7.536 7.536 0 0 1 1.77-.201zm-15.113.188h9.563v2.166H9.506v9.646H6.789v-9.646H3.375z" fill="currentColor" /></svg>`,children:(0,n.jsxs)(t.code,{children:[(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`import`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` { Component } `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`from`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:` "@angular/core"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`;`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`import`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` { TooltipDirective, TruncatedDirective } `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`from`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:` "@sinequa/galactik"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`;`})]}),`
`,(0,n.jsx)(t.span,{className:`line`}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`@`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:`Component`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`({`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`  selector: `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`"sample-component"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`,`})]}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`  imports: [TooltipDirective, TruncatedDirective],`})}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`  template: `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:"`"})]}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`    <p class="w-48">`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`      <span class="block truncate" truncated #cut="truncated" [tooltip]="label" [tooltipDisabled]="!cut.isTruncated()">{{ label }}</span>`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`    </p>`})}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:"  `"}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`,`})]}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`})`})}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`export`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:` class`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:` SampleComponent`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` {`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`  protected`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:` readonly`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#E36209`,"--shiki-dark":`#FFAB70`},children:` label`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:` =`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:` "Consolidated financial statements of the european subsidiaries"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`;`})]}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`}`})})]})})})})}),`
`,(0,n.jsxs)(t.p,{children:[`The measure is taken when the element is rendered and again whenever its size changes. When the element that is cut
sits inside the host (the label of a `,(0,n.jsx)(t.code,{children:`<ListItemText>`}),`, whose host is never clamped itself), give its CSS selector as
the value: `,(0,n.jsx)(t.code,{children:`truncated=".list-item-text"`}),`.`]}),`
`,(0,n.jsxs)(t.p,{children:[`The text counts as cut when its content is larger than its box: `,(0,n.jsx)(t.code,{children:`scrollHeight > clientHeight + 1`}),` for a `,(0,n.jsx)(t.code,{children:`line-clamp-*`}),`
that hides lines, or `,(0,n.jsx)(t.code,{children:`scrollWidth > clientWidth + 1`}),` for a `,(0,n.jsx)(t.code,{children:`truncate`}),` that hides the end of a line (the `,(0,n.jsx)(t.code,{children:`+ 1`}),`
absorbs sub-pixel rounding). Nothing is measured on the server, where `,(0,n.jsx)(t.code,{children:`isTruncated()`}),` stays `,(0,n.jsx)(t.code,{children:`false`}),`, and a text that
changes without the box changing size is measured again at the next resize only.`]}),`
`,(0,n.jsx)(t.h3,{id:`only-when-the-placeholder-is-cut-off`,children:`Only when the placeholder is cut off`}),`
`,(0,n.jsxs)(t.p,{children:[(0,n.jsx)(t.code,{children:`TruncatedDirective`}),` cannot measure a placeholder: it is not content of the field, so the `,(0,n.jsx)(t.code,{children:`scrollWidth`}),` of an `,(0,n.jsx)(t.code,{children:`<input>`}),`
says nothing about it. `,(0,n.jsx)(t.code,{children:`PlaceholderClippedDirective`}),` (`,(0,n.jsx)(t.code,{children:`input[placeholderClipped]`}),`) measures the text with the font of the
field and compares it with the room the field leaves it. `,(0,n.jsx)(t.code,{children:`isClipped()`}),` is exposed through `,(0,n.jsx)(t.code,{children:`exportAs="placeholderClipped"`}),`.`]}),`
`,(0,n.jsx)(c,{id:`tooltip-placeholder-clipped`,title:`A tooltip that gives back a cut-off placeholder`,children:(0,n.jsx)(u,{value:`angular`,children:(0,n.jsx)(n.Fragment,{children:(0,n.jsx)(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-light":`#24292e`,"--shiki-dark":`#e1e4e8`,"--shiki-light-bg":`#fff`,"--shiki-dark-bg":`#24292e`},tabIndex:`0`,title:`sample.component.ts`,icon:`<svg viewBox="0 0 24 24"><path d="M1.125 0C.502 0 0 .502 0 1.125v21.75C0 23.498.502 24 1.125 24h21.75c.623 0 1.125-.502 1.125-1.125V1.125C24 .502 23.498 0 22.875 0zm17.363 9.75c.612 0 1.154.037 1.627.111a6.38 6.38 0 0 1 1.306.34v2.458a3.95 3.95 0 0 0-.643-.361 5.093 5.093 0 0 0-.717-.26 5.453 5.453 0 0 0-1.426-.2c-.3 0-.573.028-.819.086a2.1 2.1 0 0 0-.623.242c-.17.104-.3.229-.393.374a.888.888 0 0 0-.14.49c0 .196.053.373.156.529.104.156.252.304.443.444s.423.276.696.41c.273.135.582.274.926.416.47.197.892.407 1.266.628.374.222.695.473.963.753.268.279.472.598.614.957.142.359.214.776.214 1.253 0 .657-.125 1.21-.373 1.656a3.033 3.033 0 0 1-1.012 1.085 4.38 4.38 0 0 1-1.487.596c-.566.12-1.163.18-1.79.18a9.916 9.916 0 0 1-1.84-.164 5.544 5.544 0 0 1-1.512-.493v-2.63a5.033 5.033 0 0 0 3.237 1.2c.333 0 .624-.03.872-.09.249-.06.456-.144.623-.25.166-.108.29-.234.373-.38a1.023 1.023 0 0 0-.074-1.089 2.12 2.12 0 0 0-.537-.5 5.597 5.597 0 0 0-.807-.444 27.72 27.72 0 0 0-1.007-.436c-.918-.383-1.602-.852-2.053-1.405-.45-.553-.676-1.222-.676-2.005 0-.614.123-1.141.369-1.582.246-.441.58-.804 1.004-1.089a4.494 4.494 0 0 1 1.47-.629 7.536 7.536 0 0 1 1.77-.201zm-15.113.188h9.563v2.166H9.506v9.646H6.789v-9.646H3.375z" fill="currentColor" /></svg>`,children:(0,n.jsxs)(t.code,{children:[(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`import`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` { Component, signal } `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`from`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:` "@angular/core"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`;`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`import`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` { PlaceholderClippedDirective, TooltipDirective } `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`from`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:` "@sinequa/galactik"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`;`})]}),`
`,(0,n.jsx)(t.span,{className:`line`}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`@`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:`Component`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`({`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`  selector: `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`"sample-component"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`,`})]}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`  imports: [TooltipDirective, PlaceholderClippedDirective],`})}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`  template: `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:"`"})]}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`    <input`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`      class="w-48"`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`      placeholderClipped`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`      #clip="placeholderClipped"`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`      [placeholder]="hint"`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`      [tooltip]="hint"`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`      [tooltipDisabled]="!clip.isClipped() || !!text()"`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`      (input)="text.set($any($event.target).value)" />`})}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:"  `"}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`,`})]}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`})`})}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`export`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:` class`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:` SampleComponent`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` {`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`  protected`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:` readonly`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#E36209`,"--shiki-dark":`#FFAB70`},children:` hint`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:` =`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:` "Search by keyword, by author or by document type"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`;`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`  protected`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:` readonly`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#E36209`,"--shiki-dark":`#FFAB70`},children:` text`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:` =`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:` signal`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`(`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`""`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`);`})]}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`}`})})]})})})})}),`
`,(0,n.jsxs)(t.p,{children:[`The placeholder disappears as soon as the field holds a value, whatever `,(0,n.jsx)(t.code,{children:`isClipped()`}),` says: add `,(0,n.jsx)(t.code,{children:`!!text()`}),` to the
condition, as above. The measure is taken when the field is rendered, then again whenever its size or its
`,(0,n.jsx)(t.code,{children:`placeholder`}),` changes and once the fonts are loaded. It uses the canvas text metrics, with the letter spacing and the
`,(0,n.jsx)(t.code,{children:`uppercase`}),` text transform of the field, against its width minus its horizontal padding (1 px of slack). Nothing is
measured on the server, where `,(0,n.jsx)(t.code,{children:`isClipped()`}),` stays `,(0,n.jsx)(t.code,{children:`false`}),`. The placeholder is not always the accessible name of the
field: give it its own (`,(0,n.jsx)(t.code,{children:`aria-label`}),`), the tooltip being a pointer help.`]}),`
`,(0,n.jsx)(t.h2,{id:`options`,children:`Options`}),`
`,(0,n.jsx)(f,{type:{tooltip:{type:`string | TemplateRef<unknown> | null | undefined`,description:`The content. Empty or blank shows nothing.`},tooltipPosition:{type:`Placement`,default:`"bottom"`,description:`Where it goes. top, bottom, left, right, or any Floating UI placement (top-start…).`},tooltipEvent:{type:`"hover" | "focus" | "both"`,default:`"both"`,description:`What opens it.`},showDelay:{type:`number`,default:`0`,description:`Milliseconds before it opens.`},hideDelay:{type:`number`,default:`0`,description:`Milliseconds before it closes once the pointer left. With autoHide, never below a short grace of 100 ms.`},life:{type:`number`,default:`0`,description:`Closes it after that many milliseconds, even if the host is still hovered. 0 = no limit.`},tooltipArrow:{type:`boolean`,default:`true`,description:`A small arrow pointing at the host, on the side that touches it (follows the flip). false removes it.`},tooltipOffset:{type:`number`,default:`8`,description:`Distance to the host, in pixels.`},autoHide:{type:`boolean`,default:`true`,description:`Stays open while the pointer is over the tooltip (WCAG 1.4.13). Off, it ignores the pointer.`},hideOnEscape:{type:`boolean`,default:`true`,description:`Closes on Escape, and keeps that Escape from also closing a dialog around it.`},escape:{type:`boolean`,default:`true`,description:`The content is text. false renders it as HTML, sanitized by Angular.`},tooltipDisabled:{type:`boolean`,default:`false`,description:`Turns it off. PrimeNG calls this disabled, which is the native attribute of a button.`},tooltipStyleClass:{type:`string`,description:`Classes merged last into the tooltip's own.`},tooltipOptions:{type:`TooltipOptions`,description:`All of the above in one object (tooltipLabel for the text, id for the element id).`}}}),`
`,(0,n.jsxs)(t.p,{children:[`The tooltip's width is capped by the `,(0,n.jsx)(t.code,{children:`--tooltip-max-w`}),` custom property (default `,(0,n.jsx)(t.code,{children:`20rem`}),`); set it on the host
or on an ancestor.`]}),`
`,(0,n.jsxs)(t.p,{children:[(0,n.jsx)(t.code,{children:`TruncatedDirective`}),` (`,(0,n.jsx)(t.code,{children:`[truncated]`}),`, `,(0,n.jsx)(t.code,{children:`exportAs="truncated"`}),`):`]}),`
`,(0,n.jsx)(f,{type:{truncated:{type:`string`,default:`""`,description:`CSS selector, relative to the host, of the element that is cut. Empty: the host itself.`},isTruncated:{type:`Signal<boolean>`,description:`Whether the text is cut off, vertically or horizontally, ignoring one pixel of rounding. Read it through the template reference.`}}}),`
`,(0,n.jsxs)(t.p,{children:[(0,n.jsx)(t.code,{children:`PlaceholderClippedDirective`}),` (`,(0,n.jsx)(t.code,{children:`input[placeholderClipped]`}),`, `,(0,n.jsx)(t.code,{children:`exportAs="placeholderClipped"`}),`):`]}),`
`,(0,n.jsx)(f,{type:{isClipped:{type:`Signal<boolean>`,description:`Whether the placeholder is wider than the room of the field. false without a placeholder. Read it through the template reference.`}}}),`
`,(0,n.jsx)(t.h2,{id:`migration-from-sinequaui`,children:`Migration from @sinequa/ui`}),`
`,(0,n.jsx)(t.p,{children:`The selector is the same, so a consumer moves with an import change — and cannot use both directives in one
template. What changed, and why:`}),`
`,(0,n.jsxs)(t.table,{children:[(0,n.jsx)(t.thead,{children:(0,n.jsxs)(t.tr,{children:[(0,n.jsx)(t.th,{children:(0,n.jsx)(t.code,{children:`@sinequa/ui`})}),(0,n.jsx)(t.th,{children:(0,n.jsx)(t.code,{children:`@sinequa/galactik`})})]})}),(0,n.jsxs)(t.tbody,{children:[(0,n.jsxs)(t.tr,{children:[(0,n.jsx)(t.td,{children:`Hover only`}),(0,n.jsxs)(t.td,{children:[`Hover `,(0,n.jsx)(t.strong,{children:`and`}),` keyboard focus (`,(0,n.jsx)(t.code,{children:`tooltipEvent`}),`), `,(0,n.jsx)(t.code,{children:`Escape`}),` closes it`]})]}),(0,n.jsxs)(t.tr,{children:[(0,n.jsx)(t.td,{children:`No ARIA`}),(0,n.jsxs)(t.td,{children:[(0,n.jsx)(t.code,{children:`role="tooltip"`}),` and `,(0,n.jsx)(t.code,{children:`aria-describedby`}),` while open`]})]}),(0,n.jsxs)(t.tr,{children:[(0,n.jsx)(t.td,{children:(0,n.jsx)(t.code,{children:`tooltip-position`})}),(0,n.jsxs)(t.td,{children:[(0,n.jsx)(t.code,{children:`tooltipPosition`}),` (the old name still works)`]})]}),(0,n.jsxs)(t.tr,{children:[(0,n.jsxs)(t.td,{children:[(0,n.jsx)(t.code,{children:`tooltip-delay`}),` (delay before hiding)`]}),(0,n.jsxs)(t.td,{children:[(0,n.jsx)(t.code,{children:`hideDelay`}),` (the old name still works)`]})]}),(0,n.jsxs)(t.tr,{children:[(0,n.jsx)(t.td,{children:(0,n.jsx)(t.code,{children:`tooltip-offset`})}),(0,n.jsxs)(t.td,{children:[(0,n.jsx)(t.code,{children:`tooltipOffset`}),` (the old name still works)`]})]}),(0,n.jsxs)(t.tr,{children:[(0,n.jsxs)(t.td,{children:[(0,n.jsx)(t.code,{children:`tooltip-duration`}),`, default 3000`]}),(0,n.jsxs)(t.td,{children:[(0,n.jsx)(t.code,{children:`life`}),`, default 0 — `,(0,n.jsx)(t.strong,{children:`a tooltip no longer closes by itself`}),` (the old name still works)`]})]}),(0,n.jsxs)(t.tr,{children:[(0,n.jsx)(t.td,{children:`No arrow`}),(0,n.jsxs)(t.td,{children:[`An arrow by default (`,(0,n.jsx)(t.code,{children:`[tooltipArrow]="false"`}),` removes it)`]})]}),(0,n.jsxs)(t.tr,{children:[(0,n.jsx)(t.td,{children:(0,n.jsx)(t.code,{children:`[strategy]`})}),(0,n.jsxs)(t.td,{children:[`Removed: always `,(0,n.jsx)(t.code,{children:`fixed`}),`, in the top layer`]})]}),(0,n.jsxs)(t.tr,{children:[(0,n.jsxs)(t.td,{children:[(0,n.jsx)(t.code,{children:`.tooltip`}),` class styled by the application`]}),(0,n.jsx)(t.td,{children:`Styled by the library, from galactik tokens`})]}),(0,n.jsxs)(t.tr,{children:[(0,n.jsxs)(t.td,{children:[`Appended to the closest `,(0,n.jsx)(t.code,{children:`<dialog>`}),` or `,(0,n.jsx)(t.code,{children:`body`})]}),(0,n.jsx)(t.td,{children:`Always in the top layer, above dialogs`})]}),(0,n.jsxs)(t.tr,{children:[(0,n.jsxs)(t.td,{children:[(0,n.jsx)(t.code,{children:`document`}),` scroll listener never removed`]}),(0,n.jsx)(t.td,{children:`Listeners live only while the tooltip is open`})]})]})]}),`
`,(0,n.jsx)(t.h2,{id:`pitfalls`,children:`Pitfalls`}),`
`,(0,n.jsxs)(i,{children:[(0,n.jsx)(r,{title:`A tooltip does not appear on a disabled button`,children:(0,n.jsxs)(t.p,{children:[`A disabled `,(0,n.jsx)(t.code,{children:`<button>`}),` receives no pointer events in most browsers, so nothing opens the tooltip. Put the
directive on a wrapper element, or use `,(0,n.jsx)(t.code,{children:`aria-disabled="true"`}),` instead of `,(0,n.jsx)(t.code,{children:`disabled`}),`.`]})}),(0,n.jsx)(r,{title:`Pressing Escape closed the tooltip but I expected it to close my dialog too`,children:(0,n.jsxs)(t.p,{children:[`By design: the first `,(0,n.jsx)(t.code,{children:`Escape`}),` dismisses the tooltip and is `,(0,n.jsx)(t.code,{children:`preventDefault`}),`-ed, so the native `,(0,n.jsx)(t.code,{children:`cancel`}),` of the
`,(0,n.jsx)(t.code,{children:`<dialog>`}),` does not fire; a second `,(0,n.jsx)(t.code,{children:`Escape`}),` closes the dialog. Set `,(0,n.jsx)(t.code,{children:`[hideOnEscape]="false"`}),` to opt out.`]})}),(0,n.jsx)(r,{title:`The tooltip disappears before the pointer reaches it`,children:(0,n.jsxs)(t.p,{children:[`With `,(0,n.jsx)(t.code,{children:`autoHide`}),` off the tooltip closes the moment the pointer leaves the host, so it cannot be hovered.
Leave `,(0,n.jsx)(t.code,{children:`autoHide`}),` on (the default): a 100 ms grace lets the pointer cross the gap.`]})}),(0,n.jsx)(r,{title:`Tooltip text is read twice, or not at all`,children:(0,n.jsxs)(t.p,{children:[`The tooltip is a `,(0,n.jsx)(t.em,{children:`description`}),`. If the element has no accessible name, add an `,(0,n.jsx)(t.code,{children:`aria-label`}),` (an icon-only
button), and do not repeat the same text in both: a screen reader reads the name, then the description.`]})}),(0,n.jsx)(r,{title:`A tooltip on a cut-off text never opens from the keyboard`,children:(0,n.jsxs)(t.p,{children:[`A tooltip opens on the focus of its host. A label inside a list row or a card is not focusable — the row is — so
the keyboard never reaches the tooltip, and a sighted keyboard user would never read the cut part. Do not move the
tooltip to the focusable row either: its `,(0,n.jsx)(t.code,{children:`aria-describedby`}),` would make a screen reader read the label twice. Lift
the cut while the row has the focus instead, for instance `,(0,n.jsx)(t.code,{children:`in-focus-visible:line-clamp-none`}),` (and
`,(0,n.jsx)(t.code,{children:`in-focus-visible:whitespace-normal`}),` on a one-line `,(0,n.jsx)(t.code,{children:`truncate`}),`). The full text is always in the DOM: a screen
reader reads it whole whether or not it is cut on screen.`]})}),(0,n.jsx)(r,{title:`Not supported on this browser`,children:(0,n.jsxs)(t.p,{children:[`The tooltip uses the native Popover API, like `,(0,n.jsx)(t.a,{href:`/galactik/overlay/popover`,children:`Popover`}),`: Chrome 114+, Edge 114+, Safari 17+,
Firefox 125+. Without it the tooltip is still positioned, but without the top layer.`]})})]}),`
`,(0,n.jsx)(t.h2,{id:`whats-next`,children:`What's next`}),`
`,(0,n.jsxs)(s,{children:[(0,n.jsx)(o,{title:`Floating panel`,href:`/galactik/overlay/floating-panel`,children:(0,n.jsx)(t.p,{children:`The positioning helper the tooltip is placed with.`})}),(0,n.jsx)(o,{title:`Popover`,href:`/galactik/overlay/popover`,children:(0,n.jsx)(t.p,{children:`For floating content the user must read or interact with.`})})]})]})}function c(e={}){let{wrapper:t}=e.components||{};return t?(0,n.jsx)(t,{...e,children:(0,n.jsx)(s,{...e})}):s(e)}function l(e,t){throw Error(`Expected `+(t?`component`:`object`)+" `"+e+"` to be defined: you likely forgot to import, pass, or provide it.")}export{i as _markdown,c as default,r as frontmatter,a as structuredData,o as toc};