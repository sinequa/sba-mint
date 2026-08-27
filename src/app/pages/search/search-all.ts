import { NgComponentOutlet, NgTemplateOutlet } from "@angular/common";
import { Component, computed, DestroyRef, effect, Injector, inject, input, signal, TemplateRef, Type, untracked, viewChild } from "@angular/core";
import { SearchOverviewComponent } from "@components/assistant-overview";
import { CardSkeleton } from "@components/cards/record/skeleton";
import { PreviewComponent } from "@components/preview/preview";
import { SheetPreviewerComponent } from "@components/preview/sheet-previewer";
import { SearchWithAutocompleteComponent } from "@components/search/search-with-autocomplete";
import { canRunQuery, fetchServerPage, notifyEmptySearchNotAllowed } from "@config/fetch-server-page";
import { RowGridComponent } from "@components/row-grid/row-grid";
import { TranslocoPipe, TranslocoService } from "@jsverse/transloco";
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
  KeyboardShortcutsService,
  NavbarTabsComponent,
  NoResultComponent,
  PrincipalStore,
  QueryParamsStore,
  QueryService,
  SearchFeedbackComponent,
  SelectionService,
  SelectionStore,
  UserSettingsStore
} from "@sinequa/atomic-angular";
import { BreakpointObserverService, ButtonComponent, cn } from "@sinequa/galactik";
import { FilterIcon, FrownIcon, XMarkIcon } from "@sinequa/ui";
import { injectInfiniteQuery } from "@tanstack/angular-query-experimental";
import { HeaderExtrasService } from "@services/header-extras.service";
import { EXTRACT_SHORTCUT_LABEL_KEY, RECORD_CARD_SELECTOR, TOGGLE_EXTRACT_EVENT } from "@components/cards/record/record-card";
import { injectPageZones } from "../../../composables/page-zones";
import { injectTabletBreakpoint } from "../../../composables/inject-tablet-breakpoint";
import { injectUrlQueryParamsSync } from "../../../composables/url-query-params-sync";
import { PageZoneSkipLinksComponent } from "@components/page-zone-skip-links";
import { SearchActionsComponent } from "./search-actions";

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
    PageZoneSkipLinksComponent,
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
  // search-with-autocomplete into (via HeaderExtrasService) is itself md:hidden.
  protected readonly breakpointService = inject(BreakpointObserverService);
  private readonly headerExtras = inject(HeaderExtrasService);

  protected readonly appStore = inject(AppStore);
  protected readonly appFeatures = this.appStore.general()?.features;
  protected readonly aggregationsStore = inject(AggregationsStore);
  protected readonly queryParamsStore = inject(QueryParamsStore);
  protected readonly principalStore = inject(PrincipalStore);
  protected readonly userSettingsStore = inject(UserSettingsStore);
  protected readonly selectionStore = inject(SelectionStore);
  private readonly transloco = inject(TranslocoService);
  private readonly shortcuts = inject(KeyboardShortcutsService);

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
  // breakpoint mobile set in the service is 768, but we want to use the sheet previewer for tablets as well
  isMobile = injectTabletBreakpoint().isTabletOrMobile;

  // Projected into the global fixed mobile header (<768px) via HeaderExtrasService — experimental,
  // rendered inline instead on the ipad range (768-1023px), where that header is itself hidden.
  private readonly headerSearchTemplate = viewChild<TemplateRef<unknown>>("headerSearch");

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

  // Whether the "empty searches are not allowed" message has already been shown for the search
  // currently blocked, so the same arrival on the page cannot stack a dozen identical toasts.
  private emptySearchNotified = false;

  // Keys of the last search recorded as a recent search, so we only record on a
  // genuine new search — not when the query re-fires (e.g. user override toggle). ES-32053.
  private lastRecordedKeys: string | undefined;

  // Whether the feedback button is to hide
  hideFeedback = signal(false);

  // all rows from all pages to display in the UI, computed from the query result
  allRows = computed(() => this.query.data()?.pages?.flatMap(page => page.records) ?? []);

  /**
   * Whether the current parameters describe a search the server will actually run.
   *
   * The single gate of the whole page: when it is false NOTHING below the search field is rendered —
   * no categories, no filters, no options, no AI overview, no result list — because there is no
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
   *
   * `canSearch()` comes first because the other two are configuration-driven: `hasAsideFilters()` is
   * true as soon as one filter is declared `position: left`, whether or not a search ever ran, and it
   * would leave the drawer toggle alone on an otherwise empty page.
   */
  protected readonly hasFiltersZone = computed(() => this.canSearch() && (this.hasAsideFilters() || (!this.isMobile() && this.hasFilterBarContent())));

  /**
   * Whether the result-categories zone renders anything — gates the zone, its skip link and the tab
   * list itself, so the three can never disagree. Same shape as `hasFiltersZone` above: the tab
   * search is a property of the app configuration, not of the search that just ran.
   */
  protected readonly hasCategoriesZone = computed(() => this.canSearch() && this.isTabSearchActive());

  /**
   * The AI overview block, asked for its own visibility.
   *
   * Deliberately the opposite of `hasFilterBarContent` above, which mirrors a library component's
   * render condition and says so ("admittedly fragile", with a TODO to have the library expose it):
   * this component is ours, so the condition exists once, where it belongs. Only one of the two
   * responsive branches is ever instantiated, so the query resolves to a single instance.
   */
  private readonly overview = viewChild(SearchOverviewComponent);

  /**
   * The six zones of the page, in DOM order.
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
    // No `target`: the overview is there to be READ, so the container — named by its own heading — is
    // the honest destination. Its container lives in the component, like the options zone's.
    { id: "search-zone-overview", labelKey: "searchZones.overview", available: () => this.overview()?.visible() ?? false },
    // `canSearch()`, not `true`: the zone takes in the skeleton, the error and the "no results"
    // message, so it exists for any search that ran — but a search that never ran renders none of
    // them, and a skip link to an absent region is a dead end.
    { id: "search-zone-results", labelKey: "searchZones.results", available: () => this.canSearch(), target: RESULT_ROW_SELECTORS }
  ]);

  conditionalMessageHandler: Map<string, MessageHandler<{ result: string }>> = new Map();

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

    // Project search-with-autocomplete into the global fixed mobile header (<768px) — see
    // assistant.layout.ts for the same pattern. /search isn't route-reuse-cached, so
    // destroyRef.onDestroy alone is enough cleanup (no detach-without-destroy case to handle).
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
}
