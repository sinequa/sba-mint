import { Component, computed, DestroyRef, effect, inject, model, output, signal, viewChild } from "@angular/core";
import { FormsModule } from "@angular/forms";
import { TranslocoPipe } from "@jsverse/transloco";
import { getState } from "@ngrx/signals";
import { Article, CCApp, PreviewData, Query } from "@sinequa/atomic";
import { AppStore, CConverter, SelectionStore } from "@sinequa/atomic-angular";
import { TabComponent, TabListComponent, TabPanelComponent, TabsComponent } from "@sinequa/galactik";
import { CommentsIcon, SparklesIcon, SpinnerIcon } from "@sinequa/ui";
import { AssistantComponent } from "../../assistant/assistant";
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
    FormsModule,
    TranslocoPipe,
    TabsComponent,
    TabListComponent,
    TabPanelComponent,
    AssistantComponent,
    PreviewContentComponent,
    SpinnerIcon,
    SparklesIcon,
    CommentsIcon,
    TabComponent
  ],
  template: `
    <Tabs class="@container block h-full px-4">
      <!-- tabs list -->
      <TabList class="w-fullhidden @min-lg:flex" variant="ghost" selectedTab="preview" aria-label="preview tabs">
        <Tab variant="secondary" shadow="none" value="preview">
          <span sr-only>{{ "preview.documentPreview" | transloco }}</span>
        </Tab>

        @if (displaySummary() || displayChatWithDoc()) {
          @if (displaySummary()) {
            <Tab variant="secondary" shadow="none" value="summary" (click)="setSummaryAssistant()">
              @if (isStreaming()) {
                <spinner-icon class="animate-spin" />
              } @else {
                <sparkles-icon />
              }
              <span sr-only class="hidden @min-md:inline">{{ "preview.summarize" | transloco }}</span>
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
        @if (converterOptions().length) {
          <div class="grow"></div>
          <select
            class="h-8 rounded-md border border-foreground/10 bg-background px-2 hover:bg-muted hover:outline hover:outline-primary focus:bg-muted focus:outline focus:outline-primary"
            [(ngModel)]="currentConversionIndex">
            @for (option of converterOptions(); track $index) {
              <option [value]="$index">{{ option.name | transloco }}</option>
            }
          </select>
        }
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
          <preview-content class="h-[calc(100%-3rem)] pr-1" [conversion]="currentConversion()" (onLoadedData)="previewData.set($event)" />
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
  showSummarizeAssistant = computed(
    () => this.showAssistants().find((assistant) => assistant.name === "summary")?.enabled
  );
  showChatWithDocAssistant = computed(
    () => this.showAssistants().find((assistant) => assistant.name === "discussion")?.enabled
  );
  previewMultiConversion = computed(() => this.appStore.general()?.features?.previewMultiConversion);

  protected readonly isStreaming = signal<boolean>(false);
  displaySummary = computed(() =>
    this.showAssistants().some((assistant) => assistant.name === "summary" && assistant.visible)
  );
  displayChatWithDoc = computed(() =>
    this.showAssistants().some((assistant) => assistant.name === "discussion" && assistant.visible)
  );

  /** List of all available converters matching with previewData.conversions and the config defined general.converters */
  currentConversionIndex = model<number>(-1);
  currentConversion = computed<CConverter | undefined>(() =>
    this.currentConversionIndex() === -1 ? undefined : this.converterOptions()[this.currentConversionIndex()]
  );
  converters = computed(() =>
    !this.previewData()?.conversions?.length
      ? undefined
      : this.appStore
          .general()
          ?.converters?.filter(
            (converter) =>
              converter.display &&
              this.previewData()?.conversions?.some(
                (c) => c.converterName === converter.converter && c.format === converter.format
              )
          )
  );

  /** All options for the converters dropdown */
  converterOptions = computed(() => {
    // return undefined if the feature is disabled or that there are no available conversions
    if (!this.previewMultiConversion() || !this.converters()?.length) return [];

    const converters = this.converters();
    if (converters) {
      return (
        converters
          .map((converter) => {
            converter.conversion = this.previewData()?.conversions?.find(
              (c) => c.converterName === converter.converter && c.format === converter.format
            );
            return converter;
          })
          // sort to have defaults first, then primaries, then others
          .sort((a, b) => ((a.default && !b.default) || (!a.default && !b.default && a.primary && !b.primary) ? -1 : 1))
      );
    }
    return [];
  });

  constructor() {
    effect(() => {
      const article = this.selectionStore.article?.();
      this.article.set(article as Article);
    });

    effect(() => {
      // setting the current conversion to the first conversion
      // (the conversions being sorted to be defaults then primaries first, the first element will always be the one to pick by default)
      if (this.previewMultiConversion() && this.converterOptions()?.length) {
        this.currentConversionIndex.set(0);
      }
    });

    effect(() => {
      if (this.previewMultiConversion()) {
        this.onConversionSelect.emit(this.currentConversion());
      }
    });
  }

  // setActiveTab(tab: PreviewTab) {
  //   this.tabs()?.setActiveTab(tab);
  // }

  setSummaryAssistant() {
    const assistants = this.showAssistants().filter((assistant) => assistant.name !== "summary");
    this.showAssistants.set([...assistants, { name: "summary", enabled: true, visible: true }]);
  }
  setChatWithDocAssistant() {
    const assistants = this.showAssistants().filter((assistant) => assistant.name !== "discussion");
    this.showAssistants.set([...assistants, { name: "discussion", enabled: true, visible: true }]);
  }

  handleStreaming(isStreaming: boolean) {
    this.isStreaming.set(isStreaming);
  }
}
