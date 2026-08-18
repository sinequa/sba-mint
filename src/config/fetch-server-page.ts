import { Injector, inject, runInInjectionContext } from "@angular/core";
import { TranslocoService } from "@jsverse/transloco";
import { Article, Query, QueryParams, Result } from "@sinequa/atomic";
import { AppStore, QueryService, SelectionService } from "@sinequa/atomic-angular";
import { toast } from "ngx-sonner";
import { lastValueFrom, map, take } from "rxjs";

/**
 * Whether the backend will actually run this query, or refuse it as an empty search.
 *
 * Same rule as `QueryService.search()` in atomic-angular, and deliberately not a stricter one: a
 * basket or an applied filter carries a scope of its own, so a text-less query is legitimate there,
 * and only a query with nothing at all needs "Allow empty search" on the query web service. Being
 * stricter here is what made `/search?b=<basket>` and a filter-only search resolve to "no results" on
 * an app whose query refuses empty searches.
 *
 * Exported because two places must give the SAME answer and must not drift: this module, which must
 * not fire a request the server is going to refuse with a 500, and the search page, which must render
 * nothing at all — no filter bar, no result list, no AI overview — for a search that never ran.
 */
export function canRunQuery({
  allowEmptySearch,
  text,
  basket,
  filters
}: {
  allowEmptySearch: boolean;
  text?: string;
  basket?: string;
  filters?: unknown;
}): boolean {
  if (text?.trim()) return true;
  // `filters` is a single legacy filter or an array of them, depending on where it comes from
  const hasFilters = Array.isArray(filters) ? filters.length > 0 : !!filters;
  return !!basket || hasFilters || allowEmptySearch;
}

/**
 * Tells the user why no search was run — the only feedback there is, since the page then shows
 * nothing at all.
 *
 * `selectTranslate` et non `translate` : ce code s'exécute pendant la récupération de la route, donc
 * avant que le composant de recherche — qui fournit le scope « search-input » — n'existe. `translate`
 * est synchrone et rendait la clé elle-même, si bien que l'utilisateur lisait
 * « searchInput.allowEmptySearch » dans le toast. `selectTranslate` charge le scope puis émet.
 */
export function notifyEmptySearchNotAllowed(translocoService: TranslocoService): void {
  void lastValueFrom(translocoService.selectTranslate("allowEmptySearch", {}, "search-input").pipe(take(1))).then(message => toast.info(message));
}

export function fetchServerPage(
  injector: Injector,
  offset: unknown = 1,
  {
    currentKeys,
    basket,
    id,
    q,
    tab,
    spellingCorrectionMode
  }: { currentKeys?: Partial<QueryParams>; basket?: string; id?: string; q: Query; tab?: string; spellingCorrectionMode?: string }
): Promise<Result> {
  // Neither of the two refusals below may RESOLVE, and that is the whole point of rejecting here:
  // `{} as Result` used to claim every field of the type — `aggregations` and `records` are not
  // optional in it — while carrying none, so TanStack Query reported a *successful* search. The page
  // then pushed that phantom result into the root `AggregationsStore` (`update(undefined)` on a signal
  // typed `Aggregation[]`) and every consumer reading `aggregations().length`, ours and the library's
  // filters bar alike, threw on the very next render — once per change-detection tick, for as long as
  // the page stayed open. "No data" and "data that happens to be empty" have to stay tellable apart.
  //
  // The search page no longer even asks in either case (see its `canSearch`), so both are the last
  // line of defence rather than the normal path — for a future caller, and for the first tick of a
  // page whose URL parameters have not been read yet.
  if (currentKeys === undefined) return Promise.reject(new Error("fetchServerPage: no query parameters yet"));

  return runInInjectionContext(injector, () => {
    const queryService = inject(QueryService);
    const selectionService = inject(SelectionService);
    const appStore = inject(AppStore);
    const translocoService = inject(TranslocoService);

    // If empty search is not allowed for this query, do not launch a query the server would refuse,
    // and inform the user, as the search component does
    const allowEmptySearch = appStore.allowEmptySearch(q?.name ?? "");
    // `||` and not `??`: an absent basket is the empty string as often as it is undefined
    if (!canRunQuery({ allowEmptySearch, text: q?.text, basket: basket || q?.basket, filters: q?.filters })) {
      notifyEmptySearchNotAllowed(translocoService);
      return Promise.reject(new Error("fetchServerPage: empty searches are not allowed for this query"));
    }

    const query = { ...q, page: offset, tab, basket, spellingCorrectionMode } as Query;

    return lastValueFrom(
      queryService.search(query).pipe(
        map(result => {
          // `QueryService.search()` emits even when the request failed, carrying the error as `$error`
          // rather than erroring the observable. TanStack Query signals a failure by *rejecting*, so
          // the two contracts are bridged here: resolving with the empty result made a broken backend
          // arrive as a page that loaded with no records, and the page then rendered "no results".
          if (result.$error) throw result.$error;

          result.records?.map((article: Article) => {
            return { ...article, value: article.title, type: "default" };
          });
          return result;
        }),
        map(result => {
          // If the id is set, open the drawer with the preview of the article
          if (id) {
            result.records?.forEach(article => {
              if (article.id === id) {
                selectionService.setCurrentArticle(article);
              }
            });
          }
          return result;
        })
      )
    );
  });
}
