import { afterNextRender, Component, computed, effect, inject, signal, untracked } from "@angular/core";
import { Router, RouterModule } from "@angular/router";
import { RowGridComponent } from "@components/row-grid/row-grid";
import { provideTranslocoScope, TranslocoPipe, TranslocoService } from "@jsverse/transloco";
import { getRelativeDate, notify } from "@sinequa/atomic";
import { ApplicationService, SearchItem, TranslocoDateImpurePipe, UserSettingsStore } from "@sinequa/atomic-angular";
import { ButtonComponent } from "@sinequa/galactik";
import { HistoryIcon, TrashIcon } from "@sinequa/ui";

/** A row of the history grid: either a day heading, or one of that day's searches. */
type HistoryRow = { kind: "day"; date: string } | { kind: "search"; search: SearchItem };

@Component({
  selector: "app-recent-searches",
  imports: [RouterModule, TranslocoPipe, ButtonComponent, RowGridComponent, TrashIcon, HistoryIcon],
  template: `
    <h1 class="mt-6 mb-4 flex items-center gap-2 text-2xl font-semibold">
      <HistoryIcon />
      {{ "history" | transloco }}
    </h1>

    <!-- One grid for the whole history, day headings included as rows of their own, so ↑↓ walk the
         entire list and cross from one day to the next. A rowgroup would have been the ARIA way to
         express the grouping, but its only permitted child is a row — the headings could not have
         lived inside one. They stay real h2, so jumping by heading still works.
         This also settles what axe reported on the previous markup ("ul must only directly contain
         li"): a li[role="presentation"] is not a listitem any more, and there is no ul left. -->
    <div class="flex h-[calc(100%-72px)] flex-col overflow-auto">
      @if (rows().length) {
        <row-grid
          [items]="rows()"
          [ariaLabel]="'history' | transloco"
          [trackBy]="trackRow"
          gridClass="gap-0"
          cellClass="rounded-(--radius-xs) focus-visible:-outline-offset-2"
          (rowActivate)="openRow($event)">
          <ng-template let-row>
            @if (row.kind === "day") {
              <h2 class="sticky top-0 my-(--spacing-xs) bg-(--bg-neutral-white) text-(length:--size-xl) font-semibold capitalize">
                {{ getDate(row.date) }}
              </h2>
            } @else {
              @let search = row.search;
              <!-- The row is a link, not a clickable container. It used to be the li itself, which
                   RouterLink made focusable with a tabindex but which a screen reader still
                   announced as a plain list item — and whose focus ring was removed by the dead
                   ListItem cva of @sinequa/ui, pulled in silently by role="listitem". -->
              <div class="group grid grid-cols-[1fr_min-content] items-center rounded-(--radius-xs) hover:bg-(--bg-primary-lighter)">
              <a
                class="grid grid-cols-[auto_20%] items-center p-(--spacing-3xs) focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-(--stroke-focus)"
                attr.data-href="{{ search.path || search.queryParams?.path }}"
                [routerLink]="[search.path || search.queryParams?.path]"
                [queryParams]="getQueryParams(search)">
                <span class="ms-(--spacing-2xs)">
                  {{ search.display || search.label }}
                </span>

                <span class="text-(--font-primary-muted)">
                  {{ "in" | transloco }}

                  <span class="font-semibold capitalize">
                    {{ search.queryParams?.tab ?? "all" | transloco }}
                  </span>

                  @if (search.filterCount) {
                    ,
                    <span class="font-semibold lowercase"> {{ search.filterCount }} {{ "filters" | transloco }} </span>
                  }
                </span>
              </a>

              <!-- group-focus-within alongside group-hover: a control revealed by hover alone is
                   invisible, hence unfocusable, for anyone on a keyboard. -->
              <!-- The ring is drawn inside the button. It sits in the last grid column, flush against
                   the right edge of a container that scrolls, so the outward ring galactik's cva
                   gives it (outline-offset-2, hence 4px past the edge) was clipped by the overflow.
                   Same reasoning as the link above, and as the result cards. -->
              <button
                variant="tertiary"
                size="sm"
                [iconOnly]="true"
                class="invisible text-(--font-error-base) group-focus-within:visible group-hover:visible focus-visible:-outline-offset-2 [@media(hover:none)]:visible"
                [attr.aria-label]="'searches.recent.remove' | transloco"
                  (click)="remove($event, search)">
                  <TrashIcon />
                </button>
              </div>
            }
          </ng-template>
        </row-grid>
      } @else {
        <p class="no-records">
          {{ "searches.recent.noRecentSearches" | transloco }}
        </p>
      }
    </div>
  `,
  providers: [TranslocoDateImpurePipe, provideTranslocoScope("searches")]
})
export class RecentSearchesComponent {
  readonly getRelativeDate = getRelativeDate;

  readonly router = inject(Router);
  readonly userSettingsStore = inject(UserSettingsStore);
  readonly history = signal<{ date: string; searches: SearchItem[] }[]>([]);

  /**
   * The history flattened into grid rows, each day's heading followed by its searches.
   *
   * One grid for everything rather than one per day, so ↑↓ cross the day boundaries. A rowgroup
   * would have been the ARIA way to express the grouping, but its only permitted child is a row —
   * the headings could not have lived inside one.
   */
  protected readonly rows = computed<HistoryRow[]>(() =>
    this.history().flatMap(scope => [{ kind: "day" as const, date: scope.date }, ...scope.searches.map(search => ({ kind: "search" as const, search }))])
  );

  protected readonly trackRow = (row: HistoryRow) => (row.kind === "day" ? "day:" + row.date : "search:" + (row.search.display || row.search.label));

  readonly transloco = inject(TranslocoService);
  readonly datePipe = inject(TranslocoDateImpurePipe);
  readonly applicationService = inject(ApplicationService);

  constructor() {
    afterNextRender(this.setTitle.bind(this));

    effect(() => {
      const recentSearches = this.userSettingsStore.recentSearches();

      untracked(() => {
        const groupedByDay = recentSearches.reduce(
          (acc, search) => {
            const date = new Date(search.date).toISOString().split("T")[0];

            if (!acc[date]) acc[date] = [];

            acc[date].push(search);

            return acc;
          },
          {} as Record<string, SearchItem[]>
        );
        const sortedDates = Object.keys(groupedByDay).sort((a, b) => b.localeCompare(a));
        const sortedGroupedByDay = sortedDates.map(date => ({ date, searches: groupedByDay[date] }));

        this.history.set(sortedGroupedByDay);
      });
    });

    this.transloco.langChanges$.subscribe(this.setTitle.bind(this));
  }

  async remove(event: Event, search: SearchItem) {
    event.stopImmediatePropagation();

    const index = this.userSettingsStore.recentSearches().findIndex(s => s === search);
    await this.userSettingsStore.deleteRecentSearch(index);

    notify.success(this.transloco.translate("searches.recent.deleted"));
  }

  /**
   * Enter on a row replays the search. Nothing to replay on a day heading — it is a row of the grid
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

  /**
   * Sets the page title to the translated "mySavedSearches" text.
   * Uses the transloco service to get the localized title and updates
   * the application title through the applicationService.
   * @private
   */
  private setTitle() {
    const title = this.transloco.translate("history");
    this.applicationService.setTitle(title);
  }
}
