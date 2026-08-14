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

  "/search": {
    ...DEFAULT_STATE,
    "facets-open": [click("filters-bar button, filters-bar [role='button']"), waitMs(500)],
    "result-selected": [click("[data-testid='result'] input[type='checkbox'], article input[type='checkbox']"), waitMs(500)]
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
  "/search": "article, [data-testid='result'], .no-results",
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
