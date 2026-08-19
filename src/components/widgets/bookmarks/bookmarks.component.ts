import { NgComponentOutlet } from "@angular/common";
import { afterNextRender, Component, computed, effect, inject, signal, Type } from "@angular/core";
import { provideTranslocoScope, TranslocoPipe, TranslocoService } from "@jsverse/transloco";
import { Article, error, LegacyFilter, notify, Query } from "@sinequa/atomic";
import { ApplicationService, AppStore, Bookmark, QueryService, SelectionService, UserSettingsStore } from "@sinequa/atomic-angular";
import { BookmarkIcon, TrashCanIcon } from "@sinequa/ui";
import { firstValueFrom } from "rxjs";
import { RowGridComponent } from "@components/row-grid/row-grid";
import { getComponentsForDocumentType } from "../../../registry/document-type-registry";

interface BookmarkArticle {
  bookmark: Bookmark;
  article?: Article;
}

@Component({
  selector: "Bookmarks",
  imports: [TranslocoPipe, NgComponentOutlet, RowGridComponent, BookmarkIcon, TrashCanIcon],
  templateUrl: "./bookmarks.component.html",
  providers: [provideTranslocoScope("bookmarks")]
})
export class BookmarksComponent {
  private readonly transloco = inject(TranslocoService);

  private readonly userSettingsStore = inject(UserSettingsStore);
  private readonly appStore = inject(AppStore);
  private readonly applicationService = inject(ApplicationService);
  private readonly queryService = inject(QueryService);
  private readonly selectionService = inject(SelectionService);

  protected bookmarks = computed<Bookmark[]>(() => this.userSettingsStore.bookmarks());
  defaultQueryName = computed(() => this.appStore.getDefaultQuery()?.name);
  protected bookmarksArticle = signal<BookmarkArticle[]>([]);

  constructor() {
    afterNextRender(this.setTitle.bind(this));

    effect(() => {
      if (this.bookmarks().length) {
        this.loadBookmarks();
      }
    });

    // TODO: Set the page title when the drawer is closed
    this.applicationService.setTitle("Bookmarks");

    this.transloco.langChanges$.subscribe(this.setTitle.bind(this));
  }

  public async loadBookmarks(): Promise<void> {
    const bookmarks = this.bookmarks();
    if (!bookmarks?.length) return;

    // `Promise.all` over `map`, not `forEach(async …)`: a forEach does not await its callbacks, so this
    // method resolved before any of them had run and a rejection escaped as an unhandled one.
    const list = await Promise.all(
      bookmarks.map(async (bookmark): Promise<BookmarkArticle> => {
        const q = this.appStore.getQueryByName(bookmark.queryName || "");
        const name = q ? q.name : this.defaultQueryName();
        const query: Partial<Query> = {
          name,
          filters: {
            field: "id",
            value: bookmark.id
          } as LegacyFilter
        };

        const response = await firstValueFrom(this.queryService.search(query, false));

        // `search()` emits even when the request failed, carrying the error as `$error`. Reading
        // `records[0]` regardless threw a TypeError on `undefined`, and inside an un-awaited callback
        // it surfaced as an unhandled rejection rather than as the failed request it was. The bookmark
        // still lists — only its article is missing, which the template already allows for.
        if (response.$error) {
          error("bookmarks.loadBookmarks failure - error: ", response.$error);
          return { bookmark };
        }

        return { bookmark, article: response.records?.[0] };
      })
    );

    // A new array, so the signal notifies: pushing into one reference and setting it again did not,
    // this application being zoneless. That is what the manual `detectChanges()` was compensating for.
    this.bookmarksArticle.set(list);
  }

  getArticleType(docType: string): Type<unknown> {
    return getComponentsForDocumentType(docType).articleComponent;
  }

  /**
   * Identity of a bookmark row for the shared grid.
   *
   * A field reference, not a method: it is passed as an input, so a bound method would be a new
   * value on every change detection run.
   */
  protected readonly trackBookmark = (item: BookmarkArticle) => item.bookmark.id;

  /**
   * Enter on a row opens the document in the preview, as it does in the search results. Nothing to
   * open when the document is gone from the index.
   */
  protected openBookmark(item: BookmarkArticle): void {
    if (item.article) this.selectionService.setCurrentArticle(item.article);
  }

  public onDelete(bookmark: Bookmark) {
    this.userSettingsStore.unbookmark(bookmark.id);
    notify.success(this.transloco.translate("bookmarks.bookmarkRemoved"), { duration: 2000 });
  }

  /**
   * Sets the page title to the translated "mySavedSearches" text.
   * Uses the transloco service to get the localized title and updates
   * the application title through the applicationService.
   * @private
   */
  private setTitle() {
    const title = this.transloco.translate("myBookmarks");
    this.applicationService.setTitle(title);
  }
}
