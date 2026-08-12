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

## Reste à traiter dans `src/` — 17 classes, 16 fichiers

| Fichier | Classes mortes |
|---|---|
| `app2/pages/agent/agent-page-layout.ts` | `bg-tool-card-widget` `border-tool-card-border` `text-foreground` |
| `app2/pages/assistant/assistant.layout.ts` | `text-muted-foreground` |
| `components/assistant/document-upload/assistant-upload.component.ts` | `text-muted-foreground` |
| `components/cards/record/record-card.html` | `bg-muted` `text-card-foreground` |
| `components/cards/slide/slide-card.html` | `bg-muted` `text-card-foreground` `text-primary` |
| `components/preview/agent/agent-preview.ts` | `from-ai-from` `via-ai-via` `to-ai-to` |
| `components/preview/preview-content/preview-content.ts` | `text-primary` `text-secondary` |
| `components/preview/preview.html` | `bg-menu` `border-menu-border` `from-ai-from` `via-ai-via` `to-ai-to` |
| `components/preview/sheet-previewer.ts` | `text-primary` |
| `components/search-input.ts` | `text-foreground` |
| `components/sidebar-groups/sidebar-user-menu.html` | `bg-menu-bg` `border-menu-border` |
| `components/user-menu/user-menu.html` | `bg-accent` `text-accent-foreground` |
| `components/widgets/collections/collections.component.ts` | `text-destructive` `text-primary` |
| `components/widgets/recent-searches/recent-searches.component.ts` | `text-destructive` `text-muted-foreground` |
| `components/widgets/saved-searches/saved-searches.component.html` | `text-destructive` `text-muted-foreground` |
| `index.html` | `text-foreground` |

Les plus rentables d'abord : `text-primary` (4 fichiers), `text-muted-foreground` (4),
`text-foreground` (3), `text-destructive` (3).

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
  `app2/pages/assistant/assistant.layout.ts`. À remplacer par `scrollbar-gutter: stable`.
- Le style global des scrollbars a disparu (`scrollbar-color` sur `:root` + règles
  `::-webkit-scrollbar-thumb`). À rétablir dans `styles.css` avec les tokens si le rendu par défaut
  du navigateur ne convient pas.
- Coquille dans `components/preview/preview-tabs/preview-tabs.ts:47` :
  `class="w-fullhidden @min-lg:flex"` — deux classes collées, aucune ne s'applique. La `TabList`
  n'est donc ni pleine largeur ni masquée sous `lg`.
- Le thème sombre est incomplet depuis la suppression de `src/themes/chapsvision.css` :
  `galactik-tokens.css` n'a **aucun** bloc `.dark`, et `styles.css` non plus (`--background:
  #ffffff` en dur). Les overrides de l'assistant réaffirment donc les mêmes valeurs en clair et en
  sombre (cf. `:root, :root.dark` dans `css-overrides/chat-v3.css`). Une revue complète du dark mode
  est un chantier à part.

## Comment vérifier qu'une classe est morte

Le plus fiable est de chercher la règle dans le CSS réellement produit, pas dans les sources :

```bash
npx ng build --configuration development --output-path=/tmp/build-check
grep -nE "^\s*\.text-muted-foreground \{" /tmp/build-check/browser/styles.css   # rien = morte
```

Sur le dev server : `curl -sk https://localhost:4200/styles.css | grep …` (HTTPS, certificat
auto-signé, d'où le `-k`).
