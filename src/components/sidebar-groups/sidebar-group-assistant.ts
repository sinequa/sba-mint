import { Component, computed, inject, signal } from "@angular/core";
import { RouterLink, RouterLinkActive } from "@angular/router";
import { TranslocoPipe } from "@jsverse/transloco";
import { AppStore } from "@sinequa/atomic-angular";
import { CommentIcon, SidebarMenuButtonComponent, SidebarMenuComponent, SidebarMenuItemComponent, TooltipDirective, useSidebar } from "@sinequa/ui";

@Component({
  selector: "app-sidebar-group-assistant",
  template: `
    @if(allowAI()) {
    <sidebar-menu>
      <sidebar-menu-item aria-label="Chats" class="group-data-[collapsible=icon]:items-center">
        <sidebar-menu-button
          aria-hidden
          [tooltip]="isCollapsed() ? ('chats' | transloco) : ''" tooltip-position="right"
          class="text-lg"
          routerLink="/assistant"
          routerLinkActive="active"
          #rlaAssistant="routerLinkActive"
          [attr.data-active]="rlaAssistant.isActive || null">
          <comment-icon />
          <span class="text-sm">{{ 'chats' | transloco }}</span>
        </sidebar-menu-button>
        <a
          class="sr-only"
          routerLink="/assistant"
          routerLinkActive="active"
          #rlaAssistant="routerLinkActive"
          [attr.aria-label]="'chats' | transloco"
          [attr.data-active]="rlaAssistant.isActive || null">
          {{ 'chats' | transloco }}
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
  private readonly appStore = inject(AppStore);

  readonly sidebar = useSidebar();
  readonly isCollapsed = computed(() => this.sidebar.state() === "collapsed");

  readonly instanceId = signal("standalone-assistant");

  // Signals only: a non-reactive `router.url` check here made the computed drop its store dependency
  // when re-evaluated on /assistant (user override), so "Chats" never came back. On /assistant the item
  // stays visible, highlighted by `routerLinkActive`.
  protected readonly allowAI = computed(() => !!this.appStore.isAssistantAllowed(this.instanceId()));
}
