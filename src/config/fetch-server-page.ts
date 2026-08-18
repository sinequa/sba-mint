import { Injector, inject, runInInjectionContext } from "@angular/core";
import { TranslocoService } from "@jsverse/transloco";
import { Article, Query, QueryParams, Result } from "@sinequa/atomic";
import { AppStore, QueryService, SelectionService } from "@sinequa/atomic-angular";
import { toast } from "ngx-sonner";
import { lastValueFrom, map, take } from "rxjs";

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
  // If the query is not defined, return an empty result
  if (currentKeys === undefined) return Promise.resolve({} as Result);

  return runInInjectionContext(injector, () => {
    const queryService = inject(QueryService);
    const selectionService = inject(SelectionService);
    const appStore = inject(AppStore);
    const translocoService = inject(TranslocoService);

    // If empty search is not allowed for this query, do not launch a query with an empty text
    // and inform the user, as the search component does
    const allowEmptySearch = appStore.allowEmptySearch(q?.name ?? "");
    if (!allowEmptySearch && !q?.text?.trim()) {
      // `selectTranslate` et non `translate` : ce code s'exécute pendant la récupération de la route,
      // donc avant que le composant de recherche — qui fournit le scope « search-input » — n'existe.
      // `translate` est synchrone et rendait la clé elle-même, si bien que l'utilisateur lisait
      // « searchInput.allowEmptySearch » dans le toast. `selectTranslate` charge le scope puis émet.
      lastValueFrom(translocoService.selectTranslate("allowEmptySearch", {}, "search-input").pipe(take(1))).then(message => toast.info(message));
      return Promise.resolve({} as Result);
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
