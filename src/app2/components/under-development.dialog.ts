import { afterNextRender, Component, DestroyRef, inject, signal, viewChild } from "@angular/core";
import {
  ButtonComponent,
  createCallable,
  DialogBodyComponent,
  DialogComponent,
  DialogContentComponent,
  DialogFooterComponent,
  DialogHeaderComponent,
  DialogResult,
  DialogTitleComponent,
  injectCallRef
} from "@sinequa/galactik";

/** Auto-dismiss delay for the startup notice, in seconds. */
const AUTO_CLOSE_SECONDS = 10;

/**
 * Modal warning shown once at startup: signals that the application is under
 * development. Built on galactik's Dialog primitives and exposed as a
 * `createCallable` (see {@link UnderDevelopment}). It closes automatically after
 * {@link AUTO_CLOSE_SECONDS} seconds, with a live countdown.
 *
 * Note: galactik's `createCallable` only exposes `call()` — it has no caller-side
 * `end(promise, value)` like ngx-call's "caller-resolve" example — so the timeout
 * is driven from inside the dialog itself, for the same end result.
 */
@Component({
  selector: "under-development-dialog",
  standalone: true,
  imports: [ButtonComponent, DialogComponent, DialogTitleComponent, DialogContentComponent, DialogBodyComponent, DialogFooterComponent, DialogHeaderComponent],
  template: `
    <dialog #dialog (closed)="call.end($event)">
      <DialogContent size="md">
        <DialogHeader>
          <DialogTitle>Application under development</DialogTitle>
        </DialogHeader>

        <DialogBody>
          <p>
            This application is under development. Some features may be incomplete,
            unstable, or subject to change without notice.
          </p>
          <p class="mt-2 text-sm opacity-70">
            This message closes automatically in {{ secondsLeft() }}s.
          </p>
        </DialogBody>

        <DialogFooter>
          <button variant="primary" (click)="dialog.close('dialog-confirm')">Got it</button>
        </DialogFooter>
      </DialogContent>
    </dialog>
  `
})
export class UnderDevelopmentDialogComponent {
  protected readonly call = injectCallRef<void, DialogResult>();
  readonly dialog = viewChild<DialogComponent>(DialogComponent);

  /** Remaining seconds before the automatic close (drives the countdown label). */
  protected readonly secondsLeft = signal(AUTO_CLOSE_SECONDS);

  constructor() {
    const destroyRef = inject(DestroyRef);

    afterNextRender(() => this.dialog()?.showModal());

    // Auto-close countdown: tick every second, close the dialog when it reaches zero.
    const ticker = setInterval(() => {
      const left = this.secondsLeft() - 1;
      this.secondsLeft.set(Math.max(left, 0));
      if (left <= 0) {
        clearInterval(ticker);
        this.dialog()?.close();
      }
    }, 1000);

    // Stop the timer if the user closes manually first (component destroyed).
    destroyRef.onDestroy(() => clearInterval(ticker));
  }
}

/** Imperative entry point: `void UnderDevelopment.call()`. */
export const UnderDevelopment = createCallable<void, DialogResult>(UnderDevelopmentDialogComponent);
