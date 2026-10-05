import { ChangeDetectionStrategy, Component, computed, effect, inject } from "@angular/core";
import { Router, RouterLink, RouterLinkActive } from "@angular/router";
import { TranslocoPipe } from "@jsverse/transloco";
import { AppStore, KeyboardShortcutsService } from "@sinequa/atomic-angular";
import { TooltipDirective } from "@sinequa/ui";
import { RobotIcon, SIDEBAR_REF, SidebarItemDirective, SidebarItemLabelDirective } from "@sinequa/galactik";
import { injectCurrentUrl } from "../../core/utils/routing";
import { NAV_SHORTCUTS } from "@core/navigation-shortcuts";
import { AgentSidebarSlotComponent } from "./agent-sidebar-slot";
import { AGENT_INSTANCE_ID_VALUE } from "./agent.constants";

/**
 * The agent's entry of the global navigation. It must NOT import `@sinequa/agent`: the library is
 * lazy-loaded with the `/chat` route, and this component is part of the initial bundle. The
 * sub-entries (new chat, chat search) therefore live in `SidebarGroupAgentActionsComponent`,
 * mounted through `<app-agent-sidebar-slot>` once the route is up.
 */
@Component({
  selector: "app-sidebar-group-agent",
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
  @if (allowAgent()) {
    @let agent = 'agent' | transloco;
    <!-- Agent parent entry (mirrors the Search parent entry). -->
    <!-- La valeur traduite, et non la chaîne « agent » écrite en dur : c'était le nom de la CLÉ qui
         était exposé, jamais traduit. Il passait sous le radar des sondes parce que le paquet
         français contient « Agent » — l'orthographe est la même, la faute pas moins.
         (Pas de backtick dans ce commentaire : le gabarit est une chaîne à gabarit.) -->
    <a
      sidebarItem
      [tooltip]="isCollapsed() ? agent : ''"
      tooltip-position="right"
      routerLink="/chat/new"
      routerLinkActive
      [ariaCurrentWhenActive]="'page'"
      [attr.aria-keyshortcuts]="combo">
      <RobotIcon aria-hidden="true" />
      <span sidebarItemLabel>{{ agent }}</span>
    </a>

    <!-- Sub-entries, only while on the agent route (mirrors the Search widgets pattern).
         The saved-chats history is rendered separately so it gets its own scroll region (like the demo). -->
    @if (isAgentRoute()) {
      <app-agent-sidebar-slot kind="actions" />
    }
  }
  `,
  imports: [
    SidebarItemDirective,
    SidebarItemLabelDirective,
    TooltipDirective,
    RouterLink,
    RouterLinkActive,
    TranslocoPipe,
    RobotIcon,
    AgentSidebarSlotComponent
  ],
  host: {
    class: "contents"
  }
})
export class SidebarGroupAgentComponent {
  private readonly appStore = inject(AppStore);
  private readonly router = inject(Router);
  private readonly shortcuts = inject(KeyboardShortcutsService);

  private readonly currentUrl = injectCurrentUrl();
  private readonly sidebar = inject(SIDEBAR_REF, { optional: true });
  protected readonly isCollapsed = computed(() => this.sidebar?.collapsed() ?? false);

  protected readonly allowAgent = computed(() => !!this.appStore.isAgentAllowed(AGENT_INSTANCE_ID_VALUE));

  /** Its place in the application's global navigation family — see `navigation-shortcuts.ts`. */
  protected readonly combo = NAV_SHORTCUTS.agent;

  /** True while on the agent feature (route prefix `/chat`) — gates the sub-entries. */
  readonly isAgentRoute = computed(() => this.currentUrl()?.startsWith("/chat") ?? false);

  constructor() {
    // Alt+4 goes to `/chat/new`, the destination of the entry above — not to `/chat`, which only
    // redirects. Registered from an effect because `ShortcutDefinition` carries no "disabled" flag and
    // the help dialog lists what is registered: where no agent is configured, the shortcut must not
    // exist rather than exist and do nothing. `allowAgent` is route-independent, so unlike the
    // assistant entry it can be used as-is.
    effect(onCleanup => {
      if (!this.allowAgent()) return;
      const handle = this.shortcuts.register({
        combo: this.combo,
        labelKey: "agent",
        categoryKey: "shortcuts.navigation",
        run: () => void this.router.navigate(["/chat/new"])
      });
      onCleanup(() => handle.unregister());
    });
  }
}
