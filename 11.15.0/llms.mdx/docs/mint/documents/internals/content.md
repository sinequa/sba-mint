# Internals and performance (/mint/documents/internals)



This page is for whoever edits `preview.js`. Everything in it was paid for once: each constraint below
exists because a reasonable implementation was tried, shipped, and broke on a real document.

The common cause is that the previewed document is not authored markup. It is converter output, and the
converters do things no hand-written page does.

<Callout type="warn" title="Test against real converted documents, not fixtures">
  There is **no test suite in the application at all** — not one spec file — so these two assets are not
  covered by anything. And they could not usefully be: every constraint on this page comes from converter
  output, which a hand-written fixture does not reproduce.

  Verify a change against real files, and against more than one conversion — a page-sheet PDF and a
  flowing document behave differently at almost every point below.
</Callout>

## What the converters impose [#what-the-converters-impose]

Four facts about the document inside the iframe, each of which invalidates a standard technique.

<TypeTable
  type="{
  &#x22;No doctype&#x22;: {
    type: &#x22;quirks mode&#x22;,
    description:
      &#x22;The converters emit no doctype, so the content document is in quirks mode. The scrolling element is body, not documentElement, and body.scrollWidth already includes the zoom transform — it has to be divided back out.&#x22;
  },
  &#x22;Every word is a box&#x22;: {
    type: &#x22;position: absolute; overflow: hidden&#x22;,
    description:
      &#x22;The PDF converter emits that on every single word. So the nearest scroll container of a citation is the word itself, which makes scrollIntoView unusable — in both of its modes, but for two different reasons. See the pitfalls.&#x22;
  },
  &#x22;The OCR layer is hidden&#x22;: {
    type: &#x22;visibility: hidden&#x22;,
    description:
      &#x22;Set on every word by the PDF converter. Every generated highlight rule has to undo it explicitly, or the highlight is positioned correctly and invisible.&#x22;
  },
  &#x22;Page navigation is a global&#x22;: {
    type: &#x22;the converter's own script&#x22;,
    description:
      &#x22;preview.js calls pg, SetPage, Go, GoN, GoP, GoF and GoL, and reads window.lastPage and window.defPage. None are defined in the file — they are implicit globals from the converter's page navigator, which preview.css hides while driving it by function call. A continuous preview has no navigator: the calls are guarded by typeof, and goto-page falls back to scrolling to the sq-page-start-N anchor.&#x22;
  }
}"
/>

## Fitting the zoom [#fitting-the-zoom]

The document opens at a zoom that fits the panel. Computing that factor and containing the document for
performance are in **direct conflict**, and the conflict is not obvious.

```mermaid
flowchart TD
  A["containment skips offscreen pages"] --> B["a skipped container takes its parent's width"]
  B --> C["body.scrollWidth reports no overflow"]
  C --> D["the fit factor computes as 1"]
  D --> E["the document opens far too large"]
  F["so skipping is suspended for the fit read"] --> G["only on page-sheet conversions"]
```

The measured case: a 19-page PDF in a 606-pixel panel, pages 2 566 pixels wide, read as 552 — and the
document opened four times too large.

The suspension is deliberately narrow. It applies only to page-sheet conversions, recognised by the body
class or by the presence of the converter's style-sheet classes, and never to flowing documents where
there are no pages to skip.

<Callout title="Two earlier attempts were reverted, and the diagnosis was wrong both times">
  `content-visibility&#x60; was tried twice and backed out for what looked like a geometry bug — &#x2A;"23 of 23
  fragments outside any frame"*. It was not geometry. It was a **missing notification**: nothing told the
  code that a skipped container had been laid out.

  What was missing was lifting the skip around the active passage, and a `ResizeObserver` on the container.
  Worth knowing before attempting a third revert.
</Callout>

## Why the `ResizeObserver` is not a safety net [#why-the-resizeobserver-is-not-a-safety-net]

There is a `ResizeObserver` on the preview body, and it looks like it would catch anything that changes
the document's size. It does not.

`preview.css` gives that body an explicit width and height, so **its box does not follow its content**.
The observer reports a zoom change or a panel resize, and nothing else.

Late-arriving content therefore has to be caught at its source: capture-phase `load` and `error` hooks
for images, and `fonts.ready` for web fonts. Adding a size-dependent behaviour and relying on the
observer to trigger it will work in development and fail on the first document with a slow image.

## Passage frames [#passage-frames]

A matched passage is framed by an overlay rather than by styling the document — and the overlay is a
plain `<div>` **inside the previewed document**, appended to its body and positioned in that document's
own pre-scale coordinate space. Not in the host's.

That is worth being precise about, because it removes a reason people give for the same-origin
requirement. The real reasons are simpler: Mint `fetch`es the cached-content URL itself, once with HEAD
to validate it and again to read a markdown conversion.

The reveal is deferred by a short delay so the scroll lands before the frame is drawn.

<Callout type="warn" title="A comment here names a constraint that no longer exists">
  `preview-content.ts&#x60; justifies its delay as &#x2A;"kept below `preview.js`'s \~400ms passage-highlight
  delay"*. **That delay was removed** — deferring the highlight let fast navigation stack several pending
  ones, and `preview.js` records the removal at the removal site.

  So the number still appears in both files, and in neither does it describe live behaviour. The delay is
  still justified by the other half of its own comment; the stated constraint is not.
</Callout>

## Pitfalls [#pitfalls]

<Accordions>
  <Accordion title="A citation is framed correctly and the document does not scroll to it">
    `scrollIntoView`, and it fails **differently** in each of its two modes — which is why neither is a
    workaround for the other. Asking for the nearest container gets you the word itself, since every word is
    absolutely positioned with `overflow: hidden`: it absorbs the request and the document never moves.
    Asking for all containers walks *past the iframe* and scrolls the host application back to the top.

    Either way the frame is drawn correctly and off-screen.

    Scrolling has to be done by computing the offset and setting it on the scrolling element, which in
    quirks mode is `body`.
  </Accordion>

  <Accordion title="A document opens at the wrong zoom, but only some documents">
    The containment conflict above. Check whether the conversion is a page-sheet one: the suspension that
    makes the fit measurement correct applies only to those. A flowing document has no pages to skip, so it
    was never affected — which is why the bug looks intermittent.
  </Accordion>

  <Accordion title="A 3D preview opens with its toolbar and a blank model area">
    The 3DtoHTML (HOOPS) viewer is an application, not a stream of text, and the off-screen skipping rule of
    `preview.css` broke it (ES-34461). `content-visibility: auto` applies layout and paint containment **even
    on screen**, which makes every matched container the containing block of its absolutely positioned
    descendants.

    HOOPS nests `#content` (relative, full height) > `#viewerContainer` (static, absolute children only, so
    0 px tall) > an absolute canvas container at 100 %. Contained, the canvas container resolves against
    `#viewerContainer` instead of `#content`, and the WebGL canvas comes out 0 px tall — on every opening.

    Documents containing a `<canvas>` are therefore excluded from the rule, next to those with `sq-page-start`
    anchors. `:has()` is live, so the exclusion holds even though the viewer creates its canvas from script.
  </Accordion>

  <Accordion title="A heavy document freezes the whole application, not just the panel">
    Expected, and structural. The iframe is same-origin and un-sandboxed by design, so it shares the
    renderer's main thread. There is no isolation to fall back on.

    The mitigations are all about not making it worse: never animate anything that reflows the iframe, and
    never put an `overflow` on an ancestor.
  </Accordion>

  <Accordion title="A size-dependent behaviour works locally and fails in production">
    Almost always a late image or a web font, and almost always a reliance on the `ResizeObserver` that
    cannot see them. Hook the source instead.
  </Accordion>
</Accordions>

## What's next [#whats-next]

<Cards>
  <Card title="The iframe protocol" href="/mint/documents/iframe-protocol">
    The messages that drive all of this, and where the two assets actually come from.
  </Card>

  <Card title="Highlights" href="/mint/documents/highlights">
    The generated stylesheet, and why every rule carries `visibility: visible`.
  </Card>

  <Card title="The preview panel" href="/mint/documents/preview">
    The layouts around the iframe, and the `overflow` rule they exist to respect.
  </Card>
</Cards>
