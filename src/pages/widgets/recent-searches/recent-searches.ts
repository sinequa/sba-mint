import { afterNextRender, Component, computed, inject, signal } from "@angular/core";
import { Router, RouterModule } from "@angular/router";
import { provideTranslocoScope, TranslocoPipe, TranslocoService } from "@jsverse/transloco";
import { getRelativeDate, notify } from "@sinequa/atomic";
import { ApplicationService, SearchItem, TranslocoDateImpurePipe, UserSettingsStore } from "@sinequa/atomic-angular";
import {
  ButtonComponent,
  HistoryIcon,
  RowGridComponent,
  StarIcon,
  TagComponent,
  TrashIcon,
  LinkComponent,
  TooltipDirective,
  CalendarDayIcon
} from "@sinequa/galactik";
import { LibraryPageComponent, LibrarySort } from "../library/library-page";
import { LibraryRowComponent } from "../library/library-row";

/** A row of the history grid: either a day heading, or one of that day's searches. */
type HistoryRow = { kind: "day"; date: string } | { kind: "search"; search: SearchItem };

@Component({
  selector: "app-recent-searches",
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
    StarIcon,
    TooltipDirective,
    CalendarDayIcon
  ],
  template: `
    <library-page
      [heading]="'history' | transloco"
      [icon]="icon"
      [emptyTitle]="'library.recent.empty' | transloco"
      [emptyText]="'library.recent.emptyText' | transloco"
      [total]="searches().length"
      [shown]="visible().length"
      [sortOptions]="sortOptions()"
      [(filter)]="filter"
      [(sort)]="sort">
      <button toolbar-actions variant="secondary" class="text-(--font-error-base)" (click)="clearAll()">
        <TrashIcon />
        {{ "library.recent.clearAll" | transloco }}
      </button>

      <button empty-action variant="primary" (click)="startSearch()">{{ "library.startSearch" | transloco }}</button>

      <!-- One grid for the whole history, day headings included as rows of their own, so ↑↓ walk the
           entire list and cross from one day to the next. A rowgroup would have been the ARIA way to
           express the grouping, but its only permitted child is a row, so the headings could not have
           lived inside one. They stay real h2, which keeps "jump by heading" working. -->
      <row-grid
        [items]="rows()"
        [ariaLabel]="'history' | transloco"
        [trackBy]="trackRow"
        gridClass="gap-0"
        cellClass="rounded-(--radius-sm) focus-visible:-outline-offset-2"
        (rowActivate)="openRow($event)">
        <ng-template let-row>
          @if (row.kind === "day") {
            <h2 class="sticky top-0 z-2 flex items-center gap-(--spacing-2xs) bg-(--bg-neutral-white) pt-(--spacing-sm) pb-(--spacing-3xs) ps-(--spacing-xs) text-(length:--size-md) font-semibold text-(--font-primary-muted) capitalize">
              <CalendarDayIcon />
              {{ getDate(row.date) }}
            </h2>
          } @else {
            @let search = row.search;
            <library-row>
              <time class="w-16 shrink-0 whitespace-nowrap text-(length:--size-xs) text-(--font-primary-muted) tabular-nums" handle [attr.datetime]="search.date">{{ getTime(search.date) }}</time>
              <div class="flex flex-wrap items-center gap-x-(--spacing-sm) gap-y-(--spacing-3xs)">
              <a
                link size="md" class="inline-block max-w-full min-h-6 font-semibold break-words whitespace-normal group-hover:underline after:absolute after:inset-0 after:rounded-(--radius-sm) after:content-['']"
                [routerLink]="[search.path || search.queryParams?.path]"
                [queryParams]="getQueryParams(search)">
                {{ search.display || search.label }}
              </a>
                <Tag variant="primary" scheme="info" size="xs" class="capitalize">{{ search.queryParams?.tab ?? "all" | transloco }}</Tag>
                @if (search.filterCount) {
                  <Tag variant="primary" scheme="sage" size="xs">{{ "library.filtersCount" | transloco: { count: search.filterCount } }}</Tag>
                }
              </div>
              <!-- Always visible: a control revealed by hover alone does not exist for a keyboard or
                   a touch screen. The ring is drawn inside, the button sitting flush against the
                   edge of a container that scrolls. -->
              <ng-container actions>
                <button
                  variant="tertiary"
                  [iconOnly]="true"
                  class="focus-visible:-outline-offset-2"
                  [attr.aria-pressed]="isSaved(search)"
                  [attr.aria-label]="(isSaved(search) ? 'library.recent.unsave' : 'library.recent.save') | transloco: { name: search.display || search.label }"
                  [tooltip]="(isSaved(search) ? 'library.recent.unsave' : 'library.recent.save') | transloco: { name: search.display || search.label }"
                  (click)="toggleSaved(search)">
                  <StarIcon [solid]="isSaved(search)" />
                </button>
                <button
                  variant="tertiary"
                  [iconOnly]="true"
                  class="text-(--font-error-base) focus-visible:-outline-offset-2"
                  [attr.aria-label]="'library.recent.remove' | transloco: { name: search.display || search.label }"
                  [tooltip]="'library.recent.remove' | transloco: { name: search.display || search.label }"
                  (click)="remove($event, search)">
                  <TrashIcon />
                </button>
              </ng-container>
            </library-row>
          }
        </ng-template>
      </row-grid>
    </library-page>
  `,
  providers: [TranslocoDateImpurePipe, provideTranslocoScope("searches")]
})
export class RecentSearchesComponent {
  readonly getRelativeDate = getRelativeDate;
  protected readonly icon = HistoryIcon;

  readonly router = inject(Router);
  readonly userSettingsStore = inject(UserSettingsStore);
  readonly transloco = inject(TranslocoService);
  readonly datePipe = inject(TranslocoDateImpurePipe);
  readonly applicationService = inject(ApplicationService);

  protected readonly filter = signal("");
  protected readonly sort = signal<LibrarySort | null>(null);
  private readonly sortKey = computed(() => this.sort()?.key ?? "recent");

  protected readonly sortOptions = computed<LibrarySort[]>(() => [
    { key: "recent", label: this.transloco.translate("library.sortRecent") },
    { key: "alpha", label: this.transloco.translate("library.sortAlpha") }
  ]);

  protected readonly searches = this.userSettingsStore.recentSearches;

  /** What the filter lets through, in the order the sort asks for. */
  protected readonly visible = computed(() => {
    const filter = this.filter().trim().toLowerCase();
    const list = filter ? this.searches().filter(s => (s.display || s.label || "").toLowerCase().includes(filter)) : [...this.searches()];

    return this.sortKey() === "alpha" ? list.sort((a, b) => (a.display || a.label || "").localeCompare(b.display || b.label || "")) : list;
  });

  /**
   * The history flattened into grid rows. Grouped by day, each day's heading followed by its
   * searches, when sorted by date; a flat list when sorted by name, where a day heading would mean
   * nothing.
   */
  protected readonly rows = computed<HistoryRow[]>(() => {
    const list = this.visible();

    if (this.sortKey() === "alpha") return list.map(search => ({ kind: "search" as const, search }));

    const groupedByDay = list.reduce(
      (acc, search) => {
        const date = new Date(search.date).toISOString().split("T")[0];
        (acc[date] ??= []).push(search);
        return acc;
      },
      {} as Record<string, SearchItem[]>
    );

    return Object.keys(groupedByDay)
      .sort((a, b) => b.localeCompare(a))
      .flatMap(date => [{ kind: "day" as const, date }, ...groupedByDay[date].map(search => ({ kind: "search" as const, search }))]);
  });

  protected readonly trackRow = (row: HistoryRow) =>
    row.kind === "day" ? "day:" + row.date : "search:" + (row.search.display || row.search.label) + row.search.date;

  constructor() {
    afterNextRender(this.setTitle.bind(this));
    this.transloco.langChanges$.subscribe(this.setTitle.bind(this));
  }

  /**
   * Removes a search, then offers to take it back: deleting is one click, so the way back has to be
   * as cheap, and the toast is announced by the live region of the notifications.
   */
  async remove(event: Event, search: SearchItem) {
    event.stopImmediatePropagation();

    // A copy: deleteRecentSearch splices the store's own array, so a reference would already be
    // shortened by the time the undo writes it back.
    const before = [...this.userSettingsStore.recentSearches()];
    const index = before.findIndex(s => s === search);
    await this.userSettingsStore.deleteRecentSearch(index);

    notify.success(this.transloco.translate("library.recent.removedItem", { name: search.display || search.label }), {
      duration: 8000,
      action: { label: this.transloco.translate("library.undo"), onClick: () => void this.userSettingsStore.updateRecentSearches(before) }
    });
  }

  async clearAll() {
    const before = [...this.userSettingsStore.recentSearches()];
    await this.userSettingsStore.updateRecentSearches([]);

    notify.success(this.transloco.translate("library.recent.cleared"), {
      duration: 8000,
      action: { label: this.transloco.translate("library.undo"), onClick: () => void this.userSettingsStore.updateRecentSearches(before) }
    });
  }

  /** Urls of the saved searches: what tells a history row it is already saved. */
  private readonly savedUrls = computed(() => new Set(this.userSettingsStore.savedSearches().map(s => s.url)));

  protected isSaved(search: SearchItem): boolean {
    return this.savedUrls().has(search.url);
  }

  /**
   * The star is a toggle: it saves the search, or takes it back out of the saved searches when it is
   * already there, so the state shown by the icon is also the one a click flips.
   */
  protected async toggleSaved(search: SearchItem) {
    const saved = [...this.userSettingsStore.savedSearches()];
    const name = search.display || search.label;

    if (this.isSaved(search)) {
      await this.userSettingsStore.updateSavedSearches(saved.filter(s => s.url !== search.url));
      notify.success(this.transloco.translate("library.recent.unsaved", { name }), { duration: 4000 });
    } else {
      await this.userSettingsStore.updateSavedSearches([...saved, { ...search, date: new Date().toISOString() }]);
      notify.success(this.transloco.translate("library.recent.saved", { name }), { duration: 4000 });
    }
  }

  /**
   * Enter on a row replays the search. Nothing to replay on a day heading: it is a row of the grid
   * so that the arrows can cross it, not an action.
   */
  protected openRow(row: HistoryRow): void {
    if (row.kind !== "search") return;

    const search = row.search;
    this.router.navigate([search.path || search.queryParams?.path], { queryParams: this.getQueryParams(search) }).catch(() => undefined);
  }

  getQueryParams(search: SearchItem): Record<string, string> {
    return {
      q: search.queryParams?.text,
      f: (search.queryParams?.filters ?? []).length > 0 ? JSON.stringify(search.queryParams?.filters) : undefined,
      t: search.queryParams?.tab,
      p: search.queryParams?.page,
      n: search.queryParams?.name
    } as any;
  }

  protected startSearch(): void {
    this.router.navigate(["/search"]).catch(() => undefined);
  }

  getTime(date: string): string {
    return new Intl.DateTimeFormat(this.transloco.getActiveLang(), { timeStyle: "short" }).format(new Date(date));
  }

  getDate(date: string): string {
    const d = getRelativeDate("en", date);
    const formattedDate = this.datePipe.transform(date, "fullDate");

    // if today, add "Today - " in front of the formatted date
    if (d.toLocaleLowerCase() === "today") {
      const langDate = getRelativeDate(this.transloco.getActiveLang(), date);
      return `${langDate} - ${formattedDate}`;
    }

    return formattedDate || date;
  }

  /** Sets the page title to the translated "history" text. */
  private setTitle() {
    const title = this.transloco.translate("history");
    this.applicationService.setTitle(title);
  }
}
