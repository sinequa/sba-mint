# The assistant page (/mint/assistant/assistant-page)



`/assistant` is a thin page over `@sinequa/assistant`. Mint's contribution is one wrapper component, a
theme token bridge, and the search context — and that context is richer than "the query text", which is
the first thing worth getting right.

<Callout type="warn" title="Deprecated, and not in Mint's default build">
  `@sinequa/assistant` is deprecated and was removed from Mint. This page describes what
  [`npm run assistant:enable`](/mint/integration/reintegrate-assistant) puts back. The
  [agent page](/mint/assistant/agent-page) is the agentic version that replaces it — new work belongs there.
</Callout>

<Callout title="The wrapper serves four places, not one">
  The same component renders the standalone page, the **AI overview on the search page**, and two tabs of
  the document preview. So a change to it affects all four, and a symptom on one of them is often a
  property of the wrapper rather than of the page.
</Callout>

## What reaches the assistant [#what-reaches-the-assistant]

Not a string — a full **query object**.

```mermaid
flowchart TD
  A["the URL: q, t, b, s, f, n, c"] --> B["input signals"]
  B --> C["QueryParamsStore"]
  C --> D["getQuery()"]
  D --> E["concepts filters folded into the text"]
  E --> F["remaining filters wrapped as one and-filter"]
  F --> G["sent over SignalR as appQuery"]
```

Two transformations happen inside `getQuery()&#x60; and they are easy to miss: **`concepts` filters are
removed from the filter list and folded into the text**, and several remaining filters are wrapped into
a single `and` filter. What the assistant receives is therefore not what the URL literally said.

There is no REST search call in this path. The query travels inside the SignalR invocation.

<Callout type="warn" title="The page writes the URL as well as reading it">
  Its own docstrings say the assistant page reads the search one-way. **They are wrong** — both effects
  run, so the page navigates the URL back from the store like the search page does. See
  [The URL as state](/mint/search/url-state).

  One consequence has not been ruled out: `/assistant` is the only route declaring `reuse`, so its effects
  keep running while it is detached, and the write-back effect has **no route guard** — while the title
  effect immediately above it has one, for exactly that reason. Whether stray parameters actually appear
  on other pages' URLs needs a runtime check.
</Callout>

## Opening a cited document [#opening-a-cited-document]

A citation in an answer opens the preview, and the chain crosses three components. It is worth following
once because two of its steps look load-bearing and are not.

<Steps>
  <Step>
    The answer's citation sets the selection store, which makes the preview panel appear.
  </Step>

  <Step>
    The assistant also writes `previewHighlights` — it is **the only writer** — and the preview request
    reads it back, so the passages the assistant cited are the ones highlighted.
  </Step>

  <Step>
    It then posts a `select` message **immediately**, before the new preview has been fetched. On a cold
    open that does nothing at all: the iframe's handler returns early when it finds no matching elements.
    The frame you actually see is drawn later, by the preview's own ready handler, with the same id.
  </Step>
</Steps>

That third step is the trap: deleting it changes nothing visible on a first open, so debugging "the
highlight landed on the wrong passage" by reading the assistant's code leads nowhere.

## The theme contract [#the-theme-contract]

Mint maps 26 `--ast-*` tokens onto galactik. Two details in that sheet are deliberate and worth not
"cleaning up":

* it uses `:root.dark` rather than `.dark`, because the library ships its own dark block **duplicated
  inside eighteen components with no view encapsulation** — those are injected at runtime, after the
  linked stylesheet, so only the higher specificity wins;
* it **restates every variable** in the dark block rather than only the changed ones, for the same
  reason.

The user avatar is a four-hop chain across that boundary: Mint passes a **CSS class name** as the icon
input, the library renders it as a class, Mint's stylesheet styles that class from a custom property, and
the component sets that property on `<html>`. It works only because the wrapper disables view
encapsulation — the rule has to be global to reach an element the *library* renders.

## Pitfalls [#pitfalls]

<Accordions>
  <Accordion title="There is no way to open the assistant's settings">
    The template declares a settings dialog. **Nothing renders it** — no view child, no outlet, no
    projection — and the library never renders it either. So per-user assistant settings cannot be changed
    from this page at all.

    The method that would persist them is the only writer to that part of the user settings, and it is never
    called. Its cancel handler, its open signal and the component import are dead with it.
  </Accordion>

  <Accordion title="Deleting the conversation you are in leaves it on screen">
    The saved-chats component exposes both a load and a delete output; the page binds **only load**.

    So after deleting the open chat it stays displayed, and the stored current-chat id keeps pointing at it.
    The next reload then silently starts an empty chat.
  </Accordion>

  <Accordion title="Two comments promise the assistant is recreated on a principal change">
    Both say so, and both are attached to the wrong element. One wraps the saved-chats list, the other wraps
    the upload panel; the assistant itself is outside both.

    And the key they depend on only ever changes when a user override is active — read non-reactively. So for
    a normal user nothing is ever recreated, and under an override it is the saved-chats list and the upload
    panel that remount, losing an in-progress upload queue.
  </Accordion>

  <Accordion title="`showProgress` does nothing">
    The input exists, an effect reflects it into a host attribute, and **nothing reads that attribute** —
    not in Mint's stylesheets, not in the library. Setting it changes nothing.
  </Accordion>

  <Accordion title="A comment says FontAwesome is no longer loaded">
    It is loaded — the entry stylesheet imports the full FontAwesome Pro bundle into a `vendor` layer. The
    comment matters here specifically because the upload panel's icons are all FontAwesome.
  </Accordion>
</Accordions>

## What's next [#whats-next]

<Cards>
  <Card title="Attachments and upload" href="/mint/assistant/attachments-and-upload">
    Attaching an indexed document to a conversation, and the separate business of uploading a file.
  </Card>

  <Card title="The agent page" href="/mint/assistant/agent-page">
    The other chat product, and what it does not share with this one.
  </Card>

  <Card title="The preview panel" href="/mint/documents/preview">
    Where a cited document is actually rendered.
  </Card>
</Cards>
