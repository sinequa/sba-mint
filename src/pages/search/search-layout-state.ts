import { Injectable, inject, Signal } from "@angular/core";
import type { Result } from "./search-all";

/**
 * Bridges the desktop/mobile layout children to the state and handlers they need from
 * `SearchAllComponent`, without prop-drilling one `@Input`/`@Output` per value.
 *
 * Provided at the `SearchAllComponent` level (`providers: [SearchLayoutState]`) and populated once,
 * in its constructor, from its own already-computed signals — this class holds no logic of its own.
 */
@Injectable()
export class SearchLayoutState {
  canSearch!: Signal<boolean>;
  hasAsideFilters!: Signal<boolean>;
  filtersPersistent!: Signal<boolean>;
  hasFiltersZone!: Signal<boolean>;
  hasPreview!: Signal<boolean>;
  result!: Signal<Result | undefined>;
  selectedAll!: Signal<"all" | "some" | "none">;
  allowAI!: Signal<boolean>;
  toggleFilters!: () => void;
  selectAll!: () => void;
}

export function injectSearchLayoutState(): SearchLayoutState {
  return inject(SearchLayoutState);
}
