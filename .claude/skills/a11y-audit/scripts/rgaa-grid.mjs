/**
 * The external RGAA 4 audit grid, as data.
 *
 * Transcribed from `sinequa-plateforme__rgaa4-grille-audit.xlsx` (tabs `P01 - Home` and
 * `P02 - Search`, columns B/C/E/G), so a re-verification run does not depend on the spreadsheet
 * being present — and so the reference itself stays diffable.
 *
 * Only the rows the audit actually judged are listed: the 54 `NA` rows per page are out of scope,
 * as is the `P03 - Agent` tab (not reachable against a local backend).
 *
 * `ask` is the correction the auditor asked for, condensed. It is what a re-verification has to
 * prove, criterion by criterion — not our own idea of what the criterion means.
 */

/** RGAA thematic families, keyed by the criterion's leading number. */
export const TOPICS = {
  1: "Images",
  2: "Cadres",
  3: "Couleurs",
  4: "Multimédia",
  5: "Tableaux",
  6: "Liens",
  7: "Scripts",
  8: "Éléments obligatoires",
  9: "Structuration de l'information",
  10: "Présentation de l'information",
  11: "Formulaires",
  12: "Navigation",
  13: "Consultation"
};

export const topicOf = criterion => TOPICS[Number(criterion.split(".")[0])] ?? "?";

/**
 * Where the auditor's ask stands now, when what the measurement finds is no longer what was asked
 * about.
 *
 * Kept separate from `ASK`, which stays verbatim: the auditor's sentence is the reference this whole
 * re-verification is judged against, and rewriting it would erase what was actually reported. But a
 * reader who sees "add aria-hidden to the sidebar toggle icon" next to a non-conformity measured on a
 * third-party chat panel is entitled to think nothing was done. This is the sentence that reconciles
 * the two.
 */
export const ASK_SINCE = {
  "1.2":
    "Cette demande est traitée : l'icône d'ouverture/fermeture du panneau latéral porte aria-hidden et ne figure plus parmi les éléments exposés. Ce que la mesure relève aujourd'hui est ailleurs, et dans des gabarits de librairie : l'icône d'avertissement d'un message de chat de @sinequa/assistant, plus l'icône et la croix de fermeture des toasts de ngx-sonner. Ces éléments ne sont rendus que par un backend qui sert l'assistant, ce qui explique qu'ils n'apparaissent pas sur tous les passages."
};

/**
 * What the auditor asked for, per criterion. Shared between the two pages when the finding was
 * the same on both — which it was for most of them, the layout being common.
 */
const ASK = {
  "1.1": "Le logo de la sidebar est une image informative posée en CSS : la mettre dans le HTML, dans une <img> avec alt=\"logo Sinequa by ChapsVision\".",
  "1.2": "L'icône d'ouverture/fermeture de la sidebar n'est pas ignorée par les technologies d'assistance : lui ajouter aria-hidden=\"true\".",
  "1.3": "Le logo au-dessus du champ de recherche a une alternative « logo », non pertinente : mettre « Logo Sinequa by ChapsVision ».",
  "3.2": "Contrastes de texte insuffisants : label « navigation » de la sidebar, intitulé du bouton IA (sur chaque nuance du dégradé), labels en gris moyen/clair, cartes non sélectionnées. Viser 4.5:1.",
  "3.3": "Contrastes de composants insuffisants : bordures des input/select/search, case à cocher des listes de filtres. Viser 3:1.",
  "6.1": "Liens non explicites : mettre 6.2 en conformité, poser un href sur les liens des cartes, et signaler dans le code l'ouverture d'une nouvelle fenêtre.",
  "6.2": "Les items de menu sont des liens sans la sémantique correspondante : mettre chaque item de navigation dans une <a>.",
  "7.1": "Le bouton d'ouverture/fermeture du panneau latéral n'a ni nom accessible cohérent ni restitution d'état. Idem « More tabs » non traduit et onglets nommés « Web85596 » / « Tout5763 » (chiffres collés, sans contexte). Vérifier nom + rôle + état.",
  "7.3": "Le changement de thème et la réinitialisation des paramètres ne sont pas accessibles au clavier.",
  "7.4": "Les changements de contexte ne sont pas restitués : validation d'une recherche (passage sur la page de recherche), sélection d'un onglet (« Tout », « Web »…) qui remplace les résultats.",
  "7.5": "Les menus actifs et onglets actifs ne sont pas restitués aux technologies d'assistance (statut actif/sélectionné).",
  "8.4": "Le code de langue reste « en » quand l'interface passe en français, et même quand le navigateur est en français.",
  "8.6": "Le titre de page reste en anglais quand on change la langue.",
  "8.7": "Le résumé du document produit par l'IA est en anglais sans changement de langue signalé dans le code.",
  "8.9": "Des balises <p> sont utilisées à des fins de présentation dans les cartes de résultats.",
  "9.1": "Absence de titre : avoir au minimum un <h1> reprenant le nom du menu actif (il peut être masqué en CSS).",
  "9.2": "Structure HTML fautive : mettre le panneau latéral dans un <nav>, retirer le <header> non pertinent, mettre le contenu principal dans un <main>.",
  "9.3": "La liste des résultats est un <ul role=\"list\"> sans <li> : mettre chaque carte dans un <li>.",
  "10.1": "Présence d'attributs de présentation (align, size, height, width…) : tout gérer en CSS.",
  "10.7": "Le focus n'est pas toujours visible, et son contraste n'est pas toujours suffisant : focus toujours visible et 3:1 avec l'arrière-plan.",
  "10.12": "Beaucoup de mots sont césurés quand on augmente les espacements (menu, onglets…) : pas de perte d'information textuelle.",
  "10.13": "La liste de suggestions se superpose au contenu et ne peut être masquée sans déplacer le focus ni le pointeur : la fermer sur Échap et à la perte du focus.",
  "11.1": "Étiquettes manquantes ou non reliées : étiquettes en <p> (modale « Gérer le profil », recherche avancée), sélecteur de langue, cases à cocher des filtres sans étiquette, champ de recherche sans étiquette, label du switch « debug » non relié.",
  "11.3": "Étiquettes non pertinentes / switch « debug » mal positionné : mettre le switch à gauche de son étiquette.",
  "11.4": "Le label du switch « debug » n'est pas correctement relié au switch (et sur /home : le switch est mal positionné).",
  "11.5": "Les listes de cases à cocher et de boutons radio des filtres ne sont pas regroupées : ajouter role=\"group\".",
  "11.9": "Intitulés de boutons non pertinents : « modifier le choix » identique avant et après modification dans la modale « Profil utilisateur » ; bouton manquant dans les champs de recherche des filtres.",
  "11.10": "Les champs les plus techniques de la recherche avancée manquent d'aide à la saisie sous l'étiquette.",
  "12.1": "Un seul système de navigation (le menu) : ajouter un plan de site, toujours au même endroit.",
  "12.6": "Impossible d'atteindre ou d'éviter les zones de regroupement : sémantique HTML correcte (nav, main…) et raccourcis clavier pour les atteindre.",
  "12.7": "Absence de lien d'accès rapide au contenu : permettre d'atteindre directement le <main> au clavier.",
  "12.8": "Ordre de tabulation incomplet : éléments de navigation ignorés (profil, paramètres), onglets non actifs ignorés ; et à l'ouverture d'un panneau, le focus doit y aller directement au lieu de parcourir le layout en arrière-plan.",
  "13.1": "La session se déconnecte sans prévenir (hors SSO) : une modale une minute avant l'échéance, avec la possibilité de rester connecté."
};

/**
 * Where a criterion has to be fixed, when the measurement points outside Mint.
 *
 * A judgement, not a measurement — hence its place here next to the auditor's asks rather than in the
 * probes. Established on 2026-08-17 by locating the failing component's selector in
 * `C:\dev\atomic-angular/projects`; re-check before acting, a component can move between releases.
 * Anything absent from this map is Mint's own code.
 */
export const OWNERS = {
  "7.1": {
    repo: "atomic-angular",
    file: "projects/atomic-angular/features/filters/aggregation/tree/aggregation-tree.html",
    note: "le fautif d'origine — le bouton de pliage du panneau latéral d'@sinequa/ui — est corrigé (sr-only + aria-expanded, sidebar-trigger.component.ts). Ce qui restait ensuite était le chevron de dépliage de l'arbre de facettes, un <button> déjà retiré de l'arbre d'accessibilité et de la tabulation, devenu un <span> : le clavier déplie aux flèches, ce bouton n'existait que pour la souris"
  },
  "11.5": {
    repo: "atomic-angular",
    file: "projects/atomic-angular/features/filters/aggregation/date/aggregation-date.ts",
    note: "la liste de boutons radio est rendue par l'agrégation de dates de la librairie. Les « ensembles non regroupés » relevés ensuite sur les facettes n'en étaient pas : ce sont des cases décoratives dans un `<span inert aria-hidden>`, dont l'état est porté par l'`aria-selected` de la ligne, et leur conteneur est un role=listbox/tree nommé — le regroupement que l'ARIA prévoit pour un widget à sélection multiple"
  },
  // La décision est de ne rien changer, et le rapport doit le dire au lieu d'afficher un correctif
  // qui n'arrivera pas.
  "10.12": {
    repo: "galactik",
    file: "projects/galactik/ui/list/list.cva.ts",
    note: "sur /home, les deux témoins sont des libellés de lignes de widgets, tronqués par la règle de liste de la librairie (`overflow-hidden text-ellipsis whitespace-nowrap`), partagée par toutes les listes de toutes les applications. Décision produite : on garde la ligne unique. Les mettre sur deux lignes agrandirait chaque ligne de chaque liste, et le témoin le plus long — déjà écourté de 1158 px sans aucune redéfinition — en occuperait cinq. Le critère reste donc non conforme, sciemment"
  },
  // Les trois suivants ne se voient qu'avec le backend de l'audit : le backend local ne sert pas
  // l'assistant, et ses composants n'étaient donc pas rendus. Aucun n'est corrigeable depuis Mint —
  // ce sont des gabarits, pas des styles, et l'habillage est déjà à nous
  // (src/css-overrides/bootstrap-to-tailwind.css).
  "11.1": {
    repo: "assistant",
    file: "sba/assistant/projects/assistant/chat/chat.component.html",
    note: "le champ de saisie du chat n'a qu'un placeholder, sans étiquette ni aria-label : rien dans une feuille de style ne pose un nom accessible. Les deux autres fautifs, eux, sont corrigés : le champ de recherche d'une facette dit désormais quelle facette il filtre, et la case « tout sélectionner » de son en-tête porte un nom (galactik SearchInput/Checkbox, entrée aria-label, alimentée par aggregation-panel)"
  },
  "1.2": {
    repo: "assistant + ngx-sonner",
    file: "sba/assistant/projects/assistant/chat/chat.component.html (svg.search-warning), node_modules/ngx-sonner (ngx-sonner-icon, bouton de fermeture)",
    note: "trois svg décoratifs exposés, tous dans des gabarits de librairie, aucun atteignable depuis une feuille de style. Le premier est celui de @sinequa/assistant : l'icône d'avertissement de sq-chat-message (svg.search-warning), sans aria-hidden — c'est la cause principale, et elle n'apparaît que sur un backend qui sert l'assistant. Les deux autres viennent de ngx-sonner, qui n'émet aucun aria-hidden nulle part : l'icône du toast et la croix de son bouton de fermeture. Cette dernière est arrivée avec le correctif du 13.11 (closeButton) — le balayage a désormais son équivalent au clic, au prix d'un svg de plus dans un contrôle déjà nommé : échange assumé, le défaut échangé étant le moins grave"
  },
  "8.2": {
    repo: "ngx-sonner + assistant",
    file: "node_modules/ngx-sonner, sba/assistant/projects/assistant/chat/chat-message.component (details[role=\"button\"])",
    note: "deux fautifs, aucun dans Mint. ngx-sonner : le <ol> des toasts contient des <ngx-sonner-toast> et non des <li> — seul un role=\"list\"/\"listitem\" posé en amont le corrigerait. @sinequa/assistant : les panneaux repliables « progression » et « références » d'un message de chat sont des <details role=\"button\"> contenant des éléments focalisables, ce que axe relève en nested-interactive. Ce second fautif n'apparaît que sur un backend qui sert l'assistant, ce qui explique qu'il surgisse d'un passage à l'autre sans qu'une ligne de code ait bougé"
  }
};

/**
 * Third-party panels each route is expected to render, named by the witness the snapshot reports
 * (`snapshot.witnesses`).
 *
 * This exists because of a real and embarrassing failure: twenty-two consecutive runs declared 1.2,
 * 8.2 and 11.1 CONFORMANT on `/search`, and every one of those verdicts was hollow. The local
 * backend does not serve `@sinequa/assistant`, so the chat panel — where all the offenders live — was
 * not in the DOM at all. The moment the audit's own backend put it back, all three turned NC in a
 * single pass, with no code change in between.
 *
 * A verdict that reads a route listed here and finds the witness absent must say « not measured »,
 * never « conformant ». Declared per route rather than inferred: `/home` legitimately renders no chat
 * panel, and a criterion has no business asking for one there.
 */
export const EXPECTED_WITNESSES = {
  "/search": ["assistantChat"]
};

/** Criteria the audit judged conformant, per page. A re-verification must prove they still are. */
const CONFORMANT = {
  "/home": [
    ["3.1", "A"], ["8.1", "A"], ["8.2", "A"], ["8.3", "A"], ["8.5", "A"], ["8.9", "A"], ["9.3", "A"],
    ["10.2", "A"], ["10.3", "A"], ["10.4", "AA"], ["10.5", "AA"], ["10.8", "A"], ["10.9", "A"],
    ["10.10", "A"], ["10.11", "AA"], ["11.2", "A"], ["11.3", "AA"], ["12.2", "AA"], ["12.9", "A"],
    ["12.11", "A"], ["13.2", "A"], ["13.9", "AA"], ["13.11", "A"]
  ],
  "/search": [
    ["3.1", "A"], ["8.1", "A"], ["8.2", "A"], ["8.3", "A"], ["8.5", "A"],
    ["10.2", "A"], ["10.3", "A"], ["10.4", "AA"], ["10.5", "AA"], ["10.8", "A"], ["10.9", "A"],
    ["10.10", "A"], ["10.11", "AA"], ["11.2", "A"], ["12.2", "AA"], ["12.9", "A"],
    ["12.11", "A"], ["13.2", "A"], ["13.9", "AA"], ["13.11", "A"]
  ]
};

/** Criteria the audit judged non-conformant, per page. */
const NON_CONFORMANT = {
  "/home": [
    ["1.1", "A"], ["1.2", "A"], ["1.3", "A"], ["3.2", "AA"], ["3.3", "AA"], ["6.1", "A"], ["6.2", "A"],
    ["7.1", "A"], ["7.3", "A"], ["7.4", "A"], ["7.5", "AA"], ["8.4", "A"], ["8.6", "A"], ["9.1", "A"],
    ["9.2", "A"], ["10.1", "A"], ["10.7", "A"], ["10.12", "AA"], ["10.13", "AA"], ["11.1", "A"],
    ["11.4", "A"], ["11.5", "A"], ["11.9", "A"], ["11.10", "A"], ["12.1", "AA"], ["12.6", "A"],
    ["12.7", "A"], ["12.8", "A"], ["13.1", "A"]
  ],
  "/search": [
    ["1.1", "A"], ["1.2", "A"], ["3.2", "AA"], ["3.3", "AA"], ["6.1", "A"], ["6.2", "A"], ["7.1", "A"],
    ["7.3", "A"], ["7.4", "A"], ["7.5", "AA"], ["8.4", "A"], ["8.6", "A"], ["8.7", "AA"], ["8.9", "A"],
    ["9.1", "A"], ["9.2", "A"], ["9.3", "A"], ["10.1", "A"], ["10.7", "A"], ["10.12", "AA"],
    ["10.13", "AA"], ["11.1", "A"], ["11.3", "AA"], ["11.4", "A"], ["11.5", "A"], ["11.9", "A"],
    ["11.10", "A"], ["12.1", "AA"], ["12.6", "A"], ["12.7", "A"], ["12.8", "A"], ["13.1", "A"]
  ]
};

/** Wording of each criterion, for the report. Only those in scope. */
export const WORDING = {
  "1.1": "Chaque image porteuse d'information a-t-elle une alternative textuelle ?",
  "1.2": "Chaque image de décoration est-elle correctement ignorée par les technologies d'assistance ?",
  "1.3": "Pour chaque image porteuse d'information ayant une alternative textuelle, cette alternative est-elle pertinente ?",
  "3.1": "Dans chaque page web, l'information ne doit pas être donnée uniquement par la couleur. Cette règle est-elle respectée ?",
  "3.2": "Dans chaque page web, le contraste entre la couleur du texte et celle de son arrière-plan est-il suffisamment élevé ?",
  "3.3": "Dans chaque page web, les couleurs utilisées dans les composants d'interface ou les éléments graphiques porteurs d'informations sont-elles suffisamment contrastées ?",
  "6.1": "Chaque lien est-il explicite (hors cas particuliers) ?",
  "6.2": "Dans chaque page web, chaque lien a-t-il un intitulé ?",
  "7.1": "Chaque script est-il, si nécessaire, compatible avec les technologies d'assistance ?",
  "7.3": "Chaque script est-il contrôlable par le clavier et par tout dispositif de pointage ?",
  "7.4": "Pour chaque script qui initie un changement de contexte, l'utilisateur est-il averti ou en a-t-il le contrôle ?",
  "7.5": "Dans chaque page web, les messages de statut sont-ils correctement restitués par les technologies d'assistance ?",
  "8.1": "Chaque page web est-elle définie par un type de document ?",
  "8.2": "Pour chaque page web, le code source généré est-il valide selon le type de document spécifié ?",
  "8.3": "Dans chaque page web, la langue par défaut est-elle présente ?",
  "8.4": "Pour chaque page web ayant une langue par défaut, le code de langue est-il pertinent ?",
  "8.5": "Chaque page web a-t-elle un titre de page ?",
  "8.6": "Pour chaque page web ayant un titre de page, ce titre est-il pertinent ?",
  "8.7": "Dans chaque page web, chaque changement de langue est-il indiqué dans le code source ?",
  "8.9": "Dans chaque page web, les balises ne doivent pas être utilisées uniquement à des fins de présentation. Cette règle est-elle respectée ?",
  "9.1": "Dans chaque page web, l'information est-elle structurée par l'utilisation appropriée de titres ?",
  "9.2": "Dans chaque page web, la structure du document est-elle cohérente ?",
  "9.3": "Dans chaque page web, chaque liste est-elle correctement structurée ?",
  "10.1": "Dans le site web, des feuilles de styles sont-elles utilisées pour contrôler la présentation de l'information ?",
  "10.2": "Dans chaque page web, le contenu visible porteur d'information reste-t-il présent lorsque les feuilles de styles sont désactivées ?",
  "10.3": "Dans chaque page web, l'information reste-t-elle compréhensible lorsque les feuilles de styles sont désactivées ?",
  "10.4": "Dans chaque page web, le texte reste-t-il lisible lorsque la taille des caractères est augmentée jusqu'à 200 % ?",
  "10.5": "Dans chaque page web, les déclarations CSS de couleurs de fond d'élément et de police sont-elles correctement utilisées ?",
  "10.7": "Dans chaque page web, pour chaque élément recevant le focus, la prise de focus est-elle visible ?",
  "10.8": "Pour chaque page web, les contenus cachés ont-ils vocation à être ignorés par les technologies d'assistance ?",
  "10.9": "Dans chaque page web, l'information ne doit pas être donnée uniquement par la forme, taille ou position. Cette règle est-elle respectée ?",
  "10.10": "Dans chaque page web, l'information ne doit pas être donnée par la forme, taille ou position uniquement. Cette règle est-elle implémentée de façon pertinente ?",
  "10.11": "Pour chaque page web, les contenus peuvent-ils être présentés sans perte d'information ou de fonctionnalité et sans avoir recours à un défilement vertical pour une fenêtre ayant une hauteur de 256 px ou à un défilement horizontal pour une fenêtre ayant une largeur de 320 px ?",
  "10.12": "Dans chaque page web, les propriétés d'espacement du texte peuvent-elles être redéfinies par l'utilisateur sans perte de contenu ou de fonctionnalité ?",
  "10.13": "Dans chaque page web, les contenus additionnels apparaissant à la prise de focus ou au survol d'un composant d'interface sont-ils contrôlables par l'utilisateur ?",
  "11.1": "Chaque champ de formulaire a-t-il une étiquette ?",
  "11.2": "Chaque étiquette associée à un champ de formulaire est-elle pertinente ?",
  "11.3": "Dans chaque formulaire, chaque étiquette associée à un champ de formulaire ayant la même fonction et répétée plusieurs fois dans une même page ou dans un ensemble de pages est-elle cohérente ?",
  "11.4": "Dans chaque formulaire, chaque étiquette de champ et son champ associé sont-ils accolés ?",
  "11.5": "Dans chaque formulaire, les champs de même nature sont-ils regroupés, si nécessaire ?",
  "11.9": "Dans chaque formulaire, l'intitulé de chaque bouton est-il pertinent ?",
  "11.10": "Dans chaque formulaire, le contrôle de saisie est-il utilisé de manière pertinente ?",
  "12.1": "Chaque ensemble de pages dispose-t-il de deux systèmes de navigation différents au moins ?",
  "12.2": "Dans chaque ensemble de pages, le menu et les barres de navigation sont-ils toujours à la même place ?",
  "12.6": "Les zones de regroupement de contenus présentes dans plusieurs pages web peuvent-elles être atteintes ou évitées ?",
  "12.7": "Dans chaque page web, un lien d'évitement ou d'accès rapide à la zone de contenu principal est-il présent ?",
  "12.8": "Dans chaque page web, l'ordre de tabulation est-il cohérent ?",
  "12.9": "Dans chaque page web, la navigation ne doit pas contenir de piège au clavier. Cette règle est-elle respectée ?",
  "12.11": "Dans chaque page web, les contenus additionnels apparaissant au survol, à la prise de focus ou à l'activation d'un composant d'interface sont-ils si nécessaire atteignables au clavier ?",
  "13.1": "Pour chaque page web, l'utilisateur a-t-il le contrôle de chaque limite de temps modifiable ?",
  "13.2": "Dans chaque page web, l'ouverture d'une nouvelle fenêtre ne doit pas être déclenchée sans action de l'utilisateur. Cette règle est-elle respectée ?",
  "13.9": "Dans chaque page web, le contenu proposé est-il consultable quelle que soit l'orientation de l'écran ?",
  "13.11": "Dans chaque page web, les actions déclenchées au moyen d'un geste complexe peuvent-elles être également déclenchées au moyen d'un geste simple ?"
};

function rowsFor(page) {
  const rows = [];
  for (const [criterion, level] of CONFORMANT[page]) rows.push({ criterion, level, original: "C" });
  for (const [criterion, level] of NON_CONFORMANT[page]) rows.push({ criterion, level, original: "NC" });
  return rows
    .map(row => ({
      ...row,
      page,
      topic: topicOf(row.criterion),
      wording: WORDING[row.criterion] ?? null,
      ask: row.original === "NC" ? (ASK[row.criterion] ?? null) : null,
      askSince: row.original === "NC" ? (ASK_SINCE[row.criterion] ?? null) : null,
      owner: OWNERS[row.criterion] ?? null
    }))
    .sort(byCriterion);
}

export const byCriterion = (a, b) => {
  const [aMajor, aMinor] = a.criterion.split(".").map(Number);
  const [bMajor, bMinor] = b.criterion.split(".").map(Number);
  return aMajor - bMajor || aMinor - bMinor;
};

/** The grid, per audited page. 52 rows each — the 54 `NA` rows are out of scope. */
export const GRID = {
  "/home": rowsFor("/home"),
  "/search": rowsFor("/search")
};

export const PAGES = Object.keys(GRID);

export const gridRow = (page, criterion) => GRID[page]?.find(row => row.criterion === criterion) ?? null;
