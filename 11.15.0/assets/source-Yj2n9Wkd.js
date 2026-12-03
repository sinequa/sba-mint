import{r as e}from"./rolldown-runtime-XKyaHtl9.js";import{t}from"./jsx-runtime-LKYXHABd.js";var n=e(t()),r={title:`Floating panel`,description:`injectFloatingPanel keeps a popup — a combobox's list, a submenu — under or beside an anchor with Floating UI, as wide as the anchor on request and in the top layer above a dialog.`,icon:`PanelTop`},i=`

\`injectFloatingPanel()\` positions a panel against an anchor with Floating UI. It is what \`Select\`, \`Autocomplete\`,
\`SubMenu\` and a combobox's popup in general need, and what each of them used to write by hand: wait for the panel and the
anchor, follow them with \`autoUpdate\`, compute the position, write \`left\` and \`top\`, stop on destroy. For a panel opened by
a button and light-dismissed, [\`PopoverDirective\`](/galactik/overlay/popover) is enough; reach for this one when the anchor is not the
trigger, the panel is created later (a combobox renders its popup when it opens), or it must not close on an outside press.

## Minimal example [#minimal-example]

<CodeSample id="floating-panel-basic" title="A panel under a field, as wide as it">
  <Lang value="angular">
    \`\`\`ts title="sample.component.ts"
    import { Component, ElementRef, signal, viewChild } from "@angular/core";
    import { injectFloatingPanel } from "@sinequa/galactik";

    @Component({
      selector: "sample-component",
      template: \`
        <button #anchor type="button" (click)="open.set(!open())">Open</button>
        @if (open()) {
          <div #panel class="fixed z-50 rounded border bg-white p-3 shadow">Hung from the button.</div>
        }
      \`,
    })
    export class SampleComponent {
      protected readonly open = signal(true);
      private readonly anchor = viewChild<ElementRef<HTMLElement>>("anchor");
      private readonly panel = viewChild<ElementRef<HTMLElement>>("panel");

      constructor() {
        injectFloatingPanel({
          panel: () => this.panel()?.nativeElement,
          anchor: () => this.anchor()?.nativeElement,
          matchAnchorWidth: true,
        });
      }
    }
    \`\`\`
  </Lang>
</CodeSample>

## How it works [#how-it-works]

* **The panel must be \`position: fixed\`**, as a class on it: it is then never in flow, not even on the frame it is created.
  Floating UI answers in viewport coordinates; without \`fixed\` they would be relative to the offset parent and the panel
  would drift by the page's scroll.
* **It is hidden until placed.** The panel is \`visibility: hidden\` until its first position is computed, so it never
  paints for a frame in the corner of the page.
* **It may come and go.** \`panel\` and \`anchor\` are signal reads: the panel is positioned each time it appears, and the
  \`autoUpdate\` of the previous one is stopped.
* **\`topLayer\`** makes the panel a manual popover (\`popover="manual"\` and \`showPopover()\`): it goes above a \`<dialog>\`
  and outside the clipping of every ancestor, and is hidden again when it goes away. Without it, a modal dialog clips what
  overflows its own box.

## Options [#options]

<TypeTable
  type="{
  panel: { type: &#x22;() => HTMLElement | null | undefined&#x22;, description: &#x22;Required. The panel; a signal read — it may appear and disappear.&#x22; },
  anchor: { type: &#x22;() => HTMLElement | null | undefined&#x22;, description: &#x22;Required. The element the panel hangs from: the field box, a trigger, the parent item of a submenu.&#x22; },
  placement: { type: &#x22;Placement | (() => Placement)&#x22;, default: '&#x22;bottom-start&#x22;', description: &#x22;Any Floating UI placement; it flips and shifts when the room runs out.&#x22; },
  flip: { type: &#x22;boolean | (() => boolean)&#x22;, default: &#x22;true&#x22;, description: &#x22;Flips the panel to the opposite side when it does not fit. Turn it off to keep the panel on the requested side.&#x22; },
  offset: { type: &#x22;number&#x22;, default: &#x22;4&#x22;, description: &#x22;Distance from the anchor, in pixels.&#x22; },
  padding: { type: &#x22;number&#x22;, default: &#x22;8&#x22;, description: &#x22;Margin kept from the viewport edges when the panel is shifted back in.&#x22; },
  anchorWidthVariable: { type: &#x22;string&#x22;, description: 'A CSS custom property (&#x22;--select-trigger-w&#x22;) that receives the anchor\\'s width, for the panel\\'s own CSS.' },
  matchAnchorWidth: { type: &#x22;boolean | (() => boolean)&#x22;, default: &#x22;false&#x22;, description: &#x22;Gives the panel the width of the anchor (an inline width).&#x22; },
  topLayer: { type: &#x22;boolean | (() => boolean)&#x22;, default: &#x22;false&#x22;, description: &#x22;Puts the panel in the browser's top layer, above a dialog.&#x22; },
  afterPosition: { type: &#x22;(anchor: HTMLElement, panel: HTMLElement) => void&#x22;, description: &#x22;Runs after each position update.&#x22; },
}"
/>

## Pitfalls [#pitfalls]

<Accordions>
  <Accordion title="The panel appears at the corner of the page, or drifts when the page scrolls">
    It is not \`position: fixed\`. Put \`fixed\` in the panel's class: the helper writes viewport coordinates and relies on it.
  </Accordion>

  <Accordion title="The panel is cut by a dialog or by an ancestor with overflow hidden">
    Turn on \`topLayer\`. A \`fixed\` panel escapes an ancestor's \`overflow\`, but a modal \`<dialog>\` and a \`transform\`ed ancestor
    still clip or re-anchor it; the top layer is above all of them.
  </Accordion>

  <Accordion title="Calling it outside a constructor throws">
    It creates an \`afterRenderEffect\`, which needs an injection context: call it from the constructor (or a field initializer)
    of the component that owns the panel.
  </Accordion>
</Accordions>

## What's next [#whats-next]

<Cards>
  <Card title="Popover" href="/galactik/overlay/popover">
    The directive for a panel opened by a button and light-dismissed.
  </Card>

  <Card title="Menu" href="/galactik/overlay/menu">
    Its submenus are positioned with this helper.
  </Card>
</Cards>
`,a={contents:[{heading:void 0,content:"`injectFloatingPanel()` positions a panel against an anchor with Floating UI. It is what `Select`, `Autocomplete`,\n`SubMenu` and a combobox's popup in general need, and what each of them used to write by hand: wait for the panel and the\nanchor, follow them with `autoUpdate`, compute the position, write `left` and `top`, stop on destroy. For a panel opened by\na button and light-dismissed, `PopoverDirective` is enough; reach for this one when the anchor is not the\ntrigger, the panel is created later (a combobox renders its popup when it opens), or it must not close on an outside press."},{heading:`how-it-works`,content:"**The panel must be `position: fixed`**, as a class on it: it is then never in flow, not even on the frame it is created.\nFloating UI answers in viewport coordinates; without `fixed` they would be relative to the offset parent and the panel\nwould drift by the page's scroll."},{heading:`how-it-works`,content:"**It is hidden until placed.** The panel is `visibility: hidden` until its first position is computed, so it never\npaints for a frame in the corner of the page."},{heading:`how-it-works`,content:"**It may come and go.** `panel` and `anchor` are signal reads: the panel is positioned each time it appears, and the\n`autoUpdate` of the previous one is stopped."},{heading:`how-it-works`,content:'**`topLayer`** makes the panel a manual popover (`popover="manual"` and `showPopover()`): it goes above a `<dialog>`\nand outside the clipping of every ancestor, and is hidden again when it goes away. Without it, a modal dialog clips what\noverflows its own box.'},{heading:`options`,content:`<TypeTable
  type="{
  panel: { type: &#x22;() => HTMLElement | null | undefined&#x22;, description: &#x22;Required. The panel; a signal read — it may appear and disappear.&#x22; },
  anchor: { type: &#x22;() => HTMLElement | null | undefined&#x22;, description: &#x22;Required. The element the panel hangs from: the field box, a trigger, the parent item of a submenu.&#x22; },
  placement: { type: &#x22;Placement | (() => Placement)&#x22;, default: '&#x22;bottom-start&#x22;', description: &#x22;Any Floating UI placement; it flips and shifts when the room runs out.&#x22; },
  flip: { type: &#x22;boolean | (() => boolean)&#x22;, default: &#x22;true&#x22;, description: &#x22;Flips the panel to the opposite side when it does not fit. Turn it off to keep the panel on the requested side.&#x22; },
  offset: { type: &#x22;number&#x22;, default: &#x22;4&#x22;, description: &#x22;Distance from the anchor, in pixels.&#x22; },
  padding: { type: &#x22;number&#x22;, default: &#x22;8&#x22;, description: &#x22;Margin kept from the viewport edges when the panel is shifted back in.&#x22; },
  anchorWidthVariable: { type: &#x22;string&#x22;, description: 'A CSS custom property (&#x22;--select-trigger-w&#x22;) that receives the anchor\\'s width, for the panel\\'s own CSS.' },
  matchAnchorWidth: { type: &#x22;boolean | (() => boolean)&#x22;, default: &#x22;false&#x22;, description: &#x22;Gives the panel the width of the anchor (an inline width).&#x22; },
  topLayer: { type: &#x22;boolean | (() => boolean)&#x22;, default: &#x22;false&#x22;, description: &#x22;Puts the panel in the browser's top layer, above a dialog.&#x22; },
  afterPosition: { type: &#x22;(anchor: HTMLElement, panel: HTMLElement) => void&#x22;, description: &#x22;Runs after each position update.&#x22; },
}"
/>`},{heading:`pitfalls`,content:"It is not `position: fixed`. Put `fixed` in the panel's class: the helper writes viewport coordinates and relies on it."},{heading:`pitfalls`,content:"Turn on `topLayer`. A `fixed` panel escapes an ancestor's `overflow`, but a modal `<dialog>` and a `transform`ed ancestor\nstill clip or re-anchor it; the top layer is above all of them."},{heading:`pitfalls`,content:"It creates an `afterRenderEffect`, which needs an injection context: call it from the constructor (or a field initializer)\nof the component that owns the panel."},{heading:`whats-next`,content:`The directive for a panel opened by a button and light-dismissed.`},{heading:`whats-next`,content:`Its submenus are positioned with this helper.`}],headings:[{id:`minimal-example`,content:`Minimal example`},{id:`how-it-works`,content:`How it works`},{id:`options`,content:`Options`},{id:`pitfalls`,content:`Pitfalls`},{id:`whats-next`,content:`What's next`}]},o=[{depth:2,url:`#minimal-example`,title:(0,n.jsx)(n.Fragment,{children:`Minimal example`})},{depth:2,url:`#how-it-works`,title:(0,n.jsx)(n.Fragment,{children:`How it works`})},{depth:2,url:`#options`,title:(0,n.jsx)(n.Fragment,{children:`Options`})},{depth:2,url:`#pitfalls`,title:(0,n.jsx)(n.Fragment,{children:`Pitfalls`})},{depth:2,url:`#whats-next`,title:(0,n.jsx)(n.Fragment,{children:`What's next`})}];function s(e){let t={a:`a`,code:`code`,h2:`h2`,li:`li`,p:`p`,pre:`pre`,span:`span`,strong:`strong`,ul:`ul`,...e.components},{Accordion:r,Accordions:i,Card:a,Cards:o,CodeSample:s,Lang:c,TypeTable:u}=t;return r||l(`Accordion`,!0),i||l(`Accordions`,!0),a||l(`Card`,!0),o||l(`Cards`,!0),s||l(`CodeSample`,!0),c||l(`Lang`,!0),u||l(`TypeTable`,!0),(0,n.jsxs)(n.Fragment,{children:[(0,n.jsxs)(t.p,{children:[(0,n.jsx)(t.code,{children:`injectFloatingPanel()`}),` positions a panel against an anchor with Floating UI. It is what `,(0,n.jsx)(t.code,{children:`Select`}),`, `,(0,n.jsx)(t.code,{children:`Autocomplete`}),`,
`,(0,n.jsx)(t.code,{children:`SubMenu`}),` and a combobox's popup in general need, and what each of them used to write by hand: wait for the panel and the
anchor, follow them with `,(0,n.jsx)(t.code,{children:`autoUpdate`}),`, compute the position, write `,(0,n.jsx)(t.code,{children:`left`}),` and `,(0,n.jsx)(t.code,{children:`top`}),`, stop on destroy. For a panel opened by
a button and light-dismissed, `,(0,n.jsx)(t.a,{href:`/galactik/overlay/popover`,children:(0,n.jsx)(t.code,{children:`PopoverDirective`})}),` is enough; reach for this one when the anchor is not the
trigger, the panel is created later (a combobox renders its popup when it opens), or it must not close on an outside press.`]}),`
`,(0,n.jsx)(t.h2,{id:`minimal-example`,children:`Minimal example`}),`
`,(0,n.jsx)(s,{id:`floating-panel-basic`,title:`A panel under a field, as wide as it`,children:(0,n.jsx)(c,{value:`angular`,children:(0,n.jsx)(n.Fragment,{children:(0,n.jsx)(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-light":`#24292e`,"--shiki-dark":`#e1e4e8`,"--shiki-light-bg":`#fff`,"--shiki-dark-bg":`#24292e`},tabIndex:`0`,title:`sample.component.ts`,icon:`<svg viewBox="0 0 24 24"><path d="M1.125 0C.502 0 0 .502 0 1.125v21.75C0 23.498.502 24 1.125 24h21.75c.623 0 1.125-.502 1.125-1.125V1.125C24 .502 23.498 0 22.875 0zm17.363 9.75c.612 0 1.154.037 1.627.111a6.38 6.38 0 0 1 1.306.34v2.458a3.95 3.95 0 0 0-.643-.361 5.093 5.093 0 0 0-.717-.26 5.453 5.453 0 0 0-1.426-.2c-.3 0-.573.028-.819.086a2.1 2.1 0 0 0-.623.242c-.17.104-.3.229-.393.374a.888.888 0 0 0-.14.49c0 .196.053.373.156.529.104.156.252.304.443.444s.423.276.696.41c.273.135.582.274.926.416.47.197.892.407 1.266.628.374.222.695.473.963.753.268.279.472.598.614.957.142.359.214.776.214 1.253 0 .657-.125 1.21-.373 1.656a3.033 3.033 0 0 1-1.012 1.085 4.38 4.38 0 0 1-1.487.596c-.566.12-1.163.18-1.79.18a9.916 9.916 0 0 1-1.84-.164 5.544 5.544 0 0 1-1.512-.493v-2.63a5.033 5.033 0 0 0 3.237 1.2c.333 0 .624-.03.872-.09.249-.06.456-.144.623-.25.166-.108.29-.234.373-.38a1.023 1.023 0 0 0-.074-1.089 2.12 2.12 0 0 0-.537-.5 5.597 5.597 0 0 0-.807-.444 27.72 27.72 0 0 0-1.007-.436c-.918-.383-1.602-.852-2.053-1.405-.45-.553-.676-1.222-.676-2.005 0-.614.123-1.141.369-1.582.246-.441.58-.804 1.004-1.089a4.494 4.494 0 0 1 1.47-.629 7.536 7.536 0 0 1 1.77-.201zm-15.113.188h9.563v2.166H9.506v9.646H6.789v-9.646H3.375z" fill="currentColor" /></svg>`,children:(0,n.jsxs)(t.code,{children:[(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`import`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` { Component, ElementRef, signal, viewChild } `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`from`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:` "@angular/core"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`;`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`import`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` { injectFloatingPanel } `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`from`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:` "@sinequa/galactik"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`;`})]}),`
`,(0,n.jsx)(t.span,{className:`line`}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`@`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:`Component`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`({`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`  selector: `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`"sample-component"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`,`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`  template: `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:"`"})]}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`    <button #anchor type="button" (click)="open.set(!open())">Open</button>`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`    @if (open()) {`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`      <div #panel class="fixed z-50 rounded border bg-white p-3 shadow">Hung from the button.</div>`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`    }`})}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:"  `"}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`,`})]}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`})`})}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`export`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:` class`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:` SampleComponent`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` {`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`  protected`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:` readonly`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#E36209`,"--shiki-dark":`#FFAB70`},children:` open`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:` =`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:` signal`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`(`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#005CC5`,"--shiki-dark":`#79B8FF`},children:`true`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`);`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`  private`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:` readonly`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#E36209`,"--shiki-dark":`#FFAB70`},children:` anchor`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:` =`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:` viewChild`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`<`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:`ElementRef`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`<`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:`HTMLElement`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`>>(`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`"anchor"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`);`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`  private`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:` readonly`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#E36209`,"--shiki-dark":`#FFAB70`},children:` panel`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:` =`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:` viewChild`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`<`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:`ElementRef`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`<`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:`HTMLElement`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`>>(`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`"panel"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`);`})]}),`
`,(0,n.jsx)(t.span,{className:`line`}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`  constructor`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`() {`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:`    injectFloatingPanel`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`({`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:`      panel`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`: () `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`=>`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#005CC5`,"--shiki-dark":`#79B8FF`},children:` this`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`.`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:`panel`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`()?.nativeElement,`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:`      anchor`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`: () `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`=>`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#005CC5`,"--shiki-dark":`#79B8FF`},children:` this`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`.`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:`anchor`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`()?.nativeElement,`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`      matchAnchorWidth: `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#005CC5`,"--shiki-dark":`#79B8FF`},children:`true`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`,`})]}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`    });`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`  }`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`}`})})]})})})})}),`
`,(0,n.jsx)(t.h2,{id:`how-it-works`,children:`How it works`}),`
`,(0,n.jsxs)(t.ul,{children:[`
`,(0,n.jsxs)(t.li,{children:[(0,n.jsxs)(t.strong,{children:[`The panel must be `,(0,n.jsx)(t.code,{children:`position: fixed`})]}),`, as a class on it: it is then never in flow, not even on the frame it is created.
Floating UI answers in viewport coordinates; without `,(0,n.jsx)(t.code,{children:`fixed`}),` they would be relative to the offset parent and the panel
would drift by the page's scroll.`]}),`
`,(0,n.jsxs)(t.li,{children:[(0,n.jsx)(t.strong,{children:`It is hidden until placed.`}),` The panel is `,(0,n.jsx)(t.code,{children:`visibility: hidden`}),` until its first position is computed, so it never
paints for a frame in the corner of the page.`]}),`
`,(0,n.jsxs)(t.li,{children:[(0,n.jsx)(t.strong,{children:`It may come and go.`}),` `,(0,n.jsx)(t.code,{children:`panel`}),` and `,(0,n.jsx)(t.code,{children:`anchor`}),` are signal reads: the panel is positioned each time it appears, and the
`,(0,n.jsx)(t.code,{children:`autoUpdate`}),` of the previous one is stopped.`]}),`
`,(0,n.jsxs)(t.li,{children:[(0,n.jsx)(t.strong,{children:(0,n.jsx)(t.code,{children:`topLayer`})}),` makes the panel a manual popover (`,(0,n.jsx)(t.code,{children:`popover="manual"`}),` and `,(0,n.jsx)(t.code,{children:`showPopover()`}),`): it goes above a `,(0,n.jsx)(t.code,{children:`<dialog>`}),`
and outside the clipping of every ancestor, and is hidden again when it goes away. Without it, a modal dialog clips what
overflows its own box.`]}),`
`]}),`
`,(0,n.jsx)(t.h2,{id:`options`,children:`Options`}),`
`,(0,n.jsx)(u,{type:{panel:{type:`() => HTMLElement | null | undefined`,description:`Required. The panel; a signal read — it may appear and disappear.`},anchor:{type:`() => HTMLElement | null | undefined`,description:`Required. The element the panel hangs from: the field box, a trigger, the parent item of a submenu.`},placement:{type:`Placement | (() => Placement)`,default:`"bottom-start"`,description:`Any Floating UI placement; it flips and shifts when the room runs out.`},flip:{type:`boolean | (() => boolean)`,default:`true`,description:`Flips the panel to the opposite side when it does not fit. Turn it off to keep the panel on the requested side.`},offset:{type:`number`,default:`4`,description:`Distance from the anchor, in pixels.`},padding:{type:`number`,default:`8`,description:`Margin kept from the viewport edges when the panel is shifted back in.`},anchorWidthVariable:{type:`string`,description:`A CSS custom property ("--select-trigger-w") that receives the anchor's width, for the panel's own CSS.`},matchAnchorWidth:{type:`boolean | (() => boolean)`,default:`false`,description:`Gives the panel the width of the anchor (an inline width).`},topLayer:{type:`boolean | (() => boolean)`,default:`false`,description:`Puts the panel in the browser's top layer, above a dialog.`},afterPosition:{type:`(anchor: HTMLElement, panel: HTMLElement) => void`,description:`Runs after each position update.`}}}),`
`,(0,n.jsx)(t.h2,{id:`pitfalls`,children:`Pitfalls`}),`
`,(0,n.jsxs)(i,{children:[(0,n.jsx)(r,{title:`The panel appears at the corner of the page, or drifts when the page scrolls`,children:(0,n.jsxs)(t.p,{children:[`It is not `,(0,n.jsx)(t.code,{children:`position: fixed`}),`. Put `,(0,n.jsx)(t.code,{children:`fixed`}),` in the panel's class: the helper writes viewport coordinates and relies on it.`]})}),(0,n.jsx)(r,{title:`The panel is cut by a dialog or by an ancestor with overflow hidden`,children:(0,n.jsxs)(t.p,{children:[`Turn on `,(0,n.jsx)(t.code,{children:`topLayer`}),`. A `,(0,n.jsx)(t.code,{children:`fixed`}),` panel escapes an ancestor's `,(0,n.jsx)(t.code,{children:`overflow`}),`, but a modal `,(0,n.jsx)(t.code,{children:`<dialog>`}),` and a `,(0,n.jsx)(t.code,{children:`transform`}),`ed ancestor
still clip or re-anchor it; the top layer is above all of them.`]})}),(0,n.jsx)(r,{title:`Calling it outside a constructor throws`,children:(0,n.jsxs)(t.p,{children:[`It creates an `,(0,n.jsx)(t.code,{children:`afterRenderEffect`}),`, which needs an injection context: call it from the constructor (or a field initializer)
of the component that owns the panel.`]})})]}),`
`,(0,n.jsx)(t.h2,{id:`whats-next`,children:`What's next`}),`
`,(0,n.jsxs)(o,{children:[(0,n.jsx)(a,{title:`Popover`,href:`/galactik/overlay/popover`,children:(0,n.jsx)(t.p,{children:`The directive for a panel opened by a button and light-dismissed.`})}),(0,n.jsx)(a,{title:`Menu`,href:`/galactik/overlay/menu`,children:(0,n.jsx)(t.p,{children:`Its submenus are positioned with this helper.`})})]})]})}function c(e={}){let{wrapper:t}=e.components||{};return t?(0,n.jsx)(t,{...e,children:(0,n.jsx)(s,{...e})}):s(e)}function l(e,t){throw Error(`Expected `+(t?`component`:`object`)+" `"+e+"` to be defined: you likely forgot to import, pass, or provide it.")}export{i as _markdown,c as default,r as frontmatter,a as structuredData,o as toc};