import { NgTemplateOutlet } from "@angular/common";
import { Component, input, TemplateRef, viewChild } from "@angular/core";
import { SearchOverviewComponent } from "@pages/assistant";
import { PreviewComponent } from "@shared/preview/preview";
import { SheetPreviewerComponent } from "@shared/preview/sheet-previewer";
import { injectInlinePreviewBreakpoint } from "@core/composables/inject-inline-preview-breakpoint";
import { SearchWithAutocompleteComponent } from "./search-with-autocomplete";
import { TranslocoPipe } from "@jsverse/transloco";
import { FiltersBarComponent } from "@sinequa/atomic-angular";
import { ButtonComponent } from "@sinequa/galactik";
import { FilterIcon } from "@sinequa/ui";
import { SearchActionsComponent } from "./search-actions";
import { injectSearchLayoutState } from "./search-layout-state";
import { cn } from "cn";

@Component({
  selector: "app-search-desktop-layout",
  imports: [
    NgTemplateOutlet,
    SearchOverviewComponent,
    PreviewComponent,
    SheetPreviewerComponent,
    SearchWithAutocompleteComponent,
    SearchActionsComponent,
    FiltersBarComponent,
    ButtonComponent,
    FilterIcon,
    TranslocoPipe
  ],
  templateUrl: "./search-desktop-layout.html",
  styles: [
    `
      /* Main column width. Animating the old class swap was impossible: it went from
         "mx-auto max-w-5xl" to "grow w-[30%]", and max-width none/auto is not interpolable. A
         single max-width, always a length or a percentage, is — so the column slides instead of
         snapping. Only the >=64rem breakpoints matter here: below 1024px the template takes the
         isMobile() branch. The preview only pushes the column (with-preview) from 1800px, below
         which it opens in a sheet instead. */
      .search-row {
        --main-column-max-width: 56rem;
      }

      @media (min-width: 80rem) {
        .search-row {
          --main-column-max-width: 64rem;
        }
      }

      .main-column {
        max-width: var(--main-column-max-width);
        transition: max-width 300ms ease-out;
      }

      /* Columns 2+3 wrapper: 100% by default, the main column's max-width when the results are
         alone next to a persistent drawer (see the template). Animated like .main-column, both
         ends being lengths/percentages. */
      .columns-wrapper {
        max-width: 100%;
        transition: max-width 300ms ease-out;
      }

      .columns-wrapper.fit-main {
        max-width: var(--main-column-max-width);
      }

      /* two classes, so it outranks the breakpoint rule above whatever the source order */
      .main-column.with-preview {
        --main-column-max-width: 50%;
      }

      @media (prefers-reduced-motion: reduce) {
        .main-column,
        .columns-wrapper {
          transition-duration: 1ms;
        }
      }

      /* Preview enter/leave, driven by Angular's animate.enter / animate.leave: the leave
         animation is awaited before the element is removed from the DOM, which a bare @if
         could not do. The emulated encapsulation namespaces both the @keyframes and the
         animation-name that references them, so these names stay component-local. */
      @keyframes search-preview-in {
        from {
          opacity: 0;
          transform: translateX(1.5rem);
        }
        to {
          opacity: 1;
          transform: none;
        }
      }

      @keyframes search-preview-out {
        from {
          opacity: 1;
          transform: none;
        }
        to {
          opacity: 0;
          transform: translateX(1.5rem);
        }
      }

      .preview-enter {
        animation: search-preview-in 250ms ease-out;
      }

      .preview-leave {
        animation: search-preview-out 200ms ease-in forwards;
      }

      @media (prefers-reduced-motion: reduce) {
        .preview-enter,
        .preview-leave {
          animation-duration: 1ms;
        }
      }
    `
  ]
})
export class SearchDesktopLayoutComponent {
  cn = cn;

  protected readonly state = injectSearchLayoutState();
  protected readonly inlinePreview = injectInlinePreviewBreakpoint().isInlinePreview;

  zoneSkipLinksTemplate = input.required<TemplateRef<unknown>>();
  categoriesZoneTemplate = input.required<TemplateRef<unknown>>();
  filtersDrawerTemplate = input.required<TemplateRef<unknown>>();
  resultsListTemplate = input.required<TemplateRef<unknown>>();

  readonly overview = viewChild(SearchOverviewComponent);
}
