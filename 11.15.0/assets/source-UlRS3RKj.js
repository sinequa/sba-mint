import{r as e}from"./rolldown-runtime-XKyaHtl9.js";import{t}from"./jsx-runtime-LKYXHABd.js";var n=e(t()),r={title:`Radio`,description:`A native radio input wrapped in an accessible label, grouped by a shared name and a derived selection signal rather than a container component.`,icon:`CircleDot`},i=`

\`Radio\` wraps a native \`<input type="radio">\` inside an accessible \`<label>\`, meant to be used in groups of two
or more sharing the same \`name\` for a single exclusive choice. There is no \`RadioGroup\` container — exclusivity
comes from giving every radio the same \`name\` and deriving each one's \`checked\` from one shared signal.

## Minimal example [#minimal-example]

<CodeSample id="radio-basic" title="Two mutually exclusive options">
  <Lang value="angular">
    \`\`\`ts title="sample.component.ts"
    import { Component, signal } from "@angular/core";
    import { RadioComponent } from "@sinequa/galactik";

    @Component({
      selector: "sample-component",
      imports: [RadioComponent],
      template: \`
        <radio name="delivery" [checked]="delivery() === 'standard'" (checkedChange)="delivery.set('standard')">
          Standard delivery
        </radio>
        <radio name="delivery" [checked]="delivery() === 'express'" (checkedChange)="delivery.set('express')">
          Express delivery
        </radio>
      \`,
    })
    export class SampleComponent {
      delivery = signal<"standard" | "express">("standard");
    }
    \`\`\`
  </Lang>
</CodeSample>

## How it works [#how-it-works]

Each \`<radio>\` owns an independent \`checked\` model — grouping relies on two things working together: the
native \`name\` attribute (native focus/keyboard roving, and the browser visually unchecking siblings), and
deriving every radio's \`[checked]\` from one shared signal so the app's own state stays authoritative. As long
as \`[checked]\` is a derived expression (\`selected() === 'x'\`) rather than an independent local boolean per
radio, a sibling recomputes to \`false\` automatically when another one is picked — the native \`(change)\` only
fires on the newly-selected radio, never on the one that gets unchecked, and this is what makes that safe.

## Options [#options]

<TypeTable
  type="{
  checked: { type: &#x22;boolean&#x22;, default: &#x22;false&#x22;, description: &#x22;Two-way bindable checked state of this individual radio.&#x22; },
  name: { type: &#x22;string | undefined&#x22;, description: &#x22;Native name attribute — give every radio in a group the same value for native exclusivity.&#x22; },
  disabled: { type: &#x22;boolean&#x22;, default: &#x22;false&#x22;, description: &#x22;Disables this radio; usable as a bare attribute.&#x22; },
  hint: { type: &#x22;string | undefined&#x22;, description: &#x22;Optional secondary text rendered under the label.&#x22; },
}"
/>

## Pitfalls [#pitfalls]

<Accordions>
  <Accordion title="Signal Forms only models one boolean, not the whole group's exclusivity">
    A single \`Radio\` exposes exactly \`checked = model<boolean>(...)\`, the structural shape \`FormCheckboxControl\`
    requires — so \`[formField]\` binds one radio to one boolean sub-field, but \`FormCheckboxControl\` doesn't give a
    whole group mutual exclusivity by itself. For an exclusive choice backed by Signal Forms, keep the shared-signal
    pattern from the minimal example (or wrap the group behind a custom \`FormValueControl<string>\`).
  </Accordion>

  <Accordion title="Importing Radio resolves to a different component than expected">
    \`@sinequa/ui\` also exports a \`RadioComponent\` with the identical selector (\`radio, Radio\`) and a \`checked\` model
    of the same name, but it renders \`role="radio"\` directly on the host — no real native \`<input>\`, no \`name\`
    attribute, no native keyboard roving — and adds a \`size\` input galactik's \`Radio\` doesn't have. Double-check the
    import path before assuming which accessibility model applies.
  </Accordion>
</Accordions>

## What's next [#whats-next]

<Cards>
  <Card title="Checkbox" href="/galactik/form/checkbox">
    The independent-selection sibling, with an indeterminate visual state.
  </Card>
</Cards>
`,a={contents:[{heading:void 0,content:'`Radio` wraps a native `<input type="radio">` inside an accessible `<label>`, meant to be used in groups of two\nor more sharing the same `name` for a single exclusive choice. There is no `RadioGroup` container — exclusivity\ncomes from giving every radio the same `name` and deriving each one\'s `checked` from one shared signal.'},{heading:`how-it-works`,content:"Each `<radio>` owns an independent `checked` model — grouping relies on two things working together: the\nnative `name` attribute (native focus/keyboard roving, and the browser visually unchecking siblings), and\nderiving every radio's `[checked]` from one shared signal so the app's own state stays authoritative. As long\nas `[checked]` is a derived expression (`selected() === 'x'`) rather than an independent local boolean per\nradio, a sibling recomputes to `false` automatically when another one is picked — the native `(change)` only\nfires on the newly-selected radio, never on the one that gets unchecked, and this is what makes that safe."},{heading:`options`,content:`<TypeTable
  type="{
  checked: { type: &#x22;boolean&#x22;, default: &#x22;false&#x22;, description: &#x22;Two-way bindable checked state of this individual radio.&#x22; },
  name: { type: &#x22;string | undefined&#x22;, description: &#x22;Native name attribute — give every radio in a group the same value for native exclusivity.&#x22; },
  disabled: { type: &#x22;boolean&#x22;, default: &#x22;false&#x22;, description: &#x22;Disables this radio; usable as a bare attribute.&#x22; },
  hint: { type: &#x22;string | undefined&#x22;, description: &#x22;Optional secondary text rendered under the label.&#x22; },
}"
/>`},{heading:`pitfalls`,content:"A single `Radio` exposes exactly `checked = model<boolean>(...)`, the structural shape `FormCheckboxControl`\nrequires — so `[formField]` binds one radio to one boolean sub-field, but `FormCheckboxControl` doesn't give a\nwhole group mutual exclusivity by itself. For an exclusive choice backed by Signal Forms, keep the shared-signal\npattern from the minimal example (or wrap the group behind a custom `FormValueControl<string>`)."},{heading:`pitfalls`,content:"`@sinequa/ui` also exports a `RadioComponent` with the identical selector (`radio, Radio`) and a `checked` model\nof the same name, but it renders `role=\"radio\"` directly on the host — no real native `<input>`, no `name`\nattribute, no native keyboard roving — and adds a `size` input galactik's `Radio` doesn't have. Double-check the\nimport path before assuming which accessibility model applies."},{heading:`whats-next`,content:`The independent-selection sibling, with an indeterminate visual state.`}],headings:[{id:`minimal-example`,content:`Minimal example`},{id:`how-it-works`,content:`How it works`},{id:`options`,content:`Options`},{id:`pitfalls`,content:`Pitfalls`},{id:`whats-next`,content:`What's next`}]},o=[{depth:2,url:`#minimal-example`,title:(0,n.jsx)(n.Fragment,{children:`Minimal example`})},{depth:2,url:`#how-it-works`,title:(0,n.jsx)(n.Fragment,{children:`How it works`})},{depth:2,url:`#options`,title:(0,n.jsx)(n.Fragment,{children:`Options`})},{depth:2,url:`#pitfalls`,title:(0,n.jsx)(n.Fragment,{children:`Pitfalls`})},{depth:2,url:`#whats-next`,title:(0,n.jsx)(n.Fragment,{children:`What's next`})}];function s(e){let t={code:`code`,h2:`h2`,p:`p`,pre:`pre`,span:`span`,...e.components},{Accordion:r,Accordions:i,Card:a,Cards:o,CodeSample:s,Lang:c,TypeTable:u}=t;return r||l(`Accordion`,!0),i||l(`Accordions`,!0),a||l(`Card`,!0),o||l(`Cards`,!0),s||l(`CodeSample`,!0),c||l(`Lang`,!0),u||l(`TypeTable`,!0),(0,n.jsxs)(n.Fragment,{children:[(0,n.jsxs)(t.p,{children:[(0,n.jsx)(t.code,{children:`Radio`}),` wraps a native `,(0,n.jsx)(t.code,{children:`<input type="radio">`}),` inside an accessible `,(0,n.jsx)(t.code,{children:`<label>`}),`, meant to be used in groups of two
or more sharing the same `,(0,n.jsx)(t.code,{children:`name`}),` for a single exclusive choice. There is no `,(0,n.jsx)(t.code,{children:`RadioGroup`}),` container — exclusivity
comes from giving every radio the same `,(0,n.jsx)(t.code,{children:`name`}),` and deriving each one's `,(0,n.jsx)(t.code,{children:`checked`}),` from one shared signal.`]}),`
`,(0,n.jsx)(t.h2,{id:`minimal-example`,children:`Minimal example`}),`
`,(0,n.jsx)(s,{id:`radio-basic`,title:`Two mutually exclusive options`,children:(0,n.jsx)(c,{value:`angular`,children:(0,n.jsx)(n.Fragment,{children:(0,n.jsx)(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-light":`#24292e`,"--shiki-dark":`#e1e4e8`,"--shiki-light-bg":`#fff`,"--shiki-dark-bg":`#24292e`},tabIndex:`0`,title:`sample.component.ts`,icon:`<svg viewBox="0 0 24 24"><path d="M1.125 0C.502 0 0 .502 0 1.125v21.75C0 23.498.502 24 1.125 24h21.75c.623 0 1.125-.502 1.125-1.125V1.125C24 .502 23.498 0 22.875 0zm17.363 9.75c.612 0 1.154.037 1.627.111a6.38 6.38 0 0 1 1.306.34v2.458a3.95 3.95 0 0 0-.643-.361 5.093 5.093 0 0 0-.717-.26 5.453 5.453 0 0 0-1.426-.2c-.3 0-.573.028-.819.086a2.1 2.1 0 0 0-.623.242c-.17.104-.3.229-.393.374a.888.888 0 0 0-.14.49c0 .196.053.373.156.529.104.156.252.304.443.444s.423.276.696.41c.273.135.582.274.926.416.47.197.892.407 1.266.628.374.222.695.473.963.753.268.279.472.598.614.957.142.359.214.776.214 1.253 0 .657-.125 1.21-.373 1.656a3.033 3.033 0 0 1-1.012 1.085 4.38 4.38 0 0 1-1.487.596c-.566.12-1.163.18-1.79.18a9.916 9.916 0 0 1-1.84-.164 5.544 5.544 0 0 1-1.512-.493v-2.63a5.033 5.033 0 0 0 3.237 1.2c.333 0 .624-.03.872-.09.249-.06.456-.144.623-.25.166-.108.29-.234.373-.38a1.023 1.023 0 0 0-.074-1.089 2.12 2.12 0 0 0-.537-.5 5.597 5.597 0 0 0-.807-.444 27.72 27.72 0 0 0-1.007-.436c-.918-.383-1.602-.852-2.053-1.405-.45-.553-.676-1.222-.676-2.005 0-.614.123-1.141.369-1.582.246-.441.58-.804 1.004-1.089a4.494 4.494 0 0 1 1.47-.629 7.536 7.536 0 0 1 1.77-.201zm-15.113.188h9.563v2.166H9.506v9.646H6.789v-9.646H3.375z" fill="currentColor" /></svg>`,children:(0,n.jsxs)(t.code,{children:[(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`import`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` { Component, signal } `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`from`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:` "@angular/core"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`;`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`import`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` { RadioComponent } `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`from`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:` "@sinequa/galactik"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`;`})]}),`
`,(0,n.jsx)(t.span,{className:`line`}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`@`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:`Component`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`({`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`  selector: `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`"sample-component"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`,`})]}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`  imports: [RadioComponent],`})}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`  template: `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:"`"})]}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`    <radio name="delivery" [checked]="delivery() === 'standard'" (checkedChange)="delivery.set('standard')">`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`      Standard delivery`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`    </radio>`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`    <radio name="delivery" [checked]="delivery() === 'express'" (checkedChange)="delivery.set('express')">`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`      Express delivery`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`    </radio>`})}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:"  `"}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`,`})]}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`})`})}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`export`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:` class`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:` SampleComponent`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` {`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#E36209`,"--shiki-dark":`#FFAB70`},children:`  delivery`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:` =`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:` signal`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`<`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`"standard"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:` |`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:` "express"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`>(`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`"standard"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`);`})]}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`}`})})]})})})})}),`
`,(0,n.jsx)(t.h2,{id:`how-it-works`,children:`How it works`}),`
`,(0,n.jsxs)(t.p,{children:[`Each `,(0,n.jsx)(t.code,{children:`<radio>`}),` owns an independent `,(0,n.jsx)(t.code,{children:`checked`}),` model — grouping relies on two things working together: the
native `,(0,n.jsx)(t.code,{children:`name`}),` attribute (native focus/keyboard roving, and the browser visually unchecking siblings), and
deriving every radio's `,(0,n.jsx)(t.code,{children:`[checked]`}),` from one shared signal so the app's own state stays authoritative. As long
as `,(0,n.jsx)(t.code,{children:`[checked]`}),` is a derived expression (`,(0,n.jsx)(t.code,{children:`selected() === 'x'`}),`) rather than an independent local boolean per
radio, a sibling recomputes to `,(0,n.jsx)(t.code,{children:`false`}),` automatically when another one is picked — the native `,(0,n.jsx)(t.code,{children:`(change)`}),` only
fires on the newly-selected radio, never on the one that gets unchecked, and this is what makes that safe.`]}),`
`,(0,n.jsx)(t.h2,{id:`options`,children:`Options`}),`
`,(0,n.jsx)(u,{type:{checked:{type:`boolean`,default:`false`,description:`Two-way bindable checked state of this individual radio.`},name:{type:`string | undefined`,description:`Native name attribute — give every radio in a group the same value for native exclusivity.`},disabled:{type:`boolean`,default:`false`,description:`Disables this radio; usable as a bare attribute.`},hint:{type:`string | undefined`,description:`Optional secondary text rendered under the label.`}}}),`
`,(0,n.jsx)(t.h2,{id:`pitfalls`,children:`Pitfalls`}),`
`,(0,n.jsxs)(i,{children:[(0,n.jsx)(r,{title:`Signal Forms only models one boolean, not the whole group's exclusivity`,children:(0,n.jsxs)(t.p,{children:[`A single `,(0,n.jsx)(t.code,{children:`Radio`}),` exposes exactly `,(0,n.jsx)(t.code,{children:`checked = model<boolean>(...)`}),`, the structural shape `,(0,n.jsx)(t.code,{children:`FormCheckboxControl`}),`
requires — so `,(0,n.jsx)(t.code,{children:`[formField]`}),` binds one radio to one boolean sub-field, but `,(0,n.jsx)(t.code,{children:`FormCheckboxControl`}),` doesn't give a
whole group mutual exclusivity by itself. For an exclusive choice backed by Signal Forms, keep the shared-signal
pattern from the minimal example (or wrap the group behind a custom `,(0,n.jsx)(t.code,{children:`FormValueControl<string>`}),`).`]})}),(0,n.jsx)(r,{title:`Importing Radio resolves to a different component than expected`,children:(0,n.jsxs)(t.p,{children:[(0,n.jsx)(t.code,{children:`@sinequa/ui`}),` also exports a `,(0,n.jsx)(t.code,{children:`RadioComponent`}),` with the identical selector (`,(0,n.jsx)(t.code,{children:`radio, Radio`}),`) and a `,(0,n.jsx)(t.code,{children:`checked`}),` model
of the same name, but it renders `,(0,n.jsx)(t.code,{children:`role="radio"`}),` directly on the host — no real native `,(0,n.jsx)(t.code,{children:`<input>`}),`, no `,(0,n.jsx)(t.code,{children:`name`}),`
attribute, no native keyboard roving — and adds a `,(0,n.jsx)(t.code,{children:`size`}),` input galactik's `,(0,n.jsx)(t.code,{children:`Radio`}),` doesn't have. Double-check the
import path before assuming which accessibility model applies.`]})})]}),`
`,(0,n.jsx)(t.h2,{id:`whats-next`,children:`What's next`}),`
`,(0,n.jsx)(o,{children:(0,n.jsx)(a,{title:`Checkbox`,href:`/galactik/form/checkbox`,children:(0,n.jsx)(t.p,{children:`The independent-selection sibling, with an indeterminate visual state.`})})})]})}function c(e={}){let{wrapper:t}=e.components||{};return t?(0,n.jsx)(t,{...e,children:(0,n.jsx)(s,{...e})}):s(e)}function l(e,t){throw Error(`Expected `+(t?`component`:`object`)+" `"+e+"` to be defined: you likely forgot to import, pass, or provide it.")}export{i as _markdown,c as default,r as frontmatter,a as structuredData,o as toc};