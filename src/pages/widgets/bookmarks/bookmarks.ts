import { NgComponentOutlet } from "@angular/common";
import { afterNextRender, Component, computed, effect, inject, signal, Type } from "@angular/core";
import { provideTranslocoScope, TranslocoPipe, TranslocoService } from "@jsverse/transloco";
import { Article, error, LegacyFilter, notify, Query } from "@sinequa/atomic";
import { ApplicationService, AppStore, Bookmark, QueryService, SelectionService, UserSettingsStore } from "@sinequa/atomic-angular";
import { BookmarkIcon, ButtonComponent, RowGridComponent, TrashCanIcon } from "@sinequa/galactik";
import { Router } from "@angular/router";
import { firstValueFrom } from "rxjs";
import { LibraryPageComponent } from "../library/library-page";
import { LibraryRowComponent } from "../library/library-row";
import { getComponentsForDocumentType } from "../../../core/registry/document-type-registry";

interface BookmarkArticle {
  bookmark: Bookmark;
  article?: Article;
}

@Component({
  selector: "Bookmarks",
  host: { class: "contents" },
  imports: [TranslocoPipe, NgComponentOutlet, ButtonComponent, RowGridComponent, LibraryPageComponent, LibraryRowComponent, TrashCanIcon],
  templateUrl: "./bookmarks.html",
  providers: [provideTranslocoScope("bookmarks")]
})
export class BookmarksComponent {
  private readonly transloco = inject(TranslocoService);
  private readonly router = inject(Router);
  protected readonly icon = BookmarkIcon;
  protected readonly filter = signal("");

  private readonly userSettingsStore = inject(UserSettingsStore);
  private readonly appStore = inject(AppStore);
  private readonly applicationService = inject(ApplicationService);
  private readonly queryService = inject(QueryService);
  private readonly selectionService = inject(SelectionService);

  protected bookmarks = computed<Bookmark[]>(() => this.userSettingsStore.bookmarks());
  defaultQueryName = computed(() => this.appStore.getDefaultQuery()?.name);
  protected bookmarksArticle = signal<BookmarkArticle[]>([]);

  /** Bookmarks are stored as ids: until their articles come back, the list is loading, not empty. */
  protected readonly loading = computed(() => this.bookmarks().length > 0 && !this.loaded());
  private readonly loaded = signal(false);

  /** The bookmarks whose document title (or id, when the document is gone) matches the filter. */
  protected readonly visible = computed(() => {
    const filter = this.filter().trim().toLowerCase();
    if (!filter) return this.bookmarksArticle();

    return this.bookmarksArticle().filter(item => (item.article?.title ?? item.bookmark.id).toLowerCase().includes(filter));
  });

  protected startSearch(): void {
    this.router.navigate(["/search"]).catch(() => undefined);
  }

  constructor() {
    afterNextRender(this.setTitle.bind(this));

    effect(() => {
      if (this.bookmarks().length) {
        // finally: a failed request must end the wait too, or the page would spin for ever.
        this.loadBookmarks().finally(() => this.loaded.set(true));
      } else {
        // The last bookmark was removed: the articles loaded for it must go, or the page keeps
        // showing a list the store no longer has.
        this.bookmarksArticle.set([]);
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
    this.loaded.set(true);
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

  public async onDelete(bookmark: Bookmark) {
    const before = [...this.userSettingsStore.bookmarks()];
    await this.userSettingsStore.unbookmark(bookmark.id);

    notify.success(this.transloco.translate("library.bookmarks.removedItem"), {
      duration: 8000,
      action: { label: this.transloco.translate("library.undo"), onClick: () => void this.userSettingsStore.updateBookmarks(before) }
    });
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
