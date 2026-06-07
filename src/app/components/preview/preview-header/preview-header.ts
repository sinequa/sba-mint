import { Component, computed, inject, input, signal, ChangeDetectionStrategy } from "@angular/core";
import { TranslocoPipe } from "@jsverse/transloco";

import { Article as A, LegacyFilter } from "@sinequa/atomic";
import { AppStore, DocumentLocatorComponent, MetadataComponent, QueryParamsStore, TranslocoDateImpurePipe } from "@sinequa/atomic-angular";
import { ChevronRightIcon, IconButtonComponent } from "@sinequa/ui";

export type PreviewTab = "summary" | "preview" | "discussion";
type Article = A & {
  [key: string]: string[] | undefined;
};
/**
 * Header component for the preview feature.
 * Usage:
 * ```html
 * <preview-header [article]="article"></preview-header>
 * ```
 * Where `article` is the article to display in the header.
 * This component displays metadata information about the article,
 * including title, author, date, and other relevant details.
 *
 */
@Component({
  selector: "preview-header, PreviewHeader, previewheader",
  standalone: true,
  imports: [TranslocoPipe, TranslocoDateImpurePipe, DocumentLocatorComponent, MetadataComponent, ChevronRightIcon, IconButtonComponent],
  templateUrl: "./preview-header.html",
  changeDetection: ChangeDetectionStrategy.Eager,
  styles: [
    `
      tr {
        display: grid;
        grid-template-columns: 25% auto;
        margin-bottom: --spacing(1);

        th {
          text-align: start;
          color: var(--color-muted-foreground);
          font-weight: var(--font-medium);
          font-size: var(--text-xs);
          line-height: var(--text-xs--line-height);
          align-self: center;
        }
      }
    `
  ]
})
export class PreviewHeaderComponent {
  queryParamStore = inject(QueryParamsStore);
  labels = inject(AppStore).getLabels();

  article = input.required<Article>();

  headerCollapsed = signal<boolean>(true);

  hasLabels = computed(() => {
    const publicLabels = this.article()[this.labels.public];
    const privateLabels = this.article()[this.labels.private];
    return (publicLabels && publicLabels.length > 0) || (privateLabels && privateLabels.length > 0);
  });

  /**
   * Apply filter from the metadata click
   * @param field field to filter on
   * @param value value from the filter
   */
  onMetadataClick({ filter, event }: { filter: LegacyFilter; event: Event }): void {
    event.stopImmediatePropagation();
    this.queryParamStore.updateFilter(filter);
  }
}
