import{r as e}from"./rolldown-runtime-XKyaHtl9.js";import{t}from"./jsx-runtime-LKYXHABd.js";var n=e(t()),r={title:`Sortable`,description:`Let the user reorder a list by dragging its items, or from the keyboard with Alt and the arrow keys, with the browser's own drag and drop.`,icon:`ArrowDownUp`},i=`

\`SortableDirective\` (\`[sortable]\`) makes the items of a list reorderable by drag and drop, and from the keyboard with
<kbd>Alt</kbd> + <kbd>↑</kbd> / <kbd>↓</kbd>. \`SortableItemDirective\` (\`[sortableItem]\`) marks each element. The
directive owns the gesture, not the data: it reports the new order through \`(reorder)\`, and the consumer keeps — and
saves — the list.

<Callout title="Concept — the order shown, and the order given">
  \`sortable.items()\` is the order **shown**: the list you gave, or, while an item is dragged, the order a drop would
  give. Render from it, not from your own list, and the other items make room for the dragged one as the pointer moves.
  The list you gave only changes when you adopt what \`(reorder)\` reports.
</Callout>

## Minimal example [#minimal-example]

<CodeSample id="sortable-basic" title="A list of steps the user reorders">
  <Lang value="angular">
    \`\`\`ts title="sample.component.ts"
    import { Component, signal } from "@angular/core";
    import { SortableDirective, SortableItemDirective } from "@sinequa/galactik";

    @Component({
      selector: "sample-component",
      imports: [SortableDirective, SortableItemDirective],
      template: \`
        <ul [sortable]="steps()" #sortable="sortable" (reorder)="steps.set($event)">
          @for (step of sortable.items(); track step) {
            <li
              [sortableItem]="step"
              tabindex="0"
              class="data-dragging:border-dashed data-dragging:*:invisible">
              {{ step }}
            </li>
          }
        </ul>
      \`,
    })
    export class SampleComponent {
      protected readonly steps = signal(["Collect", "Index", "Search", "Review"]);
    }
    \`\`\`
  </Lang>
</CodeSample>

Track the \`@for\` by the item itself: the elements are moved, not recreated, which is what lets them slide and keep
the keyboard focus. The element being dragged carries \`data-dragging\` — style it as the placeholder of the slot the
item will land in (\`data-dragging:border-dashed\`, and \`data-dragging:*:invisible\` to empty it).

## How it works [#how-it-works]

<Mermaid
  svg="<svg xmlns=&#x22;http://www.w3.org/2000/svg&#x22; viewBox=&#x22;0 0 651.588 610&#x22; width=&#x22;651.588&#x22; height=&#x22;610&#x22; style=&#x22;--bg:var(--color-fd-card);--fg:var(--color-fd-foreground);--line:var(--color-fd-muted-foreground);--accent:var(--color-fd-primary);--muted:var(--color-fd-muted-foreground);--surface:var(--color-fd-secondary);--border:color-mix(in oklab, var(--color-fd-muted-foreground) 70%, var(--color-fd-border))&#x22;>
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
<line class=&#x22;lifeline&#x22; data-actor=&#x22;U&#x22; x1=&#x22;70&#x22; y1=&#x22;70&#x22; x2=&#x22;70&#x22; y2=&#x22;580&#x22; stroke=&#x22;var(--_line)&#x22; stroke-width=&#x22;0.75&#x22; stroke-dasharray=&#x22;6 4&#x22; />
<line class=&#x22;lifeline&#x22; data-actor=&#x22;I&#x22; x1=&#x22;210&#x22; y1=&#x22;70&#x22; x2=&#x22;210&#x22; y2=&#x22;580&#x22; stroke=&#x22;var(--_line)&#x22; stroke-width=&#x22;0.75&#x22; stroke-dasharray=&#x22;6 4&#x22; />
<line class=&#x22;lifeline&#x22; data-actor=&#x22;S&#x22; x1=&#x22;350&#x22; y1=&#x22;70&#x22; x2=&#x22;350&#x22; y2=&#x22;580&#x22; stroke=&#x22;var(--_line)&#x22; stroke-width=&#x22;0.75&#x22; stroke-dasharray=&#x22;6 4&#x22; />
<line class=&#x22;lifeline&#x22; data-actor=&#x22;C&#x22; x1=&#x22;490&#x22; y1=&#x22;70&#x22; x2=&#x22;490&#x22; y2=&#x22;580&#x22; stroke=&#x22;var(--_line)&#x22; stroke-width=&#x22;0.75&#x22; stroke-dasharray=&#x22;6 4&#x22; />
<g class=&#x22;message&#x22; data-from=&#x22;U&#x22; data-to=&#x22;I&#x22; data-label=&#x22;dragstart&#x22; data-line-style=&#x22;solid&#x22; data-arrow-head=&#x22;filled&#x22; data-self=&#x22;false&#x22;>
  <line x1=&#x22;70&#x22; y1=&#x22;90&#x22; x2=&#x22;210&#x22; y2=&#x22;90&#x22; stroke=&#x22;var(--_line)&#x22; stroke-width=&#x22;1&#x22; marker-end=&#x22;url(#seq-arrow)&#x22; />
  <text x=&#x22;140&#x22; y=&#x22;80&#x22; font-size=&#x22;11&#x22; text-anchor=&#x22;middle&#x22; font-weight=&#x22;400&#x22; fill=&#x22;var(--_text-muted)&#x22; dy=&#x22;3.8499999999999996&#x22;>dragstart</text>
</g>
<g class=&#x22;message&#x22; data-from=&#x22;I&#x22; data-to=&#x22;S&#x22; data-label=&#x22;startDrag&#x22; data-line-style=&#x22;solid&#x22; data-arrow-head=&#x22;filled&#x22; data-self=&#x22;false&#x22;>
  <line x1=&#x22;210&#x22; y1=&#x22;130&#x22; x2=&#x22;350&#x22; y2=&#x22;130&#x22; stroke=&#x22;var(--_line)&#x22; stroke-width=&#x22;1&#x22; marker-end=&#x22;url(#seq-arrow)&#x22; />
  <text x=&#x22;280&#x22; y=&#x22;120&#x22; font-size=&#x22;11&#x22; text-anchor=&#x22;middle&#x22; font-weight=&#x22;400&#x22; fill=&#x22;var(--_text-muted)&#x22; dy=&#x22;3.8499999999999996&#x22;>startDrag</text>
</g>
<g class=&#x22;message&#x22; data-from=&#x22;S&#x22; data-to=&#x22;S&#x22; data-label=&#x22;build the tilted copy, hide the browser's image&#x22; data-line-style=&#x22;solid&#x22; data-arrow-head=&#x22;filled&#x22; data-self=&#x22;true&#x22;>
  <polyline points=&#x22;350,170 380,170 380,190 350,190&#x22; fill=&#x22;none&#x22; stroke=&#x22;var(--_line)&#x22; stroke-width=&#x22;1&#x22; marker-end=&#x22;url(#seq-arrow)&#x22; />
  <text x=&#x22;388&#x22; y=&#x22;180&#x22; font-size=&#x22;11&#x22; text-anchor=&#x22;start&#x22; font-weight=&#x22;400&#x22; fill=&#x22;var(--_text-muted)&#x22; dy=&#x22;3.8499999999999996&#x22;>build the tilted copy, hide the browser&#39;s image</text>
</g>
<g class=&#x22;message&#x22; data-from=&#x22;U&#x22; data-to=&#x22;I&#x22; data-label=&#x22;dragover another item&#x22; data-line-style=&#x22;solid&#x22; data-arrow-head=&#x22;filled&#x22; data-self=&#x22;false&#x22;>
  <line x1=&#x22;70&#x22; y1=&#x22;240&#x22; x2=&#x22;210&#x22; y2=&#x22;240&#x22; stroke=&#x22;var(--_line)&#x22; stroke-width=&#x22;1&#x22; marker-end=&#x22;url(#seq-arrow)&#x22; />
  <text x=&#x22;140&#x22; y=&#x22;230&#x22; font-size=&#x22;11&#x22; text-anchor=&#x22;middle&#x22; font-weight=&#x22;400&#x22; fill=&#x22;var(--_text-muted)&#x22; dy=&#x22;3.8499999999999996&#x22;>dragover another item</text>
</g>
<g class=&#x22;message&#x22; data-from=&#x22;I&#x22; data-to=&#x22;S&#x22; data-label=&#x22;dragOver&#x22; data-line-style=&#x22;solid&#x22; data-arrow-head=&#x22;filled&#x22; data-self=&#x22;false&#x22;>
  <line x1=&#x22;210&#x22; y1=&#x22;280&#x22; x2=&#x22;350&#x22; y2=&#x22;280&#x22; stroke=&#x22;var(--_line)&#x22; stroke-width=&#x22;1&#x22; marker-end=&#x22;url(#seq-arrow)&#x22; />
  <text x=&#x22;280&#x22; y=&#x22;270&#x22; font-size=&#x22;11&#x22; text-anchor=&#x22;middle&#x22; font-weight=&#x22;400&#x22; fill=&#x22;var(--_text-muted)&#x22; dy=&#x22;3.8499999999999996&#x22;>dragOver</text>
</g>
<g class=&#x22;message&#x22; data-from=&#x22;S&#x22; data-to=&#x22;S&#x22; data-label=&#x22;items() becomes the preview, the others slide&#x22; data-line-style=&#x22;solid&#x22; data-arrow-head=&#x22;filled&#x22; data-self=&#x22;true&#x22;>
  <polyline points=&#x22;350,320 380,320 380,340 350,340&#x22; fill=&#x22;none&#x22; stroke=&#x22;var(--_line)&#x22; stroke-width=&#x22;1&#x22; marker-end=&#x22;url(#seq-arrow)&#x22; />
  <text x=&#x22;388&#x22; y=&#x22;330&#x22; font-size=&#x22;11&#x22; text-anchor=&#x22;start&#x22; font-weight=&#x22;400&#x22; fill=&#x22;var(--_text-muted)&#x22; dy=&#x22;3.8499999999999996&#x22;>items() becomes the preview, the others slide</text>
</g>
<g class=&#x22;message&#x22; data-from=&#x22;U&#x22; data-to=&#x22;I&#x22; data-label=&#x22;drop&#x22; data-line-style=&#x22;solid&#x22; data-arrow-head=&#x22;filled&#x22; data-self=&#x22;false&#x22;>
  <line x1=&#x22;70&#x22; y1=&#x22;390&#x22; x2=&#x22;210&#x22; y2=&#x22;390&#x22; stroke=&#x22;var(--_line)&#x22; stroke-width=&#x22;1&#x22; marker-end=&#x22;url(#seq-arrow)&#x22; />
  <text x=&#x22;140&#x22; y=&#x22;380&#x22; font-size=&#x22;11&#x22; text-anchor=&#x22;middle&#x22; font-weight=&#x22;400&#x22; fill=&#x22;var(--_text-muted)&#x22; dy=&#x22;3.8499999999999996&#x22;>drop</text>
</g>
<g class=&#x22;message&#x22; data-from=&#x22;S&#x22; data-to=&#x22;C&#x22; data-label=&#x22;reorder with the new order&#x22; data-line-style=&#x22;solid&#x22; data-arrow-head=&#x22;filled&#x22; data-self=&#x22;false&#x22;>
  <line x1=&#x22;350&#x22; y1=&#x22;430&#x22; x2=&#x22;490&#x22; y2=&#x22;430&#x22; stroke=&#x22;var(--_line)&#x22; stroke-width=&#x22;1&#x22; marker-end=&#x22;url(#seq-arrow)&#x22; />
  <text x=&#x22;420&#x22; y=&#x22;420&#x22; font-size=&#x22;11&#x22; text-anchor=&#x22;middle&#x22; font-weight=&#x22;400&#x22; fill=&#x22;var(--_text-muted)&#x22; dy=&#x22;3.8499999999999996&#x22;>reorder with the new order</text>
</g>
<g class=&#x22;message&#x22; data-from=&#x22;C&#x22; data-to=&#x22;S&#x22; data-label=&#x22;sortable input receives the new order&#x22; data-line-style=&#x22;solid&#x22; data-arrow-head=&#x22;filled&#x22; data-self=&#x22;false&#x22;>
  <line x1=&#x22;490&#x22; y1=&#x22;470&#x22; x2=&#x22;350&#x22; y2=&#x22;470&#x22; stroke=&#x22;var(--_line)&#x22; stroke-width=&#x22;1&#x22; marker-end=&#x22;url(#seq-arrow)&#x22; />
  <text x=&#x22;420&#x22; y=&#x22;460&#x22; font-size=&#x22;11&#x22; text-anchor=&#x22;middle&#x22; font-weight=&#x22;400&#x22; fill=&#x22;var(--_text-muted)&#x22; dy=&#x22;3.8499999999999996&#x22;>sortable input receives the new order</text>
</g>
<g class=&#x22;message&#x22; data-from=&#x22;S&#x22; data-to=&#x22;S&#x22; data-label=&#x22;the copy settles in its slot, the preview is dropped&#x22; data-line-style=&#x22;solid&#x22; data-arrow-head=&#x22;filled&#x22; data-self=&#x22;true&#x22;>
  <polyline points=&#x22;350,510 380,510 380,530 350,530&#x22; fill=&#x22;none&#x22; stroke=&#x22;var(--_line)&#x22; stroke-width=&#x22;1&#x22; marker-end=&#x22;url(#seq-arrow)&#x22; />
  <text x=&#x22;388&#x22; y=&#x22;520&#x22; font-size=&#x22;11&#x22; text-anchor=&#x22;start&#x22; font-weight=&#x22;400&#x22; fill=&#x22;var(--_text-muted)&#x22; dy=&#x22;3.8499999999999996&#x22;>the copy settles in its slot, the preview is dropped</text>
</g>
<g class=&#x22;actor&#x22; data-id=&#x22;U&#x22; data-label=&#x22;User&#x22; data-type=&#x22;participant&#x22;>
  <rect x=&#x22;30&#x22; y=&#x22;30&#x22; width=&#x22;80&#x22; height=&#x22;40&#x22; rx=&#x22;4&#x22; ry=&#x22;4&#x22; fill=&#x22;var(--_node-fill)&#x22; stroke=&#x22;var(--_node-stroke)&#x22; stroke-width=&#x22;1&#x22; />
  <text x=&#x22;70&#x22; y=&#x22;50&#x22; font-size=&#x22;13&#x22; text-anchor=&#x22;middle&#x22; font-weight=&#x22;500&#x22; fill=&#x22;var(--_text)&#x22; dy=&#x22;4.55&#x22;>User</text>
</g>
<g class=&#x22;actor&#x22; data-id=&#x22;I&#x22; data-label=&#x22;sortableItem&#x22; data-type=&#x22;participant&#x22;>
  <rect x=&#x22;157.457&#x22; y=&#x22;30&#x22; width=&#x22;105.086&#x22; height=&#x22;40&#x22; rx=&#x22;4&#x22; ry=&#x22;4&#x22; fill=&#x22;var(--_node-fill)&#x22; stroke=&#x22;var(--_node-stroke)&#x22; stroke-width=&#x22;1&#x22; />
  <text x=&#x22;210&#x22; y=&#x22;50&#x22; font-size=&#x22;13&#x22; text-anchor=&#x22;middle&#x22; font-weight=&#x22;500&#x22; fill=&#x22;var(--_text)&#x22; dy=&#x22;4.55&#x22;>sortableItem</text>
</g>
<g class=&#x22;actor&#x22; data-id=&#x22;S&#x22; data-label=&#x22;sortable&#x22; data-type=&#x22;participant&#x22;>
  <rect x=&#x22;308.572&#x22; y=&#x22;30&#x22; width=&#x22;82.856&#x22; height=&#x22;40&#x22; rx=&#x22;4&#x22; ry=&#x22;4&#x22; fill=&#x22;var(--_node-fill)&#x22; stroke=&#x22;var(--_node-stroke)&#x22; stroke-width=&#x22;1&#x22; />
  <text x=&#x22;350&#x22; y=&#x22;50&#x22; font-size=&#x22;13&#x22; text-anchor=&#x22;middle&#x22; font-weight=&#x22;500&#x22; fill=&#x22;var(--_text)&#x22; dy=&#x22;4.55&#x22;>sortable</text>
</g>
<g class=&#x22;actor&#x22; data-id=&#x22;C&#x22; data-label=&#x22;Consumer&#x22; data-type=&#x22;participant&#x22;>
  <rect x=&#x22;442.644&#x22; y=&#x22;30&#x22; width=&#x22;94.712&#x22; height=&#x22;40&#x22; rx=&#x22;4&#x22; ry=&#x22;4&#x22; fill=&#x22;var(--_node-fill)&#x22; stroke=&#x22;var(--_node-stroke)&#x22; stroke-width=&#x22;1&#x22; />
  <text x=&#x22;490&#x22; y=&#x22;50&#x22; font-size=&#x22;13&#x22; text-anchor=&#x22;middle&#x22; font-weight=&#x22;500&#x22; fill=&#x22;var(--_text)&#x22; dy=&#x22;4.55&#x22;>Consumer</text>
</g>
</svg>"
  chart="sequenceDiagram
    participant U as User
    participant I as sortableItem
    participant S as sortable
    participant C as Consumer
    U->>I: dragstart
    I->>S: startDrag
    S->>S: build the tilted copy, hide the browser's image
    U->>I: dragover another item
    I->>S: dragOver
    S->>S: items() becomes the preview, the others slide
    U->>I: drop
    S->>C: reorder with the new order
    C->>S: sortable input receives the new order
    S->>S: the copy settles in its slot, the preview is dropped"
/>

The browser's own drag image is made invisible, and the copy that follows the pointer is drawn by the directive: a
clone of the dragged element, tilted by 3° (and by −3° when the pointer goes up), lifted by a shadow, and placed in
the top layer with the \`popover\` attribute — so it stays above a popover that hosts the list. A browser may flatten
the transform of a native drag image; a clone it does not draw cannot be flattened.

A drag that is abandoned — dropped outside the list, <kbd>Esc</kbd> — puts the items back, sends the copy home, and
emits nothing. With reduced motion requested (\`prefers-reduced-motion\`), the items and the copy do not animate.

## Recipes [#recipes]

### Telling a screen reader about a move [#telling-a-screen-reader-about-a-move]

The library translates nothing, so a keyboard move is silent until \`sortableAnnounce\` provides the sentence. It is
read through a live region the directive creates on the first move.

<CodeSample id="sortable-announce" title="Announce a keyboard move">
  <Lang value="angular">
    \`\`\`ts title="sample.component.ts"
    import { Component, signal } from "@angular/core";
    import { SortableDirective, SortableItemDirective } from "@sinequa/galactik";

    @Component({
      selector: "sample-component",
      imports: [SortableDirective, SortableItemDirective],
      template: \`
        <ul [sortable]="items()" #sortable="sortable" [sortableAnnounce]="announce" (reorder)="items.set($event)">
          @for (item of sortable.items(); track item) {
            <li [sortableItem]="item" tabindex="0">{{ item }}</li>
          }
        </ul>
      \`,
    })
    export class SampleComponent {
      protected readonly items = signal(["Security", "Performance", "Accessibility"]);

      protected readonly announce = (item: string, position: number, total: number) =>
        \`\${item} moved to position \${position} of \${total}\`;
    }
    \`\`\`
  </Lang>
</CodeSample>

### Saving the order [#saving-the-order]

Adopt the new order at once and put the previous one back if the request fails: the list shown follows the list
you gave, so a drop keeps its result on screen while the request is in flight.

<CodeSample id="sortable-save" title="An optimistic save">
  <Lang value="angular">
    \`\`\`ts title="sample.component.ts"
    import { Component, signal } from "@angular/core";
    import { SortableDirective, SortableItemDirective } from "@sinequa/galactik";

    @Component({
      selector: "sample-component",
      imports: [SortableDirective, SortableItemDirective],
      template: \`
        <ul [sortable]="items()" #sortable="sortable" (reorder)="save($event)">
          @for (item of sortable.items(); track item) {
            <li [sortableItem]="item" tabindex="0">{{ item }}</li>
          }
        </ul>
      \`,
    })
    export class SampleComponent {
      protected readonly items = signal(["Draft", "Review", "Approved"]);

      protected async save(next: string[]): Promise<void> {
        const previous = this.items();
        this.items.set(next);
        try {
          await fetch("/api/order", { method: "PUT", body: JSON.stringify(next) });
        } catch {
          this.items.set(previous);
        }
      }
    }
    \`\`\`
  </Lang>
</CodeSample>

### Turning it off [#turning-it-off]

\`sortableDisabled\` removes \`draggable\` and ignores the shortcut — for a list the user may not reorder right now.

<CodeSample id="sortable-disabled" title="A locked list">
  <Lang value="angular">
    \`\`\`ts title="sample.component.ts"
    import { Component, signal } from "@angular/core";
    import { SortableDirective, SortableItemDirective } from "@sinequa/galactik";

    @Component({
      selector: "sample-component",
      imports: [SortableDirective, SortableItemDirective],
      template: \`
        <ul [sortable]="items()" #sortable="sortable" [sortableDisabled]="locked()" (reorder)="items.set($event)">
          @for (item of sortable.items(); track item) {
            <li [sortableItem]="item" tabindex="0">{{ item }}</li>
          }
        </ul>
      \`,
    })
    export class SampleComponent {
      protected readonly items = signal(["Draft", "Review", "Approved"]);
      protected readonly locked = signal(true);
    }
    \`\`\`
  </Lang>
</CodeSample>

### Keeping one item in place [#keeping-one-item-in-place]

\`sortableItemDisabled\` keeps one item from being moved, by the pointer or the keyboard, while the others stay free.
They may still be dropped before or after it: a disabled item is not moved by the user, but its position shifts to
make room. It carries \`data-disabled\`: style it so that it is easy to tell from the others — a flat neutral
background, muted text, no hover, and no handle if the items have one.

<CodeSample id="sortable-item-disabled" title="One fixed item among free ones">
  <Lang value="angular">
    \`\`\`ts title="sample.component.ts"
    import { Component, signal } from "@angular/core";
    import { SortableDirective, SortableItemDirective } from "@sinequa/galactik";

    @Component({
      selector: "sample-component",
      imports: [SortableDirective, SortableItemDirective],
      template: \`
        <ul [sortable]="folders()" #sortable="sortable" (reorder)="folders.set($event)">
          @for (folder of sortable.items(); track folder) {
            <li
              [sortableItem]="folder"
              [sortableItemDisabled]="folder === 'Inbox'"
              tabindex="0"
              class="group not-data-disabled:hover:bg-(--bg-primary-lighter) data-disabled:cursor-default data-disabled:bg-(--bg-neutral-base) data-disabled:text-(--font-neutral-muted)">
              {{ folder }}
            </li>
          }
        </ul>
      \`,
    })
    export class SampleComponent {
      protected readonly folders = signal(["Inbox", "Projects", "Archive", "Drafts"]);
    }
    \`\`\`
  </Lang>
</CodeSample>

## Options [#options]

### SortableDirective [#sortabledirective]

<TypeTable
  type="{
  sortable: { type: &#x22;readonly T[]&#x22;, description: &#x22;The items, in their current order. Required.&#x22; },
  sortableDisabled: { type: &#x22;boolean&#x22;, default: &#x22;false&#x22;, description: &#x22;Turns the reordering off: nothing is draggable, the shortcut does nothing.&#x22; },
  sortableAnnounce: { type: &#x22;(item: T, position: number, total: number) => string&#x22;, description: &#x22;The sentence read to screen readers after a keyboard move. Without it, a move is silent.&#x22; },
  reorder: { type: &#x22;OutputEmitterRef<T[]>&#x22;, description: &#x22;The new order, on a drop that changes it and on a keyboard move. Never for an abandoned drag.&#x22; },
  items: { type: &#x22;Signal<readonly T[]>&#x22;, description: &#x22;The order to render: the given one, or the preview of the drop while an item is dragged.&#x22; },
  dragged: { type: &#x22;Signal<T | undefined>&#x22;, description: &#x22;The item being dragged, if any.&#x22; },
}"
/>

### SortableItemDirective [#sortableitemdirective]

<TypeTable
  type="{
  sortableItem: { type: &#x22;T&#x22;, description: &#x22;The item this element stands for — the same value as in the list given to sortable. Required.&#x22; },
  sortableItemDisabled: { type: &#x22;boolean&#x22;, default: &#x22;false&#x22;, description: &#x22;Keeps this item from being moved, by the pointer or the keyboard. The others stay free, and may be dropped before or after it.&#x22; },
}"
/>

The element also gets \`draggable="true"\` and \`aria-keyshortcuts="Alt+ArrowUp Alt+ArrowDown"\` (neither when it is disabled, or the list is), \`data-dragging\` while it is the one being dragged, and \`data-disabled\` when it cannot be moved.

## Pitfalls [#pitfalls]

<Accordions>
  <Accordion title="The items jump instead of sliding, or lose the focus after a keyboard move">
    The \`@for\` is tracked by something that changes when the order does (\`track $index\`, or a new object per render).
    The directive moves existing elements; give \`track\` the item itself.
  </Accordion>

  <Accordion title="The dropped item snaps back for an instant">
    The consumer keeps its own copy of the list and adopts the new order late (after a request). Adopt it in the
    \`(reorder)\` handler, synchronously, and roll it back on failure — the list shown follows the list given.
  </Accordion>

  <Accordion title="Alt + arrow does nothing inside a field of the item">
    Deliberate. The shortcut only works while the item itself has the focus: Alt + arrows inside an input or a button
    of the item are theirs.
  </Accordion>

  <Accordion title="Nothing can be reordered on a touch screen">
    A browser that does not start a native drag on touch leaves no way to reorder: the keyboard shortcut is the only
    alternative, and it is not available there either. Offer another control (move up and down buttons) where touch
    matters.
  </Accordion>
</Accordions>

## What's next [#whats-next]

<Cards>
  <Card title="Resizable" href="/galactik/layout/resizable">
    Panels whose boundary the user moves by dragging or arrowing a handle.
  </Card>
</Cards>
`,a={contents:[{heading:void 0,content:"`SortableDirective` (`[sortable]`) makes the items of a list reorderable by drag and drop, and from the keyboard with\nAlt + ↑ / ↓. `SortableItemDirective` (`[sortableItem]`) marks each element. The\ndirective owns the gesture, not the data: it reports the new order through `(reorder)`, and the consumer keeps — and\nsaves — the list."},{heading:void 0,content:"`sortable.items()` is the order **shown**: the list you gave, or, while an item is dragged, the order a drop would\ngive. Render from it, not from your own list, and the other items make room for the dragged one as the pointer moves.\nThe list you gave only changes when you adopt what `(reorder)` reports."},{heading:`minimal-example`,content:"Track the `@for` by the item itself: the elements are moved, not recreated, which is what lets them slide and keep\nthe keyboard focus. The element being dragged carries `data-dragging` — style it as the placeholder of the slot the\nitem will land in (`data-dragging:border-dashed`, and `data-dragging:*:invisible` to empty it)."},{heading:`how-it-works`,content:`The browser's own drag image is made invisible, and the copy that follows the pointer is drawn by the directive: a
clone of the dragged element, tilted by 3° (and by −3° when the pointer goes up), lifted by a shadow, and placed in
the top layer with the \`popover\` attribute — so it stays above a popover that hosts the list. A browser may flatten
the transform of a native drag image; a clone it does not draw cannot be flattened.`},{heading:`how-it-works`,content:"A drag that is abandoned — dropped outside the list, Esc — puts the items back, sends the copy home, and\nemits nothing. With reduced motion requested (`prefers-reduced-motion`), the items and the copy do not animate."},{heading:`telling-a-screen-reader-about-a-move`,content:"The library translates nothing, so a keyboard move is silent until `sortableAnnounce` provides the sentence. It is\nread through a live region the directive creates on the first move."},{heading:`saving-the-order`,content:`Adopt the new order at once and put the previous one back if the request fails: the list shown follows the list
you gave, so a drop keeps its result on screen while the request is in flight.`},{heading:`turning-it-off`,content:"`sortableDisabled` removes `draggable` and ignores the shortcut — for a list the user may not reorder right now."},{heading:`keeping-one-item-in-place`,content:"`sortableItemDisabled` keeps one item from being moved, by the pointer or the keyboard, while the others stay free.\nThey may still be dropped before or after it: a disabled item is not moved by the user, but its position shifts to\nmake room. It carries `data-disabled`: style it so that it is easy to tell from the others — a flat neutral\nbackground, muted text, no hover, and no handle if the items have one."},{heading:`sortabledirective`,content:`<TypeTable
  type="{
  sortable: { type: &#x22;readonly T[]&#x22;, description: &#x22;The items, in their current order. Required.&#x22; },
  sortableDisabled: { type: &#x22;boolean&#x22;, default: &#x22;false&#x22;, description: &#x22;Turns the reordering off: nothing is draggable, the shortcut does nothing.&#x22; },
  sortableAnnounce: { type: &#x22;(item: T, position: number, total: number) => string&#x22;, description: &#x22;The sentence read to screen readers after a keyboard move. Without it, a move is silent.&#x22; },
  reorder: { type: &#x22;OutputEmitterRef<T[]>&#x22;, description: &#x22;The new order, on a drop that changes it and on a keyboard move. Never for an abandoned drag.&#x22; },
  items: { type: &#x22;Signal<readonly T[]>&#x22;, description: &#x22;The order to render: the given one, or the preview of the drop while an item is dragged.&#x22; },
  dragged: { type: &#x22;Signal<T | undefined>&#x22;, description: &#x22;The item being dragged, if any.&#x22; },
}"
/>`},{heading:`sortableitemdirective`,content:`<TypeTable
  type="{
  sortableItem: { type: &#x22;T&#x22;, description: &#x22;The item this element stands for — the same value as in the list given to sortable. Required.&#x22; },
  sortableItemDisabled: { type: &#x22;boolean&#x22;, default: &#x22;false&#x22;, description: &#x22;Keeps this item from being moved, by the pointer or the keyboard. The others stay free, and may be dropped before or after it.&#x22; },
}"
/>`},{heading:`sortableitemdirective`,content:'The element also gets `draggable="true"` and `aria-keyshortcuts="Alt+ArrowUp Alt+ArrowDown"` (neither when it is disabled, or the list is), `data-dragging` while it is the one being dragged, and `data-disabled` when it cannot be moved.'},{heading:`pitfalls`,content:"The `@for` is tracked by something that changes when the order does (`track $index`, or a new object per render).\nThe directive moves existing elements; give `track` the item itself."},{heading:`pitfalls`,content:"The consumer keeps its own copy of the list and adopts the new order late (after a request). Adopt it in the\n`(reorder)` handler, synchronously, and roll it back on failure — the list shown follows the list given."},{heading:`pitfalls`,content:`Deliberate. The shortcut only works while the item itself has the focus: Alt + arrows inside an input or a button
of the item are theirs.`},{heading:`pitfalls`,content:`A browser that does not start a native drag on touch leaves no way to reorder: the keyboard shortcut is the only
alternative, and it is not available there either. Offer another control (move up and down buttons) where touch
matters.`},{heading:`whats-next`,content:`Panels whose boundary the user moves by dragging or arrowing a handle.`}],headings:[{id:`minimal-example`,content:`Minimal example`},{id:`how-it-works`,content:`How it works`},{id:`recipes`,content:`Recipes`},{id:`telling-a-screen-reader-about-a-move`,content:`Telling a screen reader about a move`},{id:`saving-the-order`,content:`Saving the order`},{id:`turning-it-off`,content:`Turning it off`},{id:`keeping-one-item-in-place`,content:`Keeping one item in place`},{id:`options`,content:`Options`},{id:`sortabledirective`,content:`SortableDirective`},{id:`sortableitemdirective`,content:`SortableItemDirective`},{id:`pitfalls`,content:`Pitfalls`},{id:`whats-next`,content:`What's next`}]},o=[{depth:2,url:`#minimal-example`,title:(0,n.jsx)(n.Fragment,{children:`Minimal example`})},{depth:2,url:`#how-it-works`,title:(0,n.jsx)(n.Fragment,{children:`How it works`})},{depth:2,url:`#recipes`,title:(0,n.jsx)(n.Fragment,{children:`Recipes`})},{depth:3,url:`#telling-a-screen-reader-about-a-move`,title:(0,n.jsx)(n.Fragment,{children:`Telling a screen reader about a move`})},{depth:3,url:`#saving-the-order`,title:(0,n.jsx)(n.Fragment,{children:`Saving the order`})},{depth:3,url:`#turning-it-off`,title:(0,n.jsx)(n.Fragment,{children:`Turning it off`})},{depth:3,url:`#keeping-one-item-in-place`,title:(0,n.jsx)(n.Fragment,{children:`Keeping one item in place`})},{depth:2,url:`#options`,title:(0,n.jsx)(n.Fragment,{children:`Options`})},{depth:3,url:`#sortabledirective`,title:(0,n.jsx)(n.Fragment,{children:`SortableDirective`})},{depth:3,url:`#sortableitemdirective`,title:(0,n.jsx)(n.Fragment,{children:`SortableItemDirective`})},{depth:2,url:`#pitfalls`,title:(0,n.jsx)(n.Fragment,{children:`Pitfalls`})},{depth:2,url:`#whats-next`,title:(0,n.jsx)(n.Fragment,{children:`What's next`})}];function s(e){let t={code:`code`,h2:`h2`,h3:`h3`,p:`p`,pre:`pre`,span:`span`,strong:`strong`,...e.components},{Accordion:r,Accordions:i,Callout:a,Card:o,Cards:s,CodeSample:c,Lang:u,Mermaid:d,TypeTable:f}=t;return r||l(`Accordion`,!0),i||l(`Accordions`,!0),a||l(`Callout`,!0),o||l(`Card`,!0),s||l(`Cards`,!0),c||l(`CodeSample`,!0),u||l(`Lang`,!0),d||l(`Mermaid`,!0),f||l(`TypeTable`,!0),(0,n.jsxs)(n.Fragment,{children:[(0,n.jsxs)(t.p,{children:[(0,n.jsx)(t.code,{children:`SortableDirective`}),` (`,(0,n.jsx)(t.code,{children:`[sortable]`}),`) makes the items of a list reorderable by drag and drop, and from the keyboard with
`,(0,n.jsx)(`kbd`,{children:`Alt`}),` + `,(0,n.jsx)(`kbd`,{children:`↑`}),` / `,(0,n.jsx)(`kbd`,{children:`↓`}),`. `,(0,n.jsx)(t.code,{children:`SortableItemDirective`}),` (`,(0,n.jsx)(t.code,{children:`[sortableItem]`}),`) marks each element. The
directive owns the gesture, not the data: it reports the new order through `,(0,n.jsx)(t.code,{children:`(reorder)`}),`, and the consumer keeps — and
saves — the list.`]}),`
`,(0,n.jsx)(a,{title:`Concept — the order shown, and the order given`,children:(0,n.jsxs)(t.p,{children:[(0,n.jsx)(t.code,{children:`sortable.items()`}),` is the order `,(0,n.jsx)(t.strong,{children:`shown`}),`: the list you gave, or, while an item is dragged, the order a drop would
give. Render from it, not from your own list, and the other items make room for the dragged one as the pointer moves.
The list you gave only changes when you adopt what `,(0,n.jsx)(t.code,{children:`(reorder)`}),` reports.`]})}),`
`,(0,n.jsx)(t.h2,{id:`minimal-example`,children:`Minimal example`}),`
`,(0,n.jsx)(c,{id:`sortable-basic`,title:`A list of steps the user reorders`,children:(0,n.jsx)(u,{value:`angular`,children:(0,n.jsx)(n.Fragment,{children:(0,n.jsx)(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-light":`#24292e`,"--shiki-dark":`#e1e4e8`,"--shiki-light-bg":`#fff`,"--shiki-dark-bg":`#24292e`},tabIndex:`0`,title:`sample.component.ts`,icon:`<svg viewBox="0 0 24 24"><path d="M1.125 0C.502 0 0 .502 0 1.125v21.75C0 23.498.502 24 1.125 24h21.75c.623 0 1.125-.502 1.125-1.125V1.125C24 .502 23.498 0 22.875 0zm17.363 9.75c.612 0 1.154.037 1.627.111a6.38 6.38 0 0 1 1.306.34v2.458a3.95 3.95 0 0 0-.643-.361 5.093 5.093 0 0 0-.717-.26 5.453 5.453 0 0 0-1.426-.2c-.3 0-.573.028-.819.086a2.1 2.1 0 0 0-.623.242c-.17.104-.3.229-.393.374a.888.888 0 0 0-.14.49c0 .196.053.373.156.529.104.156.252.304.443.444s.423.276.696.41c.273.135.582.274.926.416.47.197.892.407 1.266.628.374.222.695.473.963.753.268.279.472.598.614.957.142.359.214.776.214 1.253 0 .657-.125 1.21-.373 1.656a3.033 3.033 0 0 1-1.012 1.085 4.38 4.38 0 0 1-1.487.596c-.566.12-1.163.18-1.79.18a9.916 9.916 0 0 1-1.84-.164 5.544 5.544 0 0 1-1.512-.493v-2.63a5.033 5.033 0 0 0 3.237 1.2c.333 0 .624-.03.872-.09.249-.06.456-.144.623-.25.166-.108.29-.234.373-.38a1.023 1.023 0 0 0-.074-1.089 2.12 2.12 0 0 0-.537-.5 5.597 5.597 0 0 0-.807-.444 27.72 27.72 0 0 0-1.007-.436c-.918-.383-1.602-.852-2.053-1.405-.45-.553-.676-1.222-.676-2.005 0-.614.123-1.141.369-1.582.246-.441.58-.804 1.004-1.089a4.494 4.494 0 0 1 1.47-.629 7.536 7.536 0 0 1 1.77-.201zm-15.113.188h9.563v2.166H9.506v9.646H6.789v-9.646H3.375z" fill="currentColor" /></svg>`,children:(0,n.jsxs)(t.code,{children:[(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`import`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` { Component, signal } `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`from`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:` "@angular/core"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`;`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`import`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` { SortableDirective, SortableItemDirective } `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`from`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:` "@sinequa/galactik"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`;`})]}),`
`,(0,n.jsx)(t.span,{className:`line`}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`@`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:`Component`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`({`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`  selector: `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`"sample-component"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`,`})]}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`  imports: [SortableDirective, SortableItemDirective],`})}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`  template: `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:"`"})]}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`    <ul [sortable]="steps()" #sortable="sortable" (reorder)="steps.set($event)">`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`      @for (step of sortable.items(); track step) {`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`        <li`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`          [sortableItem]="step"`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`          tabindex="0"`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`          class="data-dragging:border-dashed data-dragging:*:invisible">`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`          {{ step }}`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`        </li>`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`      }`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`    </ul>`})}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:"  `"}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`,`})]}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`})`})}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`export`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:` class`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:` SampleComponent`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` {`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`  protected`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:` readonly`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#E36209`,"--shiki-dark":`#FFAB70`},children:` steps`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:` =`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:` signal`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`([`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`"Collect"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`, `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`"Index"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`, `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`"Search"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`, `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`"Review"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`]);`})]}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`}`})})]})})})})}),`
`,(0,n.jsxs)(t.p,{children:[`Track the `,(0,n.jsx)(t.code,{children:`@for`}),` by the item itself: the elements are moved, not recreated, which is what lets them slide and keep
the keyboard focus. The element being dragged carries `,(0,n.jsx)(t.code,{children:`data-dragging`}),` — style it as the placeholder of the slot the
item will land in (`,(0,n.jsx)(t.code,{children:`data-dragging:border-dashed`}),`, and `,(0,n.jsx)(t.code,{children:`data-dragging:*:invisible`}),` to empty it).`]}),`
`,(0,n.jsx)(t.h2,{id:`how-it-works`,children:`How it works`}),`
`,(0,n.jsx)(d,{svg:`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 651.588 610" width="651.588" height="610" style="--bg:var(--color-fd-card);--fg:var(--color-fd-foreground);--line:var(--color-fd-muted-foreground);--accent:var(--color-fd-primary);--muted:var(--color-fd-muted-foreground);--surface:var(--color-fd-secondary);--border:color-mix(in oklab, var(--color-fd-muted-foreground) 70%, var(--color-fd-border))">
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
<line class="lifeline" data-actor="U" x1="70" y1="70" x2="70" y2="580" stroke="var(--_line)" stroke-width="0.75" stroke-dasharray="6 4" />
<line class="lifeline" data-actor="I" x1="210" y1="70" x2="210" y2="580" stroke="var(--_line)" stroke-width="0.75" stroke-dasharray="6 4" />
<line class="lifeline" data-actor="S" x1="350" y1="70" x2="350" y2="580" stroke="var(--_line)" stroke-width="0.75" stroke-dasharray="6 4" />
<line class="lifeline" data-actor="C" x1="490" y1="70" x2="490" y2="580" stroke="var(--_line)" stroke-width="0.75" stroke-dasharray="6 4" />
<g class="message" data-from="U" data-to="I" data-label="dragstart" data-line-style="solid" data-arrow-head="filled" data-self="false">
  <line x1="70" y1="90" x2="210" y2="90" stroke="var(--_line)" stroke-width="1" marker-end="url(#seq-arrow)" />
  <text x="140" y="80" font-size="11" text-anchor="middle" font-weight="400" fill="var(--_text-muted)" dy="3.8499999999999996">dragstart</text>
</g>
<g class="message" data-from="I" data-to="S" data-label="startDrag" data-line-style="solid" data-arrow-head="filled" data-self="false">
  <line x1="210" y1="130" x2="350" y2="130" stroke="var(--_line)" stroke-width="1" marker-end="url(#seq-arrow)" />
  <text x="280" y="120" font-size="11" text-anchor="middle" font-weight="400" fill="var(--_text-muted)" dy="3.8499999999999996">startDrag</text>
</g>
<g class="message" data-from="S" data-to="S" data-label="build the tilted copy, hide the browser's image" data-line-style="solid" data-arrow-head="filled" data-self="true">
  <polyline points="350,170 380,170 380,190 350,190" fill="none" stroke="var(--_line)" stroke-width="1" marker-end="url(#seq-arrow)" />
  <text x="388" y="180" font-size="11" text-anchor="start" font-weight="400" fill="var(--_text-muted)" dy="3.8499999999999996">build the tilted copy, hide the browser&#39;s image</text>
</g>
<g class="message" data-from="U" data-to="I" data-label="dragover another item" data-line-style="solid" data-arrow-head="filled" data-self="false">
  <line x1="70" y1="240" x2="210" y2="240" stroke="var(--_line)" stroke-width="1" marker-end="url(#seq-arrow)" />
  <text x="140" y="230" font-size="11" text-anchor="middle" font-weight="400" fill="var(--_text-muted)" dy="3.8499999999999996">dragover another item</text>
</g>
<g class="message" data-from="I" data-to="S" data-label="dragOver" data-line-style="solid" data-arrow-head="filled" data-self="false">
  <line x1="210" y1="280" x2="350" y2="280" stroke="var(--_line)" stroke-width="1" marker-end="url(#seq-arrow)" />
  <text x="280" y="270" font-size="11" text-anchor="middle" font-weight="400" fill="var(--_text-muted)" dy="3.8499999999999996">dragOver</text>
</g>
<g class="message" data-from="S" data-to="S" data-label="items() becomes the preview, the others slide" data-line-style="solid" data-arrow-head="filled" data-self="true">
  <polyline points="350,320 380,320 380,340 350,340" fill="none" stroke="var(--_line)" stroke-width="1" marker-end="url(#seq-arrow)" />
  <text x="388" y="330" font-size="11" text-anchor="start" font-weight="400" fill="var(--_text-muted)" dy="3.8499999999999996">items() becomes the preview, the others slide</text>
</g>
<g class="message" data-from="U" data-to="I" data-label="drop" data-line-style="solid" data-arrow-head="filled" data-self="false">
  <line x1="70" y1="390" x2="210" y2="390" stroke="var(--_line)" stroke-width="1" marker-end="url(#seq-arrow)" />
  <text x="140" y="380" font-size="11" text-anchor="middle" font-weight="400" fill="var(--_text-muted)" dy="3.8499999999999996">drop</text>
</g>
<g class="message" data-from="S" data-to="C" data-label="reorder with the new order" data-line-style="solid" data-arrow-head="filled" data-self="false">
  <line x1="350" y1="430" x2="490" y2="430" stroke="var(--_line)" stroke-width="1" marker-end="url(#seq-arrow)" />
  <text x="420" y="420" font-size="11" text-anchor="middle" font-weight="400" fill="var(--_text-muted)" dy="3.8499999999999996">reorder with the new order</text>
</g>
<g class="message" data-from="C" data-to="S" data-label="sortable input receives the new order" data-line-style="solid" data-arrow-head="filled" data-self="false">
  <line x1="490" y1="470" x2="350" y2="470" stroke="var(--_line)" stroke-width="1" marker-end="url(#seq-arrow)" />
  <text x="420" y="460" font-size="11" text-anchor="middle" font-weight="400" fill="var(--_text-muted)" dy="3.8499999999999996">sortable input receives the new order</text>
</g>
<g class="message" data-from="S" data-to="S" data-label="the copy settles in its slot, the preview is dropped" data-line-style="solid" data-arrow-head="filled" data-self="true">
  <polyline points="350,510 380,510 380,530 350,530" fill="none" stroke="var(--_line)" stroke-width="1" marker-end="url(#seq-arrow)" />
  <text x="388" y="520" font-size="11" text-anchor="start" font-weight="400" fill="var(--_text-muted)" dy="3.8499999999999996">the copy settles in its slot, the preview is dropped</text>
</g>
<g class="actor" data-id="U" data-label="User" data-type="participant">
  <rect x="30" y="30" width="80" height="40" rx="4" ry="4" fill="var(--_node-fill)" stroke="var(--_node-stroke)" stroke-width="1" />
  <text x="70" y="50" font-size="13" text-anchor="middle" font-weight="500" fill="var(--_text)" dy="4.55">User</text>
</g>
<g class="actor" data-id="I" data-label="sortableItem" data-type="participant">
  <rect x="157.457" y="30" width="105.086" height="40" rx="4" ry="4" fill="var(--_node-fill)" stroke="var(--_node-stroke)" stroke-width="1" />
  <text x="210" y="50" font-size="13" text-anchor="middle" font-weight="500" fill="var(--_text)" dy="4.55">sortableItem</text>
</g>
<g class="actor" data-id="S" data-label="sortable" data-type="participant">
  <rect x="308.572" y="30" width="82.856" height="40" rx="4" ry="4" fill="var(--_node-fill)" stroke="var(--_node-stroke)" stroke-width="1" />
  <text x="350" y="50" font-size="13" text-anchor="middle" font-weight="500" fill="var(--_text)" dy="4.55">sortable</text>
</g>
<g class="actor" data-id="C" data-label="Consumer" data-type="participant">
  <rect x="442.644" y="30" width="94.712" height="40" rx="4" ry="4" fill="var(--_node-fill)" stroke="var(--_node-stroke)" stroke-width="1" />
  <text x="490" y="50" font-size="13" text-anchor="middle" font-weight="500" fill="var(--_text)" dy="4.55">Consumer</text>
</g>
</svg>`,chart:`sequenceDiagram
    participant U as User
    participant I as sortableItem
    participant S as sortable
    participant C as Consumer
    U->>I: dragstart
    I->>S: startDrag
    S->>S: build the tilted copy, hide the browser's image
    U->>I: dragover another item
    I->>S: dragOver
    S->>S: items() becomes the preview, the others slide
    U->>I: drop
    S->>C: reorder with the new order
    C->>S: sortable input receives the new order
    S->>S: the copy settles in its slot, the preview is dropped`}),`
`,(0,n.jsxs)(t.p,{children:[`The browser's own drag image is made invisible, and the copy that follows the pointer is drawn by the directive: a
clone of the dragged element, tilted by 3° (and by −3° when the pointer goes up), lifted by a shadow, and placed in
the top layer with the `,(0,n.jsx)(t.code,{children:`popover`}),` attribute — so it stays above a popover that hosts the list. A browser may flatten
the transform of a native drag image; a clone it does not draw cannot be flattened.`]}),`
`,(0,n.jsxs)(t.p,{children:[`A drag that is abandoned — dropped outside the list, `,(0,n.jsx)(`kbd`,{children:`Esc`}),` — puts the items back, sends the copy home, and
emits nothing. With reduced motion requested (`,(0,n.jsx)(t.code,{children:`prefers-reduced-motion`}),`), the items and the copy do not animate.`]}),`
`,(0,n.jsx)(t.h2,{id:`recipes`,children:`Recipes`}),`
`,(0,n.jsx)(t.h3,{id:`telling-a-screen-reader-about-a-move`,children:`Telling a screen reader about a move`}),`
`,(0,n.jsxs)(t.p,{children:[`The library translates nothing, so a keyboard move is silent until `,(0,n.jsx)(t.code,{children:`sortableAnnounce`}),` provides the sentence. It is
read through a live region the directive creates on the first move.`]}),`
`,(0,n.jsx)(c,{id:`sortable-announce`,title:`Announce a keyboard move`,children:(0,n.jsx)(u,{value:`angular`,children:(0,n.jsx)(n.Fragment,{children:(0,n.jsx)(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-light":`#24292e`,"--shiki-dark":`#e1e4e8`,"--shiki-light-bg":`#fff`,"--shiki-dark-bg":`#24292e`},tabIndex:`0`,title:`sample.component.ts`,icon:`<svg viewBox="0 0 24 24"><path d="M1.125 0C.502 0 0 .502 0 1.125v21.75C0 23.498.502 24 1.125 24h21.75c.623 0 1.125-.502 1.125-1.125V1.125C24 .502 23.498 0 22.875 0zm17.363 9.75c.612 0 1.154.037 1.627.111a6.38 6.38 0 0 1 1.306.34v2.458a3.95 3.95 0 0 0-.643-.361 5.093 5.093 0 0 0-.717-.26 5.453 5.453 0 0 0-1.426-.2c-.3 0-.573.028-.819.086a2.1 2.1 0 0 0-.623.242c-.17.104-.3.229-.393.374a.888.888 0 0 0-.14.49c0 .196.053.373.156.529.104.156.252.304.443.444s.423.276.696.41c.273.135.582.274.926.416.47.197.892.407 1.266.628.374.222.695.473.963.753.268.279.472.598.614.957.142.359.214.776.214 1.253 0 .657-.125 1.21-.373 1.656a3.033 3.033 0 0 1-1.012 1.085 4.38 4.38 0 0 1-1.487.596c-.566.12-1.163.18-1.79.18a9.916 9.916 0 0 1-1.84-.164 5.544 5.544 0 0 1-1.512-.493v-2.63a5.033 5.033 0 0 0 3.237 1.2c.333 0 .624-.03.872-.09.249-.06.456-.144.623-.25.166-.108.29-.234.373-.38a1.023 1.023 0 0 0-.074-1.089 2.12 2.12 0 0 0-.537-.5 5.597 5.597 0 0 0-.807-.444 27.72 27.72 0 0 0-1.007-.436c-.918-.383-1.602-.852-2.053-1.405-.45-.553-.676-1.222-.676-2.005 0-.614.123-1.141.369-1.582.246-.441.58-.804 1.004-1.089a4.494 4.494 0 0 1 1.47-.629 7.536 7.536 0 0 1 1.77-.201zm-15.113.188h9.563v2.166H9.506v9.646H6.789v-9.646H3.375z" fill="currentColor" /></svg>`,children:(0,n.jsxs)(t.code,{children:[(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`import`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` { Component, signal } `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`from`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:` "@angular/core"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`;`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`import`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` { SortableDirective, SortableItemDirective } `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`from`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:` "@sinequa/galactik"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`;`})]}),`
`,(0,n.jsx)(t.span,{className:`line`}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`@`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:`Component`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`({`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`  selector: `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`"sample-component"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`,`})]}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`  imports: [SortableDirective, SortableItemDirective],`})}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`  template: `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:"`"})]}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`    <ul [sortable]="items()" #sortable="sortable" [sortableAnnounce]="announce" (reorder)="items.set($event)">`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`      @for (item of sortable.items(); track item) {`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`        <li [sortableItem]="item" tabindex="0">{{ item }}</li>`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`      }`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`    </ul>`})}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:"  `"}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`,`})]}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`})`})}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`export`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:` class`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:` SampleComponent`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` {`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`  protected`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:` readonly`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#E36209`,"--shiki-dark":`#FFAB70`},children:` items`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:` =`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:` signal`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`([`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`"Security"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`, `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`"Performance"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`, `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`"Accessibility"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`]);`})]}),`
`,(0,n.jsx)(t.span,{className:`line`}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`  protected`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:` readonly`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:` announce`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:` =`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` (`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#E36209`,"--shiki-dark":`#FFAB70`},children:`item`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`:`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#005CC5`,"--shiki-dark":`#79B8FF`},children:` string`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`, `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#E36209`,"--shiki-dark":`#FFAB70`},children:`position`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`:`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#005CC5`,"--shiki-dark":`#79B8FF`},children:` number`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`, `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#E36209`,"--shiki-dark":`#FFAB70`},children:`total`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`:`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#005CC5`,"--shiki-dark":`#79B8FF`},children:` number`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`) `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`=>`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:"    `${"}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`item`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:"} moved to position ${"}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`position`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:"} of ${"}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`total`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:"}`"}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`;`})]}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`}`})})]})})})})}),`
`,(0,n.jsx)(t.h3,{id:`saving-the-order`,children:`Saving the order`}),`
`,(0,n.jsx)(t.p,{children:`Adopt the new order at once and put the previous one back if the request fails: the list shown follows the list
you gave, so a drop keeps its result on screen while the request is in flight.`}),`
`,(0,n.jsx)(c,{id:`sortable-save`,title:`An optimistic save`,children:(0,n.jsx)(u,{value:`angular`,children:(0,n.jsx)(n.Fragment,{children:(0,n.jsx)(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-light":`#24292e`,"--shiki-dark":`#e1e4e8`,"--shiki-light-bg":`#fff`,"--shiki-dark-bg":`#24292e`},tabIndex:`0`,title:`sample.component.ts`,icon:`<svg viewBox="0 0 24 24"><path d="M1.125 0C.502 0 0 .502 0 1.125v21.75C0 23.498.502 24 1.125 24h21.75c.623 0 1.125-.502 1.125-1.125V1.125C24 .502 23.498 0 22.875 0zm17.363 9.75c.612 0 1.154.037 1.627.111a6.38 6.38 0 0 1 1.306.34v2.458a3.95 3.95 0 0 0-.643-.361 5.093 5.093 0 0 0-.717-.26 5.453 5.453 0 0 0-1.426-.2c-.3 0-.573.028-.819.086a2.1 2.1 0 0 0-.623.242c-.17.104-.3.229-.393.374a.888.888 0 0 0-.14.49c0 .196.053.373.156.529.104.156.252.304.443.444s.423.276.696.41c.273.135.582.274.926.416.47.197.892.407 1.266.628.374.222.695.473.963.753.268.279.472.598.614.957.142.359.214.776.214 1.253 0 .657-.125 1.21-.373 1.656a3.033 3.033 0 0 1-1.012 1.085 4.38 4.38 0 0 1-1.487.596c-.566.12-1.163.18-1.79.18a9.916 9.916 0 0 1-1.84-.164 5.544 5.544 0 0 1-1.512-.493v-2.63a5.033 5.033 0 0 0 3.237 1.2c.333 0 .624-.03.872-.09.249-.06.456-.144.623-.25.166-.108.29-.234.373-.38a1.023 1.023 0 0 0-.074-1.089 2.12 2.12 0 0 0-.537-.5 5.597 5.597 0 0 0-.807-.444 27.72 27.72 0 0 0-1.007-.436c-.918-.383-1.602-.852-2.053-1.405-.45-.553-.676-1.222-.676-2.005 0-.614.123-1.141.369-1.582.246-.441.58-.804 1.004-1.089a4.494 4.494 0 0 1 1.47-.629 7.536 7.536 0 0 1 1.77-.201zm-15.113.188h9.563v2.166H9.506v9.646H6.789v-9.646H3.375z" fill="currentColor" /></svg>`,children:(0,n.jsxs)(t.code,{children:[(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`import`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` { Component, signal } `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`from`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:` "@angular/core"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`;`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`import`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` { SortableDirective, SortableItemDirective } `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`from`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:` "@sinequa/galactik"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`;`})]}),`
`,(0,n.jsx)(t.span,{className:`line`}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`@`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:`Component`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`({`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`  selector: `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`"sample-component"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`,`})]}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`  imports: [SortableDirective, SortableItemDirective],`})}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`  template: `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:"`"})]}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`    <ul [sortable]="items()" #sortable="sortable" (reorder)="save($event)">`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`      @for (item of sortable.items(); track item) {`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`        <li [sortableItem]="item" tabindex="0">{{ item }}</li>`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`      }`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`    </ul>`})}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:"  `"}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`,`})]}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`})`})}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`export`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:` class`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:` SampleComponent`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` {`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`  protected`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:` readonly`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#E36209`,"--shiki-dark":`#FFAB70`},children:` items`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:` =`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:` signal`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`([`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`"Draft"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`, `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`"Review"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`, `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`"Approved"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`]);`})]}),`
`,(0,n.jsx)(t.span,{className:`line`}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`  protected`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:` async`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:` save`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`(`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#E36209`,"--shiki-dark":`#FFAB70`},children:`next`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`:`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#005CC5`,"--shiki-dark":`#79B8FF`},children:` string`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`[])`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`:`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:` Promise`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`<`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#005CC5`,"--shiki-dark":`#79B8FF`},children:`void`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`> {`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`    const`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#005CC5`,"--shiki-dark":`#79B8FF`},children:` previous`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:` =`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#005CC5`,"--shiki-dark":`#79B8FF`},children:` this`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`.`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:`items`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`();`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#005CC5`,"--shiki-dark":`#79B8FF`},children:`    this`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`.items.`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:`set`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`(next);`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`    try`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` {`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`      await`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:` fetch`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`(`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`"/api/order"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`, { method: `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`"PUT"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`, body: `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#005CC5`,"--shiki-dark":`#79B8FF`},children:`JSON`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`.`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:`stringify`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`(next) });`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`    } `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`catch`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` {`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#005CC5`,"--shiki-dark":`#79B8FF`},children:`      this`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`.items.`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:`set`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`(previous);`})]}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`    }`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`  }`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`}`})})]})})})})}),`
`,(0,n.jsx)(t.h3,{id:`turning-it-off`,children:`Turning it off`}),`
`,(0,n.jsxs)(t.p,{children:[(0,n.jsx)(t.code,{children:`sortableDisabled`}),` removes `,(0,n.jsx)(t.code,{children:`draggable`}),` and ignores the shortcut — for a list the user may not reorder right now.`]}),`
`,(0,n.jsx)(c,{id:`sortable-disabled`,title:`A locked list`,children:(0,n.jsx)(u,{value:`angular`,children:(0,n.jsx)(n.Fragment,{children:(0,n.jsx)(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-light":`#24292e`,"--shiki-dark":`#e1e4e8`,"--shiki-light-bg":`#fff`,"--shiki-dark-bg":`#24292e`},tabIndex:`0`,title:`sample.component.ts`,icon:`<svg viewBox="0 0 24 24"><path d="M1.125 0C.502 0 0 .502 0 1.125v21.75C0 23.498.502 24 1.125 24h21.75c.623 0 1.125-.502 1.125-1.125V1.125C24 .502 23.498 0 22.875 0zm17.363 9.75c.612 0 1.154.037 1.627.111a6.38 6.38 0 0 1 1.306.34v2.458a3.95 3.95 0 0 0-.643-.361 5.093 5.093 0 0 0-.717-.26 5.453 5.453 0 0 0-1.426-.2c-.3 0-.573.028-.819.086a2.1 2.1 0 0 0-.623.242c-.17.104-.3.229-.393.374a.888.888 0 0 0-.14.49c0 .196.053.373.156.529.104.156.252.304.443.444s.423.276.696.41c.273.135.582.274.926.416.47.197.892.407 1.266.628.374.222.695.473.963.753.268.279.472.598.614.957.142.359.214.776.214 1.253 0 .657-.125 1.21-.373 1.656a3.033 3.033 0 0 1-1.012 1.085 4.38 4.38 0 0 1-1.487.596c-.566.12-1.163.18-1.79.18a9.916 9.916 0 0 1-1.84-.164 5.544 5.544 0 0 1-1.512-.493v-2.63a5.033 5.033 0 0 0 3.237 1.2c.333 0 .624-.03.872-.09.249-.06.456-.144.623-.25.166-.108.29-.234.373-.38a1.023 1.023 0 0 0-.074-1.089 2.12 2.12 0 0 0-.537-.5 5.597 5.597 0 0 0-.807-.444 27.72 27.72 0 0 0-1.007-.436c-.918-.383-1.602-.852-2.053-1.405-.45-.553-.676-1.222-.676-2.005 0-.614.123-1.141.369-1.582.246-.441.58-.804 1.004-1.089a4.494 4.494 0 0 1 1.47-.629 7.536 7.536 0 0 1 1.77-.201zm-15.113.188h9.563v2.166H9.506v9.646H6.789v-9.646H3.375z" fill="currentColor" /></svg>`,children:(0,n.jsxs)(t.code,{children:[(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`import`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` { Component, signal } `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`from`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:` "@angular/core"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`;`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`import`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` { SortableDirective, SortableItemDirective } `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`from`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:` "@sinequa/galactik"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`;`})]}),`
`,(0,n.jsx)(t.span,{className:`line`}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`@`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:`Component`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`({`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`  selector: `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`"sample-component"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`,`})]}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`  imports: [SortableDirective, SortableItemDirective],`})}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`  template: `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:"`"})]}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`    <ul [sortable]="items()" #sortable="sortable" [sortableDisabled]="locked()" (reorder)="items.set($event)">`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`      @for (item of sortable.items(); track item) {`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`        <li [sortableItem]="item" tabindex="0">{{ item }}</li>`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`      }`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`    </ul>`})}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:"  `"}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`,`})]}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`})`})}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`export`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:` class`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:` SampleComponent`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` {`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`  protected`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:` readonly`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#E36209`,"--shiki-dark":`#FFAB70`},children:` items`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:` =`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:` signal`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`([`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`"Draft"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`, `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`"Review"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`, `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`"Approved"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`]);`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`  protected`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:` readonly`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#E36209`,"--shiki-dark":`#FFAB70`},children:` locked`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:` =`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:` signal`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`(`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#005CC5`,"--shiki-dark":`#79B8FF`},children:`true`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`);`})]}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`}`})})]})})})})}),`
`,(0,n.jsx)(t.h3,{id:`keeping-one-item-in-place`,children:`Keeping one item in place`}),`
`,(0,n.jsxs)(t.p,{children:[(0,n.jsx)(t.code,{children:`sortableItemDisabled`}),` keeps one item from being moved, by the pointer or the keyboard, while the others stay free.
They may still be dropped before or after it: a disabled item is not moved by the user, but its position shifts to
make room. It carries `,(0,n.jsx)(t.code,{children:`data-disabled`}),`: style it so that it is easy to tell from the others — a flat neutral
background, muted text, no hover, and no handle if the items have one.`]}),`
`,(0,n.jsx)(c,{id:`sortable-item-disabled`,title:`One fixed item among free ones`,children:(0,n.jsx)(u,{value:`angular`,children:(0,n.jsx)(n.Fragment,{children:(0,n.jsx)(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-light":`#24292e`,"--shiki-dark":`#e1e4e8`,"--shiki-light-bg":`#fff`,"--shiki-dark-bg":`#24292e`},tabIndex:`0`,title:`sample.component.ts`,icon:`<svg viewBox="0 0 24 24"><path d="M1.125 0C.502 0 0 .502 0 1.125v21.75C0 23.498.502 24 1.125 24h21.75c.623 0 1.125-.502 1.125-1.125V1.125C24 .502 23.498 0 22.875 0zm17.363 9.75c.612 0 1.154.037 1.627.111a6.38 6.38 0 0 1 1.306.34v2.458a3.95 3.95 0 0 0-.643-.361 5.093 5.093 0 0 0-.717-.26 5.453 5.453 0 0 0-1.426-.2c-.3 0-.573.028-.819.086a2.1 2.1 0 0 0-.623.242c-.17.104-.3.229-.393.374a.888.888 0 0 0-.14.49c0 .196.053.373.156.529.104.156.252.304.443.444s.423.276.696.41c.273.135.582.274.926.416.47.197.892.407 1.266.628.374.222.695.473.963.753.268.279.472.598.614.957.142.359.214.776.214 1.253 0 .657-.125 1.21-.373 1.656a3.033 3.033 0 0 1-1.012 1.085 4.38 4.38 0 0 1-1.487.596c-.566.12-1.163.18-1.79.18a9.916 9.916 0 0 1-1.84-.164 5.544 5.544 0 0 1-1.512-.493v-2.63a5.033 5.033 0 0 0 3.237 1.2c.333 0 .624-.03.872-.09.249-.06.456-.144.623-.25.166-.108.29-.234.373-.38a1.023 1.023 0 0 0-.074-1.089 2.12 2.12 0 0 0-.537-.5 5.597 5.597 0 0 0-.807-.444 27.72 27.72 0 0 0-1.007-.436c-.918-.383-1.602-.852-2.053-1.405-.45-.553-.676-1.222-.676-2.005 0-.614.123-1.141.369-1.582.246-.441.58-.804 1.004-1.089a4.494 4.494 0 0 1 1.47-.629 7.536 7.536 0 0 1 1.77-.201zm-15.113.188h9.563v2.166H9.506v9.646H6.789v-9.646H3.375z" fill="currentColor" /></svg>`,children:(0,n.jsxs)(t.code,{children:[(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`import`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` { Component, signal } `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`from`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:` "@angular/core"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`;`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`import`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` { SortableDirective, SortableItemDirective } `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`from`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:` "@sinequa/galactik"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`;`})]}),`
`,(0,n.jsx)(t.span,{className:`line`}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`@`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:`Component`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`({`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`  selector: `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`"sample-component"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`,`})]}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`  imports: [SortableDirective, SortableItemDirective],`})}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`  template: `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:"`"})]}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`    <ul [sortable]="folders()" #sortable="sortable" (reorder)="folders.set($event)">`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`      @for (folder of sortable.items(); track folder) {`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`        <li`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`          [sortableItem]="folder"`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`          [sortableItemDisabled]="folder === 'Inbox'"`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`          tabindex="0"`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`          class="group not-data-disabled:hover:bg-(--bg-primary-lighter) data-disabled:cursor-default data-disabled:bg-(--bg-neutral-base) data-disabled:text-(--font-neutral-muted)">`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`          {{ folder }}`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`        </li>`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`      }`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`    </ul>`})}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:"  `"}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`,`})]}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`})`})}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`export`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:` class`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:` SampleComponent`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` {`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`  protected`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:` readonly`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#E36209`,"--shiki-dark":`#FFAB70`},children:` folders`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:` =`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:` signal`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`([`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`"Inbox"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`, `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`"Projects"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`, `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`"Archive"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`, `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`"Drafts"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`]);`})]}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`}`})})]})})})})}),`
`,(0,n.jsx)(t.h2,{id:`options`,children:`Options`}),`
`,(0,n.jsx)(t.h3,{id:`sortabledirective`,children:`SortableDirective`}),`
`,(0,n.jsx)(f,{type:{sortable:{type:`readonly T[]`,description:`The items, in their current order. Required.`},sortableDisabled:{type:`boolean`,default:`false`,description:`Turns the reordering off: nothing is draggable, the shortcut does nothing.`},sortableAnnounce:{type:`(item: T, position: number, total: number) => string`,description:`The sentence read to screen readers after a keyboard move. Without it, a move is silent.`},reorder:{type:`OutputEmitterRef<T[]>`,description:`The new order, on a drop that changes it and on a keyboard move. Never for an abandoned drag.`},items:{type:`Signal<readonly T[]>`,description:`The order to render: the given one, or the preview of the drop while an item is dragged.`},dragged:{type:`Signal<T | undefined>`,description:`The item being dragged, if any.`}}}),`
`,(0,n.jsx)(t.h3,{id:`sortableitemdirective`,children:`SortableItemDirective`}),`
`,(0,n.jsx)(f,{type:{sortableItem:{type:`T`,description:`The item this element stands for — the same value as in the list given to sortable. Required.`},sortableItemDisabled:{type:`boolean`,default:`false`,description:`Keeps this item from being moved, by the pointer or the keyboard. The others stay free, and may be dropped before or after it.`}}}),`
`,(0,n.jsxs)(t.p,{children:[`The element also gets `,(0,n.jsx)(t.code,{children:`draggable="true"`}),` and `,(0,n.jsx)(t.code,{children:`aria-keyshortcuts="Alt+ArrowUp Alt+ArrowDown"`}),` (neither when it is disabled, or the list is), `,(0,n.jsx)(t.code,{children:`data-dragging`}),` while it is the one being dragged, and `,(0,n.jsx)(t.code,{children:`data-disabled`}),` when it cannot be moved.`]}),`
`,(0,n.jsx)(t.h2,{id:`pitfalls`,children:`Pitfalls`}),`
`,(0,n.jsxs)(i,{children:[(0,n.jsx)(r,{title:`The items jump instead of sliding, or lose the focus after a keyboard move`,children:(0,n.jsxs)(t.p,{children:[`The `,(0,n.jsx)(t.code,{children:`@for`}),` is tracked by something that changes when the order does (`,(0,n.jsx)(t.code,{children:`track $index`}),`, or a new object per render).
The directive moves existing elements; give `,(0,n.jsx)(t.code,{children:`track`}),` the item itself.`]})}),(0,n.jsx)(r,{title:`The dropped item snaps back for an instant`,children:(0,n.jsxs)(t.p,{children:[`The consumer keeps its own copy of the list and adopts the new order late (after a request). Adopt it in the
`,(0,n.jsx)(t.code,{children:`(reorder)`}),` handler, synchronously, and roll it back on failure — the list shown follows the list given.`]})}),(0,n.jsx)(r,{title:`Alt + arrow does nothing inside a field of the item`,children:(0,n.jsx)(t.p,{children:`Deliberate. The shortcut only works while the item itself has the focus: Alt + arrows inside an input or a button
of the item are theirs.`})}),(0,n.jsx)(r,{title:`Nothing can be reordered on a touch screen`,children:(0,n.jsx)(t.p,{children:`A browser that does not start a native drag on touch leaves no way to reorder: the keyboard shortcut is the only
alternative, and it is not available there either. Offer another control (move up and down buttons) where touch
matters.`})})]}),`
`,(0,n.jsx)(t.h2,{id:`whats-next`,children:`What's next`}),`
`,(0,n.jsx)(s,{children:(0,n.jsx)(o,{title:`Resizable`,href:`/galactik/layout/resizable`,children:(0,n.jsx)(t.p,{children:`Panels whose boundary the user moves by dragging or arrowing a handle.`})})})]})}function c(e={}){let{wrapper:t}=e.components||{};return t?(0,n.jsx)(t,{...e,children:(0,n.jsx)(s,{...e})}):s(e)}function l(e,t){throw Error(`Expected `+(t?`component`:`object`)+" `"+e+"` to be defined: you likely forgot to import, pass, or provide it.")}export{i as _markdown,c as default,r as frontmatter,a as structuredData,o as toc};