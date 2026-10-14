import { Component, computed, DOCUMENT, effect, inject, input, untracked, viewChild } from "@angular/core";
import { toSignal } from "@angular/core/rxjs-interop";
import { TranslocoPipe, TranslocoService } from "@jsverse/transloco";
import { Article as A } from "@sinequa/atomic";
import { ApplicationService, PreviewContentComponent, SelectionService, SelectionStore } from "@sinequa/atomic-angular";
import { BreakpointObserverService, DialogTitleComponent, SheetBodyComponent, SheetComponent, SheetHeaderComponent } from "@sinequa/galactik";
import { PreviewComponent } from "./preview";

type Article = A & {
  [key: string]: string[] | undefined;
};

/**
 * `Sheet Previewer` component to display article previews in a side sheet.
 *
 * It adapts its layout based on the device type:
 * - on mobile, a header carrying the document's title and the preview content below it;
 * - on desktop, the full `<preview>` panel.
 *
 * Usage:
 * ```html
 * <sheet-previewer [position]="'left' | 'right'"></sheet-previewer>
 * ```
 *
 * The panel is the galactik `Sheet`, which is a native `<dialog>` opened with `showModal()`. That
 * is where its keyboard and screen-reader behaviour comes from — focus trap, focus handed back to
 * whatever opened the document, `Escape` from anywhere, the rest of the page made inert, and a
 * `role="dialog"` / `aria-modal` pair the previous sheet did not have at all.
 *
 * Opening is imperative here, where it used to be an `[open]` input: `article()` is the source of
 * truth, and an effect keeps the panel in step with it.
 */
@Component({
  selector: "sheet-previewer",
  // Target of the preview buttons' aria-controls on the cards (RGAA 7.1): one previewer per page.
  host: { id: "preview-panel" },
  imports: [SheetComponent, SheetHeaderComponent, SheetBodyComponent, DialogTitleComponent, PreviewContentComponent, PreviewComponent, TranslocoPipe],
  template: `
    <Sheet
      #panel
      [side]="position()"
      [size]="size()"
      [class]="panelClass()"
      [ariaLabel]="isCompact() ? undefined : label()"
      (closeEnd)="onClosed()">
      <!-- No [closeButton] here. The sheet can float one, but this panel already carries its own
           toolbar across the top, and the floating cross landed exactly on its rightmost control —
           measured, the close button covered x 623-647 and "Search in document" x 619-655, with
           elementFromPoint on the eye returning the cross. The toolbar's own back button closes the
           panel instead. -->
      @if (article()) {
        @if (isCompact()) {
          <!-- DialogTitle is what names the panel: it publishes its id and the sheet wires
               aria-labelledby to it. On desktop there is no header, so the name is passed as
               ariaLabel instead — a panel without either would have no accessible name. -->
          <SheetHeader [closeLabel]="'close' | transloco">
            <DialogTitle>{{ label() }}</DialogTitle>
          </SheetHeader>

          <SheetBody>
            <preview-content class="min-h-0 flex-1" />
          </SheetBody>
        } @else {
          <!-- Full bleed: no SheetBody, whose padding would inset a panel that is meant to be the
               document itself, and no SheetHeader either -- the preview navbar is the panel's own
               chrome and already sits at the top. min-h-0 lets it shrink inside the flex column.
               The navbar's back button is wired to the panel, so it closes it rather than only
               clearing the selection underneath. -->
          <preview class="min-h-0 flex-1" (onClose)="panel.close()" />
        }
      }
    </Sheet>
  `
})
export class SheetPreviewerComponent {
  applicationService = inject(ApplicationService);
  private readonly breakpointService = inject(BreakpointObserverService);
  selectionStore = inject(SelectionStore);
  selectionService = inject(SelectionService);
  private readonly transloco = inject(TranslocoService);
  /**
   * The generic title, as a signal. `transloco.translate()` read inside a `computed` is evaluated once:
   * the panel was named « Preview » in an interface that is in French (RGAA 7.1, 8.7) because the
   * French file was not loaded yet, and it stayed that way after the language changed.
   */
  private readonly previewTitle = toSignal(this.transloco.selectTranslate("pageTitle.preview"), { initialValue: "" });
  private readonly document = inject(DOCUMENT);

  /**
   * Whatever had the focus when the document was opened, so closing the panel gives it back.
   *
   * A native dialog does this on its own — but it records the focus at the instant `showModal()`
   * runs, and that is one change-detection pass after the click that selected the document, by
   * which time the focus has already left the result. Measured: the browser restored the focus to
   * `<body>` while the result it came from was still in the page, perfectly focusable.
   */
  private opener: HTMLElement | null = null;

  position = input<"left" | "right">("right");

  /**
   * Forces the compact panel -- the document's title in a header, `preview-content` below, full
   * width -- whatever the viewport.
   *
   * Left unset it follows `BreakpointObserverService`, whose threshold is 768px. A page that
   * switches its own layout at another width passes its own flag instead: /search sends tablets
   * into its mobile branch at 1024px, and reading the service here rendered the desktop variant of
   * the panel between 768 and 1023px -- a 75%-wide document panel inside a phone layout.
   */
  readonly compact = input<boolean | undefined>(undefined);

  protected readonly isCompact = computed(() => this.compact() ?? this.breakpointService.isMobile());

  private readonly panel = viewChild<SheetComponent>("panel");

  /** Full width when compact; three quarters of the viewport otherwise, as before the migration. */
  protected readonly size = computed(() => (this.isCompact() ? ("full" as const) : undefined));

  /**
   * Square corners and no border when compact. The sheet's `side` variant draws the edge it is
   * anchored to — `rounded-l-(--radius-lg) border-l` for a right-hand panel — which reads as the
   * edge the panel slid in from. A full-width panel has no such edge: the radius carved two notches
   * out of the left of the screen, and the border left a hairline stuck against it.
   *
   * `!` is load-bearing, twice over. tailwind-merge cannot drop the side classes for us: it does not
   * recognise the `rounded-l-(--var)` form at all, and treats `border-l` as its own group, so both
   * sets reach the element. And once they both do, the cascade favours the library: at equal
   * specificity the later rule wins, and Tailwind emits the side rules after `.rounded-none` and
   * `.border-0` — measured in the built stylesheet. The important flag is what settles it.
   */
  protected readonly panelClass = computed(() => (this.isCompact() ? "rounded-none! border-0!" : "w-[75%] max-w-dvw"));

  protected readonly article = computed(() => {
    const article = this.selectionStore.article?.();
    if (article) {
      // Fallback for untitled documents — translated so the tab title never stays English in a
      // French/German interface (RGAA 8.6).
      this.applicationService.setTitle(article.title || this.transloco.translate("pageTitle.preview"));
    }
    return article as Article;
  });

  /** Names the panel — the open document, or the generic preview title when untitled. */
  protected readonly label = computed(() => this.selectionStore.article?.()?.title || this.previewTitle());

  constructor() {
    // The selected article drives the panel, not the other way round.
    //
    // `untracked` is load-bearing. `open()` and `close()` both read the sheet's own `isOpen` signal
    // to stay idempotent, and a read inside an effect is a subscription: without it, closing the
    // panel flipped `isOpen`, the effect re-ran, saw the article still selected and reopened it on
    // the spot. Measured — the dialog emitted `cancel`, then `close`, then went straight back to
    // `open=true`, and Escape appeared to do nothing at all.
    effect(() => {
      const panel = this.panel();
      const article = this.article();
      if (!panel) return;

      untracked(() => {
        if (!article) {
          panel.close();
          return;
        }

        if (!panel.isOpen()) {
          // Anything already inside the panel is not an opener — that would hand the focus back
          // to an element the closed dialog has just hidden, and the focus would land nowhere.
          const active = this.document.activeElement as HTMLElement | null;
          this.opener = active && !active.closest("sheet-previewer") ? active : null;
        }
        panel.open();
      });
    });
  }

  /**
   * The panel has finished sliding out — through its close button, `Escape`, or a click on the
   * scrim. Dropping the selection is what closes the loop: the effect above sees it and leaves the
   * panel closed.
   *
   * `closeEnd` and not `closed`: the latter fires when closing *starts*, and clearing the article
   * then destroys the content of a panel that is still on screen. Measured — the panel slid out
   * empty.
   */
  protected onClosed() {
    this.selectionService.clearCurrentArticle();

    const opener = this.opener;
    this.opener = null;
    if (opener && opener !== this.document.body && opener.isConnected) opener.focus({ preventScroll: true });
  }
}
