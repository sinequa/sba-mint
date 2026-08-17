import { booleanAttribute, Component, computed, inject, input, output } from "@angular/core";
import { TranslocoPipe } from "@jsverse/transloco";
import { getState } from "@ngrx/signals";
import { Result } from "@sinequa/atomic";
import {
  DidYouMeanComponent,
  QueryParamsStore,
  QueryService,
  SelectionStore,
  SortSelectorComponent,
  SortingChoice,
  SponsoredResultsComponent,
  UserSettingsStore
} from "@sinequa/atomic-angular";
import { ButtonComponent, SwitchComponent } from "@sinequa/galactik";
import { SquareCheckBigIcon, SquareIcon, SquareMinusIcon } from "@sinequa/ui";

@Component({
  selector: "app-search-actions",
  imports: [
    TranslocoPipe,
    ButtonComponent,
    SwitchComponent,
    DidYouMeanComponent,
    SponsoredResultsComponent,
    SquareCheckBigIcon,
    SquareMinusIcon,
    SquareIcon,
    SortSelectorComponent
  ],
  template: `
    <!-- did you mean and sponsored links -->
    <div class="px-3">
      <DidYouMean class="py-1 text-(--font-error-base) empty:hidden" [result]="result()" />
      <sponsored-results />
    </div>

    <!-- sort selector and export button -->
    @if (hasRowCount()) {
      <!-- role="group" and NOT role="toolbar".
           A toolbar would cut the zone from three tab stops to one, but it needs its roving focus to
           reach the real focusable of each widget — and for both sort-selector and switch that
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
        data-search-zone="options"
        role="group"
        tabindex="-1"
        [attr.aria-label]="'searchZones.options' | transloco"
        class="flex items-center gap-1">
          <!-- role="checkbox" with a tri-state aria-checked, and a STABLE name: the label used to be
               the state ("Select all" / "Unselect all"), which would then say the same thing twice
               once aria-checked carries it. The icon keeps showing the state on screen. -->
          <button
            role="checkbox"
            [attr.aria-checked]="selectedAll() === 'all' ? 'true' : selectedAll() === 'some' ? 'mixed' : 'false'"
            variant="tertiary"
            (click)="selectAll.emit()">
            @switch (selectedAll()) {
              @case ("all") {
                <SquareCheckBig />
              }
              @case ("some") {
                <SquareMinusIcon />
              }
              @default {
                <SquareIcon />
              }
            }
            <span class="truncate">{{ "searches.selection.selectAll" | transloco }}</span>
          </button>
        <sort-selector class="ms-auto" [result]="result()!" position="bottom-start" (onSort)="onSort($event)" />

        <!-- AI Overview visibility. One-way binding, not [(checked)]: the user settings store owns
             the state (app-search-overview reads the same collapseAssistant). Nesting the switch in
             a <label> is the pattern the library documents (docs/form/switch.md) — it has no
             projected content of its own. -->
        @if (allowAI()) {
          <label class="ms-2 flex shrink-0 cursor-pointer items-center gap-2 text-sm">
            <switch size="xsmall" [checked]="showOverview()" (checkedChange)="onToggleOverview($event)" />
            {{ "aiOverview" | transloco }}
          </label>
        }
      </section>
    }
  `
})
export class SearchActionsComponent {
  protected readonly queryService = inject(QueryService);
  protected readonly queryParamsStore = inject(QueryParamsStore);
  protected readonly selectionStore = inject(SelectionStore);
  protected readonly userSettingsStore = inject(UserSettingsStore);

  selectAll = output();
  selectedAll = input.required<"all" | "some" | "none">();

  /** Gates the AI Overview switch — pointless when the assistant is not allowed. */
  allowAI = input(false, { transform: booleanAttribute });

  result = input.required<Result | undefined>();
  hasRowCount = computed(() => (this.result()?.rowCount || 0) > 0);

  /**
   * Mirror of the persisted `collapseAssistant` setting, which app-search-overview also reads.
   * Tested against `false` rather than negated: the setting is `undefined` until the user has ever
   * toggled it, and app-search-overview starts collapsed in that case — `!undefined` would show the
   * switch as on while the overview stays hidden.
   */
  protected readonly showOverview = computed(() => getState(this.userSettingsStore).collapseAssistant === false);

  /** Persists the AI Overview visibility; app-search-overview picks the change up from the store. */
  protected async onToggleOverview(checked: boolean): Promise<void> {
    await this.userSettingsStore.updateAssistantCollapsed(!checked);
  }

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
