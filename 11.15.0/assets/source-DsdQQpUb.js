import{r as e}from"./rolldown-runtime-XKyaHtl9.js";import{t}from"./jsx-runtime-LKYXHABd.js";var n=e(t()),r={title:`SelectArticle`,description:`Select an article on click or Enter — replace it as the current selection, redirect to a preview route, or emit it — from a single directive.`,icon:`MousePointerClick`},i=`

\`[selectArticle]\` selects an article when its host element is clicked or receives an Enter keypress, using one
of three strategies.

## Minimal example [#minimal-example]

<CodeSample id="select-article-basic" title="Selecting a result row">
  <Lang value="angular">
    \`\`\`ts title="result-row.component.ts"
    import { Component, input } from "@angular/core";
    import { SelectArticleDirective } from "@sinequa/atomic-angular";
    import type { Article } from "@sinequa/atomic";

    @Component({
      selector: "result-row",
      imports: [SelectArticleDirective],
      template: \`<div [article]="article()" selectArticle class="cursor-pointer">{{ article().title }}</div>\`,
    })
    export class ResultRowComponent {
      readonly article = input.required<Article>();
    }
    \`\`\`
  </Lang>
</CodeSample>

## Options [#options]

<TypeTable
  type="{
  article: { type: &#x22;Partial<Article> | undefined&#x22;, description: &#x22;Required. The article to select on click or Enter.&#x22; },
  strategy: {
    type: '&#x22;replace&#x22; | &#x22;redirect&#x22; | &#x22;emit&#x22;',
    default: '&#x22;replace&#x22;',
    description: '&#x22;replace&#x22; makes the article the current selection, &#x22;redirect&#x22; navigates to a preview route, &#x22;emit&#x22; only fires \`selected\`.',
  },
  redirectUrl: { type: &#x22;string&#x22;, default: '&#x22;/preview&#x22;', description: 'The route to navigate to when strategy is &#x22;redirect&#x22; (appended with the article\\'s id).' },
}"
/>

This directive has one output, \`selected\` (\`OutputEmitterRef<void>\`), emitted only when \`strategy="emit"\`.

## Pitfalls [#pitfalls]

<Accordions>
  <Accordion title="strategy=&#x22;redirect&#x22; replaces the current selection instead of navigating, for some articles">
    \`"redirect"\` only navigates when the article has an \`id\`. Without one, it falls back to \`"replace"\` — the same
    behavior as if no strategy were set at all. Make sure the \`article\` passed in actually carries an \`id\` before
    relying on the redirect.
  </Accordion>
</Accordions>

## What's next [#whats-next]

<Cards>
  <Card title="OpenArticleOnCtrlEnter" href="/atomic-angular/preview/open-article-on-ctrl-enter">
    Open an article in a new tab instead, on Ctrl+Enter.
  </Card>
</Cards>
`,a={contents:[{heading:void 0,content:"`[selectArticle]` selects an article when its host element is clicked or receives an Enter keypress, using one\nof three strategies."},{heading:`options`,content:`<TypeTable
  type="{
  article: { type: &#x22;Partial<Article> | undefined&#x22;, description: &#x22;Required. The article to select on click or Enter.&#x22; },
  strategy: {
    type: '&#x22;replace&#x22; | &#x22;redirect&#x22; | &#x22;emit&#x22;',
    default: '&#x22;replace&#x22;',
    description: '&#x22;replace&#x22; makes the article the current selection, &#x22;redirect&#x22; navigates to a preview route, &#x22;emit&#x22; only fires \`selected\`.',
  },
  redirectUrl: { type: &#x22;string&#x22;, default: '&#x22;/preview&#x22;', description: 'The route to navigate to when strategy is &#x22;redirect&#x22; (appended with the article\\'s id).' },
}"
/>`},{heading:`options`,content:'This directive has one output, `selected` (`OutputEmitterRef<void>`), emitted only when `strategy="emit"`.'},{heading:`pitfalls`,content:'`"redirect"` only navigates when the article has an `id`. Without one, it falls back to `"replace"` — the same\nbehavior as if no strategy were set at all. Make sure the `article` passed in actually carries an `id` before\nrelying on the redirect.'},{heading:`whats-next`,content:`Open an article in a new tab instead, on Ctrl+Enter.`}],headings:[{id:`minimal-example`,content:`Minimal example`},{id:`options`,content:`Options`},{id:`pitfalls`,content:`Pitfalls`},{id:`whats-next`,content:`What's next`}]},o=[{depth:2,url:`#minimal-example`,title:(0,n.jsx)(n.Fragment,{children:`Minimal example`})},{depth:2,url:`#options`,title:(0,n.jsx)(n.Fragment,{children:`Options`})},{depth:2,url:`#pitfalls`,title:(0,n.jsx)(n.Fragment,{children:`Pitfalls`})},{depth:2,url:`#whats-next`,title:(0,n.jsx)(n.Fragment,{children:`What's next`})}];function s(e){let t={code:`code`,h2:`h2`,p:`p`,pre:`pre`,span:`span`,...e.components},{Accordion:r,Accordions:i,Card:a,Cards:o,CodeSample:s,Lang:c,TypeTable:u}=t;return r||l(`Accordion`,!0),i||l(`Accordions`,!0),a||l(`Card`,!0),o||l(`Cards`,!0),s||l(`CodeSample`,!0),c||l(`Lang`,!0),u||l(`TypeTable`,!0),(0,n.jsxs)(n.Fragment,{children:[(0,n.jsxs)(t.p,{children:[(0,n.jsx)(t.code,{children:`[selectArticle]`}),` selects an article when its host element is clicked or receives an Enter keypress, using one
of three strategies.`]}),`
`,(0,n.jsx)(t.h2,{id:`minimal-example`,children:`Minimal example`}),`
`,(0,n.jsx)(s,{id:`select-article-basic`,title:`Selecting a result row`,children:(0,n.jsx)(c,{value:`angular`,children:(0,n.jsx)(n.Fragment,{children:(0,n.jsx)(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-light":`#24292e`,"--shiki-dark":`#e1e4e8`,"--shiki-light-bg":`#fff`,"--shiki-dark-bg":`#24292e`},tabIndex:`0`,title:`result-row.component.ts`,icon:`<svg viewBox="0 0 24 24"><path d="M1.125 0C.502 0 0 .502 0 1.125v21.75C0 23.498.502 24 1.125 24h21.75c.623 0 1.125-.502 1.125-1.125V1.125C24 .502 23.498 0 22.875 0zm17.363 9.75c.612 0 1.154.037 1.627.111a6.38 6.38 0 0 1 1.306.34v2.458a3.95 3.95 0 0 0-.643-.361 5.093 5.093 0 0 0-.717-.26 5.453 5.453 0 0 0-1.426-.2c-.3 0-.573.028-.819.086a2.1 2.1 0 0 0-.623.242c-.17.104-.3.229-.393.374a.888.888 0 0 0-.14.49c0 .196.053.373.156.529.104.156.252.304.443.444s.423.276.696.41c.273.135.582.274.926.416.47.197.892.407 1.266.628.374.222.695.473.963.753.268.279.472.598.614.957.142.359.214.776.214 1.253 0 .657-.125 1.21-.373 1.656a3.033 3.033 0 0 1-1.012 1.085 4.38 4.38 0 0 1-1.487.596c-.566.12-1.163.18-1.79.18a9.916 9.916 0 0 1-1.84-.164 5.544 5.544 0 0 1-1.512-.493v-2.63a5.033 5.033 0 0 0 3.237 1.2c.333 0 .624-.03.872-.09.249-.06.456-.144.623-.25.166-.108.29-.234.373-.38a1.023 1.023 0 0 0-.074-1.089 2.12 2.12 0 0 0-.537-.5 5.597 5.597 0 0 0-.807-.444 27.72 27.72 0 0 0-1.007-.436c-.918-.383-1.602-.852-2.053-1.405-.45-.553-.676-1.222-.676-2.005 0-.614.123-1.141.369-1.582.246-.441.58-.804 1.004-1.089a4.494 4.494 0 0 1 1.47-.629 7.536 7.536 0 0 1 1.77-.201zm-15.113.188h9.563v2.166H9.506v9.646H6.789v-9.646H3.375z" fill="currentColor" /></svg>`,children:(0,n.jsxs)(t.code,{children:[(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`import`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` { Component, input } `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`from`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:` "@angular/core"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`;`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`import`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` { SelectArticleDirective } `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`from`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:` "@sinequa/atomic-angular"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`;`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`import`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:` type`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` { Article } `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`from`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:` "@sinequa/atomic"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`;`})]}),`
`,(0,n.jsx)(t.span,{className:`line`}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`@`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:`Component`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`({`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`  selector: `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`"result-row"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`,`})]}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`  imports: [SelectArticleDirective],`})}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`  template: `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:'`<div [article]="article()" selectArticle class="cursor-pointer">{{ article().title }}</div>`'}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`,`})]}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`})`})}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`export`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:` class`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:` ResultRowComponent`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` {`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`  readonly`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#E36209`,"--shiki-dark":`#FFAB70`},children:` article`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:` =`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` input.`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:`required`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`<`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:`Article`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`>();`})]}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`}`})})]})})})})}),`
`,(0,n.jsx)(t.h2,{id:`options`,children:`Options`}),`
`,(0,n.jsx)(u,{type:{article:{type:`Partial<Article> | undefined`,description:`Required. The article to select on click or Enter.`},strategy:{type:`"replace" | "redirect" | "emit"`,default:`"replace"`,description:'"replace" makes the article the current selection, "redirect" navigates to a preview route, "emit" only fires `selected`.'},redirectUrl:{type:`string`,default:`"/preview"`,description:`The route to navigate to when strategy is "redirect" (appended with the article's id).`}}}),`
`,(0,n.jsxs)(t.p,{children:[`This directive has one output, `,(0,n.jsx)(t.code,{children:`selected`}),` (`,(0,n.jsx)(t.code,{children:`OutputEmitterRef<void>`}),`), emitted only when `,(0,n.jsx)(t.code,{children:`strategy="emit"`}),`.`]}),`
`,(0,n.jsx)(t.h2,{id:`pitfalls`,children:`Pitfalls`}),`
`,(0,n.jsx)(i,{children:(0,n.jsx)(r,{title:`strategy="redirect" replaces the current selection instead of navigating, for some articles`,children:(0,n.jsxs)(t.p,{children:[(0,n.jsx)(t.code,{children:`"redirect"`}),` only navigates when the article has an `,(0,n.jsx)(t.code,{children:`id`}),`. Without one, it falls back to `,(0,n.jsx)(t.code,{children:`"replace"`}),` — the same
behavior as if no strategy were set at all. Make sure the `,(0,n.jsx)(t.code,{children:`article`}),` passed in actually carries an `,(0,n.jsx)(t.code,{children:`id`}),` before
relying on the redirect.`]})})}),`
`,(0,n.jsx)(t.h2,{id:`whats-next`,children:`What's next`}),`
`,(0,n.jsx)(o,{children:(0,n.jsx)(a,{title:`OpenArticleOnCtrlEnter`,href:`/atomic-angular/preview/open-article-on-ctrl-enter`,children:(0,n.jsx)(t.p,{children:`Open an article in a new tab instead, on Ctrl+Enter.`})})})]})}function c(e={}){let{wrapper:t}=e.components||{};return t?(0,n.jsx)(t,{...e,children:(0,n.jsx)(s,{...e})}):s(e)}function l(e,t){throw Error(`Expected `+(t?`component`:`object`)+" `"+e+"` to be defined: you likely forgot to import, pass, or provide it.")}export{i as _markdown,c as default,r as frontmatter,a as structuredData,o as toc};