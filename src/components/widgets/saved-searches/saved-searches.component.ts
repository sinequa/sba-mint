import { afterNextRender, ChangeDetectorRef, Component, effect, inject, signal } from "@angular/core";
import { Router } from "@angular/router";
import { TranslocoPipe, TranslocoService } from "@jsverse/transloco";

import { getQueryParamsFromUrl, notify } from "@sinequa/atomic";
import { ApplicationService, SavedSearchesService, SearchItem } from "@sinequa/atomic-angular";
import { ButtonComponent, StarIcon, TrashIcon } from "@sinequa/ui";

@Component({
  selector: "SavedSearches",
  imports: [TranslocoPipe, ButtonComponent, TrashIcon, StarIcon],
  templateUrl: "./saved-searches.component.html"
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

  public async onClick(savedSearch: SearchItem) {
    // keep the collection (`b`), tab, sort and query name, not only text and filters: a search saved
    // from a collection page has no text, and replaying it without `b` returns nothing (ES-28520)
    const queryParams = {
      q: savedSearch.queryParams?.text,
      t: savedSearch.queryParams?.tab,
      b: savedSearch.queryParams?.basket,
      s: savedSearch.queryParams?.sort,
      n: savedSearch.queryParams?.name
    } as { q: string; f?: string; t?: string; b?: string; s?: string; n?: string };

    if (savedSearch.queryParams?.filters && savedSearch.queryParams?.filters?.length > 0) queryParams.f = JSON.stringify(savedSearch.queryParams?.filters);

    await this.router.navigate([savedSearch.queryParams?.path], { queryParams });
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
