# Accessibility (/mint/contributing/accessibility)



Accessibility here is an **audit-on-demand plus human review** discipline. There is no automatic barrier:
no a11y lint plugin, no CI job, and no axe usage in the application itself.

What there *is* is a real harness, and it is the most valuable thing on this page.

## The harness [#the-harness]

Eleven tracked files under `.claude/`, and the method is what makes it worth using: it drives a **real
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

  And `?noDevNotice=1` is not optional: the "under development" dialog **traps focus**, so without that flag
  every keyboard and focus check comes back clean for the wrong reason.
</Callout>

The harness's own documentation lists more than a dozen known false positives and negatives. Read it
before filing anything from a raw scan.

## The idioms it protects [#the-idioms-it-protects]

These are applied deliberately, each with its reasoning in the source.

<Accordions>
  <Accordion title="Page zones, and why `Alt+<digit>` is reserved">
    A composable declares the page's zones: an `F6` / `Shift+F6` cycle between them, each container carrying an
    id, `tabindex="-1"`, a marker attribute and an accessible name.

    `Alt+<digit>` is **reserved for global navigation**, on a stated principle: a shortcut is only accessible
    if it always means the same thing. So zone cycling uses `F6`, not a digit.

    The marker attribute does double duty — it is the focus-ring selector *and* the harness's anchor.
  </Accordion>

  <Accordion title="Skip links are buttons, not anchors">
    Because routing is hash-based, an `href="#id"` would be read as a navigation. So the per-zone skip links
    are `<button>` elements.

    They are rendered **once**, above the responsive branches, so ids are never duplicated; the host uses
    `display: contents` to stay out of the layout; and there is deliberately no wrapping `<nav>`, which would
    drown the landmark list.

    (The shell's own skip-to-content link *is* an anchor, with a handler that moves focus.)
  </Accordion>

  <Accordion title="Live regions use role=status and role=alert, never aria-live">
    There is no `aria-live` attribute anywhere. Live regions go through the two roles instead, and `role` is
    applied case by case — composite menus, tri-state checkboxes — each time with a comment.
  </Accordion>

  <Accordion title="`inert` to neutralise the rest of the page">
    The systematic choice for modal-like surfaces: the search page's drawer, the preview's floating panel, the
    agent layout, the sheet. Not `aria-hidden`, not a manual focus trap.
  </Accordion>
</Accordions>

## The five zones of the search page [#the-five-zones-of-the-search-page]

The dispositif is only fully built on one page, so this is what it looks like there — and it is the
reference for building it elsewhere.

| # | Element                  | Landmark exposed       | Focus lands on            | Present when           |
| - | ------------------------ | ---------------------- | ------------------------- | ---------------------- |
| 1 | `<search>`               | `search`, natively     | **the input**             | always                 |
| 2 | `<nav>`                  | `navigation`           | the container             | a tab search is active |
| 3 | `<section>`              | `region`               | the container             | there are filters      |
| 4 | `<section role="group">` | **none, deliberately** | the container             | there is a row count   |
| 5 | `<section>`              | `region`               | **the grid's active row** | always                 |

**Two zones target an element rather than their container**, and that split is deliberate: where a zone
has one obvious destination, stopping on the container would cost a keystroke for nothing — the search
field exists to be typed in, the list to be walked. Where the zone is a group of equivalent controls, the
container is the honest target: it is announced with the zone's name, and `Tab` then picks a control.

For zone 5 it is the **active** cell, not the first: the grid has a roving tabindex, so the active cell is
where the user left off. The container remains the fallback — with no results there is no row, and the
region also wraps the empty-state and error messages, so the shortcut keeps working.

The options zone is deliberately **not** a landmark: the page already exposes six, and past that, landmark
navigation stops being useful. A `role="group"` is still announced on focus.

## The shortcuts [#the-shortcuts]

Two families, and the distinction is the whole design.

| Scope                            | Keys                               | Action                                                                                                                     |
| -------------------------------- | ---------------------------------- | -------------------------------------------------------------------------------------------------------------------------- |
| **Global** — the same everywhere | `Alt+N`, `Alt+S`, `Alt+A`, `Alt+B` | New search, History (opens the panel beside the sidebar), Agents, Agent Builder (only when the license makes it available) |
|                                  | `/`, `Shift+/`, `Ctrl+K`           | the search field                                                                                                           |
|                                  | `Alt+0`, `Shift+?`                 | the shortcuts help                                                                                                         |
| **Contextual** — this page       | `F6`, `Shift+F6`                   | next / previous zone, cycling                                                                                              |
|                                  | `Tab`                              | the skip links, for direct access                                                                                          |

`F6` is the convention for "next region" — Windows, the ARIA practices, Office on the web, VS Code — so it
is contextual by nature, needs no numbering reserved, and has nothing to learn. The search field is the
exception, with its own keys, because reaching it is not a gesture specific to one page.

On the sidebar, shortcuts are attached to **actions rather than to the visible entries**, so a shortcut that
exists only on some pages is never the case. The letter is the initial of the entry — **N**ew search,
hi**S**tory, **A**gents, and `Alt+C` is reserved for **C**-workspaces, whose entry is still disabled and registers
nothing. The letters, like the entries, are declared once in `src/core/navigation-shortcuts.ts`; the agent's entry
depends on configuration, so it registers its own.

<Callout type="warn" title="Only two routes are covered">
  The page-zone composable is used on &#x2A;*the home page (`/`) and `/search`** — two of the seven routes. The rest have no
  zone cycle and no skip links.

  Worth stating plainly, because the machinery reads like an application-wide dispositif and is not one yet.
</Callout>

## Known defects, still open [#known-defects-still-open]

<Accordions>
  <Accordion title="The multi-selection bar is focusable while invisible">
    It is a library component, mounted outside the router outlet, and it is revealed by opacity and translation
    alone — no `hidden`, no `inert`, no `pointer-events: none`.

    So a keyboard user tabs into a bar they cannot see. Not fixable from the application alone.
  </Accordion>

  <Accordion title="A library component announces hardcoded French labels, duplicated">
    The preview's page navigator carries French `aria-label` strings that do not go through translation — and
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

* **`relative` on the scroll container** — without it, roughly 2 700 pixels of empty scroll appear;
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
