import{r as e}from"./rolldown-runtime-XKyaHtl9.js";import{t}from"./jsx-runtime-LKYXHABd.js";var n=e(t()),r={title:`Converter Select`,description:`The dropdown that lets a user pick which converted format previews a document, built from the app's configured converters and hidden entirely when only one applies.`,icon:`FileCog`},i=`

\`<converter-select>\` renders only when \`previewMultiConversion\` is on **and** more than one configured
converter matches the currently loaded preview's available conversions — otherwise the host hides itself
entirely, so it can be dropped into a toolbar without leaving a gap when there is nothing to choose between.

## Minimal example [#minimal-example]

\`<preview-content>\` already embeds this dropdown internally (through \`<preview-actions>\`) and owns the
resulting conversion itself — reach for \`<converter-select>\` directly only when building a **custom** preview
surface that does not use \`<preview-content>\`.

<CodeSample id="converter-select-basic" title="Standalone, next to a custom preview surface">
  <Lang value="angular">
    \`\`\`ts title="custom-preview.component.ts"
    import { Component, signal } from "@angular/core";
    import { ConverterSelectComponent } from "@sinequa/atomic-angular";
    import type { CConverter } from "@sinequa/atomic-angular";
    import type { PreviewData } from "@sinequa/atomic";

    @Component({
      selector: "custom-preview",
      imports: [ConverterSelectComponent],
      template: \`<converter-select [previewData]="previewData()" (onConversionSelect)="conversion.set($event)" />\`,
    })
    export class CustomPreviewComponent {
      protected readonly previewData = signal<PreviewData | undefined>(undefined);
      protected readonly conversion = signal<CConverter | undefined>(undefined);
    }
    \`\`\`
  </Lang>
</CodeSample>

Defaults to the converter marked \`default\` in configuration, then the one marked \`primary\`, when several
match.

## Options [#options]

<TypeTable
  type="{
  previewData: { type: &#x22;PreviewData | undefined&#x22;, description: &#x22;Loaded preview data; its conversions are matched against general.converters.&#x22; },
  activeConversion: {
    type: &#x22;CConverter | undefined&#x22;,
    description: &#x22;Optional. Re-syncs the dropdown's selection on (re)mount to whatever the host already has selected, instead of resetting to the first option.&#x22;,
  },
}"
/>

\`onConversionSelect\` emits the selected \`CConverter\`, or \`undefined\` when none applies.

## Pitfalls [#pitfalls]

<Accordions>
  <Accordion title="The dropdown silently resets to the first option after an unrelated re-render">
    This component works standalone with no \`activeConversion\`, defaulting to the first/primary option every time
    it (re)mounts — which is exactly what happens if it sits inside a conditionally-rendered branch that gets torn
    down and rebuilt by an unrelated reactive change (nested inside \`<preview-actions>\` inside
    \`<preview-content>\`'s own conditional branch, for instance). Pass the host's current conversion back as
    \`[activeConversion]\` so the dropdown re-syncs instead of resetting.
  </Accordion>
</Accordions>

## What's next [#whats-next]

<Cards>
  <Card title="Preview" href="/atomic-angular/preview">
    Where the loaded PreviewData this component reads conversions from comes from.
  </Card>
</Cards>
`,a={contents:[{heading:void 0,content:"`<converter-select>` renders only when `previewMultiConversion` is on **and** more than one configured\nconverter matches the currently loaded preview's available conversions — otherwise the host hides itself\nentirely, so it can be dropped into a toolbar without leaving a gap when there is nothing to choose between."},{heading:`minimal-example`,content:"`<preview-content>` already embeds this dropdown internally (through `<preview-actions>`) and owns the\nresulting conversion itself — reach for `<converter-select>` directly only when building a **custom** preview\nsurface that does not use `<preview-content>`."},{heading:`minimal-example`,content:"Defaults to the converter marked `default` in configuration, then the one marked `primary`, when several\nmatch."},{heading:`options`,content:`<TypeTable
  type="{
  previewData: { type: &#x22;PreviewData | undefined&#x22;, description: &#x22;Loaded preview data; its conversions are matched against general.converters.&#x22; },
  activeConversion: {
    type: &#x22;CConverter | undefined&#x22;,
    description: &#x22;Optional. Re-syncs the dropdown's selection on (re)mount to whatever the host already has selected, instead of resetting to the first option.&#x22;,
  },
}"
/>`},{heading:`options`,content:"`onConversionSelect` emits the selected `CConverter`, or `undefined` when none applies."},{heading:`pitfalls`,content:"This component works standalone with no `activeConversion`, defaulting to the first/primary option every time\nit (re)mounts — which is exactly what happens if it sits inside a conditionally-rendered branch that gets torn\ndown and rebuilt by an unrelated reactive change (nested inside `<preview-actions>` inside\n`<preview-content>`'s own conditional branch, for instance). Pass the host's current conversion back as\n`[activeConversion]` so the dropdown re-syncs instead of resetting."},{heading:`whats-next`,content:`Where the loaded PreviewData this component reads conversions from comes from.`}],headings:[{id:`minimal-example`,content:`Minimal example`},{id:`options`,content:`Options`},{id:`pitfalls`,content:`Pitfalls`},{id:`whats-next`,content:`What's next`}]},o=[{depth:2,url:`#minimal-example`,title:(0,n.jsx)(n.Fragment,{children:`Minimal example`})},{depth:2,url:`#options`,title:(0,n.jsx)(n.Fragment,{children:`Options`})},{depth:2,url:`#pitfalls`,title:(0,n.jsx)(n.Fragment,{children:`Pitfalls`})},{depth:2,url:`#whats-next`,title:(0,n.jsx)(n.Fragment,{children:`What's next`})}];function s(e){let t={code:`code`,h2:`h2`,p:`p`,pre:`pre`,span:`span`,strong:`strong`,...e.components},{Accordion:r,Accordions:i,Card:a,Cards:o,CodeSample:s,Lang:c,TypeTable:u}=t;return r||l(`Accordion`,!0),i||l(`Accordions`,!0),a||l(`Card`,!0),o||l(`Cards`,!0),s||l(`CodeSample`,!0),c||l(`Lang`,!0),u||l(`TypeTable`,!0),(0,n.jsxs)(n.Fragment,{children:[(0,n.jsxs)(t.p,{children:[(0,n.jsx)(t.code,{children:`<converter-select>`}),` renders only when `,(0,n.jsx)(t.code,{children:`previewMultiConversion`}),` is on `,(0,n.jsx)(t.strong,{children:`and`}),` more than one configured
converter matches the currently loaded preview's available conversions — otherwise the host hides itself
entirely, so it can be dropped into a toolbar without leaving a gap when there is nothing to choose between.`]}),`
`,(0,n.jsx)(t.h2,{id:`minimal-example`,children:`Minimal example`}),`
`,(0,n.jsxs)(t.p,{children:[(0,n.jsx)(t.code,{children:`<preview-content>`}),` already embeds this dropdown internally (through `,(0,n.jsx)(t.code,{children:`<preview-actions>`}),`) and owns the
resulting conversion itself — reach for `,(0,n.jsx)(t.code,{children:`<converter-select>`}),` directly only when building a `,(0,n.jsx)(t.strong,{children:`custom`}),` preview
surface that does not use `,(0,n.jsx)(t.code,{children:`<preview-content>`}),`.`]}),`
`,(0,n.jsx)(s,{id:`converter-select-basic`,title:`Standalone, next to a custom preview surface`,children:(0,n.jsx)(c,{value:`angular`,children:(0,n.jsx)(n.Fragment,{children:(0,n.jsx)(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-light":`#24292e`,"--shiki-dark":`#e1e4e8`,"--shiki-light-bg":`#fff`,"--shiki-dark-bg":`#24292e`},tabIndex:`0`,title:`custom-preview.component.ts`,icon:`<svg viewBox="0 0 24 24"><path d="M1.125 0C.502 0 0 .502 0 1.125v21.75C0 23.498.502 24 1.125 24h21.75c.623 0 1.125-.502 1.125-1.125V1.125C24 .502 23.498 0 22.875 0zm17.363 9.75c.612 0 1.154.037 1.627.111a6.38 6.38 0 0 1 1.306.34v2.458a3.95 3.95 0 0 0-.643-.361 5.093 5.093 0 0 0-.717-.26 5.453 5.453 0 0 0-1.426-.2c-.3 0-.573.028-.819.086a2.1 2.1 0 0 0-.623.242c-.17.104-.3.229-.393.374a.888.888 0 0 0-.14.49c0 .196.053.373.156.529.104.156.252.304.443.444s.423.276.696.41c.273.135.582.274.926.416.47.197.892.407 1.266.628.374.222.695.473.963.753.268.279.472.598.614.957.142.359.214.776.214 1.253 0 .657-.125 1.21-.373 1.656a3.033 3.033 0 0 1-1.012 1.085 4.38 4.38 0 0 1-1.487.596c-.566.12-1.163.18-1.79.18a9.916 9.916 0 0 1-1.84-.164 5.544 5.544 0 0 1-1.512-.493v-2.63a5.033 5.033 0 0 0 3.237 1.2c.333 0 .624-.03.872-.09.249-.06.456-.144.623-.25.166-.108.29-.234.373-.38a1.023 1.023 0 0 0-.074-1.089 2.12 2.12 0 0 0-.537-.5 5.597 5.597 0 0 0-.807-.444 27.72 27.72 0 0 0-1.007-.436c-.918-.383-1.602-.852-2.053-1.405-.45-.553-.676-1.222-.676-2.005 0-.614.123-1.141.369-1.582.246-.441.58-.804 1.004-1.089a4.494 4.494 0 0 1 1.47-.629 7.536 7.536 0 0 1 1.77-.201zm-15.113.188h9.563v2.166H9.506v9.646H6.789v-9.646H3.375z" fill="currentColor" /></svg>`,children:(0,n.jsxs)(t.code,{children:[(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`import`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` { Component, signal } `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`from`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:` "@angular/core"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`;`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`import`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` { ConverterSelectComponent } `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`from`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:` "@sinequa/atomic-angular"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`;`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`import`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:` type`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` { CConverter } `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`from`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:` "@sinequa/atomic-angular"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`;`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`import`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:` type`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` { PreviewData } `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`from`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:` "@sinequa/atomic"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`;`})]}),`
`,(0,n.jsx)(t.span,{className:`line`}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`@`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:`Component`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`({`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`  selector: `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`"custom-preview"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`,`})]}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`  imports: [ConverterSelectComponent],`})}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`  template: `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:'`<converter-select [previewData]="previewData()" (onConversionSelect)="conversion.set($event)" />`'}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`,`})]}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`})`})}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`export`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:` class`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:` CustomPreviewComponent`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` {`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`  protected`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:` readonly`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#E36209`,"--shiki-dark":`#FFAB70`},children:` previewData`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:` =`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:` signal`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`<`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:`PreviewData`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:` |`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#005CC5`,"--shiki-dark":`#79B8FF`},children:` undefined`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`>(`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#005CC5`,"--shiki-dark":`#79B8FF`},children:`undefined`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`);`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`  protected`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:` readonly`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#E36209`,"--shiki-dark":`#FFAB70`},children:` conversion`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:` =`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:` signal`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`<`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:`CConverter`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:` |`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#005CC5`,"--shiki-dark":`#79B8FF`},children:` undefined`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`>(`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#005CC5`,"--shiki-dark":`#79B8FF`},children:`undefined`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`);`})]}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`}`})})]})})})})}),`
`,(0,n.jsxs)(t.p,{children:[`Defaults to the converter marked `,(0,n.jsx)(t.code,{children:`default`}),` in configuration, then the one marked `,(0,n.jsx)(t.code,{children:`primary`}),`, when several
match.`]}),`
`,(0,n.jsx)(t.h2,{id:`options`,children:`Options`}),`
`,(0,n.jsx)(u,{type:{previewData:{type:`PreviewData | undefined`,description:`Loaded preview data; its conversions are matched against general.converters.`},activeConversion:{type:`CConverter | undefined`,description:`Optional. Re-syncs the dropdown's selection on (re)mount to whatever the host already has selected, instead of resetting to the first option.`}}}),`
`,(0,n.jsxs)(t.p,{children:[(0,n.jsx)(t.code,{children:`onConversionSelect`}),` emits the selected `,(0,n.jsx)(t.code,{children:`CConverter`}),`, or `,(0,n.jsx)(t.code,{children:`undefined`}),` when none applies.`]}),`
`,(0,n.jsx)(t.h2,{id:`pitfalls`,children:`Pitfalls`}),`
`,(0,n.jsx)(i,{children:(0,n.jsx)(r,{title:`The dropdown silently resets to the first option after an unrelated re-render`,children:(0,n.jsxs)(t.p,{children:[`This component works standalone with no `,(0,n.jsx)(t.code,{children:`activeConversion`}),`, defaulting to the first/primary option every time
it (re)mounts — which is exactly what happens if it sits inside a conditionally-rendered branch that gets torn
down and rebuilt by an unrelated reactive change (nested inside `,(0,n.jsx)(t.code,{children:`<preview-actions>`}),` inside
`,(0,n.jsx)(t.code,{children:`<preview-content>`}),`'s own conditional branch, for instance). Pass the host's current conversion back as
`,(0,n.jsx)(t.code,{children:`[activeConversion]`}),` so the dropdown re-syncs instead of resetting.`]})})}),`
`,(0,n.jsx)(t.h2,{id:`whats-next`,children:`What's next`}),`
`,(0,n.jsx)(o,{children:(0,n.jsx)(a,{title:`Preview`,href:`/atomic-angular/preview`,children:(0,n.jsx)(t.p,{children:`Where the loaded PreviewData this component reads conversions from comes from.`})})})]})}function c(e={}){let{wrapper:t}=e.components||{};return t?(0,n.jsx)(t,{...e,children:(0,n.jsx)(s,{...e})}):s(e)}function l(e,t){throw Error(`Expected `+(t?`component`:`object`)+" `"+e+"` to be defined: you likely forgot to import, pass, or provide it.")}export{i as _markdown,c as default,r as frontmatter,a as structuredData,o as toc};