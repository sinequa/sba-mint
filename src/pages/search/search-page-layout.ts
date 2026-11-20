import { NgTemplateOutlet } from "@angular/common";
import { afterNextRender, Component, computed, effect, ElementRef, inject, Injector, input, TemplateRef, viewChild } from "@angular/core";
import { PreviewComponent } from "@shared/preview/preview";
import { TranslocoPipe } from "@jsverse/transloco";
import { AppliedFiltersComponent, FiltersPanelComponent } from "@sinequa/atomic-angular";
import { ButtonComponent, TagComponent, XMarkIcon } from "@sinequa/galactik";
import { SearchActionsComponent } from "./search-actions";
import { injectSearchLayoutState } from "./search-layout-state";
import { cn } from "cn";
import { FILTERS_WIDTH } from "./search-layout-metrics";
import { SearchWidth } from "./search-width";

@Component({
  selector: "app-search-page-layout",
  imports: [
    NgTemplateOutlet,
    PreviewComponent,
    SearchActionsComponent,
    FiltersPanelComponent,
    AppliedFiltersComponent,
    ButtonComponent,
    TagComponent,
    XMarkIcon,
    TranslocoPipe
  ],
  template: `
<div
  class="relative flex h-(--search-content-height) gap-2 max-md:h-[calc(100dvh-var(--mobile-header-height))]"
  [style.--filters-width.px]="filtersWidth"
  [style.--list-max-width.px]="listMaxWidth()">
  <!-- Filters column. Present wherever it fits (see filtersDockable) and animated by its width, 0 to
       the panel's, so it slides in and out instead of popping. Closed, it is inert and out of the
       accessibility tree: a zero-width box still holds focusable controls. Where it does not fit,
       the same panel opens as an overlay on the results instead (at the end of this row). -->
  @if (state.hasAsideFilters() && state.filtersDockable()) {
    <aside
      #filtersAside
      id="search-filters-panel"
      [class]="asideClass()"
      [inert]="state.filtersMode() !== 'docked'"
      [attr.aria-label]="'searchZones.filtersPanel' | transloco"
      (keydown.escape)="state.closeFilters()">
      <div
        class="m-4 h-full w-[calc(var(--filters-width)-2rem)] rounded-(--radius-2xl) border border-(--stroke-neutral-white) bg-(--bg-neutral-white) p-(--spacing-lg) shadow-(--shadow-2)">
        <filters-panel [documentCount]="state.result()?.rowCount ?? 0" (closed)="state.closeFilters()" />
      </div>
    </aside>
  }

  <!-- Columns 2 and 3: the results, and the preview when it has room for a column. -->
  <div class="columns-wrapper relative flex w-full min-w-0 grow gap-2 px-4" [class.pr-0]="state.previewDocked()" [inert]="state.filtersMode() === 'overlay'">
    <!-- The results column. Centered by default; the preview only pushes it left, so it can claim the
         room it needs to stay usable. mx-auto stays on in both states: the auto margins only have
         slack to center it while there is no preview claiming the rest of the row. Width is driven by
         a single animatable max-width (see mainColumnClass), not by swapping classes.

         min-w-0 is load-bearing beside that max-width: as a flex item the column's min-width: auto
         resolves to its min-content size, and a min-width WINS over a max-width. -->
    <div
      [class]="mainColumnClass()">
      <ng-container *ngTemplateOutlet="zoneSkipLinksTemplate()" />
      <h1 class="sr-only">{{ "searchResults" | transloco }}</h1>

      <!-- On a phone the search box is projected into the global fixed header (see search-all.ts), and the
           <search> landmark travels with it. Everywhere else it sits here. -->
      @if (!state.isPhone()) {
        <div class="pt-9 pb-3">
          <ng-container *ngTemplateOutlet="headerSearchTemplate()" />
        </div>
      }

      <ng-container *ngTemplateOutlet="categoriesZoneTemplate()" />

      <!-- What the search is filtered by, and the way into the filters panel. my-4 and not padding: the
           spacing must sit OUTSIDE the zone, so the focus ring hugs what it marks. -->
      @if (state.hasFiltersZone()) {
        <section
          id="search-zone-filters"
          data-page-zone="filters"
          tabindex="-1"
          class="flex flex-col gap-2"
          [attr.aria-label]="'searchZones.filters' | transloco">
          <div class="flex items-center justify-between gap-2">
            @if (state.hasAsideFilters()) {
              <button
                variant="secondary"
                size="sm"
                aria-haspopup="dialog"
                [attr.aria-expanded]="state.filtersOpen()"
                aria-controls="search-filters-panel"
                [disabled]="state.selectMode()"
                (click)="state.toggleFilters()">
                {{ "searchPage.selectFilters" | transloco }}
              </button>
            } @else {
              <span></span>
            }
            <button variant="tertiary" size="sm" [disabled]="state.selectMode() || state.appliedFiltersCount() === 0" (click)="state.clearFilters()">
              {{ "searchPage.clearAll" | transloco: { count: state.appliedFiltersCount() } }}
            </button>
          </div>

          <!-- The chips come from the library, without its own clear-all button: the one above is the page's. -->
          @if (state.appliedFiltersCount() > 0) {
            <!-- The collection the search is scoped to: a filter like the others, so a chip like the others. -->
            @if (state.basket(); as basket) {
              <div class="flex flex-wrap items-center gap-1.5">
                <tag scheme="grey" size="sm" class="max-w-full items-center gap-1">
                  <span>{{ "searchPage.collection" | transloco }}:</span>
                  <span class="truncate">{{ basket }}</span>
                  @let removeLabel = ("searchPage.removeCollection" | transloco) + ": " + basket;
                  <button variant="none" size="xs" [iconOnly]="true" class="shrink-0" [attr.aria-label]="removeLabel" [title]="removeLabel" (click)="state.clearBasket()">
                    <x-mark-icon class="size-3" />
                  </button>
                </tag>
              </div>
            }
            <applied-filters class="block text-(length:--size-sm)" [showClearAll]="false" [attr.aria-label]="'searchPage.appliedFilters' | transloco" />
          } @else {
            <p class="flex min-h-[41px] items-center text-(length:--size-sm) text-(--font-neutral-muted)">{{ "searchPage.noActiveFilters" | transloco }}</p>
          }
        </section>
      }

      @if (state.canSearch()) {
        <app-search-actions
          class="z-1 flex flex-col"
          [result]="state.result()"
          [selectedAll]="state.selectedAll()"
          [pages]="state.pages()"
          [selectMode]="state.selectMode()"
          [selectedCount]="state.selectedCount()"
          (selectAll)="state.selectAll()"
          (toggleSelectMode)="state.toggleSelectMode()" />
      }

      <!-- px-1: the vertical scroll clips the horizontal axis, and the focused card's ring was cut off on
           both sides.

           relative, and it is load-bearing: a scroll container only clips the descendants it is a
           containing block for. Every sr-only in the results list is position: absolute, and with
           this div left static their containing block was .main-column — outside the scroller — so
           they escaped the clip and extended the column's scrollable overflow.

           pb-3: matches row-feed's own scroll-my-3 (0.75rem). That scroll-margin only shapes WHERE
           the browser scrolls a focused row to, it cannot manufacture scrollable range that isn't there
           — so without real trailing space the very last row has nowhere left to scroll to and its ring
           stays clipped at the bottom edge.

           pt-1 (with mt-3 instead of mt-4, so the list does not move): same reason at the top — at scrollTop 0
           the first row's ring sat flush against the scroller's edge and its top border was clipped. -->
      <div class="relative -mx-1 mt-3 min-h-0 flex-1 scrollbar-thin overflow-y-auto px-1 pt-1 pb-3">
        <ng-container *ngTemplateOutlet="resultsListTemplate()" />
      </div>
    </div>

    <!-- column 3 — the preview, when it has room. grow claims whatever the results column's
         max-width leaves, so the two can never add up past the row and fight over the gap. -->
    @if (state.previewDocked()) {
      <div class="m-4 h-full grow rounded-(--radius-lg) border border-(--stroke-neutral-disabled)" animate.enter="animate-search-preview-in motion-reduce:[animation-duration:1ms]" animate.leave="animate-search-preview-out motion-reduce:[animation-duration:1ms]">
        <preview class="size-full bg-(--layer-page-layer) shadow-(--shadow-3)" />
      </div>
    }
  </div>
  <!-- Where the filters panel has no room for a column, it opens over the results, inside the page area, not as a
       dialog over the whole window, so the sidebar and its panels stay where they are. The results underneath are
       inert while it is open. Escape and the panel's own close button close it, and the focus goes back to what
       opened it.

       On a phone it is a full layer sliding in from the left. Anywhere wider it keeps the docked panel's own width
       and floats at the left edge, over a scrim that dims the results and closes the panel when clicked: stretched
       across a desktop page, its six short rows were lost in an empty card. The scrim is a mouse convenience only,
       hidden from assistive technologies, which have Escape and the close button. -->
  @if (state.hasAsideFilters() && state.filtersMode() === "overlay") {
    @if (!state.isPhone()) {
      <div
        aria-hidden="true"
        class="absolute inset-0 z-20 rounded-[inherit] bg-(--scrim-base) md:-bottom-8"
        animate.enter="animate-search-scrim-in motion-reduce:[animation-duration:1ms]"
        animate.leave="animate-search-scrim-out motion-reduce:[animation-duration:1ms]"
        (click)="state.closeFilters()"></div>
    }
    <div
      #filtersOverlay
      id="search-filters-panel"
      role="dialog"
      [attr.aria-label]="'searchZones.filtersPanel' | transloco"
      [class]="overlayClass()"
      [animate.enter]="overlayEnter()"
      [animate.leave]="overlayLeave()"
      (keydown.escape)="state.closeFilters()">
      <div
        class="m-4 h-[calc(100%-2rem)] rounded-(--radius-2xl) border border-(--stroke-neutral-white) bg-(--bg-neutral-white) p-(--spacing-lg) shadow-(--shadow-2)">
        <filters-panel [documentCount]="state.result()?.rowCount ?? 0" (closed)="state.closeFilters()" />
      </div>
    </div>
  }
</div>

<!-- Where the preview has no room for a column it covers the page in a sheet — full width, compact on a
     phone. Mounted only while a document is open: the sheet opens itself on mount, and a column and a
     sheet must never both exist for the same selection. compact is explicit: left unset it follows
     the galactik service, which only switches at 768px. -->
@if (state.hasPreview() && !state.previewDocked()) {
  <preview mode="sheet" [fullscreen]="true" [compact]="state.isPhone()" />
}
  `
})
export class SearchPageLayoutComponent {
  protected readonly state = injectSearchLayoutState();

  zoneSkipLinksTemplate = input.required<TemplateRef<unknown>>();
  headerSearchTemplate = input.required<TemplateRef<unknown>>();
  categoriesZoneTemplate = input.required<TemplateRef<unknown>>();
  resultsListTemplate = input.required<TemplateRef<unknown>>();

  private readonly filtersOverlay = viewChild<ElementRef<HTMLElement>>("filtersOverlay");
  /** Published as CSS variables on the root, so the markup reads the same widths as search-all.ts and never repeats them. */
  protected readonly filtersWidth = FILTERS_WIDTH;
  protected readonly listMaxWidth = inject(SearchWidth).listMaxWidth;

  /**
   * The filters column opens and closes by its width, with the curve and timing of the prototype panel: width on a
   * cubic-bezier, opacity on a quicker plain ease. Floating, on a wide page, it leaves the row and lies over the
   * empty margin left of the results, so they do not move: it then opens with a quick fade and a few pixels of slide,
   * and its width is the panel own at all times. Reduced motion keeps the transitions but makes them instant.
   */
  protected readonly asideClass = computed(() => {
    const open = this.state.filtersMode() === "docked";
    return cn(
      "shrink-0 overflow-x-clip overflow-y-visible motion-reduce:[transition-duration:1ms]",
      this.state.filtersFloating()
        ? "absolute inset-y-0 left-0 z-5 w-(--filters-width) [transition:opacity_200ms_ease,translate_200ms_cubic-bezier(0.32,0.72,0,1)]"
        : "[transition:width_300ms_cubic-bezier(0.32,0.72,0,1),opacity_200ms_ease]",
      this.state.filtersFloating()
        ? open
          ? "[translate:0_0] opacity-100"
          : "[translate:-0.5rem_0] opacity-0"
        : open
          ? "w-(--filters-width) opacity-100"
          : "w-0 opacity-0"
    );
  });

  /**
   * The results column: one animatable max-width, always a length or a percentage, so it slides instead of snapping.
   * With the preview docked the column goes to 55% and no longer has slack for its auto margins, so it would sit
   * against the page edge: the prototype keeps 32px there, 16 from the wrapper padding and 16 from the margin. Next
   * to the filters column, whose own margin and the row gap already take 24px, plus the wrapper 16, it pulls back 8.
   */
  protected readonly mainColumnClass = computed(() => {
    const preview = this.state.previewDocked();
    return cn(
      "relative mx-auto flex w-full max-w-(--list-max-width) min-w-0 flex-col [transition:max-width_300ms_ease-out] motion-reduce:[transition-duration:1ms]",
      preview && "ml-[1rem] max-w-[55%]",
      preview && this.state.filtersMode() === "docked" && "ml-[-0.5rem]"
    );
  });

  /**
   * The filters panel where it has no room for a column (see the template): a full layer on a phone, a floating panel
   * of the docked width anywhere wider, with a quick fade and a few pixels of slide, like the docked panel when it
   * floats over the margin of a wide page. `max-w-full`: the page area can be narrower than the panel on a tablet
   * with the sidebar open. `md:-bottom-8`: down to the bottom of the scrim, like the phone layer.
   */
  protected readonly overlayClass = computed(() =>
    this.state.isPhone()
      ? "absolute inset-x-0 top-0 bottom-0 z-20 overflow-hidden rounded-[inherit] bg-(--layer-page-layer) md:-bottom-8"
      : "absolute inset-y-0 left-0 z-20 w-(--filters-width) max-w-full md:-bottom-8"
  );
  protected readonly overlayEnter = computed(() =>
    cn("motion-reduce:[animation-duration:1ms]", this.state.isPhone() ? "animate-search-filters-overlay-in" : "animate-search-filters-float-in")
  );
  protected readonly overlayLeave = computed(() =>
    cn("motion-reduce:[animation-duration:1ms]", this.state.isPhone() ? "animate-search-filters-overlay-out" : "animate-search-filters-float-out")
  );

  private readonly filtersAside = viewChild<ElementRef<HTMLElement>>("filtersAside");
  private readonly injector = inject(Injector);

  constructor() {
    // The overlay is not a native dialog, so nothing hands the focus to it: put it on the first control of the
    // panel (its close button) once it is in the page, which is also what makes Escape work straight away.
    effect(() => {
      const overlay = this.filtersOverlay()?.nativeElement;
      if (!overlay) return;
      afterNextRender(() => overlay.querySelector<HTMLElement>("button")?.focus({ preventScroll: true }), { injector: this.injector });
    });

    // Same for the docked panel: it is a column of the page, not a dialog, so opening it leaves the focus on the
    // button that was pressed and the keyboard cannot reach it. Only the opening is tracked (the mode), and the
    // panel is `inert` until that render, hence `afterNextRender`. Closing gives the focus back (see `closeFilters`).
    effect(() => {
      if (this.state.filtersMode() !== "docked") return;
      afterNextRender(() => this.filtersAside()?.nativeElement.querySelector<HTMLElement>("button")?.focus({ preventScroll: true }), {
        injector: this.injector
      });
    });
  }
}
