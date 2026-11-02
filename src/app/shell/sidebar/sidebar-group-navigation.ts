import { Component, computed, DestroyRef, inject } from "@angular/core";
import { Router, RouterLink, RouterLinkActive } from "@angular/router";
import { TranslocoPipe } from "@jsverse/transloco";
import {
  FolderIcon,
  HistoryIcon,
  PlusIcon,
  SIDEBAR_REF,
  SidebarGroupDirective,
  SidebarGroupLabelDirective,
  SidebarItemDirective,
  SidebarItemLabelDirective,
  TagComponent,
  TooltipDirective
} from "@sinequa/galactik";
import { KeyboardShortcutsService } from "@sinequa/atomic-angular";
import { NAV_SHORTCUTS } from "@core/navigation-shortcuts";
import { HistoryPanelService } from "../history-panel/history-panel.service";

@Component({
  selector: "app-sidebar-group-navigation",
  template: `
    <div sidebarGroup class="shrink-0 px-3 py-3">
      <span sidebarGroupLabel>{{ "navigationGroup" | transloco }}</span>

      @let newSearch = "newSearch" | transloco;
      <a
        sidebarItem
        [tooltip]="isCollapsed() ? newSearch : ''" tooltipPosition="right"
        routerLink="/home"
        routerLinkActive
        [ariaCurrentWhenActive]="'page'"
        [attr.aria-keyshortcuts]="combos.newSearch">
        <PlusIcon aria-hidden="true" />
        <span sidebarItemLabel>{{ newSearch }}</span>
        <span class="ms-auto text-xs opacity-70 group-data-[collapsed=true]:hidden" aria-hidden="true">{{ combos.newSearch }}</span>
      </a>

      <!-- An ACTION, not a destination: it opens the panel beside the sidebar, so it is a button that
           reports whether that panel is open. -->
      @let history = "history" | transloco;
      <button
        type="button"
        sidebarItem
        [tooltip]="isCollapsed() ? history : ''" tooltipPosition="right"
        [attr.aria-expanded]="historyPanel.open()"
        [attr.aria-keyshortcuts]="combos.history"
        class="aria-expanded:bg-(--sidebar-accent)"
        (click)="historyPanel.toggle()">
        <HistoryIcon aria-hidden="true" />
        <span sidebarItemLabel>{{ history }}</span>
        <span class="ms-auto text-xs opacity-70 group-data-[collapsed=true]:hidden" aria-hidden="true">{{ combos.history }}</span>
      </button>

      <!-- Not available yet: disabled is the sidebar item's own input, which makes it inert (aria-disabled)
           and takes it out of the tab order; the tag says why it does nothing. -->
      @let workspaces = "workspaces" | transloco;
      <button
        type="button"
        sidebarItem
        disabled
        [tooltip]="isCollapsed() ? workspaces : ''" tooltipPosition="right">
        <FolderIcon aria-hidden="true" />
        <span sidebarItemLabel>{{ workspaces }}</span>
        <Tag size="xs" scheme="grey" class="ms-auto group-data-[collapsed=true]:hidden">{{ "comingSoon" | transloco }}</Tag>
      </button>

      <ng-content />
    </div>
  `,
  imports: [
    SidebarGroupDirective,
    SidebarGroupLabelDirective,
    SidebarItemDirective,
    SidebarItemLabelDirective,
    TooltipDirective,
    RouterLink,
    RouterLinkActive,
    TranslocoPipe,
    PlusIcon,
    HistoryIcon,
    FolderIcon,
    TagComponent
  ],
  host: {
    class: "contents"
  }
})
export class SidebarGroupNavigationComponent {
  private readonly sidebar = inject(SIDEBAR_REF, { optional: true });
  protected readonly isCollapsed = computed(() => this.sidebar?.collapsed() ?? false);

  protected readonly historyPanel = inject(HistoryPanelService);

  private readonly router = inject(Router);
  private readonly shortcuts = inject(KeyboardShortcutsService);

  /** The navigation family, for the `aria-keyshortcuts` and the visible hint of the entries above. */
  protected readonly combos = NAV_SHORTCUTS;

  constructor() {
    // `Alt+<letter>` is the application's GLOBAL navigation family: the same combination means the same
    // action on every page, which is what makes a shortcut worth memorising. Page zones cycle with F6
    // instead, precisely so they do not claim it.
    //
    // Bound to the ACTIONS rather than to the rendered entries, so a shortcut exists on every page.
    // Navigating to the route you are already on is a harmless no-op.
    //
    // Only the unconditional entries are registered here. Alt+A (the agent) depends on the application's
    // configuration, so it is registered by the group that owns that configuration — `sidebar-group-agent`
    // — which keeps the availability test in one place. Workspaces is not available at all yet: its
    // combination is reserved in `navigation-shortcuts.ts` but nothing is registered, so the help dialog
    // does not list a shortcut that does nothing. The letters all come from `navigation-shortcuts.ts`, so
    // the whole family is still allocated in a single file.
    const destroyRef = inject(DestroyRef);
    this.shortcuts.register(
      { combo: NAV_SHORTCUTS.newSearch, labelKey: "newSearch", categoryKey: "shortcuts.navigation", run: () => void this.router.navigate(["/home"]) },
      { destroyRef }
    );
    this.shortcuts.register(
      { combo: NAV_SHORTCUTS.history, labelKey: "history", categoryKey: "shortcuts.navigation", run: () => this.historyPanel.toggle() },
      { destroyRef }
    );
  }
}
