import { Component, computed, DestroyRef, effect, inject, linkedSignal, signal, untracked, viewChild } from "@angular/core";
import { toSignal } from "@angular/core/rxjs-interop";
import { NavigationEnd, Router, RouterLink, RouterLinkActive } from "@angular/router";
import { AgentSidebarSlotComponent, SidebarGroupAgentComponent } from "@pages/agent";
import { SidebarGroupNavigationComponent } from "./sidebar-group-navigation";
import { SidebarUserMenuComponent } from "./sidebar-user-menu";
import { provideTranslocoScope, TranslocoPipe, TranslocoService } from "@jsverse/transloco";
import { AppStore, KeyboardShortcutsService, PrincipalStore, UserProfileService } from "@sinequa/atomic-angular";
import {
  AvatarComponent,
  AvatarFallbackComponent,
  AvatarImageComponent,
  ArrowUpRightFromSquareIcon,
  GearIcon,
  ListIcon,
  PanelLeftIcon,
  QuestionCircleIcon,
  SidebarComponent,
  SidebarContentDirective,
  SidebarFooterDirective,
  SidebarHeaderDirective,
  SidebarItemDirective,
  SidebarItemLabelDirective,
  SidebarTriggerDirective,
  TooltipDirective,
  UserIcon
} from "@sinequa/galactik";
import { filter } from "rxjs";
import { injectLogoAlt } from "@core/composables/inject-logo-alt";
import { injectSidebarCollapsed } from "@core/composables/inject-sidebar-collapsed";
import { adminUrl, helpUrl } from "@core/utils/external-links";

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
    TooltipDirective,
    ArrowUpRightFromSquareIcon,
    AvatarComponent,
    AvatarFallbackComponent,
    SidebarGroupNavigationComponent,
    SidebarGroupAgentComponent,
    AgentSidebarSlotComponent,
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
    <Sidebar [(collapsed)]="collapsed" style="--sidebar-width-icon: 4rem" [aria-label]="'navigation' | transloco">
      <div sidebarHeader class="px-3 pt-6">
        <div class="flex items-center justify-between group-data-[collapsed=true]:justify-center">
          <img
            class="h-8 w-32 object-contain object-left group-data-[collapsed=true]:hidden content-(--logo-sidebar)"
            [alt]="logoAlt()"
            [attr.aria-label]="logoAlt()" />
          <div class="logo-collapse-container relative hidden size-8 items-center justify-center group-data-[collapsed=true]:flex">
            <!-- Décoratif : le logo de la société, dont le nom est porté par l'image de l'état déplié ; l'élément
                 informatif de l'état replié est le bouton qui déplie la barre. -->
            <div class="logo-small size-8 bg-contain bg-center bg-no-repeat transition-opacity" style="background-image: var(--logo-small)" aria-hidden="true"></div>
            <!-- Le nom accessible vient d'un vrai texte masqué visuellement (sr-only), pas d'un aria-label :
                 sans CSS, il reste affiché (RGAA 10.2), au lieu du « Toggle Sidebar » anglais que la
                 librairie donnait par défaut. Chacun de ces deux déclencheurs n'est rendu que dans
                 l'état où son verbe s'applique ; l'infobulle double le texte pour les voyants. -->
            <button
              type="button"
              sidebarTrigger
              [tooltip]="'openSidebar' | transloco" tooltipPosition="right">
              <PanelLeftIcon aria-hidden="true" />
              <span class="sr-only">{{ "openSidebar" | transloco }}</span>
            </button>
          </div>
          <!-- hover:/active: retint with the sidebar's own accent, not a generic neutral one: this
               button sits directly on the dark --sidebar surface, and a generic hover token resolves
               to roughly the same tone as --sidebar-foreground here — the icon would vanish into its
               own hover background. -->
          <button
            type="button"
            sidebarTrigger
            [tooltip]="'closeSidebar' | transloco" tooltipPosition="right"
            class="flex size-8 shrink-0 cursor-pointer items-center justify-center rounded-(--radius-xs) border-0 bg-transparent p-0 hover:bg-(--sidebar-accent) hover:text-(--sidebar-accent-foreground) active:bg-(--sidebar-active) group-data-[collapsed=true]:hidden">
            <PanelLeftIcon aria-hidden="true" />
            <span class="sr-only">{{ "closeSidebar" | transloco }}</span>
          </button>
        </div>
      </div>

      <nav sidebarContent [attr.aria-label]="'navigation' | transloco">
        <!-- main navigation menu -->
        <app-sidebar-group-navigation>
          <!-- agents and worksets menu -->
          <app-sidebar-group-agent />
        </app-sidebar-group-navigation>

        <!-- Agent saved-chats history: its own scroll region below the fixed navigation
             (only rendered on the agent route). -->
        <app-agent-sidebar-slot kind="history" />
      </nav>

      <div sidebarFooter class="px-3 py-6">
        @if (isAdminOrDelegatedAdmin()) {
          @let administration = "administration" | transloco;
          <button type="button" sidebarItem [tooltip]="isCollapsed() ? administration : ''" tooltipPosition="right" (click)="openAdmin()">
            <GearIcon aria-hidden="true" />
            <span sidebarItemLabel>{{ administration }} <span class="sr-only">{{ "opensInNewWindow" | transloco }}</span></span>
            <ArrowUpRightFromSquareIcon class="ms-auto size-(--icon-xs) shrink-0 group-data-[collapsed=true]:hidden" aria-hidden="true" />
          </button>
        }
        @let help = "help" | transloco;
        <button type="button" sidebarItem [tooltip]="isCollapsed() ? help : ''" tooltipPosition="right" (click)="openHelp()">
          <QuestionCircleIcon aria-hidden="true" />
          <span sidebarItemLabel>{{ help }} <span class="sr-only">{{ "opensInNewWindow" | transloco }}</span></span>
          <ArrowUpRightFromSquareIcon class="ms-auto size-(--icon-xs) shrink-0 group-data-[collapsed=true]:hidden" aria-hidden="true" />
        </button>

        <!-- The site map, RGAA 12.1's second navigation system. Placed here, in the footer, it sits
             at the same spot on every page, which is what 12.2 asks of a navigation system. -->
        @let sitemap = "sitemap" | transloco;
        <a sidebarItem routerLink="/sitemap" routerLinkActive [ariaCurrentWhenActive]="'page'" [tooltip]="isCollapsed() ? sitemap : ''" tooltipPosition="right">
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

  /** Persisted in a `sidebar_state` cookie (1 week) — the name and lifetime the legacy sidebar
   * service used, kept identical so an existing user's preference survives the migration. */
  protected readonly collapsed = injectSidebarCollapsed();
  protected readonly logoAlt = injectLogoAlt();

  constructor() {
    // `untracked` around `close()` is load-bearing, not stylistic: Angular's dependency tracking
    // follows the CALL STACK, not lexical scope — `Sidebar.close()` itself reads `mobileSheet()` and,
    // through it, `Sheet.isOpen()`, and since it runs synchronously inside this effect, both become
    // tracked dependencies of THIS effect too. Without `untracked`, opening the drawer by ANY means
    // (this trigger, Ctrl/Cmd+B, the internal desktop-style trigger) sets `isOpen` to `true`, which
    // re-dirties this very effect — its next flush (the same tick, since a click always schedules
    // one in a zoneless app) re-reads `isMobile()` (still `true`) and calls `close()` again,
    // instantly undoing the open. Measured: the drawer opened for a single frame before vanishing,
    // on every click, regardless of viewport width or navigation state.
    effect(() => {
      this.navigationEnd();
      const sidebar = this.sidebarRef();
      if (sidebar.isMobile()) untracked(() => sidebar.close());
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
    window.open(helpUrl(this.transloco.getActiveLang()), "_blank", "noopener");
  }

  openAdmin() {
    window.open(adminUrl(), "_blank", "noopener");
  }
}
