import{r as e}from"./rolldown-runtime-XKyaHtl9.js";import{t}from"./jsx-runtime-LKYXHABd.js";var n=e(t()),r={title:`Loading Dots`,description:`Three dots that wave one after the other — a quiet loader for a control or a panel that is waiting for its content, used by the preview and by the Load more button of the facets.`,icon:`Ellipsis`},i=`

\`<loading-dots>\` is the loader of the preview while a document is fetched, converted and scrolled to its page, of the
Extracts tab of the find results, and of the **Load more** button of the list and tree facets: three dots that wave one
after the other, in place of a spinner.

\`\`\`html
<loading-dots size="lg" class="text-(--font-primary-base)" [label]="'preview.loading' | transloco" />
\`\`\`

The dots are drawn in the current text colour: the colour, the margin and the place are the host's, through its \`class\`.
Under \`prefers-reduced-motion\` the dots keep still.

## Accessibility [#accessibility]

Without a \`label\` the component is decoration (\`aria-hidden="true"\`): use it inside a control that already says it is
busy, as the Load more button does with \`aria-busy\`. With a \`label\` it is a polite live region (\`role="status"\`) that
says it to a screen reader and shows nothing but the dots.

## API [#api]

<TypeTable
  type="{
  size: { type: '&#x22;sm&#x22; | &#x22;md&#x22; | &#x22;lg&#x22;', default: '&#x22;md&#x22;', description: &#x22;The size of the dots: 6px (fits in a button), 8px (next to a line of text) or 12px (stands alone in a panel). The room between them follows.&#x22; },
  label: { type: &#x22;string&#x22;, description: &#x22;What a screen reader says while it waits. Without it the dots are decoration only.&#x22; },
}"
/>
`,a={contents:[{heading:void 0,content:`\`<loading-dots>\` is the loader of the preview while a document is fetched, converted and scrolled to its page, of the
Extracts tab of the find results, and of the **Load more** button of the list and tree facets: three dots that wave one
after the other, in place of a spinner.`},{heading:void 0,content:"The dots are drawn in the current text colour: the colour, the margin and the place are the host's, through its `class`.\nUnder `prefers-reduced-motion` the dots keep still."},{heading:`accessibility`,content:'Without a `label` the component is decoration (`aria-hidden="true"`): use it inside a control that already says it is\nbusy, as the Load more button does with `aria-busy`. With a `label` it is a polite live region (`role="status"`) that\nsays it to a screen reader and shows nothing but the dots.'},{heading:`api`,content:`<TypeTable
  type="{
  size: { type: '&#x22;sm&#x22; | &#x22;md&#x22; | &#x22;lg&#x22;', default: '&#x22;md&#x22;', description: &#x22;The size of the dots: 6px (fits in a button), 8px (next to a line of text) or 12px (stands alone in a panel). The room between them follows.&#x22; },
  label: { type: &#x22;string&#x22;, description: &#x22;What a screen reader says while it waits. Without it the dots are decoration only.&#x22; },
}"
/>`}],headings:[{id:`accessibility`,content:`Accessibility`},{id:`api`,content:`API`}]},o=[{depth:2,url:`#accessibility`,title:(0,n.jsx)(n.Fragment,{children:`Accessibility`})},{depth:2,url:`#api`,title:(0,n.jsx)(n.Fragment,{children:`API`})}];function s(e){let t={code:`code`,h2:`h2`,p:`p`,pre:`pre`,span:`span`,strong:`strong`,...e.components},{TypeTable:r}=t;return r||l(`TypeTable`,!0),(0,n.jsxs)(n.Fragment,{children:[(0,n.jsxs)(t.p,{children:[(0,n.jsx)(t.code,{children:`<loading-dots>`}),` is the loader of the preview while a document is fetched, converted and scrolled to its page, of the
Extracts tab of the find results, and of the `,(0,n.jsx)(t.strong,{children:`Load more`}),` button of the list and tree facets: three dots that wave one
after the other, in place of a spinner.`]}),`
`,(0,n.jsx)(n.Fragment,{children:(0,n.jsx)(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-light":`#24292e`,"--shiki-dark":`#e1e4e8`,"--shiki-light-bg":`#fff`,"--shiki-dark-bg":`#24292e`},tabIndex:`0`,icon:`<svg viewBox="0 0 24 24"><path d="M 6,1 C 4.354992,1 3,2.354992 3,4 v 16 c 0,1.645008 1.354992,3 3,3 h 12 c 1.645008,0 3,-1.354992 3,-3 V 8 7 A 1.0001,1.0001 0 0 0 20.707031,6.2929687 l -5,-5 A 1.0001,1.0001 0 0 0 15,1 h -1 z m 0,2 h 7 v 3 c 0,1.645008 1.354992,3 3,3 h 3 v 11 c 0,0.564129 -0.435871,1 -1,1 H 6 C 5.4358712,21 5,20.564129 5,20 V 4 C 5,3.4358712 5.4358712,3 6,3 Z M 15,3.4140625 18.585937,7 H 16 C 15.435871,7 15,6.5641288 15,6 Z" fill="currentColor" /></svg>`,children:(0,n.jsx)(t.code,{children:(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`<`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#22863A`,"--shiki-dark":`#85E89D`},children:`loading-dots`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:` size`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`=`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`"lg"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:` class`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`=`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`"text-(--font-primary-base)"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:` [label]`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`=`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`"'preview.loading' | transloco"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` />`})]})})})}),`
`,(0,n.jsxs)(t.p,{children:[`The dots are drawn in the current text colour: the colour, the margin and the place are the host's, through its `,(0,n.jsx)(t.code,{children:`class`}),`.
Under `,(0,n.jsx)(t.code,{children:`prefers-reduced-motion`}),` the dots keep still.`]}),`
`,(0,n.jsx)(t.h2,{id:`accessibility`,children:`Accessibility`}),`
`,(0,n.jsxs)(t.p,{children:[`Without a `,(0,n.jsx)(t.code,{children:`label`}),` the component is decoration (`,(0,n.jsx)(t.code,{children:`aria-hidden="true"`}),`): use it inside a control that already says it is
busy, as the Load more button does with `,(0,n.jsx)(t.code,{children:`aria-busy`}),`. With a `,(0,n.jsx)(t.code,{children:`label`}),` it is a polite live region (`,(0,n.jsx)(t.code,{children:`role="status"`}),`) that
says it to a screen reader and shows nothing but the dots.`]}),`
`,(0,n.jsx)(t.h2,{id:`api`,children:`API`}),`
`,(0,n.jsx)(r,{type:{size:{type:`"sm" | "md" | "lg"`,default:`"md"`,description:`The size of the dots: 6px (fits in a button), 8px (next to a line of text) or 12px (stands alone in a panel). The room between them follows.`},label:{type:`string`,description:`What a screen reader says while it waits. Without it the dots are decoration only.`}}})]})}function c(e={}){let{wrapper:t}=e.components||{};return t?(0,n.jsx)(t,{...e,children:(0,n.jsx)(s,{...e})}):s(e)}function l(e,t){throw Error(`Expected `+(t?`component`:`object`)+" `"+e+"` to be defined: you likely forgot to import, pass, or provide it.")}export{i as _markdown,c as default,r as frontmatter,a as structuredData,o as toc};