import { NgComponentOutlet } from "@angular/common";
import { Component, inject, signal, Type } from "@angular/core";
import { toSignal } from "@angular/core/rxjs-interop";
import { TranslocoPipe, TranslocoService } from "@jsverse/transloco";
import { BookmarksComponent, CollectionsComponent, RecentSearchesComponent, SavedSearchesComponent } from "@sinequa/atomic-angular";
import { TabComponent, TabListComponent, TabPanelComponent, TabsComponent } from "@sinequa/galactik";
import { BookmarkIcon, HistoryIcon, InboxIcon, Separator, StarIcon, TooltipDirective } from "@sinequa/ui";

type HomeTab = {
  name: string;
  icon: Type<unknown>;
  label: string;
  component: Type<unknown>;
  inputs?: Record<string, unknown>;
  disabled?: boolean;
};

/**
 * Toutes les entrées, et non une page de cinq.
 *
 * Le bouton « Load more » est désactivé pour ces widgets (app2/app.config.ts), donc une page de cinq
 * cachait le reste sans aucun moyen d'y accéder : ni à la souris, ni au clavier, où les flèches ne
 * parcouraient que les cinq premières lignes. La liste rend maintenant tout, et c'est le plafond de
 * hauteur posé sur l'hôte (plus bas) qui décide de ce qui est visible.
 *
 * `Infinity` est ce que la librairie lit comme « pas de pagination » — son `range` alimente un
 * `slice(0, range)`, et `hasMore` devient faux, donc le pied de panneau ne promet plus une suite qui
 * n'existe pas.
 */
const ALL_ITEMS = { options: { itemsPerPage: Infinity } };

const homeFeatures: HomeTab[] = [
  {
    name: "recentSearches",
    icon: HistoryIcon,
    label: "searches.recent.label",
    inputs: ALL_ITEMS,
    component: RecentSearchesComponent
  },
  {
    name: "savedSearches",
    icon: StarIcon,
    label: "searches.saved.label",
    inputs: ALL_ITEMS,
    component: SavedSearchesComponent
  },
  {
    name: "bookmarks",
    icon: BookmarkIcon,
    label: "bookmarks.label",
    inputs: ALL_ITEMS,
    component: BookmarksComponent
  },
  {
    name: "baskets",
    icon: InboxIcon,
    label: "collections.label",
    inputs: ALL_ITEMS,
    component: CollectionsComponent
  }
];

/**
 * Widgets tabs component
 *
 * Usage:
 * ```html
 * <widgets-tabs></widgets-tabs>
 * ```
 * This component displays tabs for various widgets such as recent searches,
 * saved searches, bookmarks, and collections. Each tab loads the corresponding
 * component dynamically.
 *
 */
@Component({
  selector: "widgets-tabs",
  imports: [NgComponentOutlet, TranslocoPipe, TabsComponent, TabListComponent, TabComponent, TabPanelComponent, Separator, TooltipDirective],
  template: `
    <!-- Titre de section, visuellement masqué : donne un point d'entrée à la navigation par
         en-têtes, que la page d'accueil n'offrait nulle part. -->
    @if (sectionTitle(); as title) {
      <h2 class="sr-only">{{ title }}</h2>
    }

    <!-- Desktop view -->
    <Tabs class="hidden max-h-full grow flex-col overflow-hidden md:flex">
      <TabList class="flex w-full font-semibold" [selectedTab]="tabs()[0].name" [attr.aria-label]="sectionTitle()">
        @for (tab of tabs(); track tab.name) {
          @let label = tab.label | transloco;
          <Tab tooltip="{{ label }}" [value]="tab.name" class="w-fit overflow-hidden" [attr.disabled]="tab.disabled ?? null">
            <ng-container *ngComponentOutlet="tab.icon" />
            <span class="truncate">{{ label }}</span>
          </Tab>
        }
      </TabList>

      <div class="my-2 scrollbar-thin overflow-y-auto">
        @for (tab of tabs(); track tab.name) {
          <!-- tabindex="-1" : le panneau contient une liste dont la ligne active est déjà un arrêt de
               tabulation, il ne doit donc pas en être un lui-même. Sinon la tabulation depuis l'onglet
               atterrit sur le bloc entier, où il n'y a rien à activer, et la première ligne coûte un
               second Tab. @angular/aria pose 0 sur tout panneau visible sans regarder son contenu ;
               c'est galactik qui expose le choix. -->
          <TabPanel [value]="tab.name" tabindex="-1" [attr.data-name]="tab.name" class="h-full">
            <ng-container *ngComponentOutlet="tab.component; inputs: tab.inputs" />
          </TabPanel>
        }
      </div>

      <Separator />
    </Tabs>

    <!-- Mobile view can be added here in the future -->
    <div class="md:hidden">
      <!-- Mobile view content -->
      @for (tab of tabs(); track tab.name) {
        <!-- Un h3, et non un label : ces titres n'étiquettent aucun champ, et un label sans
             attribut for n'a pas de sens pour les technologies d'assistance. -->
        <h3 class="my-4 flex items-center gap-2 border-b pb-2 font-semibold">
          <span class="truncate">{{ tab.label | transloco }}</span>
        </h3>
        <ng-container *ngComponentOutlet="tab.component; inputs: tab.inputs" />
      }
    </div>
  `,
  host: {
    /*
      Cinq lignes visibles par liste, le reste au défilement.

      Les widgets rendent désormais toutes leurs entrées (voir ALL_ITEMS), et c'est ce plafond qui leur
      garde leur hauteur d'origine. Il est posé sur l'hôte, et non sur le panneau d'onglet, pour valoir
      aussi pour la vue empilée du bas — une seule écriture, deux vues.

      Il vise l'élément listpanel, le seul qui défile (la librairie lui donne overflow-auto), par variante
      descendante puisque c'est la librairie qui le crée et non ce template. La hauteur vient des tokens
      qui la produisent : cinq rangées de --row-height-md, ce que la CVA de galactik impose à une ligne de
      taille medium, plus les quatre écarts du gap-1 de la liste. Ni une valeur en lh ni un multiple de la
      hauteur de ligne ne feraient l'affaire — la ligne mesure 36 px pour une line-height de 24 px, c'est
      le token qui gouverne. Rien à régler du côté de la barre de défilement : la librairie pose déjà
      scrollbar-width: thin sur cet hôte.
    */
    class: "[&_listpanel]:max-h-[calc(5*var(--row-height-md)+4*var(--spacing))]"
  }
})
export class WidgetsTabsComponent {
  readonly tabs = signal(homeFeatures);

  // Traduction via le service, comme dans `home.ts` : `homeWidgetTabs` est une clé racine, or le
  // pipe résoudrait dans le `provideTranslocoScope` actif de la page d'accueil — donc dans le
  // mauvais namespace. `selectTranslate` attend le fichier et se réémet au changement de langue.
  private readonly transloco = inject(TranslocoService);
  protected readonly sectionTitle = toSignal(this.transloco.selectTranslate("homeWidgetTabs"));
}
