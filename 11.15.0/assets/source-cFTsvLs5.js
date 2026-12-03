import{r as e}from"./rolldown-runtime-XKyaHtl9.js";import{t}from"./jsx-runtime-LKYXHABd.js";var n=e(t()),r={title:`Share a workspace`,description:`Open the "Manage access" dialog to give people the owner or reader role on a workspace, change a role or take access away — each change is saved at once.`,icon:`UserPlus`},i=`

\`ShareWorkspace\` opens the "Manage access" dialog for one workspace. \`<workspace-detail>\` opens it from its
"Manage access" button; call it yourself from anywhere else.

## Minimal example [#minimal-example]

<CodeSample id="share-a-workspace-basic" title="A Manage access button">
  <Lang value="angular">
    \`\`\`ts title="share.component.ts"
    import { Component } from "@angular/core";
    import { ShareWorkspace } from "@sinequa/atomic-angular/document-workspaces";

    @Component({
      selector: "share-example",
      template: \`<button (click)="share()">Manage access…</button>\`,
    })
    export class ShareExample {
      share() {
        void ShareWorkspace.call({ workspaceId: "w1" });
      }
    }
    \`\`\`
  </Lang>
</CodeSample>

Without an injector, \`call()\` needs \`provideCallable()\` from \`@sinequa/galactik\` in the providers. The workspace has
to be known to \`WorkspacesStore\` — loaded by a list, a detail or \`ensureLoaded()\` — because the dialog reads it from there.

## How it works [#how-it-works]

Every change — a role, a removal, people added — is saved at once, with the arrays the workspace holds *now*. The list
reads the store, so it shows what the server answered, and follows a change made elsewhere. Names arrive after the
first paint (the directory is asked for them), so a row can read as a raw id for a moment.

* **Two rows never get a role menu**: the creator's, which the API treats as immutable, and your own — an owner who
  demotes or removes themselves loses the workspace with no way back.
* **Removing asks first**, inline in the row.
* **Groups are never offered** in the search: the API documents \`owners\` and \`readers\` as *user* ids, so staging a
  group would look like it worked and grant nobody anything.

## Pitfalls [#pitfalls]

<Accordions>
  <Accordion title="The dialog opens with an empty list">
    The workspace is not in the store yet. Load the workspaces first (\`WorkspacesStore.ensureLoaded()\`), or open the
    dialog from a view that has.
  </Accordion>

  <Accordion title="A change is refused and the list stays as it was">
    The dialog shows the failure under the search box — a 403 reads "You don't have permission to do this." Only
    creators and owners can change access, and the list stays as the server last had it.
  </Accordion>
</Accordions>

## What's next [#whats-next]

<Cards>
  <Card title="Save to a workspace" href="/atomic-angular/workspaces/save-to-workspace">
    Put documents from elsewhere into a workspace.
  </Card>
</Cards>
`,a={contents:[{heading:void 0,content:'`ShareWorkspace` opens the "Manage access" dialog for one workspace. `<workspace-detail>` opens it from its\n"Manage access" button; call it yourself from anywhere else.'},{heading:`minimal-example`,content:"Without an injector, `call()` needs `provideCallable()` from `@sinequa/galactik` in the providers. The workspace has\nto be known to `WorkspacesStore` — loaded by a list, a detail or `ensureLoaded()` — because the dialog reads it from there."},{heading:`how-it-works`,content:`Every change — a role, a removal, people added — is saved at once, with the arrays the workspace holds *now*. The list
reads the store, so it shows what the server answered, and follows a change made elsewhere. Names arrive after the
first paint (the directory is asked for them), so a row can read as a raw id for a moment.`},{heading:`how-it-works`,content:`**Two rows never get a role menu**: the creator's, which the API treats as immutable, and your own — an owner who
demotes or removes themselves loses the workspace with no way back.`},{heading:`how-it-works`,content:`**Removing asks first**, inline in the row.`},{heading:`how-it-works`,content:"**Groups are never offered** in the search: the API documents `owners` and `readers` as *user* ids, so staging a\ngroup would look like it worked and grant nobody anything."},{heading:`pitfalls`,content:"The workspace is not in the store yet. Load the workspaces first (`WorkspacesStore.ensureLoaded()`), or open the\ndialog from a view that has."},{heading:`pitfalls`,content:`The dialog shows the failure under the search box — a 403 reads "You don't have permission to do this." Only
creators and owners can change access, and the list stays as the server last had it.`},{heading:`whats-next`,content:`Put documents from elsewhere into a workspace.`}],headings:[{id:`minimal-example`,content:`Minimal example`},{id:`how-it-works`,content:`How it works`},{id:`pitfalls`,content:`Pitfalls`},{id:`whats-next`,content:`What's next`}]},o=[{depth:2,url:`#minimal-example`,title:(0,n.jsx)(n.Fragment,{children:`Minimal example`})},{depth:2,url:`#how-it-works`,title:(0,n.jsx)(n.Fragment,{children:`How it works`})},{depth:2,url:`#pitfalls`,title:(0,n.jsx)(n.Fragment,{children:`Pitfalls`})},{depth:2,url:`#whats-next`,title:(0,n.jsx)(n.Fragment,{children:`What's next`})}];function s(e){let t={code:`code`,em:`em`,h2:`h2`,li:`li`,p:`p`,pre:`pre`,span:`span`,strong:`strong`,ul:`ul`,...e.components},{Accordion:r,Accordions:i,Card:a,Cards:o,CodeSample:s,Lang:c}=t;return r||l(`Accordion`,!0),i||l(`Accordions`,!0),a||l(`Card`,!0),o||l(`Cards`,!0),s||l(`CodeSample`,!0),c||l(`Lang`,!0),(0,n.jsxs)(n.Fragment,{children:[(0,n.jsxs)(t.p,{children:[(0,n.jsx)(t.code,{children:`ShareWorkspace`}),` opens the "Manage access" dialog for one workspace. `,(0,n.jsx)(t.code,{children:`<workspace-detail>`}),` opens it from its
"Manage access" button; call it yourself from anywhere else.`]}),`
`,(0,n.jsx)(t.h2,{id:`minimal-example`,children:`Minimal example`}),`
`,(0,n.jsx)(s,{id:`share-a-workspace-basic`,title:`A Manage access button`,children:(0,n.jsx)(c,{value:`angular`,children:(0,n.jsx)(n.Fragment,{children:(0,n.jsx)(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-light":`#24292e`,"--shiki-dark":`#e1e4e8`,"--shiki-light-bg":`#fff`,"--shiki-dark-bg":`#24292e`},tabIndex:`0`,title:`share.component.ts`,icon:`<svg viewBox="0 0 24 24"><path d="M1.125 0C.502 0 0 .502 0 1.125v21.75C0 23.498.502 24 1.125 24h21.75c.623 0 1.125-.502 1.125-1.125V1.125C24 .502 23.498 0 22.875 0zm17.363 9.75c.612 0 1.154.037 1.627.111a6.38 6.38 0 0 1 1.306.34v2.458a3.95 3.95 0 0 0-.643-.361 5.093 5.093 0 0 0-.717-.26 5.453 5.453 0 0 0-1.426-.2c-.3 0-.573.028-.819.086a2.1 2.1 0 0 0-.623.242c-.17.104-.3.229-.393.374a.888.888 0 0 0-.14.49c0 .196.053.373.156.529.104.156.252.304.443.444s.423.276.696.41c.273.135.582.274.926.416.47.197.892.407 1.266.628.374.222.695.473.963.753.268.279.472.598.614.957.142.359.214.776.214 1.253 0 .657-.125 1.21-.373 1.656a3.033 3.033 0 0 1-1.012 1.085 4.38 4.38 0 0 1-1.487.596c-.566.12-1.163.18-1.79.18a9.916 9.916 0 0 1-1.84-.164 5.544 5.544 0 0 1-1.512-.493v-2.63a5.033 5.033 0 0 0 3.237 1.2c.333 0 .624-.03.872-.09.249-.06.456-.144.623-.25.166-.108.29-.234.373-.38a1.023 1.023 0 0 0-.074-1.089 2.12 2.12 0 0 0-.537-.5 5.597 5.597 0 0 0-.807-.444 27.72 27.72 0 0 0-1.007-.436c-.918-.383-1.602-.852-2.053-1.405-.45-.553-.676-1.222-.676-2.005 0-.614.123-1.141.369-1.582.246-.441.58-.804 1.004-1.089a4.494 4.494 0 0 1 1.47-.629 7.536 7.536 0 0 1 1.77-.201zm-15.113.188h9.563v2.166H9.506v9.646H6.789v-9.646H3.375z" fill="currentColor" /></svg>`,children:(0,n.jsxs)(t.code,{children:[(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`import`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` { Component } `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`from`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:` "@angular/core"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`;`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`import`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` { ShareWorkspace } `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`from`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:` "@sinequa/atomic-angular/document-workspaces"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`;`})]}),`
`,(0,n.jsx)(t.span,{className:`line`}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`@`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:`Component`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`({`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`  selector: `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`"share-example"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`,`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`  template: `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:'`<button (click)="share()">Manage access…</button>`'}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`,`})]}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`})`})}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`export`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:` class`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:` ShareExample`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` {`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:`  share`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`() {`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`    void`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` ShareWorkspace.`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:`call`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`({ workspaceId: `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`"w1"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` });`})]}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`  }`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`}`})})]})})})})}),`
`,(0,n.jsxs)(t.p,{children:[`Without an injector, `,(0,n.jsx)(t.code,{children:`call()`}),` needs `,(0,n.jsx)(t.code,{children:`provideCallable()`}),` from `,(0,n.jsx)(t.code,{children:`@sinequa/galactik`}),` in the providers. The workspace has
to be known to `,(0,n.jsx)(t.code,{children:`WorkspacesStore`}),` — loaded by a list, a detail or `,(0,n.jsx)(t.code,{children:`ensureLoaded()`}),` — because the dialog reads it from there.`]}),`
`,(0,n.jsx)(t.h2,{id:`how-it-works`,children:`How it works`}),`
`,(0,n.jsxs)(t.p,{children:[`Every change — a role, a removal, people added — is saved at once, with the arrays the workspace holds `,(0,n.jsx)(t.em,{children:`now`}),`. The list
reads the store, so it shows what the server answered, and follows a change made elsewhere. Names arrive after the
first paint (the directory is asked for them), so a row can read as a raw id for a moment.`]}),`
`,(0,n.jsxs)(t.ul,{children:[`
`,(0,n.jsxs)(t.li,{children:[(0,n.jsx)(t.strong,{children:`Two rows never get a role menu`}),`: the creator's, which the API treats as immutable, and your own — an owner who
demotes or removes themselves loses the workspace with no way back.`]}),`
`,(0,n.jsxs)(t.li,{children:[(0,n.jsx)(t.strong,{children:`Removing asks first`}),`, inline in the row.`]}),`
`,(0,n.jsxs)(t.li,{children:[(0,n.jsx)(t.strong,{children:`Groups are never offered`}),` in the search: the API documents `,(0,n.jsx)(t.code,{children:`owners`}),` and `,(0,n.jsx)(t.code,{children:`readers`}),` as `,(0,n.jsx)(t.em,{children:`user`}),` ids, so staging a
group would look like it worked and grant nobody anything.`]}),`
`]}),`
`,(0,n.jsx)(t.h2,{id:`pitfalls`,children:`Pitfalls`}),`
`,(0,n.jsxs)(i,{children:[(0,n.jsx)(r,{title:`The dialog opens with an empty list`,children:(0,n.jsxs)(t.p,{children:[`The workspace is not in the store yet. Load the workspaces first (`,(0,n.jsx)(t.code,{children:`WorkspacesStore.ensureLoaded()`}),`), or open the
dialog from a view that has.`]})}),(0,n.jsx)(r,{title:`A change is refused and the list stays as it was`,children:(0,n.jsx)(t.p,{children:`The dialog shows the failure under the search box — a 403 reads "You don't have permission to do this." Only
creators and owners can change access, and the list stays as the server last had it.`})})]}),`
`,(0,n.jsx)(t.h2,{id:`whats-next`,children:`What's next`}),`
`,(0,n.jsx)(o,{children:(0,n.jsx)(a,{title:`Save to a workspace`,href:`/atomic-angular/workspaces/save-to-workspace`,children:(0,n.jsx)(t.p,{children:`Put documents from elsewhere into a workspace.`})})})]})}function c(e={}){let{wrapper:t}=e.components||{};return t?(0,n.jsx)(t,{...e,children:(0,n.jsx)(s,{...e})}):s(e)}function l(e,t){throw Error(`Expected `+(t?`component`:`object`)+" `"+e+"` to be defined: you likely forgot to import, pass, or provide it.")}export{i as _markdown,c as default,r as frontmatter,a as structuredData,o as toc};