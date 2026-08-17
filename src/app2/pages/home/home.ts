import { afterNextRender, Component, effect, Injector, inject, runInInjectionContext } from "@angular/core";
import { toSignal } from "@angular/core/rxjs-interop";
import { SheetPreviewerComponent } from "@components/preview/sheet-previewer";
import { SearchWithAutocompleteComponent } from "@components/search/search-with-autocomplete";
import { WidgetsTabsComponent } from "@components/widgets/widgets-tabs";
import { provideTranslocoScope, TranslocoPipe, TranslocoService } from "@jsverse/transloco";
import { error } from "@sinequa/atomic";
import { injectAtomicClient, AggregationsStore, ApplicationService, AppStore, FiltersBarComponent, SelectionStore, signIn } from "@sinequa/atomic-angular";

@Component({
  selector: "app-home",
  template: `
    <div>
      <header>
        <!-- Le <h1> est visuellement porté par le logo, mais la page n'exposait aucun titre : la
             navigation par en-têtes, premier réflexe au lecteur d'écran, ne renvoyait rien. -->
        @if (pageTitle(); as title) {
          <h1 class="sr-only">{{ title }}</h1>
        }
        <!-- Pas d'attribut alt ici : l'image vient de la propriété CSS content, dont la partie
             après le slash est le texte alternatif — il écrase l'attribut HTML, qui donnait donc
             une seconde alternative, divergente et morte. Le nom exposé vient de --logo-alt-text,
             alimenté par la configuration de l'application.
             fetchpriority="high" sans loading="lazy" : les deux se contredisaient. -->
        <img fetchpriority="high" class="mx-auto mt-auto mb-8 w-64 content-[var(--logo-large)/var(--logo-alt-text)] md:mb-16" alt="" />
      </header>
      <div class="md:m-auto md:w-[80%]">
        <div class="mx-2 flex flex-col gap-16">
          <div class="flex flex-col gap-4">
            <!-- Native search landmark, so a screen reader can jump straight to the query field
                 instead of walking the page. Carried by the page rather than by
                 search-with-autocomplete, which the search page also uses and where the landmark
                 doubles as the target of a zone shortcut. -->
            <search [attr.aria-label]="'searchZones.query' | transloco">
              <search-with-autocomplete />
            </search>
            <filters-bar class="gap-1" homepage />
          </div>
          <widgets-tabs />
        </div>
      </div>
    </div>
    <sheet-previewer />
  `,
  imports: [SearchWithAutocompleteComponent, WidgetsTabsComponent, SheetPreviewerComponent, FiltersBarComponent, TranslocoPipe],
  providers: [provideTranslocoScope("bookmarks", "searches", "collections")],
  host: {
    class: "block mt-16"
  }
})
export class HomeComponent {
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
  // `protected` : sert aussi de <h1> visuellement masqué dans le template.
  protected readonly pageTitle = toSignal(this.transloco.selectTranslate("pageTitle.home"));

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
      this.aggregationStore.update(response.aggregations);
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
