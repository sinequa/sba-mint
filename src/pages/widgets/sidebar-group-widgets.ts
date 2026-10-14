import { NgComponentOutlet } from "@angular/common";
import { Component, computed, inject, signal, Type } from "@angular/core";
import { takeUntilDestroyed, toSignal } from "@angular/core/rxjs-interop";
import { EventType, NavigationEnd, Router, RouterLink, RouterLinkActive } from "@angular/router";
import { TranslocoPipe } from "@jsverse/transloco";
import { AlertsComponent, BookmarksComponent, CollectionsComponent, RecentSearchesComponent, SavedSearchesComponent } from "@sinequa/atomic-angular";
import {
  ArrowUpRightFromSquareIcon,
  BellIcon,
  BookmarkIcon,
  BreakpointObserverService,
  HistoryIcon,
  InboxIcon,
  PopoverDirective,
  SIDEBAR_REF,
  SidebarGroupDirective,
  SidebarGroupLabelDirective,
  SidebarItemDirective,
  SidebarItemLabelDirective,
  StarIcon,
  TooltipDirective
} from "@sinequa/galactik";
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
 * The widgets entries of the sidebar. Exported because the site map reads the same list: a label or a
 * destination written in two places is a label that ends up different in one of them (RGAA 12.3).
 * `alerts` has no `routerLink`: it is a popover, not a page, so the site map leaves it out.
 */
export const WIDGET_MENUS: readonly NavbarMenu[] = [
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
];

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
      <div sidebarGroup>
        <span sidebarGroupLabel>{{ "widgets" | transloco }}</span>
        @for (menu of menus(); track menu.name) {
          @let isMobile = breakpointService.isMobile();
          @let popoverId = "widget-popover-" + widgetsUid + "-" + menu.name;
          @if (isMobile) {
            <!-- On mobile, navigate to a dedicated route -->
            @if (menu.name !== "alerts") {
              <a sidebarItem [routerLink]="menu.routerLink" routerLinkActive [ariaCurrentWhenActive]="'page'" [tooltip]="isCollapsed() ? (menu.display | transloco) : ''" tooltipPosition="right">
                <span aria-hidden="true">
                  <ng-container *ngComponentOutlet="menu.icon" />
                </span>
                <span sidebarItemLabel>{{ menu.display | transloco }}</span>
              </a>
            }
          } @else if (menu.name === "alerts") {
            <!-- popovertarget alone opens/closes it — PopoverDirective reacts to the resulting
                 native "toggle" event to position itself (see inject-popover.ts). A (click) handler
                 calling popoverRef.toggle() on top of that double-fires: the native invocation opens
                 it first, then the manual toggle() immediately closes it again on the same click. -->
            <button type="button" sidebarItem [attr.popovertarget]="popoverId" [tooltip]="isCollapsed() ? (menu.display | transloco) : ''" tooltipPosition="right">
              <span aria-hidden="true">
                <ng-container *ngComponentOutlet="menu.icon" />
              </span>
              <span sidebarItemLabel>{{ menu.display | transloco }}</span>
            </button>
            <div
              popover
              [id]="popoverId"
              placement="right-start"
              [offset]="8"
              class="w-95 max-w-md min-w-sm z-(--z-popover,10) p-3 shadow-(--shadow-1) rounded-(--radius-sm) border border-(--stroke-neutral-disabled) bg-(--bg-neutral-white) text-(--font-primary-base)">
              <ng-container [ngComponentOutlet]="menu.component"></ng-container>
            </div>
          } @else {
            <!-- No sidebarItem-on-a-button-containing-a-nested-link here: an interactive <a> cannot
                 live inside a <button> (invalid HTML, broken for mouse and keyboard alike). The old
                 library's sidebar-menu-item/sidebar-menu-action pair relied on a shared "relative"
                 wrapper for exactly this, so this row keeps one: the trigger button fills it
                 (sidebarItem's own layout classes), the "open in its own page" action is a sibling
                 <a>, absolutely positioned within it, not nested inside the button. -->
            <div class="relative">
              <button type="button" sidebarItem class="pr-8" [attr.aria-current]="rla.isActive ? 'page' : null" [attr.popovertarget]="popoverId" [tooltip]="isCollapsed() ? (menu.display | transloco) : ''" tooltipPosition="right">
                <span aria-hidden="true">
                  <ng-container *ngComponentOutlet="menu.icon" />
                </span>
                <span sidebarItemLabel>{{ menu.display | transloco }}</span>
              </button>
              <a
                [routerLink]="menu.routerLink"
                routerLinkActive
                #rla="routerLinkActive"
                class="absolute inset-y-0 right-0 z-10 flex w-[calc(var(--icon-xs)+var(--spacing-2xs)*2)] items-center justify-center rounded-(--sidebar-item-radius,var(--radius-sm)) hover:bg-(--sidebar-accent) hover:text-(--sidebar-accent-foreground) focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-(--sidebar-ring,var(--stroke-focus)) group-data-[collapsed=true]:hidden"
                [tooltip]="'moveTo' | transloco: { target: menu.display | transloco }"
                tooltipPosition="right">
                <ArrowUpRightFromSquareIcon class="size-(--icon-xs) shrink-0" aria-hidden="true" />
                <!-- real text, not only an aria-label: the name must survive without CSS (RGAA 10.2) -->
                <span class="sr-only">{{ "moveTo" | transloco: { target: menu.display | transloco } }}</span>
              </a>
            </div>
            <div
              dropdown
              [id]="popoverId"
              placement="right-start"
              [offset]="8"
              class="w-95 max-w-md min-w-sm z-(--z-dropdown,10) p-3 shadow-(--shadow-1) rounded-(--radius-sm) border border-(--stroke-neutral-disabled) bg-(--bg-neutral-white) text-(--font-primary-base)">
              <ng-container [ngComponentOutlet]="menu.component"></ng-container>
            </div>
          }
        }
      </div>
    }
  `,
  imports: [
    TranslocoPipe,
    RouterLink,
    RouterLinkActive,
    NgComponentOutlet,
    PopoverDirective,
    SidebarGroupDirective,
    SidebarGroupLabelDirective,
    SidebarItemDirective,
    SidebarItemLabelDirective,
    TooltipDirective,
    ArrowUpRightFromSquareIcon
  ]
})
export class WidgetsSidebarGroupComponent {
  /** Unique id prefix disambiguating this component's popover ids from other mounted instances. */
  protected readonly widgetsUid = widgetsSidebarGroupUid++;

  protected readonly menus = signal<NavbarMenu[]>([...WIDGET_MENUS]);

  private readonly router = inject(Router);
  protected readonly breakpointService = inject(BreakpointObserverService);
  private readonly sidebar = inject(SIDEBAR_REF, { optional: true });
  protected readonly isCollapsed = computed(() => this.sidebar?.collapsed() ?? false);

  constructor() {
    // Close the sidebar in mobile after navigation
    this.router.events
      .pipe(
        filter(e => e.type === EventType.NavigationEnd),
        takeUntilDestroyed()
      )
      .subscribe(() => {
        if (this.sidebar?.isMobile()) {
          this.sidebar.close();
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
