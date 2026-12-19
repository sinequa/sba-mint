import{r as e}from"./rolldown-runtime-XKyaHtl9.js";import{t}from"./jsx-runtime-LKYXHABd.js";var n=e(t()),r={title:`Project structure`,description:`What lives where under src/, which way the dependencies point, why the application folder is called app2 — and the three declared things that do not work.`,icon:`FolderTree`},i=`

## The shape of it [#the-shape-of-it]

<Files>
  <Folder name="src">
    <Folder name="app">
      <File name="the application shell: routes, pages, app.config.ts" />
    </Folder>

    <Folder name="components">
      <File name="the shared library — preview, cards, widgets, search, sidebar groups" />
    </Folder>

    <Folder name="config">
      <File name="providers, interceptors, the reuse strategy, SPFx, Transloco" />
    </Folder>

    <Folder name="composables">
      <File name="injectXxx functions, callable in an injection context" />
    </Folder>

    <Folder name="styles">
      <File name="the token sheets and library bridges" />
    </Folder>

    <File name="registry, services, pipes, utils, environments, assets" />
  </Folder>
</Files>

## \`src/app\`, and the name it used to have [#srcapp-and-the-name-it-used-to-have]

You will find \`app2&#x60; in older commits, comments and branches. It was a transition name: the folder
arrived as &#x2A;"the new app that will replace the previous one"*, beside the original \`src/app\`. That legacy
application was **deleted** — forty-nine files — when the Angular 22 work merged, and the folder has since
been renamed back to \`app\`.

<Callout type="warn" title="On a release branch, \`src/app\` means the opposite">
  This is the trap the rename creates, and it matters for every backport.

  The release branches still carry **both** folders: there, \`src/app\` is the **legacy** application and
  \`src/app2\` is the new one. Here, \`src/app\` **is** the new one.

  So the same path names opposite things depending on the branch. That — rather than the old name — is the
  mechanical reason a fix does not cherry-pick: on the release side the same change often has to be applied
  to both folders, and to one here.
</Callout>

## Which way the dependencies point [#which-way-the-dependencies-point]

\`src/components\` is the shared library; \`src/app/components\` holds **two** files, both specific to the
shell.

The rule is one-directional and measured: &#x2A;*twenty-six imports from \`app\` into \`components\`, none the
other way.** And it is encoded in \`tsconfig.json\` — the path aliases \`@components\`, \`@config\`, \`@pipes\`,
\`@registry\`, \`@services\` and \`@utils\` cover exactly the shared layer. There is deliberately &#x2A;*no alias for
the application layer or for \`composables\`**, which is why pages reach sideways with relative paths.

## Conventions worth knowing per folder [#conventions-worth-knowing-per-folder]

<TypeTable
  type="{
  composables: {
    type: &#x22;injectXxx&#x22;,
    description:
      &#x22;Functions callable in an injection context. Its README records the rejection of an abstract base class, with four reasons — worth reading before proposing one again.&#x22;
  },
  registry: {
    type: &#x22;document types&#x22;,
    description:
      &#x22;Maps a document format to the components that render it. A linear find with a default entry, and the lookup is an EXACT match — despite a comment asking for the array to be sorted by specificity, which has no effect.&#x22;
  },
  &#x22;styles vs css-overrides&#x22;: {
    type: &#x22;both live&#x22;,
    description: &#x22;styles/ holds the token sheets, library bridges, Mint's own defaults (app-defaults.css) and the brand override entry point (brand.css, always the last import); css-overrides/ holds per-library patches. Both are imported by src/styles.css, which has no CSS rules of its own beyond those imports.&#x22;
  }
}"
/>

## Three declared things that do not work [#three-declared-things-that-do-not-work]

<Accordions>
  <Accordion title="\`ng lint\` cannot run">
    The target is in \`angular.json\` and its builder is in neither \`package.json\` nor \`node_modules\`. Running
    it reports that it cannot find the builder's package. Linting is the pre-commit hook's job — see
    [Lint and format](/mint/contributing/lint-and-format).
  </Accordion>

  <Accordion title="There is no \`test\` target, and no tests">
    Zero spec files. \`npm test\` cannot work, and the spec tsconfig is a leftover. See
    [Verifying a change](/mint/contributing/verifying-a-change) for what to do instead.
  </Accordion>

  <Accordion title="\`ng build --configuration insight\` fails">
    That configuration replaces the environment with a file that does not exist, and its serve counterpart
    names a proxy configuration that does not exist either. Advertised in \`angular.json\`, not usable.
  </Accordion>
</Accordions>

<Callout type="warn" title="One file that looks like the startup path and is not">
  \`src/config/bootstrap-new-app.ts\` is exported and imported by nobody. It duplicates the entry point's
  logic and has since **diverged** from it — it redirects to a different static page.

  Fixing a startup problem there produces no change at runtime.
</Callout>

## Comments that no longer hold [#comments-that-no-longer-hold]

Worth knowing before trusting one, since they are otherwise a good source in this repository:

* the composables README says they are shared &#x2A;"between \`src/app\` and \`src/app2\`"* — there is only one
  application folder now;
* one composable's header still speaks of &#x2A;"app1 (legacy) and app2 (future)"*;
* the root README describes Angular 20, an \`/app\` folder for business logic, and a route file at a path
  that no longer exists.

## What's next [#whats-next]

<Cards>
  <Card title="Conventions" href="/mint/contributing/conventions">
    The idioms these folders actually follow.
  </Card>

  <Card title="Verifying a change" href="/mint/contributing/verifying-a-change">
    What to run, given the three broken things above.
  </Card>

  <Card title="Configuration and state" href="/mint/core/configuration">
    Where state lives — which is not in \`src/\` at all.
  </Card>
</Cards>
`,a={contents:[{heading:`the-shape-of-it`,content:`<File name="the application shell: routes, pages, app.config.ts" />`},{heading:`the-shape-of-it`,content:`<File name="the shared library — preview, cards, widgets, search, sidebar groups" />`},{heading:`the-shape-of-it`,content:`<File name="providers, interceptors, the reuse strategy, SPFx, Transloco" />`},{heading:`the-shape-of-it`,content:`<File name="injectXxx functions, callable in an injection context" />`},{heading:`the-shape-of-it`,content:`<File name="the token sheets and library bridges" />`},{heading:`the-shape-of-it`,content:`<File name="registry, services, pipes, utils, environments, assets" />`},{heading:`srcapp-and-the-name-it-used-to-have`,content:'You will find `app2&#x60; in older commits, comments and branches. It was a transition name: the folder\narrived as &#x2A;"the new app that will replace the previous one"*, beside the original `src/app`. That legacy\napplication was **deleted** — forty-nine files — when the Angular 22 work merged, and the folder has since\nbeen renamed back to `app`.'},{heading:`srcapp-and-the-name-it-used-to-have`,content:`This is the trap the rename creates, and it matters for every backport.`},{heading:`srcapp-and-the-name-it-used-to-have`,content:"The release branches still carry **both** folders: there, `src/app` is the **legacy** application and\n`src/app2` is the new one. Here, `src/app` **is** the new one."},{heading:`srcapp-and-the-name-it-used-to-have`,content:`So the same path names opposite things depending on the branch. That — rather than the old name — is the
mechanical reason a fix does not cherry-pick: on the release side the same change often has to be applied
to both folders, and to one here.`},{heading:`which-way-the-dependencies-point`,content:"`src/components` is the shared library; `src/app/components` holds **two** files, both specific to the\nshell."},{heading:`which-way-the-dependencies-point`,content:"The rule is one-directional and measured: &#x2A;*twenty-six imports from `app` into `components`, none the\nother way.** And it is encoded in `tsconfig.json` — the path aliases `@components`, `@config`, `@pipes`,\n`@registry`, `@services` and `@utils` cover exactly the shared layer. There is deliberately &#x2A;*no alias for\nthe application layer or for `composables`**, which is why pages reach sideways with relative paths."},{heading:`conventions-worth-knowing-per-folder`,content:`<TypeTable
  type="{
  composables: {
    type: &#x22;injectXxx&#x22;,
    description:
      &#x22;Functions callable in an injection context. Its README records the rejection of an abstract base class, with four reasons — worth reading before proposing one again.&#x22;
  },
  registry: {
    type: &#x22;document types&#x22;,
    description:
      &#x22;Maps a document format to the components that render it. A linear find with a default entry, and the lookup is an EXACT match — despite a comment asking for the array to be sorted by specificity, which has no effect.&#x22;
  },
  &#x22;styles vs css-overrides&#x22;: {
    type: &#x22;both live&#x22;,
    description: &#x22;styles/ holds the token sheets, library bridges, Mint's own defaults (app-defaults.css) and the brand override entry point (brand.css, always the last import); css-overrides/ holds per-library patches. Both are imported by src/styles.css, which has no CSS rules of its own beyond those imports.&#x22;
  }
}"
/>`},{heading:`three-declared-things-that-do-not-work`,content:"The target is in `angular.json` and its builder is in neither `package.json` nor `node_modules`. Running\nit reports that it cannot find the builder's package. Linting is the pre-commit hook's job — see\nLint and format."},{heading:`three-declared-things-that-do-not-work`,content:"Zero spec files. `npm test` cannot work, and the spec tsconfig is a leftover. See\nVerifying a change for what to do instead."},{heading:`three-declared-things-that-do-not-work`,content:"That configuration replaces the environment with a file that does not exist, and its serve counterpart\nnames a proxy configuration that does not exist either. Advertised in `angular.json`, not usable."},{heading:`three-declared-things-that-do-not-work`,content:"`src/config/bootstrap-new-app.ts` is exported and imported by nobody. It duplicates the entry point's\nlogic and has since **diverged** from it — it redirects to a different static page."},{heading:`three-declared-things-that-do-not-work`,content:`Fixing a startup problem there produces no change at runtime.`},{heading:`comments-that-no-longer-hold`,content:`Worth knowing before trusting one, since they are otherwise a good source in this repository:`},{heading:`comments-that-no-longer-hold`,content:'the composables README says they are shared &#x2A;"between `src/app` and `src/app2`"* — there is only one\napplication folder now;'},{heading:`comments-that-no-longer-hold`,content:`one composable's header still speaks of &#x2A;"app1 (legacy) and app2 (future)"*;`},{heading:`comments-that-no-longer-hold`,content:"the root README describes Angular 20, an `/app` folder for business logic, and a route file at a path\nthat no longer exists."},{heading:`whats-next`,content:`The idioms these folders actually follow.`},{heading:`whats-next`,content:`What to run, given the three broken things above.`},{heading:`whats-next`,content:"Where state lives — which is not in `src/` at all."}],headings:[{id:`the-shape-of-it`,content:`The shape of it`},{id:`srcapp-and-the-name-it-used-to-have`,content:"`src/app`, and the name it used to have"},{id:`which-way-the-dependencies-point`,content:`Which way the dependencies point`},{id:`conventions-worth-knowing-per-folder`,content:`Conventions worth knowing per folder`},{id:`three-declared-things-that-do-not-work`,content:`Three declared things that do not work`},{id:`comments-that-no-longer-hold`,content:`Comments that no longer hold`},{id:`whats-next`,content:`What's next`}]},o=[{depth:2,url:`#the-shape-of-it`,title:(0,n.jsx)(n.Fragment,{children:`The shape of it`})},{depth:2,url:`#srcapp-and-the-name-it-used-to-have`,title:(0,n.jsxs)(n.Fragment,{children:[(0,n.jsx)(`code`,{children:`src/app`}),`, and the name it used to have`]})},{depth:2,url:`#which-way-the-dependencies-point`,title:(0,n.jsx)(n.Fragment,{children:`Which way the dependencies point`})},{depth:2,url:`#conventions-worth-knowing-per-folder`,title:(0,n.jsx)(n.Fragment,{children:`Conventions worth knowing per folder`})},{depth:2,url:`#three-declared-things-that-do-not-work`,title:(0,n.jsx)(n.Fragment,{children:`Three declared things that do not work`})},{depth:2,url:`#comments-that-no-longer-hold`,title:(0,n.jsx)(n.Fragment,{children:`Comments that no longer hold`})},{depth:2,url:`#whats-next`,title:(0,n.jsx)(n.Fragment,{children:`What's next`})}];function s(e){let t={a:`a`,code:`code`,em:`em`,h2:`h2`,li:`li`,p:`p`,strong:`strong`,ul:`ul`,...e.components},{Accordion:r,Accordions:i,Callout:a,Card:o,Cards:s,File:c,Files:u,Folder:d,TypeTable:f}=t;return r||l(`Accordion`,!0),i||l(`Accordions`,!0),a||l(`Callout`,!0),o||l(`Card`,!0),s||l(`Cards`,!0),c||l(`File`,!0),u||l(`Files`,!0),d||l(`Folder`,!0),f||l(`TypeTable`,!0),(0,n.jsxs)(n.Fragment,{children:[(0,n.jsx)(t.h2,{id:`the-shape-of-it`,children:`The shape of it`}),`
`,(0,n.jsx)(u,{children:(0,n.jsxs)(d,{name:`src`,defaultOpen:!0,children:[(0,n.jsx)(d,{name:`app`,children:(0,n.jsx)(c,{name:`the application shell: routes, pages, app.config.ts`})}),(0,n.jsx)(d,{name:`components`,children:(0,n.jsx)(c,{name:`the shared library — preview, cards, widgets, search, sidebar groups`})}),(0,n.jsx)(d,{name:`config`,children:(0,n.jsx)(c,{name:`providers, interceptors, the reuse strategy, SPFx, Transloco`})}),(0,n.jsx)(d,{name:`composables`,children:(0,n.jsx)(c,{name:`injectXxx functions, callable in an injection context`})}),(0,n.jsx)(d,{name:`styles`,children:(0,n.jsx)(c,{name:`the token sheets and library bridges`})}),(0,n.jsx)(c,{name:`registry, services, pipes, utils, environments, assets`})]})}),`
`,(0,n.jsxs)(t.h2,{id:`srcapp-and-the-name-it-used-to-have`,children:[(0,n.jsx)(t.code,{children:`src/app`}),`, and the name it used to have`]}),`
`,(0,n.jsxs)(t.p,{children:[`You will find `,(0,n.jsx)(t.code,{children:`app2`}),` in older commits, comments and branches. It was a transition name: the folder
arrived as `,(0,n.jsx)(t.em,{children:`"the new app that will replace the previous one"`}),`, beside the original `,(0,n.jsx)(t.code,{children:`src/app`}),`. That legacy
application was `,(0,n.jsx)(t.strong,{children:`deleted`}),` — forty-nine files — when the Angular 22 work merged, and the folder has since
been renamed back to `,(0,n.jsx)(t.code,{children:`app`}),`.`]}),`
`,(0,n.jsxs)(a,{type:`warn`,title:"On a release branch, `src/app` means the opposite",children:[(0,n.jsx)(t.p,{children:`This is the trap the rename creates, and it matters for every backport.`}),(0,n.jsxs)(t.p,{children:[`The release branches still carry `,(0,n.jsx)(t.strong,{children:`both`}),` folders: there, `,(0,n.jsx)(t.code,{children:`src/app`}),` is the `,(0,n.jsx)(t.strong,{children:`legacy`}),` application and
`,(0,n.jsx)(t.code,{children:`src/app2`}),` is the new one. Here, `,(0,n.jsx)(t.code,{children:`src/app`}),` `,(0,n.jsx)(t.strong,{children:`is`}),` the new one.`]}),(0,n.jsx)(t.p,{children:`So the same path names opposite things depending on the branch. That — rather than the old name — is the
mechanical reason a fix does not cherry-pick: on the release side the same change often has to be applied
to both folders, and to one here.`})]}),`
`,(0,n.jsx)(t.h2,{id:`which-way-the-dependencies-point`,children:`Which way the dependencies point`}),`
`,(0,n.jsxs)(t.p,{children:[(0,n.jsx)(t.code,{children:`src/components`}),` is the shared library; `,(0,n.jsx)(t.code,{children:`src/app/components`}),` holds `,(0,n.jsx)(t.strong,{children:`two`}),` files, both specific to the
shell.`]}),`
`,(0,n.jsxs)(t.p,{children:[`The rule is one-directional and measured: `,(0,n.jsxs)(t.strong,{children:[`twenty-six imports from `,(0,n.jsx)(t.code,{children:`app`}),` into `,(0,n.jsx)(t.code,{children:`components`}),`, none the
other way.`]}),` And it is encoded in `,(0,n.jsx)(t.code,{children:`tsconfig.json`}),` — the path aliases `,(0,n.jsx)(t.code,{children:`@components`}),`, `,(0,n.jsx)(t.code,{children:`@config`}),`, `,(0,n.jsx)(t.code,{children:`@pipes`}),`,
`,(0,n.jsx)(t.code,{children:`@registry`}),`, `,(0,n.jsx)(t.code,{children:`@services`}),` and `,(0,n.jsx)(t.code,{children:`@utils`}),` cover exactly the shared layer. There is deliberately `,(0,n.jsxs)(t.strong,{children:[`no alias for
the application layer or for `,(0,n.jsx)(t.code,{children:`composables`})]}),`, which is why pages reach sideways with relative paths.`]}),`
`,(0,n.jsx)(t.h2,{id:`conventions-worth-knowing-per-folder`,children:`Conventions worth knowing per folder`}),`
`,(0,n.jsx)(f,{type:{composables:{type:`injectXxx`,description:`Functions callable in an injection context. Its README records the rejection of an abstract base class, with four reasons — worth reading before proposing one again.`},registry:{type:`document types`,description:`Maps a document format to the components that render it. A linear find with a default entry, and the lookup is an EXACT match — despite a comment asking for the array to be sorted by specificity, which has no effect.`},"styles vs css-overrides":{type:`both live`,description:`styles/ holds the token sheets, library bridges, Mint's own defaults (app-defaults.css) and the brand override entry point (brand.css, always the last import); css-overrides/ holds per-library patches. Both are imported by src/styles.css, which has no CSS rules of its own beyond those imports.`}}}),`
`,(0,n.jsx)(t.h2,{id:`three-declared-things-that-do-not-work`,children:`Three declared things that do not work`}),`
`,(0,n.jsxs)(i,{children:[(0,n.jsx)(r,{title:"`ng lint` cannot run",children:(0,n.jsxs)(t.p,{children:[`The target is in `,(0,n.jsx)(t.code,{children:`angular.json`}),` and its builder is in neither `,(0,n.jsx)(t.code,{children:`package.json`}),` nor `,(0,n.jsx)(t.code,{children:`node_modules`}),`. Running
it reports that it cannot find the builder's package. Linting is the pre-commit hook's job — see
`,(0,n.jsx)(t.a,{href:`/mint/contributing/lint-and-format`,children:`Lint and format`}),`.`]})}),(0,n.jsx)(r,{title:"There is no `test` target, and no tests",children:(0,n.jsxs)(t.p,{children:[`Zero spec files. `,(0,n.jsx)(t.code,{children:`npm test`}),` cannot work, and the spec tsconfig is a leftover. See
`,(0,n.jsx)(t.a,{href:`/mint/contributing/verifying-a-change`,children:`Verifying a change`}),` for what to do instead.`]})}),(0,n.jsx)(r,{title:"`ng build --configuration insight` fails",children:(0,n.jsxs)(t.p,{children:[`That configuration replaces the environment with a file that does not exist, and its serve counterpart
names a proxy configuration that does not exist either. Advertised in `,(0,n.jsx)(t.code,{children:`angular.json`}),`, not usable.`]})})]}),`
`,(0,n.jsxs)(a,{type:`warn`,title:`One file that looks like the startup path and is not`,children:[(0,n.jsxs)(t.p,{children:[(0,n.jsx)(t.code,{children:`src/config/bootstrap-new-app.ts`}),` is exported and imported by nobody. It duplicates the entry point's
logic and has since `,(0,n.jsx)(t.strong,{children:`diverged`}),` from it — it redirects to a different static page.`]}),(0,n.jsx)(t.p,{children:`Fixing a startup problem there produces no change at runtime.`})]}),`
`,(0,n.jsx)(t.h2,{id:`comments-that-no-longer-hold`,children:`Comments that no longer hold`}),`
`,(0,n.jsx)(t.p,{children:`Worth knowing before trusting one, since they are otherwise a good source in this repository:`}),`
`,(0,n.jsxs)(t.ul,{children:[`
`,(0,n.jsxs)(t.li,{children:[`the composables README says they are shared `,(0,n.jsxs)(t.em,{children:[`"between `,(0,n.jsx)(t.code,{children:`src/app`}),` and `,(0,n.jsx)(t.code,{children:`src/app2`}),`"`]}),` — there is only one
application folder now;`]}),`
`,(0,n.jsxs)(t.li,{children:[`one composable's header still speaks of `,(0,n.jsx)(t.em,{children:`"app1 (legacy) and app2 (future)"`}),`;`]}),`
`,(0,n.jsxs)(t.li,{children:[`the root README describes Angular 20, an `,(0,n.jsx)(t.code,{children:`/app`}),` folder for business logic, and a route file at a path
that no longer exists.`]}),`
`]}),`
`,(0,n.jsx)(t.h2,{id:`whats-next`,children:`What's next`}),`
`,(0,n.jsxs)(s,{children:[(0,n.jsx)(o,{title:`Conventions`,href:`/mint/contributing/conventions`,children:(0,n.jsx)(t.p,{children:`The idioms these folders actually follow.`})}),(0,n.jsx)(o,{title:`Verifying a change`,href:`/mint/contributing/verifying-a-change`,children:(0,n.jsx)(t.p,{children:`What to run, given the three broken things above.`})}),(0,n.jsx)(o,{title:`Configuration and state`,href:`/mint/core/configuration`,children:(0,n.jsxs)(t.p,{children:[`Where state lives — which is not in `,(0,n.jsx)(t.code,{children:`src/`}),` at all.`]})})]})]})}function c(e={}){let{wrapper:t}=e.components||{};return t?(0,n.jsx)(t,{...e,children:(0,n.jsx)(s,{...e})}):s(e)}function l(e,t){throw Error(`Expected `+(t?`component`:`object`)+" `"+e+"` to be defined: you likely forgot to import, pass, or provide it.")}export{i as _markdown,c as default,r as frontmatter,a as structuredData,o as toc};