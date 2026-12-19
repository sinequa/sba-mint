import{r as e}from"./rolldown-runtime-XKyaHtl9.js";import{t}from"./jsx-runtime-LKYXHABd.js";var n=e(t()),r={title:`Find Bar`,description:`A Ctrl+F-like search bar for a document you do not render through Angular, driven by injectTextSearch and painted with the CSS Custom Highlight API.`,icon:`TextSearch`},i=`

\`<find-bar>\` is the face of a \`TextSearch\` (see [injectTextSearch](/atomic-angular/preview/inject-text-search)): a query field, a match
counter, "match case" and "match diacritics" toggles, previous and next buttons and a close button. It searches nothing
itself: the \`search\` it is given does, and paints the matches in the document.

## Minimal example [#minimal-example]

<CodeSample id="find-bar-basic" title="A bar over the body of a same-origin iframe">
  <Lang value="angular">
    \`\`\`ts title="my-preview.component.ts"
    import { Component, ElementRef, signal, viewChild } from "@angular/core";
    import { FindBarComponent, injectTextSearch } from "@sinequa/atomic-angular";

    @Component({
      selector: "my-preview",
      imports: [FindBarComponent],
      template: \`
        <find-bar
          [(query)]="query"
          [(caseSensitive)]="caseSensitive"
          [(diacriticSensitive)]="diacriticSensitive"
          [search]="search"
          (closed)="open.set(false)" />
        <iframe #frame title="Document" [src]="url" (load)="onLoad()"></iframe>
      \`,
    })
    export class MyPreviewComponent {
      private readonly frame = viewChild.required<ElementRef<HTMLIFrameElement>>("frame");

      readonly open = signal(true);
      readonly query = signal("");
      readonly caseSensitive = signal(false);
      readonly diacriticSensitive = signal(false);
      readonly url = "about:blank";
      private readonly body = signal<Node | null>(null);

      readonly search = injectTextSearch({
        root: this.body,
        query: this.query,
        caseSensitive: this.caseSensitive,
        diacriticSensitive: this.diacriticSensitive,
      });

      onLoad() {
        this.body.set(this.frame().nativeElement.contentDocument?.body ?? null);
      }
    }
    \`\`\`
  </Lang>
</CodeSample>

Share the three signals with \`injectTextSearch\`: the bar writes them, the search reads them.

## How it works [#how-it-works]

<Mermaid
  svg="<svg xmlns=&#x22;http://www.w3.org/2000/svg&#x22; viewBox=&#x22;0 0 565.874 360&#x22; width=&#x22;565.874&#x22; height=&#x22;360&#x22; style=&#x22;--bg:var(--color-fd-card);--fg:var(--color-fd-foreground);--line:var(--color-fd-muted-foreground);--accent:var(--color-fd-primary);--muted:var(--color-fd-muted-foreground);--surface:var(--color-fd-secondary);--border:color-mix(in oklab, var(--color-fd-muted-foreground) 70%, var(--color-fd-border))&#x22;>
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
  <marker id=&#x22;seq-arrow&#x22; markerWidth=&#x22;8&#x22; markerHeight=&#x22;5&#x22; refX=&#x22;8&#x22; refY=&#x22;2.5&#x22; orient=&#x22;auto-start-reverse&#x22;>
    <polygon points=&#x22;0 0, 8 2.5, 0 5&#x22; fill=&#x22;var(--_arrow)&#x22; />
  </marker>
  <marker id=&#x22;seq-arrow-open&#x22; markerWidth=&#x22;8&#x22; markerHeight=&#x22;5&#x22; refX=&#x22;8&#x22; refY=&#x22;2.5&#x22; orient=&#x22;auto-start-reverse&#x22;>
    <polyline points=&#x22;0 0, 8 2.5, 0 5&#x22; fill=&#x22;none&#x22; stroke=&#x22;var(--_arrow)&#x22; stroke-width=&#x22;1&#x22; />
  </marker>
</defs>
<line class=&#x22;lifeline&#x22; data-actor=&#x22;U&#x22; x1=&#x22;70&#x22; y1=&#x22;70&#x22; x2=&#x22;70&#x22; y2=&#x22;330&#x22; stroke=&#x22;var(--_line)&#x22; stroke-width=&#x22;0.75&#x22; stroke-dasharray=&#x22;6 4&#x22; />
<line class=&#x22;lifeline&#x22; data-actor=&#x22;B&#x22; x1=&#x22;210&#x22; y1=&#x22;70&#x22; x2=&#x22;210&#x22; y2=&#x22;330&#x22; stroke=&#x22;var(--_line)&#x22; stroke-width=&#x22;0.75&#x22; stroke-dasharray=&#x22;6 4&#x22; />
<line class=&#x22;lifeline&#x22; data-actor=&#x22;S&#x22; x1=&#x22;350&#x22; y1=&#x22;70&#x22; x2=&#x22;350&#x22; y2=&#x22;330&#x22; stroke=&#x22;var(--_line)&#x22; stroke-width=&#x22;0.75&#x22; stroke-dasharray=&#x22;6 4&#x22; />
<line class=&#x22;lifeline&#x22; data-actor=&#x22;D&#x22; x1=&#x22;490&#x22; y1=&#x22;70&#x22; x2=&#x22;490&#x22; y2=&#x22;330&#x22; stroke=&#x22;var(--_line)&#x22; stroke-width=&#x22;0.75&#x22; stroke-dasharray=&#x22;6 4&#x22; />
<g class=&#x22;message&#x22; data-from=&#x22;U&#x22; data-to=&#x22;B&#x22; data-label=&#x22;types in the field&#x22; data-line-style=&#x22;solid&#x22; data-arrow-head=&#x22;filled&#x22; data-self=&#x22;false&#x22;>
  <line x1=&#x22;70&#x22; y1=&#x22;90&#x22; x2=&#x22;210&#x22; y2=&#x22;90&#x22; stroke=&#x22;var(--_line)&#x22; stroke-width=&#x22;1&#x22; marker-end=&#x22;url(#seq-arrow)&#x22; />
  <text x=&#x22;140&#x22; y=&#x22;80&#x22; font-size=&#x22;11&#x22; text-anchor=&#x22;middle&#x22; font-weight=&#x22;400&#x22; fill=&#x22;var(--_text-muted)&#x22; dy=&#x22;3.8499999999999996&#x22;>types in the field</text>
</g>
<g class=&#x22;message&#x22; data-from=&#x22;B&#x22; data-to=&#x22;S&#x22; data-label=&#x22;query changes, the search waits for a pause&#x22; data-line-style=&#x22;solid&#x22; data-arrow-head=&#x22;filled&#x22; data-self=&#x22;false&#x22;>
  <line x1=&#x22;210&#x22; y1=&#x22;130&#x22; x2=&#x22;350&#x22; y2=&#x22;130&#x22; stroke=&#x22;var(--_line)&#x22; stroke-width=&#x22;1&#x22; marker-end=&#x22;url(#seq-arrow)&#x22; />
  <text x=&#x22;280&#x22; y=&#x22;120&#x22; font-size=&#x22;11&#x22; text-anchor=&#x22;middle&#x22; font-weight=&#x22;400&#x22; fill=&#x22;var(--_text-muted)&#x22; dy=&#x22;3.8499999999999996&#x22;>query changes, the search waits for a pause</text>
</g>
<g class=&#x22;message&#x22; data-from=&#x22;S&#x22; data-to=&#x22;D&#x22; data-label=&#x22;finds the ranges, paints them, scrolls to the first&#x22; data-line-style=&#x22;solid&#x22; data-arrow-head=&#x22;filled&#x22; data-self=&#x22;false&#x22;>
  <line x1=&#x22;350&#x22; y1=&#x22;170&#x22; x2=&#x22;490&#x22; y2=&#x22;170&#x22; stroke=&#x22;var(--_line)&#x22; stroke-width=&#x22;1&#x22; marker-end=&#x22;url(#seq-arrow)&#x22; />
  <text x=&#x22;420&#x22; y=&#x22;160&#x22; font-size=&#x22;11&#x22; text-anchor=&#x22;middle&#x22; font-weight=&#x22;400&#x22; fill=&#x22;var(--_text-muted)&#x22; dy=&#x22;3.8499999999999996&#x22;>finds the ranges, paints them, scrolls to the first</text>
</g>
<g class=&#x22;message&#x22; data-from=&#x22;S&#x22; data-to=&#x22;B&#x22; data-label=&#x22;matches, activeIndex, searched, pending&#x22; data-line-style=&#x22;dashed&#x22; data-arrow-head=&#x22;filled&#x22; data-self=&#x22;false&#x22;>
  <line x1=&#x22;350&#x22; y1=&#x22;210&#x22; x2=&#x22;210&#x22; y2=&#x22;210&#x22; stroke=&#x22;var(--_line)&#x22; stroke-width=&#x22;1&#x22; stroke-dasharray=&#x22;6 4&#x22; marker-end=&#x22;url(#seq-arrow)&#x22; />
  <text x=&#x22;280&#x22; y=&#x22;200&#x22; font-size=&#x22;11&#x22; text-anchor=&#x22;middle&#x22; font-weight=&#x22;400&#x22; fill=&#x22;var(--_text-muted)&#x22; dy=&#x22;3.8499999999999996&#x22;>matches, activeIndex, searched, pending</text>
</g>
<g class=&#x22;message&#x22; data-from=&#x22;U&#x22; data-to=&#x22;B&#x22; data-label=&#x22;Enter&#x22; data-line-style=&#x22;solid&#x22; data-arrow-head=&#x22;filled&#x22; data-self=&#x22;false&#x22;>
  <line x1=&#x22;70&#x22; y1=&#x22;250&#x22; x2=&#x22;210&#x22; y2=&#x22;250&#x22; stroke=&#x22;var(--_line)&#x22; stroke-width=&#x22;1&#x22; marker-end=&#x22;url(#seq-arrow)&#x22; />
  <text x=&#x22;140&#x22; y=&#x22;240&#x22; font-size=&#x22;11&#x22; text-anchor=&#x22;middle&#x22; font-weight=&#x22;400&#x22; fill=&#x22;var(--_text-muted)&#x22; dy=&#x22;3.8499999999999996&#x22;>Enter</text>
</g>
<g class=&#x22;message&#x22; data-from=&#x22;B&#x22; data-to=&#x22;S&#x22; data-label=&#x22;next(), or refresh() first if the query is still pending&#x22; data-line-style=&#x22;solid&#x22; data-arrow-head=&#x22;filled&#x22; data-self=&#x22;false&#x22;>
  <line x1=&#x22;210&#x22; y1=&#x22;290&#x22; x2=&#x22;350&#x22; y2=&#x22;290&#x22; stroke=&#x22;var(--_line)&#x22; stroke-width=&#x22;1&#x22; marker-end=&#x22;url(#seq-arrow)&#x22; />
  <text x=&#x22;280&#x22; y=&#x22;280&#x22; font-size=&#x22;11&#x22; text-anchor=&#x22;middle&#x22; font-weight=&#x22;400&#x22; fill=&#x22;var(--_text-muted)&#x22; dy=&#x22;3.8499999999999996&#x22;>next(), or refresh() first if the query is still pending</text>
</g>
<g class=&#x22;actor&#x22; data-id=&#x22;U&#x22; data-label=&#x22;User&#x22; data-type=&#x22;participant&#x22;>
  <rect x=&#x22;30&#x22; y=&#x22;30&#x22; width=&#x22;80&#x22; height=&#x22;40&#x22; rx=&#x22;4&#x22; ry=&#x22;4&#x22; fill=&#x22;var(--_node-fill)&#x22; stroke=&#x22;var(--_node-stroke)&#x22; stroke-width=&#x22;1&#x22; />
  <text x=&#x22;70&#x22; y=&#x22;50&#x22; font-size=&#x22;13&#x22; text-anchor=&#x22;middle&#x22; font-weight=&#x22;500&#x22; fill=&#x22;var(--_text)&#x22; dy=&#x22;4.55&#x22;>User</text>
</g>
<g class=&#x22;actor&#x22; data-id=&#x22;B&#x22; data-label=&#x22;find-bar&#x22; data-type=&#x22;participant&#x22;>
  <rect x=&#x22;170&#x22; y=&#x22;30&#x22; width=&#x22;80&#x22; height=&#x22;40&#x22; rx=&#x22;4&#x22; ry=&#x22;4&#x22; fill=&#x22;var(--_node-fill)&#x22; stroke=&#x22;var(--_node-stroke)&#x22; stroke-width=&#x22;1&#x22; />
  <text x=&#x22;210&#x22; y=&#x22;50&#x22; font-size=&#x22;13&#x22; text-anchor=&#x22;middle&#x22; font-weight=&#x22;500&#x22; fill=&#x22;var(--_text)&#x22; dy=&#x22;4.55&#x22;>find-bar</text>
</g>
<g class=&#x22;actor&#x22; data-id=&#x22;S&#x22; data-label=&#x22;TextSearch&#x22; data-type=&#x22;participant&#x22;>
  <rect x=&#x22;297.457&#x22; y=&#x22;30&#x22; width=&#x22;105.086&#x22; height=&#x22;40&#x22; rx=&#x22;4&#x22; ry=&#x22;4&#x22; fill=&#x22;var(--_node-fill)&#x22; stroke=&#x22;var(--_node-stroke)&#x22; stroke-width=&#x22;1&#x22; />
  <text x=&#x22;350&#x22; y=&#x22;50&#x22; font-size=&#x22;13&#x22; text-anchor=&#x22;middle&#x22; font-weight=&#x22;500&#x22; fill=&#x22;var(--_text)&#x22; dy=&#x22;4.55&#x22;>TextSearch</text>
</g>
<g class=&#x22;actor&#x22; data-id=&#x22;D&#x22; data-label=&#x22;Document&#x22; data-type=&#x22;participant&#x22;>
  <rect x=&#x22;444.126&#x22; y=&#x22;30&#x22; width=&#x22;91.748&#x22; height=&#x22;40&#x22; rx=&#x22;4&#x22; ry=&#x22;4&#x22; fill=&#x22;var(--_node-fill)&#x22; stroke=&#x22;var(--_node-stroke)&#x22; stroke-width=&#x22;1&#x22; />
  <text x=&#x22;490&#x22; y=&#x22;50&#x22; font-size=&#x22;13&#x22; text-anchor=&#x22;middle&#x22; font-weight=&#x22;500&#x22; fill=&#x22;var(--_text)&#x22; dy=&#x22;4.55&#x22;>Document</text>
</g>
</svg>"
  chart="sequenceDiagram
  participant U as User
  participant B as find-bar
  participant S as TextSearch
  participant D as Document
  U->>B: types in the field
  B->>S: query changes, the search waits for a pause
  S->>D: finds the ranges, paints them, scrolls to the first
  S-->>B: matches, activeIndex, searched, pending
  U->>B: Enter
  B->>S: next(), or refresh() first if the query is still pending"
/>

The counter reads the signals of the search: nothing while the query waits for its debounce, "No results" once a query
was searched without a match, "3 of 12" otherwise, and "5000+" when the search stopped at \`maxMatches\`. Enter and the
next button search first, instead of stepping, when the query changed since the last search.

## Recipes [#recipes]

### A bar that cannot be closed [#a-bar-that-cannot-be-closed]

<CodeSample id="find-bar-always-open" title="A bar that stays on screen, off while the document cannot be read">
  <Lang value="angular">
    \`\`\`html title="my-preview.component.html"
    <find-bar
      [(query)]="query"
      [search]="search"
      [closeable]="false"
      [disabled]="!body()"
      [hint]="body() ? undefined : 'This document cannot be searched from here.'" />
    \`\`\`
  </Lang>
</CodeSample>

Without \`closeable\`, there is no close button and Escape clears the query (it does nothing, and does not stop the key,
when the field is empty). \`hint\` says why the bar is off, as text for screen readers and as a tooltip.

### A bar in a dialog [#a-bar-in-a-dialog]

Escape in the field closes the bar and stops there, so the dialog around it stays open. Giving the focus back to what
opened the bar is the host's job: do it in the handler of \`closed\`.

## Options [#options]

<TypeTable
  type="{
  search: { type: &#x22;TextSearch&#x22;, description: &#x22;Required. The search the bar drives.&#x22; },
  query: { type: &#x22;ModelSignal<string>&#x22;, default: '&#x22;&#x22;', description: &#x22;What is looked for. Share it with injectTextSearch.&#x22; },
  caseSensitive: { type: &#x22;ModelSignal<boolean>&#x22;, default: &#x22;false&#x22;, description: &#x22;Whether the case counts. Share it with injectTextSearch.&#x22; },
  diacriticSensitive: { type: &#x22;ModelSignal<boolean>&#x22;, default: &#x22;false&#x22;, description: &#x22;Whether diacritics count. Share it with injectTextSearch.&#x22; },
  closeable: { type: &#x22;boolean&#x22;, default: &#x22;true&#x22;, description: &#x22;Shows the close button. Without it, Escape only clears the query.&#x22; },
  disabled: { type: &#x22;boolean&#x22;, default: &#x22;false&#x22;, description: &#x22;Switches the bar off.&#x22; },
  hint: { type: &#x22;string | undefined&#x22;, description: &#x22;Says why the bar is off: text for screen readers and a tooltip.&#x22; },
  &#x22;aria-label&#x22;: { type: &#x22;string | undefined&#x22;, default: &#x22;translated \\&#x22;Search in document\\&#x22;&#x22;, description: &#x22;Accessible name of the search region.&#x22; },
}"
/>

Output: \`closed\` (\`OutputEmitterRef<void>\`), fired by the close button and by Escape. Methods: \`focus()\` (focuses the field
and selects its content), \`next()\` and \`previous()\`. The texts are translated in the \`find-bar\` scope (English, French
and German).

## Accessibility [#accessibility]

* The bar is a \`role="search"\` landmark named by \`aria-label\`, and the field has its own accessible name.
* The counter is a polite \`role="status"\` live region that stays in the DOM, so a result announced after the first
  search is read.
* "Aa" and "é" are \`Toggle\`s of a multi \`ToggleGroup\` (\`aria-pressed\`, translated \`aria-label\`).
* Icon buttons carry an \`aria-label\` and a tooltip; the key (Enter, Shift+Enter, Esc) is added to the tooltip only where a
  keyboard is available.
* On a touch screen the buttons are 44 px high and the field is 16 px.

## Pitfalls [#pitfalls]

<Accordions>
  <Accordion title="Typing does nothing">
    The \`query\` of the bar is not the \`query\` of the search: both must be the same signal, passed as \`[(query)]\` to the bar
    and as \`query\` to \`injectTextSearch\`. The same goes for \`caseSensitive\` and \`diacriticSensitive\`.
  </Accordion>

  <Accordion title="The counter stays empty">
    It shows nothing until a non-empty query has been searched, and while a changed query waits for its debounce. A \`root\`
    that is still \`null\` (a frame that has not loaded, a document from another origin) searches nothing.
  </Accordion>
</Accordions>

## What's next [#whats-next]

<Cards>
  <Card title="injectTextSearch" href="/atomic-angular/preview/inject-text-search">
    The search and the painting this bar drives.
  </Card>

  <Card title="Preview Content" href="/atomic-angular/preview/preview-content">
    The preview surface a find bar usually sits above.
  </Card>
</Cards>
`,a={contents:[{heading:void 0,content:'`<find-bar>` is the face of a `TextSearch` (see injectTextSearch): a query field, a match\ncounter, "match case" and "match diacritics" toggles, previous and next buttons and a close button. It searches nothing\nitself: the `search` it is given does, and paints the matches in the document.'},{heading:`minimal-example`,content:"Share the three signals with `injectTextSearch`: the bar writes them, the search reads them."},{heading:`how-it-works`,content:`The counter reads the signals of the search: nothing while the query waits for its debounce, "No results" once a query
was searched without a match, "3 of 12" otherwise, and "5000+" when the search stopped at \`maxMatches\`. Enter and the
next button search first, instead of stepping, when the query changed since the last search.`},{heading:`a-bar-that-cannot-be-closed`,content:"Without `closeable`, there is no close button and Escape clears the query (it does nothing, and does not stop the key,\nwhen the field is empty). `hint` says why the bar is off, as text for screen readers and as a tooltip."},{heading:`a-bar-in-a-dialog`,content:"Escape in the field closes the bar and stops there, so the dialog around it stays open. Giving the focus back to what\nopened the bar is the host's job: do it in the handler of `closed`."},{heading:`options`,content:`<TypeTable
  type="{
  search: { type: &#x22;TextSearch&#x22;, description: &#x22;Required. The search the bar drives.&#x22; },
  query: { type: &#x22;ModelSignal<string>&#x22;, default: '&#x22;&#x22;', description: &#x22;What is looked for. Share it with injectTextSearch.&#x22; },
  caseSensitive: { type: &#x22;ModelSignal<boolean>&#x22;, default: &#x22;false&#x22;, description: &#x22;Whether the case counts. Share it with injectTextSearch.&#x22; },
  diacriticSensitive: { type: &#x22;ModelSignal<boolean>&#x22;, default: &#x22;false&#x22;, description: &#x22;Whether diacritics count. Share it with injectTextSearch.&#x22; },
  closeable: { type: &#x22;boolean&#x22;, default: &#x22;true&#x22;, description: &#x22;Shows the close button. Without it, Escape only clears the query.&#x22; },
  disabled: { type: &#x22;boolean&#x22;, default: &#x22;false&#x22;, description: &#x22;Switches the bar off.&#x22; },
  hint: { type: &#x22;string | undefined&#x22;, description: &#x22;Says why the bar is off: text for screen readers and a tooltip.&#x22; },
  &#x22;aria-label&#x22;: { type: &#x22;string | undefined&#x22;, default: &#x22;translated \\&#x22;Search in document\\&#x22;&#x22;, description: &#x22;Accessible name of the search region.&#x22; },
}"
/>`},{heading:`options`,content:"Output: `closed` (`OutputEmitterRef<void>`), fired by the close button and by Escape. Methods: `focus()` (focuses the field\nand selects its content), `next()` and `previous()`. The texts are translated in the `find-bar` scope (English, French\nand German)."},{heading:`accessibility`,content:'The bar is a `role="search"` landmark named by `aria-label`, and the field has its own accessible name.'},{heading:`accessibility`,content:'The counter is a polite `role="status"` live region that stays in the DOM, so a result announced after the first\nsearch is read.'},{heading:`accessibility`,content:'"Aa" and "é" are `Toggle`s of a multi `ToggleGroup` (`aria-pressed`, translated `aria-label`).'},{heading:`accessibility`,content:"Icon buttons carry an `aria-label` and a tooltip; the key (Enter, Shift+Enter, Esc) is added to the tooltip only where a\nkeyboard is available."},{heading:`accessibility`,content:`On a touch screen the buttons are 44 px high and the field is 16 px.`},{heading:`pitfalls`,content:"The `query` of the bar is not the `query` of the search: both must be the same signal, passed as `[(query)]` to the bar\nand as `query` to `injectTextSearch`. The same goes for `caseSensitive` and `diacriticSensitive`."},{heading:`pitfalls`,content:"It shows nothing until a non-empty query has been searched, and while a changed query waits for its debounce. A `root`\nthat is still `null` (a frame that has not loaded, a document from another origin) searches nothing."},{heading:`whats-next`,content:`The search and the painting this bar drives.`},{heading:`whats-next`,content:`The preview surface a find bar usually sits above.`}],headings:[{id:`minimal-example`,content:`Minimal example`},{id:`how-it-works`,content:`How it works`},{id:`recipes`,content:`Recipes`},{id:`a-bar-that-cannot-be-closed`,content:`A bar that cannot be closed`},{id:`a-bar-in-a-dialog`,content:`A bar in a dialog`},{id:`options`,content:`Options`},{id:`accessibility`,content:`Accessibility`},{id:`pitfalls`,content:`Pitfalls`},{id:`whats-next`,content:`What's next`}]},o=[{depth:2,url:`#minimal-example`,title:(0,n.jsx)(n.Fragment,{children:`Minimal example`})},{depth:2,url:`#how-it-works`,title:(0,n.jsx)(n.Fragment,{children:`How it works`})},{depth:2,url:`#recipes`,title:(0,n.jsx)(n.Fragment,{children:`Recipes`})},{depth:3,url:`#a-bar-that-cannot-be-closed`,title:(0,n.jsx)(n.Fragment,{children:`A bar that cannot be closed`})},{depth:3,url:`#a-bar-in-a-dialog`,title:(0,n.jsx)(n.Fragment,{children:`A bar in a dialog`})},{depth:2,url:`#options`,title:(0,n.jsx)(n.Fragment,{children:`Options`})},{depth:2,url:`#accessibility`,title:(0,n.jsx)(n.Fragment,{children:`Accessibility`})},{depth:2,url:`#pitfalls`,title:(0,n.jsx)(n.Fragment,{children:`Pitfalls`})},{depth:2,url:`#whats-next`,title:(0,n.jsx)(n.Fragment,{children:`What's next`})}];function s(e){let t={a:`a`,code:`code`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,pre:`pre`,span:`span`,ul:`ul`,...e.components},{Accordion:r,Accordions:i,Card:a,Cards:o,CodeSample:s,Lang:c,Mermaid:u,TypeTable:d}=t;return r||l(`Accordion`,!0),i||l(`Accordions`,!0),a||l(`Card`,!0),o||l(`Cards`,!0),s||l(`CodeSample`,!0),c||l(`Lang`,!0),u||l(`Mermaid`,!0),d||l(`TypeTable`,!0),(0,n.jsxs)(n.Fragment,{children:[(0,n.jsxs)(t.p,{children:[(0,n.jsx)(t.code,{children:`<find-bar>`}),` is the face of a `,(0,n.jsx)(t.code,{children:`TextSearch`}),` (see `,(0,n.jsx)(t.a,{href:`/atomic-angular/preview/inject-text-search`,children:`injectTextSearch`}),`): a query field, a match
counter, "match case" and "match diacritics" toggles, previous and next buttons and a close button. It searches nothing
itself: the `,(0,n.jsx)(t.code,{children:`search`}),` it is given does, and paints the matches in the document.`]}),`
`,(0,n.jsx)(t.h2,{id:`minimal-example`,children:`Minimal example`}),`
`,(0,n.jsx)(s,{id:`find-bar-basic`,title:`A bar over the body of a same-origin iframe`,children:(0,n.jsx)(c,{value:`angular`,children:(0,n.jsx)(n.Fragment,{children:(0,n.jsx)(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-light":`#24292e`,"--shiki-dark":`#e1e4e8`,"--shiki-light-bg":`#fff`,"--shiki-dark-bg":`#24292e`},tabIndex:`0`,title:`my-preview.component.ts`,icon:`<svg viewBox="0 0 24 24"><path d="M1.125 0C.502 0 0 .502 0 1.125v21.75C0 23.498.502 24 1.125 24h21.75c.623 0 1.125-.502 1.125-1.125V1.125C24 .502 23.498 0 22.875 0zm17.363 9.75c.612 0 1.154.037 1.627.111a6.38 6.38 0 0 1 1.306.34v2.458a3.95 3.95 0 0 0-.643-.361 5.093 5.093 0 0 0-.717-.26 5.453 5.453 0 0 0-1.426-.2c-.3 0-.573.028-.819.086a2.1 2.1 0 0 0-.623.242c-.17.104-.3.229-.393.374a.888.888 0 0 0-.14.49c0 .196.053.373.156.529.104.156.252.304.443.444s.423.276.696.41c.273.135.582.274.926.416.47.197.892.407 1.266.628.374.222.695.473.963.753.268.279.472.598.614.957.142.359.214.776.214 1.253 0 .657-.125 1.21-.373 1.656a3.033 3.033 0 0 1-1.012 1.085 4.38 4.38 0 0 1-1.487.596c-.566.12-1.163.18-1.79.18a9.916 9.916 0 0 1-1.84-.164 5.544 5.544 0 0 1-1.512-.493v-2.63a5.033 5.033 0 0 0 3.237 1.2c.333 0 .624-.03.872-.09.249-.06.456-.144.623-.25.166-.108.29-.234.373-.38a1.023 1.023 0 0 0-.074-1.089 2.12 2.12 0 0 0-.537-.5 5.597 5.597 0 0 0-.807-.444 27.72 27.72 0 0 0-1.007-.436c-.918-.383-1.602-.852-2.053-1.405-.45-.553-.676-1.222-.676-2.005 0-.614.123-1.141.369-1.582.246-.441.58-.804 1.004-1.089a4.494 4.494 0 0 1 1.47-.629 7.536 7.536 0 0 1 1.77-.201zm-15.113.188h9.563v2.166H9.506v9.646H6.789v-9.646H3.375z" fill="currentColor" /></svg>`,children:(0,n.jsxs)(t.code,{children:[(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`import`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` { Component, ElementRef, signal, viewChild } `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`from`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:` "@angular/core"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`;`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`import`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` { FindBarComponent, injectTextSearch } `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`from`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:` "@sinequa/atomic-angular"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`;`})]}),`
`,(0,n.jsx)(t.span,{className:`line`}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`@`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:`Component`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`({`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`  selector: `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`"my-preview"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`,`})]}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`  imports: [FindBarComponent],`})}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`  template: `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:"`"})]}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`    <find-bar`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`      [(query)]="query"`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`      [(caseSensitive)]="caseSensitive"`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`      [(diacriticSensitive)]="diacriticSensitive"`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`      [search]="search"`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`      (closed)="open.set(false)" />`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`    <iframe #frame title="Document" [src]="url" (load)="onLoad()"></iframe>`})}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:"  `"}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`,`})]}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`})`})}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`export`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:` class`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:` MyPreviewComponent`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` {`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`  private`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:` readonly`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#E36209`,"--shiki-dark":`#FFAB70`},children:` frame`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:` =`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` viewChild.`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:`required`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`<`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:`ElementRef`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`<`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:`HTMLIFrameElement`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`>>(`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`"frame"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`);`})]}),`
`,(0,n.jsx)(t.span,{className:`line`}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`  readonly`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#E36209`,"--shiki-dark":`#FFAB70`},children:` open`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:` =`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:` signal`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`(`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#005CC5`,"--shiki-dark":`#79B8FF`},children:`true`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`);`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`  readonly`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#E36209`,"--shiki-dark":`#FFAB70`},children:` query`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:` =`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:` signal`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`(`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`""`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`);`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`  readonly`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#E36209`,"--shiki-dark":`#FFAB70`},children:` caseSensitive`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:` =`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:` signal`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`(`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#005CC5`,"--shiki-dark":`#79B8FF`},children:`false`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`);`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`  readonly`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#E36209`,"--shiki-dark":`#FFAB70`},children:` diacriticSensitive`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:` =`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:` signal`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`(`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#005CC5`,"--shiki-dark":`#79B8FF`},children:`false`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`);`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`  readonly`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#E36209`,"--shiki-dark":`#FFAB70`},children:` url`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:` =`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:` "about:blank"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`;`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`  private`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:` readonly`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#E36209`,"--shiki-dark":`#FFAB70`},children:` body`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:` =`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:` signal`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`<`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:`Node`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:` |`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#005CC5`,"--shiki-dark":`#79B8FF`},children:` null`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`>(`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#005CC5`,"--shiki-dark":`#79B8FF`},children:`null`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`);`})]}),`
`,(0,n.jsx)(t.span,{className:`line`}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`  readonly`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#E36209`,"--shiki-dark":`#FFAB70`},children:` search`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:` =`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:` injectTextSearch`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`({`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`    root: `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#005CC5`,"--shiki-dark":`#79B8FF`},children:`this`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`.body,`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`    query: `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#005CC5`,"--shiki-dark":`#79B8FF`},children:`this`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`.query,`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`    caseSensitive: `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#005CC5`,"--shiki-dark":`#79B8FF`},children:`this`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`.caseSensitive,`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`    diacriticSensitive: `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#005CC5`,"--shiki-dark":`#79B8FF`},children:`this`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`.diacriticSensitive,`})]}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`  });`})}),`
`,(0,n.jsx)(t.span,{className:`line`}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:`  onLoad`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`() {`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#005CC5`,"--shiki-dark":`#79B8FF`},children:`    this`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`.body.`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:`set`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`(`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#005CC5`,"--shiki-dark":`#79B8FF`},children:`this`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`.`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:`frame`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`().nativeElement.contentDocument?.body `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`??`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#005CC5`,"--shiki-dark":`#79B8FF`},children:` null`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`);`})]}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`  }`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`}`})})]})})})})}),`
`,(0,n.jsxs)(t.p,{children:[`Share the three signals with `,(0,n.jsx)(t.code,{children:`injectTextSearch`}),`: the bar writes them, the search reads them.`]}),`
`,(0,n.jsx)(t.h2,{id:`how-it-works`,children:`How it works`}),`
`,(0,n.jsx)(u,{svg:`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 565.874 360" width="565.874" height="360" style="--bg:var(--color-fd-card);--fg:var(--color-fd-foreground);--line:var(--color-fd-muted-foreground);--accent:var(--color-fd-primary);--muted:var(--color-fd-muted-foreground);--surface:var(--color-fd-secondary);--border:color-mix(in oklab, var(--color-fd-muted-foreground) 70%, var(--color-fd-border))">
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
  <marker id="seq-arrow" markerWidth="8" markerHeight="5" refX="8" refY="2.5" orient="auto-start-reverse">
    <polygon points="0 0, 8 2.5, 0 5" fill="var(--_arrow)" />
  </marker>
  <marker id="seq-arrow-open" markerWidth="8" markerHeight="5" refX="8" refY="2.5" orient="auto-start-reverse">
    <polyline points="0 0, 8 2.5, 0 5" fill="none" stroke="var(--_arrow)" stroke-width="1" />
  </marker>
</defs>
<line class="lifeline" data-actor="U" x1="70" y1="70" x2="70" y2="330" stroke="var(--_line)" stroke-width="0.75" stroke-dasharray="6 4" />
<line class="lifeline" data-actor="B" x1="210" y1="70" x2="210" y2="330" stroke="var(--_line)" stroke-width="0.75" stroke-dasharray="6 4" />
<line class="lifeline" data-actor="S" x1="350" y1="70" x2="350" y2="330" stroke="var(--_line)" stroke-width="0.75" stroke-dasharray="6 4" />
<line class="lifeline" data-actor="D" x1="490" y1="70" x2="490" y2="330" stroke="var(--_line)" stroke-width="0.75" stroke-dasharray="6 4" />
<g class="message" data-from="U" data-to="B" data-label="types in the field" data-line-style="solid" data-arrow-head="filled" data-self="false">
  <line x1="70" y1="90" x2="210" y2="90" stroke="var(--_line)" stroke-width="1" marker-end="url(#seq-arrow)" />
  <text x="140" y="80" font-size="11" text-anchor="middle" font-weight="400" fill="var(--_text-muted)" dy="3.8499999999999996">types in the field</text>
</g>
<g class="message" data-from="B" data-to="S" data-label="query changes, the search waits for a pause" data-line-style="solid" data-arrow-head="filled" data-self="false">
  <line x1="210" y1="130" x2="350" y2="130" stroke="var(--_line)" stroke-width="1" marker-end="url(#seq-arrow)" />
  <text x="280" y="120" font-size="11" text-anchor="middle" font-weight="400" fill="var(--_text-muted)" dy="3.8499999999999996">query changes, the search waits for a pause</text>
</g>
<g class="message" data-from="S" data-to="D" data-label="finds the ranges, paints them, scrolls to the first" data-line-style="solid" data-arrow-head="filled" data-self="false">
  <line x1="350" y1="170" x2="490" y2="170" stroke="var(--_line)" stroke-width="1" marker-end="url(#seq-arrow)" />
  <text x="420" y="160" font-size="11" text-anchor="middle" font-weight="400" fill="var(--_text-muted)" dy="3.8499999999999996">finds the ranges, paints them, scrolls to the first</text>
</g>
<g class="message" data-from="S" data-to="B" data-label="matches, activeIndex, searched, pending" data-line-style="dashed" data-arrow-head="filled" data-self="false">
  <line x1="350" y1="210" x2="210" y2="210" stroke="var(--_line)" stroke-width="1" stroke-dasharray="6 4" marker-end="url(#seq-arrow)" />
  <text x="280" y="200" font-size="11" text-anchor="middle" font-weight="400" fill="var(--_text-muted)" dy="3.8499999999999996">matches, activeIndex, searched, pending</text>
</g>
<g class="message" data-from="U" data-to="B" data-label="Enter" data-line-style="solid" data-arrow-head="filled" data-self="false">
  <line x1="70" y1="250" x2="210" y2="250" stroke="var(--_line)" stroke-width="1" marker-end="url(#seq-arrow)" />
  <text x="140" y="240" font-size="11" text-anchor="middle" font-weight="400" fill="var(--_text-muted)" dy="3.8499999999999996">Enter</text>
</g>
<g class="message" data-from="B" data-to="S" data-label="next(), or refresh() first if the query is still pending" data-line-style="solid" data-arrow-head="filled" data-self="false">
  <line x1="210" y1="290" x2="350" y2="290" stroke="var(--_line)" stroke-width="1" marker-end="url(#seq-arrow)" />
  <text x="280" y="280" font-size="11" text-anchor="middle" font-weight="400" fill="var(--_text-muted)" dy="3.8499999999999996">next(), or refresh() first if the query is still pending</text>
</g>
<g class="actor" data-id="U" data-label="User" data-type="participant">
  <rect x="30" y="30" width="80" height="40" rx="4" ry="4" fill="var(--_node-fill)" stroke="var(--_node-stroke)" stroke-width="1" />
  <text x="70" y="50" font-size="13" text-anchor="middle" font-weight="500" fill="var(--_text)" dy="4.55">User</text>
</g>
<g class="actor" data-id="B" data-label="find-bar" data-type="participant">
  <rect x="170" y="30" width="80" height="40" rx="4" ry="4" fill="var(--_node-fill)" stroke="var(--_node-stroke)" stroke-width="1" />
  <text x="210" y="50" font-size="13" text-anchor="middle" font-weight="500" fill="var(--_text)" dy="4.55">find-bar</text>
</g>
<g class="actor" data-id="S" data-label="TextSearch" data-type="participant">
  <rect x="297.457" y="30" width="105.086" height="40" rx="4" ry="4" fill="var(--_node-fill)" stroke="var(--_node-stroke)" stroke-width="1" />
  <text x="350" y="50" font-size="13" text-anchor="middle" font-weight="500" fill="var(--_text)" dy="4.55">TextSearch</text>
</g>
<g class="actor" data-id="D" data-label="Document" data-type="participant">
  <rect x="444.126" y="30" width="91.748" height="40" rx="4" ry="4" fill="var(--_node-fill)" stroke="var(--_node-stroke)" stroke-width="1" />
  <text x="490" y="50" font-size="13" text-anchor="middle" font-weight="500" fill="var(--_text)" dy="4.55">Document</text>
</g>
</svg>`,chart:`sequenceDiagram
  participant U as User
  participant B as find-bar
  participant S as TextSearch
  participant D as Document
  U->>B: types in the field
  B->>S: query changes, the search waits for a pause
  S->>D: finds the ranges, paints them, scrolls to the first
  S-->>B: matches, activeIndex, searched, pending
  U->>B: Enter
  B->>S: next(), or refresh() first if the query is still pending`}),`
`,(0,n.jsxs)(t.p,{children:[`The counter reads the signals of the search: nothing while the query waits for its debounce, "No results" once a query
was searched without a match, "3 of 12" otherwise, and "5000+" when the search stopped at `,(0,n.jsx)(t.code,{children:`maxMatches`}),`. Enter and the
next button search first, instead of stepping, when the query changed since the last search.`]}),`
`,(0,n.jsx)(t.h2,{id:`recipes`,children:`Recipes`}),`
`,(0,n.jsx)(t.h3,{id:`a-bar-that-cannot-be-closed`,children:`A bar that cannot be closed`}),`
`,(0,n.jsx)(s,{id:`find-bar-always-open`,title:`A bar that stays on screen, off while the document cannot be read`,children:(0,n.jsx)(c,{value:`angular`,children:(0,n.jsx)(n.Fragment,{children:(0,n.jsx)(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-light":`#24292e`,"--shiki-dark":`#e1e4e8`,"--shiki-light-bg":`#fff`,"--shiki-dark-bg":`#24292e`},tabIndex:`0`,title:`my-preview.component.html`,icon:`<svg viewBox="0 0 24 24"><path d="M 6,1 C 4.354992,1 3,2.354992 3,4 v 16 c 0,1.645008 1.354992,3 3,3 h 12 c 1.645008,0 3,-1.354992 3,-3 V 8 7 A 1.0001,1.0001 0 0 0 20.707031,6.2929687 l -5,-5 A 1.0001,1.0001 0 0 0 15,1 h -1 z m 0,2 h 7 v 3 c 0,1.645008 1.354992,3 3,3 h 3 v 11 c 0,0.564129 -0.435871,1 -1,1 H 6 C 5.4358712,21 5,20.564129 5,20 V 4 C 5,3.4358712 5.4358712,3 6,3 Z M 15,3.4140625 18.585937,7 H 16 C 15.435871,7 15,6.5641288 15,6 Z" fill="currentColor" /></svg>`,children:(0,n.jsxs)(t.code,{children:[(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`<`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#22863A`,"--shiki-dark":`#85E89D`},children:`find-bar`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:`  [(query)]`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`=`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`"query"`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:`  [search]`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`=`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`"search"`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:`  [closeable]`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`=`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`"false"`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:`  [disabled]`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`=`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`"!body()"`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:`  [hint]`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`=`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`"body() ? undefined : 'This document cannot be searched from here.'"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` />`})]})]})})})})}),`
`,(0,n.jsxs)(t.p,{children:[`Without `,(0,n.jsx)(t.code,{children:`closeable`}),`, there is no close button and Escape clears the query (it does nothing, and does not stop the key,
when the field is empty). `,(0,n.jsx)(t.code,{children:`hint`}),` says why the bar is off, as text for screen readers and as a tooltip.`]}),`
`,(0,n.jsx)(t.h3,{id:`a-bar-in-a-dialog`,children:`A bar in a dialog`}),`
`,(0,n.jsxs)(t.p,{children:[`Escape in the field closes the bar and stops there, so the dialog around it stays open. Giving the focus back to what
opened the bar is the host's job: do it in the handler of `,(0,n.jsx)(t.code,{children:`closed`}),`.`]}),`
`,(0,n.jsx)(t.h2,{id:`options`,children:`Options`}),`
`,(0,n.jsx)(d,{type:{search:{type:`TextSearch`,description:`Required. The search the bar drives.`},query:{type:`ModelSignal<string>`,default:`""`,description:`What is looked for. Share it with injectTextSearch.`},caseSensitive:{type:`ModelSignal<boolean>`,default:`false`,description:`Whether the case counts. Share it with injectTextSearch.`},diacriticSensitive:{type:`ModelSignal<boolean>`,default:`false`,description:`Whether diacritics count. Share it with injectTextSearch.`},closeable:{type:`boolean`,default:`true`,description:`Shows the close button. Without it, Escape only clears the query.`},disabled:{type:`boolean`,default:`false`,description:`Switches the bar off.`},hint:{type:`string | undefined`,description:`Says why the bar is off: text for screen readers and a tooltip.`},"aria-label":{type:`string | undefined`,default:`translated "Search in document"`,description:`Accessible name of the search region.`}}}),`
`,(0,n.jsxs)(t.p,{children:[`Output: `,(0,n.jsx)(t.code,{children:`closed`}),` (`,(0,n.jsx)(t.code,{children:`OutputEmitterRef<void>`}),`), fired by the close button and by Escape. Methods: `,(0,n.jsx)(t.code,{children:`focus()`}),` (focuses the field
and selects its content), `,(0,n.jsx)(t.code,{children:`next()`}),` and `,(0,n.jsx)(t.code,{children:`previous()`}),`. The texts are translated in the `,(0,n.jsx)(t.code,{children:`find-bar`}),` scope (English, French
and German).`]}),`
`,(0,n.jsx)(t.h2,{id:`accessibility`,children:`Accessibility`}),`
`,(0,n.jsxs)(t.ul,{children:[`
`,(0,n.jsxs)(t.li,{children:[`The bar is a `,(0,n.jsx)(t.code,{children:`role="search"`}),` landmark named by `,(0,n.jsx)(t.code,{children:`aria-label`}),`, and the field has its own accessible name.`]}),`
`,(0,n.jsxs)(t.li,{children:[`The counter is a polite `,(0,n.jsx)(t.code,{children:`role="status"`}),` live region that stays in the DOM, so a result announced after the first
search is read.`]}),`
`,(0,n.jsxs)(t.li,{children:[`"Aa" and "é" are `,(0,n.jsx)(t.code,{children:`Toggle`}),`s of a multi `,(0,n.jsx)(t.code,{children:`ToggleGroup`}),` (`,(0,n.jsx)(t.code,{children:`aria-pressed`}),`, translated `,(0,n.jsx)(t.code,{children:`aria-label`}),`).`]}),`
`,(0,n.jsxs)(t.li,{children:[`Icon buttons carry an `,(0,n.jsx)(t.code,{children:`aria-label`}),` and a tooltip; the key (Enter, Shift+Enter, Esc) is added to the tooltip only where a
keyboard is available.`]}),`
`,(0,n.jsx)(t.li,{children:`On a touch screen the buttons are 44 px high and the field is 16 px.`}),`
`]}),`
`,(0,n.jsx)(t.h2,{id:`pitfalls`,children:`Pitfalls`}),`
`,(0,n.jsxs)(i,{children:[(0,n.jsx)(r,{title:`Typing does nothing`,children:(0,n.jsxs)(t.p,{children:[`The `,(0,n.jsx)(t.code,{children:`query`}),` of the bar is not the `,(0,n.jsx)(t.code,{children:`query`}),` of the search: both must be the same signal, passed as `,(0,n.jsx)(t.code,{children:`[(query)]`}),` to the bar
and as `,(0,n.jsx)(t.code,{children:`query`}),` to `,(0,n.jsx)(t.code,{children:`injectTextSearch`}),`. The same goes for `,(0,n.jsx)(t.code,{children:`caseSensitive`}),` and `,(0,n.jsx)(t.code,{children:`diacriticSensitive`}),`.`]})}),(0,n.jsx)(r,{title:`The counter stays empty`,children:(0,n.jsxs)(t.p,{children:[`It shows nothing until a non-empty query has been searched, and while a changed query waits for its debounce. A `,(0,n.jsx)(t.code,{children:`root`}),`
that is still `,(0,n.jsx)(t.code,{children:`null`}),` (a frame that has not loaded, a document from another origin) searches nothing.`]})})]}),`
`,(0,n.jsx)(t.h2,{id:`whats-next`,children:`What's next`}),`
`,(0,n.jsxs)(o,{children:[(0,n.jsx)(a,{title:`injectTextSearch`,href:`/atomic-angular/preview/inject-text-search`,children:(0,n.jsx)(t.p,{children:`The search and the painting this bar drives.`})}),(0,n.jsx)(a,{title:`Preview Content`,href:`/atomic-angular/preview/preview-content`,children:(0,n.jsx)(t.p,{children:`The preview surface a find bar usually sits above.`})})]})]})}function c(e={}){let{wrapper:t}=e.components||{};return t?(0,n.jsx)(t,{...e,children:(0,n.jsx)(s,{...e})}):s(e)}function l(e,t){throw Error(`Expected `+(t?`component`:`object`)+" `"+e+"` to be defined: you likely forgot to import, pass, or provide it.")}export{i as _markdown,c as default,r as frontmatter,a as structuredData,o as toc};