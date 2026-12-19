# Documents (/mint/documents)



Clicking a result opens a panel next to the list. That panel is not a renderer: &#x2A;*the server returns a
URL, and Mint puts it in an iframe.** Everything the panel appears to do to the document — colouring
entities, framing a passage, zooming, turning a page — is a `postMessage` conversation with a script
running inside that iframe.

<Callout title="The one fact that reframes everything else">
  The previewed document is a **separate document**, in a separate browsing context, served from a
  cached-content URL the query web service hands back. It is same-origin on purpose — Mint fetches that URL
  directly, both to validate it and to read a markdown conversion — and it is not sandboxed. So it shares
  the renderer's main thread, and a heavy document freezes the whole application.

  That boundary is where most of the surprises live, and it is why the protocol has a page of its own.
</Callout>

<Cards>
  <Card title="The preview panel" href="/mint/documents/preview">
    How a document opens, the deep link that only half works, the three layouts and two breakpoints,
    and the conversion that skips the iframe entirely.
  </Card>

  <Card title="Highlights" href="/mint/documents/highlights">
    Declaring highlight categories, where their CSS is really generated, and why entities in the
    document are not clickable.
  </Card>

  <Card title="The iframe protocol" href="/mint/documents/iframe-protocol">
    Where `preview.js` comes from, the two message tables, three different origin postures, and what
    the web-worker flag actually switches.
  </Card>

  <Card title="Internals and performance" href="/mint/documents/internals">
    The measured parts: zoom fitting, size containment, passage frames, and why `scrollIntoView` is
    unusable here.
  </Card>
</Cards>
