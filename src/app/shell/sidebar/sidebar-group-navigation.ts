import { Component, computed, DestroyRef, effect, inject, untracked } from "@angular/core";
import { takeUntilDestroyed } from "@angular/core/rxjs-interop";
import { NavigationCancel, NavigationEnd, NavigationError, NavigationSkipped, Router, RouterLink, RouterLinkActive } from "@angular/router";
import { TranslocoPipe } from "@jsverse/transloco";
import {
  FolderIcon,
  HistoryIcon,
  PlusIcon,
  SidebarGroupDirective,
  SidebarGroupLabelDirective,
  SidebarItemDirective,
  SidebarItemLabelDirective,
  TooltipDirective
} from "@sinequa/galactik";
import { KeyboardShortcutsService, QueryParamsStore, SelectionService } from "@sinequa/atomic-angular";
import { filter, take } from "rxjs";
import { AppModeService } from "@core/app-mode.service";
import { NAV_SHORTCUTS } from "@core/navigation-shortcuts";
import { injectCurrentUrl } from "@core/utils/routing";
import { HistoryPanelService } from "../history-panel/history-panel.service";

@Component({
  selector: "app-sidebar-group-navigation",
  template: `
    <div sidebarGroup class="shrink-0 px-3 py-3">
      <span sidebarGroupLabel>{{ "navigationGroup" | transloco }}</span>

      @if (appMode.searchEnabled()) {
        @let newSearch = "newSearch" | transloco;
        <a
          sidebarItem
          [tooltip]="newSearch + ' (' + combos.newSearch + ')'" tooltipPosition="right"
          [routerLink]="appMode.searchHomeUrl()"
          routerLinkActive
          [routerLinkActiveOptions]="{ exact: true }"
          [ariaCurrentWhenActive]="'page'"
          (click)="startNewSearch()"
          [attr.aria-keyshortcuts]="combos.newSearch">
          <PlusIcon aria-hidden="true" />
          <span sidebarItemLabel>{{ newSearch }}</span>
        </a>

        <!-- History and Collections only unfold inside the Search section (same pattern as the Agent entry). -->
        @if (isSearchRoute()) {
          <!-- An ACTION, not a destination: it opens the panel beside the sidebar, so it is a button that
               reports whether that panel is open. -->
          @let history = "history" | transloco;
          <button
            type="button"
            sidebarItem
            [tooltip]="history + ' (' + combos.history + ')'" tooltipPosition="right"
            [attr.aria-expanded]="historyPanel.open()"
            [attr.aria-keyshortcuts]="combos.history"
            class="aria-expanded:bg-(--sidebar-accent)"
            (click)="historyPanel.toggle()">
            <HistoryIcon aria-hidden="true" />
            <span sidebarItemLabel>{{ history }}</span>
          </button>

          <!-- Collections stand in for the workspaces (not available yet) until those replace them. -->
          @let collections = "collections" | transloco;
          <a
            sidebarItem
            [tooltip]="collections + ' (' + combos.collections + ')'" tooltipPosition="right"
            routerLink="/collections"
            [attr.aria-keyshortcuts]="combos.collections"
            routerLinkActive
            [ariaCurrentWhenActive]="'page'">
            <FolderIcon aria-hidden="true" />
            <span sidebarItemLabel>{{ collections }}</span>
          </a>
        }
      }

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
    FolderIcon
  ],
  host: {
    class: "contents"
  }
})
export class SidebarGroupNavigationComponent {
  protected readonly appMode = inject(AppModeService);
  protected readonly historyPanel = inject(HistoryPanelService);

  private readonly router = inject(Router);
  private readonly shortcuts = inject(KeyboardShortcutsService);
  private readonly queryParamsStore = inject(QueryParamsStore);
  private readonly selectionService = inject(SelectionService);
  private readonly destroyRef = inject(DestroyRef);
  private readonly currentUrl = injectCurrentUrl();

  /** True on the routes of the Search section (home, results, collections): gates the sub-entries. The search home is "/", or "/home" once "/" is taken by the chat. */
  protected readonly isSearchRoute = computed(() => {
    const path = (this.currentUrl() ?? "").split(/[?#]/)[0] || "/";
    return path === this.appMode.searchHomeUrl() || path.startsWith("/search") || path.startsWith("/collections");
  });

  /** The navigation family, for the `aria-keyshortcuts` and the tooltip of the entries above. */
  protected readonly combos = NAV_SHORTCUTS;

  /**
   * "New search": the user starts over, so what they were searching is dropped — the text and the filters (and the basket), with
   * the page, the tab and the sort that went with them — and the open preview, if any. The link navigates to the home page by itself; the store is emptied once
   * that page is shown, not before: the results page reacts to the store, and an empty query sent while it is still on screen
   * would raise the "empty search" notice. The field and the pills of the home page follow the store. Already on the home page,
   * there is nothing to wait for.
   */
  protected startNewSearch(): void {
    if (this.router.url.split("?")[0] === this.appMode.searchHomeUrl()) {
      this.clearSearch();
      return;
    }
    this.router.events
      .pipe(
        filter(
          event => event instanceof NavigationEnd || event instanceof NavigationCancel || event instanceof NavigationError || event instanceof NavigationSkipped
        ),
        take(1),
        takeUntilDestroyed(this.destroyRef)
      )
      .subscribe(event => {
        if (event instanceof NavigationEnd) this.clearSearch();
      });
  }

  private clearSearch(): void {
    this.queryParamsStore.patch({ text: "", filters: [], basket: undefined, page: undefined, tab: "", sort: "", id: "" }, undefined, { syncUrl: false });
    // Same pair as the close button of the preview: the selection survives the navigation otherwise, and the preview of the home
    // page (which follows it) would stay open — or come back — on top of the empty search. It also takes `id` out of the URL.
    this.selectionService.clearCurrentArticle();
  }

  constructor() {
    // The History entry disappears when leaving the section: do not leave its panel open without its button.
    effect(() => {
      if (!this.isSearchRoute()) untracked(() => this.historyPanel.close());
    });

    // `Alt+<letter>` is the application's GLOBAL navigation family: the same combination means the same
    // action on every page, which is what makes a shortcut worth memorising. Page zones cycle with F6
    // instead, precisely so they do not claim it.
    //
    // Bound to the ACTIONS rather than to the rendered entries, so a shortcut exists on every page.
    // Navigating to the route you are already on is a harmless no-op.
    //
    // Only the unconditional entries are registered here. Alt+A (the agent) depends on the application's
    // configuration, so it is registered by the group that owns that configuration — `sidebar-group-agent`
    // — which keeps the availability test in one place. The letters all come from `navigation-shortcuts.ts`,
    // so the whole family is allocated in a single file.
    // Each one exists only where its entry does (ES-33873): the help dialog lists what is registered.
    this.registerWhen(() => this.appMode.searchEnabled(), {
      combo: NAV_SHORTCUTS.newSearch,
      labelKey: "newSearch",
      categoryKey: "shortcuts.navigation",
      run: () => {
        this.startNewSearch();
        void this.router.navigateByUrl(this.appMode.searchHomeUrl());
      }
    });
    this.registerWhen(() => this.appMode.searchEnabled(), {
      combo: NAV_SHORTCUTS.history,
      labelKey: "history",
      categoryKey: "shortcuts.navigation",
      run: () => this.historyPanel.toggle()
    });
    this.registerWhen(() => this.appMode.searchEnabled(), {
      combo: NAV_SHORTCUTS.collections,
      labelKey: "collections",
      categoryKey: "shortcuts.navigation",
      run: () => void this.router.navigateByUrl("/collections")
    });
  }

  private registerWhen(enabled: () => boolean, definition: Parameters<KeyboardShortcutsService["register"]>[0]): void {
    effect(onCleanup => {
      if (!enabled()) return;
      const handle = this.shortcuts.register(definition);
      onCleanup(() => handle.unregister());
    });
  }
}
