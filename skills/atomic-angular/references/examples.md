# Recipes

Contents: Search page (facets, paging, results, preview, bookmark) - Login, logout, error - Workspace page - Bookmarks and saved searches - Dashboard with charts - Dialogs - Audit - Dynamic tab routes - Themed panels - Error handling.

## Search page: facets + results + paging + preview + bookmark

Rules (checked in the lib's code, details in `services.md`): the lib never runs the main search nor feeds `AggregationsStore`; facets, filters bar, sort, `gotoPage` only write `QueryParamsStore` (mirrored to the URL by `router.navigate` with `queryParamsHandling: "merge"`, keys `q f p s t b n`); `getQuery()` omits `page`. A real production app wires the page like below; the assembled page (route inputs, search loop, facets list and date, pager, infinite scroll, preview, bookmark) was built and driven in a real browser against a local fake server on 2026-10-28 (not against a real server). Under TypeScript 6 (strict by default) the signals of optional store fields are optional: write `store.text?.()` and `store.page?.()`. `QueryParamsStore.setFromUrl(router.url)` (called on `NavigationEnd` and once at start) can replace the inputs + `patch` effect on versions fixed after 2.6.0 (verified on a packed build of the unreleased tree: deep link, back/forward and facet clicks hydrate and search correctly; but it does not reset `p`, see below); inputs + `patch` below works on every version, hence the reference here (`services.md`).

Imports: `getState` comes from `@ngrx/signals` (`import { getState } from "@ngrx/signals"`): it is a direct `dependency` of `@sinequa/atomic-angular` (^22), so it is installed with it and importable, but atomic-angular does not re-export it; with a strict package manager (pnpm) add it yourself: `npm i @ngrx/signals@^22`. `resultPages` comes from `@sinequa/atomic`.

Prerequisites: `provideRouter(routes, withComponentInputBinding())`, and `resolve: { queryName: queryNameResolver }` on the search route (also read by `<bookmark-button>` through the deepest route's `data.queryName`).

```ts
@Component({
  selector: "search-page",
  imports: [FiltersBarComponent, AppliedFiltersComponent, SortSelectorComponent, DidYouMeanComponent,   // add AggregationComponent only if you place <Aggregation name column> yourself
            NoResultComponent, SelectArticleDirective, BookmarkButtonComponent, PreviewContentComponent],
  template: `
    <input type="search" aria-label="Search" [value]="store.text?.()" (change)="search($any($event.target).value)" />
    <filters-bar />                                    <!-- facets come from the app's `filters` custom JSON, see components.md -->
    <applied-filters />
    @if (queries.failure(); as error) {
      <p role="alert">Search failed: {{ error.message }}</p>
    } @else if (queries.result().rowCount === 0) {
      <NoResult />
    } @else if (queries.result().queryName) {      <!-- not before the first answer: result() starts as {}; on <= 2.6.0 <sort-selector> throws on it, and later it has nothing to list -->
      <p>{{ queries.result().rowCount }} results</p>
      <sort-selector [result]="queries.result()" (onSort)="store.patch({ sort: $event.name, page: undefined })" />
      <did-you-mean [result]="queries.result()" />
      @for (r of queries.result().records; track r.id) {
        <div selectArticle [article]="r" class="flex cursor-pointer gap-2"><span>{{ r.title }}</span><bookmark-button [article]="r" /></div>
      }
      <button type="button" [disabled]="!pages().previousPage" (click)="queries.gotoPage(pages().previousPage!)">Previous</button>
      <button type="button" [disabled]="!pages().nextPage" (click)="queries.gotoPage(pages().nextPage!)">Next</button>
    }
    <preview-content class="block h-96" />             <!-- no [article]: previews the one chosen with selectArticle -->
  `,
})
export class SearchPage {
  // 1. URL -> store: route inputs (withComponentInputBinding). The lib only writes q, f, p, s, t, b, n; `c` and `id` are app-owned.
  readonly q = input<string>(); readonly t = input<string>(); readonly b = input<string>(); readonly s = input<string>();
  readonly f = input<string>(); readonly n = input<string>(); readonly p = input<string>();

  protected readonly queries = inject(QueryService);
  protected readonly store = inject(QueryParamsStore);
  private readonly appStore = inject(AppStore);
  private readonly aggregations = inject(AggregationsStore);

  // 2. a structural key of the whole store state: one value per distinct query
  private readonly currentKeys = computed(() => JSON.stringify(getState(this.store)));
  protected readonly pages = computed(() => resultPages(this.queries.result()));

  constructor() {
    let lastKey: string | undefined;
    effect(() => {
      let filters: LegacyFilter[] = [];
      try { filters = JSON.parse(this.f() ?? "[]"); } catch { /* invalid JSON in the URL = no filter */ }
      // the lib never resets `page` when text/filters/sort/tab/basket change (verified): do it here, comparing the keys WITHOUT page
      const key = JSON.stringify([this.q(), this.t(), this.b(), this.s(), this.f(), this.n()]);
      const changed = lastKey !== undefined && key !== lastKey;
      lastKey = key;
      const page = changed ? undefined : Number(this.p()) || undefined;
      untracked(() => this.store.patch(
        { text: this.q() ?? "", tab: this.t() ?? "", basket: this.b() ?? "", sort: this.s() ?? "", name: this.n() ?? "", filters, page },
        undefined, { syncUrl: changed && !!this.p() },   // false = do not navigate back to the URL we are reading; true only to drop a stale `p`
      ));
    });

    // 3. search loop (RxJS variant; infinite scroll and TanStack variants below)
    toObservable(this.currentKeys).pipe(
      filter(() => this.enabled()),
      switchMap(() => this.queries.search({ ...this.store.getQuery(), page: this.store.page?.() || 1 })),   // page is explicit: getQuery() omits it
      tap(result => {
        // never update(undefined): filters-bar throws on every tick; a later page may come without aggregations (a server that omits them would blank the facets)
        if (result.aggregations || (result.page ?? 1) <= 1) this.aggregations.update(result.aggregations ?? []);
      }),
      takeUntilDestroyed(),
    ).subscribe();
    inject(DestroyRef).onDestroy(() => this.aggregations.clear());
  }

  // a computed, not a method: the template can use it too (`@else if (!enabled())`) and it must depend on the store
  protected readonly enabled = computed(() => {
    this.currentKeys();   // dependency: recompute whenever the store state changes
    const { text, basket, name } = this.store.getQuery();
    // an empty search makes the lib toast a warning and return `{ records: [] }` WITHOUT aggregations
    return !!(text?.trim() || basket || this.store.filters().length || this.appStore.allowEmptySearch(name ?? ""));
  });

  protected search(text: string) { this.store.patch({ text, page: undefined }); }   // navigates (q=...), the inputs then re-patch the same state
}
```

### With the galactik `<search-bar>` instead of the plain input

Keep the field in a `linkedSignal` of the route input (it stays in sync with the URL after back/forward and facet clicks yet stays editable), and mind the output (verified in a browser on galactik <= 2.3.0; fixed after galactik 2.3.0, confirm the exact version at release): pressing Enter in the field does NOT go through the component's `(search)` output, which only fires from the send button; `$event` is then the native DOM `search` event (a plain `Event`: `[object Event]` ends up in the URL). Workaround: also listen to Enter on the host and guard the type.

```ts
protected readonly draft = linkedSignal(() => this.q() ?? "");
protected search(text: unknown) {
  if (typeof text !== "string") return;          // the native `search` event of the inner input
  this.store.patch({ text, page: undefined });
}
```

```html
<search-bar [(value)]="draft" (search)="search($event)" (keydown.enter)="search(draft())"
  aria-label="Search" placeholder="Search" clearLabel="Clear" sendLabel="Search" />
```

Why it holds together (verified in the lib): `store.patch` and filter mutations navigate with merge, so the URL always reflects the store; route inputs feed the store from a reload, deep link or back/forward; `QueryParamsStore.basket` defaults to `""` (use `||`, not `??`); `LegacyFilter` uses `field` (the column name), never `column`; `gotoPage(n)` patches `page` and navigates; `selectArticle` (strategy `replace`) writes `id` with `Location.replaceState` (no router event, no search); `patch({ id: undefined })` does NOT remove `?id=` (the lib only writes `q f p s t b n`). `updateFilter`/`removeFilter` do not reset `page` (verified: they keep `state.page` and write it back to `p`; `buildQuery` reads `p` from the URL). The effect above resets it for every cause (facet, text, sort, tab, basket) by comparing the keys without `page` (observed: from `?p=3`, a facet click fires ONE search, page 1, and the URL drops `p`; no stale-page request. Without this reset, a page driven only by `setFromUrl` keeps the stale `p` after a facet click and searches that page again). Also observed: a deep link `?q=beta&p=3` fires one search with page 3; typing the same text again, a raw `history.pushState` (no router event) and `selectArticle` fire none.

### Infinite scroll without a dependency

`<div infinity-scroll (onScroll)="...">` (`InfinityScrollDirective`, selector `[infinity-scroll]`; before the fix the JSDoc wrongly said `infinityScroll`). Read from the source: output `onScroll: OutputEmitterRef<void>`, emitted each time the host ENTERS the viewport (an `IntersectionObserver`); input `scroll-options` (`IntersectionObserverInit`, default `{ root: null }`). Versions: on `@sinequa/atomic-angular` <= 2.6.0 `scroll-options` was ignored (the observer was built in a field initializer, before inputs were bound, so the default was always used). Fixed after 2.6.0 (confirm the exact version at release; verified by running both builds: a sentinel 1500 px below the fold with `[scroll-options]="{ rootMargin: '2000px' }"` fires at load on the packed unreleased tree, not on 2.6.0): the observer is created in `afterNextRender` with the bound options, read ONCE (changing them later has no effect), and nothing is constructed server-side. The observer reports transitions, not state: if the sentinel is still visible after you appended items, it does not fire again, so re-create the sentinel for every page (below).

`QueryService.search()` overwrites `result()` (and `failure()`) with the response of the page just fetched, so `result().records` is only the LAST page: accumulate in your own signal. (`bulkSearch` leaves `result()` untouched but posts to `api/v1/multi` and completes silently on error: not a drop-in.) Reuse the page above with these changes:

Use the page you REQUESTED, not `result.page`: capture it in the `switchMap` and carry it with `map`. Verified in a browser with the code below against a mock that answers page 1 to every request (the list is appended, and a second "load more" does not hang); reading `result.page > 1` would replace the list instead (follows from the code: the answer says page 1). Also guard `loadMore()` against `next === store.page()` (the store key does not change, so no search runs and `loading` would stay `true` forever: the button would hang).

```ts
protected readonly records = signal<Article[]>([]);
protected readonly loading = signal(false);
// imports: map, of from rxjs. Loop: the search step becomes
switchMap(() => {
  if (!this.enabled()) { this.records.set([]); this.aggregations.clear(); return of(undefined); }   // no request for an empty search
  this.loading.set(true);
  const page = this.store.page?.() || 1;                                    // the page REQUESTED
  return this.queries.search({ ...this.store.getQuery(), page }).pipe(map(result => ({ result, page })));
}),
// then: replace the aggregations/records on page 1, append afterwards
tap(answer => {
  if (!answer) return;
  const { result, page } = answer;
  if (!result.$error) this.records.update(prev => (page > 1 ? [...prev, ...(result.records ?? [])] : (result.records ?? [])));
  if (!result.$error && page <= 1) this.aggregations.update(result.aggregations ?? []);   // verified live: the demo backend repeats the aggregations on every page, so this guard is defensive (a server that omits them on page 2+ would otherwise blank the facets: verified with a fake one)
  this.loading.set(false);
}),
// next page: drive the store, not the URL (a reload then starts again at page 1)
protected loadMore() {
  const next = this.pages().nextPage;          // resultPages(result()): `nextPage` is undefined on the last page
  if (!next || next === this.store.page?.() || this.loading()) return;   // same page = no store change = no search
  this.loading.set(true);
  this.store.patch({ page: next }, undefined, { syncUrl: false });   // changes currentKeys, the loop searches page `next`
}
```

```html
@for (r of records(); track $index) { <div selectArticle [article]="r">{{ r.title }}</div> }   <!-- $index: a server may return duplicated ids -->
@for (next of [pages().nextPage]; track next) {
  @if (next) { <div infinity-scroll (onScroll)="loadMore()" class="h-px"></div> }   <!-- new element per page: the observer fires again -->
}
<p>{{ records().length }} / {{ queries.result().rowCount }}</p>
```

In infinite mode make the effect above always patch `page: undefined` (ignore `p`) but keep `{ syncUrl: changed && !!this.p() }`: scrolled pages live in the store only, and any input change (facet, text, sort) restarts at page 1. Verified: with `syncUrl: false` a facet click after scrolling leaves a stale `&p=5` in the URL (ignored, but misleading); with the expression above `p` is dropped and exactly one search (page 1) fires. Also verified (viewport smaller than the list): scrolling the sentinel into view appends pages 2, 3, ... until `nextPage` is undefined (one search per page), `records` accumulates, the facets stay. The same loop ran live (read-only): in a 300 px viewport every new sentinel re-entered the view and 49 pages (20 rows each, 10 aggregations each) were fetched in a few seconds, so keep the list taller than the viewport or add a request budget; from `?p=3` a facet click fired exactly one query (page 1, one filter) and dropped `p`.

Paging variants (`Result`, `resultPages` and `nextPage`: `services.md`):
- Prev/next, or infinite scroll: use `nextPage` / `previousPage`; do not derive the last page from `rowCount`. Infinite scroll with TanStack Query is a variant (`@tanstack/angular-query-experimental` is not a dependency of the lib; pattern observed in a real app, NOT verified here): `injectInfiniteQuery` with `queryKey: [tab, currentKeys, userOverrideActive]`, `initialPageParam: p()`, `queryFn: ({ pageParam }) => firstValueFrom(queries.search({ ...store.getQuery(), page: pageParam }))` that throws when `result.$error`, `getNextPageParam: last => last.nextPage`, `enabled` = the `enabled()` rule above, and `rowCount` for the counter. `QueryService` itself never throws: check `$error`.
- Numbered pager only (variant): total pages = `Math.ceil(rowCount / pageSize)`; ok for a page selector, not for infinite scroll.
- Verified searches per interaction (fake server log): initial load 1; Next 1; facet value 1; date range (select then Apply) 1; new text 1; same text again 0.

## Login, logout, error

Only routes are needed (`setup.md` section 4): `/login` and `/logout` -> `AuthPageComponent`, `/error` -> `ErrorComponent`. Do not build your own form unless you need to embed it: then use `<signIn>` (`SignInComponent`) outside any other `<form>`.

## Workspace page

```ts
@Component({
  imports: [WorkspacesShell],
  template: `<workspaces-shell class="h-[40rem]" uploadEndpoint="/tus" [workspaceId]="id() ?? null" (workspaceIdChange)="open($event)" />`,
})
export class WorkspacesPage {
  readonly id = input<string>();            // route :id with withComponentInputBinding()
  private readonly router = inject(Router);
  open(id: string | null) { void this.router.navigate(id ? ["/workspaces", id] : ["/workspaces"]); }
}
```

Prerequisites and parts: `dataviz-workspaces.md`.

## Bookmarks and saved searches

```ts
// a result row
imports: [BookmarkButtonComponent], template: `<bookmark-button [article]="article()" />`
// toolbar: saves/un-saves the current search text
imports: [SavedSearchPopover], template: `<saved-search-popover [queryText]="text()" (onSavedSearch)="onUnsaved($event)" />`
// lists
template: `<bookmarks /> <saved-searches /> <recent-searches /> <collections />`
// multi-select: rows call selection.addArticleToMultiSelection(article); toolbar reacts
imports: [MultiSelectionToolbarComponent], template: `<multi-selection-toolbar />`
```

State lives in `UserSettingsStore` (persisted to the server through the user-settings API).

## Dashboard with charts

```ts
import { AggregationChartComponent } from "@sinequa/atomic-angular/charts";   // needs chart.js
@Component({
  imports: [AggregationChartComponent, TagCloudComponent],
  template: `
    <div class="h-64"><AggregationChart [aggregation]="formats()" label="Documents" (itemSelected)="filterOn($event)" /></div>
    <TagCloud [aggregations]="[people()]" (tagSelected)="filterOnTag($event)" />`,
})
export class Dashboard {
  private readonly aggs = inject(AggregationsStore);   // or QueryService.result().aggregations
  // pick the aggregation by name from the result; turn outputs into QueryParamsStore.addFilter(...) yourself
}
```

## Dialogs (callables)

```ts
await Settings.call({ panel: "account" }, { injector: inject(Injector) });   // needs provideCallable()
const event = await AlertForm.call(undefined, { injector });                 // "dialog-confirm" | "dialog-cancel"
```

## Audit

```ts
inject(AuditService).notify({ type: "Search_Export_Results" });
inject(AuditService).notifyDocument("Click_ResultLink", article, result);   // the type the preview service itself uses
```

## Dynamic tab routes

```ts
{ provide: ROUTE_COMPONENTS, useValue: [
  { path: "search", component: SearchLayout, isRoot: true },
  { path: "all", component: AllResults },
] }
// and bootstrapApp({ createRoutes: true }); only built when the default query has tabSearch active with tabs
```

Child routes of `search` carry `data: { display, wsQueryTab, icon, queryName }`; `<navbar-tabs>` renders them.

## Themed panels (optional `ThemeStore`, not needed for a standard galactik app)

```ts
@Component({ imports: [ThemeProviderDirective], template: `<div themeProvider="sidebar">...</div><div themeProvider="main">...</div>` })
export class Themed {
  constructor() { const t = inject(ThemeStore); t.loadDefaultTheme("sidebar"); t.loadDefaultTheme("main", true); }
}
```

This only sets `--theme-*` variables (consumed by the workspace custom elements' CSS), not galactik tokens or the `dark` class. Details: `notifications-theming.md`.

## Error handling

Check `queryService.failure()` before `rowCount`; the toast from `provideAtomicNotifications()` does not replace an error state in the component. A bootstrap failure lands on `/error?message=...` (`ErrorComponent`); `bootstrapApp()` resolves `false` rather than rejecting. Public-doc pointer: the package README (`node_modules/@sinequa/atomic-angular/README.md`) and the types shipped with the package.
