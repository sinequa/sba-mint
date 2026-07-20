import { Component, computed, DestroyRef, effect, inject, output, signal, viewChild } from "@angular/core";
import { TranslocoPipe } from "@jsverse/transloco";
import { getState } from "@ngrx/signals";
import { Article, CCApp, PreviewData, Query } from "@sinequa/atomic";
import { AppStore, CConverter, SelectionStore } from "@sinequa/atomic-angular";
import { TabComponent, TabListComponent, TabPanelComponent, TabsComponent } from "@sinequa/galactik";
import { CommentsIcon, SparklesIcon, SpinnerIcon } from "@sinequa/ui";
import { AssistantComponent } from "../../assistant/assistant";
import { ConverterSelectComponent } from "../converter-select/converter-select";
import { PreviewContentComponent } from "../preview-content/preview-content";

export type PreviewTab = "summary" | "preview" | "discussion";

/**
 * Preview tabs component
 *
 * Usage:
 * ```html
 * <preview-tabs
 *    [article]="article">
 * </preview-tabs>
 * ```
 * Where `article` is the article to preview.
 * This component displays the preview tabs including document preview, summary, and discussion.
 * The summary and discussion tabs are conditionally displayed based on application features.
 *
 */
@Component({
  selector: "preview-tabs, PreviewTabs, previewtabs",
  standalone: true,
  imports: [
    TranslocoPipe,
    TabsComponent,
    TabListComponent,
    TabPanelComponent,
    AssistantComponent,
    ConverterSelectComponent,
    PreviewContentComponent,
    SpinnerIcon,
    SparklesIcon,
    CommentsIcon,
    TabComponent
  ],
  template: `
    <Tabs class="@container block h-full px-4">
      <!-- tabs list -->
      <TabList class="w-fullhidden @min-lg:flex" variant="inner" selectedTab="preview" aria-label="preview tabs">
        <Tab variant="secondary" shadow="none" value="preview">
          <span sr-only>{{ "preview.documentPreview" | transloco }}</span>
        </Tab>

        @if (displaySummary() || displayChatWithDoc()) {
          @if (displaySummary()) {
            <Tab variant="secondary" shadow="none" value="summary" (click)="setSummaryAssistant()">
              @if (isStreaming()) {
                <SpinnerIcon class="size-4 animate-spin" />
              } @else {
                <sparkles-icon />
              }
              <span>{{ "preview.summarize" | transloco }}</span>
            </Tab>
          }

          @if (displayChatWithDoc()) {
            <Tab variant="secondary" shadow="none" value="discussion" (click)="setChatWithDocAssistant()">
              <comments-icon />
              <span sr-only class="hidden @min-md:inline">{{ "preview.discussion" | transloco }}</span>
            </Tab>
          }
        }

        <!-- converter options -->
        <converter-select class="ms-auto" [previewData]="previewData()" (onConversionSelect)="onConversionChange($event)" />
      </TabList>
      <!-- tabs content -->
      <div class="relative h-full grow overflow-auto">
        <!-- tab contents -->
        <!-- Summary Tab Content -->
        @if (displaySummaryContent() && summarizeInstanceId()) {
          <TabPanel value="summary" class="absolute inset-0">
            <assistant
              [instanceId]="summarizeInstanceId()"
              [query]="miniPreviewQuery()"
              [showAssistant]="showSummarizeAssistant()"
              (isStreaming)="handleStreaming($event)" />
          </TabPanel>
        }

        <!-- Chat with Doc Tab Content -->
        @if (displayChatWithDocContent() && chatWithDocIntanceId()) {
          <TabPanel value="discussion" class="absolute inset-0">
            <assistant [instanceId]="chatWithDocIntanceId()" [query]="chatWithDocQuery()" [showAssistant]="showChatWithDocAssistant()" />
          </TabPanel>
        }

        <!-- Preview Tab Content -->
        <TabPanel value="preview" class="absolute inset-0">
          <preview-content class="h-[calc(100%-3rem)] pr-1" [conversion]="conversion()" (onLoadedData)="previewData.set($event)" />
        </TabPanel>
      </div>
    </Tabs>
  `
})
export class PreviewTabsComponent {
  protected tabs = viewChild(TabsComponent);

  protected readonly destroyRef = inject(DestroyRef);
  protected readonly appStore = inject(AppStore);
  protected readonly appFeatures = this.appStore.general()?.features;
  protected readonly selectionStore = inject(SelectionStore);

  onConversionSelect = output<CConverter | undefined>();

  // /**
  //  * A computed signal that returns the currently active preview tab value.
  //  *
  //  * @returns The active tab value cast as a PreviewTab type, or undefined if no tabs are available.
  //  */
  // activeTabValue = computed<PreviewTab>(() => {
  //   return this.tabs()?.activeTabValue() as PreviewTab;
  // });

  readonly article = signal<Article | undefined>(undefined);
  readonly previewData = signal<PreviewData | undefined>(undefined);
  readonly miniPreviewQuery = computed(() => {
    const article = this.article();
    const query = {
      name: this.appStore.getDefaultQuery()?.name || "_query",
      text: article?.title,
      filters: { field: "id", value: article?.id, operator: "eq" }
    };
    return query as Query;
  });

  readonly chatWithDocQuery = computed(() => {
    const article = this.article();
    const query = {
      name: this.appStore.getDefaultQuery()?.name || "_query",
      text: article?.title,
      filters: { field: "id", value: article?.id, operator: "eq" }
    };
    return query as Query;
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

  readonly chatWithDocIntanceId = computed(() => {
    const { usePrefixName = false } = this.appFeatures?.assistant || {};
    if (usePrefixName) {
      const { name } = getState(this.appStore) as CCApp;
      return `${name}-preview-chatwithdoc-assistant`;
    } else {
      return "preview-chatwithdoc-assistant";
    }
  });

  displaySummaryContent = computed(() => this.appStore.isAssistantAllowed(this.summarizeInstanceId()));
  displayChatWithDocContent = computed(() => this.appStore.isAssistantAllowed(this.chatWithDocIntanceId()));

  showAssistants = signal<{ name: "summary" | "discussion"; enabled: boolean; visible: boolean }[]>([
    { name: "summary", enabled: false, visible: this.displaySummaryContent() },
    { name: "discussion", enabled: false, visible: this.displayChatWithDocContent() }
  ]);
  showSummarizeAssistant = computed(() => this.showAssistants().find(assistant => assistant.name === "summary")?.enabled);
  showChatWithDocAssistant = computed(() => this.showAssistants().find(assistant => assistant.name === "discussion")?.enabled);

  protected readonly isStreaming = signal<boolean>(false);
  displaySummary = computed(() => this.showAssistants().some(assistant => assistant.name === "summary" && assistant.visible));
  displayChatWithDoc = computed(() => this.showAssistants().some(assistant => assistant.name === "discussion" && assistant.visible));

  /** The converter/format currently selected in the <converter-select> dropdown. */
  readonly conversion = signal<CConverter | undefined>(undefined);

  constructor() {
    effect(() => {
      const article = this.selectionStore.article?.();
      this.article.set(article as Article);
    });
  }

  /** Keep the selected conversion in sync and forward it to the parent. */
  onConversionChange(conversion: CConverter | undefined) {
    this.conversion.set(conversion);
    this.onConversionSelect.emit(conversion);
  }

  // setActiveTab(tab: PreviewTab) {
  //   this.tabs()?.setActiveTab(tab);
  // }

  setSummaryAssistant() {
    const assistants = this.showAssistants().filter(assistant => assistant.name !== "summary");
    this.showAssistants.set([...assistants, { name: "summary", enabled: true, visible: true }]);
  }
  setChatWithDocAssistant() {
    const assistants = this.showAssistants().filter(assistant => assistant.name !== "discussion");
    this.showAssistants.set([...assistants, { name: "discussion", enabled: true, visible: true }]);
  }

  handleStreaming(isStreaming: boolean) {
    this.isStreaming.set(isStreaming);
  }
}
