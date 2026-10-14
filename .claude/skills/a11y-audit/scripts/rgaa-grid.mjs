/**
 * The external RGAA 4 audit grid, as data.
 *
 * Transcribed from `SINEQUA-PLATEFORME__rgaa4-grille-audit-09-2026.xlsx` — the second pass of the
 * external audit (September 2026), which replaces the August one. Tabs `P01 - Accueil`,
 * `P02 - Rechercher` and `P03 - Agent`, columns B/C/E/G (criterion, WCAG level, status, requested
 * change), so a re-verification run does not depend on the spreadsheet being present — and so the
 * reference itself stays diffable.
 *
 * Only the rows the audit actually judged are listed (`C`, `NC`, and `NT` = not tested by the
 * auditor): the `NA` rows are out of scope, as is the `P04 - Aide` tab (the help site is not Mint).
 * The row count therefore differs per page — it is the count of rows, not a constant.
 *
 * `ask` is the correction the auditor asked for, condensed, **per page**: the same criterion is
 * rarely reported with the same offenders on two pages. It is what a re-verification has to prove,
 * criterion by criterion — not our own idea of what the criterion means.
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
 * Empty since the September audit rewrote every ask: nothing in it predates the current wording. Kept
 * separate from `ASK`, which stays verbatim: the auditor's sentence is the reference this whole
 * re-verification is judged against, and rewriting it would erase what was actually reported. But a
 * reader who sees "add aria-hidden to the sidebar toggle icon" next to a non-conformity measured on a
 * third-party chat panel is entitled to think nothing was done. This is the sentence that reconciles
 * the two.
 */
export const ASK_SINCE = {};

/**
 * What the auditor asked for, per criterion. Shared between the two pages when the finding was
 * the same on both — which it was for most of them, the layout being common.
 */
const ASK = {
  "/home": {
    "1.1": "Dans le menu déroulant du profil, l'option \"a propos de Sinequa\" a un icon carré+flèche pour indiquer l'ouverture d'un nouvel onglet. ce qui est parfait mais cette information est uniquement compréhensible pour l'utilisateur visuel. → indiquer dans la balise lien qui ouvre l'onglet qu'une nouvelle page va être ouverte et alors l'icon peut rester en décorative.",
    "7.1": "Les filtres de recherche \"dates\", \"sources\", \"auteurs\"... n'ont pas de ARIA dans le code",
    "7.3": "ne sont pas accessibles au clavier : ; - Le bouton d'agrandissement du menu latéral ; - le bouton de recherche avancée dans la serachbar ; - Chacune des checkbox dans les dropdown de filtres ; - Les tab non actives",
    "7.4": "Les menus \"administration\" et \"aide\" ouvrent un nouvel onglet sans prévenir l'utilisateur du changement de contexte. → ajouter un tooltip + aria précisant \"ouverture nouvelle fenêtre\"",
    "8.7": "Beaucoup d'éléments du panel de recherche avancée sont en anglais : \"scope\", \"modified\", \"person\"... → SOIT tout mettre en français SOIT intégré un attribut lang=\"EN\" dans le code pour chaque changement de langue",
    "9.1": "(menu) <h2> Chats sauvegardés → Pourquoi ne pas le même en dessous le <h1> ? ; <h2> Listes… → Pas pertinent. Possible de revoir avec les H3 en dessous et les transformer en H2",
    "10.2": "Certains boutons \"icon only\" perdent toutes infotmations visuelles sans CSS (btn clear, favori, send…) dans la barre de recherche. → garder un intitulé visible",
    "10.4": "Button \"demander à l'IA\" et button \"voir plus\" à la fin de l'historique disparaissent au delà de 100% → Les garder visibles",
    "10.7": "Le focus n'est pas assez contrasté sur certains fond → A venir avec une évolution du DS",
    "11.1": "La searchbar n'a pas d'étiquette → Ajouter un aria-label dans la balise pour lui ajouter une étiquette ; Dans le panel de recherche avancée, les champs select et input de la partie\"chercher dans le contenu\" n'ont pas d'étiquette → Ajouter une balise <label> au dessus ; Les checkbox dans les filtres sources, auteurs et tailles pour \"tout sélectionner\" n'ont pas de label → Rajouter un <label> de préférence, sinon du aria-label",
    "11.5": "Les listes de checkbox et radio-button dans les filtres doivent être regroupés. → Englober dans une balise <fieldset> ou ajouter un attribut role=group",
    "12.3": "Décalage de wording : Rechercher (menu) VS Recherche (Plan de site) / Discussion (menu) VS Assistant (Plan de site) → Avoir la même appelation des menus ; Placement des widgets dans le plan de site trop bas. ça fait parti de la Recherche ? → Bien positionner. Le H2 sur le widget n'est pas pertinent",
    "12.7": "Absence d'un lien d'accès rapide au contenu lorsqu'on est en navigation clavier → Ajouter un lien d'accès rapide au <main>",
    "12.8": "Quand on ouvre la modale profil, la tabulation reste en arrière plan → elle doit suivre et aller sur la modale ; Dans les filtres sous le moteur de recherche certaines checkbox ne sont pas atteignables. → Tout ce qui est actionable au clic doit l'être à la tabulation. ; La tabulation disparait entre le menu et le main → La garder visible"
  },
  "/search": {
    "1.2": "<img _ngcontent-ng-c1747122293=\"\" src=\"\" alt=\"undefined\">",
    "5.3": "Une balise <div role=\"grid\"> est utilisée pour présenter les résultats de recherche → retirer le role=\"grid\" (qui doit être utilisé que pour de",
    "6.1": "les liens dans les sources dans le résumé IA manque de précisions : il y a juste un chiffre → avoir un aria-label sur ce modèle : \"Source 1 : Nom de la source/article/... (ouverture nouvelle fenêtre)\" ; + Ajouter un tooltip pour les utilisateurs visuels avec le même modèle",
    "7.1": "le bouton oeil \"ouvrir l'aperçu\" n'a pas de ARIA dans le code pour indiquer que ça va ouvrir un panel",
    "7.3": "ne sont pas accessibles au clavier : ; - Le bouton d'agrandissement du menu latéral ; - le bouton de recherche avancée dans la serachbar",
    "7.4": "Les menus \"administration\" et \"aide\" ouvrent un nouvel onglet sans prévenir l'utilisateur du changement de contexte. → ajouter un tooltip + aria précisant \"ouverture nouvelle fenêtre\"",
    "8.7": "Beaucoup d'éléments du panel de recherche avancée sont en anglais : \"scope\", \"modified\", \"person\"... ; Le résumé IA est également en anglais → SOIT tout mettre en français SOIT intégré un attribut lang=\"EN\" dans le code pour chaque changement de langue",
    "8.9": "présence de balises <p class=\"line-clamp-2\"></p> vides. → la gestion de la présentation doit uniquement se faire avec le CSS",
    "9.1": "(menu) <h2> Chats sauvegardés → Pourquoi ne pas le même en dessous le <h1> ? ; Panel de recherches avancées : 3 <H1> → utiliser des H2. Le H1 doit être unique et utilisé pour le nom de la page, ici \"Recherche\"",
    "10.2": "Certains boutons \"icon only\" perdent toutes infotmations visuelles sans CSS (btn clear, favori, send…) dans la barre de recherche. → garder un intitulé visible",
    "10.4": "Button \"demander à l'IA\" disparait → Le garder visible",
    "10.7": "Le focus n'est pas assez contrasté sur certains fond → A venir avec une évolution du DS",
    "10.13": "le détail d'une source dans le résumé IA n'est pas contrôlable → pouvoir masquer le contenu avec la touche ECHAP",
    "11.1": "La searchbar n'a pas d'étiquette → Ajouter un aria-label dans la balise pour lui ajouter une étiquette ; Dans le panel de recherche avancée, les champs select et input de la partie\"chercher dans le contenu\" n'ont pas d'étiquette → Ajouter une balise <label> au dessus ; Les checkbox dans les filtres sources, auteurs et tailles pour \"tout sélectionner\" n'ont pas de label → Rajouter un <label> de préférence, sinon du aria-label",
    "11.2": "le label des checkbox des document \"basculer la sélection du document\" n'est pas pertinent. → proposer un label qui reprend le nom du document = \"Sélectionner Blablabla\"",
    "12.3": "Décalage de wording : Rechercher (menu) VS Recherche (Plan de site) / Discussion (menu) VS Assistant (Plan de site) → Avoir la même appelation des menus ; Placement des widgets dans le plan de site trop bas. ça fait parti de la Recherche ? → Bien positionner. Le H2 sur le widget n'est pas pertinent",
    "12.7": "Absence d'un lien d'accès rapide au contenu lorsqu'on est en navigation clavier → Ajouter un lien d'accès rapide au <main>",
    "12.8": "Quand on ouvre la modale profil, la tabulation reste en arrière plan → elle doit suivre et aller sur la modale ; La tabulation disparait entre le menu et le main → La garder visible"
  },
  "/chat/new": {
    "1.2": "Dans la modale de recherche d'un Chat l'icon loupe n'est pas en aria-hidden=true → ajouter l'attribut aria-hidden=\"true\" ; L'icon du bouton \"renommer\" et celui du bouton \"supprimer\" ne sont pas ignorés par les technos d'assistance. → ajouter l'attribut aria-hidden=\"true\"",
    "3.2": "Les indicateurs de catégories dans l'historique des chats \"aujourd'hui\", \"septembre 2026\"... ne sont pas assez contrasté → Avoir un ratio de contraste de 4.5:1 minimum ; Les informations en bas d'un message \"Entreprise search agent\", et la \"date\" ne sont pas assez contrasté → Avoir un ratio de contraste de 4.5:1 minimum",
    "3.3": "Le bouton \"Entreprise search agent\" n'a pas de background, au scroll de la conversation il se retrouve superposé au texte en dessous et le contraste n'est pas respecté → ajouter un background blanc si le bouton doit rester fixe.",
    "7.1": "L'ensemble des scripts de l'agent ne sont pas compatibles avec les technos d'assistance",
    "7.3": "ne sont pas accessibles au clavier : ; - Le bouton d'agrandissement du menu latéral ; - les actions dans le chat-input : ajouter et sources (impossibles d'accéder aux options dedans)",
    "7.4": "Les menus \"administration\" et \"aide\" ouvrent un nouvel onglet sans prévenir l'utilisateur du changement de contexte. → ajouter un tooltip + aria précisant \"ouverture nouvelle fenêtre\"",
    "8.7": "- La phrase en bas de page \"This content...\" est en anglais ; - Dans la modale de Chats sauvegardés : \"Chat Summary\", \"Chat title needed\" ; - Bouton ajouter > Outils : \"Read Document\" ; - Dans le dropdown en haut : \"Entreprise Search Agent\" ; - \"Undefined\" = Nom de l'agent ? → Soit passer les éléments en français, soit utilise un attribut lang dans le code",
    "9.1": "H2 — Chats sauvegardés ; H2 — Partager l'agent ; H2 — Évaluer l'agent ; H2 — Signaler l'agent ; H1 — Bienvenue. ; H2 — Renommer le chat ; H2 — Supprimer le chat → Pourquoi ne pas le mettre en dessous le <h1> ? les deux derniers <H2> ne sont pas necessaires",
    "9.2": "3 <main> visibles → en garder 1 seul visible, mettre un hidden sur les autres",
    "10.2": "Certains boutons \"icon only\" perdent toutes infotmations visuelles sans CSS → garder un intitulé visible ; Le dialog avec l'agent disparait sans CSS → garder visible cet élément",
    "10.7": "Le focus n'est pas assez contrasté sur certains fond → A venir avec une évolution du DS",
    "10.11": "La ligne avec l'heure du prompt nécessite un scroll horizontal en 320px de large. → Passer sur deux lignes les infos",
    "11.1": "Le champ de recherche d'un chat n'a pas d'étiquette ; Le champ de recherche d'un outil n'a pas d'étiquette ; Le champ de dialog de l'agent n'a pas d'étiquette → ajouter un aria-label dans les composants ; Le switch debug n'a pas d'étiquette ; Le switch \"read document\" n'a pas d'étiquette → Mettre le label à côté dans une balise <label> et relier avec l'attribut for",
    "11.4": "Pour les switch le label est mal positionné. → Le label doit se trouver à droite ou en dessous du switch",
    "12.3": "Décalage de wording : Rechercher (menu) VS Recherche (Plan de site) / Discussion (menu) VS Assistant (Plan de site) → Avoir la même appelation des menus ; Placement des widgets dans le plan de site trop bas. ça fait parti de la Recherche ? → Bien positionner. Le H2 sur le widget n'est pas pertinent",
    "12.7": "Absence d'un lien d'accès rapide au contenu lorsqu'on est en navigation clavier → Ajouter un lien d'accès rapide au <main>",
    "12.8": "Quand on ouvre la modale profil, la tabulation reste en arrière plan → elle doit suivre et aller sur la modale ; La tabulation disparait entre le menu et le main → La garder visible ; Le tabulation se perd après être passée sur le chat-input",
    "12.11": "\"A propos de cet agent\" dans \"Entreprise Search agent\" n'est pas accessible au clavier ; les options du bouton ajouter dans le chat-input ne sont pas accessibles au clavier. → la rendre accessible au clavier"
  }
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
    file: "projects/atomic-angular/features/filters/aggregation/",
    note: "le septembre 2026 vise les filtres de recherche (dates, sources, auteurs…) sans ARIA, rendus par les agrégations de la librairie ; le bouton « ouvrir l'aperçu » (/search) est dans Mint. Le bouton de pliage du panneau latéral, fautif en août, est corrigé (sr-only + aria-expanded, sidebar-trigger.component.ts)"
  },
  "11.5": {
    repo: "atomic-angular",
    file: "projects/atomic-angular/features/filters/aggregation/date/aggregation-date.ts",
    note: "la liste de boutons radio est rendue par l'agrégation de dates de la librairie. Les « ensembles non regroupés » relevés ensuite sur les facettes n'en étaient pas : ce sont des cases décoratives dans un `<span inert aria-hidden>`, dont l'état est porté par l'`aria-selected` de la ligne, et leur conteneur est un role=listbox/tree nommé — le regroupement que l'ARIA prévoit pour un widget à sélection multiple"
  },
  // « À venir avec une évolution du DS » : l'auditeur renvoie lui-même à la librairie.
  "10.7": {
    repo: "galactik",
    file: "projects/galactik/ui/ (token --stroke-focus)",
    note: "le focus n'est pas assez contrasté sur certains fonds ; l'auditeur indique que la correction viendra avec une évolution du design system. À confirmer composant par composant avant d'annoncer un correctif « lib »"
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
  "/search": ["assistantChat"],
  "/chat/new": ["agentChat"]
};

/** Criteria the audit judged conformant, per page. A re-verification must prove they still are. */
const CONFORMANT = {
  "/home": [
    ["1.2", "A"], ["1.3", "A"], ["3.1", "A"], ["3.2", "AA"], ["3.3", "AA"], ["6.1", "A"],
    ["6.2", "A"], ["8.1", "A"], ["8.2", "A"], ["8.3", "A"], ["8.4", "A"], ["8.5", "A"],
    ["8.6", "A"], ["8.9", "A"], ["9.2", "A"], ["9.3", "A"], ["10.1", "A"], ["10.3", "A"],
    ["10.5", "AA"], ["10.8", "A"], ["10.9", "A"], ["10.10", "A"], ["10.11", "AA"], ["10.12", "AA"],
    ["10.13", "AA"], ["11.2", "A"], ["11.3", "AA"], ["11.4", "A"], ["11.9", "A"], ["12.1", "AA"],
    ["12.2", "AA"], ["12.4", "AA"], ["12.6", "A"], ["12.9", "A"], ["12.11", "A"], ["13.2", "A"],
    ["13.9", "AA"], ["13.11", "A"]
  ],
  "/search": [
    ["1.1", "A"], ["1.3", "A"], ["3.1", "A"], ["3.2", "AA"], ["3.3", "AA"], ["6.2", "A"],
    ["8.1", "A"], ["8.2", "A"], ["8.3", "A"], ["8.4", "A"], ["8.5", "A"], ["8.6", "A"],
    ["9.2", "A"], ["9.3", "A"], ["10.1", "A"], ["10.3", "A"], ["10.5", "AA"], ["10.8", "A"],
    ["10.9", "A"], ["10.10", "A"], ["10.11", "AA"], ["10.12", "AA"], ["11.3", "AA"], ["11.4", "A"],
    ["11.9", "A"], ["12.1", "AA"], ["12.2", "AA"], ["12.4", "AA"], ["12.6", "A"], ["12.9", "A"],
    ["12.11", "A"], ["13.2", "A"], ["13.9", "AA"], ["13.11", "A"]
  ],
  "/chat/new": [
    ["1.1", "A"], ["1.3", "A"], ["3.1", "A"], ["6.1", "A"], ["6.2", "A"], ["8.1", "A"],
    ["8.2", "A"], ["8.3", "A"], ["8.4", "A"], ["8.5", "A"], ["8.6", "A"], ["8.9", "A"],
    ["9.3", "A"], ["10.1", "A"], ["10.3", "A"], ["10.4", "AA"], ["10.5", "AA"], ["10.8", "A"],
    ["10.9", "A"], ["10.10", "A"], ["10.12", "AA"], ["11.2", "A"], ["11.3", "AA"], ["11.9", "A"],
    ["12.1", "AA"], ["12.2", "AA"], ["12.4", "AA"], ["12.6", "A"], ["12.9", "A"], ["13.2", "A"],
    ["13.9", "AA"], ["13.11", "A"]
  ]
};

/** Criteria the audit judged non-conformant, per page. */
const NON_CONFORMANT = {
  "/home": [
    ["1.1", "A"], ["7.1", "A"], ["7.3", "A"], ["7.4", "A"], ["8.7", "AA"], ["9.1", "A"],
    ["10.2", "A"], ["10.4", "AA"], ["10.7", "A"], ["11.1", "A"], ["11.5", "A"], ["12.3", "AA"],
    ["12.7", "A"], ["12.8", "A"]
  ],
  "/search": [
    ["1.2", "A"], ["5.3", "A"], ["6.1", "A"], ["7.1", "A"], ["7.3", "A"], ["7.4", "A"],
    ["8.7", "AA"], ["8.9", "A"], ["9.1", "A"], ["10.2", "A"], ["10.4", "AA"], ["10.7", "A"],
    ["10.13", "AA"], ["11.1", "A"], ["11.2", "A"], ["12.3", "AA"], ["12.7", "A"], ["12.8", "A"]
  ],
  "/chat/new": [
    ["1.2", "A"], ["3.2", "AA"], ["3.3", "AA"], ["7.1", "A"], ["7.3", "A"], ["7.4", "A"],
    ["8.7", "AA"], ["9.1", "A"], ["9.2", "A"], ["10.2", "A"], ["10.7", "A"], ["10.11", "AA"],
    ["11.1", "A"], ["11.4", "A"], ["12.3", "AA"], ["12.7", "A"], ["12.8", "A"], ["12.11", "A"]
  ]
};

/** Criteria the auditor could not test (`NT`), per page. Nothing was asked: the harness measures them for the first time. */
const NOT_TESTED = {
  "/home": [
    ["13.1", "A"]
  ],
  "/search": [
    ["13.1", "A"]
  ],
  "/chat/new": [
    ["7.5", "AA"], ["13.1", "A"]
  ]
};

/** Wording of each criterion, for the report. Only those in scope. */
export const WORDING = {
  "1.1": "Chaque image porteuse d'information a-t-elle une alternative textuelle ?",
  "1.2": "Chaque image de décoration est-elle correctement ignorée par les technologies d'assistance ?",
  "1.3": "Pour chaque image porteuse d'information ayant une alternative textuelle, cette alternative est-elle pertinente (hors cas particuliers) ?",
  "3.1": "Dans chaque page web, l'information ne doit pas être donnée uniquement par la couleur. Cette règle est-elle respectée ?",
  "3.2": "Dans chaque page web, le contraste entre la couleur du texte et la couleur de son arrière-plan est-il suffisamment élevé (hors cas particuliers) ?",
  "3.3": "Dans chaque page web, les couleurs utilisées dans les composants d'interface ou les éléments graphiques porteurs d'informations sont-elles suffisamment contrastées (hors cas particuliers ) ?",
  "5.3": "Pour chaque tableau de mise en forme, le contenu linéarisé reste-t-il compréhensible (hors cas particuliers) ?",
  "6.1": "Chaque lien est-il explicite (hors cas particuliers) ?",
  "6.2": "Dans chaque page web, chaque lien, à l'exception des ancres, a-t-il un intitulé ?",
  "7.1": "Chaque script est-il, si nécessaire, compatible avec les technologies d'assistance ?",
  "7.3": "Chaque script est-il contrôlable par le clavier et par tout dispositif de pointage (hors cas particuliers) ?",
  "7.4": "Pour chaque script qui initie un changement de contexte, l'utilisateur est-il averti ou en a-t-il le contrôle ?",
  "7.5": "Dans chaque page web, les messages de statut sont-ils correctement restitués par les technologies d'assistance ?",
  "8.1": "Chaque page web est-elle définie par un type de document ?",
  "8.2": "Pour chaque page web, le code source généré est-il valide selon le type de document spécifié (hors cas particuliers) ?",
  "8.3": "Dans chaque page web, la langue par défaut est-elle présente ?",
  "8.4": "Pour chaque page web ayant une langue par défaut, le code de langue est-il pertinent ?",
  "8.5": "Chaque page web a-t-elle un titre de page ?",
  "8.6": "Pour chaque page web ayant un titre de page, ce titre est-il pertinent ?",
  "8.7": "Dans chaque page web, chaque changement de langue est-il indiqué dans le code source (hors cas particuliers) ?",
  "8.9": "Dans chaque page web, les balises ne doivent pas être utilisées uniquement à des fins de présentation. Cette règle est-elle respectée ?",
  "9.1": "Dans chaque page web, l'information est-elle structurée par l'utilisation appropriée de titres ?",
  "9.2": "Dans chaque page web, la structure du document est-elle cohérente (hors cas particuliers) ?",
  "9.3": "Dans chaque page web, chaque liste est-elle correctement structurée ?",
  "10.1": "Dans le site web, des feuilles de styles sont-elles utilisées pour contrôler la présentation de l'information ?",
  "10.2": "Dans chaque page web, le contenu visible reste-t-il présent lorsque les feuilles de styles sont désactivées ?",
  "10.3": "Dans chaque page web, l'information reste-t-elle compréhensible lorsque les feuilles de styles sont désactivées ?",
  "10.4": "Dans chaque page web, le texte reste-t-il lisible lorsque la taille des caractères est augmentée jusqu'à 200%, au moins (hors cas particuliers) ?",
  "10.5": "Dans chaque page web, les déclarations CSS de couleurs de fond d'élément et de police sont-elles correctement utilisées ?",
  "10.7": "Dans chaque page web, pour chaque élément recevant le focus, la prise de focus est-elle visible ?",
  "10.8": "Pour chaque page web, les contenus cachés ont-ils vocation à être ignorés par les technologies d'assistance ?",
  "10.9": "Dans chaque page web, l'information ne doit pas être donnée uniquement par la forme, taille ou position. Cette règle est-elle respectée ?",
  "10.10": "Dans chaque page web, l'information ne doit pas être donnée par la forme, taille ou position uniquement. Cette règle est-elle implémentée de façon pertinente ?",
  "10.11": "Pour chaque page web, les contenus peuvent-ils être présentés sans avoir recours à la fois à un défilement vertical pour une fenêtre ayant une hauteur de 256px ou une largeur de 320px (hors cas particulier s ) ?",
  "10.12": "Dans chaque page web, les propriétés d'espacement du texte peuvent-elles être redéfinies par l'utilisateur sans perte de contenu ou de fonctionnalité (hors cas particuliers) ?",
  "10.13": "Dans chaque page web, les contenus additionnels apparaissant à la prise de focus ou au survol d'un composant d'interface sont-ils contrôlables par l'utilisateur (hors cas particuliers ) ?",
  "11.1": "Chaque champ de formulaire a-t-il une étiquette ?",
  "11.2": "Chaque étiquette associée à un champ de formulaire est-elle pertinente (hors cas particuliers) ?",
  "11.3": "Dans chaque formulaire, chaque étiquette associée à un champ de formulaire ayant la même fonction et répétée plusieurs fois dans une même page ou dans un ensemble de pages est-elle cohérente ?",
  "11.4": "Dans chaque formulaire, chaque étiquette de champ et son champ associé sont-ils accolés (hors cas particuliers) ?",
  "11.5": "Dans chaque formulaire, les champs de même nature sont-ils regroupés, si nécessaire ?",
  "11.9": "Dans chaque formulaire, l'intitulé de chaque bouton est-il pertinent (hors cas particuliers) ?",
  "12.1": "Chaque ensemble de pages dispose-t-il de deux systèmes de navigation différents, au moins (hors cas particuliers) ?",
  "12.2": "Dans chaque ensemble de pages, le menu et les barres de navigation sont-ils toujours à la même place (hors cas particuliers) ?",
  "12.3": "La page « plan du site » est-elle pertinente ?",
  "12.4": "Dans chaque ensemble de pages, la page « plan du site » est-elle atteignable de manière identique ?",
  "12.6": "Les zones de regroupement de contenus présentes dans plusieurs pages web (zones d'en-tête, de navigation principale, de contenu principal, de pied de page et de moteur de recherche) peuvent-elles être atteintes ou évitées ?",
  "12.7": "Dans chaque page web, un lien d'évitement ou d'accès rapide à la zone de contenu principal est-il présent (hors cas particuliers) ?",
  "12.8": "Dans chaque page web, l'ordre de tabulation est-il cohérent ?",
  "12.9": "Dans chaque page web, la navigation ne doit pas contenir de piège au clavier. Cette règle est-elle respectée ?",
  "12.11": "Dans chaque page web, les contenus additionnels apparaissant au survol, à la prise de focus ou à l'activation d'un composant d'interface sont-ils, si nécessaire, atteignables au clavier ?",
  "13.1": "Pour chaque page web, l'utilisateur a-t-il le contrôle de chaque limite de temps modifiant le contenu (hors cas particuliers) ?",
  "13.2": "Dans chaque page web, l'ouverture d'une nouvelle fenêtre ne doit pas être déclenchée sans action de l'utilisateur. Cette règle est-elle respectée ?",
  "13.9": "Dans chaque page web, le contenu proposé est-il consultable quelle que soit l'orientation de l'écran (portrait ou paysage) (hors cas particuliers) ?",
  "13.11": "Dans chaque page web, les actions déclenchées au moyen d'un dispositif de pointage sur un point unique de l'écran peuvent-elles faire l'objet d'une annulation (hors cas particuliers) ?"
};

function rowsFor(page) {
  const rows = [];
  for (const [criterion, level] of CONFORMANT[page]) rows.push({ criterion, level, original: "C" });
  for (const [criterion, level] of NON_CONFORMANT[page]) rows.push({ criterion, level, original: "NC" });
  for (const [criterion, level] of NOT_TESTED[page]) rows.push({ criterion, level, original: "NT" });
  return rows
    .map(row => ({
      ...row,
      page,
      topic: topicOf(row.criterion),
      wording: WORDING[row.criterion] ?? null,
      ask: row.original === "NC" ? (ASK[page]?.[row.criterion] ?? null) : null,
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

/** The grid, per audited page. `NA` rows are out of scope, so the row count differs per page. */
export const GRID = {
  "/home": rowsFor("/home"),
  "/search": rowsFor("/search"),
  "/chat/new": rowsFor("/chat/new")
};

export const PAGES = Object.keys(GRID);

export const gridRow = (page, criterion) => GRID[page]?.find(row => row.criterion === criterion) ?? null;
