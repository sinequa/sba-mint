import { NgTemplateOutlet } from "@angular/common";
import { Component, computed, effect, inject } from "@angular/core";
import { toSignal } from "@angular/core/rxjs-interop";
import { Route, Router, RouterLink, RouterLinkActive } from "@angular/router";
import { TranslocoPipe, TranslocoService } from "@jsverse/transloco";
import { ApplicationService } from "@sinequa/atomic-angular";

/** A node of the plan: a heading when it groups pages, a link when it is one. */
type SitemapNode = {
  labelKey: string;
  /** Null for a grouping node, which names its children without being a destination itself. */
  path: string | null;
  /** Search tabs also need `t=<segment>` to select the right server-side results tab. */
  queryParams: Record<string, string> | null;
  children: SitemapNode[];
};

/**
 * The site map — RGAA 12.1's second navigation system.
 *
 * Built from the router's own configuration rather than from a hand-kept list: adding a route to
 * routes.ts and giving it a display label is enough for it to appear here. A list maintained by hand
 * would drift, and a site map that lies is worse than none.
 *
 * A route is listed when its data carries a display label — the field routes.ts already documents as
 * "the label you want to display in the interface". That opt-in also keeps the technical routes out
 * (login, logout, auth, error) without a deny-list to maintain: they simply carry no label.
 *
 * Whether a node is a link is decided by whether anything renders at its own URL: a parent is a
 * destination when it holds a child matching the empty path or the wildcard, and a heading otherwise.
 * /search has a wildcard child, so it is a link that also groups its categories; /widgets has only
 * named children, so its own URL paints an empty outlet and linking to it would promise a page that
 * does not exist. A route whose parent carries no label has its children lifted into the parent list,
 * which is why /chat/new appears at the top level.
 *
 * The tree therefore also shows what routes.ts does not declare: the search categories are added to
 * the router at runtime and carry a display label of their own, so they appear here without anything
 * being written for them. That is the point of reading the router rather than a list.
 */
@Component({
  selector: "app-sitemap",
  imports: [NgTemplateOutlet, RouterLink, RouterLinkActive, TranslocoPipe],
  template: `
    <div class="mx-auto max-w-3xl px-(--spacing-md) py-(--spacing-xl)">
      @if (pageTitle(); as title) {
        <h1 class="mb-(--spacing-lg) text-(length:--size-3xl) font-semibold">{{ title }}</h1>
      }

      <nav [attr.aria-label]="pageTitle()">
        <ng-container *ngTemplateOutlet="branch; context: { $implicit: tree() }" />
      </nav>
    </div>

    <!-- Recursive by template outlet: the plan is a tree of unknown depth, and one template that
         calls itself keeps a single rendering of a node instead of one per level. -->
    <ng-template #branch let-nodes>
      <ul class="flex flex-col gap-(--spacing-2xs) ps-(--spacing-md)">
        @for (node of nodes; track node.labelKey) {
          <li>
            @if (node.path) {
              <a
                class="rounded-(--radius-xs) underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-(--stroke-focus)"
                [routerLink]="node.path"
                [queryParams]="node.queryParams"
                routerLinkActive
                ariaCurrentWhenActive="page">
                {{ node.labelKey | transloco }}
              </a>
            } @else {
              <h2 class="mt-(--spacing-sm) text-(length:--size-lg) font-semibold">{{ node.labelKey | transloco }}</h2>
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
  private readonly router = inject(Router);
  private readonly transloco = inject(TranslocoService);
  private readonly applicationService = inject(ApplicationService);

  // selectTranslate, not the signal helper: it waits for the async bundle, so the title never flashes
  // its raw key, and it re-emits when the language changes.
  protected readonly pageTitle = toSignal(this.transloco.selectTranslate("pageTitle.sitemap"));

  protected readonly tree = computed(() => this.hoistLandingPage(this.build(this.router.config, [])));

  constructor() {
    effect(() => {
      const title = this.pageTitle();
      if (title) this.applicationService.setTitle(title);
    });
  }

  /**
   * Puts the landing page first.
   *
   * The order is otherwise the router's, and the router's is not the reader's: the library lifts the
   * search route to the front of the configuration at runtime, so the plan opened on "Search" whatever
   * routes.ts declares. Rather than keep a second list of the intended order, the landing page is read
   * from the configuration itself — the wildcard says where "/" goes — and hoisted. Everything else
   * keeps the router's order, which at least reflects the application.
   */
  private hoistLandingPage(nodes: SitemapNode[]): SitemapNode[] {
    // `redirectTo` may also be a function, which tells us nothing about where "/" lands.
    const landing = this.router.config.find(route => route.path === "**")?.redirectTo;
    if (typeof landing !== "string") return nodes;
    const target = `/${landing.replace(/^\//, "")}`;
    const index = nodes.findIndex(node => node.path === target);
    return index <= 0 ? nodes : [nodes[index], ...nodes.slice(0, index), ...nodes.slice(index + 1)];
  }

  /**
   * Walks the router configuration, keeping only what a visitor can actually navigate to.
   *
   * Dropped: wildcards, redirections, and any segment holding a parameter — a plan cannot invent an
   * identifier. What survives without a label is transparent, so its children rise to its place.
   */
  private build(routes: readonly Route[], parents: readonly string[]): SitemapNode[] {
    return routes.flatMap(route => {
      const path = route.path ?? "";
      if (path === "**" || route.redirectTo !== undefined || path.includes(":")) return [];

      const segments = path ? [...parents, path] : [...parents];
      const children = this.build(route.children ?? [], segments);
      const labelKey = (route.data as { display?: string } | undefined)?.display;
      if (!labelKey) return children;

      // Something has to render at the node's own URL for it to be a destination: either the route
      // carries a component and no children, or a child answers the empty path or the wildcard.
      const answersOwnUrl =
        (route.children ?? []).some(child => child.path === "" || child.path === "**") ||
        ((route.children ?? []).length === 0 && (route.component !== undefined || route.loadComponent !== undefined || route.loadChildren !== undefined));

      // A search tab (e.g. /search/documents), not the /search group itself: its results page reads
      // its tab from `t`, not from the route segment, so the link needs both.
      const isSearchTab = segments[0] === "search" && segments.length > 1;

      return [
        {
          labelKey,
          path: answersOwnUrl ? `/${segments.join("/")}` : null,
          queryParams: isSearchTab ? { t: path } : null,
          children
        }
      ];
    });
  }
}
