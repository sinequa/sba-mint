import { Component, effect, inject } from "@angular/core";
import { toSignal } from "@angular/core/rxjs-interop";
import { provideTranslocoScope, TranslocoService } from "@jsverse/transloco";
import { ApplicationService, CollectionsManager } from "@sinequa/atomic-angular";

/**
 * The collections page: hosts the library's `CollectionsManager`, which lists, creates, opens and deletes the user's collections
 * and applies one to the filters (it opens `/search?b=<name>`). Collections stand in for the workspaces until those ship.
 */
@Component({
  selector: "app-collections-page",
  imports: [CollectionsManager],
  providers: [provideTranslocoScope("collections")],
  template: `
    <div class="mx-auto flex h-full max-w-5xl flex-col px-(--spacing-md) py-(--spacing-xl)">
      @if (pageTitle(); as title) {
        <h1 class="sr-only">{{ title }}</h1>
      }
      <collections-manager class="min-h-0 flex-1" />
    </div>
  `
})
export class CollectionsPageComponent {
  private readonly transloco = inject(TranslocoService);
  private readonly applicationService = inject(ApplicationService);

  protected readonly pageTitle = toSignal(this.transloco.selectTranslate("pageTitle.collections"));

  constructor() {
    effect(() => {
      const title = this.pageTitle();
      if (title) this.applicationService.setTitle(title);
    });
  }
}
