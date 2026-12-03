import { Component, computed, inject, input, output } from "@angular/core";
import { TranslocoPipe } from "@jsverse/transloco";
import { Result } from "@sinequa/atomic";
import {
  DidYouMeanComponent,
  LocalizedNumberPipe,
  QueryParamsStore,
  QueryService,
  SelectionStore,
  SearchFeedbackComponent,
  SortSelectorComponent,
  SortingChoice,
  SponsoredResultsComponent
} from "@sinequa/atomic-angular";
import { ButtonComponent, CheckboxComponent } from "@sinequa/galactik";

@Component({
  selector: "app-search-actions",
  imports: [
    TranslocoPipe,
    LocalizedNumberPipe,
    ButtonComponent,
    DidYouMeanComponent,
    SponsoredResultsComponent,
    SortSelectorComponent,
    SearchFeedbackComponent,
    CheckboxComponent
  ],
  template: `
    <!-- did you mean and sponsored links -->
    <div class="px-3">
      <DidYouMean class="py-1 text-(--font-error-base) empty:hidden" [result]="result()" />
      <sponsored-results />
    </div>

    <!-- results count, feedback, sort and selection -->
    @if (hasRowCount()) {
      <!-- role="group" and NOT role="toolbar".
           A toolbar would cut the zone from three tab stops to one, but it needs its roving focus to
           reach the real focusable of each widget — and for sort-selector that
           element lives inside the component, behind a host that is display:contents with no role.
           Putting ngToolbarWidget on those hosts makes an inert element focusable while the inner
           control keeps its own tab stop: two stops, one of them useless. Making it work needs focus
           delegation in the library, which is its own piece of work (see the follow-up ticket).
           A group role is honest in the meantime: neutral, announced on focus, and the swap to
           toolbar later changes nothing about the id, the tabindex or the label. What must never
           happen is role=toolbar without arrow-key navigation — announcing a toolbar that does not
           behave like one is worse than saying nothing.
           (No backticks in this comment: the template is a template literal.) -->
      <section
        id="search-zone-options"
        data-page-zone="options"
        role="group"
        tabindex="-1"
        [attr.aria-label]="'searchZones.options' | transloco"
        class="flex items-center gap-1 border-t border-(--stroke-neutral-white) px-3 pt-3">
        <!-- Select mode, as in the prototype: a tri-state checkbox (galactik's, mixed while only some are ticked) that
             ticks every document, and the count of what is ticked in place of the count of results. -->
        @if (selectMode()) {
          <Checkbox
            [checked]="selectedAll() === 'all'"
            [indeterminate]="selectedAll() === 'some'"
            [aria-label]="'searches.selection.selectAll' | transloco"
            (checkedChange)="selectAll.emit()" />
        }
        <p class="min-w-0 truncate text-(length:--size-sm) font-semibold text-(--font-primary-muted)" [attr.role]="selectMode() ? 'status' : null">
          @if (selectMode()) {
            {{ (selectedCount() === 1 ? "searchPage.selectedOne" : "searchPage.selectedOther") | transloco: { count: selectedCount() | localizedNumber } }}
          } @else {
            {{ (result()?.rowCount === 1 ? "searchPage.resultsOne" : "searchPage.resultsOther") | transloco: { count: (result()?.rowCount ?? 0) | localizedNumber } }}
          }
        </p>

        <div class="ms-auto flex min-w-0 items-center gap-1">
          <!-- Inline in the row: no close cross, the button is the page's and not a dismissible suggestion. -->
          <feedback variant="secondary" size="sm" [dismissible]="false" [inert]="selectMode()" [class.opacity-50]="selectMode()" class="flex" [pages]="pages()" />

          <!-- min-w-0 is what lets the sort label actually truncate: its host is a flex item whose inner label
               already carries hidden min-w-10 truncate sm:inline, so it stops shrinking at 40px instead of
               at its full width. -->
          <sort-selector class="flex min-w-0 [&_button]:h-6 [&_button]:text-(length:--size-sm)" [result]="result()!" position="bottom-start" (onSort)="onSort($event)" />

          <!-- "Select" starts the select mode, "Unselect all" leaves it and empties the selection — the prototype's button. -->
          <button class="min-w-0" variant="tertiary" size="sm" (click)="toggleSelectMode.emit()">
            <span class="truncate">{{ (selectMode() ? "searchPage.unselectAll" : "searchPage.select") | transloco }}</span>
          </button>
        </div>
      </section>
    }
  `
})
export class SearchActionsComponent {
  protected readonly queryService = inject(QueryService);
  protected readonly queryParamsStore = inject(QueryParamsStore);
  protected readonly selectionStore = inject(SelectionStore);

  selectAll = output();
  toggleSelectMode = output();
  selectMode = input(false);
  selectedCount = input(0);
  selectedAll = input.required<"all" | "some" | "none">();

  result = input.required<Result | undefined>();
  pages = input<Result[] | undefined>();
  hasRowCount = computed(() => (this.result()?.rowCount || 0) > 0);

  onSort(sort: SortingChoice): void {
    const audit = {
      type: "Search_Sort",
      detail: {
        sort: sort.name,
        orderByClause: sort.orderByClause
      }
    };
    this.queryService.audit = audit;
    this.queryParamsStore.patch({ sort: sort.name }, audit);
  }
}
