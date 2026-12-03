import { Injectable, inject, Signal } from "@angular/core";
import type { Result } from "./search-all";

/**
 * How the filters panel is drawn right now.
 *
 * - `closed`: not shown;
 * - `docked`: a column next to the results, which keeps their share of the width;
 * - `overlay`: a layer over the results, inside the page area, rising from the bottom, where the page
 *   is too narrow for a column, a phone included. Not a window-wide dialog: the sidebar stays reachable.
 */
export type FiltersMode = "closed" | "docked" | "overlay";

/**
 * Bridges the layout and its panels to the state and handlers they need from `SearchAllComponent`,
 * without prop-drilling one `input()`/`output()` per value.
 *
 * Provided at the `SearchAllComponent` level (`providers: [SearchLayoutState]`) and populated once,
 * in its constructor, from its own already-computed signals — this class holds no logic of its own.
 */
@Injectable()
export class SearchLayoutState {
  canSearch!: Signal<boolean>;
  hasAsideFilters!: Signal<boolean>;
  /** The filters zone has something to show (the toggle at least). */
  hasFiltersZone!: Signal<boolean>;
  /** Whether the filters panel can sit as a column at the current width. */
  filtersDockable!: Signal<boolean>;
  /** The docked panel floats in the empty margin left of the results, leaving them where they are. */
  filtersFloating!: Signal<boolean>;
  filtersMode!: Signal<FiltersMode>;
  /** The user's intent: the panel is wanted open (it is drawn as a column or an overlay, per the width). */
  filtersOpen!: Signal<boolean>;
  hasPreview!: Signal<boolean>;
  /** The preview sits next to the results; otherwise it opens in a sheet. */
  previewDocked!: Signal<boolean>;
  /** Below 768px, where the preview sheet goes compact and the search box moves to the global header. */
  isPhone!: Signal<boolean>;
  result!: Signal<Result | undefined>;
  /** Every page loaded so far, for the feedback audit. */
  pages!: Signal<Result[] | undefined>;
  selectedAll!: Signal<"all" | "some" | "none">;
  /** Select mode, as in the prototype: checkboxes on the cards, a "N documents selected" count, filters locked. */
  selectMode!: Signal<boolean>;
  /** Number of documents ticked, across every page loaded. */
  selectedCount!: Signal<number>;
  /** Number of filters currently applied. */
  appliedFiltersCount!: Signal<number>;
  /** The collection (basket) the search is scoped to, if any. */
  basket!: Signal<string | undefined>;
  clearBasket!: () => void;
  toggleFilters!: () => void;
  closeFilters!: () => void;
  selectAll!: () => void;
  toggleSelectMode!: () => void;
  clearFilters!: () => void;
}

export function injectSearchLayoutState(): SearchLayoutState {
  return inject(SearchLayoutState);
}
