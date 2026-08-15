import { GridCell, GridCellWidget } from "@angular/aria/grid";
import { Component, computed, DestroyRef, effect, inject, input, model, signal } from "@angular/core";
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
import { ButtonComponent } from "@sinequa/galactik";
import {
  BadgeComponent,
  CalendarDayIcon,
  CardComponent,
  CardContentComponent,
  CardFooterComponent,
  CardHeaderComponent,
  cn,
  EyeIcon,
  SquareCheckBigIcon,
  SquareIcon,
  UserIcon
} from "@sinequa/ui";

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
    BadgeComponent,
    BookmarkButtonComponent,
    SourceComponent,
    TranslocoDateImpurePipe,
    TranslocoPipe,
    MissingTermsComponent,
    MetadataComponent,
    CardComponent,
    CardHeaderComponent,
    CardContentComponent,
    CardFooterComponent,
    CardMenuComponent,
    ButtonComponent,
    GridCell,
    GridCellWidget,
    EyeIcon,
    SquareCheckBigIcon,
    SquareIcon,
    UserIcon,
    CalendarDayIcon
  ],
  templateUrl: "./record-card.html",
  host: {
    "(document:keydown.shift.t)": "isLineClamped.set(!isLineClamped())"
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

  showBookmark = signal(false);
  isLineClamped = signal<boolean>(true);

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
   * Where the grid should put the focus for controls whose host element is a component, not a
   * focusable element: `<bookmark-button>` and `<card-menu>` both wrap a real `<button>`.
   */
  protected readonly innerControl = (host: HTMLElement): HTMLElement | null => host.querySelector("button");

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
