# Dialog (/galactik/overlay/dialog)



A confirmation prompt, an edit form, a notice that needs an explicit dismissal — each of those is a window
that has to sit above the rest of the page, trap focus while it is open, and hand a result back to whoever
opened it. `Dialog` is that window, built on the native HTML `<dialog>` element (or a `[dialog]` attribute on
any other host), and `createCallable`/`injectCallRef` is the typed call/result API most of this page teaches.

<Callout title="Concept — native top layer">
  The browser's `<dialog>` element renders in the **top layer**, a stacking context above everything else in the
  document — no application `z-index` can cover it, and none is needed to keep it on top. `showModal()` also
  gives it a native `::backdrop` pseudo-element and traps focus inside it for free. `Dialog` prefers a real
  `<dialog>` tag for exactly this reason, and falls back to a `[dialog]` attribute (with a manual backdrop and
  `Escape` handling) only for hosts that cannot be a `<dialog>` tag.
</Callout>

## Minimal example [#minimal-example]

The recommended, imperative way to open a dialog: bind a component once with `createCallable`, then `await` it
from anywhere. `provideCallable()` must be registered once at bootstrap — see [Options](#options).

<CodeSample id="dialog-basic" title="A confirm dialog, called and awaited">
  <Lang value="angular">
    <Tabs items="[&#x22;confirm-dialog.ts&#x22;, &#x22;sample.component.ts&#x22;]">
      <Tab value="confirm-dialog.ts">
        ```ts title="confirm-dialog.ts"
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
          template: `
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
          `,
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
        ```
      </Tab>

      <Tab value="sample.component.ts">
        ```ts title="sample.component.ts"
        import { Component, signal } from "@angular/core";
        import { ButtonComponent } from "@sinequa/galactik";
        import { Confirm } from "./confirm-dialog";

        @Component({
          selector: "sample-component",
          imports: [ButtonComponent],
          template: `
            <button variant="primary" size="md" (click)="deleteItem()">Delete item…</button>
            @if (deleted()) {
              <p>Item was deleted.</p>
            }
          `,
        })
        export class SampleComponent {
          protected readonly deleted = signal(false);

          protected async deleteItem() {
            const confirmed = await Confirm.call({ message: "Delete this item? This cannot be undone." });
            if (confirmed) this.deleted.set(true);
          }
        }
        ```
      </Tab>
    </Tabs>
  </Lang>
</CodeSample>

`(closed)="call.end($event === 'dialog-confirm')"` resolves the promise however the dialog closes — clicking
Confirm, clicking Cancel, or pressing `Escape` all reach the same handler, with no dedicated "Escape" branch
to write.

## How it works [#how-it-works]

Three things happen once, in order: the dialog opens through one of three methods, its content mounts, and
closing it resolves whatever awaited the call.

```mermaid
flowchart TD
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
    Dialog -- "closed (DialogEvent)" --> Host
```

`DialogContent` never needs a `for` or an explicit id to associate its title: `DialogTitle` publishes its own
id (generated, or set explicitly) into the `MODAL_LABEL` token it shares with `DialogContent`, which reads it
back for `aria-labelledby`. The same token pattern lets `DialogHeader`'s built-in close button — and any
custom sub-component you project — close the dialog by injecting `DIALOG_REF`, without ever depending on
`DialogComponent` itself (see [Pitfalls](#pitfalls)).

**Three open modes**, all on the same template reference:

* `show()` — non-modal. On a real `<dialog>` tag this has **no** backdrop.
* `showModal()` — modal, native `<dialog>` semantics (native focus trap, native `Escape`) when applied to a
  real `<dialog>` tag.
* `showPopover()` — the native Popover API, light-dismiss.

The imperative call itself goes through `DialogService`, which `createCallable` wraps:

```mermaid
sequenceDiagram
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
    Service->>Instance: after unmountDelay, destroyInstance()
```

Calling a callable more than once mounts independent, concurrently open instances rather than replacing the
previous one — `DialogService.call()` stacks by design, which is what lets `injectCallRef().index()` and
`.stackSize()` drive position-aware UI in a stacked notification (see [Recipes](#recipes)).

## Recipes [#recipes]

### Compose all six slots, and the three open modes [#compose-all-six-slots-and-the-three-open-modes]

A declarative (non-callable) dialog, using every layout slot plus the three ways to open the same `<dialog>`
reference.

<CodeSample id="dialog-full-composition" title="All six slots, three open modes">
  <Lang value="angular">
    ```ts title="sample.component.ts"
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
      template: `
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
      `,
    })
    export class SampleComponent {}
    ```
  </Lang>
</CodeSample>

### Typed payload in, typed result out [#typed-payload-in-typed-result-out]

`createCallable<P, R>` types both the arguments passed into `call(props)` and the value the promise resolves
with — here a `{ name: string } | null` result, `null` on cancel.

<CodeSample id="dialog-typed-form" title="Editing a name, with a typed result">
  <Lang value="angular">
    ```ts title="edit-name-dialog.ts"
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
      template: `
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
      `,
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
    ```
  </Lang>
</CodeSample>

### Stacked, position-aware dialogs [#stacked-position-aware-dialogs]

Calling a callable several times in a row mounts independent, concurrently open instances rather than
replacing the previous one. `injectCallRef()` exposes `index()`/`stackSize()` for position-aware UI, and
`ended()` for driving an exit-animation state while teardown is pending. `call(props, options)` also accepts
an explicit `injector` — useful when `provideCallable()` was not registered, or from a lazily-loaded
subtree, whose route-level providers the dialog then resolves too — an `unmountDelay` that leaves time for a CSS exit transition before the component is destroyed, and a
`container` that changes where the dialog is mounted ([next recipe](#open-a-dialog-from-inside-a-native-popover--container)).

<CodeSample id="dialog-stacked" title="A stacked, dismissible notice">
  <Lang value="angular">
    ```ts title="stacked-toast-dialog.ts"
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
      template: `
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
      `,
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
    ```
  </Lang>
</CodeSample>

### Close the parent dialog from a projected sub-component — `DIALOG_REF` [#close-the-parent-dialog-from-a-projected-sub-component--dialog_ref]

Content projected into a dialog — including your own reusable pieces, not just `DialogHeader`'s built-in
close button — closes the parent dialog by injecting `DIALOG_REF`. This is exactly the pattern
`DialogHeaderComponent`'s own close button uses internally.

<CodeSample id="dialog-ref-subcomponent" title="A reusable close button for projected content">
  <Lang value="angular">
    ```ts title="dialog-close-button.ts"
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
    ```
  </Lang>
</CodeSample>

### Open a dialog from inside a native popover — `container` [#open-a-dialog-from-inside-a-native-popover--container]

A callable dialog is mounted in `document.body`. That is a problem when the caller lives in a native
`popover="auto"` (the `[popover]` directive, a filter panel, a dropdown): `showModal()` hides every auto popover
that is **not an ancestor of the dialog**, so the popover closes the instant the dialog opens — and whatever
the popover rendered is destroyed with it, the dialog included.

Pass the popover element as `container`: the dialog is then a DOM descendant of the popover, the browser keeps
the popover open behind the modal, and the dialog still renders in the top layer above it.

```mermaid
sequenceDiagram
    participant Facet as Component in the popover
    participant Service as DialogService
    participant Popover as popover="auto"
    Facet->>Service: Confirm.call(props, container = popover)
    Service->>Popover: appendChild(dialog host)
    Service->>Popover: dialog.showModal()
    Note over Popover: dialog is a descendant, so the popover stays open
    Popover-->>Facet: call resolves, popover still open
```

<CodeSample id="dialog-in-popover" title="A dialog opened from a popover, without closing it">
  <Lang value="angular">
    ```ts title="sample.component.ts"
    import { Component, ElementRef, inject } from "@angular/core";
    import { ButtonComponent } from "@sinequa/galactik";
    import { Confirm } from "./confirm-dialog";

    @Component({
      selector: "sample-component",
      imports: [ButtonComponent],
      template: `
        <button variant="secondary" size="md" popovertarget="actions-popover">Actions</button>
        <div popover id="actions-popover" class="p-3">
          <button variant="primary" size="md" (click)="remove()">Delete item…</button>
        </div>
      `,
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
    ```
  </Lang>
</CodeSample>

`closest("[popover]")` keeps the component reusable: inside a popover it mounts there, anywhere else it falls
back to `document.body`. `ConfirmDialog` is the one from the [minimal example](#minimal-example) — nothing in
the dialog itself changes.

Mounting in the popover has one side effect to know: the dialog inherits whatever the popover's ancestors
do with events. A popover that stops `click`/`keydown` propagation (to isolate itself from a toolbar, say) also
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

`provideCallable()` — registered once at bootstrap (`providers: [provideCallable()]`) — captures the root
`Injector` so `Callable.call(props)` works without passing `{ injector }` explicitly. Without it, and with no
`injector` passed in `options`, `call()` throws synchronously.

## Pitfalls [#pitfalls]

<Accordions>
  <Accordion title="Crash: `ɵcmp undefined`, from a component projected into a dialog">
    You injected `DialogComponent` directly from a sub-component rendered inside the dialog — a custom footer
    button, a custom header action. `DialogComponent` renders the very content that would be importing it, so
    that is a circular dependency, not a plain DI mistake.

    Inject `DIALOG_REF` instead — see [Close the parent dialog from a projected sub-component](#close-the-parent-dialog-from-a-projected-sub-component--dialog_ref) above. It resolves to the same dialog without ever importing
    `DialogComponent`'s type.
  </Accordion>

  <Accordion title="A dialog opened with show() has no backdrop and Escape does nothing">
    Expected, and it depends on which host you used. On a real `<dialog>` tag, `show()` opens **non-modally** — no
    backdrop, no native `Escape` handling, by browser design; only `showModal()`/`openModal()` get those. On a
    `[dialog]` **attribute** host, there is no such distinction: the component cannot tell `show()` from
    `showModal()` there, so `show()` still gets the manual backdrop and the manual `document:keydown.escape`
    listener.

    Use a real `<dialog>` tag when you want a genuinely backdrop-less, `Escape`-inert non-modal window; use
    `openModal()` (which forces `isModal` unconditionally) when you want a `[dialog]` host to never close on a
    backdrop click.
  </Accordion>

  <Accordion title="A field inside the dialog forgets what the user typed on reopen">
    `DialogComponent`'s template wraps all projected content in `@if (isOpen())` — closing it fully **destroys**
    the projected tree rather than hiding it. Any local component state inside a declaratively-wired (non-callable)
    dialog body resets on every reopen.

    For state that should survive a close/reopen cycle, lift it above the dialog (a parent component field, a
    service) rather than holding it in a component that only exists while the dialog is open.
  </Accordion>

  <Accordion title="The close button is announced in English in a translated application">
    The built-in close button is named by `closeLabel`, which defaults to the English `"Close"` — the library
    translates nothing. Set it &#x2A;*once on the `<dialog>`** and every `DialogHeader` inside inherits it, including the
    default header a `<dialog>` renders when you project no `DialogContent`:
    `<dialog closeLabel="Fermer">`. A `DialogHeader` that sets its own `closeLabel` keeps it.

    (A dialog with no `DialogTitle` has no accessible name whichever header it uses: project a titled
    `DialogContent` rather than relying on the default one.)
  </Accordion>

  <Accordion title="I set an id on DialogDescription and aria-describedby is still missing">
    Only `aria-labelledby` is wired automatically, through the `MODAL_LABEL` token shared between `DialogTitle` and
    `DialogContent`. There is no equivalent auto-wiring for `DialogDescription` into `aria-describedby`.

    Set an explicit `id` directly on `<DialogDescription id="...">` — it is a bare `@Directive`, so native
    attributes pass through — and bind `[attr.aria-describedby]` on `<DialogContent>` yourself.
  </Accordion>

  <Accordion title="DialogContent's children don't behave like projected content">
    `DialogContent`, like `DialogBody`, `DialogFooter`, `DialogTitle` and `DialogDescription`, is a bare
    `@Directive`, not a `@Component` — it has no template of its own, so its children are the literal markup you
    wrote between the tags, not content projected through an `<ng-content>`. Only `DialogHeader` is a real
    `@Component`, with two `<ng-content select>` slots plus the built-in close button.
  </Accordion>

  <Accordion title="Stacked callable dialogs all dim the page at once">
    `DialogService.syncStack()` tags every instance except the bottom-most with an `atomic-dialog--behind` host
    class, meant to leave exactly one visible backdrop for a whole stack — but `@sinequa/galactik` ships no CSS for
    it. Nothing acts on that class unless your application defines the rule.

    ```css title="global stylesheet" partial
    .atomic-dialog--behind dialog::backdrop {
      background: transparent;
      backdrop-filter: none;
    }
    ```

    Add the equivalent for the manual backdrop `<div>` too, if you stack `[dialog]` attribute hosts.
  </Accordion>

  <Accordion title="The popover closes as soon as the dialog opens">
    `showModal()` closes every native `popover="auto"` that is not an **ancestor** of the dialog. A callable dialog
    is mounted in `document.body`, so it is never one: opening it from inside a popover hides that popover — and
    destroys whatever it rendered, the caller and the dialog with it. The symptom is a dialog that flashes and
    disappears, or never seems to open.

    Pass the popover as the call's `container` — see
    [Open a dialog from inside a native popover](#open-a-dialog-from-inside-a-native-popover--container). A
    popover with `popover="manual"` is not affected, but then it no longer closes on outside click or `Escape`.
  </Accordion>

  <Accordion title="The code after `await Callable.call()` runs on a destroyed component">
    A callable dialog outlives the component that opened it: if that component is destroyed while the dialog is
    open, the promise stays pending, and whatever eventually ends the call resumes your code on a component that no
    longer exists.

    Pass the caller's `DestroyRef` in the call options. When it is destroyed, the call ends and the promise
    resolves with `undefined` (the instance is torn down), so you can bail out:

    ```ts title="saved-chats.component.ts" partial
    const destroyRef = inject(DestroyRef);

    async rename(): Promise<void> {
      const name = await RenameDialog.call({ current: this.name() }, { destroyRef });
      if (name === undefined) return; // dismissed, or this component was destroyed
      this.save(name);
    }
    ```

    The registration is dropped as soon as the call ends normally. A result type that already uses `undefined`
    for "dismissed" needs no extra handling.
  </Accordion>

  <Accordion title="Two different Dialog components, same vocabulary">
    `@sinequa/ui`'s `Dialog` (the library `@sinequa/galactik` is replacing) is a **different implementation** with
    an overlapping vocabulary — the same `createCallable`/`injectCallRef`/`DialogService` concept, even the same
    `DialogEvent`-shaped close events — but a distinct component tree (no separate `DialogBody`/`DialogDescription`
    split) and a separate module. Check the import path before assuming two dialog-related symbols are the same
    one; do not mix imports from `@sinequa/ui` and `@sinequa/galactik` in the same file.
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
