import { Component, effect, inject } from "@angular/core";
import { toSignal } from "@angular/core/rxjs-interop";
import { provideTranslocoScope, TranslocoService } from "@jsverse/transloco";
import { ApplicationService, CollectionsManager } from "@sinequa/atomic-angular";
import { SearchWidth } from "@pages/search/search-width";

/**
 * The collections page: hosts the library's `CollectionsManager`, which lists, creates, opens and deletes the user's collections
 * and applies one to the filters (it opens `/search?b=<name>`). Collections stand in for the workspaces until those ship.
 */
@Component({
  selector: "app-collections-page",
  imports: [CollectionsManager],
  providers: [provideTranslocoScope("collections")],
  // `main` is a column flex with a `min-height`, not a height: a `h-full` inside it has nothing to resolve against and
  // falls back to the content. The host takes the room `main` leaves it, and the page is laid out inside it
  // (absolutely, so that a long list cannot grow `main` instead of scrolling in the manager). No width cap here: the
  // manager centers and caps its lists itself, and leaves the detail the whole width for its preview.
  host: { class: "relative block flex-1", "[style.--content-max-width.px]": "width.contentMaxWidth()" },
  template: `
    <div class="absolute inset-0 flex flex-col px-(--spacing-md) py-(--spacing-xl)">
      @if (pageTitle(); as title) {
        <h1 class="sr-only">{{ title }}</h1>
      }
      <collections-manager class="min-h-0 flex-1" />
    </div>
  `
})
export class CollectionsPageComponent {
  protected readonly width = inject(SearchWidth);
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
