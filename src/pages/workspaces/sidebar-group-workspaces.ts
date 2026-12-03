import { ChangeDetectionStrategy, Component, effect, inject } from "@angular/core";
import { Router, RouterLink, RouterLinkActive } from "@angular/router";
import { TranslocoPipe } from "@jsverse/transloco";
import { KeyboardShortcutsService } from "@sinequa/atomic-angular";
import { FilesIcon, SidebarItemDirective, SidebarItemLabelDirective, TooltipDirective } from "@sinequa/galactik";
import { AppModeService } from "@core/app-mode.service";
import { NAV_SHORTCUTS } from "@core/navigation-shortcuts";

/**
 * The Workspaces entry of the global navigation, shown only where `AppModeService.workspacesEnabled` allows it.
 *
 * Not exported by `index.ts`: that file pulls in the page, which is lazy-loaded with its route, while this
 * component is part of the initial bundle (the sidebar).
 */
@Component({
  selector: "app-sidebar-group-workspaces",
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    @if (available()) {
      @let workspaces = "workspaces" | transloco;
      <a
        sidebarItem
        [tooltip]="workspaces + ' (' + combo + ')'" tooltipPosition="right"
        routerLink="/workspaces"
        [attr.aria-keyshortcuts]="combo"
        routerLinkActive
        [ariaCurrentWhenActive]="'page'">
        <FilesIcon aria-hidden="true" />
        <span sidebarItemLabel>{{ workspaces }}</span>
      </a>
    }
  `,
  imports: [TooltipDirective, SidebarItemDirective, SidebarItemLabelDirective, RouterLink, RouterLinkActive, TranslocoPipe, FilesIcon],
  host: {
    class: "contents"
  }
})
export class SidebarGroupWorkspacesComponent {
  private readonly router = inject(Router);
  private readonly shortcuts = inject(KeyboardShortcutsService);

  protected readonly available = inject(AppModeService).workspacesEnabled;

  /** Its place in the application's global navigation family — see `navigation-shortcuts.ts`. */
  protected readonly combo = NAV_SHORTCUTS.workspaces;

  constructor() {
    // Registered from an effect: the shortcut must not exist where the entry does not (the help dialog lists
    // what is registered).
    effect(onCleanup => {
      if (!this.available()) return;
      const handle = this.shortcuts.register({
        combo: this.combo,
        labelKey: "workspaces",
        categoryKey: "shortcuts.navigation",
        run: () => void this.router.navigateByUrl("/workspaces")
      });
      onCleanup(() => handle.unregister());
    });
  }
}
