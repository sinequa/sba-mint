import { Component, computed, DestroyRef, effect, inject, linkedSignal, signal, viewChild } from "@angular/core";
import { toSignal } from "@angular/core/rxjs-interop";
import { NavigationEnd, Router, RouterLink, RouterLinkActive } from "@angular/router";
import { SidebarGroupAgentComponent, SidebarGroupAgentHistoryComponent } from "@pages/agent";
import { SidebarGroupAssistantComponent } from "@pages/assistant/sidebar-group-assistant";
import { SidebarGroupNavigationComponent } from "./sidebar-group-navigation";
import { SidebarUserMenuComponent } from "./sidebar-user-menu";
import { provideTranslocoScope, TranslocoPipe, TranslocoService } from "@jsverse/transloco";
import { getHelpIndexUrl } from "@sinequa/atomic";
import { AppStore, KeyboardShortcutsService, PrincipalStore, UserProfileService } from "@sinequa/atomic-angular";
import {
  AvatarComponent,
  AvatarFallbackComponent,
  AvatarImageComponent,
  SidebarComponent,
  SidebarContentDirective,
  SidebarFooterDirective,
  SidebarHeaderDirective,
  SidebarItemDirective,
  SidebarItemLabelDirective,
  SidebarTriggerDirective
} from "@sinequa/galactik";
import { GearIcon, ListIcon, PanelLeftIcon, QuestionCircleIcon, UserIcon } from "@sinequa/galactik/icons";
import { TooltipDirective } from "@sinequa/ui";
import { filter } from "rxjs";
import { injectSidebarCollapsed } from "@core/composables/inject-sidebar-collapsed";

@Component({
  selector: "app-sidebar",
  imports: [
    SidebarComponent,
    SidebarHeaderDirective,
    SidebarContentDirective,
    SidebarFooterDirective,
    SidebarItemDirective,
    SidebarItemLabelDirective,
    SidebarTriggerDirective,
    AvatarComponent,
    AvatarFallbackComponent,
    TooltipDirective,
    SidebarGroupNavigationComponent,
    SidebarGroupAgentComponent,
    SidebarGroupAgentHistoryComponent,
    SidebarGroupAssistantComponent,
    AvatarImageComponent,
    UserIcon,
    GearIcon,
    ListIcon,
    QuestionCircleIcon,
    PanelLeftIcon,
    RouterLink,
    RouterLinkActive,
    TranslocoPipe,
    SidebarUserMenuComponent
  ],
  template: `
    <Sidebar [(collapsed)]="collapsed" style="--sidebar-width-icon: 4rem" [attr.aria-label]="'navigation' | transloco">
      <div sidebarHeader class="px-3 pt-6">
        <div class="flex items-center justify-between group-data-[collapsed=true]:justify-center">
          <img class="h-8 w-32 object-contain object-left group-data-[collapsed=true]:hidden content-[var(--logo-sidebar)/var(--logo-alt-text)]" alt="Logo Sinequa by ChapsVision" />
          <div class="logo-collapse-container relative hidden size-8 items-center justify-center group-data-[collapsed=true]:flex">
            <div class="logo-small size-8 bg-contain bg-center bg-no-repeat transition-opacity" style="background-image: var(--logo-small)"></div>
            <!-- Le nom accessible reprend l'intitulé visible de l'infobulle, au lieu du « Toggle
                 Sidebar » anglais que la librairie donne par défaut : chacun de ces deux
                 déclencheurs n'est rendu que dans l'état où son verbe s'applique. -->
            <button
              type="button"
              sidebarTrigger
              [tooltip]="'openSidebar' | transloco"
              tooltip-position="right"
              [attr.aria-label]="'openSidebar' | transloco">
              <PanelLeftIcon />
            </button>
          </div>
          <!-- hover:/active: retint with the sidebar's own accent, not a generic neutral one: this
               button sits directly on the dark --sidebar surface, and a generic hover token resolves
               to roughly the same tone as --sidebar-foreground here — the icon would vanish into its
               own hover background. -->
          <button
            type="button"
            sidebarTrigger
            [tooltip]="'closeSidebar' | transloco"
            tooltip-position="right"
            class="flex size-8 shrink-0 cursor-pointer items-center justify-center rounded-(--radius-xs) border-0 bg-transparent p-0 hover:bg-(--sidebar-accent) hover:text-(--sidebar-accent-foreground) active:bg-(--sidebar-active) group-data-[collapsed=true]:hidden"
            [attr.aria-label]="'closeSidebar' | transloco">
            <PanelLeftIcon />
          </button>
        </div>
      </div>

      <nav sidebarContent [attr.aria-label]="'navigation' | transloco">
        <!-- main navigation menu -->
        <app-sidebar-group-navigation>
          <!-- assistant menu -->
          <app-sidebar-group-assistant />

          <!-- agents and worksets menu -->
          <app-sidebar-group-agent />
        </app-sidebar-group-navigation>

        <!-- Agent saved-chats history: its own scroll region below the fixed navigation
             (only rendered on the agent route). -->
        <app-sidebar-group-agent-history />
      </nav>

      <div sidebarFooter class="px-3 py-6">
        @if (isAdminOrDelegatedAdmin()) {
          @let administration = "administration" | transloco;
          <button type="button" sidebarItem [tooltip]="isCollapsed() ? administration : ''" tooltip-position="right" (click)="openAdmin()">
            <GearIcon aria-hidden="true" />
            <span sidebarItemLabel>{{ administration }}</span>
          </button>
        }
        @let help = "help" | transloco;
        <button type="button" sidebarItem [tooltip]="isCollapsed() ? help : ''" tooltip-position="right" (click)="openHelp()">
          <QuestionCircleIcon aria-hidden="true" />
          <span sidebarItemLabel>{{ help }}</span>
        </button>

        <!-- The site map, RGAA 12.1's second navigation system. Placed here, in the footer, it sits
             at the same spot on every page, which is what 12.2 asks of a navigation system. -->
        @let sitemap = "sitemap" | transloco;
        <a sidebarItem routerLink="/sitemap" routerLinkActive [ariaCurrentWhenActive]="'page'" [tooltip]="isCollapsed() ? sitemap : ''" tooltip-position="right">
          <ListIcon aria-hidden="true" />
          <span sidebarItemLabel>{{ sitemap }}</span>
        </a>

        @if (isAdminOrDelegatedAdmin()) {
          <sidebar-user-menu-content [aria-label]="fullname() || email()">
            <Avatar aria-hidden="true" size="medium" class="bg-(--sidebar-avatar) text-(--sidebar-avatar-foreground)">
              <AvatarImage [src]="profilePhoto()" width="44" height="44" alt="" />
              <AvatarFallback class="bg-(--sidebar-avatar) text-(--sidebar-avatar-foreground)">
                @if (initials()) {
                  <span>{{ initials() }}</span>
                } @else {
                  <UserIcon />
                }
              </AvatarFallback>
            </Avatar>

            <div class="grid flex-1 text-left text-sm leading-tight group-data-[collapsed=true]:sr-only">
              <span class="truncate font-medium">{{ fullname() }}</span>
              <span class="truncate text-xs">{{ email() }}</span>
            </div>
          </sidebar-user-menu-content>
        } @else {
          <div class="flex h-(--row-height-md) items-center gap-(--spacing-2xs) px-(--spacing-2xs)">
            <Avatar aria-hidden="true" size="medium" class="bg-(--sidebar-avatar) text-(--sidebar-avatar-foreground)">
              <AvatarImage [src]="profilePhoto()" width="44" height="44" alt="" />
              <AvatarFallback class="bg-(--sidebar-avatar) text-(--sidebar-avatar-foreground)">
                @if (initials()) {
                  <span>{{ initials() }}</span>
                } @else {
                  <UserIcon />
                }
              </AvatarFallback>
            </Avatar>

            <div class="grid flex-1 text-left text-sm leading-tight group-data-[collapsed=true]:sr-only">
              <span class="truncate font-medium">{{ fullname() }}</span>
              <span class="truncate text-xs">{{ email() }}</span>
            </div>
          </div>
        }
      </div>
    </Sidebar>
  `,
  providers: [provideTranslocoScope("bookmarks", "searches", "collections", "alerts", "sort-selector", "article", "filters")]
})
export class MainSidebarComponent {
  private readonly transloco = inject(TranslocoService);
  private readonly userProfileService = inject(UserProfileService);
  private readonly shortcuts = inject(KeyboardShortcutsService);
  private readonly navigationEnd = toSignal(inject(Router).events.pipe(filter(e => e instanceof NavigationEnd)));

  /** Exposed so `AppComponent` can reach this `<Sidebar>` from OUTSIDE its own component subtree
   * (the mobile header's own trigger sits in `app.html`, a sibling of `<nav><app-sidebar/></nav>`,
   * not a descendant of `<Sidebar>` — `SIDEBAR_REF` only flows down the tree it's projected into). */
  readonly sidebarRef = viewChild.required(SidebarComponent);

  /** Persisted the same way the previous `@sinequa/ui` `SidebarService` did: a `sidebar_state`
   * cookie, 1 week — kept identical so an existing user's preference survives the migration. */
  protected readonly collapsed = injectSidebarCollapsed();

  constructor() {
    effect(() => {
      this.navigationEnd();
      const sidebar = this.sidebarRef();
      if (sidebar.isMobile()) sidebar.close();
    });

    // Ctrl+B / Cmd+B toggles the sidebar — same shortcut the previous SidebarService registered
    // internally; the new Sidebar persists nothing on its own, so Mint owns the registration too.
    this.shortcuts.register(
      {
        combo: ["Control+b", "Meta+b"],
        labelKey: "shortcuts.toggleSidebar",
        categoryKey: "shortcuts.navigation",
        global: true,
        run: () => this.sidebarRef().toggle()
      },
      { destroyRef: inject(DestroyRef) }
    );
  }

  readonly principal = inject(PrincipalStore);
  readonly appStore = inject(AppStore);

  isAdminOrDelegatedAdmin = signal(true);

  readonly isCollapsed = computed(() => this.collapsed());

  readonly email = computed(() => this.principal.email());
  readonly fullname = computed(() => (this.principal.fullName() ? this.principal.fullName() : this.principal.name()));

  readonly enabledUserProfile = computed(() => this.appStore.general()?.features?.userProfile?.enabled);
  protected userProfileResource = this.userProfileService.getUserProfile(!this.enabledUserProfile() ? signal(undefined) : this.principal.userId);
  readonly userProfile = linkedSignal(() => {
    if (this.userProfileResource.hasValue()) {
      return this.userProfileResource.value();
    }
    return undefined;
  });
  readonly profilePhoto = computed(() => this.userProfile()?.data.profilePhoto || "");
  readonly initials = computed(() => {
    const fullName = this.userProfile()?.data?.fullName;
    if (!fullName) return this.principal.initials();

    return fullName
      .split(" ")
      .map(word => word[0].toUpperCase())
      .join("");
  });

  openHelp() {
    const url = getHelpIndexUrl(this.transloco.getActiveLang(), {
      folder: "mint-search",
      path: "/r/_sinequa/webpackages/help",
      indexFile: "olh-index.html",
      useLocale: true,
      useLocaleAsPrefix: true
    });
    window.open(url, "_blank", "noopener");
  }

  openAdmin() {
    window.open(`${window.location.origin}/admin`, "_blank", "noopener");
  }
}
