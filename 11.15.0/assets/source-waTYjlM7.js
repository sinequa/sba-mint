import{r as e}from"./rolldown-runtime-XKyaHtl9.js";import{t}from"./jsx-runtime-LKYXHABd.js";var n=e(t()),r={title:`Adding a page`,description:`A checklist for adding a page to Mint — the two steps that are mandatory, the five optional ones, and the observable symptom for each one you forget.`,icon:`FilePlusCorner`},i=`

Adding a page is two mandatory steps. Making it feel like part of the application is five more, spread
across seven files — which is why this page is a checklist rather than prose.

<Callout type="warn" title="No customisation JSON can do this">
  Route building only ever produces the tabs under \`/search\`. Every step below needs a rebuild. See
  [Routes and tabs](/mint/customize/routes-and-tabs).
</Callout>

## The two mandatory steps [#the-two-mandatory-steps]

<Steps>
  <Step>
    **Create the component** under \`src/app/pages/<name>/\`. Six page folders already exist as models.

    Path aliases available: \`@components\`, \`@config\`, \`@pipes\`, \`@registry\`, \`@services\`, \`@utils\`. There is
    deliberately **no alias for the page layer** — which is why pages reach sideways with relative paths.
  </Step>

  <Step>
    **Declare the route** in \`src/app/routes.ts\`, with the guard and a \`display\` key:

    \`\`\`ts title="src/app/routes.ts" partial
    {
      path: "reports",
      component: ReportsPage,
      canActivate: [AuthGuard()],
      data: { display: "pageTitle.reports" }
    }
    \`\`\`

    Add \`resolve: { queryName: queryNameResolver }\` only if the page queries the engine.

    **Order matters**: the table ends with a catch-all redirect to the home page (\`/\`), and anything after it is
    unreachable.
  </Step>
</Steps>

That is enough for a working, guarded, reachable page. The shell — sidebar, skip link, \`<main>\` — wraps it
automatically, for every route whose path does not start with \`login\`, \`logout\`, \`auth\` or \`error\`.

## The optional five [#the-optional-five]

<TypeTable
  type="{
  &#x22;The page title&#x22;: {
    type: &#x22;one call&#x22;,
    description:
      &#x22;Call the application service's setTitle, which prefixes it with the configured application name. Use transloco.selectTranslate rather than the signal helper — the helper resolves against the active scope and returns the key.&#x22;
  },
  &#x22;The translation keys&#x22;: {
    type: &#x22;three files&#x22;,
    description: &#x22;src/assets/i18n/{en,fr,de}.json. Page titles live under pageTitle.*.&#x22;
  },
  &#x22;A sidebar entry&#x22;: {
    type: &#x22;hardcoded&#x22;,
    description:
      &#x22;src/app/shell/sidebar/sidebar-group-navigation.ts, written by hand: an anchor with the sidebarItem directive, a routerLink, an icon and a label, plus its tooltip when the sidebar is collapsed. An entry that opens something instead of going somewhere, like History, is a button that reports aria-expanded.&#x22;
  },
  &#x22;A keyboard shortcut&#x22;: {
    type: &#x22;three places&#x22;,
    description:
      &#x22;Add it to the shortcuts table, register it with the shortcuts service, and put aria-keyshortcuts on the link. The table's own comment explains that all three consumers are fed from it deliberately.&#x22;
  },
  &#x22;Freezing the page between navigations&#x22;: {
    type: &#x22;one data key&#x22;,
    description: &#x22;data: { reuse: true }, read by CustomReuseStrategy. No route uses it by default (it was \`/assistant\`, no longer shipped).&#x22;
  }
}"
/>

The site map needs nothing: any route carrying \`data.display\` appears in it automatically. A route without
one is excluded, which is how technical routes opt out.

## Pitfalls [#pitfalls]

<Accordions>
  <Accordion title="The new route redirects straight to the home page">
    It was added after the catch-all at the end of the table. Move it up.
  </Accordion>

  <Accordion title="The page renders with no sidebar and no skip links">
    Its path starts with \`login\`, \`logout\`, \`auth\` or \`error\` — the shell tests for those prefixes and renders
    chromeless. A fifth chromeless route means editing that test.
  </Accordion>

  <Accordion title="\`Alt+K\` does nothing although the link announces it">
    The shortcut was added to the table but never registered with the shortcuts service. The table's own
    comment names this failure mode, because the three consumers are separate on purpose.
  </Accordion>

  <Accordion title="The application lands on /error instead of your page">
    The likely cause when adding a page is an empty \`ROUTE_COMPONENTS\`: startup throws
    \`No components registered\`.

    The good news is that this one is **not** silent — the bootstrap catches it and navigates to \`/error\`
    with the message as a query parameter, which the error page displays. So read the URL.

    The genuinely silent failure is a different one: an invalid provider configuration, which makes
    \`bootstrapApplication\` itself reject and lands on a bare static page. See
    [Bootstrap](/mint/core/bootstrap) for where that diagnosis hides.
  </Accordion>

  <Accordion title="The page title shows the translation key">
    The signal helper instead of \`selectTranslate\`. It captures the active scope, and a page that provides its
    own scope resolves the key in the wrong namespace.
  </Accordion>
</Accordions>

## What's next [#whats-next]

<Cards>
  <Card title="Routing" href="/mint/core/routing">
    The two route tables, and what the library rewrites.
  </Card>

  <Card title="Translations" href="/mint/customize/translations">
    Which i18n files you may edit, and which are regenerated.
  </Card>

  <Card title="Routes and tabs" href="/mint/customize/routes-and-tabs">
    The customisation JSON that cannot do any of this.
  </Card>
</Cards>
`,a={contents:[{heading:void 0,content:`Adding a page is two mandatory steps. Making it feel like part of the application is five more, spread
across seven files — which is why this page is a checklist rather than prose.`},{heading:void 0,content:"Route building only ever produces the tabs under `/search`. Every step below needs a rebuild. See\nRoutes and tabs."},{heading:`the-two-mandatory-steps`,content:"**Create the component** under `src/app/pages/<name>/`. Six page folders already exist as models."},{heading:`the-two-mandatory-steps`,content:"Path aliases available: `@components`, `@config`, `@pipes`, `@registry`, `@services`, `@utils`. There is\ndeliberately **no alias for the page layer** — which is why pages reach sideways with relative paths."},{heading:`the-two-mandatory-steps`,content:"**Declare the route** in `src/app/routes.ts`, with the guard and a `display` key:"},{heading:`the-two-mandatory-steps`,content:"Add `resolve: { queryName: queryNameResolver }` only if the page queries the engine."},{heading:`the-two-mandatory-steps`,content:"**Order matters**: the table ends with a catch-all redirect to the home page (`/`), and anything after it is\nunreachable."},{heading:`the-two-mandatory-steps`,content:"That is enough for a working, guarded, reachable page. The shell — sidebar, skip link, `<main>` — wraps it\nautomatically, for every route whose path does not start with `login`, `logout`, `auth` or `error`."},{heading:`the-optional-five`,content:`<TypeTable
  type="{
  &#x22;The page title&#x22;: {
    type: &#x22;one call&#x22;,
    description:
      &#x22;Call the application service's setTitle, which prefixes it with the configured application name. Use transloco.selectTranslate rather than the signal helper — the helper resolves against the active scope and returns the key.&#x22;
  },
  &#x22;The translation keys&#x22;: {
    type: &#x22;three files&#x22;,
    description: &#x22;src/assets/i18n/{en,fr,de}.json. Page titles live under pageTitle.*.&#x22;
  },
  &#x22;A sidebar entry&#x22;: {
    type: &#x22;hardcoded&#x22;,
    description:
      &#x22;src/app/shell/sidebar/sidebar-group-navigation.ts, written by hand: an anchor with the sidebarItem directive, a routerLink, an icon and a label, plus its tooltip when the sidebar is collapsed. An entry that opens something instead of going somewhere, like History, is a button that reports aria-expanded.&#x22;
  },
  &#x22;A keyboard shortcut&#x22;: {
    type: &#x22;three places&#x22;,
    description:
      &#x22;Add it to the shortcuts table, register it with the shortcuts service, and put aria-keyshortcuts on the link. The table's own comment explains that all three consumers are fed from it deliberately.&#x22;
  },
  &#x22;Freezing the page between navigations&#x22;: {
    type: &#x22;one data key&#x22;,
    description: &#x22;data: { reuse: true }, read by CustomReuseStrategy. No route uses it by default (it was \`/assistant\`, no longer shipped).&#x22;
  }
}"
/>`},{heading:`the-optional-five`,content:"The site map needs nothing: any route carrying `data.display` appears in it automatically. A route without\none is excluded, which is how technical routes opt out."},{heading:`pitfalls`,content:`It was added after the catch-all at the end of the table. Move it up.`},{heading:`pitfalls`,content:"Its path starts with `login`, `logout`, `auth` or `error` — the shell tests for those prefixes and renders\nchromeless. A fifth chromeless route means editing that test."},{heading:`pitfalls`,content:`The shortcut was added to the table but never registered with the shortcuts service. The table's own
comment names this failure mode, because the three consumers are separate on purpose.`},{heading:`pitfalls`,content:"The likely cause when adding a page is an empty `ROUTE_COMPONENTS`: startup throws\n`No components registered`."},{heading:`pitfalls`,content:"The good news is that this one is **not** silent — the bootstrap catches it and navigates to `/error`\nwith the message as a query parameter, which the error page displays. So read the URL."},{heading:`pitfalls`,content:`The genuinely silent failure is a different one: an invalid provider configuration, which makes
\`bootstrapApplication\` itself reject and lands on a bare static page. See
Bootstrap for where that diagnosis hides.`},{heading:`pitfalls`,content:"The signal helper instead of `selectTranslate`. It captures the active scope, and a page that provides its\nown scope resolves the key in the wrong namespace."},{heading:`whats-next`,content:`The two route tables, and what the library rewrites.`},{heading:`whats-next`,content:`Which i18n files you may edit, and which are regenerated.`},{heading:`whats-next`,content:`The customisation JSON that cannot do any of this.`}],headings:[{id:`the-two-mandatory-steps`,content:`The two mandatory steps`},{id:`the-optional-five`,content:`The optional five`},{id:`pitfalls`,content:`Pitfalls`},{id:`whats-next`,content:`What's next`}]},o=[{depth:2,url:`#the-two-mandatory-steps`,title:(0,n.jsx)(n.Fragment,{children:`The two mandatory steps`})},{depth:2,url:`#the-optional-five`,title:(0,n.jsx)(n.Fragment,{children:`The optional five`})},{depth:2,url:`#pitfalls`,title:(0,n.jsx)(n.Fragment,{children:`Pitfalls`})},{depth:2,url:`#whats-next`,title:(0,n.jsx)(n.Fragment,{children:`What's next`})}];function s(e){let t={a:`a`,code:`code`,h2:`h2`,p:`p`,pre:`pre`,span:`span`,strong:`strong`,...e.components},{Accordion:r,Accordions:i,Callout:a,Card:o,Cards:s,Step:c,Steps:u,TypeTable:d}=t;return r||l(`Accordion`,!0),i||l(`Accordions`,!0),a||l(`Callout`,!0),o||l(`Card`,!0),s||l(`Cards`,!0),c||l(`Step`,!0),u||l(`Steps`,!0),d||l(`TypeTable`,!0),(0,n.jsxs)(n.Fragment,{children:[(0,n.jsx)(t.p,{children:`Adding a page is two mandatory steps. Making it feel like part of the application is five more, spread
across seven files — which is why this page is a checklist rather than prose.`}),`
`,(0,n.jsx)(a,{type:`warn`,title:`No customisation JSON can do this`,children:(0,n.jsxs)(t.p,{children:[`Route building only ever produces the tabs under `,(0,n.jsx)(t.code,{children:`/search`}),`. Every step below needs a rebuild. See
`,(0,n.jsx)(t.a,{href:`/mint/customize/routes-and-tabs`,children:`Routes and tabs`}),`.`]})}),`
`,(0,n.jsx)(t.h2,{id:`the-two-mandatory-steps`,children:`The two mandatory steps`}),`
`,(0,n.jsxs)(u,{children:[(0,n.jsxs)(c,{children:[(0,n.jsxs)(t.p,{children:[(0,n.jsx)(t.strong,{children:`Create the component`}),` under `,(0,n.jsx)(t.code,{children:`src/app/pages/<name>/`}),`. Six page folders already exist as models.`]}),(0,n.jsxs)(t.p,{children:[`Path aliases available: `,(0,n.jsx)(t.code,{children:`@components`}),`, `,(0,n.jsx)(t.code,{children:`@config`}),`, `,(0,n.jsx)(t.code,{children:`@pipes`}),`, `,(0,n.jsx)(t.code,{children:`@registry`}),`, `,(0,n.jsx)(t.code,{children:`@services`}),`, `,(0,n.jsx)(t.code,{children:`@utils`}),`. There is
deliberately `,(0,n.jsx)(t.strong,{children:`no alias for the page layer`}),` — which is why pages reach sideways with relative paths.`]})]}),(0,n.jsxs)(c,{children:[(0,n.jsxs)(t.p,{children:[(0,n.jsx)(t.strong,{children:`Declare the route`}),` in `,(0,n.jsx)(t.code,{children:`src/app/routes.ts`}),`, with the guard and a `,(0,n.jsx)(t.code,{children:`display`}),` key:`]}),(0,n.jsx)(n.Fragment,{children:(0,n.jsx)(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-light":`#24292e`,"--shiki-dark":`#e1e4e8`,"--shiki-light-bg":`#fff`,"--shiki-dark-bg":`#24292e`},tabIndex:`0`,title:`src/app/routes.ts`,icon:`<svg viewBox="0 0 24 24"><path d="M1.125 0C.502 0 0 .502 0 1.125v21.75C0 23.498.502 24 1.125 24h21.75c.623 0 1.125-.502 1.125-1.125V1.125C24 .502 23.498 0 22.875 0zm17.363 9.75c.612 0 1.154.037 1.627.111a6.38 6.38 0 0 1 1.306.34v2.458a3.95 3.95 0 0 0-.643-.361 5.093 5.093 0 0 0-.717-.26 5.453 5.453 0 0 0-1.426-.2c-.3 0-.573.028-.819.086a2.1 2.1 0 0 0-.623.242c-.17.104-.3.229-.393.374a.888.888 0 0 0-.14.49c0 .196.053.373.156.529.104.156.252.304.443.444s.423.276.696.41c.273.135.582.274.926.416.47.197.892.407 1.266.628.374.222.695.473.963.753.268.279.472.598.614.957.142.359.214.776.214 1.253 0 .657-.125 1.21-.373 1.656a3.033 3.033 0 0 1-1.012 1.085 4.38 4.38 0 0 1-1.487.596c-.566.12-1.163.18-1.79.18a9.916 9.916 0 0 1-1.84-.164 5.544 5.544 0 0 1-1.512-.493v-2.63a5.033 5.033 0 0 0 3.237 1.2c.333 0 .624-.03.872-.09.249-.06.456-.144.623-.25.166-.108.29-.234.373-.38a1.023 1.023 0 0 0-.074-1.089 2.12 2.12 0 0 0-.537-.5 5.597 5.597 0 0 0-.807-.444 27.72 27.72 0 0 0-1.007-.436c-.918-.383-1.602-.852-2.053-1.405-.45-.553-.676-1.222-.676-2.005 0-.614.123-1.141.369-1.582.246-.441.58-.804 1.004-1.089a4.494 4.494 0 0 1 1.47-.629 7.536 7.536 0 0 1 1.77-.201zm-15.113.188h9.563v2.166H9.506v9.646H6.789v-9.646H3.375z" fill="currentColor" /></svg>`,children:(0,n.jsxs)(t.code,{children:[(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`{`})}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:`  path`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`: `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`"reports"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`,`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:`  component`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`: ReportsPage,`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:`  canActivate`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`: [`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:`AuthGuard`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`()],`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:`  data`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`: { `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:`display`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`: `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`"pageTitle.reports"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` }`})]}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`}`})})]})})}),(0,n.jsxs)(t.p,{children:[`Add `,(0,n.jsx)(t.code,{children:`resolve: { queryName: queryNameResolver }`}),` only if the page queries the engine.`]}),(0,n.jsxs)(t.p,{children:[(0,n.jsx)(t.strong,{children:`Order matters`}),`: the table ends with a catch-all redirect to the home page (`,(0,n.jsx)(t.code,{children:`/`}),`), and anything after it is
unreachable.`]})]})]}),`
`,(0,n.jsxs)(t.p,{children:[`That is enough for a working, guarded, reachable page. The shell — sidebar, skip link, `,(0,n.jsx)(t.code,{children:`<main>`}),` — wraps it
automatically, for every route whose path does not start with `,(0,n.jsx)(t.code,{children:`login`}),`, `,(0,n.jsx)(t.code,{children:`logout`}),`, `,(0,n.jsx)(t.code,{children:`auth`}),` or `,(0,n.jsx)(t.code,{children:`error`}),`.`]}),`
`,(0,n.jsx)(t.h2,{id:`the-optional-five`,children:`The optional five`}),`
`,(0,n.jsx)(d,{type:{"The page title":{type:`one call`,description:`Call the application service's setTitle, which prefixes it with the configured application name. Use transloco.selectTranslate rather than the signal helper — the helper resolves against the active scope and returns the key.`},"The translation keys":{type:`three files`,description:`src/assets/i18n/{en,fr,de}.json. Page titles live under pageTitle.*.`},"A sidebar entry":{type:`hardcoded`,description:`src/app/shell/sidebar/sidebar-group-navigation.ts, written by hand: an anchor with the sidebarItem directive, a routerLink, an icon and a label, plus its tooltip when the sidebar is collapsed. An entry that opens something instead of going somewhere, like History, is a button that reports aria-expanded.`},"A keyboard shortcut":{type:`three places`,description:`Add it to the shortcuts table, register it with the shortcuts service, and put aria-keyshortcuts on the link. The table's own comment explains that all three consumers are fed from it deliberately.`},"Freezing the page between navigations":{type:`one data key`,description:"data: { reuse: true }, read by CustomReuseStrategy. No route uses it by default (it was `/assistant`, no longer shipped)."}}}),`
`,(0,n.jsxs)(t.p,{children:[`The site map needs nothing: any route carrying `,(0,n.jsx)(t.code,{children:`data.display`}),` appears in it automatically. A route without
one is excluded, which is how technical routes opt out.`]}),`
`,(0,n.jsx)(t.h2,{id:`pitfalls`,children:`Pitfalls`}),`
`,(0,n.jsxs)(i,{children:[(0,n.jsx)(r,{title:`The new route redirects straight to the home page`,children:(0,n.jsx)(t.p,{children:`It was added after the catch-all at the end of the table. Move it up.`})}),(0,n.jsx)(r,{title:`The page renders with no sidebar and no skip links`,children:(0,n.jsxs)(t.p,{children:[`Its path starts with `,(0,n.jsx)(t.code,{children:`login`}),`, `,(0,n.jsx)(t.code,{children:`logout`}),`, `,(0,n.jsx)(t.code,{children:`auth`}),` or `,(0,n.jsx)(t.code,{children:`error`}),` — the shell tests for those prefixes and renders
chromeless. A fifth chromeless route means editing that test.`]})}),(0,n.jsx)(r,{title:"`Alt+K` does nothing although the link announces it",children:(0,n.jsx)(t.p,{children:`The shortcut was added to the table but never registered with the shortcuts service. The table's own
comment names this failure mode, because the three consumers are separate on purpose.`})}),(0,n.jsxs)(r,{title:`The application lands on /error instead of your page`,children:[(0,n.jsxs)(t.p,{children:[`The likely cause when adding a page is an empty `,(0,n.jsx)(t.code,{children:`ROUTE_COMPONENTS`}),`: startup throws
`,(0,n.jsx)(t.code,{children:`No components registered`}),`.`]}),(0,n.jsxs)(t.p,{children:[`The good news is that this one is `,(0,n.jsx)(t.strong,{children:`not`}),` silent — the bootstrap catches it and navigates to `,(0,n.jsx)(t.code,{children:`/error`}),`
with the message as a query parameter, which the error page displays. So read the URL.`]}),(0,n.jsxs)(t.p,{children:[`The genuinely silent failure is a different one: an invalid provider configuration, which makes
`,(0,n.jsx)(t.code,{children:`bootstrapApplication`}),` itself reject and lands on a bare static page. See
`,(0,n.jsx)(t.a,{href:`/mint/core/bootstrap`,children:`Bootstrap`}),` for where that diagnosis hides.`]})]}),(0,n.jsx)(r,{title:`The page title shows the translation key`,children:(0,n.jsxs)(t.p,{children:[`The signal helper instead of `,(0,n.jsx)(t.code,{children:`selectTranslate`}),`. It captures the active scope, and a page that provides its
own scope resolves the key in the wrong namespace.`]})})]}),`
`,(0,n.jsx)(t.h2,{id:`whats-next`,children:`What's next`}),`
`,(0,n.jsxs)(s,{children:[(0,n.jsx)(o,{title:`Routing`,href:`/mint/core/routing`,children:(0,n.jsx)(t.p,{children:`The two route tables, and what the library rewrites.`})}),(0,n.jsx)(o,{title:`Translations`,href:`/mint/customize/translations`,children:(0,n.jsx)(t.p,{children:`Which i18n files you may edit, and which are regenerated.`})}),(0,n.jsx)(o,{title:`Routes and tabs`,href:`/mint/customize/routes-and-tabs`,children:(0,n.jsx)(t.p,{children:`The customisation JSON that cannot do any of this.`})})]})]})}function c(e={}){let{wrapper:t}=e.components||{};return t?(0,n.jsx)(t,{...e,children:(0,n.jsx)(s,{...e})}):s(e)}function l(e,t){throw Error(`Expected `+(t?`component`:`object`)+" `"+e+"` to be defined: you likely forgot to import, pass, or provide it.")}export{i as _markdown,c as default,r as frontmatter,a as structuredData,o as toc};