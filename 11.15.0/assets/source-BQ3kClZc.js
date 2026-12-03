import{r as e}from"./rolldown-runtime-XKyaHtl9.js";import{t}from"./jsx-runtime-LKYXHABd.js";var n=e(t()),r={title:`BreakpointObserverService`,description:`Answer one question as a signal — is the viewport narrower than the md breakpoint? — for structural choices CSS cannot express.`,icon:`Smartphone`},i=`

\`BreakpointObserverService\` answers one question as a signal: is the viewport narrower than the \`md\`
breakpoint (768px)? It exists for the cases CSS cannot express — choosing a component (a sheet instead of a
side panel), a placement (\`bottom-start\` instead of \`left-start\`), a size input.

<Callout title="Prefer a Tailwind md: variant when you can">
  Anything that is purely a matter of layout belongs in a Tailwind \`md:\` variant instead: the CSS costs nothing
  at runtime, needs no injection, and cannot fall out of sync with the service.
</Callout>

## Minimal example [#minimal-example]

<CodeSample id="breakpoint-observer-basic" title="Choosing a component based on viewport width">
  <Lang value="angular">
    \`\`\`ts title="sample.component.ts"
    import { Component, computed, inject } from "@angular/core";
    import { BreakpointObserverService } from "@sinequa/galactik";

    @Component({
      selector: "sample-component",
      template: \`
        @if (breakpoints.isMobile()) {
          <sheet-previewer [record]="record()" />
        } @else {
          <preview-column [record]="record()" />
        }
      \`,
    })
    export class SampleComponent {
      protected readonly breakpoints = inject(BreakpointObserverService);
      protected readonly menuPlacement = computed(() => (this.breakpoints.isMobile() ? "bottom-start" : "left-start"));
    }
    \`\`\`
  </Lang>
</CodeSample>

## How it works [#how-it-works]

The service is backed by \`matchMedia\`, observing \`(width < 768px)\` — the exact negation of Tailwind's \`md\`, so
the signal and the CSS always agree at every width. It reacts to a resize with no \`resize\` listener of its
own, removes its listener when the injector is destroyed, and is inert under server-side rendering (no
\`window\` access — the signal stays \`false\`).

The viewport is measured in the constructor, not in an \`afterNextRender\` callback, so a consumer that injects
the service and reads \`isMobile()\` during change detection — a \`computed\`, a template expression — gets the
real answer straight away, with no render needed first.

## Options [#options]

<TypeTable
  type="{
  isMobile: { type: &#x22;Signal<boolean>&#x22;, description: &#x22;true while the viewport is narrower than 768px.&#x22; },
  isTouch: { type: &#x22;Signal<boolean>&#x22;, description: &#x22;true while the primary pointer is a finger (pointer coarse): phones and tablets, whatever their width.&#x22; },
  isLandscape: { type: &#x22;Signal<boolean>&#x22;, description: &#x22;true while the viewport is wider than tall.&#x22; },
}"
/>

\`isTouch\` is the answer to "can the user hover?": an iPad in landscape is wider than 768px, so \`isMobile()\` is \`false\`
there, yet nothing hovers. Use it for hover-only actions, for the size of a target and for keyboard hints.

## Hiding the focus rings on a touch screen [#hiding-the-focus-rings-on-a-touch-screen]

\`provideInputModality()\` starts an \`InputModalityService\` that tells how the page is being driven — \`modality()\` is
\`"pointer"\`, \`"touch"\` or \`"keyboard"\` — and, while it is \`"touch"\`, sets \`--stroke-focus\` to \`transparent\` on \`<html>\`.
Every galactik ring is painted with that variable, so a tap on a field no longer leaves a ring that means nothing to someone
without a keyboard. A navigation key (\`Tab\`, the arrows, \`Home\`, \`End\`, \`PageUp\`, \`PageDown\`, \`Escape\`), or any key pressed with Ctrl, Cmd or Option (a shortcut of the application: the on-screen keyboard has no such key), gives the rings
back, which a tablet with a keyboard attached does at its first \`Tab\`; the on-screen keyboard has none of those keys, so
typing in a field never brings them back. \`data-input-modality\` is written on \`<html>\` for your own CSS.

## Pitfalls [#pitfalls]

<Accordions>
  <Accordion title="A unit test depending on the breakpoint can't be driven to the mobile state">
    \`matchMedia\` is not driveable in JSDOM — it matches nothing and cannot be told to change. Provide the service
    instead of trying to steer the real one:

    \`\`\`ts title="sample.spec.ts" partial
    TestBed.configureTestingModule({
      providers: [{ provide: BreakpointObserverService, useValue: { isMobile: signal(true) } }],
    });
    \`\`\`
  </Accordion>
</Accordions>

## What's next [#whats-next]

<Cards>
  <Card title="Sidebar" href="/galactik/navigation/sidebar">
    The component that reaches for this service to decide when to become a mobile drawer.
  </Card>
</Cards>
`,a={contents:[{heading:void 0,content:"`BreakpointObserverService` answers one question as a signal: is the viewport narrower than the `md`\nbreakpoint (768px)? It exists for the cases CSS cannot express — choosing a component (a sheet instead of a\nside panel), a placement (`bottom-start` instead of `left-start`), a size input."},{heading:void 0,content:"Anything that is purely a matter of layout belongs in a Tailwind `md:` variant instead: the CSS costs nothing\nat runtime, needs no injection, and cannot fall out of sync with the service."},{heading:`how-it-works`,content:"The service is backed by `matchMedia`, observing `(width < 768px)` — the exact negation of Tailwind's `md`, so\nthe signal and the CSS always agree at every width. It reacts to a resize with no `resize` listener of its\nown, removes its listener when the injector is destroyed, and is inert under server-side rendering (no\n`window` access — the signal stays `false`)."},{heading:`how-it-works`,content:"The viewport is measured in the constructor, not in an `afterNextRender` callback, so a consumer that injects\nthe service and reads `isMobile()` during change detection — a `computed`, a template expression — gets the\nreal answer straight away, with no render needed first."},{heading:`options`,content:`<TypeTable
  type="{
  isMobile: { type: &#x22;Signal<boolean>&#x22;, description: &#x22;true while the viewport is narrower than 768px.&#x22; },
  isTouch: { type: &#x22;Signal<boolean>&#x22;, description: &#x22;true while the primary pointer is a finger (pointer coarse): phones and tablets, whatever their width.&#x22; },
  isLandscape: { type: &#x22;Signal<boolean>&#x22;, description: &#x22;true while the viewport is wider than tall.&#x22; },
}"
/>`},{heading:`options`,content:'`isTouch` is the answer to "can the user hover?": an iPad in landscape is wider than 768px, so `isMobile()` is `false`\nthere, yet nothing hovers. Use it for hover-only actions, for the size of a target and for keyboard hints.'},{heading:`hiding-the-focus-rings-on-a-touch-screen`,content:'`provideInputModality()` starts an `InputModalityService` that tells how the page is being driven — `modality()` is\n`"pointer"`, `"touch"` or `"keyboard"` — and, while it is `"touch"`, sets `--stroke-focus` to `transparent` on `<html>`.\nEvery galactik ring is painted with that variable, so a tap on a field no longer leaves a ring that means nothing to someone\nwithout a keyboard. A navigation key (`Tab`, the arrows, `Home`, `End`, `PageUp`, `PageDown`, `Escape`), or any key pressed with Ctrl, Cmd or Option (a shortcut of the application: the on-screen keyboard has no such key), gives the rings\nback, which a tablet with a keyboard attached does at its first `Tab`; the on-screen keyboard has none of those keys, so\ntyping in a field never brings them back. `data-input-modality` is written on `<html>` for your own CSS.'},{heading:`pitfalls`,content:"`matchMedia` is not driveable in JSDOM — it matches nothing and cannot be told to change. Provide the service\ninstead of trying to steer the real one:"},{heading:`whats-next`,content:`The component that reaches for this service to decide when to become a mobile drawer.`}],headings:[{id:`minimal-example`,content:`Minimal example`},{id:`how-it-works`,content:`How it works`},{id:`options`,content:`Options`},{id:`hiding-the-focus-rings-on-a-touch-screen`,content:`Hiding the focus rings on a touch screen`},{id:`pitfalls`,content:`Pitfalls`},{id:`whats-next`,content:`What's next`}]},o=[{depth:2,url:`#minimal-example`,title:(0,n.jsx)(n.Fragment,{children:`Minimal example`})},{depth:2,url:`#how-it-works`,title:(0,n.jsx)(n.Fragment,{children:`How it works`})},{depth:2,url:`#options`,title:(0,n.jsx)(n.Fragment,{children:`Options`})},{depth:2,url:`#hiding-the-focus-rings-on-a-touch-screen`,title:(0,n.jsx)(n.Fragment,{children:`Hiding the focus rings on a touch screen`})},{depth:2,url:`#pitfalls`,title:(0,n.jsx)(n.Fragment,{children:`Pitfalls`})},{depth:2,url:`#whats-next`,title:(0,n.jsx)(n.Fragment,{children:`What's next`})}];function s(e){let t={code:`code`,h2:`h2`,p:`p`,pre:`pre`,span:`span`,...e.components},{Accordion:r,Accordions:i,Callout:a,Card:o,Cards:s,CodeSample:c,Lang:u,TypeTable:d}=t;return r||l(`Accordion`,!0),i||l(`Accordions`,!0),a||l(`Callout`,!0),o||l(`Card`,!0),s||l(`Cards`,!0),c||l(`CodeSample`,!0),u||l(`Lang`,!0),d||l(`TypeTable`,!0),(0,n.jsxs)(n.Fragment,{children:[(0,n.jsxs)(t.p,{children:[(0,n.jsx)(t.code,{children:`BreakpointObserverService`}),` answers one question as a signal: is the viewport narrower than the `,(0,n.jsx)(t.code,{children:`md`}),`
breakpoint (768px)? It exists for the cases CSS cannot express — choosing a component (a sheet instead of a
side panel), a placement (`,(0,n.jsx)(t.code,{children:`bottom-start`}),` instead of `,(0,n.jsx)(t.code,{children:`left-start`}),`), a size input.`]}),`
`,(0,n.jsx)(a,{title:`Prefer a Tailwind md: variant when you can`,children:(0,n.jsxs)(t.p,{children:[`Anything that is purely a matter of layout belongs in a Tailwind `,(0,n.jsx)(t.code,{children:`md:`}),` variant instead: the CSS costs nothing
at runtime, needs no injection, and cannot fall out of sync with the service.`]})}),`
`,(0,n.jsx)(t.h2,{id:`minimal-example`,children:`Minimal example`}),`
`,(0,n.jsx)(c,{id:`breakpoint-observer-basic`,title:`Choosing a component based on viewport width`,children:(0,n.jsx)(u,{value:`angular`,children:(0,n.jsx)(n.Fragment,{children:(0,n.jsx)(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-light":`#24292e`,"--shiki-dark":`#e1e4e8`,"--shiki-light-bg":`#fff`,"--shiki-dark-bg":`#24292e`},tabIndex:`0`,title:`sample.component.ts`,icon:`<svg viewBox="0 0 24 24"><path d="M1.125 0C.502 0 0 .502 0 1.125v21.75C0 23.498.502 24 1.125 24h21.75c.623 0 1.125-.502 1.125-1.125V1.125C24 .502 23.498 0 22.875 0zm17.363 9.75c.612 0 1.154.037 1.627.111a6.38 6.38 0 0 1 1.306.34v2.458a3.95 3.95 0 0 0-.643-.361 5.093 5.093 0 0 0-.717-.26 5.453 5.453 0 0 0-1.426-.2c-.3 0-.573.028-.819.086a2.1 2.1 0 0 0-.623.242c-.17.104-.3.229-.393.374a.888.888 0 0 0-.14.49c0 .196.053.373.156.529.104.156.252.304.443.444s.423.276.696.41c.273.135.582.274.926.416.47.197.892.407 1.266.628.374.222.695.473.963.753.268.279.472.598.614.957.142.359.214.776.214 1.253 0 .657-.125 1.21-.373 1.656a3.033 3.033 0 0 1-1.012 1.085 4.38 4.38 0 0 1-1.487.596c-.566.12-1.163.18-1.79.18a9.916 9.916 0 0 1-1.84-.164 5.544 5.544 0 0 1-1.512-.493v-2.63a5.033 5.033 0 0 0 3.237 1.2c.333 0 .624-.03.872-.09.249-.06.456-.144.623-.25.166-.108.29-.234.373-.38a1.023 1.023 0 0 0-.074-1.089 2.12 2.12 0 0 0-.537-.5 5.597 5.597 0 0 0-.807-.444 27.72 27.72 0 0 0-1.007-.436c-.918-.383-1.602-.852-2.053-1.405-.45-.553-.676-1.222-.676-2.005 0-.614.123-1.141.369-1.582.246-.441.58-.804 1.004-1.089a4.494 4.494 0 0 1 1.47-.629 7.536 7.536 0 0 1 1.77-.201zm-15.113.188h9.563v2.166H9.506v9.646H6.789v-9.646H3.375z" fill="currentColor" /></svg>`,children:(0,n.jsxs)(t.code,{children:[(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`import`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` { Component, computed, inject } `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`from`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:` "@angular/core"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`;`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`import`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` { BreakpointObserverService } `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`from`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:` "@sinequa/galactik"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`;`})]}),`
`,(0,n.jsx)(t.span,{className:`line`}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`@`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:`Component`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`({`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`  selector: `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`"sample-component"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`,`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`  template: `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:"`"})]}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`    @if (breakpoints.isMobile()) {`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`      <sheet-previewer [record]="record()" />`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`    } @else {`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`      <preview-column [record]="record()" />`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`    }`})}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:"  `"}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`,`})]}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`})`})}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`export`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:` class`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:` SampleComponent`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` {`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`  protected`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:` readonly`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#E36209`,"--shiki-dark":`#FFAB70`},children:` breakpoints`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:` =`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:` inject`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`(BreakpointObserverService);`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`  protected`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:` readonly`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#E36209`,"--shiki-dark":`#FFAB70`},children:` menuPlacement`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:` =`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:` computed`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`(() `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`=>`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` (`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#005CC5`,"--shiki-dark":`#79B8FF`},children:`this`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`.breakpoints.`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:`isMobile`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`() `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`?`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:` "bottom-start"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:` :`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:` "left-start"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`));`})]}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`}`})})]})})})})}),`
`,(0,n.jsx)(t.h2,{id:`how-it-works`,children:`How it works`}),`
`,(0,n.jsxs)(t.p,{children:[`The service is backed by `,(0,n.jsx)(t.code,{children:`matchMedia`}),`, observing `,(0,n.jsx)(t.code,{children:`(width < 768px)`}),` — the exact negation of Tailwind's `,(0,n.jsx)(t.code,{children:`md`}),`, so
the signal and the CSS always agree at every width. It reacts to a resize with no `,(0,n.jsx)(t.code,{children:`resize`}),` listener of its
own, removes its listener when the injector is destroyed, and is inert under server-side rendering (no
`,(0,n.jsx)(t.code,{children:`window`}),` access — the signal stays `,(0,n.jsx)(t.code,{children:`false`}),`).`]}),`
`,(0,n.jsxs)(t.p,{children:[`The viewport is measured in the constructor, not in an `,(0,n.jsx)(t.code,{children:`afterNextRender`}),` callback, so a consumer that injects
the service and reads `,(0,n.jsx)(t.code,{children:`isMobile()`}),` during change detection — a `,(0,n.jsx)(t.code,{children:`computed`}),`, a template expression — gets the
real answer straight away, with no render needed first.`]}),`
`,(0,n.jsx)(t.h2,{id:`options`,children:`Options`}),`
`,(0,n.jsx)(d,{type:{isMobile:{type:`Signal<boolean>`,description:`true while the viewport is narrower than 768px.`},isTouch:{type:`Signal<boolean>`,description:`true while the primary pointer is a finger (pointer coarse): phones and tablets, whatever their width.`},isLandscape:{type:`Signal<boolean>`,description:`true while the viewport is wider than tall.`}}}),`
`,(0,n.jsxs)(t.p,{children:[(0,n.jsx)(t.code,{children:`isTouch`}),` is the answer to "can the user hover?": an iPad in landscape is wider than 768px, so `,(0,n.jsx)(t.code,{children:`isMobile()`}),` is `,(0,n.jsx)(t.code,{children:`false`}),`
there, yet nothing hovers. Use it for hover-only actions, for the size of a target and for keyboard hints.`]}),`
`,(0,n.jsx)(t.h2,{id:`hiding-the-focus-rings-on-a-touch-screen`,children:`Hiding the focus rings on a touch screen`}),`
`,(0,n.jsxs)(t.p,{children:[(0,n.jsx)(t.code,{children:`provideInputModality()`}),` starts an `,(0,n.jsx)(t.code,{children:`InputModalityService`}),` that tells how the page is being driven — `,(0,n.jsx)(t.code,{children:`modality()`}),` is
`,(0,n.jsx)(t.code,{children:`"pointer"`}),`, `,(0,n.jsx)(t.code,{children:`"touch"`}),` or `,(0,n.jsx)(t.code,{children:`"keyboard"`}),` — and, while it is `,(0,n.jsx)(t.code,{children:`"touch"`}),`, sets `,(0,n.jsx)(t.code,{children:`--stroke-focus`}),` to `,(0,n.jsx)(t.code,{children:`transparent`}),` on `,(0,n.jsx)(t.code,{children:`<html>`}),`.
Every galactik ring is painted with that variable, so a tap on a field no longer leaves a ring that means nothing to someone
without a keyboard. A navigation key (`,(0,n.jsx)(t.code,{children:`Tab`}),`, the arrows, `,(0,n.jsx)(t.code,{children:`Home`}),`, `,(0,n.jsx)(t.code,{children:`End`}),`, `,(0,n.jsx)(t.code,{children:`PageUp`}),`, `,(0,n.jsx)(t.code,{children:`PageDown`}),`, `,(0,n.jsx)(t.code,{children:`Escape`}),`), or any key pressed with Ctrl, Cmd or Option (a shortcut of the application: the on-screen keyboard has no such key), gives the rings
back, which a tablet with a keyboard attached does at its first `,(0,n.jsx)(t.code,{children:`Tab`}),`; the on-screen keyboard has none of those keys, so
typing in a field never brings them back. `,(0,n.jsx)(t.code,{children:`data-input-modality`}),` is written on `,(0,n.jsx)(t.code,{children:`<html>`}),` for your own CSS.`]}),`
`,(0,n.jsx)(t.h2,{id:`pitfalls`,children:`Pitfalls`}),`
`,(0,n.jsx)(i,{children:(0,n.jsxs)(r,{title:`A unit test depending on the breakpoint can't be driven to the mobile state`,children:[(0,n.jsxs)(t.p,{children:[(0,n.jsx)(t.code,{children:`matchMedia`}),` is not driveable in JSDOM — it matches nothing and cannot be told to change. Provide the service
instead of trying to steer the real one:`]}),(0,n.jsx)(n.Fragment,{children:(0,n.jsx)(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-light":`#24292e`,"--shiki-dark":`#e1e4e8`,"--shiki-light-bg":`#fff`,"--shiki-dark-bg":`#24292e`},tabIndex:`0`,title:`sample.spec.ts`,icon:`<svg viewBox="0 0 24 24"><path d="M1.125 0C.502 0 0 .502 0 1.125v21.75C0 23.498.502 24 1.125 24h21.75c.623 0 1.125-.502 1.125-1.125V1.125C24 .502 23.498 0 22.875 0zm17.363 9.75c.612 0 1.154.037 1.627.111a6.38 6.38 0 0 1 1.306.34v2.458a3.95 3.95 0 0 0-.643-.361 5.093 5.093 0 0 0-.717-.26 5.453 5.453 0 0 0-1.426-.2c-.3 0-.573.028-.819.086a2.1 2.1 0 0 0-.623.242c-.17.104-.3.229-.393.374a.888.888 0 0 0-.14.49c0 .196.053.373.156.529.104.156.252.304.443.444s.423.276.696.41c.273.135.582.274.926.416.47.197.892.407 1.266.628.374.222.695.473.963.753.268.279.472.598.614.957.142.359.214.776.214 1.253 0 .657-.125 1.21-.373 1.656a3.033 3.033 0 0 1-1.012 1.085 4.38 4.38 0 0 1-1.487.596c-.566.12-1.163.18-1.79.18a9.916 9.916 0 0 1-1.84-.164 5.544 5.544 0 0 1-1.512-.493v-2.63a5.033 5.033 0 0 0 3.237 1.2c.333 0 .624-.03.872-.09.249-.06.456-.144.623-.25.166-.108.29-.234.373-.38a1.023 1.023 0 0 0-.074-1.089 2.12 2.12 0 0 0-.537-.5 5.597 5.597 0 0 0-.807-.444 27.72 27.72 0 0 0-1.007-.436c-.918-.383-1.602-.852-2.053-1.405-.45-.553-.676-1.222-.676-2.005 0-.614.123-1.141.369-1.582.246-.441.58-.804 1.004-1.089a4.494 4.494 0 0 1 1.47-.629 7.536 7.536 0 0 1 1.77-.201zm-15.113.188h9.563v2.166H9.506v9.646H6.789v-9.646H3.375z" fill="currentColor" /></svg>`,children:(0,n.jsxs)(t.code,{children:[(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`TestBed.`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:`configureTestingModule`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`({`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`  providers: [{ provide: BreakpointObserverService, useValue: { isMobile: `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:`signal`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`(`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#005CC5`,"--shiki-dark":`#79B8FF`},children:`true`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`) } }],`})]}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`});`})})]})})})]})}),`
`,(0,n.jsx)(t.h2,{id:`whats-next`,children:`What's next`}),`
`,(0,n.jsx)(s,{children:(0,n.jsx)(o,{title:`Sidebar`,href:`/galactik/navigation/sidebar`,children:(0,n.jsx)(t.p,{children:`The component that reaches for this service to decide when to become a mobile drawer.`})})})]})}function c(e={}){let{wrapper:t}=e.components||{};return t?(0,n.jsx)(t,{...e,children:(0,n.jsx)(s,{...e})}):s(e)}function l(e,t){throw Error(`Expected `+(t?`component`:`object`)+" `"+e+"` to be defined: you likely forgot to import, pass, or provide it.")}export{i as _markdown,c as default,r as frontmatter,a as structuredData,o as toc};