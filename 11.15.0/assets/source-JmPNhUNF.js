import{r as e}from"./rolldown-runtime-XKyaHtl9.js";import{t}from"./jsx-runtime-LKYXHABd.js";var n=e(t()),r={title:`Highlights`,description:`Declaring highlight categories for the preview, where their CSS is actually generated, why only half of each declaration is read, and why entities in the document are not clickable.`,icon:`Highlighter`},i=`

The server marks up the cached document: every company name, every person, every matched passage gets a
class. Mint's job is to decide **which of those classes get a colour**, and to offer the user a way to
step through them. It is a short contract with two surprises in it.

## Minimal example [#minimal-example]

A category is a name, a colour and a background colour, declared in code and provided at bootstrap.

\`\`\`ts title="src/config/highlight.config.ts"
export const PREVIEW_HIGHLIGHTS = [
  { name: "company", color: "white", bgColor: "#FF7675" },
  { name: "geo", color: "white", bgColor: "#74B9FF" },
  { name: "person", color: "white", bgColor: "#00ABB5" }
];
\`\`\`

Note the two names. The **constant** is \`PREVIEW_HIGHLIGHTS\`; \`HIGHLIGHTS\` is the library **token** it is
provided for, imported separately in \`app.config.ts\`. Searching \`src/config/\` for \`HIGHLIGHTS\` finds
nothing.

Mint declares seven — the library's own default has five, and Mint adds \`money\` and \`entity12\`. Neither
list declares \`matchingpassages\`, which is handled by the passage machinery rather than by a colour.

<Callout type="warn" title="The \`name\` is a raw CSS class selector">
  \`name\` is not an identifier Mint owns. It is emitted verbatim into the generated stylesheet as
  \`span.company\` and \`rect.company\` — no prefix, no escaping. It has to match the class the **server**
  puts on the element, or the declaration colours nothing.

  The type declares \`name\` as a union of known category names, and that union is **not enforced at
  runtime**. A typo is silent.
</Callout>

## How it works [#how-it-works]

The declaration never becomes CSS in this repository. It is posted into the iframe, and the script
inside builds a stylesheet from it.

<Mermaid
  svg="<svg xmlns=&#x22;http://www.w3.org/2000/svg&#x22; viewBox=&#x22;0 0 611.0319999999999 395.6&#x22; width=&#x22;611.0319999999999&#x22; height=&#x22;395.6&#x22; style=&#x22;--bg:var(--color-fd-card);--fg:var(--color-fd-foreground);--line:var(--color-fd-muted-foreground);--accent:var(--color-fd-primary);--muted:var(--color-fd-muted-foreground);--surface:var(--color-fd-secondary);--border:color-mix(in oklab, var(--color-fd-muted-foreground) 70%, var(--color-fd-border))&#x22;>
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
<polyline class=&#x22;edge&#x22; data-from=&#x22;A&#x22; data-to=&#x22;B&#x22; data-style=&#x22;solid&#x22; data-arrow-start=&#x22;false&#x22; data-arrow-end=&#x22;true&#x22; points=&#x22;177.54549999999998,44.900000000000006 177.5455,92.9&#x22; fill=&#x22;none&#x22; stroke=&#x22;var(--_line)&#x22; stroke-width=&#x22;1&#x22; marker-end=&#x22;url(#arrowhead)&#x22; />
<polyline class=&#x22;edge&#x22; data-from=&#x22;B&#x22; data-to=&#x22;C&#x22; data-style=&#x22;solid&#x22; data-arrow-start=&#x22;false&#x22; data-arrow-end=&#x22;true&#x22; points=&#x22;177.5455,129.8 177.54549999999998,177.8&#x22; fill=&#x22;none&#x22; stroke=&#x22;var(--_line)&#x22; stroke-width=&#x22;1&#x22; marker-end=&#x22;url(#arrowhead)&#x22; />
<polyline class=&#x22;edge&#x22; data-from=&#x22;C&#x22; data-to=&#x22;D&#x22; data-style=&#x22;solid&#x22; data-arrow-start=&#x22;false&#x22; data-arrow-end=&#x22;true&#x22; points=&#x22;177.54549999999998,214.70000000000002 177.54549999999995,262.70000000000005&#x22; fill=&#x22;none&#x22; stroke=&#x22;var(--_line)&#x22; stroke-width=&#x22;1&#x22; marker-end=&#x22;url(#arrowhead)&#x22; />
<polyline class=&#x22;edge&#x22; data-from=&#x22;D&#x22; data-to=&#x22;E&#x22; data-style=&#x22;solid&#x22; data-arrow-start=&#x22;false&#x22; data-arrow-end=&#x22;true&#x22; points=&#x22;177.54549999999995,299.6 177.54549999999998,347.6&#x22; fill=&#x22;none&#x22; stroke=&#x22;var(--_line)&#x22; stroke-width=&#x22;1&#x22; marker-end=&#x22;url(#arrowhead)&#x22; />
<polyline class=&#x22;edge&#x22; data-from=&#x22;F&#x22; data-to=&#x22;G&#x22; data-style=&#x22;solid&#x22; data-arrow-start=&#x22;false&#x22; data-arrow-end=&#x22;true&#x22; points=&#x22;472.38899999999995,129.8 472.38899999999995,177.8&#x22; fill=&#x22;none&#x22; stroke=&#x22;var(--_line)&#x22; stroke-width=&#x22;1&#x22; marker-end=&#x22;url(#arrowhead)&#x22; />
<g class=&#x22;node&#x22; data-id=&#x22;A&#x22; data-label=&#x22;the HIGHLIGHTS token&#x22; data-shape=&#x22;rectangle&#x22;>
  <rect x=&#x22;90.6215&#x22; y=&#x22;8&#x22; width=&#x22;173.84799999999996&#x22; height=&#x22;36.900000000000006&#x22; rx=&#x22;0&#x22; ry=&#x22;0&#x22; fill=&#x22;var(--_node-fill)&#x22; stroke=&#x22;var(--_node-stroke)&#x22; stroke-width=&#x22;0.75&#x22; />
  <text x=&#x22;177.54549999999998&#x22; y=&#x22;26.450000000000003&#x22; text-anchor=&#x22;middle&#x22; font-size=&#x22;13&#x22; font-weight=&#x22;500&#x22; fill=&#x22;var(--_text)&#x22; dy=&#x22;4.55&#x22;>the HIGHLIGHTS token</text>
</g>
<g class=&#x22;node&#x22; data-id=&#x22;B&#x22; data-label=&#x22;posted on init, and again on every toggle&#x22; data-shape=&#x22;rectangle&#x22;>
  <rect x=&#x22;41.34500000000001&#x22; y=&#x22;92.9&#x22; width=&#x22;272.40099999999995&#x22; height=&#x22;36.900000000000006&#x22; rx=&#x22;0&#x22; ry=&#x22;0&#x22; fill=&#x22;var(--_node-fill)&#x22; stroke=&#x22;var(--_node-stroke)&#x22; stroke-width=&#x22;0.75&#x22; />
  <text x=&#x22;177.5455&#x22; y=&#x22;111.35000000000001&#x22; text-anchor=&#x22;middle&#x22; font-size=&#x22;13&#x22; font-weight=&#x22;500&#x22; fill=&#x22;var(--_text)&#x22; dy=&#x22;4.55&#x22;>posted on init, and again on every toggle</text>
</g>
<g class=&#x22;node&#x22; data-id=&#x22;C&#x22; data-label=&#x22;preview.js builds a style element&#x22; data-shape=&#x22;rectangle&#x22;>
  <rect x=&#x22;63.94549999999999&#x22; y=&#x22;177.8&#x22; width=&#x22;227.19999999999996&#x22; height=&#x22;36.900000000000006&#x22; rx=&#x22;0&#x22; ry=&#x22;0&#x22; fill=&#x22;var(--_node-fill)&#x22; stroke=&#x22;var(--_node-stroke)&#x22; stroke-width=&#x22;0.75&#x22; />
  <text x=&#x22;177.54549999999998&#x22; y=&#x22;196.25&#x22; text-anchor=&#x22;middle&#x22; font-size=&#x22;13&#x22; font-weight=&#x22;500&#x22; fill=&#x22;var(--_text)&#x22; dy=&#x22;4.55&#x22;>preview.js builds a style element</text>
</g>
<g class=&#x22;node&#x22; data-id=&#x22;D&#x22; data-label=&#x22;inserted into the previewed document's own head&#x22; data-shape=&#x22;rectangle&#x22;>
  <rect x=&#x22;15.03949999999999&#x22; y=&#x22;262.70000000000005&#x22; width=&#x22;325.01199999999994&#x22; height=&#x22;36.900000000000006&#x22; rx=&#x22;0&#x22; ry=&#x22;0&#x22; fill=&#x22;var(--_node-fill)&#x22; stroke=&#x22;var(--_node-stroke)&#x22; stroke-width=&#x22;0.75&#x22; />
  <text x=&#x22;177.54549999999995&#x22; y=&#x22;281.15000000000003&#x22; text-anchor=&#x22;middle&#x22; font-size=&#x22;13&#x22; font-weight=&#x22;500&#x22; fill=&#x22;var(--_text)&#x22; dy=&#x22;4.55&#x22;>inserted into the previewed document&#39;s own head</text>
</g>
<g class=&#x22;node&#x22; data-id=&#x22;E&#x22; data-label=&#x22;span.company and rect.company get a background&#x22; data-shape=&#x22;rectangle&#x22;>
  <rect x=&#x22;8&#x22; y=&#x22;347.6&#x22; width=&#x22;339.09099999999995&#x22; height=&#x22;36.900000000000006&#x22; rx=&#x22;0&#x22; ry=&#x22;0&#x22; fill=&#x22;var(--_node-fill)&#x22; stroke=&#x22;var(--_node-stroke)&#x22; stroke-width=&#x22;0.75&#x22; />
  <text x=&#x22;177.54549999999998&#x22; y=&#x22;366.05&#x22; text-anchor=&#x22;middle&#x22; font-size=&#x22;13&#x22; font-weight=&#x22;500&#x22; fill=&#x22;var(--_text)&#x22; dy=&#x22;4.55&#x22;>span.company and rect.company get a background</text>
</g>
<g class=&#x22;node&#x22; data-id=&#x22;F&#x22; data-label=&#x22;the panels read the same token&#x22; data-shape=&#x22;rectangle&#x22;>
  <rect x=&#x22;362.1235&#x22; y=&#x22;92.9&#x22; width=&#x22;220.53099999999998&#x22; height=&#x22;36.900000000000006&#x22; rx=&#x22;0&#x22; ry=&#x22;0&#x22; fill=&#x22;var(--_node-fill)&#x22; stroke=&#x22;var(--_node-stroke)&#x22; stroke-width=&#x22;0.75&#x22; />
  <text x=&#x22;472.38899999999995&#x22; y=&#x22;111.35000000000001&#x22; text-anchor=&#x22;middle&#x22; font-size=&#x22;13&#x22; font-weight=&#x22;500&#x22; fill=&#x22;var(--_text)&#x22; dy=&#x22;4.55&#x22;>the panels read the same token</text>
</g>
<g class=&#x22;node&#x22; data-id=&#x22;G&#x22; data-label=&#x22;swatch colours beside each category&#x22; data-shape=&#x22;rectangle&#x22;>
  <rect x=&#x22;341.746&#x22; y=&#x22;177.8&#x22; width=&#x22;261.28599999999994&#x22; height=&#x22;36.900000000000006&#x22; rx=&#x22;0&#x22; ry=&#x22;0&#x22; fill=&#x22;var(--_node-fill)&#x22; stroke=&#x22;var(--_node-stroke)&#x22; stroke-width=&#x22;0.75&#x22; />
  <text x=&#x22;472.38899999999995&#x22; y=&#x22;196.25&#x22; text-anchor=&#x22;middle&#x22; font-size=&#x22;13&#x22; font-weight=&#x22;500&#x22; fill=&#x22;var(--_text)&#x22; dy=&#x22;4.55&#x22;>swatch colours beside each category</text>
</g>
</svg>"
  chart="flowchart TD
  A[&#x22;the HIGHLIGHTS token&#x22;] --> B[&#x22;posted on init, and again on every toggle&#x22;]
  B --> C[&#x22;preview.js builds a style element&#x22;]
  C --> D[&#x22;inserted into the previewed document's own head&#x22;]
  D --> E[&#x22;span.company and rect.company get a background&#x22;]
  F[&#x22;the panels read the same token&#x22;] --> G[&#x22;swatch colours beside each category&#x22;]"
/>

Three consequences of that shape, all of which have bitten someone:

* **The stylesheet is replaced wholesale** on every \`highlight\` message. That is what makes turning a
  category off work: the rule simply stops being emitted.
* **It is inserted into the *previewed* document's head** — and for a frameset conversion, that is the
  nested frame's document, not the top one.
* **the \`span\` rule carries \`visibility: visible\`**, and it is load-bearing rather than defensive. The
  PDF-to-HTML converter's OCR layer sets \`visibility: hidden\` on every word, so without it a highlight
  could be scrolled to and show nothing at all. (The companion \`rect\` rule, for SVG conversions, only
  sets a fill.)

## Where the colours actually live [#where-the-colours-actually-live]

Split across three places, which is the single most common source of "I changed the colour and nothing
happened".

<TypeTable
  type="{
  &#x22;Per-category colours&#x22;: {
    type: &#x22;runtime, from the token&#x22;,
    description:
      &#x22;Generated by preview.js into the previewed document. None of Mint's own stylesheets carries a per-category rule — but preview.css does, for two categories, and one of them wins over the token. See the pitfalls.&#x22;
  },
  &#x22;Selection and passage frames&#x22;: {
    type: &#x22;preview.css&#x22;,
    description:
      &#x22;Hardcoded: the current-match outline, the highlighted-match background, the passage box border, the connector line. Not tokens, not themeable — edit src/assets/preview.css.&#x22;
  },
  &#x22;Panel swatches&#x22;: {
    type: &#x22;the token, with a fallback&#x22;,
    description:
      &#x22;The list beside the document reads bgColor from the token, and falls back to a rotating palette of eight when the category is not declared. So a server-side category absent from the token still gets a stable colour in the panel while getting none in the document.&#x22;
  }
}"
/>

## Options [#options]

The three fields of one entry — and only two of them are read.

<TypeTable
  type="{
  name: {
    type: &#x22;string&#x22;,
    description:
      &#x22;The class the server emits, used verbatim as a CSS selector and as the prefix of the navigation ids. Typed as a union of known names, not checked at runtime.&#x22;
  },
  bgColor: {
    type: &#x22;string&#x22;,
    description:
      &#x22;The highlight's background. Mixed to 33% against transparent before use, so a saturated colour stays readable over text. Also what the panel swatch shows.&#x22;
  },
  color: {
    type: &#x22;string&#x22;,
    description:
      &#x22;Read by nobody. The generated CSS contains no color declaration at all, so the text keeps the document's own colour. The type carries no documentation either way — it is simply an unused third field, and every entry in Mint sets it.&#x22;
  }
}"
/>

## Navigating between highlights [#navigating-between-highlights]

Navigation comes from the **panels**, never from the document. Six components emit the \`select\` message
— the highlight, entity, extract and match-location panels, plus two more — and Mint mounts the
advanced-search panel that composes several of them in two places: the floating "search in document"
panel, and the expanded dialog. The preview's own ready handler sends it too.

Each sends an id of the form \`<category>_<index>\`, and **each forges it itself** from its own cursor. The
extract worker mints ids of the same shape for the extract list — a different consumer, so do not read one
as the source of the other.

Passages get different treatment from entities: the passage highlighter draws a frame, entities do not.
The sender decides which by the category name.

<Callout type="warn" title="Entities in the document are not clickable">
  There is exactly one click listener in the whole preview script, and it expands a converted video's
  screenshot. \`preview.css\` also neutralises links across the previewed document with
  \`a { pointer-events: none }\`.

  Entities are **hover-reported**: hovering one emits a \`highlight-hover\` message and does nothing else —
  no navigation, no selection, no DOM change. Selection comes from the panel, never from the document.
</Callout>

## Pitfalls [#pitfalls]

<Accordions>
  <Accordion title="A declared category colours nothing">
    Almost always the name. It must match the class the server emits, exactly, and a mismatch is invisible
    in both directions: no error, no warning, and the panel may still show a swatch for it because the
    panel falls back to its own palette.

    The quickest check is in the iframe's DOM: look for the class on a \`span\` or a \`rect\` in the previewed
    document. If the class is not there, the problem is server-side mapping, not this declaration.
  </Accordion>

  <Accordion title="I set \`color\` and the text did not change">
    \`color\` is never read. The generated rules set a background, a border radius, an SVG fill and
    \`visibility\` — never a text colour. If a highlight is unreadable, change \`bgColor\`: it is mixed to 33%
    opacity, so a very dark value is the usual cause.
  </Accordion>

  <Accordion title="Turning a category off in one document turns it off everywhere">
    That is the design, and it is worth knowing before it reads as a bug. The disabled set is a **user
    setting**, persisted per user and global — not per document, not per session. Only the *disabled* keys
    are stored, so a category added later starts on.

    The write is wrapped in a try/catch, so a failed persist degrades silently: the toggle works for the
    rest of the session and is forgotten on the next load.
  </Accordion>

  <Accordion title="Changing \`bgColor\` for \`matchlocations\` has no effect on some documents">
    The one exception to "per-category colours live only in the token". \`preview.css\` carries two
    per-category rules, scoped under \`.invisible\` — the OCR layer — and the \`matchlocations&#x60; one sets a
    background with &#x2A;*\`!important\`**:

    \`\`\`css title="src/assets/preview.css" partial
    .invisible .matchlocations {
      color: transparent;
      background-color: #ff0c !important;
    }
    \`\`\`

    No token value can outrank that. Under an OCR layer, matched locations are yellow whatever you declare —
    and the companion rule makes \`extractslocations\` transparent there, for the same reason (removing black
    squares).
  </Accordion>

  <Accordion title="A highlight is scrolled to and shows nothing">
    The OCR layer of the PDF converter sets \`visibility: hidden\` on every word. Every generated rule
    therefore carries \`visibility: visible\` to undo it. If a rule is ever hand-written or overridden
    without it, the highlight is positioned correctly and invisible.
  </Accordion>
</Accordions>

## What's next [#whats-next]

<Cards>
  <Card title="The iframe protocol" href="/mint/documents/iframe-protocol">
    The \`highlight\` and \`select\` messages in context, and everything else crossing that boundary.
  </Card>

  <Card title="The preview panel" href="/mint/documents/preview">
    How the document got there in the first place, and the layouts around it.
  </Card>

  <Card title="Internals and performance" href="/mint/documents/internals">
    Why \`scrollIntoView\` is unusable here, and how a passage frame is drawn instead.
  </Card>
</Cards>
`,a={contents:[{heading:void 0,content:`The server marks up the cached document: every company name, every person, every matched passage gets a
class. Mint's job is to decide **which of those classes get a colour**, and to offer the user a way to
step through them. It is a short contract with two surprises in it.`},{heading:`minimal-example`,content:`A category is a name, a colour and a background colour, declared in code and provided at bootstrap.`},{heading:`minimal-example`,content:"Note the two names. The **constant** is `PREVIEW_HIGHLIGHTS`; `HIGHLIGHTS` is the library **token** it is\nprovided for, imported separately in `app.config.ts`. Searching `src/config/` for `HIGHLIGHTS` finds\nnothing."},{heading:`minimal-example`,content:"Mint declares seven — the library's own default has five, and Mint adds `money` and `entity12`. Neither\nlist declares `matchingpassages`, which is handled by the passage machinery rather than by a colour."},{heading:`minimal-example`,content:"`name` is not an identifier Mint owns. It is emitted verbatim into the generated stylesheet as\n`span.company` and `rect.company` — no prefix, no escaping. It has to match the class the **server**\nputs on the element, or the declaration colours nothing."},{heading:`minimal-example`,content:"The type declares `name` as a union of known category names, and that union is **not enforced at\nruntime**. A typo is silent."},{heading:`how-it-works`,content:`The declaration never becomes CSS in this repository. It is posted into the iframe, and the script
inside builds a stylesheet from it.`},{heading:`how-it-works`,content:`Three consequences of that shape, all of which have bitten someone:`},{heading:`how-it-works`,content:"**The stylesheet is replaced wholesale** on every `highlight` message. That is what makes turning a\ncategory off work: the rule simply stops being emitted."},{heading:`how-it-works`,content:`**It is inserted into the *previewed* document's head** — and for a frameset conversion, that is the
nested frame's document, not the top one.`},{heading:`how-it-works`,content:"**the `span` rule carries `visibility: visible`**, and it is load-bearing rather than defensive. The\nPDF-to-HTML converter's OCR layer sets `visibility: hidden` on every word, so without it a highlight\ncould be scrolled to and show nothing at all. (The companion `rect` rule, for SVG conversions, only\nsets a fill.)"},{heading:`where-the-colours-actually-live`,content:`Split across three places, which is the single most common source of "I changed the colour and nothing
happened".`},{heading:`where-the-colours-actually-live`,content:`<TypeTable
  type="{
  &#x22;Per-category colours&#x22;: {
    type: &#x22;runtime, from the token&#x22;,
    description:
      &#x22;Generated by preview.js into the previewed document. None of Mint's own stylesheets carries a per-category rule — but preview.css does, for two categories, and one of them wins over the token. See the pitfalls.&#x22;
  },
  &#x22;Selection and passage frames&#x22;: {
    type: &#x22;preview.css&#x22;,
    description:
      &#x22;Hardcoded: the current-match outline, the highlighted-match background, the passage box border, the connector line. Not tokens, not themeable — edit src/assets/preview.css.&#x22;
  },
  &#x22;Panel swatches&#x22;: {
    type: &#x22;the token, with a fallback&#x22;,
    description:
      &#x22;The list beside the document reads bgColor from the token, and falls back to a rotating palette of eight when the category is not declared. So a server-side category absent from the token still gets a stable colour in the panel while getting none in the document.&#x22;
  }
}"
/>`},{heading:`options`,content:`The three fields of one entry — and only two of them are read.`},{heading:`options`,content:`<TypeTable
  type="{
  name: {
    type: &#x22;string&#x22;,
    description:
      &#x22;The class the server emits, used verbatim as a CSS selector and as the prefix of the navigation ids. Typed as a union of known names, not checked at runtime.&#x22;
  },
  bgColor: {
    type: &#x22;string&#x22;,
    description:
      &#x22;The highlight's background. Mixed to 33% against transparent before use, so a saturated colour stays readable over text. Also what the panel swatch shows.&#x22;
  },
  color: {
    type: &#x22;string&#x22;,
    description:
      &#x22;Read by nobody. The generated CSS contains no color declaration at all, so the text keeps the document's own colour. The type carries no documentation either way — it is simply an unused third field, and every entry in Mint sets it.&#x22;
  }
}"
/>`},{heading:`navigating-between-highlights`,content:`Navigation comes from the **panels**, never from the document. Six components emit the \`select\` message
— the highlight, entity, extract and match-location panels, plus two more — and Mint mounts the
advanced-search panel that composes several of them in two places: the floating "search in document"
panel, and the expanded dialog. The preview's own ready handler sends it too.`},{heading:`navigating-between-highlights`,content:`Each sends an id of the form \`<category>_<index>\`, and **each forges it itself** from its own cursor. The
extract worker mints ids of the same shape for the extract list — a different consumer, so do not read one
as the source of the other.`},{heading:`navigating-between-highlights`,content:`Passages get different treatment from entities: the passage highlighter draws a frame, entities do not.
The sender decides which by the category name.`},{heading:`navigating-between-highlights`,content:"There is exactly one click listener in the whole preview script, and it expands a converted video's\nscreenshot. `preview.css` also neutralises links across the previewed document with\n`a { pointer-events: none }`."},{heading:`navigating-between-highlights`,content:"Entities are **hover-reported**: hovering one emits a `highlight-hover` message and does nothing else —\nno navigation, no selection, no DOM change. Selection comes from the panel, never from the document."},{heading:`pitfalls`,content:`Almost always the name. It must match the class the server emits, exactly, and a mismatch is invisible
in both directions: no error, no warning, and the panel may still show a swatch for it because the
panel falls back to its own palette.`},{heading:`pitfalls`,content:"The quickest check is in the iframe's DOM: look for the class on a `span` or a `rect` in the previewed\ndocument. If the class is not there, the problem is server-side mapping, not this declaration."},{heading:`pitfalls`,content:"`color` is never read. The generated rules set a background, a border radius, an SVG fill and\n`visibility` — never a text colour. If a highlight is unreadable, change `bgColor`: it is mixed to 33%\nopacity, so a very dark value is the usual cause."},{heading:`pitfalls`,content:`That is the design, and it is worth knowing before it reads as a bug. The disabled set is a **user
setting**, persisted per user and global — not per document, not per session. Only the *disabled* keys
are stored, so a category added later starts on.`},{heading:`pitfalls`,content:`The write is wrapped in a try/catch, so a failed persist degrades silently: the toggle works for the
rest of the session and is forgotten on the next load.`},{heading:`pitfalls`,content:'The one exception to "per-category colours live only in the token". `preview.css` carries two\nper-category rules, scoped under `.invisible` — the OCR layer — and the `matchlocations&#x60; one sets a\nbackground with &#x2A;*`!important`**:'},{heading:`pitfalls`,content:`No token value can outrank that. Under an OCR layer, matched locations are yellow whatever you declare —
and the companion rule makes \`extractslocations\` transparent there, for the same reason (removing black
squares).`},{heading:`pitfalls`,content:"The OCR layer of the PDF converter sets `visibility: hidden` on every word. Every generated rule\ntherefore carries `visibility: visible` to undo it. If a rule is ever hand-written or overridden\nwithout it, the highlight is positioned correctly and invisible."},{heading:`whats-next`,content:"The `highlight` and `select` messages in context, and everything else crossing that boundary."},{heading:`whats-next`,content:`How the document got there in the first place, and the layouts around it.`},{heading:`whats-next`,content:"Why `scrollIntoView` is unusable here, and how a passage frame is drawn instead."}],headings:[{id:`minimal-example`,content:`Minimal example`},{id:`how-it-works`,content:`How it works`},{id:`where-the-colours-actually-live`,content:`Where the colours actually live`},{id:`options`,content:`Options`},{id:`navigating-between-highlights`,content:`Navigating between highlights`},{id:`pitfalls`,content:`Pitfalls`},{id:`whats-next`,content:`What's next`}]},o=[{depth:2,url:`#minimal-example`,title:(0,n.jsx)(n.Fragment,{children:`Minimal example`})},{depth:2,url:`#how-it-works`,title:(0,n.jsx)(n.Fragment,{children:`How it works`})},{depth:2,url:`#where-the-colours-actually-live`,title:(0,n.jsx)(n.Fragment,{children:`Where the colours actually live`})},{depth:2,url:`#options`,title:(0,n.jsx)(n.Fragment,{children:`Options`})},{depth:2,url:`#navigating-between-highlights`,title:(0,n.jsx)(n.Fragment,{children:`Navigating between highlights`})},{depth:2,url:`#pitfalls`,title:(0,n.jsx)(n.Fragment,{children:`Pitfalls`})},{depth:2,url:`#whats-next`,title:(0,n.jsx)(n.Fragment,{children:`What's next`})}];function s(e){let t={code:`code`,em:`em`,h2:`h2`,li:`li`,p:`p`,pre:`pre`,span:`span`,strong:`strong`,ul:`ul`,...e.components},{Accordion:r,Accordions:i,Callout:a,Card:o,Cards:s,Mermaid:c,TypeTable:u}=t;return r||l(`Accordion`,!0),i||l(`Accordions`,!0),a||l(`Callout`,!0),o||l(`Card`,!0),s||l(`Cards`,!0),c||l(`Mermaid`,!0),u||l(`TypeTable`,!0),(0,n.jsxs)(n.Fragment,{children:[(0,n.jsxs)(t.p,{children:[`The server marks up the cached document: every company name, every person, every matched passage gets a
class. Mint's job is to decide `,(0,n.jsx)(t.strong,{children:`which of those classes get a colour`}),`, and to offer the user a way to
step through them. It is a short contract with two surprises in it.`]}),`
`,(0,n.jsx)(t.h2,{id:`minimal-example`,children:`Minimal example`}),`
`,(0,n.jsx)(t.p,{children:`A category is a name, a colour and a background colour, declared in code and provided at bootstrap.`}),`
`,(0,n.jsx)(n.Fragment,{children:(0,n.jsx)(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-light":`#24292e`,"--shiki-dark":`#e1e4e8`,"--shiki-light-bg":`#fff`,"--shiki-dark-bg":`#24292e`},tabIndex:`0`,title:`src/config/highlight.config.ts`,icon:`<svg viewBox="0 0 24 24"><path d="M1.125 0C.502 0 0 .502 0 1.125v21.75C0 23.498.502 24 1.125 24h21.75c.623 0 1.125-.502 1.125-1.125V1.125C24 .502 23.498 0 22.875 0zm17.363 9.75c.612 0 1.154.037 1.627.111a6.38 6.38 0 0 1 1.306.34v2.458a3.95 3.95 0 0 0-.643-.361 5.093 5.093 0 0 0-.717-.26 5.453 5.453 0 0 0-1.426-.2c-.3 0-.573.028-.819.086a2.1 2.1 0 0 0-.623.242c-.17.104-.3.229-.393.374a.888.888 0 0 0-.14.49c0 .196.053.373.156.529.104.156.252.304.443.444s.423.276.696.41c.273.135.582.274.926.416.47.197.892.407 1.266.628.374.222.695.473.963.753.268.279.472.598.614.957.142.359.214.776.214 1.253 0 .657-.125 1.21-.373 1.656a3.033 3.033 0 0 1-1.012 1.085 4.38 4.38 0 0 1-1.487.596c-.566.12-1.163.18-1.79.18a9.916 9.916 0 0 1-1.84-.164 5.544 5.544 0 0 1-1.512-.493v-2.63a5.033 5.033 0 0 0 3.237 1.2c.333 0 .624-.03.872-.09.249-.06.456-.144.623-.25.166-.108.29-.234.373-.38a1.023 1.023 0 0 0-.074-1.089 2.12 2.12 0 0 0-.537-.5 5.597 5.597 0 0 0-.807-.444 27.72 27.72 0 0 0-1.007-.436c-.918-.383-1.602-.852-2.053-1.405-.45-.553-.676-1.222-.676-2.005 0-.614.123-1.141.369-1.582.246-.441.58-.804 1.004-1.089a4.494 4.494 0 0 1 1.47-.629 7.536 7.536 0 0 1 1.77-.201zm-15.113.188h9.563v2.166H9.506v9.646H6.789v-9.646H3.375z" fill="currentColor" /></svg>`,children:(0,n.jsxs)(t.code,{children:[(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`export`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:` const`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#005CC5`,"--shiki-dark":`#79B8FF`},children:` PREVIEW_HIGHLIGHTS`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:` =`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` [`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`  { name: `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`"company"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`, color: `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`"white"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`, bgColor: `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`"#FF7675"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` },`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`  { name: `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`"geo"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`, color: `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`"white"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`, bgColor: `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`"#74B9FF"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` },`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`  { name: `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`"person"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`, color: `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`"white"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`, bgColor: `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`"#00ABB5"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` }`})]}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`];`})})]})})}),`
`,(0,n.jsxs)(t.p,{children:[`Note the two names. The `,(0,n.jsx)(t.strong,{children:`constant`}),` is `,(0,n.jsx)(t.code,{children:`PREVIEW_HIGHLIGHTS`}),`; `,(0,n.jsx)(t.code,{children:`HIGHLIGHTS`}),` is the library `,(0,n.jsx)(t.strong,{children:`token`}),` it is
provided for, imported separately in `,(0,n.jsx)(t.code,{children:`app.config.ts`}),`. Searching `,(0,n.jsx)(t.code,{children:`src/config/`}),` for `,(0,n.jsx)(t.code,{children:`HIGHLIGHTS`}),` finds
nothing.`]}),`
`,(0,n.jsxs)(t.p,{children:[`Mint declares seven — the library's own default has five, and Mint adds `,(0,n.jsx)(t.code,{children:`money`}),` and `,(0,n.jsx)(t.code,{children:`entity12`}),`. Neither
list declares `,(0,n.jsx)(t.code,{children:`matchingpassages`}),`, which is handled by the passage machinery rather than by a colour.`]}),`
`,(0,n.jsxs)(a,{type:`warn`,title:"The `name` is a raw CSS class selector",children:[(0,n.jsxs)(t.p,{children:[(0,n.jsx)(t.code,{children:`name`}),` is not an identifier Mint owns. It is emitted verbatim into the generated stylesheet as
`,(0,n.jsx)(t.code,{children:`span.company`}),` and `,(0,n.jsx)(t.code,{children:`rect.company`}),` — no prefix, no escaping. It has to match the class the `,(0,n.jsx)(t.strong,{children:`server`}),`
puts on the element, or the declaration colours nothing.`]}),(0,n.jsxs)(t.p,{children:[`The type declares `,(0,n.jsx)(t.code,{children:`name`}),` as a union of known category names, and that union is `,(0,n.jsx)(t.strong,{children:`not enforced at
runtime`}),`. A typo is silent.`]})]}),`
`,(0,n.jsx)(t.h2,{id:`how-it-works`,children:`How it works`}),`
`,(0,n.jsx)(t.p,{children:`The declaration never becomes CSS in this repository. It is posted into the iframe, and the script
inside builds a stylesheet from it.`}),`
`,(0,n.jsx)(c,{svg:`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 611.0319999999999 395.6" width="611.0319999999999" height="395.6" style="--bg:var(--color-fd-card);--fg:var(--color-fd-foreground);--line:var(--color-fd-muted-foreground);--accent:var(--color-fd-primary);--muted:var(--color-fd-muted-foreground);--surface:var(--color-fd-secondary);--border:color-mix(in oklab, var(--color-fd-muted-foreground) 70%, var(--color-fd-border))">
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
<polyline class="edge" data-from="A" data-to="B" data-style="solid" data-arrow-start="false" data-arrow-end="true" points="177.54549999999998,44.900000000000006 177.5455,92.9" fill="none" stroke="var(--_line)" stroke-width="1" marker-end="url(#arrowhead)" />
<polyline class="edge" data-from="B" data-to="C" data-style="solid" data-arrow-start="false" data-arrow-end="true" points="177.5455,129.8 177.54549999999998,177.8" fill="none" stroke="var(--_line)" stroke-width="1" marker-end="url(#arrowhead)" />
<polyline class="edge" data-from="C" data-to="D" data-style="solid" data-arrow-start="false" data-arrow-end="true" points="177.54549999999998,214.70000000000002 177.54549999999995,262.70000000000005" fill="none" stroke="var(--_line)" stroke-width="1" marker-end="url(#arrowhead)" />
<polyline class="edge" data-from="D" data-to="E" data-style="solid" data-arrow-start="false" data-arrow-end="true" points="177.54549999999995,299.6 177.54549999999998,347.6" fill="none" stroke="var(--_line)" stroke-width="1" marker-end="url(#arrowhead)" />
<polyline class="edge" data-from="F" data-to="G" data-style="solid" data-arrow-start="false" data-arrow-end="true" points="472.38899999999995,129.8 472.38899999999995,177.8" fill="none" stroke="var(--_line)" stroke-width="1" marker-end="url(#arrowhead)" />
<g class="node" data-id="A" data-label="the HIGHLIGHTS token" data-shape="rectangle">
  <rect x="90.6215" y="8" width="173.84799999999996" height="36.900000000000006" rx="0" ry="0" fill="var(--_node-fill)" stroke="var(--_node-stroke)" stroke-width="0.75" />
  <text x="177.54549999999998" y="26.450000000000003" text-anchor="middle" font-size="13" font-weight="500" fill="var(--_text)" dy="4.55">the HIGHLIGHTS token</text>
</g>
<g class="node" data-id="B" data-label="posted on init, and again on every toggle" data-shape="rectangle">
  <rect x="41.34500000000001" y="92.9" width="272.40099999999995" height="36.900000000000006" rx="0" ry="0" fill="var(--_node-fill)" stroke="var(--_node-stroke)" stroke-width="0.75" />
  <text x="177.5455" y="111.35000000000001" text-anchor="middle" font-size="13" font-weight="500" fill="var(--_text)" dy="4.55">posted on init, and again on every toggle</text>
</g>
<g class="node" data-id="C" data-label="preview.js builds a style element" data-shape="rectangle">
  <rect x="63.94549999999999" y="177.8" width="227.19999999999996" height="36.900000000000006" rx="0" ry="0" fill="var(--_node-fill)" stroke="var(--_node-stroke)" stroke-width="0.75" />
  <text x="177.54549999999998" y="196.25" text-anchor="middle" font-size="13" font-weight="500" fill="var(--_text)" dy="4.55">preview.js builds a style element</text>
</g>
<g class="node" data-id="D" data-label="inserted into the previewed document's own head" data-shape="rectangle">
  <rect x="15.03949999999999" y="262.70000000000005" width="325.01199999999994" height="36.900000000000006" rx="0" ry="0" fill="var(--_node-fill)" stroke="var(--_node-stroke)" stroke-width="0.75" />
  <text x="177.54549999999995" y="281.15000000000003" text-anchor="middle" font-size="13" font-weight="500" fill="var(--_text)" dy="4.55">inserted into the previewed document&#39;s own head</text>
</g>
<g class="node" data-id="E" data-label="span.company and rect.company get a background" data-shape="rectangle">
  <rect x="8" y="347.6" width="339.09099999999995" height="36.900000000000006" rx="0" ry="0" fill="var(--_node-fill)" stroke="var(--_node-stroke)" stroke-width="0.75" />
  <text x="177.54549999999998" y="366.05" text-anchor="middle" font-size="13" font-weight="500" fill="var(--_text)" dy="4.55">span.company and rect.company get a background</text>
</g>
<g class="node" data-id="F" data-label="the panels read the same token" data-shape="rectangle">
  <rect x="362.1235" y="92.9" width="220.53099999999998" height="36.900000000000006" rx="0" ry="0" fill="var(--_node-fill)" stroke="var(--_node-stroke)" stroke-width="0.75" />
  <text x="472.38899999999995" y="111.35000000000001" text-anchor="middle" font-size="13" font-weight="500" fill="var(--_text)" dy="4.55">the panels read the same token</text>
</g>
<g class="node" data-id="G" data-label="swatch colours beside each category" data-shape="rectangle">
  <rect x="341.746" y="177.8" width="261.28599999999994" height="36.900000000000006" rx="0" ry="0" fill="var(--_node-fill)" stroke="var(--_node-stroke)" stroke-width="0.75" />
  <text x="472.38899999999995" y="196.25" text-anchor="middle" font-size="13" font-weight="500" fill="var(--_text)" dy="4.55">swatch colours beside each category</text>
</g>
</svg>`,chart:`flowchart TD
  A["the HIGHLIGHTS token"] --> B["posted on init, and again on every toggle"]
  B --> C["preview.js builds a style element"]
  C --> D["inserted into the previewed document's own head"]
  D --> E["span.company and rect.company get a background"]
  F["the panels read the same token"] --> G["swatch colours beside each category"]`}),`
`,(0,n.jsx)(t.p,{children:`Three consequences of that shape, all of which have bitten someone:`}),`
`,(0,n.jsxs)(t.ul,{children:[`
`,(0,n.jsxs)(t.li,{children:[(0,n.jsx)(t.strong,{children:`The stylesheet is replaced wholesale`}),` on every `,(0,n.jsx)(t.code,{children:`highlight`}),` message. That is what makes turning a
category off work: the rule simply stops being emitted.`]}),`
`,(0,n.jsxs)(t.li,{children:[(0,n.jsxs)(t.strong,{children:[`It is inserted into the `,(0,n.jsx)(t.em,{children:`previewed`}),` document's head`]}),` — and for a frameset conversion, that is the
nested frame's document, not the top one.`]}),`
`,(0,n.jsxs)(t.li,{children:[(0,n.jsxs)(t.strong,{children:[`the `,(0,n.jsx)(t.code,{children:`span`}),` rule carries `,(0,n.jsx)(t.code,{children:`visibility: visible`})]}),`, and it is load-bearing rather than defensive. The
PDF-to-HTML converter's OCR layer sets `,(0,n.jsx)(t.code,{children:`visibility: hidden`}),` on every word, so without it a highlight
could be scrolled to and show nothing at all. (The companion `,(0,n.jsx)(t.code,{children:`rect`}),` rule, for SVG conversions, only
sets a fill.)`]}),`
`]}),`
`,(0,n.jsx)(t.h2,{id:`where-the-colours-actually-live`,children:`Where the colours actually live`}),`
`,(0,n.jsx)(t.p,{children:`Split across three places, which is the single most common source of "I changed the colour and nothing
happened".`}),`
`,(0,n.jsx)(u,{type:{"Per-category colours":{type:`runtime, from the token`,description:`Generated by preview.js into the previewed document. None of Mint's own stylesheets carries a per-category rule — but preview.css does, for two categories, and one of them wins over the token. See the pitfalls.`},"Selection and passage frames":{type:`preview.css`,description:`Hardcoded: the current-match outline, the highlighted-match background, the passage box border, the connector line. Not tokens, not themeable — edit src/assets/preview.css.`},"Panel swatches":{type:`the token, with a fallback`,description:`The list beside the document reads bgColor from the token, and falls back to a rotating palette of eight when the category is not declared. So a server-side category absent from the token still gets a stable colour in the panel while getting none in the document.`}}}),`
`,(0,n.jsx)(t.h2,{id:`options`,children:`Options`}),`
`,(0,n.jsx)(t.p,{children:`The three fields of one entry — and only two of them are read.`}),`
`,(0,n.jsx)(u,{type:{name:{type:`string`,description:`The class the server emits, used verbatim as a CSS selector and as the prefix of the navigation ids. Typed as a union of known names, not checked at runtime.`},bgColor:{type:`string`,description:`The highlight's background. Mixed to 33% against transparent before use, so a saturated colour stays readable over text. Also what the panel swatch shows.`},color:{type:`string`,description:`Read by nobody. The generated CSS contains no color declaration at all, so the text keeps the document's own colour. The type carries no documentation either way — it is simply an unused third field, and every entry in Mint sets it.`}}}),`
`,(0,n.jsx)(t.h2,{id:`navigating-between-highlights`,children:`Navigating between highlights`}),`
`,(0,n.jsxs)(t.p,{children:[`Navigation comes from the `,(0,n.jsx)(t.strong,{children:`panels`}),`, never from the document. Six components emit the `,(0,n.jsx)(t.code,{children:`select`}),` message
— the highlight, entity, extract and match-location panels, plus two more — and Mint mounts the
advanced-search panel that composes several of them in two places: the floating "search in document"
panel, and the expanded dialog. The preview's own ready handler sends it too.`]}),`
`,(0,n.jsxs)(t.p,{children:[`Each sends an id of the form `,(0,n.jsx)(t.code,{children:`<category>_<index>`}),`, and `,(0,n.jsx)(t.strong,{children:`each forges it itself`}),` from its own cursor. The
extract worker mints ids of the same shape for the extract list — a different consumer, so do not read one
as the source of the other.`]}),`
`,(0,n.jsx)(t.p,{children:`Passages get different treatment from entities: the passage highlighter draws a frame, entities do not.
The sender decides which by the category name.`}),`
`,(0,n.jsxs)(a,{type:`warn`,title:`Entities in the document are not clickable`,children:[(0,n.jsxs)(t.p,{children:[`There is exactly one click listener in the whole preview script, and it expands a converted video's
screenshot. `,(0,n.jsx)(t.code,{children:`preview.css`}),` also neutralises links across the previewed document with
`,(0,n.jsx)(t.code,{children:`a { pointer-events: none }`}),`.`]}),(0,n.jsxs)(t.p,{children:[`Entities are `,(0,n.jsx)(t.strong,{children:`hover-reported`}),`: hovering one emits a `,(0,n.jsx)(t.code,{children:`highlight-hover`}),` message and does nothing else —
no navigation, no selection, no DOM change. Selection comes from the panel, never from the document.`]})]}),`
`,(0,n.jsx)(t.h2,{id:`pitfalls`,children:`Pitfalls`}),`
`,(0,n.jsxs)(i,{children:[(0,n.jsxs)(r,{title:`A declared category colours nothing`,children:[(0,n.jsx)(t.p,{children:`Almost always the name. It must match the class the server emits, exactly, and a mismatch is invisible
in both directions: no error, no warning, and the panel may still show a swatch for it because the
panel falls back to its own palette.`}),(0,n.jsxs)(t.p,{children:[`The quickest check is in the iframe's DOM: look for the class on a `,(0,n.jsx)(t.code,{children:`span`}),` or a `,(0,n.jsx)(t.code,{children:`rect`}),` in the previewed
document. If the class is not there, the problem is server-side mapping, not this declaration.`]})]}),(0,n.jsx)(r,{title:"I set `color` and the text did not change",children:(0,n.jsxs)(t.p,{children:[(0,n.jsx)(t.code,{children:`color`}),` is never read. The generated rules set a background, a border radius, an SVG fill and
`,(0,n.jsx)(t.code,{children:`visibility`}),` — never a text colour. If a highlight is unreadable, change `,(0,n.jsx)(t.code,{children:`bgColor`}),`: it is mixed to 33%
opacity, so a very dark value is the usual cause.`]})}),(0,n.jsxs)(r,{title:`Turning a category off in one document turns it off everywhere`,children:[(0,n.jsxs)(t.p,{children:[`That is the design, and it is worth knowing before it reads as a bug. The disabled set is a `,(0,n.jsx)(t.strong,{children:`user
setting`}),`, persisted per user and global — not per document, not per session. Only the `,(0,n.jsx)(t.em,{children:`disabled`}),` keys
are stored, so a category added later starts on.`]}),(0,n.jsx)(t.p,{children:`The write is wrapped in a try/catch, so a failed persist degrades silently: the toggle works for the
rest of the session and is forgotten on the next load.`})]}),(0,n.jsxs)(r,{title:"Changing `bgColor` for `matchlocations` has no effect on some documents",children:[(0,n.jsxs)(t.p,{children:[`The one exception to "per-category colours live only in the token". `,(0,n.jsx)(t.code,{children:`preview.css`}),` carries two
per-category rules, scoped under `,(0,n.jsx)(t.code,{children:`.invisible`}),` — the OCR layer — and the `,(0,n.jsx)(t.code,{children:`matchlocations`}),` one sets a
background with `,(0,n.jsx)(t.strong,{children:(0,n.jsx)(t.code,{children:`!important`})}),`:`]}),(0,n.jsx)(n.Fragment,{children:(0,n.jsx)(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-light":`#24292e`,"--shiki-dark":`#e1e4e8`,"--shiki-light-bg":`#fff`,"--shiki-dark-bg":`#24292e`},tabIndex:`0`,title:`src/assets/preview.css`,icon:`<svg viewBox="0 0 24 24"><path d="M 6,1 C 4.354992,1 3,2.354992 3,4 v 16 c 0,1.645008 1.354992,3 3,3 h 12 c 1.645008,0 3,-1.354992 3,-3 V 8 7 A 1.0001,1.0001 0 0 0 20.707031,6.2929687 l -5,-5 A 1.0001,1.0001 0 0 0 15,1 h -1 z m 0,2 h 7 v 3 c 0,1.645008 1.354992,3 3,3 h 3 v 11 c 0,0.564129 -0.435871,1 -1,1 H 6 C 5.4358712,21 5,20.564129 5,20 V 4 C 5,3.4358712 5.4358712,3 6,3 Z M 15,3.4140625 18.585937,7 H 16 C 15.435871,7 15,6.5641288 15,6 Z" fill="currentColor" /></svg>`,children:(0,n.jsxs)(t.code,{children:[(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:`.invisible`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:` .matchlocations`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` {`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#005CC5`,"--shiki-dark":`#79B8FF`},children:`  color`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`: `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#005CC5`,"--shiki-dark":`#79B8FF`},children:`transparent`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`;`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#005CC5`,"--shiki-dark":`#79B8FF`},children:`  background-color`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`: `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#005CC5`,"--shiki-dark":`#79B8FF`},children:`#ff0c`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:` !important`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`;`})]}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`}`})})]})})}),(0,n.jsxs)(t.p,{children:[`No token value can outrank that. Under an OCR layer, matched locations are yellow whatever you declare —
and the companion rule makes `,(0,n.jsx)(t.code,{children:`extractslocations`}),` transparent there, for the same reason (removing black
squares).`]})]}),(0,n.jsx)(r,{title:`A highlight is scrolled to and shows nothing`,children:(0,n.jsxs)(t.p,{children:[`The OCR layer of the PDF converter sets `,(0,n.jsx)(t.code,{children:`visibility: hidden`}),` on every word. Every generated rule
therefore carries `,(0,n.jsx)(t.code,{children:`visibility: visible`}),` to undo it. If a rule is ever hand-written or overridden
without it, the highlight is positioned correctly and invisible.`]})})]}),`
`,(0,n.jsx)(t.h2,{id:`whats-next`,children:`What's next`}),`
`,(0,n.jsxs)(s,{children:[(0,n.jsx)(o,{title:`The iframe protocol`,href:`/mint/documents/iframe-protocol`,children:(0,n.jsxs)(t.p,{children:[`The `,(0,n.jsx)(t.code,{children:`highlight`}),` and `,(0,n.jsx)(t.code,{children:`select`}),` messages in context, and everything else crossing that boundary.`]})}),(0,n.jsx)(o,{title:`The preview panel`,href:`/mint/documents/preview`,children:(0,n.jsx)(t.p,{children:`How the document got there in the first place, and the layouts around it.`})}),(0,n.jsx)(o,{title:`Internals and performance`,href:`/mint/documents/internals`,children:(0,n.jsxs)(t.p,{children:[`Why `,(0,n.jsx)(t.code,{children:`scrollIntoView`}),` is unusable here, and how a passage frame is drawn instead.`]})})]})]})}function c(e={}){let{wrapper:t}=e.components||{};return t?(0,n.jsx)(t,{...e,children:(0,n.jsx)(s,{...e})}):s(e)}function l(e,t){throw Error(`Expected `+(t?`component`:`object`)+" `"+e+"` to be defined: you likely forgot to import, pass, or provide it.")}export{i as _markdown,c as default,r as frontmatter,a as structuredData,o as toc};