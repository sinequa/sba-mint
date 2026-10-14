import { afterNextRender, Component, computed, effect, Injector, inject, runInInjectionContext } from "@angular/core";
import { toSignal } from "@angular/core/rxjs-interop";
import { SheetPreviewerComponent } from "@shared/preview/sheet-previewer";
import { SearchWithAutocompleteComponent } from "@pages/search";
import { PageZoneSkipLinksComponent } from "@shared/page-zone-skip-links";
import { WidgetsTabsComponent } from "@pages/widgets";
import { provideTranslocoScope, TranslocoPipe, TranslocoService } from "@jsverse/transloco";
import { error } from "@sinequa/atomic";
import {
  injectAtomicClient,
  AggregationsService,
  AggregationsStore,
  ApplicationService,
  AppStore,
  FiltersBarComponent,
  SelectionStore,
  signIn
} from "@sinequa/atomic-angular";
import { injectPageZones } from "@core/composables/page-zones";
import { injectLogoAlt } from "@core/composables/inject-logo-alt";
import { injectTabletBreakpoint } from "@core/composables/inject-tablet-breakpoint";

@Component({
  selector: "app-home",
  template: `
    <page-zone-skip-links [zones]="zones.available()" (jump)="zones.focus($event.id, $event.event)" />
    <div>
      <header>
        <!-- The <h1> is visually carried by the logo, but the page exposed no heading: navigating
             by headings, a screen reader user's first reflex, returned nothing. -->
        @if (pageTitle(); as title) {
          <h1 class="sr-only">{{ title }}</h1>
        }
        <!-- Same name as the sidebar logo (injectLogoAlt): it is the same information. alt and
             aria-label carry the text, and the CSS content property carries none: an alternative
             text after the slash (content: url() / "text") replaces the element and overrides aria-label,
             so the image was exposed under "Sinequa" alone.
             fetchpriority="high" without loading="lazy": the two contradicted each other. -->
        <img
          fetchpriority="high"
          class="mx-auto mt-auto mb-8 w-64 content-(--logo-large) md:mb-16"
          [alt]="logoAlt()"
          [attr.aria-label]="logoAlt()" />
      </header>
      <div class="mx-auto w-full sm:max-w-3xl lg:max-w-4xl xl:max-w-5xl">
        <div class="mx-2 flex flex-col gap-16">
          <div class="flex flex-col gap-4">
            <!-- Native search landmark, so a screen reader can jump straight to the query field
                 instead of walking the page. Carried by the page rather than by
                 search-with-autocomplete, which the search page also uses and where the landmark
                 doubles as the target of a zone shortcut. -->
            <search
              id="home-zone-query"
              data-page-zone="query"
              tabindex="-1"
              class="block"
              [attr.aria-label]="'homeZones.query' | transloco">
              <search-with-autocomplete />
            </search>
            <!-- Conditioned like its search-page counterpart: an empty region announced as "Filters"
                 is worse than none, and the filter bar renders nothing without aggregations.
                 (No backticks in this comment: the template is a template literal.) -->
            @if (hasFilters()) {
              <section id="home-zone-filters" data-page-zone="filters" tabindex="-1" class="block" [attr.aria-label]="'homeZones.filters' | transloco">
                <filters-bar class="gap-1" homepage />
              </section>
            }
          </div>
          <section id="home-zone-widgets" data-page-zone="widgets" tabindex="-1" class="block" [attr.aria-label]="'homeZones.widgets' | transloco">
            <widgets-tabs />
          </section>
        </div>
      </div>
    </div>
    <!-- compact on the ipad range too (1024px), not just true mobile (768px): the full <preview>
         and its "expand" button opening a desktop dialog is too cramped there (ES-30542). -->
    <sheet-previewer [compact]="tabletBreakpoint.isTabletOrMobile()" />
  `,
  imports: [SearchWithAutocompleteComponent, WidgetsTabsComponent, SheetPreviewerComponent, FiltersBarComponent, PageZoneSkipLinksComponent, TranslocoPipe],
  providers: [provideTranslocoScope("bookmarks", "searches", "collections")],
  host: {
    class: "block mt-16"
  }
})
export class HomeComponent {
  protected readonly tabletBreakpoint = injectTabletBreakpoint();
  protected readonly logoAlt = injectLogoAlt();
  readonly injector = inject(Injector);
  private readonly client = injectAtomicClient();
  readonly appStore = inject(AppStore);
  readonly applicationService = inject(ApplicationService);
  readonly aggregationStore = inject(AggregationsStore);
  private readonly aggregationsService = inject(AggregationsService);
  readonly selectionStore = inject(SelectionStore);
  private readonly transloco = inject(TranslocoService);
  // Translated tab title via the service's selectTranslate — NOT the translateSignal helper, which
  // auto-injects any active provideTranslocoScope and would resolve the key in the wrong namespace.
  // selectTranslate waits for the async file (no raw-key flash) and re-emits on language change.
  // `protected`: also serves as the visually hidden <h1> in the template.
  protected readonly pageTitle = toSignal(this.transloco.selectTranslate("pageTitle.home"));

  /**
   * Whether the filter bar will show anything.
   *
   * Asks the very service the bar itself asks, with the same arguments — `homepage` keeps only the
   * filters flagged `homepage: true`, so a page full of aggregations can still have an empty bar. An
   * approximation on the store's raw aggregation count declared the zone present and left a region with
   * a full width and no height: a skip link and an F6 stop leading to nothing.
   */
  protected readonly hasFilters = computed(() => {
    // Reading the store keeps this reactive: the service method is not a signal, but the authorized
    // list is derived from the aggregations, so the count changes whenever they do.
    this.aggregationStore.aggregations();
    return this.aggregationsService.getAuthorizedFilters(undefined, [], [], true).length > 0;
  });

  /**
   * The zones of this page, in DOM order. F6 / Shift+F6 cycle them; only the search field carries
   * combinations of its own, `Alt+<digit>` being reserved for the application's global navigation.
   */
  protected readonly zones = injectPageZones([
    { id: "home-zone-query", labelKey: "homeZones.query", available: () => true, target: ["input[type='search']", "input"], combo: "/ Shift+/ Control+K" },
    { id: "home-zone-filters", labelKey: "homeZones.filters", available: () => this.hasFilters() },
    { id: "home-zone-widgets", labelKey: "homeZones.widgets", available: () => true, target: ["[role='tab']"] }
  ]);

  defaultUserFeatures = {
    bookmarks: true,
    recentSearches: true,
    savedSearches: true
  };

  constructor() {
    // Set the page title if no preview is open (i.e., no selection in the selection store).
    // Reading pageTitle() (a translated signal) re-runs this on language change so the title stays translated.
    effect(() => {
      const id = this.selectionStore.id?.();
      const title = this.pageTitle();
      if (!id && title) {
        this.applicationService.setTitle(title);
      }
    });

    // this is needed to populate the aggregation with the sources as no query is sent to the server.
    // Run it after the next render so the filters bar is already mounted when the aggregations
    // land in the store — otherwise a fast response could resolve before the component is mounted
    // and the filters would not show.
    afterNextRender(() => this.getFirstPageQuery());
  }

  async getFirstPageQuery() {
    try {
      const query = this.appStore.getDefaultQuery();
      if (!query) return;
      const response = await this.client.api.query.search({ isFirstPage: true, name: query.name });
      // `?? []`: the store is root-scoped and its state is typed `Aggregation[]`, but the server omits
      // the key entirely when the query declares no aggregation — and one `undefined` written here
      // breaks every page that reads `aggregations().length` afterwards, /search included (the filters
      // bar of the library reads it too). Same reasoning as in search-all.ts.
      this.aggregationStore.update(response.aggregations ?? []);
    } catch (err: any) {
      if (err.status === 401) {
        error("Unauthorized access - please check your credentials:", err);
        runInInjectionContext(this.injector, () => signIn()).catch(signInErr => {
          console.error("Sign-in failed:", signInErr);
        });
      } else if (err.status === 404) {
        console.log("404 Not Found!");
      } else {
        console.log(`HTTP error: ${err.status}`);
      }
    }
  }
}
