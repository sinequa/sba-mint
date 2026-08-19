import { afterNextRender, ChangeDetectorRef, Component, effect, inject, signal } from "@angular/core";
import { Router, RouterModule } from "@angular/router";
import { RowGridComponent } from "@components/row-grid/row-grid";
import { provideTranslocoScope, TranslocoPipe, TranslocoService } from "@jsverse/transloco";

import { getQueryParamsFromUrl, notify } from "@sinequa/atomic";
import { ApplicationService, SavedSearchesService, SearchItem } from "@sinequa/atomic-angular";
import { ButtonComponent } from "@sinequa/galactik";
import { StarIcon, TrashIcon } from "@sinequa/ui";

@Component({
  selector: "SavedSearches",
  imports: [RouterModule, TranslocoPipe, ButtonComponent, RowGridComponent, TrashIcon, StarIcon],
  templateUrl: "./saved-searches.component.html",
  providers: [provideTranslocoScope("searches")]
})
export class SavedSearchesComponent {
  cdr = inject(ChangeDetectorRef);
  private readonly transloco = inject(TranslocoService);

  private readonly router = inject(Router);
  private readonly savedSearchesService = inject(SavedSearchesService);
  readonly applicationService = inject(ApplicationService);

  protected readonly savedSearches = signal<SearchItem[]>([]);

  constructor() {
    afterNextRender(this.setTitle.bind(this));

    effect(() => {
      const savedSearches = this.savedSearchesService.getSavedSearches();

      this.savedSearches.set(
        (savedSearches || []).reduce((acc, savedSearch) => {
          const queryParams = getQueryParamsFromUrl(savedSearch.url);

          acc.push(
            Object.assign(savedSearch, {
              label: queryParams?.text || "",
              filterCount: queryParams?.filters?.length || 0,
              queryParams
            })
          );

          return acc;
        }, [] as SearchItem[])
      );
    });

    this.transloco.langChanges$.subscribe(this.setTitle.bind(this));
  }

  /**
   * Query params the row's link points at.
   *
   * This used to be an `onClick` calling `router.navigate` from a non-focusable element. The
   * navigation is identical, but expressed as a `routerLink` the browser can give a real href to —
   * so the row is focusable, activates on Enter and opens in a new tab like any other link.
   */
  protected readonly trackSavedSearch = (savedSearch: SearchItem, index: number) => (savedSearch.display || savedSearch.label || "") + index;

  /** Enter on a row replays the saved search, as clicking its link does. */
  protected openSavedSearch(savedSearch: SearchItem): void {
    this.router.navigate([savedSearch.queryParams?.path], { queryParams: this.queryParamsOf(savedSearch) }).catch(() => undefined);
  }

  protected queryParamsOf(savedSearch: SearchItem): { q: string; f?: string } {
    const queryParams = { q: savedSearch.queryParams?.text } as { q: string; f?: string };

    if (savedSearch.queryParams?.filters && savedSearch.queryParams?.filters?.length > 0) queryParams.f = JSON.stringify(savedSearch.queryParams?.filters);

    return queryParams;
  }

  public onDelete(event: Event, index: number) {
    event.stopPropagation();
    this.savedSearchesService.deleteSavedSearch(index);
    notify.success(this.transloco.translate("searches.saved.deleted"), { duration: 2000 });
  }

  /**
   * Sets the page title to the translated "mySavedSearches" text.
   * Uses the transloco service to get the localized title and updates
   * the application title through the applicationService.
   * @private
   */
  private setTitle() {
    const title = this.transloco.translate("mySavedSearches");
    this.applicationService.setTitle(title);
  }
}
