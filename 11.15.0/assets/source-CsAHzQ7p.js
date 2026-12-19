import{r as e}from"./rolldown-runtime-XKyaHtl9.js";import{t}from"./jsx-runtime-LKYXHABd.js";var n=e(t()),r={title:`Accessibility`,description:`The audit harness that lives in this repository, the idioms it exists to protect, how much of the application is actually covered — and the fact that none of it is enforced automatically.`,icon:`Accessibility`},i=`

Accessibility here is an **audit-on-demand plus human review** discipline. There is no automatic barrier:
no a11y lint plugin, no CI job, and no axe usage in the application itself.

What there *is* is a real harness, and it is the most valuable thing on this page.

## The harness [#the-harness]

Eleven tracked files under \`.claude/\`, and the method is what makes it worth using: it drives a **real
browser** over the debugging protocol, on the principle that the rendered accessibility tree is the only
truth.

<TypeTable
  type="{
  &#x22;What it scans&#x22;: {
    type: &#x22;both themes, really&#x22;,
    description:
      &#x22;It emulates the colour-scheme preference AND sets the class on the root element, then records a witness of which theme was actually in force at scan time — because the application can switch back mid-scan.&#x22;
  },
  &#x22;What else it exercises&#x22;: {
    type: &#x22;keyboard and reflow&#x22;,
    description: &#x22;A keyboard traversal, and reflow at 320 pixels. Per-route states are declared in the harness rather than guessed.&#x22;
  },
  &#x22;The second harness&#x22;: {
    type: &#x22;an external criteria grid&#x22;,
    description:
      &#x22;Replays a 52-criterion RGAA grid against two routes, yielding compliant / non-compliant / to-check verdicts — and can re-judge without driving the browser again.&#x22;
  }
}"
/>

<Callout type="warn" title="Two entry-point details that decide whether a scan means anything">
  The dev server is **HTTPS** with a self-signed certificate, and routes are hash-based.

  And \`?noDevNotice=1\` is not optional: the "under development" dialog **traps focus**, so without that flag
  every keyboard and focus check comes back clean for the wrong reason.
</Callout>

The harness's own documentation lists more than a dozen known false positives and negatives. Read it
before filing anything from a raw scan.

## The idioms it protects [#the-idioms-it-protects]

These are applied deliberately, each with its reasoning in the source.

<Accordions>
  <Accordion title="Page zones, and why \`Alt+<digit>\` is reserved">
    A composable declares the page's zones: an \`F6\` / \`Shift+F6\` cycle between them, each container carrying an
    id, \`tabindex="-1"\`, a marker attribute and an accessible name.

    \`Alt+<digit>\` is **reserved for global navigation**, on a stated principle: a shortcut is only accessible
    if it always means the same thing. So zone cycling uses \`F6\`, not a digit.

    The marker attribute does double duty — it is the focus-ring selector *and* the harness's anchor.
  </Accordion>

  <Accordion title="Skip links are buttons, not anchors">
    Because routing is hash-based, an \`href="#id"\` would be read as a navigation. So the per-zone skip links
    are \`<button>\` elements.

    They are rendered **once**, above the responsive branches, so ids are never duplicated; the host uses
    \`display: contents\` to stay out of the layout; and there is deliberately no wrapping \`<nav>\`, which would
    drown the landmark list.

    (The shell's own skip-to-content link *is* an anchor, with a handler that moves focus.)
  </Accordion>

  <Accordion title="Live regions use role=status and role=alert, never aria-live">
    There is no \`aria-live\` attribute anywhere. Live regions go through the two roles instead, and \`role\` is
    applied case by case — composite menus, tri-state checkboxes — each time with a comment.
  </Accordion>

  <Accordion title="\`inert\` to neutralise the rest of the page">
    The systematic choice for modal-like surfaces: the search page's drawer, the preview's floating panel, the
    agent layout, the sheet. Not \`aria-hidden\`, not a manual focus trap.
  </Accordion>
</Accordions>

## The five zones of the search page [#the-five-zones-of-the-search-page]

The dispositif is only fully built on one page, so this is what it looks like there — and it is the
reference for building it elsewhere.

| # | Element                  | Landmark exposed       | Focus lands on            | Present when           |
| - | ------------------------ | ---------------------- | ------------------------- | ---------------------- |
| 1 | \`<search>\`               | \`search\`, natively     | **the input**             | always                 |
| 2 | \`<nav>\`                  | \`navigation\`           | the container             | a tab search is active |
| 3 | \`<section>\`              | \`region\`               | the container             | there are filters      |
| 4 | \`<section role="group">\` | **none, deliberately** | the container             | there is a row count   |
| 5 | \`<section>\`              | \`region\`               | **the grid's active row** | always                 |

**Two zones target an element rather than their container**, and that split is deliberate: where a zone
has one obvious destination, stopping on the container would cost a keystroke for nothing — the search
field exists to be typed in, the list to be walked. Where the zone is a group of equivalent controls, the
container is the honest target: it is announced with the zone's name, and \`Tab\` then picks a control.

For zone 5 it is the **active** cell, not the first: the grid has a roving tabindex, so the active cell is
where the user left off. The container remains the fallback — with no results there is no row, and the
region also wraps the empty-state and error messages, so the shortcut keeps working.

The options zone is deliberately **not** a landmark: the page already exposes six, and past that, landmark
navigation stops being useful. A \`role="group"\` is still announced on focus.

## The shortcuts [#the-shortcuts]

Two families, and the distinction is the whole design.

| Scope                            | Keys                               | Action                                                                                                                     |
| -------------------------------- | ---------------------------------- | -------------------------------------------------------------------------------------------------------------------------- |
| **Global** — the same everywhere | \`Alt+N\`, \`Alt+S\`, \`Alt+A\`, \`Alt+B\` | New search, History (opens the panel beside the sidebar), Agents, Agent Builder (only when the license makes it available) |
|                                  | \`/\`, \`Shift+/\`, \`Ctrl+K\`           | the search field                                                                                                           |
|                                  | \`Alt+0\`, \`Shift+?\`                 | the shortcuts help                                                                                                         |
| **Contextual** — this page       | \`F6\`, \`Shift+F6\`                   | next / previous zone, cycling                                                                                              |
|                                  | \`Tab\`                              | the skip links, for direct access                                                                                          |

\`F6\` is the convention for "next region" — Windows, the ARIA practices, Office on the web, VS Code — so it
is contextual by nature, needs no numbering reserved, and has nothing to learn. The search field is the
exception, with its own keys, because reaching it is not a gesture specific to one page.

On the sidebar, shortcuts are attached to **actions rather than to the visible entries**, so a shortcut that
exists only on some pages is never the case. The letter is the initial of the entry — **N**ew search,
hi**S**tory, **A**gents, and \`Alt+C\` is reserved for **C**-workspaces, whose entry is still disabled and registers
nothing. The letters, like the entries, are declared once in \`src/core/navigation-shortcuts.ts\`; the agent's entry
depends on configuration, so it registers its own.

<Callout type="warn" title="Only two routes are covered">
  The page-zone composable is used on &#x2A;*the home page (\`/\`) and \`/search\`** — two of the seven routes. The rest have no
  zone cycle and no skip links.

  Worth stating plainly, because the machinery reads like an application-wide dispositif and is not one yet.
</Callout>

## Known defects, still open [#known-defects-still-open]

<Accordions>
  <Accordion title="The multi-selection bar is focusable while invisible">
    It is a library component, mounted outside the router outlet, and it is revealed by opacity and translation
    alone — no \`hidden\`, no \`inert\`, no \`pointer-events: none\`.

    So a keyboard user tabs into a bar they cannot see. Not fixable from the application alone.
  </Accordion>

  <Accordion title="A library component announces hardcoded French labels, duplicated">
    The preview's page navigator carries French \`aria-label\` strings that do not go through translation — and
    the *same* string on two different buttons, twice over. So first-page and previous-page are announced
    identically, as are next and last.

    Both an accessibility and an internationalisation defect, in a shared component this application mounts.
  </Accordion>

  <Accordion title="An empty result-categories region can be announced">
    The landmark, its skip link and its F6 zone render around a tab bar that draws nothing, in two
    configurations. See [Tabs and sorting](/mint/search/tabs-and-sorting) — and note the filters zone already
    paid for this once, which is why *that* one checks its content before announcing itself.
  </Accordion>
</Accordions>

## Three things not to undo [#three-things-not-to-undo]

From the work already done on the search layout, each measured:

* **\`relative\` on the scroll container** — without it, roughly 2 700 pixels of empty scroll appear;
* **the horizontal padding** — without it the focus ring is clipped;
* **the two responsive branches** — assumed duplication, not an oversight.

## What's next [#whats-next]

<Cards>
  <Card title="Verifying a change" href="/mint/contributing/verifying-a-change">
    Where this harness sits among the other checks.
  </Card>

  <Card title="Conventions" href="/mint/contributing/conventions">
    The markup idioms these rules build on.
  </Card>

  <Card title="Tabs and sorting" href="/mint/search/tabs-and-sorting">
    The empty-region defect in context.
  </Card>
</Cards>
`,a={contents:[{heading:void 0,content:`Accessibility here is an **audit-on-demand plus human review** discipline. There is no automatic barrier:
no a11y lint plugin, no CI job, and no axe usage in the application itself.`},{heading:void 0,content:`What there *is* is a real harness, and it is the most valuable thing on this page.`},{heading:`the-harness`,content:`Eleven tracked files under \`.claude/\`, and the method is what makes it worth using: it drives a **real
browser** over the debugging protocol, on the principle that the rendered accessibility tree is the only
truth.`},{heading:`the-harness`,content:`<TypeTable
  type="{
  &#x22;What it scans&#x22;: {
    type: &#x22;both themes, really&#x22;,
    description:
      &#x22;It emulates the colour-scheme preference AND sets the class on the root element, then records a witness of which theme was actually in force at scan time — because the application can switch back mid-scan.&#x22;
  },
  &#x22;What else it exercises&#x22;: {
    type: &#x22;keyboard and reflow&#x22;,
    description: &#x22;A keyboard traversal, and reflow at 320 pixels. Per-route states are declared in the harness rather than guessed.&#x22;
  },
  &#x22;The second harness&#x22;: {
    type: &#x22;an external criteria grid&#x22;,
    description:
      &#x22;Replays a 52-criterion RGAA grid against two routes, yielding compliant / non-compliant / to-check verdicts — and can re-judge without driving the browser again.&#x22;
  }
}"
/>`},{heading:`the-harness`,content:`The dev server is **HTTPS** with a self-signed certificate, and routes are hash-based.`},{heading:`the-harness`,content:'And `?noDevNotice=1` is not optional: the "under development" dialog **traps focus**, so without that flag\nevery keyboard and focus check comes back clean for the wrong reason.'},{heading:`the-harness`,content:`The harness's own documentation lists more than a dozen known false positives and negatives. Read it
before filing anything from a raw scan.`},{heading:`the-idioms-it-protects`,content:`These are applied deliberately, each with its reasoning in the source.`},{heading:`the-idioms-it-protects`,content:'A composable declares the page\'s zones: an `F6` / `Shift+F6` cycle between them, each container carrying an\nid, `tabindex="-1"`, a marker attribute and an accessible name.'},{heading:`the-idioms-it-protects`,content:"`Alt+<digit>` is **reserved for global navigation**, on a stated principle: a shortcut is only accessible\nif it always means the same thing. So zone cycling uses `F6`, not a digit."},{heading:`the-idioms-it-protects`,content:`The marker attribute does double duty — it is the focus-ring selector *and* the harness's anchor.`},{heading:`the-idioms-it-protects`,content:'Because routing is hash-based, an `href="#id"` would be read as a navigation. So the per-zone skip links\nare `<button>` elements.'},{heading:`the-idioms-it-protects`,content:"They are rendered **once**, above the responsive branches, so ids are never duplicated; the host uses\n`display: contents` to stay out of the layout; and there is deliberately no wrapping `<nav>`, which would\ndrown the landmark list."},{heading:`the-idioms-it-protects`,content:`(The shell's own skip-to-content link *is* an anchor, with a handler that moves focus.)`},{heading:`the-idioms-it-protects`,content:"There is no `aria-live` attribute anywhere. Live regions go through the two roles instead, and `role` is\napplied case by case — composite menus, tri-state checkboxes — each time with a comment."},{heading:`the-idioms-it-protects`,content:"The systematic choice for modal-like surfaces: the search page's drawer, the preview's floating panel, the\nagent layout, the sheet. Not `aria-hidden`, not a manual focus trap."},{heading:`the-five-zones-of-the-search-page`,content:`The dispositif is only fully built on one page, so this is what it looks like there — and it is the
reference for building it elsewhere.`},{heading:`the-five-zones-of-the-search-page`,content:`#`},{heading:`the-five-zones-of-the-search-page`,content:`Element`},{heading:`the-five-zones-of-the-search-page`,content:`Landmark exposed`},{heading:`the-five-zones-of-the-search-page`,content:`Focus lands on`},{heading:`the-five-zones-of-the-search-page`,content:`Present when`},{heading:`the-five-zones-of-the-search-page`,content:`1`},{heading:`the-five-zones-of-the-search-page`,content:"`<search>`"},{heading:`the-five-zones-of-the-search-page`,content:"`search`, natively"},{heading:`the-five-zones-of-the-search-page`,content:`**the input**`},{heading:`the-five-zones-of-the-search-page`,content:`always`},{heading:`the-five-zones-of-the-search-page`,content:`2`},{heading:`the-five-zones-of-the-search-page`,content:"`<nav>`"},{heading:`the-five-zones-of-the-search-page`,content:"`navigation`"},{heading:`the-five-zones-of-the-search-page`,content:`the container`},{heading:`the-five-zones-of-the-search-page`,content:`a tab search is active`},{heading:`the-five-zones-of-the-search-page`,content:`3`},{heading:`the-five-zones-of-the-search-page`,content:"`<section>`"},{heading:`the-five-zones-of-the-search-page`,content:"`region`"},{heading:`the-five-zones-of-the-search-page`,content:`the container`},{heading:`the-five-zones-of-the-search-page`,content:`there are filters`},{heading:`the-five-zones-of-the-search-page`,content:`4`},{heading:`the-five-zones-of-the-search-page`,content:'`<section role="group">`'},{heading:`the-five-zones-of-the-search-page`,content:`**none, deliberately**`},{heading:`the-five-zones-of-the-search-page`,content:`the container`},{heading:`the-five-zones-of-the-search-page`,content:`there is a row count`},{heading:`the-five-zones-of-the-search-page`,content:`5`},{heading:`the-five-zones-of-the-search-page`,content:"`<section>`"},{heading:`the-five-zones-of-the-search-page`,content:"`region`"},{heading:`the-five-zones-of-the-search-page`,content:`**the grid's active row**`},{heading:`the-five-zones-of-the-search-page`,content:`always`},{heading:`the-five-zones-of-the-search-page`,content:`**Two zones target an element rather than their container**, and that split is deliberate: where a zone
has one obvious destination, stopping on the container would cost a keystroke for nothing — the search
field exists to be typed in, the list to be walked. Where the zone is a group of equivalent controls, the
container is the honest target: it is announced with the zone's name, and \`Tab\` then picks a control.`},{heading:`the-five-zones-of-the-search-page`,content:`For zone 5 it is the **active** cell, not the first: the grid has a roving tabindex, so the active cell is
where the user left off. The container remains the fallback — with no results there is no row, and the
region also wraps the empty-state and error messages, so the shortcut keeps working.`},{heading:`the-five-zones-of-the-search-page`,content:'The options zone is deliberately **not** a landmark: the page already exposes six, and past that, landmark\nnavigation stops being useful. A `role="group"` is still announced on focus.'},{heading:`the-shortcuts`,content:`Two families, and the distinction is the whole design.`},{heading:`the-shortcuts`,content:`Scope`},{heading:`the-shortcuts`,content:`Keys`},{heading:`the-shortcuts`,content:`Action`},{heading:`the-shortcuts`,content:`**Global** — the same everywhere`},{heading:`the-shortcuts`,content:"`Alt+N`, `Alt+S`, `Alt+A`, `Alt+B`"},{heading:`the-shortcuts`,content:`New search, History (opens the panel beside the sidebar), Agents, Agent Builder (only when the license makes it available)`},{heading:`the-shortcuts`,content:"`/`, `Shift+/`, `Ctrl+K`"},{heading:`the-shortcuts`,content:`the search field`},{heading:`the-shortcuts`,content:"`Alt+0`, `Shift+?`"},{heading:`the-shortcuts`,content:`the shortcuts help`},{heading:`the-shortcuts`,content:`**Contextual** — this page`},{heading:`the-shortcuts`,content:"`F6`, `Shift+F6`"},{heading:`the-shortcuts`,content:`next / previous zone, cycling`},{heading:`the-shortcuts`,content:"`Tab`"},{heading:`the-shortcuts`,content:`the skip links, for direct access`},{heading:`the-shortcuts`,content:`\`F6\` is the convention for "next region" — Windows, the ARIA practices, Office on the web, VS Code — so it
is contextual by nature, needs no numbering reserved, and has nothing to learn. The search field is the
exception, with its own keys, because reaching it is not a gesture specific to one page.`},{heading:`the-shortcuts`,content:`On the sidebar, shortcuts are attached to **actions rather than to the visible entries**, so a shortcut that
exists only on some pages is never the case. The letter is the initial of the entry — **N**ew search,
hi**S**tory, **A**gents, and \`Alt+C\` is reserved for **C**-workspaces, whose entry is still disabled and registers
nothing. The letters, like the entries, are declared once in \`src/core/navigation-shortcuts.ts\`; the agent's entry
depends on configuration, so it registers its own.`},{heading:`the-shortcuts`,content:"The page-zone composable is used on &#x2A;*the home page (`/`) and `/search`** — two of the seven routes. The rest have no\nzone cycle and no skip links."},{heading:`the-shortcuts`,content:`Worth stating plainly, because the machinery reads like an application-wide dispositif and is not one yet.`},{heading:`known-defects-still-open`,content:"It is a library component, mounted outside the router outlet, and it is revealed by opacity and translation\nalone — no `hidden`, no `inert`, no `pointer-events: none`."},{heading:`known-defects-still-open`,content:`So a keyboard user tabs into a bar they cannot see. Not fixable from the application alone.`},{heading:`known-defects-still-open`,content:`The preview's page navigator carries French \`aria-label\` strings that do not go through translation — and
the *same* string on two different buttons, twice over. So first-page and previous-page are announced
identically, as are next and last.`},{heading:`known-defects-still-open`,content:`Both an accessibility and an internationalisation defect, in a shared component this application mounts.`},{heading:`known-defects-still-open`,content:`The landmark, its skip link and its F6 zone render around a tab bar that draws nothing, in two
configurations. See Tabs and sorting — and note the filters zone already
paid for this once, which is why *that* one checks its content before announcing itself.`},{heading:`three-things-not-to-undo`,content:`From the work already done on the search layout, each measured:`},{heading:`three-things-not-to-undo`,content:"**`relative` on the scroll container** — without it, roughly 2 700 pixels of empty scroll appear;"},{heading:`three-things-not-to-undo`,content:`**the horizontal padding** — without it the focus ring is clipped;`},{heading:`three-things-not-to-undo`,content:`**the two responsive branches** — assumed duplication, not an oversight.`},{heading:`whats-next`,content:`Where this harness sits among the other checks.`},{heading:`whats-next`,content:`The markup idioms these rules build on.`},{heading:`whats-next`,content:`The empty-region defect in context.`}],headings:[{id:`the-harness`,content:`The harness`},{id:`the-idioms-it-protects`,content:`The idioms it protects`},{id:`the-five-zones-of-the-search-page`,content:`The five zones of the search page`},{id:`the-shortcuts`,content:`The shortcuts`},{id:`known-defects-still-open`,content:`Known defects, still open`},{id:`three-things-not-to-undo`,content:`Three things not to undo`},{id:`whats-next`,content:`What's next`}]},o=[{depth:2,url:`#the-harness`,title:(0,n.jsx)(n.Fragment,{children:`The harness`})},{depth:2,url:`#the-idioms-it-protects`,title:(0,n.jsx)(n.Fragment,{children:`The idioms it protects`})},{depth:2,url:`#the-five-zones-of-the-search-page`,title:(0,n.jsx)(n.Fragment,{children:`The five zones of the search page`})},{depth:2,url:`#the-shortcuts`,title:(0,n.jsx)(n.Fragment,{children:`The shortcuts`})},{depth:2,url:`#known-defects-still-open`,title:(0,n.jsx)(n.Fragment,{children:`Known defects, still open`})},{depth:2,url:`#three-things-not-to-undo`,title:(0,n.jsx)(n.Fragment,{children:`Three things not to undo`})},{depth:2,url:`#whats-next`,title:(0,n.jsx)(n.Fragment,{children:`What's next`})}];function s(e){let t={a:`a`,code:`code`,em:`em`,h2:`h2`,li:`li`,p:`p`,strong:`strong`,table:`table`,tbody:`tbody`,td:`td`,th:`th`,thead:`thead`,tr:`tr`,ul:`ul`,...e.components},{Accordion:r,Accordions:i,Callout:a,Card:o,Cards:s,TypeTable:c}=t;return r||l(`Accordion`,!0),i||l(`Accordions`,!0),a||l(`Callout`,!0),o||l(`Card`,!0),s||l(`Cards`,!0),c||l(`TypeTable`,!0),(0,n.jsxs)(n.Fragment,{children:[(0,n.jsxs)(t.p,{children:[`Accessibility here is an `,(0,n.jsx)(t.strong,{children:`audit-on-demand plus human review`}),` discipline. There is no automatic barrier:
no a11y lint plugin, no CI job, and no axe usage in the application itself.`]}),`
`,(0,n.jsxs)(t.p,{children:[`What there `,(0,n.jsx)(t.em,{children:`is`}),` is a real harness, and it is the most valuable thing on this page.`]}),`
`,(0,n.jsx)(t.h2,{id:`the-harness`,children:`The harness`}),`
`,(0,n.jsxs)(t.p,{children:[`Eleven tracked files under `,(0,n.jsx)(t.code,{children:`.claude/`}),`, and the method is what makes it worth using: it drives a `,(0,n.jsx)(t.strong,{children:`real
browser`}),` over the debugging protocol, on the principle that the rendered accessibility tree is the only
truth.`]}),`
`,(0,n.jsx)(c,{type:{"What it scans":{type:`both themes, really`,description:`It emulates the colour-scheme preference AND sets the class on the root element, then records a witness of which theme was actually in force at scan time — because the application can switch back mid-scan.`},"What else it exercises":{type:`keyboard and reflow`,description:`A keyboard traversal, and reflow at 320 pixels. Per-route states are declared in the harness rather than guessed.`},"The second harness":{type:`an external criteria grid`,description:`Replays a 52-criterion RGAA grid against two routes, yielding compliant / non-compliant / to-check verdicts — and can re-judge without driving the browser again.`}}}),`
`,(0,n.jsxs)(a,{type:`warn`,title:`Two entry-point details that decide whether a scan means anything`,children:[(0,n.jsxs)(t.p,{children:[`The dev server is `,(0,n.jsx)(t.strong,{children:`HTTPS`}),` with a self-signed certificate, and routes are hash-based.`]}),(0,n.jsxs)(t.p,{children:[`And `,(0,n.jsx)(t.code,{children:`?noDevNotice=1`}),` is not optional: the "under development" dialog `,(0,n.jsx)(t.strong,{children:`traps focus`}),`, so without that flag
every keyboard and focus check comes back clean for the wrong reason.`]})]}),`
`,(0,n.jsx)(t.p,{children:`The harness's own documentation lists more than a dozen known false positives and negatives. Read it
before filing anything from a raw scan.`}),`
`,(0,n.jsx)(t.h2,{id:`the-idioms-it-protects`,children:`The idioms it protects`}),`
`,(0,n.jsx)(t.p,{children:`These are applied deliberately, each with its reasoning in the source.`}),`
`,(0,n.jsxs)(i,{children:[(0,n.jsxs)(r,{title:"Page zones, and why `Alt+<digit>` is reserved",children:[(0,n.jsxs)(t.p,{children:[`A composable declares the page's zones: an `,(0,n.jsx)(t.code,{children:`F6`}),` / `,(0,n.jsx)(t.code,{children:`Shift+F6`}),` cycle between them, each container carrying an
id, `,(0,n.jsx)(t.code,{children:`tabindex="-1"`}),`, a marker attribute and an accessible name.`]}),(0,n.jsxs)(t.p,{children:[(0,n.jsx)(t.code,{children:`Alt+<digit>`}),` is `,(0,n.jsx)(t.strong,{children:`reserved for global navigation`}),`, on a stated principle: a shortcut is only accessible
if it always means the same thing. So zone cycling uses `,(0,n.jsx)(t.code,{children:`F6`}),`, not a digit.`]}),(0,n.jsxs)(t.p,{children:[`The marker attribute does double duty — it is the focus-ring selector `,(0,n.jsx)(t.em,{children:`and`}),` the harness's anchor.`]})]}),(0,n.jsxs)(r,{title:`Skip links are buttons, not anchors`,children:[(0,n.jsxs)(t.p,{children:[`Because routing is hash-based, an `,(0,n.jsx)(t.code,{children:`href="#id"`}),` would be read as a navigation. So the per-zone skip links
are `,(0,n.jsx)(t.code,{children:`<button>`}),` elements.`]}),(0,n.jsxs)(t.p,{children:[`They are rendered `,(0,n.jsx)(t.strong,{children:`once`}),`, above the responsive branches, so ids are never duplicated; the host uses
`,(0,n.jsx)(t.code,{children:`display: contents`}),` to stay out of the layout; and there is deliberately no wrapping `,(0,n.jsx)(t.code,{children:`<nav>`}),`, which would
drown the landmark list.`]}),(0,n.jsxs)(t.p,{children:[`(The shell's own skip-to-content link `,(0,n.jsx)(t.em,{children:`is`}),` an anchor, with a handler that moves focus.)`]})]}),(0,n.jsx)(r,{title:`Live regions use role=status and role=alert, never aria-live`,children:(0,n.jsxs)(t.p,{children:[`There is no `,(0,n.jsx)(t.code,{children:`aria-live`}),` attribute anywhere. Live regions go through the two roles instead, and `,(0,n.jsx)(t.code,{children:`role`}),` is
applied case by case — composite menus, tri-state checkboxes — each time with a comment.`]})}),(0,n.jsx)(r,{title:"`inert` to neutralise the rest of the page",children:(0,n.jsxs)(t.p,{children:[`The systematic choice for modal-like surfaces: the search page's drawer, the preview's floating panel, the
agent layout, the sheet. Not `,(0,n.jsx)(t.code,{children:`aria-hidden`}),`, not a manual focus trap.`]})})]}),`
`,(0,n.jsx)(t.h2,{id:`the-five-zones-of-the-search-page`,children:`The five zones of the search page`}),`
`,(0,n.jsx)(t.p,{children:`The dispositif is only fully built on one page, so this is what it looks like there — and it is the
reference for building it elsewhere.`}),`
`,(0,n.jsxs)(t.table,{children:[(0,n.jsx)(t.thead,{children:(0,n.jsxs)(t.tr,{children:[(0,n.jsx)(t.th,{children:`#`}),(0,n.jsx)(t.th,{children:`Element`}),(0,n.jsx)(t.th,{children:`Landmark exposed`}),(0,n.jsx)(t.th,{children:`Focus lands on`}),(0,n.jsx)(t.th,{children:`Present when`})]})}),(0,n.jsxs)(t.tbody,{children:[(0,n.jsxs)(t.tr,{children:[(0,n.jsx)(t.td,{children:`1`}),(0,n.jsx)(t.td,{children:(0,n.jsx)(t.code,{children:`<search>`})}),(0,n.jsxs)(t.td,{children:[(0,n.jsx)(t.code,{children:`search`}),`, natively`]}),(0,n.jsx)(t.td,{children:(0,n.jsx)(t.strong,{children:`the input`})}),(0,n.jsx)(t.td,{children:`always`})]}),(0,n.jsxs)(t.tr,{children:[(0,n.jsx)(t.td,{children:`2`}),(0,n.jsx)(t.td,{children:(0,n.jsx)(t.code,{children:`<nav>`})}),(0,n.jsx)(t.td,{children:(0,n.jsx)(t.code,{children:`navigation`})}),(0,n.jsx)(t.td,{children:`the container`}),(0,n.jsx)(t.td,{children:`a tab search is active`})]}),(0,n.jsxs)(t.tr,{children:[(0,n.jsx)(t.td,{children:`3`}),(0,n.jsx)(t.td,{children:(0,n.jsx)(t.code,{children:`<section>`})}),(0,n.jsx)(t.td,{children:(0,n.jsx)(t.code,{children:`region`})}),(0,n.jsx)(t.td,{children:`the container`}),(0,n.jsx)(t.td,{children:`there are filters`})]}),(0,n.jsxs)(t.tr,{children:[(0,n.jsx)(t.td,{children:`4`}),(0,n.jsx)(t.td,{children:(0,n.jsx)(t.code,{children:`<section role="group">`})}),(0,n.jsx)(t.td,{children:(0,n.jsx)(t.strong,{children:`none, deliberately`})}),(0,n.jsx)(t.td,{children:`the container`}),(0,n.jsx)(t.td,{children:`there is a row count`})]}),(0,n.jsxs)(t.tr,{children:[(0,n.jsx)(t.td,{children:`5`}),(0,n.jsx)(t.td,{children:(0,n.jsx)(t.code,{children:`<section>`})}),(0,n.jsx)(t.td,{children:(0,n.jsx)(t.code,{children:`region`})}),(0,n.jsx)(t.td,{children:(0,n.jsx)(t.strong,{children:`the grid's active row`})}),(0,n.jsx)(t.td,{children:`always`})]})]})]}),`
`,(0,n.jsxs)(t.p,{children:[(0,n.jsx)(t.strong,{children:`Two zones target an element rather than their container`}),`, and that split is deliberate: where a zone
has one obvious destination, stopping on the container would cost a keystroke for nothing — the search
field exists to be typed in, the list to be walked. Where the zone is a group of equivalent controls, the
container is the honest target: it is announced with the zone's name, and `,(0,n.jsx)(t.code,{children:`Tab`}),` then picks a control.`]}),`
`,(0,n.jsxs)(t.p,{children:[`For zone 5 it is the `,(0,n.jsx)(t.strong,{children:`active`}),` cell, not the first: the grid has a roving tabindex, so the active cell is
where the user left off. The container remains the fallback — with no results there is no row, and the
region also wraps the empty-state and error messages, so the shortcut keeps working.`]}),`
`,(0,n.jsxs)(t.p,{children:[`The options zone is deliberately `,(0,n.jsx)(t.strong,{children:`not`}),` a landmark: the page already exposes six, and past that, landmark
navigation stops being useful. A `,(0,n.jsx)(t.code,{children:`role="group"`}),` is still announced on focus.`]}),`
`,(0,n.jsx)(t.h2,{id:`the-shortcuts`,children:`The shortcuts`}),`
`,(0,n.jsx)(t.p,{children:`Two families, and the distinction is the whole design.`}),`
`,(0,n.jsxs)(t.table,{children:[(0,n.jsx)(t.thead,{children:(0,n.jsxs)(t.tr,{children:[(0,n.jsx)(t.th,{children:`Scope`}),(0,n.jsx)(t.th,{children:`Keys`}),(0,n.jsx)(t.th,{children:`Action`})]})}),(0,n.jsxs)(t.tbody,{children:[(0,n.jsxs)(t.tr,{children:[(0,n.jsxs)(t.td,{children:[(0,n.jsx)(t.strong,{children:`Global`}),` — the same everywhere`]}),(0,n.jsxs)(t.td,{children:[(0,n.jsx)(t.code,{children:`Alt+N`}),`, `,(0,n.jsx)(t.code,{children:`Alt+S`}),`, `,(0,n.jsx)(t.code,{children:`Alt+A`}),`, `,(0,n.jsx)(t.code,{children:`Alt+B`})]}),(0,n.jsx)(t.td,{children:`New search, History (opens the panel beside the sidebar), Agents, Agent Builder (only when the license makes it available)`})]}),(0,n.jsxs)(t.tr,{children:[(0,n.jsx)(t.td,{}),(0,n.jsxs)(t.td,{children:[(0,n.jsx)(t.code,{children:`/`}),`, `,(0,n.jsx)(t.code,{children:`Shift+/`}),`, `,(0,n.jsx)(t.code,{children:`Ctrl+K`})]}),(0,n.jsx)(t.td,{children:`the search field`})]}),(0,n.jsxs)(t.tr,{children:[(0,n.jsx)(t.td,{}),(0,n.jsxs)(t.td,{children:[(0,n.jsx)(t.code,{children:`Alt+0`}),`, `,(0,n.jsx)(t.code,{children:`Shift+?`})]}),(0,n.jsx)(t.td,{children:`the shortcuts help`})]}),(0,n.jsxs)(t.tr,{children:[(0,n.jsxs)(t.td,{children:[(0,n.jsx)(t.strong,{children:`Contextual`}),` — this page`]}),(0,n.jsxs)(t.td,{children:[(0,n.jsx)(t.code,{children:`F6`}),`, `,(0,n.jsx)(t.code,{children:`Shift+F6`})]}),(0,n.jsx)(t.td,{children:`next / previous zone, cycling`})]}),(0,n.jsxs)(t.tr,{children:[(0,n.jsx)(t.td,{}),(0,n.jsx)(t.td,{children:(0,n.jsx)(t.code,{children:`Tab`})}),(0,n.jsx)(t.td,{children:`the skip links, for direct access`})]})]})]}),`
`,(0,n.jsxs)(t.p,{children:[(0,n.jsx)(t.code,{children:`F6`}),` is the convention for "next region" — Windows, the ARIA practices, Office on the web, VS Code — so it
is contextual by nature, needs no numbering reserved, and has nothing to learn. The search field is the
exception, with its own keys, because reaching it is not a gesture specific to one page.`]}),`
`,(0,n.jsxs)(t.p,{children:[`On the sidebar, shortcuts are attached to `,(0,n.jsx)(t.strong,{children:`actions rather than to the visible entries`}),`, so a shortcut that
exists only on some pages is never the case. The letter is the initial of the entry — `,(0,n.jsx)(t.strong,{children:`N`}),`ew search,
hi`,(0,n.jsx)(t.strong,{children:`S`}),`tory, `,(0,n.jsx)(t.strong,{children:`A`}),`gents, and `,(0,n.jsx)(t.code,{children:`Alt+C`}),` is reserved for `,(0,n.jsx)(t.strong,{children:`C`}),`-workspaces, whose entry is still disabled and registers
nothing. The letters, like the entries, are declared once in `,(0,n.jsx)(t.code,{children:`src/core/navigation-shortcuts.ts`}),`; the agent's entry
depends on configuration, so it registers its own.`]}),`
`,(0,n.jsxs)(a,{type:`warn`,title:`Only two routes are covered`,children:[(0,n.jsxs)(t.p,{children:[`The page-zone composable is used on `,(0,n.jsxs)(t.strong,{children:[`the home page (`,(0,n.jsx)(t.code,{children:`/`}),`) and `,(0,n.jsx)(t.code,{children:`/search`})]}),` — two of the seven routes. The rest have no
zone cycle and no skip links.`]}),(0,n.jsx)(t.p,{children:`Worth stating plainly, because the machinery reads like an application-wide dispositif and is not one yet.`})]}),`
`,(0,n.jsx)(t.h2,{id:`known-defects-still-open`,children:`Known defects, still open`}),`
`,(0,n.jsxs)(i,{children:[(0,n.jsxs)(r,{title:`The multi-selection bar is focusable while invisible`,children:[(0,n.jsxs)(t.p,{children:[`It is a library component, mounted outside the router outlet, and it is revealed by opacity and translation
alone — no `,(0,n.jsx)(t.code,{children:`hidden`}),`, no `,(0,n.jsx)(t.code,{children:`inert`}),`, no `,(0,n.jsx)(t.code,{children:`pointer-events: none`}),`.`]}),(0,n.jsx)(t.p,{children:`So a keyboard user tabs into a bar they cannot see. Not fixable from the application alone.`})]}),(0,n.jsxs)(r,{title:`A library component announces hardcoded French labels, duplicated`,children:[(0,n.jsxs)(t.p,{children:[`The preview's page navigator carries French `,(0,n.jsx)(t.code,{children:`aria-label`}),` strings that do not go through translation — and
the `,(0,n.jsx)(t.em,{children:`same`}),` string on two different buttons, twice over. So first-page and previous-page are announced
identically, as are next and last.`]}),(0,n.jsx)(t.p,{children:`Both an accessibility and an internationalisation defect, in a shared component this application mounts.`})]}),(0,n.jsx)(r,{title:`An empty result-categories region can be announced`,children:(0,n.jsxs)(t.p,{children:[`The landmark, its skip link and its F6 zone render around a tab bar that draws nothing, in two
configurations. See `,(0,n.jsx)(t.a,{href:`/mint/search/tabs-and-sorting`,children:`Tabs and sorting`}),` — and note the filters zone already
paid for this once, which is why `,(0,n.jsx)(t.em,{children:`that`}),` one checks its content before announcing itself.`]})})]}),`
`,(0,n.jsx)(t.h2,{id:`three-things-not-to-undo`,children:`Three things not to undo`}),`
`,(0,n.jsx)(t.p,{children:`From the work already done on the search layout, each measured:`}),`
`,(0,n.jsxs)(t.ul,{children:[`
`,(0,n.jsxs)(t.li,{children:[(0,n.jsxs)(t.strong,{children:[(0,n.jsx)(t.code,{children:`relative`}),` on the scroll container`]}),` — without it, roughly 2 700 pixels of empty scroll appear;`]}),`
`,(0,n.jsxs)(t.li,{children:[(0,n.jsx)(t.strong,{children:`the horizontal padding`}),` — without it the focus ring is clipped;`]}),`
`,(0,n.jsxs)(t.li,{children:[(0,n.jsx)(t.strong,{children:`the two responsive branches`}),` — assumed duplication, not an oversight.`]}),`
`]}),`
`,(0,n.jsx)(t.h2,{id:`whats-next`,children:`What's next`}),`
`,(0,n.jsxs)(s,{children:[(0,n.jsx)(o,{title:`Verifying a change`,href:`/mint/contributing/verifying-a-change`,children:(0,n.jsx)(t.p,{children:`Where this harness sits among the other checks.`})}),(0,n.jsx)(o,{title:`Conventions`,href:`/mint/contributing/conventions`,children:(0,n.jsx)(t.p,{children:`The markup idioms these rules build on.`})}),(0,n.jsx)(o,{title:`Tabs and sorting`,href:`/mint/search/tabs-and-sorting`,children:(0,n.jsx)(t.p,{children:`The empty-region defect in context.`})})]})]})}function c(e={}){let{wrapper:t}=e.components||{};return t?(0,n.jsx)(t,{...e,children:(0,n.jsx)(s,{...e})}):s(e)}function l(e,t){throw Error(`Expected `+(t?`component`:`object`)+" `"+e+"` to be defined: you likely forgot to import, pass, or provide it.")}export{i as _markdown,c as default,r as frontmatter,a as structuredData,o as toc};