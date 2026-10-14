import { Component, DestroyRef, inject, input, output, signal } from "@angular/core";
import { TranslocoPipe } from "@jsverse/transloco";
import { Article } from "@sinequa/atomic";
import { AdvancedSearchTabs, focusWhenReady } from "@sinequa/atomic-angular";
import { ButtonComponent, MagnifyingGlassIcon, PanelRightIcon, TabComponent, TabListComponent, TabsComponent, TooltipDirective } from "@sinequa/galactik";

/**
 * Find sidebar of the expanded preview: search inside the document and jump between documents.
 *
 * It collapses into a 44px icon rail rather than a lone floating button: each icon reopens the
 * panel straight onto its tab, the way the app sidebar behaves (collapsible="icon").
 */
@Component({
  selector: "preview-sidebar",
  imports: [
    ButtonComponent,
    TranslocoPipe,
    AdvancedSearchTabs,
    PanelRightIcon,
    MagnifyingGlassIcon,
    TabsComponent,
    TabListComponent,
    TabComponent,
    TooltipDirective
  ],
  templateUrl: "./preview-sidebar.html",
  // Rail and sidebar are SIBLINGS toggled with [hidden], never @if. The width switch is deliberately
  // not animated: transitioning it would reflow the iframe on every frame, which is what froze the UI
  // on large documents (ES-31592).
  host: { "[class]": "'flex min-h-0 shrink-0 ' + (expanded() ? 'w-1/3' : 'w-(--row-height-lg)')" }
})
export class PreviewSidebarComponent {
  private readonly destroyRef = inject(DestroyRef);

  readonly article = input.required<Article>();
  /** A document picked in the sidebar (a similar document, say): the host decides what opening means. */
  readonly selected = output<Article>();

  /** The tabs on offer. Like `<preview-tabs>`, the bar is only rendered when there is a choice to make. */
  protected readonly tabs: "find"[] = ["find"];
  protected readonly activeTab = signal<"find">("find");
  protected readonly expanded = signal(true);

  /**
   * Mirrors the TabList's selection into {@link activeTab}. `selectedTab` is a model of
   * @angular/aria/tabs holding the selected tab's `value`, so it is typed `string | undefined`;
   * `undefined` is ignored: the sidebar always shows its panel.
   */
  protected onSelectedTabChange(value: string | undefined): void {
    if (value === "find") this.activeTab.set(value);
  }

  /**
   * Toggles the side panel and, on expand, moves the focus into it. `focusWhenReady` rather than a
   * bare `focus()`: the panel is revealed by change detection, so its first control is not focusable
   * yet at this point.
   */
  protected toggle(): void {
    const expanding = !this.expanded();
    this.expanded.set(expanding);
    if (!expanding) return;

    focusWhenReady(() => document.querySelector<HTMLElement>("#preview-sidebar button, #preview-sidebar [tabindex]:not([tabindex='-1'])"), "#preview-sidebar", {
      destroyRef: this.destroyRef
    });
  }

  /** Rail entry: reopens the sidebar straight onto the requested tab. */
  protected openOn(tab: "find"): void {
    this.activeTab.set(tab);
    this.expanded.set(true);
  }
}
