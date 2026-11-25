import { Component, computed, effect, inject } from "@angular/core";
import { toSignal } from "@angular/core/rxjs-interop";
import { provideTranslocoScope, TranslocoService } from "@jsverse/transloco";
import { AppStore, ApplicationService } from "@sinequa/atomic-angular";
import { WorkspacesShell } from "@sinequa/atomic-angular/document-workspaces";
import { SearchWidth } from "@pages/search/search-width";

/**
 * The document workspaces page: hosts the library's `<workspaces-shell>` (list, detail, upload, sharing and preview of the
 * workspaces). The shell brings its own `document-workspaces` Transloco scope.
 *
 * The preview's "Ask follow-up" button is hidden (ES-34654): its click is not specified yet, so Mint binds no `(askFollowUp)`
 * and the button would do nothing. The library has no input to turn it off, hence the variant on the shell below, which
 * targets the button by its chat icon. To bring it back, bind `(askFollowUp)` on the shell and drop the variant.
 */
@Component({
  selector: "app-workspaces-page",
  imports: [WorkspacesShell],
  providers: [provideTranslocoScope("document-workspaces")],
  // Same layout contract as the collections page: `main` has a min-height, not a height, so the host takes the room it
  // leaves and the shell is laid out absolutely inside it, which bounds the height its lists and its preview scroll in.
  host: { class: "relative block flex-1", "[style.--content-max-width.px]": "width.contentMaxWidth()" },
  template: `
    <div class="absolute inset-0 flex flex-col px-(--spacing-md) py-(--spacing-xl)">
      @if (pageTitle(); as title) {
        <h1 class="sr-only">{{ title }}</h1>
      }
      <workspaces-shell
        class="min-h-0 flex-1 [&_document-preview-panel_button:has(chat-plus-icon)]:hidden!"
        uploadEndpoint="/api/v2/agent-workspace/ingest/file" [queryName]="queryName()" />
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

  constructor() {
    effect(() => {
      const title = this.pageTitle();
      if (title) this.applicationService.setTitle(title);
    });
  }
}
