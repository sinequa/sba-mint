/**
 * The scenes a re-verification visits, and the measurements each one takes.
 *
 * A scene is a freshly loaded page plus a short sequence of actions, so the criteria that only
 * exist in an interactive state (an open suggestion list, an open filter list, the user menu) get
 * measured where they live. Every scene reports whether it was actually reached — a criterion
 * judged on a scene that never opened would be a fabricated verdict.
 */

import { ACTIVE_ELEMENT, ADVANCED_PANEL, CONTENT_LANGUAGE, OVERLAY_COUNT, RING_AT_FOCUS, SNAPSHOT, TABLIST_PATTERN, TEXT_SPACING } from "./rgaa-probes.mjs";
import { gotoState, keyboardWalk, pressKey, runAxe, sleep, waitForSelector } from "./cdp-a11y.mjs";

const MOD_ALT = 1;
const MOD_SHIFT = 8;
const MOD_CTRL = 2;

/**
 * The sidebar's collapsed/expanded state comes from persisted user settings, so a throwaway Edge
 * profile can land on either one. Collapsed, the branding is a CSS background and the navigation
 * labels are `sr-only` — a different page from the one the auditor judged. Every scene therefore
 * starts from the expanded sidebar, and says so in the report.
 */
// galactik's sidebar marks its <aside> with data-collapsed (present = collapsed); older builds used
// data-state on <sidebar>. The first form is read first: with only the second, the state read null
// and the collapsed-sidebar scene was skipped.
const sidebarState = cdp =>
  cdp.evaluate(
    "(() => { const a = document.querySelector('sidebar aside'); if (a) return a.hasAttribute('data-collapsed') ? 'collapsed' : 'expanded'; return document.querySelector('sidebar')?.getAttribute('data-state') ?? document.querySelector('[data-state][data-collapsible]')?.getAttribute('data-state') ?? null; })()"
  );

/**
 * Clicks the sidebar's toggle — its inner `<button>`, explicitly.
 *
 * `querySelectorAll` returns document order, not selector order, so a list starting with
 * `sidebar-trigger button` still hands back the `<sidebar-trigger>` custom element first, and
 * clicking that wrapper does nothing at all.
 */
const clickSidebarToggle = cdp =>
  cdp.evaluate(`(() => {
    const seen = el => el.getBoundingClientRect().width > 0;
    // button[sidebarTrigger]: Mint puts the directive on a plain button, so no sidebar-trigger element
    // and no data-sidebar attribute exists to be found. (No backticks here: this is a template literal.)
    const trigger =
      [...document.querySelectorAll('button[sidebarTrigger]')].find(seen) ??
      [...document.querySelectorAll('sidebar-trigger button')].find(seen) ??
      [...document.querySelectorAll('[data-sidebar=trigger] button')].find(seen) ??
      [...document.querySelectorAll('[data-sidebar=trigger]')].find(seen);
    trigger?.click();
    return !!trigger;
  })()`);

async function expandSidebar(cdp) {
  const before = await sidebarState(cdp);
  if (before !== "collapsed") return { was: before, expanded: before === "expanded", clicked: false };
  await clickSidebarToggle(cdp);
  await sleep(800);
  const after = await sidebarState(cdp);
  return { was: before, expanded: after === "expanded", clicked: true };
}

/**
 * Walks the page with real Tab presses, reading the focus ring after each one.
 *
 * The Tab has to be a real keystroke: `:focus-visible` is what carries the ring, and it does not
 * apply to a scripted `focus()`.
 */
// 70 stops, not 45: on /search the result grid's cells sit late in the order, and a walk that stopped
// short simply never measured them — which made RGAA 10.7 conformant by lack of coverage rather than
// by merit. The cells are exactly where the low-contrast ring lives.
async function focusRingWalk(cdp, maxStops = 70) {
  await cdp.evaluate("document.activeElement?.blur?.(), 1");
  const stops = [];
  const seen = new Set();
  for (let i = 0; i < maxStops; i++) {
    await pressKey(cdp, "Tab");
    const stop = await cdp.evaluate(RING_AT_FOCUS);
    if (stop.body) {
      if (stops.length) break; // cycled back out through the browser chrome
      continue;
    }
    if (seen.has(stop.path)) {
      stops.push({ ...stop, repeat: true });
      if (stops.filter(s => s.repeat).length > 3) break;
      continue;
    }
    seen.add(stop.path);
    stops.push(stop);
  }
  return stops;
}

/**
 * Proves the arrows move between the tabs of a tablist — the other half of the roving-tabindex
 * pattern. Without it, "one tab in the tab order" could not be told from "the other tabs are
 * unreachable", which is exactly the failure the audit reported.
 */
async function arrowsMoveWithinTablist(cdp) {
  const orientation = await cdp.evaluate("document.querySelector('[role=tablist]')?.getAttribute('aria-orientation') ?? null");
  if (orientation === null) return { reached: false, why: "aucune liste d'onglets sur cet état" };
  const forward = orientation === "vertical" ? "ArrowDown" : "ArrowRight";
  const backward = orientation === "vertical" ? "ArrowUp" : "ArrowLeft";

  /** Focuses the active tab and confirms the focus really landed on it before any key is sent. */
  const focusActiveTab = async () => {
    const landed = await cdp.evaluate(`(() => {
      const tabs = [...document.querySelectorAll('[role=tablist] [role=tab]')];
      const tab = tabs.find(t => t.getAttribute('aria-selected') === 'true') ?? tabs[0];
      if (!tab) return null;
      tab.focus();
      return document.activeElement === tab ? (tab.textContent || '').replace(/\\s+/g, ' ').trim().slice(0, 40) : null;
    })()`);
    await sleep(400); // Angular can re-render the row between the focus and the keystroke
    return landed;
  };

  // A single lost keystroke must never become an RGAA verdict: the sequence is replayed before
  // concluding that the arrows do nothing. Two sibling tabs share the same CSS path, so the
  // accessible name is what tells them apart.
  const attempts = [];
  for (let attempt = 0; attempt < 2; attempt++) {
    const from = await focusActiveTab();
    if (!from) {
      attempts.push({ failedToFocus: true });
      continue;
    }
    const before = await cdp.evaluate(ACTIVE_ELEMENT);
    for (const key of [forward, orientation === "vertical" ? "ArrowRight" : "ArrowDown"]) {
      await pressKey(cdp, key);
      await sleep(400);
      const after = await cdp.evaluate(ACTIVE_ELEMENT);
      if (after.name !== before.name && after.role === "tab") {
        await pressKey(cdp, key === forward ? backward : key === "ArrowDown" ? "ArrowUp" : "ArrowLeft");
        await sleep(400);
        const back = await cdp.evaluate(ACTIVE_ELEMENT);
        return {
          reached: true,
          from,
          orientation,
          key,
          attempt: attempt + 1,
          before: before.name,
          afterRight: after.name,
          afterLeft: back.name,
          moves: true,
          returns: back.name === before.name
        };
      }
      attempts.push({ key, from, stayedOn: after.name, role: after.role });
    }
  }
  return { reached: true, orientation, moves: false, attempts, before: attempts[0]?.from ?? null, afterRight: attempts[0]?.stayedOn ?? null };
}

const click = async (cdp, selector) =>
  cdp.evaluate(`(() => {
    const el = document.querySelector(${JSON.stringify(selector)});
    if (!el) return false;
    el.scrollIntoView({ block: 'center' });
    el.click();
    return true;
  })()`);

const typeInto = async (cdp, selector, value) => {
  const focused = await cdp.evaluate(`(() => {
    const el = document.querySelector(${JSON.stringify(selector)});
    if (!el) return false;
    el.focus();
    return true;
  })()`);
  if (!focused) return false;
  for (const char of value) {
    await cdp.send("Input.dispatchKeyEvent", { type: "keyDown", text: char, key: char });
    await cdp.send("Input.dispatchKeyEvent", { type: "keyUp", key: char });
    await sleep(70);
  }
  await sleep(700);
  return true;
};

const SEARCH_INPUT = "search-box input[type='search'], search-box input";
// The component's selector is `sidebar-user-menu-content`, not `sidebar-user-menu`: the class is
// `SidebarUserMenuComponent` but Angular renders the tag the selector declares, and a scene keyed on
// the class name silently never opens.
const USER_MENU_TRIGGER = "sidebar-user-menu-content button, sidebar-user-menu button";

/**
 * The language combobox names languages in their own tongue, and that is what has to be matched.
 *
 * Kept here rather than inside the scene because it is read twice: once to choose a language that
 * differs from the one in place, once to put that one back afterwards.
 */
const LANGUAGE_LABELS = { en: "English", fr: "Français", de: "Deutsch" };

/**
 * Reloads the page as a French browser would see it, and reads back the language code and title.
 *
 * This is RGAA 8.4's second half, and the one the audit actually wrote down: « le code langue doit
 * être le même que celui du navigateur par défaut ». `setLocaleOverride` moves `navigator.language`
 * and `Intl`, `setUserAgentOverride` moves the `Accept-Language` header — an app can read either, so
 * both are set, and both are always undone.
 */
async function measureWithFrenchBrowser(cdp, url, readySelector, authTimeout = 60_000) {
  const userAgent = await cdp.evaluate("navigator.userAgent");
  try {
    await cdp.send("Emulation.setLocaleOverride", { locale: "fr-FR" }).catch(() => {});
    await cdp.send("Emulation.setUserAgentOverride", { userAgent, acceptLanguage: "fr-FR,fr;q=0.9" });
    await gotoState(cdp, url, readySelector, authTimeout);
    return {
      navigatorLanguage: await cdp.evaluate("navigator.language"),
      lang: await cdp.evaluate("document.documentElement.lang"),
      title: await cdp.evaluate("document.title"),
      sampleLabels: await cdp.evaluate(
        "[...document.querySelectorAll('nav a, [role=tab], h1')].slice(0, 6).map(el => (el.textContent||'').replace(/\\s+/g,' ').trim().slice(0,40)).filter(Boolean)"
      )
    };
  } catch (error) {
    return { failed: error.message };
  } finally {
    await cdp.send("Emulation.setLocaleOverride", {}).catch(() => {});
    await cdp.send("Emulation.setUserAgentOverride", { userAgent, acceptLanguage: "en-US,en;q=0.9" }).catch(() => {});
  }
}

/** Emulates a viewport, runs `probe`, then always restores the real one. */
async function underViewport(cdp, { width, height }, probe) {
  await cdp.send("Emulation.setDeviceMetricsOverride", { width, height, deviceScaleFactor: 1, mobile: false });
  await sleep(900);
  try {
    return await probe();
  } finally {
    await cdp.send("Emulation.clearDeviceMetricsOverride");
    await sleep(400);
  }
}

/**
 * Accessible-name labels of every visible control, for 10.4: what a reader can still operate.
 * Compared by label rather than by node, because a control moved into a menu at a narrow width is
 * still there — it is the label that vanishing proves lost.
 */
const controlsProbe = `(() => {
  const labelOf = el => (el.getAttribute('aria-label') || el.innerText || el.getAttribute('title') || '').replace(/\\s+/g, ' ').trim();
  const shown = el => {
    const r = el.getBoundingClientRect();
    const st = getComputedStyle(el);
    return r.width > 0 && r.height > 0 && st.visibility !== 'hidden' && st.display !== 'none';
  };
  return [...new Set([...document.querySelectorAll('button, a[href], [role=button], [role=tab], [role=menuitem]')].filter(shown).map(labelOf).filter(Boolean))];
})()`;

/**
 * The closed controls that open something else at a narrow width: the sidebar's drawer, a "more tabs"
 * menu, a disclosure. 10.4 opens each one to read what it holds.
 */
const disclosureTriggersProbe = `(() => {
  const labelOf = el => (el.getAttribute('aria-label') || el.innerText || el.getAttribute('title') || '').replace(/\\s+/g, ' ').trim();
  const shown = el => {
    const r = el.getBoundingClientRect();
    const st = getComputedStyle(el);
    return r.width > 0 && r.height > 0 && st.visibility !== 'hidden' && st.display !== 'none';
  };
  const labels = [...document.querySelectorAll('button, [role=button]')]
    .filter(shown)
    .filter(el => el.getAttribute('aria-expanded') === 'false' || el.hasAttribute('aria-haspopup') || el.hasAttribute('aria-controls') || el.hasAttribute('popovertarget')
      || /barre latérale|sidebar|filtre|filter|menu|onglet|tabs|plus|more/i.test(labelOf(el)))
    .map(labelOf)
    .filter(label => label && !/^(fermer|close)/i.test(label));
  return [...new Set(labels)].slice(0, 12);
})()`;

/** Text of every visible heading and disclosure summary: where an entry reappears as a section title. */
const visibleHeadingsProbe = `(() => {
  const shown = el => {
    const r = el.getBoundingClientRect();
    const st = getComputedStyle(el);
    return r.width > 0 && r.height > 0 && st.visibility !== 'hidden' && st.display !== 'none';
  };
  return [...new Set([...document.querySelectorAll('h1, h2, h3, h4, h5, h6, [role=heading], summary')]
    .filter(shown)
    .map(el => (el.innerText || '').replace(/\\s+/g, ' ').trim())
    .filter(Boolean))];
})()`;

/**
 * 10.4 — a control that vanishes at 200 % is not lost if opening a trigger brings it back under the
 * same name: the sidebar becomes a drawer, overflowing tabs move into a menu. Compared against the
 * expanded sidebar at 100 %, the drawer's entries all read as lost, which is what the first version of
 * this probe reported on every page.
 *
 * Opens each trigger found at the narrow width, reads the controls, closes it again, and returns every
 * label seen. Run it with the narrow viewport still applied and last in its scene: it changes the page.
 */
async function controlsReachableByDisclosure(cdp) {
  const seen = new Set();
  // A tab list that stops being a tab list at a narrow width (stacked sections) still offers each entry, as the
  // heading of its section: read those too.
  for (const text of await cdp.evaluate(visibleHeadingsProbe)) seen.add(text);
  // The sidebar's drawer goes last: it is modal, and a drawer that Escape did not close would leave
  // every trigger visited after it inert.
  const isSidebar = label => /barre latérale|sidebar/i.test(label);
  const triggers = (await cdp.evaluate(disclosureTriggersProbe)).sort((a, b) => Number(isSidebar(a)) - Number(isSidebar(b)));
  for (const label of triggers) {
    const clicked = await cdp.evaluate(`(() => {
      const labelOf = el => (el.getAttribute('aria-label') || el.innerText || el.getAttribute('title') || '').replace(/\\s+/g, ' ').trim();
      const el = [...document.querySelectorAll('button, [role=button]')].find(e => labelOf(e) === ${JSON.stringify(label)} && e.getBoundingClientRect().width > 0);
      if (!el) return false;
      el.click();
      return true;
    })()`);
    if (!clicked) continue;
    await sleep(2200);
    for (const found of await cdp.evaluate(controlsProbe)) seen.add(found);
    for (const text of await cdp.evaluate(visibleHeadingsProbe)) seen.add(text);
    await pressKey(cdp, "Escape");
    await sleep(300);
    await pressKey(cdp, "Escape");
    await sleep(300);
  }
  return [...seen];
}

const overflowProbe = `({
  scrollWidth: document.documentElement.scrollWidth,
  clientWidth: document.documentElement.clientWidth,
  scrollHeight: document.documentElement.scrollHeight,
  clientHeight: document.documentElement.clientHeight,
  visibleText: document.body.innerText.replace(/\\s+/g, ' ').trim().length,
  offenders: [...document.querySelectorAll('body *')]
    .filter(el => el.getBoundingClientRect().right > document.documentElement.clientWidth + 16)
    .slice(0, 8)
    .map(el => el.tagName.toLowerCase() + (typeof el.className === 'string' && el.className.trim() ? '.' + el.className.trim().split(/\\s+/).slice(0, 2).join('.') : ''))
})`;

/*
 * The surfaces of the Lexiq shell, read from the sources of Mint and of @sinequa/atomic-angular 2.9.1-dev.1 — see
 * the three scenes that use them (search-box-tabs, history-panel, quick-filters). Neither Mint nor the libraries ship a
 * `data-testid`: a hook is a tag name, a role, or an attribute that is itself a contract (the shortcut of a sidebar
 * entry, owned by src/core/navigation-shortcuts.ts, does not change with the language).
 * (No backticks in the probes below: they are template literals.)
 */

/** The tab list of the search field's popup: the only one that carries a star (the Saved tab). */
const SEARCH_BOX_TABLIST = "[role='tablist']:has(star-icon)";

const SEARCH_BOX_TABS_PROBE = `(() => {
  const clean = el => (el.textContent || '').replace(/\\s+/g, ' ').trim();
  const list = document.querySelector(${JSON.stringify(SEARCH_BOX_TABLIST)});
  if (!list) return null;
  // The tab panel is the sibling that follows the tabs, inside the same card.
  const panel = [...document.querySelectorAll('[role=tabpanel]')].find(p => p.parentElement?.contains(list)) ?? null;
  const box = panel ? panel.querySelector('[role=listbox]') : null;
  const field = document.querySelector('search-box input[type=search], search-box input');
  return {
    tablist: { label: list.getAttribute('aria-label'), orientation: list.getAttribute('aria-orientation') },
    tabs: [...list.querySelectorAll('[role=tab]')].map(tab => ({
      name: clean(tab),
      selected: tab.getAttribute('aria-selected'),
      tabindex: tab.getAttribute('tabindex'),
      controls: tab.getAttribute('aria-controls')
    })),
    panel: panel ? { label: panel.getAttribute('aria-label'), id: panel.id || null } : null,
    listbox: box
      ? {
          label: box.getAttribute('aria-label'),
          options: box.querySelectorAll('[role=option]').length,
          enabledOptions: box.querySelectorAll('[role=option]:not([aria-disabled=true])').length
        }
      : null,
    field: field
      ? {
          role: field.getAttribute('role'),
          expanded: field.getAttribute('aria-expanded'),
          controls: field.getAttribute('aria-controls'),
          activedescendant: field.getAttribute('aria-activedescendant'),
          describedby: field.getAttribute('aria-describedby')
        }
      : null
  };
})()`;

/** The History entry of the sidebar (a button: it opens a panel) and the panel beside the sidebar. */
const HISTORY_ENTRY = "app-sidebar button[sidebaritem][aria-keyshortcuts='Alt+S']";
const HISTORY_FAVORITES = "history-panel toggle[value='favorites'], history-panel [value='favorites']";

const HISTORY_PROBE = `(() => {
  const clean = el => (el.textContent || '').replace(/\\s+/g, ' ').trim().slice(0, 60);
  const shown = el => { const r = el.getBoundingClientRect(); return r.width > 1 && r.height > 1; };
  const entry = document.querySelector(${JSON.stringify(HISTORY_ENTRY)});
  const aside = document.querySelector('history-panel aside');
  const sheet = document.querySelector('history-panel [role=dialog], history-panel dialog');
  const panel = aside ?? sheet;
  const rows = panel ? [...panel.querySelectorAll('li')] : [];
  const main = document.querySelector('main');
  return {
    entry: entry
      ? { tag: entry.tagName.toLowerCase(), name: clean(entry), expanded: entry.getAttribute('aria-expanded'), keyshortcuts: entry.getAttribute('aria-keyshortcuts') }
      : null,
    // Desktop: an <aside> that is inert and aria-hidden while closed. Mobile: a sheet.
    form: aside ? 'aside' : sheet ? 'sheet' : null,
    label: panel ? panel.getAttribute('aria-label') : null,
    ariaHidden: aside ? aside.getAttribute('aria-hidden') : null,
    inert: aside ? aside.hasAttribute('inert') : null,
    open: !!panel && shown(panel) && !(aside && (aside.hasAttribute('inert') || aside.getAttribute('aria-hidden') === 'true')),
    width: panel ? Math.round(panel.getBoundingClientRect().width) : null,
    // The panel pushes the page aside rather than covering it: the left edge of <main> moves when it opens.
    mainLeft: main ? Math.round(main.getBoundingClientRect().left) : null,
    heading: panel && panel.querySelector('h2') ? clean(panel.querySelector('h2')) : null,
    switch: panel && panel.querySelector('togglegroup') ? { label: panel.querySelector('togglegroup').getAttribute('aria-label') } : null,
    toggles: panel ? [...panel.querySelectorAll('toggle[value], [value][aria-pressed]')].map(t => ({ value: t.getAttribute('value'), name: clean(t), pressed: t.getAttribute('aria-pressed') })) : [],
    groups: panel ? [...panel.querySelectorAll('h3')].map(clean) : [],
    rows: rows.length,
    firstRowControls: rows.length
      ? [...rows[0].querySelectorAll('button')].map(b => ({ name: b.getAttribute('aria-label') || clean(b), pressed: b.getAttribute('aria-pressed') }))
      : [],
    emptyText: panel && !rows.length ? clean(panel).slice(0, 120) : null,
    unnamedButtons: panel ? [...panel.querySelectorAll('button')].filter(b => !(b.getAttribute('aria-label') || b.textContent || '').trim()).length : null
  };
})()`;

/** The Quick Filters pill (it leads the filters bar), its native popover, and a row of its list. */
const QUICK_FILTERS_PILL = "quick-filters button[aria-haspopup='dialog']";
const QUICK_FILTERS_OPEN = "quick-filters [popover]:popover-open";
const QUICK_FILTERS_ROW = "quick-filters [popover] [role='option']";

const QUICK_FILTERS_PROBE = `(() => {
  const clean = el => (el.textContent || '').replace(/\\s+/g, ' ').trim().slice(0, 60);
  const shown = el => { const r = el.getBoundingClientRect(); return r.width > 1 && r.height > 1; };
  const pill = document.querySelector(${JSON.stringify(QUICK_FILTERS_PILL)});
  const popover = document.querySelector('quick-filters [popover]');
  const open = !!popover && popover.matches(':popover-open');
  // The hover card of a row: a floating element in the top layer, described as a tooltip.
  const card = [...document.querySelectorAll('[role=tooltip]')].find(shown) ?? null;
  return {
    pill: pill
      ? { name: clean(pill), expanded: pill.getAttribute('aria-expanded'), haspopup: pill.getAttribute('aria-haspopup'), popovertarget: pill.getAttribute('popovertarget') }
      : null,
    open,
    popover: popover ? { role: popover.getAttribute('role'), label: popover.getAttribute('aria-label'), id: popover.id || null } : null,
    search: open ? !!popover.querySelector('input') : null,
    list: open && popover.querySelector('[role=listbox]') ? popover.querySelector('[role=listbox]').getAttribute('aria-label') : null,
    rows: open ? popover.querySelectorAll('[role=option]').length : 0,
    empty: open && !popover.querySelector('[role=option]') ? clean(popover).slice(0, 120) : null,
    card: card ? { role: card.getAttribute('role'), text: clean(card) } : null
  };
})()`;

/**
 * 12.3 — the sidebar's destinations and the site map's tree, read the same way so they can be compared.
 * The label is the visible one: a trailing parenthesis ("(nouvelle fenêtre)") is the new-window
 * announcement, not part of the name.
 */
const SIDEBAR_ENTRIES_PROBE = `(() => {
  const clean = el => (el ? el.innerText : '').split(/\\s+/).join(' ').replace(/ ?\\([^)]*\\)$/, '').trim();
  return [...document.querySelectorAll('app-sidebar [sidebaritem]')].map(el => {
    const href = el.getAttribute('href');
    const popover = el.hasAttribute('popovertarget');
    return {
      label: clean(el.querySelector('[sidebaritemlabel]') || el),
      href,
      popover,
      // History is a button that opens a panel, and Workspaces a disabled one: actions, not destinations.
      action: el.tagName === 'BUTTON',
      disabled: el.hasAttribute('disabled') || el.getAttribute('aria-disabled') === 'true',
      expanded: el.getAttribute('aria-expanded'),
      keyshortcuts: el.getAttribute('aria-keyshortcuts'),
      // The widgets group is gone from the sidebar (and the widgets pages with it); kept for the verdict's shape.
      widget: false
    };
  });
})()`;

const SITEMAP_PROBE = `(() => {
  const clean = el => (el ? el.innerText : '').split(/\\s+/).join(' ').replace(/ ?\\([^)]*\\)$/, '').trim();
  const nav = document.querySelector('app-sitemap nav');
  if (!nav) return null;
  const walk = ul => [...ul.children].map(li => {
    const a = li.querySelector(':scope > a');
    const sub = li.querySelector(':scope > ul');
    return {
      label: clean(a),
      href: a && a.getAttribute('href'),
      newWindow: !!a && a.target === '_blank',
      announced: !!a && /\\([^)]*\\)\\s*$/.test(a.innerText.trim()),
      icon: !!a && !!a.querySelector('svg'),
      children: sub ? walk(sub) : []
    };
  });
  const root = nav.querySelector('ul');
  return { tree: root ? walk(root) : [], headings: nav.querySelectorAll('h1, h2, h3, h4, h5, h6').length };
})()`;

export const SCENES = [
  {
    id: "default",
    routes: ["/", "/search"],
    actions: [],
    async measure(cdp, { axeSource, keyboardStops }) {
      const sidebar = await expandSidebar(cdp);
      const snapshot = await cdp.evaluate(SNAPSHOT);
      const axe = await runAxe(cdp, axeSource);
      const keyboard = await keyboardWalk(cdp, keyboardStops);
      const focusRing = await focusRingWalk(cdp);
      return { sidebar, snapshot, axe, keyboard, focusRing };
    }
  },

  {
    id: "tablist-keyboard",
    routes: ["/", "/search"],
    /*
     * 12.8, la moitié clavier de la liste d'onglets — dans sa propre scène, sur une page qui vient de
     * charger.
     *
     * Mesurée à la fin de l'état `default`, après le dépliage du panneau, le relevé complet et le scan
     * axe, elle rapportait « les flèches ne font rien » sur quatre tentatives, là où la même séquence
     * sur une page fraîche réussit trois fois sur trois. Une interaction clavier se mesure donc avant
     * que quoi que ce soit d'autre n'ait touché la page : c'est le seul contexte où le résultat veut
     * dire quelque chose.
     */
    async measure(cdp) {
      const tablists = await cdp.evaluate(TABLIST_PATTERN);
      if (!tablists.length) return { reached: false, why: "aucune liste d'onglets sur cet état" };
      return { reached: true, tablists, tabArrows: await arrowsMoveWithinTablist(cdp) };
    }
  },

  {
    id: "sidebar-collapsed",
    routes: ["/", "/search"],
    // The audit's images and contrast findings were about the sidebar; its collapsed form is a
    // different rendering (CSS-background branding, sr-only labels) and deserves its own reading.
    async measure(cdp) {
      if ((await sidebarState(cdp)) !== "collapsed") {
        if (!(await clickSidebarToggle(cdp))) return { reached: false, why: "déclencheur du panneau latéral introuvable" };
        await sleep(800);
      }
      const now = await sidebarState(cdp);
      if (now !== "collapsed") return { reached: false, why: `le panneau latéral est resté « ${now} »` };
      return { reached: true, snapshot: await cdp.evaluate(SNAPSHOT) };
    }
  },

  {
    id: "sitemap",
    routes: ["/", "/search"],
    /*
     * 12.3 — is the site map the sidebar's double?
     *
     * The sidebar is read first, expanded, on the route under test; the site map is then opened by
     * the router (a hash change keeps the session) and read the same way. What is compared is what
     * the auditor named: the same label for the same entry, in the same order, the widgets under
     * "Search" (the sidebar shows them only there), and no heading of a group of its own.
     */
    async measure(cdp) {
      await expandSidebar(cdp);
      const sidebarEntries = await cdp.evaluate(SIDEBAR_ENTRIES_PROBE);
      await cdp.evaluate("location.hash = '#/sitemap', 1");
      if (!(await waitForSelector(cdp, "app-sitemap nav a", 8000)))
        return { reached: false, why: "la page « plan du site » (#/sitemap) ne s'affiche pas", sidebarEntries };
      await sleep(300);
      const sitemap = await cdp.evaluate(SITEMAP_PROBE);
      return sitemap ? { reached: true, sidebarEntries, sitemap } : { reached: false, why: "aucun <nav> dans la page plan du site", sidebarEntries };
    }
  },

  {
    id: "layout-stress",
    routes: ["/", "/search", "/chat/new"],
    actions: [],
    // Every probe here mutates the page or the viewport, so the scene is visited on its own and
    // each measurement restores what it changed before the next one runs.
    async measure(cdp) {
      const textSpacing = await cdp.evaluate(TEXT_SPACING);

      const zoom200 = await cdp.evaluate(`(() => {
        const previous = document.documentElement.style.fontSize;
        document.documentElement.style.fontSize = '200%';
        return new Promise(done => setTimeout(() => {
          const result = ${overflowProbe};
          document.documentElement.style.fontSize = previous;
          done(result);
        }, 700));
      })()`);

      // 10.4: browser zoom to 200 % is a 640 px viewport on a 1280 px screen. Font-size alone keeps
      // the desktop layout, so it cannot prove a control disappears behind a breakpoint.
      const controls100 = await cdp.evaluate(controlsProbe);
      const controls200 = await underViewport(cdp, { width: 640, height: 800 }, () => cdp.evaluate(controlsProbe));
      const zoomControls = {
        before: controls100.length,
        after: controls200.length,
        lost: controls100.filter(label => !controls200.includes(label)),
        before100: controls100,
        after200: controls200,
        reachable: []
      };

      // 10.2 / 10.3: with the stylesheets off, the informative content must still be there and
      // still make sense in source order.
      const noCss = await cdp.evaluate(`(() => {
        const sheets = [...document.styleSheets];
        const previous = sheets.map(s => s.disabled);
        sheets.forEach(s => { try { s.disabled = true; } catch {} });
        return new Promise(done => setTimeout(() => {
          const body = document.body;
          const result = {
            visibleTextLength: body.innerText.replace(/\\s+/g, ' ').trim().length,
            firstWords: body.innerText.replace(/\\s+/g, ' ').trim().slice(0, 200),
            headings: [...document.querySelectorAll('h1,h2,h3')].map(h => (h.textContent || '').trim().slice(0, 50)).filter(Boolean),
            // 10.2: a control whose only label is an aria-label or an icon loses every visual
            // clue once the stylesheets are off — sr-only text, by contrast, becomes visible.
            iconOnlyControls: [...document.querySelectorAll('button, a[href], [role=button]')]
              .filter(el => {
                const r = el.getBoundingClientRect();
                // A control inside a closed <details> is not shown, whatever its stale box says.
                const closed = el.closest('details:not([open])');
                if (closed && !closed.querySelector(':scope > summary')?.contains(el)) return false;
                return r.width > 0 && r.height > 0 && !(el.innerText || '').trim() && !el.querySelector('img[alt]:not([alt=""])');
              })
              .map(el => (el.getAttribute('aria-label') || el.getAttribute('title') || '(sans nom)').trim().slice(0, 50)),
            images: document.querySelectorAll('img').length,
            // Content that only exists as a CSS background or a CSS \`content\` disappears here.
            imagesWithoutSrc: [...document.querySelectorAll('img')].filter(i => !i.getAttribute('src')).length
          };
          sheets.forEach((s, i) => { try { s.disabled = previous[i]; } catch {} });
          done(result);
        }, 700));
      })()`);

      const reflow320 = await underViewport(cdp, { width: 320, height: 800 }, () => cdp.evaluate(overflowProbe));
      const height256 = await underViewport(cdp, { width: 1280, height: 256 }, () => cdp.evaluate(overflowProbe));
      const landscape = await underViewport(cdp, { width: 800, height: 360 }, () => cdp.evaluate(overflowProbe));
      const portrait = await underViewport(cdp, { width: 360, height: 800 }, () => cdp.evaluate(overflowProbe));

      // 13.9: an orientation lock is a media query that hides content in one orientation.
      const orientationLocks = await cdp.evaluate(`(() => {
        const locks = [];
        for (const sheet of document.styleSheets) {
          let rules;
          try { rules = sheet.cssRules; } catch { continue; }
          for (const rule of rules ?? []) {
            if (rule.media && /orientation/.test(rule.conditionText ?? rule.media.mediaText ?? '')) {
              locks.push((rule.conditionText ?? rule.media.mediaText).slice(0, 120));
            }
          }
        }
        return locks.slice(0, 10);
      })()`);

      // Last, because it opens menus and drawers: a control that left the page at 200 % is only lost if
      // no trigger brings it back (see controlsReachableByDisclosure).
      if (zoomControls.lost.length) {
        zoomControls.reachable = await underViewport(cdp, { width: 640, height: 800 }, () => controlsReachableByDisclosure(cdp));
      }

      return { textSpacing, zoom200, zoomControls, noCss, reflow320, height256, landscape, portrait, orientationLocks };
    }
  },

  {
    id: "autocomplete",
    routes: ["/", "/search"],
    // 10.13: additional content shown on focus must be dismissable without moving focus or pointer,
    // and must not linger once the focus leaves it.
    async measure(cdp) {
      const typed = await typeInto(cdp, SEARCH_INPUT, "sin");
      if (!typed) return { reached: false, why: "champ de recherche introuvable" };
      await sleep(900);
      const opened = await cdp.evaluate(OVERLAY_COUNT);
      const snapshot = await cdp.evaluate(SNAPSHOT);

      await pressKey(cdp, "Escape");
      await sleep(600);
      const afterEscape = await cdp.evaluate(OVERLAY_COUNT);
      const focusAfterEscape = await cdp.evaluate(ACTIVE_ELEMENT);

      // Re-open, then tab away: a native `popover="auto"` only closes on outside click or Escape,
      // so it used to stay open behind the focus.
      await typeInto(cdp, SEARCH_INPUT, "eq");
      await sleep(800);
      const reopened = await cdp.evaluate(OVERLAY_COUNT);
      await pressKey(cdp, "Tab");
      await sleep(600);
      const afterTab = await cdp.evaluate(OVERLAY_COUNT);

      return { reached: true, opened, snapshot, afterEscape, focusAfterEscape, reopened, afterTab };
    }
  },

  {
    id: "search-box-tabs",
    routes: ["/", "/search"],
    /*
     * The popup of the search field: two tabs, Suggestions then Saved, over a single tab panel that holds the one
     * listbox (two listboxes would both register with the combobox, so the library renders one at a time).
     *
     * Opened by a real focus from outside the component, which is what opens it. Then the keyboard path the
     * library documents: Shift+Tab from the field lands on the selected tab, the arrows switch tab (selection
     * follows focus), Tab goes into the list, Escape closes. Each step reports where the focus went, so a step that
     * silently does nothing shows up as a measurement and not as a conformity.
     *
     * Hooks written from the sources of @sinequa/atomic-angular 2.9.1-dev.1 (search-box), not from a run: the Saved
     * tab is the one holding a star, the labels being translated.
     */
    async measure(cdp) {
      if (!(await click(cdp, SEARCH_INPUT))) return { reached: false, why: "champ de recherche introuvable" };
      // `click` scrolls and clicks; the focus is what expands the popup, so it is given explicitly too.
      await cdp.evaluate("document.querySelector(" + JSON.stringify(SEARCH_INPUT) + ")?.focus(), 1");
      if (!(await waitForSelector(cdp, SEARCH_BOX_TABLIST, 5000))) {
        return {
          reached: false,
          why: "le popup du champ ne s'ouvre pas au focus : aucune liste d'onglets Suggestions / Saved (voir states.mjs, SEARCH_TAB_SAVED)"
        };
      }
      await sleep(500);

      const suggestions = await cdp.evaluate(SEARCH_BOX_TABS_PROBE);
      const snapshotSuggestions = await cdp.evaluate(SNAPSHOT);
      const overlayOpened = await cdp.evaluate(OVERLAY_COUNT);

      // Shift+Tab: from the field to the selected tab (the library routes it there itself).
      await pressKey(cdp, "Tab", MOD_SHIFT);
      await sleep(500);
      const afterShiftTab = await cdp.evaluate(ACTIVE_ELEMENT);

      // The arrows switch tab; the selection follows the focus, so the panel changes under it.
      await pressKey(cdp, "ArrowRight");
      await sleep(700);
      const afterArrowRight = await cdp.evaluate(ACTIVE_ELEMENT);
      const saved = await cdp.evaluate(SEARCH_BOX_TABS_PROBE);
      const snapshotSaved = await cdp.evaluate(SNAPSHOT);

      await pressKey(cdp, "ArrowLeft");
      await sleep(700);
      const afterArrowLeft = await cdp.evaluate(ACTIVE_ELEMENT);
      const back = await cdp.evaluate(SEARCH_BOX_TABS_PROBE);

      // Tab leaves the tabs for the list; the combobox keeps the real focus and moves a virtual cursor.
      await pressKey(cdp, "Tab");
      await sleep(500);
      const afterTab = await cdp.evaluate(ACTIVE_ELEMENT);

      // Escape closes the popup, from wherever the focus is in it, and the focus goes back to the field.
      await pressKey(cdp, "Escape");
      await sleep(600);
      const afterEscape = await cdp.evaluate(OVERLAY_COUNT);
      const focusAfterEscape = await cdp.evaluate(ACTIVE_ELEMENT);

      return {
        reached: true,
        suggestions,
        snapshotSuggestions,
        overlayOpened,
        afterShiftTab,
        afterArrowRight,
        saved,
        snapshotSaved,
        afterArrowLeft,
        back,
        afterTab,
        afterEscape,
        focusAfterEscape
      };
    }
  },

  {
    id: "history-panel",
    routes: ["/", "/search"],
    /*
     * The History entry of the sidebar and the panel it opens beside the sidebar.
     *
     * The entry is a button that reports `aria-expanded`, not a link: it opens something, it does not go anywhere.
     * The panel is a flex child that grows from nothing (so it pushes the page aside rather than covering it) and,
     * closed, is `inert` and `aria-hidden`; on a narrow viewport it becomes a sheet instead. It is opened by its
     * shortcut, Alt+S, which also proves the shortcut is wired; a click takes over if the keystroke did nothing.
     * The measurement then reads the structure the panel exposes (heading, the All / Favorites switch, the day
     * groups, the two row buttons), switches to Favorites, and finally closes it with Escape from inside.
     *
     * Hooks written from the sources of Mint (sidebar-group-navigation.ts) and of @sinequa/atomic-angular
     * 2.9.1-dev.1 (history-panel), not from a run.
     */
    async measure(cdp, { axeSource }) {
      const before = await cdp.evaluate(HISTORY_PROBE);
      if (!before.entry)
        return { reached: false, why: "entrée « History » (button[sidebaritem][aria-keyshortcuts='Alt+S']) introuvable dans la barre latérale" };

      await pressKey(cdp, "KeyS", MOD_ALT);
      await sleep(900);
      let via = "Alt+S";
      let opened = await cdp.evaluate(HISTORY_PROBE);
      if (!opened.open) {
        await click(cdp, HISTORY_ENTRY);
        await sleep(900);
        via = "clic (Alt+S n'a rien ouvert)";
        opened = await cdp.evaluate(HISTORY_PROBE);
      }
      if (!opened.open) return { reached: false, why: "le panneau d'historique ne s'ouvre ni par Alt+S ni au clic de l'entrée", before, opened };

      const snapshot = await cdp.evaluate(SNAPSHOT);
      const axe = await runAxe(cdp, axeSource);

      // The second toggle is Favorites. Whether the list is empty depends on the account: both outcomes are read.
      const favoritesClicked = await click(cdp, HISTORY_FAVORITES);
      await sleep(600);
      const favorites = favoritesClicked ? await cdp.evaluate(HISTORY_PROBE) : null;

      // Escape from inside the panel, the way a keyboard user closes it.
      await cdp.evaluate("document.querySelector('history-panel aside button')?.focus(), 1");
      await sleep(200);
      const focusInside = await cdp.evaluate(ACTIVE_ELEMENT);
      await pressKey(cdp, "Escape");
      await sleep(900);
      const afterEscape = await cdp.evaluate(HISTORY_PROBE);
      const focusAfterEscape = await cdp.evaluate(ACTIVE_ELEMENT);

      return { reached: true, before, via, opened, snapshot, axe, favoritesClicked, favorites, focusInside, afterEscape, focusAfterEscape };
    }
  },

  {
    id: "quick-filters",
    routes: ["/", "/search"],
    /*
     * The Quick Filters pill, which leads the filters bar, and the popover it opens (a native popover, in the top layer).
     *
     * Same questions as the suggestion list (10.13): where the focus goes on opening, whether Escape closes it and
     * gives the focus back, whether tabbing away closes it. Then 1.4.13 on the hover card of a row: it must also show
     * on focus (not only on hover) and go away on Escape without the focus moving. That last part needs at least one
     * quick filter in the account's settings; without one the scene says so rather than concluding.
     *
     * Not measured: that the card stays while the pointer is on it. That needs a real pointer.
     */
    async measure(cdp, { axeSource }) {
      const pillBefore = await cdp.evaluate(QUICK_FILTERS_PROBE);
      if (!pillBefore.pill) {
        return {
          reached: false,
          why: "aucune pastille « Filtres rapides » (quick-filters button[aria-haspopup=dialog]) : sur /search elle n'existe qu'avec la barre de filtres, au-dessus de 1024 px"
        };
      }

      await click(cdp, QUICK_FILTERS_PILL);
      if (!(await waitForSelector(cdp, QUICK_FILTERS_OPEN, 4000)))
        return { reached: false, why: "la pastille est cliquée mais le popover ne s'ouvre pas", pillBefore };
      await sleep(600);
      const opened = await cdp.evaluate(QUICK_FILTERS_PROBE);
      const focusOnOpen = await cdp.evaluate(ACTIVE_ELEMENT);
      const snapshot = await cdp.evaluate(SNAPSHOT);
      const axe = await runAxe(cdp, axeSource);

      // 1.4.13 on the hover card: focus a row, read the card, close it with Escape, read again.
      let card = { reached: false, why: "aucun filtre rapide dans les réglages de ce compte : rien à survoler ni à focaliser" };
      if (opened.rows > 0) {
        await cdp.evaluate("document.querySelector(" + JSON.stringify(QUICK_FILTERS_ROW) + ")?.focus(), 1");
        await sleep(700);
        const onFocus = await cdp.evaluate(QUICK_FILTERS_PROBE);
        await pressKey(cdp, "Escape");
        await sleep(500);
        const afterEscape = await cdp.evaluate(QUICK_FILTERS_PROBE);
        card = {
          reached: true,
          shownOnFocus: onFocus.card,
          afterEscape: afterEscape.card,
          popoverStillOpen: afterEscape.open,
          focusAfterEscape: await cdp.evaluate(ACTIVE_ELEMENT)
        };
        // The card's Escape and the popover's are the same key: if the popover closed, start again for what follows.
        if (!afterEscape.open) {
          await click(cdp, QUICK_FILTERS_PILL);
          await waitForSelector(cdp, QUICK_FILTERS_OPEN, 4000);
          await sleep(400);
        }
      }

      // Escape closes the popover; the focus goes back to the pill.
      await pressKey(cdp, "Escape");
      await sleep(600);
      const afterEscape = await cdp.evaluate(QUICK_FILTERS_PROBE);
      const focusAfterEscape = await cdp.evaluate(ACTIVE_ELEMENT);

      // Tab away from an open popover: it must close with the focus (closeOnFocusLeave).
      await click(cdp, QUICK_FILTERS_PILL);
      await waitForSelector(cdp, QUICK_FILTERS_OPEN, 4000);
      await sleep(400);
      await pressKey(cdp, "Tab", MOD_SHIFT);
      await sleep(600);
      const afterTabAway = await cdp.evaluate(QUICK_FILTERS_PROBE);

      return { reached: true, pillBefore, opened, focusOnOpen, snapshot, axe, card, afterEscape, focusAfterEscape, afterTabAway };
    }
  },

  {
    id: "advanced-search",
    routes: ["/", "/search"],
    // 8.7 / 11.1 / 9.1: the advanced-search panel. It opens from the button at the foot of the suggestions
    // list (general.features.advancedSearch), so the list is opened first, by a real focus. A panel that
    // cannot be opened is reported with its reason: never a conformity by default.
    async measure(cdp) {
      // Typed with real key events: a click or a script focus is not what opens the list (the page
      // ignores a programmatic focus), and the list is where the button lives.
      const focused = await typeInto(cdp, SEARCH_INPUT, "si");
      if (!focused) return { reached: false, why: "champ de recherche introuvable" };
      await sleep(1500);
      const clicked = await cdp.evaluate(`(() => {
        const button = [...document.querySelectorAll('button')].find(b => b.querySelector('sliders-icon') && b.getBoundingClientRect().width > 0);
        if (!button) return false;
        button.click();
        return true;
      })()`);
      if (!clicked) {
        return {
          reached: false,
          why: "aucun bouton « recherche avancée » dans le popup du champ (general.features.advancedSearch absent ou désactivé sur ce backend ; et le <search-box> de la bibliothèque n'en porte aucun : tant qu'un autre point d'entrée n'existe pas, cette scène sort ici)"
        };
      }
      const opened = await waitForSelector(cdp, "advanced-filters-body", 8000);
      if (!opened) return { reached: false, why: "le bouton a été activé mais le panneau « advanced-filters » ne s'est pas rendu" };
      await sleep(1500);
      const panel = await cdp.evaluate(ADVANCED_PANEL);
      const snapshot = await cdp.evaluate(SNAPSHOT);
      // Leave the page as found: the next scene must not start behind a modal.
      await pressKey(cdp, "Escape");
      await sleep(600);
      return { reached: true, panel, snapshot };
    }
  },

  {
    id: "user-menu",
    routes: ["/", "/search"],
    // 7.3 (theme and reset reachable by keyboard), 11.1/11.3/11.4 (the "debug" switch), 11.9.
    async measure(cdp) {
      const opened = await click(cdp, USER_MENU_TRIGGER);
      if (!opened) return { reached: false, why: `déclencheur « ${USER_MENU_TRIGGER} » introuvable` };
      await sleep(800);
      const menuPresent = await cdp.evaluate("!!document.querySelector('[role=menu],[role=menubar]')");
      if (!menuPresent) return { reached: false, why: "aucun [role=menu] après activation du déclencheur" };

      const snapshot = await cdp.evaluate(SNAPSHOT);
      const items = await cdp.evaluate(`[...document.querySelectorAll('[role=menu] [role^=menuitem]')].map(el => ({
        role: el.getAttribute('role'),
        name: (el.textContent || '').replace(/\\s+/g, ' ').trim().slice(0, 60),
        checked: el.getAttribute('aria-checked'),
        expanded: el.getAttribute('aria-expanded'),
        hasPopup: el.getAttribute('aria-haspopup'),
        tabindex: el.getAttribute('tabindex'),
        value: el.getAttribute('value') ?? null
      }))`);

      // Walk the menu with the arrow keys: reaching an item is the proof it is operable, and the
      // theme and reset entries are exactly the two the audit found unreachable.
      const walk = [];
      for (let i = 0; i < 14; i++) {
        await pressKey(cdp, "ArrowDown");
        await sleep(140);
        const active = await cdp.evaluate(ACTIVE_ELEMENT);
        walk.push(active);
        if (active.body) break;
      }

      return { reached: true, snapshot, items, walk };
    }
  },

  {
    id: "filters",
    routes: ["/", "/search"],
    // 11.1 / 11.5 / 3.3: the checkbox lists of the filters, where the audit found no labels and
    // no grouping.
    async measure(cdp) {
      // Every facet of the bar, one after the other. Opening only the first one (Date) made 11.5 read
      // "conformant" on four radio buttons while the audit's question was about the lists of checkboxes
      // of sources, authors and sizes. Each is opened, measured, then closed by the same button: Escape
      // left the previous popover up, and the next snapshot then described the wrong facet.
      const facetCount = await cdp.evaluate("document.querySelectorAll('filters-bar filterbutton button').length");
      if (facetCount) {
        const openCount = "document.querySelectorAll('[popover]:popover-open').length";
        const pressFacet = index => cdp.evaluate("document.querySelectorAll('filters-bar filterbutton button')[" + index + "].click(); 1");
        const snapshots = [];
        const unopened = [];
        for (let i = 0; i < facetCount; i++) {
          const name = await cdp.evaluate(
            "(document.querySelectorAll('filters-bar filterbutton button')[" + i + "].textContent || '').replace(/\\s+/g, ' ').trim()"
          );
          await pressFacet(i);
          for (let t = 0; t < 20 && (await cdp.evaluate(openCount)) < 1; t++) await sleep(250);
          if (!(await cdp.evaluate(openCount))) {
            unopened.push(name);
            continue;
          }
          await sleep(900);
          snapshots.push({ name, snapshot: await cdp.evaluate(SNAPSHOT) });
          await pressFacet(i);
          for (let t = 0; t < 20 && (await cdp.evaluate(openCount)) > 0; t++) await sleep(250);
          await sleep(300);
        }
        if (!snapshots.length) return { reached: false, why: "aucune facette ne s'ouvre (" + unopened.join(", ") + ")" };
        return { reached: true, trigger: "filters-bar filterbutton button", snapshot: snapshots[0].snapshot, snapshots, unopened };
      }

      const candidates = [
        "filters-bar filterbutton button",
        // Not the Quick Filters pill, which leads the bar and is not a facet.
        "filters-bar button[popovertarget]:not(quick-filters *)",
        "filters-bar button:not(quick-filters *)",
        ".main-column button:has(filter-icon)"
      ];
      let used = null;
      for (const selector of candidates) {
        if (await click(cdp, selector)) {
          used = selector;
          break;
        }
      }
      if (!used) {
        // On the home page (`/`) the bar is rendered with `homepage` and no query, so it holds no facet at all.
        // Saying which is the difference between an informative gap and a broken scene.
        const bar = await cdp.evaluate("document.querySelectorAll('filters-bar').length");
        return {
          reached: false,
          why: bar
            ? "la barre de filtres est présente mais ne rend aucune facette sur cet état (pas de requête en cours) — les listes de cases à cocher se mesurent sur /search"
            : "aucune barre de filtres sur cet état"
        };
      }
      await sleep(1200);
      const hasControls = await cdp.evaluate("document.querySelectorAll('[role=listbox],[popover],aside-filters,[role=checkbox],input[type=checkbox]').length");
      if (!hasControls) return { reached: false, why: `« ${used} » cliqué mais aucun panneau de filtre rendu` };
      return { reached: true, trigger: used, snapshot: await cdp.evaluate(SNAPSHOT) };
    }
  },

  {
    id: "zones",
    routes: ["/", "/search"],
    // 12.6 / 12.7 / 12.8: the zone navigation and the skip links.
    async measure(cdp) {
      const cycle = [];
      for (let i = 0; i < 7; i++) {
        await pressKey(cdp, "F6");
        await sleep(320);
        cycle.push(await cdp.evaluate(ACTIVE_ELEMENT));
      }
      // Backwards from a clean slate: a cycle must wrap, entering by the last zone.
      await cdp.evaluate("document.activeElement?.blur?.(), 1");
      await pressKey(cdp, "F6", MOD_SHIFT);
      await sleep(400);
      const backwards = await cdp.evaluate(ACTIVE_ELEMENT);

      // The skip-link bar is what the very first Tab of the document must reach.
      await cdp.send("Page.reload", {});
      await sleep(2500);
      await cdp.evaluate("document.activeElement?.blur?.(), 1");
      const firstStops = [];
      for (let i = 0; i < 4; i++) {
        await pressKey(cdp, "Tab");
        await sleep(250);
        firstStops.push(await cdp.evaluate(ACTIVE_ELEMENT));
      }
      // Activating a real skip link must land the focus in the main content. Not just any
      // `[aria-keyshortcuts]`: the sidebar's navigation entries carry Alt+<letter> too, and the first
      // one in the document is the "New search" link — activating it navigates instead of skipping.
      //
      // When nothing is found, the reason is reported. A run once came back with `activated: null`
      // and 12.7 read it as "the focus stayed out of the main content" — a missed measurement dressed
      // up as a defect, which is the one thing this harness must never do.
      const activation = await cdp.evaluate(`(() => {
        const link =
          document.querySelector('a[href="#main-content"]') ??
          document.querySelector('page-zone-skip-links button, page-zone-skip-links a');
        if (!link) {
          return {
            name: null,
            why: 'aucun lien d’évitement dans le DOM au moment de l’activation',
            seen: {
              anchorToMain: document.querySelectorAll('a[href="#main-content"]').length,
              skipLinksHost: document.querySelectorAll('page-zone-skip-links').length,
              anyKeyshortcuts: document.querySelectorAll('[aria-keyshortcuts]').length,
              mainContent: document.querySelectorAll('#main-content').length
            }
          };
        }
        link.focus();
        link.click();
        return { name: (link.textContent || '').replace(/\\s+/g, ' ').trim().slice(0, 40), why: null };
      })()`);
      const activated = activation?.name ?? null;
      const activationWhy = activation?.why ?? null;
      const activationSeen = activation?.seen ?? null;
      await sleep(600);
      const afterSkip = activated ? await cdp.evaluate(ACTIVE_ELEMENT) : null;

      const ctrlK = await (async () => {
        await cdp.evaluate("document.activeElement?.blur?.(), 1");
        await pressKey(cdp, "KeyK", MOD_CTRL);
        await sleep(500);
        return cdp.evaluate(ACTIVE_ELEMENT);
      })();

      return { cycle, backwards, firstStops, activated, activationWhy, activationSeen, afterSkip, ctrlK };
    }
  },

  {
    id: "theme-choice",
    routes: ["/", "/search"],
    /*
     * 7.1 : le choix du thème est exclusif — en choisir un en déprend un autre — donc il doit dire
     * lequel est actif.
     *
     * Sa propre scène, sur une page fraîche, parce que la mesure ne survit pas à la scène du menu
     * utilisateur : le parcours aux flèches y laisse le menu dans un état où cliquer « Select theme »
     * *sélectionne* l'entrée et referme tout, au lieu d'ouvrir le sous-menu. Mesuré deux fois dans cet
     * état, le sous-menu revenait invisible et le critère perdait sa preuve en silence.
     *
     * Seul le déclencheur est cliqué : activer un choix changerait le thème stocké de l'utilisateur.
     */
    async measure(cdp) {
      const opened = await click(cdp, USER_MENU_TRIGGER);
      if (!opened) return { reached: false, why: `déclencheur « ${USER_MENU_TRIGGER} » introuvable` };
      await sleep(800);

      const marked = await cdp.evaluate(`(() => {
        const trigger = [...document.querySelectorAll('[role=menu] [role^=menuitem]')].find(el => el.getAttribute('value') === 'theme');
        if (!trigger) return 'aucune entrée « theme » dans un [role=menu] ouvert';
        const parent = trigger.closest('[role=menu]');
        if (!parent) return 'entrée « theme » hors de tout [role=menu]';
        parent.setAttribute('data-rgaa-parent-menu', '1');
        trigger.click();
        return true;
      })()`);
      if (marked !== true) return { reached: false, why: String(marked) };
      await sleep(800);

      const read = await cdp.evaluate(`(() => {
        const shown = el => { const r = el.getBoundingClientRect(); const cs = getComputedStyle(el);
          return r.width > 1 && r.height > 1 && cs.visibility !== 'hidden' && cs.display !== 'none'; };
        const parent = document.querySelector('[data-rgaa-parent-menu]');
        if (!parent) return { why: 'le menu parent a disparu entre l’ouverture et la lecture' };
        const submenu = [...parent.querySelectorAll('[role=menu]')].find(m => shown(m) && m.querySelectorAll('[role^=menuitem]').length);
        const state = {
          parentVisible: shown(parent),
          nested: parent.querySelectorAll('[role=menu]').length,
          nestedVisible: [...parent.querySelectorAll('[role=menu]')].filter(shown).length
        };
        parent.removeAttribute('data-rgaa-parent-menu');
        if (!submenu) return { why: 'aucun sous-menu visible et peuplé sous le menu parent', state };
        return {
          state,
          items: [...submenu.querySelectorAll('[role^=menuitem]')].map(el => ({
            role: el.getAttribute('role'),
            name: (el.textContent || '').replace(/\\s+/g, ' ').trim().slice(0, 40),
            checked: el.getAttribute('aria-checked')
          }))
        };
      })()`);

      if (!read?.items) return { reached: false, why: read?.why ?? "lecture du sous-menu impossible", state: read?.state ?? null };
      return { reached: true, items: read.items, state: read.state };
    }
  },
  {
    id: "gestures",
    routes: ["/", "/search"],
    /*
     * 13.11 : une action déclenchée par un geste complexe doit l'être aussi par un geste simple.
     *
     * La preuve précédente disait que « les écouteurs ne sont pas énumérables hors DevTools ». C'est
     * faux : `DOMDebugger.getEventListeners` les énumère, c'est même ce que fait l'onglet Listeners.
     * Reste que « le geste simple fait-il la même chose » n'est pas mécanisable — la mesure sert donc
     * à passer d'un « à vérifier » sans contenu à une liste courte et nommée à essayer à la main, ou à
     * l'absence de candidat, qui est une conclusion.
     *
     * Un `pointermove` seul n'est pas un geste complexe : c'est du survol. Le signal retenu est la
     * *combinaison* appui + déplacement, un `draggable`, ou les événements de pincement.
     */
    async measure(cdp) {
      const PRESS = ["pointerdown", "touchstart", "mousedown"];
      const MOVE = ["pointermove", "touchmove", "mousemove"];
      const PINCH = ["gesturestart", "gesturechange", "gestureend"];
      const SIMPLE = ["click", "keydown", "keyup", "keypress", "change", "input"];

      const listenersOf = async expression => {
        const handle = await cdp.send("Runtime.evaluate", { expression, returnByValue: false });
        const objectId = handle.result?.objectId;
        if (!objectId) return null;
        try {
          const { listeners = [] } = await cdp.send("DOMDebugger.getEventListeners", { objectId, depth: 0 });
          return [...new Set(listeners.map(l => l.type))];
        } catch {
          return null;
        } finally {
          await cdp.send("Runtime.releaseObject", { objectId }).catch(() => {});
        }
      };

      // Les gestes globaux vivent presque toujours sur le document ou la fenêtre : un glisser suit le
      // pointeur bien au-delà de l'élément où il a commencé.
      const global = {};
      for (const [name, expression] of [
        ["document", "document"],
        ["window", "window"],
        ["body", "document.body"]
      ]) {
        global[name] = await listenersOf(expression);
      }

      // Puis les éléments qui *annoncent* un geste : `draggable`, un `touch-action` détourné, un
      // curseur de préhension ou de redimensionnement.
      const candidates = await cdp.evaluate(`(() => {
        const p = el => { const parts = []; for (let e = el; e && e.tagName !== 'BODY'; e = e.parentElement) parts.unshift(e.tagName.toLowerCase() + (e.id ? '#' + e.id : '')); return parts.slice(-4).join('>'); };
        const out = [];
        for (const el of document.querySelectorAll('body *')) {
          if (out.length >= 25) break;
          const cs = getComputedStyle(el);
          const grabby = cs.cursor === 'grab' || cs.cursor === 'grabbing' || cs.cursor === 'move' || cs.cursor === 'col-resize' || cs.cursor === 'row-resize';
          // The draggable *property* is true by default on images and links, so reading it swept in
          // every image on the page and 13.11 condemned three of them -- a browser dragging an image
          // is not an application action. Only an explicit attribute counts as an announced intent.
          const declaredDraggable = el.getAttribute('draggable') === 'true';
          if (!(declaredDraggable || (cs.touchAction && cs.touchAction !== 'auto') || grabby)) continue;
          el.setAttribute('data-rgaa-gesture', String(out.length));
          out.push({
            index: out.length,
            tag: el.tagName.toLowerCase(),
            path: p(el),
            draggable: el.getAttribute('draggable') === 'true',
            touchAction: cs.touchAction,
            cursor: cs.cursor,
            focusable: el.tabIndex >= 0,
            name: (el.getAttribute('aria-label') || (el.textContent || '').replace(/\\s+/g, ' ').trim()).slice(0, 40)
          });
        }
        return out;
      })()`);

      for (const candidate of candidates) {
        candidate.listeners = await listenersOf(`document.querySelector('[data-rgaa-gesture="${candidate.index}"]')`);
        // Un ancêtre qui écoute le clic est une alternative plausible : c'est l'affaire d'une
        // vérification humaine, pas d'une conclusion automatique.
        // Un équivalent simple peut être *dedans* autant qu'au-dessus : le bouton de fermeture d'un
        // toast est un descendant de l'élément qu'on balaye, et ne le chercher que chez les ancêtres
        // faisait échouer le critère alors que le correctif venait d'être posé.
        candidate.simpleNearby = await cdp.evaluate(`(() => {
          const el = document.querySelector('[data-rgaa-gesture="${candidate.index}"]');
          if (!el) return null;
          const label = node => (node.getAttribute('aria-label') || (node.textContent || '').trim()).slice(0, 30);
          for (const node of el.querySelectorAll('button, a[href], [role=button]')) {
            if (!node.disabled) return 'dedans, <' + node.tagName.toLowerCase() + '> « ' + label(node) + ' »';
          }
          for (let node = el.parentElement; node && node.tagName !== 'BODY'; node = node.parentElement) {
            if (node.tagName === 'BUTTON' || node.tagName === 'A' || node.tabIndex >= 0) return 'sur un ancêtre <' + node.tagName.toLowerCase() + '>';
          }
          return null;
        })()`);
      }
      await cdp.evaluate(`document.querySelectorAll('[data-rgaa-gesture]').forEach(el => el.removeAttribute('data-rgaa-gesture'))`);

      const hasAny = (types, family) => Array.isArray(types) && family.some(t => types.includes(t));
      // A declared `draggable` with no drag listener triggers nothing either: the browser moves a
      // ghost image and the application never hears about it. The signal is always a listener.
      const DRAG = ["dragstart", "drag", "dragend", "drop"];
      const complex = candidates.filter(
        c => (hasAny(c.listeners, PRESS) && hasAny(c.listeners, MOVE)) || hasAny(c.listeners, PINCH) || (c.draggable && hasAny(c.listeners, DRAG))
      );
      const globalComplex = Object.entries(global)
        .filter(([, types]) => (hasAny(types, PRESS) && hasAny(types, MOVE)) || hasAny(types, PINCH))
        .map(([name, types]) => ({ name, types: types.filter(t => [...PRESS, ...MOVE, ...PINCH].includes(t)) }));

      return {
        reached: true,
        global,
        candidates,
        complex: complex.map(c => ({
          path: c.path,
          name: c.name,
          why: hasAny(c.listeners, DRAG)
            ? "draggable=true avec écouteur de glisser"
            : hasAny(c.listeners, PINCH)
              ? "événements de pincement"
              : "appui + déplacement",
          listeners: (c.listeners ?? []).filter(t => [...PRESS, ...MOVE, ...PINCH, ...DRAG, ...SIMPLE].includes(t)),
          simpleAlternative: hasAny(c.listeners, SIMPLE) ? "sur l'élément" : c.simpleNearby
        })),
        globalComplex,
        // Ce que la mesure ne voit pas, dit ici plutôt que passé sous silence.
        blindSpots: [
          "un glisser implémenté par un seul `pointerdown` puis `setPointerCapture` n'expose pas d'écouteur de déplacement",
          "les écouteurs posés dans un composant non encore rendu échappent au relevé"
        ]
      };
    }
  },
  {
    id: "context-change",
    routes: ["/search"],
    // 7.4 / 7.5: activating a category tab replaces the whole result list. The user must be told.
    async measure(cdp) {
      const before = await cdp.evaluate(
        "[...document.querySelectorAll('[aria-live],[role=status],[role=alert]')].map(el => (el.textContent||'').trim().slice(0,120))"
      );
      const tabs = await cdp.evaluate(
        "[...document.querySelectorAll('[role=tab]')].map(el => ({ name: (el.textContent||'').replace(/\\s+/g,' ').trim().slice(0,50), selected: el.getAttribute('aria-selected') }))"
      );
      const clicked = await cdp.evaluate(`(() => {
        const tab = [...document.querySelectorAll('[role=tab]')].find(t => t.getAttribute('aria-selected') !== 'true');
        if (!tab) return null;
        const name = (tab.textContent || '').replace(/\\s+/g, ' ').trim().slice(0, 50);
        tab.click();
        return name;
      })()`);
      if (!clicked) return { reached: false, why: "aucun onglet non sélectionné à activer" };
      await sleep(2500);
      const after = await cdp.evaluate(
        "[...document.querySelectorAll('[aria-live],[role=status],[role=alert]')].map(el => ({ text: (el.textContent||'').trim().slice(0,140), live: el.getAttribute('aria-live'), role: el.getAttribute('role') }))"
      );
      const tabsAfter = await cdp.evaluate(
        "[...document.querySelectorAll('[role=tab]')].map(el => ({ name: (el.textContent||'').replace(/\\s+/g,' ').trim().slice(0,50), selected: el.getAttribute('aria-selected') }))"
      );
      return { reached: true, clicked, before, after, tabs, tabsAfter, focus: await cdp.evaluate(ACTIVE_ELEMENT) };
    }
  },

  {
    id: "search-submit",
    routes: ["/"],
    // 7.4 on the home page (`/`): validating a search is a page change the audit found unannounced.
    async measure(cdp) {
      const typed = await typeInto(cdp, SEARCH_INPUT, "sinequa");
      if (!typed) return { reached: false, why: "champ de recherche introuvable" };
      await pressKey(cdp, "Enter");
      await sleep(3500);
      return {
        reached: true,
        hash: await cdp.evaluate("location.hash"),
        title: await cdp.evaluate("document.title"),
        focus: await cdp.evaluate(ACTIVE_ELEMENT),
        liveRegions: await cdp.evaluate(
          "[...document.querySelectorAll('[aria-live],[role=status],[role=alert]')].map(el => ({ text: (el.textContent||'').trim().slice(0,140), live: el.getAttribute('aria-live'), role: el.getAttribute('role') }))"
        ),
        headings: await cdp.evaluate("[...document.querySelectorAll('h1')].map(h => (h.textContent||'').trim().slice(0,60))")
      };
    }
  },

  {
    id: "language",
    routes: ["/", "/search"],
    /*
     * 8.4 / 8.6.
     *
     * What the criterion asks is that the declared language describe the text actually served — not
     * that it follow the visitor's `Accept-Language`. So `contentLanguage` settles it on the page as
     * it stands, and the language switch adds the second half: does the code follow a change?
     *
     * The switch lives in the "user profile" dialog, in a combobox (`#user-profile-language`), and it
     * applies on selection — the library calls `transloco.setActiveLang` straight from the select's
     * change, with nothing to submit.
     */
    async measure(cdp, { url, readySelector, authTimeout }) {
      const before = await cdp.evaluate("({ lang: document.documentElement.lang, title: document.title })");
      const contentLanguage = await cdp.evaluate(CONTENT_LANGUAGE);
      const fallback = async why => ({
        reached: false,
        why,
        before,
        contentLanguage,
        browserLocale: await measureWithFrenchBrowser(cdp, url, readySelector, authTimeout)
      });

      if (!(await click(cdp, USER_MENU_TRIGGER))) return fallback("menu utilisateur introuvable");
      await sleep(700);

      const profileItem = await cdp.evaluate(`(() => {
        const item = [...document.querySelectorAll('[role=menu] [role^=menuitem]')]
          .find(el => el.getAttribute('value') === 'profile' || /profil|profile/i.test(el.textContent || ''));
        if (!item) return null;
        item.click();
        return (item.textContent || '').replace(/\\s+/g, ' ').trim().slice(0, 40);
      })()`);
      if (!profileItem) return fallback("pas d'entrée « profil » dans le menu utilisateur");

      const dialogOpened = await waitForSelector(cdp, "#user-profile-language", 6000);
      if (!dialogOpened) return fallback("la modale de profil ne rend pas de sélecteur de langue (#user-profile-language)");
      await sleep(500);

      // A full snapshot of the dialog, taken before the language changes so its labels are still in
      // the interface language of the run. This is the only state of the application that renders
      // real <label>/field couples: everywhere else the fields are named by aria-label, which says
      // nothing about 11.4's question -- is the label next to the field it names? Kept under its own
      // key rather than `snapshot`, so the generic rules keep reading the page and only the rules
      // that need a form fold this in.
      const profileSnapshot = await cdp.evaluate(SNAPSHOT);

      // The combobox and its label, checked here because this dialog is one of the two screens the
      // audit's 11.1 complaint was about and it is finally reachable.
      const combobox = await cdp.evaluate(`(() => {
        const trigger = document.querySelector('#user-profile-language');
        const label = document.querySelector('label[for="user-profile-language"]');
        return {
          tag: trigger.tagName.toLowerCase(),
          role: trigger.getAttribute('role'),
          expanded: trigger.getAttribute('aria-expanded'),
          labelTag: label ? label.tagName.toLowerCase() : null,
          labelText: label ? (label.textContent || '').replace(/\\s+/g, ' ').trim() : null,
          current: (trigger.textContent || '').replace(/\\s+/g, ' ').trim().slice(0, 30)
        };
      })()`);

      await click(cdp, "#user-profile-language");
      await sleep(700);
      const options = await cdp.evaluate(
        "[...document.querySelectorAll('[role=option],[role=listbox] li,[popover]:popover-open button')].map(el => (el.textContent||'').replace(/\\s+/g,' ').trim()).filter(Boolean).slice(0,10)"
      );

      /*
       * The target has to DIFFER from the language in place — which is why it is computed rather
       * than written down.
       *
       * It used to be « Français », always. The setting lives on the audited account, so a run that
       * died between the switch and the restore below left that account in French; the next run then
       * switched French to French, no title moved, and 8.6 reported « le titre ne suit pas le
       * changement de langue » about a title that was already correct (« Sinequa - Accueil »). Two
       * pages, two non-conformities, none of them real.
       *
       * Which language is picked does not matter. That it changes does — and picking by difference
       * makes the scene immune to whatever state a previous run left behind, instead of depending on
       * a restore that a crash can skip.
       */
      const currentCode = (before.lang ?? "").toLowerCase().split("-")[0];
      const wanted = ["fr", "en", "de"].filter(code => code !== currentCode).map(code => ({ code, label: LANGUAGE_LABELS[code] }));
      const choice = await cdp.evaluate(`(() => {
        const wanted = ${JSON.stringify(wanted)};
        const options = [...document.querySelectorAll('[role=option],[role=listbox] li,[popover]:popover-open button,[role=menuitem]')];
        for (const { code, label } of wanted) {
          const target = options.find(el => (el.textContent || '').replace(/\\s+/g, ' ').trim() === label);
          if (target) { target.click(); return JSON.stringify({ code, label }); }
        }
        return null;
      })()`);
      if (!choice) {
        return {
          reached: false,
          why: `aucune des langues visées (${wanted.map(w => w.label).join(", ")}) dans la combobox, l'interface étant en « ${currentCode || "?"} » (options vues : ${options.join(", ") || "aucune"})`,
          before,
          contentLanguage,
          combobox,
          options,
          profileSnapshot
        };
      }
      const { code: pickedCode, label: picked } = JSON.parse(choice);

      // The change is immediate; the wait is for transloco to re-render, not for a submission.
      await sleep(2500);
      const after = await cdp.evaluate("({ lang: document.documentElement.lang, title: document.title })");
      const contentLanguageAfter = await cdp.evaluate(CONTENT_LANGUAGE);

      // Put the interface back to the language it was in — whatever that was. The setting is stored
      // on the user's account, so leaving it switched would follow them out of this audit; and a
      // hardcoded "back to English" once left the application in German for a whole later run.
      const originalLabel = LANGUAGE_LABELS[currentCode] ?? null;
      if (originalLabel && originalLabel !== picked) {
        await click(cdp, "#user-profile-language");
        await sleep(700);
        await cdp.evaluate(`(() => {
          const target = [...document.querySelectorAll('[role=option],[role=listbox] li,[popover]:popover-open button,[role=menuitem]')]
            .find(el => (el.textContent || '').trim() === ${JSON.stringify(originalLabel)});
          target?.click();
          return !!target;
        })()`);
        await sleep(1800);
      }

      return {
        reached: true,
        before,
        picked,
        // The code, not only the label: a verdict that checks whether `<html lang>` followed has to
        // know WHICH language was chosen. 8.4 used to test `startsWith("fr")`, which would have
        // failed the page the day the scene picked English.
        pickedCode,
        profileSnapshot,
        combobox,
        options,
        after,
        contentLanguage,
        contentLanguageAfter,
        restoredTo: await cdp.evaluate("document.documentElement.lang"),
        originalLanguage: before.lang,
        langElements: await cdp.evaluate(
          "[...document.querySelectorAll('[lang]')].filter(el => el !== document.documentElement).slice(0,10).map(el => ({ lang: el.getAttribute('lang'), text: (el.textContent||'').trim().slice(0,60) }))"
        )
      };
    }
  }
];

export const scenesForRoute = route => SCENES.filter(scene => !scene.routes || scene.routes.includes(route));
