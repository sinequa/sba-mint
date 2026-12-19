import{r as e}from"./rolldown-runtime-XKyaHtl9.js";import{t}from"./jsx-runtime-LKYXHABd.js";var n=e(t()),r={title:`Custom elements`,description:`Use the workspaces view, the save-to-workspace picker and the mention list from a page that is not Angular, as custom elements with a prebuilt stylesheet.`,icon:`Code`},i=`

\`@sinequa/atomic-angular/workspace-elements\` wraps the components of \`document-workspaces\` with \`@angular/elements\`:
\`<lexiq-workspaces>\`, \`<lexiq-workspace-picker>\` and \`<lexiq-workspace-mention-list>\`. An Angular application should use
the components directly; the elements are for hosts that have no Angular component to put them in.

## Minimal example [#minimal-example]

<CodeSample id="custom-elements-basic" title="A page with no Angular of its own">
  <Lang value="angular">
    \`\`\`ts title="main.ts"
    import { bootstrapLexiqWorkspacesElements } from "@sinequa/atomic-angular/workspace-elements";

    // Transloco and the @sinequa/atomic configuration are the page's to provide: add their providers here.
    await bootstrapLexiqWorkspacesElements({ providers: [] });
    \`\`\`
  </Lang>
</CodeSample>

\`\`\`html
<link rel="stylesheet" href="node_modules/@sinequa/atomic-angular/workspace-elements/styles/lexiq-workspaces.css" />
<lexiq-workspaces upload-endpoint="/tus" query-name="_query" theme="light"></lexiq-workspaces>
\`\`\`

Importing the entry registers nothing: registration is explicit — \`bootstrapLexiqWorkspacesElements()\` for a page with no
Angular (it starts a zoneless application and registers the three tags on it), \`provideLexiqWorkspacesElements()\` among the
providers of an Angular application, or \`defineLexiqWorkspacePicker(injector)\` and its two siblings for one element only.

## How it works [#how-it-works]

The elements render in the page's own DOM, not in a shadow root, and through the application's injector: they share its
Transloco configuration, its \`@sinequa/atomic\` setup and its \`WorkspacesStore\` with the rest of the page.

Because they live in the page's DOM, the page provides their styles. Two ways:

* **A Tailwind build that scans the library**, as for the Angular components.
* **The prebuilt stylesheet**, \`workspace-elements/styles/lexiq-workspaces.css\`, for a page without a Tailwind build.
  It holds the galactik tokens as a *fallback* (a host that already defines them keeps its own), a small reset limited
  to the elements and the dialogs they open, and exactly the utilities the components use — unlayered, so a class beats
  the page's own \`h3 { … }\` or \`p { … }\`. The dark tokens apply under a \`.dark\` class: \`theme="dark"\` on
  \`<lexiq-workspaces>\` puts it on the element.

## Reference [#reference]

<TypeTable
  type="{
  &#x22;<lexiq-workspaces>&#x22;: {
    type: &#x22;attributes&#x22;,
    description: &#x22;upload-endpoint, query-name, theme (light or dark), workspace-id. Methods: showList(), showDetail(id), addWorkspace().&#x22;,
  },
  &#x22;<lexiq-workspace-picker>&#x22;: {
    type: &#x22;methods&#x22;,
    description: &#x22;openSaveCard(anchor, { documents }) and openMoveMenu(anchor, documentIds, { fromWorkspaceId }). Events: save (detail: { name }) and moved.&#x22;,
  },
  &#x22;<lexiq-workspace-mention-list>&#x22;: {
    type: &#x22;attributes, method and property&#x22;,
    description: &#x22;searchable, select-all, allow-create, search-fields (name or name+description), and the selectedIds property to own the ticks. Method selectById(id), and items (the rows, for a host that draws its own menu). Events: selection-changed (detail: { ids, count }) and workspace-created (detail: the workspace).&#x22;,
  },
}"
/>

\`<lexiq-workspaces>\` dispatches \`lexiq-workspaces:workspace-created\` and \`lexiq-workspaces:workspace-updated\` (detail:
\`{ workspace }\`), and \`lexiq-workspaces:ask-followup\`. All the events bubble and cross a shadow boundary, which
\`@angular/elements\` does not do by itself.

## Pitfalls [#pitfalls]

<Accordions>
  <Accordion title="The elements render unstyled">
    They take their styles from the page. Load \`lexiq-workspaces.css\`, or make the page's Tailwind build scan the library.
    The tokens in the stylesheet are only a fallback: a page that defines its own galactik tokens keeps them.
  </Accordion>

  <Accordion title="An element does nothing, and customElements.get() returns undefined">
    Nothing was registered: importing the entry does not register anything. Call \`bootstrapLexiqWorkspacesElements()\`,
    or add \`provideLexiqWorkspacesElements()\` to the providers.
  </Accordion>

  <Accordion title="A listener for lexiq-workspaces:workspace-created never fires in an Angular template">
    Event names with a colon cannot be bound as \`(lexiq-workspaces:workspace-created)\`. Add the listener with
    \`addEventListener\` on the element.
  </Accordion>
</Accordions>

## What's next [#whats-next]

<Cards>
  <Card title="WorkspacesShell" href="/atomic-angular/workspaces/workspaces-shell">
    The component \`<lexiq-workspaces>\` wraps.
  </Card>
</Cards>
`,a={contents:[{heading:void 0,content:"`@sinequa/atomic-angular/workspace-elements` wraps the components of `document-workspaces` with `@angular/elements`:\n`<lexiq-workspaces>`, `<lexiq-workspace-picker>` and `<lexiq-workspace-mention-list>`. An Angular application should use\nthe components directly; the elements are for hosts that have no Angular component to put them in."},{heading:`minimal-example`,content:"Importing the entry registers nothing: registration is explicit — `bootstrapLexiqWorkspacesElements()` for a page with no\nAngular (it starts a zoneless application and registers the three tags on it), `provideLexiqWorkspacesElements()` among the\nproviders of an Angular application, or `defineLexiqWorkspacePicker(injector)` and its two siblings for one element only."},{heading:`how-it-works`,content:"The elements render in the page's own DOM, not in a shadow root, and through the application's injector: they share its\nTransloco configuration, its `@sinequa/atomic` setup and its `WorkspacesStore` with the rest of the page."},{heading:`how-it-works`,content:`Because they live in the page's DOM, the page provides their styles. Two ways:`},{heading:`how-it-works`,content:`**A Tailwind build that scans the library**, as for the Angular components.`},{heading:`how-it-works`,content:'**The prebuilt stylesheet**, `workspace-elements/styles/lexiq-workspaces.css`, for a page without a Tailwind build.\nIt holds the galactik tokens as a *fallback* (a host that already defines them keeps its own), a small reset limited\nto the elements and the dialogs they open, and exactly the utilities the components use — unlayered, so a class beats\nthe page\'s own `h3 { … }` or `p { … }`. The dark tokens apply under a `.dark` class: `theme="dark"` on\n`<lexiq-workspaces>` puts it on the element.'},{heading:`reference`,content:`<TypeTable
  type="{
  &#x22;<lexiq-workspaces>&#x22;: {
    type: &#x22;attributes&#x22;,
    description: &#x22;upload-endpoint, query-name, theme (light or dark), workspace-id. Methods: showList(), showDetail(id), addWorkspace().&#x22;,
  },
  &#x22;<lexiq-workspace-picker>&#x22;: {
    type: &#x22;methods&#x22;,
    description: &#x22;openSaveCard(anchor, { documents }) and openMoveMenu(anchor, documentIds, { fromWorkspaceId }). Events: save (detail: { name }) and moved.&#x22;,
  },
  &#x22;<lexiq-workspace-mention-list>&#x22;: {
    type: &#x22;attributes, method and property&#x22;,
    description: &#x22;searchable, select-all, allow-create, search-fields (name or name+description), and the selectedIds property to own the ticks. Method selectById(id), and items (the rows, for a host that draws its own menu). Events: selection-changed (detail: { ids, count }) and workspace-created (detail: the workspace).&#x22;,
  },
}"
/>`},{heading:`reference`,content:"`<lexiq-workspaces>` dispatches `lexiq-workspaces:workspace-created` and `lexiq-workspaces:workspace-updated` (detail:\n`{ workspace }`), and `lexiq-workspaces:ask-followup`. All the events bubble and cross a shadow boundary, which\n`@angular/elements` does not do by itself."},{heading:`pitfalls`,content:"They take their styles from the page. Load `lexiq-workspaces.css`, or make the page's Tailwind build scan the library.\nThe tokens in the stylesheet are only a fallback: a page that defines its own galactik tokens keeps them."},{heading:`pitfalls`,content:"Nothing was registered: importing the entry does not register anything. Call `bootstrapLexiqWorkspacesElements()`,\nor add `provideLexiqWorkspacesElements()` to the providers."},{heading:`pitfalls`,content:"Event names with a colon cannot be bound as `(lexiq-workspaces:workspace-created)`. Add the listener with\n`addEventListener` on the element."},{heading:`whats-next`,content:"The component `<lexiq-workspaces>` wraps."}],headings:[{id:`minimal-example`,content:`Minimal example`},{id:`how-it-works`,content:`How it works`},{id:`reference`,content:`Reference`},{id:`pitfalls`,content:`Pitfalls`},{id:`whats-next`,content:`What's next`}]},o=[{depth:2,url:`#minimal-example`,title:(0,n.jsx)(n.Fragment,{children:`Minimal example`})},{depth:2,url:`#how-it-works`,title:(0,n.jsx)(n.Fragment,{children:`How it works`})},{depth:2,url:`#reference`,title:(0,n.jsx)(n.Fragment,{children:`Reference`})},{depth:2,url:`#pitfalls`,title:(0,n.jsx)(n.Fragment,{children:`Pitfalls`})},{depth:2,url:`#whats-next`,title:(0,n.jsx)(n.Fragment,{children:`What's next`})}];function s(e){let t={code:`code`,em:`em`,h2:`h2`,li:`li`,p:`p`,pre:`pre`,span:`span`,strong:`strong`,ul:`ul`,...e.components},{Accordion:r,Accordions:i,Card:a,Cards:o,CodeSample:s,Lang:c,TypeTable:u}=t;return r||l(`Accordion`,!0),i||l(`Accordions`,!0),a||l(`Card`,!0),o||l(`Cards`,!0),s||l(`CodeSample`,!0),c||l(`Lang`,!0),u||l(`TypeTable`,!0),(0,n.jsxs)(n.Fragment,{children:[(0,n.jsxs)(t.p,{children:[(0,n.jsx)(t.code,{children:`@sinequa/atomic-angular/workspace-elements`}),` wraps the components of `,(0,n.jsx)(t.code,{children:`document-workspaces`}),` with `,(0,n.jsx)(t.code,{children:`@angular/elements`}),`:
`,(0,n.jsx)(t.code,{children:`<lexiq-workspaces>`}),`, `,(0,n.jsx)(t.code,{children:`<lexiq-workspace-picker>`}),` and `,(0,n.jsx)(t.code,{children:`<lexiq-workspace-mention-list>`}),`. An Angular application should use
the components directly; the elements are for hosts that have no Angular component to put them in.`]}),`
`,(0,n.jsx)(t.h2,{id:`minimal-example`,children:`Minimal example`}),`
`,(0,n.jsx)(s,{id:`custom-elements-basic`,title:`A page with no Angular of its own`,children:(0,n.jsx)(c,{value:`angular`,children:(0,n.jsx)(n.Fragment,{children:(0,n.jsx)(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-light":`#24292e`,"--shiki-dark":`#e1e4e8`,"--shiki-light-bg":`#fff`,"--shiki-dark-bg":`#24292e`},tabIndex:`0`,title:`main.ts`,icon:`<svg viewBox="0 0 24 24"><path d="M1.125 0C.502 0 0 .502 0 1.125v21.75C0 23.498.502 24 1.125 24h21.75c.623 0 1.125-.502 1.125-1.125V1.125C24 .502 23.498 0 22.875 0zm17.363 9.75c.612 0 1.154.037 1.627.111a6.38 6.38 0 0 1 1.306.34v2.458a3.95 3.95 0 0 0-.643-.361 5.093 5.093 0 0 0-.717-.26 5.453 5.453 0 0 0-1.426-.2c-.3 0-.573.028-.819.086a2.1 2.1 0 0 0-.623.242c-.17.104-.3.229-.393.374a.888.888 0 0 0-.14.49c0 .196.053.373.156.529.104.156.252.304.443.444s.423.276.696.41c.273.135.582.274.926.416.47.197.892.407 1.266.628.374.222.695.473.963.753.268.279.472.598.614.957.142.359.214.776.214 1.253 0 .657-.125 1.21-.373 1.656a3.033 3.033 0 0 1-1.012 1.085 4.38 4.38 0 0 1-1.487.596c-.566.12-1.163.18-1.79.18a9.916 9.916 0 0 1-1.84-.164 5.544 5.544 0 0 1-1.512-.493v-2.63a5.033 5.033 0 0 0 3.237 1.2c.333 0 .624-.03.872-.09.249-.06.456-.144.623-.25.166-.108.29-.234.373-.38a1.023 1.023 0 0 0-.074-1.089 2.12 2.12 0 0 0-.537-.5 5.597 5.597 0 0 0-.807-.444 27.72 27.72 0 0 0-1.007-.436c-.918-.383-1.602-.852-2.053-1.405-.45-.553-.676-1.222-.676-2.005 0-.614.123-1.141.369-1.582.246-.441.58-.804 1.004-1.089a4.494 4.494 0 0 1 1.47-.629 7.536 7.536 0 0 1 1.77-.201zm-15.113.188h9.563v2.166H9.506v9.646H6.789v-9.646H3.375z" fill="currentColor" /></svg>`,children:(0,n.jsxs)(t.code,{children:[(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`import`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` { bootstrapLexiqWorkspacesElements } `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`from`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:` "@sinequa/atomic-angular/workspace-elements"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`;`})]}),`
`,(0,n.jsx)(t.span,{className:`line`}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#6A737D`,"--shiki-dark":`#6A737D`},children:`// Transloco and the @sinequa/atomic configuration are the page's to provide: add their providers here.`})}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`await`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:` bootstrapLexiqWorkspacesElements`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`({ providers: [] });`})]})]})})})})}),`
`,(0,n.jsx)(n.Fragment,{children:(0,n.jsx)(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-light":`#24292e`,"--shiki-dark":`#e1e4e8`,"--shiki-light-bg":`#fff`,"--shiki-dark-bg":`#24292e`},tabIndex:`0`,icon:`<svg viewBox="0 0 24 24"><path d="M 6,1 C 4.354992,1 3,2.354992 3,4 v 16 c 0,1.645008 1.354992,3 3,3 h 12 c 1.645008,0 3,-1.354992 3,-3 V 8 7 A 1.0001,1.0001 0 0 0 20.707031,6.2929687 l -5,-5 A 1.0001,1.0001 0 0 0 15,1 h -1 z m 0,2 h 7 v 3 c 0,1.645008 1.354992,3 3,3 h 3 v 11 c 0,0.564129 -0.435871,1 -1,1 H 6 C 5.4358712,21 5,20.564129 5,20 V 4 C 5,3.4358712 5.4358712,3 6,3 Z M 15,3.4140625 18.585937,7 H 16 C 15.435871,7 15,6.5641288 15,6 Z" fill="currentColor" /></svg>`,children:(0,n.jsxs)(t.code,{children:[(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`<`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#22863A`,"--shiki-dark":`#85E89D`},children:`link`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:` rel`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`=`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`"stylesheet"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:` href`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`=`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`"node_modules/@sinequa/atomic-angular/workspace-elements/styles/lexiq-workspaces.css"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` />`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`<`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#22863A`,"--shiki-dark":`#85E89D`},children:`lexiq-workspaces`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:` upload-endpoint`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`=`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`"/tus"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:` query-name`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`=`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`"_query"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:` theme`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`=`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`"light"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`></`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#22863A`,"--shiki-dark":`#85E89D`},children:`lexiq-workspaces`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`>`})]})]})})}),`
`,(0,n.jsxs)(t.p,{children:[`Importing the entry registers nothing: registration is explicit — `,(0,n.jsx)(t.code,{children:`bootstrapLexiqWorkspacesElements()`}),` for a page with no
Angular (it starts a zoneless application and registers the three tags on it), `,(0,n.jsx)(t.code,{children:`provideLexiqWorkspacesElements()`}),` among the
providers of an Angular application, or `,(0,n.jsx)(t.code,{children:`defineLexiqWorkspacePicker(injector)`}),` and its two siblings for one element only.`]}),`
`,(0,n.jsx)(t.h2,{id:`how-it-works`,children:`How it works`}),`
`,(0,n.jsxs)(t.p,{children:[`The elements render in the page's own DOM, not in a shadow root, and through the application's injector: they share its
Transloco configuration, its `,(0,n.jsx)(t.code,{children:`@sinequa/atomic`}),` setup and its `,(0,n.jsx)(t.code,{children:`WorkspacesStore`}),` with the rest of the page.`]}),`
`,(0,n.jsx)(t.p,{children:`Because they live in the page's DOM, the page provides their styles. Two ways:`}),`
`,(0,n.jsxs)(t.ul,{children:[`
`,(0,n.jsxs)(t.li,{children:[(0,n.jsx)(t.strong,{children:`A Tailwind build that scans the library`}),`, as for the Angular components.`]}),`
`,(0,n.jsxs)(t.li,{children:[(0,n.jsx)(t.strong,{children:`The prebuilt stylesheet`}),`, `,(0,n.jsx)(t.code,{children:`workspace-elements/styles/lexiq-workspaces.css`}),`, for a page without a Tailwind build.
It holds the galactik tokens as a `,(0,n.jsx)(t.em,{children:`fallback`}),` (a host that already defines them keeps its own), a small reset limited
to the elements and the dialogs they open, and exactly the utilities the components use — unlayered, so a class beats
the page's own `,(0,n.jsx)(t.code,{children:`h3 { … }`}),` or `,(0,n.jsx)(t.code,{children:`p { … }`}),`. The dark tokens apply under a `,(0,n.jsx)(t.code,{children:`.dark`}),` class: `,(0,n.jsx)(t.code,{children:`theme="dark"`}),` on
`,(0,n.jsx)(t.code,{children:`<lexiq-workspaces>`}),` puts it on the element.`]}),`
`]}),`
`,(0,n.jsx)(t.h2,{id:`reference`,children:`Reference`}),`
`,(0,n.jsx)(u,{type:{"<lexiq-workspaces>":{type:`attributes`,description:`upload-endpoint, query-name, theme (light or dark), workspace-id. Methods: showList(), showDetail(id), addWorkspace().`},"<lexiq-workspace-picker>":{type:`methods`,description:`openSaveCard(anchor, { documents }) and openMoveMenu(anchor, documentIds, { fromWorkspaceId }). Events: save (detail: { name }) and moved.`},"<lexiq-workspace-mention-list>":{type:`attributes, method and property`,description:`searchable, select-all, allow-create, search-fields (name or name+description), and the selectedIds property to own the ticks. Method selectById(id), and items (the rows, for a host that draws its own menu). Events: selection-changed (detail: { ids, count }) and workspace-created (detail: the workspace).`}}}),`
`,(0,n.jsxs)(t.p,{children:[(0,n.jsx)(t.code,{children:`<lexiq-workspaces>`}),` dispatches `,(0,n.jsx)(t.code,{children:`lexiq-workspaces:workspace-created`}),` and `,(0,n.jsx)(t.code,{children:`lexiq-workspaces:workspace-updated`}),` (detail:
`,(0,n.jsx)(t.code,{children:`{ workspace }`}),`), and `,(0,n.jsx)(t.code,{children:`lexiq-workspaces:ask-followup`}),`. All the events bubble and cross a shadow boundary, which
`,(0,n.jsx)(t.code,{children:`@angular/elements`}),` does not do by itself.`]}),`
`,(0,n.jsx)(t.h2,{id:`pitfalls`,children:`Pitfalls`}),`
`,(0,n.jsxs)(i,{children:[(0,n.jsx)(r,{title:`The elements render unstyled`,children:(0,n.jsxs)(t.p,{children:[`They take their styles from the page. Load `,(0,n.jsx)(t.code,{children:`lexiq-workspaces.css`}),`, or make the page's Tailwind build scan the library.
The tokens in the stylesheet are only a fallback: a page that defines its own galactik tokens keeps them.`]})}),(0,n.jsx)(r,{title:`An element does nothing, and customElements.get() returns undefined`,children:(0,n.jsxs)(t.p,{children:[`Nothing was registered: importing the entry does not register anything. Call `,(0,n.jsx)(t.code,{children:`bootstrapLexiqWorkspacesElements()`}),`,
or add `,(0,n.jsx)(t.code,{children:`provideLexiqWorkspacesElements()`}),` to the providers.`]})}),(0,n.jsx)(r,{title:`A listener for lexiq-workspaces:workspace-created never fires in an Angular template`,children:(0,n.jsxs)(t.p,{children:[`Event names with a colon cannot be bound as `,(0,n.jsx)(t.code,{children:`(lexiq-workspaces:workspace-created)`}),`. Add the listener with
`,(0,n.jsx)(t.code,{children:`addEventListener`}),` on the element.`]})})]}),`
`,(0,n.jsx)(t.h2,{id:`whats-next`,children:`What's next`}),`
`,(0,n.jsx)(o,{children:(0,n.jsx)(a,{title:`WorkspacesShell`,href:`/atomic-angular/workspaces/workspaces-shell`,children:(0,n.jsxs)(t.p,{children:[`The component `,(0,n.jsx)(t.code,{children:`<lexiq-workspaces>`}),` wraps.`]})})})]})}function c(e={}){let{wrapper:t}=e.components||{};return t?(0,n.jsx)(t,{...e,children:(0,n.jsx)(s,{...e})}):s(e)}function l(e,t){throw Error(`Expected `+(t?`component`:`object`)+" `"+e+"` to be defined: you likely forgot to import, pass, or provide it.")}export{i as _markdown,c as default,r as frontmatter,a as structuredData,o as toc};