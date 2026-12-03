# Trusted HTML (/mint/integration/trusted-html)



Mint renders HTML it did not sanitise, in four places, on purpose. This page says where the boundary is —
because nothing else in the repository does: the security notes cover npm overrides only and are silent on
this.

<Callout title="The rule, stated once">
  **The backend is the trust boundary.** Everything bypassed below comes from the Sinequa server: a document
  conversion, or server-side highlight markup. Same origin, same server that already serves the preview
  iframe and the results.

  Anything else — user input, third-party content, a plugin response — is **outside** that boundary, and none
  of these four paths may be pointed at it.
</Callout>

## The four bypasses [#the-four-bypasses]

<TypeTable
  type="{
  &#x22;The Markdown pipe&#x22;: {
    type: &#x22;bypassSecurityTrustHtml&#x22;,
    description:
      &#x22;Renders a document's Markdown conversion. Combined with html: true on the renderer, so raw HTML inside that Markdown is kept and executed. Exactly one call site — see below.&#x22;
  },
  &#x22;The result card's title&#x22;: {
    type: &#x22;bypassSecurityTrustHtml&#x22;,
    description: &#x22;The display title carries the server's own highlight markup, which is the point of it.&#x22;
  },
  &#x22;The preview iframe's src&#x22;: {
    type: &#x22;bypassSecurityTrustResourceUrl&#x22;,
    description: &#x22;Twice — the cached-content URL and its markdown twin, both prefixed with window.location.origin.&#x22;
  }
}"
/>

<Callout type="warn" title="A comment on the card title says the opposite of what the code does">
  It reads &#x2A;"may contain HTML tags, this will be sanitized"*. The call immediately below **disables**
  sanitisation — that is what the bypass is. The comment is not a nuance; it is backwards, and it is
  misleading about the security posture of the file.
</Callout>

## Where the Markdown pipe is actually used [#where-the-markdown-pipe-is-actually-used]

One import, one usage: the preview's Markdown conversion. And that path is **doubly gated** — the
`previewMultiConversion` feature flag has to be on, and the selected conversion's format has to be `md` or
`markdown`.

So the pipe is not a general-purpose renderer, even though nothing in its signature says so. It is
agnostic: it checks neither the origin nor the format of what it is given.

<Callout type="warn" title="The rule for a second caller">
  Any new consumer inherits `html: true` **and** the bypass, with no barrier at all. Reserve the pipe for
  document-conversion content served by the backend. Rendering anything else through it is an XSS sink, and
  the pipe will not stop you.
</Callout>

## Two Markdown engines, and they share nothing [#two-markdown-engines-and-they-share-nothing]

| Engine           | Configuration                                 | Highlighting      |
| ---------------- | --------------------------------------------- | ----------------- |
| Mint's own       | `html: true`, `linkify: true`, **no plugins** | none              |
| `@sinequa/agent` | its own, plus plugins                         | Shiki, dual-theme |

They are independent instances. Adding a plugin to Mint's renderer changes nothing in the chat. That is the
single most common wrong assumption here. (The deprecated `@sinequa/assistant` brought a third engine, with
Prism; it is no longer shipped — see [Reintegrate the assistant](/mint/integration/reintegrate-assistant).)

<Callout title="The agent's About panel is the counter-example worth knowing">
  The agent library builds a **second, deliberately hardened** instance for that one panel: `html: false`,
  and only two plugins. Its comment explains why — Angular custom elements do not re-bootstrap when a sheet
  is reopened, so the panel came back blank.

  A useful reminder that `html: true` is a choice per instance, not a house style.
</Callout>

Shiki is in the tree for the agent library, and is not wired to Mint's own renderer.

## Pitfalls [#pitfalls]

<Accordions>
  <Accordion title="Markdown renders as unformatted plain text inside the iframe">
    The `previewMultiConversion` flag is off, so the conversion selector never offers the Markdown variant and
    the document goes to the iframe as HTML instead.
  </Accordion>

  <Accordion title="The Markdown area is empty, with only a preview-unavailable message">
    The fetch for the raw text failed. That path is **not** the preview endpoint, so it is not covered by that
    endpoint's deliberate silence — but it does not notify either. The empty state is all you get.
  </Accordion>

  <Accordion title="The rendered Markdown has no styling at all">
    The pipe emits bare HTML. Typography comes from a `prose` container, so a new usage needs that class too.
  </Accordion>

  <Accordion title="A plugin added to one renderer changes nothing in the others">
    Three independent instances, as above. Check which engine renders the surface you are looking at before
    configuring anything.
  </Accordion>

  <Accordion title="A backtick inside an inline template comment breaks the file">
    Not Markdown-specific, but it bites hardest here, because these files quote Markdown. A backtick inside a
    comment in a `template:` string closes the string, and the error points at the decorator rather than the
    comment.
  </Accordion>
</Accordions>

## What's next [#whats-next]

<Cards>
  <Card title="The preview panel" href="/mint/documents/preview">
    The conversion that goes through the pipe rather than the iframe.
  </Card>

  <Card title="Result cards" href="/mint/search/result-cards">
    Where the highlighted title is rendered.
  </Card>

  <Card title="The iframe protocol" href="/mint/documents/iframe-protocol">
    The other side of the same trust boundary.
  </Card>
</Cards>
