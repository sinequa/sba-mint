import { afterNextRender, Component, computed, effect, Injector, inject, runInInjectionContext, signal } from "@angular/core";
import { toSignal } from "@angular/core/rxjs-interop";
import { PreviewComponent } from "@shared/preview/preview";
import { PageZoneSkipLinksComponent } from "@shared/page-zone-skip-links";
import { TranslocoPipe, TranslocoService } from "@jsverse/transloco";
import { error } from "@sinequa/atomic";
import {
  injectAtomicClient,
  SearchBoxComponent,
  AggregationsStore,
  ApplicationService,
  AppStore,
  FiltersBarComponent,
  PrincipalStore,
  QuickFiltersComponent,
  SelectionStore,
  signIn,
  UserProfileService
} from "@sinequa/atomic-angular";
import { injectPageZones } from "@core/composables/page-zones";
import { injectTabletBreakpoint } from "@core/composables/inject-tablet-breakpoint";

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
      <div class="mx-auto flex items-center justify-center">
        <!-- The greeting rises from below, as if it came out from behind the search field (which is painted above it). -->
        <!-- Not rendered while the name is still being resolved (undefined), so the entrance animation plays once on the
             final text and "Welcome." is never flashed before the name. -->
        @if (displayName() !== undefined) {
          <p
            class="animate-greeting-entrance text-center text-balance wrap-anywhere text-(length:--home-greeting-size) leading-tight font-medium text-(--font-primary-hovered) motion-reduce:animate-none">
            @if (displayName(); as name) {
              {{ "homeGreeting" | transloco }}
              <!-- In forced-colors mode a transparent text over a background-clip is invisible: the system colour takes over. -->
              <span
                class="animate-greeting-gradient bg-[linear-gradient(93deg,var(--home-greeting-from),var(--home-greeting-to))] bg-size-[300%_100%] bg-clip-text text-transparent will-change-[background-position] motion-reduce:animate-none forced-colors:bg-none forced-colors:text-[CanvasText]"
                >{{ name }}.</span
              >
            } @else {
              {{ "homeGreetingAnonymous" | transloco }}
            }
          </p>
        }
      </div>
    </header>
      <!-- Native search landmark, so a screen reader can jump straight to the query field
           instead of walking the page. Carried by the page rather than by
           search-box, which the search page also uses and where the landmark
           doubles as the target of a zone shortcut. -->
      <search
        id="home-zone-query"
        data-page-zone="query"
        tabindex="-1"
        class="relative z-10 row-start-2 mx-auto block w-[min(720px,90%)]"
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
        class="row-start-3 mx-auto block w-[min(720px,90%)] pt-(--spacing-lg)"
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
  imports: [SearchBoxComponent, PreviewComponent, FiltersBarComponent, QuickFiltersComponent, PageZoneSkipLinksComponent, TranslocoPipe],
  host: {
    // A grid that fills the height of the page (main is a column): its middle row, the search field, is at the middle of it.
    // The rows give way to what they hold, so a short window scrolls instead of clipping.
    class: "grid min-h-full flex-1 grid-cols-1 grid-rows-[minmax(auto,1fr)_auto_minmax(auto,1fr)]"
  }
})
export class HomeComponent {
  protected readonly tabletBreakpoint = injectTabletBreakpoint();
  readonly injector = inject(Injector);
  private readonly client = injectAtomicClient();
  readonly appStore = inject(AppStore);
  readonly applicationService = inject(ApplicationService);
  readonly aggregationStore = inject(AggregationsStore);
  readonly selectionStore = inject(SelectionStore);
  private readonly principal = inject(PrincipalStore);
  private readonly transloco = inject(TranslocoService);
  // Translated tab title via the service's selectTranslate — NOT the translateSignal helper, which
  // auto-injects any active provideTranslocoScope and would resolve the key in the wrong namespace.
  // selectTranslate waits for the async file (no raw-key flash) and re-emits on language change.
  // `protected`: also serves as the visually hidden <h1> in the template.
  protected readonly pageTitle = toSignal(this.transloco.selectTranslate("pageTitle.home"));

  /** The profile of the signed-in user, shared with the sidebar and the profile form: one request for the whole application. */
  private readonly currentUserProfile = inject(UserProfileService);

  /**
   * The name the greeting speaks to, in order of preference: the full name of the user profile, then the
   * principal's (full name, then name), then the id without its `domain|` prefix (often the e-mail address).
   * `undefined` while the principal or the profile is still loading (the greeting is then not rendered, so it does not
   * flash "Welcome." or a fallback name before the right one); `""` when there is no name at all ("Welcome.").
   * A profile that fails to load, like a principal that does, simply gives way to the next source.
   */
  protected readonly displayName = computed(() => {
    const principalState = this.principal.state?.();
    if (principalState !== "loaded" && principalState !== "error") return undefined;
    if (this.currentUserProfile.pending()) return undefined;

    const profileName = this.currentUserProfile.profile()?.data?.fullName?.trim();
    const userId = this.principal.userId?.() ?? "";
    return profileName || this.principal.fullName?.()?.trim() || this.principal.name?.()?.trim() || userId.slice(userId.indexOf("|") + 1).trim();
  });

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
