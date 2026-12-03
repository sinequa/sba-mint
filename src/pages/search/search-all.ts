import { NgComponentOutlet } from "@angular/common";
import {
  afterNextRender,
  Component,
  computed,
  DestroyRef,
  effect,
  ElementRef,
  Injector,
  inject,
  input,
  signal,
  TemplateRef,
  untracked,
  viewChild
} from "@angular/core";
import { CardSkeleton } from "@shared/cards/record/skeleton";
import { canRunQuery, fetchServerPage, notifyEmptySearchNotAllowed } from "@core/bootstrap/fetch-server-page";
import { TranslocoPipe, TranslocoService } from "@jsverse/transloco";
import { getState } from "@ngrx/signals";
import { Aggregation, Article, bisect, debug, isNotInputEvent, Query, QueryParams, Result as R, SpellingCorrectionMode } from "@sinequa/atomic";
import {
  AggregationsStore,
  AppStore,
  filterLeaves,
  filterValues,
  focusWhenReady,
  InfinityScrollDirective,
  KeyboardShortcutsService,
  LocalizedNumberPipe,
  NavbarTabsComponent,
  MultiSelectionToolbarComponent,
  NoResultComponent,
  PrincipalStore,
  QueryParamsStore,
  QueryService,
  SearchBoxComponent,
  SelectionService,
  SelectionStore,
  UserSettingsStore
} from "@sinequa/atomic-angular";
import { BreakpointObserverService, ButtonComponent, FrownIcon, RowFeedComponent } from "@sinequa/galactik";
import { injectInfiniteQuery, QueryClient } from "@tanstack/angular-query-experimental";
import { HeaderExtrasService } from "@core/services/header-extras.service";
import { EXTRACT_SHORTCUT_LABEL_KEY, RECORD_CARD_SELECTOR, RecordCard, TOGGLE_EXTRACT_EVENT } from "@shared/cards/record/record-card";
import { injectPageZones } from "@core/composables/page-zones";
import { injectUrlQueryParamsSync } from "@core/composables/url-query-params-sync";
import { cn } from "cn";
import { PageZoneSkipLinksComponent } from "@shared/page-zone-skip-links";
import { SearchPageLayoutComponent } from "./search-page-layout";
import { FiltersMode, SearchLayoutState } from "./search-layout-state";
import { SearchWidth } from "./search-width";
import { COLUMN_GAP, FILTERS_WIDTH, LIST_MIN_WIDTH, LIST_MIN_WIDTH_WITH_FILTERS, PREVIEW_MIN_WIDTH } from "./search-layout-metrics";

export type Result = R & { nextPage?: number; previousPage?: number };

/**
 * Ways to reach the search field.
 *
 * Deliberately NOT `Alt+<digit>`: that family belongs to the application's global navigation (the
 * sidebar), where a shortcut keeps the same meaning on every page. A per-page zone cannot claim it —
 * `Alt+3` would mean "filters" here and something else elsewhere, which is precisely the drift the
 * fixed numbering inside this page was meant to avoid.
 *
 * The search field is the exception among the zones, because reaching it is not a page-specific act:
 * `/` is the convention everyone knows (GitHub, GitLab, Slack) and `Ctrl+K` the modern one (Slack,
 * Linear, VS Code) — the shortest comfortable one on a laptop, two keys in the same place on every
 * layout.
 *
 * Both `/` and `Shift+/` are registered on purpose: on QWERTY the character comes without Shift, on
 * AZERTY it needs it, and one form alone would leave half the keyboards out. No collision with the
 * help dialog's `Shift+?` — on QWERTY that same gesture yields `?`, not `/`.
 */
const SEARCH_ZONE_COMBOS = "/ Shift+/ Control+K";

/**
 * Where the search shortcut puts the focus, in order of preference: the field itself, so the user can
 * type straight away rather than spend a Tab getting there.
 */
const SEARCH_FIELD_SELECTORS = ["input[type='search']", "input"] as const;

/**
 * Where a jump into the results zone puts the focus, in order of preference.
 *
 * The ACTIVE cell first, not simply the first one: the results are an ARIA grid with a roving
 * tabindex, so the active cell is where the user last was. On the first jump that is the first row
 * anyway — but sending someone back to row 1 after they had walked down to row 20 would lose their
 * place for no reason.
 */
const RESULT_ROW_SELECTORS = ["[role='gridcell'][tabindex='0']", "[role='gridcell']"] as const;

@Component({
  selector: "app-search-all",
  imports: [
    NgComponentOutlet,
    InfinityScrollDirective,
    NoResultComponent,
    NavbarTabsComponent,
    CardSkeleton,
    SearchBoxComponent,
    ButtonComponent,
    RowFeedComponent,
    PageZoneSkipLinksComponent,
    FrownIcon,
    TranslocoPipe,
    LocalizedNumberPipe,
    MultiSelectionToolbarComponent,
    SearchPageLayoutComponent
  ],
  templateUrl: "./search-all.html",
  providers: [SearchLayoutState],
  styles: [
    `
      :host {
        /* a custom element is inline by default: the width this page measures is that of a box */
        display: block;
        /* to avoid z-index collisions */
        isolation: isolate;
        /* 3rem = 1rem (top + bottom md:m-(--spacing-2xs) margin on the sidebar-inset ancestor, app.html) + 2rem of other vertical chrome; 1rem made the page scroll when the preview is open */
        --search-content-height: calc(100dvh - 3rem);
      }
      app-overview-people:not(.hidden) + app-overview-slides {
        margin-top: 1rem;
      }

    `
  ],
  host: {
    "(keydown.enter)": "handleKeydownEnter($event)"
  }
})
export class SearchAllComponent {
  cn = cn;

  private injector = inject(Injector);
  private readonly destroyRef = inject(DestroyRef);

  // all injected services and stores
  protected readonly queryService = inject(QueryService);
  protected readonly selectionService = inject(SelectionService);
  // true-mobile (768px) threshold: the global fixed header this component projects
  // search-box into (via HeaderExtrasService) is itself md:hidden.
  protected readonly breakpointService = inject(BreakpointObserverService);
  private readonly headerExtras = inject(HeaderExtrasService);

  protected readonly appStore = inject(AppStore);
  protected readonly aggregationsStore = inject(AggregationsStore);
  protected readonly queryParamsStore = inject(QueryParamsStore);
  protected readonly principalStore = inject(PrincipalStore);
  protected readonly userSettingsStore = inject(UserSettingsStore);
  protected readonly selectionStore = inject(SelectionStore);
  private readonly queryClient = inject(QueryClient);
  private readonly transloco = inject(TranslocoService);
  private readonly shortcuts = inject(KeyboardShortcutsService);
  // Bridges the mobile/desktop layout children to this component's state — see search-layout-state.ts.
  private readonly layoutState = inject(SearchLayoutState);
  private readonly searchWidth = inject(SearchWidth);

  // input url bindings
  protected readonly q = input<string>(); // text
  protected readonly t = input<string>(); // tab
  protected readonly b = input<string>(); // basket
  protected readonly s = input<string>(); // sort
  protected readonly f = input<string>(); // filters
  protected readonly n = input<string>(); // query param
  protected readonly id = input<string>(); // record.id
  protected readonly c = input<SpellingCorrectionMode>(); // correction mode
  protected readonly p = input<number>(); // page number

  // all signals used in the component

  // Projected into the global fixed mobile header (<768px) via HeaderExtrasService — experimental,
  // rendered inline instead on the ipad range (768-1023px), where that header is itself hidden.
  private readonly headerSearchTemplate = viewChild<TemplateRef<unknown>>("headerSearch");

  protected readonly result = signal<Result | undefined>(undefined);
  protected readonly queryText = signal<string>("");
  protected readonly currentKeys = signal<QueryParams | undefined>(undefined);

  // the aggregations are used to display the filters in the UI
  // and are updated when the query is successful
  protected aggregations: Aggregation[];

  // the query must be retriggered when the user override is active
  userOverrideActive = computed(() => {
    const state = getState(this.principalStore);
    return state.userOverrideActive;
  });

  // Whether the "empty searches are not allowed" message has already been shown for the search
  // currently blocked, so the same arrival on the page cannot stack a dozen identical toasts.
  private emptySearchNotified = false;

  // Keys of the last search recorded as a recent search, so we only record on a
  // genuine new search — not when the query re-fires (e.g. user override toggle). ES-32053.
  private lastRecordedKeys: string | undefined;

  // all rows from all pages to display in the UI, computed from the query result
  allRows = computed(() => this.query.data()?.pages?.flatMap(page => page.records) ?? []);

  /**
   * Whether the current parameters describe a search the server will actually run.
   *
   * The single gate of the whole page: when it is false NOTHING below the search field is rendered —
   * no categories, no filters, no options, no result list — because there is no
   * search. Landing on `/search` with no query text on an app whose query web service has "Allow
   * empty search" off used to render the entire page around a result that never existed, down to a
   * "no results found" message blaming a search nobody had run.
   *
   * Undefined keys are NOT "an empty search": they mean the URL parameters have not been read yet
   * (see the effect that fills `currentKeys`), and querying then would send a query with no text at
   * all — the very request this guards against.
   *
   * The rule itself lives with `fetchServerPage`, which enforces the same one on the request: two
   * answers that must never drift, one function.
   */
  protected readonly canSearch = computed(() => {
    const keys = this.currentKeys();
    if (!keys) return false;

    const allowEmptySearch = this.appStore.allowEmptySearch(this.queryParamsStore.getQuery()?.name ?? "");
    // `||` and not `??`: the store defaults `basket` to the empty string, never to undefined, so a
    // nullish fallback would always keep it and ignore the `b` URL parameter.
    return canRunQuery({ allowEmptySearch, text: keys.text, basket: keys.basket || this.b(), filters: keys.filters });
  });

  // tanstack query (infinite) to fetch the search results
  query = injectInfiniteQuery<Result>(() => ({
    queryKey: [`search-${this.t()}`, this.currentKeys(), this.userOverrideActive()],
    // Never ask for a search the server would refuse: the request is not sent, so no 500 is logged,
    // no phantom result reaches the stores, and the page has nothing to render (see `canSearch`).
    enabled: this.canSearch(),
    queryFn: ({ pageParam }) =>
      fetchServerPage(this.injector, pageParam, {
        currentKeys: this.currentKeys(),
        basket: this.b(),
        id: this.id(),
        q: this.queryParamsStore.getQuery(),
        tab: this.t(),
        spellingCorrectionMode: this.c()
      }),
    initialPageParam: this.p(),
    getPreviousPageParam: firstPage => firstPage.previousPage ?? undefined,
    getNextPageParam: lastPage => lastPage.nextPage ?? undefined
  }));

  // standard injectQuery without infinite loading
  // query = injectQuery(() => ({
  //   queryKey: [`search-${this.t()}`, this.currentKeys(), this.userOverrideActive()],
  // queryFn: () =>
  //   fetchServerPage(this.injector, pageParam, {
  //     currentKeys: this.currentKeys(),
  //     basket: this.b(),
  //     id: this.id(),
  //     q: this.queryParamsStore.getQuery(),
  //     tab: this.t(),
  //     spellingCorrectionMode: this.c()
  //   }),
  // }));

  /**
   * Checks if the tab search is active.
   *
   * This method retrieves the current query from the query parameters store,
   * then fetches the corresponding query from the app store by its name.
   * It returns the active status of the tab search if available, otherwise returns false.
   *
   * @returns {boolean} - True if the tab search is active, otherwise false.
   */
  isTabSearchActive = computed(() => {
    const q = this.queryParamsStore.getQuery();
    if (!q || !q.name) return false; // Ensure query and name are defined
    const ccQuery = this.appStore.getQueryByName(q.name);
    return ccQuery?.tabSearch.isActive ?? false;
  });

  /**
   * Select mode, as in the prototype: the "Select" button turns the page into a picking surface — a
   * checkbox on every card, a click on a card ticks it instead of opening the preview, and the filters
   * are locked until "Unselect all". Leaving it clears the selection.
   *
   * It starts on when a selection is already held: the selection lives in the app-wide `SelectionStore`
   * and survives a tab switch, but this component is recreated by one — starting at `false` left the
   * floating actions up over rows with no checkbox, and no way to see or clear what was selected
   * (ES-34525).
   */
  readonly selectMode = signal(this.selectionStore.multiSelectCount() > 0);

  /** Number of documents ticked, across every page loaded. */
  protected readonly selectedCount = computed(() => this.selectionStore.multiSelectCount());

  /**
   * Signal to track state of the selected all checkbox.
   */
  selectedAll = signal<"all" | "some" | "none">("none");

  /**
   * If query has rowCount greater than 0, we have results, otherwise no results found.
   */
  readonly hasRowCount = computed(() => {
    if (this.query.isSuccess()) {
      // destructure the query to get the rowCount
      // and return true if rowCount is greater than 0
      const { pages = [{ rowCount: 0 }] } = this.query.data() || { pages: [] };
      return pages[0].rowCount > 0;
    }
    return false;
  });

  readonly hasPreview = computed(() => this.selectionStore.id?.() !== undefined);

  /**
   * Width of the page itself, not of the window: the application sidebar and its margins are already
   * taken off, and they change (collapsed or not) without the window moving. That is the room the
   * columns actually share, which is why the thresholds below read it.
   */
  private readonly host = inject<ElementRef<HTMLElement>>(ElementRef);
  private readonly pageWidth = signal(0);

  /** Below 768px: the phone layout (compact preview sheet, search box in the global header). */
  protected readonly isPhone = this.breakpointService.isMobile;

  /**
   * Whether any authorized filter is configured to appear in the filters panel
   * (`position: 'left' | 'both'`). Gates both the toggle button and the panel.
   */
  protected readonly hasAsideFilters = computed(() => {
    const asideFilters = this.appStore.filters().filter(f => f.position === "left" || f.position === "both");
    return this.appStore.getAuthorized(asideFilters).length > 0;
  });

  /**
   * The filters panel is wanted open. What that looks like — a column or a sheet — is derived from
   * the width (see `filtersMode`); this is only the user's intent.
   */
  readonly filtersOpen = signal(false);

  /**
   * Whether the preview takes a column next to the results. Narrower than that, it opens in a sheet
   * that covers the page, which is also what a phone gets.
   */
  protected readonly previewDocked = computed(
    () => this.hasPreview() && !this.isPhone() && this.pageWidth() >= this.minWidthFor({ preview: true, filters: false })
  );

  /**
   * Whether the filters panel can sit as a column, next to the results and — when it is open — the
   * preview. Opening the preview takes the room the panel needs, so the panel closes.
   */
  protected readonly filtersDockable = computed(
    () => !this.isPhone() && this.pageWidth() >= this.minWidthFor({ preview: this.previewDocked(), filters: true })
  );

  /**
   * Whether the docked filters panel can sit in the empty margin left of the results instead of pushing
   * them aside, as the prototype does on a wide screen.
   *
   * The results column is centered and stops at `SearchWidth.listMaxWidth` (700px, or wider if the user picked it), so on a wide page there is room on each
   * side of it. If the left one holds the panel — its width and a gap to the results — the panel floats
   * there and nothing moves. With a preview open the results are not centered any more (the preview takes
   * the rest of the row), so there is no spare margin and the panel is a real column again.
   */
  protected readonly filtersFloating = computed(
    () => this.filtersDockable() && !this.previewDocked() && (this.pageWidth() - this.searchWidth.listMaxWidth()) / 2 >= FILTERS_WIDTH + COLUMN_GAP
  );

  protected readonly filtersMode = computed<FiltersMode>(() => {
    if (!this.filtersOpen()) return "closed";
    return this.filtersDockable() ? "docked" : "overlay";
  });

  /** Number of filters currently applied, for the "Clear all" button and the summary line. */
  protected readonly appliedFiltersCount = computed(
    () => this.queryParamsStore.filters().flatMap(filterLeaves).flatMap(filterValues).length + (this.basket() ? 1 : 0)
  );

  /** The collection (basket) the search is scoped to: shown as a removable chip, as it filters the results like any other filter. */
  protected readonly basket = computed(() => getState(this.queryParamsStore).basket || undefined);

  protected clearBasket(): void {
    this.queryParamsStore.clearBasket();
  }

  /**
   * Whether the filters zone renders anything at all — gates both the zone and its skip link.
   *
   * `canSearch()` comes first because the other test is configuration-driven: `hasAsideFilters()` is
   * true as soon as one filter is declared `position: left`, whether or not a search ever ran, and it
   * would leave the toggle alone on an otherwise empty page.
   */
  protected readonly hasFiltersZone = computed(() => this.canSearch() && (this.hasAsideFilters() || !!this.basket()));

  /**
   * Whether the result-categories zone renders anything — gates the zone, its skip link and the tab
   * list itself, so the three can never disagree. Same shape as `hasFiltersZone` above: the tab
   * search is a property of the app configuration, not of the search that just ran.
   */
  protected readonly hasCategoriesZone = computed(() => this.canSearch() && this.isTabSearchActive());

  /**
   * The zones of the page, in DOM order (the last one only exists while something is selected).
   *
   * `available` gates the skip link AND the zone itself, so a link can never point at a zone that is
   * not there — a single source of truth per zone, not two conditions to keep in step.
   *
   * `target` names what the focus should land on inside a zone, and the split is deliberate: where a
   * zone has one obvious destination, stopping on the container would cost a Tab for nothing — the
   * search field is there to be typed in, the results list to be walked. Where a zone is a group of
   * equivalent controls (categories, filters, options), the container is the honest target.
   *
   * Only the search field carries combinations of its own; the zones are cycled with F6. See
   * `injectPageZones`.
   */
  protected readonly zones = injectPageZones([
    { id: "search-zone-query", labelKey: "searchZones.query", available: () => true, target: SEARCH_FIELD_SELECTORS, combo: SEARCH_ZONE_COMBOS },
    { id: "search-zone-categories", labelKey: "searchZones.categories", available: () => this.hasCategoriesZone() },
    { id: "search-zone-filters", labelKey: "searchZones.filters", available: () => this.hasFiltersZone() },
    { id: "search-zone-options", labelKey: "searchZones.options", available: () => this.hasRowCount() },
    // `canSearch()`, not `true`: the zone takes in the skeleton, the error and the "no results"
    // message, so it exists for any search that ran — but a search that never ran renders none of
    // them, and a skip link to an absent region is a dead end.
    { id: "search-zone-results", labelKey: "searchZones.results", available: () => this.canSearch(), target: RESULT_ROW_SELECTORS },
    // The multi-selection bar exists (and is tabbable) only while something is selected, and sits after
    // the results in the DOM — a keyboard user who has ticked a few rows would otherwise Tab through
    // every remaining result to reach it. The bar announces this shortcut on the first selection.
    // `button`: land on the first action, the container itself is not a control.
    { id: "search-zone-selection", labelKey: "searchZones.selection", available: () => this.selectionStore.multiSelectCount() > 0, target: ["button"] }
  ]);

  onUpdatedCollections(): void {
    this.queryClient.invalidateQueries();
  }

  /** The bar goes inert when emptied and takes the focus with it: put it back on the results. */
  onSelectionCleared(): void {
    this.zones.focus("search-zone-results");
  }

  /** Filed in a collection, as in lexiQ: the selection is done with, so is the selection mode. */
  onAddedToCollection(): void {
    if (this.selectMode()) this.toggleSelectMode();
  }

  /**
   * Declares Shift+T — unfold the extract of the focused result card — once, for the whole page.
   *
   * The cards used to listen for the key themselves, each with a focus guard. It worked, and nobody
   * could find out: the combination appeared in no help dialog and no `aria-keyshortcuts`. It also
   * could not simply be declared from the card, the service stacking registrations by combination and
   * warning in dev mode past the first — twenty cards would have meant twenty entries in the dialog
   * and one working card.
   *
   * So the page owns the key and resolves the target, the card owns the fold. Two ways round, because
   * the focus can sit on either side of the card: on a control INSIDE it (`closest`), or on the grid
   * cell that CONTAINS it, which is where the results grid parks its roving tabindex
   * (`querySelector`). Resolving here is also what keeps the character-key shortcut WCAG 2.1.4
   * conformant: it acts on the focused card and on nothing else.
   */
  private registerExtractShortcut(): void {
    this.shortcuts.register(
      {
        combo: "Shift+T",
        labelKey: EXTRACT_SHORTCUT_LABEL_KEY,
        categoryKey: "shortcuts.results",
        run: () => {
          const active = document.activeElement as HTMLElement | null;
          // The descent is scoped to the grid cell, never to the active element at large: with the
          // focus on <body>, a document-wide query would have found the first card of the list and
          // unfolded a card nobody was on.
          const card =
            active?.closest<HTMLElement>(RECORD_CARD_SELECTOR) ?? active?.closest("[role='gridcell']")?.querySelector<HTMLElement>(RECORD_CARD_SELECTOR);
          card?.dispatchEvent(new CustomEvent(TOGGLE_EXTRACT_EVENT));
        }
      },
      { destroyRef: this.destroyRef }
    );
  }

  constructor(destroyRef: DestroyRef) {
    this.registerExtractShortcut();

    // Track the page's own width: the columns share it, and it moves with the sidebar as well as the window.
    const resizeObserver = new ResizeObserver(([entry]) => this.pageWidth.set(Math.round(entry.contentRect.width)));
    resizeObserver.observe(this.host.nativeElement);
    destroyRef.onDestroy(() => resizeObserver.disconnect());

    // A docked filters panel that stops fitting closes rather than turning into an overlay by itself: the
    // preview opening next to it, the window narrowing, a phone rotating. A layer would cover the
    // results without anyone asking for it. A panel the user opens where only an overlay fits is a
    // different case — it was never docked, so nothing closes it.
    let wasDocked = false;
    effect(() => {
      const docked = this.filtersMode() === "docked";
      const open = this.filtersOpen();
      untracked(() => {
        if (wasDocked && !docked && open) this.filtersOpen.set(false);
        wasDocked = docked;
      });
    });

    // Publish the state the mobile/desktop layout children need — see search-layout-state.ts.
    // A plain, one-time handoff: none of these signals/methods change identity or logic here.
    Object.assign(this.layoutState, {
      canSearch: this.canSearch,
      hasAsideFilters: this.hasAsideFilters,
      hasFiltersZone: this.hasFiltersZone,
      filtersDockable: this.filtersDockable,
      filtersFloating: this.filtersFloating,
      filtersMode: this.filtersMode,
      filtersOpen: this.filtersOpen,
      hasPreview: this.hasPreview,
      previewDocked: this.previewDocked,
      isPhone: this.isPhone,
      result: this.result,
      pages: computed(() => this.query.data()?.pages),
      selectedAll: this.selectedAll,
      selectMode: this.selectMode,
      selectedCount: this.selectedCount,
      toggleSelectMode: () => this.toggleSelectMode(),
      appliedFiltersCount: this.appliedFiltersCount,
      basket: this.basket,
      clearBasket: () => this.clearBasket(),
      toggleFilters: () => this.toggleFilters(),
      closeFilters: () => this.closeFilters(),
      selectAll: () => this.selectAll(),
      clearFilters: () => this.clearFilters()
    } satisfies Partial<SearchLayoutState>);

    // Synchronize URL query params ↔ QueryParamsStore (bidirectional)
    injectUrlQueryParamsSync({
      q: this.q,
      t: this.t,
      b: this.b,
      s: this.s,
      f: this.f,
      n: this.n,
      c: this.c,
      p: this.p
    });

    // Project search-box into the global fixed mobile header (<768px).
    // /search isn't route-reuse-cached, so destroyRef.onDestroy alone is enough cleanup
    // (no detach-without-destroy case to handle).
    effect(() => {
      const template = this.headerSearchTemplate();
      if (!template) return;
      if (this.breakpointService.isMobile()) {
        this.headerExtras.set(template);
      } else {
        this.headerExtras.clear(template);
      }
    });
    destroyRef.onDestroy(() => {
      const template = this.headerSearchTemplate();
      if (template) this.headerExtras.clear(template);
    });

    // Update keys to retrigger the query when relevant parameters change
    effect(() => {
      const state = getState(this.queryParamsStore);
      const r = {
        tab: state.tab,
        text: state.text,
        filters: state.filters,
        sort: state.sort,
        basket: state.basket,
        name: state.name,
        page: state.page,
        spellingCorrectionMode: state.spellingCorrectionMode
      };

      untracked(() => {
        if (this.currentKeys() === undefined) {
          this.currentKeys.set(r);
          return;
        }
        // checks if the current keys are different from the new ones
        if (JSON.stringify(this.currentKeys()) !== JSON.stringify(r)) {
          this.currentKeys.set(r);
        }
      });
    });

    // Tell the user why the page shows nothing when the search cannot run.
    //
    // The message used to come from the query function, which is not called at all any more in that
    // case — and it is the only feedback there is, so it has to be issued from here. Latched instead
    // of derived: the condition is re-evaluated on every parameter change (a tab switch, a sort, the
    // user-override toggle), and one toast per evaluation would stack identical messages over a single
    // arrival on the page. Undefined keys are skipped on purpose — the parameters are not read yet, so
    // nothing has been refused.
    effect(() => {
      const blocked = this.currentKeys() !== undefined && !this.canSearch();

      untracked(() => {
        if (!blocked) {
          this.emptySearchNotified = false;
          return;
        }
        if (this.emptySearchNotified) return;

        this.emptySearchNotified = true;
        notifyEmptySearchNotAllowed(this.transloco);
      });
    });

    // Make Result object available to children and update aggregations store
    effect(() => {
      debug("effect - 4. make Result object available to children and update aggregations store");
      this.query.isSuccess();
      const result = this.query.data()?.pages[0];

      if (!result) return;

      this.result.set(result);

      // Update the aggregations store with the new aggregations.
      //
      // `?? []` because `Result.aggregations` is typed non-optional but the server simply omits the
      // key when the query web service declares no aggregation, and the store is `providedIn: "root"`
      // with a state typed `Aggregation[]`: one `update(undefined)` poisons it for every page and
      // every consumer that reads `aggregations().length` — the filters bar of the library included —
      // until the next successful search. Clearing the facets is the honest reading of a result that
      // carries none. (What used to hand it `undefined` was a refused search resolving as an empty
      // `{} as Result`; that no longer resolves at all, see `fetchServerPage`.)
      this.aggregationsStore.update(result.aggregations ?? []);
    });

    // Update selectedAll signal based on the selection store and current pages
    effect(() => {
      debug("effect - 5. update selectedAll signal based on the selection store and current pages");
      const articles = this.query.data()?.pages.flatMap(page => page?.records?.map(x => x.id)) || [];
      const selection = this.selectionStore.multiSelection().map(x => x.id);
      const b = bisect(articles, x => selection.includes(x));

      if (b.true.length === 0) this.selectedAll.set("none");
      else if (b.false.length === 0) this.selectedAll.set("all");
      else this.selectedAll.set("some");
    });

    effect(() => {
      debug("effect - 7. record the search and sync the query text");
      const { page, tab, basket, spellingCorrectionMode, text } = this.currentKeys() || {};
      const q = this.queryParamsStore.getQuery();
      const query = { ...q, page, tab, basket, spellingCorrectionMode, text } as Query;

      untracked(() => {
        // Record only on a genuine new search (params changed), non-empty text.
        // Prevents re-recording when the query re-fires purely due to a user-override toggle. ES-32053.
        const keys = JSON.stringify(this.currentKeys());
        if (text && text !== "" && keys !== this.lastRecordedKeys) {
          this.lastRecordedKeys = keys;
          void this.userSettingsStore.addCurrentSearch(query as QueryParams);
        }

        // Update the query text signal with the current query text
        this.queryText.set(this.currentKeys()?.text ?? "");
      });
    });

    // When the component is destroyed, clear the aggregations store
    // to avoid memory leaks and ensure that the aggregations are reset
    destroyRef.onDestroy(() => this.aggregationsStore.clear());
  }

  selectAll() {
    if (this.selectedAll() === "all") {
      this.unselectAll();
      return;
    }

    this.query.data()?.pages?.forEach(page => {
      page.records.forEach(record => {
        record.$selected = true;
        this.selectionStore.addArticleToMultiSelection(record as Article);
      });
    });
  }

  unselectAll() {
    this.query.data()?.pages?.forEach(page => {
      page.records.forEach(record => {
        record.$selected = false;
        this.selectionStore.removeArticleFromMultiSelection(record as Article);
      });
    });
  }

  nextPage() {
    this.query.hasNextPage() && this.query.fetchNextPage();
  }

  /**
   * Opens a result from the grid, where Enter lands on the row's cell.
   *
   * The card carries the click and Enter handlers itself (`SelectArticleDirective`), but they sit
   * below the focused element, so nothing would reach them from there.
   */
  protected openArticle(article: Article): void {
    if (this.selectMode()) {
      this.toggleSelected(article);
      return;
    }
    this.selectionService.setCurrentArticle(article);
  }

  /** Ticks or unticks one document: what Enter does on a row while selecting. */
  private toggleSelected(article: Article): void {
    article.$selected = !article.$selected;
    if (article.$selected) this.selectionStore.addArticleToMultiSelection(article);
    else this.selectionStore.removeArticleFromMultiSelection(article);
  }

  /** "Select" / "Unselect all". Unselecting empties the selection and gives the filters back. */
  toggleSelectMode(): void {
    if (this.selectMode()) this.unselectAll();
    this.selectMode.update(on => !on);
  }

  /**
   * Identity of a result row for the shared grid.
   *
   * A field reference, not a method call: it is passed as an input, so a bound method would be a
   * new value on every change detection run.
   */
  protected readonly trackArticle = (article: Article) => article.id;

  handleKeydownEnter(e: Event) {
    if (isNotInputEvent(e as KeyboardEvent)) {
      e.stopImmediatePropagation(); // required for the drawer to open properly
    }
  }

  /** Opens or closes the filters panel; closing hands the focus back to what opened it. */
  toggleFilters(): void {
    if (this.filtersOpen()) {
      this.closeFilters();
      return;
    }
    // Remember what opened the panel, so closing it can hand the focus back instead of dropping it
    // on the body. Only meaningful when opening, and only when the opener is a real control.
    const active = document.activeElement as HTMLElement | null;
    this.filtersOpener = active && active !== document.body ? active : null;
    this.filtersOpen.set(true);
  }

  closeFilters(): void {
    if (!this.filtersOpen()) return;
    this.filtersOpen.set(false);
    const opener = this.filtersOpener;
    this.filtersOpener = null;
    // Not synchronously: in overlay mode the opener sits under the `inert` results until the next render.
    if (opener?.isConnected) afterNextRender(() => opener.focus({ preventScroll: true }), { injector: this.injector });
  }

  /** What had the focus when the filters panel was opened, to give it back on close. */
  private filtersOpener: HTMLElement | null = null;

  clearFilters(): void {
    this.queryParamsStore.clearFilters();
  }

  /** Width needed to show the results with the given side columns next to them. */
  private minWidthFor({ preview, filters }: { preview: boolean; filters: boolean }): number {
    // The filters alone beside the results ask less of them than the preview does.
    const listMin = filters && !preview ? LIST_MIN_WIDTH_WITH_FILTERS : LIST_MIN_WIDTH;
    const columns = [listMin, ...(filters ? [FILTERS_WIDTH] : []), ...(preview ? [PREVIEW_MIN_WIDTH] : [])];
    return columns.reduce((sum, width) => sum + width, 0) + COLUMN_GAP * (columns.length - 1);
  }

  /** One card for every document type, as in the prototype: the type-specific cards are no longer used here. */
  protected readonly cardType = RecordCard;
}
