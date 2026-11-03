/**
 * In-page measurement probes.
 *
 * Every probe is a self-contained expression evaluated in the audited page and returning plain
 * data. Nothing here decides whether a criterion passes — that is `rgaa-verify.mjs`'s job, over the
 * collected data. Keeping measurement and judgement apart is what makes a run auditable: the raw
 * snapshot lands in the JSON report, and a verdict can always be traced back to it.
 */

/** Shared helpers injected at the head of every probe. */
const HELPERS = `
  const path = el => {
    const parts = [];
    while (el && el.nodeType === 1 && parts.length < 5) {
      let part = el.tagName.toLowerCase();
      if (el.id) { parts.unshift(part + '#' + el.id); break; }
      const cls = (el.getAttribute('class') || '').trim().split(/\\s+/).filter(Boolean).slice(0, 2).join('.');
      if (cls) part += '.' + cls;
      parts.unshift(part);
      el = el.parentElement;
    }
    return parts.join('>');
  };
  const text = el => (el?.textContent || '').replace(/\\s+/g, ' ').trim();
  const visible = el => {
    if (!el.isConnected) return false;
    const r = el.getBoundingClientRect();
    const cs = getComputedStyle(el);
    return r.width > 0 && r.height > 0 && cs.visibility !== 'hidden' && cs.display !== 'none' && cs.opacity !== '0';
  };
  // "Visually hidden but exposed" — the sr-only pattern. Not the same as hidden from everyone.
  const srOnly = el => {
    const cs = getComputedStyle(el);
    const r = el.getBoundingClientRect();
    return (r.width <= 1 && r.height <= 1) || cs.clipPath === 'inset(50%)' || cs.clip === 'rect(0px, 0px, 0px, 0px)';
  };
  const hiddenFromAt = el => {
    for (let node = el; node; node = node.parentElement) {
      if (node.getAttribute?.('aria-hidden') === 'true') return true;
      if (node.hasAttribute?.('hidden')) return true;
      // \`inert\` removes a subtree from the accessibility tree AND from the focus order — it is not
      // merely a pointer-events switch. A library that decorates a row with a checkbox it does not
      // want announced marks it this way (atomic-angular's facet rows), and reading it as exposed
      // is what turned a deliberate, correct construct into ten 10.8 offenders.
      if (node.hasAttribute?.('inert')) return true;
      if (getComputedStyle(node).display === 'none') return true;
    }
    return false;
  };
  // Focusable in the browser's sense: \`disabled\` and \`type=hidden\` are out, a negative tabindex is
  // out, and an \`inert\` ancestor takes the element out whatever its own markup says. Declared here
  // rather than beside its first user, because three probes need it.
  const FOCUSABLE = 'a[href],button:not([disabled]),input:not([disabled]):not([type=hidden]),select:not([disabled]),textarea:not([disabled]),[tabindex]:not([tabindex="-1"])';
  const focusablesIn = el => [...el.querySelectorAll(FOCUSABLE)].filter(d => !d.closest('[inert]') && (d.checkVisibility?.() ?? true));
  const parseColor = value => {
    const m = String(value).match(/-?[\\d.]+/g);
    if (!m) return null;
    const [r, g, b, a = 1] = m.map(Number);
    return { r, g, b, a };
  };
  const luminance = ({ r, g, b }) => {
    const channel = v => { v /= 255; return v <= 0.03928 ? v / 12.92 : Math.pow((v + 0.055) / 1.055, 2.4); };
    return 0.2126 * channel(r) + 0.7152 * channel(g) + 0.0722 * channel(b);
  };
  // Flattens a translucent colour over its backdrop before measuring — a token at 60% alpha reads
  // as a perfectly contrasted colour otherwise, which is how a real failure hides.
  const over = (fg, bg) => fg.a >= 1 ? fg : {
    r: fg.r * fg.a + bg.r * (1 - fg.a),
    g: fg.g * fg.a + bg.g * (1 - fg.a),
    b: fg.b * fg.a + bg.b * (1 - fg.a),
    a: 1
  };
  const backdropOf = el => {
    for (let node = el.parentElement; node; node = node.parentElement) {
      const c = parseColor(getComputedStyle(node).backgroundColor);
      if (c && c.a > 0.95) return c;
    }
    const body = parseColor(getComputedStyle(document.body).backgroundColor);
    return body && body.a > 0 ? body : { r: 255, g: 255, b: 255, a: 1 };
  };
  const ratio = (a, b) => {
    if (!a || !b) return null;
    const [hi, lo] = [luminance(a), luminance(b)].sort((x, y) => y - x);
    return Math.round(((hi + 0.05) / (lo + 0.05)) * 100) / 100;
  };
  // The accessible name, computed the way a screen reader would — labels first, because a field
  // named by a <label for> carries no aria-label and would read as nameless.
  const accName = el => {
    const labelled = el.getAttribute('aria-labelledby');
    if (labelled) {
      const parts = labelled.split(/\\s+/).map(id => text(document.getElementById(id))).filter(Boolean);
      if (parts.length) return parts.join(' ');
    }
    if (el.getAttribute('aria-label')) return el.getAttribute('aria-label').trim();
    if (el.labels?.length) return text(el.labels[0]);
    if (el.tagName === 'IMG' || el.tagName === 'AREA') return el.getAttribute('alt') ?? '';
    const own = text(el);
    if (own) return own;
    return el.getAttribute('title') || el.value || '';
  };
`;

/** Attributes RGAA 10.1 forbids, with the elements HTML5 still allows them on. */
const PRESENTATION_ATTRS = `{
  align: null, background: null, bgcolor: null, border: ['TABLE', 'IMG', 'OBJECT'],
  cellpadding: null, cellspacing: null, char: null, charoff: null, clear: null, compact: null,
  frame: null, hspace: null, vspace: null, nowrap: null, rules: null, valign: null,
  width: ['IMG', 'SVG', 'CANVAS', 'EMBED', 'OBJECT', 'IFRAME', 'VIDEO', 'INPUT', 'SOURCE'],
  height: ['IMG', 'SVG', 'CANVAS', 'EMBED', 'OBJECT', 'IFRAME', 'VIDEO', 'INPUT', 'SOURCE'],
  text: null, link: null, vlink: null, alink: null, size: ['INPUT', 'SELECT', 'HR'],
  noshade: null, marginwidth: null, marginheight: null, scrolling: null
}`;

/**
 * The main snapshot: everything the grid asks about that can be read from a settled page.
 * One expression rather than twenty round-trips — the page is only settled once.
 */
export const SNAPSHOT = `(() => {
  ${HELPERS}

  // ---- 8.1 / 8.3 / 8.4 / 8.5 / 8.6 : mandatory elements
  const meta = {
    doctype: document.doctype ? document.doctype.name : null,
    lang: document.documentElement.getAttribute('lang'),
    xmlLang: document.documentElement.getAttribute('xml:lang'),
    title: document.title,
    dir: document.documentElement.getAttribute('dir'),
    // Recorded so a colour verdict can throw out a snapshot taken before the theme settled on the
    // elements. The root and the body can already read light while a control still paints its dark
    // colour, and a ratio computed across that boundary is a fiction — it is how a 6:1 icon came
    // back at 1.45:1 with a white backdrop and the dark theme's green.
    theme: (() => {
      const bodyBg = parseColor(getComputedStyle(document.body).backgroundColor) || { r: 255, g: 255, b: 255, a: 1 };
      return {
        darkClass: document.documentElement.classList.contains('dark'),
        bodyBackground: getComputedStyle(document.body).backgroundColor,
        bodyLuminance: Math.round(luminance(bodyBg) * 1000) / 1000
      };
    })(),
    langElements: [...document.querySelectorAll('[lang]')].filter(el => el !== document.documentElement)
      .slice(0, 20).map(el => ({ path: path(el), lang: el.getAttribute('lang'), text: text(el).slice(0, 80) }))
  };

  // ---- 9.1 : headings
  const headings = [...document.querySelectorAll('h1,h2,h3,h4,h5,h6,[role=heading]')].map(el => ({
    level: Number(el.tagName[1]) || Number(el.getAttribute('aria-level')) || null,
    text: text(el).slice(0, 90),
    srOnly: srOnly(el),
    hiddenFromAt: hiddenFromAt(el),
    path: path(el)
  }));

  // ---- 9.2 / 12.6 : document structure
  const landmarkSel = 'main,nav,header,footer,aside,form,section,[role=main],[role=navigation],[role=banner],[role=contentinfo],[role=complementary],[role=search],[role=region]';
  // A <header> or <footer> only *is* a banner/contentinfo landmark at the top level: nested in an
  // <article>, <section>, <main>, <aside> or <nav> it is scoped and exposes no landmark at all.
  // Counting the 20 card headers of a result list as 20 banners is a false structural failure.
  const SECTIONING = 'article,aside,main,nav,section,[role=article],[role=region],[role=complementary],[role=main],[role=navigation]';
  const isLandmarkHeader = el => !el.parentElement?.closest(SECTIONING);
  const landmarks = [...document.querySelectorAll(landmarkSel)].map(el => ({
    tag: el.tagName.toLowerCase(),
    role: el.getAttribute('role'),
    // Only meaningful for header/footer; true everywhere else.
    exposesLandmark: ['header', 'footer'].includes(el.tagName.toLowerCase()) ? isLandmarkHeader(el) : true,
    scopedTo: ['header', 'footer'].includes(el.tagName.toLowerCase()) && !isLandmarkHeader(el)
      ? (el.parentElement?.closest(SECTIONING)?.tagName.toLowerCase() ?? null)
      : null,
    label: el.getAttribute('aria-label') || text(document.getElementById(el.getAttribute('aria-labelledby') || '')) || null,
    id: el.id || null,
    tabindex: el.getAttribute('tabindex'),
    visible: visible(el),
    path: path(el)
  }));

  // ---- 1.1 / 1.3 : informative images
  const images = [...document.querySelectorAll('img,[role=img],svg[aria-label],picture')].map(el => {
    const cs = getComputedStyle(el);
    return {
      tag: el.tagName.toLowerCase(),
      src: el.getAttribute('src'),
      alt: el.getAttribute('alt'),
      role: el.getAttribute('role'),
      ariaHidden: el.getAttribute('aria-hidden'),
      ariaLabel: el.getAttribute('aria-label'),
      // A logo laid out with \`content: var(--logo)\` has no src at all: the pixels come from CSS,
      // and only the computed \`content\` proves the image is really there.
      cssContent: cs.content && cs.content !== 'normal' && cs.content !== 'none' ? cs.content.slice(0, 120) : null,
      naturalWidth: el.naturalWidth ?? null,
      visible: visible(el),
      path: path(el)
    };
  });

  // Logos painted as a CSS background — the pattern the audit flagged as "image in the CSS".
  const cssBackgroundImages = [...document.querySelectorAll('body *')]
    .filter(el => {
      const bg = getComputedStyle(el).backgroundImage;
      return bg && bg !== 'none' && !bg.startsWith('linear-gradient') && !bg.startsWith('radial-gradient');
    })
    .slice(0, 20)
    .map(el => ({
      path: path(el),
      background: getComputedStyle(el).backgroundImage.slice(0, 120),
      accName: accName(el),
      role: el.getAttribute('role'),
      ariaHidden: el.getAttribute('aria-hidden'),
      visible: visible(el),
      size: Math.round(el.getBoundingClientRect().width) + 'x' + Math.round(el.getBoundingClientRect().height)
    }));

  // ---- 1.2 : decorative images must be ignored
  const svgs = [...document.querySelectorAll('svg')];
  const exposedSvgs = svgs.filter(el => {
    if (el.getAttribute('aria-hidden') === 'true') return false;
    if (el.closest('[aria-hidden=true]')) return false;
    if (el.getAttribute('role') === 'img' && (el.getAttribute('aria-label') || el.querySelector('title'))) return false;
    return visible(el);
  }).map(el => ({
    path: path(el),
    role: el.getAttribute('role'),
    focusable: el.getAttribute('focusable'),
    hasTitle: !!el.querySelector('title'),
    ariaLabel: el.getAttribute('aria-label'),
    inLabelledControl: !!el.closest('button,a,[role=button],[role=link]') && !!accName(el.closest('button,a,[role=button],[role=link]')),
    ownerName: accName(el.closest('button,a,[role=button],[role=link]') ?? el.parentElement ?? el).slice(0, 60)
  }));

  // ---- 6.1 / 6.2 / 13.2 : links
  const links = [...document.querySelectorAll('a,[role=link]')].map(el => ({
    tag: el.tagName.toLowerCase(),
    href: el.getAttribute('href'),
    name: accName(el).slice(0, 90),
    title: el.getAttribute('title'),
    target: el.getAttribute('target'),
    rel: el.getAttribute('rel'),
    ariaCurrent: el.getAttribute('aria-current'),
    // RGAA 13.2: opening a new window must be announced in the name or in a title.
    warnsNewWindow: /nouvelle fen|new window|nouvel onglet|new tab/i.test(accName(el) + ' ' + (el.getAttribute('title') || '')),
    visible: visible(el),
    path: path(el)
  }));

  // Clickable things that are not links nor buttons — the "card is a link without href" pattern.
  const fakeInteractive = [...document.querySelectorAll('[onclick],[selectarticle],[data-clickable]')]
    .filter(el => !el.matches('a,button,[role=link],[role=button],input,select,textarea'))
    .slice(0, 15)
    .map(el => ({ path: path(el), tag: el.tagName.toLowerCase(), role: el.getAttribute('role'), tabindex: el.getAttribute('tabindex'), name: accName(el).slice(0, 70) }));

  // ---- 7.1 / 7.5 : sidebar toggle, active states
  const sidebarToggle = (() => {
    // Le déclencheur VISIBLE, et pas le premier du document : l'application en rend plusieurs, un par
    // état du panneau, et celui qui est masqué vient en premier. Tant que les deux s'annonçaient
    // « Toggle Sidebar » l'imprécision ne se voyait pas ; dès que chacun a porté le verbe de son
    // état, la preuve s'est mise à dire « Ouvrir la barre latérale » à propos d'un panneau ouvert.
    const candidates = [...document.querySelectorAll('button[sidebarTrigger], sidebar-trigger button, sidebar-trigger, [data-sidebar=trigger]')];
    const el = candidates.find(node => visible(node)) ?? candidates[0];
    if (!el) return null;
    const button = el.matches('button') ? el : el.querySelector('button') ?? el;
    return {
      tag: button.tagName.toLowerCase(),
      name: accName(button),
      tooltip: button.getAttribute('data-tooltip') || button.getAttribute('title') || null,
      expanded: button.getAttribute('aria-expanded'),
      controls: button.getAttribute('aria-controls'),
      pressed: button.getAttribute('aria-pressed'),
      sidebarState: (document.querySelector('sidebar aside') ? (document.querySelector('sidebar aside').hasAttribute('data-collapsed') ? 'collapsed' : 'expanded') : null) ?? document.querySelector('[data-state][data-collapsible], [data-sidebar]')?.getAttribute('data-state') ?? null,
      path: path(button)
    };
  })();

  const tabs = [...document.querySelectorAll('[role=tab]')].map(el => ({
    name: accName(el).slice(0, 70),
    selected: el.getAttribute('aria-selected'),
    tabindex: el.getAttribute('tabindex'),
    controls: el.getAttribute('aria-controls'),
    disabled: el.getAttribute('aria-disabled') ?? (el.hasAttribute('disabled') ? 'true' : null),
    visible: visible(el),
    path: path(el)
  }));

  // A navigation *entry* is something that navigates; a <button> inside the nav is a control (a
  // disclosure, a menu trigger) and demanding it be an <a> would be a false positive. They are
  // collected apart so a verdict can talk about the right population.
  const describeNavItem = el => ({
    tag: el.tagName.toLowerCase(),
    href: el.getAttribute('href'),
    role: el.getAttribute('role'),
    name: accName(el).slice(0, 70),
    // An item is "active" for RGAA when aria-current says so. A class, or a data-active attribute,
    // is styling — assistive tech never reads it.
    ariaCurrent: el.getAttribute('aria-current'),
    ariaSelected: el.getAttribute('aria-selected'),
    dataActive: el.getAttribute('data-active'),
    activeClass: /(^|\\s)(active|is-active)(\\s|$)/.test(el.getAttribute('class') ?? ''),
    visible: visible(el),
    hiddenFromAt: hiddenFromAt(el),
    path: path(el)
  });
  const navItems = [...document.querySelectorAll('nav a, nav [role=link], [data-page-zone=navigation] a')].map(describeNavItem);
  const navControls = [...document.querySelectorAll('nav button, nav [role=button]')].map(describeNavItem);

  // ---- 9.3 : lists
  // An explicit role replaces the element's semantics: a \`<ul role="listbox">\` is a listbox, and
  // \`li[role=presentation]\` wrappers around \`li[role=option]\` are that pattern's correct markup, not
  // a malformed list. Judging it as a list turned the autocomplete popup into a false regression.
  const ROLE_OVERRIDES_LIST = ['listbox', 'menu', 'menubar', 'tablist', 'tree', 'treegrid', 'grid', 'group', 'radiogroup', 'presentation', 'none', 'toolbar'];
  const lists = [...document.querySelectorAll('ul,ol,[role=list]')].filter(el => !ROLE_OVERRIDES_LIST.includes(el.getAttribute('role') ?? '')).map(el => {
    const kids = [...el.children];
    return {
      tag: el.tagName.toLowerCase(),
      role: el.getAttribute('role'),
      label: el.getAttribute('aria-label'),
      childTags: [...new Set(kids.map(k => k.tagName.toLowerCase() + (k.getAttribute('role') ? '[' + k.getAttribute('role') + ']' : '')))],
      childCount: kids.length,
      nonListItems: kids.filter(k => k.tagName !== 'LI' && k.getAttribute('role') !== 'listitem' && k.tagName !== 'TEMPLATE' && k.tagName !== 'SCRIPT').length,
      visible: visible(el),
      path: path(el)
    };
  });

  // What the page uses *instead* of a list, so a 9.3 with nothing to judge can say what it saw
  // rather than "aucune liste rendue". Mint's widget panels are permanent role="listbox" custom
  // elements, invisible to a ul/ol query: the criterion has no object on the home page, which is a very
  // different statement from "the scene never reached one".
  const listLike = [...document.querySelectorAll('[role=listbox],[role=grid],[role=tree],[role=table]')]
    .slice(0, 20)
    .map(el => ({
      tag: el.tagName.toLowerCase(),
      role: el.getAttribute('role'),
      label: el.getAttribute('aria-label'),
      // 5.3: a role="grid" with no header is not a data table, it is a layout laid out in cells.
      headers: el.querySelectorAll('[role=columnheader],[role=rowheader],th').length,
      cells: el.querySelectorAll('[role=gridcell],[role=cell],td').length,
      visible: visible(el),
      path: path(el)
    }));

  // ---- 10.1 : presentation attributes
  const allowed = ${PRESENTATION_ATTRS};
  const presentationAttrs = [];
  const SVG_NS = 'http://www.w3.org/2000/svg';
  for (const el of document.querySelectorAll('body *')) {
    // SVG geometry is not HTML presentation: width/height/x/y on <svg>, <rect>, <use>… are the
    // element's own grammar. Reporting them made an icon set look like 40 RGAA 10.1 failures.
    if (el.namespaceURI === SVG_NS) continue;
    // Neither is a component input: Angular renders \`<list size="medium">\` and
    // \`<avatarimage width="44">\` from the component's own API, and those tags are not HTML
    // elements at all. Only a real HTML element can carry an HTML presentation attribute.
    if (el instanceof HTMLUnknownElement || el.tagName.includes('-')) continue;
    for (const attr of el.getAttributeNames()) {
      const exceptions = allowed[attr];
      if (exceptions === undefined) continue;
      if (exceptions && exceptions.includes(el.tagName)) continue;
      // The presentational forms of size/width/height take a number. \`<button size="sm">\` is a
      // component variant that HTML has no meaning for — not the deprecated attribute RGAA 10.1
      // is about.
      if (['size', 'width', 'height'].includes(attr) && !/^\\d+%?$/.test((el.getAttribute(attr) ?? '').trim())) continue;
      // text/link/vlink/alink only ever meant a colour on <body>. Anywhere else the name belongs to
      // somebody else: \`link\` is the attribute selector of galactik's Link component
      // ("a[link], Link"), so Angular leaves a bare \`link=""\` on every styled anchor — read as a
      // 10.1 offender on a page whose CSS is beyond reproach.
      if (['text', 'link', 'vlink', 'alink'].includes(attr) && el.tagName !== 'BODY') continue;
      presentationAttrs.push({ tag: el.tagName.toLowerCase(), attr, value: (el.getAttribute(attr) || '').slice(0, 40), path: path(el) });
      if (presentationAttrs.length >= 40) break;
    }
    if (presentationAttrs.length >= 40) break;
  }
  const inlineStyleCount = document.querySelectorAll('body [style]').length;

  // ---- 11.1 / 11.4 / 11.5 : form fields
  const fieldSel = 'input:not([type=hidden]),select,textarea,[role=checkbox],[role=radio],[role=switch],[role=combobox],[role=searchbox],[role=textbox]';
  const fields = [...document.querySelectorAll(fieldSel)].map(el => {
    const name = accName(el);
    const labelEl = el.labels?.[0] ?? (el.id ? document.querySelector('label[for="' + CSS.escape(el.id) + '"]') : null) ?? el.closest('label');
    const group = el.closest('fieldset,[role=group],[role=radiogroup]');
    // 11.4 asks whether the label and its field are adjacent — measured on the rendered boxes.
    let adjacency = null;
    if (labelEl) {
      const a = el.getBoundingClientRect(), b = labelEl.getBoundingClientRect();
      adjacency = {
        labelBeforeField: labelEl.compareDocumentPosition(el) & Node.DOCUMENT_POSITION_FOLLOWING ? true : false,
        gap: Math.round(Math.max(0, Math.max(a.left, b.left) - Math.min(a.right, b.right))),
        sameRow: Math.abs(a.top - b.top) < Math.max(a.height, b.height)
      };
    }
    return {
      tag: el.tagName.toLowerCase(),
      type: el.getAttribute('type') || el.getAttribute('role') || null,
      id: el.id || null,
      name,
      nameFrom: el.getAttribute('aria-labelledby') ? 'aria-labelledby'
        : el.getAttribute('aria-label') ? 'aria-label'
        : el.labels?.length ? 'label'
        : labelEl ? 'wrapping-label'
        : el.getAttribute('title') ? 'title'
        : el.getAttribute('placeholder') ? 'placeholder-only'
        : null,
      placeholder: el.getAttribute('placeholder'),
      describedBy: el.getAttribute('aria-describedby'),
      required: el.hasAttribute('required') || el.getAttribute('aria-required') === 'true',
      groupRole: group ? (group.tagName.toLowerCase() + (group.getAttribute('role') ? '[' + group.getAttribute('role') + ']' : '')) : null,
      groupLabel: group ? (group.getAttribute('aria-label') || text(group.querySelector('legend')) || null) : null,
      adjacency,
      visible: visible(el),
      hiddenFromAt: hiddenFromAt(el),
      path: path(el)
    };
  });

  // Sets of same-nature controls, for 11.5: a run of >= 2 checkboxes or radios sharing a parent.
  //
  // Two things this must not do, both learnt on /search's facets.
  //
  // Count controls nobody can operate: the rows of a facet carry a decorative checkbox inside an
  // \`inert aria-hidden\` wrapper, the row itself being the control. Ten "ungrouped sets" were ten
  // groups of ornaments — \`hiddenFromAt\` now excludes them, and if a set has nothing left it is not
  // a set at all.
  //
  // Insist on fieldset/role=group: a \`role="listbox"\` or \`role="tree"\` with an accessible name IS
  // the grouping ARIA has for a multi-select widget — adding role="group" inside one would be
  // malformed. Such a container counts as grouped, and says so through its own name.
  const GROUPING = 'fieldset,[role=group],[role=radiogroup],[role=listbox],[role=tree],[role=treegrid],[role=menu]';
  const groupNameOf = group =>
    group.getAttribute('aria-label')
    || (group.getAttribute('aria-labelledby') || '').split(/\\s+/).map(id => text(document.getElementById(id))).filter(Boolean).join(' ')
    || text(group.querySelector('legend'))
    || null;
  const controlSets = (() => {
    const byParent = new Map();
    for (const el of document.querySelectorAll('input[type=checkbox],input[type=radio],[role=checkbox],[role=radio]')) {
      if (hiddenFromAt(el)) continue;
      const kind = (el.getAttribute('type') || el.getAttribute('role'));
      // Two rows of a filter list are siblings at grandparent level, not parent level.
      const anchor = el.closest('ul,ol,[role=list],[role=group],fieldset,[role=listbox]') ?? el.parentElement?.parentElement ?? el.parentElement;
      const key = kind + '::' + path(anchor);
      const group = el.closest(GROUPING);
      if (!byParent.has(key)) byParent.set(key, { kind, anchor: path(anchor), anchorTag: anchor?.tagName.toLowerCase() ?? null, count: 0, grouped: !!group, groupRole: group ? (group.getAttribute('role') || group.tagName.toLowerCase()) : null, groupLabel: null, visible: false });
      const entry = byParent.get(key);
      entry.count++;
      entry.visible = entry.visible || visible(el);
      if (group) entry.groupLabel = groupNameOf(group);
    }
    return [...byParent.values()].filter(set => set.count >= 2);
  })();

  // ---- 11.5 : every open facet, one by one.
  //
  // controlSets above only sees the inputs a user can reach. A facet whose rows are options of a named
  // listbox/tree, with an \`inert aria-hidden\` checkbox as ornament, therefore produces no set at all and
  // was neither judged nor reported as unseen. This reads the container itself: its role and name, what
  // its rows are, whether the boxes are exposed, and the "select all" control that sits beside it.
  const facetPanels = (() => {
    const scopes = [...document.querySelectorAll('[popover]:popover-open, aside-filters')].filter(visible);
    const panels = [];
    for (const scope of scopes) {
      for (const group of scope.querySelectorAll('[role=listbox],[role=tree],fieldset,[role=group],[role=radiogroup]')) {
        if (!visible(group) || hiddenFromAt(group)) continue;
        const boxes = [...group.querySelectorAll('input[type=checkbox],input[type=radio],[role=checkbox],[role=radio]')];
        const exposed = boxes.filter(box => !hiddenFromAt(box));
        const selectAll = [...scope.querySelectorAll('input[type=checkbox],[role=checkbox]')].find(box => !group.contains(box) && !hiddenFromAt(box));
        panels.push({
          scope: scope.tagName.toLowerCase() + (scope.id ? '#' + scope.id : ''),
          tag: group.tagName.toLowerCase(),
          role: group.getAttribute('role'),
          name: groupNameOf(group),
          multiselectable: group.getAttribute('aria-multiselectable'),
          options: group.querySelectorAll('[role=option],[role=treeitem]').length || group.querySelectorAll('li,label').length,
          optionRole: group.querySelector('[role=option],[role=treeitem]')?.getAttribute('role') ?? null,
          boxes: boxes.length,
          exposedBoxes: exposed.length,
          unnamedExposedBoxes: exposed.filter(box => !accName(box)).length,
          selectAll: selectAll ? { name: accName(selectAll) || null, checked: selectAll.getAttribute('aria-checked') ?? (selectAll.checked ? 'true' : 'false') } : null,
          path: path(group)
        });
      }
    }
    return panels;
  })();

  // ---- 11.9 : button wording
  // Visible is not enough: a button explicitly withdrawn from the accessibility tree and from the
  // tab order (aria-hidden + tabindex="-1", or inert) is a mouse affordance, and asking it for an
  // accessible name asks the wrong question. The facet tree's expand chevron was such a button —
  // arrow keys do the expanding — and it was reported as two nameless buttons on every run.
  const buttons = [...document.querySelectorAll('button,[role=button],input[type=submit],input[type=button]')]
    .filter(el => visible(el) && !hiddenFromAt(el))
    .map(el => ({ name: accName(el).slice(0, 70), title: el.getAttribute('title'), path: path(el) }));
  const namelessButtons = buttons.filter(b => !b.name && !b.title);

  // ---- 8.9 : tags used for presentation only
  // A <p> whose computed style is heading-like, or which holds a label rather than a sentence.
  const suspiciousP = [...document.querySelectorAll('p')].filter(visible).map(el => {
    const cs = getComputedStyle(el);
    return {
      path: path(el),
      text: text(el).slice(0, 70),
      fontWeight: cs.fontWeight,
      fontSize: cs.fontSize,
      inCard: !!el.closest('record-card,slide-card,card,article'),
      labelsAField: !!(el.nextElementSibling?.matches?.('input,select,textarea') || el.parentElement?.querySelector('input,select,textarea'))
    };
  });
  // A structural tag with no content at all. Two refinements, both from the facet tree:
  //
  // — it must be exposed. A collapsed panel, a display:none branch, an aria-hidden ornament: none of
  //   those puts a structure in front of anyone, and a criterion about markup used for presentation
  //   has nothing to say about a node no assistive technology reaches.
  // — siblings must be told apart. \`path\` stops at the first ancestor with an id and emits no
  //   position, so two empty <ul> under the same parent came out as one string twice — read as two
  //   offenders when it may well be one node counted twice, or two that nothing distinguishes.
  const withSiblingIndex = el => {
    const sameTag = [...(el.parentElement?.children ?? [])].filter(c => c.tagName === el.tagName);
    return sameTag.length > 1 ? path(el) + ':nth-of-type(' + (sameTag.indexOf(el) + 1) + ')' : path(el);
  };
  const emptyStructural = [...document.querySelectorAll('h1,h2,h3,h4,h5,h6,ul,ol,dl,blockquote')]
    .filter(el => !text(el) && !el.querySelector('img,svg') && visible(el) && !hiddenFromAt(el))
    .map(el => ({ tag: el.tagName.toLowerCase(), path: withSiblingIndex(el) }));

  // ---- 12.6 / 12.7 : reachable regions and skip links
  // Scoped to the skip-link bar, not to every [aria-keyshortcuts]: the sidebar's navigation anchors
  // carry Alt+<digit> shortcuts too, and counting them gave "25 liens d'évitement" on a page that
  // has three.
  const describeSkipLink = el => {
    const targetId = (el.getAttribute('aria-controls') || el.getAttribute('href') || '').replace('#', '');
    return {
      tag: el.tagName.toLowerCase(),
      name: accName(el).slice(0, 70),
      keyshortcuts: el.getAttribute('aria-keyshortcuts'),
      controls: el.getAttribute('aria-controls'),
      href: el.getAttribute('href'),
      targetExists: targetId ? !!document.getElementById(targetId) : null,
      srOnlyUntilFocus: srOnly(el),
      path: path(el)
    };
  };
  // The zone bar plus the shell's own "skip to main content" anchor, which lives outside it.
  const skipLinks = [
    ...document.querySelectorAll('page-zone-skip-links button, page-zone-skip-links a, [data-skip-link], a[href="#main-content"], a[href^="#"][class*="sr-only"]')
  ].map(describeSkipLink);
  // The global navigation shortcuts (Alt+1, Alt+2…) are a different mechanism, reported apart.
  const shortcutTargets = [...document.querySelectorAll('[aria-keyshortcuts]')]
    .filter(el => !el.closest('page-zone-skip-links'))
    .map(describeSkipLink);
  const zones = [...document.querySelectorAll('[data-page-zone]')].map(el => ({
    zone: el.dataset.pageZone,
    tag: el.tagName.toLowerCase(),
    role: el.getAttribute('role'),
    label: el.getAttribute('aria-label'),
    tabindex: el.getAttribute('tabindex'),
    visible: visible(el),
    path: path(el)
  }));
  const mainContent = (() => {
    const el = document.querySelector('main, [role=main]');
    return el ? { id: el.id || null, tabindex: el.getAttribute('tabindex'), path: path(el) } : null;
  })();

  // ---- 7.4 / 7.5 : status messages
  const liveRegions = [...document.querySelectorAll('[aria-live],[role=status],[role=alert],[role=log],output')].map(el => ({
    role: el.getAttribute('role'),
    ariaLive: el.getAttribute('aria-live'),
    atomic: el.getAttribute('aria-atomic'),
    text: text(el).slice(0, 120),
    path: path(el)
  }));

  // ---- 10.8 : hidden content must be meant to be ignored
  // What makes this a defect is a control a keyboard can still reach inside a subtree screen readers
  // are told to skip. So the question is not "is there an <input> in there" but "is anything in
  // there still focusable": \`focusablesIn\` honours \`disabled\`, a negative tabindex, \`inert\` and
  // display, where the old selector matched a bare \`input\` whatever its state.
  //
  // The distinction is the whole point. A decorative checkbox wrapped in \`<span inert
  // aria-hidden="true">\` — atomic-angular's facet rows, whose selected state is carried by the
  // row's own aria-selected — is neither announced nor reachable. Counting it produced ten
  // offenders against a construct that is exactly right.
  const ariaHiddenSubtrees = [...document.querySelectorAll('[aria-hidden=true]')]
    .map(el => ({ el, leaks: focusablesIn(el) }))
    .filter(({ leaks }) => leaks.length);
  const hiddenButExposed = ariaHiddenSubtrees.slice(0, 10).map(({ el, leaks }) => ({
    path: path(el),
    focusableInside: leaks.length,
    // Names the offender: a count alone tells nobody what to fix.
    firstLeak: leaks[0].tagName.toLowerCase() + (leaks[0].getAttribute('type') ? '[type=' + leaks[0].getAttribute('type') + ']' : ''),
    firstLeakPath: path(leaks[0])
  }));
  // The cap used to be silent, so "10 conteneurs" read as a total when it was a ceiling.
  const hiddenButExposedSkipped = Math.max(0, ariaHiddenSubtrees.length - 10);

  // ---- 12.7 : l'ordre du DOM, pour corroborer une marche au clavier qui n'est pas fiable
  //
  // La marche à la tabulation est tantôt muette (le focus ne quitte pas le body), tantôt bavarde, et un
  // verdict ne peut pas dépendre de laquelle des deux on obtient. L'ordre des focalisables dans le DOM,
  // lui, se relit à l'identique — et il vaut ordre de tabulation dès qu'aucun tabindex positif ne vient
  // le réécrire, ce qui est justement ce que compte positiveTabindex.
  const firstFocusables = [...document.querySelectorAll(FOCUSABLE)]
    .filter(el => !hiddenFromAt(el))
    .slice(0, 8)
    .map(el => ({
      tag: el.tagName.toLowerCase(),
      name: text(el).slice(0, 40) || el.getAttribute('aria-label') || null,
      href: el.getAttribute('href'),
      srOnly: srOnly(el)
    }));
  const positiveTabindex = [...document.querySelectorAll('[tabindex]')].filter(el => Number(el.getAttribute('tabindex')) > 0).length;

  // ---- 10.5 : la couleur de police et la couleur de fond définies conjointement
  //
  // Le critère protège un lecteur qui impose ses propres couleurs : un texte dont la couleur est
  // posée sans fond opaque quelque part au-dessus de lui disparaît dès qu'il remplace le fond. La
  // mesure part donc du texte rendu et remonte jusqu'au premier fond opaque, en notant *qui* le
  // fournit — l'élément lui-même, un ancêtre proche, ou le body. Le piège que l'on cherche n'est pas
  // « aucun fond » (rare) mais « un fond en image sans couleur de repli » : l'image survit à la
  // surcharge, la couleur de police aussi, et le contraste devient un hasard.
  const colourPairing = (() => {
    const owners = [];
    for (const el of document.querySelectorAll('body *')) {
      if (owners.length >= 200) break;
      if (!visible(el)) continue;
      let ownText = false;
      for (const node of el.childNodes) {
        if (node.nodeType === 3 && node.textContent.trim().length > 1) { ownText = true; break; }
      }
      if (ownText) owners.push(el);
    }
    const measured = owners.map(el => {
      let provider = null;
      let depth = 0;
      let imageBefore = null;
      for (let node = el; node && node !== document.documentElement; node = node.parentElement) {
        const cs = getComputedStyle(node);
        if (!imageBefore && cs.backgroundImage && cs.backgroundImage !== 'none') {
          imageBefore = { tag: node.tagName.toLowerCase(), image: cs.backgroundImage.slice(0, 60) };
        }
        const bg = parseColor(cs.backgroundColor);
        if (bg && bg.a > 0.95) { provider = { tag: node.tagName.toLowerCase(), self: node === el, colour: cs.backgroundColor }; break; }
        depth++;
      }
      const box = el.getBoundingClientRect();
      return {
        path: path(el),
        colour: getComputedStyle(el).color,
        provider,
        depth,
        // Recorded, not filtered on. A text below the fold is still text -- the reader scrolls to it --
        // but a control parked off-screen until it is needed (the multi-selection toolbar) deserves to
        // be named as such in the evidence rather than passed off as something on screen.
        inViewport: box.bottom > 0 && box.right > 0 && box.top < innerHeight && box.left < innerWidth,
        // Une image posée *avant* le premier fond opaque : c'est elle que le texte surplombe.
        imageBefore: provider && imageBefore ? imageBefore : imageBefore
      };
    });
    return {
      total: measured.length,
      skippedForCap: Math.max(0, document.querySelectorAll('body *').length > 200 ? owners.length - measured.length : 0),
      unpaired: measured.filter(m => !m.provider).slice(0, 12),
      imageWithoutColour: measured.filter(m => m.imageBefore && (!m.provider || m.provider.tag === 'body')).slice(0, 12),
      providedBySelf: measured.filter(m => m.provider && m.provider.self).length,
      providedByAncestor: measured.filter(m => m.provider && !m.provider.self && m.provider.tag !== 'body').length,
      providedByBody: measured.filter(m => m.provider && m.provider.tag === 'body').length
    };
  })();

  // ---- 3.3 : non-text contrast of the controls the audit named
  const nonTextContrast = [...document.querySelectorAll('input:not([type=hidden]),select,textarea,searchbar input,[role=checkbox],input[type=checkbox]')]
    .filter(visible)
    .slice(0, 25)
    .map(el => {
      const cs = getComputedStyle(el);
      const backdrop = backdropOf(el);
      const borderColour = parseColor(cs.borderTopColor);
      const own = parseColor(cs.backgroundColor);
      // A 0.8px border in a fully transparent colour paints nothing. Counting its width alone made a
      // perfectly visible checkbox read as 1:1 against its own backdrop.
      const hasBorder = (parseFloat(cs.borderTopWidth) || 0) > 0 && borderColour && borderColour.a > 0.02;
      const hasFill = own && own.a > 0.02;
      // A checkbox built on a <button> carries its boundary in an inner icon: that icon's \`color\` is
      // the thing the user actually sees, so it is what gets measured when the box paints nothing.
      const icon = el.querySelector('svg, [class*="icon"]') ?? (el.matches('svg, [class*="icon"]') ? el : null);
      const iconColour = icon ? parseColor(getComputedStyle(icon).color) : null;
      // A control that paints nothing of its own is not unmeasurable: its visible limit is drawn by the
      // wrapper around it. The search field is exactly that — border 0, background transparent, no icon
      // inside — while the <searchbar> one level up carries a 0.8px border in rgb(68,85,86) over the
      // page background. That border is what a pipette would measure, so the walk goes looking for it.
      //
      // Bounded to three levels and to a wrapper barely bigger than the control (1.6x wide, 2.5x tall):
      // without that guard the walk climbs to the page container and measures the layout instead of the
      // control, which would turn a real failure into a comfortable ratio.
      const boundaryFromWrapper = () => {
        if (hasBorder || hasFill || (iconColour && iconColour.a > 0.02)) return null;
        const own = el.getBoundingClientRect();
        let node = el.parentElement;
        for (let level = 1; level <= 3 && node && node !== document.body; level++, node = node.parentElement) {
          const box = node.getBoundingClientRect();
          if (own.width > 0 && box.width > own.width * 1.6) break;
          if (own.height > 0 && box.height > own.height * 2.5) break;
          const wcs = getComputedStyle(node);
          const wBackdrop = backdropOf(node);
          const wBorder = parseColor(wcs.borderTopColor);
          if ((parseFloat(wcs.borderTopWidth) || 0) > 0 && wBorder && wBorder.a > 0.02) {
            const r = ratio(over(wBorder, wBackdrop), wBackdrop);
            if (r >= 1.05) return { from: node.tagName.toLowerCase(), level, kind: 'bordure', colour: wcs.borderTopColor, ratio: r };
          }
          const wFill = parseColor(wcs.backgroundColor);
          if (wFill && wFill.a > 0.02) {
            const r = ratio(over(wFill, wBackdrop), wBackdrop);
            if (r >= 1.05) return { from: node.tagName.toLowerCase(), level, kind: 'fond', colour: wcs.backgroundColor, ratio: r };
          }
        }
        return null;
      };
      const wrapper = boundaryFromWrapper();
      return {
        path: path(el),
        type: el.getAttribute('type') || el.getAttribute('role') || el.tagName.toLowerCase(),
        borderWidth: parseFloat(cs.borderTopWidth) || 0,
        borderColour: cs.borderTopColor,
        borderRatio: hasBorder ? ratio(over(borderColour, backdrop), backdrop) : null,
        // A borderless field is only identifiable if its own background differs from the page's.
        fillRatio: hasFill ? ratio(over(own, backdrop), backdrop) : null,
        iconRatio: !hasBorder && !hasFill && iconColour && iconColour.a > 0.02 ? ratio(over(iconColour, backdrop), backdrop) : null,
        iconColour: icon ? getComputedStyle(icon).color : null,
        // Nothing measurable at all: neither box nor icon paints. Left to the eye rather than failed.
        // La limite portée par le wrapper compte comme mesurée : ce n'est indécidable que si rien ne peint.
        wrapperRatio: wrapper ? wrapper.ratio : null,
        wrapperFrom: wrapper ? '<' + wrapper.from + '> (' + wrapper.kind + ' ' + wrapper.colour + ', niveau ' + wrapper.level + ')' : null,
        indicatorUnknown: !hasBorder && !hasFill && !(iconColour && iconColour.a > 0.02) && !wrapper,
        backdrop: 'rgb(' + Math.round(backdrop.r) + ',' + Math.round(backdrop.g) + ',' + Math.round(backdrop.b) + ')',
        // The backdrop the ratio was computed against, so a reading taken while the theme was still
        // repainting can be thrown out instead of reported: the same green icon scores 6:1 over white
        // and 2.8:1 over a dark panel, and one of those two numbers is a fiction.
        backdropLuminance: Math.round(luminance(backdrop) * 1000) / 1000
      };
    });

  // Which third-party panels actually rendered on this run. Several criteria (1.2, 8.2, 11.1) only
  // have a subject when they do, and against a backend that serves neither the assistant nor the
  // agent they used to come back CONFORMANT for want of anything to measure — twenty-two runs in a
  // row, until the audit's own backend put the chat panel back on screen and all three turned NC in
  // one pass. A verdict must be able to say "no witness" instead.
  const witnesses = {
    assistantChat: !!document.querySelector('sq-chat-v3, sq-chat-message, .ast-input-container'),
    agentChat: !!document.querySelector('agt-chat, sq-agent-chat, [data-agent-instance]'),
    // sonner-a11y renders into a shadow root, so only its host is reachable from the document: the
    // toasts themselves have to be looked up through shadowRoot. It is open, so this works, and so
    // does axe-core's own traversal. A light-DOM query for the toast would come back false on a page
    // that has one on screen, which is the "no witness" case this map exists to tell apart from a
    // genuine pass. No backticks in here: this whole probe is a template literal.
    toaster: !!document.querySelector('[data-sonner-toasters]'),
    toastOnScreen: !!document.querySelector('[data-sonner-toasters]')?.shadowRoot?.querySelector('[data-sonner-toast]')
  };

  return {
    meta, headings, landmarks, images, cssBackgroundImages, exposedSvgs, svgTotal: svgs.length, witnesses,
    links, fakeInteractive, sidebarToggle, tabs, navItems, lists, listLike, presentationAttrs, inlineStyleCount,
    fields, controlSets, facetPanels, buttons: buttons.slice(0, 60), namelessButtons, suspiciousP, emptyStructural,
    skipLinks, firstFocusables, positiveTabindex, zones, mainContent, liveRegions, hiddenButExposed, hiddenButExposedSkipped, nonTextContrast, colourPairing,
    counts: { elements: document.getElementsByTagName('*').length }
  };
})()`;

/**
 * WCAG 1.4.12 / RGAA 10.12 — user text spacing.
 * Applies the reference overrides, then reports what lost content. `!important` on the whole
 * subtree is exactly what a user stylesheet does.
 */
export const TEXT_SPACING = `(() => {
  ${HELPERS}
  const STYLE_ID = '__rgaa_text_spacing__';
  document.getElementById(STYLE_ID)?.remove();

  // A baseline first: a title already truncated by \`truncate\` at normal spacing has not lost
  // anything *because of* the override, and the criterion is about what the override costs.
  // Each element is laid out twice (before and after), so an unbounded sweep of a result page's
  // 2 500 nodes thrashes layout and brushes the CDP timeout. The cap is reported, never silent.
  const TEXT_OWNER_CAP = 900;
  const allTextOwners = [...document.querySelectorAll('body *')].filter(el => {
    if (!visible(el)) return false;
    if (srOnly(el) || el.closest('[class*="sr-only"]')) return false;
    return [...el.childNodes].some(n => n.nodeType === 3 && n.textContent.trim());
  });
  const textOwners = allTextOwners.slice(0, TEXT_OWNER_CAP);
  const skippedForCap = allTextOwners.length - textOwners.length;
  const clipsNow = el => {
    const cs = getComputedStyle(el);
    const overflowing = el.scrollWidth > el.clientWidth + 1 || el.scrollHeight > el.clientHeight + 1;
    return (overflowing && (cs.overflow !== 'visible' || cs.textOverflow === 'ellipsis'))
      ? { x: el.scrollWidth - el.clientWidth, y: el.scrollHeight - el.clientHeight }
      : null;
  };
  const baseline = new Map();
  for (const el of textOwners) baseline.set(el, clipsNow(el));
  const alreadyClipped = [...baseline.values()].filter(Boolean).length;

  const style = document.createElement('style');
  style.id = STYLE_ID;
  style.textContent = '*, *::before, *::after { line-height: 1.5 !important; letter-spacing: 0.12em !important; word-spacing: 0.16em !important; } p, li, h1, h2, h3, h4, h5, h6 { margin-bottom: 2em !important; }';
  document.head.appendChild(style);
  return new Promise(done => setTimeout(() => {
    // Only a *newly* clipped element, or one clipped measurably harder, is a loss the override
    // caused. Everything else was already truncated before the user touched anything.
    const clipped = textOwners
      .map(el => ({ el, was: baseline.get(el), now: clipsNow(el) }))
      .filter(({ was, now }) => now && (!was || now.x > was.x + 4 || now.y > was.y + 4))
      .slice(0, 25)
      .map(({ el, was, now }) => ({
        path: path(el),
        text: text(el).slice(0, 60),
        overflowX: now.x,
        overflowY: now.y,
        wasAlreadyClipped: !!was,
        overflowBefore: was ? was.x : 0,
        // The vertical baseline, which used to go unrecorded. A block clipped by height — a
        // \`line-clamp\` extract, say — overflows on Y and not at all on X, so a verdict that only
        // knew \`overflowBefore\` printed "+0px contre +0px avant" about an element that had just
        // hidden 150 more pixels of text. The evidence was mute on the very axis that triggered it.
        overflowBeforeY: was ? was.y : 0,
        // Which axis actually grew, so nobody has to infer it from four numbers.
        grewOn: [(now.x > (was ? was.x : 0) + 4) && 'x', (now.y > (was ? was.y : 0) + 4) && 'y'].filter(Boolean).join('+') || null,
        // A deliberate, self-declared truncation: the author asked for N lines and gets N lines,
        // wider spacing or not. Distinguished from an accidental clip so a verdict can weigh it as
        // what it is — see the 10.12 reserve.
        lineClamp: getComputedStyle(el).webkitLineClamp !== 'none' ? getComputedStyle(el).webkitLineClamp : null,
        overflow: getComputedStyle(el).overflow,
        textOverflow: getComputedStyle(el).textOverflow,
        hyphens: getComputedStyle(el).hyphens,
        wordBreak: getComputedStyle(el).wordBreak
      }));
    // The audit's actual complaint was hyphenation: words cut mid-way once spacing grows.
    const hyphenated = [...document.querySelectorAll('body *')]
      .filter(el => visible(el) && ['auto', 'manual'].includes(getComputedStyle(el).hyphens) && text(el))
      .slice(0, 15)
      .map(el => ({ path: path(el), hyphens: getComputedStyle(el).hyphens, text: text(el).slice(0, 50) }));
    const brokenWords = [...document.querySelectorAll('body *')]
      .filter(el => visible(el) && ['break-all', 'break-word'].includes(getComputedStyle(el).wordBreak) && text(el))
      .slice(0, 15)
      .map(el => ({ path: path(el), wordBreak: getComputedStyle(el).wordBreak, text: text(el).slice(0, 50) }));
    const result = {
      horizontalScroll: document.documentElement.scrollWidth > document.documentElement.clientWidth + 2,
      scrollWidth: document.documentElement.scrollWidth,
      clientWidth: document.documentElement.clientWidth,
      examined: textOwners.length,
      skippedForCap,
      alreadyClipped,
      clipped, hyphenated, brokenWords
    };
    document.getElementById(STYLE_ID)?.remove();
    done(result);
  }, 700));
})()`;

/**
 * RGAA 10.7 — the focus ring of whatever currently has focus, contrast included.
 *
 * Deliberately reads the *current* focus instead of focusing each candidate in turn: an element
 * focused by script is not `:focus-visible`, so a page that declares its ring as
 * `focus-visible:outline` paints nothing, and every reading comes back "no ring, 1.58:1". The caller
 * drives real Tab presses and calls this after each — that is what makes the number mean something.
 */
export const RING_AT_FOCUS = `(() => {
  ${HELPERS}
  let el = document.activeElement;
  while (el?.shadowRoot?.activeElement) el = el.shadowRoot.activeElement;
  if (!el || el === document.body || el === document.documentElement) return { body: true };

  // The ring is often carried by an ancestor via \`:has(:focus-visible)\` — the search pill is one.
  let ringOwner = null, ringColour = null, ringWidth = 0, shadow = null, ringStyle = null;
  for (let node = el, depth = 0; node && depth < 4; node = node.parentElement, depth++) {
    const ncs = getComputedStyle(node);
    const width = parseFloat(ncs.outlineWidth) || 0;
    if (ncs.outlineStyle !== 'none' && width > 0) {
      ringOwner = depth === 0 ? 'self' : path(node);
      ringStyle = ncs.outlineStyle;
      // \`outline-style: auto\` is the browser's own ring: Chromium paints a two-tone halo designed to
      // stay visible on any background, and its computed \`outline-color\` does not describe what is
      // painted. Measuring it produced 1.58:1 on a ring that is in fact near-black on white — so the
      // colour is left unread and the ring counted as visible by construction.
      ringColour = ncs.outlineStyle === 'auto' ? null : parseColor(ncs.outlineColor);
      ringWidth = width;
      break;
    }
    if (ncs.boxShadow && ncs.boxShadow !== 'none') {
      ringOwner = depth === 0 ? 'self' : path(node);
      shadow = ncs.boxShadow.slice(0, 90);
      break;
    }
  }
  const rect = el.getBoundingClientRect();
  const backdrop = backdropOf(el);
  return {
    path: path(el),
    name: accName(el).slice(0, 55),
    tag: el.tagName.toLowerCase(),
    focusVisible: el.matches(':focus-visible'),
    // A visually hidden control has no ring to show and none to measure — reported as such rather
    // than counted as a missing indicator.
    srOnly: srOnly(el),
    offScreen: rect.width === 0 || rect.height === 0,
    ringOwner,
    ringStyle,
    ringWidth,
    boxShadow: shadow,
    ringRatio: ringColour ? ratio(over(ringColour, backdrop), backdrop) : null,
    // A UA ring cannot be given a number, but it is an indicator all the same.
    ringUnmeasurable: ringStyle === 'auto',
    hasRing: !!ringOwner
  };
})()`;

/**
 * RGAA 8.7 / 9.1 — the advanced-search panel, once open.
 *
 * Reads every visible text of the panel (own text nodes, placeholders, aria-labels, titles) and sorts it
 * against the translation bundles the application ships, root and scoped, in each language:
 *   - `foreign`: belongs to ANOTHER language's bundle and not to the declared one, and nothing marks it
 *     with a `lang` — an untranslated string, the defect of the criterion;
 *   - `marked`: sits under a `lang` other than the page's, which is how RGAA 8.7 wants a foreign
 *     passage to be declared;
 *   - `unmatched`: in no bundle at all — an index column name, an indexed value, a proper noun. Listed
 *     so that it is said, never charged.
 * Also returns the headings of the panel, for 9.1.
 */
export const ADVANCED_PANEL = `(async () => {
  ${HELPERS}
  const declared = (document.documentElement.getAttribute('lang') ?? '').toLowerCase().split('-')[0];
  const panel = [...document.querySelectorAll('dialog[open], [role=dialog]')].find(d => d.querySelector('advanced-filters, advanced-filters-body'));
  if (!panel) return { found: false, declared };

  const flatten = (node, into) => {
    for (const value of Object.values(node ?? {})) {
      if (typeof value === 'string') into.add(value.trim().toLowerCase());
      else if (value && typeof value === 'object') flatten(value, into);
    }
    return into;
  };
  const bundles = {};
  for (const lang of ['en', 'fr', 'de']) {
    const set = new Set();
    for (const scope of ['', 'drawers/', 'filters/', 'search-box/', 'labels/']) {
      try {
        const response = await fetch('assets/i18n/' + scope + lang + '.json');
        if (response.ok) flatten(await response.json(), set);
      } catch { /* a missing scope is simply not a candidate */ }
    }
    bundles[lang] = set;
  }

  const seen = new Map();
  const note = (el, value, where) => {
    const label = (value || '').replace(/\\s+/g, ' ').trim();
    if (label.length < 2 || /^[0-9 .,:;"'()-]+$/.test(label)) return;
    const own = el.closest('[lang]:not(html)');
    const key = label.toLowerCase() + '|' + (own?.getAttribute('lang') ?? '');
    if (seen.has(key)) return;
    seen.set(key, { label, where, lang: own?.getAttribute('lang')?.toLowerCase().split('-')[0] ?? null });
  };
  for (const el of panel.querySelectorAll('*')) {
    if (!visible(el) && !srOnly(el)) continue;
    const own = [...el.childNodes].filter(n => n.nodeType === 3).map(n => n.textContent).join(' ');
    note(el, own, 'texte');
    for (const attr of ['placeholder', 'aria-label', 'title']) if (el.getAttribute(attr)) note(el, el.getAttribute(attr), attr);
  }

  const foreign = [];
  const marked = [];
  const unmatched = [];
  for (const entry of seen.values()) {
    const key = entry.label.toLowerCase();
    const inDeclared = !!bundles[declared]?.has(key);
    const others = Object.entries(bundles).filter(([lang, set]) => lang !== declared && set.has(key)).map(([lang]) => lang);
    if (entry.lang && entry.lang !== declared) marked.push({ label: entry.label, lang: entry.lang, where: entry.where });
    else if (!inDeclared && others.length) foreign.push({ label: entry.label, inBundles: others, where: entry.where });
    else if (!inDeclared) unmatched.push({ label: entry.label, where: entry.where });
  }

  return {
    found: true,
    declared,
    bundlesFound: Object.entries(bundles).filter(([, set]) => set.size).map(([lang]) => lang),
    texts: seen.size,
    foreign: foreign.slice(0, 15),
    marked: marked.slice(0, 15),
    unmatched: unmatched.slice(0, 15),
    unmatchedCount: unmatched.length,
    headings: [...panel.querySelectorAll('h1,h2,h3,h4,h5,h6,[role=heading]')].filter(visible).map(h => ({
      level: Number(h.tagName.slice(1)) || Number(h.getAttribute('aria-level')) || null,
      text: text(h).slice(0, 60)
    })),
    labelFor: [...panel.querySelectorAll('label[for]')].filter(visible).map(l => ({ text: text(l).slice(0, 40), forId: l.getAttribute('for'), target: !!document.getElementById(l.getAttribute('for')) }))
  };
})()`;

/**
 * RGAA 8.4 / WCAG 3.1.1 — is the declared language the language of the text actually rendered?
 *
 * That, and nothing else, is what the criterion asks. Whether the application honours the browser's
 * `Accept-Language` is an internationalisation choice: an English interface declaring `lang="en"` is
 * conformant, and a screen reader then reads it with an English voice, which is correct. Testing
 * against the browser's preference measured the wrong thing entirely.
 *
 * The measurement compares a sample of visible interface text against every translation bundle the
 * application ships, and reports which one it matches. The declared language has to be the winner.
 */
export const CONTENT_LANGUAGE = `(async () => {
  ${HELPERS}
  const declared = (document.documentElement.getAttribute('lang') ?? '').toLowerCase().split('-')[0];

  // Visible interface chrome, not indexed content: document titles come from the corpus and carry
  // whatever language their author used, which says nothing about the interface.
  const labels = [...new Set(
    [...document.querySelectorAll('nav a, [role=tab], [role=menuitem], button, label, h1, h2, sidebar-menu-button, [aria-label]')]
      .filter(el => visible(el) || srOnly(el))
      .map(el => (el.getAttribute('aria-label') || text(el)).trim())
      .filter(value => value.length > 2 && value.length < 60 && !/^\\d+$/.test(value))
  )].slice(0, 40);

  const flatten = (node, into) => {
    for (const value of Object.values(node ?? {})) {
      if (typeof value === 'string') into.add(value.trim().toLowerCase());
      else if (value && typeof value === 'object') flatten(value, into);
    }
    return into;
  };

  const bundles = {};
  const raw = {};
  for (const lang of ['en', 'fr', 'de']) {
    try {
      const response = await fetch('assets/i18n/' + lang + '.json');
      if (!response.ok) continue;
      raw[lang] = await response.json();
      bundles[lang] = flatten(raw[lang], new Set());
    } catch { /* a missing bundle is simply not a candidate */ }
  }

  // A label can be spelled identically in two languages ("Web", "PDF"): only labels that belong to
  // exactly one bundle discriminate, so the score counts those.
  const scores = {};
  for (const [lang, strings] of Object.entries(bundles)) {
    scores[lang] = labels.filter(label => strings.has(label.toLowerCase())).length;
  }
  const ranked = Object.entries(scores).sort((a, b) => b[1] - a[1]);
  const discriminating = labels.filter(label => {
    const hits = Object.values(bundles).filter(strings => strings.has(label.toLowerCase())).length;
    return hits === 1;
  });

  /*
   * RGAA 7.1 — labels the interface left in another language. The audit's example was « More tabs »,
   * still English with the interface in French.
   *
   * Measured against the application's own bundles, never a word list: a label counts as foreign when
   * it belongs to ANOTHER language's bundle and NOT to the declared one. That is what "untranslated"
   * means, and it is the only form that cannot misfire — a list of English words calls every label of
   * a legitimately English interface a defect, and « Navigation » or « Web », spelled the same in two
   * languages, are in both bundles and therefore never foreign.
   */
  const foreignLabels = declared && bundles[declared]
    ? labels
        .filter(label => !bundles[declared].has(label.toLowerCase()))
        .map(label => ({ label, inBundles: Object.entries(bundles).filter(([, strings]) => strings.has(label.toLowerCase())).map(([lang]) => lang) }))
        .filter(entry => entry.inBundles.length > 0)
        .slice(0, 10)
    : [];
  // Ce que l'appartenance ne peut pas trancher : un intitulé qu'aucun paquet ne déclare est un nom
  // propre, du contenu indexé, une chaîne d'une librairie scopée — ou une chaîne écrite en dur, comme
  // le « Clear search » que rien ne traduisait. Compté pour être dit en réserve, pas pour être imputé.
  const labelsInNoBundle = labels.filter(label => !Object.values(bundles).some(strings => strings.has(label.toLowerCase()))).length;

  // RGAA 8.6 — the page's own title, as the application declares it in the active bundle. Comparing
  // \`document.title\` to that entry judges relevance without any word list: a title reading
  // « Startseite » on the home page is the *right* title, and a list of French and English words would call
  // it irrelevant.
  const pageTitles = raw[declared]?.pageTitle ?? null;

  return {
    declared,
    lang: document.documentElement.getAttribute('lang'),
    title: document.title,
    pageTitles,
    // Contains, not equals. The server prefixes the application name -- « Sinequa - Search » --
    // and that is a better title than « Search » alone, not a defect. Demanding equality failed 8.6 on
    // both pages the moment the audit's own backend was used instead of the local one.
    titleIsDeclaredPageTitle: pageTitles
      ? Object.values(pageTitles).some(value => {
          const declared = String(value).trim().toLowerCase();
          const actual = document.title.trim().toLowerCase();
          return declared.length > 1 && (actual === declared || actual.includes(declared));
        })
      : null,
    bundlesFound: Object.keys(bundles),
    scores,
    best: ranked[0]?.[0] ?? null,
    bestScore: ranked[0]?.[1] ?? 0,
    runnerUp: ranked[1] ? { lang: ranked[1][0], score: ranked[1][1] } : null,
    discriminatingLabels: discriminating.length,
    foreignLabels,
    labelsInNoBundle,
    sampled: labels.length,
    examples: labels.slice(0, 6)
  };
})()`;

/**
 * RGAA 12.8 — a tablist is *meant* to hold a single tab stop, arrows moving between the tabs
 * (ARIA APG roving tabindex). Reporting "3 of 4 tabs unreachable by Tab" would report the correct
 * pattern as a defect, so what gets measured is the pattern itself.
 */
export const TABLIST_PATTERN = `(() => {
  ${HELPERS}
  return [...document.querySelectorAll('[role=tablist]')].filter(visible).map(listEl => {
    const tabs = [...listEl.querySelectorAll('[role=tab]')].filter(visible);
    return {
      path: path(listEl),
      label: listEl.getAttribute('aria-label'),
      orientation: listEl.getAttribute('aria-orientation'),
      total: tabs.length,
      inTabOrder: tabs.filter(t => t.getAttribute('tabindex') !== '-1').length,
      selected: tabs.filter(t => t.getAttribute('aria-selected') === 'true').length,
      named: tabs.filter(t => accName(t)).length,
      controlsPanel: tabs.filter(t => {
        const id = t.getAttribute('aria-controls');
        return id && document.getElementById(id);
      }).length
    };
  });
})()`;

/** What the browser exposes for the element that currently has focus. */
export const ACTIVE_ELEMENT = `(() => {
  ${HELPERS}
  let el = document.activeElement;
  while (el?.shadowRoot?.activeElement) el = el.shadowRoot.activeElement;
  if (!el || el === document.body) return { body: true };
  return {
    path: path(el),
    tag: el.tagName.toLowerCase(),
    role: el.getAttribute('role'),
    name: accName(el).slice(0, 70),
    zone: el.closest('[data-page-zone]')?.dataset.pageZone ?? null,
    inMain: !!el.closest('main,[role=main]'),
    inDialog: !!el.closest('dialog,[role=dialog],[popover]'),
    // A composite widget may move a virtual cursor instead of the real focus: without reading
    // aria-activedescendant, a perfectly operable menu looks like one where nothing moves.
    activedescendant: (() => {
      const id = el.getAttribute('aria-activedescendant');
      if (!id) return null;
      const target = document.getElementById(id);
      return { id, name: target ? accName(target).slice(0, 60) : null, exists: !!target };
    })()
  };
})()`;

/**
 * Counts the overlays a state opened — used to prove Escape and focus-out really close them.
 *
 * `suggestions` is the one that matters for RGAA 10.13, and it is deliberately narrow: the widget
 * lists of the home page used to be permanent `role="listbox"` elements (they are gone, the popup's listbox is the one
 * that counts now), so a generic listbox count never returned to zero and "Échap ne ferme pas la liste" became a false failure on a page where Échap closes it
 * perfectly. The combobox's own `aria-expanded` is the authoritative signal.
 */
export const OVERLAY_COUNT = `(() => {
  const open = sel => [...document.querySelectorAll(sel)].filter(el => {
    const r = el.getBoundingClientRect();
    return r.width > 0 && r.height > 0 && getComputedStyle(el).visibility !== 'hidden';
  }).length;
  const combo = document.querySelector('search-box input[type=search],[role=combobox]');
  return {
    listbox: open('[role=listbox]'),
    dialog: open('dialog[open],[role=dialog]'),
    menu: open('[role=menu]'),
    popover: open('[popover]:popover-open'),
    // The popup of <search-box>: one listbox inside a tab panel, under the Suggestions / Saved tabs.
    suggestions: open('[role=tabpanel] [role=listbox]'),
    suggestionOptions: open('[role=tabpanel] [role=listbox] [role=option]'),
    comboExpanded: combo ? combo.getAttribute('aria-expanded') : null
  };
})()`;
