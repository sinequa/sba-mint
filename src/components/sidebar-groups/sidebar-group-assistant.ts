import { Component, computed, effect, inject, signal } from "@angular/core";
import { Router, RouterLink, RouterLinkActive } from "@angular/router";
import { TranslocoPipe } from "@jsverse/transloco";
import { AppStore, KeyboardShortcutsService } from "@sinequa/atomic-angular";
import { CommentIcon, SidebarMenuButtonComponent, SidebarMenuComponent, SidebarMenuItemComponent, TooltipDirective, useSidebar } from "@sinequa/ui";
import { NAV_SHORTCUTS } from "./navigation-shortcuts";

@Component({
  selector: "app-sidebar-group-assistant",
  template: `
    @if (allowAI()) {
      <sidebar-menu>
        <sidebar-menu-item aria-label="Chats" class="group-data-[collapsible=icon]:items-center">
          <sidebar-menu-button
            aria-hidden="true" tabindex="-1"
            [tooltip]="isCollapsed() ? ('chats' | transloco) : ''"
            tooltip-position="right"
            class="text-lg rounded-(--radius-sm)"
            routerLink="/assistant"
            routerLinkActive="active"
            #rlaAssistant="routerLinkActive"
            [attr.data-active]="rlaAssistant.isActive || null">
            <comment-icon aria-hidden="true" />
            <span class="text-sm">{{ "chats" | transloco }}</span>
          </sidebar-menu-button>
          <a
            class="sr-only"
            routerLink="/assistant"
            routerLinkActive="active"
            #rlaAssistantLink="routerLinkActive"
            [attr.aria-label]="'chats' | transloco"
            [attr.aria-keyshortcuts]="combo"
            [attr.data-active]="rlaAssistantLink.isActive || null">
            {{ "chats" | transloco }}
          </a>
        </sidebar-menu-item>
      </sidebar-menu>
    }
  `,
  imports: [
    SidebarMenuComponent,
    SidebarMenuItemComponent,
    SidebarMenuButtonComponent,
    RouterLink,
    RouterLinkActive,
    TooltipDirective,
    TranslocoPipe,
    CommentIcon
  ]
})
export class SidebarGroupAssistantComponent {
  private readonly router = inject(Router);
  private readonly appStore = inject(AppStore);
  private readonly shortcuts = inject(KeyboardShortcutsService);

  readonly sidebar = useSidebar();
  readonly isCollapsed = computed(() => this.sidebar.state() === "collapsed");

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
