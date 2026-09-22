import { Location, NgTemplateOutlet } from "@angular/common";
import { Component, computed, Input, inject, input, output, signal, viewChild } from "@angular/core";
import { TranslocoPipe, TranslocoService } from "@jsverse/transloco";
import { Article, notify } from "@sinequa/atomic";
import { AppStore, BookmarkButtonComponent, PreviewService, QueryParamsStore, SelectionStore } from "@sinequa/atomic-angular";
import { ButtonComponent } from "@sinequa/galactik";
// icons have no galactik equivalent yet (see GALACTIK_TOKENS_MIGRATION.md).
// `Separator` is gone too: replaced by native markup + tokens in the template.
import { ArrowLeftIcon, ArrowUpRightFromSquareIcon, CircleCheckIconComponent, LinkIcon } from "@sinequa/ui";
import { PreviewDialogComponent } from "../dialog/preview-dialog";

export type PreviewNavbarConfig = {
  showOpenButton?: boolean;
  /** Set to `false` where "expand" would open `PreviewDialogComponent` too cramped to be usable —
   * e.g. /chat's preview panel at ipad width, whose ResizablePanel is a narrow ~40% split there. */
  showExpandButton?: boolean;
};

const DEFAULT_CONFIG: PreviewNavbarConfig = {
  showOpenButton: true
};

/**
 * Preview navigation bar component
 *
 * Usage:
 * ```html
 * <preview-navbar
 *    [article]="article"
 *   [canBookmark]="canBookmark"
 *  [config]="config">
 * </preview-navbar>
 * ```
 *
 * Where `article` is the article to preview, `canBookmark` indicates if bookmarking is allowed, and `config` allows customization of the navbar features.
 *
 * Example of `config`:
 * ```ts
 * {
 * showOpenButton: true,
 * showExpandButton: false
 * }
 * ```
 * This configuration will display the open button but hide the expand-to-dialog button. The
 * search-in-document trigger/popover is unrelated to this navbar — it lives in `<preview-actions>`
 * (lib), gated by `PreviewComponent.showAdvancedSearch` instead.
 *
 */
@Component({
  selector: "preview-navbar, PreviewNavbar, previewnavbar",
  imports: [
    NgTemplateOutlet,
    BookmarkButtonComponent,
    TranslocoPipe,
    ButtonComponent,
    LinkIcon,
    CircleCheckIconComponent,
    PreviewDialogComponent,
    ArrowLeftIcon,
    ArrowUpRightFromSquareIcon
  ],
  templateUrl: "./preview-navbar.html",
  providers: []
})
export class PreviewNavbarComponent {
  protected readonly previewService = inject(PreviewService);
  protected readonly location = inject(Location);
  private readonly transloco = inject(TranslocoService);
  private readonly appStore = inject(AppStore);
  private readonly selectionStore = inject(SelectionStore);
  private readonly queryParamsStore = inject(QueryParamsStore);

  readonly previewDialog = viewChild(PreviewDialogComponent);

  protected navConfig: PreviewNavbarConfig = DEFAULT_CONFIG;
  @Input() public set config(config: PreviewNavbarConfig) {
    this.navConfig = { ...DEFAULT_CONFIG, ...config };
  }

  onClose = output();

  public readonly article = input<Article | undefined>();
  public readonly canBookmark = input<boolean>(true);

  readonly isExternalLinkValid = computed(() => {
    if (!this.article()?.url1) return false;

    try {
      const url = new URL(this.article()?.url1 || "");
      return url.protocol === "http:" || url.protocol === "https:";
    } catch {
      return false;
    }
  });

  // used to open the preview inside a dialog
  expandPreview = computed(() => this.appStore.general()?.features?.expandPreview);

  public copied = signal(false);

  openClicked(): void {
    // open the preview in a new tab and audit the action
    this.previewService.openExternal(this.article() as Article);
  }

  async copyLink() {
    if (this.copied()) {
      return;
    }

    const url = this.article()?.url1 || this.article()?.url2;

    if (url) {
      await navigator.clipboard.writeText(url);

      this.copied.set(true);

      setTimeout(() => {
        this.copied.set(false);
      }, 2000);

      notify.success(this.transloco.translate("previewNavbar.linkCopiedToClipboard"), { duration: 2000 });
    }
  }

  onExpand(): void {
    this.previewDialog()?.open(this.article() as Article);
  }

  handleClose() {
    // remove the id query param to prevent the preview from opening again when navigating back to the page after closing the preview
    this.queryParamsStore.patch({ id: undefined });
    // clear the selection
    this.selectionStore.clear();
    this.onClose.emit();
  }
}
