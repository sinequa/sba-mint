import { Component, computed, DestroyRef, effect, inject, signal } from "@angular/core";
import { toSignal } from "@angular/core/rxjs-interop";
import { provideTranslocoScope, TranslocoPipe, TranslocoService } from "@jsverse/transloco";
import { onAuthEvent } from "@sinequa/atomic";
import { AppStore, ApplicationService } from "@sinequa/atomic-angular";
import { WorkspacesShell } from "@sinequa/atomic-angular/document-workspaces";
import { ButtonComponent } from "@sinequa/galactik";
import { SearchWidth } from "@pages/search/search-width";

/**
 * The two calls that tell whether the user may use the workspaces at all: the list of workspaces and the upload status. A 403
 * on either one means the feature is refused for this user (no licence, no right); a 403 on anything else under
 * `agent-workspace` belongs to one workspace or one action, and the shell reports it where it happens.
 */
const WORKSPACES_GATE = /\/agent-workspace\/(search|status)(\?|$)/;

/**
 * The document workspaces page: hosts the library's `<workspaces-shell>` (list, detail, upload, sharing and preview of the
 * workspaces). The shell brings its own `document-workspaces` Transloco scope.
 *
 * When the server refuses the workspaces with a 403, retrying the same calls cannot help: the shell is replaced by the message
 * and a Retry button that reloads the whole page. The upload status polling belongs to the shell's own `UploadService`, so
 * it stops with the shell, here as when the user leaves the page.
 *
 * The preview's "Ask follow-up" button is hidden (ES-34654): its click is not specified yet, so Mint binds no `(askFollowUp)`
 * and the button would do nothing. The library has no input to turn it off, hence the variant on the shell below, which
 * targets the button by its chat icon. To bring it back, bind `(askFollowUp)` on the shell and drop the variant.
 */
@Component({
  selector: "app-workspaces-page",
  imports: [WorkspacesShell, TranslocoPipe, ButtonComponent],
  providers: [provideTranslocoScope("document-workspaces")],
  // Same layout contract as the collections page: `main` has a min-height, not a height, so the host takes the room it
  // leaves and the shell is laid out absolutely inside it, which bounds the height its lists and its preview scroll in.
  host: { class: "relative block flex-1", "[style.--content-max-width.px]": "width.contentMaxWidth()" },
  template: `
    <div class="absolute inset-0 flex flex-col px-(--spacing-md) py-(--spacing-xl)">
      @if (pageTitle(); as title) {
        <h1 class="sr-only">{{ title }}</h1>
      }
      @if (forbidden()) {
        <div role="alert" class="flex min-h-0 flex-1 flex-col items-center justify-center gap-(--spacing-xs) text-center">
          <p class="type-h6 text-(--font-primary-dark)">{{ "documentWorkspaces.errors.forbidden" | transloco }}</p>
          <button variant="secondary" (click)="reload()">{{ "documentWorkspaces.common.retry" | transloco }}</button>
        </div>
      } @else {
        <workspaces-shell
          class="min-h-0 flex-1 [&_document-preview-panel_button:has(chat-plus-icon)]:hidden!"
          uploadEndpoint="/api/v2/agent-workspace/ingest/file"
          [queryName]="queryName()"
        />
      }
    </div>
  `
})
export class WorkspacesPageComponent {
  protected readonly width = inject(SearchWidth);
  private readonly transloco = inject(TranslocoService);
  private readonly applicationService = inject(ApplicationService);
  private readonly appStore = inject(AppStore);

  protected readonly pageTitle = toSignal(this.transloco.selectTranslate("pageTitle.workspaces"));

  /** The default query of the app, used to render document previews; `_query` while the configuration is loading. */
  protected readonly queryName = computed(() => this.appStore.defaultQueryName() || "_query");

  /** The server refused the workspaces (403): only the message and the Retry button remain. */
  protected readonly forbidden = signal(false);

  constructor() {
    effect(() => {
      const title = this.pageTitle();
      if (title) this.applicationService.setTitle(title);
    });

    const stopListening = onAuthEvent("requestFailed", ({ endpoint, status }) => {
      if (status !== 403 || !WORKSPACES_GATE.test(endpoint)) return;
      this.forbidden.set(true);
    });
    inject(DestroyRef).onDestroy(() => stopListening());
  }

  /** A 403 is an authorization problem: a full reload re-reads the session, the licence and the configuration. */
  protected reload(): void {
    window.location.reload();
  }
}
