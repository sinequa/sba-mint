import { NgComponentOutlet } from "@angular/common";
import { Component, computed, DestroyRef, effect, inject, output, signal, viewChild } from "@angular/core";
import { TranslocoPipe } from "@jsverse/transloco";
import { Article, PreviewData } from "@sinequa/atomic";
import { CConverter, ConverterSelectComponent, PreviewContentComponent, PREVIEW_ASSISTANT_COMPONENT, SelectionStore } from "@sinequa/atomic-angular";
import { TabComponent, TabListComponent, TabPanelComponent, TabsComponent } from "@sinequa/galactik";
// icons only — galactik does not export them yet (see GALACTIK_TOKENS_MIGRATION.md)
import { CommentsIcon, SparklesIcon, SpinnerIcon } from "@sinequa/ui";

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
    NgComponentOutlet,
    ConverterSelectComponent,
    PreviewContentComponent,
    SpinnerIcon,
    SparklesIcon,
    CommentsIcon,
    TabComponent
  ],
  template: `
    <Tabs class="@container block h-full px-(--spacing-md)">
      <!-- tabs list -->
      <!-- Labelling rule. The first tab has no icon, so its label is the only affordance: it always
           shows (galactik's Tab truncates it on its own, hence the title carrying the full text).
           The icon tabs show icon + label whenever the tab bar is wide enough, and fall back to the
           icon alone below @xl (36rem/576px). That threshold is measured, not guessed: the three
           labelled tabs need 421px and the converter dropdown about 130px. Mind that a container
           query resolves against the CONTENT box — the px-(--spacing-md) here means a 692px-wide tab
           bar only queries as 660px, so a higher threshold silently never matches.
           The label stays in the DOM as sr-only, so it is announced even when hidden. That pairing
           only works because index.html now loads FontAwesome into a "vendor" cascade layer: its
           unlayered .sr-only used to outrank Tailwind's layered .not-sr-only, and kept the label
           hidden at every width.
           (No backticks in this comment: it lives inside a TS template literal.) -->
      <TabList class="hidden w-full @min-lg:flex" variant="inner" selectedTab="preview" [attr.aria-label]="'previewTabs' | transloco">
        <Tab variant="secondary" value="preview" [attr.title]="'preview.documentPreview' | transloco">
          <span>{{ "preview.documentPreview" | transloco }}</span>
        </Tab>

        @if (displaySummary() || displayChatWithDoc()) {
          @if (displaySummary()) {
            <Tab variant="secondary" value="summary" [attr.title]="'preview.summarize' | transloco" (click)="setSummaryAssistant()">
              @if (isStreaming()) {
                <SpinnerIcon class="size-(--icon-md) animate-spin" />
              } @else {
                <sparkles-icon />
              }
              <span class="sr-only @min-xl:not-sr-only">{{ "preview.summarize" | transloco }}</span>
            </Tab>
          }

          @if (displayChatWithDoc()) {
            <Tab variant="secondary" value="discussion" [attr.title]="'preview.discussion' | transloco" (click)="setChatWithDocAssistant()">
              <comments-icon />
              <span class="sr-only @min-xl:not-sr-only">{{ "preview.discussion" | transloco }}</span>
            </Tab>
          }
        }

        <!-- converter options — self-center against the TabList's items-end, see preview-dialog -->
        <converter-select class="ms-auto self-center" [previewData]="previewData()" (onConversionSelect)="onConversionChange($event)" />
      </TabList>
      <!-- tabs content -->
      <!-- Each panel is inset-0 inside this scroller, so its border box ends exactly on the
           scroller's: an outward focus ring has nowhere to be drawn and was clipped on all four
           sides (measured, 0px of room for the 1px it needed). A panel is focusable — that is how
           the tab pattern hands the keyboard over to the content — so its ring has to be visible,
           and the only room available is inside. -->
      <div class="relative h-full grow overflow-auto">
        <!-- tab contents -->
        <!-- Summary Tab Content -->
        @if (summarySlot(); as slot) {
          <TabPanel value="summary" class="absolute inset-0 focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-(--stroke-focus)">
            <ng-container *ngComponentOutlet="slot.component; inputs: summaryInputs()" />
          </TabPanel>
        }

        <!-- Chat with Doc Tab Content -->
        @if (discussionSlot(); as slot) {
          <TabPanel value="discussion" class="absolute inset-0 focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-(--stroke-focus)">
            <ng-container *ngComponentOutlet="slot.component; inputs: discussionInputs()" />
          </TabPanel>
        }

        <!-- Preview Tab Content -->
        <TabPanel value="preview" class="absolute inset-0 focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-(--stroke-focus)">
          <preview-content class="h-[calc(100%-3rem)] pe-(--spacing-3xs)" [conversion]="conversion()" (onLoadedData)="previewData.set($event)" />
        </TabPanel>
      </div>
    </Tabs>
  `
})
export class PreviewTabsComponent {
  protected tabs = viewChild(TabsComponent);

  protected readonly destroyRef = inject(DestroyRef);
  protected readonly selectionStore = inject(SelectionStore);
  protected readonly getAssistantSlot = inject(PREVIEW_ASSISTANT_COMPONENT);

  onConversionSelect = output<CConverter | undefined>();

  readonly article = signal<Article | undefined>(undefined);
  readonly previewData = signal<PreviewData | undefined>(undefined);

  /** `undefined` when the host app config hides that tab entirely (see PREVIEW_ASSISTANT_COMPONENT). */
  readonly summarySlot = computed(() => this.getAssistantSlot("summary"));
  readonly discussionSlot = computed(() => this.getAssistantSlot("discussion"));

  showAssistants = signal<{ name: "summary" | "discussion"; enabled: boolean; visible: boolean }[]>([
    { name: "summary", enabled: false, visible: !!this.summarySlot() },
    { name: "discussion", enabled: false, visible: !!this.discussionSlot() }
  ]);
  showSummarizeAssistant = computed(() => this.showAssistants().find(assistant => assistant.name === "summary")?.enabled);
  showChatWithDocAssistant = computed(() => this.showAssistants().find(assistant => assistant.name === "discussion")?.enabled);

  protected readonly isStreaming = signal<boolean>(false);
  displaySummary = computed(() => this.showAssistants().some(assistant => assistant.name === "summary" && assistant.visible));
  displayChatWithDoc = computed(() => this.showAssistants().some(assistant => assistant.name === "discussion" && assistant.visible));

  /** NgComponentOutlet inputs for the mounted "summary"/"discussion" assistant, merging the token's
   *  slot inputs with this component's own local UI state (the callback replaces an @Output — see
   *  PreviewAssistantInputs). */
  readonly summaryInputs = computed(() => ({
    ...this.summarySlot()?.inputs,
    showAssistant: this.showSummarizeAssistant(),
    onStreamingChange: (streaming: boolean) => this.handleStreaming(streaming)
  }));
  readonly discussionInputs = computed(() => ({
    ...this.discussionSlot()?.inputs,
    showAssistant: this.showChatWithDocAssistant()
  }));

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
