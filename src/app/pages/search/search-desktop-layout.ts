import { NgTemplateOutlet } from "@angular/common";
import { Component, input, TemplateRef, viewChild } from "@angular/core";
import { SearchOverviewComponent } from "@components/assistant-overview";
import { PreviewComponent } from "@components/preview/preview";
import { SearchWithAutocompleteComponent } from "@components/search/search-with-autocomplete";
import { TranslocoPipe } from "@jsverse/transloco";
import { FiltersBarComponent } from "@sinequa/atomic-angular";
import { ButtonComponent, cn } from "@sinequa/galactik";
import { FilterIcon } from "@sinequa/ui";
import { SearchActionsComponent } from "./search-actions";
import { injectSearchLayoutState } from "./search-layout-state";

@Component({
  selector: "app-search-desktop-layout",
  imports: [
    NgTemplateOutlet,
    SearchOverviewComponent,
    PreviewComponent,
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
         isMobile() branch. */
      .main-column {
        --main-column-max-width: 56rem;

        max-width: var(--main-column-max-width);
        transition: max-width 300ms ease-out;
      }

      @media (min-width: 80rem) {
        .main-column {
          --main-column-max-width: 64rem;
        }
      }

      /* two classes, so it outranks the breakpoint rule above whatever the source order */
      .main-column.with-preview {
        --main-column-max-width: 50%;
      }

      @media (prefers-reduced-motion: reduce) {
        .main-column {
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

  zoneSkipLinksTemplate = input.required<TemplateRef<unknown>>();
  categoriesZoneTemplate = input.required<TemplateRef<unknown>>();
  filtersDrawerTemplate = input.required<TemplateRef<unknown>>();
  resultsListTemplate = input.required<TemplateRef<unknown>>();

  readonly overview = viewChild(SearchOverviewComponent);
}
