import { Component, DestroyRef, effect, inject, input, output, signal, viewChild } from "@angular/core";
import { TranslocoPipe } from "@jsverse/transloco";
import { Article } from "@sinequa/atomic";
import { CConverter, PreviewContentComponent, SelectionStore } from "@sinequa/atomic-angular";
import { TabComponent, TabListComponent, TabPanelComponent, TabsComponent, TooltipDirective } from "@sinequa/galactik";

export type PreviewTab = "preview";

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
 * This component displays the document preview tab — and any other tab added to `tabs` (the
 * assistant's summary and discussion). With a single tab there is nothing to choose from, so the tab
 * bar is not rendered at all and the document gets its height back.
 *
 */
@Component({
  selector: "preview-tabs, PreviewTabs, previewtabs",
  standalone: true,
  imports: [TranslocoPipe, TabsComponent, TabListComponent, TabPanelComponent, PreviewContentComponent, TabComponent, TooltipDirective],
  template: `
    @if (tabs.length > 1) {
      <Tabs class="@container flex h-full min-h-0 flex-col px-0.5">
        <!-- tabs list -->
        <!-- The tab has no icon, so its label is the only affordance: it always shows (galactik's Tab
             truncates it on its own, hence the title carrying the full text).
             (No backticks in this comment: it lives inside a TS template literal.) -->
        <TabList class="hidden w-full @min-lg:flex" variant="inner" selectedTab="preview" [attr.aria-label]="'previewTabs' | transloco">
          <Tab variant="secondary" value="preview" [tooltip]="'preview.documentPreview' | transloco">
            <span>{{ "preview.documentPreview" | transloco }}</span>
          </Tab>
        </TabList>
        <!-- tabs content -->
        <!-- Each panel is inset-0 inside this scroller, so its border box ends exactly on the
             scroller's: an outward focus ring has nowhere to be drawn and was clipped on all four
             sides (measured, 0px of room for the 1px it needed). A panel is focusable — that is how
             the tab pattern hands the keyboard over to the content — so its ring has to be visible,
             and the only room available is inside. -->
        <div class="relative min-h-0 flex-1 overflow-auto rounded-b-(--radius-lg)">
          <!-- tab contents -->
          <!-- Preview Tab Content -->
          <TabPanel value="preview" class="absolute inset-0 focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-(--stroke-focus)">
            <preview-content class="h-full" [showSearchActions]="showAdvancedSearch()" [findPanel]="findPanel()" (onConversionSelect)="onConversionChange($event)" />
          </TabPanel>
        </div>
      </Tabs>
    } @else {
      <!-- One tab: no tab list, no tabpanel (a tabpanel with no tab to label it is an orphan role).
           preview-content is the same element, in the same place in the tree as before. -->
      <div class="@container relative h-full min-h-0 overflow-auto rounded-b-(--radius-lg) px-0.5">
        <preview-content class="h-full" [showSearchActions]="showAdvancedSearch()" [findPanel]="findPanel()" (onConversionSelect)="onConversionChange($event)" />
      </div>
    }
  `
})
export class PreviewTabsComponent {
  protected tabsRef = viewChild(TabsComponent);

  /** The tabs on offer. Adding one (the assistant does) is what makes the tab bar appear. */
  protected readonly tabs: PreviewTab[] = ["preview"];

  protected readonly destroyRef = inject(DestroyRef);
  protected readonly selectionStore = inject(SelectionStore);

  onConversionSelect = output<CConverter | undefined>();

  /** `false` hides `<preview-content>`'s search-in-document trigger/popover for the "preview" tab —
   *  see `PreviewComponent.showAdvancedSearch`, which this mirrors. */
  readonly showAdvancedSearch = input(true);

  /** Where `<preview-content>` shows the results of its find field: under the field (`"popover"`), or beside the
   *  document (`"pinned"`, the expanded preview) — see `PreviewComponent`. */
  readonly findPanel = input<"popover" | "pinned">("popover");

  readonly article = signal<Article | undefined>(undefined);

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
}
