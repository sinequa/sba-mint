import { afterNextRender, Component, effect, inject, signal, untracked } from "@angular/core";
import { Router, RouterModule } from "@angular/router";
import { TranslocoPipe, TranslocoService } from "@jsverse/transloco";
import { getRelativeDate } from "@sinequa/atomic";
import { ApplicationService, SearchItem, TranslocoDateImpurePipe, UserSettingsStore } from "@sinequa/atomic-angular";
import { ButtonComponent } from "@sinequa/galactik";
import { HistoryIcon, TrashIcon } from "@sinequa/ui";
import { toast } from "ngx-sonner";

@Component({
  selector: "app-recent-searches",
  imports: [RouterModule, TranslocoPipe, ButtonComponent, TrashIcon, HistoryIcon],
  template: `
    <h1 class="mt-6 mb-4 flex items-center gap-2 text-2xl font-semibold">
      <HistoryIcon />
      {{ "history" | transloco }}
    </h1>

    <!-- One list per day, each introduced by its own heading, rather than a single list holding day
         separators: a li[role="presentation"] inside a ul is not a listitem any more, which is
         exactly what axe reported here ("ul must only directly contain li"). Headings also give
         screen-reader users a way to jump from day to day. -->
    <div class="flex h-[calc(100%-72px)] flex-col overflow-auto">
      @for (scope of history(); track $index) {
        <h2 class="sticky top-0 my-(--spacing-xs) bg-(--background) text-(length:--size-xl) font-semibold capitalize">
          {{ getDate(scope.date) }}
        </h2>

        <ul class="flex flex-col">
          @for (search of scope.searches; track $index) {
            <!-- The row is a link, not a clickable li. It used to be the li itself, which RouterLink
                 made focusable with a tabindex but which a screen reader still announced as a plain
                 list item — and whose focus ring was removed by the dead ListItem cva of
                 @sinequa/ui, pulled in silently by role="listitem". Measured: nine rows, all
                 reachable by Tab, none showing any focus. -->
            <li class="group grid grid-cols-[1fr_min-content] items-center rounded-(--radius-xs) hover:bg-(--bg-primary-lighter)">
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
            </li>
          }
        </ul>
      } @empty {
        <p class="no-records">
          {{ "searches.recent.noRecentSearches" | transloco }}
        </p>
      }
    </div>
  `,
  providers: [TranslocoDateImpurePipe]
})
export class RecentSearchesComponent {
  readonly getRelativeDate = getRelativeDate;

  readonly router = inject(Router);
  readonly userSettingsStore = inject(UserSettingsStore);
  readonly history = signal<{ date: string; searches: SearchItem[] }[]>([]);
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

    toast.success("Recent search deleted");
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
