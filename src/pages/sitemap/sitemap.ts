import { NgTemplateOutlet } from "@angular/common";
import { Component, computed, effect, inject } from "@angular/core";
import { toSignal } from "@angular/core/rxjs-interop";
import { RouterLink, RouterLinkActive } from "@angular/router";
import { provideTranslocoScope, TranslocoPipe, TranslocoService } from "@jsverse/transloco";
import { AppStore, ApplicationService, PrincipalStore } from "@sinequa/atomic-angular";
import { LinkComponent } from "@sinequa/galactik";
import { AGENT_INSTANCE_ID_VALUE } from "@pages/agent/agent.constants";
import { WIDGET_MENUS } from "@pages/widgets";
import { adminUrl, helpUrl } from "@core/utils/external-links";

/** A node of the plan: a link to a view of the application, which may group the views that hang off it. */
type SitemapNode = {
  labelKey: string;
  path: string;
  /** Opens in another window (help, administration): an absolute URL, not a route. */
  external?: boolean;
  children: SitemapNode[];
};

/**
 * The site map — RGAA 12.1's second navigation system.
 *
 * It mirrors the sidebar, entry for entry, and does not read the router. The first version walked the
 * router's configuration and listed whatever carried a display label; it drifted from the menu it is
 * supposed to double ("Recherche" against "Rechercher", the widgets under a heading of their own, the
 * search categories added at runtime). RGAA 12.3 asks the plan to be relevant, and a plan is relevant to
 * someone who has just used the menu when it says the same things in the same places.
 *
 * So the labels are the sidebar's own translation keys, and the widgets come from `WIDGET_MENUS`, the
 * very list the sidebar renders. The widgets sit under "Search" because the sidebar shows them only
 * there. The agent is listed on the same condition as in the sidebar. The administration (administrators
 * only, as in the menu) and the help, which now sit in the user menu rather than in the sidebar's footer,
 * still close the list, and say that they open another window (the Link component announces it and draws
 * the icon). The map does not list itself: the sidebar's own entry for it is how one reaches it. Not listed: the alerts (a
 * popover, not a page), and the search categories (tabs of one page, not views).
 */
@Component({
  selector: "app-sitemap",
  imports: [NgTemplateOutlet, RouterLink, RouterLinkActive, TranslocoPipe, LinkComponent],
  providers: [provideTranslocoScope("bookmarks", "searches", "collections", "alerts")],
  template: `
    <div class="mx-auto max-w-3xl px-(--spacing-md) py-(--spacing-xl)">
      @if (pageTitle(); as title) {
        <h1 class="mb-(--spacing-lg) text-(length:--size-3xl) font-semibold">{{ title }}</h1>
      }

      <nav [attr.aria-label]="pageTitle()">
        <ng-container *ngTemplateOutlet="branch; context: { $implicit: tree() }" />
      </nav>
    </div>

    <!-- Recursive by template outlet: one template that calls itself keeps a single rendering of a node
         instead of one per level. -->
    <ng-template #branch let-nodes>
      <ul class="flex flex-col gap-(--spacing-2xs) ps-(--spacing-md)">
        @for (node of nodes; track node.path) {
          <li>
            <!-- The design system's Link owns what makes an anchor accessible here: the focus ring, the
                 new-window announcement (text after the label, then the icon) and target/rel. The
                 underline is kept: this is an index, read as a list of links. -->
            @if (node.external) {
              <a link class="underline" [href]="node.path" [openWindow]="true" [openWindowLabel]="'opensInNewWindow' | transloco">{{ node.labelKey | transloco }}</a>
            } @else {
              <a link class="underline" [routerLink]="node.path" routerLinkActive [routerLinkActiveOptions]="{ exact: true }" ariaCurrentWhenActive="page">{{ node.labelKey | transloco }}</a>
            }

            @if (node.children.length) {
              <ng-container *ngTemplateOutlet="branch; context: { $implicit: node.children }" />
            }
          </li>
        }
      </ul>
    </ng-template>
  `
})
export class SitemapComponent {
  private readonly transloco = inject(TranslocoService);
  private readonly applicationService = inject(ApplicationService);
  private readonly appStore = inject(AppStore);
  private readonly principal = inject(PrincipalStore);

  // selectTranslate, not the signal helper: it waits for the async bundle, so the title never flashes
  // its raw key, and it re-emits when the language changes.
  protected readonly pageTitle = toSignal(this.transloco.selectTranslate("pageTitle.sitemap"));

  // The help URL depends on the language, so the tree re-evaluates when it changes.
  private readonly activeLang = toSignal(this.transloco.langChanges$, { initialValue: this.transloco.getActiveLang() });

  protected readonly tree = computed<SitemapNode[]>(() => {
    const widgets = WIDGET_MENUS.filter(menu => menu.routerLink).map(menu => ({ labelKey: menu.display, path: menu.routerLink!, children: [] }));
    const nodes: SitemapNode[] = [
      { labelKey: "home", path: "/home", children: [] },
      { labelKey: "search", path: "/search", children: widgets }
    ];
    if (this.appStore.isAgentAllowed(AGENT_INSTANCE_ID_VALUE)) nodes.push({ labelKey: "agent", path: "/chat/new", children: [] });
    if (this.principal.isAdministrator() || this.principal.isDelegatedAdmin()) {
      nodes.push({ labelKey: "administration", path: adminUrl(), external: true, children: [] });
    }
    nodes.push({ labelKey: "help", path: helpUrl(this.activeLang()), external: true, children: [] });
    return nodes;
  });

  constructor() {
    effect(() => {
      const title = this.pageTitle();
      if (title) this.applicationService.setTitle(title);
    });
  }
}
