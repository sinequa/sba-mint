import { NgComponentOutlet } from "@angular/common";
import { Component, effect, input, model, Type } from "@angular/core";
import { TranslocoPipe } from "@jsverse/transloco";
import { ButtonComponent, SearchInputComponent, SelectComponent, SidebarInsetDirective, SpinnerIcon } from "@sinequa/galactik";

export type LibrarySort = { key: string; label: string };

/**
 * Shared frame of the four library pages (recent searches, saved searches, bookmarks, collections).
 *
 * It owns what they have in common: the heading, the filter and sort controls, the result count read
 * out by a live region, and the two empty states (nothing yet / nothing matches the filter). The page
 * projects its list, and its page-specific buttons into `[toolbar-actions]` and `[empty-action]`.
 */
@Component({
  selector: "library-page",
  imports: [NgComponentOutlet, TranslocoPipe, ButtonComponent, SearchInputComponent, SelectComponent, SidebarInsetDirective, SpinnerIcon],
  template: `
    <!-- One card of the inset layout holds both parts, so they read as a single inset: the header (heading,
         filter, sort, count) stays where it is, the list below it is what scrolls. The card is overflow-visible
         (the inset directive clips) so the sort menu can open over its edge; the header sits above the list for
         the same reason. -->
    <div sidebarInset class="flex min-h-0 grow flex-col overflow-visible rounded-(--radius-2xl) bg-(--bg-neutral-white) shadow-none">
    <div class="relative z-10 flex flex-none flex-col gap-(--spacing-xs) px-(--spacing-xl) pt-(--spacing-md) pb-(--spacing-xs)">
    <div class="flex flex-wrap items-baseline justify-between gap-x-(--spacing-md)">
      <h1 class="flex items-center gap-(--spacing-2xs) text-(length:--size-2xl) font-semibold">
      @if (icon(); as icon) {
        <ng-container *ngComponentOutlet="icon" />
      }
      {{ heading() }}
    </h1>
      @if (!loading() && total() > 0) {
        <!-- role=status is a polite live region: the count follows every keystroke of the filter, so a
             screen reader user hears how many items are left without leaving the field. -->
        <p role="status" class="text-(length:--size-base) text-(--font-primary-muted)">
          @if (filter()) {
            {{ "library.countOf" | transloco: { shown: shown(), total: total() } }}
          } @else {
            {{ "library.count" | transloco: { count: total() } }}
          }
        </p>
      }
    </div>

    @if (!loading() && total() > 0) {
      <div class="flex flex-wrap items-end gap-(--spacing-2xs)">
        <SearchInput
          class="min-w-48 grow basis-60"
          [(value)]="filter"
          [placeholder]="'library.filter' | transloco"
          [aria-label]="'library.filter' | transloco"
          [clearLabel]="'library.clearFilter' | transloco" />

        @if (sortOptions().length > 1) {
          <SelectMenu
            class="w-56"
            [options]="sortOptions()"
            [(value)]="sort"
            [key]="sortKey"
            [label]="sortLabel"
            [aria-label]="'library.sortBy' | transloco" />
        }

        <ng-content select="[toolbar-actions]" />
      </div>

    }

    <!-- Under the toolbar, and outside the "has items" test: a form to add the first item has to be there
         when the list is empty too, which is when the toolbar is not. -->
    <ng-content select="[below-toolbar]" />
    </div>

    <!-- The list. An inner container scrolls: a scrollbar on the card itself sits on its
         outer edge, far from the content and over the rounded corners. The relative class makes the scroller
         the containing block of the absolutely positioned bits of the cards (sr-only text, popovers), which
         would otherwise belong to the window, escape the overflow and lengthen the document. The padding at
         the bottom lets the focus ring of the last row show: the scroller is already at its maximum offset
         when it ends on that row, so the scroll-my-3 the rows carry has nowhere to go without it. -->
    <div class="flex min-h-0 grow flex-col overflow-hidden rounded-b-(--radius-2xl) pb-(--spacing-xl) ps-(--spacing-xl) pe-(--spacing-2xs)">
    <div class="relative flex min-h-0 grow scrollbar-thin flex-col overflow-y-auto pe-(--spacing-xl)">
    @if (loading()) {
      <!-- The list is not there yet, which is not the same as empty: saying "nothing here" for a
           moment and then showing the content reads as a flicker, and as a lie to a screen reader.
           role=status announces the wait, aria-busy marks the region as not final. -->
      <p role="status" aria-busy="true" class="flex items-center justify-center gap-(--spacing-2xs) py-(--spacing-3xl) text-(--font-primary-muted)">
        <SpinnerIcon class="animate-spin motion-reduce:animate-none" aria-hidden="true" />
        {{ "library.loading" | transloco }}
      </p>
    } @else if (total() === 0) {
      <div class="flex flex-col items-center gap-(--spacing-2xs) rounded-(--radius-md) border border-dashed border-(--stroke-primary-light) px-(--spacing-md) py-(--spacing-3xl) text-center">
        @if (icon(); as icon) {
          <span class="text-(--font-primary-muted)"><ng-container *ngComponentOutlet="icon" /></span>
        }
        <h2 class="text-(length:--size-xl) font-semibold">{{ emptyTitle() }}</h2>
        <p class="max-w-prose text-(--font-primary-muted)">{{ emptyText() }}</p>
        <ng-content select="[empty-action]" />
      </div>
    } @else if (shown() === 0) {
      <div class="flex flex-col items-center gap-(--spacing-2xs) rounded-(--radius-md) border border-dashed border-(--stroke-primary-light) px-(--spacing-md) py-(--spacing-3xl) text-center">
        <h2 class="text-(length:--size-xl) font-semibold">{{ "library.noResults" | transloco }}</h2>
        <p class="text-(--font-primary-muted)">{{ "library.noResultsText" | transloco: { filter: filter() } }}</p>
        <button variant="secondary" (click)="filter.set('')">{{ "library.clearFilter" | transloco }}</button>
      </div>
    } @else {
      <ng-content />
    }
    </div>
    </div>
    </div>
  `,
  // Its card is a child of the column of the layout, the host takes no box of its own.
  host: { class: "contents" }
})
export class LibraryPageComponent {
  readonly heading = input.required<string>();
  readonly icon = input<Type<unknown>>();
  readonly emptyTitle = input.required<string>();
  readonly emptyText = input.required<string>();
  /** Items there are, before the filter. 0 shows the "nothing yet" state. */
  readonly total = input.required<number>();
  /** Items left once the filter is applied. 0 (with a total) shows the "no results" state. */
  readonly shown = input.required<number>();
  readonly sortOptions = input<LibrarySort[]>([]);
  /** The items are still being fetched: shows a wait indicator instead of the empty state. */
  readonly loading = input(false);

  readonly filter = model("");
  /**
   * The chosen sort. The select holds the option object itself, so this is the object, not its key.
   * It starts empty and takes the first option as soon as there is one.
   */
  readonly sort = model<LibrarySort | null>(null);

  constructor() {
    effect(() => {
      if (!this.sort() && this.sortOptions().length) this.sort.set(this.sortOptions()[0]);
    });
  }

  protected readonly sortKey = (o: LibrarySort) => o.key;
  protected readonly sortLabel = (o: LibrarySort) => o.label;
}
