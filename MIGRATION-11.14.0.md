# Guide de migration Mint — 11.14.0 → prochaine version

> Ce document compare `release/11.14.0` (version actuelle en production) à l'état courant de la prochaine version de Mint, encore en développement. **Cet état est un instantané de travail, pas l'état final livré** : certains points (registre npm privé, coexistence temporaire de `@sinequa/ui`, shim `ngx-sonner`) sont amenés à évoluer d'ici la release et sont signalés comme tels ci-dessous.

## Sommaire

1. [Résumé exécutif](#1-résumé-exécutif)
2. [Dépendances majeures](#2-dépendances-majeures)
3. [Architecture applicative](#3-architecture-applicative)
4. [Theming — migrer sa personnalisation de marque](#4-theming--migrer-sa-personnalisation-de-marque)
5. [Nouveaux concepts de programmation](#5-nouveaux-concepts-de-programmation)
6. [Breaking changes API sur les composants partagés](#6-breaking-changes-api-sur-les-composants-partagés)
7. [Configuration build](#7-configuration-build)
8. [Documentation (Docusaurus → Fumadocs)](#8-documentation-docusaurus--fumadocs)
9. [Accessibilité (RGAA/WCAG)](#9-accessibilité-rgaawcag)
10. [Checklist de migration récapitulative](#10-checklist-de-migration-récapitulative)

---

## 1. Résumé exécutif

| # | Sujet | Niveau de risque | Détail |
|---|---|---|---|
| 1 | Angular 20 → 22, TypeScript 5.8 → 6.0 | 🔴 Bloquant | [§2](#2-dépendances-majeures) — montée majeure ×2, à valider intégralement |
| 2 | `src/app/` (11.14.0) est du code mort, non exécuté — votre base réelle est `src/app2/` | ℹ️ À lire avant tout | [§3](#3-architecture-applicative) — si vous avez personnalisé `src/app/`, ces changements n'ont jamais été actifs en production ; ceux sur `src/app2/` sont, eux, préservés (renommé `src/app/` dans la version cible) |
| 3 | Réorganisation `src/` en `core/`/`pages/`/`shared/` (nouveaux alias tsconfig) | 🔴 Bloquant | [§3](#3-architecture-applicative) — quasiment tous les chemins internes de l'application changent |
| 4 | Suppression de `src/themes/` et `theme.css` (classes Tailwind legacy mortes) | 🔴 Bloquant, silencieux | [§4](#4-theming--migrer-sa-personnalisation-de-marque) — aucune erreur de build, régression visuelle pure |
| 5 | `DialogService.open(X)` → pattern callable `X.call(props)` | 🔴 Bloquant | [§5.1](#51-pattern-callable--providecallable--createcallable--injectcallref) |
| 6 | `app-search` / `SearchComponent` : inputs et méthodes renommés | 🔴 Bloquant | [§6](#6-breaking-changes-api-sur-les-composants-partagés) |
| 7 | `keyux` supprimé → `provideKeyboardShortcuts()` | 🟠 À vérifier | [§5.3](#53-providekeyboardshortcuts--keyboardshortcutsservice) |
| 8 | `ngx-sonner` → shim local vers `sonner-a11y` | 🟠 À vérifier (conditionnel) | [§2](#2-dépendances-majeures) — peut disparaître d'ici la release |
| 9 | `@sinequa/ui` en coexistence transitoire avec `@sinequa/galactik` | 🟠 À vérifier (transitoire) | [§2](#2-dépendances-majeures), [§6](#6-breaking-changes-api-sur-les-composants-partagés) |
| 10 | `Sidebar` : réécriture complète `@sinequa/ui` → `@sinequa/galactik` — aucune classe commune, persistance et raccourci clavier désormais à la charge de l'application | 🔴 Bloquant | [§6.1](#61-sidebar--migration-complète-de-sinequaui-vers-sinequagalactik) |
| 11 | `AvatarComponent` déplacé `@sinequa/ui` → `@sinequa/galactik` | 🟡 Cosmétique | [§6](#6-breaking-changes-api-sur-les-composants-partagés) |
| 11bis | Utilitaire `cn` déplacé `@sinequa/ui`/`@sinequa/galactik` → nouveau package npm `cn` | 🟡 Cosmétique | [§2](#2-dépendances-majeures), [§6](#6-breaking-changes-api-sur-les-composants-partagés) |
| 12 | `src/highlights.css` retiré du build global | 🟡 Cosmétique | [§7](#7-configuration-build) |
| 13 | Nouvelle page `/sitemap`, navigation clavier par zones (F6) — `/chat` existe déjà en 11.14.0 (`src/app2/pages/agent/`) | ℹ️ Fonctionnalité | [§5.4](#54-navigation-par-zones-au-clavier-f6--shiftf6), [§9](#9-accessibilité-rgaawcag) |
| 14 | Docusaurus → Fumadocs (`docs-site/`) | 🟡 Cosmétique (si doc forkée) | [§8](#8-documentation-docusaurus--fumadocs) |

---

## 2. Dépendances majeures

| Dépendance | Mint 11.14.0 | Mint (instantané actuel) | Statut à la release |
|---|---|---|---|
| `@angular/core`, `@angular/common`, `@angular/forms`, `@angular/router`, `@angular/cdk`, etc. | `^20.3.27` | `^22.0.0` | Ferme — montée majeure ×2 |
| `@angular/aria` | absent | `^22.0.0` | Ferme — nouvelle dépendance officielle (voir [§5.2](#52-angulararia--primitives-headless-aria)) |
| `typescript` | `~5.8.3` | `~6.0.3` | Ferme |
| `@ngrx/signals`, `@ngrx/store` | `^20.1.0` | `^21.1.0` | Ferme (suit Angular) |
| `@sinequa/atomic-angular` | `^1.10.0` | `^2.0.0-next.27` | Ferme — montée majeure, nouveau socle Angular 22 + galactik |
| `@sinequa/galactik` | absent | `^2.0.0-next.27` | Ferme — nouveau design system, remplace progressivement `@sinequa/ui` |
| `@sinequa/atomic` | `^2.4.0` | `^2.3.2` | Sera sur sa dernière version disponible à la release — le numéro observé dans l'instantané n'est qu'un artefact de synchronisation du monorepo en cours de développement |
| `@sinequa/ui` | `^1.4.1` | `^2.0.0-next.17` | **Transitoire** — cette librairie est amenée à disparaître des dépendances à la release, entièrement remplacée par `@sinequa/galactik`. Ne construisez pas de nouvelle personnalisation dessus ; migrez directement vers galactik (voir [§6](#6-breaking-changes-api-sur-les-composants-partagés)) |
| `cn` | absent | `^0.2.5` | Ferme — nouveau package npm dédié pour l'utilitaire `cn` (fusion de classes Tailwind), qui remplace l'export `cn` autrefois réexporté par `@sinequa/ui`/`@sinequa/galactik` (voir [§6](#6-breaking-changes-api-sur-les-composants-partagés)) |
| `keyux` | `^0.8.2` | supprimé | Ferme — remplacé par `provideKeyboardShortcuts()` ([§5.3](#53-providekeyboardshortcuts--keyboardshortcutsservice)) |
| `ngx-sonner` | `^3.1.0` | `file:shims/ngx-sonner` (shim local vers `sonner-a11y`) | **Conditionnel** — ce shim n'existe que parce que `@sinequa/agent`/`@sinequa/assistant` ne sont peut-être pas encore migrés vers Angular 22 et le nouveau système de toasts au moment de cet instantané. Il peut disparaître d'ici la release si ces librairies rattrapent la migration : vérifiez l'état réel de vos dépendances sur votre version cible plutôt que de vous fier à ce point. Si le shim est toujours présent, notez que son API est partielle : `toast.custom` et `toast.promise` ne sont pas implémentés, `NgxSonnerToaster` non plus |

Le registre npm privé actuellement épinglé dans `.npmrc` (scope `@sinequa` sur `npm.sinequa.com`) n'est pas un prérequis à anticiper : à la release, toutes les librairies `@sinequa/*` seront publiées sur le registre npm public.

---

## 3. Architecture applicative

### 3.1 Avertissement préalable : `src/app/` (11.14.0) est du code mort

Mint 11.14.0 contient deux arborescences applicatives, mais **une seule tourne réellement en production** :

- `src/app/` — l'ancienne UI (navbar/sidebar/user-menu "classiques", `DrawerStackService`, `ListItemComponent`, ancien `ngx-sonner`) ;
- `src/app2/` — la nouvelle UI, déjà basée sur les mêmes fondations qu'aujourd'hui (galactik pour partie, alias `@config`/`@registry`/`@components`/etc.).

`src/main.ts` (le seul fichier listé dans `tsconfig.app.json`) bootstrap **`./app2/app.component` et `./app2/app.config`** — jamais `./app/...`. Ce switch date du commit `433e8556` ("fix(agent): navigate to selected saved chat from history"), dont le message est explicite : *"Also bootstrap the app from app2 (app.component/app.config) instead of the legacy app entrypoint, so the app2 implementation — including this agent page — is actually used."* Aucun fichier hors de `src/app/` lui-même n'importe quoi que ce soit depuis `src/app/`.

**Conséquence concrète pour vous** : si vous avez personnalisé `src/app/`, ces modifications n'ont jamais été actives dans votre application en production — elles ne sont donc "perdues" par rien, puisqu'elles n'agissaient déjà pas. Votre base de départ réelle, celle qu'il faut comparer à la version cible, est **`src/app2/`** (et les dossiers plats consommés par ses alias : `src/config/`, `src/registry/`, `src/services/`, `src/utils/`, `src/pipes/`, `src/composables/`, `src/components/`). Toute la suite de cette section compare donc la version cible à `src/app2/`, pas à `src/app/`.

### 3.2 Ce qui a réellement changé depuis votre `src/app2/`

Bonne nouvelle : `src/app2/` en 11.14.0 est déjà, pour la quasi-totalité des fichiers, identique à ce que documentait la version précédente de ce guide comme "l'état après fusion app2→app" — ce renommage en lui-même ne bouge donc presque rien pour vous. `src/composables/README.md` (11.14.0) le formulait déjà ainsi, en anticipant la coexistence :

```
Reusable Angular functions ("injectable function" pattern) shared between `src/app` and `src/app2`.
```

Ce fichier vit aujourd'hui à `core/composables/README.md` (voir [§3.3](#33-la-réorganisation-corepagesshared)) et sa phrase d'intro a été mise à jour en conséquence — plus de mention de `src/app`/`src/app2`, qui n'ont plus cours.

Les seuls changements de fond entre votre `src/app2/` (11.14.0) et la version juste avant la réorganisation `core/pages/shared` (voir [§3.3](#33-la-réorganisation-corepagesshared)) sont :

| Élément | `src/app2/` (11.14.0) | Juste avant `core/pages/shared` |
|---|---|---|
| `components/cards/menu.ts` | `menu.ts` | renommé `card-menu.ts` |
| Page `/sitemap` | **absente** | ajoutée (RGAA 12.1, seconde navigation) |

Tout le reste — `pages/home/home.ts`, la structure plate de `pages/search/` (`search.layout.ts`, `search-all.ts`, `search-actions.ts`), `pages/widgets/widgets.layout.ts` et sa classe `WidgetsLayout2Component`, le fichier unique `components/sidebar.ts` (déjà distinct du dossier `components/sidebar/sidebar.component.ts` de l'ancien `app/` mort), l'éclatement en `components/sidebar-groups/*`, l'alias `@registry` pointant vers `src/registry/document-type-registry.ts`, et même **la route `/chat` avec `pages/agent/{agent.layout.ts,new.page.ts,id.page.ts}`** — existe **déjà tel quel dans votre `src/app2/`** actuel. `/chat` n'est donc pas une nouveauté de la version cible : vous l'avez déjà.

Le pattern `config/providers/*.providers.ts` (fonction `provideXxx()` retournant des `EnvironmentProviders`, ex. `provideAgent()`, `provideAssistant()`) existe lui aussi déjà : `src/app2/app.config.ts` importe déjà `@config/providers/agent.providers` et `@config/providers/assistant.providers`. Seul l'emplacement de ces fichiers change (voir [§5.8](#58-convention-des-fichiers-providersts)).

Fichiers supprimés à noter (ni dans `src/app2/`, ni dans la version cible) : `src/composables/focus-when-ready.ts`, `src/components/preview/preview-display-mode.service.ts`, `src/components/preview/simple-preview-content/simple-preview-content.ts`, `src/components/search-input.ts`.

### 3.3 La réorganisation `core`/`pages`/`shared`

C'est ici que se trouve le vrai volume de changement. Après le renommage `app2` → `app` ([§3.2](#32-ce-qui-a-réellement-changé-depuis-votre-srcapp2), presque neutre pour vous), le contenu métier de `src/app/` et les dossiers plats à la racine de `src/` (`components/`, `config/`, `composables/`, `pipes/`, `registry/`, `services/`, `utils/`, `styles/`, `css-overrides/`) ont été réorganisés en trois dossiers de premier niveau sous `src/` :

- **`src/core/`** — technique transverse, agnostique de toute page : fusion de `config/` (sauf providers spécifiques), `pipes/`, `registry/`, `services/`, `utils/`, et des composables génériques. Sous-dossiers : `bootstrap/`, `http/`, `i18n/`, `spfx/`, `providers/` (uniquement le générique, ex. `toast.providers.ts`), `composables/`, `pipes/`, `registry/`, `services/`, `utils/`.
- **`src/pages/`** — un dossier par page/domaine métier (`home/`, `sitemap/`, `search/`, `widgets/`, `assistant/`, `agent/`), remonté au niveau racine de `src/` (il n'est plus sous `src/app/`). Chaque page est autonome et expose sa surface publique via un `index.ts` : ce qu'un autre module a le droit de consommer (composant de route, `provideXxx()`, groupe de sidebar). Les providers spécifiques à une page vivent avec elle (`pages/agent/agent.providers.ts`, `pages/assistant/assistant.providers.ts`) plutôt que dans `core/providers/`, pour rester colocalisés avec le reste du code de la page qu'ils configurent (voir [§5.8](#58-convention-des-fichiers-providersts)).
- **`src/shared/`** — UI pure réutilisable par plusieurs pages, sans logique métier propre : `preview/` (sauf la variante spécifique à l'agent), `cards/`, `row-grid/`, `page-zone-skip-links.ts`.

`src/app/` ne garde que la coquille applicative : bootstrap, routing racine, chrome visuel. Son sous-dossier `components/` est renommé `shell/` (lève l'ambiguïté avec l'ancien `src/components/`), et `src/components/sidebar.ts` (votre 11.14.0) atterrit dans `src/app/shell/sidebar/sidebar.ts` (dossier), regroupé avec les entrées génériques du menu de navigation.

**`src/components/` n'existe plus du tout** — entièrement réparti entre `pages/`, `shared/` et `app/shell/`.

### Table de correspondance des fichiers (11.14.0 `src/app2/` → chemin actuel)

| 11.14.0 (`src/app2/` ou dossier plat racine) | Chemin actuel |
|---|---|
| `pages/home/home.ts` | `pages/home/home.ts` |
| `pages/search/{search.layout,search-all,search-actions}.ts` | `pages/search/{search.layout,search-all,search-actions}.ts` (fusionné avec l'ex-`src/components/search/*` : `search.ts`, `search-with-autocomplete.ts`, `autocomplete/`, `saved-search-popover/`) |
| `pages/widgets/widgets.layout.ts` (`WidgetsLayout2Component`) | `pages/widgets/widgets.layout.ts` (fusionné avec l'ex-`src/components/widgets/*` : `bookmarks/`, `collections/`, `recent-searches/`, `saved-searches/`, `widgets-tabs.ts`) |
| `pages/agent/{agent.layout,new.page,id.page}.ts` | `pages/agent/*` (+ `src/components/preview/agent/agent-preview.ts` → `pages/agent/preview/agent-preview.ts`) |
| `src/components/assistant/*`, `src/components/assistant-overview.ts`, `src/composables/inject-assistant-layout.ts` | `pages/assistant/*` |
| `src/components/cards/menu.ts` | `shared/cards/card-menu.ts` |
| `src/components/cards/{record,slide}/`, `src/components/row-grid/`, `src/components/page-zone-skip-links.ts` | `shared/{cards/{record,slide},row-grid,page-zone-skip-links.ts}` |
| `src/components/preview/` (hors `preview/agent/`) | `shared/preview/` |
| `src/components/sidebar.ts` | `app/shell/sidebar/sidebar.ts` |
| `src/components/sidebar-groups/*` | éclaté : `sidebar-group-{agent,agent-history}.ts` → `pages/agent/`, `sidebar-group-assistant.ts` → `pages/assistant/`, `sidebar-group-widgets.ts` → `pages/widgets/`, `sidebar-group-navigation.ts`/`sidebar-user-menu.ts` → `app/shell/sidebar/`, `navigation-shortcuts.ts` → `core/` (partagé par le shell et deux pages) |
| `src/registry/document-type-registry.ts` (alias `@registry`) | `core/registry/document-type-registry.ts` (alias `@core/registry`) |
| `src/config/{bootstrap-new-app,custom-reuse-strategy,fetch-server-page}.ts` | `core/bootstrap/` |
| `src/config/interceptors/` | `core/http/` |
| `src/config/providers/{agent,assistant}.providers.ts` | `pages/{agent,assistant}/{agent,assistant}.providers.ts` (colocalisés, voir [§3.3](#33-la-réorganisation-corepagesshared)) |
| — (11.14.0 : inline dans `AppComponent`)\* | `core/providers/toast.providers.ts` |
| `src/config/spfx/` | `core/spfx/` |
| `src/config/transloco/` | `core/i18n/` |
| `src/composables/{page-zones,inject-tablet-breakpoint,url-query-params-sync}.ts` | `core/composables/` |
| `src/pipes/`, `src/services/`, `src/utils/` | `core/{pipes,services,utils}/` |
| `src/css-overrides/` | `styles/overrides/` |
| `src/styles/` | `styles/tokens/` (+ `styles/{datepicker→overrides/datepicker}/`) |
| — (n'existait pas) | `pages/sitemap/sitemap.ts` (route `/sitemap`, voir [§3.2](#32-ce-qui-a-réellement-changé-depuis-votre-srcapp2)) |

\* Aucun fichier `toast.providers.ts` dédié n'existe en 11.14.0 : la logique de notification y est codée directement dans `AppComponent` (voir [§5.5](#55-providetoasts)).

### Alias tsconfig

Les alias de 11.14.0 (`@components`, `@config`, `@pipes`, `@registry`, `@services`, `@utils`) sont **tous retirés**. La version cible en expose cinq nouveaux :

```jsonc
"paths": {
  "@app/*": ["./src/app/*"],
  "@core/*": ["./src/core/*"],
  "@pages/*": ["./src/pages/*"],
  "@shared/*": ["./src/shared/*"],
  "@styles/*": ["./src/styles/*"]
}
```

Un import `@registry/document-type-registry` (11.14.0) devient `@core/registry/document-type-registry` ; un import `@components/preview/preview` devient `@shared/preview/preview` ou `@pages/agent/preview/agent-preview` selon le fichier (voir la table ci-dessus).

---

## 4. Theming — migrer sa personnalisation de marque

C'est la section la plus impactante de cette migration : le mécanisme de personnalisation visuelle change en profondeur, sans qu'aucune erreur de build ne signale les régressions.

### 4.1 Ce qui change réellement

Les deux versions sont déjà en **Tailwind CSS v4** (déclaration `@theme` en CSS, pas de `tailwind.config.js`). La différence n'est donc **pas** un passage de Tailwind v3 à v4, mais la suppression d'un fichier de compatibilité : `src/theme.css`, qui en 11.14.0 déclarait un bloc `@theme` complet regénérant tous les anciens utilitaires (`bg-primary`, `text-foreground`, `bg-menu`, `from-ai-from`, etc.). En Tailwind v4, **un utilitaire `bg-<nom>` n'existe que si le token correspondant est déclaré dans un bloc `@theme`** — une simple variable `:root` ne suffit pas à faire exister la classe. Ce fichier a été supprimé : **toute classe Tailwind legacy utilisée dans du code applicatif custom cesse silencieusement d'émettre du CSS.** Pas d'erreur de build, juste un rendu cassé.

### 4.2 Le nouveau modèle en couches

La documentation officielle (`docs/mint/reference/css-tokens.mdx`) formalise le nouveau système en couches concentriques :

| Couche | Emplacement | Contenu | Modifiable côté client ? |
|---|---|---|---|
| **1 — Mirror du design system** | `src/styles/tokens/galactik-tokens.css` (+ `-dark.css`) | Primitives de palette (12 rampes de couleurs), tokens sémantiques (`--font-*`, `--bg-*`, `--stroke-*`, `--layer-*`), tokens métriques (`--spacing-*`, `--radius-*`, `--size-*`, `--icon-*`, `--shadow-*`) | **Non.** C'est un reflet fidèle du design system Sinequa — un edit y est silencieusement écrasé/perdu au prochain rafraîchissement, et masque ce qui a réellement été personnalisé. |
| **2a — Valeurs par défaut de Mint** | `src/styles/tokens/app-defaults.css` (§4.6) | Overrides ponctuels pour les composants qui doivent s'écarter du token sémantique global (`--sidebar*`, `--tooltip*`, `--logo-*`), plus quelques tokens de compatibilité pour des librairies tierces qui référencent des tokens absents du design system (ex. `--sage-975`, `--bg-success-lighter` pour `@sinequa/agent`) | **Non.** Maintenu par Mint — vos surcharges vont en couche 2b. |
| **2b — Surcharges de marque** | `src/styles/tokens/brand.css` (§4.9) | Vide par défaut. Le **dernier** `@import` de `src/styles.css` — tout ce que vous y redéclarez gagne la cascade sur toutes les couches précédentes, sans `!important` | **Oui — c'est ici, et uniquement ici, que se fait la personnalisation de marque.** Il n'existe **pas** de couche d'alias générique type `--primary`/`--background`/`--card` : les composants consomment directement les tokens sémantiques galactik (`--bg-primary-base`, etc.), donc c'est ces tokens (ou leur rampe de primitives) qu'il faut réassigner. |
| **3 — Ponts de librairies** | `src/styles/tokens/agent-theme.css`, `src/styles/tokens/sonner-tokens.css`, `src/styles/overrides/` | Variables spécifiques à une librairie tierce non alignée sur le design system (`--agt-*` pour `@sinequa/agent`, `--sonner-*` pour les toasts) | Seulement si vous voulez rethémer spécifiquement cette librairie |

### 4.3 Ancien système (Mint 11.14.0) — comment la marque était personnalisée

Inventaire des fichiers de theming en 11.14.0 :

```
src/theme.css                        # @theme Tailwind de compatibilité (~194 lignes de @theme)
src/highlights.css                   # couleurs des entités extraites (hors Tailwind, en dur)
src/styles/animations.css            # @theme des animations
src/styles/utilities.css             # @utility text-ai / underline-ai / border-ai(-*)
src/themes/chapsvision.css           # MARQUE ACTIVE, importée par styles.css
src/themes/sinequa.css               # marque "par défaut" alternative, non importée
src/themes/galactik-tokens.css       # mirror design system (déjà présent en 11.14.0)
src/themes/galactik-tokens-dark.css  # variante sombre des tokens galactik
src/themes/badge-tokens.css          # tokens dédiés au composant Badge
```

`styles.css` importait `chapsvision.css` **avant** `theme.css` :

```css
@import "tailwindcss";
@import "./themes/chapsvision.css";
@import "./theme.css";
```

`chapsvision.css` déclarait la palette de primitives (`@theme`, 12 rampes de couleurs) puis un bloc `:root`/`.dark` avec ~90 variables applicatives sans préfixe `--color-` (`--primary`, `--background`, `--sidebar`, `--menu-bg`, etc.). `theme.css`, importé ensuite, contenait le vrai `@theme` Tailwind qui mappait chaque variable en classe utilitaire :

```css
@theme {
  --color-primary: var(--primary);
  --color-primary-foreground: var(--primary-foreground);
  --color-background: var(--background);
  --color-foreground: var(--foreground);
  --color-sidebar: var(--sidebar);
  --color-menu-bg: var(--menu-bg);
  --color-ai-from: var(--ai-from);
  --color-ai-via: var(--ai-via);
  --color-ai-to: var(--ai-to);
  /* … ~90 mappings au total : secondary-*, accent-*, destructive-*, tool-card-*,
     sidebar-* (10), aside-*, tooltip-*, success/warning/info/error, header-*, ast-* (~20) … */
}
```

Le pattern de personnalisation (informel, par convention de code, jamais documenté officiellement) consistait à dupliquer `chapsvision.css`, y changer les valeurs de marque, et changer l'import dans `styles.css` — sans jamais toucher `theme.css`, qui restait le contrat Tailwind stable.

### 4.4 Nouveau système (Mint) — architecture détaillée

`src/styles.css` déclare désormais explicitement l'ordre des cascade layers en tête de fichier :

```css
@layer theme, base, vendor, agent, components, utilities;

@import "tailwindcss";
@import "./assets/vendors/fontawesome-pro-6.5.1-web/css/all.min.css" layer(vendor);

@import "./styles/tokens/galactik-tokens.css";
@import "./styles/tokens/galactik-tokens-dark.css";
@import "./styles/tokens/agent-theme.css";
@import "./styles/tokens/sonner-tokens.css";
@import "../node_modules/@sinequa/agent/css/utilities.css";
@import "./styles/overrides/datepicker/styles.css";
@import "./styles/overrides/styles.css";
@import "./styles/tokens/app-defaults.css";  /* valeurs par défaut de Mint — voir §4.6 */
@import "./styles/tokens/brand.css";         /* point d'extension pour votre marque — voir §4.9 */
```

`styles.css` lui-même ne contient plus aucun bloc `:root`/`.dark` : les valeurs applicatives par défaut (sidebar, tooltip, logos, tokens de compatibilité) vivent dans `src/styles/tokens/app-defaults.css`, et `src/styles/tokens/brand.css` — livré vide — est le dernier import, donc le point d'extension officiel pour toute personnalisation de marque, sans jamais éditer `styles.css` (§4.9).

⚠️ **Piège documenté** : `galactik-tokens.css` redéclare *aussi* `@layer theme, base, components, utilities;` (sans `vendor` ni `agent`), sans effet aujourd'hui car `styles.css` est importé en premier et fait foi — mais latent : si l'ordre d'import change un jour, le layer `vendor` (FontAwesome) serait réinjecté après `utilities` et casserait `.sr-only`/`.not-sr-only`.

**`src/themes/`, `chapsvision.css` et `sinequa.css` n'existent plus dans Mint.** La documentation officielle le formule ainsi :

> *"If you are looking for `src/themes/`, it does not exist. Neither does `src/theme.css`. Both were removed, and any copy you find outside `src/styles/` is not imported — editing one produces no effect at all, which is a confusing afternoon."*

### 4.5 Nomenclature des tokens `galactik-tokens.css` (couche 1)

`src/styles/tokens/galactik-tokens.css` contient **367 custom properties**, organisées par catégorie :

| Catégorie | Préfixe | Nombre | Exemples de variantes |
|---|---|---|---|
| Primitives de palette | `--{sage,almond,pink,grey,yellow,orange,green,red,cherry,indigo,blue,cyan}-*` | ~132 | 10-11 nuances par rampe (50 → 950/975) |
| Couleur de texte | `--font-*` | 40 | `-base`, `-muted`, `-hovered`, `-pressed`, `-light`, `-dark`, `-disabled`, `-white`, `-black` |
| Couleur de fond | `--bg-*` | 42 | `-base`, `-base-alt`, `-hovered`, `-pressed`, `-light(er/est)`, `-hover`, `-active`, `-disabled`, `-muted`, `-white` |
| Bordure/contour | `--stroke-*` | 36 | `-focus`, `-primary`, `-secondary`, `-accent`, `-neutral`, `-success`, `-warning`, `-info`, `-error` |
| Espacement | `--spacing-*` | 15 | `none, 4xs, 3xs, 2xs, xs, sm, md, lg, xl, 2xl, 3xl, 4xl, 5xl, 6xl, 7xl` |
| Rayon de bordure | `--radius-*` | 10 | `xs, sm, md, lg, xl, 2xl, 3xl, 4xl, rounded, pill` |
| Ombre | `--shadow-*` | 5 | `1, 2, 3, 4, inner` |
| Voile (overlay) | `--scrim-*` | 2 | `base, stronger` |
| Typographie | `--size-*`, `--family-*`, `--weight-*`, `--line-height-*`, `--style-*` | 23 | tailles `xs`→`3xl`, poids `regular/semibold/bold` (**pas de 500**), interlignes `1`→`6` |
| Icônes | `--icon-*` | 7 | `xs, sm, md, lg, xl, 2xl, 3xl` |
| Hauteur de rangée | `--row-height-*` | 4 | `xs, sm, md, lg` |
| Grille | `--grid-*` | 15 | `gutter/column/margin` × `xs`→`xl` |
| Surfaces contextuelles | `--layer-{100,200,contour,page,brand-accent}-*` | 25 | `layer, on-layer, font, edge, separator` |

Convention de nommage : `--<catégorie>-<intention/scheme>-<variante>`. Ces tokens sémantiques (`--font-*`, `--bg-*`, `--stroke-*`) sont déclarés en simple `:root`, **pas dans un `@theme`** : ils ne génèrent donc **aucune classe utilitaire nommée**. Le pattern de consommation change fondamentalement — on écrit du Tailwind à valeur arbitraire branchée sur variable CSS : `bg-(--bg-primary-base)`, `text-(--font-primary-muted)`, `rounded-(--radius-lg)`, `shadow-(--shadow-2)`, `size-(--icon-md)`.

### 4.6 Couche 2 — les valeurs par défaut de Mint

Contrairement à ce qu'on pourrait attendre d'un fichier qui remplace fonctionnellement `chapsvision.css`, **cette couche ne contient pas d'alias génériques type `--primary`/`--background`/`--card`/`--popover`/`--border`/`--muted`/`--accent`.** Les composants consomment directement les tokens sémantiques galactik (`bg-(--bg-primary-base)`, etc., voir [§4.5](#45-nomenclature-des-tokens-galactik-tokenscss-couche-1)). Ces valeurs par défaut vivent dans `src/styles/tokens/app-defaults.css` — importé par `styles.css` — et non plus dans `styles.css` lui-même : **ce n'est pas le fichier où personnaliser votre marque** (voir [§4.9](#49-personnaliser-les-couleurs-et-le-logo-de-sa-marque) pour le point d'extension prévu à cet effet, `src/styles/tokens/brand.css`). Son contenu se limite à trois catégories :

1. des **tokens de compatibilité** pour des librairies tierces qui référencent des variables absentes du design system (ex. `@sinequa/agent` attend `--bg-success-lighter` et `--sage-975`, qui n'existent pas dans `galactik-tokens.css`) ;
2. des **surfaces qui doivent s'ajuster plutôt que s'inverser** en mode sombre — la sidebar (déjà sombre en thème clair) et le tooltip — pour lesquelles un token sémantique standard produirait l'effet inverse de celui voulu ;
3. les **logos**.

⚠️ **Ce bloc a grossi avec la migration de la Sidebar vers `@sinequa/galactik`** ([§6.1](#61-sidebar--migration-complète-de-sinequaui-vers-sinequagalactik)) : les anciens `--sidebar-scrollbar-thumb`/`--sidebar-scrollbar-thumb-hover` (consommés par l'utilitaire `sidebar-scrollbar`, retiré — la nouvelle Sidebar a sa propre scrollbar intégrée) ont disparu, et cinq tokens que l'ancien composant ne consommait pas ont été ajoutés : `--sidebar-accent-pressed` (état "pressé", distinct de "survolé"), `--sidebar-radius`/`--sidebar-item-radius` (rayons dédiés — `--radius-sm` pour la surface flottante, `--radius-xs` pour une rangée, décision déjà actée dans `GALACTIK_TOKENS_MIGRATION.md` pour "la reprise de la sidebar"), et `--sidebar-group-label`/`--sidebar-disabled` (dérivés de `--sidebar-foreground` à opacité réduite, pas une teinte propre). Si votre fork a copié une version antérieure de ce fichier, alignez-le sur le contenu ci-dessous plutôt que de vous fier à un ancien snapshot.

```css
:root {
  --mobile-header-height: 3.5rem;
  --cdk-z-index-overlay: 5000; /* consommé par styles/overrides/angular-cdk.css */

  /* Tokens référencés par @sinequa/agent mais absents du design system galactik — défauts de la
     lib, à retirer si galactik les publie un jour. Ne PAS les mettre dans galactik-tokens.css,
     qui doit rester un mirror fidèle. */
  --sage-975: #222d30;
  --bg-success-lighter: var(--green-100);

  /* Tooltip : surface inversée par rapport à la page, donc la paire doit s'inverser ensemble.
     Piège : --font-neutral-black/-white s'inversent CHACUN de son côté en sombre — les utiliser
     en paire donnerait du clair sur clair. --font-primary-dark / --bg-neutral-white s'inversent
     bien comme couple. */
  --tooltip: var(--font-primary-dark);
  --tooltip-foreground: var(--bg-neutral-white);

  /* Sidebar : seul bloc où une paire :root/.dark explicite est justifiée — déjà sombre en clair,
     elle doit s'ajuster d'un cran et non s'inverser. */
  --sidebar: var(--sage-950);
  --sidebar-foreground: var(--sage-200);
  --sidebar-accent: oklch(from var(--sage-800) l c h / 30%);
  --sidebar-accent-foreground: var(--sage-50);
  --sidebar-active: var(--sage-700);
  --sidebar-active-foreground: var(--absolute-pure-white);
  --sidebar-border: var(--sage-900);
  --sidebar-ring: var(--stroke-focus);
  /* Nouveau avec la Sidebar galactik (§6.1) : "pressé" a besoin de sa propre valeur (un cran plus
     fort que le survol, même teinte que --sidebar-accent) pour ne pas retomber sur le défaut
     galactik dès que l'autre est défini ici. Rayons selon la décision déjà actée pour "la reprise
     de la sidebar" : --radius-sm pour une surface flottante, --radius-xs pour une rangée.
     Group-label et disabled dérivent de --sidebar-foreground à opacité réduite — une déclinaison
     de la même couleur, pas une couleur propre, aucun des deux n'ayant de sens de marque au-delà. */
  --sidebar-accent-pressed: oklch(from var(--sage-800) l c h / 45%);
  --sidebar-radius: var(--radius-sm);
  --sidebar-item-radius: var(--radius-xs);
  --sidebar-group-label: oklch(from var(--sidebar-foreground) l c h / 65%);
  --sidebar-disabled: oklch(from var(--sidebar-foreground) l c h / 40%);

  /* Avatar utilisateur, en pied de sidebar. L'Avatar galactik peint des tokens sémantiques par
     défaut, qui s'inversent en sombre : --bg-primary-light y résout vers --sage-900, la valeur
     même de --sidebar, et le badge disparaît dans son propre fond. Comme le reste de ce bloc, la
     paire s'ajuste d'un cran entre les thèmes plutôt que de s'inverser. */
  --sidebar-avatar: var(--sage-200);
  --sidebar-avatar-foreground: var(--sage-800);

  /* Logos — fallbacks, écrasés au runtime par bootstrapApp() (@sinequa/atomic-angular) depuis la
     configuration admin JSON, qui pose --logo-{light,dark}-{small,large,sidebar} sur <html>.
     Chemins relatifs à src/styles/tokens/, d'où le préfixe ../../assets/. */
  --logo-small-url: url("../../assets/logo/logo-small-white.svg");
  --logo-large-url: url("../../assets/logo/logo-sinequa.svg");
  --logo-large-alt-url: url("../../assets/logo/logo-sinequa-white.svg");
  --logo-small: var(--logo-light-small, var(--logo-small-url));
  --logo-large: var(--logo-light-large, var(--logo-large-url));
  --logo-sidebar: var(--logo-light-sidebar, var(--logo-large-alt-url));
  --logo-large-alt: var(--logo-large-alt-url);
  --logo-alt-text: "Sinequa logo";
}

/* Classe togglée sur <html> dans app.ts. Tout le reste bascule via
   styles/tokens/galactik-tokens-dark.css : seuls la sidebar et les logos ont besoin d'une paire explicite. */
.dark {
  --sidebar: var(--sage-900);
  --sidebar-foreground: var(--sage-100);
  --sidebar-accent: oklch(from var(--sage-975) l c h / 30%);
  --sidebar-accent-foreground: var(--sage-50);
  --sidebar-active: var(--sage-975);
  --sidebar-active-foreground: var(--absolute-pure-white);
  --sidebar-border: oklch(1 0 0 / 10%);
  --sidebar-accent-pressed: oklch(from var(--sage-975) l c h / 45%);
  --sidebar-group-label: oklch(from var(--sidebar-foreground) l c h / 65%);
  --sidebar-disabled: oklch(from var(--sidebar-foreground) l c h / 40%);
  --sidebar-avatar: var(--sage-100);
  --sidebar-avatar-foreground: var(--sage-900);

  --logo-large-url: url("../../assets/logo/logo-sinequa-white.svg");
  --logo-small: var(--logo-dark-small, var(--logo-small-url));
  --logo-large: var(--logo-dark-large, var(--logo-large-url));
  --logo-sidebar: var(--logo-dark-sidebar, var(--logo-large-alt-url));
}
```

Notez que `--sidebar-radius`/`--sidebar-item-radius` n'ont pas de paire `.dark` : ce sont des rayons de bordure, pas des couleurs, identiques dans les deux thèmes — seule `--sidebar-ring` (couleur de l'anneau de focus) en aurait éventuellement besoin, et elle réutilise déjà `--stroke-focus`, qui s'inverse tout seul via `galactik-tokens-dark.css`.

**Conséquence directe pour votre personnalisation de marque** : n'attendez pas de trouver un `--primary` ou un `--background` à réassigner dans ce fichier, ni de trouver la moindre variable dans `styles.css` lui-même (qui n'en contient plus aucune) — la couleur de marque se règle dans `src/styles/tokens/brand.css`, en réassignant le token sémantique galactik lui-même (`--bg-primary-base`) ou, mieux, sa rampe de primitives, comme décrit en [§4.9](#49-personnaliser-les-couleurs-et-le-logo-de-sa-marque).

### 4.7 Mécanisme du dark mode

`src/styles/tokens/galactik-tokens-dark.css` réassigne les tokens sémantiques sous le sélecteur **`:root.dark`** (et non `.dark` seul) :

```css
:root.dark {
  --font-primary-dark: var(--grey-200);
  --font-primary-base: var(--grey-100);
  /* réassigne UNIQUEMENT les tokens sémantiques --font-*/--bg-*/--stroke-*/--shadow-*/--scrim-*
     vers d'autres primitives — jamais les primitives elles-mêmes */
}
```

Le choix de `:root.dark` (spécificité `(0,2,0)`) plutôt que `.dark` seul `(0,1,0)` est volontaire : il garantit que ces réassignations gagnent systématiquement, quel que soit l'ordre d'injection dans la cascade — important car plusieurs librairies posent leur propre `.dark`.

**Activation** : classe `dark` posée sur `<html>`, pilotée par un `effect()` réactif (pas un script one-shot) dans `app.ts` :

```ts
effect(() => {
  document.documentElement.classList.toggle("dark", this.userSettingsStore.isDarkMode());
});
```

Persisté via les paramètres utilisateur (pas seulement `prefers-color-scheme`) — un `effect()` réactif est nécessaire car un logout/login sans reload complet ne redéclencherait pas un script exécuté une seule fois au bootstrap.

⚠️ **Limitation connue du socle** (pas une régression liée à votre personnalisation) : la classe `.dark` n'est posée qu'après résolution complète de `bootstrapApplication`, donc un utilisateur en thème sombre peut voir un flash blanc avant le basculement.

### 4.8 Le mécanisme du "gate" CSS pour `@sinequa/agent`

`@sinequa/agent` ne livre aucun thème propre : ses composants compilés utilisent en dur ~750 occurrences de classes Tailwind legacy (`bg-primary`, `text-primary`, `bg-menu-bg`, `bg-tool-card-widget`…). Sans fournisseur de ces noms, ces classes n'émettent aucun CSS (tool-cards transparentes, modales sans fond).

Une tentative de bundle Tailwind séparé pour `/chat` a été abandonnée : Tailwind garantit l'ordre "variantes après utilitaires nus" **seulement à l'intérieur d'une même passe** ; deux passes dans le même `@layer utilities` perdent cette garantie (mesuré : `.hidden` du bundle agent battait systématiquement `.md:block` du bundle principal, faisant disparaître la sidebar sur `/chat`).

**Solution retenue** : une seule passe Tailwind, où seules les *valeurs* (pas les règles) sont conditionnées à la route, via le pattern `var(--agt-gate, <token-galactik>)` :

```css
:root {
  --agt-gate: ; /* valeur vide : le fallback n'est PAS utilisé */
}
html.agent-theme {
  --agt-gate: initial; /* garanti invalide dans un var() → active le fallback */
}

@theme static {
  --color-background: var(--agt-gate, var(--bg-neutral-white));
  --color-primary: var(--agt-gate, var(--bg-primary-base));
  /* … ~70 entrées de ce type */
}
```

Hors de `/chat`, `--agt-gate` vaut une chaîne vide → `var(--color-primary)` est invalide → la règle `.bg-primary { … }` est ignorée (équivalent à "pas de règle"). Sur `/chat`, la classe `agent-theme` est posée sur `<html>` (pas sur l'élément hôte, car la librairie rend des portails hors de son sous-arbre DOM) par `enableAgentTheme()`, appelée dans le constructeur d'`AgentLayoutComponent` :

```ts
const CLASS = "agent-theme";
export function enableAgentTheme(): void {
  document.documentElement.classList.add(CLASS);
}
// constructeur d'AgentLayoutComponent :
constructor() {
  enableAgentTheme();
  this.destroyRef.onDestroy(() => disableAgentTheme());
}
```
`--agt-gate` vaut alors `initial` (garanti invalide dans un `var()`) → le fallback (le vrai token galactik) est utilisé.

### 4.9 Personnaliser les couleurs et le logo de sa marque

> **Ce qui change concrètement pour vous, next release vs 11.14.0** : en 11.14.0, personnaliser la marque consistait à dupliquer `src/themes/chapsvision.css` et y redéfinir ~90 variables applicatives nommées (`--primary`, `--sidebar`, etc.), puis changer l'import dans `styles.css`. Dans Mint, il n'y a plus ni fichier dédié ni variables `--primary`/`--accent` à chercher (§4.6) : `src/styles.css` expose un **point d'extension officiel dédié**, `src/styles/tokens/brand.css` — un fichier livré vide, importé en tout dernier, où vous redéfinissez la **rampe de couleurs primitives** consommée par les composants. Le détail et la méthode complète suivent.

#### Le point d'extension officiel — `src/styles/tokens/brand.css`

`src/styles.css` est un fichier **maintenu par Sinequa**, amené à évoluer à chaque nouvelle release. Pour qu'aucune surcharge de marque n'ait jamais à y être écrite directement — et donc qu'aucun `git pull`/mise à jour depuis Mint ne puisse jamais entrer en conflit avec elle — Mint réserve un fichier dédié, importé **en tout dernier** dans `src/styles.css` :

```css
/* extrait de src/styles.css */
@import "./styles/tokens/app-defaults.css";  /* valeurs par défaut de Mint : sidebar, tooltip, logos, etc. */
@import "./styles/tokens/brand.css";         /* VOTRE point d'extension — dernier import, gagne toujours */
```

`src/styles/tokens/brand.css` est livré **vide** (avec des exemples en commentaire) : c'est le seul fichier destiné à être édité pour une surcharge de marque. Comme c'est le tout dernier `@import`, toute variable que vous y redéclarez gagne automatiquement la cascade sur `galactik-tokens.css`, `galactik-tokens-dark.css` et `app-defaults.css` — **sans avoir besoin de `!important`**, et sans jamais toucher `styles.css` lui-même. Committez ce fichier dans **votre** fork/dépôt (il ne doit pas être ignoré par git, sinon il disparaît au premier clone frais ou pipeline CI) : le principe n'est pas de le cacher à git, mais de le garder hors du périmètre que Mint fait évoluer, pour que vos couleurs ne se mélangent jamais aux lignes que Sinequa modifie dans ses propres fichiers.

Les exemples de code qui suivent sont à écrire dans `src/styles/tokens/brand.css`, pas dans `styles.css`.

#### Comprendre d'où vient la couleur "primary"

Dans `src/styles/tokens/galactik-tokens.css` (couche 1, lu en [§4.5](#45-nomenclature-des-tokens-galactik-tokenscss-couche-1)), la quasi-totalité des tokens `--bg-primary-*`, `--font-primary-*` et `--stroke-primary-*` — donc les boutons, les surfaces "brand" (`--layer-contour-*`, `--layer-brand-accent-*`) et la plupart des textes/bordures "primary" — sont des **alias vers une seule rampe de primitives, `--sage-*`** (nuances `50` à `950`). L'anneau de focus clavier (`--stroke-focus`) et les tokens "accent" (`--bg-accent-*`, `--font-accent-*`) suivent une rampe différente, `--pink-*`. Rebrander "primary" = rebrander la rampe `--sage-*` ; rebrander l'accent/focus = rebrander la rampe `--pink-*`.

#### Méthode rapide (documentée officiellement) — un seul token

Pour un test visuel ponctuel, la documentation officielle (`docs/mint/start/first-customization.mdx`) montre :

```css title="src/styles/tokens/brand.css"
:root {
  --bg-primary-base: var(--sage-600);
}
:root.dark {
  --bg-primary-base: var(--sage-500);
}
```

⚠️ **Limite** : seul l'état "base" change. Les états dérivés (`--bg-primary-hovered`, `-pressed`, `-light`, `-lighter`, `-lightest`, et la plupart des `--font-primary-*`/`--stroke-primary-*`) continuent de pointer vers les nuances **sage d'origine** : survol, appui et fonds clairs restent teal/sage, visuellement incohérents avec une marque d'une autre teinte. Utile pour un test rapide, pas pour une mise en production. Notez que le second bloc `:root.dark` reste requis avec cette méthode précise (elle ne réassigne qu'un token isolé, sans passer par la rampe) : `galactik-tokens-dark.css` réassigne ce même token sous `:root.dark`, qui gagnerait sinon en mode sombre.

#### Méthode complète (recommandée pour une vraie compatibilité de marque) — redéfinir la rampe de primitives

Puisque tous les états dérivent de `--sage-*`, il suffit de redéfinir les nuances de cette rampe une seule fois, dans `src/styles/tokens/brand.css` — **sans bloc `.dark` séparé pour les couleurs elles-mêmes** :

```css title="src/styles/tokens/brand.css"
:root {
  --sage-50: #f4f7f6;
  --sage-100: #e6ede9;
  --sage-200: #c9dbd2;
  --sage-300: #a3c2b3;
  --sage-400: #78a690;
  --sage-500: #558a72;
  --sage-600: #3f6f5a;
  --sage-700: #345a49;
  --sage-800: #2b483c;
  --sage-900: #223a30;
  --sage-950: #182821;
  --sage-975: #101c17; /* voir piège ci-dessous : requis même si absent de galactik-tokens.css */
}
```

Vous ne modifiez jamais `galactik-tokens.css` lui-même (couche 1, interdit — voir plus bas) : vous redéclarez ces mêmes noms de variables dans `brand.css`, qui gagne car c'est le dernier fichier importé. Tout ce qui consomme `--sage-*` bascule alors automatiquement, **dans les deux thèmes, sans rien dupliquer en `.dark`** : `galactik-tokens-dark.css` ne réassigne que des tokens *sémantiques* vers d'autres nuances de la même rampe (ex. `--bg-primary-base: var(--sage-700)` en sombre contre `var(--sage-800)` en clair) — puisque vous redéfinissez la rampe elle-même plutôt que les alias sémantiques, les deux thèmes lisent vos nouvelles couleurs sans intervention supplémentaire.

⚠️ **Piège spécifique à Mint, vérifié dans le code** : `galactik-tokens.css` ne définit que 11 nuances (`50` → `950`). Mais `src/styles/tokens/app-defaults.css` ajoute une 12ᵉ nuance, `--sage-975`, à l'origine pour combler un token manquant côté `@sinequa/agent` — et `galactik-tokens-dark.css` s'en sert *aussi* pour `--bg-primary-lightest` en mode sombre. Comme `brand.css` est importé *après* `app-defaults.css`, redéfinir `--sage-975` dans `brand.css` fonctionne normalement — mais si vous oubliez cette 12ᵉ nuance, ce token précis reste à l'ancienne teinte teal en sombre. **Fournissez donc 12 nuances, pas 11.**

⚠️ **Exceptions qui ne suivent pas la rampe `--sage-*`**, à vérifier si votre marque doit être cohérente à 100 % :
- En sombre, `--font-primary-base` et `--font-primary-dark` pointent vers la rampe neutre **grey**, pas sage — comportement volontaire (texte lisible plutôt que teinté), généralement à conserver tel quel.
- En sombre, `--stroke-primary-base` pointe vers `--cyan-400` et non une nuance de sage, dans l'état actuel du design system. Si la cohérence de bordure "primary" en sombre compte pour votre marque, surchargez ce token spécifiquement (dans `brand.css`) après avoir redéfini la rampe.

**Accent et anneau de focus** : si votre identité de marque doit aussi se refléter sur l'anneau de focus clavier ou les surfaces "accent", appliquez la même logique à la rampe `--pink-*` — en gardant à l'esprit qu'elle est partagée par tous les usages "accent" du design system, pas seulement le focus.

**Générer une rampe compatible** : conservez, pour chaque nuance, une luminosité relative proche de celle de la rampe sage d'origine plutôt que de choisir 12 couleurs au hasard — c'est ce qui garantit que les ratios de contraste déjà validés par Sinequa entre `--bg-primary-*` et `--font-*`/`--absolute-*` restent corrects avec votre teinte. Vérifiez ensuite au clavier et à l'œil (§4.11 étape 7).

#### Le logo

Pour le logo (sans passer par la configuration admin), dans `brand.css` — les chemins sont relatifs à `src/styles/tokens/`, donc préfixés `../../assets/...` :

```css title="src/styles/tokens/brand.css"
:root {
  --logo-small-url: url("../../assets/logo/my-mark.svg");
  --logo-large-url: url("../../assets/logo/my-logo.svg");
  --logo-large-alt-url: url("../../assets/logo/my-logo-on-dark.svg");
  --logo-alt-text: "Contoso";
}
```

Si votre organisation gère sa marque via la configuration admin JSON (`general.logo`), ces overrides CSS ne sont que des *fallbacks* : le JSON gagne quand il est présent, et un logo custom n'apparaît jamais sur la page de login (authentification requise avant résolution).

**Interdiction explicite documentée** : ne jamais éditer `galactik-tokens.css`/`-dark.css` (couche 1) — un edit y serait silencieusement écrasé au prochain rafraîchissement du mirror, et le diff masquerait ce qui a réellement été personnalisé. N'éditez pas non plus `styles.css` ou `app-defaults.css` pour une surcharge de marque, même ponctuelle : tout va dans `brand.css`, le point d'extension prévu à cet effet.

### 4.10 Table de correspondance exhaustive — anciens utilitaires morts → nouvelle écriture

#### Couleurs

| Ancienne classe Tailwind (générée par `theme.css`) | Nouvelle écriture |
|---|---|
| `text-foreground` | `text-(--font-primary-base)` |
| `text-muted-foreground` | `text-(--font-primary-muted)` |
| `text-primary` | `text-(--font-primary-base)` |
| `text-secondary` | `text-(--font-secondary-base)` |
| `text-destructive` | `text-(--font-error-base)` |
| `bg-background` | `bg-(--bg-neutral-white)` |
| `bg-primary` / `text-primary-foreground` | `bg-(--bg-primary-base)` / `text-(--font-neutral-white)` |
| `bg-secondary` | `bg-(--bg-secondary-base)` |
| `bg-muted` | `bg-(--bg-neutral-base)` |
| `bg-accent` / `text-accent-foreground` | `bg-(--bg-accent-base-alt)` / `text-(--font-accent-base)` |
| `bg-destructive` | `bg-(--bg-error-base)` |
| `bg-success` / `text-success-foreground` | `bg-(--bg-success-base)` / `text-(--font-success-base)` |
| `bg-warning` / `text-warning-foreground` | `bg-(--bg-warning-base)` / `text-(--font-warning-base)` |
| `bg-info` / `text-info-foreground` | `bg-(--bg-info-base)` / `text-(--font-info-base)` |
| `bg-error` / `text-error-foreground` | `bg-(--bg-error-base)` / `text-(--font-error-base)` |
| `bg-menu` / `bg-menu-bg` | `bg-(--bg-neutral-white)` |
| `border-menu-border` | `border-(--stroke-neutral-disabled)` |
| `text-card-foreground` | `text-(--font-primary-base)` |
| `bg-tool-card-widget` / `border-tool-card-border` | `bg-(--bg-primary-lightest)` / `border-(--stroke-neutral-disabled)` |
| `bg-input` | `bg-(--bg-primary-lightest)` |
| `border-input-border` | `border-(--stroke-primary-lighter)` |
| `ring-ring` | `ring-(--stroke-focus)` |
| `bg-disabled` | `bg-(--bg-neutral-disabled)` |
| `bg-sidebar` / `text-sidebar-foreground` | `bg-(--sidebar)` / `text-(--sidebar-foreground)` (couche 2a, `app-defaults.css`) |
| `bg-sidebar-accent` / `text-sidebar-accent-foreground` | `bg-(--sidebar-accent)` / `text-(--sidebar-accent-foreground)` |
| `bg-tooltip` / `text-tooltip-foreground` | `bg-(--tooltip)` / `text-(--tooltip-foreground)` |
| `from-ai-from via-ai-via to-ai-to` | `from-(--bg-accent-base-alt)/40 to-(--bg-accent-hover)/40` |
| `bg-white` / `bg-black` | `bg-(--absolute-pure-white)` / `bg-(--absolute-black)` |
| `bg-backdrop` | Mort des deux côtés — un `<dialog>` natif utilise `::backdrop`, les *sheets* utilisent `--scrim-base` |

#### Espacement (échelle non linéaire — piège)

| Tailwind natif | px | Token galactik |
|---|---|---|
| `0.5` | 2 | `--spacing-4xs` |
| `1` | 4 | `--spacing-3xs` |
| `2` | 8 | `--spacing-2xs` |
| `2.5` | 10 | `--spacing-sm` |
| `3` | 12 | `--spacing-xs` |
| `4` | 16 | `--spacing-md` |
| `5` | 20 | `--spacing-lg` |
| `6` | 24 | `--spacing-xl` |
| `8` | 32 | `--spacing-2xl` |
| `9` | 36 | `--spacing-3xl` |
| `10` | 40 | `--spacing-4xl` |

⚠️ `--spacing-sm` vaut **10px** (pas 12), `--spacing-lg` vaut **20px** — l'échelle n'est pas un simple ×4. Écrivez `px-(--spacing-xl)`, `gap-(--spacing-2xs)`.

#### Border-radius

Échelle : `xs` 4px · `sm` 8px · `md` 12px · `lg` 16px · `xl` 20px · `2xl` 24px · `3xl` 28px · `4xl` 32px · `rounded`/`pill` 9999px.

⚠️ Piège : `galactik-tokens.css` redéfinit `--radius-*` **après** le `@theme` Tailwind natif, donc `rounded-sm` (Tailwind natif) vaut déjà 8px, `rounded-3xl` vaut 28px. Écrivez explicitement `rounded-(--radius-sm)` pour rendre la dépendance lisible même si le rendu est identique.

#### Ombre / élévation

| Ancien | Nouveau token | Usage |
|---|---|---|
| `shadow-xs`/`shadow-sm` | `--shadow-1` | élévation faible |
| `shadow-lg` | `--shadow-2` | carte/menu flottant |
| — | `--shadow-3` | modale |
| `shadow-2xl` | `--shadow-4` | élévation maximale |
| — | `--shadow-inner` | ombre interne |
| `rgba(0,0,0,x)` en dur | `--scrim-base` / `--scrim-stronger` | voile derrière modale/drawer |

Écriture : `shadow-(--shadow-2)`, pas `shadow-lg`.

#### Typographie

| Tailwind natif | px | Token galactik |
|---|---|---|
| `text-xs` | 12 | `--size-sm` |
| `text-sm` | 14 | `--size-base` |
| `text-base` | 16 | `--size-lg` |
| `text-lg` | 18 | `--size-xl` |
| `text-xl` | 20 | `--size-2xl` |
| `text-2xl` | 24 | `--size-3xl` |

Poids : `--weight-regular` 400 · `--weight-semibold` 600 · `--weight-bold` 700 — **pas de 500** : un `font-medium` legacy devient `font-semibold` (ou `font-normal` si le gras était purement décoratif).

#### Icônes (échelle complète)

| Token | px |
|---|---|
| `--icon-xs` | 12 |
| `--icon-sm` | 14 |
| `--icon-md` | 16 |
| `--icon-lg` | 18 |
| `--icon-xl` | 20 |
| `--icon-2xl` | 24 |
| `--icon-3xl` | 48 |

⚠️ Piège : les icônes rendent un `<svg>` avec `cn("size-4 shrink-0", class())` — seul `size-*`/`size-(--icon-*)` change la taille ; un `text-6xl` posé sur une icône ne fait plus rien. Écriture : `size-(--icon-md)`.

#### Divers à vérifier au cas par cas

| Élément | Statut |
|---|---|
| `.scrollbar-stable` | Vivant, repris tel quel dans `styles.css` |
| `.scrollbar-thin` / `.scrollbar-none` | **Morts** — aucun plugin scrollbar déclaré ; à recréer si votre code en dépend |
| `--z-menu` / `--z-popover` / `--z-drawer`, etc. | Non retrouvés dans `galactik-tokens.css` ni `styles.css` — à vérifier si votre code custom en dépend encore |
| `#gradient-name` (texte en dégradé animé) | Non retrouvé dans `styles.css` actif — à vérifier si la fonctionnalité est encore utilisée chez vous |

### 4.11 Procédure step-by-step — migrer une personnalisation `chapsvision.css`

Cette procédure s'adresse à un client qui, sur Mint 11.14.0, avait dupliqué/édité `src/themes/chapsvision.css` pour poser sa couleur de marque, son logo, et éventuellement retoucher le mode sombre.

**Étape 1 — Extraire ce qui a réellement été personnalisé.** Ne copiez pas tout `chapsvision.css` (redondant avec `galactik-tokens.css`). Isolez uniquement ce qui diffère du thème "par défaut" `sinequa.css` du même dossier :

```bash
diff src/themes/sinequa.css src/themes/chapsvision.css
```

**Étape 2 — Traduire la couleur de marque : redéfinir la rampe `--sage-*` dans `src/styles/tokens/brand.css` (méthode complète, §4.9).** Il n'y a plus de fichier `themes/<marque>.css` séparé à créer, et il n'y a **pas d'alias `--primary`/`--accent`/`--background`** à chercher (voir [§4.6](#46-couche-2--les-valeurs-par-défaut-de-mint)) : toute surcharge de marque va dans `src/styles/tokens/brand.css`, le point d'extension officiel — jamais dans `styles.css`. Pour porter votre couleur de marque, ajoutez-y les 12 nuances de la rampe `--sage-*` (`50` → `975`, voir la méthode complète en [§4.9](#49-personnaliser-les-couleurs-et-le-logo-de-sa-marque)) avec les couleurs de votre marque, en conservant une luminosité relative proche de l'original pour préserver les contrastes déjà validés. Cette redéfinition s'applique automatiquement en clair **et** en sombre, sans duplication. Les logos (§4.9) et, si besoin, la sidebar (étape 4 ci-dessous) se personnalisent dans ce même fichier.

**Étape 3 — Alternative rapide pour un test ponctuel.** Si vous voulez seulement tester rapidement une teinte sans construire une rampe complète, la méthode rapide de [§4.9](#49-personnaliser-les-couleurs-et-le-logo-de-sa-marque) (réassigner uniquement `--bg-primary-base`) fonctionne, mais ne recolore que l'état "base" — hover/pressed/light restent teal/sage. Avec cette méthode, contrairement à la précédente, il faut dupliquer la valeur en `:root.dark` (piège de spécificité expliqué en §4.9), sans quoi la couleur revient silencieusement à la teinte par défaut en mode sombre.

**Étape 4 — Surfaces déjà inversées (sidebar, tooltip).** N'utilisez pas un token sémantique standard (qui s'inverse en sombre) : suivez le pattern déjà en place dans `src/styles/tokens/app-defaults.css` (§4.6) — une paire `:root`/`.dark` explicite avec des **primitives** — et reproduisez-le dans `brand.css` si vous devez personnaliser ces couleurs, en vérifiant le contraste manuellement dans les deux thèmes.

**Étape 5 — Logo.** Mêmes noms de variables qu'en 11.14.0 (`--logo-small-url`, `--logo-large-url`, `--logo-large-alt-url`, `--logo-alt-text`), à surcharger dans `src/styles/tokens/brand.css`. Utilisez des chemins relatifs (`../../assets/logo/...`, pas `/assets/...`) résolus depuis `src/styles/tokens/`. Si la marque est gérée via la configuration admin JSON, ces variables ne sont que des fallbacks.

**Étape 6 — Rechercher les classes Tailwind legacy mortes dans votre code custom.** Méthode la plus fiable : inspecter le CSS réellement compilé plutôt que les sources.

```bash
# build de dev, puis vérifier qu'une classe suspecte n'émet plus rien
npx ng build --configuration development --output-path=/tmp/build-check
grep -nE "^\s*\.text-muted-foreground \{" /tmp/build-check/browser/styles.css   # rien = morte

# recherche des classes candidates dans vos templates custom (hors node_modules)
grep -RnoE '\b(bg|text|border|from|via|to|ring|shadow)-(primary|secondary|accent|destructive|muted|menu|menu-bg|card|foreground|tooltip|sidebar|ai-from|ai-via|ai-to|header|aside|backdrop)(-[a-z-]+)?\b' src/app src/pages src/shared
```

Nuance : si le grep trouve la règle dans le CSS compilé avec une valeur `var(--agt-gate, …)`, la classe n'est "vivante" que sur `/chat`.

**Étape 7 — Tester en clair et en sombre.** Basculez le thème via le menu compte (persiste dans les paramètres utilisateur) et vérifiez que la couleur de marque reste cohérente dans les deux modes. Points à risque : sidebar (dépliée + repliée), tooltip, boutons/switch primaires, page `/chat` (seule route où le gate agent s'active). Le flash blanc au démarrage en mode sombre est une limitation connue du socle (§4.7), pas une régression de votre personnalisation.

**Étape 8 — Un seul fichier à éditer pour la marque.** Rappel final : `src/styles/tokens/galactik-tokens.css` et `galactik-tokens-dark.css` (couche 1) ne doivent jamais être édités — la personnalisation, même de la rampe `--sage-*`, se fait toujours en redéclarant les mêmes noms de variables dans `src/styles/tokens/brand.css`, jamais en éditant le fichier miroir. N'éditez pas non plus `styles.css` ni `app-defaults.css` (§4.9), et n'essayez pas de recréer un dossier `src/themes/` — ce dossier n'existe plus dans Mint. Le seul fichier à éditer pour la marque est `src/styles/tokens/brand.css`, et éventuellement les ponts de couche 3 si vous voulez rethémer une librairie précise.

---

## 5. Nouveaux concepts de programmation

Cette section liste les patterns d'écriture de code qui n'existaient pas (ou existaient différemment) en Mint 11.14.0, à apprendre pour écrire du code idiomatique dans la nouvelle version.

### 5.1 Pattern "Callable" — `provideCallable` / `createCallable` / `injectCallRef`

Ouvrir un dialog n'est plus un appel de service (`DialogService.open(Component)`) mais un appel de fonction typé sur le composant lui-même, qui retourne une `Promise` du résultat. Trois briques travaillent ensemble :

- `provideCallable()` : provider enregistré **une fois** dans `app.config.ts`, capture l'injecteur racine pour permettre `X.call(props)` depuis n'importe où sans passer `{ injector }`.
- `createCallable<P, R>(component)` : lie un composant standalone et retourne `{ call(props?, options?): Promise<R> }`, exporté à côté du composant.
- `injectCallRef<P, R>()` : à l'intérieur du composant, expose `call.props()` (les arguments) et `call.end(result)` (résout la Promise, ferme le dialog).

Exemple complet et cohérent de bout en bout, sur un même composant :

**1. Enregistrement du provider, une fois pour toute l'application** (`app.config.ts`) :
```ts
export const appConfig: ApplicationConfig = {
  providers: [
    // Capture l'injecteur racine : permet d'appeler `X.call(props)` de n'importe où
    // sans passer `{ injector }` à chaque fois.
    provideCallable(),
    // …
  ]
};
```

**2. Déclaration du composant callable** (`under-development.dialog.ts`) :
```ts
@Component({
  selector: "under-development-dialog",
  standalone: true,
  imports: [ButtonComponent, DialogComponent],
  template: `
    <dialog #dialog (closed)="call.end($event)">
      <DialogContent size="md">
        <p>Cette fonctionnalité est en cours de développement.</p>
        <DialogFooter>
          <button variant="primary" (click)="dialog.close('dialog-confirm')">Got it</button>
        </DialogFooter>
      </DialogContent>
    </dialog>
  `
})
export class UnderDevelopmentDialogComponent {
  protected readonly call = injectCallRef<void, DialogResult>();
  readonly dialog = viewChild<DialogComponent>(DialogComponent);

  constructor() {
    afterNextRender(() => this.dialog()?.showModal());
  }
}

// Point d'entrée impératif, exporté juste à côté du composant :
export const UnderDevelopment = createCallable<void, DialogResult>(UnderDevelopmentDialogComponent);
```

**3. Utilisation ailleurs dans l'application** (ex. `app.ts`) — on importe la constante `UnderDevelopment` exportée à l'étape 2, sans jamais injecter de service :
```ts
import { UnderDevelopment } from "./shell/under-development.dialog";

// …
run: () => void UnderDevelopment.call()
```

Comparez avec l'**avant (Mint 11.14.0)**, qui reposait sur un service injecté :
```ts
private readonly dialogService = inject(DialogService);
// …
this.dialogService.open(UserProfileDialog).catch(err => error("open user profile dialog failed!", err));
```

#### Le service derrière tout ça : `DialogService`, et pourquoi il change de package

`createCallable()` et `injectCallRef()` ne sont que des enrobages typés autour d'un service Angular, `DialogService` — mais **le package d'où il vient change**, ce qui mérite d'être clarifié.

En Mint 11.14.0, `DialogService` vient de `@sinequa/ui` et n'expose qu'une seule méthode publique :
```ts
// @sinequa/ui, Mint 11.14.0
declare class DialogService {
  protected dialogRef?: ComponentRef<DialogInterface>;
  open<T extends DialogResult>(componentType: Type<DialogInterface>, args?: unknown): Promise<T>;
}
```

Dans Mint, **tout le code applicatif importe désormais `DialogService` (via `createCallable`/`injectCallRef`/`provideCallable`) depuis `@sinequa/galactik`** — vérifié par grep sur `app.config.ts`, `under-development.dialog.ts`, `upload.dialog.ts` et `saved-search-popover.ts`, qui l'importent tous de `"@sinequa/galactik"`, aucun de `"@sinequa/ui"`. Ce n'est donc pas littéralement "le même service" qu'en 11.14.0 : c'est la classe `DialogService` du **nouveau package galactik**, indépendante de celle de `@sinequa/ui` (son bundle compilé ne l'importe pas), qui expose `open()` et la machinerie callable ensemble, dès son introduction :
```ts
// @sinequa/galactik
declare class DialogService {
  protected dialogRef?: ComponentRef<DialogInterface>;
  private readonly stack;                                  // instances callable actuellement montées
  readonly openCount: Signal<number>;                       // leur nombre, exposé en lecture

  open<T extends DialogResult>(componentType: Type<DialogInterface>, args?: unknown): Promise<T>; // compatible avec l'ancien contrat
  call<P, R>(component: Type<unknown>, props: P, options?: { injector?: Injector; unmountDelay?: number }): Promise<R>; // ce que createCallable() appelle
  closeAll(result?: unknown): void;
}
```

> **Détail à connaître, pas à utiliser** : `@sinequa/ui` a lui aussi, séparément, fait évoluer sa propre classe `DialogService` pour y ajouter `call()`/`closeAll()`/`openCount` — un code quasi identique à celui de galactik, mais une classe distincte. Ce n'est pas ce que Mint importe : ignorez-le, sauf si votre propre code injecte encore `DialogService` depuis `@sinequa/ui` directement (voir plus bas).

Concrètement, `DialogService` (désormais celui de galactik) sait faire deux choses en plus de l'historique `open()` : empiler plusieurs instances indépendantes via `call()`, et les fermer toutes ensemble via `closeAll()`. Le signal public `openCount` est utile pour, par exemple, savoir si "un dialog quelconque" est ouvert sans avoir à suivre chaque instance individuellement (désactiver un raccourci clavier global tant qu'un dialog est affiché, par exemple).

Si votre code custom injecte encore `DialogService` (ou `open()`) depuis `@sinequa/ui` directement plutôt que via `createCallable`/`injectCallRef` de `@sinequa/galactik`, migrez-le : au-delà des avantages ci-dessous, `@sinequa/ui` est amené à disparaître des dépendances à la release (§2) — s'appuyer sur sa copie de `DialogService` n'a pas d'avenir.

Ce ne sont donc pas juste deux façons différentes d'écrire la même chose : les signatures TypeScript des deux méthodes montrent que `call()`/`createCallable()` corrige plusieurs limites concrètes de `open()` — mais `call()` est explicitement documenté comme l'API à préférer.

#### Récupérer la valeur de retour d'un dialog

Les deux systèmes retournent une `Promise` résolue quand le dialog se ferme, mais le mécanisme qui alimente cette promesse — et donc ce que le composant doit faire pour "renvoyer" une valeur — diffère complètement.

**Avant (Mint 11.14.0)** — la résolution passe par l'`@Output` `closed` que `DialogInterface` impose. Dans l'implémentation de `DialogService.open()` :

```ts
// @sinequa/ui, extrait compilé de DialogService.open()
this.dialogRef.instance.open(args);
return new Promise(resolve => {
  const subscription = this.dialogRef?.instance.closed?.subscribe(e => {
    this.removeDialog();
    resolve(e);          // ← ce que le composant a émis devient la valeur résolue
    subscription?.unsubscribe();
  });
});
```

Le composant doit donc déclarer un `closed: OutputEmitterRef<DialogResult>` et l'émettre lui-même pour renvoyer quelque chose :

```ts
export class ConfirmDialogComponent implements DialogInterface {
  closed = output<DialogResult>();
  open(...args: unknown[]): void { /* … */ }

  confirm(): void {
    this.closed.emit({ type: "dialog-confirm", accepted: true }); // valeur de retour "à la main"
  }
}
```
```ts
// côté appelant — <T> est écrit à la main, jamais vérifié contre ce que le composant émet réellement
const result = await dialogService.open<{ type: DialogEvent; accepted: boolean }>(ConfirmDialogComponent);
if (result.accepted) { /* … */ }
```
`DialogResult` n'est lui-même que `DialogEvent | { type: DialogEvent; [key: string]: any }` — un sac de données non typé (`[key: string]: any`). Rien ne relie le type que le composant émet réellement au `<T>` que l'appelant a écrit : les deux peuvent diverger sans que le compilateur s'en aperçoive.

**Après (Mint)** — la résolution passe par `call.end(result)`, appelé explicitement par le composant :

```ts
export class ConfirmDialogComponent {
  protected readonly call = injectCallRef<void, boolean>(); // R = boolean, ici

  confirm(): void {
    this.call.end(true); // résout directement la Promise<boolean> retournée par .call()
  }
}
export const ConfirmDialog = createCallable<void, boolean>(ConfirmDialogComponent);
```
```ts
// côté appelant — le type de `accepted` est déduit automatiquement, pas écrit à la main
const accepted = await ConfirmDialog.call();
if (accepted) { /* … */ }
```
Le type `R` de `injectCallRef<P, R>()` dans le composant et celui de `createCallable<P, R>()` sur la constante exportée sont **la même déclaration** : le compilateur garantit que ce que le composant renvoie via `call.end(...)` correspond à ce que l'appelant reçoit — et `R` peut être n'importe quoi (`boolean`, une chaîne, un objet métier précis), pas seulement la forme `DialogResult`. C'est aussi ce que fait `UnderDevelopmentDialogComponent` plus haut, mais en s'appuyant sur l'événement `(closed)` natif de `<dialog>` pour appeler `call.end($event)` plutôt que de l'appeler directement dans une méthode.

| | `DialogService.open()` (historique) | `createCallable()` / `call()` (nouveau) |
|---|---|---|
| Signature | `open<T extends DialogResult>(componentType: Type<DialogInterface>, args?: unknown): Promise<T>` | `call<P, R>(component: Type<unknown>, props: P, options?): Promise<R>` |
| Typage des arguments | `args?: unknown` — aucune vérification à la compilation de ce que vous transmettez | `props: P` — générique, vérifié par le compilateur de bout en bout |
| Contrat imposé au composant | Doit implémenter `DialogInterface` : `open(...args: any[]): void` — la réception des arguments dans le composant lui-même repasse par `any[]`, un vrai trou de typage | Aucun contrat à implémenter : le composant injecte simplement `injectCallRef<P, R>()`, dont le typage vient de la déclaration `createCallable<P, R>(...)` |
| Récupération de la valeur de retour | Le composant émet un `closed: OutputEmitterRef<DialogResult>` ; l'appelant reçoit le résultat via `resolve(e)` sur cet événement, typé `<T>` écrit à la main et jamais vérifié contre ce qui est réellement émis | Le composant appelle `call.end(result: R)` ; l'appelant reçoit `Promise<R>` avec le **même** `R` que celui déclaré dans `injectCallRef<P, R>()` côté composant — vérifié par le compilateur des deux côtés |
| Gestion des instances | Un singleton implicite (`protected dialogRef?: ComponentRef<DialogInterface>`) — un seul dialog "historique" à la fois | Une vraie pile (`stack`, exposée via le signal `openCount`) — documentée ainsi : *"chaque invocation crée une instance indépendante"*, contre le singleton implicite de `open()`. Plusieurs dialogs (même type ou non) peuvent être ouverts empilés sans se marcher dessus |
| Mise à jour des arguments après ouverture | Non — les arguments sont transmis une seule fois, à l'appel | Oui — `CallRef.props` est un `WritableSignal<P>`, explicitement documenté *"reactive so updates re-render the dialog"* |
| Fermeture groupée | Aucune primitive équivalente | `DialogService.closeAll(result)` résout et démonte toutes les instances callable empilées d'un coup — documenté comme *"no-op on the legacy `open` dialog"*, donc explicitement absent de l'ancien système |
| Animation de sortie | Rien de dédié | Le signal `CallRef.ended` + l'option `unmountDelay` permettent de jouer une animation de sortie avant le démontage réel du composant |

En résumé : le nouveau pattern retire un trou de typage réel (`unknown`/`any[]`), remplace un contrat d'interface à implémenter par une simple injection, et ajoute des capacités (empilement, props réactives, fermeture groupée, animation de sortie) qui n'ont pas d'équivalent dans `DialogService.open()`. C'est pourquoi ce guide recommande de migrer les nouveaux usages vers `createCallable()`/`call()` plutôt que de continuer à écrire du code sur `open()`, même si celui-ci reste fonctionnel.

### 5.2 `@angular/aria` — primitives headless ARIA

Nouvelle dépendance Angular officielle : au lieu d'écrire soi-même les attributs ARIA et la navigation clavier, on branche des directives sans styles (`ngListbox`/`ngOption`, `ngGrid`/`ngGridRow`/`ngGridCell`, combobox, tabs, toolbar) qui gèrent le rôle, la navigation flèches/Home/End et l'état actif/sélectionné.

**Avant** — navigation clavier codée à la main :
```ts
nextSuggestion = () => this.findSuggestion(1);
private findSuggestion(direction: number): void { /* boucle manuelle */ }
```

**Après** :
```html
<ul ngComboboxWidget ngListbox #lb="ngListbox" focusMode="activedescendant"
    [activeDescendant]="lb.activeDescendant()" (valueChange)="onListboxValueChange($event)">
  @for (suggest of suggestions(); track $index) {
    <li ngOption [value]="suggest" [label]="suggest.display ?? ''">…</li>
  }
</ul>
```
```ts
import { ComboboxWidget } from "@angular/aria/combobox";
import { Listbox, Option } from "@angular/aria/listbox";
protected readonly listbox = viewChild(Listbox);
afterRenderEffect(() => {
  this.listbox()?.activeDescendant();
  this.listbox()?.scrollActiveItemIntoView();
});
```

Nouveau composant `row-grid.ts` bâti sur `@angular/aria/grid` (`Grid`, `GridRow`, `GridCell`) — utilisé plutôt qu'une listbox quand une "rangée" contient plusieurs contrôles focusables (lien, bouton supprimer). Exemple d'usage côté consommateur :

```html
<row-grid
  [items]="results()"
  [ariaLabel]="'search.results' | transloco"
  [rowTemplate]="rowTpl"
  (rowActivate)="openRecord($event)">
</row-grid>

<ng-template #rowTpl let-item let-index="index">
  <a [href]="item.url">{{ item.title }}</a>
  <button type="button" (click)="deleteItem(item)">Supprimer</button>
</ng-template>
```
Chaque `item` de `results()` est rendu dans une `ngGridRow`/`ngGridCell` gérée par le composant, avec le contenu de `#rowTpl` projeté dedans — la navigation clavier (flèches, Home/End) et les rôles ARIA de grille sont pris en charge automatiquement, contrairement à un `*ngFor` manuel sur une liste de 11.14.0.

### 5.3 `provideKeyboardShortcuts()` / `KeyboardShortcutsService`

Les raccourcis clavier se déclarent désormais via un objet de configuration enregistré auprès d'un service central, qui gère les combinaisons multi-touches, le layout clavier, et alimente automatiquement un dialog d'aide.

**Avant (Mint 11.14.0)** — `keyux` démarré globalement dans `main.ts` :
```ts
startKeyUX(window, [hotkeyKeyUX(), focusGroupKeyUX(), pressKeyUX("is-pressed"), jumpKeyUX(), hiddenKeyUX()]);
```

**Après (Mint)** — activation une fois dans `app.config.ts` :
```ts
export const appConfig: ApplicationConfig = {
  providers: [
    // Démarre le moteur de raccourcis clavier, qui remplace keyux.
    provideKeyboardShortcuts(),
    // …
  ]
};
```

Puis, dans n'importe quel composant, on injecte le service et on déclare son raccourci :
```ts
import { KeyboardShortcutsService } from "@sinequa/atomic-angular";

export class AppComponent {
  private readonly shortcuts = inject(KeyboardShortcutsService);
  private readonly destroyRef = inject(DestroyRef);

  constructor() {
    this.shortcuts.register(
      {
        combo: "Control+Shift+F",
        labelKey: "shortcuts.featureFlags",
        categoryKey: "shortcuts.title",
        global: true, // reste actif même sous un dialog modal
        run: () => void FeatureFlags.call()
      },
      { destroyRef: this.destroyRef }
    );
  }
}
```
`register()` retourne un handle `{ unregister(): void }` si vous préférez le désenregistrer manuellement plutôt que de passer `{ destroyRef }`.

### 5.4 Navigation par "zones" au clavier (F6 / Shift+F6)

Concept d'accessibilité entièrement nouveau, sans équivalent en Mint 11.14.0. Chaque page déclare ses régions navigables via `injectPageZones()`, et associe chaque zone déclarée en TypeScript à un conteneur DOM portant le même identifiant, exposé dans l'attribut **`data-page-zone`** (et non un simple `id`) — c'est cet attribut que `src/styles.css` cible pour dessiner l'anneau de focus au moment du saut :

```ts
// home.ts
protected readonly zones = injectPageZones([
  { id: "home-zone-query", labelKey: "homeZones.query", available: () => true, target: ["input"] },
  { id: "home-zone-widgets", labelKey: "homeZones.widgets", available: () => true }
]);
```

```html
<!-- home.html -->
<page-zone-skip-links [zones]="zones()" />

<div data-page-zone="home-zone-query">
  <input type="search" />
</div>

<div data-page-zone="home-zone-widgets">
  <!-- … widgets de la page d'accueil … -->
</div>
```

```css
/* src/styles.css — l'anneau de focus visible au moment du saut F6, ciblé sur l'attribut
   data-page-zone plutôt que sur un id : c'est la preuve que la correspondance TS ↔ HTML
   passe par cet attribut. */
[data-page-zone]:focus-visible {
  border-radius: var(--radius-sm);
  outline: 2px solid var(--stroke-focus);
  outline-offset: 2px;
}
```

Le composable enregistre en interne deux raccourcis (`F6`/`Shift+F6`, cycle avant/arrière entre les zones déclarées) via `KeyboardShortcutsService` (§5.3), et `PageZoneSkipLinksComponent` rend une barre de liens d'évitement (WCAG 2.4.1) masquée sauf au focus, qui déplace le focus vers le conteneur dont le `data-page-zone` correspond à la zone choisie.

### 5.5 `provideToasts()`

L'API `notify.success/info/warning/error(...)` de `@sinequa/atomic` ne change pas côté appelant, mais le récepteur est désormais encapsulé dans un provider déclaratif unique, à enregistrer dans `app.config.ts` au même endroit que `provideCallable()`/`provideKeyboardShortcuts()` :

```ts
export const appConfig: ApplicationConfig = {
  providers: [
    // Affiche toute notification de l'application sous forme de toast, via sonner-a11y.
    provideToasts(),
    // …
  ]
};
```

Ce provider remplace le couple `<ngx-sonner-toaster>` (déclaré dans le template racine) + le listener manuel `addEventListener("notification", …)` codé en 11.14.0 dans `AppComponent`.

### 5.6 Nouvelles primitives Angular réellement utilisées

Mint 11.14.0 était déjà en Angular 20 : `signal`, `input`, `model`, `viewChild`, `linkedSignal` ne sont **pas** de nouveaux concepts pour ce projet. Deux primitives sont en revanche réellement nouvelles dans le code applicatif :

- **`afterRenderEffect`** — synchronise un état après que Angular ait terminé le rendu (ex. scroller vers l'élément actif d'une listbox ARIA), à une phase postérieure à `effect()` classique.
- **`@angular/forms/signals`** — formulaires réactifs 100% signals : `form(modelSignal)` construit un objet dont chaque champ est un signal (`form.champ().value()`), lié via la directive `[formField]`.

### 5.7 NgRx Signal Store — pas de nouveau pattern côté application

À noter pour éviter une fausse piste : les stores (`AppStore`, `UserSettingsStore`, etc.) sont définis dans `@sinequa/atomic-angular`, pas dans le code applicatif. Vous ne définissez jamais de `signalStore(...)` vous-même dans l'application — seulement `inject(XxxStore)` pour lire des signaux.

### 5.8 Convention des fichiers `*.providers.ts`

La logique de bootstrap transverse migre systématiquement d'un constructeur de composant racine vers un provider déclaratif dédié, appelé une fois dans `app.config.ts`. Ce pattern (une fonction `provideXxx()` retournant des `EnvironmentProviders`) n'est pas nouveau — `src/app2/app.config.ts` importe déjà `@config/providers/agent.providers` et `@config/providers/assistant.providers` en 11.14.0. Ce qui change, c'est l'emplacement du fichier (voir [§3.3](#33-la-réorganisation-corepagesshared)) :

- **Provider générique**, utile à toute l'application indépendamment de la page active → `core/providers/<nom>.providers.ts`. Illustration avec `toast.providers.ts` (celui-là même qui expose `provideToasts()`, §5.5) :

```ts
export function provideToasts(): EnvironmentProviders {
  return makeEnvironmentProviders([
    provideEnvironmentInitializer(() => {
      toast.config(BASE_CONFIG);
      addEventListener("notification", (event) => { /* … */ }, { signal: controller.signal });
    })
  ]);
}
```

- **Provider spécifique à une page** (agent, assistant) → colocalisé dans le dossier de la page elle-même, `pages/<nom-page>/<nom-page>.providers.ts` (ex. `pages/agent/agent.providers.ts`, `pages/assistant/assistant.providers.ts`), plutôt que dans `core/providers/`. Ces providers configurent des détails internes à une seule page (icônes, plugins markdown-it, tool cards) ; les colocaliser garde tout le code d'une page — layout, thème, preview, DI — au même endroit, et évite que `core/` ne redevienne le fourre-tout que cette restructuration cherche à éviter. `app.config.ts`, en tant que racine de composition DI, agrège les `provideXxx()` de chaque page — ce n'est pas différent du fait qu'il agrège déjà, ailleurs, les `index.ts` de chaque page pour le routing :

```ts
// app.config.ts
import { provideAgent } from "@pages/agent/agent.providers";
import { provideAssistant } from "@pages/assistant/assistant.providers";
import { provideToasts } from "@core/providers/toast.providers";

export const appConfig: ApplicationConfig = {
  providers: [
    provideAgent(),
    provideAssistant(),
    provideToasts()
    // …
  ]
};
```

---

## 6. Breaking changes API sur les composants partagés

| Composant/API | Avant (Mint 11.14.0) | Après (Mint) |
|---|---|---|
| Notifications | `import { toast } from "ngx-sonner"` | `import { notify } from "@sinequa/atomic"` + `provideToasts()` (§5.5) |
| Dialogs | `this.dialogService.open(X)` | `X.call(props)` via `provideCallable()` (§5.1) |
| Raccourcis clavier | `keyux` / `addEventListener("keydown")` | `KeyboardShortcutsService.register()` (§5.3) |
| `app-search` (`SearchComponent`) | `[variant]`, `[activeDescendant]`, `onSearch()`, `onSelected()` | `[size]`, `activeDescendant` supprimé, `onSearchText()`, `commitSuggestion()` — repose sur `SearchBarComponent` de `@sinequa/galactik` au lieu de `DropdownComponent`/`PopoverComponent` de `@sinequa/ui` |
| `AvatarComponent` | `import { AvatarComponent } from "@sinequa/ui"` | `import { AvatarComponent } from "@sinequa/galactik"` |
| Utilitaire `cn` (fusion de classes Tailwind) | `import { cn } from "@sinequa/ui"` ou `"@sinequa/galactik"` | `import { cn } from "cn"` — nouveau package npm dédié (§2), qui remplace l'export `cn` des deux librairies Sinequa |

**Collisions de noms entre `@sinequa/galactik` et `@sinequa/ui`** : tant que les deux librairies coexistent dans votre version (état transitoire, voir [§2](#2-dépendances-majeures)), attention aux noms ambigus qui existent dans les deux avec des implémentations différentes — `Toggle`, `Input Group`, `Icon Button`, `Button Group`, `Split Button`, `Form Field`, `Label`, `Tooltip`, `Sidebar`, `Separator`, `Scrollbar`, `Dropdown`/`Popover`. Pour tout nouveau développement, `@sinequa/galactik` est la cible — vérifiez le chemin d'import réel en cas de doute. Cette ambiguïté devrait se résorber d'elle-même une fois `@sinequa/ui` retiré des dépendances à la release.

### 6.1 Sidebar : migration complète de `@sinequa/ui` vers `@sinequa/galactik`

Contrairement aux autres lignes du tableau ci-dessus, la sidebar n'est pas un simple renommage d'import : c'est une réécriture complète, côté template ET côté CSS, du panneau de navigation qui borde chaque page. Le nouveau composant vit dans `@sinequa/galactik` (`Sidebar`, en PascalCase — comme `Sheet`) et ne partage plus aucune classe avec l'ancien de `@sinequa/ui`.

#### Ce qui motive la réécriture

L'ancien composant `@sinequa/ui` cumulait plusieurs lacunes d'accessibilité jamais corrigées faute de refonte : le rail d'icônes replié restait truffé de `tabindex="-1"` forcés (items invisibles au Tab), le tiroir mobile ne portait pas `role="dialog"`, et tout item qui n'était pas une simple navigation (`SidebarMenuButton` seul ne pouvant pas porter à la fois une icône et rester un vrai lien routable) devait être doublé d'un bouton `aria-hidden`/`tabindex="-1"` **et** d'un lien `sr-only` séparé pour rester activable au clavier — un hack répété à 8 endroits, sur 5 fichiers différents.

#### Tableau de correspondance des éléments

| `@sinequa/ui` (11.14.0) | `@sinequa/galactik` (Mint) | Remarque |
|---|---|---|
| `<sidebar-provider>` | *(supprimé)* | Un simple `<div class="flex h-svh w-full">` suffit — plus de contexte Angular dédié |
| `<sidebar-inset>` (composant) | `<div sidebarInset>` (directive, sur l'élément de votre choix) | Ne posez pas `<main>` si un `<main id="main-content">` existe déjà plus bas dans l'arbre — deux landmarks `main` imbriqués cassent la navigation par repères |
| `<sidebar collapsible="icon">` (composant) | `<Sidebar [(collapsed)]="collapsed">` | `collapsible="icon"` (seule valeur utilisée par Mint) devient le `variant="sidebar"` par défaut, pas besoin de le préciser. `[(collapsed)]` est un `model()` deux-voies : la persistance n'est plus gérée par la librairie (voir plus bas) |
| `<sidebar-header>` / `<sidebar-content>` / `<sidebar-footer>` (composants) | `<div sidebarHeader>` / `<nav sidebarContent>` / `<div sidebarFooter>` (directives, sur l'élément natif de votre choix) | `sidebarContent` va typiquement sur `<nav>`, pas un `<div>` générique |
| `<sidebar-group>` / `<sidebar-group-content>` / `<sidebar-group-label>` (3 composants) | `<div sidebarGroup>` / *(fusionné avec `sidebarGroup`)* / `<span sidebarGroupLabel>` | Plus de sous-slot "content" séparé : les items vont directement dans le `div sidebarGroup` |
| `<sidebar-menu-button>` (composant, wrappe un lien/bouton) | `<a sidebarItem routerLink=… routerLinkActive [ariaCurrentWhenActive]="'page'">` **ou** `<button type="button" sidebarItem (click)="…">` | Directive posée directement sur le vrai `<a>`/`<button>`, plus de wrapper. Le sélecteur `button[sidebarItem]` (action, pas navigation) doit être publié en `@sinequa/galactik@2.0.0-next.31`+ ; avant cette version, seul `a[sidebarItem]` existe |
| Hack "bouton `aria-hidden`/`tabindex="-1"` + lien `sr-only`" pour une action non-navigante | `<button type="button" sidebarItem (click)="…">` seul | Le hack disparaît entièrement — c'est justement ce que le sélecteur `button[sidebarItem]` permet d'éviter |
| `<sidebar-trigger [label]="…" />` (composant, icône incluse) | `<button sidebarTrigger type="button" [attr.aria-label]="…"><ChevronsLeftIcon /></button>` | Directive sans style ni icône imposée — l'icône est à votre charge (`@sinequa/galactik/icons`, **sous-entrée séparée**, jamais réexportée par le barrel principal) |
| `useSidebar()` (accessible depuis n'importe quel composant, singleton implicite) | `inject(SIDEBAR_REF, { optional: true })` (uniquement dans un DESCENDANT de `<Sidebar>`) | Voir "Point de friction architectural" ci-dessous |
| `data-collapsible="icon"` / `[data-slot="sidebar-inner"]` (CSS) | `[data-collapsed]` + classe `.group` sur `<aside>`, consommé via le variant Tailwind `group-data-[collapsed=true]:` | Tout sélecteur CSS custom ciblant les anciens attributs doit être réécrit |
| Persistance (cookie `sidebar_state`, 1 semaine) intégrée à `SidebarService` | **Aucune** — bibliothèque de présentation pure, sans effet de bord | À réimplémenter côté application (voir plus bas) |
| Raccourci `Ctrl/Cmd+B` intégré | **Aucun** | À réimplémenter côté application via `KeyboardShortcutsService` (§5.3) |

#### Point de friction architectural : plus de singleton global

L'ancien `SidebarService` d'`@sinequa/ui` était un service injectable joignable depuis n'importe quel composant de l'application, y compris un frère de la sidebar elle-même. Le nouveau mécanisme (`SIDEBAR_REF`, un jeton d'injection fourni par `<Sidebar>` elle-même) ne descend qu'aux DESCENDANTS de `<Sidebar>` — un composant projeté dans `sidebarContent`/`sidebarFooter` peut le lire, mais pas un élément qui vit à côté (par exemple le déclencheur du menu mobile dans l'en-tête de l'application, frère de `<nav><app-sidebar/></nav>`, pas descendant).

Solution : ce trigger externe reçoit la référence explicitement via l'input `[sidebar]` de la directive `sidebarTrigger`, remontée par un enchaînement de deux `viewChild` — pas de nouveau service à créer :

```ts
// app/shell/sidebar/sidebar.ts (MainSidebarComponent)
readonly sidebarRef = viewChild.required(SidebarComponent);
```
```ts
// app/app.ts (AppComponent)
private readonly appSidebar = viewChild(MainSidebarComponent);
protected readonly appSidebarRef = computed(() => this.appSidebar()?.sidebarRef());
```
```html
<!-- app/app.html -->
<button type="button" sidebarTrigger [sidebar]="appSidebarRef()" [attr.aria-label]="'toggleSidebar' | transloco">
  <BarsIcon />
</button>
```

#### Réimplémenter la persistance et le raccourci clavier

`@sinequa/galactik` étant une bibliothèque de présentation pure (aucun effet de bord), c'est désormais à l'application de porter les deux comportements que l'ancien `SidebarService` fournissait gratuitement :

```ts
// core/composables/inject-sidebar-collapsed.ts — même nom/durée de cookie qu'avant, pour ne
// pas réinitialiser la préférence des utilisateurs existants.
export function injectSidebarCollapsed(): WritableSignal<boolean> { … }
```
```ts
// app/shell/sidebar/sidebar.ts
protected readonly collapsed = injectSidebarCollapsed();
protected readonly sidebarRef = viewChild.required(SidebarComponent);

constructor() {
  this.shortcuts.register(
    { combo: ["Control+b", "Meta+b"], labelKey: "shortcuts.toggleSidebar", categoryKey: "shortcuts.navigation",
      global: true, run: () => this.sidebarRef().toggle() },
    { destroyRef: inject(DestroyRef) }
  );
}
```

#### CSS — nouveaux tokens à ajouter

`app-defaults.css` (couche 2a, [§4.6](#46-couche-2--les-valeurs-par-défaut-de-mint)) doit être étendu avec les tokens que la nouvelle Sidebar consomme et que l'ancienne ignorait : `--sidebar-accent-pressed`, `--sidebar-radius` (`var(--radius-sm)`, une surface flottante), `--sidebar-item-radius` (`var(--radius-xs)`, une rangée), `--sidebar-group-label`, `--sidebar-disabled`. Les tokens déjà présents (`--sidebar`, `--sidebar-foreground`, `--sidebar-accent(-foreground)`, `--sidebar-active(-foreground)`, `--sidebar-border`, `--sidebar-ring`) restent valables tels quels.

⚠️ **Piège déjà corrigé dans la librairie**, à connaître si vous l'observez sur une version antérieure à `@sinequa/galactik@2.0.0-next.3x` : un `Menu`/`Popover`/`Dialog` projeté dans `sidebarContent`/`sidebarFooter` (menu utilisateur, widget en popover…) pouvait s'ouvrir du mauvais côté ou hors de la sidebar, quel que soit le `placement` demandé. Cause : l'`<aside>` gardait un `transform: translateX(0)` actif en permanence (même sans repli en cours) — ce qui, selon la spec CSS Transforms, crée un nouveau containing block pour tout descendant `position: fixed`/`absolute` et casse le calcul de floating-ui, qui suppose que "fixed" veut dire "relatif au vrai viewport". Mettez à jour la librairie plutôt que de contourner le symptôme dans votre CSS applicatif.

#### Fichiers CSS devenus morts

`src/css-overrides/sheet.css` (11.14.0) ciblait le rendu du tiroir mobile de l'ancienne sidebar — il n'a plus de cible une fois la migration faite et doit être supprimé (avec son `@import`).

---

## 7. Configuration build

- **`angular.json`** : `src/highlights.css` retiré des styles globaux du build.
  ```diff
     "styles": [
       "src/styles.css",
  -    "src/highlights.css",
       …
     ]
  ```
- **`tsconfig.app.json`** : deux diagnostics étendus Angular désactivés — signe que ces diagnostics sont probablement plus stricts/bruyants avec Angular 22 :
  ```diff
  +  "angularCompilerOptions": {
  +    "extendedDiagnostics": {
  +      "checks": {
  +        "nullishCoalescingNotNullable": "suppress",
  +        "optionalChainNotNullable": "suppress"
  +      }
  +    }
  +  }
  ```

---

## 8. Documentation (Docusaurus → Fumadocs)

La documentation du projet passe de Docusaurus (`docusaurus/`) à Fumadocs sur React Router (`docs/` pour le contenu source, `docs-site/` pour le site). Si vous avez forké ou lié des références externes vers `docusaurus/*`, elles doivent être réécrites vers ces nouveaux chemins.

---

## 9. Accessibilité (RGAA/WCAG)

Le template `app.html` (`src/app/app.html`) intègre désormais : un lien d'évitement (skip-to-content), un `<nav aria-label>`, un `<main id="main-content" tabindex="-1">`, et exige un `[label]` explicite sur `sidebar-trigger` (sinon annoncé "Toggle Sidebar" en anglais quel que soit le thème). La navigation par zones au clavier (F6/Shift+F6, §5.4) est également nouvelle. `src/styles.css` applique désormais aussi une règle `prefers-reduced-motion: reduce` globale (durées d'animation/transition collapsées à 1 ms plutôt que supprimées, pour que tout code attendant un événement `transitionend`/`animationend` continue de le recevoir). Si votre `app.component.html` (11.14.0) est personnalisé, réintégrez ces correctifs dans le nouveau `app.html` pour éviter une régression d'accessibilité.

---

## 10. Checklist de migration récapitulative

1. **Repérer votre vraie base de départ** — `src/app2/`, pas `src/app/` (mort depuis le commit `433e8556`, voir [§3.1](#31-avertissement-préalable--srcapp-11140-est-du-code-mort)). Toute personnalisation sur `src/app/` n'était de toute façon pas active.
2. **Bump des dépendances** — vérifiez l'état réel de `@sinequa/ui` et du shim `ngx-sonner` sur votre version cible plutôt que de vous fier à l'instantané documenté ici ([§2](#2-dépendances-majeures)).
3. **Mettre à jour tous les imports internes** vers la nouvelle arborescence `core/`/`pages/`/`shared/` et les alias tsconfig `@app/@core/@pages/@shared/@styles` ([§3.3](#33-la-réorganisation-corepagesshared)) — c'est le plus gros volume de chemins à corriger, y compris dans tout code custom qui importait depuis `@components/@config/@pipes/@registry/@services/@utils` (supprimés).
4. **Adapter `app.config.ts`** — intégrer `provideCallable()`, `provideKeyboardShortcuts()`, `provideToasts()`, `provideAtomicNotifications()`.
5. **Migrer le theming** — suivre la procédure step-by-step ([§4.11](#411-procédure-step-by-step--migrer-une-personnalisation-chapsvisioncss)) : porter la personnalisation de marque vers `src/styles/tokens/brand.css` (jamais `styles.css`), en redéfinissant la rampe `--sage-*`.
6. **Auditer les classes Tailwind legacy** dans votre code custom (méthode de build + grep fournie en [§4.11 étape 6](#411-procédure-step-by-step--migrer-une-personnalisation-chapsvisioncss)).
7. **Remplacer les appels** `toast.*` → `notify.*`, `DialogService.open()` → pattern callable, raccourcis clavier manuels → `KeyboardShortcutsService`.
8. **Vérifier les imports ambigus** entre `@sinequa/galactik` et `@sinequa/ui` ([§6](#6-breaking-changes-api-sur-les-composants-partagés)).
9. **Relire l'accessibilité** de tout template personnalisé ([§9](#9-accessibilité-rgaawcag)).
10. **Adapter les liens de documentation** si vous avez forké ou référencé `docusaurus/*` ([§8](#8-documentation-docusaurus--fumadocs)).
