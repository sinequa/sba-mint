import { NgComponentOutlet, NgTemplateOutlet } from "@angular/common";
import { Component, computed, DestroyRef, effect, Injector, inject, input, signal, Type, untracked } from "@angular/core";
import { SearchOverviewComponent } from "@components/assistant-overview";
import { CardSkeleton } from "@components/cards/record/skeleton";
import { PreviewComponent } from "@components/preview/preview";
import { SheetPreviewerComponent } from "@components/preview/sheet-previewer";
import { SearchWithAutocompleteComponent } from "@components/search/search-with-autocomplete";
import { fetchServerPage } from "@config/fetch-server-page";
import { Grid, GridCell, GridRow } from "@angular/aria/grid";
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
  InfinityScrollDirective,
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
import { ButtonComponent, cn } from "@sinequa/galactik";
import { BreakpointObserverService, FilterIcon, FrownIcon, XMarkIcon } from "@sinequa/ui";
import { injectInfiniteQuery } from "@tanstack/angular-query-experimental";
import { injectUrlQueryParamsSync } from "../../../composables/url-query-params-sync";
import { SearchActionsComponent } from "./search-actions";

const MOBILE_BREAKPOINT = 1024; // px
type Result = R & { nextPage?: number; previousPage?: number };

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
    Grid,
    GridRow,
    GridCell,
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

  // all injected services and stores
  protected readonly queryService = inject(QueryService);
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

  conditionalMessageHandler: Map<string, MessageHandler<{ result: string }>> = new Map();

  constructor(destroyRef: DestroyRef) {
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

  /** How close to the end of the grid the focus must get before the next page is fetched. */
  private static readonly ROWS_BEFORE_FETCHING_MORE = 2;

  /**
   * Fetches the next page when the keyboard reaches the end of the results.
   *
   * Infinite scrolling watches a sentinel placed after the list, and moving the focus scrolls by
   * the strict minimum needed to reveal the focused cell — the sentinel therefore never enters the
   * viewport, and arrow keys hit a wall on the last result where a mouse wheel would have loaded
   * more. `nextPage()` is a no-op once there is nothing left to fetch.
   */
  protected loadMoreWhenFocusReachesTheEnd(event: FocusEvent): void {
    const row = (event.target as HTMLElement | null)?.closest("[role='row']");
    const rows = row?.parentElement?.children;
    if (!row || !rows) return;

    if ([...rows].indexOf(row) >= rows.length - SearchAllComponent.ROWS_BEFORE_FETCHING_MORE) this.nextPage();
  }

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
    this.filtersCollapsed.set(!this.filtersCollapsed());
  }

  /** Auto-close the floating left filters drawer when the pointer leaves it (better desktop UX). */
  protected closeFilters(): void {
    this.filtersCollapsed.set(true);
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
