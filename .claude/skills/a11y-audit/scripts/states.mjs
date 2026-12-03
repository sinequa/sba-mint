/**
 * Interactive states to audit, per route.
 *
 * A "state" is a named sequence of actions replayed from a freshly loaded page.
 * Adding a page to the audit means adding an entry here — never editing the runner.
 *
 * Actions are plain descriptors interpreted by cdp-a11y.mjs (see `runAction`).
 */

export const click = selector => ({ type: "click", selector });
export const type = (selector, text) => ({ type: "type", selector, text });
export const key = keyName => ({ type: "key", key: keyName });

/**
 * A keystroke with modifiers, for the application's shortcuts.
 *
 * `modifiers` is the CDP bitmask. Key names come from the runner's own table: digits are `Digit0`..
 * `Digit9` and letters `KeyA`..`KeyZ` — the shortcut engine compares digits on `KeyboardEvent.code`
 * (so a French keyboard reaches them) and letters on `key`, so both are sent.
 */
export const keyWith = (keyName, modifiers) => ({ type: "key", key: keyName, modifiers });
export const ALT = 1;
export const CTRL = 2;
export const SHIFT = 8;
export const waitFor = (selector, timeout = 5000) => ({ type: "waitFor", selector, timeout });
export const waitMs = ms => ({ type: "wait", ms });
export const evalJs = (expression, label) => ({ type: "eval", expression, label });

/**
 * Clicks every element matching `selector`, one after the other, waiting `delay` ms between
 * each. Used to walk through every tab so each panel gets rendered at least once.
 */
export const clickEach = (selector, delay = 400) => ({ type: "clickEach", selector, delay });

/** The state every route always gets: the page as it lands, with nothing touched. */
const DEFAULT_STATE = { default: [] };

/*
 * Hooks of the Lexiq shell, on the home page (`/`) and /search. Neither Mint nor the libraries ship a `data-testid`, so each one
 * is a tag name, a role, or an attribute that is itself a contract (the shortcut of a sidebar entry, which
 * `src/core/navigation-shortcuts.ts` owns and which does not change with the language).
 *
 * They were written from the sources of Mint and of @sinequa/atomic-angular 2.9.1-dev.1, not from a run: when a
 * state below reports « jamais apparu », read the DOM before reading the page as broken.
 */

/** The field of `<search-box>` (home: size hero, popup inline; /search: size medium, popup card). */
const SEARCH_FIELD = "search-box input[type='search'], search-box input";

/**
 * What opening the field shows: two tabs (Suggestions, Saved) over one tab panel holding the one listbox. The Saved
 * tab is the one that carries a star; there is no other hook, the labels being translated.
 */
const SEARCH_POPUP_LIST = "[role='tabpanel'] [role='listbox']";
const SEARCH_TAB_SAVED = "[role='tablist'] [role='tab']:has(star-icon)";
const SEARCH_TAB_SAVED_SELECTED = "[role='tab'][aria-selected='true']:has(star-icon)";
const SEARCH_TAB_SUGGESTIONS = "[role='tablist']:has(star-icon) [role='tab']:not(:has(star-icon))";

/** Sidebar entries, by shortcut: New search (Alt+N) is a link, History (Alt+S) a button, Agents (Alt+A) a link. */
const SIDEBAR_HISTORY = "app-sidebar button[sidebaritem][aria-keyshortcuts='Alt+S']";
const HISTORY_PANEL_OPEN = "history-panel aside:not([inert])";
const HISTORY_FAVORITES = "history-panel toggle[value='favorites'], history-panel [value='favorites']";

/** The Quick Filters pill, and its popover once open (a native popover, in the top layer). */
const QUICK_FILTERS_PILL = "quick-filters button[aria-haspopup='dialog']";
const QUICK_FILTERS_OPEN = "quick-filters [popover]:popover-open";

/** A facet of the bar. The Quick Filters pill is projected into the same bar and is NOT one: `filterbutton` is. */
const FACET_BUTTON = "filters-bar filterbutton button";

/**
 * /search, filters: the `filters-bar` is gone from the page. The « Select Filters » button of the `filters` zone opens
 * `#search-filters-panel` (an `<aside>`, inert while closed, or a `role="dialog"` overlay on narrower layouts), which holds the
 * All / Quick Filter toggle and one `<summary>` per facet.
 */
const SELECT_FILTERS = "[data-page-zone='filters'] button[aria-controls='search-filters-panel']";
const FILTERS_PANEL_OPEN = "#search-filters-panel:not([inert])";
/** « Select » / « Unselect all » of the `options` zone: the only tertiary button there (Feedback and sort are not). */
const SELECT_MODE_BUTTON = "[data-page-zone='options'] button[variant='tertiary']";
/** The card's dedicated preview button (a card is a link, a menu and two buttons: its own click is not the affordance). */
const CARD_PREVIEW_BUTTON = "record-card button:has(eye-icon)";

/**
 * Hooks of the collections page (`/collections`), which is the `collections-manager` of @sinequa/atomic-angular. Written from
 * its sources (`features/collections/manager`), not from a run: when a state reports « jamais apparu », read the DOM first.
 *
 * The card's name is a real `<button truncated>` inside its title; the heading level is deliberately NOT part of the selector (it was
 * an `h3` before the card took the `h2` under the manager's `h1`). The view switch and the creation button carry an icon and
 * a translated label, so the icon is the hook. `querySelector` returns the first match in document order, which for the creation
 * button is the one of the header (the empty state has a second one, only when no collection exists).
 */
const COLLECTION_CARD_NAME = "collection-card button[truncated]";
const COLLECTIONS_LIST_VIEW = "collections-manager button:has(list-icon)";
const COLLECTIONS_FILTER = "collections-manager [role='search'] input, collections-manager input[type='search']";
const COLLECTIONS_CREATE = "collections-manager button:has(plus-icon)";

export const STATES = {
  // The home page is the root route (`#/`): the page « Accueil » of the external grid.
  "/": {
    ...DEFAULT_STATE,
    // Focusing the field from outside opens its popup (Suggestions tab first); nothing needs to be typed.
    "search-focus": [click(SEARCH_FIELD), waitFor(SEARCH_POPUP_LIST, 4000)],
    "autocomplete-open": [click(SEARCH_FIELD), type(SEARCH_FIELD, "sin"), waitFor(SEARCH_POPUP_LIST, 6000)],
    // The two tabs of that popup, one after the other. Both listboxes are never in the page together: the tab panel
    // holds one, and the Saved tab swaps it.
    "search-tabs-suggestions": [click(SEARCH_FIELD), waitFor(SEARCH_TAB_SUGGESTIONS, 4000), waitMs(400)],
    "search-tabs-saved": [click(SEARCH_FIELD), waitFor(SEARCH_TAB_SAVED, 4000), click(SEARCH_TAB_SAVED), waitFor(SEARCH_TAB_SAVED_SELECTED, 4000), waitMs(400)],
    // The pill row. Only the facets flagged `homepage: true` are there, so this state is a no-op on a backend that flags
    // none (the Quick Filters pill is not a facet).
    filters: [click(FACET_BUTTON), waitMs(500)],
    // Un popover de filtre ouvert doit se refermer dès que le focus le quitte : un `popover="auto"`
    // natif ne se ferme qu'au clic extérieur ou sur Échap, et restait donc ouvert en tabulant.
    "filters-tab-away": [click(FACET_BUTTON), waitMs(500), key("Tab"), waitMs(400)],
    // The Quick Filters pill leads the bar and opens a popover that closes when the focus leaves it (Shift+Tab: forward
    // would enter the popover, which follows the pill in the DOM).
    "quick-filters-open": [click(QUICK_FILTERS_PILL), waitFor(QUICK_FILTERS_OPEN, 4000), waitMs(500)],
    "quick-filters-tab-away": [click(QUICK_FILTERS_PILL), waitFor(QUICK_FILTERS_OPEN, 4000), keyWith("Tab", SHIFT), waitMs(400)],
    // The History entry of the sidebar opens a panel beside it, which pushes the page aside instead of covering it.
    "history-open": [click(SIDEBAR_HISTORY), waitFor(HISTORY_PANEL_OPEN, 4000), waitMs(600)],
    "history-favorites": [click(SIDEBAR_HISTORY), waitFor(HISTORY_PANEL_OPEN, 4000), click(HISTORY_FAVORITES), waitMs(500)],
    "sidebar-collapsed": [click("button[sidebartrigger]"), waitMs(500)],

    // Zone navigation, same mechanism as /search: F6 cycles the page regions (two here, the query and the filters),
    // and only the search field carries combinations of its own.
    "zone-cycle-once": [
      key("F6"),
      evalJs(
        "(a => a && ((a.getAttribute('role') ?? a.tagName) + ' in ' + (a.closest('[data-page-zone]')?.dataset.pageZone ?? 'nowhere')))(document.activeElement)",
        "apres un F6 (attendu: query -> INPUT)"
      )
    ],
    "zone-cycle-twice": [
      key("F6"),
      key("F6"),
      evalJs("document.activeElement?.closest('[data-page-zone]')?.dataset.pageZone", "apres deux F6 (attendu: filters)")
    ],
    "zone-cycle-backwards": [
      keyWith("F6", SHIFT),
      evalJs("document.activeElement?.closest('[data-page-zone]')?.dataset.pageZone", "apres Shift+F6 (attendu: filters)")
    ],
    "search-shortcut": [
      keyWith("KeyK", CTRL),
      evalJs(
        "(a => a && (a.tagName + ' in ' + (a.closest('[data-page-zone]')?.dataset.pageZone ?? 'nowhere')))(document.activeElement)",
        "apres Ctrl+K (attendu: INPUT in query)"
      )
    ],
    // The global navigation family is `Alt+<letter>`, one per sidebar entry (New search, hiStory, Agents), and acts
    // on every page. Alt+S opens the History panel without leaving the home page; Alt+A leaves it for /chat/new, where the
    // agent is configured (on a backend without one, nothing is registered and the hash stays).
    "history-shortcut": [
      keyWith("KeyS", ALT),
      waitMs(700),
      evalJs(
        "location.hash + ' / aria-expanded=' + document.querySelector(" + JSON.stringify(SIDEBAR_HISTORY) + ")?.getAttribute('aria-expanded')",
        "apres Alt+S (attendu: #/ / aria-expanded=true)"
      )
    ],
    "global-nav-shortcut": [keyWith("KeyA", ALT), waitMs(900), evalJs("location.hash", "apres Alt+A (attendu: #/chat/new si l'agent est configure, sinon #/)")]
  },

  // Angular renders a component with the exact tag written in the template, and the DOM lowercases
  // it without inserting dashes: `<SearchBar>` is `searchbar`, `<FilterButton>` is `filterbutton`,
  // `<Card>` is `card`. The kebab-case forms one would expect simply do not exist in the page.
  // Neither Mint nor the libraries ship a single `data-testid`, so roles and tag names are all we
  // have to drive the page with.
  "/search": {
    ...DEFAULT_STATE,
    // The same popup as on the home page, drawn as a card under the field instead of flat.
    "autocomplete-open": [click(SEARCH_FIELD), type(SEARCH_FIELD, "sin"), waitFor(SEARCH_POPUP_LIST, 6000)],
    "search-tabs-saved": [click(SEARCH_FIELD), waitFor(SEARCH_TAB_SAVED, 4000), click(SEARCH_TAB_SAVED), waitFor(SEARCH_TAB_SAVED_SELECTED, 4000), waitMs(400)],
    "history-open": [click(SIDEBAR_HISTORY), waitFor(HISTORY_PANEL_OPEN, 4000), waitMs(600)],
    // The filters panel (see SELECT_FILTERS). The old left drawer, `filters-bar` and Quick Filters pill are gone from this page.
    "filters-panel-open": [click(SELECT_FILTERS), waitFor(FILTERS_PANEL_OPEN, 5000), waitMs(600)],
    // Tabbing away from an open panel must not leave it half-open and swallowing the focus.
    "filters-panel-tab-away": [click(SELECT_FILTERS), waitFor(FILTERS_PANEL_OPEN, 5000), waitMs(400), key("Tab"), waitMs(400)],
    // The first facet of the panel: a native <details>/<summary>.
    "facets-open": [click(SELECT_FILTERS), waitFor(FILTERS_PANEL_OPEN, 5000), click("#search-filters-panel summary"), waitMs(500)],
    // The panel's All / Quick Filter view toggle, one button after the other.
    "filters-quick-view": [click(SELECT_FILTERS), waitFor(FILTERS_PANEL_OPEN, 5000), clickEach("#search-filters-panel [role='toolbar'] [role='button']", 600)],
    "sort-open": [click("sort-selector button[selectTrigger], sort-selector button"), waitMs(600)],
    // A card's own click opens the preview too; the dedicated button is the keyboard and screen-reader affordance.
    "preview-open": [click(CARD_PREVIEW_BUTTON), waitFor("preview", 8000), waitMs(600)],
    "preview-tabs": [click(CARD_PREVIEW_BUTTON), waitFor("preview", 8000), clickEach("preview [role='tab'], preview tab", 700)],
    // « Select » starts the select mode (a tri-state « select all » appears, a status line counts the ticked cards, the
    // Feedback widget goes inert); the selection toolbar (zone `selection`) appears with the first ticked card.
    "select-mode": [click(SELECT_MODE_BUTTON), waitMs(600)],
    "result-multiselected": [click(SELECT_MODE_BUTTON), waitMs(500), click("article checkbox input[type='checkbox']"), waitMs(600)],
    // Each card carries its own « Add to collection » button (a bookmark-button).
    "add-to-collection": [click("record-card bookmark-button button"), waitMs(700)],
    tabs: [clickEach("navbar-tabs [role='tab'], navbar-tabs tab", 700)],

    // Zone navigation. F6 cycles the page regions (the convention); only the search field has
    // combinations of its own, `Alt+<digit>` being reserved for the global navigation. Each state
    // reports where the focus landed, so a jump that silently does nothing shows up in the report.
    "zone-cycle-once": [
      key("F6"),
      evalJs(
        "(a => a && ((a.getAttribute('role') ?? a.tagName) + ' in ' + (a.closest('[data-page-zone]')?.dataset.pageZone ?? 'nowhere')))(document.activeElement)",
        "apres un F6 (attendu: la 1re zone, query -> INPUT)"
      )
    ],
    "zone-cycle-twice": [
      key("F6"),
      key("F6"),
      evalJs("document.activeElement?.closest('[data-page-zone]')?.dataset.pageZone", "apres deux F6 (attendu: la 2e zone presente)")
    ],
    // Wraps, as a cycle should: Shift+F6 from outside any zone enters by the LAST one.
    "zone-cycle-backwards": [
      keyWith("F6", SHIFT),
      evalJs("document.activeElement?.closest('[data-page-zone]')?.dataset.pageZone", "apres Shift+F6 (attendu: results, ou selection si la barre de selection est affichee)")
    ],
    // The search field has its own combinations, and Ctrl+K is the one that holds on every layout.
    "search-shortcut": [
      keyWith("KeyK", CTRL),
      evalJs(
        "(a => a && (a.tagName + ' in ' + (a.closest('[data-page-zone]')?.dataset.pageZone ?? 'nowhere')))(document.activeElement)",
        "apres Ctrl+K (attendu: INPUT in query)"
      )
    ],
    // The skip-link bar is the first thing Tab reaches, and its buttons are sr-only until focused.
    "zone-skip-links": [evalJs("document.querySelector('[aria-label] button[aria-keyshortcuts]')?.focus(), 1", "focus du 1er lien d'evitement")],
    // The shortcut help dialog, opened by its own shortcut.
    "shortcuts-help": [keyWith("Digit0", ALT), waitFor("dialog[open], [role='dialog']", 4000), waitMs(400)],
    // The global navigation family: Alt+N is New search, the home page (route /), from any page.
    "global-nav-shortcut": [keyWith("KeyN", ALT), waitMs(900), evalJs("location.hash", "apres Alt+N (attendu: #/)")],
    // A query with no result: no link may point at a zone that is not rendered.
    "no-results": [
      click(SEARCH_FIELD),
      type(SEARCH_FIELD, "zzqxwvpl"),
      key("Enter"),
      waitFor("noresult, div[role='alert']", 9000),
      evalJs("[...document.querySelectorAll('button[aria-keyshortcuts]')].length", "nombre de liens d'evitement a 0 resultat")
    ]
  },

  // The collections page: a grid of `collection-card`s, a grid/list switch, a filter field, a creation dialog and one detail
  // view per collection. Each state is replayed from a freshly loaded page, so none depends on another.
  "/collections": {
    ...DEFAULT_STATE,
    // The same collections as rows (`role="list"`), where the card's name and its two actions become one line.
    "list-view": [click(COLLECTIONS_LIST_VIEW), waitFor("collections-manager [role='list']", 4000), waitMs(300)],
    // A query that matches: the result count is an `aria-live` span that only exists once something is typed.
    "filtered": [click(COLLECTIONS_FILTER), type(COLLECTIONS_FILTER, "a"), waitFor("collections-manager span[aria-live='polite']", 4000), waitMs(300)],
    // A query with no match: the empty state replaces the grid.
    "no-match": [click(COLLECTIONS_FILTER), type(COLLECTIONS_FILTER, "zzqxwvpl"), waitFor("[data-testid='no-match']", 4000), waitMs(300)],
    // The dialog of the « New collection » button: focus must move into it and the page behind must not be reachable.
    "create-dialog": [click(COLLECTIONS_CREATE), waitFor("dialog[open], [role='dialog']", 4000), waitMs(400)],
    // One collection opened: its title is an `h2` and the cards (and so their headings) are gone.
    "detail": [click(COLLECTION_CARD_NAME), waitFor("collection-detail", 5000), waitMs(600)]
  },

  "/chat/new": DEFAULT_STATE,
  "/assistant": DEFAULT_STATE
};

/**
 * Selector proving the route is really rendered — not just `app-root` created.
 *
 * Without it, a re-navigation between two states is "ready" while the page is still an empty
 * shell: axe then finds nothing and the audit silently reports a clean page.
 */
export const READY_SELECTORS = {
  // The field is what a visitor of the home page comes for; the greeting and the pills arrive with it.
  "/": "search-box input[type='search']",
  // Result cards render as `<record-card>` / `<slide-card>`, never as `<article>`; `noresult` and
  // the error block are the two other legitimate outcomes of a search. Targeted by element name
  // rather than by the list's `aria-label`, which is translated and therefore not a stable hook.
  "/search": "record-card, slide-card, noresult, div[role='alert']",
  "/chat/new": "textarea, [contenteditable='true']",
  "/assistant": "textarea, [contenteditable='true']",
  // A card, or the empty state of an account with no collection: both are the page rendered.
  "/collections": "collection-card, collections-empty"
};

/**
 * The hash the audit actually visits for a route, when the bare route does not render the page.
 *
 * `/search` needs a query: since the empty-search gate, a search page whose query web service
 * refuses empty searches deliberately renders nothing but the search field — no results, no tabs,
 * no filters, no AI overview. Auditing that URL measures an empty page, and a criterion judged on
 * an empty page is not conformant, it is unmeasured.
 *
 * The route itself stays the grid's key; only the URL differs.
 */
export const AUDIT_HASHES = {
  "/search": "/search?q=sinequa"
};

export const auditHashForRoute = route => AUDIT_HASHES[route] ?? route;

/**
 * `agentHome` (`general.features`): "/" opens the chat and the search home page moves to "/home" (`AppModeService.searchHomeUrl`).
 * Auditing "/" on such a backend lands on /chat/new, where the search field never exists and the harness waits forever.
 * "/home" is the same page, so it shares the states and the ready selector of "/".
 */
STATES["/home"] = STATES["/"];
READY_SELECTORS["/home"] = READY_SELECTORS["/"];

export function readySelectorForRoute(pathname) {
  const exact = READY_SELECTORS[pathname];
  if (exact) return exact;
  // Never "/": every pathname starts with it, so it would answer for any route that has no entry of its own.
  const prefixMatch = Object.keys(READY_SELECTORS).find(route => route !== "/" && pathname.startsWith(route));
  return prefixMatch ? READY_SELECTORS[prefixMatch] : "app-root *";
}

/**
 * Returns the states for a route, falling back to the "default only" set for routes that have
 * no scenario declared yet — so the harness works on any URL from day one.
 */
export function statesForRoute(pathname) {
  const exact = STATES[pathname];
  if (exact) return exact;
  const prefixMatch = Object.keys(STATES).find(route => pathname.startsWith(route) && route !== "/");
  return prefixMatch ? STATES[prefixMatch] : DEFAULT_STATE;
}
