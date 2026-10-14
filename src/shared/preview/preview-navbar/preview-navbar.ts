import { Location, NgTemplateOutlet } from "@angular/common";
import { Component, computed, Input, inject, input, output, signal } from "@angular/core";
import { TranslocoPipe, TranslocoService } from "@jsverse/transloco";
import { Article, notify } from "@sinequa/atomic";
import { BookmarkButtonComponent, PreviewService, QueryParamsStore, SelectionStore } from "@sinequa/atomic-angular";
import { ArrowUpRightFromSquareIcon, ButtonComponent, CircleCheckIcon, LinkIcon, TooltipDirective, XMarkIcon } from "@sinequa/galactik";
// icons have no galactik equivalent yet (see GALACTIK_TOKENS_MIGRATION.md).
// `Separator` is gone too: replaced by native markup + tokens in the template.

export type PreviewNavbarConfig = {
  showOpenButton?: boolean;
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
 * showOpenButton: false
 * }
 * ```
 * This configuration hides the open button. The expand-to-dialog button is always there: it emits
 * `onExpand`, and `<preview>` opens the dialog. The search-in-document trigger/popover is unrelated to this navbar — it lives in `<preview-actions>`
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
    CircleCheckIcon,
    XMarkIcon,
    ArrowUpRightFromSquareIcon,
    TooltipDirective
  ],
  templateUrl: "./preview-navbar.html",
  providers: []
})
export class PreviewNavbarComponent {
  protected readonly previewService = inject(PreviewService);
  protected readonly location = inject(Location);
  private readonly transloco = inject(TranslocoService);
  private readonly selectionStore = inject(SelectionStore);
  private readonly queryParamsStore = inject(QueryParamsStore);

  protected navConfig: PreviewNavbarConfig = DEFAULT_CONFIG;
  @Input() public set config(config: PreviewNavbarConfig) {
    this.navConfig = { ...DEFAULT_CONFIG, ...config };
  }

  onClose = output();
  /** The expand button was pressed: the host opens the preview in a dialog. */
  onExpand = output();

  public readonly article = input<Article | undefined>();
  /** The preview is expanded: the expand button turns into its counterpart. */
  public readonly expanded = input<boolean>(false);
  /** `false` where a bigger container would not be bigger (a full-screen sheet). */
  public readonly canExpand = input<boolean>(true);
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

  handleClose() {
    // remove the id query param to prevent the preview from opening again when navigating back to the page after closing the preview
    this.queryParamsStore.patch({ id: undefined });
    // clear the selection
    this.selectionStore.clear();
    this.onClose.emit();
  }
}
