# Proposition d'arborescence cible pour `src/`

> Statut : proposition, non implémentée. À traiter ultérieurement.

## Contexte

Après la migration Angular 22, `src/app` a été vidé de l'essentiel de son code : le contenu métier a été remonté au niveau de `src/` en une douzaine de dossiers plats (`components/`, `config/`, `composables/`, `pipes/`, `registry/`, `services/`, `utils/`, `styles/`, `css-overrides/`, `trash/`...), sans grille de taille cible. Résultat : un `config/` fourre-tout mélangeant 5 sujets différents, des dossiers mono-fichier au même niveau qu'un dossier de 48 fichiers, un couplage entre `app/routes.ts` et le détail interne de `components/widgets/`, un nom `app/components/` ambigu avec `src/components/`, du code mort dans `trash/`, des alias `tsconfig` incomplets, et aucune convention de test.

Cette proposition applique le pattern **core / pages / shared** (recommandé pour Angular v20+) au contexte réel de Mint (domaines déjà identifiés : agent, assistant, search, home, sitemap, widgets), résout les points de friction actuels, et fournit une stratégie de migration incrémentale sûre — le repo n'ayant **aucun test** (`0` fichier `*.spec.ts`), le risque dominant est de tout casser sans filet.

`spfx-host/` reste hors périmètre (le site de documentation, ex-`docs-site/`, a quitté ce dépôt).

## Arborescence cible

```
src/
├── app/                              — coquille applicative uniquement (bootstrap, routing racine, chrome visuel)
│   ├── app.component.ts/.html/.css    composant racine (<router-outlet>, layout global)
│   ├── app.config.ts                  DI racine : providers transverses + agrégation des provideXxx() de chaque page
│   ├── app.routes.ts                  ex routes.ts (renommé, convention Angular CLI) — n'importe QUE des index.ts de pages
│   └── shell/                         ex app/components/ (renommé → lève l'ambiguïté avec src/components)
│       ├── sidebar/                    sidebar.ts, sidebar-group-navigation.ts, sidebar-user-menu.ts (entrées génériques)
│       └── under-development-dialog/   under-development.dialog.ts
│
├── core/                             — technique transverse, singleton (fusion config/+pipes/+registry/+services/+utils/+composables génériques)
│   ├── bootstrap/                     bootstrap-new-app.ts, custom-reuse-strategy.ts, fetch-server-page.ts
│   ├── http/                          http-interceptors.ts
│   ├── i18n/                          transloco-loader.ts/-overrides.ts, transloco-providers.ts
│   ├── spfx/                          aad-auth.interceptor.ts, http-interceptors.spfx.ts, spfx-context.ts/.mock.ts
│   ├── providers/                     toast.providers.ts (agent/assistant.providers.ts déménagent dans leur page)
│   ├── composables/                   page-zones.ts, inject-tablet-breakpoint.ts, url-query-params-sync.ts
│   ├── pipes/                         markdown.pipe.ts
│   ├── registry/                      document-type-registry.ts
│   ├── services/                      header-extras.service.ts, markdown-renderer.service.ts
│   ├── utils/                         deepmerge.ts, routing.ts
│   └── highlight.config.ts
│
├── pages/                            — un dossier par domaine métier/page, autonome, surface publique via index.ts
│   ├── home/                          home.ts, index.ts
│   ├── sitemap/                       sitemap.ts, index.ts
│   ├── search/                        search.layout.ts, search-all.ts/.html, search-actions.ts, search.ts, search-desktop-layout.ts/.html, search-mobile-layout.ts/.html, search-layout-state.ts, autocomplete/, saved-search-popover/, index.ts
│   ├── widgets/                       widgets.layout.ts, widgets-tabs.ts, bookmarks/, collections/, recent-searches/, saved-searches/, sidebar-group-widgets.ts, index.ts
│   ├── assistant/                     assistant.layout.ts, assistant.ts, document-upload/, assistant-overview.ts, inject-assistant-layout.ts, assistant.providers.ts, sidebar-group-assistant.ts, index.ts
│   └── agent/                         agent.layout.ts, new.page.ts, id.page.ts, agent-theme.ts, directives/, preview/ (ex components/preview/agent), agent.providers.ts, sidebar-group-agent*.ts, index.ts
│
├── shared/                           — UI pure réutilisable, zéro logique métier (ex components/, parties transverses)
│   ├── preview/                       preview.ts, dialog/, preview-content/, preview-header/, preview-navbar/, preview-tabs/, converter-select/
│   ├── cards/                         record/, slide/
│   ├── row-grid/                      row-grid.ts
│   └── page-zone-skip-links.ts
│
├── styles/                           — CSS global (fusion styles/ + css-overrides/)
│   ├── tokens/                        galactik-tokens*.css, brand.css, app-defaults.css, animations.css, agent-theme.css
│   └── overrides/                     angular-cdk.css, bootstrap-to-tailwind.css, sheet.css, chat-v3.css, datepicker/
│
├── environments/, assets/, styles.css, main.ts, main.spfx.ts, index.html, polyfills.js   — inchangés
```

`src/trash/` est supprimé entièrement (code mort, non importé).

## Mapping ancien → nouveau (par dossier)

| Ancien | Nouveau | Remarque |
|---|---|---|
| `app/routes.ts` | `app/app.routes.ts` | ne référence plus que des `pages/*/index.ts` |
| `app/components/` | `app/shell/` | lève l'ambiguïté de nom avec `src/components` |
| `app/pages/{agent,assistant,home,search,sitemap,widgets}/` | `pages/{...}/` | 1:1 |
| `components/assistant/`, `assistant-overview.ts`, `inject-assistant-layout.ts` | `pages/assistant/` | seul consommateur = assistant |
| `components/cards/`, `components/row-grid/`, `page-zone-skip-links.ts` | `shared/` | consommés par plusieurs pages |
| `components/preview/` (hors `preview/agent/`) | `shared/preview/` | consommé par search, home, assistant, widgets |
| `components/preview/agent/` | `pages/agent/preview/` | seul consommateur = agent |
| `components/search/` | `pages/search/` | |
| `components/sidebar-groups/` | éclaté : agent→`pages/agent/`, assistant→`pages/assistant/`, widgets→`pages/widgets/`, navigation+user-menu→`app/shell/sidebar/` | chaque groupe suit son propriétaire métier |
| `components/widgets/` | `pages/widgets/` | |
| `config/{bootstrap-new-app,custom-reuse-strategy,fetch-server-page}.ts` | `core/bootstrap/` | |
| `config/interceptors/` | `core/http/` | |
| `config/providers/agent.providers.ts`, `assistant.providers.ts` | `pages/agent/`, `pages/assistant/` | DI spécifique, colocalisée |
| `config/providers/toast.providers.ts` | `core/providers/` | générique |
| `config/spfx/` | `core/spfx/` | **mettre à jour `fileReplacements` dans `angular.json`** |
| `config/transloco/` | `core/i18n/` | |
| `composables/{page-zones,inject-tablet-breakpoint,url-query-params-sync}.ts` | `core/composables/` | génériques, multi-pages. `inject-assistant-layout.ts` (le 4e fichier du dossier) suit un chemin différent : il va dans `pages/assistant/` (cf. arborescence cible), pas ici — seul consommateur = assistant |
| `css-overrides/` | `styles/overrides/` | |
| `styles/` | `styles/tokens/` (+ `datepicker/`→`styles/overrides/datepicker/`, patch de lib tierce) | |
| `trash/` | supprimé | |
| `pipes/`, `registry/`, `services/`, `utils/` | `core/{pipes,registry,services,utils}/` | |

## Décisions de nommage / alias / tests

**Nommage — suffixless partout.** La codebase compte déjà 43 composants sans suffixe contre 8 en `.component.ts` (`bookmarks`, `collections`, `recent-searches`, `saved-searches`, `autocomplete`, `search`, `assistant-upload`, `app`). Migrer les 8 minoritaires coûte moins cher que l'inverse. `.model.ts` conservé pour les types/interfaces, `.providers.ts` conservé pour les factories DI.

**Frontière legacy `@sinequa/ui` vs cible `@sinequa/galactik` — pas de dossier dédié.** La bascule se fait par import, pas par fichier ; un composant peut légitimement mélanger les deux le temps de sa migration. Matérialiser ça en dossiers casserait la colocalisation par page. À la place : garder `GALACTIK_TOKENS_MIGRATION.md`/`DESIGN_SYSTEM.md` comme source de vérité, et ajouter une règle ESLint `no-restricted-imports` interdisant `@sinequa/ui` dans tout nouveau fichier sous `pages/**`/`shared/**` (33 fichiers existants grandfathered).

**Tests — colocalisés (`*.spec.ts` à côté du fichier testé).** Aucune convention existante, aucun coût de migration puisqu'il n'y a aucun test. Convention standard Angular CLI.

**Alias tsconfig** (remplace les 6 alias actuels dans `tsconfig.json:26-31`) :
```jsonc
"paths": {
  "@app/*": ["./src/app/*"],
  "@core/*": ["./src/core/*"],
  "@pages/*": ["./src/pages/*"],
  "@shared/*": ["./src/shared/*"],
  "@styles/*": ["./src/styles/*"]
}
```
`@components`, `@config`, `@pipes`, `@registry`, `@services`, `@utils` sont retirés au fur et à mesure que leurs dossiers se vident (voir migration).

## Stratégie de migration priorisée

Incrémental, page par page, chaque étape = 1 PR indépendante. Jamais de big-bang, vu l'absence totale de tests. Envisager quelques specs de fumée sur `chat`/`search` avant la Phase 3 comme filet de sécurité minimal.

**Phase 0 — Quick wins, risque nul**
1. Supprimer `src/trash/`.
2. Renommer `app/components/` → `app/shell/`.
3. Ajouter l'alias `@app/*` dans `tsconfig.json`.

**Phase 1 — Mécanique, faible risque**
4. Renommer les 8 fichiers `.component.ts` → suffixless.
5. Fusionner `config/`+`pipes/`+`registry/`+`services/`+`utils/`+composables génériques → `core/`. Mettre à jour `tsconfig.json` (retirer les 5 anciens alias, ajouter `@core/*`).
6. Mettre à jour `fileReplacements` dans `angular.json` (chemin `config/spfx/http-interceptors.spfx.ts` → `core/spfx/`). Note : `spfx-context.ts`/`.mock.ts` ne figurent dans aucun `fileReplacements` actuel — ils sont importés directement dans le code (`main.spfx.ts`, `config/spfx/aad-auth.interceptor.ts`), pas substitués au build ; seuls leurs imports sont à mettre à jour vers `core/spfx/`.

**Phase 2 — Risque moyen, composants transverses**
7. Déplacer `preview/` (hors agent), `cards/`, `row-grid/`, `page-zone-skip-links.ts` → `shared/`.
8. Fusionner `styles/`+`css-overrides/` → `styles/tokens/`+`styles/overrides/`.
9. `@components/*` → `@shared/*` pour ces cas ; garder `@components/*` actif tant que non vide.

**Phase 3 — Risque plus élevé, une page à la fois (simple → complexe)**
10. `sitemap` → `pages/sitemap/`.
11. `home` → `pages/home/`.
12. `widgets` → `pages/widgets/` — corrige le couplage `app.routes.ts` ↔ `components/widgets/` : les routes importent désormais `pages/widgets/index.ts`.
13. `search` → `pages/search/`.
14. `assistant` → `pages/assistant/`.
15. `agent` (le plus gros, chargé eager) → `pages/agent/`, en dernier.

Pour chaque page : `index.ts` minimal qui ré-exporte uniquement ce qui est consommé de l'extérieur (composant de route, `provideXxx()`, sidebar-group) — pas un ré-export global, pour préserver le tree-shaking et éviter les cycles.

**Phase 4 — Finalisation**
16. Éclater `components/sidebar-groups/` vers les pages propriétaires + `app/shell/sidebar/`.
17. `app/shell/sidebar.ts` n'importe plus que des `pages/*/index.ts`.
18. Supprimer l'alias `@components/*`.

**Phase 5 — Continu, non bloquant**
19. Règle ESLint `no-restricted-imports` pour `@sinequa/ui`.
20. Ajout opportuniste de `*.spec.ts` colocalisés à chaque fichier touché.

## Fichiers critiques

- `tsconfig.json` (paths, ligne 25-32)
- `src/app/routes.ts` (couplage avec `components/widgets/`)
- `src/app/app.config.ts` (DI racine, ~200 lignes)
- `src/app/components/sidebar.ts`
- `angular.json` (`fileReplacements` SPFx)

## Note pour l'auteur de `MIGRATION-11.14.0.md`

`MIGRATION-11.14.0.md`, en cours de rédaction, documente pour un client migrant de `release/11.14.0` une table de correspondance de fichiers déplacés/renommés (§3) et une procédure de theming citant des chemins exacts (§4). Ces chemins ciblent l'état courant de `develop`, qui n'est pas encore la structure proposée ici. Si cette restructuration (`core`/`pages`/`shared`) est mise en œuvre avant la publication du guide, les chemins suivants — actuellement en cours de documentation — changeraient encore une fois :

| Section du guide | Chemin en cours de documentation | Impact si restructuration appliquée avant publication |
|---|---|---|
| §3, table de correspondance | `pages/home/home.ts`, `pages/search/search-all.ts`, `pages/widgets/widgets.layout.ts`, `pages/agent/*`, `pages/sitemap/sitemap.ts` | **Stables** — le renommage `features/` → `pages/` retenu ci-dessus aligne cette proposition sur le vocabulaire déjà utilisé par le guide |
| §3 | `components/cards/card-menu.ts` | devient `shared/cards/card-menu.ts` |
| §3 | `components/sidebar.ts` (dans `app/`) | devient `app/shell/sidebar/sidebar.ts` |
| §3 | `registry/document-type-registry.ts`, alias `@registry/*` | devient `core/registry/document-type-registry.ts`, alias `@core/registry/*` |
| §5.1, exemple d'import | `./components/under-development.dialog` | devient `app/shell/under-development-dialog/under-development.dialog.ts` |
| §5.8, titre de section | « Convention `config/providers/*.providers.ts` » | `config/` disparaît ; convention scindée en `core/providers/*.providers.ts` (génériques) vs `pages/<nom>/*.providers.ts` (colocalisés) |
| §4.4, extrait de `styles.css` | `@import "./css-overrides/styles.css";` | devient `@import "./styles/overrides/styles.css";` |
| §4 (plusieurs occurrences, dont §4.9 sur `brand.css`) | `src/styles/galactik-tokens.css`, `app-defaults.css`, `agent-theme.css`, **`brand.css`** | devient `src/styles/tokens/...` |

**Point notable** : le renommage `features/` → `pages/` réduit une partie des divergences de chemin avec le guide, mais pas celles touchant `components/`, `registry/`, `config/` et surtout `styles/` — en particulier `brand.css`, le seul point d'extension que le guide invite explicitement un client à committer dans son propre fork (§4.9).

**Recommandation** : si l'auteur du guide veut éviter une repasse, le plus simple est de finaliser l'ordre — restructuration d'abord, rédaction des chemins ensuite — ou, si l'ordre inverse est retenu, de traiter `src/styles/brand.css` comme un cas à part (chemin qu'il vaudrait la peine de ne pas déplacer, puisque c'est le point d'extension officiel documenté pour la personnalisation de marque).

## Vérification (à faire lors de l'implémentation)

- `npm run build` (ou `ng build`) sans erreur après chaque déplacement.
- Lancement de l'app (`npm start` / `ng serve`, HTTPS) et parcours manuel des routes touchées par la phase en cours (ex. après Phase 3.12, vérifier `/widgets`).
- Vérification qu'aucun import résiduel ne pointe vers un ancien chemin (`grep` sur l'ancien alias avant de le retirer du `tsconfig.json`).
