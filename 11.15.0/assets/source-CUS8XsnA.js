import{r as e}from"./rolldown-runtime-XKyaHtl9.js";import{t}from"./jsx-runtime-LKYXHABd.js";var n=e(t()),r={title:`Internals and performance`,description:`The measured parts of the preview — zoom fitting, size containment, passage frames — and the constraints the converters impose that make the obvious implementations wrong.`,icon:`Gauge`},i=`

This page is for whoever edits \`preview.js\`. Everything in it was paid for once: each constraint below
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

<Mermaid
  svg="<svg xmlns=&#x22;http://www.w3.org/2000/svg&#x22; viewBox=&#x22;0 0 585.4675 395.6&#x22; width=&#x22;585.4675&#x22; height=&#x22;395.6&#x22; style=&#x22;--bg:var(--color-fd-card);--fg:var(--color-fd-foreground);--line:var(--color-fd-muted-foreground);--accent:var(--color-fd-primary);--muted:var(--color-fd-muted-foreground);--surface:var(--color-fd-secondary);--border:color-mix(in oklab, var(--color-fd-muted-foreground) 70%, var(--color-fd-border))&#x22;>
<style>
  
  text { font-family: inherit; }
  svg {
    /* Derived from --bg and --fg (overridable via --line, --accent, etc.) */
    --_text:          var(--fg);
    --_text-sec:      var(--muted, color-mix(in srgb, var(--fg) 60%, var(--bg)));
    --_text-muted:    var(--muted, color-mix(in srgb, var(--fg) 40%, var(--bg)));
    --_text-faint:    color-mix(in srgb, var(--fg) 25%, var(--bg));
    --_line:          var(--line, color-mix(in srgb, var(--fg) 50%, var(--bg)));
    --_arrow:         var(--accent, color-mix(in srgb, var(--fg) 85%, var(--bg)));
    --_node-fill:     var(--surface, color-mix(in srgb, var(--fg) 3%, var(--bg)));
    --_node-stroke:   var(--border, color-mix(in srgb, var(--fg) 20%, var(--bg)));
    --_group-fill:    var(--bg);
    --_group-hdr:     color-mix(in srgb, var(--fg) 5%, var(--bg));
    --_inner-stroke:  color-mix(in srgb, var(--fg) 12%, var(--bg));
    --_key-badge:     color-mix(in srgb, var(--fg) 10%, var(--bg));
  }
</style>
<defs>
  <marker id=&#x22;arrowhead&#x22; markerWidth=&#x22;8&#x22; markerHeight=&#x22;5&#x22; refX=&#x22;7&#x22; refY=&#x22;2.5&#x22; orient=&#x22;auto&#x22;>
    <polygon points=&#x22;0 0, 8 2.5, 0 5&#x22; fill=&#x22;var(--_arrow)&#x22; stroke=&#x22;var(--_arrow)&#x22; stroke-width=&#x22;0.75&#x22; stroke-linejoin=&#x22;round&#x22; />
  </marker>
  <marker id=&#x22;arrowhead-start&#x22; markerWidth=&#x22;8&#x22; markerHeight=&#x22;5&#x22; refX=&#x22;1&#x22; refY=&#x22;2.5&#x22; orient=&#x22;auto-start-reverse&#x22;>
    <polygon points=&#x22;8 0, 0 2.5, 8 5&#x22; fill=&#x22;var(--_arrow)&#x22; stroke=&#x22;var(--_arrow)&#x22; stroke-width=&#x22;0.75&#x22; stroke-linejoin=&#x22;round&#x22; />
  </marker>
</defs>
<polyline class=&#x22;edge&#x22; data-from=&#x22;A&#x22; data-to=&#x22;B&#x22; data-style=&#x22;solid&#x22; data-arrow-start=&#x22;false&#x22; data-arrow-end=&#x22;true&#x22; points=&#x22;153.46299999999994,44.900000000000006 153.46299999999997,92.9&#x22; fill=&#x22;none&#x22; stroke=&#x22;var(--_line)&#x22; stroke-width=&#x22;1&#x22; marker-end=&#x22;url(#arrowhead)&#x22; />
<polyline class=&#x22;edge&#x22; data-from=&#x22;B&#x22; data-to=&#x22;C&#x22; data-style=&#x22;solid&#x22; data-arrow-start=&#x22;false&#x22; data-arrow-end=&#x22;true&#x22; points=&#x22;153.46299999999997,129.8 153.46299999999994,177.8&#x22; fill=&#x22;none&#x22; stroke=&#x22;var(--_line)&#x22; stroke-width=&#x22;1&#x22; marker-end=&#x22;url(#arrowhead)&#x22; />
<polyline class=&#x22;edge&#x22; data-from=&#x22;C&#x22; data-to=&#x22;D&#x22; data-style=&#x22;solid&#x22; data-arrow-start=&#x22;false&#x22; data-arrow-end=&#x22;true&#x22; points=&#x22;153.46299999999994,214.70000000000002 153.46299999999997,262.70000000000005&#x22; fill=&#x22;none&#x22; stroke=&#x22;var(--_line)&#x22; stroke-width=&#x22;1&#x22; marker-end=&#x22;url(#arrowhead)&#x22; />
<polyline class=&#x22;edge&#x22; data-from=&#x22;D&#x22; data-to=&#x22;E&#x22; data-style=&#x22;solid&#x22; data-arrow-start=&#x22;false&#x22; data-arrow-end=&#x22;true&#x22; points=&#x22;153.46299999999997,299.6 153.46299999999997,347.6&#x22; fill=&#x22;none&#x22; stroke=&#x22;var(--_line)&#x22; stroke-width=&#x22;1&#x22; marker-end=&#x22;url(#arrowhead)&#x22; />
<polyline class=&#x22;edge&#x22; data-from=&#x22;F&#x22; data-to=&#x22;G&#x22; data-style=&#x22;solid&#x22; data-arrow-start=&#x22;false&#x22; data-arrow-end=&#x22;true&#x22; points=&#x22;442.0079999999999,44.900000000000006 442.0079999999999,92.9&#x22; fill=&#x22;none&#x22; stroke=&#x22;var(--_line)&#x22; stroke-width=&#x22;1&#x22; marker-end=&#x22;url(#arrowhead)&#x22; />
<g class=&#x22;node&#x22; data-id=&#x22;A&#x22; data-label=&#x22;containment skips offscreen pages&#x22; data-shape=&#x22;rectangle&#x22;>
  <rect x=&#x22;31.341499999999954&#x22; y=&#x22;8&#x22; width=&#x22;244.243&#x22; height=&#x22;36.900000000000006&#x22; rx=&#x22;0&#x22; ry=&#x22;0&#x22; fill=&#x22;var(--_node-fill)&#x22; stroke=&#x22;var(--_node-stroke)&#x22; stroke-width=&#x22;0.75&#x22; />
  <text x=&#x22;153.46299999999997&#x22; y=&#x22;26.450000000000003&#x22; text-anchor=&#x22;middle&#x22; font-size=&#x22;13&#x22; font-weight=&#x22;500&#x22; fill=&#x22;var(--_text)&#x22; dy=&#x22;4.55&#x22;>containment skips offscreen pages</text>
</g>
<g class=&#x22;node&#x22; data-id=&#x22;B&#x22; data-label=&#x22;a skipped container takes its parent's width&#x22; data-shape=&#x22;rectangle&#x22;>
  <rect x=&#x22;8&#x22; y=&#x22;92.9&#x22; width=&#x22;290.92599999999993&#x22; height=&#x22;36.900000000000006&#x22; rx=&#x22;0&#x22; ry=&#x22;0&#x22; fill=&#x22;var(--_node-fill)&#x22; stroke=&#x22;var(--_node-stroke)&#x22; stroke-width=&#x22;0.75&#x22; />
  <text x=&#x22;153.46299999999997&#x22; y=&#x22;111.35000000000001&#x22; text-anchor=&#x22;middle&#x22; font-size=&#x22;13&#x22; font-weight=&#x22;500&#x22; fill=&#x22;var(--_text)&#x22; dy=&#x22;4.55&#x22;>a skipped container takes its parent&#39;s width</text>
</g>
<g class=&#x22;node&#x22; data-id=&#x22;C&#x22; data-label=&#x22;body.scrollWidth reports no overflow&#x22; data-shape=&#x22;rectangle&#x22;>
  <rect x=&#x22;25.042999999999964&#x22; y=&#x22;177.8&#x22; width=&#x22;256.84&#x22; height=&#x22;36.900000000000006&#x22; rx=&#x22;0&#x22; ry=&#x22;0&#x22; fill=&#x22;var(--_node-fill)&#x22; stroke=&#x22;var(--_node-stroke)&#x22; stroke-width=&#x22;0.75&#x22; />
  <text x=&#x22;153.46299999999997&#x22; y=&#x22;196.25&#x22; text-anchor=&#x22;middle&#x22; font-size=&#x22;13&#x22; font-weight=&#x22;500&#x22; fill=&#x22;var(--_text)&#x22; dy=&#x22;4.55&#x22;>body.scrollWidth reports no overflow</text>
</g>
<g class=&#x22;node&#x22; data-id=&#x22;D&#x22; data-label=&#x22;the fit factor computes as 1&#x22; data-shape=&#x22;rectangle&#x22;>
  <rect x=&#x22;59.49949999999996&#x22; y=&#x22;262.70000000000005&#x22; width=&#x22;187.927&#x22; height=&#x22;36.900000000000006&#x22; rx=&#x22;0&#x22; ry=&#x22;0&#x22; fill=&#x22;var(--_node-fill)&#x22; stroke=&#x22;var(--_node-stroke)&#x22; stroke-width=&#x22;0.75&#x22; />
  <text x=&#x22;153.46299999999997&#x22; y=&#x22;281.15000000000003&#x22; text-anchor=&#x22;middle&#x22; font-size=&#x22;13&#x22; font-weight=&#x22;500&#x22; fill=&#x22;var(--_text)&#x22; dy=&#x22;4.55&#x22;>the fit factor computes as 1</text>
</g>
<g class=&#x22;node&#x22; data-id=&#x22;E&#x22; data-label=&#x22;the document opens far too large&#x22; data-shape=&#x22;rectangle&#x22;>
  <rect x=&#x22;38.751499999999965&#x22; y=&#x22;347.6&#x22; width=&#x22;229.423&#x22; height=&#x22;36.900000000000006&#x22; rx=&#x22;0&#x22; ry=&#x22;0&#x22; fill=&#x22;var(--_node-fill)&#x22; stroke=&#x22;var(--_node-stroke)&#x22; stroke-width=&#x22;0.75&#x22; />
  <text x=&#x22;153.46299999999997&#x22; y=&#x22;366.05&#x22; text-anchor=&#x22;middle&#x22; font-size=&#x22;13&#x22; font-weight=&#x22;500&#x22; fill=&#x22;var(--_text)&#x22; dy=&#x22;4.55&#x22;>the document opens far too large</text>
</g>
<g class=&#x22;node&#x22; data-id=&#x22;F&#x22; data-label=&#x22;so skipping is suspended for the fit read&#x22; data-shape=&#x22;rectangle&#x22;>
  <rect x=&#x22;306.5485&#x22; y=&#x22;8&#x22; width=&#x22;270.919&#x22; height=&#x22;36.900000000000006&#x22; rx=&#x22;0&#x22; ry=&#x22;0&#x22; fill=&#x22;var(--_node-fill)&#x22; stroke=&#x22;var(--_node-stroke)&#x22; stroke-width=&#x22;0.75&#x22; />
  <text x=&#x22;442.008&#x22; y=&#x22;26.450000000000003&#x22; text-anchor=&#x22;middle&#x22; font-size=&#x22;13&#x22; font-weight=&#x22;500&#x22; fill=&#x22;var(--_text)&#x22; dy=&#x22;4.55&#x22;>so skipping is suspended for the fit read</text>
</g>
<g class=&#x22;node&#x22; data-id=&#x22;G&#x22; data-label=&#x22;only on page-sheet conversions&#x22; data-shape=&#x22;rectangle&#x22;>
  <rect x=&#x22;326.92599999999993&#x22; y=&#x22;92.9&#x22; width=&#x22;230.164&#x22; height=&#x22;36.900000000000006&#x22; rx=&#x22;0&#x22; ry=&#x22;0&#x22; fill=&#x22;var(--_node-fill)&#x22; stroke=&#x22;var(--_node-stroke)&#x22; stroke-width=&#x22;0.75&#x22; />
  <text x=&#x22;442.0079999999999&#x22; y=&#x22;111.35000000000001&#x22; text-anchor=&#x22;middle&#x22; font-size=&#x22;13&#x22; font-weight=&#x22;500&#x22; fill=&#x22;var(--_text)&#x22; dy=&#x22;4.55&#x22;>only on page-sheet conversions</text>
</g>
</svg>"
  chart="flowchart TD
  A[&#x22;containment skips offscreen pages&#x22;] --> B[&#x22;a skipped container takes its parent's width&#x22;]
  B --> C[&#x22;body.scrollWidth reports no overflow&#x22;]
  C --> D[&#x22;the fit factor computes as 1&#x22;]
  D --> E[&#x22;the document opens far too large&#x22;]
  F[&#x22;so skipping is suspended for the fit read&#x22;] --> G[&#x22;only on page-sheet conversions&#x22;]"
/>

The measured case: a 19-page PDF in a 606-pixel panel, pages 2 566 pixels wide, read as 552 — and the
document opened four times too large.

The suspension is deliberately narrow. It applies only to page-sheet conversions, recognised by the body
class or by the presence of the converter's style-sheet classes, and never to flowing documents where
there are no pages to skip.

<Callout title="Two earlier attempts were reverted, and the diagnosis was wrong both times">
  \`content-visibility&#x60; was tried twice and backed out for what looked like a geometry bug — &#x2A;"23 of 23
  fragments outside any frame"*. It was not geometry. It was a **missing notification**: nothing told the
  code that a skipped container had been laid out.

  What was missing was lifting the skip around the active passage, and a \`ResizeObserver\` on the container.
  Worth knowing before attempting a third revert.
</Callout>

## Why the \`ResizeObserver\` is not a safety net [#why-the-resizeobserver-is-not-a-safety-net]

There is a \`ResizeObserver\` on the preview body, and it looks like it would catch anything that changes
the document's size. It does not.

\`preview.css\` gives that body an explicit width and height, so **its box does not follow its content**.
The observer reports a zoom change or a panel resize, and nothing else.

Late-arriving content therefore has to be caught at its source: capture-phase \`load\` and \`error\` hooks
for images, and \`fonts.ready\` for web fonts. Adding a size-dependent behaviour and relying on the
observer to trigger it will work in development and fail on the first document with a slow image.

## Passage frames [#passage-frames]

A matched passage is framed by an overlay rather than by styling the document — and the overlay is a
plain \`<div>\` **inside the previewed document**, appended to its body and positioned in that document's
own pre-scale coordinate space. Not in the host's.

That is worth being precise about, because it removes a reason people give for the same-origin
requirement. The real reasons are simpler: Mint \`fetch\`es the cached-content URL itself, once with HEAD
to validate it and again to read a markdown conversion.

The reveal is deferred by a short delay so the scroll lands before the frame is drawn.

<Callout type="warn" title="A comment here names a constraint that no longer exists">
  \`preview-content.ts&#x60; justifies its delay as &#x2A;"kept below \`preview.js\`'s \\~400ms passage-highlight
  delay"*. **That delay was removed** — deferring the highlight let fast navigation stack several pending
  ones, and \`preview.js\` records the removal at the removal site.

  So the number still appears in both files, and in neither does it describe live behaviour. The delay is
  still justified by the other half of its own comment; the stated constraint is not.
</Callout>

## Pitfalls [#pitfalls]

<Accordions>
  <Accordion title="A citation is framed correctly and the document does not scroll to it">
    \`scrollIntoView\`, and it fails **differently** in each of its two modes — which is why neither is a
    workaround for the other. Asking for the nearest container gets you the word itself, since every word is
    absolutely positioned with \`overflow: hidden\`: it absorbs the request and the document never moves.
    Asking for all containers walks *past the iframe* and scrolls the host application back to the top.

    Either way the frame is drawn correctly and off-screen.

    Scrolling has to be done by computing the offset and setting it on the scrolling element, which in
    quirks mode is \`body\`.
  </Accordion>

  <Accordion title="A document opens at the wrong zoom, but only some documents">
    The containment conflict above. Check whether the conversion is a page-sheet one: the suspension that
    makes the fit measurement correct applies only to those. A flowing document has no pages to skip, so it
    was never affected — which is why the bug looks intermittent.
  </Accordion>

  <Accordion title="A 3D preview opens with its toolbar and a blank model area">
    The 3DtoHTML (HOOPS) viewer is an application, not a stream of text, and the off-screen skipping rule of
    \`preview.css\` broke it (ES-34461). \`content-visibility: auto\` applies layout and paint containment **even
    on screen**, which makes every matched container the containing block of its absolutely positioned
    descendants.

    HOOPS nests \`#content\` (relative, full height) > \`#viewerContainer\` (static, absolute children only, so
    0 px tall) > an absolute canvas container at 100 %. Contained, the canvas container resolves against
    \`#viewerContainer\` instead of \`#content\`, and the WebGL canvas comes out 0 px tall — on every opening.

    Documents containing a \`<canvas>\` are therefore excluded from the rule, next to those with \`sq-page-start\`
    anchors. \`:has()\` is live, so the exclusion holds even though the viewer creates its canvas from script.
  </Accordion>

  <Accordion title="A heavy document freezes the whole application, not just the panel">
    Expected, and structural. The iframe is same-origin and un-sandboxed by design, so it shares the
    renderer's main thread. There is no isolation to fall back on.

    The mitigations are all about not making it worse: never animate anything that reflows the iframe, and
    never put an \`overflow\` on an ancestor.
  </Accordion>

  <Accordion title="A size-dependent behaviour works locally and fails in production">
    Almost always a late image or a web font, and almost always a reliance on the \`ResizeObserver\` that
    cannot see them. Hook the source instead.
  </Accordion>
</Accordions>

## What's next [#whats-next]

<Cards>
  <Card title="The iframe protocol" href="/mint/documents/iframe-protocol">
    The messages that drive all of this, and where the two assets actually come from.
  </Card>

  <Card title="Highlights" href="/mint/documents/highlights">
    The generated stylesheet, and why every rule carries \`visibility: visible\`.
  </Card>

  <Card title="The preview panel" href="/mint/documents/preview">
    The layouts around the iframe, and the \`overflow\` rule they exist to respect.
  </Card>
</Cards>
`,a={contents:[{heading:void 0,content:"This page is for whoever edits `preview.js`. Everything in it was paid for once: each constraint below\nexists because a reasonable implementation was tried, shipped, and broke on a real document."},{heading:void 0,content:`The common cause is that the previewed document is not authored markup. It is converter output, and the
converters do things no hand-written page does.`},{heading:void 0,content:`There is **no test suite in the application at all** — not one spec file — so these two assets are not
covered by anything. And they could not usefully be: every constraint on this page comes from converter
output, which a hand-written fixture does not reproduce.`},{heading:void 0,content:`Verify a change against real files, and against more than one conversion — a page-sheet PDF and a
flowing document behave differently at almost every point below.`},{heading:`what-the-converters-impose`,content:`Four facts about the document inside the iframe, each of which invalidates a standard technique.`},{heading:`what-the-converters-impose`,content:`<TypeTable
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
/>`},{heading:`fitting-the-zoom`,content:`The document opens at a zoom that fits the panel. Computing that factor and containing the document for
performance are in **direct conflict**, and the conflict is not obvious.`},{heading:`fitting-the-zoom`,content:`The measured case: a 19-page PDF in a 606-pixel panel, pages 2 566 pixels wide, read as 552 — and the
document opened four times too large.`},{heading:`fitting-the-zoom`,content:`The suspension is deliberately narrow. It applies only to page-sheet conversions, recognised by the body
class or by the presence of the converter's style-sheet classes, and never to flowing documents where
there are no pages to skip.`},{heading:`fitting-the-zoom`,content:`\`content-visibility&#x60; was tried twice and backed out for what looked like a geometry bug — &#x2A;"23 of 23
fragments outside any frame"*. It was not geometry. It was a **missing notification**: nothing told the
code that a skipped container had been laid out.`},{heading:`fitting-the-zoom`,content:"What was missing was lifting the skip around the active passage, and a `ResizeObserver` on the container.\nWorth knowing before attempting a third revert."},{heading:`why-the-resizeobserver-is-not-a-safety-net`,content:"There is a `ResizeObserver` on the preview body, and it looks like it would catch anything that changes\nthe document's size. It does not."},{heading:`why-the-resizeobserver-is-not-a-safety-net`,content:"`preview.css` gives that body an explicit width and height, so **its box does not follow its content**.\nThe observer reports a zoom change or a panel resize, and nothing else."},{heading:`why-the-resizeobserver-is-not-a-safety-net`,content:"Late-arriving content therefore has to be caught at its source: capture-phase `load` and `error` hooks\nfor images, and `fonts.ready` for web fonts. Adding a size-dependent behaviour and relying on the\nobserver to trigger it will work in development and fail on the first document with a slow image."},{heading:`passage-frames`,content:`A matched passage is framed by an overlay rather than by styling the document — and the overlay is a
plain \`<div>\` **inside the previewed document**, appended to its body and positioned in that document's
own pre-scale coordinate space. Not in the host's.`},{heading:`passage-frames`,content:`That is worth being precise about, because it removes a reason people give for the same-origin
requirement. The real reasons are simpler: Mint \`fetch\`es the cached-content URL itself, once with HEAD
to validate it and again to read a markdown conversion.`},{heading:`passage-frames`,content:`The reveal is deferred by a short delay so the scroll lands before the frame is drawn.`},{heading:`passage-frames`,content:'`preview-content.ts&#x60; justifies its delay as &#x2A;"kept below `preview.js`\'s \\~400ms passage-highlight\ndelay"*. **That delay was removed** — deferring the highlight let fast navigation stack several pending\nones, and `preview.js` records the removal at the removal site.'},{heading:`passage-frames`,content:`So the number still appears in both files, and in neither does it describe live behaviour. The delay is
still justified by the other half of its own comment; the stated constraint is not.`},{heading:`pitfalls`,content:"`scrollIntoView`, and it fails **differently** in each of its two modes — which is why neither is a\nworkaround for the other. Asking for the nearest container gets you the word itself, since every word is\nabsolutely positioned with `overflow: hidden`: it absorbs the request and the document never moves.\nAsking for all containers walks *past the iframe* and scrolls the host application back to the top."},{heading:`pitfalls`,content:`Either way the frame is drawn correctly and off-screen.`},{heading:`pitfalls`,content:"Scrolling has to be done by computing the offset and setting it on the scrolling element, which in\nquirks mode is `body`."},{heading:`pitfalls`,content:`The containment conflict above. Check whether the conversion is a page-sheet one: the suspension that
makes the fit measurement correct applies only to those. A flowing document has no pages to skip, so it
was never affected — which is why the bug looks intermittent.`},{heading:`pitfalls`,content:"The 3DtoHTML (HOOPS) viewer is an application, not a stream of text, and the off-screen skipping rule of\n`preview.css` broke it (ES-34461). `content-visibility: auto` applies layout and paint containment **even\non screen**, which makes every matched container the containing block of its absolutely positioned\ndescendants."},{heading:`pitfalls`,content:"HOOPS nests `#content` (relative, full height) > `#viewerContainer` (static, absolute children only, so\n0 px tall) > an absolute canvas container at 100 %. Contained, the canvas container resolves against\n`#viewerContainer` instead of `#content`, and the WebGL canvas comes out 0 px tall — on every opening."},{heading:`pitfalls`,content:"Documents containing a `<canvas>` are therefore excluded from the rule, next to those with `sq-page-start`\nanchors. `:has()` is live, so the exclusion holds even though the viewer creates its canvas from script."},{heading:`pitfalls`,content:`Expected, and structural. The iframe is same-origin and un-sandboxed by design, so it shares the
renderer's main thread. There is no isolation to fall back on.`},{heading:`pitfalls`,content:"The mitigations are all about not making it worse: never animate anything that reflows the iframe, and\nnever put an `overflow` on an ancestor."},{heading:`pitfalls`,content:"Almost always a late image or a web font, and almost always a reliance on the `ResizeObserver` that\ncannot see them. Hook the source instead."},{heading:`whats-next`,content:`The messages that drive all of this, and where the two assets actually come from.`},{heading:`whats-next`,content:"The generated stylesheet, and why every rule carries `visibility: visible`."},{heading:`whats-next`,content:"The layouts around the iframe, and the `overflow` rule they exist to respect."}],headings:[{id:`what-the-converters-impose`,content:`What the converters impose`},{id:`fitting-the-zoom`,content:`Fitting the zoom`},{id:`why-the-resizeobserver-is-not-a-safety-net`,content:"Why the `ResizeObserver` is not a safety net"},{id:`passage-frames`,content:`Passage frames`},{id:`pitfalls`,content:`Pitfalls`},{id:`whats-next`,content:`What's next`}]},o=[{depth:2,url:`#what-the-converters-impose`,title:(0,n.jsx)(n.Fragment,{children:`What the converters impose`})},{depth:2,url:`#fitting-the-zoom`,title:(0,n.jsx)(n.Fragment,{children:`Fitting the zoom`})},{depth:2,url:`#why-the-resizeobserver-is-not-a-safety-net`,title:(0,n.jsxs)(n.Fragment,{children:[`Why the `,(0,n.jsx)(`code`,{children:`ResizeObserver`}),` is not a safety net`]})},{depth:2,url:`#passage-frames`,title:(0,n.jsx)(n.Fragment,{children:`Passage frames`})},{depth:2,url:`#pitfalls`,title:(0,n.jsx)(n.Fragment,{children:`Pitfalls`})},{depth:2,url:`#whats-next`,title:(0,n.jsx)(n.Fragment,{children:`What's next`})}];function s(e){let t={code:`code`,em:`em`,h2:`h2`,p:`p`,strong:`strong`,...e.components},{Accordion:r,Accordions:i,Callout:a,Card:o,Cards:s,Mermaid:c,TypeTable:u}=t;return r||l(`Accordion`,!0),i||l(`Accordions`,!0),a||l(`Callout`,!0),o||l(`Card`,!0),s||l(`Cards`,!0),c||l(`Mermaid`,!0),u||l(`TypeTable`,!0),(0,n.jsxs)(n.Fragment,{children:[(0,n.jsxs)(t.p,{children:[`This page is for whoever edits `,(0,n.jsx)(t.code,{children:`preview.js`}),`. Everything in it was paid for once: each constraint below
exists because a reasonable implementation was tried, shipped, and broke on a real document.`]}),`
`,(0,n.jsx)(t.p,{children:`The common cause is that the previewed document is not authored markup. It is converter output, and the
converters do things no hand-written page does.`}),`
`,(0,n.jsxs)(a,{type:`warn`,title:`Test against real converted documents, not fixtures`,children:[(0,n.jsxs)(t.p,{children:[`There is `,(0,n.jsx)(t.strong,{children:`no test suite in the application at all`}),` — not one spec file — so these two assets are not
covered by anything. And they could not usefully be: every constraint on this page comes from converter
output, which a hand-written fixture does not reproduce.`]}),(0,n.jsx)(t.p,{children:`Verify a change against real files, and against more than one conversion — a page-sheet PDF and a
flowing document behave differently at almost every point below.`})]}),`
`,(0,n.jsx)(t.h2,{id:`what-the-converters-impose`,children:`What the converters impose`}),`
`,(0,n.jsx)(t.p,{children:`Four facts about the document inside the iframe, each of which invalidates a standard technique.`}),`
`,(0,n.jsx)(u,{type:{"No doctype":{type:`quirks mode`,description:`The converters emit no doctype, so the content document is in quirks mode. The scrolling element is body, not documentElement, and body.scrollWidth already includes the zoom transform — it has to be divided back out.`},"Every word is a box":{type:`position: absolute; overflow: hidden`,description:`The PDF converter emits that on every single word. So the nearest scroll container of a citation is the word itself, which makes scrollIntoView unusable — in both of its modes, but for two different reasons. See the pitfalls.`},"The OCR layer is hidden":{type:`visibility: hidden`,description:`Set on every word by the PDF converter. Every generated highlight rule has to undo it explicitly, or the highlight is positioned correctly and invisible.`},"Page navigation is a global":{type:`the converter's own script`,description:`preview.js calls pg, SetPage, Go, GoN, GoP, GoF and GoL, and reads window.lastPage and window.defPage. None are defined in the file — they are implicit globals from the converter's page navigator, which preview.css hides while driving it by function call. A continuous preview has no navigator: the calls are guarded by typeof, and goto-page falls back to scrolling to the sq-page-start-N anchor.`}}}),`
`,(0,n.jsx)(t.h2,{id:`fitting-the-zoom`,children:`Fitting the zoom`}),`
`,(0,n.jsxs)(t.p,{children:[`The document opens at a zoom that fits the panel. Computing that factor and containing the document for
performance are in `,(0,n.jsx)(t.strong,{children:`direct conflict`}),`, and the conflict is not obvious.`]}),`
`,(0,n.jsx)(c,{svg:`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 585.4675 395.6" width="585.4675" height="395.6" style="--bg:var(--color-fd-card);--fg:var(--color-fd-foreground);--line:var(--color-fd-muted-foreground);--accent:var(--color-fd-primary);--muted:var(--color-fd-muted-foreground);--surface:var(--color-fd-secondary);--border:color-mix(in oklab, var(--color-fd-muted-foreground) 70%, var(--color-fd-border))">
<style>
  
  text { font-family: inherit; }
  svg {
    /* Derived from --bg and --fg (overridable via --line, --accent, etc.) */
    --_text:          var(--fg);
    --_text-sec:      var(--muted, color-mix(in srgb, var(--fg) 60%, var(--bg)));
    --_text-muted:    var(--muted, color-mix(in srgb, var(--fg) 40%, var(--bg)));
    --_text-faint:    color-mix(in srgb, var(--fg) 25%, var(--bg));
    --_line:          var(--line, color-mix(in srgb, var(--fg) 50%, var(--bg)));
    --_arrow:         var(--accent, color-mix(in srgb, var(--fg) 85%, var(--bg)));
    --_node-fill:     var(--surface, color-mix(in srgb, var(--fg) 3%, var(--bg)));
    --_node-stroke:   var(--border, color-mix(in srgb, var(--fg) 20%, var(--bg)));
    --_group-fill:    var(--bg);
    --_group-hdr:     color-mix(in srgb, var(--fg) 5%, var(--bg));
    --_inner-stroke:  color-mix(in srgb, var(--fg) 12%, var(--bg));
    --_key-badge:     color-mix(in srgb, var(--fg) 10%, var(--bg));
  }
</style>
<defs>
  <marker id="arrowhead" markerWidth="8" markerHeight="5" refX="7" refY="2.5" orient="auto">
    <polygon points="0 0, 8 2.5, 0 5" fill="var(--_arrow)" stroke="var(--_arrow)" stroke-width="0.75" stroke-linejoin="round" />
  </marker>
  <marker id="arrowhead-start" markerWidth="8" markerHeight="5" refX="1" refY="2.5" orient="auto-start-reverse">
    <polygon points="8 0, 0 2.5, 8 5" fill="var(--_arrow)" stroke="var(--_arrow)" stroke-width="0.75" stroke-linejoin="round" />
  </marker>
</defs>
<polyline class="edge" data-from="A" data-to="B" data-style="solid" data-arrow-start="false" data-arrow-end="true" points="153.46299999999994,44.900000000000006 153.46299999999997,92.9" fill="none" stroke="var(--_line)" stroke-width="1" marker-end="url(#arrowhead)" />
<polyline class="edge" data-from="B" data-to="C" data-style="solid" data-arrow-start="false" data-arrow-end="true" points="153.46299999999997,129.8 153.46299999999994,177.8" fill="none" stroke="var(--_line)" stroke-width="1" marker-end="url(#arrowhead)" />
<polyline class="edge" data-from="C" data-to="D" data-style="solid" data-arrow-start="false" data-arrow-end="true" points="153.46299999999994,214.70000000000002 153.46299999999997,262.70000000000005" fill="none" stroke="var(--_line)" stroke-width="1" marker-end="url(#arrowhead)" />
<polyline class="edge" data-from="D" data-to="E" data-style="solid" data-arrow-start="false" data-arrow-end="true" points="153.46299999999997,299.6 153.46299999999997,347.6" fill="none" stroke="var(--_line)" stroke-width="1" marker-end="url(#arrowhead)" />
<polyline class="edge" data-from="F" data-to="G" data-style="solid" data-arrow-start="false" data-arrow-end="true" points="442.0079999999999,44.900000000000006 442.0079999999999,92.9" fill="none" stroke="var(--_line)" stroke-width="1" marker-end="url(#arrowhead)" />
<g class="node" data-id="A" data-label="containment skips offscreen pages" data-shape="rectangle">
  <rect x="31.341499999999954" y="8" width="244.243" height="36.900000000000006" rx="0" ry="0" fill="var(--_node-fill)" stroke="var(--_node-stroke)" stroke-width="0.75" />
  <text x="153.46299999999997" y="26.450000000000003" text-anchor="middle" font-size="13" font-weight="500" fill="var(--_text)" dy="4.55">containment skips offscreen pages</text>
</g>
<g class="node" data-id="B" data-label="a skipped container takes its parent's width" data-shape="rectangle">
  <rect x="8" y="92.9" width="290.92599999999993" height="36.900000000000006" rx="0" ry="0" fill="var(--_node-fill)" stroke="var(--_node-stroke)" stroke-width="0.75" />
  <text x="153.46299999999997" y="111.35000000000001" text-anchor="middle" font-size="13" font-weight="500" fill="var(--_text)" dy="4.55">a skipped container takes its parent&#39;s width</text>
</g>
<g class="node" data-id="C" data-label="body.scrollWidth reports no overflow" data-shape="rectangle">
  <rect x="25.042999999999964" y="177.8" width="256.84" height="36.900000000000006" rx="0" ry="0" fill="var(--_node-fill)" stroke="var(--_node-stroke)" stroke-width="0.75" />
  <text x="153.46299999999997" y="196.25" text-anchor="middle" font-size="13" font-weight="500" fill="var(--_text)" dy="4.55">body.scrollWidth reports no overflow</text>
</g>
<g class="node" data-id="D" data-label="the fit factor computes as 1" data-shape="rectangle">
  <rect x="59.49949999999996" y="262.70000000000005" width="187.927" height="36.900000000000006" rx="0" ry="0" fill="var(--_node-fill)" stroke="var(--_node-stroke)" stroke-width="0.75" />
  <text x="153.46299999999997" y="281.15000000000003" text-anchor="middle" font-size="13" font-weight="500" fill="var(--_text)" dy="4.55">the fit factor computes as 1</text>
</g>
<g class="node" data-id="E" data-label="the document opens far too large" data-shape="rectangle">
  <rect x="38.751499999999965" y="347.6" width="229.423" height="36.900000000000006" rx="0" ry="0" fill="var(--_node-fill)" stroke="var(--_node-stroke)" stroke-width="0.75" />
  <text x="153.46299999999997" y="366.05" text-anchor="middle" font-size="13" font-weight="500" fill="var(--_text)" dy="4.55">the document opens far too large</text>
</g>
<g class="node" data-id="F" data-label="so skipping is suspended for the fit read" data-shape="rectangle">
  <rect x="306.5485" y="8" width="270.919" height="36.900000000000006" rx="0" ry="0" fill="var(--_node-fill)" stroke="var(--_node-stroke)" stroke-width="0.75" />
  <text x="442.008" y="26.450000000000003" text-anchor="middle" font-size="13" font-weight="500" fill="var(--_text)" dy="4.55">so skipping is suspended for the fit read</text>
</g>
<g class="node" data-id="G" data-label="only on page-sheet conversions" data-shape="rectangle">
  <rect x="326.92599999999993" y="92.9" width="230.164" height="36.900000000000006" rx="0" ry="0" fill="var(--_node-fill)" stroke="var(--_node-stroke)" stroke-width="0.75" />
  <text x="442.0079999999999" y="111.35000000000001" text-anchor="middle" font-size="13" font-weight="500" fill="var(--_text)" dy="4.55">only on page-sheet conversions</text>
</g>
</svg>`,chart:`flowchart TD
  A["containment skips offscreen pages"] --> B["a skipped container takes its parent's width"]
  B --> C["body.scrollWidth reports no overflow"]
  C --> D["the fit factor computes as 1"]
  D --> E["the document opens far too large"]
  F["so skipping is suspended for the fit read"] --> G["only on page-sheet conversions"]`}),`
`,(0,n.jsx)(t.p,{children:`The measured case: a 19-page PDF in a 606-pixel panel, pages 2 566 pixels wide, read as 552 — and the
document opened four times too large.`}),`
`,(0,n.jsx)(t.p,{children:`The suspension is deliberately narrow. It applies only to page-sheet conversions, recognised by the body
class or by the presence of the converter's style-sheet classes, and never to flowing documents where
there are no pages to skip.`}),`
`,(0,n.jsxs)(a,{title:`Two earlier attempts were reverted, and the diagnosis was wrong both times`,children:[(0,n.jsxs)(t.p,{children:[(0,n.jsx)(t.code,{children:`content-visibility`}),` was tried twice and backed out for what looked like a geometry bug — `,(0,n.jsx)(t.em,{children:`"23 of 23
fragments outside any frame"`}),`. It was not geometry. It was a `,(0,n.jsx)(t.strong,{children:`missing notification`}),`: nothing told the
code that a skipped container had been laid out.`]}),(0,n.jsxs)(t.p,{children:[`What was missing was lifting the skip around the active passage, and a `,(0,n.jsx)(t.code,{children:`ResizeObserver`}),` on the container.
Worth knowing before attempting a third revert.`]})]}),`
`,(0,n.jsxs)(t.h2,{id:`why-the-resizeobserver-is-not-a-safety-net`,children:[`Why the `,(0,n.jsx)(t.code,{children:`ResizeObserver`}),` is not a safety net`]}),`
`,(0,n.jsxs)(t.p,{children:[`There is a `,(0,n.jsx)(t.code,{children:`ResizeObserver`}),` on the preview body, and it looks like it would catch anything that changes
the document's size. It does not.`]}),`
`,(0,n.jsxs)(t.p,{children:[(0,n.jsx)(t.code,{children:`preview.css`}),` gives that body an explicit width and height, so `,(0,n.jsx)(t.strong,{children:`its box does not follow its content`}),`.
The observer reports a zoom change or a panel resize, and nothing else.`]}),`
`,(0,n.jsxs)(t.p,{children:[`Late-arriving content therefore has to be caught at its source: capture-phase `,(0,n.jsx)(t.code,{children:`load`}),` and `,(0,n.jsx)(t.code,{children:`error`}),` hooks
for images, and `,(0,n.jsx)(t.code,{children:`fonts.ready`}),` for web fonts. Adding a size-dependent behaviour and relying on the
observer to trigger it will work in development and fail on the first document with a slow image.`]}),`
`,(0,n.jsx)(t.h2,{id:`passage-frames`,children:`Passage frames`}),`
`,(0,n.jsxs)(t.p,{children:[`A matched passage is framed by an overlay rather than by styling the document — and the overlay is a
plain `,(0,n.jsx)(t.code,{children:`<div>`}),` `,(0,n.jsx)(t.strong,{children:`inside the previewed document`}),`, appended to its body and positioned in that document's
own pre-scale coordinate space. Not in the host's.`]}),`
`,(0,n.jsxs)(t.p,{children:[`That is worth being precise about, because it removes a reason people give for the same-origin
requirement. The real reasons are simpler: Mint `,(0,n.jsx)(t.code,{children:`fetch`}),`es the cached-content URL itself, once with HEAD
to validate it and again to read a markdown conversion.`]}),`
`,(0,n.jsx)(t.p,{children:`The reveal is deferred by a short delay so the scroll lands before the frame is drawn.`}),`
`,(0,n.jsxs)(a,{type:`warn`,title:`A comment here names a constraint that no longer exists`,children:[(0,n.jsxs)(t.p,{children:[(0,n.jsx)(t.code,{children:`preview-content.ts`}),` justifies its delay as `,(0,n.jsxs)(t.em,{children:[`"kept below `,(0,n.jsx)(t.code,{children:`preview.js`}),`'s ~400ms passage-highlight
delay"`]}),`. `,(0,n.jsx)(t.strong,{children:`That delay was removed`}),` — deferring the highlight let fast navigation stack several pending
ones, and `,(0,n.jsx)(t.code,{children:`preview.js`}),` records the removal at the removal site.`]}),(0,n.jsx)(t.p,{children:`So the number still appears in both files, and in neither does it describe live behaviour. The delay is
still justified by the other half of its own comment; the stated constraint is not.`})]}),`
`,(0,n.jsx)(t.h2,{id:`pitfalls`,children:`Pitfalls`}),`
`,(0,n.jsxs)(i,{children:[(0,n.jsxs)(r,{title:`A citation is framed correctly and the document does not scroll to it`,children:[(0,n.jsxs)(t.p,{children:[(0,n.jsx)(t.code,{children:`scrollIntoView`}),`, and it fails `,(0,n.jsx)(t.strong,{children:`differently`}),` in each of its two modes — which is why neither is a
workaround for the other. Asking for the nearest container gets you the word itself, since every word is
absolutely positioned with `,(0,n.jsx)(t.code,{children:`overflow: hidden`}),`: it absorbs the request and the document never moves.
Asking for all containers walks `,(0,n.jsx)(t.em,{children:`past the iframe`}),` and scrolls the host application back to the top.`]}),(0,n.jsx)(t.p,{children:`Either way the frame is drawn correctly and off-screen.`}),(0,n.jsxs)(t.p,{children:[`Scrolling has to be done by computing the offset and setting it on the scrolling element, which in
quirks mode is `,(0,n.jsx)(t.code,{children:`body`}),`.`]})]}),(0,n.jsx)(r,{title:`A document opens at the wrong zoom, but only some documents`,children:(0,n.jsx)(t.p,{children:`The containment conflict above. Check whether the conversion is a page-sheet one: the suspension that
makes the fit measurement correct applies only to those. A flowing document has no pages to skip, so it
was never affected — which is why the bug looks intermittent.`})}),(0,n.jsxs)(r,{title:`A 3D preview opens with its toolbar and a blank model area`,children:[(0,n.jsxs)(t.p,{children:[`The 3DtoHTML (HOOPS) viewer is an application, not a stream of text, and the off-screen skipping rule of
`,(0,n.jsx)(t.code,{children:`preview.css`}),` broke it (ES-34461). `,(0,n.jsx)(t.code,{children:`content-visibility: auto`}),` applies layout and paint containment `,(0,n.jsx)(t.strong,{children:`even
on screen`}),`, which makes every matched container the containing block of its absolutely positioned
descendants.`]}),(0,n.jsxs)(t.p,{children:[`HOOPS nests `,(0,n.jsx)(t.code,{children:`#content`}),` (relative, full height) > `,(0,n.jsx)(t.code,{children:`#viewerContainer`}),` (static, absolute children only, so
0 px tall) > an absolute canvas container at 100 %. Contained, the canvas container resolves against
`,(0,n.jsx)(t.code,{children:`#viewerContainer`}),` instead of `,(0,n.jsx)(t.code,{children:`#content`}),`, and the WebGL canvas comes out 0 px tall — on every opening.`]}),(0,n.jsxs)(t.p,{children:[`Documents containing a `,(0,n.jsx)(t.code,{children:`<canvas>`}),` are therefore excluded from the rule, next to those with `,(0,n.jsx)(t.code,{children:`sq-page-start`}),`
anchors. `,(0,n.jsx)(t.code,{children:`:has()`}),` is live, so the exclusion holds even though the viewer creates its canvas from script.`]})]}),(0,n.jsxs)(r,{title:`A heavy document freezes the whole application, not just the panel`,children:[(0,n.jsx)(t.p,{children:`Expected, and structural. The iframe is same-origin and un-sandboxed by design, so it shares the
renderer's main thread. There is no isolation to fall back on.`}),(0,n.jsxs)(t.p,{children:[`The mitigations are all about not making it worse: never animate anything that reflows the iframe, and
never put an `,(0,n.jsx)(t.code,{children:`overflow`}),` on an ancestor.`]})]}),(0,n.jsx)(r,{title:`A size-dependent behaviour works locally and fails in production`,children:(0,n.jsxs)(t.p,{children:[`Almost always a late image or a web font, and almost always a reliance on the `,(0,n.jsx)(t.code,{children:`ResizeObserver`}),` that
cannot see them. Hook the source instead.`]})})]}),`
`,(0,n.jsx)(t.h2,{id:`whats-next`,children:`What's next`}),`
`,(0,n.jsxs)(s,{children:[(0,n.jsx)(o,{title:`The iframe protocol`,href:`/mint/documents/iframe-protocol`,children:(0,n.jsx)(t.p,{children:`The messages that drive all of this, and where the two assets actually come from.`})}),(0,n.jsx)(o,{title:`Highlights`,href:`/mint/documents/highlights`,children:(0,n.jsxs)(t.p,{children:[`The generated stylesheet, and why every rule carries `,(0,n.jsx)(t.code,{children:`visibility: visible`}),`.`]})}),(0,n.jsx)(o,{title:`The preview panel`,href:`/mint/documents/preview`,children:(0,n.jsxs)(t.p,{children:[`The layouts around the iframe, and the `,(0,n.jsx)(t.code,{children:`overflow`}),` rule they exist to respect.`]})})]})]})}function c(e={}){let{wrapper:t}=e.components||{};return t?(0,n.jsx)(t,{...e,children:(0,n.jsx)(s,{...e})}):s(e)}function l(e,t){throw Error(`Expected `+(t?`component`:`object`)+" `"+e+"` to be defined: you likely forgot to import, pass, or provide it.")}export{i as _markdown,c as default,r as frontmatter,a as structuredData,o as toc};