import { Injectable, signal } from "@angular/core";

/**
 * Whether the history panel, beside the sidebar, is open.
 *
 * A service rather than a signal of `AppComponent`: the panel lives in `app.html`, but what opens it is the
 * History entry of the sidebar, which is another component of another file.
 */
@Injectable({ providedIn: "root" })
export class HistoryPanelService {
  /** Writable: the panel binds it two-way (`[(open)]`), so its close button and Escape write it back. */
  readonly open = signal(false);

  toggle(): void {
    this.open.update(open => !open);
  }

  close(): void {
    this.open.set(false);
  }
}
