# Floating Panel

`injectFloatingPanel()` keeps a floating panel — the popup of a combobox, a submenu, any list that hangs from a field — under (or beside) an anchor with Floating UI. `Select`, `Autocomplete`, `SubMenu` and the principal picker all use it: one place for what each of them used to do by hand. Call it from a constructor.

```ts
private readonly anchor = viewChild<ElementRef<HTMLElement>>("anchor");
private readonly panel = viewChild<ElementRef<HTMLElement>>("panel");

constructor() {
  injectFloatingPanel({
    panel: () => this.panel()?.nativeElement,
    anchor: () => this.anchor()?.nativeElement,
    placement: "bottom-start",
    matchAnchorWidth: true
  });
}
```

The panel is `position: fixed` (a class on it, so it is never in flow, not even on the frame it is created), and `visibility: hidden` until its first position is computed. It may appear and disappear: it is positioned each time it shows.

## Placement and width

Pick a placement and turn the width matching on and off. The panel flips and shifts when the room runs out.

<demo-floating-panel-basic></demo-floating-panel-basic>

```html
<button #anchor (click)="open.set(!open())">Open the panel</button>
@if (open()) {
  <div #panel class="fixed z-50 …">Hung from the button.</div>
}
```

## Out of a box that clips

An `absolute` panel is cut at the edge of an ancestor with `overflow: hidden`. A `fixed` one, positioned in viewport coordinates, is not.

<demo-floating-panel-clipped></demo-floating-panel-clipped>

## Above a dialog

A modal `<dialog>` clips what overflows its own box. With `topLayer`, the panel becomes a manual popover and goes into the browser's top layer, above the dialog and every ancestor.

<demo-floating-panel-top-layer></demo-floating-panel-top-layer>

```ts
injectFloatingPanel({ panel, anchor, topLayer: true });
```

## Following an anchor out of sight

In the top layer no ancestor clips the panel, so when its anchor scrolls out of the box it sits in, the panel floats over nothing. `hideWhenAnchorHidden` hides it (`visibility: hidden`) while the anchor is out of sight. `[popover]` / `[dropdown]` has the same option, `hideWhenTriggerHidden`. Toggle it and scroll the boxes.

<demo-floating-panel-hide-when-hidden></demo-floating-panel-hide-when-hidden>

```ts
injectFloatingPanel({ panel, anchor, topLayer: true, hideWhenAnchorHidden: true });
```

```html
<div popover id="actions" [hideWhenTriggerHidden]="true">…</div>
```

## Short of room under the trigger

`flip()` only reacts to an overflow, and a popover that is shrunk to the room under its trigger never overflows: near the bottom of a short window (or at 200% zoom) it stays squeezed there. `[fillViewportWhenTight]="true"` covers that case: when the requested side leaves less than `minRoom` (240 px by default), the popover covers its trigger and takes the height of the viewport. A short popover stays on its trigger, a tall one fills the window, and `--popover-available-height` is then the height of the viewport. Toggle the option, then shorten the window.

<demo-popover-fill-viewport></demo-popover-fill-viewport>

```html
<div popover id="values" [fillViewportWhenTight]="true" [minRoom]="240">…</div>
```

## Closing when the focus leaves

A popover is dismissed by a press outside, but not by <kbd>Tab</kbd>: the native light dismiss only reacts to a press, so a keyboard user who tabs out of it leaves it open over the page. `closeOnFocusOut` in `[config]` closes it when the focus lands outside both the popover and its trigger. Leave it off for a popover whose focus stays on an element outside it on purpose (a combobox input, an autocomplete).

<demo-popover-close-on-focus-out></demo-popover-close-on-focus-out>

```html
<div popover id="actions" [config]="{ closeOnFocusOut: true }">…</div>
```

## API Reference

| Option                | Type                                     | Default          | Description                                                                      |
| --------------------- | ---------------------------------------- | ---------------- | -------------------------------------------------------------------------------- |
| `panel`               | `() => HTMLElement \| null \| undefined` | —                | The panel. A signal read; it may appear and disappear.                           |
| `anchor`              | `() => HTMLElement \| null \| undefined` | —                | The element the panel hangs from.                                                |
| `placement`           | `Placement \| (() => Placement)`         | `"bottom-start"` | Any Floating UI placement.                                                       |
| `offset`              | `number \| (() => number)`               | `4`              | Distance from the anchor, in pixels.                                             |
| `flip`                | `boolean \| (() => boolean)`             | `true`           | Flips the panel to the opposite side when it does not fit. Turn it off to keep `placement`. |
| `arrow`               | `() => HTMLElement \| null \| undefined` | —                | An arrow element inside the panel, slid along the edge facing the anchor. `data-placement` is written on the panel. |
| `padding`             | `number`                                 | `8`              | Margin kept from the viewport edges.                                             |
| `anchorWidthVariable` | `string`                                 | —                | A CSS custom property (`"--select-trigger-w"`) that receives the anchor's width. |
| `matchAnchorWidth`    | `boolean \| (() => boolean)`             | `false`          | Gives the panel the anchor's width.                                              |
| `topLayer`            | `boolean \| (() => boolean)`             | `false`          | `popover="manual"` + `showPopover()`: above a dialog.                            |
| `maxHeightVariable`   | `string`                                 | —                | A CSS custom property (`"--floating-max-h"`) that receives the height left.      |
| `hideWhenAnchorHidden` | `boolean \| (() => boolean)`            | `false`          | Hides the panel while the anchor is scrolled out of sight.                       |
| `afterPosition`       | `(anchor, panel) => void`                | —                | Runs after each position update.                                                 |
