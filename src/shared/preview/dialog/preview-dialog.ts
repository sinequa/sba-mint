import { Component, DestroyRef, inject, signal, viewChild } from "@angular/core";
import { TranslocoPipe } from "@jsverse/transloco";
import { Article } from "@sinequa/atomic";
import { AdvancedSearchTabs, AppStore, focusWhenReady, PreviewContentComponent, PreviewService, SelectionStore } from "@sinequa/atomic-angular";
import {
  ButtonComponent,
  ChevronsLeftIcon,
  ChevronsRightIcon,
  DialogComponent,
  DialogContentComponent,
  DialogHeaderComponent,
  DialogTitleComponent,
  MagnifyingGlassIcon,
  TabComponent,
  TabListComponent,
  TabsComponent
} from "@sinequa/galactik";
// icons only — galactik does not export them yet. `Separator` has no galactik equivalent either:
// replaced by native markup + tokens in the template (see GALACTIK_TOKENS_MIGRATION.md).

/**
 * Preview dialog component
 *
 * Usage:
 * ```html
 * <preview-dialog></preview-dialog>
 * ```
 * This component provides a dialog interface for previewing articles.
 * It includes a side panel with the find functionality.
 *
 */
@Component({
  selector: "preview-dialog, PreviewDialog, previewdialog",
  imports: [
    ButtonComponent,
    DialogComponent,
    DialogContentComponent,
    DialogTitleComponent,
    DialogHeaderComponent,
    PreviewContentComponent,
    TranslocoPipe,
    AdvancedSearchTabs,
    ChevronsRightIcon,
    ChevronsLeftIcon,
    MagnifyingGlassIcon,
    TabsComponent,
    TabListComponent,
    TabComponent
  ],
  providers: [PreviewService],
  templateUrl: "./preview-dialog.html",
  host: {
    "(keydown.escape)": "$event.stopImmediatePropagation(); dialog()?.close()"
  }
})
export class PreviewDialogComponent {
  protected readonly appStore = inject(AppStore);
  protected readonly selectionStore = inject(SelectionStore);
  protected readonly previewService = inject(PreviewService);
  private readonly destroyRef = inject(DestroyRef);

  public readonly article = signal<Article | undefined>(undefined);
  public readonly activeTab = signal<"find">("find");
  public readonly sidebarExpanded = signal<boolean>(true);

  // dialog reference for controlling the dialog's visibility and behavior
  readonly dialog = viewChild<DialogComponent>(DialogComponent);

  /**
   * Mirrors the TabList's selection into {@link activeTab}, which drives the sidebar content.
   *
   * `selectedTab` is a model of @angular/aria/tabs holding the selected tab's `value`, so it is
   * typed `string | undefined` — narrowed back here rather than in the template. `undefined` is
   * ignored: the sidebar always shows its panel.
   */
  onSelectedTabChange(value: string | undefined): void {
    if (value === "find") {
      this.activeTab.set(value);
    }
  }

  /**
   * Toggles the side panel and, on expand, moves the focus into it.
   *
   * The focus move used to come from keyux's `jumpKeyUX`, which watched `aria-controls` and jumped on
   * Enter. That is gone with keyux, and it is better handled here: `aria-controls` is a relationship
   * pointer, not a promise to move the focus, and a generic engine doing it for every element
   * carrying the attribute is a trap — most disclosure buttons want the focus to stay put.
   *
   * `focusWhenReady` rather than a bare `focus()`: the panel is revealed by change detection, so its
   * first control is not focusable yet at this point.
   */
  protected toggleSidebar(): void {
    const expanding = !this.sidebarExpanded();
    this.sidebarExpanded.set(expanding);
    if (!expanding) return;

    focusWhenReady(
      () => document.querySelector<HTMLElement>("#preview-dialog-sidebar button, #preview-dialog-sidebar [tabindex]:not([tabindex='-1'])"),
      "#preview-dialog-sidebar",
      { destroyRef: this.destroyRef }
    );
  }

  /**
   * Rail entry: reopens the sidebar straight onto the requested tab, so going from collapsed to
   * "read the summary" is one click rather than expand-then-pick.
   */
  openOn(tab: "find"): void {
    this.activeTab.set(tab);
    this.sidebarExpanded.set(true);
  }

  open(article: Article) {
    this.article.set(article);
    const dialog = this.dialog();
    if (dialog) {
      dialog.showModal();
    }
  }
}
