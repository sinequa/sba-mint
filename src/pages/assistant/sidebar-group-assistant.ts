import { Component, computed, effect, inject, signal } from "@angular/core";
import { Router, RouterLink, RouterLinkActive } from "@angular/router";
import { TranslocoPipe } from "@jsverse/transloco";
import { AppStore, KeyboardShortcutsService } from "@sinequa/atomic-angular";
import { TooltipDirective } from "@sinequa/ui";
import { SIDEBAR_REF, SidebarItemDirective, SidebarItemLabelDirective } from "@sinequa/galactik";
import { CommentIcon } from "@sinequa/galactik/icons";
import { NAV_SHORTCUTS } from "@core/navigation-shortcuts";

@Component({
  selector: "app-sidebar-group-assistant",
  template: `
    @if (allowAI()) {
      <a
        sidebarItem
        [tooltip]="isCollapsed() ? ('chats' | transloco) : ''"
        tooltip-position="right"
        routerLink="/assistant"
        routerLinkActive
        [ariaCurrentWhenActive]="'page'"
        [attr.aria-keyshortcuts]="combo">
        <CommentIcon aria-hidden="true" />
        <span sidebarItemLabel>{{ "chats" | transloco }}</span>
      </a>
    }
  `,
  imports: [SidebarItemDirective, SidebarItemLabelDirective, RouterLink, RouterLinkActive, TooltipDirective, TranslocoPipe, CommentIcon],
  host: {
    class: "contents"
  }
})
export class SidebarGroupAssistantComponent {
  private readonly router = inject(Router);
  private readonly appStore = inject(AppStore);
  private readonly shortcuts = inject(KeyboardShortcutsService);

  private readonly sidebar = inject(SIDEBAR_REF, { optional: true });
  readonly isCollapsed = computed(() => this.sidebar?.collapsed() ?? false);

  readonly instanceId = signal("standalone-assistant");

  /** Its place in the application's global navigation family — see `navigation-shortcuts.ts`. */
  protected readonly combo = NAV_SHORTCUTS.assistant;

  /**
   * Whether the feature exists at all, independent of where the user currently is.
   *
   * Split out of `allowAI` because the shortcut must follow THIS and not the rendered entry: the entry
   * hides itself on the assistant page, and a combination that disappeared on its own destination
   * would be a shortcut that works on some pages only — the very drift the fixed numbering avoids.
   * Navigating to the route you are already on is a harmless no-op.
   */
  protected readonly assistantAllowed = computed(() => !!this.appStore.isAssistantAllowed(this.instanceId()));

  protected readonly allowAI = computed(() => {
    return !this.router.url.startsWith("/assistant") && this.assistantAllowed();
  });

  constructor() {
    // Registered from an effect rather than once in the constructor: `ShortcutDefinition` has no
    // "disabled" flag, and the shortcut help dialog lists what is registered — so an application
    // without an assistant must not have the entry at all, rather than one that runs nothing.
    effect(onCleanup => {
      if (!this.assistantAllowed()) return;
      const handle = this.shortcuts.register({
        combo: this.combo,
        labelKey: "chats",
        categoryKey: "shortcuts.navigation",
        run: () => void this.router.navigate(["/assistant"])
      });
      onCleanup(() => handle.unregister());
    });
  }
}
