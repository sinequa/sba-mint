# Manual step 10 - preview tabs (/mint/integration/reintegrate-assistant/preview-tabs)



*Part of the [manual procedure](/mint/integration/reintegrate-assistant/manual-procedure). Green lines are to be added, red ones replaced; see [how to read the code blocks](/mint/integration/reintegrate-assistant/manual-procedure#how-to-read-the-code-blocks).*

## Step 10: Preview tabs [#step-10-preview-tabs]

One file in `src/shared/preview/`: `preview-tabs/preview-tabs.ts` is the preview panel (summary and discussion
tabs).

The tab bar is only rendered when there is more than one tab. Without the assistant there is a single tab, so there is
no bar and the document gets its height back; adding the assistant's tabs is what makes the bar appear. That is why the
`tabs` list below is turned into a `computed`, and the template condition into `tabs().length > 1`.

<Callout type="info" title="The expanded view has no assistant panels any more">
  The expanded view used to have a sidebar (`preview-sidebar/`) with chat and summary panels next to the document. It is
  gone: the results of the find field are now a card beside the document's, declared by `<preview-content>`
  (`findPanel="pinned"`) and laid out by `<preview-find-panel>` in `preview.html`, and nothing of the assistant is restored there. In the expanded view the assistant is only
  reachable by collapsing back to the panel, where the tabs below are. Putting the chat and the summary back into the
  pinned panel is a change of its own, not described here.
</Callout>

<Callout type="warn" title="Do the Providers step first">
  `PreviewTabsComponent` injects `PREVIEW_ASSISTANT_COMPONENT` **without a fallback**. Restoring this file
  without the provider of [step 5](/mint/integration/reintegrate-assistant/setup#step-5-providers) fails at runtime. The reverse — the provider without the
  tabs — is harmless.
</Callout>

### `src/shared/preview/preview-tabs/preview-tabs.ts` — the panel [#srcsharedpreviewpreview-tabspreview-tabsts--the-panel]

**1. Imports and type.** Three import lines change and one is new. Back to what they were — `NgComponentOutlet`, `computed`,
`PREVIEW_ASSISTANT_COMPONENT`, and `CommentsIcon`, `SparklesIcon` and `SpinnerIcon` from galactik; and the
`PreviewTab` type widened to three values:

```ts
// [!code ++:1]
import { NgComponentOutlet } from "@angular/common";
import { Component, DestroyRef, effect, inject, input, output, signal, viewChild } from "@angular/core"; // [!code --]
import { Component, computed, DestroyRef, effect, inject, input, output, signal, viewChild } from "@angular/core"; // [!code ++]
import { TranslocoPipe } from "@jsverse/transloco";
import { Article } from "@sinequa/atomic";
import { CConverter, PreviewContentComponent, SelectionStore } from "@sinequa/atomic-angular"; // [!code --]
import { CConverter, PreviewContentComponent, PREVIEW_ASSISTANT_COMPONENT, SelectionStore } from "@sinequa/atomic-angular"; // [!code ++]
import { TabComponent, TabListComponent, TabPanelComponent, TabsComponent, TooltipDirective } from "@sinequa/galactik"; // [!code --]
import { CommentsIcon, SparklesIcon, SpinnerIcon, TabComponent, TabListComponent, TabPanelComponent, TabsComponent, TooltipDirective } from "@sinequa/galactik"; // [!code ++]

export type PreviewTab = "preview";  // [!code --]
// [!code ++:1]
export type PreviewTab = "summary" | "preview" | "discussion";
```

and the decorator's `imports` array. It is on a single line today; with the new names it is too long for the
formatter (`oxfmt`), which wants one name per line:

```ts
  imports: [TranslocoPipe, TabsComponent, TabListComponent, TabPanelComponent, PreviewContentComponent, TabComponent, TooltipDirective], // [!code --]
  // [!code ++:13]
  imports: [
    TranslocoPipe,
    TabsComponent,
    TabListComponent,
    TabPanelComponent,
    NgComponentOutlet,
    PreviewContentComponent,
    SpinnerIcon,
    SparklesIcon,
    CommentsIcon,
    TabComponent,
    TooltipDirective
  ],
```

**2. The tab bar condition.** The whole `<Tabs>` is only rendered when there is more than one tab. `tabs` becomes a signal (see
item 4), so the condition is a call:

```html
    @if (tabs.length > 1) { <!-- [!code --] -->
    @if (tabs().length > 1) { <!-- [!code ++] -->
      <Tabs class="@container flex h-full min-h-0 flex-col px-0.5">
```

**3. The tab list.** In the template, inside `<TabList>`, **after the `preview` tab**:

```html
        <TabList class="hidden w-full @min-lg:flex" variant="inner" selectedTab="preview" [attr.aria-label]="'previewTabs' | transloco">
          <Tab variant="secondary" value="preview" [tooltip]="'preview.documentPreview' | transloco">
            <span>{{ "preview.documentPreview" | transloco }}</span>
          </Tab>

          <!-- [!code ++:11] -->
          @if (displaySummary() || displayChatWithDoc()) {
            @if (displaySummary()) {
              <Tab variant="secondary" value="summary" [tooltip]="'previewTabs.summarize' | transloco" (click)="setSummaryAssistant()">
                @if (isStreaming()) {
                  <SpinnerIcon class="size-(--icon-md) animate-spin" />
                } @else {
                  <sparkles-icon />
                }
                <span class="sr-only @min-xl:not-sr-only">{{ "previewTabs.summarize" | transloco }}</span>
              </Tab>
            }

            <!-- [!code ++:7] -->
            @if (displayChatWithDoc()) {
              <Tab variant="secondary" value="discussion" [tooltip]="'previewTabs.discussion' | transloco" (click)="setChatWithDocAssistant()">
                <comments-icon />
                <span class="sr-only @min-xl:not-sr-only">{{ "previewTabs.discussion" | transloco }}</span>
              </Tab>
            }
          }
        </TabList>
```

If you renamed the `previewTabs` string key in the [Translations](/mint/integration/reintegrate-assistant/setup#step-3-translations) step, also change the
existing `[attr.aria-label]="'previewTabs' | transloco"` of this `<TabList>` to `'previewTabsLabel'`.

**4. The tab panels.** In the content area, **before the `preview` panel** — and so above its `<!-- Preview Tab Content -->` comment:

```html
        <div class="relative min-h-0 flex-1 overflow-auto rounded-b-(--radius-lg)">
          <!-- tab contents -->
          <!-- [!code ++:5] -->
          @if (summarySlot(); as slot) {
            <TabPanel value="summary" class="absolute inset-0 focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-(--stroke-focus)">
              <ng-container *ngComponentOutlet="slot.component; inputs: summaryInputs()" />
            </TabPanel>
          }

          <!-- [!code ++:5] -->
          @if (discussionSlot(); as slot) {
            <TabPanel value="discussion" class="absolute inset-0 focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-(--stroke-focus)">
              <ng-container *ngComponentOutlet="slot.component; inputs: discussionInputs()" />
            </TabPanel>
          }

          <TabPanel value="preview" class="absolute inset-0 …">
            <preview-content class="h-full" [showSearchActions]="showAdvancedSearch()" (onConversionSelect)="onConversionChange($event)" />
          </TabPanel>
        </div>
```

The `@else` branch that follows (a single `<preview-content>` with no tab list and no tab panel) stays as it is: it is what
renders when the assistant is not allowed for this application.

**5. The class.** `PreviewTabsComponent` loses its fixed `tabs` array, and gets back its injection, its slots and its handlers:

```ts
export class PreviewTabsComponent {
  protected tabsRef = viewChild(TabsComponent);

  /** The tabs on offer. Adding one (the assistant does) is what makes the tab bar appear. */  // [!code --]
  protected readonly tabs: PreviewTab[] = ["preview"];  // [!code --]

  protected readonly destroyRef = inject(DestroyRef);
  protected readonly selectionStore = inject(SelectionStore);
  // [!code ++:1]
  protected readonly getAssistantSlot = inject(PREVIEW_ASSISTANT_COMPONENT);

  onConversionSelect = output<CConverter | undefined>();

  readonly showAdvancedSearch = input(true);

  readonly article = signal<Article | undefined>(undefined);

  // [!code ++:3]
  /** `undefined` when the host app config hides that tab entirely (see PREVIEW_ASSISTANT_COMPONENT). */
  readonly summarySlot = computed(() => this.getAssistantSlot("summary"));
  readonly discussionSlot = computed(() => this.getAssistantSlot("discussion"));

  // [!code ++:6]
  showAssistants = signal<{ name: "summary" | "discussion"; enabled: boolean; visible: boolean }[]>([
    { name: "summary", enabled: false, visible: !!this.summarySlot() },
    { name: "discussion", enabled: false, visible: !!this.discussionSlot() }
  ]);
  showSummarizeAssistant = computed(() => this.showAssistants().find(assistant => assistant.name === "summary")?.enabled);
  showChatWithDocAssistant = computed(() => this.showAssistants().find(assistant => assistant.name === "discussion")?.enabled);

  // [!code ++:3]
  protected readonly isStreaming = signal<boolean>(false);
  displaySummary = computed(() => this.showAssistants().some(assistant => assistant.name === "summary" && assistant.visible));
  displayChatWithDoc = computed(() => this.showAssistants().some(assistant => assistant.name === "discussion" && assistant.visible));

  // [!code ++:6]
  /** The tabs on offer. More than one is what makes the tab bar appear. */
  protected readonly tabs = computed<PreviewTab[]>(() => [
    "preview",
    ...(this.displaySummary() ? (["summary"] as const) : []),
    ...(this.displayChatWithDoc() ? (["discussion"] as const) : [])
  ]);

  // [!code ++:11]
  /** NgComponentOutlet inputs for the mounted "summary"/"discussion" assistant, merging the token's
   *  slot inputs with this component's own local UI state (the callback replaces an @Output). */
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

  constructor() { /* unchanged */ }

  onConversionChange(conversion: CConverter | undefined) { /* unchanged */ }

  // [!code ++:8]
  setSummaryAssistant() {
    const assistants = this.showAssistants().filter(assistant => assistant.name !== "summary");
    this.showAssistants.set([...assistants, { name: "summary", enabled: true, visible: true }]);
  }
  setChatWithDocAssistant() {
    const assistants = this.showAssistants().filter(assistant => assistant.name !== "discussion");
    this.showAssistants.set([...assistants, { name: "discussion", enabled: true, visible: true }]);
  }

  // [!code ++:3]
  handleStreaming(isStreaming: boolean) {
    this.isStreaming.set(isStreaming);
  }
}
```

A tab is shown only when its slot resolves: the registry restored in [step 2](/mint/integration/reintegrate-assistant/setup#step-2-restore-the-files) returns
`undefined` when the application configuration does not allow that assistant instance
(`preview-summarize-assistant`, `preview-chatwithdoc-assistant`).

Previous: [Steps 8 and 9: Ask AI and result menu](/mint/integration/reintegrate-assistant/ask-ai-and-result-menu)
Next: [Step 11: angular.json](/mint/integration/reintegrate-assistant/angular-json)
