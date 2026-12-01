import { afterNextRender, Component, effect, Injector, inject, runInInjectionContext, signal } from "@angular/core";
import { toSignal } from "@angular/core/rxjs-interop";
import { PreviewComponent } from "@shared/preview/preview";
import { PageZoneSkipLinksComponent } from "@shared/page-zone-skip-links";
import { TranslocoPipe, TranslocoService } from "@jsverse/transloco";
import { AuditEventType, error } from "@sinequa/atomic";
import {
  injectAtomicClient,
  SearchBoxComponent,
  AggregationsStore,
  ApplicationService,
  AppStore,
  FiltersBarComponent,
  QuickFiltersComponent,
  SelectionStore,
  signIn,
  WelcomeMessageComponent
} from "@sinequa/atomic-angular";
import { injectPageZones } from "@core/composables/page-zones";
import { injectTabletBreakpoint } from "@core/composables/inject-tablet-breakpoint";
import { SearchWidth } from "@pages/search/search-width";

@Component({
  selector: "app-home",
  template: `
    <!-- The page is a grid of three rows: the greeting sits at the bottom of the first, the search field is the second
         (so it is at the very middle of the page, whatever the height of what is above and under it), and the filters hang
         from the top of the third. Everything else is placed from the field. -->
    <page-zone-skip-links class="contents" [zones]="zones.available()" (jump)="zones.focus($event.id, $event.event)" />
    <header class="row-start-1 flex flex-col justify-end px-(--spacing-lg) pb-(--spacing-2xl)">
      <!-- The page exposed no heading when the logo alone carried it: navigating by headings, a screen reader user's
           first reflex, returned nothing. The greeting below is not a heading, the title is. -->
      @if (pageTitle(); as title) {
        <h1 class="sr-only">{{ title }}</h1>
      }
      <!-- The greeting rises from below, as if it came out from behind the search field (which is painted above it).
           The component speaks to the signed-in user and renders nothing while the name is still being resolved, so the
           entrance plays once on the final text. -->
      <welcome-message class="mx-auto" />
    </header>
      <!-- Native search landmark, so a screen reader can jump straight to the query field
           instead of walking the page. Carried by the page rather than by
           search-box, which the search page also uses and where the landmark
           doubles as the target of a zone shortcut. -->
      <search
        id="home-zone-query"
        data-page-zone="query"
        tabindex="-1"
        class="relative z-10 row-start-2 mx-auto block w-[min(var(--home-max-width,720px),90%)]"
        [attr.aria-label]="'homeZones.query' | transloco">
        <search-box size="hero" popup="inline" (expandedChange)="searchOpen.set($event)" />
      </search>
      <!-- The region always exists: the quick filters pill leads the bar and is shown even when the page has no
           aggregation to filter on. While the search popup is open it is invisible, not removed: the popup takes
           its place under the field, and keeping its room means the field does not move when the popup opens.
           Invisible also takes it out of the tab order and of the accessibility tree.
           (No backticks in this comment: the template is a template literal.) -->
      <section
        id="home-zone-filters"
        data-page-zone="filters"
        tabindex="-1"
        class="row-start-3 mx-auto block w-[min(var(--home-max-width,720px),90%)] pt-(--spacing-lg)"
        [class.invisible]="searchOpen()"
        [attr.aria-label]="'homeZones.filters' | transloco">
        <filters-bar appearance="pill" align="center" spacing="comfortable" [showClearButtons]="false" homepage>
          <quick-filters filtersBarStart appearance="pill" />
        </filters-bar>
      </section>
    <!-- compact on the ipad range too (1024px), not just true mobile (768px): the full <preview>
         and its "expand" button opening a desktop dialog is too cramped there (ES-30542). -->
    <preview class="contents" mode="sheet" [compact]="tabletBreakpoint.isTabletOrMobile()" />
  `,
  imports: [
    SearchBoxComponent,
    PreviewComponent,
    FiltersBarComponent,
    QuickFiltersComponent,
    PageZoneSkipLinksComponent,
    TranslocoPipe,
    WelcomeMessageComponent
  ],
  host: {
    // A grid that fills the height of the page (main is a column): its middle row, the search field, is at the middle of it.
    // The rows give way to what they hold, so a short window scrolls instead of clipping.
    class: "grid min-h-full flex-1 grid-cols-1 grid-rows-[minmax(auto,1fr)_auto_minmax(auto,1fr)]",
    "[style.--home-max-width.px]": "width.homeMaxWidth()"
  }
})
export class HomeComponent {
  protected readonly tabletBreakpoint = injectTabletBreakpoint();
  protected readonly width = inject(SearchWidth);
  readonly injector = inject(Injector);
  private readonly client = injectAtomicClient();
  readonly appStore = inject(AppStore);
  readonly applicationService = inject(ApplicationService);
  readonly aggregationStore = inject(AggregationsStore);
  readonly selectionStore = inject(SelectionStore);
  private readonly transloco = inject(TranslocoService);
  // Translated tab title via the service's selectTranslate — NOT the translateSignal helper, which
  // auto-injects any active provideTranslocoScope and would resolve the key in the wrong namespace.
  // selectTranslate waits for the async file (no raw-key flash) and re-emits on language change.
  // `protected`: also serves as the visually hidden <h1> in the template.
  protected readonly pageTitle = toSignal(this.transloco.selectTranslate("pageTitle.home"));

  /** The search popup (suggestions and saved searches) is open: it replaces the filters under the field. */
  protected readonly searchOpen = signal(false);

  /**
   * The zones of this page, in DOM order. F6 / Shift+F6 cycle them; only the search field carries
   * combinations of its own, `Alt+<digit>` being reserved for the application's global navigation.
   */
  protected readonly zones = injectPageZones([
    { id: "home-zone-query", labelKey: "homeZones.query", available: () => true, target: ["input[type='search']", "input"], combo: "/ Shift+/ Control+K" },
    { id: "home-zone-filters", labelKey: "homeZones.filters", available: () => true }
  ]);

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
      const response = await this.client.api.query.search({ isFirstPage: true, name: query.name }, { type: AuditEventType.Search_FirstPage });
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
