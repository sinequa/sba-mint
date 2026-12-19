# Popover (/galactik/overlay/popover)



`PopoverDirective` wraps the native HTML **Popover API** (the `popover` attribute) with intelligent
positioning from Floating UI. It responds to two selectors — `[popover]` and `[dropdown]` — which are the same
directive; `[dropdown]` only changes one default. Reach for it directly when the floating content is not a
list of actions; when it is, [Menu](/galactik/overlay/menu) is built on exactly this directive and adds the ARIA menu
semantics on top.

<Callout title="Concept — the native Popover API">
  An element with a `popover` attribute renders in the browser's **top layer** — above everything else, no
  `z-index` required — and is shown/hidden by the browser itself: native focus handling, `Escape`-to-close and
  click-outside dismissal all come from the platform. `PopoverDirective` adds what the platform does not:
  computed placement relative to a trigger, collision-aware repositioning, and a couple of small ergonomics the
  raw attribute leaves to you.
</Callout>

## Minimal example [#minimal-example]

<CodeSample id="popover-basic" title="A basic popover">
  <Lang value="angular">
    ```ts title="sample.component.ts"
    import { Component } from "@angular/core";
    import { DropdownDirective } from "@sinequa/galactik";

    @Component({
      selector: "sample-component",
      imports: [DropdownDirective],
      template: `
        <button popovertarget="my-popover">Open popover</button>

        <div popover id="my-popover" class="w-64 p-3">
          <p>This is popover content.</p>
        </div>
      `,
    })
    export class SampleComponent {}
    ```
  </Lang>
</CodeSample>

The trigger/target contract is entirely native HTML: any `<button>` with `popovertarget="<id>"` auto-invokes
the element carrying `[popover]`/`[dropdown]` with a matching, page-unique `id` — `PopoverDirective` only adds
the positioning once it opens.

## How it works [#how-it-works]

```mermaid
flowchart TD
    Trigger["button popovertarget"] -- native click --> Native[("native Popover API")]
    Native -- toggle event --> Directive[PopoverDirective]
    Directive -- state.set, open --> AutoUpdate[autoUpdate]
    AutoUpdate -- computePosition placement+offset+flip+shift --> FloatingUI[("floating-ui/dom")]
    FloatingUI -- left/top styles --> Element[["div popover / dropdown"]]
    Element -- click closeOnClick / scroll closeOnScroll / focusin closeOnFocusOut --> Directive
    Directive -- hidePopover --> Native
```

The element starts `visibility: hidden` until the first position is computed, avoiding a flash at the wrong
spot. `autoUpdate` (repositioning on scroll, resize, or a DOM mutation near the trigger) only runs while the
popover is open — zero overhead while closed. `[dropdown]` is the exact same directive as `[popover]`; it only
changes what `closeOnClick` defaults to (see [Options](#options)).

## Recipes [#recipes]

### Dropdown — closes on item click [#dropdown--closes-on-item-click]

Use `[dropdown]` for menus or lists where picking an item should always close the panel. `PopoverDirective` is
a bare positioning primitive with no "menu item" look of its own — factor the item classes into your own
reusable component, or reach for [Menu](/galactik/overlay/menu) when the content is an actions list with keyboard
navigation.

<CodeSample id="popover-dropdown" title="Actions panel that closes on click">
  <Lang value="angular">
    ```ts title="dropdown.component.ts"
    import { Component } from "@angular/core";
    import { DropdownDirective } from "@sinequa/galactik";

    @Component({
      selector: "sample-component",
      imports: [DropdownDirective],
      template: `
        <button popovertarget="my-dropdown">Actions</button>

        <div dropdown id="my-dropdown" placement="bottom-start" class="min-w-48">
          <button class="flex w-full items-center rounded-xs px-3 py-2 text-left text-sm hover:bg-(--bg-primary-lighter)">Edit</button>
          <button class="flex w-full items-center rounded-xs px-3 py-2 text-left text-sm hover:bg-(--bg-primary-lighter)">Duplicate</button>
        </div>
      `,
    })
    export class SampleComponent {}
    ```
  </Lang>
</CodeSample>

Opt a `[dropdown]` out of its default click-to-close with an explicit `[config]`:
`[config]="{ closeOnClick: false }"`.

### Closing when the focus leaves, for a keyboard user [#closing-when-the-focus-leaves-for-a-keyboard-user]

The native light dismiss of a popover only reacts to a press: <kbd>Tab</kbd> from its last control onto the next one
leaves it open over the page. `closeOnFocusOut` closes it when the focus lands on a control outside both the popover and
its trigger. Focus dropping to the `body` (the focused control went away) does not count as outside — the next
<kbd>Tab</kbd> decides.

```html
<button popovertarget="filters">Filters</button>
<div popover id="filters" [config]="{ closeOnFocusOut: true }">…</div>
```

Leave it off (it is by default) for a popover whose focus stays on an element outside it on purpose — a combobox input,
an autocomplete — which would close under the user's typing.

### Locking the position, for a trigger that moves [#locking-the-position-for-a-trigger-that-moves]

By default `flip()`/`shift()` reposition the popover if the viewport runs out of room. `[lockPosition]="true"`
disables both, forcing it to stay at the exact configured `placement` — useful when a consuming component
already accounts for available space itself and a repositioning popover would fight that logic.

<CodeSample id="popover-lock-position" title="A popover pinned to one side">
  <Lang value="angular">
    ```ts title="sample.component.ts"
    import { Component } from "@angular/core";
    import { DropdownDirective } from "@sinequa/galactik";

    @Component({
      selector: "sample-component",
      imports: [DropdownDirective],
      template: `
        <button popovertarget="pinned">More filters</button>

        <div popover id="pinned" placement="bottom-start" [lockPosition]="true" class="w-72 p-3">
          <p>Always opens bottom-start, regardless of available viewport space.</p>
        </div>
      `,
    })
    export class SampleComponent {}
    ```
  </Lang>
</CodeSample>

### Short of room under the trigger [#short-of-room-under-the-trigger]

`flip()` only reacts to an overflow, and `size()` shrinks the popover to the room under its trigger, so a popover that is
squeezed there never overflows and is never flipped: near the bottom of a short window (or at 200% zoom) it stays tiny.
`[fillViewportWhenTight]="true"` covers that case. When the requested side leaves less than `minRoom` pixels (240 by default),
the popover covers its trigger and takes the height of the viewport — a short one stays on its trigger, a tall one is pushed
back into the viewport and fills it, and `--popover-available-height` is then the height of the viewport. The decision depends
on the trigger and the viewport only, never on the popover's height, so it does not flicker. Its bottom edge then sits on the
bottom margin of the viewport: a `PopoverResizeHandle` on that edge can only shorten it.

<CodeSample id="popover-fill-viewport" title="A popover that fills the viewport when it is short of room">
  <Lang value="angular">
    ```ts title="sample.component.ts"
    import { Component } from "@angular/core";
    import { DropdownDirective } from "@sinequa/galactik";

    @Component({
      selector: "sample-component",
      imports: [DropdownDirective],
      template: `
        <button popovertarget="values">Values</button>

        <div popover id="values" [fillViewportWhenTight]="true" [matchTriggerWidth]="false" class="flex w-64 flex-col overflow-hidden p-3">
          <ul class="max-h-[min(30rem,calc(var(--popover-available-height,30rem)_-_1.5rem))] overflow-auto">
            <li>…</li>
          </ul>
        </div>
      `,
    })
    export class SampleComponent {}
    ```
  </Lang>
</CodeSample>

Ignored when `lockPosition` is set (a popover pinned after a resize keeps the mode it had), and for `left`/`right` placements.

### Hiding the popover when its trigger scrolls away [#hiding-the-popover-when-its-trigger-scrolls-away]

A popover lives in the browser's top layer, so no ancestor clips it: when its trigger scrolls out of the list or
container it sits in, the popover keeps floating over nothing. `[hideWhenTriggerHidden]="true"` hides it
(`visibility: hidden`, it stays open) while the trigger is out of sight, and shows it again when the trigger comes back.

<CodeSample id="popover-hide-when-trigger-hidden" title="A popover that follows its trigger out of sight">
  <Lang value="angular">
    ```ts title="sample.component.ts"
    import { Component } from "@angular/core";
    import { DropdownDirective } from "@sinequa/galactik";

    @Component({
      selector: "sample-component",
      imports: [DropdownDirective],
      template: `
        <div class="h-48 overflow-auto">
          <button popovertarget="row-actions">Row actions</button>
          <div class="h-96"></div>
        </div>

        <div popover id="row-actions" [hideWhenTriggerHidden]="true" class="w-56 p-3">
          <p>Hidden while the button is scrolled out of the box.</p>
        </div>
      `,
    })
    export class SampleComponent {}
    ```
  </Lang>
</CodeSample>

### Programmatic control and reactive state [#programmatic-control-and-reactive-state]

Grab the directive instance with `exportAs="popover"` (or `"dropdown"`) to drive it imperatively, and read
`state()` to react to it.

<CodeSample id="popover-programmatic" title="Controlling and observing a popover">
  <Lang value="angular">
    ```ts title="sample.component.ts"
    import { Component } from "@angular/core";
    import { DropdownDirective } from "@sinequa/galactik";

    @Component({
      selector: "sample-component",
      imports: [DropdownDirective],
      template: `
        <button popovertarget="state-demo" #ref="popover">Toggle</button>

        <div popover id="state-demo" #statePopover="popover">
          <p>Popover content</p>
          <button (click)="statePopover.close()">Close</button>
        </div>

        @if (statePopover.state() === 'open') {
          <p>Popover is currently open!</p>
        }
      `,
    })
    export class SampleComponent {}
    ```
  </Lang>
</CodeSample>

## Options [#options]

<TypeTable
  type="{
  class: { type: &#x22;string&#x22;, description: &#x22;Additional classes merged with the directive's own defaults (m-0 fixed — no padding: the surface that wears the directive decides) via cn().&#x22; },
  placement: {
    type: &#x22;Placement&#x22;,
    default: '&#x22;bottom&#x22;',
    description: &#x22;Position relative to the trigger. Any of the 12 @floating-ui/dom placements.&#x22;,
  },
  offset: { type: &#x22;number&#x22;, default: &#x22;4&#x22;, description: &#x22;Distance in pixels between the trigger and the popover.&#x22; },
  config: {
    type: &#x22;{ closeOnScroll?: boolean; closeOnClick?: boolean; closeOnFocusOut?: boolean }&#x22;,
    default: &#x22;{} — closeOnClick true only via [dropdown]; closeOnFocusOut false&#x22;,
    description: &#x22;Not re-exported from public-api.ts — pass a matching object literal inline, no import required.&#x22;,
  },
  lockPosition: {
    type: &#x22;boolean&#x22;,
    default: &#x22;false&#x22;,
    description: &#x22;Forces the popover to stay at the exact placement, disabling the flip()/shift() middleware.&#x22;,
  },
  hideWhenTriggerHidden: {
    type: &#x22;boolean&#x22;,
    default: &#x22;false&#x22;,
    description: &#x22;Hides the popover (visibility: hidden, still open) while its trigger is scrolled out of sight.&#x22;,
  },
  fillViewportWhenTight: {
    type: &#x22;boolean&#x22;,
    default: &#x22;false&#x22;,
    description: &#x22;When the requested side leaves less than minRoom pixels, the popover covers its trigger and takes the height of the viewport (--popover-available-height is then the height of the viewport).&#x22;,
  },
  minRoom: {
    type: &#x22;number&#x22;,
    default: &#x22;240&#x22;,
    description: &#x22;Room in pixels on the requested side under which fillViewportWhenTight applies.&#x22;,
  },
}"
/>

Read through a template reference (`#ref="popover"` or `"dropdown"`): `width` (`Signal<number>`, the trigger's
`offsetWidth`, handy for width-matched panels) and `state` (`Signal<"open" | "closed">`). Methods: `close()`,
`show()`, `toggle()`. No outputs — react to `state()` instead.

## Pitfalls [#pitfalls]

<Accordions>
  <Accordion title="import { PopoverDirective } from &#x22;@sinequa/galactik&#x22; fails to resolve">
    Not anymore, on this branch — both `PopoverDirective` and its `DropdownDirective` alias are exported from
    `public-api.ts`. Either import name resolves to the same class; the **selector you write in the template**
    (`[popover]` vs `[dropdown]`), not the TypeScript import name, is what decides the default `closeOnClick`.
  </Accordion>

  <Accordion title="A dropdown flashes open at the wrong position for a frame">
    Expected on the very first paint of a popover that has never opened before: the element starts
    `visibility: hidden` until the first `computePosition` resolves, specifically to avoid a flash at an
    unpositioned spot. If you still see a visible flash, check that nothing overrides that initial visibility with
    a `class` input.
  </Accordion>

  <Accordion title="A non-button trigger doesn't open the popover on click">
    The native auto-invoke behavior for `popovertarget` only applies to `<button>`/`<input type="button">`
    elements. A `<div>` or similar acting as a trigger (a context-menu anchor, for instance) needs to open the
    popover imperatively — grab the directive with a template reference and call `.show()`/`.toggle()` from your
    own event handler, as in [Programmatic control](#programmatic-control-and-reactive-state) above.
  </Accordion>

  <Accordion title="Not supported on this browser">
    The native Popover API requirement means no iOS 16 and below. Minimum versions: Chrome 114+, Edge 114+, Safari
    17+ (iOS 17+), Firefox 125+.
  </Accordion>

  <Accordion title="Two different popover implementations coexist">
    `@sinequa/ui` ships its own `PopoverDirective`/`DropdownDirective` with a similar API shape (the same
    `placement`/`offset`/`config`, the same `exportAs` pattern) but a distinct implementation and CSS — unlike
    `Menu`, which has fully migrated, **both implementations genuinely coexist** on this branch. Always check the
    actual import path before assuming which one a `Popover`/`Dropdown` symbol in a file refers to.
  </Accordion>
</Accordions>

## What's next [#whats-next]

<Cards>
  <Card title="Menu" href="/galactik/overlay/menu">
    The ARIA menu built on this same directive, for a list of actions with keyboard navigation.
  </Card>

  <Card title="@sinequa/galactik overview" href="/galactik">
    What this library is, and how it relates to atomic-angular.
  </Card>
</Cards>
