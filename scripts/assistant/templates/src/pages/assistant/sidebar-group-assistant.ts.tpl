import { Component, computed, effect, inject, signal } from "@angular/core";
import { Router, RouterLink, RouterLinkActive } from "@angular/router";
import { TranslocoPipe } from "@jsverse/transloco";
import { AppStore, KeyboardShortcutsService } from "@sinequa/atomic-angular";
import { CommentIcon, SIDEBAR_REF, SidebarItemDirective, SidebarItemLabelDirective } from "@sinequa/galactik";
import { NAV_SHORTCUTS } from "@core/navigation-shortcuts";

@Component({
  selector: "app-sidebar-group-assistant",
  template: `
    @if (assistantAllowed()) {
      <a
        sidebarItem
        [title]="isCollapsed() ? ('pageTitle.assistant' | transloco) : ''"
        routerLink="/assistant"
        routerLinkActive
        [ariaCurrentWhenActive]="'page'"
        [attr.aria-keyshortcuts]="combo">
        <CommentIcon aria-hidden="true" />
        <span sidebarItemLabel>{{ "pageTitle.assistant" | transloco }}</span>
      </a>
    }
  `,
  imports: [SidebarItemDirective, SidebarItemLabelDirective, RouterLink, RouterLinkActive, TranslocoPipe, CommentIcon],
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
   * Whether the feature exists at all. The entry stays visible on the assistant page itself (it
   * carries `aria-current="page"` there) so that it never moves or disappears under the user, and
   * the shortcut follows the same condition: a combination must work on every page or on none.
   * Navigating to the route you are already on is a harmless no-op.
   */
  protected readonly assistantAllowed = computed(() => !!this.appStore.isAssistantAllowed(this.instanceId()));

  constructor() {
    // Registered from an effect rather than once in the constructor: `ShortcutDefinition` has no
    // "disabled" flag, and the shortcut help dialog lists what is registered — so an application
    // without an assistant must not have the entry at all, rather than one that runs nothing.
    effect(onCleanup => {
      if (!this.assistantAllowed()) return;
      const handle = this.shortcuts.register({
        combo: this.combo,
        labelKey: "pageTitle.assistant",
        categoryKey: "shortcuts.navigation",
        run: () => void this.router.navigate(["/assistant"])
      });
      onCleanup(() => handle.unregister());
    });
  }
}
