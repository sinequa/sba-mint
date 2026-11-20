import { ChangeDetectionStrategy, Component, computed, effect, inject } from "@angular/core";
import { Router } from "@angular/router";
import { KeyboardShortcutsService } from "@sinequa/atomic-angular";
import { injectCurrentUrl } from "../../core/utils/routing";
import { AppModeService } from "@core/app-mode.service";
import { NAV_SHORTCUTS } from "@core/navigation-shortcuts";
import { AgentSidebarSlotComponent } from "./agent-sidebar-slot";

/**
 * The agent's group of the global navigation (sub-entries only, no parent entry). It must NOT import `@sinequa/agent`: the library is
 * lazy-loaded with the `/chat` route, and this component is part of the initial bundle. The
 * sub-entries (new chat, chat search) therefore live in `SidebarGroupAgentActionsComponent`,
 * mounted through `<app-agent-sidebar-slot>` once the route is up.
 */
@Component({
  selector: "app-sidebar-group-agent",
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
  @if (allowAgent()) {
    <!-- No parent "Agent" entry any more: only the sub-entries (new chat, chat search…) remain, shown
         while on the agent route. The saved-chats history is rendered separately so it gets its own
         scroll region (like the demo). -->
    @if (isAgentRoute()) {
      <app-agent-sidebar-slot kind="actions" />
    }
  }
  `,
  imports: [AgentSidebarSlotComponent],
  host: {
    class: "contents"
  }
})
export class SidebarGroupAgentComponent {
  private readonly appMode = inject(AppModeService);
  private readonly router = inject(Router);
  private readonly shortcuts = inject(KeyboardShortcutsService);

  private readonly currentUrl = injectCurrentUrl();

  protected readonly allowAgent = this.appMode.chatEnabled;

  /** Its place in the application's global navigation family — see `navigation-shortcuts.ts`. */
  protected readonly combo = NAV_SHORTCUTS.agent;

  /** True while on the agent feature (route prefix `/chat`) — gates the sub-entries. */
  readonly isAgentRoute = computed(() => this.currentUrl()?.startsWith("/chat") ?? false);

  constructor() {
    // Alt+A goes to `/chat/new`, the destination of the entry above — not to `/chat`, which only
    // redirects. Registered from an effect because `ShortcutDefinition` carries no "disabled" flag and
    // the help dialog lists what is registered: where no agent is configured, the shortcut must not
    // exist rather than exist and do nothing.
    effect(onCleanup => {
      if (!this.allowAgent()) return;
      const handle = this.shortcuts.register({
        combo: this.combo,
        labelKey: "agents",
        categoryKey: "shortcuts.navigation",
        run: () => void this.router.navigate(["/chat/new"])
      });
      onCleanup(() => handle.unregister());
    });
  }
}
