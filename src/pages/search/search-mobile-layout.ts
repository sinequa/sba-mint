import { NgTemplateOutlet } from "@angular/common";
import { Component, inject, input, TemplateRef, viewChild } from "@angular/core";
import { SearchOverviewComponent } from "@pages/assistant";
import { SheetPreviewerComponent } from "@shared/preview/sheet-previewer";
import { TranslocoPipe } from "@jsverse/transloco";
import { BreakpointObserverService } from "@sinequa/galactik";
import { SearchActionsComponent } from "./search-actions";
import { injectSearchLayoutState } from "./search-layout-state";
import { cn } from "cn";

@Component({
  selector: "app-search-mobile-layout",
  imports: [NgTemplateOutlet, SearchOverviewComponent, SheetPreviewerComponent, SearchActionsComponent, TranslocoPipe],
  templateUrl: "./search-mobile-layout.html"
})
export class SearchMobileLayoutComponent {
  cn = cn;

  protected readonly state = injectSearchLayoutState();
  // true-mobile (768px) threshold: the global fixed header this component's parent projects
  // search-with-autocomplete into (via HeaderExtrasService) is itself md:hidden.
  protected readonly breakpointService = inject(BreakpointObserverService);

  zoneSkipLinksTemplate = input.required<TemplateRef<unknown>>();
  headerSearchTemplate = input.required<TemplateRef<unknown>>();
  categoriesZoneTemplate = input.required<TemplateRef<unknown>>();
  resultsListTemplate = input.required<TemplateRef<unknown>>();

  readonly overview = viewChild(SearchOverviewComponent);
}
