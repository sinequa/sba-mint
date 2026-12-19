import{r as e}from"./rolldown-runtime-XKyaHtl9.js";import{t}from"./jsx-runtime-LKYXHABd.js";var n=e(t()),r={title:`Translations`,description:`Three languages, thirty-eight translation scopes, the one label format an administrator can translate without a rebuild, and the override mechanism that lets you change a library string without touching the generated files.`,icon:`Languages`},i=`

Transloco, three languages — \`en\`, \`fr\`, \`de\` — with \`en\` as both default and fallback. The interesting
part is not the setup: it is **which files you may edit**, because most of them are regenerated on every
install.

## The one thing an administrator can translate [#the-one-thing-an-administrator-can-translate]

Labels authored in the administration — tab names, facet titles — pass through \`syslang\` before Transloco.
That format lets a single field carry every language inline:

\`\`\`json title="any admin-authored display value"
"all[fr]tous[de]alle"
\`\`\`

That is the only translation path that does not need a rebuild. Everything else is a file.

## Where the files are [#where-the-files-are]

<Files>
  <Folder name="src/assets/i18n">
    <File name="en.json — the application's own strings" />

    <File name="fr.json" />

    <File name="de.json" />

    <Folder name="article, preview, user-menu">
      <File name="the three scopes the application owns" />
    </Folder>

    <Folder name="…thirty-two more">
      <File name="generated from the libraries — do not edit" />
    </Folder>

    <Folder name="recent-searches, saved-searches">
      <File name="orphans — no library declares them any more" />
    </Folder>
  </Folder>
</Files>

<Callout type="warn" title="Thirty-two of the thirty-eight scope folders are regenerated and gitignored">
  A Sinequa library publishes its translations through the \`i18n\` array of its own \`package.json\`, and a
  tool copies them in on \`postinstall\` — nineteen scopes from \`@sinequa/atomic-angular\`, thirteen from
  \`@sinequa/agent\`. (The ten scopes of \`@sinequa/assistant\` are gone with it — see [Reintegrate the assistant](/mint/integration/reintegrate-assistant).)

  The \`.gitignore\` is a **whitelist**: everything under \`src/assets/i18n\` is ignored except the three
  root files and the four folders the application owns. So an edit to a library scope is not tracked, and it
  disappears at the next install.

  \`@sinequa/atomic\` and \`@sinequa/galactik\` publish no translations at all.
</Callout>

<Callout type="warn" title="The file named \`transloco-loader.ts\` is not the loader">
  \`src/core/i18n/transloco-loader.ts\` exists and is imported by nothing. The one actually provided is
  \`TranslocoHttpLoaderOverrides\`, in the file below.

  So the obvious file to open is the wrong one, and editing it has no effect at all.
</Callout>

## Overriding a library string [#overriding-a-library-string]

The loader can layer **your** file on top of a library scope. The library file stays untouched (and is
regenerated on every install); yours is tracked and wins wherever both define the same key.

\`\`\`text
base translations  +  your overrides  =  final translations
{ label: "Bookmarks" }  +  { label: "My Saved Items" }  =  { label: "My Saved Items" }
\`\`\`

<Files>
  <Folder name="src/assets/i18n">
    <Folder name="feedback">
      <File name="en.json, fr.json, de.json — library base, do not edit" />
    </Folder>

    <Folder name="overrides">
      <Folder name="feedback">
        <File name="en.json" />

        <File name="fr.json" />

        <File name="de.json" />
      </Folder>
    </Folder>
  </Folder>
</Files>

The rule: mirror the scope folder and the language file under \`overrides/\`.

<Steps>
  <Step>
    **Find the key.** Open the generated file, e.g. \`src/assets/i18n/feedback/en.json\`.
  </Step>

  <Step>
    **Declare the scope.** The mechanism is opt-in, per scope, in
    \`src/core/i18n/transloco-loader-overrides.ts\`:

    \`\`\`ts title="src/core/i18n/transloco-loader-overrides.ts"
    const OVERRIDDEN_SCOPES: string[] = ["feedback"];
    \`\`\`

    A scope that is not listed is loaded from the generated file only; the overrides directory is never read.
  </Step>

  <Step>
    **Create the override files** — only the keys you change, in each language you support:

    \`\`\`json title="src/assets/i18n/overrides/feedback/en.json"
    {
      "label": "Feedback"
    }
    \`\`\`
  </Step>

  <Step>
    **Rebuild.** Adding a scope to \`OVERRIDDEN_SCOPES\` is a code change.
  </Step>
</Steps>

The merge is deep, so nested keys work too: overriding \`actions.save\` keeps \`actions.cancel\` from the
library. A missing override file (HTTP 404) is treated as \`{}\` — the base loads normally — but create all
three languages anyway to avoid a failed request per scope.

## Declaring a scope in a component [#declaring-a-scope-in-a-component]

A scope is declared per component, in its providers:

\`\`\`ts title="any component" partial
@Component({
  providers: [provideTranslocoScope("preview")]
})
\`\`\`

<Callout type="warn" title="Use \`selectTranslate\`, not the signal helper">
  Five places in the application carry the reasoning in a comment, which is a good sign of how often it
  bites: the \`translateSignal\` helper captures the **active** scope and resolves the key in it. Called from a component
  that provides its own scope, it looks up the key in the wrong namespace and returns the key.

  \`transloco.selectTranslate()\` takes the scope explicitly. Prefer it.
</Callout>

## Pitfalls [#pitfalls]

<Accordions>
  <Accordion title="A fix to a library translation file disappears after \`npm install\`">
    The central pitfall of this page. Those thirty-two folders are regenerated by the \`postinstall\` script and
    gitignored — the edit was never tracked and is now gone.

    Use the override mechanism above.
  </Accordion>

  <Accordion title="An overrides file was created and has no effect">
    The scope is not listed in \`OVERRIDDEN_SCOPES\`, so the loader never reads the overrides directory. Adding the
    file is not enough.
  </Accordion>

  <Accordion title="A key renders raw even though it exists in the scope's JSON">
    Either the component rendering it does not provide that scope, or it uses the signal helper under a
    different active scope. See the callout above.
  </Accordion>

  <Accordion title="A label stays English in a French interface">
    Hardcoded in a library component. Known cases have been worked around with explicit labels — the sidebar
    trigger announced "Toggle Sidebar" until one was passed — and at least one remains: the navigation
    group's own label is not translated.
  </Accordion>

  <Accordion title="A \`ja.json\` appears in a scope folder">
    The generator copies whatever the library ships, regardless of the three configured languages, so the file
    is inert. And it is not a curiosity: it appears in **every** one of the thirteen agent scopes, systematically.

    Two scope folders are orphans in the other direction — \`recent-searches\` and \`saved-searches\`, declared
    by no library any more (the current scope is \`searches\`), left behind by an earlier version, and not in
    the \`.gitignore\` whitelist. They can be deleted.
  </Accordion>

  <Accordion title="\`LOCALE_ID\` is \`fr-FR\` and that is not the interface language">
    Unrelated to Transloco, and hardcoded. It changes no formatting — the application uses no native \`date\`,
    \`number\` or \`currency\` pipe — but it is **not** inert: the agent sends it to its
    backend as its connection's language headers. So \`fr-FR\` is announced for every user whatever they are
    reading.

    See [Configuration and state](/mint/core/configuration).
  </Accordion>
</Accordions>

## What's next [#whats-next]

<Cards>
  <Card title="Routes and tabs" href="/mint/customize/routes-and-tabs">
    Where the \`syslang\` format is most useful.
  </Card>

  <Card title="Adding a page" href="/mint/customize/adding-a-page">
    Which i18n file a new page's title goes in.
  </Card>
</Cards>
`,a={contents:[{heading:void 0,content:"Transloco, three languages — `en`, `fr`, `de` — with `en` as both default and fallback. The interesting\npart is not the setup: it is **which files you may edit**, because most of them are regenerated on every\ninstall."},{heading:`the-one-thing-an-administrator-can-translate`,content:"Labels authored in the administration — tab names, facet titles — pass through `syslang` before Transloco.\nThat format lets a single field carry every language inline:"},{heading:`the-one-thing-an-administrator-can-translate`,content:`That is the only translation path that does not need a rebuild. Everything else is a file.`},{heading:`where-the-files-are`,content:`<File name="en.json — the application's own strings" />`},{heading:`where-the-files-are`,content:`<File name="fr.json" />`},{heading:`where-the-files-are`,content:`<File name="de.json" />`},{heading:`where-the-files-are`,content:`<File name="the three scopes the application owns" />`},{heading:`where-the-files-are`,content:`<File name="generated from the libraries — do not edit" />`},{heading:`where-the-files-are`,content:`<File name="orphans — no library declares them any more" />`},{heading:`where-the-files-are`,content:"A Sinequa library publishes its translations through the `i18n` array of its own `package.json`, and a\ntool copies them in on `postinstall` — nineteen scopes from `@sinequa/atomic-angular`, thirteen from\n`@sinequa/agent`. (The ten scopes of `@sinequa/assistant` are gone with it — see Reintegrate the assistant.)"},{heading:`where-the-files-are`,content:"The `.gitignore` is a **whitelist**: everything under `src/assets/i18n` is ignored except the three\nroot files and the four folders the application owns. So an edit to a library scope is not tracked, and it\ndisappears at the next install."},{heading:`where-the-files-are`,content:"`@sinequa/atomic` and `@sinequa/galactik` publish no translations at all."},{heading:`where-the-files-are`,content:"`src/core/i18n/transloco-loader.ts` exists and is imported by nothing. The one actually provided is\n`TranslocoHttpLoaderOverrides`, in the file below."},{heading:`where-the-files-are`,content:`So the obvious file to open is the wrong one, and editing it has no effect at all.`},{heading:`overriding-a-library-string`,content:`The loader can layer **your** file on top of a library scope. The library file stays untouched (and is
regenerated on every install); yours is tracked and wins wherever both define the same key.`},{heading:`overriding-a-library-string`,content:`<File name="en.json, fr.json, de.json — library base, do not edit" />`},{heading:`overriding-a-library-string`,content:`<File name="en.json" />`},{heading:`overriding-a-library-string`,content:`<File name="fr.json" />`},{heading:`overriding-a-library-string`,content:`<File name="de.json" />`},{heading:`overriding-a-library-string`,content:"The rule: mirror the scope folder and the language file under `overrides/`."},{heading:`overriding-a-library-string`,content:"**Find the key.** Open the generated file, e.g. `src/assets/i18n/feedback/en.json`."},{heading:`overriding-a-library-string`,content:"**Declare the scope.** The mechanism is opt-in, per scope, in\n`src/core/i18n/transloco-loader-overrides.ts`:"},{heading:`overriding-a-library-string`,content:`A scope that is not listed is loaded from the generated file only; the overrides directory is never read.`},{heading:`overriding-a-library-string`,content:`**Create the override files** — only the keys you change, in each language you support:`},{heading:`overriding-a-library-string`,content:"**Rebuild.** Adding a scope to `OVERRIDDEN_SCOPES` is a code change."},{heading:`overriding-a-library-string`,content:"The merge is deep, so nested keys work too: overriding `actions.save` keeps `actions.cancel` from the\nlibrary. A missing override file (HTTP 404) is treated as `{}` — the base loads normally — but create all\nthree languages anyway to avoid a failed request per scope."},{heading:`declaring-a-scope-in-a-component`,content:`A scope is declared per component, in its providers:`},{heading:`declaring-a-scope-in-a-component`,content:`Five places in the application carry the reasoning in a comment, which is a good sign of how often it
bites: the \`translateSignal\` helper captures the **active** scope and resolves the key in it. Called from a component
that provides its own scope, it looks up the key in the wrong namespace and returns the key.`},{heading:`declaring-a-scope-in-a-component`,content:"`transloco.selectTranslate()` takes the scope explicitly. Prefer it."},{heading:`pitfalls`,content:"The central pitfall of this page. Those thirty-two folders are regenerated by the `postinstall` script and\ngitignored — the edit was never tracked and is now gone."},{heading:`pitfalls`,content:`Use the override mechanism above.`},{heading:`pitfalls`,content:"The scope is not listed in `OVERRIDDEN_SCOPES`, so the loader never reads the overrides directory. Adding the\nfile is not enough."},{heading:`pitfalls`,content:`Either the component rendering it does not provide that scope, or it uses the signal helper under a
different active scope. See the callout above.`},{heading:`pitfalls`,content:`Hardcoded in a library component. Known cases have been worked around with explicit labels — the sidebar
trigger announced "Toggle Sidebar" until one was passed — and at least one remains: the navigation
group's own label is not translated.`},{heading:`pitfalls`,content:`The generator copies whatever the library ships, regardless of the three configured languages, so the file
is inert. And it is not a curiosity: it appears in **every** one of the thirteen agent scopes, systematically.`},{heading:`pitfalls`,content:"Two scope folders are orphans in the other direction — `recent-searches` and `saved-searches`, declared\nby no library any more (the current scope is `searches`), left behind by an earlier version, and not in\nthe `.gitignore` whitelist. They can be deleted."},{heading:`pitfalls`,content:"Unrelated to Transloco, and hardcoded. It changes no formatting — the application uses no native `date`,\n`number` or `currency` pipe — but it is **not** inert: the agent sends it to its\nbackend as its connection's language headers. So `fr-FR` is announced for every user whatever they are\nreading."},{heading:`pitfalls`,content:`See Configuration and state.`},{heading:`whats-next`,content:"Where the `syslang` format is most useful."},{heading:`whats-next`,content:`Which i18n file a new page's title goes in.`}],headings:[{id:`the-one-thing-an-administrator-can-translate`,content:`The one thing an administrator can translate`},{id:`where-the-files-are`,content:`Where the files are`},{id:`overriding-a-library-string`,content:`Overriding a library string`},{id:`declaring-a-scope-in-a-component`,content:`Declaring a scope in a component`},{id:`pitfalls`,content:`Pitfalls`},{id:`whats-next`,content:`What's next`}]},o=[{depth:2,url:`#the-one-thing-an-administrator-can-translate`,title:(0,n.jsx)(n.Fragment,{children:`The one thing an administrator can translate`})},{depth:2,url:`#where-the-files-are`,title:(0,n.jsx)(n.Fragment,{children:`Where the files are`})},{depth:2,url:`#overriding-a-library-string`,title:(0,n.jsx)(n.Fragment,{children:`Overriding a library string`})},{depth:2,url:`#declaring-a-scope-in-a-component`,title:(0,n.jsx)(n.Fragment,{children:`Declaring a scope in a component`})},{depth:2,url:`#pitfalls`,title:(0,n.jsx)(n.Fragment,{children:`Pitfalls`})},{depth:2,url:`#whats-next`,title:(0,n.jsx)(n.Fragment,{children:`What's next`})}];function s(e){let t={a:`a`,code:`code`,h2:`h2`,p:`p`,pre:`pre`,span:`span`,strong:`strong`,...e.components},{Accordion:r,Accordions:i,Callout:a,Card:o,Cards:s,File:c,Files:u,Folder:d,Step:f,Steps:p}=t;return r||l(`Accordion`,!0),i||l(`Accordions`,!0),a||l(`Callout`,!0),o||l(`Card`,!0),s||l(`Cards`,!0),c||l(`File`,!0),u||l(`Files`,!0),d||l(`Folder`,!0),f||l(`Step`,!0),p||l(`Steps`,!0),(0,n.jsxs)(n.Fragment,{children:[(0,n.jsxs)(t.p,{children:[`Transloco, three languages — `,(0,n.jsx)(t.code,{children:`en`}),`, `,(0,n.jsx)(t.code,{children:`fr`}),`, `,(0,n.jsx)(t.code,{children:`de`}),` — with `,(0,n.jsx)(t.code,{children:`en`}),` as both default and fallback. The interesting
part is not the setup: it is `,(0,n.jsx)(t.strong,{children:`which files you may edit`}),`, because most of them are regenerated on every
install.`]}),`
`,(0,n.jsx)(t.h2,{id:`the-one-thing-an-administrator-can-translate`,children:`The one thing an administrator can translate`}),`
`,(0,n.jsxs)(t.p,{children:[`Labels authored in the administration — tab names, facet titles — pass through `,(0,n.jsx)(t.code,{children:`syslang`}),` before Transloco.
That format lets a single field carry every language inline:`]}),`
`,(0,n.jsx)(n.Fragment,{children:(0,n.jsx)(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-light":`#24292e`,"--shiki-dark":`#e1e4e8`,"--shiki-light-bg":`#fff`,"--shiki-dark-bg":`#24292e`},tabIndex:`0`,title:`any admin-authored display value`,icon:`<svg viewBox="0 0 24 24"><path d="M 6,1 C 4.354992,1 3,2.354992 3,4 v 16 c 0,1.645008 1.354992,3 3,3 h 12 c 1.645008,0 3,-1.354992 3,-3 V 8 7 A 1.0001,1.0001 0 0 0 20.707031,6.2929687 l -5,-5 A 1.0001,1.0001 0 0 0 15,1 h -1 z m 0,2 h 7 v 3 c 0,1.645008 1.354992,3 3,3 h 3 v 11 c 0,0.564129 -0.435871,1 -1,1 H 6 C 5.4358712,21 5,20.564129 5,20 V 4 C 5,3.4358712 5.4358712,3 6,3 Z M 15,3.4140625 18.585937,7 H 16 C 15.435871,7 15,6.5641288 15,6 Z" fill="currentColor" /></svg>`,children:(0,n.jsx)(t.code,{children:(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`"all[fr]tous[de]alle"`})})})})}),`
`,(0,n.jsx)(t.p,{children:`That is the only translation path that does not need a rebuild. Everything else is a file.`}),`
`,(0,n.jsx)(t.h2,{id:`where-the-files-are`,children:`Where the files are`}),`
`,(0,n.jsx)(u,{children:(0,n.jsxs)(d,{name:`src/assets/i18n`,defaultOpen:!0,children:[(0,n.jsx)(c,{name:`en.json — the application's own strings`}),(0,n.jsx)(c,{name:`fr.json`}),(0,n.jsx)(c,{name:`de.json`}),(0,n.jsx)(d,{name:`article, preview, user-menu`,children:(0,n.jsx)(c,{name:`the three scopes the application owns`})}),(0,n.jsx)(d,{name:`…thirty-two more`,children:(0,n.jsx)(c,{name:`generated from the libraries — do not edit`})}),(0,n.jsx)(d,{name:`recent-searches, saved-searches`,children:(0,n.jsx)(c,{name:`orphans — no library declares them any more`})})]})}),`
`,(0,n.jsxs)(a,{type:`warn`,title:`Thirty-two of the thirty-eight scope folders are regenerated and gitignored`,children:[(0,n.jsxs)(t.p,{children:[`A Sinequa library publishes its translations through the `,(0,n.jsx)(t.code,{children:`i18n`}),` array of its own `,(0,n.jsx)(t.code,{children:`package.json`}),`, and a
tool copies them in on `,(0,n.jsx)(t.code,{children:`postinstall`}),` — nineteen scopes from `,(0,n.jsx)(t.code,{children:`@sinequa/atomic-angular`}),`, thirteen from
`,(0,n.jsx)(t.code,{children:`@sinequa/agent`}),`. (The ten scopes of `,(0,n.jsx)(t.code,{children:`@sinequa/assistant`}),` are gone with it — see `,(0,n.jsx)(t.a,{href:`/mint/integration/reintegrate-assistant`,children:`Reintegrate the assistant`}),`.)`]}),(0,n.jsxs)(t.p,{children:[`The `,(0,n.jsx)(t.code,{children:`.gitignore`}),` is a `,(0,n.jsx)(t.strong,{children:`whitelist`}),`: everything under `,(0,n.jsx)(t.code,{children:`src/assets/i18n`}),` is ignored except the three
root files and the four folders the application owns. So an edit to a library scope is not tracked, and it
disappears at the next install.`]}),(0,n.jsxs)(t.p,{children:[(0,n.jsx)(t.code,{children:`@sinequa/atomic`}),` and `,(0,n.jsx)(t.code,{children:`@sinequa/galactik`}),` publish no translations at all.`]})]}),`
`,(0,n.jsxs)(a,{type:`warn`,title:"The file named `transloco-loader.ts` is not the loader",children:[(0,n.jsxs)(t.p,{children:[(0,n.jsx)(t.code,{children:`src/core/i18n/transloco-loader.ts`}),` exists and is imported by nothing. The one actually provided is
`,(0,n.jsx)(t.code,{children:`TranslocoHttpLoaderOverrides`}),`, in the file below.`]}),(0,n.jsx)(t.p,{children:`So the obvious file to open is the wrong one, and editing it has no effect at all.`})]}),`
`,(0,n.jsx)(t.h2,{id:`overriding-a-library-string`,children:`Overriding a library string`}),`
`,(0,n.jsxs)(t.p,{children:[`The loader can layer `,(0,n.jsx)(t.strong,{children:`your`}),` file on top of a library scope. The library file stays untouched (and is
regenerated on every install); yours is tracked and wins wherever both define the same key.`]}),`
`,(0,n.jsx)(n.Fragment,{children:(0,n.jsx)(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-light":`#24292e`,"--shiki-dark":`#e1e4e8`,"--shiki-light-bg":`#fff`,"--shiki-dark-bg":`#24292e`},tabIndex:`0`,icon:`<svg viewBox="0 0 24 24"><path d="M 6,1 C 4.354992,1 3,2.354992 3,4 v 16 c 0,1.645008 1.354992,3 3,3 h 12 c 1.645008,0 3,-1.354992 3,-3 V 8 7 A 1.0001,1.0001 0 0 0 20.707031,6.2929687 l -5,-5 A 1.0001,1.0001 0 0 0 15,1 h -1 z m 0,2 h 7 v 3 c 0,1.645008 1.354992,3 3,3 h 3 v 11 c 0,0.564129 -0.435871,1 -1,1 H 6 C 5.4358712,21 5,20.564129 5,20 V 4 C 5,3.4358712 5.4358712,3 6,3 Z M 15,3.4140625 18.585937,7 H 16 C 15.435871,7 15,6.5641288 15,6 Z" fill="currentColor" /></svg>`,children:(0,n.jsxs)(t.code,{children:[(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{children:`base translations  +  your overrides  =  final translations`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{children:`{ label: "Bookmarks" }  +  { label: "My Saved Items" }  =  { label: "My Saved Items" }`})})]})})}),`
`,(0,n.jsx)(u,{children:(0,n.jsxs)(d,{name:`src/assets/i18n`,defaultOpen:!0,children:[(0,n.jsx)(d,{name:`feedback`,children:(0,n.jsx)(c,{name:`en.json, fr.json, de.json — library base, do not edit`})}),(0,n.jsx)(d,{name:`overrides`,defaultOpen:!0,children:(0,n.jsxs)(d,{name:`feedback`,defaultOpen:!0,children:[(0,n.jsx)(c,{name:`en.json`}),(0,n.jsx)(c,{name:`fr.json`}),(0,n.jsx)(c,{name:`de.json`})]})})]})}),`
`,(0,n.jsxs)(t.p,{children:[`The rule: mirror the scope folder and the language file under `,(0,n.jsx)(t.code,{children:`overrides/`}),`.`]}),`
`,(0,n.jsxs)(p,{children:[(0,n.jsx)(f,{children:(0,n.jsxs)(t.p,{children:[(0,n.jsx)(t.strong,{children:`Find the key.`}),` Open the generated file, e.g. `,(0,n.jsx)(t.code,{children:`src/assets/i18n/feedback/en.json`}),`.`]})}),(0,n.jsxs)(f,{children:[(0,n.jsxs)(t.p,{children:[(0,n.jsx)(t.strong,{children:`Declare the scope.`}),` The mechanism is opt-in, per scope, in
`,(0,n.jsx)(t.code,{children:`src/core/i18n/transloco-loader-overrides.ts`}),`:`]}),(0,n.jsx)(n.Fragment,{children:(0,n.jsx)(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-light":`#24292e`,"--shiki-dark":`#e1e4e8`,"--shiki-light-bg":`#fff`,"--shiki-dark-bg":`#24292e`},tabIndex:`0`,title:`src/core/i18n/transloco-loader-overrides.ts`,icon:`<svg viewBox="0 0 24 24"><path d="M1.125 0C.502 0 0 .502 0 1.125v21.75C0 23.498.502 24 1.125 24h21.75c.623 0 1.125-.502 1.125-1.125V1.125C24 .502 23.498 0 22.875 0zm17.363 9.75c.612 0 1.154.037 1.627.111a6.38 6.38 0 0 1 1.306.34v2.458a3.95 3.95 0 0 0-.643-.361 5.093 5.093 0 0 0-.717-.26 5.453 5.453 0 0 0-1.426-.2c-.3 0-.573.028-.819.086a2.1 2.1 0 0 0-.623.242c-.17.104-.3.229-.393.374a.888.888 0 0 0-.14.49c0 .196.053.373.156.529.104.156.252.304.443.444s.423.276.696.41c.273.135.582.274.926.416.47.197.892.407 1.266.628.374.222.695.473.963.753.268.279.472.598.614.957.142.359.214.776.214 1.253 0 .657-.125 1.21-.373 1.656a3.033 3.033 0 0 1-1.012 1.085 4.38 4.38 0 0 1-1.487.596c-.566.12-1.163.18-1.79.18a9.916 9.916 0 0 1-1.84-.164 5.544 5.544 0 0 1-1.512-.493v-2.63a5.033 5.033 0 0 0 3.237 1.2c.333 0 .624-.03.872-.09.249-.06.456-.144.623-.25.166-.108.29-.234.373-.38a1.023 1.023 0 0 0-.074-1.089 2.12 2.12 0 0 0-.537-.5 5.597 5.597 0 0 0-.807-.444 27.72 27.72 0 0 0-1.007-.436c-.918-.383-1.602-.852-2.053-1.405-.45-.553-.676-1.222-.676-2.005 0-.614.123-1.141.369-1.582.246-.441.58-.804 1.004-1.089a4.494 4.494 0 0 1 1.47-.629 7.536 7.536 0 0 1 1.77-.201zm-15.113.188h9.563v2.166H9.506v9.646H6.789v-9.646H3.375z" fill="currentColor" /></svg>`,children:(0,n.jsx)(t.code,{children:(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`const`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#005CC5`,"--shiki-dark":`#79B8FF`},children:` OVERRIDDEN_SCOPES`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`:`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#005CC5`,"--shiki-dark":`#79B8FF`},children:` string`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`[] `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`=`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` [`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`"feedback"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`];`})]})})})}),(0,n.jsx)(t.p,{children:`A scope that is not listed is loaded from the generated file only; the overrides directory is never read.`})]}),(0,n.jsxs)(f,{children:[(0,n.jsxs)(t.p,{children:[(0,n.jsx)(t.strong,{children:`Create the override files`}),` — only the keys you change, in each language you support:`]}),(0,n.jsx)(n.Fragment,{children:(0,n.jsx)(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-light":`#24292e`,"--shiki-dark":`#e1e4e8`,"--shiki-light-bg":`#fff`,"--shiki-dark-bg":`#24292e`},tabIndex:`0`,title:`src/assets/i18n/overrides/feedback/en.json`,icon:`<svg viewBox="0 0 24 24"><path d="M 6,1 C 4.354992,1 3,2.354992 3,4 v 16 c 0,1.645008 1.354992,3 3,3 h 12 c 1.645008,0 3,-1.354992 3,-3 V 8 7 A 1.0001,1.0001 0 0 0 20.707031,6.2929687 l -5,-5 A 1.0001,1.0001 0 0 0 15,1 h -1 z m 0,2 h 7 v 3 c 0,1.645008 1.354992,3 3,3 h 3 v 11 c 0,0.564129 -0.435871,1 -1,1 H 6 C 5.4358712,21 5,20.564129 5,20 V 4 C 5,3.4358712 5.4358712,3 6,3 Z M 15,3.4140625 18.585937,7 H 16 C 15.435871,7 15,6.5641288 15,6 Z" fill="currentColor" /></svg>`,children:(0,n.jsxs)(t.code,{children:[(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`{`})}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#005CC5`,"--shiki-dark":`#79B8FF`},children:`  "label"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`: `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`"Feedback"`})]}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`}`})})]})})})]}),(0,n.jsx)(f,{children:(0,n.jsxs)(t.p,{children:[(0,n.jsx)(t.strong,{children:`Rebuild.`}),` Adding a scope to `,(0,n.jsx)(t.code,{children:`OVERRIDDEN_SCOPES`}),` is a code change.`]})})]}),`
`,(0,n.jsxs)(t.p,{children:[`The merge is deep, so nested keys work too: overriding `,(0,n.jsx)(t.code,{children:`actions.save`}),` keeps `,(0,n.jsx)(t.code,{children:`actions.cancel`}),` from the
library. A missing override file (HTTP 404) is treated as `,(0,n.jsx)(t.code,{children:`{}`}),` — the base loads normally — but create all
three languages anyway to avoid a failed request per scope.`]}),`
`,(0,n.jsx)(t.h2,{id:`declaring-a-scope-in-a-component`,children:`Declaring a scope in a component`}),`
`,(0,n.jsx)(t.p,{children:`A scope is declared per component, in its providers:`}),`
`,(0,n.jsx)(n.Fragment,{children:(0,n.jsx)(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-light":`#24292e`,"--shiki-dark":`#e1e4e8`,"--shiki-light-bg":`#fff`,"--shiki-dark-bg":`#24292e`},tabIndex:`0`,title:`any component`,icon:`<svg viewBox="0 0 24 24"><path d="M1.125 0C.502 0 0 .502 0 1.125v21.75C0 23.498.502 24 1.125 24h21.75c.623 0 1.125-.502 1.125-1.125V1.125C24 .502 23.498 0 22.875 0zm17.363 9.75c.612 0 1.154.037 1.627.111a6.38 6.38 0 0 1 1.306.34v2.458a3.95 3.95 0 0 0-.643-.361 5.093 5.093 0 0 0-.717-.26 5.453 5.453 0 0 0-1.426-.2c-.3 0-.573.028-.819.086a2.1 2.1 0 0 0-.623.242c-.17.104-.3.229-.393.374a.888.888 0 0 0-.14.49c0 .196.053.373.156.529.104.156.252.304.443.444s.423.276.696.41c.273.135.582.274.926.416.47.197.892.407 1.266.628.374.222.695.473.963.753.268.279.472.598.614.957.142.359.214.776.214 1.253 0 .657-.125 1.21-.373 1.656a3.033 3.033 0 0 1-1.012 1.085 4.38 4.38 0 0 1-1.487.596c-.566.12-1.163.18-1.79.18a9.916 9.916 0 0 1-1.84-.164 5.544 5.544 0 0 1-1.512-.493v-2.63a5.033 5.033 0 0 0 3.237 1.2c.333 0 .624-.03.872-.09.249-.06.456-.144.623-.25.166-.108.29-.234.373-.38a1.023 1.023 0 0 0-.074-1.089 2.12 2.12 0 0 0-.537-.5 5.597 5.597 0 0 0-.807-.444 27.72 27.72 0 0 0-1.007-.436c-.918-.383-1.602-.852-2.053-1.405-.45-.553-.676-1.222-.676-2.005 0-.614.123-1.141.369-1.582.246-.441.58-.804 1.004-1.089a4.494 4.494 0 0 1 1.47-.629 7.536 7.536 0 0 1 1.77-.201zm-15.113.188h9.563v2.166H9.506v9.646H6.789v-9.646H3.375z" fill="currentColor" /></svg>`,children:(0,n.jsxs)(t.code,{children:[(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`@`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:`Component`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`({`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`  providers: [`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:`provideTranslocoScope`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`(`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`"preview"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`)]`})]}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`})`})})]})})}),`
`,(0,n.jsxs)(a,{type:`warn`,title:"Use `selectTranslate`, not the signal helper",children:[(0,n.jsxs)(t.p,{children:[`Five places in the application carry the reasoning in a comment, which is a good sign of how often it
bites: the `,(0,n.jsx)(t.code,{children:`translateSignal`}),` helper captures the `,(0,n.jsx)(t.strong,{children:`active`}),` scope and resolves the key in it. Called from a component
that provides its own scope, it looks up the key in the wrong namespace and returns the key.`]}),(0,n.jsxs)(t.p,{children:[(0,n.jsx)(t.code,{children:`transloco.selectTranslate()`}),` takes the scope explicitly. Prefer it.`]})]}),`
`,(0,n.jsx)(t.h2,{id:`pitfalls`,children:`Pitfalls`}),`
`,(0,n.jsxs)(i,{children:[(0,n.jsxs)(r,{title:"A fix to a library translation file disappears after `npm install`",children:[(0,n.jsxs)(t.p,{children:[`The central pitfall of this page. Those thirty-two folders are regenerated by the `,(0,n.jsx)(t.code,{children:`postinstall`}),` script and
gitignored — the edit was never tracked and is now gone.`]}),(0,n.jsx)(t.p,{children:`Use the override mechanism above.`})]}),(0,n.jsx)(r,{title:`An overrides file was created and has no effect`,children:(0,n.jsxs)(t.p,{children:[`The scope is not listed in `,(0,n.jsx)(t.code,{children:`OVERRIDDEN_SCOPES`}),`, so the loader never reads the overrides directory. Adding the
file is not enough.`]})}),(0,n.jsx)(r,{title:`A key renders raw even though it exists in the scope's JSON`,children:(0,n.jsx)(t.p,{children:`Either the component rendering it does not provide that scope, or it uses the signal helper under a
different active scope. See the callout above.`})}),(0,n.jsx)(r,{title:`A label stays English in a French interface`,children:(0,n.jsx)(t.p,{children:`Hardcoded in a library component. Known cases have been worked around with explicit labels — the sidebar
trigger announced "Toggle Sidebar" until one was passed — and at least one remains: the navigation
group's own label is not translated.`})}),(0,n.jsxs)(r,{title:"A `ja.json` appears in a scope folder",children:[(0,n.jsxs)(t.p,{children:[`The generator copies whatever the library ships, regardless of the three configured languages, so the file
is inert. And it is not a curiosity: it appears in `,(0,n.jsx)(t.strong,{children:`every`}),` one of the thirteen agent scopes, systematically.`]}),(0,n.jsxs)(t.p,{children:[`Two scope folders are orphans in the other direction — `,(0,n.jsx)(t.code,{children:`recent-searches`}),` and `,(0,n.jsx)(t.code,{children:`saved-searches`}),`, declared
by no library any more (the current scope is `,(0,n.jsx)(t.code,{children:`searches`}),`), left behind by an earlier version, and not in
the `,(0,n.jsx)(t.code,{children:`.gitignore`}),` whitelist. They can be deleted.`]})]}),(0,n.jsxs)(r,{title:"`LOCALE_ID` is `fr-FR` and that is not the interface language",children:[(0,n.jsxs)(t.p,{children:[`Unrelated to Transloco, and hardcoded. It changes no formatting — the application uses no native `,(0,n.jsx)(t.code,{children:`date`}),`,
`,(0,n.jsx)(t.code,{children:`number`}),` or `,(0,n.jsx)(t.code,{children:`currency`}),` pipe — but it is `,(0,n.jsx)(t.strong,{children:`not`}),` inert: the agent sends it to its
backend as its connection's language headers. So `,(0,n.jsx)(t.code,{children:`fr-FR`}),` is announced for every user whatever they are
reading.`]}),(0,n.jsxs)(t.p,{children:[`See `,(0,n.jsx)(t.a,{href:`/mint/core/configuration`,children:`Configuration and state`}),`.`]})]})]}),`
`,(0,n.jsx)(t.h2,{id:`whats-next`,children:`What's next`}),`
`,(0,n.jsxs)(s,{children:[(0,n.jsx)(o,{title:`Routes and tabs`,href:`/mint/customize/routes-and-tabs`,children:(0,n.jsxs)(t.p,{children:[`Where the `,(0,n.jsx)(t.code,{children:`syslang`}),` format is most useful.`]})}),(0,n.jsx)(o,{title:`Adding a page`,href:`/mint/customize/adding-a-page`,children:(0,n.jsx)(t.p,{children:`Which i18n file a new page's title goes in.`})})]})]})}function c(e={}){let{wrapper:t}=e.components||{};return t?(0,n.jsx)(t,{...e,children:(0,n.jsx)(s,{...e})}):s(e)}function l(e,t){throw Error(`Expected `+(t?`component`:`object`)+" `"+e+"` to be defined: you likely forgot to import, pass, or provide it.")}export{i as _markdown,c as default,r as frontmatter,a as structuredData,o as toc};