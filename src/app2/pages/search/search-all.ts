import { NgComponentOutlet, NgTemplateOutlet } from "@angular/common";
import { Component, computed, DestroyRef, effect, Injector, inject, input, signal, Type, untracked } from "@angular/core";
import { SearchOverviewComponent } from "@components/assistant-overview";
import { CardSkeleton } from "@components/cards/record/skeleton";
import { PreviewComponent } from "@components/preview/preview";
import { SheetPreviewerComponent } from "@components/preview/sheet-previewer";
import { SearchWithAutocompleteComponent } from "@components/search/search-with-autocomplete";
import { fetchServerPage } from "@config/fetch-server-page";
import { RowGridComponent } from "@components/row-grid/row-grid";
import { TranslocoPipe } from "@jsverse/transloco";
import { getState } from "@ngrx/signals";
import { getComponentsForDocumentType } from "@registry/document-type-registry";
import { MessageHandler } from "@sinequa/assistant/chat";
import { Aggregation, Article, bisect, CCApp, debug, isNotInputEvent, Query, QueryParams, Result as R, SpellingCorrectionMode } from "@sinequa/atomic";
import {
  AggregationsStore,
  AppStore,
  AsideFiltersComponent,
  FiltersBarComponent,
  focusWhenReady,
  InfinityScrollDirective,
  NavbarTabsComponent,
  NoResultComponent,
  PrincipalStore,
  QueryParamsStore,
  QueryService,
  SearchFeedbackComponent,
  SelectionService,
  KeyboardShortcutsService,
  SelectionStore,
  ShortcutDirective,
  UserSettingsStore
} from "@sinequa/atomic-angular";
import { ButtonComponent, cn } from "@sinequa/galactik";
import { BreakpointObserverService, FilterIcon, FrownIcon, XMarkIcon } from "@sinequa/ui";
import { injectInfiniteQuery } from "@tanstack/angular-query-experimental";
import { injectUrlQueryParamsSync } from "../../../composables/url-query-params-sync";
import { SearchActionsComponent } from "./search-actions";

const MOBILE_BREAKPOINT = 1024; // px
type Result = R & { nextPage?: number; previousPage?: number };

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
    NgTemplateOutlet,
    InfinityScrollDirective,
    NoResultComponent,
    SearchFeedbackComponent,
    FiltersBarComponent,
    AsideFiltersComponent,
    NavbarTabsComponent,
    CardSkeleton,
    SearchFeedbackComponent,
    SearchOverviewComponent,
    PreviewComponent,
    SheetPreviewerComponent,
    SearchActionsComponent,
    SearchWithAutocompleteComponent,
    ButtonComponent,
    RowGridComponent,
    ShortcutDirective,
    FilterIcon,
    FrownIcon,
    XMarkIcon,
    TranslocoPipe
  ],
  templateUrl: "./search-all.html",
  styles: [
    `
      :host {
        /* to avoid z-index collisions */
        isolation: isolate;
        --search-content-height: calc(100dvh - 3.5rem);
      }
      app-overview-people:not(.hidden) + app-overview-slides {
        margin-top: 1rem;
      }

      feedback {
        transition:
          bottom 300ms ease-in-out,
          transform 300ms ease-in-out;
      }

      /* Main column width. Animating the old class swap was impossible: it went from
         "mx-auto max-w-5xl" to "grow w-[30%]", and max-width none/auto is not interpolable. A
         single max-width, always a length or a percentage, is — so the column slides instead of
         snapping. Only the >=64rem breakpoints matter here: below 1024px the template takes the
         isMobile() branch. */
      .main-column {
        --main-column-max-width: 56rem;

        max-width: var(--main-column-max-width);
        transition: max-width 300ms ease-out;
      }

      @media (min-width: 80rem) {
        .main-column {
          --main-column-max-width: 64rem;
        }
      }

      /* two classes, so it outranks the breakpoint rule above whatever the source order */
      .main-column.with-preview {
        --main-column-max-width: 50%;
      }

      @media (prefers-reduced-motion: reduce) {
        .main-column {
          transition-duration: 1ms;
        }
      }

      /* Preview enter/leave, driven by Angular's animate.enter / animate.leave: the leave
         animation is awaited before the element is removed from the DOM, which a bare @if
         could not do. The emulated encapsulation namespaces both the @keyframes and the
         animation-name that references them, so these names stay component-local. */
      @keyframes search-preview-in {
        from {
          opacity: 0;
          transform: translateX(1.5rem);
        }
        to {
          opacity: 1;
          transform: none;
        }
      }

      @keyframes search-preview-out {
        from {
          opacity: 1;
          transform: none;
        }
        to {
          opacity: 0;
          transform: translateX(1.5rem);
        }
      }

      .preview-enter {
        animation: search-preview-in 250ms ease-out;
      }

      .preview-leave {
        animation: search-preview-out 200ms ease-in forwards;
      }

      @media (prefers-reduced-motion: reduce) {
        .preview-enter,
        .preview-leave {
          animation-duration: 1ms;
        }
      }
    `
  ],
  host: {
    "(keydown.enter)": "handleKeydownEnter($event)",
    "(window:resize)": "onResize($event)"
  }
})
export class SearchAllComponent {
  cn = cn;

  private injector = inject(Injector);
  private readonly destroyRef = inject(DestroyRef);

  // all injected services and stores
  protected readonly queryService = inject(QueryService);
  private readonly shortcuts = inject(KeyboardShortcutsService);
  protected readonly selectionService = inject(SelectionService);
  protected readonly breakpointService = inject(BreakpointObserverService);

  protected readonly appStore = inject(AppStore);
  protected readonly appFeatures = this.appStore.general()?.features;
  protected readonly aggregationsStore = inject(AggregationsStore);
  protected readonly queryParamsStore = inject(QueryParamsStore);
  protected readonly principalStore = inject(PrincipalStore);
  protected readonly userSettingsStore = inject(UserSettingsStore);
  protected readonly selectionStore = inject(SelectionStore);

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
  currentInnerWidth = signal(window.innerWidth);
  // breakpoin mobile set in the service is 768, but we want to use the sheet previewer for tablets as well, so we set the breakpoint to 1024
  isMobile = computed(() => this.breakpointService.isMobile() || this.currentInnerWidth() < MOBILE_BREAKPOINT);

  protected readonly result = signal<Result | undefined>(undefined);
  protected readonly queryText = signal<string>("");
  protected readonly currentKeys = signal<QueryParams | undefined>(undefined);

  // the Assistant is expanded and visible by default
  protected readonly assistantCollapsed = signal<boolean>(false);
  protected readonly showAssistant = signal<boolean>(false);

  // the aggregations are used to display the filters in the UI
  // and are updated when the query is successful
  protected aggregations: Aggregation[];

  // the query must be retriggered when the user override is active
  userOverrideActive = computed(() => {
    const state = getState(this.principalStore);
    return state.userOverrideActive;
  });

  // Keys of the last search recorded as a recent search, so we only record on a
  // genuine new search — not when the query re-fires (e.g. user override toggle). ES-32053.
  private lastRecordedKeys: string | undefined;

  // Whether the feedback button is to hide
  hideFeedback = signal(false);

  // all rows from all pages to display in the UI, computed from the query result
  allRows = computed(() => this.query.data()?.pages?.flatMap(page => page.records) ?? []);

  // tanstack query (infinite) to fetch the search results
  query = injectInfiniteQuery<Result>(() => ({
    queryKey: [`search-${this.t()}`, this.currentKeys(), this.userOverrideActive()],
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
   * Signal indicating whether streaming is currently active.
   *
   * @type {Signal<boolean>}
   * - `true`: Streaming is active.
   * - `false`: Streaming is inactive.
   */
  isStreaming = signal<boolean>(false);

  /**
   * Signal to control the visibility of the assistant.
   *
   * When set to `true`, the assistant is hidden. When set to `false`, the assistant is visible.
   */
  hideAssistant = signal(true);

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

  /**
   * Assistant related properties
   */
  readonly instanceId = computed(() => {
    const { usePrefixName = false } = this.appFeatures?.assistant || {};
    if (usePrefixName) {
      const { name } = getState(this.appStore) as CCApp;
      return `${name}-search-results-assistant`;
    }
    return `search-results-assistant`;
  });
  // allowAI is true if we are not in a basket search and the assistant is allowed for the current instance id
  // if the current search is a basket search, we don't want to show the assistant even if it's allowed, because the assistant is not designed to handle basket searches and it could lead to a bad user experience
  // and search with empty text should not show assistant as well, as it would not provide any value and could lead to a bad user experience
  readonly allowAI = computed(() => !this.b() && this.appStore.isAssistantAllowed(this.instanceId()) && (this.currentKeys()?.text?.length || 0) > 0);
  readonly enabledUserInput = computed(() => this.appStore.assistants()[this.instanceId()]?.modeSettings?.enabledUserInput === true);
  // assistantQuery: Query = { name: 'assistant' };

  readonly hasPreview = computed(() => this.selectionStore.id?.() !== undefined);

  /**
   * Left filters drawer (mirrors the agent page saved-chats drawer): a floating, non-modal panel
   * that slides in from the left. Collapsed by default; auto-closes when the pointer leaves it.
   */
  readonly filtersCollapsed = signal(true);

  /**
   * Whether any authorized filter is configured to appear in the left drawer
   * (`position: 'left' | 'both'`). Gates both the toggle button and the drawer.
   */
  protected readonly hasAsideFilters = computed(() => {
    const asideFilters = this.appStore.filters().filter(f => f.position === "left" || f.position === "both");
    return this.appStore.getAuthorized(asideFilters).length > 0;
  });

  /**
   * Mirror of `filters-bar`'s own render condition (`hasFilters || basket || aggregations`).
   *
   * Duplicated and admittedly fragile, but a skip link pointing at a bar that renders nothing is a
   * trap, and the library exposes no way to ask. TODO lib: expose a `hasContent` output on
   * `filters-bar` and read that instead.
   */
  private readonly hasFilterBarContent = computed(() => {
    const { filters, basket } = getState(this.queryParamsStore);
    return !!basket || (Array.isArray(filters) && filters.length > 0) || this.aggregationsStore.aggregations().length > 0;
  });

  /**
   * Whether the filters zone renders anything at all — gates both the zone and its skip link.
   *
   * `hasFilterBarContent()` only counts below 1024px if there is a filter bar to show it in, and the
   * mobile branch renders none: its zone holds the drawer toggle alone. Without the `isMobile()`
   * test, a query with aggregations announced a "Filters" region of zero width and height, with
   * nothing to tab to and no focus ring to see — exactly the empty region this was meant to avoid.
   */
  protected readonly hasFiltersZone = computed(() => this.hasAsideFilters() || (!this.isMobile() && this.hasFilterBarContent()));

  /**
   * The five zones of the page, in DOM order, each with the shortcut that jumps to it.
   *
   * The numbers are FIXED: an absent zone leaves a hole rather than renumbering. Renumbering would
   * make Alt+5 mean "filters" on one query and "results" on the next, and muscle memory is the only
   * thing a shortcut buys.
   *
   * `available` gates the skip link AND the zone itself, so a link can never point at a zone that is
   * not there. A single source of truth per zone, not two conditions to keep in step.
   *
   * Only the search field carries a combination of its own. The zones are cycled with F6 instead of
   * each owning a digit: `Alt+<digit>` is reserved for the application's global navigation, where a
   * shortcut means the same thing on every page. F6 is the convention for "next region" (Windows,
   * the ARIA practices, Office on the web, VS Code), it is contextual by nature, and it needs no
   * numbering to stay stable from one page to the next.
   *
   * `target` is a selector, relative to the container, for the element the focus should land on
   * instead of the container itself. Two zones have one, and it is a deliberate split rather than an
   * inconsistency: where a zone has one obvious destination, stopping on the container first would
   * cost the user a Tab for nothing — the search field is there to be typed in, and the results list
   * is there to be walked. Where a zone is a group of equivalent controls (categories, filters,
   * options), the container is the honest target: it is announced with the zone's name, and Tab then
   * picks a control.
   */
  protected readonly zones = [
    { id: "search-zone-query", key: "query", combo: SEARCH_ZONE_COMBOS, labelKey: "searchZones.query", available: () => true, target: SEARCH_FIELD_SELECTORS },
    { id: "search-zone-categories", key: "categories", combo: "", labelKey: "searchZones.categories", available: () => this.isTabSearchActive() },
    { id: "search-zone-filters", key: "filters", combo: "", labelKey: "searchZones.filters", available: () => this.hasFiltersZone() },
    { id: "search-zone-options", key: "options", combo: "", labelKey: "searchZones.options", available: () => this.hasRowCount() },
    { id: "search-zone-results", key: "results", combo: "", labelKey: "searchZones.results", available: () => true, target: RESULT_ROW_SELECTORS }
  ] as const;

  /** Zones actually on the page, for the skip-link bar. */
  protected readonly availableZones = computed(() => this.zones.filter(zone => zone.available()));

  /**
   * Moves the focus into a zone: onto its declared target when it has one, onto the container itself
   * otherwise.
   *
   * The container is always the fallback, and that matters for the results zone: with no result there
   * is no row to land on, and the region still wraps the "no results" message and the error — so the
   * shortcut keeps working instead of doing nothing at all.
   *
   * `focusWhenReady` rather than a bare `focus()`: it retries every frame, which covers a target that
   * change detection has not revealed yet. No `scrollIntoView` — the browser's own minimal scroll is
   * enough, and a `scrollIntoView` walks up to the application inset, which is `overflow-clip`
   * precisely to guard against that (ES-31592).
   */
  protected focusZone(id: string, event?: Event): void {
    event?.preventDefault();

    const zone = this.zones.find(candidate => candidate.id === id);
    const targets: readonly string[] = zone && "target" in zone ? zone.target : [];

    focusWhenReady(
      () => {
        const container = document.getElementById(id);
        if (!container) return null;
        // Ordered on purpose: a single querySelector with a comma takes the first match in DOCUMENT
        // order, not in list order, which would defeat the point of listing a preference.
        for (const selector of targets) {
          const target = container.querySelector<HTMLElement>(selector);
          if (target) return target;
        }
        return container;
      },
      `#${id}`,
      { destroyRef: this.destroyRef }
    );
  }

  /**
   * Moves the focus to the next or previous zone of the page.
   *
   * F6 is the convention for "next region" — Windows, the ARIA authoring practices, Office on the web,
   * VS Code — and it is contextual by nature: no digit to reserve, no meaning that drifts from one page
   * to the next, nothing to learn. That is why the zones cycle instead of each owning an `Alt+<digit>`,
   * a family that belongs to the application's global navigation.
   *
   * It wraps, as a cycle should. Coming from outside any zone, F6 enters by the first and Shift+F6 by
   * the last.
   */
  protected cycleZone(direction: 1 | -1): void {
    const zones = this.availableZones();
    if (zones.length === 0) return;

    const currentId = (document.activeElement as HTMLElement | null)?.closest<HTMLElement>("[data-search-zone]")?.id;
    const current = zones.findIndex(zone => zone.id === currentId);

    const next = current === -1 ? (direction === 1 ? 0 : zones.length - 1) : (current + direction + zones.length) % zones.length;
    this.focusZone(zones[next].id);
  }

  conditionalMessageHandler: Map<string, MessageHandler<{ result: string }>> = new Map();

  constructor(destroyRef: DestroyRef) {
    // F6 / Shift+F6 cycle the zones of this page. Registered rather than declared on an element:
    // there is no control behind them, they act on whichever zone currently holds the focus.
    //
    // They unregister with the component, so they only exist while this page is displayed — which is
    // the whole point of a contextual shortcut, as opposed to the global `Alt+<digit>` family.
    this.shortcuts.register({ combo: "F6", labelKey: "searchZones.nextZone", categoryKey: "searchZones.title", run: () => this.cycleZone(1) }, { destroyRef });
    this.shortcuts.register(
      { combo: "Shift+F6", labelKey: "searchZones.previousZone", categoryKey: "searchZones.title", run: () => this.cycleZone(-1) },
      { destroyRef }
    );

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

    // Reset the feedback visibility on any store change
    effect(() => {
      getState(this.queryParamsStore);
      this.hideFeedback.set(false);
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

    // Make Result object available to children and update aggregations store
    effect(() => {
      debug("effect - 4. make Result object available to children and update aggregations store");
      this.query.isSuccess();
      const result = this.query.data()?.pages[0];

      if (!result) return;

      this.result.set(result);

      // Update the aggregations store with the new aggregations
      this.aggregationsStore.update(result.aggregations);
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
      debug("effect - 7. update assistant query from current keys");
      const { page, tab, basket, spellingCorrectionMode, text } = this.currentKeys() || {};
      const q = this.queryParamsStore.getQuery();
      const query = { ...q, page, tab, basket, spellingCorrectionMode, text } as Query;

      // this.assistantQuery = { ...this.assistantQuery, ...query };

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

    this.conditionalMessageHandler.set("SkillsTester", {
      handler: message => this.handleConditionalDisplayMessage(message),
      isGlobalHandler: false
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
    this.selectionService.setCurrentArticle(article);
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

  onDrawerOpenedChange(opened: boolean): void {
    // Your function logic here
    debug(`Drawer opened state changed to: ${opened}`);
  }

  toggleFilters(): void {
    // Remember what opened the drawer, so closing it can hand the focus back instead of dropping it
    // on the body. Only meaningful when opening, and only when the opener is a real control.
    if (this.filtersCollapsed()) {
      const active = document.activeElement as HTMLElement | null;
      this.filtersOpener = active && active !== document.body ? active : null;
    }
    this.filtersCollapsed.set(!this.filtersCollapsed());
  }

  /** What had the focus when the filters drawer was opened, to give it back on close. */
  private filtersOpener: HTMLElement | null = null;

  /**
   * Closes the floating left filters drawer.
   *
   * `panel` is passed by the pointer path only: leaving the drawer with the mouse must NOT close it
   * while the keyboard is inside it — otherwise a stray pointer movement makes the panel vanish from
   * under someone who is tabbing through the facets, and takes their focus with it.
   */
  protected closeFilters(panel?: HTMLElement): void {
    if (panel?.contains(document.activeElement)) return;
    this.filtersCollapsed.set(true);
    this.restoreFiltersFocus();
  }

  /**
   * Keyboard counterpart of `mouseleave`: the focus genuinely leaving the drawer closes it.
   *
   * `relatedTarget` is where the focus is going, and the containment test is what makes this work —
   * a plain `focusout` fires on every move between two controls inside the panel.
   */
  protected onDrawerFocusOut(event: FocusEvent, panel: HTMLElement): void {
    if (panel.contains(event.relatedTarget as Node | null)) return;
    this.filtersCollapsed.set(true);
  }

  /** Hands the focus back to whatever opened the drawer, if it is still in the document. */
  private restoreFiltersFocus(): void {
    const opener = this.filtersOpener;
    this.filtersOpener = null;
    if (opener?.isConnected) opener.focus({ preventScroll: true });
  }

  getArticleType(docType?: string): Type<unknown> {
    return getComponentsForDocumentType(docType).articleComponent;
  }

  handleConditionalDisplayMessage(message: { result: string }) {
    const { result } = message;
    if (result.toLocaleLowerCase().includes("show overview")) {
      this.hideAssistant.set(false);
    } else {
      this.hideAssistant.set(true);
    }
  }

  onFeedbackClose() {
    this.hideFeedback.set(true);
  }

  onResize(event: Event) {
    this.currentInnerWidth.set((event.target as Window).innerWidth);
  }
}
