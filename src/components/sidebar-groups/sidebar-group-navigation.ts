import { Component, computed } from "@angular/core";
import { RouterLink, RouterLinkActive } from "@angular/router";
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
import { injectCurrentUrl } from "../../utils/routing";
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
              [attr.data-active]="rlaHomeLink.isActive || null"
              [attr.aria-label]="'home' | transloco">
              {{ "home" | transloco }}
            </a>
          </sidebar-menu-item>

          @if (!isSearchRoute()) {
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
                queryParamsHandling="preserve"
                [attr.data-active]="rlaSearchLink.isActive || null"
                [attr.aria-label]="'search' | transloco">
                {{ "search" | transloco }}
              </a>
            </sidebar-menu-item>
          }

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
}
