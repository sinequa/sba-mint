import{r as e}from"./rolldown-runtime-XKyaHtl9.js";import{t}from"./jsx-runtime-LKYXHABd.js";var n=e(t()),r={title:`SwipeAction`,description:`Reveal an action when the user drags a row sideways with a finger — the touch counterpart of an action that only shows on hover.`,icon:`MoveHorizontal`},i=`

\`<SwipeAction>\` wraps a row and lets a finger drag it to the left or to the right: a coloured layer with the action
appears under it, and releasing the row past a threshold triggers the action (the iOS Mail gesture). It is what stands in
for a hover-only action on a touch screen, where nothing hovers.

<Callout title="A swipe is a shortcut, never the only way">
  A hidden gesture does not exist for a screen reader or a switch user. Keep the action reachable by a visible button
  (\`pointer-coarse:sr-only\` once the swipe replaces it for a sighted finger), and give the row its keyboard path as before.
</Callout>

## Minimal example [#minimal-example]

<CodeSample id="swipe-action-basic" title="A row deleted by a swipe to the left">
  <Lang value="angular">
    \`\`\`ts title="sample.component.ts"
    import { Component, signal } from "@angular/core";
    import { SwipeActionComponent, XMarkIcon } from "@sinequa/galactik";

    @Component({
      selector: "sample-component",
      imports: [SwipeActionComponent, XMarkIcon],
      template: \`
        @for (item of items(); track item) {
          <SwipeAction endEnabled (swipedEnd)="remove(item)" contentClass="flex items-center bg-(--layer-page-layer) p-3">
            <span swipeActionEnd><XMarkIcon /> Delete</span>
            <span class="flex-1">{{ item }}</span>
            <button type="button" class="pointer-coarse:sr-only" (click)="remove(item)">Delete</button>
          </SwipeAction>
        }
      \`,
    })
    export class SampleComponent {
      protected readonly items = signal(["Quarterly results", "Hiring plan", "Roadmap"]);

      protected remove(item: string): void {
        this.items.update(list => list.filter(entry => entry !== item));
      }
    }
    \`\`\`
  </Lang>
</CodeSample>

## How it works [#how-it-works]

<Mermaid
  svg="<svg xmlns=&#x22;http://www.w3.org/2000/svg&#x22; viewBox=&#x22;0 0 545.4459999999999 505&#x22; width=&#x22;545.4459999999999&#x22; height=&#x22;505&#x22; style=&#x22;--bg:var(--color-fd-card);--fg:var(--color-fd-foreground);--line:var(--color-fd-muted-foreground);--accent:var(--color-fd-primary);--muted:var(--color-fd-muted-foreground);--surface:var(--color-fd-secondary);--border:color-mix(in oklab, var(--color-fd-muted-foreground) 70%, var(--color-fd-border))&#x22;>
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
<line class=&#x22;lifeline&#x22; data-actor=&#x22;F&#x22; x1=&#x22;70&#x22; y1=&#x22;70&#x22; x2=&#x22;70&#x22; y2=&#x22;475&#x22; stroke=&#x22;var(--_line)&#x22; stroke-width=&#x22;0.75&#x22; stroke-dasharray=&#x22;6 4&#x22; />
<line class=&#x22;lifeline&#x22; data-actor=&#x22;S&#x22; x1=&#x22;210&#x22; y1=&#x22;70&#x22; x2=&#x22;210&#x22; y2=&#x22;475&#x22; stroke=&#x22;var(--_line)&#x22; stroke-width=&#x22;0.75&#x22; stroke-dasharray=&#x22;6 4&#x22; />
<line class=&#x22;lifeline&#x22; data-actor=&#x22;C&#x22; x1=&#x22;350.64&#x22; y1=&#x22;70&#x22; x2=&#x22;350.64&#x22; y2=&#x22;475&#x22; stroke=&#x22;var(--_line)&#x22; stroke-width=&#x22;0.75&#x22; stroke-dasharray=&#x22;6 4&#x22; />
<g class=&#x22;message&#x22; data-from=&#x22;F&#x22; data-to=&#x22;S&#x22; data-label=&#x22;pointerdown&#x22; data-line-style=&#x22;solid&#x22; data-arrow-head=&#x22;filled&#x22; data-self=&#x22;false&#x22;>
  <line x1=&#x22;70&#x22; y1=&#x22;90&#x22; x2=&#x22;210&#x22; y2=&#x22;90&#x22; stroke=&#x22;var(--_line)&#x22; stroke-width=&#x22;1&#x22; marker-end=&#x22;url(#seq-arrow)&#x22; />
  <text x=&#x22;140&#x22; y=&#x22;80&#x22; font-size=&#x22;11&#x22; text-anchor=&#x22;middle&#x22; font-weight=&#x22;400&#x22; fill=&#x22;var(--_text-muted)&#x22; dy=&#x22;3.8499999999999996&#x22;>pointerdown</text>
</g>
<g class=&#x22;message&#x22; data-from=&#x22;F&#x22; data-to=&#x22;S&#x22; data-label=&#x22;pointermove, 8px&#x22; data-line-style=&#x22;solid&#x22; data-arrow-head=&#x22;filled&#x22; data-self=&#x22;false&#x22;>
  <line x1=&#x22;70&#x22; y1=&#x22;130&#x22; x2=&#x22;210&#x22; y2=&#x22;130&#x22; stroke=&#x22;var(--_line)&#x22; stroke-width=&#x22;1&#x22; marker-end=&#x22;url(#seq-arrow)&#x22; />
  <text x=&#x22;140&#x22; y=&#x22;120&#x22; font-size=&#x22;11&#x22; text-anchor=&#x22;middle&#x22; font-weight=&#x22;400&#x22; fill=&#x22;var(--_text-muted)&#x22; dy=&#x22;3.8499999999999996&#x22;>pointermove, 8px</text>
</g>
<g class=&#x22;message&#x22; data-from=&#x22;S&#x22; data-to=&#x22;S&#x22; data-label=&#x22;horizontal or vertical?&#x22; data-line-style=&#x22;solid&#x22; data-arrow-head=&#x22;filled&#x22; data-self=&#x22;true&#x22;>
  <polyline points=&#x22;210,170 240,170 240,190 210,190&#x22; fill=&#x22;none&#x22; stroke=&#x22;var(--_line)&#x22; stroke-width=&#x22;1&#x22; marker-end=&#x22;url(#seq-arrow)&#x22; />
  <text x=&#x22;248&#x22; y=&#x22;180&#x22; font-size=&#x22;11&#x22; text-anchor=&#x22;start&#x22; font-weight=&#x22;400&#x22; fill=&#x22;var(--_text-muted)&#x22; dy=&#x22;3.8499999999999996&#x22;>horizontal or vertical?</text>
</g>
<g class=&#x22;message&#x22; data-from=&#x22;S&#x22; data-to=&#x22;S&#x22; data-label=&#x22;horizontal, capture the pointer, the row follows&#x22; data-line-style=&#x22;solid&#x22; data-arrow-head=&#x22;filled&#x22; data-self=&#x22;true&#x22;>
  <polyline points=&#x22;210,255 240,255 240,275 210,275&#x22; fill=&#x22;none&#x22; stroke=&#x22;var(--_line)&#x22; stroke-width=&#x22;1&#x22; marker-end=&#x22;url(#seq-arrow)&#x22; />
  <text x=&#x22;248&#x22; y=&#x22;265&#x22; font-size=&#x22;11&#x22; text-anchor=&#x22;start&#x22; font-weight=&#x22;400&#x22; fill=&#x22;var(--_text-muted)&#x22; dy=&#x22;3.8499999999999996&#x22;>horizontal, capture the pointer, the row follows</text>
</g>
<g class=&#x22;message&#x22; data-from=&#x22;F&#x22; data-to=&#x22;S&#x22; data-label=&#x22;pointerup past the threshold&#x22; data-line-style=&#x22;solid&#x22; data-arrow-head=&#x22;filled&#x22; data-self=&#x22;false&#x22;>
  <line x1=&#x22;70&#x22; y1=&#x22;325&#x22; x2=&#x22;210&#x22; y2=&#x22;325&#x22; stroke=&#x22;var(--_line)&#x22; stroke-width=&#x22;1&#x22; marker-end=&#x22;url(#seq-arrow)&#x22; />
  <text x=&#x22;140&#x22; y=&#x22;315&#x22; font-size=&#x22;11&#x22; text-anchor=&#x22;middle&#x22; font-weight=&#x22;400&#x22; fill=&#x22;var(--_text-muted)&#x22; dy=&#x22;3.8499999999999996&#x22;>pointerup past the threshold</text>
</g>
<g class=&#x22;message&#x22; data-from=&#x22;S&#x22; data-to=&#x22;C&#x22; data-label=&#x22;swipedEnd or swipedStart&#x22; data-line-style=&#x22;solid&#x22; data-arrow-head=&#x22;filled&#x22; data-self=&#x22;false&#x22;>
  <line x1=&#x22;210&#x22; y1=&#x22;365&#x22; x2=&#x22;350.64&#x22; y2=&#x22;365&#x22; stroke=&#x22;var(--_line)&#x22; stroke-width=&#x22;1&#x22; marker-end=&#x22;url(#seq-arrow)&#x22; />
  <text x=&#x22;280.32&#x22; y=&#x22;355&#x22; font-size=&#x22;11&#x22; text-anchor=&#x22;middle&#x22; font-weight=&#x22;400&#x22; fill=&#x22;var(--_text-muted)&#x22; dy=&#x22;3.8499999999999996&#x22;>swipedEnd or swipedStart</text>
</g>
<g class=&#x22;message&#x22; data-from=&#x22;S&#x22; data-to=&#x22;S&#x22; data-label=&#x22;the row slides back, the click of the release is swallowed&#x22; data-line-style=&#x22;solid&#x22; data-arrow-head=&#x22;filled&#x22; data-self=&#x22;true&#x22;>
  <polyline points=&#x22;210,405 240,405 240,425 210,425&#x22; fill=&#x22;none&#x22; stroke=&#x22;var(--_line)&#x22; stroke-width=&#x22;1&#x22; marker-end=&#x22;url(#seq-arrow)&#x22; />
  <text x=&#x22;248&#x22; y=&#x22;415&#x22; font-size=&#x22;11&#x22; text-anchor=&#x22;start&#x22; font-weight=&#x22;400&#x22; fill=&#x22;var(--_text-muted)&#x22; dy=&#x22;3.8499999999999996&#x22;>the row slides back, the click of the release is swallowed</text>
</g>
<g class=&#x22;note&#x22; data-position=&#x22;over&#x22; data-actors=&#x22;S&#x22;>
  <polygon points=&#x22;81.642,208 332.358,208 338.358,214 338.358,231 81.642,231&#x22; fill=&#x22;var(--bg)&#x22; stroke=&#x22;var(--_node-stroke)&#x22; stroke-width=&#x22;0.75&#x22; />
  <polygon points=&#x22;332.358,208 338.358,214 332.358,214&#x22; fill=&#x22;var(--_inner-stroke)&#x22; stroke=&#x22;var(--_node-stroke)&#x22; stroke-width=&#x22;0.75&#x22; />
  <text x=&#x22;210&#x22; y=&#x22;219.5&#x22; font-size=&#x22;11&#x22; text-anchor=&#x22;middle&#x22; font-weight=&#x22;400&#x22; fill=&#x22;var(--_text-muted)&#x22; dy=&#x22;3.8499999999999996&#x22;>vertical, the browser scrolls and the gesture ends</text>
</g>
<g class=&#x22;actor&#x22; data-id=&#x22;F&#x22; data-label=&#x22;Finger&#x22; data-type=&#x22;participant&#x22;>
  <rect x=&#x22;30&#x22; y=&#x22;30&#x22; width=&#x22;80&#x22; height=&#x22;40&#x22; rx=&#x22;4&#x22; ry=&#x22;4&#x22; fill=&#x22;var(--_node-fill)&#x22; stroke=&#x22;var(--_node-stroke)&#x22; stroke-width=&#x22;1&#x22; />
  <text x=&#x22;70&#x22; y=&#x22;50&#x22; font-size=&#x22;13&#x22; text-anchor=&#x22;middle&#x22; font-weight=&#x22;500&#x22; fill=&#x22;var(--_text)&#x22; dy=&#x22;4.55&#x22;>Finger</text>
</g>
<g class=&#x22;actor&#x22; data-id=&#x22;S&#x22; data-label=&#x22;SwipeAction&#x22; data-type=&#x22;participant&#x22;>
  <rect x=&#x22;156.716&#x22; y=&#x22;30&#x22; width=&#x22;106.568&#x22; height=&#x22;40&#x22; rx=&#x22;4&#x22; ry=&#x22;4&#x22; fill=&#x22;var(--_node-fill)&#x22; stroke=&#x22;var(--_node-stroke)&#x22; stroke-width=&#x22;1&#x22; />
  <text x=&#x22;210&#x22; y=&#x22;50&#x22; font-size=&#x22;13&#x22; text-anchor=&#x22;middle&#x22; font-weight=&#x22;500&#x22; fill=&#x22;var(--_text)&#x22; dy=&#x22;4.55&#x22;>SwipeAction</text>
</g>
<g class=&#x22;actor&#x22; data-id=&#x22;C&#x22; data-label=&#x22;Consumer&#x22; data-type=&#x22;participant&#x22;>
  <rect x=&#x22;303.284&#x22; y=&#x22;30&#x22; width=&#x22;94.712&#x22; height=&#x22;40&#x22; rx=&#x22;4&#x22; ry=&#x22;4&#x22; fill=&#x22;var(--_node-fill)&#x22; stroke=&#x22;var(--_node-stroke)&#x22; stroke-width=&#x22;1&#x22; />
  <text x=&#x22;350.64&#x22; y=&#x22;50&#x22; font-size=&#x22;13&#x22; text-anchor=&#x22;middle&#x22; font-weight=&#x22;500&#x22; fill=&#x22;var(--_text)&#x22; dy=&#x22;4.55&#x22;>Consumer</text>
</g>
</svg>"
  chart="sequenceDiagram
    participant F as Finger
    participant S as SwipeAction
    participant C as Consumer
    F->>S: pointerdown
    F->>S: pointermove, 8px
    S->>S: horizontal or vertical?
    Note over S: vertical, the browser scrolls and the gesture ends
    S->>S: horizontal, capture the pointer, the row follows
    F->>S: pointerup past the threshold
    S->>C: swipedEnd or swipedStart
    S->>S: the row slides back, the click of the release is swallowed"
/>

* **Only a finger or a pen** drives it (\`pointerType\` other than \`mouse\`): with a mouse the row keeps its hover actions,
  and selecting text by dragging is untouched.
* **A vertical drag is the browser's.** The host sets \`touch-action: pan-y\`, so a list still scrolls, and a gesture that
  starts vertical is dropped for good.
* **The layers are as wide as the space the drag frees**, pinned to their edge: they never sit behind the row, so the
  row needs no opaque background of its own to hide them.
* **The host is invisible to assistive technologies** (\`role="none"\`): put a \`<SwipeAction>\` between a \`List\` and its
  \`ListItem\` and the row is still announced as an option, with its description.
* **A direction that is not enabled does not move at all** — the row does not give way to the left if only \`startEnabled\`
  is set.
* **The release does not click.** The click the browser fires under the finger after a drag is swallowed, so a swipe never
  opens the row it deletes.
* Past the threshold the layer turns solid (white text on the full colour of its tone) and the action grows a little: the layer carries \`data-armed\`, so a release now triggers it. Pulling back under the threshold disarms it.
* The row slides back after every release, whether or not it triggered: the consumer decides what the action does (remove
  the item, toggle a favourite) and the row is re-rendered from there.

## Recipes [#recipes]

### Two actions, one per direction [#two-actions-one-per-direction]

<CodeSample id="swipe-action-both" title="Favourite to the right, delete to the left">
  <Lang value="angular">
    \`\`\`ts title="sample.component.ts"
    import { Component } from "@angular/core";
    import { StarIcon, SwipeActionComponent, XMarkIcon } from "@sinequa/galactik";

    @Component({
      selector: "sample-component",
      imports: [SwipeActionComponent, StarIcon, XMarkIcon],
      template: \`
        <SwipeAction
          startEnabled
          endEnabled
          startTone="warning"
          endTone="error"
          (swipedStart)="favorite()"
          (swipedEnd)="remove()"
          contentClass="flex items-center bg-(--layer-page-layer) p-3">
          <span swipeActionStart><StarIcon /> Favourite</span>
          <span swipeActionEnd><XMarkIcon /> Delete</span>
          <span>Quarterly results</span>
        </SwipeAction>
      \`,
    })
    export class SampleComponent {
      protected favorite(): void {}
      protected remove(): void {}
    }
    \`\`\`
  </Lang>
</CodeSample>

By convention the **left** swipe (\`end\`) is the destructive one, as on iOS, and the **right** swipe (\`start\`) the
positive one. \`startTone\` / \`endTone\` take \`success\`, \`warning\`, \`error\` or \`accent\`, all galactik tokens.

### Only on a touch screen [#only-on-a-touch-screen]

\`SwipeAction\` is inert with a mouse, so it can wrap the row on every device. What changes under a finger is the visible
button, which the swipe replaces:

\`\`\`html
<button class="pointer-coarse:sr-only" (click)="remove()">Delete</button>
\`\`\`

Keep it in the DOM (\`sr-only\`), not \`hidden\`: a screen reader on a tablet still needs it.

### A row that must not swipe [#a-row-that-must-not-swipe]

Set \`[disabled]="true"\`, or leave both \`*Enabled\` inputs off. The host then drops \`touch-action\` too.

## Options [#options]

<TypeTable
  type="{
  startEnabled: { type: &#x22;boolean&#x22;, default: &#x22;false&#x22;, description: &#x22;Allows a drag to the right, which reveals the \`[swipeActionStart]\` slot.&#x22; },
  endEnabled: { type: &#x22;boolean&#x22;, default: &#x22;false&#x22;, description: &#x22;Allows a drag to the left, which reveals the \`[swipeActionEnd]\` slot.&#x22; },
  startTone: { type: &#x22;'success' | 'warning' | 'error' | 'accent'&#x22;, default: &#x22;'success'&#x22;, description: &#x22;Colour of the layer a drag to the right reveals.&#x22; },
  endTone: { type: &#x22;'success' | 'warning' | 'error' | 'accent'&#x22;, default: &#x22;'error'&#x22;, description: &#x22;Colour of the layer a drag to the left reveals.&#x22; },
  threshold: { type: &#x22;number&#x22;, default: &#x22;96&#x22;, description: &#x22;Distance in px past which releasing the row triggers the action.&#x22; },
  disabled: { type: &#x22;boolean&#x22;, default: &#x22;false&#x22;, description: &#x22;Turns the gesture off, \`touch-action\` included.&#x22; },
  contentClass: { type: &#x22;string&#x22;, description: &#x22;Classes of the layer that slides: the layout of the row, its hover colours, its background.&#x22; },
  class: { type: &#x22;string&#x22;, description: &#x22;Classes merged on the host.&#x22; },
  swipedStart: { type: &#x22;OutputEmitterRef<void>&#x22;, description: &#x22;The row was released past the threshold after a drag to the right.&#x22; },
  swipedEnd: { type: &#x22;OutputEmitterRef<void>&#x22;, description: &#x22;The row was released past the threshold after a drag to the left.&#x22; },
}"
/>

## Pitfalls [#pitfalls]

<Accordions>
  <Accordion title="The row slides but nothing reveals">
    The slot is projected by its attribute: \`<span swipeActionEnd>\` for a drag to the left, \`<span swipeActionStart>\` for a drag
    to the right. A slot with no matching \`*Enabled\` input is not rendered at all.
  </Accordion>

  <Accordion title="A tap on the row after a swipe does nothing">
    The click that follows a drag is swallowed on purpose, for 400ms at most. If the finger left the row and no click came, the
    swallow ends by itself and the next tap is a genuine one.
  </Accordion>

  <Accordion title="A unit test cannot drive the swipe">
    JSDOM has no layout: \`clientWidth\` is 0, so the row is not clamped, and \`setPointerCapture\` may be missing. Dispatch
    \`pointerdown\`, \`pointermove\` and \`pointerup\` events with \`pointerType: "touch"\` and assert on the emitted output.
  </Accordion>
</Accordions>

## What's next [#whats-next]

<Cards>
  <Card title="Breakpoint observer" href="/galactik/integration/breakpoint-observer">
    \`isTouch()\` and \`provideInputModality()\`: how the library tells a finger from a mouse.
  </Card>

  <Card title="Sortable" href="/galactik/layout/sortable">
    The other gesture of a list: reorder it by drag and drop or from the keyboard.
  </Card>
</Cards>
`,a={contents:[{heading:void 0,content:`\`<SwipeAction>\` wraps a row and lets a finger drag it to the left or to the right: a coloured layer with the action
appears under it, and releasing the row past a threshold triggers the action (the iOS Mail gesture). It is what stands in
for a hover-only action on a touch screen, where nothing hovers.`},{heading:void 0,content:"A hidden gesture does not exist for a screen reader or a switch user. Keep the action reachable by a visible button\n(`pointer-coarse:sr-only` once the swipe replaces it for a sighted finger), and give the row its keyboard path as before."},{heading:`how-it-works`,content:"**Only a finger or a pen** drives it (`pointerType` other than `mouse`): with a mouse the row keeps its hover actions,\nand selecting text by dragging is untouched."},{heading:`how-it-works`,content:"**A vertical drag is the browser's.** The host sets `touch-action: pan-y`, so a list still scrolls, and a gesture that\nstarts vertical is dropped for good."},{heading:`how-it-works`,content:`**The layers are as wide as the space the drag frees**, pinned to their edge: they never sit behind the row, so the
row needs no opaque background of its own to hide them.`},{heading:`how-it-works`,content:'**The host is invisible to assistive technologies** (`role="none"`): put a `<SwipeAction>` between a `List` and its\n`ListItem` and the row is still announced as an option, with its description.'},{heading:`how-it-works`,content:"**A direction that is not enabled does not move at all** — the row does not give way to the left if only `startEnabled`\nis set."},{heading:`how-it-works`,content:`**The release does not click.** The click the browser fires under the finger after a drag is swallowed, so a swipe never
opens the row it deletes.`},{heading:`how-it-works`,content:"Past the threshold the layer turns solid (white text on the full colour of its tone) and the action grows a little: the layer carries `data-armed`, so a release now triggers it. Pulling back under the threshold disarms it."},{heading:`how-it-works`,content:`The row slides back after every release, whether or not it triggered: the consumer decides what the action does (remove
the item, toggle a favourite) and the row is re-rendered from there.`},{heading:`two-actions-one-per-direction`,content:"By convention the **left** swipe (`end`) is the destructive one, as on iOS, and the **right** swipe (`start`) the\npositive one. `startTone` / `endTone` take `success`, `warning`, `error` or `accent`, all galactik tokens."},{heading:`only-on-a-touch-screen`,content:"`SwipeAction` is inert with a mouse, so it can wrap the row on every device. What changes under a finger is the visible\nbutton, which the swipe replaces:"},{heading:`only-on-a-touch-screen`,content:"Keep it in the DOM (`sr-only`), not `hidden`: a screen reader on a tablet still needs it."},{heading:`a-row-that-must-not-swipe`,content:'Set `[disabled]="true"`, or leave both `*Enabled` inputs off. The host then drops `touch-action` too.'},{heading:`options`,content:`<TypeTable
  type="{
  startEnabled: { type: &#x22;boolean&#x22;, default: &#x22;false&#x22;, description: &#x22;Allows a drag to the right, which reveals the \`[swipeActionStart]\` slot.&#x22; },
  endEnabled: { type: &#x22;boolean&#x22;, default: &#x22;false&#x22;, description: &#x22;Allows a drag to the left, which reveals the \`[swipeActionEnd]\` slot.&#x22; },
  startTone: { type: &#x22;'success' | 'warning' | 'error' | 'accent'&#x22;, default: &#x22;'success'&#x22;, description: &#x22;Colour of the layer a drag to the right reveals.&#x22; },
  endTone: { type: &#x22;'success' | 'warning' | 'error' | 'accent'&#x22;, default: &#x22;'error'&#x22;, description: &#x22;Colour of the layer a drag to the left reveals.&#x22; },
  threshold: { type: &#x22;number&#x22;, default: &#x22;96&#x22;, description: &#x22;Distance in px past which releasing the row triggers the action.&#x22; },
  disabled: { type: &#x22;boolean&#x22;, default: &#x22;false&#x22;, description: &#x22;Turns the gesture off, \`touch-action\` included.&#x22; },
  contentClass: { type: &#x22;string&#x22;, description: &#x22;Classes of the layer that slides: the layout of the row, its hover colours, its background.&#x22; },
  class: { type: &#x22;string&#x22;, description: &#x22;Classes merged on the host.&#x22; },
  swipedStart: { type: &#x22;OutputEmitterRef<void>&#x22;, description: &#x22;The row was released past the threshold after a drag to the right.&#x22; },
  swipedEnd: { type: &#x22;OutputEmitterRef<void>&#x22;, description: &#x22;The row was released past the threshold after a drag to the left.&#x22; },
}"
/>`},{heading:`pitfalls`,content:"The slot is projected by its attribute: `<span swipeActionEnd>` for a drag to the left, `<span swipeActionStart>` for a drag\nto the right. A slot with no matching `*Enabled` input is not rendered at all."},{heading:`pitfalls`,content:`The click that follows a drag is swallowed on purpose, for 400ms at most. If the finger left the row and no click came, the
swallow ends by itself and the next tap is a genuine one.`},{heading:`pitfalls`,content:'JSDOM has no layout: `clientWidth` is 0, so the row is not clamped, and `setPointerCapture` may be missing. Dispatch\n`pointerdown`, `pointermove` and `pointerup` events with `pointerType: "touch"` and assert on the emitted output.'},{heading:`whats-next`,content:"`isTouch()` and `provideInputModality()`: how the library tells a finger from a mouse."},{heading:`whats-next`,content:`The other gesture of a list: reorder it by drag and drop or from the keyboard.`}],headings:[{id:`minimal-example`,content:`Minimal example`},{id:`how-it-works`,content:`How it works`},{id:`recipes`,content:`Recipes`},{id:`two-actions-one-per-direction`,content:`Two actions, one per direction`},{id:`only-on-a-touch-screen`,content:`Only on a touch screen`},{id:`a-row-that-must-not-swipe`,content:`A row that must not swipe`},{id:`options`,content:`Options`},{id:`pitfalls`,content:`Pitfalls`},{id:`whats-next`,content:`What's next`}]},o=[{depth:2,url:`#minimal-example`,title:(0,n.jsx)(n.Fragment,{children:`Minimal example`})},{depth:2,url:`#how-it-works`,title:(0,n.jsx)(n.Fragment,{children:`How it works`})},{depth:2,url:`#recipes`,title:(0,n.jsx)(n.Fragment,{children:`Recipes`})},{depth:3,url:`#two-actions-one-per-direction`,title:(0,n.jsx)(n.Fragment,{children:`Two actions, one per direction`})},{depth:3,url:`#only-on-a-touch-screen`,title:(0,n.jsx)(n.Fragment,{children:`Only on a touch screen`})},{depth:3,url:`#a-row-that-must-not-swipe`,title:(0,n.jsx)(n.Fragment,{children:`A row that must not swipe`})},{depth:2,url:`#options`,title:(0,n.jsx)(n.Fragment,{children:`Options`})},{depth:2,url:`#pitfalls`,title:(0,n.jsx)(n.Fragment,{children:`Pitfalls`})},{depth:2,url:`#whats-next`,title:(0,n.jsx)(n.Fragment,{children:`What's next`})}];function s(e){let t={code:`code`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,pre:`pre`,span:`span`,strong:`strong`,ul:`ul`,...e.components},{Accordion:r,Accordions:i,Callout:a,Card:o,Cards:s,CodeSample:c,Lang:u,Mermaid:d,TypeTable:f}=t;return r||l(`Accordion`,!0),i||l(`Accordions`,!0),a||l(`Callout`,!0),o||l(`Card`,!0),s||l(`Cards`,!0),c||l(`CodeSample`,!0),u||l(`Lang`,!0),d||l(`Mermaid`,!0),f||l(`TypeTable`,!0),(0,n.jsxs)(n.Fragment,{children:[(0,n.jsxs)(t.p,{children:[(0,n.jsx)(t.code,{children:`<SwipeAction>`}),` wraps a row and lets a finger drag it to the left or to the right: a coloured layer with the action
appears under it, and releasing the row past a threshold triggers the action (the iOS Mail gesture). It is what stands in
for a hover-only action on a touch screen, where nothing hovers.`]}),`
`,(0,n.jsx)(a,{title:`A swipe is a shortcut, never the only way`,children:(0,n.jsxs)(t.p,{children:[`A hidden gesture does not exist for a screen reader or a switch user. Keep the action reachable by a visible button
(`,(0,n.jsx)(t.code,{children:`pointer-coarse:sr-only`}),` once the swipe replaces it for a sighted finger), and give the row its keyboard path as before.`]})}),`
`,(0,n.jsx)(t.h2,{id:`minimal-example`,children:`Minimal example`}),`
`,(0,n.jsx)(c,{id:`swipe-action-basic`,title:`A row deleted by a swipe to the left`,children:(0,n.jsx)(u,{value:`angular`,children:(0,n.jsx)(n.Fragment,{children:(0,n.jsx)(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-light":`#24292e`,"--shiki-dark":`#e1e4e8`,"--shiki-light-bg":`#fff`,"--shiki-dark-bg":`#24292e`},tabIndex:`0`,title:`sample.component.ts`,icon:`<svg viewBox="0 0 24 24"><path d="M1.125 0C.502 0 0 .502 0 1.125v21.75C0 23.498.502 24 1.125 24h21.75c.623 0 1.125-.502 1.125-1.125V1.125C24 .502 23.498 0 22.875 0zm17.363 9.75c.612 0 1.154.037 1.627.111a6.38 6.38 0 0 1 1.306.34v2.458a3.95 3.95 0 0 0-.643-.361 5.093 5.093 0 0 0-.717-.26 5.453 5.453 0 0 0-1.426-.2c-.3 0-.573.028-.819.086a2.1 2.1 0 0 0-.623.242c-.17.104-.3.229-.393.374a.888.888 0 0 0-.14.49c0 .196.053.373.156.529.104.156.252.304.443.444s.423.276.696.41c.273.135.582.274.926.416.47.197.892.407 1.266.628.374.222.695.473.963.753.268.279.472.598.614.957.142.359.214.776.214 1.253 0 .657-.125 1.21-.373 1.656a3.033 3.033 0 0 1-1.012 1.085 4.38 4.38 0 0 1-1.487.596c-.566.12-1.163.18-1.79.18a9.916 9.916 0 0 1-1.84-.164 5.544 5.544 0 0 1-1.512-.493v-2.63a5.033 5.033 0 0 0 3.237 1.2c.333 0 .624-.03.872-.09.249-.06.456-.144.623-.25.166-.108.29-.234.373-.38a1.023 1.023 0 0 0-.074-1.089 2.12 2.12 0 0 0-.537-.5 5.597 5.597 0 0 0-.807-.444 27.72 27.72 0 0 0-1.007-.436c-.918-.383-1.602-.852-2.053-1.405-.45-.553-.676-1.222-.676-2.005 0-.614.123-1.141.369-1.582.246-.441.58-.804 1.004-1.089a4.494 4.494 0 0 1 1.47-.629 7.536 7.536 0 0 1 1.77-.201zm-15.113.188h9.563v2.166H9.506v9.646H6.789v-9.646H3.375z" fill="currentColor" /></svg>`,children:(0,n.jsxs)(t.code,{children:[(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`import`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` { Component, signal } `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`from`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:` "@angular/core"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`;`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`import`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` { SwipeActionComponent, XMarkIcon } `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`from`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:` "@sinequa/galactik"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`;`})]}),`
`,(0,n.jsx)(t.span,{className:`line`}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`@`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:`Component`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`({`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`  selector: `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`"sample-component"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`,`})]}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`  imports: [SwipeActionComponent, XMarkIcon],`})}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`  template: `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:"`"})]}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`    @for (item of items(); track item) {`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`      <SwipeAction endEnabled (swipedEnd)="remove(item)" contentClass="flex items-center bg-(--layer-page-layer) p-3">`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`        <span swipeActionEnd><XMarkIcon /> Delete</span>`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`        <span class="flex-1">{{ item }}</span>`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`        <button type="button" class="pointer-coarse:sr-only" (click)="remove(item)">Delete</button>`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`      </SwipeAction>`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`    }`})}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:"  `"}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`,`})]}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`})`})}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`export`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:` class`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:` SampleComponent`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` {`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`  protected`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:` readonly`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#E36209`,"--shiki-dark":`#FFAB70`},children:` items`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:` =`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:` signal`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`([`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`"Quarterly results"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`, `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`"Hiring plan"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`, `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`"Roadmap"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`]);`})]}),`
`,(0,n.jsx)(t.span,{className:`line`}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`  protected`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:` remove`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`(`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#E36209`,"--shiki-dark":`#FFAB70`},children:`item`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`:`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#005CC5`,"--shiki-dark":`#79B8FF`},children:` string`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`)`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`:`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#005CC5`,"--shiki-dark":`#79B8FF`},children:` void`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` {`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#005CC5`,"--shiki-dark":`#79B8FF`},children:`    this`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`.items.`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:`update`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`(`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#E36209`,"--shiki-dark":`#FFAB70`},children:`list`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:` =>`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` list.`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:`filter`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`(`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#E36209`,"--shiki-dark":`#FFAB70`},children:`entry`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:` =>`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` entry `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`!==`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` item));`})]}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`  }`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`}`})})]})})})})}),`
`,(0,n.jsx)(t.h2,{id:`how-it-works`,children:`How it works`}),`
`,(0,n.jsx)(d,{svg:`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 545.4459999999999 505" width="545.4459999999999" height="505" style="--bg:var(--color-fd-card);--fg:var(--color-fd-foreground);--line:var(--color-fd-muted-foreground);--accent:var(--color-fd-primary);--muted:var(--color-fd-muted-foreground);--surface:var(--color-fd-secondary);--border:color-mix(in oklab, var(--color-fd-muted-foreground) 70%, var(--color-fd-border))">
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
<line class="lifeline" data-actor="F" x1="70" y1="70" x2="70" y2="475" stroke="var(--_line)" stroke-width="0.75" stroke-dasharray="6 4" />
<line class="lifeline" data-actor="S" x1="210" y1="70" x2="210" y2="475" stroke="var(--_line)" stroke-width="0.75" stroke-dasharray="6 4" />
<line class="lifeline" data-actor="C" x1="350.64" y1="70" x2="350.64" y2="475" stroke="var(--_line)" stroke-width="0.75" stroke-dasharray="6 4" />
<g class="message" data-from="F" data-to="S" data-label="pointerdown" data-line-style="solid" data-arrow-head="filled" data-self="false">
  <line x1="70" y1="90" x2="210" y2="90" stroke="var(--_line)" stroke-width="1" marker-end="url(#seq-arrow)" />
  <text x="140" y="80" font-size="11" text-anchor="middle" font-weight="400" fill="var(--_text-muted)" dy="3.8499999999999996">pointerdown</text>
</g>
<g class="message" data-from="F" data-to="S" data-label="pointermove, 8px" data-line-style="solid" data-arrow-head="filled" data-self="false">
  <line x1="70" y1="130" x2="210" y2="130" stroke="var(--_line)" stroke-width="1" marker-end="url(#seq-arrow)" />
  <text x="140" y="120" font-size="11" text-anchor="middle" font-weight="400" fill="var(--_text-muted)" dy="3.8499999999999996">pointermove, 8px</text>
</g>
<g class="message" data-from="S" data-to="S" data-label="horizontal or vertical?" data-line-style="solid" data-arrow-head="filled" data-self="true">
  <polyline points="210,170 240,170 240,190 210,190" fill="none" stroke="var(--_line)" stroke-width="1" marker-end="url(#seq-arrow)" />
  <text x="248" y="180" font-size="11" text-anchor="start" font-weight="400" fill="var(--_text-muted)" dy="3.8499999999999996">horizontal or vertical?</text>
</g>
<g class="message" data-from="S" data-to="S" data-label="horizontal, capture the pointer, the row follows" data-line-style="solid" data-arrow-head="filled" data-self="true">
  <polyline points="210,255 240,255 240,275 210,275" fill="none" stroke="var(--_line)" stroke-width="1" marker-end="url(#seq-arrow)" />
  <text x="248" y="265" font-size="11" text-anchor="start" font-weight="400" fill="var(--_text-muted)" dy="3.8499999999999996">horizontal, capture the pointer, the row follows</text>
</g>
<g class="message" data-from="F" data-to="S" data-label="pointerup past the threshold" data-line-style="solid" data-arrow-head="filled" data-self="false">
  <line x1="70" y1="325" x2="210" y2="325" stroke="var(--_line)" stroke-width="1" marker-end="url(#seq-arrow)" />
  <text x="140" y="315" font-size="11" text-anchor="middle" font-weight="400" fill="var(--_text-muted)" dy="3.8499999999999996">pointerup past the threshold</text>
</g>
<g class="message" data-from="S" data-to="C" data-label="swipedEnd or swipedStart" data-line-style="solid" data-arrow-head="filled" data-self="false">
  <line x1="210" y1="365" x2="350.64" y2="365" stroke="var(--_line)" stroke-width="1" marker-end="url(#seq-arrow)" />
  <text x="280.32" y="355" font-size="11" text-anchor="middle" font-weight="400" fill="var(--_text-muted)" dy="3.8499999999999996">swipedEnd or swipedStart</text>
</g>
<g class="message" data-from="S" data-to="S" data-label="the row slides back, the click of the release is swallowed" data-line-style="solid" data-arrow-head="filled" data-self="true">
  <polyline points="210,405 240,405 240,425 210,425" fill="none" stroke="var(--_line)" stroke-width="1" marker-end="url(#seq-arrow)" />
  <text x="248" y="415" font-size="11" text-anchor="start" font-weight="400" fill="var(--_text-muted)" dy="3.8499999999999996">the row slides back, the click of the release is swallowed</text>
</g>
<g class="note" data-position="over" data-actors="S">
  <polygon points="81.642,208 332.358,208 338.358,214 338.358,231 81.642,231" fill="var(--bg)" stroke="var(--_node-stroke)" stroke-width="0.75" />
  <polygon points="332.358,208 338.358,214 332.358,214" fill="var(--_inner-stroke)" stroke="var(--_node-stroke)" stroke-width="0.75" />
  <text x="210" y="219.5" font-size="11" text-anchor="middle" font-weight="400" fill="var(--_text-muted)" dy="3.8499999999999996">vertical, the browser scrolls and the gesture ends</text>
</g>
<g class="actor" data-id="F" data-label="Finger" data-type="participant">
  <rect x="30" y="30" width="80" height="40" rx="4" ry="4" fill="var(--_node-fill)" stroke="var(--_node-stroke)" stroke-width="1" />
  <text x="70" y="50" font-size="13" text-anchor="middle" font-weight="500" fill="var(--_text)" dy="4.55">Finger</text>
</g>
<g class="actor" data-id="S" data-label="SwipeAction" data-type="participant">
  <rect x="156.716" y="30" width="106.568" height="40" rx="4" ry="4" fill="var(--_node-fill)" stroke="var(--_node-stroke)" stroke-width="1" />
  <text x="210" y="50" font-size="13" text-anchor="middle" font-weight="500" fill="var(--_text)" dy="4.55">SwipeAction</text>
</g>
<g class="actor" data-id="C" data-label="Consumer" data-type="participant">
  <rect x="303.284" y="30" width="94.712" height="40" rx="4" ry="4" fill="var(--_node-fill)" stroke="var(--_node-stroke)" stroke-width="1" />
  <text x="350.64" y="50" font-size="13" text-anchor="middle" font-weight="500" fill="var(--_text)" dy="4.55">Consumer</text>
</g>
</svg>`,chart:`sequenceDiagram
    participant F as Finger
    participant S as SwipeAction
    participant C as Consumer
    F->>S: pointerdown
    F->>S: pointermove, 8px
    S->>S: horizontal or vertical?
    Note over S: vertical, the browser scrolls and the gesture ends
    S->>S: horizontal, capture the pointer, the row follows
    F->>S: pointerup past the threshold
    S->>C: swipedEnd or swipedStart
    S->>S: the row slides back, the click of the release is swallowed`}),`
`,(0,n.jsxs)(t.ul,{children:[`
`,(0,n.jsxs)(t.li,{children:[(0,n.jsx)(t.strong,{children:`Only a finger or a pen`}),` drives it (`,(0,n.jsx)(t.code,{children:`pointerType`}),` other than `,(0,n.jsx)(t.code,{children:`mouse`}),`): with a mouse the row keeps its hover actions,
and selecting text by dragging is untouched.`]}),`
`,(0,n.jsxs)(t.li,{children:[(0,n.jsx)(t.strong,{children:`A vertical drag is the browser's.`}),` The host sets `,(0,n.jsx)(t.code,{children:`touch-action: pan-y`}),`, so a list still scrolls, and a gesture that
starts vertical is dropped for good.`]}),`
`,(0,n.jsxs)(t.li,{children:[(0,n.jsx)(t.strong,{children:`The layers are as wide as the space the drag frees`}),`, pinned to their edge: they never sit behind the row, so the
row needs no opaque background of its own to hide them.`]}),`
`,(0,n.jsxs)(t.li,{children:[(0,n.jsx)(t.strong,{children:`The host is invisible to assistive technologies`}),` (`,(0,n.jsx)(t.code,{children:`role="none"`}),`): put a `,(0,n.jsx)(t.code,{children:`<SwipeAction>`}),` between a `,(0,n.jsx)(t.code,{children:`List`}),` and its
`,(0,n.jsx)(t.code,{children:`ListItem`}),` and the row is still announced as an option, with its description.`]}),`
`,(0,n.jsxs)(t.li,{children:[(0,n.jsx)(t.strong,{children:`A direction that is not enabled does not move at all`}),` — the row does not give way to the left if only `,(0,n.jsx)(t.code,{children:`startEnabled`}),`
is set.`]}),`
`,(0,n.jsxs)(t.li,{children:[(0,n.jsx)(t.strong,{children:`The release does not click.`}),` The click the browser fires under the finger after a drag is swallowed, so a swipe never
opens the row it deletes.`]}),`
`,(0,n.jsxs)(t.li,{children:[`Past the threshold the layer turns solid (white text on the full colour of its tone) and the action grows a little: the layer carries `,(0,n.jsx)(t.code,{children:`data-armed`}),`, so a release now triggers it. Pulling back under the threshold disarms it.`]}),`
`,(0,n.jsx)(t.li,{children:`The row slides back after every release, whether or not it triggered: the consumer decides what the action does (remove
the item, toggle a favourite) and the row is re-rendered from there.`}),`
`]}),`
`,(0,n.jsx)(t.h2,{id:`recipes`,children:`Recipes`}),`
`,(0,n.jsx)(t.h3,{id:`two-actions-one-per-direction`,children:`Two actions, one per direction`}),`
`,(0,n.jsx)(c,{id:`swipe-action-both`,title:`Favourite to the right, delete to the left`,children:(0,n.jsx)(u,{value:`angular`,children:(0,n.jsx)(n.Fragment,{children:(0,n.jsx)(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-light":`#24292e`,"--shiki-dark":`#e1e4e8`,"--shiki-light-bg":`#fff`,"--shiki-dark-bg":`#24292e`},tabIndex:`0`,title:`sample.component.ts`,icon:`<svg viewBox="0 0 24 24"><path d="M1.125 0C.502 0 0 .502 0 1.125v21.75C0 23.498.502 24 1.125 24h21.75c.623 0 1.125-.502 1.125-1.125V1.125C24 .502 23.498 0 22.875 0zm17.363 9.75c.612 0 1.154.037 1.627.111a6.38 6.38 0 0 1 1.306.34v2.458a3.95 3.95 0 0 0-.643-.361 5.093 5.093 0 0 0-.717-.26 5.453 5.453 0 0 0-1.426-.2c-.3 0-.573.028-.819.086a2.1 2.1 0 0 0-.623.242c-.17.104-.3.229-.393.374a.888.888 0 0 0-.14.49c0 .196.053.373.156.529.104.156.252.304.443.444s.423.276.696.41c.273.135.582.274.926.416.47.197.892.407 1.266.628.374.222.695.473.963.753.268.279.472.598.614.957.142.359.214.776.214 1.253 0 .657-.125 1.21-.373 1.656a3.033 3.033 0 0 1-1.012 1.085 4.38 4.38 0 0 1-1.487.596c-.566.12-1.163.18-1.79.18a9.916 9.916 0 0 1-1.84-.164 5.544 5.544 0 0 1-1.512-.493v-2.63a5.033 5.033 0 0 0 3.237 1.2c.333 0 .624-.03.872-.09.249-.06.456-.144.623-.25.166-.108.29-.234.373-.38a1.023 1.023 0 0 0-.074-1.089 2.12 2.12 0 0 0-.537-.5 5.597 5.597 0 0 0-.807-.444 27.72 27.72 0 0 0-1.007-.436c-.918-.383-1.602-.852-2.053-1.405-.45-.553-.676-1.222-.676-2.005 0-.614.123-1.141.369-1.582.246-.441.58-.804 1.004-1.089a4.494 4.494 0 0 1 1.47-.629 7.536 7.536 0 0 1 1.77-.201zm-15.113.188h9.563v2.166H9.506v9.646H6.789v-9.646H3.375z" fill="currentColor" /></svg>`,children:(0,n.jsxs)(t.code,{children:[(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`import`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` { Component } `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`from`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:` "@angular/core"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`;`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`import`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` { StarIcon, SwipeActionComponent, XMarkIcon } `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`from`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:` "@sinequa/galactik"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`;`})]}),`
`,(0,n.jsx)(t.span,{className:`line`}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`@`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:`Component`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`({`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`  selector: `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`"sample-component"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`,`})]}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`  imports: [SwipeActionComponent, StarIcon, XMarkIcon],`})}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`  template: `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:"`"})]}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`    <SwipeAction`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`      startEnabled`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`      endEnabled`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`      startTone="warning"`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`      endTone="error"`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`      (swipedStart)="favorite()"`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`      (swipedEnd)="remove()"`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`      contentClass="flex items-center bg-(--layer-page-layer) p-3">`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`      <span swipeActionStart><StarIcon /> Favourite</span>`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`      <span swipeActionEnd><XMarkIcon /> Delete</span>`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`      <span>Quarterly results</span>`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`    </SwipeAction>`})}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:"  `"}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`,`})]}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`})`})}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`export`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:` class`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:` SampleComponent`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` {`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`  protected`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:` favorite`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`()`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`:`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#005CC5`,"--shiki-dark":`#79B8FF`},children:` void`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` {}`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`  protected`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:` remove`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`()`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`:`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#005CC5`,"--shiki-dark":`#79B8FF`},children:` void`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` {}`})]}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`}`})})]})})})})}),`
`,(0,n.jsxs)(t.p,{children:[`By convention the `,(0,n.jsx)(t.strong,{children:`left`}),` swipe (`,(0,n.jsx)(t.code,{children:`end`}),`) is the destructive one, as on iOS, and the `,(0,n.jsx)(t.strong,{children:`right`}),` swipe (`,(0,n.jsx)(t.code,{children:`start`}),`) the
positive one. `,(0,n.jsx)(t.code,{children:`startTone`}),` / `,(0,n.jsx)(t.code,{children:`endTone`}),` take `,(0,n.jsx)(t.code,{children:`success`}),`, `,(0,n.jsx)(t.code,{children:`warning`}),`, `,(0,n.jsx)(t.code,{children:`error`}),` or `,(0,n.jsx)(t.code,{children:`accent`}),`, all galactik tokens.`]}),`
`,(0,n.jsx)(t.h3,{id:`only-on-a-touch-screen`,children:`Only on a touch screen`}),`
`,(0,n.jsxs)(t.p,{children:[(0,n.jsx)(t.code,{children:`SwipeAction`}),` is inert with a mouse, so it can wrap the row on every device. What changes under a finger is the visible
button, which the swipe replaces:`]}),`
`,(0,n.jsx)(n.Fragment,{children:(0,n.jsx)(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-light":`#24292e`,"--shiki-dark":`#e1e4e8`,"--shiki-light-bg":`#fff`,"--shiki-dark-bg":`#24292e`},tabIndex:`0`,icon:`<svg viewBox="0 0 24 24"><path d="M 6,1 C 4.354992,1 3,2.354992 3,4 v 16 c 0,1.645008 1.354992,3 3,3 h 12 c 1.645008,0 3,-1.354992 3,-3 V 8 7 A 1.0001,1.0001 0 0 0 20.707031,6.2929687 l -5,-5 A 1.0001,1.0001 0 0 0 15,1 h -1 z m 0,2 h 7 v 3 c 0,1.645008 1.354992,3 3,3 h 3 v 11 c 0,0.564129 -0.435871,1 -1,1 H 6 C 5.4358712,21 5,20.564129 5,20 V 4 C 5,3.4358712 5.4358712,3 6,3 Z M 15,3.4140625 18.585937,7 H 16 C 15.435871,7 15,6.5641288 15,6 Z" fill="currentColor" /></svg>`,children:(0,n.jsx)(t.code,{children:(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`<`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#22863A`,"--shiki-dark":`#85E89D`},children:`button`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:` class`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`=`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`"pointer-coarse:sr-only"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:` (click)`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`=`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`"remove()"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`>Delete</`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#22863A`,"--shiki-dark":`#85E89D`},children:`button`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`>`})]})})})}),`
`,(0,n.jsxs)(t.p,{children:[`Keep it in the DOM (`,(0,n.jsx)(t.code,{children:`sr-only`}),`), not `,(0,n.jsx)(t.code,{children:`hidden`}),`: a screen reader on a tablet still needs it.`]}),`
`,(0,n.jsx)(t.h3,{id:`a-row-that-must-not-swipe`,children:`A row that must not swipe`}),`
`,(0,n.jsxs)(t.p,{children:[`Set `,(0,n.jsx)(t.code,{children:`[disabled]="true"`}),`, or leave both `,(0,n.jsx)(t.code,{children:`*Enabled`}),` inputs off. The host then drops `,(0,n.jsx)(t.code,{children:`touch-action`}),` too.`]}),`
`,(0,n.jsx)(t.h2,{id:`options`,children:`Options`}),`
`,(0,n.jsx)(f,{type:{startEnabled:{type:`boolean`,default:`false`,description:"Allows a drag to the right, which reveals the `[swipeActionStart]` slot."},endEnabled:{type:`boolean`,default:`false`,description:"Allows a drag to the left, which reveals the `[swipeActionEnd]` slot."},startTone:{type:`'success' | 'warning' | 'error' | 'accent'`,default:`'success'`,description:`Colour of the layer a drag to the right reveals.`},endTone:{type:`'success' | 'warning' | 'error' | 'accent'`,default:`'error'`,description:`Colour of the layer a drag to the left reveals.`},threshold:{type:`number`,default:`96`,description:`Distance in px past which releasing the row triggers the action.`},disabled:{type:`boolean`,default:`false`,description:"Turns the gesture off, `touch-action` included."},contentClass:{type:`string`,description:`Classes of the layer that slides: the layout of the row, its hover colours, its background.`},class:{type:`string`,description:`Classes merged on the host.`},swipedStart:{type:`OutputEmitterRef<void>`,description:`The row was released past the threshold after a drag to the right.`},swipedEnd:{type:`OutputEmitterRef<void>`,description:`The row was released past the threshold after a drag to the left.`}}}),`
`,(0,n.jsx)(t.h2,{id:`pitfalls`,children:`Pitfalls`}),`
`,(0,n.jsxs)(i,{children:[(0,n.jsx)(r,{title:`The row slides but nothing reveals`,children:(0,n.jsxs)(t.p,{children:[`The slot is projected by its attribute: `,(0,n.jsx)(t.code,{children:`<span swipeActionEnd>`}),` for a drag to the left, `,(0,n.jsx)(t.code,{children:`<span swipeActionStart>`}),` for a drag
to the right. A slot with no matching `,(0,n.jsx)(t.code,{children:`*Enabled`}),` input is not rendered at all.`]})}),(0,n.jsx)(r,{title:`A tap on the row after a swipe does nothing`,children:(0,n.jsx)(t.p,{children:`The click that follows a drag is swallowed on purpose, for 400ms at most. If the finger left the row and no click came, the
swallow ends by itself and the next tap is a genuine one.`})}),(0,n.jsx)(r,{title:`A unit test cannot drive the swipe`,children:(0,n.jsxs)(t.p,{children:[`JSDOM has no layout: `,(0,n.jsx)(t.code,{children:`clientWidth`}),` is 0, so the row is not clamped, and `,(0,n.jsx)(t.code,{children:`setPointerCapture`}),` may be missing. Dispatch
`,(0,n.jsx)(t.code,{children:`pointerdown`}),`, `,(0,n.jsx)(t.code,{children:`pointermove`}),` and `,(0,n.jsx)(t.code,{children:`pointerup`}),` events with `,(0,n.jsx)(t.code,{children:`pointerType: "touch"`}),` and assert on the emitted output.`]})})]}),`
`,(0,n.jsx)(t.h2,{id:`whats-next`,children:`What's next`}),`
`,(0,n.jsxs)(s,{children:[(0,n.jsx)(o,{title:`Breakpoint observer`,href:`/galactik/integration/breakpoint-observer`,children:(0,n.jsxs)(t.p,{children:[(0,n.jsx)(t.code,{children:`isTouch()`}),` and `,(0,n.jsx)(t.code,{children:`provideInputModality()`}),`: how the library tells a finger from a mouse.`]})}),(0,n.jsx)(o,{title:`Sortable`,href:`/galactik/layout/sortable`,children:(0,n.jsx)(t.p,{children:`The other gesture of a list: reorder it by drag and drop or from the keyboard.`})})]})]})}function c(e={}){let{wrapper:t}=e.components||{};return t?(0,n.jsx)(t,{...e,children:(0,n.jsx)(s,{...e})}):s(e)}function l(e,t){throw Error(`Expected `+(t?`component`:`object`)+" `"+e+"` to be defined: you likely forgot to import, pass, or provide it.")}export{i as _markdown,c as default,r as frontmatter,a as structuredData,o as toc};