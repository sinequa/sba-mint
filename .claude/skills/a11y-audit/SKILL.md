---
name: a11y-audit
description: Audite l'accessibilité (WCAG 2.2 AA + ARIA) d'une page de Mint en pilotant un vrai Edge via CDP — scan axe-core, arbre d'accessibilité, parcours clavier, thèmes clair/sombre, reflow 320 px — puis classe chaque correctif entre l'app et les librairies (galactik / atomic-angular). À déclencher quand on demande de « vérifier l'accessibilité / l'a11y / l'ARIA » d'une page, ou de rejouer l'audit après correction.
argument-hint: "[route] (ex. /, /search, /chat/new)"
metadata:
  internal: true
---

# Audit d'accessibilité d'une page Mint

Pilote Edge en CDP sur l'application réelle (authentifiée), et produit la liste priorisée des
points à corriger. **Ne jamais se contenter d'une lecture statique des templates** : l'arbre
d'accessibilité rendu est la seule vérité (un `aria-label` sur un nœud ignoré ne compte pas, une
`<img>` sans `src` n'existe pas pour un lecteur d'écran).

## Paramètre

La route à auditer, la home (route `/`, URL `https://localhost:4200/#/`) par défaut. Si l'utilisateur n'en donne pas, demander.
Dans la grille et les rapports la home s'appelle `/` (page « Accueil » de la grille externe) ; son rapport est dans
`reports/root/` et son onglet du rapport HTML s'intitule « / (accueil) ».

## Contexte fixe

- **URL à auditer** : l'application route **sur le hash** (`withHashLocation()`,
  `src/app/app.config.ts`). Une page s'atteint par `https://localhost:4200/#/search?q=…`, jamais
  par `/search`. Vérifier d'abord que le backend répond (`/api/v1/app` doit renvoyer 200 à travers
  le proxy) : sinon la page reste vide et **axe rapporte une page parfaitement propre**.
- **Serveur de dev** : `npm start` → configuration `development`, **HTTPS** sur
  `https://localhost:4200`, proxy vers `su-sba.demo.sinequa.com` (`proxy.conf.json`). Quand ce
  backend est injoignable, `npm run start:backend -- local` proxifie vers un serveur Sinequa
  local (`backends.json`, `http://localhost`).
- **Authentification** : OAuth `identity-dev` (`src/environments/environment.ts`) — elle est
  **manuelle**, l'utilisateur se connecte dans la fenêtre Edge, le script attend. Contre un
  serveur local, c'est un login par credentials, c'est-à-dire **une route de l'application** et
  non une autre origine.
- **Certificat auto-signé** : Edge est lancé avec `--ignore-certificate-errors` sur un profil
  jetable — un Edge déjà ouvert sur le profil par défaut ignorerait le port de debug.
- **Thème sombre** : classe `dark` sur `<html>`, synchronisée depuis les settings utilisateur
  (`src/app/app.component.ts:78`). Le script émule `prefers-color-scheme` **et** force la classe.
- **Sources des librairies en local** : `C:\dev\atomic-angular/projects/{galactik,atomic-angular}`.

## Procédure

### 1. Démarrer l'application

```bash
npm start          # en arrière-plan ; attendre « Application bundle generation complete »
```

Si un serveur écoute déjà sur 4200, le réutiliser — **après avoir vérifié que c'est Mint** : le `ng serve` de
`atomic-angular` écoute lui aussi sur 4200, et un harnais lancé contre lui attend une authentification qui ne viendra pas.

### 2. Lancer l'audit

```bash
node .claude/skills/a11y-audit/scripts/cdp-a11y.mjs --url https://localhost:4200/#/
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
| **Mint** | `src/app/**`, `src/core/**`, `src/pages/**`, `src/shared/**` | sélecteurs `app-*`, `search-*`, `history-panel` (hôte, mais composant de la bibliothèque), `sheet-previewer` |
| **Librairies** | `C:\dev\atomic-angular/projects/…` | `SearchBar`, `Tabs`, `Sidebar`, `Dialog` → galactik ; `filters-bar`, widgets métier → atomic-angular ; icônes, `TooltipDirective` → galactik |
| **Tiers** | contournement côté Mint uniquement | `@sinequa/assistant` (panneau de chat) |

Vérifier dans quel dépôt vit réellement le composant (`grep` du sélecteur dans
`C:\dev\atomic-angular/projects`) avant d'annoncer un correctif « lib ».

**Cartes au survol et popups sous un champ.** Ces surfaces sont placées par `injectFloatingPanel` (galactik) : une
carte de détail au survol d'une ligne (les filtres d'un filtre rapide), le popup sous la zone de saisie (`<search-box>`).
Quand une page en porte une, vérifier au clavier et à la souris (critère 1.4.13, contenu au survol ou au focus) :

- elle apparaît aussi **au focus** de la ligne, pas seulement au survol de la souris ;
- elle **reste affichée** tant que le pointeur est sur elle (on peut la traverser sans qu'elle se ferme) ;
- elle se **ferme** sans déplacer le pointeur ni le focus (Échap) et ne masque pas ce qu'elle décrit ;
- elle n'est jamais le seul endroit d'une information essentielle ni d'une action (rôle `tooltip` : elle décrit) ;
- l'écart avec son ancre vient de `offset` (ou de l'entrée `popupOffset` du composant), jamais d'une marge posée à la
  main sur le panneau ; un `absolute top-full` ou un `[tooltip]` à contenu riche (puces, liste) est un défaut de
  conception à signaler (dépôt : le composant concerné), pas un détail de style.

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
  Le script ajoute `?noDevNotice=1` à l'URL, que l'app honore (`src/app/app.component.ts`).
- **`app-root` existe avant que la route soit peinte** : chaque état attend le `readySelector`
  déclaré dans `states.mjs`, puis la stabilisation du DOM. Sans cela, seul le premier état est réel.
- **Un toast qui apparaît pendant le scan fausse le contraste.** `sonner-a11y` fait entrer un toast en
  0,4 s (`opacity` 0 → 1) et axe mélange alors les couleurs avec le fond : un titre à plus de 4,5:1 sort à
  1,2:1. Le toast d'expiration de session arrive sur sa propre minuterie, donc dans un état quelconque, et
  l'échec ne se reproduit pas. `runAxe` attend la fin des transitions (`waitForToastsSettled`, via
  `getAnimations()`), enregistre `axe.toasts` (`present`, `settled`, `waitedMs`) et signale un toast encore
  animé après 3 s : écarter alors ses mesures de contraste.
- **Un `click()` scripté atteint ce qu'aucun utilisateur n'atteint.** Un déclencheur `visibility: hidden`
  ouvre quand même son `popovertarget`. Sur `/search`, l'état `tabs` cliquait le bouton « More tabs » de
  `navbar-tabs` (invisible, `aria-disabled` et `tabindex="-1"` tant que tous les onglets tiennent) : il ouvrait un
  `<menu>` vide, que la marche clavier rapportait ensuite comme « focusable sans nom » (16x16). La page n'y
  était pour rien : le bouton n'est pas focalisable, `Tab` ne l'atteint pas et un vrai clic souris n'ouvre rien.
  `clickEach` ignore donc ce qui n'est pas rendu ou est `inert`, et le dit dans le journal. Avant de rapporter
  un arrêt clavier inattendu, rejouer le parcours **sans** clic scripté (vrai clic CDP, `Tab`).
- **Le thème peut être re-basculé par l'app** après la bascule forcée, ce qui produit un état
  hybride (fond clair + tokens sombres) et de **fausses violations de contraste**. Chaque run
  enregistre `themeWitness` / `themeAtScan` / `themeConsistent` : une découverte de contraste sur
  un état où `themeConsistent` est faux doit être écartée, pas rapportée.
- **La classe `dark` posée ne prouve pas que le thème a pris.** Deux passages sur un DOM identique,
  tous deux « verified », ont rapporté 6 violations de contraste puis aucune : la différence était
  une pilule de recherche encore à `rgb(255,255,255)` au-dessus d'un corps déjà à `rgb(26,31,35)`.
  `applyTheme` échantillonne donc les **surfaces** et exige qu'elles cessent de changer entre deux
  lectures *et* qu'aucune grande surface opaque ne contredise la clarté du thème. Devant un écart de
  contraste en sombre, toujours regarder `themeWitness.surfaces` avant de conclure.
- **Un parcours clavier court n'est pas une preuve** : la marche s'arrête au bout de 3 arrêts
  déjà vus, et deux cartes de résultat voisines ont le même chemin CSS. Tout état ouvert par un
  clic démarre en plein milieu de la liste et se termine donc en 6 arrêts. Pour conclure sur ce
  qui est atteignable, refaire une marche depuis le premier élément focalisable du document, avec
  un chemin qui distingue les frères (index parmi `parent.children`).
- **Le focus ne bouge pas si la fenêtre est en arrière-plan** : `Emulation.setFocusEmulationEnabled`
  est activé au démarrage. Un parcours qui ne rapporte que 3 arrêts est le symptôme.
- **`focus-visible` non appliqué ≠ focus invisible** : un élément focalisé par script n'est pas
  `:focus-visible`. Ces cas sortent en `focus-visible-not-applied` (à confirmer), pas en défaut.
- **Edge n'honore plus `--ignore-certificate-errors`** : l'interstitiel « Your connection isn't
  private » s'affiche quand même, `app-root` n'existe jamais et le harnais attend une
  authentification qui ne viendra pas. C'est `Security.setIgnoreCertificateErrors` via CDP qui tient
  (`ignoreCertificateErrors()`), et il faut le rejouer à chaque attachement : le réglage vit sur la
  session, pas sur le profil.
- **Un port CDP et un `--user-data-dir` par script**. Deux audits qui partagent le port pilotent le
  même onglet : les frappes tombent dans la mauvaise page. Et le port seul ne suffit pas — Edge
  confie un second lancement sur le même profil à l'instance déjà ouverte, en abandonnant
  silencieusement le port de débogage.
- **`querySelectorAll` renvoie l'ordre du document, pas l'ordre des sélecteurs.**
  `'sidebar-trigger button, sidebar-trigger'` rend d'abord le `<sidebar-trigger>`, dont le `click()`
  ne fait rien. Viser le `<button>` interne dans une requête distincte.
- **Deux frères ont le même chemin CSS** : comparer les chemins pour prouver qu'une flèche a déplacé
  le focus dans une liste d'onglets conclut toujours « rien n'a bougé ». Comparer les noms
  accessibles.
- **`outline-style: auto` n'a pas de ratio.** C'est le halo du navigateur, bicolore et lisible sur
  tout fond ; sa `outline-color` calculée ne décrit pas ce qui est peint (mesuré 1,58:1 sur un anneau
  en fait quasi noir sur blanc). Le compter comme visible, et signaler à part qu'il remplace
  `--stroke-focus`.
- **Le sélecteur d'un composant n'est pas le nom de sa classe** : `SidebarUserMenuComponent` rend
  `<sidebar-user-menu-content>`. Un état bâti sur le nom de classe ne s'ouvre jamais, en silence.

### Un verdict qui alterne d'un passage à l'autre n'est pas un verdict

Trois critères ont oscillé entre conforme et non conforme sur des DOM identiques. Les trois causes,
et leur remède :

- **Un fond incohérent avec le thème falsifie tout ratio.** La même icône verte donne 6:1 sur blanc et
  2,8:1 sur un panneau sombre. `nonTextContrast` enregistre donc `backdropLuminance`, et 3.3 écarte
  (en le disant) toute mesure dont le fond contredit le thème, au lieu de la rapporter.
- **Une frappe que le harnais ne délivre pas n'est pas un défaut de la page.** Le déplacement aux
  flèches dans une liste d'onglets, vérifié à la main sur les deux pages, échoue dans le harnais tantôt
  sur l'une tantôt sur l'autre. 12.8 le sort donc en réserve « à confirmer », jamais en échec : le fond
  du critère (ordre de tabulation cohérent, un seul arrêt par liste d'onglets) est tranché par le motif
  `tabindex` tournant, qui est stable.
- **Une couverture partielle rend conforme par ignorance.** La marche de focus s'arrêtait à 45 arrêts
  et n'atteignait jamais les cellules de la grille de résultats — là précisément où vit l'anneau à
  1,14:1. Elle va jusqu'à 70. Un critère « conforme » parce que la sonde n'est pas allée voir est le
  pire des résultats : il est faux et il rassure.

### Se tromper de critère est plus grave que se tromper de mesure

- **`lang` décrit la langue du contenu servi, pas la préférence du visiteur.** WCAG 3.1.1 / RGAA 8.4
  demandent que la langue déclarée soit pertinente pour le texte affiché — rien de plus. Une interface
  en anglais qui déclare `lang="en"` est **conforme** : le lecteur d'écran prend une voix anglaise,
  ce qui est le bon comportement. Ne pas dériver la langue d'`Accept-Language` est un choix
  d'internationalisation, pas un défaut d'accessibilité. Le harnais a d'abord testé la préférence du
  navigateur — parce que la bascule de langue n'était pas atteignable — et a rapporté deux NC qui
  n'existaient pas. La sonde `CONTENT_LANGUAGE` confronte donc les intitulés rendus aux paquets
  `assets/i18n/{en,fr,de}.json` et exige que le paquet gagnant soit celui déclaré.
- **La bascule de langue est dans la modale « profil utilisateur »**, combobox `#user-profile-language`,
  et elle s'applique **à la sélection** (`onLanguageChange` → `transloco.setActiveLang`, rien à
  valider). Pas dans le sous-menu du menu utilisateur, qui n'apparaît que si `enabledUserProfile` est
  faux. Une scène qui cherche la langue dans le menu conclut « option désactivée » à tort.
- Leçon générale : quand un état n'est pas atteignable, **ne pas substituer un test voisin au
  critère**. Sortir en `TOCHECK` avec le protocole, ou trouver le vrai chemin.

### Quatre faux positifs qui reviennent à chaque écriture de sonde

- **Les entrées de composant ne sont pas des attributs de présentation.** `<list size="medium">`,
  `<avatarimage width="44">` sont des entrées de composant sur des éléments qui ne sont pas du HTML
  (`instanceof HTMLUnknownElement`). Et la géométrie SVG (`<rect width>`) est la grammaire de SVG.
  Sans ces deux exclusions, RGAA 10.1 rapporte 40 échecs sur un jeu d'icônes.
- **Un `role` explicite remplace la sémantique de l'élément.** `<ul role="listbox">` avec des
  `li[role=presentation]` autour de `li[role=option]` est le motif correct d'un listbox, pas une
  liste malformée : RGAA 9.3 ne s'y applique pas.
- **`sr-only` est tronqué par construction** (10.12). Et, avant la home Lexiq, les listes de widgets étaient des
  `role="listbox"` **permanents** (10.13) : compter les listbox visibles ne redescendait jamais à zéro,
  et « Échap ne ferme pas la liste » devenait faux sur une page où Échap la ferme parfaitement. Les widgets sont
  partis, mais l'`aria-expanded` du combobox reste le signal qui fait foi.
- **Une couleur mesurée doit appartenir au thème du passage.** Le thème est appliqué *après* le
  chargement de la page : la racine et le `body` peuvent déjà lire clair pendant qu'un contrôle
  peint encore sa couleur sombre. Un ratio calculé de part et d'autre de cette frontière est une
  fiction — c'est ainsi qu'une icône à 6:1 est revenue à 1.45:1, avec un fond blanc et le vert du
  thème sombre. Chaque snapshot porte donc `meta.theme` (classe `dark`, fond et luminance du
  `body`) et une règle de couleur écarte un état mesuré dans l'autre thème. Corollaire : quand on
  replie plusieurs états dans une même mesure, **la première lecture gagne** — un `Map` construit
  sur toute la liste garde la *dernière*, et c'est comme cela qu'une lecture périmée a remplacé la
  bonne, prise sur le même contrôle.

## Rejouer la grille d'audit RGAA externe

L'audit RGAA 4 commandé à l'extérieur (Access42) a été rejoué en septembre 2026 : la grille de
référence est `SINEQUA-PLATEFORME__rgaa4-grille-audit-09-2026.xlsx` (onglets `P01 - Accueil`,
`P02 - Rechercher`, `P03 - Agent`), qui **remplace** celle d'août (`sinequa-plateforme__rgaa4-grille-audit.xlsx`,
52 critères sur l'accueil et `/search`). Pour savoir ce que les correctifs ont changé, ne pas relire la
grille à la main : `scripts/rgaa-verify.mjs` la rejoue.

La grille est transcrite en données dans `rgaa-grid.mjs` (le classeur n'est pas dans le dépôt). Trois
pages sont jugées : `/` (53 critères : 38 C, 14 NC, 1 NT), `/search` (53 : 34 C, 18 NC, 1 NT) et
`/chat/new` (52 : 32 C, 18 NC, 2 NT). `P04 - Aide` (site d'aide, hors Mint) est hors périmètre. Le
nombre de lignes diffère par page : ne pas supposer 52.

**Nouveau statut `NT`** (non testé par l'auditeur : 13.1 sur les trois pages, 7.5 sur l'agent) : aucune
demande n'y est attachée, le harnais les mesure pour la première fois et les range sous
« mesuré pour la première fois » (ou `TOCHECK` quand rien n'est mesurable).

Pour mettre à jour la grille à la prochaine passe : relire les colonnes B (critère), C (niveau),
E (statut) et G (modifications à apporter) de chaque onglet, regénérer `CONFORMANT` / `NON_CONFORMANT` /
`NOT_TESTED` et `ASK` (qui est **par page** : `ASK["/search"]["8.7"]`), puis vérifier les totaux ci-dessus
contre l'onglet `Synthese`. Les tableurs se lisent sans dépendance : un `.xlsx` est un zip de XML.

```bash
node .claude/skills/a11y-audit/scripts/rgaa-verify.mjs                      # /, /search et /chat/new, clair + sombre
node .claude/skills/a11y-audit/scripts/rgaa-verify.mjs --routes /search --scenes default,zones
node .claude/skills/a11y-audit/scripts/rgaa-verify.mjs --rejudge .claude/skills/a11y-audit/reports/rgaa/latest.json
```

Quatre modules, séparés exprès :

| Module | Rôle |
|---|---|
| `rgaa-grid.mjs` | la grille en données (critère, niveau, statut d'origine, **correctif demandé par page**) et `OWNERS`, le dépôt où corriger quand la mesure sort de Mint |
| `rgaa-probes.mjs` | les mesures faites dans la page — elles ne jugent rien |
| `rgaa-scenes.mjs` | les états visités (liste de suggestions, menu utilisateur, filtres, zones, langue…) |
| `rgaa-verdicts.mjs` | le jugement, fonctions pures sur les données collectées |

Deux règles qui tiennent tout l'édifice :

- **Le contrat, c'est le `ask` de la grille**, pas notre lecture du critère. RGAA 11.3 dans
  l'abstrait demanderait une relecture humaine de toutes les étiquettes répétées ; ce que
  l'auditeur a demandé, c'est une chose sur un switch — c'est cela qu'on vérifie, en énonçant la
  portée résiduelle.
- **Trois statuts rendus seulement** (l'audit en a un quatrième, `NT`, en entrée) : `C`, `NC`, et `TOCHECK` accompagné du protocole à jouer à la main.
  Un critère sans preuve exploitable sort en `TOCHECK`, jamais en `C` — c'est ce qui distingue une
  mesure d'une déclaration. Les critères hors de portée d'une mesure (expiration de session,
  résumé IA, gestes complexes, appariement CSS fond/couleur) y sortent par construction.

Mesure et jugement étant séparés, `--rejudge` réapplique les verdicts au JSON d'un passage
antérieur : corriger une règle de jugement ne coûte pas un nouveau passage navigateur.

## La home Lexiq : barre latérale, panneau History, champ à onglets, Quick Filters

Quatre surfaces de la home (route `/`) et de `/search`, avec leurs états (`states.mjs`) et leur scène (`rgaa-scenes.mjs`) :

| Surface | États | Scène | Ce que la scène relève |
|---|---|---|---|
| Barre latérale à quatre entrées | `history-shortcut`, `global-nav-shortcut`, `sidebar-collapsed` | `sitemap` (sonde `SIDEBAR_ENTRIES_PROBE`) | New search (Alt+N) et Agents (Alt+A) sont des liens, History (Alt+S) un bouton `aria-expanded`, Workspaces un bouton désactivé « Coming soon » : les boutons ne sont pas des destinations pour 12.3 |
| Panneau History (All / Favorites) | `history-open`, `history-favorites` | `history-panel` | ouverture par Alt+S (clic en repli), `inert` / `aria-hidden` fermé, le contenu est-il poussé (`mainLeft`), groupes par jour, boutons de ligne nommés, Échap depuis l'intérieur et où part le focus |
| Champ `<search-box>`, popup à onglets Suggestions / Saved | `search-focus`, `autocomplete-open`, `search-tabs-suggestions`, `search-tabs-saved` | `search-box-tabs` (et `autocomplete`, 10.13) | Maj+Tab vers l'onglet, flèches, Tab vers la liste, Échap et retour du focus ; l'onglet Saved est celui qui porte une étoile |
| Pastille Quick Filters (popover natif) | `quick-filters-open`, `quick-filters-tab-away` | `quick-filters` | focus à l'ouverture, Échap, fermeture en quittant le focus ; carte au survol d'une ligne (1.4.13) **s'il existe au moins un filtre rapide** dans les réglages du compte |

Deux pièges propres à cette page : la pastille Quick Filters est le **premier** bouton de `filters-bar` (un sélecteur
`filters-bar button` ouvre donc elle, pas une facette : viser `filters-bar filterbutton button`), et sur `/search` elle
n'existe qu'au-dessus de 1024 px. Rien ne crée de filtre rapide dans la version de la bibliothèque de Mint : sans
données dans les réglages, la partie « carte » de la scène sort `reached:false` avec sa raison.

**Ces sélecteurs ont été écrits d'après les sources (Mint et `@sinequa/atomic-angular` 2.9.1-dev.1), pas d'après un
passage** : le premier passage réel doit relire le DOM de chaque état avant de s'y fier. Les verdicts RGAA ne
consomment pas encore ces trois scènes (`search-box-tabs`, `history-panel`, `quick-filters`) : elles livrent des
mesures à lire, pas des statuts.

## Ce que le harnais ne couvre pas

- **`/chat/new` exige un backend qui sert l'agent** : le témoin `agentChat` est attendu
  (`EXPECTED_WITNESSES`), et une route sans lui sort en `TOCHECK`, jamais en `C`. Contre un backend
  local, ne rejouer que `--routes /,/search`.
- **Les facettes sont ouvertes une à une** (scène `filters`, sonde `facetPanels`) : chacune est mesurée
  puis refermée par son propre bouton — Échap laissait le panneau précédent ouvert et décrivait la mauvaise
  facette. 11.5 juge le conteneur de chaque facette (rôle, nom, cases exposées ou décoratives, « tout
  sélectionner »), pas seulement les `input` atteignables : un `listbox`/`tree` nommé est le regroupement
  qu'ARIA prévoit, le `fieldset` que demande l'audit n'y serait pas valide. Le panneau de recherche
  avancée n'est ouvert par aucune scène : ses champs restent à relire.
- **8.7 est mesuré sur le panneau de recherche avancée** (scène `advanced-search`, sonde `ADVANCED_PANEL`) :
  la scène tape deux lettres pour ouvrir la liste de suggestions (un clic ou un focus par script ne
  l'ouvre pas), active le bouton « Recherche avancée » et relève chaque texte du panneau contre les
  paquets de traduction racine et scopés (`drawers`, `filters`, `search-box`, `labels`). Un texte d'un
  autre paquet de langue sans `lang` est NC ; un texte sous un `lang` étranger est déclaré, donc conforme ;
  un texte qu'aucun paquet ne déclare (nom de colonne, valeur indexée) est dit en réserve, jamais imputé.
  La même scène alimente 11.1 (champs nommés) et 9.1 (aucun `<h1>` dans le panneau). Si le bouton est
  absent (`general.features.advancedSearch`), la scène sort `reached:false` avec sa raison et 8.7 retombe
  en `TOCHECK`. Le résumé IA et les libellés de l'agent restent hors mesure.
- **12.3 (plan de site)** se mesure par la scène `sitemap` : la barre latérale est relevée (entrées,
  libellés visibles), puis `#/sitemap` ; le verdict compare les libellés, l'ordre, le rattachement des
  rattachement des sous-entrées sous « Rechercher » (les pages /widgets n'existent plus), l'absence de titre de groupe et l'annonce des liens en nouvelle fenêtre
  (texte + icône). C si tout concorde ; la pertinence d'ensemble reste en réserve (jugement de
  l'auditeur). Une route sans la scène retombe en `TOCHECK`. **13.1** (expiration de session) reste
  `TOCHECK` par construction.
- **10.4 compte les contrôles perdus à 200 %** en comparant les libellés visibles à 1280 px et à 640 px :
  un contrôle replié dans un menu sous un autre nom y paraît perdu (réserve portée dans le rapport).
- **5.3 lit un `role="grid"` sans en-tête comme un tableau de mise en page**, c'est la lecture de
  l'auditeur. Mint n'en porte plus : résultats = `role="feed"` d'`<article>` (galactik `RowFeed`),
  facettes = `<details>/<summary>` natifs dans un `role="group"`.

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
