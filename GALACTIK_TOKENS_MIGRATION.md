# Migration des utilitaires de thème vers les tokens galactik

Inventaire de dette technique, à traiter progressivement. Établi le 2026-08-12.

## Pourquoi

Le `@theme` de `src/theme.css` (déplacé dans `src/trash/`) déclarait les tokens qui permettaient à
Tailwind de générer les utilitaires `bg-primary`, `text-foreground`, `text-muted-foreground`,
`bg-menu`, `from-ai-from`, etc. Sans ce bloc, **ces classes n'émettent plus aucun CSS** : elles
restent dans les templates mais ne produisent rien — d'où des composants sans couleur, sans hover,
parfois avec une bordure pleine héritée de `currentColor` là où un `/10` d'opacité était voulu.

La décision est de **ne pas rétablir de `@theme` de compatibilité**, mais de remplacer ces
utilitaires par les tokens galactik consommés en variables directes (`text-(--font-primary-base)`),
conformément à la convention du projet.

Contrainte à connaître : en Tailwind v4, un utilitaire de la forme `bg-<nom>` n'existe **que** si le
token est déclaré dans un `@theme`. Une variable dans `:root` ne suffit pas — c'est pourquoi il n'y
a pas de correctif global, seulement des remplacements dans les templates.

**Une exception, et une seule : `@sinequa/agent`.** Ses classes vivent dans ses `cva()` et ses
templates compilés, donc elles ne sont pas réécribles depuis Mint et la règle ci-dessus ne s'y
applique pas — voir la section « Le cas `@sinequa/agent` » plus bas.

## Correspondances

Les plus fréquentes, vérifiées présentes dans `src/styles/galactik-tokens.css` :

| Utilitaire mort | Remplacement |
|---|---|
| `text-foreground` | `text-(--font-primary-base)` |
| `text-muted-foreground` | `text-(--font-primary-muted)` |
| `text-primary` | `text-(--font-primary-base)` (ou `--bg-primary-base` si c'est un accent) |
| `text-secondary` | `text-(--font-secondary-base)` |
| `text-destructive` | `text-(--font-error-base)` |
| `bg-muted` | `bg-(--bg-neutral-base)` |
| `bg-accent` / `text-accent-foreground` | `bg-(--bg-accent-base-alt)` / `text-(--font-accent-base)` |
| `bg-menu` / `bg-menu-bg` | `bg-(--background)` |
| `border-menu-border` | `border-(--stroke-neutral-disabled)` |
| `text-card-foreground` | `text-(--font-primary-base)` |
| `bg-tool-card-widget` / `border-tool-card-border` | `bg-(--bg-primary-lightest)` / `border-(--stroke-neutral-disabled)` |
| `from-ai-from via-ai-via to-ai-to` | `from-(--bg-accent-base-alt)/40 to-(--bg-accent-hover)/40` (cf. `assistant-overview.ts`) |

Pour un hover de liste, le token de référence est **`--bg-primary-lighter`** : c'est celui que
`ListItem` et `MenuItem` de galactik utilisent, donc la cohérence attendue.

## Conventions d'écriture

Tokens consommés en **variables CSS directes**, syntaxe Tailwind v4, **jamais** via un `@theme`.
La référence n'est pas une préférence maison : c'est exactement ce que font les `cva()` de galactik
(cf. `modalVariants` dans son bundle) et le composant le plus abouti du repo,
`components/search/autocomplete/autocomplete.component.html`.

| Rôle | Écriture attendue | Contre-exemple |
|---|---|---|
| Couleur | `bg-(--bg-neutral-white)` `text-(--font-primary-muted)` `border-(--stroke-neutral-disabled)` | `bg-menu` `text-muted-foreground` |
| Taille de police | `text-(length:--size-sm)` | `text-(--size-sm)` (interprété comme une couleur) |
| Interlignage | `leading-(--line-height-2)` | `leading-4` |
| Poids | `font-semibold` (utilitaire natif — galactik fait pareil) | `font-(--weight-semibold)` |
| Espacement | `px-(--spacing-xl)` `gap-(--spacing-2xs)` `top-(--spacing-md)` | `px-6` `gap-2` |
| Rayon | `rounded-(--radius-lg)` | `rounded-2xl` |
| Ombre | `shadow-(--shadow-2)` | `shadow-lg` |
| Taille d'icône | `size-(--icon-md)` | `text-2xl` sur une icône (voir plus bas) |

Dans un bloc `styles: []` de composant, mêmes tokens en `var(--…)` :
`color: var(--font-primary-muted)`, `font-size: var(--size-sm)`,
`line-height: var(--line-height-2)`, `margin-bottom: var(--spacing-3xs)`.

À savoir : `galactik-tokens.css` redéfinit `--radius-*` et `--shadow-inner` dans `:root`, hors
`@layer`, donc **après** le `@theme` de Tailwind. `rounded-sm` vaut déjà 8px (et non 2px) et
`rounded-3xl` 28px (et non 24px) : l'écriture explicite `rounded-(--radius-sm)` ne change pas le
rendu, elle rend seulement la dépendance lisible. En revanche `--spacing-*` et `--size-*` de galactik
ne collisionnent avec rien côté Tailwind (qui calcule `p-2` depuis `--spacing`), d'où la conversion
manuelle ci-dessous.

### Correspondances Tailwind → tokens galactik

Espacements (`p` `m` `gap` `top` `inset` …) — les tokens sont en px :

| Tailwind | px | Token |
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

Attention : `--spacing-sm` vaut **10px** (pas 12) et `--spacing-lg` **20px** — la série galactik
n'est pas une échelle de 4 régulière.

Typographie : `text-xs`(12) → `--size-sm` · `text-sm`(14) → `--size-base` · `text-base`(16) →
`--size-lg` · `text-lg`(18) → `--size-xl` · `text-xl`(20) → `--size-2xl` · `text-2xl`(24) →
`--size-3xl`. Interlignages : 14/16/18/22/26/31px = `--line-height-1` … `--line-height-6`.
Poids disponibles : `--weight-regular` 400, `--weight-semibold` 600, `--weight-bold` 700 — **pas de
500**, un `font-medium` devient donc `font-semibold` (ou `font-normal` si le gras n'était que
décoratif).

Icônes : `--icon-xs` 12 · `--icon-sm` 14 · `--icon-md` 16 · `--icon-lg` 18 · `--icon-xl` 20 ·
`--icon-2xl` 24 · `--icon-3xl` 48.
Ombres : `--shadow-1` (élévation faible, ex-`shadow-xs`/`shadow-sm`) · `--shadow-2` (ex-`shadow-lg`) ·
`--shadow-3` (modale) · `--shadow-4` (ex-`shadow-2xl`).
Hauteurs de rangée : `--row-height-xs` 18 · `sm` 24 · `md` 36 · `lg` 44 (remplacent les `h-row-*`
morts de `@sinequa/ui`).

## Migrer un composant de `@sinequa/ui` vers `@sinequa/galactik`

État des équivalences avec `@sinequa/galactik` 2.0.0-next.8 :

| `@sinequa/ui` | galactik |
|---|---|
| `ButtonComponent` | `ButtonComponent` (variantes différentes, voir plus bas) |
| `IconButtonComponent` (`icon-button`) | `<button variant="tertiary" [iconOnly]="true">` |
| `Dialog*` | `DialogComponent` `DialogContentComponent` `DialogHeaderComponent` `DialogTitleComponent` `DialogBodyComponent` `DialogFooterComponent` `DialogService` + `createCallable`/`injectCallRef` |
| `Tabs`/`TabList`/`Tab`/`TabPanel` | idem (API réduite, voir plus bas) |
| `SelectComponent` | `SelectComponent` (`<SelectMenu>`) |
| `Menu*` | `MenuComponent` `MenuContentComponent` `MenuItemComponent` `MenuTriggerDirective` |
| `cn` | `cn` (identique — préférer galactik dès que le fichier importe la lib) |
| `Separator` | **absent** → markup natif : `<div role="separator" aria-orientation="vertical" class="my-1 w-px shrink-0 bg-(--stroke-neutral-disabled)"></div>` |
| `Card`/`CardHeader`/`CardContent` | **absents** → `<section>`/`<header>`/`<div>` + tokens (ex. `components/assistant-overview.ts`) |
| `Sheet*` | `SheetComponent` `SheetHeaderComponent` `SheetBodyComponent` `SheetFooterComponent` — mais `SheetService` et `SheetCloseDirective` sont **absents** (fermer via `DIALOG_REF`) |
| `BreakpointObserverService` | `BreakpointObserverService` (identique : même `isMobile`, même `(width < 768px)`) |
| `PopoverDirective` | `PopoverDirective` (aussi exporté sous l'alias `DropdownDirective`) |
| `TooltipDirective` | **absent** → reste sur ui |
| les 125 `*Icon*` | **non exportées** → restent sur ui |

Variantes de bouton : `ghost` → `tertiary` · `outline` → `secondary` · `default` → `primary` ·
`variant="none" icon-button` → `variant="tertiary" [iconOnly]="true"` · `size="icon"` → `[iconOnly]`
(galactik n'a pas de taille `icon` : `xs`/`sm`/`md`/`lg`).

### Pièges rencontrés

- **Sélecteur `button` partagé.** Les deux `ButtonComponent` ciblent `button` : un composant ne peut
  pas importer les deux. La bascule est **atomique par fichier** et tous les `<button>` du template
  changent de variante d'un coup.
- **Inputs silencieusement disparus.** `TabComponent` galactik n'a pas de `shadow`, `TabsComponent`
  pas de `variant`, et `TabsComponent` n'expose ni `activeTabValue()` ni `setActiveTab()`. Un
  `shadow="none"` survivant est un attribut HTML inerte, pas une erreur de compilation — d'où
  l'intérêt de relire les templates plutôt que de se fier au build. Même famille : le `MenuItem`
  galactik n'a ni `variant` ni `decoration` — un `variant="destructive"` hérité de `@sinequa/ui` ne
  colore plus rien. La couleur se pose en token (`class="text-(--font-error-base)"`), **et sur
  l'icône séparément** : `[&_.dialog-item-icon]:text-(--font-primary-muted)` du cva pèse deux classes
  et bat un utilitaire de couleur posé sur l'item.
- **L'échelle `--radius-*` grossit tout `@sinequa/ui`.** Le point ci-dessus sur `rounded-sm` a un
  corollaire : comme galactik redéfinit toute la série, **chaque** `rounded-*` écrit dans un `cva()` de
  `@sinequa/ui` monte d'un ou deux crans — le `rounded-md` de `sidebar-menu-button` passe de 6 à 12px.
  Personne ne l'a demandé, et cumulé à des `rounded-3xl` (28px) écrits en dur, le rendu part en
  coins très ronds. Référence retenue lors de la reprise de la sidebar : **`--radius-sm` (8px) pour une
  surface flottante, `--radius-xs` (4px) pour une rangée** — c'est ce que fait le cva du menu galactik.
  Écrire `rounded-(--radius-sm)` plutôt que `rounded-sm` : rendu identique, mais la valeur cesse de
  dépendre du décalage d'échelle.
- **`DialogContent` galactik est une surface complète.** Il pose lui-même
  `fixed top-1/2 left-1/2 -translate-*`, `flex flex-col items-start`, `max-h-[calc(100dvh-2rem)]` et
  une largeur fixe par `size` (sm 400 / md 520 / lg 720 / xl 960px). Son input `class` est passé en
  dernier dans son `cn()`, donc tailwind-merge permet de tout surcharger (`w-*`, `max-w-none`,
  `grid`) — penser à `items-stretch` si l'on repasse en `grid`, sinon le `items-start` du cva écrase
  les rangées.
- **Les slots du Dialog sont stylés depuis le parent, et gagnent.** `DialogHeader`, `DialogBody` et
  `DialogFooter` ne portent presque rien : leurs classes viennent de `modalVariants` via des
  sélecteurs descendants (`[&_.modal-body]:flex [&_.modal-body]:flex-col`), qui pèsent **deux
  classes**. Un `flex-row` posé sur le slot ne les surcharge donc pas (tailwind-merge ne voit même
  pas le conflit, les classes ne sont pas sur le même élément) : le contenu reste empilé en colonne.
  Pour une mise en page qui s'écarte du slot, écrire un `<div>` avec les paddings de la modale
  (`px-(--spacing-xl)`) plutôt que d'utiliser le slot — c'est ce que fait `preview-dialog`.
- **Un `iconOnly` galactik est toujours un cercle.** Le radius de base est `--radius-2xl` (24px) et le
  compound `iconOnly` rend le bouton carré (`w-9` en `md`) : les rayons se chevauchent, le navigateur
  les ramène à la moitié du côté → cercle parfait. Un bouton avec libellé est donc une pilule, jamais
  un cercle. Pour qu'il redevienne rond quand son libellé est masqué (`sr-only`), lui donner
  `@max-md:w-9 @max-md:p-0` — exactement ce que le compound applique.
- **Icônes ui non redimensionnables par `text-*`.** Chaque `*.icon.ts` rend un `<svg>` avec
  `width="16" height="16"` en dur et `cn("size-4 shrink-0", class())` : seul un `size-*` /
  `size-(--icon-*)` change la taille. Tous les `text-6xl` posés sur une icône sont sans effet.
- **FontAwesome écrasait tous les `not-sr-only` (corrigé).** Chargé par un `<link>` dans
  `index.html`, il était **hors cascade layer** — et une règle non layered l'emporte sur **toute**
  règle layered, quelles que soient sa spécificité et sa position. Sur ses 4848 classes, deux ne
  sont pas préfixées `fa-` : `.sr-only` et `.sr-only-focusable`. Elles battaient donc
  `.not-sr-only` et toutes ses variantes, que Tailwind émet dans `@layer utilities` : un libellé
  écrit `sr-only @min-xl:not-sr-only` restait invisible **à n'importe quelle largeur**, et le
  symptôme ressemblait à s'y méprendre à une container query cassée. `styles.css` l'importe
  désormais dans un layer `vendor` (`@layer theme, base, vendor, components, utilities;`), ce qui
  rétablit la hiérarchie reset < vendor < composants < utilitaires. À savoir : l'import doit vivre
  dans `styles.css` et non dans un `<style>` d'`index.html`, que le bundler résout depuis la racine
  du projet et non depuis `src/` (ENOENT sur `postcss-import`).
- **Une container query se mesure sur le CONTENT box.** Un `@container` qui porte
  `px-(--spacing-md)` et mesure 692px n'en interroge que 660 : un seuil calé au plus juste ne
  matche jamais. Mesurer plutôt que deviner (largeur du container et largeur réellement nécessaire)
  avant de choisir le palier.
- **`sr-only` n'est pas une directive.** `<span sr-only>` (attribut nu, sans classe) ne fait rien :
  aucune directive `[sr-only]` n'existe dans ui. Soit `class="sr-only"`, soit rien.
- **Les `dark:` sur tokens morts n'émettent rien.** `galactik-tokens.css` n'a aucun bloc `.dark` :
  autant supprimer les `dark:bg-muted/10` & co. plutôt que de les traîner. Le dark mode est un
  chantier à part.
- **`@container` et Floating UI.** Un `@container` crée un `container-type` que Floating UI ignore
  volontairement comme containing block : un popup `position: fixed` se retrouve mal placé. Retirer
  le `@container` s'il ne sert pas, sinon ajouter `contain: layout`.

## Ordre de migration conseillé

Par dossier, pas par classe : la bascule des `<button>` étant atomique par fichier, migrer tokens +
composants d'un même fichier en une passe. Un dossier déjà fait sert de référence au suivant —
`components/preview/` (fait ; le plus complet : boutons, onglets, dialog, select, sheet), puis
`components/sidebar-groups/` (fait ; menu utilisateur, cf. plus bas), puis `components/cards/`,
`components/widgets/`.

## Le cas `@sinequa/agent`

La lib de l'agent ne livre **aucun** thème : elle attend un `@theme` Tailwind v4 de l'application
consommatrice (c'est ce que fait son app démo, `projects/demo/src/theme.css`). Sans lui, ~750
occurrences de `bg-primary` (149), `text-primary` (458), `bg-menu-bg` (54), `bg-tool-card-widget`,
`border-stroke-primary-*`, `bg-sage-*`… n'émettent rien : tool-cards transparentes, modales sans
fond, bordures `currentColor` pleines. Ces classes étant dans du markup compilé, la migration par
template est impossible — d'où le contrat rétabli dans `src/styles/agent-theme.css`, branché sur les
tokens galactik.

**Deux passes Tailwind ne peuvent pas se partager `@layer utilities`.** La première tentative fut un
second point d'entrée Tailwind, bundlé à part (`inject: false`) et rattaché par la route agent, pour
que son `@theme` n'existe nulle part ailleurs. Ça ne marche pas, et le mode d'échec vaut d'être
retenu : Tailwind garantit que ses variantes (`md:block`, `hover:…`) sont émises **après** les
utilitaires nus (`hidden`, `bg-…`) pour gagner à spécificité égale — mais seulement *à l'intérieur
d'une passe*. Deux passes qui écrivent dans le même layer perdent la garantie, puisque les règles de
la seconde feuille passent après **toutes** celles de la première. Le `.hidden` du bundle agent
battait donc le `.md\:block` du bundle principal, et la sidebar de Mint (`hidden md:block`)
disparaissait entièrement sur `/chat`. Aucun ordre de layer ne répare ça : la collision se reproduit
en miroir dans l'autre sens.

**Ce qui marche : une seule passe, et un filtre sur la valeur des tokens.** `agent-theme.css` est
importé par `styles.css`, donc les règles sont globales — c'est la valeur qui est restreinte. Chaque
entrée s'écrit `var(--agt-gate, <token galactik>)` :

- hors `/chat`, `--agt-gate` vaut une valeur **vide**, `var()` substitue du vide et la déclaration
  devient `background-color: ;`. Elle est alors *invalid at computed-value time*, donc résolue en
  `unset` : `transparent` pour un fond, `currentColor` pour une bordure, la valeur héritée pour une
  couleur de texte — c'est-à-dire exactement ce que produit l'absence de règle aujourd'hui ;
- sur `/chat`, `AgentLayoutComponent` pose la classe `agent-theme` sur `<html>`
  (`app/pages/agent/agent-theme.ts`), `--agt-gate` devient `initial` — garanti invalide — et chaque
  `var()` se rabat sur son token galactik.

Pour repasser en global, une ligne suffit : `--agt-gate: initial` sur `:root`. Les 9 fichiers du
tableau ci-dessous retrouveraient alors leurs couleurs d'un coup.

À savoir aussi :

- le `@theme` est en **`@theme static`** : la lib lit plusieurs de ces variables en `var()` brut
  (`ring-[var(--color-focus)]`, le `:host{--sidebar: light-dark(var(--color-sage-100), …)}` de son
  `SettingsModal`), usages que Tailwind ne détecte pas et dont il élaguerait les variables ;
- `styles.css` importe aussi `@sinequa/agent/css/utilities.css`, qui livre `backdrop-glass`,
  `shadow-menu` / `shadow-menu-dark`, `animate-thinking-dot` et `pmenu-scrollbar` — plus deux règles
  **non layered** sur `.sheet-portal`, qui donnent enfin un voile au backdrop des sheets (cf. la note
  sur `bg-backdrop` plus bas) ;
- `@custom-variant dark (&:where(.dark, .dark *))` est rétabli : l'app bascule une classe `.dark`, et
  sans lui les 63 `dark:` de la lib retombaient sur `prefers-color-scheme`. Aucun impact sur les
  templates de Mint, qui n'utilisent aucun `dark:` ;
- `--color-gray-*` n'est **pas** redéfini. La lib a été écrite contre l'ancienne rampe de gris
  galactik, décalée d'environ deux crans par rapport à celle de Mint, et `bg-gray-*` est utilisé
  ailleurs dans l'app : la palette Tailwind par défaut est le moindre mal.
- **`neutral-foreground-white` est employé dans deux rôles opposés** par la lib : comme *fond* de ses
  champs de saisie (`bg-neutral-foreground-white` — input de la modale de renommage, `select` et
  `textarea` du feedback, 16 occurrences) et comme *couleur de texte* sur une surface déjà remplie
  (`hover:text-neutral-foreground-white` du bouton primaire, icône de fermeture des vignettes, 11
  occurrences). Un fond doit s'assombrir en sombre, un texte sur fond rempli doit rester clair : un
  `@theme` ne donnant qu'une valeur par nom, l'un des deux est forcément mal servi. Le `@theme` garde
  la sémantique de texte (`--font-neutral-white`) et une règle **hors layer** rattrape les fonds —
  hors layer parce que la classe émise vit dans `@layer utilities`, que tout layer perd par
  définition. C'est le même raisonnement que pour `css-overrides/chat-v3.css`.

## Reste à traiter dans `src/` — 7 classes, 9 fichiers

| Fichier | Classes mortes |
|---|---|
| `app/pages/assistant/assistant.layout.ts` | `text-muted-foreground` |
| `components/assistant/document-upload/assistant-upload.component.ts` | `text-muted-foreground` |
| `components/cards/record/record-card.html` | `bg-muted` `text-card-foreground` |
| `components/cards/slide/slide-card.html` | `bg-muted` `text-card-foreground` `text-primary` |
| `components/search-input.ts` | `text-foreground` |
| `components/widgets/collections/collections.component.ts` | `text-destructive` `text-primary` |
| `components/widgets/recent-searches/recent-searches.component.ts` | `text-destructive` `text-muted-foreground` |
| `components/widgets/saved-searches/saved-searches.component.html` | `text-destructive` `text-muted-foreground` |
| `index.html` | `text-foreground` |

`components/preview/` a été traité entièrement (tokens **et** bascule des composants vers galactik),
ce qui a retiré 4 fichiers et 5 classes de ce tableau. Le menu utilisateur de la sidebar l'a été
ensuite (`sidebar-user-menu`, `-2` fichiers) : `components/user-menu/` a été **supprimé** au passage,
ce composant n'étant plus monté nulle part depuis le passage à la nouvelle application. Puis
`app/pages/agent/agent-page-layout.ts` (`-1` fichier, `-3` classes), en même temps que le thème de
l'agent. Les plus rentables ensuite : `text-muted-foreground` (4 fichiers), `text-destructive` (3),
`text-primary` (2), `text-foreground` (2).

### Le menu utilisateur — ce qui a servi de référence

Le `Menu` galactik style son contenu depuis l'hôte via des classes marqueurs, pas via des inputs.
Un item se compose donc `<icône class="dialog-item-icon">` + `<span class="label">` +
`<élément class="arrow">`, un séparateur s'écrit `<div class="dialog-sep">`, et les surfaces
(`<Menu>`, `<SubMenu>`) n'ont **rien** à recevoir : `dialogVariants` pose déjà fond, rayon, ombre et
padding. Toute classe passée en `class` arrive **après** dans le `cn()` — elle écrase la lib au lieu
de la compléter, ce qui était précisément le défaut du fichier avant migration.

## Le gros morceau : `@sinequa/ui`

**88 des 89** classes de tokens utilisées par `@sinequa/ui` sont mortes (`text-foreground-dark`,
`hover:bg-primary-lighter`, `active:bg-primary-light`, `disabled:text-neutral-muted`,
`focus-visible:ring-ring`, `h-row-md`, `leading-row-xs`…).

Celles-là **ne se corrigent pas depuis les templates** : elles sont produites par les `cva()` de la
lib. Tout composant encore importé de `@sinequa/ui` reste donc sans couleur, sans hover et sans
hauteur de rangée jusqu'à sa migration vers galactik. C'est le mode opératoire suivi jusqu'ici,
par exemple sur `upload.dialog.ts` (boutons passés sur galactik).

Deux limites de la migration composant par composant, avec la version installée
(`@sinequa/galactik` 2.0.0-next.6) :

- **`Card` / `CardHeader` / `CardContent` n'existent pas** en galactik → écrire le markup en natif
  (`<section>` / `<header>` / `<div>`) + tokens. Les slots ui n'apportaient presque aucune classe :
  `Card` = `p-4 flex flex-col gap-2.5 rounded-lg`, `CardHeader` = `flex gap-1.5`, `CardContent` =
  rien. Exemple fait : `components/assistant-overview.ts`.
- **Les icônes ne sont pas exportées** : les 124 `*.icon.ts` existent dans les sources galactik mais
  sont absentes de son `public-api.ts` → elles restent sur `@sinequa/ui` pour l'instant.

Piège récurrent : les deux `ButtonComponent` (ui et galactik) ont le **même sélecteur `button`**. Un
composant ne peut pas importer les deux — la bascule est donc atomique par fichier, et tous les
`<button>` du template changent d'un coup. Correspondances de variantes : `ghost` → `tertiary`,
`variant="none" icon-button` → `variant="tertiary" [iconOnly]="true"`, `outline` → `secondary`.

## Divers, même origine

- `.scrollbar-stable` est mort (utilitaire maison de `theme.css`) mais encore utilisé dans
  `app/pages/assistant/assistant.layout.ts`. À remplacer par `scrollbar-gutter: stable`.
- Le style global des scrollbars a disparu (`scrollbar-color` sur `:root` + règles
  `::-webkit-scrollbar-thumb`). À rétablir dans `styles.css` avec les tokens si le rendu par défaut
  du navigateur ne convient pas.
- `bg-backdrop` est mort **des deux côtés** : `@sinequa/ui` comme galactik l'utilisent pour le `<div>`
  de backdrop du mode `[dialog]` attribut, qui reste donc transparent. Un `<dialog>` natif ouvert par
  `showModal()` n'est pas concerné : c'est le `::backdrop` du navigateur qui s'affiche. Les *sheets*
  font désormais exception : l'`utilities.css` de `@sinequa/agent`, importé par `styles.css`, pose une
  règle non layered `.sheet-portal sheet-overlay { background-color: rgba(24, 32, 33, 0.3) }` — donc
  la sidebar mobile de Mint, rendue dans un sheet, a enfin un voile.
- `scrollbar-thin` est mort lui aussi (aucun plugin scrollbar n'est déclaré dans `styles.css`).

## Mode sombre

Rétabli, avec le traitement de l'agent pour référence et sans quitter les tokens. Trois pièces :

- **`src/styles/galactik-tokens-dark.css`** — transposé du thème sombre de l'app démo de l'agent. Il
  ne réassigne que des tokens *sémantiques* (`--font-*`, `--bg-*`, `--stroke-*`, `--shadow-*`,
  `--scrim-*`) vers d'autres primitives, jamais les primitives elles-mêmes : tout ce qui consomme
  galactik bascule donc d'un coup, y compris les composants `@sinequa/atomic-angular`. Deux écarts
  assumés vis-à-vis de la référence, documentés en tête du fichier : `--grey-250` n'existe pas ici
  (Mint suit une version plus récente de galactik, la rampe de gris diffère), et les tokens que la
  version claire n'a pas ne sont pas repris.
- **`src/styles.css`** — les variables applicatives sont branchées sur des tokens sémantiques et non
  plus sur des valeurs en dur, ce qui leur fait suivre le fichier ci-dessus sans second bloc. Seule la
  sidebar garde une paire `:root` / `.dark` explicite : elle est déjà sombre en clair, donc elle doit
  s'ajuster et non s'inverser (valeurs transposées des paires `light-dark()` de la démo). Corrigé au
  passage : `--sidebar-active-foreground: var(--white)` visait une variable inexistante.
- **`css-overrides/chat-v3.css`** — l'Assistant est déprécié, donc traité au minimum viable : le bloc
  `:root, :root.dark` qui réaffirmait les valeurs claires dans les deux thèmes est découpé en deux.
  Attention, **chaque** variable est redéclarée côté sombre même quand son mapping ne change pas : la
  lib injecte son propre `.dark` (0,1,0) au runtime après notre feuille, et toute variable omise
  retombe sur son orange `#ffa258`. Seul `:root.dark` (0,2,0) le bat. Le reste s'ajustera au fil des
  tests, via les `--ast-*`.

Ce qui reste : une revue écran par écran. Beaucoup n'ont jamais été regardés en sombre, donc des
contrastes ratés sont à prévoir — les corriger **en changeant de token**, jamais en écrivant une
couleur en dur, sinon on recrée le problème que ce document décrit.

## Comment vérifier qu'une classe est morte

Le plus fiable est de chercher la règle dans le CSS réellement produit, pas dans les sources :

```bash
npx ng build --configuration development --output-path=/tmp/build-check
grep -nE "^\s*\.text-muted-foreground \{" /tmp/build-check/browser/styles.css   # rien = morte
```

Sur le dev server : `curl -sk https://localhost:4200/styles.css | grep …` (HTTPS, certificat
auto-signé, d'où le `-k`).

Depuis le thème de l'agent, « la règle existe » ne suffit plus : une centaine de classes émettent
désormais une règle qui se résout en `unset` hors de `/chat`. Si le grep trouve la règle, lire sa
valeur — un `var(--agt-gate, …)` signifie « vivante seulement sur la page agent », et l'inspecteur du
navigateur affiche alors la déclaration barrée sur les autres pages.
