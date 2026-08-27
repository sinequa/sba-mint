import { Component, computed, effect, inject, linkedSignal, signal } from "@angular/core";
import { toSignal } from "@angular/core/rxjs-interop";
import { NavigationEnd, Router, RouterLink, RouterLinkActive } from "@angular/router";
import { SidebarGroupAgentComponent } from "@components/sidebar-groups/sidebar-group-agent";
import { SidebarGroupAgentHistoryComponent } from "@components/sidebar-groups/sidebar-group-agent-history";
import { SidebarGroupAssistantComponent } from "@components/sidebar-groups/sidebar-group-assistant";
import { SidebarGroupNavigationComponent } from "@components/sidebar-groups/sidebar-group-navigation";
import { SidebarUserMenuComponent } from "@components/sidebar-groups/sidebar-user-menu";
import { provideTranslocoScope, TranslocoPipe, TranslocoService } from "@jsverse/transloco";
import { getHelpIndexUrl } from "@sinequa/atomic";
import { AppStore, PrincipalStore, UserProfileService } from "@sinequa/atomic-angular";
import { AvatarComponent, AvatarFallbackComponent, AvatarImageComponent } from "@sinequa/galactik";
import {
  GearIcon,
  ListIcon,
  QuestionCircleIcon,
  Sidebar,
  SidebarContentComponent,
  SidebarFooterComponent,
  SidebarHeaderComponent,
  SidebarMenuButtonComponent,
  SidebarMenuComponent,
  SidebarMenuItemComponent,
  SidebarTriggerComponent,
  TooltipDirective,
  UserIcon,
  useSidebar
} from "@sinequa/ui";
import { filter } from "rxjs";

@Component({
  selector: "app-sidebar",
  imports: [
    Sidebar,
    SidebarHeaderComponent,
    SidebarContentComponent,
    SidebarFooterComponent,
    SidebarMenuButtonComponent,
    SidebarTriggerComponent,
    AvatarComponent,
    AvatarFallbackComponent,
    TooltipDirective,
    SidebarGroupNavigationComponent,
    SidebarGroupAgentComponent,
    SidebarGroupAgentHistoryComponent,
    SidebarGroupAssistantComponent,
    SidebarMenuComponent,
    SidebarMenuItemComponent,
    AvatarImageComponent,
    UserIcon,
    GearIcon,
    ListIcon,
    QuestionCircleIcon,
    RouterLink,
    RouterLinkActive,
    TranslocoPipe,
    SidebarUserMenuComponent
  ],
  template: `
    <!-- app-sidebar-sheet: plain marker class (not a Tailwind utility, so tailwind-merge never
         touches it), forwarded through Sidebar's sheetClass() onto the mobile drawer's
         <sheet-content> — lets css-overrides/sheet.css target that one sheet specifically. -->
    <sidebar collapsible="icon" class="app-sidebar-sheet h-full border-none">
      <sidebar-header class="px-3 pt-6">
        <div class="flex items-center justify-between group-data-[collapsible=icon]:justify-center">
          <img class="h-8 w-32 object-contain object-left group-data-[collapsible=icon]:hidden content-[var(--logo-sidebar)/var(--logo-alt-text)]" alt="Logo Sinequa by ChapsVision" />
          <div class="logo-collapse-container relative hidden size-8 items-center justify-center group-data-[collapsible=icon]:flex">
            <div class="logo-small size-8 bg-contain bg-center bg-no-repeat transition-opacity" style="background-image: var(--logo-small)"></div>
            <!-- Le nom accessible reprend l'intitulé visible de l'infobulle, au lieu du « Toggle
                 Sidebar » anglais que la librairie donne par défaut : chacun de ces deux
                 déclencheurs n'est rendu que dans l'état où son verbe s'applique. -->
            <sidebar-trigger [label]="'openSidebar' | transloco" [tooltip]="'openSidebar' | transloco" tooltip-position="right" />
          </div>
          <sidebar-trigger
            [label]="'closeSidebar' | transloco"
            [tooltip]="'closeSidebar' | transloco"
            tooltip-position="right"
            class="size-8 group-data-[collapsible=icon]:hidden" />
        </div>
      </sidebar-header>

      <!-- sidebar-scrollbar (src/styles.css): sidebar-content scrolls (overflow-auto) but ships no
           scrollbar styling, so it fell back to the browser's default bar — sized and coloured from
           color-scheme, i.e. light for the whole document in light theme, over a sidebar that is
           dark in both themes. Same utility as the saved-chats history below, on purpose. -->
      <sidebar-content class="sidebar-scrollbar">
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
      </sidebar-content>

      <sidebar-footer class="px-3 py-6">
        <sidebar-menu>
          @if (isAdminOrDelegatedAdmin()) {
            @let administration = "administration" | transloco;
            <sidebar-menu-item [attr.aria-label]="administration" class="group-data-[collapsible=icon]:items-center" (click)="openAdmin()">
              <sidebar-menu-button class="text-lg rounded-(--radius-sm)" [tooltip]="isCollapsed() ? administration : ''" tooltip-position="right">
                <gear-icon aria-hidden="true" />
                <span class="text-sm">{{ administration }}</span>
              </sidebar-menu-button>
            </sidebar-menu-item>
          }
          @let help = "help" | transloco;
          <sidebar-menu-item [attr.aria-label]="help" class="group-data-[collapsible=icon]:items-center" (click)="openHelp()">
            <sidebar-menu-button class="text-lg rounded-(--radius-sm)" [tooltip]="isCollapsed() ? help : ''" tooltip-position="right">
              <question-circle-icon />
              <span class="text-sm">{{ help }}</span>
            </sidebar-menu-button>
          </sidebar-menu-item>

          <!-- The site map, RGAA 12.1's second navigation system. Same shape as the entries of
               sidebar-group-navigation: sidebar-menu-button is a directive with an element selector, so
               it cannot be put on an anchor, and the visible row is therefore an aria-hidden button
               beside the real link. Placed here, in the footer, it sits at the same spot on every page,
               which is what 12.2 asks of a navigation system. -->
          @let sitemap = "sitemap" | transloco;
          <sidebar-menu-item class="group-data-[collapsible=icon]:items-center">
            <sidebar-menu-button
              aria-hidden="true"
              tabindex="-1"
              class="text-lg rounded-(--radius-sm)"
              routerLink="/sitemap"
              routerLinkActive="active"
              #rlaSitemap="routerLinkActive"
              [tooltip]="isCollapsed() ? sitemap : ''"
              tooltip-position="right"
              [attr.data-active]="rlaSitemap.isActive || null">
              <list-icon aria-hidden="true" />
              <span class="text-sm">{{ sitemap }}</span>
            </sidebar-menu-button>
            <a class="sr-only" routerLink="/sitemap" routerLinkActive="active" ariaCurrentWhenActive="page" [attr.aria-label]="sitemap">
              {{ sitemap }}
            </a>
          </sidebar-menu-item>

          @if (isAdminOrDelegatedAdmin()) {
            <sidebar-user-menu-content [aria-label]="fullname() || email()">
              <sidebar-menu-item>
                <!-- group-data-[collapsible=icon]:size-9! — en mode réduit, la librairie force le bouton à 32px en
                     !important sur une boîte overflow-hidden, alors que l'avatar galactik medium mesure 36px
                     (--row-height-md) et refuse de rétrécir (shrink-0). Les 4px de débord étaient donc rognés, et le
                     rond apparaissait coupé. Le rail réduit vaut 4rem (voir app.component.html) moins le px-3 du
                     pied, soit 40px utiles : les 36px y tiennent, on élargit la boîte au lieu de rapetisser l'avatar.
                     Le ! est indispensable pour battre le size-8! de la librairie ; tailwind-merge déduplique les deux
                     (même groupe, même modificateur) et la classe de l'application est passée en dernier à son cn().
                     Un size-8 posé sur l'<Avatar> ne suffirait pas : tailwind-merge ne déduplique pas size-8 contre
                     w-(--row-height-md), le gagnant dépendrait de l'ordre du CSS généré.

                     Le bloc nom/e-mail est masqué plutôt que laissé au seul overflow-hidden du bouton : il restait
                     frère flex de l'avatar et pesait sur le calcul de largeur. L'infobulle du bouton porte déjà la
                     même information en mode réduit.
                     (Aucun backtick ici : le gabarit est un template literal.) -->
                <sidebar-menu-button [tooltip]="isCollapsed() ? fullname() || email() : ''" tooltip-position="right" size="lg" class="rounded-(--radius-sm) group-data-[collapsible=icon]:size-9!">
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

                  <div class="grid flex-1 text-left text-sm leading-tight group-data-[collapsible=icon]:hidden">
                    <span class="truncate font-medium">{{ fullname() }}</span>
                    <span class="truncate text-xs">{{ email() }}</span>
                  </div>
                </sidebar-menu-button>
              </sidebar-menu-item>
            </sidebar-user-menu-content>
          } @else {
            <sidebar-menu-item>
              <!-- group-data-[collapsible=icon]:size-9! — en mode réduit, la librairie force le bouton à 32px en
                   !important sur une boîte overflow-hidden, alors que l'avatar galactik medium mesure 36px
                   (--row-height-md) et refuse de rétrécir (shrink-0). Les 4px de débord étaient donc rognés, et le
                   rond apparaissait coupé. Le rail réduit vaut 4rem (voir app.component.html) moins le px-3 du
                   pied, soit 40px utiles : les 36px y tiennent, on élargit la boîte au lieu de rapetisser l'avatar.
                   Le ! est indispensable pour battre le size-8! de la librairie ; tailwind-merge déduplique les deux
                   (même groupe, même modificateur) et la classe de l'application est passée en dernier à son cn().
                   Un size-8 posé sur l'<Avatar> ne suffirait pas : tailwind-merge ne déduplique pas size-8 contre
                   w-(--row-height-md), le gagnant dépendrait de l'ordre du CSS généré.

                   Le bloc nom/e-mail est masqué plutôt que laissé au seul overflow-hidden du bouton : il restait
                   frère flex de l'avatar et pesait sur le calcul de largeur. L'infobulle du bouton porte déjà la
                   même information en mode réduit.
                   (Aucun backtick ici : le gabarit est un template literal.) -->
              <sidebar-menu-button [tooltip]="isCollapsed() ? fullname() || email() : ''" tooltip-position="right" size="lg" class="rounded-(--radius-sm) group-data-[collapsible=icon]:size-9!">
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

                <div class="grid flex-1 text-left text-sm leading-tight group-data-[collapsible=icon]:hidden">
                  <span class="truncate font-medium">{{ fullname() }}</span>
                  <span class="truncate text-xs">{{ email() }}</span>
                </div>
              </sidebar-menu-button>
            </sidebar-menu-item>
          }
        </sidebar-menu>
      </sidebar-footer>
    </sidebar>
  `,
  providers: [provideTranslocoScope("bookmarks", "searches", "collections", "alerts", "sort-selector", "article", "filters")]
})
export class MainSidebarComponent {
  private readonly transloco = inject(TranslocoService);
  private readonly userProfileService = inject(UserProfileService);
  private readonly navigationEnd = toSignal(inject(Router).events.pipe(filter(e => e instanceof NavigationEnd)));

  constructor() {
    effect(() => {
      this.navigationEnd();
      if (this.sidebar.isMobile()) {
        this.sidebar.setOpenMobile(false);
      }
    });
  }

  readonly principal = inject(PrincipalStore);
  readonly appStore = inject(AppStore);
  readonly sidebar = useSidebar();

  isAdminOrDelegatedAdmin = signal(true);

  readonly isCollapsed = computed(() => this.sidebar.state() === "collapsed");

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
