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
 * A keystroke with modifiers, for the Alt+0..5 zone shortcuts.
 *
 * `modifiers` is the CDP bitmask: Alt=1, Ctrl=2, Meta=4, Shift=8. The digit keys are named
 * `Digit0`..`Digit9` — the application matches shortcuts on `KeyboardEvent.code`, so that is what has
 * to be sent for the test to mean anything.
 */
export const keyWith = (keyName, modifiers) => ({ type: "key", key: keyName, modifiers });
export const ALT = 1;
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
    "sidebar-collapsed": [click("sidebar-trigger, [data-sidebar='trigger']"), waitMs(500)]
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

    // Zone shortcuts (Alt+1..5). Each state reports where the focus landed, so a jump that silently
    // does nothing shows up in the report rather than passing unnoticed.
    // Alt+1 and Alt+5 aim at an element INSIDE their zone (the field, the active row) rather than at
    // the container: reporting the closest zone is what tells us the jump landed in the right place.
    // Alt+3 does target its container.
    "zone-jump-query": [
      keyWith("Digit1", ALT),
      evalJs(
        "(a => a && (a.tagName + ' in ' + (a.closest('[data-search-zone]')?.dataset.searchZone ?? 'nowhere')))(document.activeElement)",
        "cible apres Alt+1 (attendu: INPUT in query)"
      )
    ],
    "zone-jump-filters": [keyWith("Digit3", ALT), evalJs("document.activeElement?.dataset?.searchZone ?? document.activeElement?.tagName", "cible apres Alt+3 (attendu: filters)")],
    "zone-jump-results": [
      keyWith("Digit5", ALT),
      evalJs(
        "(a => a && ((a.getAttribute('role') ?? a.tagName) + ' in ' + (a.closest('[data-search-zone]')?.dataset.searchZone ?? 'nowhere')))(document.activeElement)",
        "cible apres Alt+5 (attendu: gridcell in results)"
      )
    ],
    // From the active row, Tab enters the card's own controls and stays inside the zone — the grid
    // contract. Reports the focusable reached.
    "zone-jump-then-tab": [
      keyWith("Digit5", ALT),
      key("Tab"),
      evalJs(
        "(a => a && ((a.getAttribute('role') ?? a.tagName) + ' in ' + (a.closest('[data-search-zone]')?.dataset.searchZone ?? 'nowhere')))(document.activeElement)",
        "apres Alt+5 puis Tab (attendu: un controle de carte, toujours dans results)"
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
  "/assistant": DEFAULT_STATE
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
  "/assistant": "textarea, [contenteditable='true']"
};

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
