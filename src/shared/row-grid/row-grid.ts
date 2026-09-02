import { NgTemplateOutlet } from "@angular/common";
import { Grid, GridCell, GridRow } from "@angular/aria/grid";
import { Component, contentChild, input, output, TemplateRef } from "@angular/core";
import { cn } from "@sinequa/galactik";

/**
 * The keyboard shell shared by every list in the application.
 *
 * It owns the ARIA grid and nothing else: ↑↓ walk the rows, Tab enters the focused row's own
 * controls, Enter activates the row. A grid rather than a listbox because a row here holds several
 * controls — a link, a delete button — and an `option` may not contain focusable controls. That is
 * what rules out galactik's `ListItem`, whose host directive gives it `role="option"`; the library's
 * own widgets do put a button inside one, and it is a defect rather than a model to copy.
 *
 * The row content is left to the caller through a projected `ng-template`: search results hold an
 * article, bookmarks also have rows for a document gone from the index, and recent searches have
 * day headings between the rows. Trying to express all of that through inputs would have made this
 * component know about every page.
 *
 * `rowWrap="nowrap"` stops ↑ on the first row from jumping to the last: in a list fed by infinite
 * scrolling that is a trip to nowhere, and even in a finite one it loses the reader.
 */
@Component({
  selector: "row-grid, RowGrid",
  imports: [Grid, GridRow, GridCell, NgTemplateOutlet],
  template: `
    <div
      ngGrid
      rowWrap="nowrap"
      [class]="gridClasses()"
      [attr.aria-label]="ariaLabel()"
      [attr.aria-rowcount]="ariaRowCount()"
      (focusin)="onFocusIn($event)">
      @for (item of items(); track trackBy()(item, $index)) {
        <div ngGridRow>
          <!-- scroll-my-3: moving the focus scrolls by the strict minimum, which leaves the row
               flush against the edge and clips its ring. A scroll margin makes the browser treat
               the row as taller than it is, so its own scroll-into-view keeps the ring — and a
               little air — in view. No manual scrollIntoView needed. -->
          <div ngGridCell [class]="cellClasses()" (keydown.enter)="rowActivate.emit(item)">
            <ng-container *ngTemplateOutlet="rowTemplate(); context: { $implicit: item, index: $index }" />
          </div>
        </div>
      }
    </div>
  `
})
export class RowGridComponent<T> {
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

  /** Spacing between rows. Cards stand apart; list rows sit against each other. */
  readonly gridClass = input("gap-(--spacing-sm)");

  /** Shape of a row. A card is rounded like a card, a list row like a list row. */
  readonly cellClass = input("rounded-(--radius-lg)");

  protected readonly gridClasses = () => cn("flex flex-col", this.gridClass());
  // La couleur de l'anneau est explicite : `outline-2` ne pose que la largeur et le style, et l'anneau
  // retombait sur le noir par défaut du navigateur — 1,14:1 sur le fond sombre, contre les 3:1 exigés
  // (RGAA 10.7). En thème clair le même noir passait à ~18:1, d'où un défaut invisible la moitié du
  // temps. `--stroke-focus` est le token maison, déjà employé par `[data-page-zone]:focus-visible`.
  protected readonly cellClasses = () =>
    cn("scroll-my-3 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-(--stroke-focus)", this.cellClass());

  protected readonly rowTemplate = contentChild.required(TemplateRef);

  /** Enter pressed on a row. Handled here because the cell is above the content in the DOM. */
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
