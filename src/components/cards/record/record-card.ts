import { GridCell } from "@angular/aria/grid";
import { computed, effect, inject, input, model, signal, Component, DestroyRef, ElementRef } from "@angular/core";
import { DomSanitizer } from "@angular/platform-browser";
import { TranslocoPipe } from "@jsverse/transloco";
import { getState } from "@ngrx/signals";

import { Article as A, LegacyFilter } from "@sinequa/atomic";
import {
  BookmarkButtonComponent,
  MetadataComponent,
  MissingTermsComponent,
  PreviewService,
  QueryParamsStore,
  SelectArticleDirective,
  SelectionService,
  SelectionStore,
  SelectionStrategy,
  SourceComponent,
  TranslocoDateImpurePipe
} from "@sinequa/atomic-angular";
import { ButtonComponent, TagComponent } from "@sinequa/galactik";
import { CalendarDayIcon, cn, EyeIcon, SquareCheckBigIcon, SquareIcon, UserIcon } from "@sinequa/ui";

import { CardMenuComponent } from "../card-menu";

type Tab = "attachments" | "similars";

type CustomMetadata = {
  fields: string[];
  title?: string;
};

type Article = A & {
  [key: string]: any;
};

const HIDDEN_METADATA = ["web", "htm", "html", "xhtm", "xhtml", "mht", "mhtml", "mht", "aspx", "page"];

@Component({
  selector: "record-card, recordcard, RecordCard",
  imports: [
    TagComponent,
    BookmarkButtonComponent,
    SourceComponent,
    TranslocoDateImpurePipe,
    TranslocoPipe,
    MissingTermsComponent,
    MetadataComponent,
    CardMenuComponent,
    ButtonComponent,
    EyeIcon,
    SquareCheckBigIcon,
    SquareIcon,
    UserIcon,
    CalendarDayIcon
  ],
  templateUrl: "./record-card.html",
  // Shift+T toggles the title's line clamp, on the focused card only.
  //
  // Listening on the host does not work: in the results grid the focus sits on the `gridcell`, which
  // is the card's ANCESTOR, so a keydown there never reaches the host and the shortcut was simply
  // unreachable by keyboard. Listening on `document` with a focus guard is what covers both: the
  // grid, where the focus is on the cell, and a card focused directly.
  //
  // The guard is also what keeps this WCAG 2.1.4 conformant — a single-character shortcut is allowed
  // when it is only active while its own component has focus — and what stops a capital T typed in
  // the search box from toggling every card at once, which is what the previous unguarded
  // `document:` listener did.
  host: {
    "(document:keydown.shift.t)": "toggleLineClampIfFocused()"
  },
  hostDirectives: [
    {
      directive: SelectArticleDirective,
      inputs: ["article", "strategy"]
    }
  ]
})
export class RecordCard {
  cn = cn;
  public readonly customMetadata = input<CustomMetadata[] | undefined>([{ title: "labels", fields: ["public_label", "private_label"] }]);
  public readonly article = model<Article>({} as Article);
  public readonly strategy = input<SelectionStrategy>();

  // by default add to assistant is disabled
  public readonly allowAI = input<boolean>(false);

  destroyRef = inject(DestroyRef);
  sanitize = inject(DomSanitizer);
  selectionStore = inject(SelectionStore);
  queryParamStore = inject(QueryParamsStore);
  previewService = inject(PreviewService);
  // The host directive that opens the preview on click, so the dedicated button can trigger the
  // very same selection instead of duplicating it. Optional: host directives are not inherited,
  // and SlideCard extends this component without redeclaring them.
  private readonly selectArticle = inject(SelectArticleDirective, { self: true, optional: true });
  private readonly selectionService = inject(SelectionService);
  // The grid cell this card fills, when it is displayed inside the results grid.
  private readonly gridCell = inject(GridCell, { optional: true });
  private readonly host = inject<ElementRef<HTMLElement>>(ElementRef);

  showBookmark = signal(false);
  isLineClamped = signal<boolean>(true);

  /**
   * Toggles the title's line clamp, but only for the card the focus is actually on.
   *
   * The scope is the grid cell when there is one — that is where the grid puts the focus, and the
   * card is its child — and the card's own element otherwise, on a page that renders it outside a
   * grid. Without this test every rendered card would toggle at once, and typing a capital T in the
   * search box would toggle the whole list.
   */
  protected toggleLineClampIfFocused(): void {
    const scope = this.gridCell?.element ?? this.host.nativeElement;
    const active = document.activeElement;
    if (!active || (active !== scope && !scope.contains(active))) return;
    this.isLineClamped.set(!this.isLineClamped());
  }

  selected = computed(() => this.article()?.id === getState(this.selectionStore).id);
  // state of checkbox for multi-select
  checked = signal<boolean>(false);
  multiSelected = computed(() => getState(this.selectionStore).multiSelection.find(a => a.id === this.article().id));

  protected extract = computed(() => {
    if (!this.article().matchingpassages) return this.article().relevantExtracts;

    const topPassage = this.article().matchingpassages!.passages.sort((a, b) => (a.score > b.score ? -1 : 1))[0];
    return topPassage.highlightedText;
  });

  protected title = computed(() => {
    // article().displayTitle is the title used in the search results and may contain HTML tags, this will be sanitized
    const { displayTitle, title, id } = this.article();
    return this.sanitize.bypassSecurityTrustHtml(displayTitle || title || id || "");
  });

  // Plain text title, used for the tooltip and to build the title link's accessible name.
  // article().displayTitle carries highlighting markup, so strip it when it's the only value available.
  protected plainTitle = computed(() => {
    const { displayTitle, title, id } = this.article();
    return title || displayTitle?.replace(/<[^>]*>/g, "") || id || "";
  });

  // The document url, when there is one. Drives the title link's href so screen readers
  // announce it as a link and users can open it from the browser context menu.
  protected documentUrl = computed(() => this.article().url1 || null);

  protected showTab = signal(false);
  protected currentTab: Tab = "attachments";

  protected docformatMetadata = computed(() => {
    if (this.article().docformat && !HIDDEN_METADATA.includes(this.article().docformat.toLowerCase()))
      return { field: "docformat", value: this.article().docformat! };

    if (this.article().doctype && !HIDDEN_METADATA.includes(this.article().doctype!.toLowerCase())) return { field: "doctype", value: this.article().doctype! };

    return undefined;
  });

  constructor() {
    effect(() => {
      this.checked.set(!!this.multiSelected());
      this.article().$selected = !!this.multiSelected();
    });
  }

  public toggleTab(tab: Tab): void {
    if (this.currentTab === tab) {
      this.showTab.set(!this.showTab());
      return;
    }

    this.currentTab = tab;
    this.showTab.set(true);
  }

  /**
   * Apply filter from the metadata click
   * @param field field to filter on
   * @param value value from the filter
   */
  setFilter(field: string, value: string, event: Event): void {
    event.stopImmediatePropagation();
    const filter: LegacyFilter = { field, value };
    this.queryParamStore.updateFilter(filter);
  }

  onCtrlEnter(): void {
    if (this.article()) {
      this.previewService.openExternal(this.article());
    }
  }

  /**
   * Tab index shared by every control of the card.
   *
   * The focus lands on the card itself — the grid cell wrapping it — and Tab then walks that card's
   * controls. Controls of the other cards stay out of the tab order, otherwise reaching the second
   * result would mean tabbing through the first one's four controls. `null` (no cell, e.g. the
   * bookmarks widget on the home page) leaves the natural behaviour untouched — Angular drops an
   * `attr.tabindex` bound to `undefined`.
   */
  protected readonly controlTabIndex = computed(() => (this.gridCell ? (this.gridCell.active() ? 0 : -1) : undefined));

  /**
   * Opens the preview from the card's own button.
   *
   * The click is stopped rather than left to bubble: the host directive would then run a second
   * time on the very same article.
   */
  protected openPreview(event: Event): void {
    event.stopPropagation();
    if (this.selectArticle) this.selectArticle.onClick();
    else this.selectionService.setCurrentArticle(this.article());
  }

  onMetadataClick({ filter, event }: { filter: LegacyFilter; event: Event }): void {
    event.stopImmediatePropagation();
    this.queryParamStore.updateFilter(filter);
  }

  onMultiSelectToggle(event: Event): void {
    event.stopImmediatePropagation();

    this.checked.set(!this.checked());

    if (this.article()) {
      this.article().$selected = !this.article().$selected;

      if (this.article().$selected) this.selectionStore.addArticleToMultiSelection(this.article());
      else this.selectionStore.removeArticleFromMultiSelection(this.article());
    }
  }

  openExternal(event: Event) {
    if (!this.article().url1) return;
    event.stopPropagation();
    // The link now carries a real href, so let openExternal do the navigation to keep
    // the audit event; without this the browser would open a second tab.
    event.preventDefault();
    this.previewService.openExternal(this.article());
  }
}
