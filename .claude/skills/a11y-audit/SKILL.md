---
name: a11y-audit
description: Audite l'accessibilité (WCAG 2.2 AA + ARIA) d'une page de Mint en pilotant un vrai Edge via CDP — scan axe-core, arbre d'accessibilité, parcours clavier, thèmes clair/sombre, reflow 320 px — puis classe chaque correctif entre l'app et les librairies (galactik / atomic-ui / atomic-angular). À déclencher quand on demande de « vérifier l'accessibilité / l'a11y / l'ARIA » d'une page, ou de rejouer l'audit après correction.
argument-hint: "[route] (ex. /home, /search, /chat/new)"
---

# Audit d'accessibilité d'une page Mint

Pilote Edge en CDP sur l'application réelle (authentifiée), et produit la liste priorisée des
points à corriger. **Ne jamais se contenter d'une lecture statique des templates** : l'arbre
d'accessibilité rendu est la seule vérité (un `aria-label` sur un nœud ignoré ne compte pas, une
`<img>` sans `src` n'existe pas pour un lecteur d'écran).

## Paramètre

La route à auditer, `/home` par défaut. Si l'utilisateur n'en donne pas, demander.

## Contexte fixe

- **URL à auditer** : l'application route **sur le hash** (`withHashLocation()`,
  `src/app2/app.config.ts`). Une page s'atteint par `https://localhost:4200/#/search?q=…`, jamais
  par `/search`. Vérifier d'abord que le backend répond (`/api/v1/app` doit renvoyer 200 à travers
  le proxy) : sinon la page reste vide et **axe rapporte une page parfaitement propre**.
- **Serveur de dev** : `npm start` → configuration `development`, **HTTPS** sur
  `https://localhost:4200`, proxy vers `su-sba.demo.sinequa.com` (`proxy.conf.json`). Quand ce
  backend est injoignable, `npm run start:local` proxifie vers un serveur Sinequa local
  (`proxy.conf.local.json`, `http://localhost`).
- **Authentification** : OAuth `identity-dev` (`src/environments/environment.ts`) — elle est
  **manuelle**, l'utilisateur se connecte dans la fenêtre Edge, le script attend. Contre un
  serveur local, c'est un login par credentials, c'est-à-dire **une route de l'application** et
  non une autre origine.
- **Certificat auto-signé** : Edge est lancé avec `--ignore-certificate-errors` sur un profil
  jetable — un Edge déjà ouvert sur le profil par défaut ignorerait le port de debug.
- **Thème sombre** : classe `dark` sur `<html>`, synchronisée depuis les settings utilisateur
  (`src/app2/app.component.ts:78`). Le script émule `prefers-color-scheme` **et** force la classe.
- **Sources des librairies en local** : `C:\dev\atomic-angular/projects/{galactik,atomic-ui,atomic-angular}`.

## Procédure

### 1. Démarrer l'application

```bash
npm start          # en arrière-plan ; attendre « Application bundle generation complete »
```

Si un serveur écoute déjà sur 4200, le réutiliser.

### 2. Lancer l'audit

```bash
node .claude/skills/a11y-audit/scripts/cdp-a11y.mjs --url https://localhost:4200/home
```

Le script se charge de tout : il démarre Edge avec le port CDP si besoin, installe `axe-core`
dans `vendor/` au premier lancement (hors dépôt), attend l'authentification, puis rejoue chaque
état déclaré dans `scripts/states.mjs`, en clair **et** en sombre.

Options utiles : `--themes light`, `--states default,tabs`, `--port 9223`,
`--auth-timeout 600000`, `--no-launch` (si Edge est déjà ouvert soi-même).

**Prévenir l'utilisateur** dès le lancement qu'une fenêtre Edge va s'ouvrir et qu'il doit s'y
authentifier ; le script affiche « ⏳ Authentification requise » tant qu'il attend.

### 3. Ajouter une page au harnais

Éditer `scripts/states.mjs` : une entrée `"/ma-route": { "mon-état": [click(...), waitFor(...)] }`.
Une route sans entrée est auditée dans son seul état initial — le harnais fonctionne toujours.

### 4. Trier les résultats

Chaque violation doit être reliée à **son** composant, puis rangée dans un des trois seaux :

| Seau | Où corriger | Indices |
|---|---|---|
| **Mint** | `src/components/**`, `src/app2/**` | sélecteurs `app-*`, `widgets-*`, `search-*`, `sheet-previewer` |
| **Librairies** | `C:\dev\atomic-angular/projects/…` | `SearchBar`, `Tabs`, `Sidebar`, `Dialog` → galactik ; `filters-bar`, widgets métier → atomic-angular ; icônes, `TooltipDirective` → atomic-ui |
| **Tiers** | contournement côté Mint uniquement | `ngx-sonner` (toaster) |

Vérifier dans quel dépôt vit réellement le composant (`grep` du sélecteur dans
`C:\dev\atomic-angular/projects`) avant d'annoncer un correctif « lib ».

Les `incomplete` d'axe ne sont **pas** des violations : ce sont des cas que l'outil n'a pas pu
trancher (contraste sur un dégradé, texte sur image…). Les vérifier à la main avant de les citer.

### 5. Restituer

Un rapport classé par sévérité (`critical` → `minor`) avec, pour chaque point : le critère WCAG,
l'élément fautif, le fichier à modifier, le correctif proposé. Terminer par une synthèse par
dépôt. Les JSON bruts restent dans `reports/` (git-ignoré), `reports/<route>/latest.json` étant
toujours le dernier passage.

## Pièges déjà rencontrés (ne pas les redécouvrir)

- **La modale « application under development »** couvre la page et piège le focus 10 s à chaque
  chargement : tout état scanné pendant ce délai paraît vide et **axe rapporte une page propre**.
  Le script ajoute `?noDevNotice=1` à l'URL, que l'app honore (`src/app2/app.component.ts`).
- **`app-root` existe avant que la route soit peinte** : chaque état attend le `readySelector`
  déclaré dans `states.mjs`, puis la stabilisation du DOM. Sans cela, seul le premier état est réel.
- **Le thème peut être re-basculé par l'app** après la bascule forcée, ce qui produit un état
  hybride (fond clair + tokens sombres) et de **fausses violations de contraste**. Chaque run
  enregistre `themeWitness` / `themeAtScan` / `themeConsistent` : une découverte de contraste sur
  un état où `themeConsistent` est faux doit être écartée, pas rapportée.
- **Un parcours clavier court n'est pas une preuve** : la marche s'arrête au bout de 3 arrêts
  déjà vus, et deux cartes de résultat voisines ont le même chemin CSS. Tout état ouvert par un
  clic démarre en plein milieu de la liste et se termine donc en 6 arrêts. Pour conclure sur ce
  qui est atteignable, refaire une marche depuis le premier élément focalisable du document, avec
  un chemin qui distingue les frères (index parmi `parent.children`).
- **Le focus ne bouge pas si la fenêtre est en arrière-plan** : `Emulation.setFocusEmulationEnabled`
  est activé au démarrage. Un parcours qui ne rapporte que 3 arrêts est le symptôme.
- **`focus-visible` non appliqué ≠ focus invisible** : un élément focalisé par script n'est pas
  `:focus-visible`. Ces cas sortent en `focus-visible-not-applied` (à confirmer), pas en défaut.

## Ce que le harnais ne couvre pas

- Les patterns ARIA composites (combobox, onglets) doivent être confirmés au lecteur d'écran
  (Narrateur/NVDA) : axe valide la structure, pas l'annonce vocale. Le signaler dans le rapport
  plutôt que de conclure « conforme ».
- `forced-colors: active` et `prefers-reduced-motion: reduce` ne font pas partie de la boucle :
  les auditer par un passage ciblé avec `Emulation.setEmulatedMedia`.
- La détection Échap n'est pas concluante en l'état (elle compte des `[data-state]` qui ne
  reflètent pas l'ouverture réelle) : vérifier la fermeture au clavier à la main.

## Corrections dans les librairies

Workflow habituel : branche kebab-case, MR GitLab (un seul reviewer, `ljuillet`), titre
`TICKET #done ...`. Pour valider avant publication : la lib tourne en `--watch` vers son `dist`,
que Mint consomme via `npm i` de ce `dist`.
