import { Component, computed, DestroyRef, inject } from "@angular/core";
import { Router, RouterLink, RouterLinkActive } from "@angular/router";
import { TranslocoPipe } from "@jsverse/transloco";
import { TooltipDirective } from "@sinequa/ui";
import { SIDEBAR_REF, SidebarGroupDirective, SidebarGroupLabelDirective, SidebarItemDirective, SidebarItemLabelDirective } from "@sinequa/galactik";
import { HomeIcon, MagnifyingGlassIcon } from "@sinequa/galactik/icons";
import { KeyboardShortcutsService } from "@sinequa/atomic-angular";
import { injectCurrentUrl } from "@core/utils/routing";
import { NAV_SHORTCUTS } from "@core/navigation-shortcuts";
import { WidgetsSidebarGroupComponent } from "@pages/widgets";

@Component({
  selector: "app-sidebar-group-navigation",
  template: `
    <div sidebarGroup class="shrink-0 px-3 py-3">
      <span sidebarGroupLabel>Navigation</span>

      <a
        sidebarItem
        [tooltip]="isCollapsed() ? ('home' | transloco) : ''"
        tooltip-position="right"
        routerLink="/home"
        routerLinkActive
        [ariaCurrentWhenActive]="'page'"
        [attr.aria-keyshortcuts]="combos.home">
        <HomeIcon aria-hidden="true" />
        <span sidebarItemLabel>{{ "home" | transloco }}</span>
      </a>

      <a
        sidebarItem
        [tooltip]="isCollapsed() ? ('search' | transloco) : ''"
        tooltip-position="right"
        routerLink="/search"
        routerLinkActive
        [ariaCurrentWhenActive]="'page'"
        queryParamsHandling="preserve"
        [attr.aria-keyshortcuts]="combos.search">
        <MagnifyingGlassIcon aria-hidden="true" />
        <span sidebarItemLabel>{{ "search" | transloco }}</span>
      </a>

      @if (isSearchRoute()) {
        <!-- other sidebar groups can be added here -->
        <app-sidebar-group-widgets />
      }

      <ng-content />
    </div>
  `,
  imports: [
    SidebarGroupDirective,
    SidebarGroupLabelDirective,
    SidebarItemDirective,
    SidebarItemLabelDirective,
    RouterLink,
    RouterLinkActive,
    WidgetsSidebarGroupComponent,
    TranslocoPipe,
    TooltipDirective,
    HomeIcon,
    MagnifyingGlassIcon
  ],
  host: {
    class: "contents"
  }
})
export class SidebarGroupNavigationComponent {
  private readonly currentUrl = injectCurrentUrl();

  private readonly sidebar = inject(SIDEBAR_REF, { optional: true });
  protected readonly isCollapsed = computed(() => this.sidebar?.collapsed() ?? false);

  readonly isSearchRoute = computed(() => this.currentUrl()?.startsWith("/search") ?? false);

  private readonly router = inject(Router);
  private readonly shortcuts = inject(KeyboardShortcutsService);

  /** The navigation family, for the `aria-keyshortcuts` of the two links below. */
  protected readonly combos = NAV_SHORTCUTS;

  constructor() {
    // `Alt+<digit>` is the application's GLOBAL navigation family: the same combination means the same
    // destination on every page, which is what makes a shortcut worth memorising. Page zones cycle
    // with F6 instead, precisely so they do not claim it.
    //
    // Bound to the DESTINATIONS rather than to the rendered links: the search entry is hidden while
    // you are on the search page, so binding to the element would make Alt+2 exist on some pages only.
    // Navigating to the route you are already on is a harmless no-op.
    //
    // Only the two unconditional destinations are registered here. Alt+3 (the assistant) and Alt+4
    // (the agent) depend on the application's configuration, so each is registered by the group that
    // owns that configuration — `sidebar-group-assistant` and `sidebar-group-agent` — which keeps the
    // availability test in one place instead of copying it here. The digits themselves all come from
    // `navigation-shortcuts.ts`, so the whole family is still allocated in a single file.
    const destroyRef = inject(DestroyRef);
    for (const [combo, route, labelKey] of [
      [NAV_SHORTCUTS.home, "/home", "home"],
      [NAV_SHORTCUTS.search, "/search", "search"]
    ] as const) {
      this.shortcuts.register({ combo, labelKey, categoryKey: "shortcuts.navigation", run: () => void this.router.navigate([route]) }, { destroyRef });
    }
  }
}
