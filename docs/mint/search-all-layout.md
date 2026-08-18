---
title: Layout search-all
---

# Layout `search-all`

La page se découpe en **cinq zones**, parcourues au clavier avec `F6` / `Shift+F6` et exposées comme
repères aux lecteurs d'écran.

```
┌─────────────────────────────────────────────────────────────────┐
│  <ng-template #zoneSkipLinks>   (rendu une seule fois)          │
│  Barre d'évitement : un bouton sr-only par zone présente        │
│  (accès direct au Tab ; seul le champ porte des combinaisons)    │
└─────────────────────────────────────────────────────────────────┘

┌─────────────────────────────────────────────────────────────────┐
│                    @if (isMobile())   — < 1024 px               │
│  [filtersDrawer]  (aside, si hasAsideFilters)                   │
│  ┌───────────────────────────────────────────────────────────┐  │
│  │  <h1 class="sr-only">                                     │  │
│  │  (1)    <search #search-zone-query>                       │  │
│  │         └── [search-with-autocomplete]                    │  │
│  │  (2)    <nav #search-zone-categories>   (#categoriesZone) │  │
│  │         └── [navbar-tabs]      (si isTabSearchActive)     │  │
│  │  (3)    <section #search-zone-filters>  (si hasFiltersZone)│ │
│  │         └── bouton d'ouverture du tiroir                   │  │
│  │  (4)    [app-search-actions]   (si hasRowCount)           │  │
│  │  ┌── min-h-0 flex-1 overflow-y-auto px-1 ──────────────┐  │  │
│  │  │  [app-search-overview]                              │  │  │
│  │  │  (5)    └── #resultsList (ng-template)              │  │  │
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
│  │  │  (1)    <search #search-zone-query>           │ │      │ ││
│  │  │  (2)    <nav #search-zone-categories>         │ │ [pre-│ ││
│  │  │  (3)    <section #search-zone-filters>        │ │ view]│ ││
│  │  │         ├── bouton tiroir + [filters-bar]     │ │      │ ││
│  │  │  (4)    [app-search-actions]                  │ │ (si  │ ││
│  │  │  ┌── overflow-y-auto px-1 ─────────────────┐  │ │ has- │ ││
│  │  │  │  [app-search-overview]                  │  │ │ Pre- │ ││
│  │  │  │  (5)    └── #resultsList (ng-template)  │  │ │ view)│ ││
│  │  │  └─────────────────────────────────────────┘  │ │      │ ││
│  │  └───────────────────────────────────────────────┘ └──────┘ ││
│  └────────────────────────────────────────────────────────────┘│
└─────────────────────────────────────────────────────────────────┘
```

## Les cinq zones

| Ordre | `id` | Élément | Repère exposé | Le focus atterrit sur | Présente si |
| --- | --- | --- | --- | --- | --- |
| 1 | `search-zone-query` | `<search>` | `search` (natif) | **le champ de saisie** | toujours |
| 2 | `search-zone-categories` | `<nav>` | `navigation` | le conteneur | `isTabSearchActive()` |
| 3 | `search-zone-filters` | `<section>` | `region` | le conteneur | `hasFiltersZone()` |
| 4 | `search-zone-options` | `<section role="group">` | *aucun* (volontaire) | le conteneur | `hasRowCount()` |
| 5 | `search-zone-results` | `<section>` | `region` | **la ligne active de la grille** | toujours |

Chaque conteneur porte `tabindex="-1"` et `data-page-zone`.

**Deux zones visent un élément précis plutôt que leur conteneur**, et c'est un partage assumé : quand
une zone n'a qu'une destination évidente, s'arrêter sur le conteneur coûterait une tabulation pour
rien — le champ de recherche est là pour qu'on y écrive, la liste pour qu'on la parcoure. Quand la zone
est un groupe de contrôles équivalents (catégories, filtres, options), le conteneur est la cible
honnête : il est annoncé avec le nom de la zone, et `Tab` choisit ensuite un contrôle.

Pour la zone 5, c'est la cellule **active** qui est visée, pas la première : la grille a un tabindex
tournant, donc l'active est là où l'utilisateur s'était arrêté. Au premier saut c'est la première ligne
de toute façon. Le conteneur reste le repli — sans résultat il n'y a pas de ligne, et la région
englobe aussi le message « aucun résultat » et l'erreur, donc le raccourci continue de fonctionner.

`data-page-zone` sert aussi de point d'accroche à la règle d'anneau de focus (`src/styles.css`) et à
l'audit d'accessibilité. Cet anneau ne se voit donc que sur les zones visant leur conteneur, et sur les
deux autres en repli : ailleurs, c'est l'anneau propre du champ ou de la cellule qui s'affiche.

La zone des options n'est délibérément **pas** un repère : la page en compte déjà six (deux `navigation`, `search`,
deux `region`, `main`, plus `complementary` quand le tiroir est ouvert), et au-delà la navigation par
repères perd son intérêt. Un `role="group"` reste annoncé au focus.

## Les raccourcis

Deux familles, et la distinction est le cœur du dispositif :

| Portée | Raccourci | Action |
| --- | --- | --- |
| **Globale** — même sens sur toutes les pages | `Alt+1`, `Alt+2` | Accueil, Recherche (la sidebar) |
| | `/`, `Shift+/`, `Ctrl+K` | le champ de recherche |
| | `Alt+0`, `Shift+?` | l'aide des raccourcis |
| **Contextuelle** — la page courante | `F6`, `Shift+F6` | zone suivante / précédente, en boucle |
| | `Tab` | les liens d'évitement, pour un accès direct |

`Alt+<chiffre>` est réservé à la **navigation globale** : une combinaison aussi accessible ne vaut que
si elle désigne toujours la même chose, et seule la navigation de l'application remplit ce critère. Des
zones de page ne peuvent pas la revendiquer — `Alt+3` voudrait dire « filtres » ici et autre chose
ailleurs.

Les zones se parcourent donc avec `F6`, la convention pour « région suivante » (Windows, les pratiques
ARIA, Office sur le web, VS Code) : contextuelle par nature, sans numérotation à réserver, et sans rien
à apprendre. Le champ de recherche fait exception avec ses propres combinaisons, parce que l'atteindre
n'est pas un geste propre à cette page.

Côté sidebar, les raccourcis sont posés sur les **destinations**, pas sur les liens affichés : l'entrée
« Recherche » disparaît de la barre quand on est déjà sur la page, et un raccourci qui existe sur
certaines pages seulement ne se mémorise pas. `Alt+3` et suivants restent libres — les entrées
assistant et agent dépendent de la configuration, les numéroter demande un ordre déclaré plutôt que
l'ordre du DOM.

## Points clés

| Bloc | Rôle |
| --- | --- |
| **#zoneSkipLinks** | `ng-template` rendu une fois au-dessus des deux branches — les `id` de zone vivent dans les branches, mais une seule est instanciée. Des `<button>`, pas des `<a href="#id">` : l'application est en routage à hash, un fragment déclencherait une navigation. |
| **#categoriesZone** | `ng-template` partagé : markup identique dans les deux branches. |
| **#resultsList** | `ng-template` défini une seule fois, utilisé dans les deux branches. La `<section>` de zone l'enveloppe **entièrement** — elle englobe le `role="status"`, le squelette, l'erreur et `NoResult`, de sorte que la zone existe même à zéro résultat. |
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
