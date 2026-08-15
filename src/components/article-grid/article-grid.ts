import { NgTemplateOutlet } from "@angular/common";
import { Grid, GridCell, GridRow } from "@angular/aria/grid";
import { Component, contentChild, input, output, TemplateRef } from "@angular/core";

/**
 * The keyboard shell shared by every list of result cards.
 *
 * It owns the ARIA grid and nothing else: ↑↓ walk the rows, Tab enters the focused row's own
 * controls, Enter activates the row. The cards themselves need no wiring — they inject `GridCell`
 * optionally and switch their controls in and out of the tab order on their own, which is why the
 * very same card works inside this grid and outside of it.
 *
 * The row content is left to the caller through a projected `ng-template`: the search results hold
 * an article each, the bookmarks page also has rows for a bookmark whose document is gone. Trying
 * to express both through inputs would have made this component know about either page.
 *
 * `rowWrap="nowrap"` stops ↑ on the first row from jumping to the last: in a list fed by infinite
 * scrolling that is a trip to nowhere, and even in a finite one it loses the reader.
 */
@Component({
  selector: "article-grid, ArticleGrid",
  imports: [Grid, GridRow, GridCell, NgTemplateOutlet],
  template: `
    <div
      ngGrid
      rowWrap="nowrap"
      class="flex flex-col gap-(--spacing-sm)"
      [attr.aria-label]="ariaLabel()"
      [attr.aria-rowcount]="ariaRowCount()"
      (focusin)="onFocusIn($event)">
      @for (item of items(); track trackBy()(item, $index)) {
        <div ngGridRow>
          <!-- scroll-my-3: moving the focus scrolls by the strict minimum, which leaves the row
               flush against the edge and clips its ring. A scroll margin makes the browser treat
               the row as taller than it is, so its own scroll-into-view keeps the ring — and a
               little air — in view. No manual scrollIntoView needed. -->
          <div
            ngGridCell
            class="scroll-my-3 rounded-(--radius-lg) focus-visible:outline-2 focus-visible:outline-offset-2"
            (keydown.enter)="rowActivate.emit(item)">
            <ng-container *ngTemplateOutlet="rowTemplate(); context: { $implicit: item, index: $index }" />
          </div>
        </div>
      }
    </div>
  `
})
export class ArticleGridComponent<T> {
  readonly items = input.required<readonly T[]>();

  /** Names the grid for assistive technology. */
  readonly ariaLabel = input<string | undefined>(undefined);

  /**
   * Total the source reports, when the rendered list is only part of it — search results are filled
   * as the user scrolls. Leave unset for a list that is entirely present.
   */
  readonly ariaRowCount = input<number | null>(null);

  readonly trackBy = input<(item: T, index: number) => unknown>((_item, index) => index);

  /** How many rows from the end a focus move starts asking for more. */
  readonly rowsBeforeEnd = input(2);

  protected readonly rowTemplate = contentChild.required(TemplateRef);

  /** Enter pressed on a row. Handled here because the cell is above the card in the DOM. */
  readonly rowActivate = output<T>();

  /**
   * The focus reached the last rows.
   *
   * Infinite scrolling never fires for a keyboard user: the sentinel at the bottom of the list only
   * enters the viewport when someone scrolls there, and moving the focus scrolls by the strict
   * minimum. Watching the focus instead is what makes the list grow under the keyboard.
   */
  readonly endApproached = output<void>();

  protected onFocusIn(event: FocusEvent): void {
    const row = (event.target as HTMLElement | null)?.closest("[role='row']");
    const rows = row?.parentElement?.children;

    if (!row || !rows) return;
    if ([...rows].indexOf(row) >= rows.length - this.rowsBeforeEnd()) this.endApproached.emit();
  }
}
