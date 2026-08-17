# Layout `search-all`

La page se découpe en **cinq zones**, chacune atteignable directement au clavier (`Alt+1` à `Alt+5`)
et exposée comme repère aux lecteurs d'écran.

```
┌─────────────────────────────────────────────────────────────────┐
│  <ng-template #zoneSkipLinks>   (rendu une seule fois)          │
│  Barre d'évitement : un bouton sr-only par zone présente,       │
│  porteur du raccourci via [keyShortcut]                         │
└─────────────────────────────────────────────────────────────────┘

┌─────────────────────────────────────────────────────────────────┐
│                    @if (isMobile())   — < 1024 px               │
│  [filtersDrawer]  (aside, si hasAsideFilters)                   │
│  ┌───────────────────────────────────────────────────────────┐  │
│  │  <h1 class="sr-only">                                     │  │
│  │  Alt+1  <search #search-zone-query>                       │  │
│  │         └── [search-with-autocomplete]                    │  │
│  │  Alt+2  <nav #search-zone-categories>   (#categoriesZone) │  │
│  │         └── [navbar-tabs]      (si isTabSearchActive)     │  │
│  │  Alt+3  <section #search-zone-filters>  (si hasFiltersZone)│ │
│  │         └── bouton d'ouverture du tiroir                   │  │
│  │  Alt+4  [app-search-actions]   (si hasRowCount)           │  │
│  │  ┌── min-h-0 flex-1 overflow-y-auto px-1 ──────────────┐  │  │
│  │  │  [app-search-overview]                              │  │  │
│  │  │  Alt+5  └── #resultsList (ng-template)              │  │  │
│  │  └─────────────────────────────────────────────────────┘  │  │
│  └───────────────────────────────────────────────────────────┘  │
│  [sheet-previewer]                                              │
└─────────────────────────────────────────────────────────────────┘

┌─────────────────────────────────────────────────────────────────┐
│                    @else (Desktop)   — ≥ 1024 px                │
│  ┌── flex, h-(--search-content-height) ────────────────────────┐│
│  │  [filtersDrawer]  (aside, si hasAsideFilters)               ││
│  │  ┌── .main-column (mx-auto, max-width animée) ───┐ ┌──────┐ ││
│  │  │  <h1 class="sr-only">                         │ │ COL 3│ ││
│  │  │  Alt+1  <search #search-zone-query>           │ │      │ ││
│  │  │  Alt+2  <nav #search-zone-categories>         │ │ [pre-│ ││
│  │  │  Alt+3  <section #search-zone-filters>        │ │ view]│ ││
│  │  │         ├── bouton tiroir + [filters-bar]     │ │      │ ││
│  │  │  Alt+4  [app-search-actions]                  │ │ (si  │ ││
│  │  │  ┌── overflow-y-auto px-1 ─────────────────┐  │ │ has- │ ││
│  │  │  │  [app-search-overview]                  │  │ │ Pre- │ ││
│  │  │  │  Alt+5  └── #resultsList (ng-template)  │  │ │ view)│ ││
│  │  │  └─────────────────────────────────────────┘  │ │      │ ││
│  │  └───────────────────────────────────────────────┘ └──────┘ ││
│  └────────────────────────────────────────────────────────────┘│
└─────────────────────────────────────────────────────────────────┘
```

## Les cinq zones

| Raccourci | `id` | Élément | Repère exposé | Présente si |
| --- | --- | --- | --- | --- |
| `Alt+1` | `search-zone-query` | `<search>` | `search` (natif) | toujours |
| `Alt+2` | `search-zone-categories` | `<nav>` | `navigation` | `isTabSearchActive()` |
| `Alt+3` | `search-zone-filters` | `<section>` | `region` | `hasFiltersZone()` |
| `Alt+4` | `search-zone-options` | `<section role="group">` | *aucun* (volontaire) | `hasRowCount()` |
| `Alt+5` | `search-zone-results` | `<section>` | `region` | toujours |

Chaque conteneur porte `tabindex="-1"` et `data-search-zone` — le focus se pose sur la **zone**, puis
`Tab` entre dedans. L'attribut sert aussi de point d'accroche à la règle d'anneau de focus
(`src/styles.css`) et à l'audit d'accessibilité.

`Alt+4` n'est délibérément **pas** un repère : la page en compte déjà six (deux `navigation`, `search`,
deux `region`, `main`, plus `complementary` quand le tiroir est ouvert), et au-delà la navigation par
repères perd son intérêt. Un `role="group"` reste annoncé au focus.

Les numéros sont **fixes** : une zone absente laisse un trou plutôt que de renuméroter. Sans cela
`Alt+5` désignerait les filtres sur une requête et les résultats sur la suivante.

## Points clés

| Bloc | Rôle |
| --- | --- |
| **#zoneSkipLinks** | `ng-template` rendu une fois au-dessus des deux branches — les `id` de zone vivent dans les branches, mais une seule est instanciée. Des `<button>`, pas des `<a href="#id">` : l'application est en routage à hash, un fragment déclencherait une navigation. |
| **#categoriesZone** | `ng-template` partagé : markup identique dans les deux branches. |
| **#resultsList** | `ng-template` défini une seule fois, utilisé dans les deux branches. La `<section>` de zone l'enveloppe **entièrement** — elle englobe le `role="status"`, le squelette, l'erreur et `NoResult`, de sorte que la cible d'`Alt+5` existe même à zéro résultat. |
| **row-grid** | Les résultats sont une **grille ARIA** (`@angular/aria/grid`), pas une liste : ↑↓ passent d'une carte à l'autre, `Tab` entre dans les contrôles de la carte focalisée, et la liste ne prend qu'un seul arrêt de tabulation. |
| **app-search-actions** | Sélection tout / tri / bascule de l'aperçu IA. Le bouton « tout sélectionner » est un `role="checkbox"` à trois états (`aria-checked` vaut `mixed` en sélection partielle) au nom **stable**. |
| **filtersDrawer** | Panneau flottant **non modal**. Se ferme au `mouseleave`, à `Échap`, ou quand le focus le quitte réellement ; le focus revient à ce qui l'a ouvert. Un `mouseleave` ne le ferme **pas** si le focus est à l'intérieur. |
| **COL 3 — Droite** | `preview` seul. L'aperçu IA ne partage plus cette colonne : il est passé au-dessus de la liste de résultats. |
| **--search-content-height** | Variable CSS définie dans `:host` = `calc(100dvh - 3.5rem)`, hauteur du conteneur desktop. |

## Pièges à ne pas défaire

- **`relative` sur le conteneur de défilement des résultats** : un conteneur ne rogne que les
  descendants dont il est le bloc conteneur. Tous les `sr-only` de la liste sont en
  `position: absolute` ; sans ce `relative` ils échappaient au rognage et ajoutaient ~2700 px de
  défilement vide à la page.
- **`px-1` sur ce même conteneur** : `overflow-y-auto` rogne aussi l'axe horizontal, et l'anneau de
  focus des cartes était coupé des deux côtés.
- **Deux branches, pas une** : la différence structurelle est `sheet-previewer` contre la colonne
  `preview` ; tout le reste est du CSS, mais ce CSS concentre plusieurs correctifs de ce genre. Les
  unifier est un chantier à part.
