# The iframe protocol (/mint/documents/iframe-protocol)



This page describes the boundary. On one side, Mint's Angular application; on the other, a plain script
running inside the previewed document. Neither side can see the other's state, so everything they do
together is a message — and the set of messages is larger, and more one-sided, than either side's code
suggests.

Read this before touching either half.

## Where `preview.js` comes from [#where-previewjs-comes-from]

The confusing part first: &#x2A;*`preview.js` and `preview.css` live in this repository, and nothing in this
repository loads them.** There is no `<script>` tag for them in `index.html`, and no code builds a URL
to them.

What Mint does is *publish* them, three times over. The build copies `src/assets` to `/assets/`, copies
the JavaScript a second time to `/preview/`, and declares `preview.css` as a non-injected style entry —
which emits it at the root as well:

```json title="angular.json" partial
{ "glob": "**/*.js", "input": "src/assets/", "output": "preview/" }
```

The injection happens on the **server**, into the cached-content HTML it generates. That is what the
`browserUrl` field in the preview request body is for: it tells the backend where this application is
served from, so the HTML it writes can point back at the right copy.

<Callout type="warn" title="Inferred, not confirmed">
  The link from `browserUrl` to a server-side `<script src="…/preview/preview.js">` is an inference. Two
  halves are certain — the request does send `browserUrl`, and the build does produce a `preview/`
  directory that nothing here consumes. The server side cannot be verified from this repository.

  It is corroborated by the worker URL, which `preview.js` builds from an `appname` the **host** hands it
  on `init` — a script inside the iframe has no other way to know its own asset base. Note it has two
  branches: `${window.origin}/app/<appname>/assets/worker.js` normally, and
  `${window.origin}/assets/worker.js` when the origin is `localhost:4200`. That second branch is what the
  dev-proxy pitfall below is about.
</Callout>

## Host to iframe [#host-to-iframe]

One dispatch, on `data.action` — never `data.type`, which is the other direction's key. The host posts
with `targetOrigin: "*"`, with no pinning, and silently does nothing if no iframe has registered.

| `action`                                                             | payload                         | sent when                                                                                                           |
| -------------------------------------------------------------------- | ------------------------------- | ------------------------------------------------------------------------------------------------------------------- |
| `init`                                                               | `{ highlights, appname }`       | the iframe reports `ready`                                                                                          |
| `get-html` / `get-html-webworker`                                    | `{ id, ids, previewData }`      | extracts are needed — see the flag below                                                                            |
| `highlight`                                                          | `{ highlights }`                | a category is toggled                                                                                               |
| `select`                                                             | `{ id, usePassageHighlighter }` | an occurrence is activated from a panel                                                                             |
| `unselect`                                                           | —                               | the selection is cleared                                                                                            |
| `zoom-in` / `zoom-out` / `zoom-fit`                                  | —                               | the zoom controls                                                                                                   |
| `toggle-description`                                                 | `{ show }`                      | the description toggle                                                                                              |
| `goto-page` / `next-page` / `prev-page` / `first-page` / `last-page` | `{ page }` or —                 | the page navigator (a continuous preview has none: `goto-page` scrolls to `sq-page-start-N`, the others do nothing) |
| `get-text` / `get-positions`                                         | `{ ids }` / `{ highlight }`     | **never — no sender exists**                                                                                        |

Mint itself sends `select` twice: once for a snippet, with the passage highlighter on, and once for a
page start, with it off.

## Iframe to host [#iframe-to-host]

One funnel, and the key is `type`. It posts to `parent`, plus `parent.parent` when the document is in a
frameset — never to `top`.

| `type`                                       | payload                               | consumed by                                                                                                      |
| -------------------------------------------- | ------------------------------------- | ---------------------------------------------------------------------------------------------------------------- |
| `ready`                                      | —                                     | the library, and Mint                                                                                            |
| `page-info`                                  | `{ total, current }`                  | the library                                                                                                      |
| `get-html-results` / `…-webworker`           | extracts                              | the library                                                                                                      |
| `zoom-changed`                               | `{ factor, min, max }`                | the library — it disables the zoom buttons at the bounds                                                         |
| `current-page`                               | a page element id (`sq-page-start-N`) | the library (the page indicator follows the scroll) and Mint (back to the last page when the conversion changes) |
| `description-visible`                        | `true`                                | **Mint only**                                                                                                    |
| `scroll`                                     | `{ x, y }`                            | nothing in these repositories                                                                                    |
| `selected-position`                          | a vertical position                   | nothing in these repositories                                                                                    |
| `text-selection`                             | `{ selectedText, position }`          | nothing in these repositories                                                                                    |
| `highlight-hover`                            | `{ id, position }`                    | **nothing here — declared external**                                                                             |
| `get-text-results` / `get-positions-results` | text / positions                      | nothing in these repositories                                                                                    |

`zoom-changed` is sent when the document loads, on `ready`, and each time the scale changes — a button, the
wheel, a fit — with the bounds the zoom moves within, so the host never has to copy them. It is not sent when
a step changes nothing (a click on a bound). An iframe that predates it simply never sends it, and the host then
leaves both zoom buttons enabled.

<Callout type="warn" title="`highlight-hover` has consumers outside this repository">
  The code says so, at the emission site, and it states the invariants that outside consumer relies on:
  the last state always wins, enter and leave keep their order, and the position is measured at emission
  time. A throttle may reduce the volume; it must never change what is observed.

  **Never remove or reorder an outbound message.** The other five unconsumed types carry no such
  statement — they are plausibly external too, but the code does not say so, so treat only this one as
  documented-external.
</Callout>

## Three origin postures [#three-origin-postures]

The same boundary is checked three different ways, depending on which code is listening. This is worth
knowing before adding a fourth.

<TypeTable
  type="{
  &#x22;The iframe, inbound&#x22;: {
    type: &#x22;an allowlist&#x22;,
    description:
      &#x22;TRUSTED_ORIGINS holds its own origin plus http://localhost:4200 and https://localhost:4200. Those two dev origins are hardcoded in a static asset with no build-time conditionals, so they ship to production. There is no event.source check, and data.action is read with no guard on event.data.&#x22;
  },
  &#x22;The library, inbound&#x22;: {
    type: &#x22;nothing&#x22;,
    description: &#x22;No origin check and no source check at all, in either of its two listeners.&#x22;
  },
  &#x22;Mint, inbound&#x22;: {
    type: &#x22;the source&#x22;,
    description:
      &#x22;Checks event.source, with the reason written down: several preview-content instances share the window, so without it every instance handles every message.&#x22;
  }
}"
/>

## `PREVIEW_CONFIG` and the worker [#preview_config-and-the-worker]

The token has one field, `allowWorker`, one injector, and one branch. Its **entire** effect is which of
two action strings gets posted:

```ts title="what allowWorker decides" partial
if (this.allowWorker) this.sendMessage({ action: "get-html-webworker", id, ids, previewData });
else this.sendMessage({ action: "get-html", id, ids, previewData });
```

Mint provides `{ allowWorker: true }`. The library itself never creates a `Worker`.

**The real worker is created inside the iframe**, as a same-origin classic script, and what it computes
is pure array bookkeeping: pick the category, sort locations to align with the extracts, assign an index
and an id, drop empties, then re-sort by relevance. No DOM, no network.

Turning the flag off costs nothing in capability — the main-thread path is a line-for-line equivalent,
same sorts, same id shape, same filter. Sanitisation happens on the main thread either way.

<Callout type="warn" title="`InlineWorker` is a decoy">
  The library exports an `InlineWorker` that builds a worker from a `blob:` URL — the classic CSP hazard,
  and the first thing anyone finds when searching for the preview's worker. &#x2A;*It is never instantiated.**
  The only other mentions of the identifier are the export list and the type of a field that is declared
  and never assigned.

  So the relevant CSP directives are `script-src` and `worker-src` for a **same-origin URL**. `blob:` is
  irrelevant here.
</Callout>

## Pitfalls [#pitfalls]

<Accordions>
  <Accordion title="The extracts list is empty for the first document after a page load, then works">
    The exact signature of a dead worker. `new Worker()` does not throw when the script cannot be fetched —
    a 404, a wrong app name, a CSP rule — it fails asynchronously.

    The error handler clears the support flag and later requests fall back to the direct path. **But the
    request already in flight is lost**: the service stays in its fetching state and the extracts are never
    delivered for that document. Hence: empty for the first, normal from the second onward.
  </Accordion>

  <Accordion title="A duplicate `ready` can resolve the wait for the previous document">
    Worth knowing as a **fixed** bug, because the fix is one condition and easy to remove by accident. The
    iframe posts to `parent` *and* `parent.parent` to cover framesets — and when the application already
    *is* `parent`, those are the same window, so every host listener ran twice for every message.

    The guard is `parent.parent !== parent`, so the second post now happens only inside a real frameset. Its
    comment names what it buys beyond halving the volume: a duplicate `ready` from the *previous* document
    could resolve the wait for the next one.

    The iframe side also guards with a bind-once flag, and Mint's side with its `event.source` check. The
    library's two listeners guard nothing.
  </Accordion>

  <Accordion title="A message reaches every preview instance at once">
    Several `preview-content` instances share the window — the panel, the expanded dialog, the agent page.
    Without an `event.source` check every one of them handles every message. Mint checks; the library does
    not, which is why its state can be advanced by an iframe that is not the one on screen.
  </Accordion>

  <Accordion title="The dev origins in the allowlist ship to production">
    `TRUSTED_ORIGINS` is in a static asset copied verbatim by the build, so there is no conditional to strip
    them. Both `localhost:4200` origins are in the production allowlist.

    Not exploitable on its own — an attacker cannot make a page served from `localhost:4200` in the victim's
    browser — but it is a real widening of the inbound surface, and it is the kind of thing an audit finds
    before you do.
  </Accordion>

  <Accordion title="`/assets` may be proxied to the backend in development">
    Unverified, and worth checking before debugging either file. The dev proxy sends `/assets` to the
    Sinequa server, so during `ng serve` the iframe's `${window.origin}/assets/worker.js` may resolve to the
    **backend's** copy rather than the local one — and so may the i18n files.

    Which one answers depends on dev-server middleware ordering. If it is the backend's, a local change to
    `preview.js` or `worker.js` has no effect in development, which is a very confusing hour.
  </Accordion>
</Accordions>

## What's next [#whats-next]

<Cards>
  <Card title="Internals and performance" href="/mint/documents/internals">
    What the iframe side does with those messages: zoom fitting, containment, passage frames.
  </Card>

  <Card title="Highlights" href="/mint/documents/highlights">
    The `highlight` and `select` messages from the declaration side.
  </Card>

  <Card title="The preview panel" href="/mint/documents/preview">
    How the iframe gets its `src` in the first place.
  </Card>
</Cards>
