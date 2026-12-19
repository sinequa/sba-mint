import{r as e}from"./rolldown-runtime-XKyaHtl9.js";import{t}from"./jsx-runtime-LKYXHABd.js";var n=e(t()),r={title:`injectTextSearch`,description:`A Ctrl+F-like search over a document you do not render through Angular, painted with the CSS Custom Highlight API so the text is never touched.`,icon:`Highlighter`},i=`

\`injectTextSearch\` finds every occurrence of a query in the text under a root, paints them with the
[CSS Custom Highlight API](https://developer.mozilla.org/docs/Web/API/CSS_Custom_Highlight_API) and moves between them.
The text is never touched: the matches are ranges the browser draws. [\`<find-bar>\`](/atomic-angular/preview/find-bar) is its ready-made
face.

## Minimal example [#minimal-example]

<CodeSample id="inject-text-search-basic" title="Search the text of an element">
  <Lang value="angular">
    \`\`\`ts title="my-document.component.ts"
    import { Component, computed, ElementRef, signal, viewChild } from "@angular/core";
    import { injectTextSearch } from "@sinequa/atomic-angular";

    @Component({
      selector: "my-document",
      template: \`
        <input [value]="query()" (input)="query.set($any($event.target).value)" />
        <span>{{ search.activeIndex() + 1 }} / {{ search.matches() }}</span>
        <button (click)="search.previous()">Previous</button>
        <button (click)="search.next()">Next</button>
        <article #text>Some text to search.</article>
      \`,
    })
    export class MyDocumentComponent {
      private readonly text = viewChild.required<ElementRef<HTMLElement>>("text");

      readonly query = signal("");
      readonly search = injectTextSearch({
        root: computed(() => this.text().nativeElement),
        query: this.query,
      });
    }
    \`\`\`
  </Lang>
</CodeSample>

It must be called from an injection context (a field initializer of a component).

## How it works [#how-it-works]

<Mermaid
  svg="<svg xmlns=&#x22;http://www.w3.org/2000/svg&#x22; viewBox=&#x22;0 0 604.3629999999998 621.281&#x22; width=&#x22;604.3629999999998&#x22; height=&#x22;621.281&#x22; style=&#x22;--bg:var(--color-fd-card);--fg:var(--color-fd-foreground);--line:var(--color-fd-muted-foreground);--accent:var(--color-fd-primary);--muted:var(--color-fd-muted-foreground);--surface:var(--color-fd-secondary);--border:color-mix(in oklab, var(--color-fd-muted-foreground) 70%, var(--color-fd-border))&#x22;>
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
<polyline class=&#x22;edge&#x22; data-from=&#x22;A&#x22; data-to=&#x22;B&#x22; data-style=&#x22;solid&#x22; data-arrow-start=&#x22;false&#x22; data-arrow-end=&#x22;true&#x22; points=&#x22;274.394,44.900000000000006 274.394,92.9&#x22; fill=&#x22;none&#x22; stroke=&#x22;var(--_line)&#x22; stroke-width=&#x22;1&#x22; marker-end=&#x22;url(#arrowhead)&#x22; />
<polyline class=&#x22;edge&#x22; data-from=&#x22;B&#x22; data-to=&#x22;C&#x22; data-style=&#x22;solid&#x22; data-arrow-start=&#x22;false&#x22; data-arrow-end=&#x22;true&#x22; points=&#x22;274.394,129.8 274.394,177.8&#x22; fill=&#x22;none&#x22; stroke=&#x22;var(--_line)&#x22; stroke-width=&#x22;1&#x22; marker-end=&#x22;url(#arrowhead)&#x22; />
<polyline class=&#x22;edge&#x22; data-from=&#x22;C&#x22; data-to=&#x22;D&#x22; data-style=&#x22;solid&#x22; data-arrow-start=&#x22;false&#x22; data-arrow-end=&#x22;true&#x22; points=&#x22;274.394,214.70000000000002 274.394,262.70000000000005&#x22; fill=&#x22;none&#x22; stroke=&#x22;var(--_line)&#x22; stroke-width=&#x22;1&#x22; marker-end=&#x22;url(#arrowhead)&#x22; />
<polyline class=&#x22;edge&#x22; data-from=&#x22;D&#x22; data-to=&#x22;E&#x22; data-style=&#x22;solid&#x22; data-arrow-start=&#x22;false&#x22; data-arrow-end=&#x22;true&#x22; data-label=&#x22;no&#x22; points=&#x22;252.16383333333332,373.85083333333336 252.16383333333332,408.081 121.60000000000002,408.081 121.60000000000002,488.38100000000003&#x22; fill=&#x22;none&#x22; stroke=&#x22;var(--_line)&#x22; stroke-width=&#x22;1&#x22; marker-end=&#x22;url(#arrowhead)&#x22; />
<polyline class=&#x22;edge&#x22; data-from=&#x22;D&#x22; data-to=&#x22;F&#x22; data-style=&#x22;solid&#x22; data-arrow-start=&#x22;false&#x22; data-arrow-end=&#x22;true&#x22; data-label=&#x22;yes&#x22; points=&#x22;296.62416666666667,373.85083333333336 296.62416666666667,408.081 427.188,408.081 427.18799999999993,488.38100000000003&#x22; fill=&#x22;none&#x22; stroke=&#x22;var(--_line)&#x22; stroke-width=&#x22;1&#x22; marker-end=&#x22;url(#arrowhead)&#x22; />
<polyline class=&#x22;edge&#x22; data-from=&#x22;F&#x22; data-to=&#x22;G&#x22; data-style=&#x22;solid&#x22; data-arrow-start=&#x22;false&#x22; data-arrow-end=&#x22;true&#x22; points=&#x22;427.18799999999993,525.281 427.188,573.281&#x22; fill=&#x22;none&#x22; stroke=&#x22;var(--_line)&#x22; stroke-width=&#x22;1&#x22; marker-end=&#x22;url(#arrowhead)&#x22; />
<g class=&#x22;edge-label&#x22; data-from=&#x22;D&#x22; data-to=&#x22;E&#x22; data-label=&#x22;no&#x22;>
  <rect x=&#x22;106.60000000000002&#x22; y=&#x22;415.081&#x22; width=&#x22;29.53&#x22; height=&#x22;30.3&#x22; rx=&#x22;2&#x22; ry=&#x22;2&#x22; fill=&#x22;var(--bg)&#x22; stroke=&#x22;var(--_inner-stroke)&#x22; stroke-width=&#x22;1&#x22; />
  <text x=&#x22;121.36500000000002&#x22; y=&#x22;430.231&#x22; text-anchor=&#x22;middle&#x22; font-size=&#x22;11&#x22; font-weight=&#x22;400&#x22; fill=&#x22;var(--_text-sec)&#x22; dy=&#x22;3.8499999999999996&#x22;>no</text>
</g>
<g class=&#x22;edge-label&#x22; data-from=&#x22;D&#x22; data-to=&#x22;F&#x22; data-label=&#x22;yes&#x22;>
  <rect x=&#x22;409.188&#x22; y=&#x22;415.081&#x22; width=&#x22;35.47&#x22; height=&#x22;30.3&#x22; rx=&#x22;2&#x22; ry=&#x22;2&#x22; fill=&#x22;var(--bg)&#x22; stroke=&#x22;var(--_inner-stroke)&#x22; stroke-width=&#x22;1&#x22; />
  <text x=&#x22;426.923&#x22; y=&#x22;430.231&#x22; text-anchor=&#x22;middle&#x22; font-size=&#x22;11&#x22; font-weight=&#x22;400&#x22; fill=&#x22;var(--_text-sec)&#x22; dy=&#x22;3.8499999999999996&#x22;>yes</text>
</g>
<g class=&#x22;node&#x22; data-id=&#x22;A&#x22; data-label=&#x22;query, case, diacritics or root change&#x22; data-shape=&#x22;rectangle&#x22;>
  <rect x=&#x22;144.12149999999997&#x22; y=&#x22;8&#x22; width=&#x22;260.545&#x22; height=&#x22;36.900000000000006&#x22; rx=&#x22;0&#x22; ry=&#x22;0&#x22; fill=&#x22;var(--_node-fill)&#x22; stroke=&#x22;var(--_node-stroke)&#x22; stroke-width=&#x22;0.75&#x22; />
  <text x=&#x22;274.394&#x22; y=&#x22;26.450000000000003&#x22; text-anchor=&#x22;middle&#x22; font-size=&#x22;13&#x22; font-weight=&#x22;500&#x22; fill=&#x22;var(--_text)&#x22; dy=&#x22;4.55&#x22;>query, case, diacritics or root change</text>
</g>
<g class=&#x22;node&#x22; data-id=&#x22;B&#x22; data-label=&#x22;pending = true, wait for the debounce&#x22; data-shape=&#x22;rectangle&#x22;>
  <rect x=&#x22;148.19699999999997&#x22; y=&#x22;92.9&#x22; width=&#x22;252.394&#x22; height=&#x22;36.900000000000006&#x22; rx=&#x22;0&#x22; ry=&#x22;0&#x22; fill=&#x22;var(--_node-fill)&#x22; stroke=&#x22;var(--_node-stroke)&#x22; stroke-width=&#x22;0.75&#x22; />
  <text x=&#x22;274.394&#x22; y=&#x22;111.35000000000001&#x22; text-anchor=&#x22;middle&#x22; font-size=&#x22;13&#x22; font-weight=&#x22;500&#x22; fill=&#x22;var(--_text)&#x22; dy=&#x22;4.55&#x22;>pending = true, wait for the debounce</text>
</g>
<g class=&#x22;node&#x22; data-id=&#x22;C&#x22; data-label=&#x22;matcher finds the ranges, up to maxMatches&#x22; data-shape=&#x22;rectangle&#x22;>
  <rect x=&#x22;127.07849999999999&#x22; y=&#x22;177.8&#x22; width=&#x22;294.631&#x22; height=&#x22;36.900000000000006&#x22; rx=&#x22;0&#x22; ry=&#x22;0&#x22; fill=&#x22;var(--_node-fill)&#x22; stroke=&#x22;var(--_node-stroke)&#x22; stroke-width=&#x22;0.75&#x22; />
  <text x=&#x22;274.394&#x22; y=&#x22;196.25&#x22; text-anchor=&#x22;middle&#x22; font-size=&#x22;13&#x22; font-weight=&#x22;500&#x22; fill=&#x22;var(--_text)&#x22; dy=&#x22;4.55&#x22;>matcher finds the ranges, up to maxMatches</text>
</g>
<g class=&#x22;node&#x22; data-id=&#x22;D&#x22; data-label=&#x22;Any match?&#x22; data-shape=&#x22;diamond&#x22;>
  <polygon points=&#x22;274.394,262.70000000000005 341.0845,329.39050000000003 274.394,396.081 207.70350000000002,329.39050000000003&#x22; fill=&#x22;var(--_node-fill)&#x22; stroke=&#x22;var(--_node-stroke)&#x22; stroke-width=&#x22;0.75&#x22; />
  <text x=&#x22;274.394&#x22; y=&#x22;329.39050000000003&#x22; text-anchor=&#x22;middle&#x22; font-size=&#x22;13&#x22; font-weight=&#x22;500&#x22; fill=&#x22;var(--_text)&#x22; dy=&#x22;4.55&#x22;>Any match?</text>
</g>
<g class=&#x22;node&#x22; data-id=&#x22;E&#x22; data-label=&#x22;activeIndex = -1, searched = true&#x22; data-shape=&#x22;rectangle&#x22;>
  <rect x=&#x22;8&#x22; y=&#x22;488.38100000000003&#x22; width=&#x22;227.20000000000002&#x22; height=&#x22;36.900000000000006&#x22; rx=&#x22;0&#x22; ry=&#x22;0&#x22; fill=&#x22;var(--_node-fill)&#x22; stroke=&#x22;var(--_node-stroke)&#x22; stroke-width=&#x22;0.75&#x22; />
  <text x=&#x22;121.60000000000001&#x22; y=&#x22;506.831&#x22; text-anchor=&#x22;middle&#x22; font-size=&#x22;13&#x22; font-weight=&#x22;500&#x22; fill=&#x22;var(--_text)&#x22; dy=&#x22;4.55&#x22;>activeIndex = -1, searched = true</text>
</g>
<g class=&#x22;node&#x22; data-id=&#x22;F&#x22; data-label=&#x22;keep the match in focus, or the first one at or after it&#x22; data-shape=&#x22;rectangle&#x22;>
  <rect x=&#x22;263.20000000000005&#x22; y=&#x22;488.38100000000003&#x22; width=&#x22;327.97599999999983&#x22; height=&#x22;36.900000000000006&#x22; rx=&#x22;0&#x22; ry=&#x22;0&#x22; fill=&#x22;var(--_node-fill)&#x22; stroke=&#x22;var(--_node-stroke)&#x22; stroke-width=&#x22;0.75&#x22; />
  <text x=&#x22;427.188&#x22; y=&#x22;506.831&#x22; text-anchor=&#x22;middle&#x22; font-size=&#x22;13&#x22; font-weight=&#x22;500&#x22; fill=&#x22;var(--_text)&#x22; dy=&#x22;4.55&#x22;>keep the match in focus, or the first one at or after it</text>
</g>
<g class=&#x22;node&#x22; data-id=&#x22;G&#x22; data-label=&#x22;beforeReveal, scroll to the range, paint, afterReveal&#x22; data-shape=&#x22;rectangle&#x22;>
  <rect x=&#x22;258.01300000000003&#x22; y=&#x22;573.281&#x22; width=&#x22;338.3499999999999&#x22; height=&#x22;36.900000000000006&#x22; rx=&#x22;0&#x22; ry=&#x22;0&#x22; fill=&#x22;var(--_node-fill)&#x22; stroke=&#x22;var(--_node-stroke)&#x22; stroke-width=&#x22;0.75&#x22; />
  <text x=&#x22;427.188&#x22; y=&#x22;591.731&#x22; text-anchor=&#x22;middle&#x22; font-size=&#x22;13&#x22; font-weight=&#x22;500&#x22; fill=&#x22;var(--_text)&#x22; dy=&#x22;4.55&#x22;>beforeReveal, scroll to the range, paint, afterReveal</text>
</g>
</svg>"
  chart="flowchart TD
  A[query, case, diacritics or root change] --> B[pending = true, wait for the debounce]
  B --> C[matcher finds the ranges, up to maxMatches]
  C --> D{Any match?}
  D -->|no| E[activeIndex = -1, searched = true]
  D -->|yes| F[keep the match in focus, or the first one at or after it]
  F --> G[beforeReveal, scroll to the range, paint, afterReveal]"
/>

* An emptied query clears at once; typing waits for \`debounce\` ms.
* A new \`root\` is searched again, and whatever was painted on the old one is taken back.
* While the query is refined letter after letter, the first match at or after the one in focus stays in focus, so the
  reader is not thrown back to the top.
* Without the Highlight API (older browsers), the matches are still counted and scrolled to (\`highlighting\` is \`false\`).
* The default style is added to the document that holds the text (an iframe's own). The match in focus is underlined as
  well as coloured. Give \`highlightName\` and \`defaultStyle: false\` to style \`::highlight(<name>)\` and
  \`::highlight(<name>-active)\` yourself.

## Recipes [#recipes]

### A converted document [#a-converted-document]

Converted documents often hold one element per word and \`content-visibility: auto\` on their lines.

<CodeSample id="inject-text-search-converted" title="Cross-node matching, content-visibility lift and a frame around the match">
  <Lang value="angular">
    \`\`\`ts title="my-converted-document.component.ts"
    import { signal } from "@angular/core";
    import { createContentVisibilityLift, createCrossNodeMatcher, createMatchOverlay, injectTextSearch } from "@sinequa/atomic-angular";

    export class MyConvertedDocument {
      // The body of the frame that shows the document, once it has loaded (see the frame recipe of find-bar)
      private readonly body = signal<Node | null>(null);
      private readonly skips = createContentVisibilityLift();
      private readonly overlay = createMatchOverlay({ layerId: "my-find-layer" });

      readonly query = signal("");
      readonly search = injectTextSearch({
        root: this.body,
        query: this.query,
        matcher: createCrossNodeMatcher(),
        beforeReveal: (range, root) => this.skips.lift(range, root),
        afterReveal: (range, root) => this.overlay.render(range, root),
        onCleared: () => {
          this.skips.restore();
          this.overlay.clear();
        },
      });
    }
    \`\`\`
  </Lang>
</CodeSample>

\`createCrossNodeMatcher()\` indexes the text of a root on the first search and keeps it: create a new matcher when the
document changes. \`createMatchOverlay\` appends a layer to the \`body\` of the document that holds the text, positioned
\`absolute\`: the \`body\` must be a positioned element, and the document must be the one that scrolls (a frame). The text of a scrolling \`div\` in the host page would scroll under a frame that stays put.

## Options [#options]

<TypeTable
  type="{
  root: { type: &#x22;Signal<Node | null>&#x22;, description: &#x22;The node whose text is searched. null when there is nothing to search.&#x22; },
  query: { type: &#x22;Signal<string>&#x22;, description: &#x22;What is looked for.&#x22; },
  caseSensitive: { type: &#x22;Signal<boolean>&#x22;, default: &#x22;false&#x22;, description: &#x22;Whether the case counts.&#x22; },
  diacriticSensitive: { type: &#x22;Signal<boolean>&#x22;, default: &#x22;false&#x22;, description: &#x22;Whether diacritics count (\\&#x22;ecole\\&#x22; finds \\&#x22;école\\&#x22; otherwise).&#x22; },
  debounce: { type: &#x22;number&#x22;, default: &#x22;200&#x22;, description: &#x22;How long the query must stay unchanged before the text is searched, in ms.&#x22; },
  maxMatches: { type: &#x22;number&#x22;, default: &#x22;5000&#x22;, description: &#x22;Past this many matches the search stops and capped is true.&#x22; },
  matcher: { type: &#x22;TextMatcher&#x22;, default: &#x22;matchTextRanges&#x22;, description: &#x22;How the text is searched. The default never matches across a block.&#x22; },
  highlightName: { type: &#x22;string&#x22;, default: '&#x22;text-search&#x22;', description: &#x22;Paints ::highlight(name) and ::highlight(name-active).&#x22; },
  defaultStyle: { type: &#x22;boolean&#x22;, default: &#x22;true&#x22;, description: &#x22;Adds a default style for the highlights to the document that holds the text.&#x22; },
  beforeReveal: { type: &#x22;(range: Range, root: Node, index: number) => void&#x22;, description: &#x22;Called with the match about to be scrolled to.&#x22; },
  afterReveal: { type: &#x22;(range: Range, root: Node, index: number) => void&#x22;, description: &#x22;Called with the match just scrolled to and painted.&#x22; },
  onCleared: { type: &#x22;() => void&#x22;, description: &#x22;Called when the matches are dropped.&#x22; },
}"
/>

It returns a \`TextSearch\`:

<TypeTable
  type="{
  matches: { type: &#x22;Signal<number>&#x22;, description: &#x22;How many occurrences there are.&#x22; },
  activeIndex: { type: &#x22;Signal<number>&#x22;, description: &#x22;The occurrence in focus (0-based), or -1.&#x22; },
  capped: { type: &#x22;Signal<boolean>&#x22;, description: &#x22;The search stopped at maxMatches: matches is a lower bound.&#x22; },
  pending: { type: &#x22;Signal<boolean>&#x22;, description: &#x22;A change of the query waits for the debounce.&#x22; },
  searched: { type: &#x22;Signal<boolean>&#x22;, description: &#x22;A non-empty query has been searched.&#x22; },
  highlighting: { type: &#x22;Signal<boolean>&#x22;, description: &#x22;The browser can paint the matches.&#x22; },
  &#x22;next()&#x22;: { type: &#x22;() => void&#x22;, description: &#x22;Moves to the next occurrence, wrapping round.&#x22; },
  &#x22;previous()&#x22;: { type: &#x22;() => void&#x22;, description: &#x22;Moves to the previous occurrence, wrapping round.&#x22; },
  &#x22;refresh()&#x22;: { type: &#x22;() => void&#x22;, description: &#x22;Searches again at once, without waiting for the debounce.&#x22; },
}"
/>

## Pitfalls [#pitfalls]

<Accordions>
  <Accordion title="Nothing is painted, but the counter moves">
    The browser has no CSS Custom Highlight API, or the root belongs to a window that has none: \`highlighting\` is \`false\`.
    The matches are still counted and scrolled to.
  </Accordion>

  <Accordion title="A phrase over several elements is not found">
    The default matcher never matches across a block (\`p\`, \`li\`, \`td\`…). For a document with one element per word, use
    \`createCrossNodeMatcher()\`.
  </Accordion>

  <Accordion title="The match is found but the page does not scroll to it">
    A container with \`content-visibility: auto\` that is off screen has no layout. Lift it around the match with
    \`createContentVisibilityLift()\` in \`beforeReveal\`.
  </Accordion>
</Accordions>

## What's next [#whats-next]

<Cards>
  <Card title="Find Bar" href="/atomic-angular/preview/find-bar">
    The bar that drives a TextSearch.
  </Card>
</Cards>
`,a={contents:[{heading:void 0,content:"`injectTextSearch` finds every occurrence of a query in the text under a root, paints them with the\nCSS Custom Highlight API and moves between them.\nThe text is never touched: the matches are ranges the browser draws. `<find-bar>` is its ready-made\nface."},{heading:`minimal-example`,content:`It must be called from an injection context (a field initializer of a component).`},{heading:`how-it-works`,content:"An emptied query clears at once; typing waits for `debounce` ms."},{heading:`how-it-works`,content:"A new `root` is searched again, and whatever was painted on the old one is taken back."},{heading:`how-it-works`,content:`While the query is refined letter after letter, the first match at or after the one in focus stays in focus, so the
reader is not thrown back to the top.`},{heading:`how-it-works`,content:"Without the Highlight API (older browsers), the matches are still counted and scrolled to (`highlighting` is `false`)."},{heading:`how-it-works`,content:"The default style is added to the document that holds the text (an iframe's own). The match in focus is underlined as\nwell as coloured. Give `highlightName` and `defaultStyle: false` to style `::highlight(<name>)` and\n`::highlight(<name>-active)` yourself."},{heading:`a-converted-document`,content:"Converted documents often hold one element per word and `content-visibility: auto` on their lines."},{heading:`a-converted-document`,content:"`createCrossNodeMatcher()` indexes the text of a root on the first search and keeps it: create a new matcher when the\ndocument changes. `createMatchOverlay` appends a layer to the `body` of the document that holds the text, positioned\n`absolute`: the `body` must be a positioned element, and the document must be the one that scrolls (a frame). The text of a scrolling `div` in the host page would scroll under a frame that stays put."},{heading:`options`,content:`<TypeTable
  type="{
  root: { type: &#x22;Signal<Node | null>&#x22;, description: &#x22;The node whose text is searched. null when there is nothing to search.&#x22; },
  query: { type: &#x22;Signal<string>&#x22;, description: &#x22;What is looked for.&#x22; },
  caseSensitive: { type: &#x22;Signal<boolean>&#x22;, default: &#x22;false&#x22;, description: &#x22;Whether the case counts.&#x22; },
  diacriticSensitive: { type: &#x22;Signal<boolean>&#x22;, default: &#x22;false&#x22;, description: &#x22;Whether diacritics count (\\&#x22;ecole\\&#x22; finds \\&#x22;école\\&#x22; otherwise).&#x22; },
  debounce: { type: &#x22;number&#x22;, default: &#x22;200&#x22;, description: &#x22;How long the query must stay unchanged before the text is searched, in ms.&#x22; },
  maxMatches: { type: &#x22;number&#x22;, default: &#x22;5000&#x22;, description: &#x22;Past this many matches the search stops and capped is true.&#x22; },
  matcher: { type: &#x22;TextMatcher&#x22;, default: &#x22;matchTextRanges&#x22;, description: &#x22;How the text is searched. The default never matches across a block.&#x22; },
  highlightName: { type: &#x22;string&#x22;, default: '&#x22;text-search&#x22;', description: &#x22;Paints ::highlight(name) and ::highlight(name-active).&#x22; },
  defaultStyle: { type: &#x22;boolean&#x22;, default: &#x22;true&#x22;, description: &#x22;Adds a default style for the highlights to the document that holds the text.&#x22; },
  beforeReveal: { type: &#x22;(range: Range, root: Node, index: number) => void&#x22;, description: &#x22;Called with the match about to be scrolled to.&#x22; },
  afterReveal: { type: &#x22;(range: Range, root: Node, index: number) => void&#x22;, description: &#x22;Called with the match just scrolled to and painted.&#x22; },
  onCleared: { type: &#x22;() => void&#x22;, description: &#x22;Called when the matches are dropped.&#x22; },
}"
/>`},{heading:`options`,content:"It returns a `TextSearch`:"},{heading:`options`,content:`<TypeTable
  type="{
  matches: { type: &#x22;Signal<number>&#x22;, description: &#x22;How many occurrences there are.&#x22; },
  activeIndex: { type: &#x22;Signal<number>&#x22;, description: &#x22;The occurrence in focus (0-based), or -1.&#x22; },
  capped: { type: &#x22;Signal<boolean>&#x22;, description: &#x22;The search stopped at maxMatches: matches is a lower bound.&#x22; },
  pending: { type: &#x22;Signal<boolean>&#x22;, description: &#x22;A change of the query waits for the debounce.&#x22; },
  searched: { type: &#x22;Signal<boolean>&#x22;, description: &#x22;A non-empty query has been searched.&#x22; },
  highlighting: { type: &#x22;Signal<boolean>&#x22;, description: &#x22;The browser can paint the matches.&#x22; },
  &#x22;next()&#x22;: { type: &#x22;() => void&#x22;, description: &#x22;Moves to the next occurrence, wrapping round.&#x22; },
  &#x22;previous()&#x22;: { type: &#x22;() => void&#x22;, description: &#x22;Moves to the previous occurrence, wrapping round.&#x22; },
  &#x22;refresh()&#x22;: { type: &#x22;() => void&#x22;, description: &#x22;Searches again at once, without waiting for the debounce.&#x22; },
}"
/>`},{heading:`pitfalls`,content:"The browser has no CSS Custom Highlight API, or the root belongs to a window that has none: `highlighting` is `false`.\nThe matches are still counted and scrolled to."},{heading:`pitfalls`,content:"The default matcher never matches across a block (`p`, `li`, `td`…). For a document with one element per word, use\n`createCrossNodeMatcher()`."},{heading:`pitfalls`,content:"A container with `content-visibility: auto` that is off screen has no layout. Lift it around the match with\n`createContentVisibilityLift()` in `beforeReveal`."},{heading:`whats-next`,content:`The bar that drives a TextSearch.`}],headings:[{id:`minimal-example`,content:`Minimal example`},{id:`how-it-works`,content:`How it works`},{id:`recipes`,content:`Recipes`},{id:`a-converted-document`,content:`A converted document`},{id:`options`,content:`Options`},{id:`pitfalls`,content:`Pitfalls`},{id:`whats-next`,content:`What's next`}]},o=[{depth:2,url:`#minimal-example`,title:(0,n.jsx)(n.Fragment,{children:`Minimal example`})},{depth:2,url:`#how-it-works`,title:(0,n.jsx)(n.Fragment,{children:`How it works`})},{depth:2,url:`#recipes`,title:(0,n.jsx)(n.Fragment,{children:`Recipes`})},{depth:3,url:`#a-converted-document`,title:(0,n.jsx)(n.Fragment,{children:`A converted document`})},{depth:2,url:`#options`,title:(0,n.jsx)(n.Fragment,{children:`Options`})},{depth:2,url:`#pitfalls`,title:(0,n.jsx)(n.Fragment,{children:`Pitfalls`})},{depth:2,url:`#whats-next`,title:(0,n.jsx)(n.Fragment,{children:`What's next`})}];function s(e){let t={a:`a`,code:`code`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,pre:`pre`,span:`span`,ul:`ul`,...e.components},{Accordion:r,Accordions:i,Card:a,Cards:o,CodeSample:s,Lang:c,Mermaid:u,TypeTable:d}=t;return r||l(`Accordion`,!0),i||l(`Accordions`,!0),a||l(`Card`,!0),o||l(`Cards`,!0),s||l(`CodeSample`,!0),c||l(`Lang`,!0),u||l(`Mermaid`,!0),d||l(`TypeTable`,!0),(0,n.jsxs)(n.Fragment,{children:[(0,n.jsxs)(t.p,{children:[(0,n.jsx)(t.code,{children:`injectTextSearch`}),` finds every occurrence of a query in the text under a root, paints them with the
`,(0,n.jsx)(t.a,{href:`https://developer.mozilla.org/docs/Web/API/CSS_Custom_Highlight_API`,children:`CSS Custom Highlight API`}),` and moves between them.
The text is never touched: the matches are ranges the browser draws. `,(0,n.jsx)(t.a,{href:`/atomic-angular/preview/find-bar`,children:(0,n.jsx)(t.code,{children:`<find-bar>`})}),` is its ready-made
face.`]}),`
`,(0,n.jsx)(t.h2,{id:`minimal-example`,children:`Minimal example`}),`
`,(0,n.jsx)(s,{id:`inject-text-search-basic`,title:`Search the text of an element`,children:(0,n.jsx)(c,{value:`angular`,children:(0,n.jsx)(n.Fragment,{children:(0,n.jsx)(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-light":`#24292e`,"--shiki-dark":`#e1e4e8`,"--shiki-light-bg":`#fff`,"--shiki-dark-bg":`#24292e`},tabIndex:`0`,title:`my-document.component.ts`,icon:`<svg viewBox="0 0 24 24"><path d="M1.125 0C.502 0 0 .502 0 1.125v21.75C0 23.498.502 24 1.125 24h21.75c.623 0 1.125-.502 1.125-1.125V1.125C24 .502 23.498 0 22.875 0zm17.363 9.75c.612 0 1.154.037 1.627.111a6.38 6.38 0 0 1 1.306.34v2.458a3.95 3.95 0 0 0-.643-.361 5.093 5.093 0 0 0-.717-.26 5.453 5.453 0 0 0-1.426-.2c-.3 0-.573.028-.819.086a2.1 2.1 0 0 0-.623.242c-.17.104-.3.229-.393.374a.888.888 0 0 0-.14.49c0 .196.053.373.156.529.104.156.252.304.443.444s.423.276.696.41c.273.135.582.274.926.416.47.197.892.407 1.266.628.374.222.695.473.963.753.268.279.472.598.614.957.142.359.214.776.214 1.253 0 .657-.125 1.21-.373 1.656a3.033 3.033 0 0 1-1.012 1.085 4.38 4.38 0 0 1-1.487.596c-.566.12-1.163.18-1.79.18a9.916 9.916 0 0 1-1.84-.164 5.544 5.544 0 0 1-1.512-.493v-2.63a5.033 5.033 0 0 0 3.237 1.2c.333 0 .624-.03.872-.09.249-.06.456-.144.623-.25.166-.108.29-.234.373-.38a1.023 1.023 0 0 0-.074-1.089 2.12 2.12 0 0 0-.537-.5 5.597 5.597 0 0 0-.807-.444 27.72 27.72 0 0 0-1.007-.436c-.918-.383-1.602-.852-2.053-1.405-.45-.553-.676-1.222-.676-2.005 0-.614.123-1.141.369-1.582.246-.441.58-.804 1.004-1.089a4.494 4.494 0 0 1 1.47-.629 7.536 7.536 0 0 1 1.77-.201zm-15.113.188h9.563v2.166H9.506v9.646H6.789v-9.646H3.375z" fill="currentColor" /></svg>`,children:(0,n.jsxs)(t.code,{children:[(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`import`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` { Component, computed, ElementRef, signal, viewChild } `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`from`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:` "@angular/core"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`;`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`import`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` { injectTextSearch } `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`from`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:` "@sinequa/atomic-angular"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`;`})]}),`
`,(0,n.jsx)(t.span,{className:`line`}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`@`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:`Component`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`({`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`  selector: `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`"my-document"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`,`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`  template: `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:"`"})]}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`    <input [value]="query()" (input)="query.set($any($event.target).value)" />`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`    <span>{{ search.activeIndex() + 1 }} / {{ search.matches() }}</span>`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`    <button (click)="search.previous()">Previous</button>`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`    <button (click)="search.next()">Next</button>`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`    <article #text>Some text to search.</article>`})}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:"  `"}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`,`})]}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`})`})}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`export`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:` class`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:` MyDocumentComponent`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` {`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`  private`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:` readonly`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#E36209`,"--shiki-dark":`#FFAB70`},children:` text`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:` =`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` viewChild.`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:`required`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`<`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:`ElementRef`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`<`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:`HTMLElement`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`>>(`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`"text"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`);`})]}),`
`,(0,n.jsx)(t.span,{className:`line`}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`  readonly`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#E36209`,"--shiki-dark":`#FFAB70`},children:` query`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:` =`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:` signal`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`(`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`""`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`);`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`  readonly`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#E36209`,"--shiki-dark":`#FFAB70`},children:` search`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:` =`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:` injectTextSearch`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`({`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`    root: `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:`computed`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`(() `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`=>`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#005CC5`,"--shiki-dark":`#79B8FF`},children:` this`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`.`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:`text`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`().nativeElement),`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`    query: `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#005CC5`,"--shiki-dark":`#79B8FF`},children:`this`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`.query,`})]}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`  });`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`}`})})]})})})})}),`
`,(0,n.jsx)(t.p,{children:`It must be called from an injection context (a field initializer of a component).`}),`
`,(0,n.jsx)(t.h2,{id:`how-it-works`,children:`How it works`}),`
`,(0,n.jsx)(u,{svg:`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 604.3629999999998 621.281" width="604.3629999999998" height="621.281" style="--bg:var(--color-fd-card);--fg:var(--color-fd-foreground);--line:var(--color-fd-muted-foreground);--accent:var(--color-fd-primary);--muted:var(--color-fd-muted-foreground);--surface:var(--color-fd-secondary);--border:color-mix(in oklab, var(--color-fd-muted-foreground) 70%, var(--color-fd-border))">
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
<polyline class="edge" data-from="A" data-to="B" data-style="solid" data-arrow-start="false" data-arrow-end="true" points="274.394,44.900000000000006 274.394,92.9" fill="none" stroke="var(--_line)" stroke-width="1" marker-end="url(#arrowhead)" />
<polyline class="edge" data-from="B" data-to="C" data-style="solid" data-arrow-start="false" data-arrow-end="true" points="274.394,129.8 274.394,177.8" fill="none" stroke="var(--_line)" stroke-width="1" marker-end="url(#arrowhead)" />
<polyline class="edge" data-from="C" data-to="D" data-style="solid" data-arrow-start="false" data-arrow-end="true" points="274.394,214.70000000000002 274.394,262.70000000000005" fill="none" stroke="var(--_line)" stroke-width="1" marker-end="url(#arrowhead)" />
<polyline class="edge" data-from="D" data-to="E" data-style="solid" data-arrow-start="false" data-arrow-end="true" data-label="no" points="252.16383333333332,373.85083333333336 252.16383333333332,408.081 121.60000000000002,408.081 121.60000000000002,488.38100000000003" fill="none" stroke="var(--_line)" stroke-width="1" marker-end="url(#arrowhead)" />
<polyline class="edge" data-from="D" data-to="F" data-style="solid" data-arrow-start="false" data-arrow-end="true" data-label="yes" points="296.62416666666667,373.85083333333336 296.62416666666667,408.081 427.188,408.081 427.18799999999993,488.38100000000003" fill="none" stroke="var(--_line)" stroke-width="1" marker-end="url(#arrowhead)" />
<polyline class="edge" data-from="F" data-to="G" data-style="solid" data-arrow-start="false" data-arrow-end="true" points="427.18799999999993,525.281 427.188,573.281" fill="none" stroke="var(--_line)" stroke-width="1" marker-end="url(#arrowhead)" />
<g class="edge-label" data-from="D" data-to="E" data-label="no">
  <rect x="106.60000000000002" y="415.081" width="29.53" height="30.3" rx="2" ry="2" fill="var(--bg)" stroke="var(--_inner-stroke)" stroke-width="1" />
  <text x="121.36500000000002" y="430.231" text-anchor="middle" font-size="11" font-weight="400" fill="var(--_text-sec)" dy="3.8499999999999996">no</text>
</g>
<g class="edge-label" data-from="D" data-to="F" data-label="yes">
  <rect x="409.188" y="415.081" width="35.47" height="30.3" rx="2" ry="2" fill="var(--bg)" stroke="var(--_inner-stroke)" stroke-width="1" />
  <text x="426.923" y="430.231" text-anchor="middle" font-size="11" font-weight="400" fill="var(--_text-sec)" dy="3.8499999999999996">yes</text>
</g>
<g class="node" data-id="A" data-label="query, case, diacritics or root change" data-shape="rectangle">
  <rect x="144.12149999999997" y="8" width="260.545" height="36.900000000000006" rx="0" ry="0" fill="var(--_node-fill)" stroke="var(--_node-stroke)" stroke-width="0.75" />
  <text x="274.394" y="26.450000000000003" text-anchor="middle" font-size="13" font-weight="500" fill="var(--_text)" dy="4.55">query, case, diacritics or root change</text>
</g>
<g class="node" data-id="B" data-label="pending = true, wait for the debounce" data-shape="rectangle">
  <rect x="148.19699999999997" y="92.9" width="252.394" height="36.900000000000006" rx="0" ry="0" fill="var(--_node-fill)" stroke="var(--_node-stroke)" stroke-width="0.75" />
  <text x="274.394" y="111.35000000000001" text-anchor="middle" font-size="13" font-weight="500" fill="var(--_text)" dy="4.55">pending = true, wait for the debounce</text>
</g>
<g class="node" data-id="C" data-label="matcher finds the ranges, up to maxMatches" data-shape="rectangle">
  <rect x="127.07849999999999" y="177.8" width="294.631" height="36.900000000000006" rx="0" ry="0" fill="var(--_node-fill)" stroke="var(--_node-stroke)" stroke-width="0.75" />
  <text x="274.394" y="196.25" text-anchor="middle" font-size="13" font-weight="500" fill="var(--_text)" dy="4.55">matcher finds the ranges, up to maxMatches</text>
</g>
<g class="node" data-id="D" data-label="Any match?" data-shape="diamond">
  <polygon points="274.394,262.70000000000005 341.0845,329.39050000000003 274.394,396.081 207.70350000000002,329.39050000000003" fill="var(--_node-fill)" stroke="var(--_node-stroke)" stroke-width="0.75" />
  <text x="274.394" y="329.39050000000003" text-anchor="middle" font-size="13" font-weight="500" fill="var(--_text)" dy="4.55">Any match?</text>
</g>
<g class="node" data-id="E" data-label="activeIndex = -1, searched = true" data-shape="rectangle">
  <rect x="8" y="488.38100000000003" width="227.20000000000002" height="36.900000000000006" rx="0" ry="0" fill="var(--_node-fill)" stroke="var(--_node-stroke)" stroke-width="0.75" />
  <text x="121.60000000000001" y="506.831" text-anchor="middle" font-size="13" font-weight="500" fill="var(--_text)" dy="4.55">activeIndex = -1, searched = true</text>
</g>
<g class="node" data-id="F" data-label="keep the match in focus, or the first one at or after it" data-shape="rectangle">
  <rect x="263.20000000000005" y="488.38100000000003" width="327.97599999999983" height="36.900000000000006" rx="0" ry="0" fill="var(--_node-fill)" stroke="var(--_node-stroke)" stroke-width="0.75" />
  <text x="427.188" y="506.831" text-anchor="middle" font-size="13" font-weight="500" fill="var(--_text)" dy="4.55">keep the match in focus, or the first one at or after it</text>
</g>
<g class="node" data-id="G" data-label="beforeReveal, scroll to the range, paint, afterReveal" data-shape="rectangle">
  <rect x="258.01300000000003" y="573.281" width="338.3499999999999" height="36.900000000000006" rx="0" ry="0" fill="var(--_node-fill)" stroke="var(--_node-stroke)" stroke-width="0.75" />
  <text x="427.188" y="591.731" text-anchor="middle" font-size="13" font-weight="500" fill="var(--_text)" dy="4.55">beforeReveal, scroll to the range, paint, afterReveal</text>
</g>
</svg>`,chart:`flowchart TD
  A[query, case, diacritics or root change] --> B[pending = true, wait for the debounce]
  B --> C[matcher finds the ranges, up to maxMatches]
  C --> D{Any match?}
  D -->|no| E[activeIndex = -1, searched = true]
  D -->|yes| F[keep the match in focus, or the first one at or after it]
  F --> G[beforeReveal, scroll to the range, paint, afterReveal]`}),`
`,(0,n.jsxs)(t.ul,{children:[`
`,(0,n.jsxs)(t.li,{children:[`An emptied query clears at once; typing waits for `,(0,n.jsx)(t.code,{children:`debounce`}),` ms.`]}),`
`,(0,n.jsxs)(t.li,{children:[`A new `,(0,n.jsx)(t.code,{children:`root`}),` is searched again, and whatever was painted on the old one is taken back.`]}),`
`,(0,n.jsx)(t.li,{children:`While the query is refined letter after letter, the first match at or after the one in focus stays in focus, so the
reader is not thrown back to the top.`}),`
`,(0,n.jsxs)(t.li,{children:[`Without the Highlight API (older browsers), the matches are still counted and scrolled to (`,(0,n.jsx)(t.code,{children:`highlighting`}),` is `,(0,n.jsx)(t.code,{children:`false`}),`).`]}),`
`,(0,n.jsxs)(t.li,{children:[`The default style is added to the document that holds the text (an iframe's own). The match in focus is underlined as
well as coloured. Give `,(0,n.jsx)(t.code,{children:`highlightName`}),` and `,(0,n.jsx)(t.code,{children:`defaultStyle: false`}),` to style `,(0,n.jsx)(t.code,{children:`::highlight(<name>)`}),` and
`,(0,n.jsx)(t.code,{children:`::highlight(<name>-active)`}),` yourself.`]}),`
`]}),`
`,(0,n.jsx)(t.h2,{id:`recipes`,children:`Recipes`}),`
`,(0,n.jsx)(t.h3,{id:`a-converted-document`,children:`A converted document`}),`
`,(0,n.jsxs)(t.p,{children:[`Converted documents often hold one element per word and `,(0,n.jsx)(t.code,{children:`content-visibility: auto`}),` on their lines.`]}),`
`,(0,n.jsx)(s,{id:`inject-text-search-converted`,title:`Cross-node matching, content-visibility lift and a frame around the match`,children:(0,n.jsx)(c,{value:`angular`,children:(0,n.jsx)(n.Fragment,{children:(0,n.jsx)(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-light":`#24292e`,"--shiki-dark":`#e1e4e8`,"--shiki-light-bg":`#fff`,"--shiki-dark-bg":`#24292e`},tabIndex:`0`,title:`my-converted-document.component.ts`,icon:`<svg viewBox="0 0 24 24"><path d="M1.125 0C.502 0 0 .502 0 1.125v21.75C0 23.498.502 24 1.125 24h21.75c.623 0 1.125-.502 1.125-1.125V1.125C24 .502 23.498 0 22.875 0zm17.363 9.75c.612 0 1.154.037 1.627.111a6.38 6.38 0 0 1 1.306.34v2.458a3.95 3.95 0 0 0-.643-.361 5.093 5.093 0 0 0-.717-.26 5.453 5.453 0 0 0-1.426-.2c-.3 0-.573.028-.819.086a2.1 2.1 0 0 0-.623.242c-.17.104-.3.229-.393.374a.888.888 0 0 0-.14.49c0 .196.053.373.156.529.104.156.252.304.443.444s.423.276.696.41c.273.135.582.274.926.416.47.197.892.407 1.266.628.374.222.695.473.963.753.268.279.472.598.614.957.142.359.214.776.214 1.253 0 .657-.125 1.21-.373 1.656a3.033 3.033 0 0 1-1.012 1.085 4.38 4.38 0 0 1-1.487.596c-.566.12-1.163.18-1.79.18a9.916 9.916 0 0 1-1.84-.164 5.544 5.544 0 0 1-1.512-.493v-2.63a5.033 5.033 0 0 0 3.237 1.2c.333 0 .624-.03.872-.09.249-.06.456-.144.623-.25.166-.108.29-.234.373-.38a1.023 1.023 0 0 0-.074-1.089 2.12 2.12 0 0 0-.537-.5 5.597 5.597 0 0 0-.807-.444 27.72 27.72 0 0 0-1.007-.436c-.918-.383-1.602-.852-2.053-1.405-.45-.553-.676-1.222-.676-2.005 0-.614.123-1.141.369-1.582.246-.441.58-.804 1.004-1.089a4.494 4.494 0 0 1 1.47-.629 7.536 7.536 0 0 1 1.77-.201zm-15.113.188h9.563v2.166H9.506v9.646H6.789v-9.646H3.375z" fill="currentColor" /></svg>`,children:(0,n.jsxs)(t.code,{children:[(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`import`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` { signal } `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`from`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:` "@angular/core"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`;`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`import`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` { createContentVisibilityLift, createCrossNodeMatcher, createMatchOverlay, injectTextSearch } `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`from`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:` "@sinequa/atomic-angular"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`;`})]}),`
`,(0,n.jsx)(t.span,{className:`line`}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`export`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:` class`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:` MyConvertedDocument`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` {`})]}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#6A737D`,"--shiki-dark":`#6A737D`},children:`  // The body of the frame that shows the document, once it has loaded (see the frame recipe of find-bar)`})}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`  private`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:` readonly`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#E36209`,"--shiki-dark":`#FFAB70`},children:` body`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:` =`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:` signal`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`<`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:`Node`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:` |`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#005CC5`,"--shiki-dark":`#79B8FF`},children:` null`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`>(`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#005CC5`,"--shiki-dark":`#79B8FF`},children:`null`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`);`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`  private`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:` readonly`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#E36209`,"--shiki-dark":`#FFAB70`},children:` skips`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:` =`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:` createContentVisibilityLift`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`();`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`  private`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:` readonly`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#E36209`,"--shiki-dark":`#FFAB70`},children:` overlay`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:` =`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:` createMatchOverlay`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`({ layerId: `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`"my-find-layer"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` });`})]}),`
`,(0,n.jsx)(t.span,{className:`line`}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`  readonly`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#E36209`,"--shiki-dark":`#FFAB70`},children:` query`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:` =`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:` signal`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`(`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`""`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`);`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`  readonly`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#E36209`,"--shiki-dark":`#FFAB70`},children:` search`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:` =`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:` injectTextSearch`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`({`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`    root: `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#005CC5`,"--shiki-dark":`#79B8FF`},children:`this`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`.body,`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`    query: `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#005CC5`,"--shiki-dark":`#79B8FF`},children:`this`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`.query,`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`    matcher: `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:`createCrossNodeMatcher`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`(),`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:`    beforeReveal`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`: (`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#E36209`,"--shiki-dark":`#FFAB70`},children:`range`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`, `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#E36209`,"--shiki-dark":`#FFAB70`},children:`root`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`) `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`=>`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#005CC5`,"--shiki-dark":`#79B8FF`},children:` this`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`.skips.`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:`lift`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`(range, root),`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:`    afterReveal`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`: (`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#E36209`,"--shiki-dark":`#FFAB70`},children:`range`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`, `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#E36209`,"--shiki-dark":`#FFAB70`},children:`root`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`) `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`=>`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#005CC5`,"--shiki-dark":`#79B8FF`},children:` this`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`.overlay.`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:`render`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`(range, root),`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:`    onCleared`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`: () `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`=>`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` {`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#005CC5`,"--shiki-dark":`#79B8FF`},children:`      this`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`.skips.`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:`restore`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`();`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#005CC5`,"--shiki-dark":`#79B8FF`},children:`      this`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`.overlay.`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:`clear`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`();`})]}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`    },`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`  });`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`}`})})]})})})})}),`
`,(0,n.jsxs)(t.p,{children:[(0,n.jsx)(t.code,{children:`createCrossNodeMatcher()`}),` indexes the text of a root on the first search and keeps it: create a new matcher when the
document changes. `,(0,n.jsx)(t.code,{children:`createMatchOverlay`}),` appends a layer to the `,(0,n.jsx)(t.code,{children:`body`}),` of the document that holds the text, positioned
`,(0,n.jsx)(t.code,{children:`absolute`}),`: the `,(0,n.jsx)(t.code,{children:`body`}),` must be a positioned element, and the document must be the one that scrolls (a frame). The text of a scrolling `,(0,n.jsx)(t.code,{children:`div`}),` in the host page would scroll under a frame that stays put.`]}),`
`,(0,n.jsx)(t.h2,{id:`options`,children:`Options`}),`
`,(0,n.jsx)(d,{type:{root:{type:`Signal<Node | null>`,description:`The node whose text is searched. null when there is nothing to search.`},query:{type:`Signal<string>`,description:`What is looked for.`},caseSensitive:{type:`Signal<boolean>`,default:`false`,description:`Whether the case counts.`},diacriticSensitive:{type:`Signal<boolean>`,default:`false`,description:`Whether diacritics count ("ecole" finds "école" otherwise).`},debounce:{type:`number`,default:`200`,description:`How long the query must stay unchanged before the text is searched, in ms.`},maxMatches:{type:`number`,default:`5000`,description:`Past this many matches the search stops and capped is true.`},matcher:{type:`TextMatcher`,default:`matchTextRanges`,description:`How the text is searched. The default never matches across a block.`},highlightName:{type:`string`,default:`"text-search"`,description:`Paints ::highlight(name) and ::highlight(name-active).`},defaultStyle:{type:`boolean`,default:`true`,description:`Adds a default style for the highlights to the document that holds the text.`},beforeReveal:{type:`(range: Range, root: Node, index: number) => void`,description:`Called with the match about to be scrolled to.`},afterReveal:{type:`(range: Range, root: Node, index: number) => void`,description:`Called with the match just scrolled to and painted.`},onCleared:{type:`() => void`,description:`Called when the matches are dropped.`}}}),`
`,(0,n.jsxs)(t.p,{children:[`It returns a `,(0,n.jsx)(t.code,{children:`TextSearch`}),`:`]}),`
`,(0,n.jsx)(d,{type:{matches:{type:`Signal<number>`,description:`How many occurrences there are.`},activeIndex:{type:`Signal<number>`,description:`The occurrence in focus (0-based), or -1.`},capped:{type:`Signal<boolean>`,description:`The search stopped at maxMatches: matches is a lower bound.`},pending:{type:`Signal<boolean>`,description:`A change of the query waits for the debounce.`},searched:{type:`Signal<boolean>`,description:`A non-empty query has been searched.`},highlighting:{type:`Signal<boolean>`,description:`The browser can paint the matches.`},"next()":{type:`() => void`,description:`Moves to the next occurrence, wrapping round.`},"previous()":{type:`() => void`,description:`Moves to the previous occurrence, wrapping round.`},"refresh()":{type:`() => void`,description:`Searches again at once, without waiting for the debounce.`}}}),`
`,(0,n.jsx)(t.h2,{id:`pitfalls`,children:`Pitfalls`}),`
`,(0,n.jsxs)(i,{children:[(0,n.jsx)(r,{title:`Nothing is painted, but the counter moves`,children:(0,n.jsxs)(t.p,{children:[`The browser has no CSS Custom Highlight API, or the root belongs to a window that has none: `,(0,n.jsx)(t.code,{children:`highlighting`}),` is `,(0,n.jsx)(t.code,{children:`false`}),`.
The matches are still counted and scrolled to.`]})}),(0,n.jsx)(r,{title:`A phrase over several elements is not found`,children:(0,n.jsxs)(t.p,{children:[`The default matcher never matches across a block (`,(0,n.jsx)(t.code,{children:`p`}),`, `,(0,n.jsx)(t.code,{children:`li`}),`, `,(0,n.jsx)(t.code,{children:`td`}),`…). For a document with one element per word, use
`,(0,n.jsx)(t.code,{children:`createCrossNodeMatcher()`}),`.`]})}),(0,n.jsx)(r,{title:`The match is found but the page does not scroll to it`,children:(0,n.jsxs)(t.p,{children:[`A container with `,(0,n.jsx)(t.code,{children:`content-visibility: auto`}),` that is off screen has no layout. Lift it around the match with
`,(0,n.jsx)(t.code,{children:`createContentVisibilityLift()`}),` in `,(0,n.jsx)(t.code,{children:`beforeReveal`}),`.`]})})]}),`
`,(0,n.jsx)(t.h2,{id:`whats-next`,children:`What's next`}),`
`,(0,n.jsx)(o,{children:(0,n.jsx)(a,{title:`Find Bar`,href:`/atomic-angular/preview/find-bar`,children:(0,n.jsx)(t.p,{children:`The bar that drives a TextSearch.`})})})]})}function c(e={}){let{wrapper:t}=e.components||{};return t?(0,n.jsx)(t,{...e,children:(0,n.jsx)(s,{...e})}):s(e)}function l(e,t){throw Error(`Expected `+(t?`component`:`object`)+" `"+e+"` to be defined: you likely forgot to import, pass, or provide it.")}export{i as _markdown,c as default,r as frontmatter,a as structuredData,o as toc};