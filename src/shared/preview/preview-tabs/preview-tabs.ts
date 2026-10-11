import { Component, DestroyRef, effect, inject, input, output, signal, viewChild } from "@angular/core";
import { TranslocoPipe } from "@jsverse/transloco";
import { Article } from "@sinequa/atomic";
import { CConverter, PreviewContentComponent, SelectionStore } from "@sinequa/atomic-angular";
import { TabComponent, TabListComponent, TabPanelComponent, TabsComponent } from "@sinequa/galactik";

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
 * This component displays the document preview tab.
 *
 */
@Component({
  selector: "preview-tabs, PreviewTabs, previewtabs",
  standalone: true,
  imports: [TranslocoPipe, TabsComponent, TabListComponent, TabPanelComponent, PreviewContentComponent, TabComponent],
  template: `
    <Tabs class="@container flex h-full min-h-0 flex-col px-0.5">
      <!-- tabs list -->
      <!-- The tab has no icon, so its label is the only affordance: it always shows (galactik's Tab
           truncates it on its own, hence the title carrying the full text).
           (No backticks in this comment: it lives inside a TS template literal.) -->
      <TabList class="hidden w-full @min-lg:flex" variant="inner" selectedTab="preview" [attr.aria-label]="'previewTabs' | transloco">
        <Tab variant="secondary" value="preview" [attr.title]="'preview.documentPreview' | transloco">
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
          <preview-content class="h-full" [showSearchActions]="showAdvancedSearch()" (onConversionSelect)="onConversionChange($event)" />
        </TabPanel>
      </div>
    </Tabs>
  `
})
export class PreviewTabsComponent {
  protected tabs = viewChild(TabsComponent);

  protected readonly destroyRef = inject(DestroyRef);
  protected readonly selectionStore = inject(SelectionStore);

  onConversionSelect = output<CConverter | undefined>();

  /** `false` hides `<preview-content>`'s search-in-document trigger/popover for the "preview" tab —
   *  see `PreviewComponent.showAdvancedSearch`, which this mirrors. */
  readonly showAdvancedSearch = input(true);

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
