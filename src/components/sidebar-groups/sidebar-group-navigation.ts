import { Component, computed, DestroyRef, inject } from "@angular/core";
import { Router, RouterLink, RouterLinkActive } from "@angular/router";
import { TranslocoPipe } from "@jsverse/transloco";
import {
  HomeIcon,
  MagnifyingGlassIcon,
  SidebarGroupComponent,
  SidebarGroupContentComponent,
  SidebarGroupLabelComponent,
  SidebarMenuButtonComponent,
  SidebarMenuComponent,
  SidebarMenuItemComponent,
  TooltipDirective,
  useSidebar
} from "@sinequa/ui";
import { KeyboardShortcutsService } from "@sinequa/atomic-angular";
import { injectCurrentUrl } from "../../core/utils/routing";
import { NAV_SHORTCUTS } from "./navigation-shortcuts";
import { WidgetsSidebarGroupComponent } from "./sidebar-group-widgets";

@Component({
  selector: "app-sidebar-group-navigation",
  template: `
    <sidebar-group class="shrink-0 px-3 py-3">
      <sidebar-group-label>Navigation</sidebar-group-label>
      <sidebar-group-content>
        <sidebar-menu>
          <sidebar-menu-item class="group-data-[collapsible=icon]:items-center">
            <sidebar-menu-button
              aria-hidden="true" tabindex="-1"
              [tooltip]="isCollapsed() ? ('home' | transloco) : ''"
              tooltip-position="right"
              class="text-lg rounded-(--radius-sm)"
              routerLink="/home"
              routerLinkActive="active"
              #rlaHome="routerLinkActive"
              [attr.data-active]="rlaHome.isActive || null">
              <home-icon aria-hidden="true" />
              <span class="text-sm">{{ "home" | transloco }}</span>
            </sidebar-menu-button>
            <a
              class="sr-only"
              routerLink="/home"
              routerLinkActive="active"
              #rlaHomeLink="routerLinkActive"
              ariaCurrentWhenActive="page"
              [attr.aria-keyshortcuts]="combos.home"
              [attr.data-active]="rlaHomeLink.isActive || null"
              [attr.aria-label]="'home' | transloco">
              {{ "home" | transloco }}
            </a>
          </sidebar-menu-item>

          <sidebar-menu-item class="group-data-[collapsible=icon]:items-center">
            <sidebar-menu-button
              aria-hidden="true" tabindex="-1"
              [tooltip]="isCollapsed() ? ('search' | transloco) : ''"
              tooltip-position="right"
              class="text-lg rounded-(--radius-sm)"
              routerLink="/search"
              routerLinkActive="active"
              #rlaSearch="routerLinkActive"
              queryParamsHandling="preserve"
              [attr.data-active]="rlaSearch.isActive || null">
              <magnifying-glass-icon aria-hidden="true" />
              <span class="text-sm">{{ "search" | transloco }}</span>
            </sidebar-menu-button>
            <a
              class="sr-only"
              routerLink="/search"
              routerLinkActive="active"
              #rlaSearchLink="routerLinkActive"
              ariaCurrentWhenActive="page"
              [attr.aria-keyshortcuts]="combos.search"
              queryParamsHandling="preserve"
              [attr.data-active]="rlaSearchLink.isActive || null"
              [attr.aria-label]="'search' | transloco">
              {{ "search" | transloco }}
            </a>
          </sidebar-menu-item>

          @if (isSearchRoute()) {
            <!-- other sidebar groups can be added here -->
            <app-sidebar-group-widgets />
          }

          <ng-content />
        </sidebar-menu>
      </sidebar-group-content>
    </sidebar-group>
  `,
  imports: [
    SidebarGroupComponent,
    SidebarGroupLabelComponent,
    SidebarGroupContentComponent,
    SidebarMenuComponent,
    SidebarMenuItemComponent,
    SidebarMenuButtonComponent,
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

  private readonly sidebar = useSidebar();
  protected readonly isCollapsed = computed(() => this.sidebar.state() === "collapsed");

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
