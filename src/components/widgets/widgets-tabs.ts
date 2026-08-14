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

const homeFeatures: HomeTab[] = [
  {
    name: "recentSearches",
    icon: HistoryIcon,
    label: "searches.recent.label",
    inputs: { options: { itemsPerPage: 5 } },
    component: RecentSearchesComponent
  },
  {
    name: "savedSearches",
    icon: StarIcon,
    label: "searches.saved.label",
    inputs: { options: { itemsPerPage: 5 } },
    component: SavedSearchesComponent
  },
  {
    name: "bookmarks",
    icon: BookmarkIcon,
    label: "bookmarks.label",
    inputs: { options: { itemsPerPage: 5 } },
    component: BookmarksComponent
  },
  {
    name: "baskets",
    icon: InboxIcon,
    label: "collections.label",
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
          <TabPanel [value]="tab.name" [attr.data-name]="tab.name" class="h-full">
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
  `
})
export class WidgetsTabsComponent {
  readonly tabs = signal(homeFeatures);

  // Traduction via le service, comme dans `home.ts` : `homeWidgetTabs` est une clé racine, or le
  // pipe résoudrait dans le `provideTranslocoScope` actif de la page d'accueil — donc dans le
  // mauvais namespace. `selectTranslate` attend le fichier et se réémet au changement de langue.
  private readonly transloco = inject(TranslocoService);
  protected readonly sectionTitle = toSignal(this.transloco.selectTranslate("homeWidgetTabs"));
}
