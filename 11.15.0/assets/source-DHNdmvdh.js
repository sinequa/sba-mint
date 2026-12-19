import{r as e}from"./rolldown-runtime-XKyaHtl9.js";import{t}from"./jsx-runtime-LKYXHABd.js";var n=e(t()),r={title:`ThemeSelector`,description:`A menu, opened from your own trigger content, listing every registered theme for a scope and switching it on click.`,icon:`Palette`},i=`

\`<theme-selector>\` projects whatever you put inside it as the menu's trigger button — there is no default
label or icon — and opens a menu of every theme registered for the given \`scope\`, each row swatched with that
theme's \`primary\` color.

## Minimal example [#minimal-example]

<CodeSample id="theme-selector-basic" title="A named trigger opening the theme menu">
  <Lang value="angular">
    \`\`\`ts title="sample.component.ts"
    import { Component } from "@angular/core";
    import { ThemeSelectorComponent } from "@sinequa/atomic-angular";

    @Component({
      selector: "sample-component",
      imports: [ThemeSelectorComponent],
      template: \`<theme-selector scope="main">Theme</theme-selector>\`,
    })
    export class SampleComponent {}
    \`\`\`
  </Lang>
</CodeSample>

## Options [#options]

<TypeTable
  type="{
  scope: { type: &#x22;string&#x22;, description: &#x22;Required. Which ThemeStore scope this selector reads from and writes to.&#x22; },
  showPrivate: { type: &#x22;boolean&#x22;, default: &#x22;false&#x22;, description: &#x22;Include themes flagged private in the menu.&#x22; },
  selectedTheme: { type: &#x22;model<string | undefined>&#x22;, description: &#x22;Two-way — the active theme's name, kept in sync with the scope.&#x22; },
}"
/>

## Pitfalls [#pitfalls]

<Accordions>
  <Accordion title="The trigger button renders empty">
    \`<theme-selector>\` has no default trigger content — its template is \`<button [menuTrigger]="…"><ng-content /></button>\`.
    Project a label, an icon, or both between the tags; an empty \`<theme-selector scope="main" />\` is a button with
    nothing to click on.
  </Accordion>
</Accordions>

## What's next [#whats-next]

<Cards>
  <Card title="ThemeToggle" href="/atomic-angular/theming-and-shell/theme-toggle">
    A light/dark switch for the same scope.
  </Card>
</Cards>
`,a={contents:[{heading:void 0,content:"`<theme-selector>` projects whatever you put inside it as the menu's trigger button — there is no default\nlabel or icon — and opens a menu of every theme registered for the given `scope`, each row swatched with that\ntheme's `primary` color."},{heading:`options`,content:`<TypeTable
  type="{
  scope: { type: &#x22;string&#x22;, description: &#x22;Required. Which ThemeStore scope this selector reads from and writes to.&#x22; },
  showPrivate: { type: &#x22;boolean&#x22;, default: &#x22;false&#x22;, description: &#x22;Include themes flagged private in the menu.&#x22; },
  selectedTheme: { type: &#x22;model<string | undefined>&#x22;, description: &#x22;Two-way — the active theme's name, kept in sync with the scope.&#x22; },
}"
/>`},{heading:`pitfalls`,content:'`<theme-selector>` has no default trigger content — its template is `<button [menuTrigger]="…"><ng-content /></button>`.\nProject a label, an icon, or both between the tags; an empty `<theme-selector scope="main" />` is a button with\nnothing to click on.'},{heading:`whats-next`,content:`A light/dark switch for the same scope.`}],headings:[{id:`minimal-example`,content:`Minimal example`},{id:`options`,content:`Options`},{id:`pitfalls`,content:`Pitfalls`},{id:`whats-next`,content:`What's next`}]},o=[{depth:2,url:`#minimal-example`,title:(0,n.jsx)(n.Fragment,{children:`Minimal example`})},{depth:2,url:`#options`,title:(0,n.jsx)(n.Fragment,{children:`Options`})},{depth:2,url:`#pitfalls`,title:(0,n.jsx)(n.Fragment,{children:`Pitfalls`})},{depth:2,url:`#whats-next`,title:(0,n.jsx)(n.Fragment,{children:`What's next`})}];function s(e){let t={code:`code`,h2:`h2`,p:`p`,pre:`pre`,span:`span`,...e.components},{Accordion:r,Accordions:i,Card:a,Cards:o,CodeSample:s,Lang:c,TypeTable:u}=t;return r||l(`Accordion`,!0),i||l(`Accordions`,!0),a||l(`Card`,!0),o||l(`Cards`,!0),s||l(`CodeSample`,!0),c||l(`Lang`,!0),u||l(`TypeTable`,!0),(0,n.jsxs)(n.Fragment,{children:[(0,n.jsxs)(t.p,{children:[(0,n.jsx)(t.code,{children:`<theme-selector>`}),` projects whatever you put inside it as the menu's trigger button — there is no default
label or icon — and opens a menu of every theme registered for the given `,(0,n.jsx)(t.code,{children:`scope`}),`, each row swatched with that
theme's `,(0,n.jsx)(t.code,{children:`primary`}),` color.`]}),`
`,(0,n.jsx)(t.h2,{id:`minimal-example`,children:`Minimal example`}),`
`,(0,n.jsx)(s,{id:`theme-selector-basic`,title:`A named trigger opening the theme menu`,children:(0,n.jsx)(c,{value:`angular`,children:(0,n.jsx)(n.Fragment,{children:(0,n.jsx)(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-light":`#24292e`,"--shiki-dark":`#e1e4e8`,"--shiki-light-bg":`#fff`,"--shiki-dark-bg":`#24292e`},tabIndex:`0`,title:`sample.component.ts`,icon:`<svg viewBox="0 0 24 24"><path d="M1.125 0C.502 0 0 .502 0 1.125v21.75C0 23.498.502 24 1.125 24h21.75c.623 0 1.125-.502 1.125-1.125V1.125C24 .502 23.498 0 22.875 0zm17.363 9.75c.612 0 1.154.037 1.627.111a6.38 6.38 0 0 1 1.306.34v2.458a3.95 3.95 0 0 0-.643-.361 5.093 5.093 0 0 0-.717-.26 5.453 5.453 0 0 0-1.426-.2c-.3 0-.573.028-.819.086a2.1 2.1 0 0 0-.623.242c-.17.104-.3.229-.393.374a.888.888 0 0 0-.14.49c0 .196.053.373.156.529.104.156.252.304.443.444s.423.276.696.41c.273.135.582.274.926.416.47.197.892.407 1.266.628.374.222.695.473.963.753.268.279.472.598.614.957.142.359.214.776.214 1.253 0 .657-.125 1.21-.373 1.656a3.033 3.033 0 0 1-1.012 1.085 4.38 4.38 0 0 1-1.487.596c-.566.12-1.163.18-1.79.18a9.916 9.916 0 0 1-1.84-.164 5.544 5.544 0 0 1-1.512-.493v-2.63a5.033 5.033 0 0 0 3.237 1.2c.333 0 .624-.03.872-.09.249-.06.456-.144.623-.25.166-.108.29-.234.373-.38a1.023 1.023 0 0 0-.074-1.089 2.12 2.12 0 0 0-.537-.5 5.597 5.597 0 0 0-.807-.444 27.72 27.72 0 0 0-1.007-.436c-.918-.383-1.602-.852-2.053-1.405-.45-.553-.676-1.222-.676-2.005 0-.614.123-1.141.369-1.582.246-.441.58-.804 1.004-1.089a4.494 4.494 0 0 1 1.47-.629 7.536 7.536 0 0 1 1.77-.201zm-15.113.188h9.563v2.166H9.506v9.646H6.789v-9.646H3.375z" fill="currentColor" /></svg>`,children:(0,n.jsxs)(t.code,{children:[(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`import`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` { Component } `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`from`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:` "@angular/core"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`;`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`import`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` { ThemeSelectorComponent } `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`from`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:` "@sinequa/atomic-angular"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`;`})]}),`
`,(0,n.jsx)(t.span,{className:`line`}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`@`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:`Component`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`({`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`  selector: `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`"sample-component"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`,`})]}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`  imports: [ThemeSelectorComponent],`})}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`  template: `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:'`<theme-selector scope="main">Theme</theme-selector>`'}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`,`})]}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`})`})}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`export`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:` class`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:` SampleComponent`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` {}`})]})]})})})})}),`
`,(0,n.jsx)(t.h2,{id:`options`,children:`Options`}),`
`,(0,n.jsx)(u,{type:{scope:{type:`string`,description:`Required. Which ThemeStore scope this selector reads from and writes to.`},showPrivate:{type:`boolean`,default:`false`,description:`Include themes flagged private in the menu.`},selectedTheme:{type:`model<string | undefined>`,description:`Two-way — the active theme's name, kept in sync with the scope.`}}}),`
`,(0,n.jsx)(t.h2,{id:`pitfalls`,children:`Pitfalls`}),`
`,(0,n.jsx)(i,{children:(0,n.jsx)(r,{title:`The trigger button renders empty`,children:(0,n.jsxs)(t.p,{children:[(0,n.jsx)(t.code,{children:`<theme-selector>`}),` has no default trigger content — its template is `,(0,n.jsx)(t.code,{children:`<button [menuTrigger]="…"><ng-content /></button>`}),`.
Project a label, an icon, or both between the tags; an empty `,(0,n.jsx)(t.code,{children:`<theme-selector scope="main" />`}),` is a button with
nothing to click on.`]})})}),`
`,(0,n.jsx)(t.h2,{id:`whats-next`,children:`What's next`}),`
`,(0,n.jsx)(o,{children:(0,n.jsx)(a,{title:`ThemeToggle`,href:`/atomic-angular/theming-and-shell/theme-toggle`,children:(0,n.jsx)(t.p,{children:`A light/dark switch for the same scope.`})})})]})}function c(e={}){let{wrapper:t}=e.components||{};return t?(0,n.jsx)(t,{...e,children:(0,n.jsx)(s,{...e})}):s(e)}function l(e,t){throw Error(`Expected `+(t?`component`:`object`)+" `"+e+"` to be defined: you likely forgot to import, pass, or provide it.")}export{i as _markdown,c as default,r as frontmatter,a as structuredData,o as toc};