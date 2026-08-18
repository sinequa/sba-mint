import { NgComponentOutlet } from "@angular/common";
import { ComboboxPopup, ComboboxWidget } from "@angular/aria/combobox";
import { Listbox, Option } from "@angular/aria/listbox";
import {
  afterRenderEffect,
  Component,
  computed,
  InjectionToken,
  Injector,
  inject,
  input,
  resource,
  runInInjectionContext,
  signal,
  Type,
  untracked,
  viewChild
} from "@angular/core";
import { EventManager } from "@angular/platform-browser";
import { TranslocoPipe } from "@jsverse/transloco";

import { error, Suggestion as S } from "@sinequa/atomic";
import {
  AdvancedFiltersComponent,
  AppStore,
  AuditService,
  Autocomplete,
  AutocompleteService,
  HighlightWordPipe,
  signIn,
  UserSettingsStore
} from "@sinequa/atomic-angular";

import {
  BookmarkIcon,
  BreakpointObserverService,
  BuildingIcon,
  ButtonComponent,
  ClockIcon,
  cn,
  FileIcon,
  LightbulbIcon,
  MapPinIcon,
  SearchIcon,
  Separator,
  SlidersIcon,
  StarIcon,
  UserIcon
} from "@sinequa/ui";
// The sheet is the one component of this file already available in galactik. Its
// ButtonComponent is not imported here: this template still uses the one from
// @sinequa/ui, and both match the `button` selector.
import { SheetComponent } from "@sinequa/galactik";

import { SearchComponent } from "../search.component";

const AUTOCOMPLETE_CATEGORIES_SORT_PREFERENCES = new InjectionToken("Order by preference for suggestion's categories", {
  factory: () => ["full-text", "recent-search", "saved-search", "bookmark", "title", "concepts", "people"]
});
// Icons mapping for each category - returns SVG strings
const AUTOCOMPLETE_CATEGORIES_ICONS = new InjectionToken<Record<string, Type<unknown>>>("Icons for each suggestion categories", {
  factory: () => ({
    "recent-search": ClockIcon, // Clock icon
    "saved-search": StarIcon, // Star icon
    bookmark: BookmarkIcon, // Bookmark icon
    "full-text": SearchIcon, // Search icon
    title: FileIcon, // File icon
    concepts: LightbulbIcon, // Lightbulb icon
    people: UserIcon, // User icon
    company: BuildingIcon, // Building icon
    location: MapPinIcon // Map pin icon
  })
});

type Suggestion = Partial<S> & {
  $isDivider?: boolean;
  $isTitle?: boolean;
};

export type ActiveSuggestion = { id: string; item: S } | undefined;

@Component({
  selector: "app-autocomplete",
  templateUrl: "./autocomplete.component.html",
  imports: [
    NgComponentOutlet,
    ComboboxPopup,
    ComboboxWidget,
    Listbox,
    Option,
    HighlightWordPipe,
    TranslocoPipe,
    Separator,
    ButtonComponent,
    SheetComponent,
    SlidersIcon,
    AdvancedFiltersComponent
  ],
  styles: [
    `
      :host {
        display: block;
      }

      ul {
        scrollbar-width: thin;
        scrollbar-color: var(--stroke-primary-light) transparent;
      }
    `
  ]
})
export class AutocompleteComponent {
  readonly text = input<string>("");

  readonly wasSearchClicked = signal(false);

  /** The `ngCombobox` of the host search input — the popup template binds to it. */
  protected readonly combobox = computed(() => this.search.combobox());
  /** The suggestions listbox, rendered inside the deferred popup template. */
  protected readonly listbox = viewChild(Listbox);

  readonly autocompleteService = inject(AutocompleteService);
  readonly auditService = inject(AuditService);
  readonly appStore = inject(AppStore);
  readonly userSettingsStore = inject(UserSettingsStore);

  // Order by preference for suggestion's categories
  readonly autocompleteCategories = inject(AUTOCOMPLETE_CATEGORIES_SORT_PREFERENCES);
  // Icons mapping for each category
  readonly autocompleteIcons = inject(AUTOCOMPLETE_CATEGORIES_ICONS);
  private readonly injector = inject(Injector);

  cn = cn;
  breakpointService = inject(BreakpointObserverService);
  /** The advanced-filters panel. Opening is imperative, as the galactik sheet expects. */
  private readonly advancedFiltersPanel = viewChild<SheetComponent>("advancedFiltersPanel");

  autocomplete = computed(() => this.appStore.customizationJson()?.autocomplete);
  advancedSearch = computed(() => {
    const advancedSearch = this.appStore.general()?.features?.advancedSearch;
    return advancedSearch || false;
  });

  // Suggestions resource
  readonly suggestionsResource = resource({
    params: () => ({
      text: this.text(),
      wasSearchClicked: this.wasSearchClicked(),
      autocomplete: this.autocomplete()
    }),
    loader: async ({ params: { text, autocomplete } }) => this.fetchSuggestions({ text, autocomplete })
  });

  // Track previous suggestions
  private previousSuggestions = [] as Suggestion[];

  // Computed signal to access the suggestions
  readonly suggestions = computed(() => {
    const value = this.suggestionsResource.value();
    const isLoading = this.suggestionsResource.isLoading();

    if (value !== undefined) {
      // Update previous when we have a new value
      this.previousSuggestions = value as Suggestion[];
      return value as Suggestion[];
    }

    // While loading, return previous suggestions
    return isLoading ? this.previousSuggestions : [];
  });

  constructor(
    private search: SearchComponent,
    private eventManager: EventManager
  ) {
    const { nativeElement } = this.search.el;

    this.eventManager.addEventListener(nativeElement, "click", () => this.wasSearchClicked.set(true));

    // Keep the active suggestion in view while navigating with the keyboard.
    afterRenderEffect(() => {
      this.listbox()?.activeDescendant();
      this.listbox()?.scrollActiveItemIntoView();
    });

    // URL-bar behavior: no suggestion is pre-activated when the popup
    // (re)renders — the FIRST ArrowDown must land on the FIRST suggestion.
    // The listbox auto-activates its first option on every render until it
    // has been interacted with (`setDefaultStateEffect`, `write` phase);
    // undo it as long as the user has not navigated with the arrow keys.
    // Tracking `activeDescendant` re-runs this after every (re)activation;
    // `unfocus` only touches `activeItem`, which the listbox default-state
    // effects do not track, so this converges instead of ping-ponging.
    afterRenderEffect(() => {
      const listbox = this.listbox();
      if (!listbox) return;
      listbox.activeDescendant();
      this.suggestions();
      if (untracked(() => this.search.navigatedSinceTyping())) return;
      untracked(() => listbox._pattern.listBehavior.unfocus());
    });
  }

  /**
   * `follow` selection handler: previews the selected suggestion in the
   * search input while the user navigates with the arrow keys. Selections
   * triggered programmatically (first option auto-selected when the
   * suggestions render) are ignored so they never overwrite the typed text.
   */
  onListboxValueChange(values: readonly Suggestion[]): void {
    if (!this.search.navigatedSinceTyping()) return;

    const suggestion = values.at(-1);
    if (suggestion?.display) this.search.previewSuggestion(suggestion.display);
  }

  /** Commits a clicked suggestion: writes it into the input and emits `selected`. */
  commitSuggestion(suggestion: Suggestion, event: Event): void {
    if (!suggestion.display) return;
    this.search.commitSuggestion(suggestion.display, event.currentTarget as HTMLElement);
  }

  /**
   * First-open latch for the advanced-filters panel — see the template for what it keeps from running
   * on page load. Set before opening: the panel's content renders on the change detection that
   * follows, which the sheet's own slide-in transition covers.
   */
  protected readonly advancedFiltersRequested = signal(false);

  openAdvancedSearch(): void {
    this.advancedFiltersRequested.set(true);
    this.advancedFiltersPanel()?.open();
  }

  getIconForCategory(category: string | undefined): Type<unknown> {
    return this.autocompleteIcons[category || ""] || SearchIcon; // Default search icon
  }

  /**
   * Fetches autocomplete suggestions based on the provided text input.
   *
   * Combines suggestions from user settings and suggest queries, then formats them
   * with category dividers and titles for display in the autocomplete dropdown.
   *
   * @param params - The parameters object
   * @param params.text - The text input to search for suggestions
   * @param params.autocomplete - Optional maximum number of suggestions to fetch from user settings (defaults to 3)
   *
   * @returns A promise that resolves to an array of formatted suggestions with dividers and category titles
   *
   * @remarks
   * - Resets the current suggestion index to -1
   * - Fetches suggestions from user settings synchronously
   * - Fetches suggestions from suggest queries API asynchronously
   * - Handles 401 authentication errors by triggering sign-in flow
   * - Sorts suggestions by category order defined in `autocompleteCategories`
   * - Adds dividers and category titles between different suggestion categories
   *
   * @throws Will log errors from suggest queries API but won't throw, returning empty array instead
   */
  private fetchSuggestions = async ({ text, autocomplete = 3 }: { text: string; autocomplete?: number | Autocomplete }) => {
    const testText = text;
    const fromUserSettings = this.autocompleteService.getFromUserSettingsForText(testText, autocomplete);

    if (!testText) {
      return fromUserSettings;
    }

    let fromSuggestQueries: S[][] = [];
    try {
      fromSuggestQueries = await this.autocompleteService.getFromSuggestQueriesForText(testText);
    } catch (err: unknown) {
      error("Error getting suggestions from suggest queries", err);
      if ((err as { status?: number }).status === 401) {
        return runInInjectionContext(this.injector, () => signIn());
      }
      fromSuggestQueries = [];
    }

    // Merge and flatten
    const items = [fromUserSettings, ...fromSuggestQueries].flat(2);

    // Sort
    items.sort((a, b) => {
      return this.autocompleteCategories.indexOf(a.category) - this.autocompleteCategories.indexOf(b.category);
    });

    // Reduce to add dividers/titles
    return items.reduce<Suggestion[]>((acc, curr) => {
      if (acc.length > 0) {
        const last = acc.at(-1);
        if (!last?.$isDivider && last?.category !== curr.category) {
          acc.push({ $isDivider: true });
          acc.push({ category: curr.category, $isDivider: false, $isTitle: true });
        }
      } else {
        acc.push({ category: curr.category, $isDivider: false, $isTitle: true });
      }
      acc.push({ ...curr, $isDivider: false });
      return acc;
    }, []);
  };
}
