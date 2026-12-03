import{r as e}from"./rolldown-runtime-XKyaHtl9.js";import{t}from"./jsx-runtime-LKYXHABd.js";var n=e(t()),r={title:`The assistant page`,description:`One wrapper component serving four places, the full search context that reaches the assistant, the chain that opens a cited document, and the settings dialog that cannot be opened.`,icon:`MessageSquare`},i=`

\`/assistant\` is a thin page over \`@sinequa/assistant\`. Mint's contribution is one wrapper component, a
theme token bridge, and the search context — and that context is richer than "the query text", which is
the first thing worth getting right.

<Callout type="warn" title="Deprecated, and not in Mint's default build">
  \`@sinequa/assistant\` is deprecated and was removed from Mint. This page describes what
  [\`npm run assistant:enable\`](/mint/integration/reintegrate-assistant) puts back. The
  [agent page](/mint/assistant/agent-page) is the agentic version that replaces it — new work belongs there.
</Callout>

<Callout title="The wrapper serves four places, not one">
  The same component renders the standalone page, the **AI overview on the search page**, and two tabs of
  the document preview. So a change to it affects all four, and a symptom on one of them is often a
  property of the wrapper rather than of the page.
</Callout>

## What reaches the assistant [#what-reaches-the-assistant]

Not a string — a full **query object**.

<Mermaid
  svg="<svg xmlns=&#x22;http://www.w3.org/2000/svg&#x22; viewBox=&#x22;0 0 299.51599999999996 565.4&#x22; width=&#x22;299.51599999999996&#x22; height=&#x22;565.4&#x22; style=&#x22;--bg:var(--color-fd-card);--fg:var(--color-fd-foreground);--line:var(--color-fd-muted-foreground);--accent:var(--color-fd-primary);--muted:var(--color-fd-muted-foreground);--surface:var(--color-fd-secondary);--border:color-mix(in oklab, var(--color-fd-muted-foreground) 70%, var(--color-fd-border))&#x22;>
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
<polyline class=&#x22;edge&#x22; data-from=&#x22;A&#x22; data-to=&#x22;B&#x22; data-style=&#x22;solid&#x22; data-arrow-start=&#x22;false&#x22; data-arrow-end=&#x22;true&#x22; points=&#x22;149.75799999999998,44.900000000000006 149.75799999999998,92.9&#x22; fill=&#x22;none&#x22; stroke=&#x22;var(--_line)&#x22; stroke-width=&#x22;1&#x22; marker-end=&#x22;url(#arrowhead)&#x22; />
<polyline class=&#x22;edge&#x22; data-from=&#x22;B&#x22; data-to=&#x22;C&#x22; data-style=&#x22;solid&#x22; data-arrow-start=&#x22;false&#x22; data-arrow-end=&#x22;true&#x22; points=&#x22;149.75799999999998,129.8 149.75799999999998,177.8&#x22; fill=&#x22;none&#x22; stroke=&#x22;var(--_line)&#x22; stroke-width=&#x22;1&#x22; marker-end=&#x22;url(#arrowhead)&#x22; />
<polyline class=&#x22;edge&#x22; data-from=&#x22;C&#x22; data-to=&#x22;D&#x22; data-style=&#x22;solid&#x22; data-arrow-start=&#x22;false&#x22; data-arrow-end=&#x22;true&#x22; points=&#x22;149.75799999999998,214.70000000000002 149.75799999999998,262.70000000000005&#x22; fill=&#x22;none&#x22; stroke=&#x22;var(--_line)&#x22; stroke-width=&#x22;1&#x22; marker-end=&#x22;url(#arrowhead)&#x22; />
<polyline class=&#x22;edge&#x22; data-from=&#x22;D&#x22; data-to=&#x22;E&#x22; data-style=&#x22;solid&#x22; data-arrow-start=&#x22;false&#x22; data-arrow-end=&#x22;true&#x22; points=&#x22;149.75799999999998,299.6 149.75799999999998,347.6&#x22; fill=&#x22;none&#x22; stroke=&#x22;var(--_line)&#x22; stroke-width=&#x22;1&#x22; marker-end=&#x22;url(#arrowhead)&#x22; />
<polyline class=&#x22;edge&#x22; data-from=&#x22;E&#x22; data-to=&#x22;F&#x22; data-style=&#x22;solid&#x22; data-arrow-start=&#x22;false&#x22; data-arrow-end=&#x22;true&#x22; points=&#x22;149.75799999999998,384.5 149.75799999999998,432.5&#x22; fill=&#x22;none&#x22; stroke=&#x22;var(--_line)&#x22; stroke-width=&#x22;1&#x22; marker-end=&#x22;url(#arrowhead)&#x22; />
<polyline class=&#x22;edge&#x22; data-from=&#x22;F&#x22; data-to=&#x22;G&#x22; data-style=&#x22;solid&#x22; data-arrow-start=&#x22;false&#x22; data-arrow-end=&#x22;true&#x22; points=&#x22;149.75799999999998,469.4 149.75799999999998,517.4&#x22; fill=&#x22;none&#x22; stroke=&#x22;var(--_line)&#x22; stroke-width=&#x22;1&#x22; marker-end=&#x22;url(#arrowhead)&#x22; />
<g class=&#x22;node&#x22; data-id=&#x22;A&#x22; data-label=&#x22;the URL: q, t, b, s, f, n, c&#x22; data-shape=&#x22;rectangle&#x22;>
  <rect x=&#x22;65.79799999999996&#x22; y=&#x22;8&#x22; width=&#x22;167.92000000000004&#x22; height=&#x22;36.900000000000006&#x22; rx=&#x22;0&#x22; ry=&#x22;0&#x22; fill=&#x22;var(--_node-fill)&#x22; stroke=&#x22;var(--_node-stroke)&#x22; stroke-width=&#x22;0.75&#x22; />
  <text x=&#x22;149.75799999999998&#x22; y=&#x22;26.450000000000003&#x22; text-anchor=&#x22;middle&#x22; font-size=&#x22;13&#x22; font-weight=&#x22;500&#x22; fill=&#x22;var(--_text)&#x22; dy=&#x22;4.55&#x22;>the URL: q, t, b, s, f, n, c</text>
</g>
<g class=&#x22;node&#x22; data-id=&#x22;B&#x22; data-label=&#x22;input signals&#x22; data-shape=&#x22;rectangle&#x22;>
  <rect x=&#x22;92.10349999999997&#x22; y=&#x22;92.9&#x22; width=&#x22;115.30900000000001&#x22; height=&#x22;36.900000000000006&#x22; rx=&#x22;0&#x22; ry=&#x22;0&#x22; fill=&#x22;var(--_node-fill)&#x22; stroke=&#x22;var(--_node-stroke)&#x22; stroke-width=&#x22;0.75&#x22; />
  <text x=&#x22;149.75799999999998&#x22; y=&#x22;111.35000000000001&#x22; text-anchor=&#x22;middle&#x22; font-size=&#x22;13&#x22; font-weight=&#x22;500&#x22; fill=&#x22;var(--_text)&#x22; dy=&#x22;4.55&#x22;>input signals</text>
</g>
<g class=&#x22;node&#x22; data-id=&#x22;C&#x22; data-label=&#x22;QueryParamsStore&#x22; data-shape=&#x22;rectangle&#x22;>
  <rect x=&#x22;70.98499999999999&#x22; y=&#x22;177.8&#x22; width=&#x22;157.546&#x22; height=&#x22;36.900000000000006&#x22; rx=&#x22;0&#x22; ry=&#x22;0&#x22; fill=&#x22;var(--_node-fill)&#x22; stroke=&#x22;var(--_node-stroke)&#x22; stroke-width=&#x22;0.75&#x22; />
  <text x=&#x22;149.75799999999998&#x22; y=&#x22;196.25&#x22; text-anchor=&#x22;middle&#x22; font-size=&#x22;13&#x22; font-weight=&#x22;500&#x22; fill=&#x22;var(--_text)&#x22; dy=&#x22;4.55&#x22;>QueryParamsStore</text>
</g>
<g class=&#x22;node&#x22; data-id=&#x22;D&#x22; data-label=&#x22;getQuery()&#x22; data-shape=&#x22;rectangle&#x22;>
  <rect x=&#x22;97.66099999999999&#x22; y=&#x22;262.70000000000005&#x22; width=&#x22;104.19399999999999&#x22; height=&#x22;36.900000000000006&#x22; rx=&#x22;0&#x22; ry=&#x22;0&#x22; fill=&#x22;var(--_node-fill)&#x22; stroke=&#x22;var(--_node-stroke)&#x22; stroke-width=&#x22;0.75&#x22; />
  <text x=&#x22;149.75799999999998&#x22; y=&#x22;281.15000000000003&#x22; text-anchor=&#x22;middle&#x22; font-size=&#x22;13&#x22; font-weight=&#x22;500&#x22; fill=&#x22;var(--_text)&#x22; dy=&#x22;4.55&#x22;>getQuery()</text>
</g>
<g class=&#x22;node&#x22; data-id=&#x22;E&#x22; data-label=&#x22;concepts filters folded into the text&#x22; data-shape=&#x22;rectangle&#x22;>
  <rect x=&#x22;32.08250000000001&#x22; y=&#x22;347.6&#x22; width=&#x22;235.35099999999994&#x22; height=&#x22;36.900000000000006&#x22; rx=&#x22;0&#x22; ry=&#x22;0&#x22; fill=&#x22;var(--_node-fill)&#x22; stroke=&#x22;var(--_node-stroke)&#x22; stroke-width=&#x22;0.75&#x22; />
  <text x=&#x22;149.75799999999998&#x22; y=&#x22;366.05&#x22; text-anchor=&#x22;middle&#x22; font-size=&#x22;13&#x22; font-weight=&#x22;500&#x22; fill=&#x22;var(--_text)&#x22; dy=&#x22;4.55&#x22;>concepts filters folded into the text</text>
</g>
<g class=&#x22;node&#x22; data-id=&#x22;F&#x22; data-label=&#x22;remaining filters wrapped as one and-filter&#x22; data-shape=&#x22;rectangle&#x22;>
  <rect x=&#x22;8&#x22; y=&#x22;432.5&#x22; width=&#x22;283.51599999999996&#x22; height=&#x22;36.900000000000006&#x22; rx=&#x22;0&#x22; ry=&#x22;0&#x22; fill=&#x22;var(--_node-fill)&#x22; stroke=&#x22;var(--_node-stroke)&#x22; stroke-width=&#x22;0.75&#x22; />
  <text x=&#x22;149.75799999999998&#x22; y=&#x22;450.95&#x22; text-anchor=&#x22;middle&#x22; font-size=&#x22;13&#x22; font-weight=&#x22;500&#x22; fill=&#x22;var(--_text)&#x22; dy=&#x22;4.55&#x22;>remaining filters wrapped as one and-filter</text>
</g>
<g class=&#x22;node&#x22; data-id=&#x22;G&#x22; data-label=&#x22;sent over SignalR as appQuery&#x22; data-shape=&#x22;rectangle&#x22;>
  <rect x=&#x22;37.640000000000015&#x22; y=&#x22;517.4&#x22; width=&#x22;224.23599999999993&#x22; height=&#x22;36.900000000000006&#x22; rx=&#x22;0&#x22; ry=&#x22;0&#x22; fill=&#x22;var(--_node-fill)&#x22; stroke=&#x22;var(--_node-stroke)&#x22; stroke-width=&#x22;0.75&#x22; />
  <text x=&#x22;149.75799999999998&#x22; y=&#x22;535.85&#x22; text-anchor=&#x22;middle&#x22; font-size=&#x22;13&#x22; font-weight=&#x22;500&#x22; fill=&#x22;var(--_text)&#x22; dy=&#x22;4.55&#x22;>sent over SignalR as appQuery</text>
</g>
</svg>"
  chart="flowchart TD
  A[&#x22;the URL: q, t, b, s, f, n, c&#x22;] --> B[&#x22;input signals&#x22;]
  B --> C[&#x22;QueryParamsStore&#x22;]
  C --> D[&#x22;getQuery()&#x22;]
  D --> E[&#x22;concepts filters folded into the text&#x22;]
  E --> F[&#x22;remaining filters wrapped as one and-filter&#x22;]
  F --> G[&#x22;sent over SignalR as appQuery&#x22;]"
/>

Two transformations happen inside \`getQuery()&#x60; and they are easy to miss: **\`concepts\` filters are
removed from the filter list and folded into the text**, and several remaining filters are wrapped into
a single \`and\` filter. What the assistant receives is therefore not what the URL literally said.

There is no REST search call in this path. The query travels inside the SignalR invocation.

<Callout type="warn" title="The page writes the URL as well as reading it">
  Its own docstrings say the assistant page reads the search one-way. **They are wrong** — both effects
  run, so the page navigates the URL back from the store like the search page does. See
  [The URL as state](/mint/search/url-state).

  One consequence has not been ruled out: \`/assistant\` is the only route declaring \`reuse\`, so its effects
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
    The assistant also writes \`previewHighlights\` — it is **the only writer** — and the preview request
    reads it back, so the passages the assistant cited are the ones highlighted.
  </Step>

  <Step>
    It then posts a \`select\` message **immediately**, before the new preview has been fetched. On a cold
    open that does nothing at all: the iframe's handler returns early when it finds no matching elements.
    The frame you actually see is drawn later, by the preview's own ready handler, with the same id.
  </Step>
</Steps>

That third step is the trap: deleting it changes nothing visible on a first open, so debugging "the
highlight landed on the wrong passage" by reading the assistant's code leads nowhere.

## The theme contract [#the-theme-contract]

Mint maps 26 \`--ast-*\` tokens onto galactik. Two details in that sheet are deliberate and worth not
"cleaning up":

* it uses \`:root.dark\` rather than \`.dark\`, because the library ships its own dark block **duplicated
  inside eighteen components with no view encapsulation** — those are injected at runtime, after the
  linked stylesheet, so only the higher specificity wins;
* it **restates every variable** in the dark block rather than only the changed ones, for the same
  reason.

The user avatar is a four-hop chain across that boundary: Mint passes a **CSS class name** as the icon
input, the library renders it as a class, Mint's stylesheet styles that class from a custom property, and
the component sets that property on \`<html>\`. It works only because the wrapper disables view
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

  <Accordion title="\`showProgress\` does nothing">
    The input exists, an effect reflects it into a host attribute, and **nothing reads that attribute** —
    not in Mint's stylesheets, not in the library. Setting it changes nothing.
  </Accordion>

  <Accordion title="A comment says FontAwesome is no longer loaded">
    It is loaded — the entry stylesheet imports the full FontAwesome Pro bundle into a \`vendor\` layer. The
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
`,a={contents:[{heading:void 0,content:'`/assistant` is a thin page over `@sinequa/assistant`. Mint\'s contribution is one wrapper component, a\ntheme token bridge, and the search context — and that context is richer than "the query text", which is\nthe first thing worth getting right.'},{heading:void 0,content:"`@sinequa/assistant` is deprecated and was removed from Mint. This page describes what\n`npm run assistant:enable` puts back. The\nagent page is the agentic version that replaces it — new work belongs there."},{heading:void 0,content:`The same component renders the standalone page, the **AI overview on the search page**, and two tabs of
the document preview. So a change to it affects all four, and a symptom on one of them is often a
property of the wrapper rather than of the page.`},{heading:`what-reaches-the-assistant`,content:`Not a string — a full **query object**.`},{heading:`what-reaches-the-assistant`,content:"Two transformations happen inside `getQuery()&#x60; and they are easy to miss: **`concepts` filters are\nremoved from the filter list and folded into the text**, and several remaining filters are wrapped into\na single `and` filter. What the assistant receives is therefore not what the URL literally said."},{heading:`what-reaches-the-assistant`,content:`There is no REST search call in this path. The query travels inside the SignalR invocation.`},{heading:`what-reaches-the-assistant`,content:`Its own docstrings say the assistant page reads the search one-way. **They are wrong** — both effects
run, so the page navigates the URL back from the store like the search page does. See
The URL as state.`},{heading:`what-reaches-the-assistant`,content:"One consequence has not been ruled out: `/assistant` is the only route declaring `reuse`, so its effects\nkeep running while it is detached, and the write-back effect has **no route guard** — while the title\neffect immediately above it has one, for exactly that reason. Whether stray parameters actually appear\non other pages' URLs needs a runtime check."},{heading:`opening-a-cited-document`,content:`A citation in an answer opens the preview, and the chain crosses three components. It is worth following
once because two of its steps look load-bearing and are not.`},{heading:`opening-a-cited-document`,content:"The assistant also writes `previewHighlights` — it is **the only writer** — and the preview request\nreads it back, so the passages the assistant cited are the ones highlighted."},{heading:`opening-a-cited-document`,content:`It then posts a \`select\` message **immediately**, before the new preview has been fetched. On a cold
open that does nothing at all: the iframe's handler returns early when it finds no matching elements.
The frame you actually see is drawn later, by the preview's own ready handler, with the same id.`},{heading:`opening-a-cited-document`,content:`That third step is the trap: deleting it changes nothing visible on a first open, so debugging "the
highlight landed on the wrong passage" by reading the assistant's code leads nowhere.`},{heading:`the-theme-contract`,content:'Mint maps 26 `--ast-*` tokens onto galactik. Two details in that sheet are deliberate and worth not\n"cleaning up":'},{heading:`the-theme-contract`,content:"it uses `:root.dark` rather than `.dark`, because the library ships its own dark block **duplicated\ninside eighteen components with no view encapsulation** — those are injected at runtime, after the\nlinked stylesheet, so only the higher specificity wins;"},{heading:`the-theme-contract`,content:`it **restates every variable** in the dark block rather than only the changed ones, for the same
reason.`},{heading:`the-theme-contract`,content:`The user avatar is a four-hop chain across that boundary: Mint passes a **CSS class name** as the icon
input, the library renders it as a class, Mint's stylesheet styles that class from a custom property, and
the component sets that property on \`<html>\`. It works only because the wrapper disables view
encapsulation — the rule has to be global to reach an element the *library* renders.`},{heading:`pitfalls`,content:`The template declares a settings dialog. **Nothing renders it** — no view child, no outlet, no
projection — and the library never renders it either. So per-user assistant settings cannot be changed
from this page at all.`},{heading:`pitfalls`,content:`The method that would persist them is the only writer to that part of the user settings, and it is never
called. Its cancel handler, its open signal and the component import are dead with it.`},{heading:`pitfalls`,content:`The saved-chats component exposes both a load and a delete output; the page binds **only load**.`},{heading:`pitfalls`,content:`So after deleting the open chat it stays displayed, and the stored current-chat id keeps pointing at it.
The next reload then silently starts an empty chat.`},{heading:`pitfalls`,content:`Both say so, and both are attached to the wrong element. One wraps the saved-chats list, the other wraps
the upload panel; the assistant itself is outside both.`},{heading:`pitfalls`,content:`And the key they depend on only ever changes when a user override is active — read non-reactively. So for
a normal user nothing is ever recreated, and under an override it is the saved-chats list and the upload
panel that remount, losing an in-progress upload queue.`},{heading:`pitfalls`,content:`The input exists, an effect reflects it into a host attribute, and **nothing reads that attribute** —
not in Mint's stylesheets, not in the library. Setting it changes nothing.`},{heading:`pitfalls`,content:"It is loaded — the entry stylesheet imports the full FontAwesome Pro bundle into a `vendor` layer. The\ncomment matters here specifically because the upload panel's icons are all FontAwesome."},{heading:`whats-next`,content:`Attaching an indexed document to a conversation, and the separate business of uploading a file.`},{heading:`whats-next`,content:`The other chat product, and what it does not share with this one.`},{heading:`whats-next`,content:`Where a cited document is actually rendered.`}],headings:[{id:`what-reaches-the-assistant`,content:`What reaches the assistant`},{id:`opening-a-cited-document`,content:`Opening a cited document`},{id:`the-theme-contract`,content:`The theme contract`},{id:`pitfalls`,content:`Pitfalls`},{id:`whats-next`,content:`What's next`}]},o=[{depth:2,url:`#what-reaches-the-assistant`,title:(0,n.jsx)(n.Fragment,{children:`What reaches the assistant`})},{depth:2,url:`#opening-a-cited-document`,title:(0,n.jsx)(n.Fragment,{children:`Opening a cited document`})},{depth:2,url:`#the-theme-contract`,title:(0,n.jsx)(n.Fragment,{children:`The theme contract`})},{depth:2,url:`#pitfalls`,title:(0,n.jsx)(n.Fragment,{children:`Pitfalls`})},{depth:2,url:`#whats-next`,title:(0,n.jsx)(n.Fragment,{children:`What's next`})}];function s(e){let t={a:`a`,code:`code`,em:`em`,h2:`h2`,li:`li`,p:`p`,strong:`strong`,ul:`ul`,...e.components},{Accordion:r,Accordions:i,Callout:a,Card:o,Cards:s,Mermaid:c,Step:u,Steps:d}=t;return r||l(`Accordion`,!0),i||l(`Accordions`,!0),a||l(`Callout`,!0),o||l(`Card`,!0),s||l(`Cards`,!0),c||l(`Mermaid`,!0),u||l(`Step`,!0),d||l(`Steps`,!0),(0,n.jsxs)(n.Fragment,{children:[(0,n.jsxs)(t.p,{children:[(0,n.jsx)(t.code,{children:`/assistant`}),` is a thin page over `,(0,n.jsx)(t.code,{children:`@sinequa/assistant`}),`. Mint's contribution is one wrapper component, a
theme token bridge, and the search context — and that context is richer than "the query text", which is
the first thing worth getting right.`]}),`
`,(0,n.jsx)(a,{type:`warn`,title:`Deprecated, and not in Mint's default build`,children:(0,n.jsxs)(t.p,{children:[(0,n.jsx)(t.code,{children:`@sinequa/assistant`}),` is deprecated and was removed from Mint. This page describes what
`,(0,n.jsx)(t.a,{href:`/mint/integration/reintegrate-assistant`,children:(0,n.jsx)(t.code,{children:`npm run assistant:enable`})}),` puts back. The
`,(0,n.jsx)(t.a,{href:`/mint/assistant/agent-page`,children:`agent page`}),` is the agentic version that replaces it — new work belongs there.`]})}),`
`,(0,n.jsx)(a,{title:`The wrapper serves four places, not one`,children:(0,n.jsxs)(t.p,{children:[`The same component renders the standalone page, the `,(0,n.jsx)(t.strong,{children:`AI overview on the search page`}),`, and two tabs of
the document preview. So a change to it affects all four, and a symptom on one of them is often a
property of the wrapper rather than of the page.`]})}),`
`,(0,n.jsx)(t.h2,{id:`what-reaches-the-assistant`,children:`What reaches the assistant`}),`
`,(0,n.jsxs)(t.p,{children:[`Not a string — a full `,(0,n.jsx)(t.strong,{children:`query object`}),`.`]}),`
`,(0,n.jsx)(c,{svg:`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 299.51599999999996 565.4" width="299.51599999999996" height="565.4" style="--bg:var(--color-fd-card);--fg:var(--color-fd-foreground);--line:var(--color-fd-muted-foreground);--accent:var(--color-fd-primary);--muted:var(--color-fd-muted-foreground);--surface:var(--color-fd-secondary);--border:color-mix(in oklab, var(--color-fd-muted-foreground) 70%, var(--color-fd-border))">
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
<polyline class="edge" data-from="A" data-to="B" data-style="solid" data-arrow-start="false" data-arrow-end="true" points="149.75799999999998,44.900000000000006 149.75799999999998,92.9" fill="none" stroke="var(--_line)" stroke-width="1" marker-end="url(#arrowhead)" />
<polyline class="edge" data-from="B" data-to="C" data-style="solid" data-arrow-start="false" data-arrow-end="true" points="149.75799999999998,129.8 149.75799999999998,177.8" fill="none" stroke="var(--_line)" stroke-width="1" marker-end="url(#arrowhead)" />
<polyline class="edge" data-from="C" data-to="D" data-style="solid" data-arrow-start="false" data-arrow-end="true" points="149.75799999999998,214.70000000000002 149.75799999999998,262.70000000000005" fill="none" stroke="var(--_line)" stroke-width="1" marker-end="url(#arrowhead)" />
<polyline class="edge" data-from="D" data-to="E" data-style="solid" data-arrow-start="false" data-arrow-end="true" points="149.75799999999998,299.6 149.75799999999998,347.6" fill="none" stroke="var(--_line)" stroke-width="1" marker-end="url(#arrowhead)" />
<polyline class="edge" data-from="E" data-to="F" data-style="solid" data-arrow-start="false" data-arrow-end="true" points="149.75799999999998,384.5 149.75799999999998,432.5" fill="none" stroke="var(--_line)" stroke-width="1" marker-end="url(#arrowhead)" />
<polyline class="edge" data-from="F" data-to="G" data-style="solid" data-arrow-start="false" data-arrow-end="true" points="149.75799999999998,469.4 149.75799999999998,517.4" fill="none" stroke="var(--_line)" stroke-width="1" marker-end="url(#arrowhead)" />
<g class="node" data-id="A" data-label="the URL: q, t, b, s, f, n, c" data-shape="rectangle">
  <rect x="65.79799999999996" y="8" width="167.92000000000004" height="36.900000000000006" rx="0" ry="0" fill="var(--_node-fill)" stroke="var(--_node-stroke)" stroke-width="0.75" />
  <text x="149.75799999999998" y="26.450000000000003" text-anchor="middle" font-size="13" font-weight="500" fill="var(--_text)" dy="4.55">the URL: q, t, b, s, f, n, c</text>
</g>
<g class="node" data-id="B" data-label="input signals" data-shape="rectangle">
  <rect x="92.10349999999997" y="92.9" width="115.30900000000001" height="36.900000000000006" rx="0" ry="0" fill="var(--_node-fill)" stroke="var(--_node-stroke)" stroke-width="0.75" />
  <text x="149.75799999999998" y="111.35000000000001" text-anchor="middle" font-size="13" font-weight="500" fill="var(--_text)" dy="4.55">input signals</text>
</g>
<g class="node" data-id="C" data-label="QueryParamsStore" data-shape="rectangle">
  <rect x="70.98499999999999" y="177.8" width="157.546" height="36.900000000000006" rx="0" ry="0" fill="var(--_node-fill)" stroke="var(--_node-stroke)" stroke-width="0.75" />
  <text x="149.75799999999998" y="196.25" text-anchor="middle" font-size="13" font-weight="500" fill="var(--_text)" dy="4.55">QueryParamsStore</text>
</g>
<g class="node" data-id="D" data-label="getQuery()" data-shape="rectangle">
  <rect x="97.66099999999999" y="262.70000000000005" width="104.19399999999999" height="36.900000000000006" rx="0" ry="0" fill="var(--_node-fill)" stroke="var(--_node-stroke)" stroke-width="0.75" />
  <text x="149.75799999999998" y="281.15000000000003" text-anchor="middle" font-size="13" font-weight="500" fill="var(--_text)" dy="4.55">getQuery()</text>
</g>
<g class="node" data-id="E" data-label="concepts filters folded into the text" data-shape="rectangle">
  <rect x="32.08250000000001" y="347.6" width="235.35099999999994" height="36.900000000000006" rx="0" ry="0" fill="var(--_node-fill)" stroke="var(--_node-stroke)" stroke-width="0.75" />
  <text x="149.75799999999998" y="366.05" text-anchor="middle" font-size="13" font-weight="500" fill="var(--_text)" dy="4.55">concepts filters folded into the text</text>
</g>
<g class="node" data-id="F" data-label="remaining filters wrapped as one and-filter" data-shape="rectangle">
  <rect x="8" y="432.5" width="283.51599999999996" height="36.900000000000006" rx="0" ry="0" fill="var(--_node-fill)" stroke="var(--_node-stroke)" stroke-width="0.75" />
  <text x="149.75799999999998" y="450.95" text-anchor="middle" font-size="13" font-weight="500" fill="var(--_text)" dy="4.55">remaining filters wrapped as one and-filter</text>
</g>
<g class="node" data-id="G" data-label="sent over SignalR as appQuery" data-shape="rectangle">
  <rect x="37.640000000000015" y="517.4" width="224.23599999999993" height="36.900000000000006" rx="0" ry="0" fill="var(--_node-fill)" stroke="var(--_node-stroke)" stroke-width="0.75" />
  <text x="149.75799999999998" y="535.85" text-anchor="middle" font-size="13" font-weight="500" fill="var(--_text)" dy="4.55">sent over SignalR as appQuery</text>
</g>
</svg>`,chart:`flowchart TD
  A["the URL: q, t, b, s, f, n, c"] --> B["input signals"]
  B --> C["QueryParamsStore"]
  C --> D["getQuery()"]
  D --> E["concepts filters folded into the text"]
  E --> F["remaining filters wrapped as one and-filter"]
  F --> G["sent over SignalR as appQuery"]`}),`
`,(0,n.jsxs)(t.p,{children:[`Two transformations happen inside `,(0,n.jsx)(t.code,{children:`getQuery()`}),` and they are easy to miss: `,(0,n.jsxs)(t.strong,{children:[(0,n.jsx)(t.code,{children:`concepts`}),` filters are
removed from the filter list and folded into the text`]}),`, and several remaining filters are wrapped into
a single `,(0,n.jsx)(t.code,{children:`and`}),` filter. What the assistant receives is therefore not what the URL literally said.`]}),`
`,(0,n.jsx)(t.p,{children:`There is no REST search call in this path. The query travels inside the SignalR invocation.`}),`
`,(0,n.jsxs)(a,{type:`warn`,title:`The page writes the URL as well as reading it`,children:[(0,n.jsxs)(t.p,{children:[`Its own docstrings say the assistant page reads the search one-way. `,(0,n.jsx)(t.strong,{children:`They are wrong`}),` — both effects
run, so the page navigates the URL back from the store like the search page does. See
`,(0,n.jsx)(t.a,{href:`/mint/search/url-state`,children:`The URL as state`}),`.`]}),(0,n.jsxs)(t.p,{children:[`One consequence has not been ruled out: `,(0,n.jsx)(t.code,{children:`/assistant`}),` is the only route declaring `,(0,n.jsx)(t.code,{children:`reuse`}),`, so its effects
keep running while it is detached, and the write-back effect has `,(0,n.jsx)(t.strong,{children:`no route guard`}),` — while the title
effect immediately above it has one, for exactly that reason. Whether stray parameters actually appear
on other pages' URLs needs a runtime check.`]})]}),`
`,(0,n.jsx)(t.h2,{id:`opening-a-cited-document`,children:`Opening a cited document`}),`
`,(0,n.jsx)(t.p,{children:`A citation in an answer opens the preview, and the chain crosses three components. It is worth following
once because two of its steps look load-bearing and are not.`}),`
`,(0,n.jsxs)(d,{children:[(0,n.jsx)(u,{children:`The answer's citation sets the selection store, which makes the preview panel appear.`}),(0,n.jsx)(u,{children:(0,n.jsxs)(t.p,{children:[`The assistant also writes `,(0,n.jsx)(t.code,{children:`previewHighlights`}),` — it is `,(0,n.jsx)(t.strong,{children:`the only writer`}),` — and the preview request
reads it back, so the passages the assistant cited are the ones highlighted.`]})}),(0,n.jsx)(u,{children:(0,n.jsxs)(t.p,{children:[`It then posts a `,(0,n.jsx)(t.code,{children:`select`}),` message `,(0,n.jsx)(t.strong,{children:`immediately`}),`, before the new preview has been fetched. On a cold
open that does nothing at all: the iframe's handler returns early when it finds no matching elements.
The frame you actually see is drawn later, by the preview's own ready handler, with the same id.`]})})]}),`
`,(0,n.jsx)(t.p,{children:`That third step is the trap: deleting it changes nothing visible on a first open, so debugging "the
highlight landed on the wrong passage" by reading the assistant's code leads nowhere.`}),`
`,(0,n.jsx)(t.h2,{id:`the-theme-contract`,children:`The theme contract`}),`
`,(0,n.jsxs)(t.p,{children:[`Mint maps 26 `,(0,n.jsx)(t.code,{children:`--ast-*`}),` tokens onto galactik. Two details in that sheet are deliberate and worth not
"cleaning up":`]}),`
`,(0,n.jsxs)(t.ul,{children:[`
`,(0,n.jsxs)(t.li,{children:[`it uses `,(0,n.jsx)(t.code,{children:`:root.dark`}),` rather than `,(0,n.jsx)(t.code,{children:`.dark`}),`, because the library ships its own dark block `,(0,n.jsx)(t.strong,{children:`duplicated
inside eighteen components with no view encapsulation`}),` — those are injected at runtime, after the
linked stylesheet, so only the higher specificity wins;`]}),`
`,(0,n.jsxs)(t.li,{children:[`it `,(0,n.jsx)(t.strong,{children:`restates every variable`}),` in the dark block rather than only the changed ones, for the same
reason.`]}),`
`]}),`
`,(0,n.jsxs)(t.p,{children:[`The user avatar is a four-hop chain across that boundary: Mint passes a `,(0,n.jsx)(t.strong,{children:`CSS class name`}),` as the icon
input, the library renders it as a class, Mint's stylesheet styles that class from a custom property, and
the component sets that property on `,(0,n.jsx)(t.code,{children:`<html>`}),`. It works only because the wrapper disables view
encapsulation — the rule has to be global to reach an element the `,(0,n.jsx)(t.em,{children:`library`}),` renders.`]}),`
`,(0,n.jsx)(t.h2,{id:`pitfalls`,children:`Pitfalls`}),`
`,(0,n.jsxs)(i,{children:[(0,n.jsxs)(r,{title:`There is no way to open the assistant's settings`,children:[(0,n.jsxs)(t.p,{children:[`The template declares a settings dialog. `,(0,n.jsx)(t.strong,{children:`Nothing renders it`}),` — no view child, no outlet, no
projection — and the library never renders it either. So per-user assistant settings cannot be changed
from this page at all.`]}),(0,n.jsx)(t.p,{children:`The method that would persist them is the only writer to that part of the user settings, and it is never
called. Its cancel handler, its open signal and the component import are dead with it.`})]}),(0,n.jsxs)(r,{title:`Deleting the conversation you are in leaves it on screen`,children:[(0,n.jsxs)(t.p,{children:[`The saved-chats component exposes both a load and a delete output; the page binds `,(0,n.jsx)(t.strong,{children:`only load`}),`.`]}),(0,n.jsx)(t.p,{children:`So after deleting the open chat it stays displayed, and the stored current-chat id keeps pointing at it.
The next reload then silently starts an empty chat.`})]}),(0,n.jsxs)(r,{title:`Two comments promise the assistant is recreated on a principal change`,children:[(0,n.jsx)(t.p,{children:`Both say so, and both are attached to the wrong element. One wraps the saved-chats list, the other wraps
the upload panel; the assistant itself is outside both.`}),(0,n.jsx)(t.p,{children:`And the key they depend on only ever changes when a user override is active — read non-reactively. So for
a normal user nothing is ever recreated, and under an override it is the saved-chats list and the upload
panel that remount, losing an in-progress upload queue.`})]}),(0,n.jsx)(r,{title:"`showProgress` does nothing",children:(0,n.jsxs)(t.p,{children:[`The input exists, an effect reflects it into a host attribute, and `,(0,n.jsx)(t.strong,{children:`nothing reads that attribute`}),` —
not in Mint's stylesheets, not in the library. Setting it changes nothing.`]})}),(0,n.jsx)(r,{title:`A comment says FontAwesome is no longer loaded`,children:(0,n.jsxs)(t.p,{children:[`It is loaded — the entry stylesheet imports the full FontAwesome Pro bundle into a `,(0,n.jsx)(t.code,{children:`vendor`}),` layer. The
comment matters here specifically because the upload panel's icons are all FontAwesome.`]})})]}),`
`,(0,n.jsx)(t.h2,{id:`whats-next`,children:`What's next`}),`
`,(0,n.jsxs)(s,{children:[(0,n.jsx)(o,{title:`Attachments and upload`,href:`/mint/assistant/attachments-and-upload`,children:(0,n.jsx)(t.p,{children:`Attaching an indexed document to a conversation, and the separate business of uploading a file.`})}),(0,n.jsx)(o,{title:`The agent page`,href:`/mint/assistant/agent-page`,children:(0,n.jsx)(t.p,{children:`The other chat product, and what it does not share with this one.`})}),(0,n.jsx)(o,{title:`The preview panel`,href:`/mint/documents/preview`,children:(0,n.jsx)(t.p,{children:`Where a cited document is actually rendered.`})})]})]})}function c(e={}){let{wrapper:t}=e.components||{};return t?(0,n.jsx)(t,{...e,children:(0,n.jsx)(s,{...e})}):s(e)}function l(e,t){throw Error(`Expected `+(t?`component`:`object`)+" `"+e+"` to be defined: you likely forgot to import, pass, or provide it.")}export{i as _markdown,c as default,r as frontmatter,a as structuredData,o as toc};