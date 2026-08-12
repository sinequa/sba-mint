# Galactik — Guide de décision des composants

Ce document répond à une seule question : **quel composant Galactik utiliser pour telle tâche
UI/UX ?** Il ne remplace pas le JSDoc du code (inputs/outputs détaillés) ni `README.md`
(exemples d'usage approfondis pour Menu/Tabs/Popover) — c'est un index de décision, pensé pour
qu'un LLM puisse choisir vite le bon composant sans relire tout `projects/galactik/`.

La source unique de vérité pour ce qui est réellement exporté reste
[`public-api.ts`](./public-api.ts). Si un composant n'y figure pas, il n'est pas utilisable —
même si son fichier existe (cf. `Toggle`, voir plus bas).

## Design Tokens — la couche sous-jacente

Tout Galactik (atomes, electrons, molécules) consomme les variables CSS définies dans
[`galactik-tokens.css`](../demo/src/css/galactik-tokens.css) via les `cva()`. **Ne jamais coder
une couleur, un espacement ou un rayon en dur** — toujours passer par un token existant :

| Famille | Exemples de tokens | Usage typique |
|---|---|---|
| Couleurs sémantiques | `--font-primary-base`, `--bg-accent-base-alt`, `--stroke-focus` | texte, fonds, bordures — jamais une couleur brute (`--pink-800` etc.) directement dans un composant, seulement via l'alias sémantique |
| Spacing | `--spacing-3xs` → `--spacing-4xl` | paddings/gaps |
| Radius | `--radius-xs` → `--radius-4xl`, `--radius-pill` | arrondis |
| Typography | `--size-xs` → `--size-3xl`, `--weight-regular/semibold/bold`, `--line-height-*` | texte |
| Icon sizes | `--icon-xs` → `--icon-3xl` | dimensionnement des icônes dans un slot |
| Row heights | `--row-height-xs` → `--row-height-lg` | hauteurs de contrôles (avatar, badge) |
| Shadows | `--shadow-1` → `--shadow-4`, `--shadow-inner` | élévation |
| Scrim | `--scrim-base`, `--scrim-stronger` | fonds de modale/overlay |

En Tailwind v4, la syntaxe est `bg-(--bg-primary-base)` (jamais `bg-[var(--bg-primary-base)]`).
Le helper [`cn()`](./utils/cn.ts) (clsx + tailwind-merge) est utilisé partout en interne pour
fusionner les classes — pas un niveau de la taxonomie, un outil transverse.

## Taxonomie

- **Atome** — composant/directive autonome : un seul rôle visuel, fonctionne seul, n'exige
  aucune autre pièce Galactik (peut accepter des electrons en option sans en dépendre).
- **Electron** — directive/sous-composant sans sens seul ; se greffe sur un hôte ou s'insère
  dans une molécule parente précise.
- **Molécule** — pattern UI complet assemblant atomes + electrons (+ parfois ARIA
  `@angular/aria`), qui résout une interaction de bout en bout ; c'est la balise qu'on pose dans
  une page.

---

## Atomes

### Button
- **Sélecteur** : `button` (directive globale sur l'élément natif — pas de tag dédié)
- **Rôle** : action cliquable primaire/secondaire/tertiaire/accent
- **Variantes** : `variant` (`primary`/`secondary`/`tertiary`/`accent`/`light-accent`/`none`), `scheme` (`default`/`neutral`, affecte `tertiary`), `size` (`xs`/`sm`/`md`/`lg`), `iconOnly`
- **Quand l'utiliser** : tout bouton d'action. Pour un bouton icône seul, garder un `variant` réel (souvent `tertiary`) + `[iconOnly]="true"` — `variant="none"` court-circuite tout le styling (y compris `size`/`iconOnly`).
- **Exemple** : `<button variant="primary" size="md">Valider</button>`

### Badge
- **Sélecteur** : `badge, Badge`
- **Rôle** : pastille apposée sur un élément — compteur numérique ou icône de statut
- **Variantes** : `variant` (`icon`/`number`), `fill` (`primary`/`secondary`), `scheme` (12 palettes), `size` (`xs`/`sm`/`md`)
- **Quand l'utiliser** : un compteur (notifications, résultats) ou une pastille de statut collée à un autre élément (avatar, onglet). Pas pour une étiquette de catégorie autonome → voir `Tag`.
- **Exemple** : `<badge variant="number" scheme="error">3</badge>`

### Tag
- **Sélecteur** : `tag, Tag`
- **Rôle** : étiquette statique de catégorisation/filtre (chip non cliquable)
- **Variantes** : `variant` (`primary` fond plein / `secondary` contour), `scheme` (12 palettes), `size` (`xs`/`sm`/`md`)
- **Quand l'utiliser** : catégoriser un contenu (type de document, filtre actif affiché en lecture seule). Pas pour un compteur → voir `Badge`.

### Link
- **Sélecteur** : `a[link], Link`
- **Rôle** : style un `<a>` natif en lien de navigation (interne ou externe)
- **Variantes** : `size` (`sm`/`md`), `visited`, `openWindow` (gère `target`/`rel` + icône automatique), `disabled`
- **Quand l'utiliser** : tout lien de navigation. `aria-current="page"` pilote l'état "page courante" — ne jamais le gérer soi-même, le laisser au routeur (`routerLinkActive` + `[ariaCurrentWhenActive]="'page'"`).
- **Electrons associés en option** : `LinkIconLeftDirective`/`LinkIconRightDirective` (icône manuelle si `openWindow` ne convient pas).

### Checkbox
- **Sélecteur** : `checkbox, Checkbox`
- **Rôle** : case à cocher avec label + hint optionnel, supporte l'état indéterminé
- **Inputs** : `checked` (model), `disabled`, `indeterminate`, `hint`
- **Quand l'utiliser** : sélection multiple indépendante (0..n choix) dans une liste ou un formulaire.

### Radio
- **Sélecteur** : `radio, Radio`
- **Rôle** : bouton radio avec label + hint, groupé par `name`
- **Inputs** : `checked` (model), `disabled`, `name`, `hint`
- **Quand l'utiliser** : choix exclusif (1 parmi n) dans un groupe explicite. Si le choix exclusif prend la forme de pilules groupées visuellement → voir `Toggle`/`ToggleGroup` (non disponible, voir note).

### Switch
- **Sélecteur** : `switch, Switch`
- **Rôle** : interrupteur on/off, `role="switch"`
- **Inputs** : `checked` (model), `disabled`, `size` (`small`/`xsmall`)
- **Quand l'utiliser** : un réglage binaire immédiat (activer/désactiver une option), pas un choix qui nécessite validation (préférer `Checkbox` dans ce cas).

### Icônes (123)
- **Sélecteurs** : chaque icône expose 4 formes équivalentes, ex. `check, check-icon, Check, CheckIcon` — voir [`icons/index.ts`](./icons/index.ts) pour la liste complète
- **Rôle** : pictogramme SVG autonome, généré depuis `icons/svg/*.svg` (pipeline `scripts/generate-icons.ts` — ne jamais éditer un `*.icon.ts` à la main)
- **Usage** : un seul input `class` (défaut `size-4`, surchargeable via classes Tailwind, ex. `size-6`). Certaines icônes ont un input `solid` si un SVG `.solid.svg` existe.
- **Quand l'utiliser** : toujours préférer une icône du catalogue existant avant d'en importer une nouvelle — vérifier `icons/index.ts` en premier.

### Toggle
- **Sélecteur** : `toggle, Toggle` (bouton-pilule isolé) / `ToggleGroup` (groupe segmenté)
- **Rôle** : bouton à bascule pill (`Toggle`) et groupe segmenté simple/multi-sélection construit sur `@angular/aria/toolbar` (`ToggleGroup`)
- **Quand l'utiliser** : filtres à bascule groupés en pilules (segmented control, ex. "Liste/Grille/Carte"). Voir la doc dédiée `docs/form/toggle.md`.

---

## Electrons

### PopoverDirective *(exporté sous l'alias `DropdownDirective`)*
- **Sélecteur** : `[popover],[dropdown]`
- **Se greffe sur** : n'importe quel élément hôte (comportement pur, pas de rendu propre)
- **Rôle** : positionne un élément flottant via l'API Popover native + Floating UI. `[dropdown]` = alias fermant au clic par défaut.
- **Quand l'utiliser** : un élément flottant positionné sur-mesure (tooltip maison, dropdown custom) quand aucune molécule existante (`Menu`, `SelectMenu`) ne convient déjà.

### InputControlDirective / InputIconLeftDirective / InputIconRightDirective / InputCounterComponent
- **Sélecteurs** : `input[input-control]` / `[input-icon-left]` / `[input-icon-right]` / `input-counter`
- **Se greffent sur** : le contenu projeté d'`InputGroup` (molécule) — jamais utilisés seuls
- **Rôle** : marquent respectivement le `<input>` natif, les slots d'icône gauche/droite, et le compteur de caractères

### LinkIconLeftDirective / LinkIconRightDirective
- **Sélecteurs** : `[link-icon-left]` / `[link-icon-right]`
- **Se greffent sur** : le contenu projeté de `Link` — icône manuelle quand `openWindow` ne convient pas

### AvatarImageComponent / AvatarFallbackComponent
- **Sélecteurs** : `avatar-image, AvatarImage` / `avatar-fallback, AvatarFallback`
- **Se greffent sur** : le contenu projeté d'`Avatar` (molécule) — le parent bascule automatiquement entre les deux selon que l'image charge ou non

### DialogContentComponent / DialogHeaderComponent / DialogTitleComponent / DialogDescriptionComponent / DialogBodyComponent / DialogFooterComponent
- **Sélecteurs** : `DialogContent` / `DialogHeader` / `DialogTitle` / `DialogDescription` / `DialogBody` / `DialogFooter`
- **Se greffent sur** : le contenu projeté de `Dialog` (molécule) — chaque slot a un rôle fixe dans la mise en page modale

### MenuContentComponent / MenuItemComponent / SubMenuComponent / MenuTriggerDirective
- **Sélecteurs** : `MenuContent` / `MenuItem` / `SubMenu` / `[menuTrigger]`
- **Se greffent sur** : le contenu projeté de `Menu` (molécule) — `SubMenu` s'imbrique dans un `MenuItem` via `[submenu]` pour un sous-menu

### TabListComponent / TabComponent / TabPanelComponent
- **Sélecteurs** : `TabList` / `Tab` / `TabPanel`
- **Se greffent sur** : le contenu de `Tabs` (molécule racine)

### SelectTriggerDirective
- **Sélecteur** : `[selectTrigger]`
- **Se greffe sur** : un élément projeté dans `SelectMenu` (molécule) — seulement nécessaire pour un trigger totalement custom ; le trigger par défaut (bouton + libellé + chevron) est rendu automatiquement sinon

---

## Molécules

### Avatar
- **Sélecteur** : `avatar, Avatar` (+ `AvatarImage`/`AvatarFallback` projetés)
- **Assemble** : `AvatarImageComponent` + `AvatarFallbackComponent` (bascule auto selon le chargement de l'image)
- **Variantes** : `size` (`xsmall`/`small`/`medium`/`large`), `fill` (`primary`/`secondary`), `scheme` (12 palettes)
- **Quand l'utiliser** : représenter un utilisateur/une entité par image ou initiales avec repli automatique.

### InputGroup *(le système Input complet)*
- **Sélecteur** : `input-group, InputGroup` (+ `input[input-control]`, `[input-icon-left]`, `[input-icon-right]`, `input-counter` projetés)
- **Assemble** : les electrons Input ci-dessus autour d'un `<input>` natif
- **Variantes** : `size` (`lg`/`md`/`sm`), `scheme` (`default`/`success`/`error`), `filled`, `numbers`
- **Quand l'utiliser** : tout champ texte simple. Pour une recherche dans un formulaire aligné aux autres champs → `SearchInput` (réutilise cette molécule). Pour une barre de recherche autonome type pill → `SearchBar`.

### SelectMenu
- **Sélecteur** : `SelectMenu, select-menu`
- **Assemble** : `@angular/aria/combobox` + `@angular/aria/listbox` + Floating UI, avec `SelectTriggerDirective` en option
- **Inputs clés** : `options`, `value` (model), `multiple`, `selectionMode` (`explicit`/`follow`), `fieldLabel`, `placeholder`, `hint`, `size` (`lg`/`md`/`sm`), templates `#selectOption`/`#selectValue`
- **Quand l'utiliser** : sélection unique ou multiple dans une liste d'options — équivalent riche du `<select>` HTML. **Ne pas utiliser pour un menu d'actions** (voir `Menu`) même si visuellement proche.

### Menu
- **Sélecteur** : `Menu, menu` (+ `MenuContent`, `MenuItem`, `SubMenu`, `[menuTrigger]`)
- **Assemble** : `@angular/aria/menu` + `PopoverDirective` (hostDirective) + positionnement Floating UI pour les sous-menus
- **Quand l'utiliser** : menu contextuel d'actions (kebab menu, clic droit, actions groupées). **Ne pas migrer un menu d'actions vers `SelectMenu`** — un menu d'actions reste un `Menu`, même s'il ressemble à un sélecteur.
- **Piège** : toujours `#menu="menu"` sur la ref template (pas juste `#menu`), sinon Angular type la ref comme `HTMLElement` et casse `[menuTrigger]`.

### Tabs
- **Sélecteur** : `Tabs` (+ `TabList`, `Tab`, `TabPanel`)
- **Assemble** : `@angular/aria/tabs` via `hostDirectives`
- **Variantes** : `variant` (`primary`/`secondary`/`inner`) sur `TabList`/`Tab`, `orientation`, `selectionMode`
- **Quand l'utiliser** : navigation par onglets avec panneaux de contenu associés.

### Dialog
- **Sélecteur** : `dialog, [dialog]` (+ `DialogContent`, `DialogHeader`, `DialogTitle`, `DialogDescription`, `DialogBody`, `DialogFooter`)
- **Assemble** : `<dialog>` natif ou attribut `[dialog]` (backdrop manuel) + `DialogService` + API impérative `createCallable`/`injectCallRef`
- **Quand l'utiliser** : toute fenêtre modale (confirmation, formulaire, détail). **Toujours créer un dialog via `createCallable`/`injectCallRef`** — jamais CDK Dialog directement.
- **Exemple minimal** : `export const Confirm = createCallable<{message: string}, boolean>(ConfirmDialog); const ok = await Confirm.call({message: "Sûr ?"});`

### SearchBar
- **Sélecteur** : `SearchBar, search-bar`
- **Assemble** : `Button` (atome) + icônes (`SearchIcon`/`XMarkIcon`/`SendHorizontalIcon`) + `@angular/aria/combobox`
- **Variantes** : `size` (`small`/`medium`/`large`)
- **Quand l'utiliser** : barre de recherche autonome, pill, avec bouton d'envoi intégré (ex. recherche globale de l'app).

### SearchInput
- **Sélecteur** : `SearchInput, search-input`
- **Assemble** : `InputGroup` (molécule) + `Button` (atome) + icônes — pas de bouton d'envoi, juste effacer
- **Quand l'utiliser** : champ de recherche à intégrer parmi d'autres champs de formulaire (même look que `InputGroup`).

### ToggleGroup
- **Sélecteur** : `ToggleGroup`
- **Assemble** : `ToggleItem`/`Toggle` + `@angular/aria/toolbar` (`Toolbar` + `ToolbarWidgetGroup` en host-directives sur le même hôte)
- **Quand l'utiliser** : segmented control simple ou multi-sélection. Voir la doc dédiée `docs/form/toggle.md`.

### SearchSelect
- **Sélecteur** : `SearchSelect, search-select`
- **Assemble** : `@angular/aria/combobox` (éditable) + `@angular/aria/listbox` (multi) + Floating UI + `resource()`/`debounced()` (Angular 22) + `ListItem`/`ListItemText` pour les suggestions + `Tag` pour les valeurs appliquées
- **Inputs clés** : `selected` (valeurs actuellement appliquées, lecture seule), `loader` (recherche backend débouncée), `minLength`, `debounceMs`, `key`, `label`, `createFromText` (création libre au Entrée), `fieldLabel`, `placeholder`, `noResultsText`, `size`, `allowRemove`
- **Outputs** : `picked`/`removed` — l'hôte reste seul responsable de la persistance (appel backend + gestion d'erreur) avant de mettre à jour `selected`. Pas de contrat `FormValueControl`.
- **Quand l'utiliser** : recherche backend débouncée avec sélection multiple et valeurs affichées en tags supprimables (labels, filtres de facette avec suggestions serveur ou locales). **Ne pas utiliser pour une liste d'options fixe/synchrone** → voir `SelectMenu` (qui gère aussi le multiple, mais sans recherche async ni tags). **Ne pas utiliser pour une liste de facette avec compteurs/arborescence** (cf. `features/filters/aggregation`) — ce besoin reste hors périmètre, un rendu inline à cocher convient mieux qu'une popover.

---

## Tableau de décision — tâche → composant

| Besoin UI | Composant | Niveau |
|---|---|---|
| Bouton d'action | `Button` | Atome |
| Bouton icône seul | `Button` (`variant` réel + `[iconOnly]="true"`) | Atome |
| Lien de navigation | `Link` | Atome |
| Case à cocher (0..n) | `Checkbox` | Atome |
| Choix exclusif explicite (radios) | `Radio` | Atome |
| Réglage binaire immédiat | `Switch` | Atome |
| Pastille compteur/statut sur un élément | `Badge` | Atome |
| Étiquette de catégorie/filtre en lecture seule | `Tag` | Atome |
| Icône | `<xxx-icon>` (catalogue `icons/index.ts`) | Atome |
| Filtres à bascule groupés en pilules (segmented control) | `Toggle`/`ToggleGroup` | Atome/Molécule |
| Champ texte libre | `InputGroup` | Molécule |
| Recherche autonome type pill avec envoi | `SearchBar` | Molécule |
| Recherche intégrée à un formulaire | `SearchInput` | Molécule |
| Sélection unique/multiple dans une liste | `SelectMenu` | Molécule |
| Recherche backend débouncée + sélection multiple + tags | `SearchSelect` | Molécule |
| Menu contextuel d'actions (kebab, clic droit) | `Menu` (+ `SubMenu` si imbriqué) | Molécule |
| Navigation par onglets | `Tabs` | Molécule |
| Fenêtre modale (confirmation, formulaire, détail) | `Dialog` + `createCallable` | Molécule |
| Avatar utilisateur (image ou initiales) | `Avatar` | Molécule |
| Élément flottant positionné sur-mesure | `PopoverDirective` | Electron |

---

## Composants désormais disponibles (mise à jour)

`Toggle`/`ToggleGroup` sont pleinement implémentés (`ui/toggle/toggle.ts`, `toggle-group.ts`) et
exportés dans `public-api.ts` (`ToggleComponent`, `ToggleItemComponent`, `ToggleGroupComponent`,
`TOGGLE_GROUP`, `toggleVariants`, `toggleGroupVariants`). Une note précédente de ce document les
donnait comme non disponibles ("WIP") — ce n'est plus le cas, voir `docs/form/toggle.md` pour la
documentation complète.

## Note — collisions de noms avec atomic-ui

Certains noms existent **aussi** côté `atomic-ui`/legacy (autre lib, autre import), avec une
implémentation différente : `Toggle`, `Input Group`, `Icon Button`, `Button Group`, `Split
Button`, `Quantity`, `Form Field`, `Label`, `Bullet`, `Tooltip`, `Sidebar`, `Separator`,
`Scrollbar`, ainsi que `Dropdown`/`Popover` (atomic-ui a son propre `Dropdown`/`Popover` sur
`@sinequa/ui`, distinct du `PopoverDirective` de Galactik documenté ci-dessus). `Menu` en
revanche est déjà 100 % migré vers Galactik — pas de doublon à ce sujet.

**Pour tout nouveau travail, Galactik (`@sinequa/galactik`, Angular 22 + `@angular/aria`) est la
cible.** En cas de doute sur un nom ambigu, vérifier le chemin d'import réellement utilisé avant
de supposer qu'il s'agit de la version Galactik.
