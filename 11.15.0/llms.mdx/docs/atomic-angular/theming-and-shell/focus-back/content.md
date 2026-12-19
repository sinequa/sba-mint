# FocusBack (/atomic-angular/theming-and-shell/focus-back)



`FocusBackDirective` (`[focusBack]`) fixes a keyboard detail of every "list of entries and a panel" layout: after an entry
is activated and the panel takes the focus, Shift+Tab goes back to **that** entry instead of the last one of the list.

## Minimal example [#minimal-example]

<CodeSample id="focus-back-basic" title="A fixed opener and its panel">
  <Lang value="angular">
    ```ts title="panel.component.ts"
    import { Component, viewChild, type ElementRef } from "@angular/core";
    import { FocusBackDirective } from "@sinequa/atomic-angular";

    @Component({
      selector: "app-panel",
      imports: [FocusBackDirective],
      template: `
        <button #opener type="button" (click)="open()">Open the panel</button>
        <div #region role="region" aria-label="Panel" tabindex="-1" [focusBack]="opener">
          <input aria-label="Name" />
        </div>
      `,
    })
    export class PanelComponent {
      private readonly region = viewChild.required<ElementRef<HTMLElement>>("region");

      protected open() {
        this.region().nativeElement.focus();
      }
    }
    ```
  </Lang>
</CodeSample>

## How it works [#how-it-works]

A panel that takes the focus by script has `tabindex="-1"`: it is **not** in the Tab order. Shift+Tab from it, or from its
first tabbable element, lands on the previous tabbable element of the document. When the panel follows a list of buttons,
that is the last button, whichever one was activated.

```mermaid
sequenceDiagram
  participant U as User
  participant E as Entry (button)
  participant P as Panel (tabindex -1)
  U->>E: Enter or Space
  E->>P: the code focuses the panel
  U->>P: Shift+Tab
  P-->>E: focusBack sends the focus back to the entry
```

The directive listens to `keydown` on its host. It acts only on a plain Shift+Tab (no Ctrl, Alt or Meta) whose target is the host
itself or its first tabbable element. That element is looked up when the key is pressed, and must be enabled, displayed (not
`display: none`, not `visibility: hidden`, not inside a closed `<details>`), not `inert`, not taken out of the order by a negative
`tabindex`, and not an unchecked radio of a group that has a checked one.

Any other Tab is left to the browser. So is Shift+Tab when there is nothing to go back to, and when the target **refuses the focus**
(disabled, hidden, detached): the focus is tried first, and the key is swallowed only if it landed on the target.

It does not move the focus into the panel: that stays the job of the code that opens it.

## Recipes [#recipes]

<CodeSample id="focus-back-current-entry" title="The target changes: pass a function">
  <Lang value="angular">
    ```ts title="settings-like.component.ts"
    import { Component, signal, viewChild, type ElementRef } from "@angular/core";
    import { FocusBackDirective } from "@sinequa/atomic-angular";

    @Component({
      selector: "app-settings-like",
      imports: [FocusBackDirective],
      template: `
        <nav #nav aria-label="Sections">
          @for (entry of entries; track entry) {
            <button type="button" [attr.aria-current]="current() === entry ? 'true' : null" (click)="open(entry, $event)">
              {{ entry }}
            </button>
          }
        </nav>
        <div #region role="region" aria-label="Section" tabindex="-1" [focusBack]="currentEntry">
          <input aria-label="Value" />
        </div>
      `,
    })
    export class SettingsLikeComponent {
      protected readonly entries = ["Account", "Appearance", "Alerts"];
      protected readonly current = signal("Account");
      private readonly nav = viewChild.required<ElementRef<HTMLElement>>("nav");
      private readonly region = viewChild.required<ElementRef<HTMLElement>>("region");

      protected readonly currentEntry = () => this.nav().nativeElement.querySelector<HTMLElement>('[aria-current="true"]');

      protected open(entry: string, event: MouseEvent) {
        this.current.set(entry);
        // Enter and Space fire a click with `detail === 0`: only they move the focus to the panel.
        if (event.detail === 0) queueMicrotask(() => this.region().nativeElement.focus());
      }
    }
    ```
  </Lang>
</CodeSample>

The function is read when the key is pressed, so it always sees the current entry.

## Options [#options]

<TypeTable
  type="{
  focusBack: {
    type: &#x22;HTMLElement | null | undefined | (() => HTMLElement | null | undefined)&#x22;,
    description: &#x22;Where Shift+Tab goes back to: an element, or a function returning it, read when the key is pressed. Required. Nothing to go back to: the browser decides.&#x22;,
  },
}"
/>

## Pitfalls [#pitfalls]

<Accordions>
  <Accordion title="Shift+Tab still lands on the last entry of the list">
    The directive is on an element that does not contain the focus. Put `[focusBack]` on the panel that receives it
    (`tabindex="-1"`), not on the navigation.
  </Accordion>

  <Accordion title="Shift+Tab from the second field does nothing special">
    That is intended: only the start of the panel goes back. Shift+Tab between two elements of the panel stays native.
  </Accordion>

  <Accordion title="Shift+Tab does nothing special although a target is given">
    The target refused the focus (disabled, hidden, detached, or not focusable), so the directive left the key to the browser.
    Check that the element is enabled and displayed when the key is pressed.
  </Accordion>

  <Accordion title="The focus goes back to the wrong entry">
    A fixed element (`[focusBack]="opener"`) never changes. When the entry depends on the state, pass a function that
    reads it.
  </Accordion>
</Accordions>

## What's next [#whats-next]

<Cards>
  <Card title="Settings dialog" href="/atomic-angular/theming-and-shell/settings-dialog">
    The dialog that uses this directive between its navigation and its panels.
  </Card>
</Cards>
