import { computed, Injectable, signal } from "@angular/core";
import { LIST_MAX_WIDTH, LIST_MAX_WIDTH_WIDE } from "./search-layout-metrics";

const STORAGE_KEY = "mint.search.wider";

/** The stored choice. A blocked or empty storage (private window, SPFx host) just means the default width. */
function readStored(): boolean {
  try {
    return localStorage.getItem(STORAGE_KEY) === "true";
  } catch {
    return false;
  }
}

/**
 * How wide the results column of /search may grow: the default width, or a wider one the user picks in the settings
 * (Appearance). It is a signal, not a constant, because `SearchAllComponent` also decides from it whether the filters
 * panel fits in the margin beside the results (`filtersFloating`): the CSS and that calculation must read the same number.
 */
@Injectable({ providedIn: "root" })
export class SearchWidth {
  readonly wider = signal(readStored());

  /** The widest the results column gets, in pixels. */
  readonly listMaxWidth = computed(() => (this.wider() ? LIST_MAX_WIDTH_WIDE : LIST_MAX_WIDTH));

  set(wider: boolean): void {
    this.wider.set(wider);
    try {
      localStorage.setItem(STORAGE_KEY, String(wider));
    } catch {
      // Not persisted: the choice still holds for this session.
    }
  }
}
