# Focus Back

A directive that sends **Shift+Tab**, pressed at the start of a panel, back to the element that opened it. It is what the Settings dialog uses so that Shift+Tab from a panel returns to the current entry of the navigation.

## Why

A panel that takes the focus by script (`tabindex="-1"`) is not in the Tab order. Shift+Tab from it, or from its first tabbable element, lands on the previous tabbable element of the document: the **last** button of a list of entries, not the one that was just activated. `focusBack` fixes that and leaves every other Tab to the browser.

## Imports

```ts
import { FocusBackDirective } from "@sinequa/atomic-angular";
```

## A navigation and its panel

The target changes with the current entry, so `[focusBack]` receives a function, read when the key is pressed. Tab to an entry, press Enter or Space (the panel takes the focus), then Shift+Tab: the focus returns to that entry. A mouse click only opens the panel.

<demo-focus-back-basic></demo-focus-back-basic>

```html
<nav #nav>
  @for (entry of entries; track entry) {
    <button [attr.aria-current]="current() === entry ? 'true' : null" (click)="open(entry, $event)">{{ entry }}</button>
  }
</nav>
<div #region tabindex="-1" role="region" [focusBack]="currentEntry"> … </div>
```

```typescript
protected readonly currentEntry = () => this.nav().nativeElement.querySelector<HTMLElement>('[aria-current="true"]');
```

## A fixed target

When the element that opens the panel never changes, pass it directly: a template reference is enough.

<demo-focus-back-element></demo-focus-back-element>

```html
<button #opener (click)="region.focus()">Open the panel</button>
<div #region tabindex="-1" role="region" aria-label="Panel" [focusBack]="opener"> … </div>
```

## A panel with nothing focusable

Only the panel itself has the focus. Shift+Tab from it still goes back to the target.

<demo-focus-back-empty></demo-focus-back-empty>

```html
<button #opener (click)="region.focus()">Open the read-only panel</button>
<div #region tabindex="-1" role="region" aria-label="Read-only panel" [focusBack]="opener">Nothing to tab to in here.</div>
```

## Notes

- Only a plain Shift+Tab is handled. With Ctrl, Alt or Meta the browser keeps the key.
- The first tabbable element is looked up when the key is pressed: enabled, displayed (not `display: none`, not `visibility: hidden`, not in a closed `<details>`), not `inert`, not taken out of the order by a negative `tabindex`, and not an unchecked radio of a group that has a checked one.
- When the target is `null`, `undefined`, a function that returns nothing, or an element that refuses the focus (disabled, hidden, detached), the browser decides: the key is swallowed only if the focus landed on the target.
- The directive does not move the focus into the panel: that stays the job of the code that opens it.

## API reference

### focusBack

| Input       | Type                                                                           | Default  | Description                                                                                                                                     |
| ----------- | ------------------------------------------------------------------------------ | -------- | ----------------------------------------------------------------------------------------------------------------------------------------------- |
| `focusBack` | `HTMLElement \| null \| undefined \| (() => HTMLElement \| null \| undefined)` | required | Where Shift+Tab goes back to: an element, or a function returning it, read when the key is pressed. Nothing to go back to: the browser decides. |
