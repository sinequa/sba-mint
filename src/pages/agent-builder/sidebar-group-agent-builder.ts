import { ChangeDetectionStrategy, Component, effect, inject } from "@angular/core";
import { Router, RouterLink, RouterLinkActive } from "@angular/router";
import { TranslocoPipe } from "@jsverse/transloco";
import { KeyboardShortcutsService } from "@sinequa/atomic-angular";
import { SidebarItemDirective, SidebarItemLabelDirective, SparklesIcon, TooltipDirective } from "@sinequa/galactik";
import { AppModeService } from "@core/app-mode.service";
import { NAV_SHORTCUTS } from "@core/navigation-shortcuts";

/**
 * The Agent Builder's entry of the global navigation, shown only when the license makes the Agent store
 * available (`features.isAvailable.agentStore`).
 *
 * It must NOT import `@sinequa/agent-builder` nor `@sinequa/agent`: the libraries are lazy-loaded with the
 * `/agents` route, and this component is part of the initial bundle — hence a galactik icon rather than the
 * library's `AgentIcon`.
 */
@Component({
  selector: "app-sidebar-group-agent-builder",
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    @if (available()) {
      @let agentBuilder = "agentBuilder" | transloco;
      <a
        sidebarItem
        [tooltip]="agentBuilder + ' (' + combo + ')'" tooltipPosition="right"
        routerLink="/agents"
        routerLinkActive
        [ariaCurrentWhenActive]="'page'"
        [attr.aria-keyshortcuts]="combo">
        <SparklesIcon aria-hidden="true" />
        <span sidebarItemLabel>{{ agentBuilder }}</span>
      </a>
    }
  `,
  imports: [TooltipDirective, SidebarItemDirective, SidebarItemLabelDirective, RouterLink, RouterLinkActive, TranslocoPipe, SparklesIcon],
  host: {
    class: "contents"
  }
})
export class SidebarGroupAgentBuilderComponent {
  private readonly router = inject(Router);
  private readonly shortcuts = inject(KeyboardShortcutsService);

  protected readonly available = inject(AppModeService).agentBuilderEnabled;

  /** Its place in the application's global navigation family — see `navigation-shortcuts.ts`. */
  protected readonly combo = NAV_SHORTCUTS.agentBuilder;

  constructor() {
    // Registered from an effect because `ShortcutDefinition` carries no "disabled" flag and the help dialog
    // lists what is registered: where the Agent store is not available, the shortcut must not exist rather
    // than exist and do nothing (same reasoning as Alt+A in `sidebar-group-agent`).
    effect(onCleanup => {
      if (!this.available()) return;
      const handle = this.shortcuts.register({
        combo: this.combo,
        labelKey: "agentBuilder",
        categoryKey: "shortcuts.navigation",
        run: () => void this.router.navigateByUrl("/agents")
      });
      onCleanup(() => handle.unregister());
    });
  }
}
