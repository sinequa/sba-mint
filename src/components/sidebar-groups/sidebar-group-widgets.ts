import { NgComponentOutlet } from "@angular/common";
import { Component, computed, inject, signal, Type } from "@angular/core";
import { takeUntilDestroyed, toSignal } from "@angular/core/rxjs-interop";
import { EventType, NavigationEnd, Router, RouterLink, RouterLinkActive } from "@angular/router";
import { TranslocoPipe } from "@jsverse/transloco";
import { AlertsComponent, BookmarksComponent, CollectionsComponent, RecentSearchesComponent, SavedSearchesComponent } from "@sinequa/atomic-angular";
import { PopoverDirective } from "@sinequa/galactik";
import {
  ArrowUpRightFromSquareIcon,
  BellIcon,
  BookmarkIcon,
  BreakpointObserverService,
  HistoryIcon,
  InboxIcon,
  SidebarGroupComponent,
  SidebarGroupContentComponent,
  SidebarGroupLabelComponent,
  SidebarMenuActionComponent,
  SidebarMenuButtonComponent,
  SidebarMenuComponent,
  SidebarMenuItemComponent,
  SidebarService,
  StarIcon,
  TooltipDirective,
  useSidebar
} from "@sinequa/ui";
import { filter, map, startWith } from "rxjs";

export type NavbarMenu = {
  name: string;
  display: string;
  icon: Type<unknown>;
  routerLink?: string;
  keepOnMouseLeave?: boolean;
  component: Type<unknown>;
};

// Per-instance unique id linking each widget trigger (`popovertarget`) to its
// native popover (`id`) — this sidebar group can be mounted several times per page.
let widgetsSidebarGroupUid = 0;

/**
 * Widgets sidebar group component
 * Usage:
 * ```html
 * <widgets-sidebar-group></widgets-sidebar-group>
 * ```
 * This component displays a sidebar group containing various widget menus such as recent searches,
 * bookmarks, collections, saved searches, and alerts. Each menu item can either navigate to a dedicated route
 * or open a dropdown/popover with the corresponding component based on the device type (mobile or desktop).
 *
 */
@Component({
  selector: "widgets-sidebar-group,app-sidebar-group-widgets",
  template: `
    @if (showWidgetsGroup()) {
      <sidebar-group>
        <sidebar-group-label>Widgets</sidebar-group-label>
        <sidebar-group-content>
          <sidebar-menu>
            @for (menu of menus(); track menu.name) {
              @let isMobile = breakpointService.isMobile();
              @let popoverId = "widget-popover-" + widgetsUid + "-" + menu.name;
              <sidebar-menu-item [attr.aria-label]="menu.display | transloco" class="group-data-[collapsible=icon]:items-center">
                @if (isMobile) {
                  <!-- On mobile, navigate to a dedicated route -->
                  @if (menu.name !== "alerts") {
                    <sidebar-menu-button
                      aria-hidden="true" tabindex="-1"
                      class="text-lg rounded-(--radius-sm)"
                      [routerLink]="menu.routerLink"
                      routerLinkActive="active"
                      #rla="routerLinkActive"
                      [attr.data-active]="rla.isActive || null"
                      [attr.aria-label]="menu.display | transloco">
                      <span [tooltip]="isCollapsed() ? (menu.display | transloco) : ''" tooltip-position="right" aria-hidden="true">
                        <ng-container *ngComponentOutlet="menu.icon" />
                      </span>
                      <span class="text-sm">{{ menu.display | transloco }}</span>
                    </sidebar-menu-button>
                    <a
                      class="sr-only"
                      [routerLink]="menu.routerLink"
                      routerLinkActive="active"
                      #rlaLink="routerLinkActive"
                      ariaCurrentWhenActive="page"
                      [attr.data-active]="rlaLink.isActive || null"
                      [attr.aria-label]="menu.display | transloco">
                      {{ menu.display | transloco }}
                    </a>
                  }
                } @else if (menu.name === "alerts") {
                  <sidebar-menu-button
                    class="text-lg w-full rounded-(--radius-sm) border-neutral-300"
                    [attr.popovertarget]="popoverId"
                    (click)="popoverRef.toggle()">
                    <span [tooltip]="isCollapsed() ? (menu.display | transloco) : ''" tooltip-position="right" aria-hidden="true">
                      <ng-container *ngComponentOutlet="menu.icon" />
                    </span>
                    <span class="text-sm">{{ menu.display | transloco }}</span>
                  </sidebar-menu-button>
                  <div
                    popover
                    #popoverRef="popover"
                    [id]="popoverId"
                    placement="right-start"
                    [offset]="8"
                    class="w-95 max-w-md min-w-sm z-(--z-popover,10) p-3 shadow-(--shadow-1) rounded-(--radius-sm) border border-(--stroke-neutral-disabled) bg-(--bg-neutral-white) text-(--font-primary-base)">
                    <ng-container [ngComponentOutlet]="menu.component"></ng-container>
                  </div>
                } @else {
                  <sidebar-menu-button
                    class="text-lg w-full rounded-(--radius-sm) border-neutral-300"
                    [attr.data-active]="rla.isActive || null"
                    [attr.popovertarget]="popoverId"
                    (click)="popoverRef.toggle()">
                    <span [tooltip]="isCollapsed() ? (menu.display | transloco) : ''" tooltip-position="right" aria-hidden="true">
                      <ng-container *ngComponentOutlet="menu.icon" />
                    </span>
                    <span class="text-sm">{{ menu.display | transloco }}</span>
                  </sidebar-menu-button>
                  <div
                    dropdown
                    #popoverRef="dropdown"
                    [id]="popoverId"
                    placement="right-start"
                    [offset]="8"
                    class="w-95 max-w-md min-w-sm z-(--z-dropdown,10) p-3 shadow-(--shadow-1) rounded-(--radius-sm) border border-(--stroke-neutral-disabled) bg-(--bg-neutral-white) text-(--font-primary-base)">
                    <ng-container [ngComponentOutlet]="menu.component"></ng-container>
                  </div>
                  <sidebar-menu-action [routerLink]="menu.routerLink" routerLinkActive="active" #rla="routerLinkActive">
                    <arrow-up-right-from-square-icon aria-hidden="true" />
                    <span class="sr-only">{{ "moveTo" | transloco: { target: menu.display | transloco } }}</span>
                  </sidebar-menu-action>
                }
              </sidebar-menu-item>
            }
          </sidebar-menu>
        </sidebar-group-content>
      </sidebar-group>
    }
  `,
  imports: [
    TranslocoPipe,
    TooltipDirective,
    RouterLink,
    RouterLinkActive,
    SidebarMenuComponent,
    SidebarMenuItemComponent,
    SidebarMenuButtonComponent,
    NgComponentOutlet,
    PopoverDirective,
    SidebarGroupComponent,
    SidebarGroupLabelComponent,
    SidebarGroupContentComponent,
    SidebarMenuActionComponent,
    ArrowUpRightFromSquareIcon
  ]
})
export class WidgetsSidebarGroupComponent {
  /** Unique id prefix disambiguating this component's popover ids from other mounted instances. */
  protected readonly widgetsUid = widgetsSidebarGroupUid++;

  protected readonly menus = signal<NavbarMenu[]>([
    {
      name: "recent-searches",
      display: "searches.recent.label",
      icon: HistoryIcon,
      routerLink: "/widgets/recent-searches",
      component: RecentSearchesComponent
    },
    {
      name: "bookmarks",
      display: "bookmarks.label",
      icon: BookmarkIcon,
      routerLink: "/widgets/bookmarks",
      component: BookmarksComponent
    },
    {
      name: "collections",
      display: "collections.label",
      icon: InboxIcon,
      routerLink: "/widgets/collections",
      component: CollectionsComponent
    },
    {
      name: "saved-searches",
      display: "searches.saved.label",
      icon: StarIcon,
      routerLink: "/widgets/saved-searches",
      component: SavedSearchesComponent
    },
    { name: "alerts", display: "alerts.label", icon: BellIcon, component: AlertsComponent }
  ]);

  private readonly router = inject(Router);
  protected readonly breakpointService = inject(BreakpointObserverService);
  private readonly sidebarService = inject(SidebarService);
  private readonly sidebar = useSidebar();
  protected readonly isCollapsed = computed(() => this.sidebar.state() === "collapsed");

  constructor() {
    // Close the sidebar in mobile after navigation
    this.router.events
      .pipe(
        filter(e => e.type === EventType.NavigationEnd),
        takeUntilDestroyed()
      )
      .subscribe(() => {
        if (this.breakpointService.isMobile()) {
          this.sidebarService.setOpenMobile(false);
        }
      });
  }

  private readonly currentUrl = toSignal(
    this.router.events.pipe(
      filter(e => e instanceof NavigationEnd),
      map(() => this.router.url),
      startWith(this.router.url)
    )
  );

  readonly showWidgetsGroup = computed(() => {
    const url = this.currentUrl() ?? "";
    return url.startsWith("/search") || url.startsWith("/widgets");
  });
}
