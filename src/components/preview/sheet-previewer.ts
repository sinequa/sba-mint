import { Component, computed, inject, input, signal } from "@angular/core";
import { TranslocoPipe, TranslocoService } from "@jsverse/transloco";
import { Article as A } from "@sinequa/atomic";
import { ApplicationService, SelectionService, SelectionStore } from "@sinequa/atomic-angular";
import { ButtonComponent, cn } from "@sinequa/galactik";
// the sheet, the breakpoint service and the icons have no galactik equivalent yet
// (see GALACTIK_TOKENS_MIGRATION.md): only the way they are dressed is migrated here.
import { BreakpointObserverService, SheetComponent, SheetService, XMarkIcon } from "@sinequa/ui";
import { PreviewComponent } from "./preview";
import { PreviewContentComponent } from "./preview-content/preview-content";

type Article = A & {
  [key: string]: string[] | undefined;
};

/**
 * `Sheet Previewer` component to display article previews in a side sheet.
 * It adapts its layout based on the device type (mobile or desktop).
 * - On mobile devices, it shows a header with the article title and uses the PreviewContentComponent for content.
 * - On desktop devices, it uses the PreviewComponent for a more detailed view.
 * The sheet can be closed by the user, which clears the current article selection.
 * The component also updates the application title based on the article being previewed.
 *
 * Usage:
 * ```html
 * <sheet-previewer [position]="'left' | 'right'"></sheet-previewer>
 * ```
 * @param position - The side from which the sheet should appear ('left' or 'right'). Default is 'right'.
 *
 * Dependencies:
 * - ApplicationService: To set the application title.
 * - BreakpointObserverService: To determine if the device is mobile.
 * - SelectionService: To manage article selection.
 * - SelectionStore: To access the current article state.
 *
 * Example:
 * ```html
 * <sheet-previewer position="left"></sheet-previewer>
 * ```
 * This will display the sheet previewer on the left side of the screen.
 *
 * Note: Ensure that the necessary modules and components are imported in the parent module to use this component effectively.
 */
@Component({
  selector: "sheet-previewer",
  imports: [SheetComponent, PreviewContentComponent, PreviewComponent, ButtonComponent, XMarkIcon, TranslocoPipe],
  template: `
    <sheet [class]="sheetClass()" [open]="!!article()" (openChange)="handleChange($event)" [side]="position()">
      @if (article()) {
        @if (breakpointService.isMobile()) {
          <!-- A real heading rather than the <sheet-title> of @sinequa/ui, which is a bare custom
               element carrying no semantics — and whose only colour, text-foreground, comes from
               the removed theme.css. As a heading the document's name is announced as one, and it
               shows up when navigating by headings. -->
          <header class="flex items-center gap-(--spacing-2xs) border-b border-(--stroke-neutral-disabled) pb-(--spacing-2xs)">
            <h2 class="min-w-0 flex-1 truncate text-(length:--size-xl) font-semibold text-(--font-primary-base)">
              {{ article().title || ("pageTitle.preview" | transloco) }}
            </h2>

            <!-- Our own close button rather than [showCloseButton]: the library's is dressed
                 entirely in dead classes (bg-muted-foreground/30, text-muted, and a focus:ring-ring
                 that draws nothing, so it had no visible focus ring), and its label is a hard-coded
                 English "Close". -->
            <button variant="tertiary" size="sm" [iconOnly]="true" [attr.aria-label]="'close' | transloco" (click)="handleChange(false)">
              <xmark-icon />
            </button>
          </header>

          <!-- min-h-0: a flex item refuses to shrink below its content, and the preview would push
               past the bottom of the panel. The h-full it replaces did the same, ignoring the
               header above it. -->
          <preview-content class="min-h-0 flex-1" />
        } @else {
          <preview />
        }
      }
    </sheet>
  `
})
export class SheetPreviewerComponent {
  applicationService = inject(ApplicationService);
  breakpointService = inject(BreakpointObserverService);
  selectionStore = inject(SelectionStore);
  selectionService = inject(SelectionService);
  sheetService = inject(SheetService);
  private readonly transloco = inject(TranslocoService);

  position = input<"left" | "right">("right");

  extended = signal(false);

  /**
   * Sizing and layout of the panel. Its *surface* — background, text colour, border, shadow and
   * radius — lives in `css-overrides/sheet.css`: the classes `@sinequa/ui` paints `sheet-content`
   * with no longer emit anything, and a template class cannot beat all of them (see that file).
   */
  protected readonly sheetClass = computed(() =>
    cn(
      "max-w-full min-w-[75%]",
      // The mobile panel stacks a heading above the document, so it has to be a column; the desktop
      // one holds a single `<preview>` that manages its own layout, and gets no padding at all.
      // `--spacing-xl` is the 24px the library's own `p-6` applied, written as a token.
      this.breakpointService.isMobile() ? "flex w-full flex-col gap-(--spacing-2xs) p-(--spacing-xl)" : "p-0"
    )
  );

  article = computed(() => {
    const article = this.selectionStore.article?.();
    if (article) {
      // Fallback for untitled documents — translated so the tab title never stays English in a
      // French/German interface (RGAA 8.6).
      this.applicationService.setTitle(article.title || this.transloco.translate("pageTitle.preview"));
    }
    return article as Article;
  });

  handleChange(open: boolean) {
    // trigger the animation of the sheet closing before clearing the article
    this.sheetService.setOpen(open);

    if (!open) {
      setTimeout(() => {
        this.selectionService.clearCurrentArticle();
      }, 200);
    }
  }
}
