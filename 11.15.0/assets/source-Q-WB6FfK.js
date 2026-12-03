import{r as e}from"./rolldown-runtime-XKyaHtl9.js";import{t}from"./jsx-runtime-LKYXHABd.js";var n=e(t()),r={title:`Infinite Scroll & Overflow`,description:`Two small layout directives with no visual output of their own — load more when an element enters the viewport, and count how many items actually fit before a "more" trigger.`,icon:`MoveVertical`},i=`

Neither directive renders anything: \`InfinityScrollDirective\` fires an event when its host becomes visible,
and the \`overflowManager\` family hides whichever items do not fit and reports how many do.

## Infinite scroll [#infinite-scroll]

<CodeSample id="infinite-scroll-basic" title="Loading more results near the bottom">
  <Lang value="angular">
    \`\`\`ts title="results-list.component.ts"
    import { Component } from "@angular/core";
    import { InfinityScrollDirective } from "@sinequa/atomic-angular";

    @Component({
      selector: "results-list",
      imports: [InfinityScrollDirective],
      template: \`<div infinity-scroll (onScroll)="loadMore()"></div>\`,
    })
    export class ResultsListComponent {
      protected loadMore() {
        /* ... */
      }
    }
    \`\`\`
  </Lang>
</CodeSample>

Built on \`IntersectionObserver\`: \`onScroll\` fires once the host element enters the viewport, typically a thin
sentinel \`<div>\` placed at the end of a list.

<TypeTable
  type="{
  &#x22;scroll-options&#x22;: {
    type: &#x22;IntersectionObserverInit&#x22;,
    default: &#x22;{ root: null }&#x22;,
    description: &#x22;Options of the underlying IntersectionObserver (e.g. { rootMargin: '200px' }). Read once, when the observer is created after the first render.&#x22;,
  },
  onScroll: { type: &#x22;OutputEmitterRef<void>&#x22;, description: &#x22;Emitted when the host becomes visible in the viewport.&#x22; },
}"
/>

## Overflow manager [#overflow-manager]

Three directives working together: \`overflowManager\` on the container, \`overflowItem\` on each candidate item,
and \`overflowStop\` on the trigger whose space must always stay clear (a "+N more" button, typically).

<CodeSample id="overflow-manager-basic" title="Counting how many tags fit">
  <Lang value="angular">
    \`\`\`ts title="tag-row.component.ts"
    import { Component } from "@angular/core";
    import { OverflowItemDirective, OverflowManagerDirective, OverflowStopDirective } from "@sinequa/atomic-angular";

    @Component({
      selector: "tag-row",
      imports: [OverflowManagerDirective, OverflowItemDirective, OverflowStopDirective],
      template: \`
        <div class="flex gap-2" overflowManager (count)="onCount($event)">
          <ul>
            @for (item of tags; track item) {
              <li overflowItem>{{ item }}</li>
            }
          </ul>
          <div overflowStop>more…</div>
        </div>
      \`,
    })
    export class TagRowComponent {
      protected readonly tags = ["alpha", "beta", "gamma", "delta", "epsilon"];

      protected onCount(count: number) {
        console.log(\`\${count} tag(s) fit\`);
      }
    }
    \`\`\`
  </Lang>
</CodeSample>

The boundary measured is the container's own content edge, not the stop element's position — which keeps the
measurement correct even inside a flex layout, since nothing depends on a sibling staying where expected. The
stop element's *size* is reserved only once not every item fits (unless \`reserveStop\` forces it to always be
reserved), so the last visible item never overlaps the trigger.

<TypeTable
  type="{
  target: { type: &#x22;ElementRef | undefined&#x22;, description: &#x22;Element to observe for resize. Defaults to the host itself.&#x22; },
  margin: { type: &#x22;number&#x22;, default: &#x22;4&#x22;, description: &#x22;Slack subtracted from the container's content edge, in pixels — not a CSS length string.&#x22; },
  direction: { type: '&#x22;horizontal&#x22; | &#x22;vertical&#x22;', default: '&#x22;horizontal&#x22;' },
  reserveStop: {
    type: &#x22;boolean&#x22;,
    default: &#x22;false&#x22;,
    description: &#x22;Always reserve the stop element's space, even when every item fits — for a trigger that stays permanently visible.&#x22;,
  },
  count: { type: &#x22;OutputEmitterRef<number>&#x22;, description: &#x22;Number of items that fit, debounced.&#x22; },
}"
/>

## Pitfalls [#pitfalls]

<Accordions>
  <Accordion title="infinityScroll doesn't register in the template">
    The selector is the kebab-case attribute \`[infinity-scroll]\` (and the class is \`InfinityScrollDirective&#x60;,
    spelled with &#x2A;*"Infinity"**, not "Infinite") — \`<div infinity-scroll (onScroll)="...">\`, not a camelCase
    \`infinityScroll\` binding.
  </Accordion>

  <Accordion title="margin=&#x22;4px&#x22; fails to compile, or has no visible effect">
    \`margin\` is a plain \`number\` of pixels, consumed directly in a \`getBoundingClientRect()\`-based calculation —
    not a CSS length string. Pass \`[margin]="8"\`, never \`margin="8px"\`.
  </Accordion>

  <Accordion title="Items don't recount after the container is resized, when overflowManager is a host directive">
    \`overflowManager\` needs direct DOM access and cannot be used through \`hostDirectives\` — wrap it in an
    \`ng-container\` with an explicit \`[target]\` pointing at the real container element instead.
  </Accordion>

  <Accordion title="Every item stays visible after translations load, ignoring their new (wider) text">
    \`overflowManager\` recounts when the container resizes or an individual item's size changes, but a Transloco
    translation load does not itself resize anything if it fires before layout — debounce
    \`TranslocoService.events$\` and call the directive's own \`countItems()\` (via \`viewChild\`) once the language
    actually finishes loading.
  </Accordion>
</Accordions>

## What's next [#whats-next]

<Cards>
  <Card title="Getting started" href="/atomic-angular/start">
    Back to the beginning, if you have not read it yet.
  </Card>
</Cards>
`,a={contents:[{heading:void 0,content:"Neither directive renders anything: `InfinityScrollDirective` fires an event when its host becomes visible,\nand the `overflowManager` family hides whichever items do not fit and reports how many do."},{heading:`infinite-scroll`,content:"Built on `IntersectionObserver`: `onScroll` fires once the host element enters the viewport, typically a thin\nsentinel `<div>` placed at the end of a list."},{heading:`infinite-scroll`,content:`<TypeTable
  type="{
  &#x22;scroll-options&#x22;: {
    type: &#x22;IntersectionObserverInit&#x22;,
    default: &#x22;{ root: null }&#x22;,
    description: &#x22;Options of the underlying IntersectionObserver (e.g. { rootMargin: '200px' }). Read once, when the observer is created after the first render.&#x22;,
  },
  onScroll: { type: &#x22;OutputEmitterRef<void>&#x22;, description: &#x22;Emitted when the host becomes visible in the viewport.&#x22; },
}"
/>`},{heading:`overflow-manager`,content:'Three directives working together: `overflowManager` on the container, `overflowItem` on each candidate item,\nand `overflowStop` on the trigger whose space must always stay clear (a "+N more" button, typically).'},{heading:`overflow-manager`,content:`The boundary measured is the container's own content edge, not the stop element's position — which keeps the
measurement correct even inside a flex layout, since nothing depends on a sibling staying where expected. The
stop element's *size* is reserved only once not every item fits (unless \`reserveStop\` forces it to always be
reserved), so the last visible item never overlaps the trigger.`},{heading:`overflow-manager`,content:`<TypeTable
  type="{
  target: { type: &#x22;ElementRef | undefined&#x22;, description: &#x22;Element to observe for resize. Defaults to the host itself.&#x22; },
  margin: { type: &#x22;number&#x22;, default: &#x22;4&#x22;, description: &#x22;Slack subtracted from the container's content edge, in pixels — not a CSS length string.&#x22; },
  direction: { type: '&#x22;horizontal&#x22; | &#x22;vertical&#x22;', default: '&#x22;horizontal&#x22;' },
  reserveStop: {
    type: &#x22;boolean&#x22;,
    default: &#x22;false&#x22;,
    description: &#x22;Always reserve the stop element's space, even when every item fits — for a trigger that stays permanently visible.&#x22;,
  },
  count: { type: &#x22;OutputEmitterRef<number>&#x22;, description: &#x22;Number of items that fit, debounced.&#x22; },
}"
/>`},{heading:`pitfalls`,content:'The selector is the kebab-case attribute `[infinity-scroll]` (and the class is `InfinityScrollDirective&#x60;,\nspelled with &#x2A;*"Infinity"**, not "Infinite") — `<div infinity-scroll (onScroll)="...">`, not a camelCase\n`infinityScroll` binding.'},{heading:`pitfalls`,content:'`margin` is a plain `number` of pixels, consumed directly in a `getBoundingClientRect()`-based calculation —\nnot a CSS length string. Pass `[margin]="8"`, never `margin="8px"`.'},{heading:`pitfalls`,content:"`overflowManager` needs direct DOM access and cannot be used through `hostDirectives` — wrap it in an\n`ng-container` with an explicit `[target]` pointing at the real container element instead."},{heading:`pitfalls`,content:"`overflowManager` recounts when the container resizes or an individual item's size changes, but a Transloco\ntranslation load does not itself resize anything if it fires before layout — debounce\n`TranslocoService.events$` and call the directive's own `countItems()` (via `viewChild`) once the language\nactually finishes loading."},{heading:`whats-next`,content:`Back to the beginning, if you have not read it yet.`}],headings:[{id:`infinite-scroll`,content:`Infinite scroll`},{id:`overflow-manager`,content:`Overflow manager`},{id:`pitfalls`,content:`Pitfalls`},{id:`whats-next`,content:`What's next`}]},o=[{depth:2,url:`#infinite-scroll`,title:(0,n.jsx)(n.Fragment,{children:`Infinite scroll`})},{depth:2,url:`#overflow-manager`,title:(0,n.jsx)(n.Fragment,{children:`Overflow manager`})},{depth:2,url:`#pitfalls`,title:(0,n.jsx)(n.Fragment,{children:`Pitfalls`})},{depth:2,url:`#whats-next`,title:(0,n.jsx)(n.Fragment,{children:`What's next`})}];function s(e){let t={code:`code`,em:`em`,h2:`h2`,p:`p`,pre:`pre`,span:`span`,strong:`strong`,...e.components},{Accordion:r,Accordions:i,Card:a,Cards:o,CodeSample:s,Lang:c,TypeTable:u}=t;return r||l(`Accordion`,!0),i||l(`Accordions`,!0),a||l(`Card`,!0),o||l(`Cards`,!0),s||l(`CodeSample`,!0),c||l(`Lang`,!0),u||l(`TypeTable`,!0),(0,n.jsxs)(n.Fragment,{children:[(0,n.jsxs)(t.p,{children:[`Neither directive renders anything: `,(0,n.jsx)(t.code,{children:`InfinityScrollDirective`}),` fires an event when its host becomes visible,
and the `,(0,n.jsx)(t.code,{children:`overflowManager`}),` family hides whichever items do not fit and reports how many do.`]}),`
`,(0,n.jsx)(t.h2,{id:`infinite-scroll`,children:`Infinite scroll`}),`
`,(0,n.jsx)(s,{id:`infinite-scroll-basic`,title:`Loading more results near the bottom`,children:(0,n.jsx)(c,{value:`angular`,children:(0,n.jsx)(n.Fragment,{children:(0,n.jsx)(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-light":`#24292e`,"--shiki-dark":`#e1e4e8`,"--shiki-light-bg":`#fff`,"--shiki-dark-bg":`#24292e`},tabIndex:`0`,title:`results-list.component.ts`,icon:`<svg viewBox="0 0 24 24"><path d="M1.125 0C.502 0 0 .502 0 1.125v21.75C0 23.498.502 24 1.125 24h21.75c.623 0 1.125-.502 1.125-1.125V1.125C24 .502 23.498 0 22.875 0zm17.363 9.75c.612 0 1.154.037 1.627.111a6.38 6.38 0 0 1 1.306.34v2.458a3.95 3.95 0 0 0-.643-.361 5.093 5.093 0 0 0-.717-.26 5.453 5.453 0 0 0-1.426-.2c-.3 0-.573.028-.819.086a2.1 2.1 0 0 0-.623.242c-.17.104-.3.229-.393.374a.888.888 0 0 0-.14.49c0 .196.053.373.156.529.104.156.252.304.443.444s.423.276.696.41c.273.135.582.274.926.416.47.197.892.407 1.266.628.374.222.695.473.963.753.268.279.472.598.614.957.142.359.214.776.214 1.253 0 .657-.125 1.21-.373 1.656a3.033 3.033 0 0 1-1.012 1.085 4.38 4.38 0 0 1-1.487.596c-.566.12-1.163.18-1.79.18a9.916 9.916 0 0 1-1.84-.164 5.544 5.544 0 0 1-1.512-.493v-2.63a5.033 5.033 0 0 0 3.237 1.2c.333 0 .624-.03.872-.09.249-.06.456-.144.623-.25.166-.108.29-.234.373-.38a1.023 1.023 0 0 0-.074-1.089 2.12 2.12 0 0 0-.537-.5 5.597 5.597 0 0 0-.807-.444 27.72 27.72 0 0 0-1.007-.436c-.918-.383-1.602-.852-2.053-1.405-.45-.553-.676-1.222-.676-2.005 0-.614.123-1.141.369-1.582.246-.441.58-.804 1.004-1.089a4.494 4.494 0 0 1 1.47-.629 7.536 7.536 0 0 1 1.77-.201zm-15.113.188h9.563v2.166H9.506v9.646H6.789v-9.646H3.375z" fill="currentColor" /></svg>`,children:(0,n.jsxs)(t.code,{children:[(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`import`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` { Component } `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`from`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:` "@angular/core"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`;`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`import`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` { InfinityScrollDirective } `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`from`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:` "@sinequa/atomic-angular"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`;`})]}),`
`,(0,n.jsx)(t.span,{className:`line`}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`@`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:`Component`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`({`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`  selector: `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`"results-list"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`,`})]}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`  imports: [InfinityScrollDirective],`})}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`  template: `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:'`<div infinity-scroll (onScroll)="loadMore()"></div>`'}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`,`})]}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`})`})}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`export`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:` class`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:` ResultsListComponent`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` {`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`  protected`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:` loadMore`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`() {`})]}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#6A737D`,"--shiki-dark":`#6A737D`},children:`    /* ... */`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`  }`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`}`})})]})})})})}),`
`,(0,n.jsxs)(t.p,{children:[`Built on `,(0,n.jsx)(t.code,{children:`IntersectionObserver`}),`: `,(0,n.jsx)(t.code,{children:`onScroll`}),` fires once the host element enters the viewport, typically a thin
sentinel `,(0,n.jsx)(t.code,{children:`<div>`}),` placed at the end of a list.`]}),`
`,(0,n.jsx)(u,{type:{"scroll-options":{type:`IntersectionObserverInit`,default:`{ root: null }`,description:`Options of the underlying IntersectionObserver (e.g. { rootMargin: '200px' }). Read once, when the observer is created after the first render.`},onScroll:{type:`OutputEmitterRef<void>`,description:`Emitted when the host becomes visible in the viewport.`}}}),`
`,(0,n.jsx)(t.h2,{id:`overflow-manager`,children:`Overflow manager`}),`
`,(0,n.jsxs)(t.p,{children:[`Three directives working together: `,(0,n.jsx)(t.code,{children:`overflowManager`}),` on the container, `,(0,n.jsx)(t.code,{children:`overflowItem`}),` on each candidate item,
and `,(0,n.jsx)(t.code,{children:`overflowStop`}),` on the trigger whose space must always stay clear (a "+N more" button, typically).`]}),`
`,(0,n.jsx)(s,{id:`overflow-manager-basic`,title:`Counting how many tags fit`,children:(0,n.jsx)(c,{value:`angular`,children:(0,n.jsx)(n.Fragment,{children:(0,n.jsx)(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-light":`#24292e`,"--shiki-dark":`#e1e4e8`,"--shiki-light-bg":`#fff`,"--shiki-dark-bg":`#24292e`},tabIndex:`0`,title:`tag-row.component.ts`,icon:`<svg viewBox="0 0 24 24"><path d="M1.125 0C.502 0 0 .502 0 1.125v21.75C0 23.498.502 24 1.125 24h21.75c.623 0 1.125-.502 1.125-1.125V1.125C24 .502 23.498 0 22.875 0zm17.363 9.75c.612 0 1.154.037 1.627.111a6.38 6.38 0 0 1 1.306.34v2.458a3.95 3.95 0 0 0-.643-.361 5.093 5.093 0 0 0-.717-.26 5.453 5.453 0 0 0-1.426-.2c-.3 0-.573.028-.819.086a2.1 2.1 0 0 0-.623.242c-.17.104-.3.229-.393.374a.888.888 0 0 0-.14.49c0 .196.053.373.156.529.104.156.252.304.443.444s.423.276.696.41c.273.135.582.274.926.416.47.197.892.407 1.266.628.374.222.695.473.963.753.268.279.472.598.614.957.142.359.214.776.214 1.253 0 .657-.125 1.21-.373 1.656a3.033 3.033 0 0 1-1.012 1.085 4.38 4.38 0 0 1-1.487.596c-.566.12-1.163.18-1.79.18a9.916 9.916 0 0 1-1.84-.164 5.544 5.544 0 0 1-1.512-.493v-2.63a5.033 5.033 0 0 0 3.237 1.2c.333 0 .624-.03.872-.09.249-.06.456-.144.623-.25.166-.108.29-.234.373-.38a1.023 1.023 0 0 0-.074-1.089 2.12 2.12 0 0 0-.537-.5 5.597 5.597 0 0 0-.807-.444 27.72 27.72 0 0 0-1.007-.436c-.918-.383-1.602-.852-2.053-1.405-.45-.553-.676-1.222-.676-2.005 0-.614.123-1.141.369-1.582.246-.441.58-.804 1.004-1.089a4.494 4.494 0 0 1 1.47-.629 7.536 7.536 0 0 1 1.77-.201zm-15.113.188h9.563v2.166H9.506v9.646H6.789v-9.646H3.375z" fill="currentColor" /></svg>`,children:(0,n.jsxs)(t.code,{children:[(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`import`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` { Component } `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`from`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:` "@angular/core"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`;`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`import`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` { OverflowItemDirective, OverflowManagerDirective, OverflowStopDirective } `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`from`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:` "@sinequa/atomic-angular"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`;`})]}),`
`,(0,n.jsx)(t.span,{className:`line`}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`@`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:`Component`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`({`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`  selector: `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`"tag-row"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`,`})]}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`  imports: [OverflowManagerDirective, OverflowItemDirective, OverflowStopDirective],`})}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`  template: `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:"`"})]}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`    <div class="flex gap-2" overflowManager (count)="onCount($event)">`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`      <ul>`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`        @for (item of tags; track item) {`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`          <li overflowItem>{{ item }}</li>`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`        }`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`      </ul>`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`      <div overflowStop>more…</div>`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`    </div>`})}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:"  `"}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`,`})]}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`})`})}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`export`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:` class`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:` TagRowComponent`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` {`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`  protected`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:` readonly`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#E36209`,"--shiki-dark":`#FFAB70`},children:` tags`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:` =`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` [`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`"alpha"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`, `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`"beta"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`, `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`"gamma"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`, `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`"delta"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`, `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`"epsilon"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`];`})]}),`
`,(0,n.jsx)(t.span,{className:`line`}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`  protected`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:` onCount`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`(`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#E36209`,"--shiki-dark":`#FFAB70`},children:`count`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`:`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#005CC5`,"--shiki-dark":`#79B8FF`},children:` number`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`) {`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`    console.`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:`log`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`(`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:"`${"}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`count`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:"} tag(s) fit`"}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`);`})]}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`  }`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`}`})})]})})})})}),`
`,(0,n.jsxs)(t.p,{children:[`The boundary measured is the container's own content edge, not the stop element's position — which keeps the
measurement correct even inside a flex layout, since nothing depends on a sibling staying where expected. The
stop element's `,(0,n.jsx)(t.em,{children:`size`}),` is reserved only once not every item fits (unless `,(0,n.jsx)(t.code,{children:`reserveStop`}),` forces it to always be
reserved), so the last visible item never overlaps the trigger.`]}),`
`,(0,n.jsx)(u,{type:{target:{type:`ElementRef | undefined`,description:`Element to observe for resize. Defaults to the host itself.`},margin:{type:`number`,default:`4`,description:`Slack subtracted from the container's content edge, in pixels — not a CSS length string.`},direction:{type:`"horizontal" | "vertical"`,default:`"horizontal"`},reserveStop:{type:`boolean`,default:`false`,description:`Always reserve the stop element's space, even when every item fits — for a trigger that stays permanently visible.`},count:{type:`OutputEmitterRef<number>`,description:`Number of items that fit, debounced.`}}}),`
`,(0,n.jsx)(t.h2,{id:`pitfalls`,children:`Pitfalls`}),`
`,(0,n.jsxs)(i,{children:[(0,n.jsx)(r,{title:`infinityScroll doesn't register in the template`,children:(0,n.jsxs)(t.p,{children:[`The selector is the kebab-case attribute `,(0,n.jsx)(t.code,{children:`[infinity-scroll]`}),` (and the class is `,(0,n.jsx)(t.code,{children:`InfinityScrollDirective`}),`,
spelled with `,(0,n.jsx)(t.strong,{children:`"Infinity"`}),`, not "Infinite") — `,(0,n.jsx)(t.code,{children:`<div infinity-scroll (onScroll)="...">`}),`, not a camelCase
`,(0,n.jsx)(t.code,{children:`infinityScroll`}),` binding.`]})}),(0,n.jsx)(r,{title:`margin="4px" fails to compile, or has no visible effect`,children:(0,n.jsxs)(t.p,{children:[(0,n.jsx)(t.code,{children:`margin`}),` is a plain `,(0,n.jsx)(t.code,{children:`number`}),` of pixels, consumed directly in a `,(0,n.jsx)(t.code,{children:`getBoundingClientRect()`}),`-based calculation —
not a CSS length string. Pass `,(0,n.jsx)(t.code,{children:`[margin]="8"`}),`, never `,(0,n.jsx)(t.code,{children:`margin="8px"`}),`.`]})}),(0,n.jsx)(r,{title:`Items don't recount after the container is resized, when overflowManager is a host directive`,children:(0,n.jsxs)(t.p,{children:[(0,n.jsx)(t.code,{children:`overflowManager`}),` needs direct DOM access and cannot be used through `,(0,n.jsx)(t.code,{children:`hostDirectives`}),` — wrap it in an
`,(0,n.jsx)(t.code,{children:`ng-container`}),` with an explicit `,(0,n.jsx)(t.code,{children:`[target]`}),` pointing at the real container element instead.`]})}),(0,n.jsx)(r,{title:`Every item stays visible after translations load, ignoring their new (wider) text`,children:(0,n.jsxs)(t.p,{children:[(0,n.jsx)(t.code,{children:`overflowManager`}),` recounts when the container resizes or an individual item's size changes, but a Transloco
translation load does not itself resize anything if it fires before layout — debounce
`,(0,n.jsx)(t.code,{children:`TranslocoService.events$`}),` and call the directive's own `,(0,n.jsx)(t.code,{children:`countItems()`}),` (via `,(0,n.jsx)(t.code,{children:`viewChild`}),`) once the language
actually finishes loading.`]})})]}),`
`,(0,n.jsx)(t.h2,{id:`whats-next`,children:`What's next`}),`
`,(0,n.jsx)(o,{children:(0,n.jsx)(a,{title:`Getting started`,href:`/atomic-angular/start`,children:(0,n.jsx)(t.p,{children:`Back to the beginning, if you have not read it yet.`})})})]})}function c(e={}){let{wrapper:t}=e.components||{};return t?(0,n.jsx)(t,{...e,children:(0,n.jsx)(s,{...e})}):s(e)}function l(e,t){throw Error(`Expected `+(t?`component`:`object`)+" `"+e+"` to be defined: you likely forgot to import, pass, or provide it.")}export{i as _markdown,c as default,r as frontmatter,a as structuredData,o as toc};