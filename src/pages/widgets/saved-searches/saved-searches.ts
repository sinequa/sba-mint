import { afterNextRender, Component, computed, inject, signal } from "@angular/core";
import { Router, RouterModule } from "@angular/router";
import { provideTranslocoScope, TranslocoPipe, TranslocoService } from "@jsverse/transloco";

import { getQueryParamsFromUrl, notify } from "@sinequa/atomic";
import { ApplicationService, SavedSearchesService, SearchItem, UserSettingsStore } from "@sinequa/atomic-angular";
import { ButtonComponent, CalendarDayIcon, RowGridComponent, StarIcon, TagComponent, TrashIcon, LinkComponent, TooltipDirective } from "@sinequa/galactik";
import { LibraryPageComponent, LibrarySort } from "../library/library-page";
import { LibraryRowComponent } from "../library/library-row";

@Component({
  selector: "SavedSearches",
  host: { class: "contents" },
  imports: [
    RouterModule,
    TranslocoPipe,
    ButtonComponent,
    TagComponent,
    RowGridComponent,
    LibraryPageComponent,
    LinkComponent,
    LibraryRowComponent,
    TrashIcon,
    TooltipDirective,
    CalendarDayIcon
  ],
  templateUrl: "./saved-searches.html",
  providers: [provideTranslocoScope("searches")]
})
export class SavedSearchesComponent {
  private readonly transloco = inject(TranslocoService);

  private readonly router = inject(Router);
  private readonly savedSearchesService = inject(SavedSearchesService);
  private readonly userSettingsStore = inject(UserSettingsStore);
  readonly applicationService = inject(ApplicationService);

  protected readonly icon = StarIcon;
  /**
   * The saved searches with their query parameters decoded. A computed rather than an effect that sets
   * a signal: an effect runs after the first render, which showed the empty state for one frame.
   */
  protected readonly savedSearches = computed<SearchItem[]>(() =>
    (this.savedSearchesService.getSavedSearches() || []).map(savedSearch => {
      const queryParams = getQueryParamsFromUrl(savedSearch.url);

      return Object.assign(savedSearch, { label: queryParams?.text || "", filterCount: queryParams?.filters?.length || 0, queryParams });
    })
  );

  protected readonly filter = signal("");
  protected readonly sort = signal<LibrarySort | null>(null);

  protected readonly sortOptions = computed<LibrarySort[]>(() => [
    { key: "recent", label: this.transloco.translate("library.sortRecent") },
    { key: "alpha", label: this.transloco.translate("library.sortAlpha") }
  ]);

  /** What the filter lets through, in the order the sort asks for. */
  protected readonly visible = computed(() => {
    const filter = this.filter().trim().toLowerCase();
    const name = (s: SearchItem) => s.display || s.label || "";
    const list = filter ? this.savedSearches().filter(s => name(s).toLowerCase().includes(filter)) : [...this.savedSearches()];

    return this.sort()?.key === "alpha" ? list.sort((a, b) => name(a).localeCompare(name(b))) : list;
  });

  constructor() {
    afterNextRender(this.setTitle.bind(this));

    this.transloco.langChanges$.subscribe(this.setTitle.bind(this));
  }

  protected readonly trackSavedSearch = (savedSearch: SearchItem) => savedSearch.url;

  /** Enter on a row replays the saved search, as clicking its link does. */
  protected openSavedSearch(savedSearch: SearchItem): void {
    this.router.navigate([savedSearch.queryParams?.path], { queryParams: this.queryParamsOf(savedSearch) }).catch(() => undefined);
  }

  protected startSearch(): void {
    this.router.navigate(["/search"]).catch(() => undefined);
  }

  protected queryParamsOf(savedSearch: SearchItem): { q: string; f?: string } {
    const queryParams = { q: savedSearch.queryParams?.text } as { q: string; f?: string };

    if (savedSearch.queryParams?.filters && savedSearch.queryParams?.filters?.length > 0) queryParams.f = JSON.stringify(savedSearch.queryParams?.filters);

    return queryParams;
  }

  protected getDate(date: string): string {
    return new Intl.DateTimeFormat(this.transloco.getActiveLang(), { dateStyle: "medium" }).format(new Date(date));
  }

  /**
   * Deletes a saved search by its place in the stored list (the visible list may be filtered or
   * sorted), then offers to put it back.
   */
  public async onDelete(event: Event, savedSearch: SearchItem) {
    event.stopPropagation();

    // A copy, as the store's delete methods may splice its own array in place.
    const before = [...this.userSettingsStore.savedSearches()];
    const index = before.findIndex(s => s.url === savedSearch.url);
    if (index < 0) return;

    await this.savedSearchesService.deleteSavedSearch(index);

    notify.success(this.transloco.translate("library.saved.removedItem", { name: savedSearch.display || savedSearch.label }), {
      duration: 8000,
      action: { label: this.transloco.translate("library.undo"), onClick: () => void this.userSettingsStore.updateSavedSearches(before) }
    });
  }

  /** Deletes every saved search, then offers to put them all back. */
  public async clearAll() {
    // A copy, as the store's delete methods may splice its own array in place.
    const before = [...this.userSettingsStore.savedSearches()];
    await this.userSettingsStore.updateSavedSearches([]);

    notify.success(this.transloco.translate("library.saved.cleared"), {
      duration: 8000,
      action: { label: this.transloco.translate("library.undo"), onClick: () => void this.userSettingsStore.updateSavedSearches(before) }
    });
  }

  /** Sets the page title to the translated "mySavedSearches" text. */
  private setTitle() {
    const title = this.transloco.translate("mySavedSearches");
    this.applicationService.setTitle(title);
  }
}
