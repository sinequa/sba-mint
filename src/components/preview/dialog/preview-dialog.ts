import { Component, computed, effect, inject, signal, viewChild } from "@angular/core";
import { ConverterSelectComponent } from "@components/preview/converter-select/converter-select";
import { TranslocoPipe } from "@jsverse/transloco";
import { getState } from "@ngrx/signals";
import { Article, CCApp, PreviewData, Query } from "@sinequa/atomic";
import { AdvancedSearch, AppStore, CConverter, PreviewService, SelectionStore } from "@sinequa/atomic-angular";
import {
  ButtonComponent,
  DialogComponent,
  DialogContentComponent,
  DialogHeaderComponent,
  DialogTitleComponent,
  TabComponent,
  TabListComponent,
  TabsComponent
} from "@sinequa/galactik";
// icons only — galactik does not export them yet. `Separator` has no galactik equivalent either:
// replaced by native markup + tokens in the template (see GALACTIK_TOKENS_MIGRATION.md).
import { ChevronsLeftIcon, ChevronsRightIcon, CommentsIcon, MagnifyingGlassIcon, SparklesIcon } from "@sinequa/ui";
import { AssistantComponent } from "../../assistant/assistant";
import { PreviewContentComponent } from "../preview-content/preview-content";

/**
 * Preview dialog component
 *
 * Usage:
 * ```html
 * <preview-dialog></preview-dialog>
 * ```
 * This component provides a dialog interface for previewing articles.
 * It includes tabs for chat, summary, and find functionalities,
 * and integrates with the assistant feature for enhanced user interaction.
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
    AssistantComponent,
    AdvancedSearch,
    ChevronsRightIcon,
    ChevronsLeftIcon,
    CommentsIcon,
    SparklesIcon,
    MagnifyingGlassIcon,
    TabsComponent,
    TabListComponent,
    TabComponent,
    ConverterSelectComponent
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
  protected readonly appFeatures = this.appStore.general()?.features;

  public readonly article = signal<Article | undefined>(undefined);
  public readonly activeTab = signal<"chat" | "summary" | "find">("chat");
  public readonly sidebarExpanded = signal<boolean>(true);

  // dialog reference for controlling the dialog's visibility and behavior
  readonly dialog = viewChild<DialogComponent>(DialogComponent);

  chatWithDocQuery: Query = {} as Query;
  miniPreviewQuery: Query = {} as Query;

  readonly chatWithDocIntanceId = computed(() => {
    const { usePrefixName = false } = this.appFeatures?.assistant || {};
    if (usePrefixName) {
      const { name } = getState(this.appStore) as CCApp;
      return `${name}-preview-chatwithdoc-assistant`;
    } else {
      return "preview-chatwithdoc-assistant";
    }
  });

  readonly summarizeInstanceId = computed(() => {
    const { usePrefixName = false } = this.appFeatures?.assistant || {};
    if (usePrefixName) {
      const { name } = getState(this.appStore) as CCApp;
      return `${name}-preview-summarize-assistant`;
    } else {
      return "preview-summarize-assistant";
    }
  });

  displaySummaryContent = computed(() => this.appStore.isAssistantAllowed(this.summarizeInstanceId()));
  displayChatWithDocContent = computed(() => this.appStore.isAssistantAllowed(this.chatWithDocIntanceId()));

  readonly previewData = signal<PreviewData | undefined>(undefined);

  /**
   * Converter picked in the <converter-select>, fed to <preview-content [conversion]>.
   * The component owns the whole converter logic (matching, sorting, default pick) and hides
   * itself when there is nothing to choose from.
   */
  readonly currentConversion = signal<CConverter | undefined>(undefined);

  constructor() {
    effect(() => {
      if (this.activeTab() === "chat" && !this.displayChatWithDocContent()) {
        this.activeTab.set(this.displaySummaryContent() ? "summary" : "find");
      } else if (this.activeTab() === "summary" && !this.displaySummaryContent()) {
        this.activeTab.set("find");
      }
    });
  }

  /**
   * Mirrors the TabList's selection into {@link activeTab}, which drives the sidebar content.
   *
   * `selectedTab` is a model of @angular/aria/tabs holding the selected tab's `value`, so it is
   * typed `string | undefined` — narrowed back here rather than in the template. `undefined` is
   * ignored: the sidebar always shows one of the three panels.
   */
  onSelectedTabChange(value: string | undefined): void {
    if (value === "chat" || value === "summary" || value === "find") {
      this.activeTab.set(value);
    }
  }

  /**
   * Rail entry: reopens the sidebar straight onto the requested tab, so going from collapsed to
   * "read the summary" is one click rather than expand-then-pick.
   */
  openOn(tab: "chat" | "summary" | "find"): void {
    this.activeTab.set(tab);
    this.sidebarExpanded.set(true);
  }

  open(article: Article) {
    this.article.set(article);
    // `Query.name` is a required string, and these two are the only places here that force one.
    // Empty rather than `_query` when the application declares no default query: no app defines a
    // web service under that name any more, so it would only ask the server for something that
    // cannot exist. Empty is what `QueryParamsStore.getQuery()` itself falls back to.
    this.chatWithDocQuery = {
      name: this.appStore.getDefaultQuery()?.name || "",
      text: article.title,
      filters: { field: "id", value: article.id, operator: "eq" }
    };
    this.miniPreviewQuery = {
      name: this.appStore.getDefaultQuery()?.name || "",
      text: article.title,
      filters: { field: "id", value: article.id, operator: "eq" }
    };

    const dialog = this.dialog();
    if (dialog) {
      dialog.showModal();
    }
  }
}
