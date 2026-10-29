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

export const STATES = {
  "/home": {
    ...DEFAULT_STATE,
    "search-focus": [click("#autocomplete-anchor input, #autocomplete-anchor")],
    "autocomplete-open": [
      click("#autocomplete-anchor input, #autocomplete-anchor"),
      type("#autocomplete-anchor input", "sin"),
      waitFor("[role='listbox'], [ngcomboboxpopup], .autocomplete", 6000)
    ],
    tabs: [clickEach("[role='tab']", 600)],
    filters: [click("filters-bar button, filters-bar [role='button']"), waitMs(500)],
    // Un popover de filtre ouvert doit se refermer dès que le focus le quitte : un `popover="auto"`
    // natif ne se ferme qu'au clic extérieur ou sur Échap, et restait donc ouvert en tabulant.
    "filters-tab-away": [click("filters-bar button, filters-bar [role='button']"), waitMs(500), key("Tab"), waitMs(400)],
    "sidebar-collapsed": [click("sidebar-trigger, [data-sidebar='trigger']"), waitMs(500)],

    // Zone navigation, same mechanism as /search: F6 cycles the page regions, and only the search
    // field carries combinations of its own.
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
      evalJs("document.activeElement?.closest('[data-page-zone]')?.dataset.pageZone", "apres deux F6 (attendu: la 2e zone presente)")
    ],
    "zone-cycle-backwards": [
      keyWith("F6", SHIFT),
      evalJs("document.activeElement?.closest('[data-page-zone]')?.dataset.pageZone", "apres Shift+F6 (attendu: widgets)")
    ],
    "search-shortcut": [
      keyWith("KeyK", CTRL),
      evalJs(
        "(a => a && (a.tagName + ' in ' + (a.closest('[data-page-zone]')?.dataset.pageZone ?? 'nowhere')))(document.activeElement)",
        "apres Ctrl+K (attendu: INPUT in query)"
      )
    ],
    // The global navigation family. Alt+2 leaves /home, so it is checked by the resulting URL.
    "global-nav-shortcut": [keyWith("Digit2", ALT), waitMs(900), evalJs("location.hash", "apres Alt+2 (attendu: #/search)")]
  },

  // Angular renders a component with the exact tag written in the template, and the DOM lowercases
  // it without inserting dashes: `<SearchBar>` is `searchbar`, `<FilterButton>` is `filterbutton`,
  // `<Card>` is `card`. The kebab-case forms one would expect simply do not exist in the page.
  // Neither Mint nor the libraries ship a single `data-testid`, so roles and tag names are all we
  // have to drive the page with.
  "/search": {
    ...DEFAULT_STATE,
    "autocomplete-open": [
      click("#autocomplete-anchor input, searchbar input"),
      type("#autocomplete-anchor input, searchbar input", "sin"),
      waitFor("#search-suggestions, [role='listbox']", 6000)
    ],
    // The left drawer only exists when the query declares `position: 'left' | 'both'` facets; the
    // opening button is the only one carrying a <filter-icon>.
    "filters-drawer": [click(".main-column button:has(filter-icon)"), waitFor("aside-filters", 5000), waitMs(400)],
    // A drawer that only closes on `mouseleave` (search-all.html) has no keyboard equivalent:
    // tabbing away must not leave a half-open panel swallowing the focus.
    "filters-drawer-tab-away": [click(".main-column button:has(filter-icon)"), waitMs(600), key("Tab"), waitMs(400)],
    "facets-open": [click("filters-bar filterbutton button, filters-bar button[popovertarget]"), waitFor("[popover], [role='listbox']", 5000), waitMs(400)],
    "sort-open": [click("sort-selector button[selectTrigger], sort-selector button"), waitMs(600)],
    // Clicking a card both selects it and opens the preview column (selectArticle directive, on the
    // card's host element).
    "preview-open": [click("record-card"), waitFor("preview", 8000), waitMs(600)],
    "preview-tabs": [click("record-card"), waitFor("preview", 8000), clickEach("preview [role='tab'], preview tab", 700)],
    // Multi-selection is toggled by the card's checkbox, visually hidden but a real control.
    "result-multiselected": [click("record-card input[type='checkbox']"), waitMs(600)],
    tabs: [clickEach("navbar-tabs [role='tab'], navbar-tabs tab", 700)],
    "overview-on": [click("app-search-actions switch button, app-search-actions switch"), waitMs(900)],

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
      evalJs("document.activeElement?.closest('[data-page-zone]')?.dataset.pageZone", "apres Shift+F6 (attendu: results)")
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
    "zone-skip-links": [
      evalJs("document.querySelector('[aria-label] button[aria-keyshortcuts]')?.focus(), 1", "focus du 1er lien d'evitement")
    ],
    // The shortcut help dialog, opened by its own shortcut.
    "shortcuts-help": [keyWith("Digit0", ALT), waitFor("dialog[open]", 4000), waitMs(400)],
    // A query with no result: no link may point at a zone that is not rendered.
    "no-results": [
      click("#autocomplete-anchor input, searchbar input"),
      type("#autocomplete-anchor input, searchbar input", "zzqxwvpl"),
      key("Enter"),
      waitFor("noresult, div[role='alert']", 9000),
      evalJs("[...document.querySelectorAll('button[aria-keyshortcuts]')].length", "nombre de liens d'evitement a 0 resultat")
    ]
  },

  "/chat/new": DEFAULT_STATE,
  "/assistant": DEFAULT_STATE,

  // The four library pages. Each opens its sort menu (the header card clips, so a menu that cannot
  // open over its edge would show up here); the collections also open the new collection form.
  "/widgets/recent-searches": { ...DEFAULT_STATE, "sort-open": [click("library-page [role='combobox'], library-page select-menu button"), waitFor("[role='listbox']", 4000)] },
  "/widgets/saved-searches": { ...DEFAULT_STATE, "sort-open": [click("library-page [role='combobox'], library-page select-menu button"), waitFor("[role='listbox']", 4000)] },
  "/widgets/bookmarks": DEFAULT_STATE,
  "/widgets/collections": {
    ...DEFAULT_STATE,
    "sort-open": [click("library-page [role='combobox'], library-page select-menu button"), waitFor("[role='listbox']", 4000)],
    creating: [click("[toolbar-actions]"), waitFor("#new-collection-name", 4000)]
  }
};

/**
 * Selector proving the route is really rendered — not just `app-root` created.
 *
 * Without it, a re-navigation between two states is "ready" while the page is still an empty
 * shell: axe then finds nothing and the audit silently reports a clean page.
 */
export const READY_SELECTORS = {
  "/home": "widgets-tabs [role='tab'], search-with-autocomplete input",
  // Result cards render as `<record-card>` / `<slide-card>`, never as `<article>`; `noresult` and
  // the error block are the two other legitimate outcomes of a search. Targeted by element name
  // rather than by the list's `aria-label`, which is translated and therefore not a stable hook.
  "/search": "record-card, slide-card, noresult, div[role='alert']",
  "/chat/new": "textarea, [contenteditable='true']",
  "/assistant": "textarea, [contenteditable='true']",
  // The library pages: their heading is rendered once the page is there (before it, only the shell).
  "/widgets": "library-page h1"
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

export function readySelectorForRoute(pathname) {
  const exact = READY_SELECTORS[pathname];
  if (exact) return exact;
  const prefixMatch = Object.keys(READY_SELECTORS).find(route => pathname.startsWith(route));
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
