import{r as e}from"./rolldown-runtime-XKyaHtl9.js";import{t}from"./jsx-runtime-LKYXHABd.js";var n=e(t()),r={title:`WorkspacesShell`,description:`Show the whole workspaces view — the list, a workspace with its documents and preview, the dialogs they open and the upload tracker — from one component.`,icon:`LayoutDashboard`},i=`

\`<workspaces-shell>\` is the piece that decides where things go: choosing a workspace opens it, "Add workspace"
opens the dialog and then the new workspace, leaving a workspace goes back to the list.

## Minimal example [#minimal-example]

<CodeSample id="workspaces-shell-basic" title="The workspaces view in a page">
  <Lang value="angular">
    \`\`\`ts title="workspaces.page.ts"
    import { Component } from "@angular/core";
    import { WorkspacesShell } from "@sinequa/atomic-angular/document-workspaces";

    @Component({
      selector: "workspaces-page",
      imports: [WorkspacesShell],
      template: \`<workspaces-shell class="h-[40rem]" uploadEndpoint="/tus" />\`,
    })
    export class WorkspacesPage {}
    \`\`\`
  </Lang>
</CodeSample>

The shell fills its parent (\`h-full\`), so give it a height — and let it scroll itself: the list and the document
area scroll inside it, the title and the toolbar stay in place.

## How it works [#how-it-works]

\`workspaceId\` is what is shown. \`null\` is the list; an id is that workspace, with its documents. It is a two-way
model, so a host can open a workspace and is told which one is open.

<Mermaid
  svg="<svg xmlns=&#x22;http://www.w3.org/2000/svg&#x22; viewBox=&#x22;0 0 476.588 285.20000000000005&#x22; width=&#x22;476.588&#x22; height=&#x22;285.20000000000005&#x22; style=&#x22;--bg:var(--color-fd-card);--fg:var(--color-fd-foreground);--line:var(--color-fd-muted-foreground);--accent:var(--color-fd-primary);--muted:var(--color-fd-muted-foreground);--surface:var(--color-fd-secondary);--border:color-mix(in oklab, var(--color-fd-muted-foreground) 70%, var(--color-fd-border))&#x22;>
<style>
  
  text { font-family: inherit; }
  svg {
    /* Derived from --bg and --fg (overridable via --line, --accent, etc.) */
    --_text:          var(--fg);
    --_text-sec:      var(--muted, color-mix(in srgb, var(--fg) 60%, var(--bg)));
    --_text-muted:    var(--muted, color-mix(in srgb, var(--fg) 40%, var(--bg)));
    --_text-faint:    color-mix(in srgb, var(--fg) 25%, var(--bg));
    --_line:          var(--line, color-mix(in srgb, var(--fg) 50%, var(--bg)));
    --_arrow:         var(--accent, color-mix(in srgb, var(--fg) 85%, var(--bg)));
    --_node-fill:     var(--surface, color-mix(in srgb, var(--fg) 3%, var(--bg)));
    --_node-stroke:   var(--border, color-mix(in srgb, var(--fg) 20%, var(--bg)));
    --_group-fill:    var(--bg);
    --_group-hdr:     color-mix(in srgb, var(--fg) 5%, var(--bg));
    --_inner-stroke:  color-mix(in srgb, var(--fg) 12%, var(--bg));
    --_key-badge:     color-mix(in srgb, var(--fg) 10%, var(--bg));
  }
</style>
<defs>
  <marker id=&#x22;arrowhead&#x22; markerWidth=&#x22;8&#x22; markerHeight=&#x22;5&#x22; refX=&#x22;7&#x22; refY=&#x22;2.5&#x22; orient=&#x22;auto&#x22;>
    <polygon points=&#x22;0 0, 8 2.5, 0 5&#x22; fill=&#x22;var(--_arrow)&#x22; stroke=&#x22;var(--_arrow)&#x22; stroke-width=&#x22;0.75&#x22; stroke-linejoin=&#x22;round&#x22; />
  </marker>
  <marker id=&#x22;arrowhead-start&#x22; markerWidth=&#x22;8&#x22; markerHeight=&#x22;5&#x22; refX=&#x22;1&#x22; refY=&#x22;2.5&#x22; orient=&#x22;auto-start-reverse&#x22;>
    <polygon points=&#x22;8 0, 0 2.5, 8 5&#x22; fill=&#x22;var(--_arrow)&#x22; stroke=&#x22;var(--_arrow)&#x22; stroke-width=&#x22;0.75&#x22; stroke-linejoin=&#x22;round&#x22; />
  </marker>
</defs>
<polyline class=&#x22;edge&#x22; data-from=&#x22;_start&#x22; data-to=&#x22;List&#x22; data-style=&#x22;solid&#x22; data-arrow-start=&#x22;false&#x22; data-arrow-end=&#x22;true&#x22; points=&#x22;210.35200000000003,36 210.352,84&#x22; fill=&#x22;none&#x22; stroke=&#x22;var(--_line)&#x22; stroke-width=&#x22;1&#x22; marker-end=&#x22;url(#arrowhead)&#x22; />
<polyline class=&#x22;edge&#x22; data-from=&#x22;List&#x22; data-to=&#x22;Detail&#x22; data-style=&#x22;solid&#x22; data-arrow-start=&#x22;false&#x22; data-arrow-end=&#x22;true&#x22; data-label=&#x22;a workspace is chosen&#x22; points=&#x22;194.307,120.9 194.307,156.9 67.5,156.9 67.5,225.20000000000002 191.7135,225.20000000000002 191.7135,237.20000000000002&#x22; fill=&#x22;none&#x22; stroke=&#x22;var(--_line)&#x22; stroke-width=&#x22;1&#x22; marker-end=&#x22;url(#arrowhead)&#x22; />
<polyline class=&#x22;edge&#x22; data-from=&#x22;List&#x22; data-to=&#x22;Detail&#x22; data-style=&#x22;solid&#x22; data-arrow-start=&#x22;false&#x22; data-arrow-end=&#x22;true&#x22; data-label=&#x22;Add workspace, once saved&#x22; points=&#x22;210.352,120.9 210.35200000000003,237.20000000000002&#x22; fill=&#x22;none&#x22; stroke=&#x22;var(--_line)&#x22; stroke-width=&#x22;1&#x22; marker-end=&#x22;url(#arrowhead)&#x22; />
<polyline class=&#x22;edge&#x22; data-from=&#x22;Detail&#x22; data-to=&#x22;List&#x22; data-style=&#x22;solid&#x22; data-arrow-start=&#x22;false&#x22; data-arrow-end=&#x22;true&#x22; data-label=&#x22;back, or the workspace is deleted&#x22; points=&#x22;228.99050000000003,237.20000000000002 228.99050000000003,225.20000000000002 376.65200000000004,225.20000000000002 376.65200000000004,156.9 226.397,156.9 226.397,120.9&#x22; fill=&#x22;none&#x22; stroke=&#x22;var(--_line)&#x22; stroke-width=&#x22;1&#x22; marker-end=&#x22;url(#arrowhead)&#x22; />
<g class=&#x22;edge-label&#x22; data-from=&#x22;List&#x22; data-to=&#x22;Detail&#x22; data-label=&#x22;a workspace is chosen&#x22;>
  <rect x=&#x22;4&#x22; y=&#x22;187.9&#x22; width=&#x22;126.35200000000003&#x22; height=&#x22;30.3&#x22; rx=&#x22;2&#x22; ry=&#x22;2&#x22; fill=&#x22;var(--bg)&#x22; stroke=&#x22;var(--_inner-stroke)&#x22; stroke-width=&#x22;1&#x22; />
  <text x=&#x22;67.17600000000002&#x22; y=&#x22;203.05&#x22; text-anchor=&#x22;middle&#x22; font-size=&#x22;11&#x22; font-weight=&#x22;400&#x22; fill=&#x22;var(--_text-sec)&#x22; dy=&#x22;3.8499999999999996&#x22;>a workspace is chosen</text>
</g>
<g class=&#x22;edge-label&#x22; data-from=&#x22;List&#x22; data-to=&#x22;Detail&#x22; data-label=&#x22;Add workspace, once saved&#x22;>
  <rect x=&#x22;134.35200000000003&#x22; y=&#x22;163.9&#x22; width=&#x22;151.30000000000004&#x22; height=&#x22;30.3&#x22; rx=&#x22;2&#x22; ry=&#x22;2&#x22; fill=&#x22;var(--bg)&#x22; stroke=&#x22;var(--_inner-stroke)&#x22; stroke-width=&#x22;1&#x22; />
  <text x=&#x22;210.00200000000007&#x22; y=&#x22;179.05&#x22; text-anchor=&#x22;middle&#x22; font-size=&#x22;11&#x22; font-weight=&#x22;400&#x22; fill=&#x22;var(--_text-sec)&#x22; dy=&#x22;3.8499999999999996&#x22;>Add workspace, once saved</text>
</g>
<g class=&#x22;edge-label&#x22; data-from=&#x22;Detail&#x22; data-to=&#x22;List&#x22; data-label=&#x22;back, or the workspace is deleted&#x22;>
  <rect x=&#x22;289.65200000000004&#x22; y=&#x22;187.9&#x22; width=&#x22;173.87199999999999&#x22; height=&#x22;30.3&#x22; rx=&#x22;2&#x22; ry=&#x22;2&#x22; fill=&#x22;var(--bg)&#x22; stroke=&#x22;var(--_inner-stroke)&#x22; stroke-width=&#x22;1&#x22; />
  <text x=&#x22;376.588&#x22; y=&#x22;203.05&#x22; text-anchor=&#x22;middle&#x22; font-size=&#x22;11&#x22; font-weight=&#x22;400&#x22; fill=&#x22;var(--_text-sec)&#x22; dy=&#x22;3.8499999999999996&#x22;>back, or the workspace is deleted</text>
</g>
<g class=&#x22;node&#x22; data-id=&#x22;_start&#x22; data-label=&#x22;&#x22; data-shape=&#x22;state-start&#x22;>
  <circle cx=&#x22;210.35200000000003&#x22; cy=&#x22;22&#x22; r=&#x22;12&#x22; fill=&#x22;var(--_text)&#x22; stroke=&#x22;none&#x22; />
</g>
<g class=&#x22;node&#x22; data-id=&#x22;List&#x22; data-label=&#x22;List&#x22; data-shape=&#x22;rounded&#x22;>
  <rect x=&#x22;178.262&#x22; y=&#x22;84&#x22; width=&#x22;64.17999999999999&#x22; height=&#x22;36.900000000000006&#x22; rx=&#x22;6&#x22; ry=&#x22;6&#x22; fill=&#x22;var(--_node-fill)&#x22; stroke=&#x22;var(--_node-stroke)&#x22; stroke-width=&#x22;0.75&#x22; />
  <text x=&#x22;210.352&#x22; y=&#x22;102.45&#x22; text-anchor=&#x22;middle&#x22; font-size=&#x22;13&#x22; font-weight=&#x22;500&#x22; fill=&#x22;var(--_text)&#x22; dy=&#x22;4.55&#x22;>List</text>
</g>
<g class=&#x22;node&#x22; data-id=&#x22;Detail&#x22; data-label=&#x22;Detail&#x22; data-shape=&#x22;rounded&#x22;>
  <rect x=&#x22;173.07500000000002&#x22; y=&#x22;237.20000000000002&#x22; width=&#x22;74.554&#x22; height=&#x22;36.900000000000006&#x22; rx=&#x22;6&#x22; ry=&#x22;6&#x22; fill=&#x22;var(--_node-fill)&#x22; stroke=&#x22;var(--_node-stroke)&#x22; stroke-width=&#x22;0.75&#x22; />
  <text x=&#x22;210.35200000000003&#x22; y=&#x22;255.65000000000003&#x22; text-anchor=&#x22;middle&#x22; font-size=&#x22;13&#x22; font-weight=&#x22;500&#x22; fill=&#x22;var(--_text)&#x22; dy=&#x22;4.55&#x22;>Detail</text>
</g>
</svg>"
  chart="stateDiagram-v2
  [*] --> List
  List --> Detail: a workspace is chosen
  List --> Detail: Add workspace, once saved
  Detail --> List: back, or the workspace is deleted"
/>

## Recipes [#recipes]

### Open on a workspace, and follow the route [#open-on-a-workspace-and-follow-the-route]

<CodeSample id="workspaces-shell-route" title="A workspace id in the URL">
  <Lang value="angular">
    \`\`\`ts title="workspaces.page.ts"
    import { Component, inject, input } from "@angular/core";
    import { Router } from "@angular/router";
    import { WorkspacesShell } from "@sinequa/atomic-angular/document-workspaces";

    @Component({
      selector: "workspaces-page",
      imports: [WorkspacesShell],
      template: \`<workspaces-shell class="h-[40rem]" uploadEndpoint="/tus" [workspaceId]="id() ?? null" (workspaceIdChange)="open($event)" />\`,
    })
    export class WorkspacesPage {
      /** From the route, e.g. \`withComponentInputBinding()\` and a \`:id\` segment. */
      readonly id = input<string>();
      private readonly router = inject(Router);

      open(id: string | null) {
        void this.router.navigate(id ? ["/workspaces", id] : ["/workspaces"]);
      }
    }
    \`\`\`
  </Lang>
</CodeSample>

### Hand a previewed document to a chat [#hand-a-previewed-document-to-a-chat]

<CodeSample id="workspaces-shell-follow-up" title="Ask follow-up">
  <Lang value="angular">
    \`\`\`ts title="workspaces.page.ts"
    import { Component } from "@angular/core";
    import { AskFollowUp, WorkspacesShell } from "@sinequa/atomic-angular/document-workspaces";

    @Component({
      selector: "workspaces-page",
      imports: [WorkspacesShell],
      template: \`<workspaces-shell class="h-[40rem]" uploadEndpoint="/tus" (askFollowUp)="ask($event)" />\`,
    })
    export class WorkspacesPage {
      ask(followUp: AskFollowUp) {
        // The title and type of the document, a placeholder and three suggestions, already translated.
        console.log(followUp.title, followUp.suggestions);
      }
    }
    \`\`\`
  </Lang>
</CodeSample>

## Options [#options]

<TypeTable
  type="{
  workspaceId: { type: &#x22;string | null&#x22;, default: &#x22;null&#x22;, description: &#x22;The workspace shown; null is the list. A two-way model (workspaceIdChange).&#x22; },
  uploadEndpoint: { type: &#x22;string&#x22;, default: '&#x22;&#x22;', description: &#x22;The tus endpoint uploads go to. A relative path resolves against the configured backend.&#x22; },
  queryName: { type: &#x22;string&#x22;, default: '&#x22;_mint_query&#x22;', description: &#x22;The query the preview web service renders a document for.&#x22; },
  theme: { type: '&#x22;light&#x22; | &#x22;dark&#x22; | null', default: &#x22;null&#x22;, description: &#x22;dark turns the dark tokens on for the shell; otherwise it follows the page.&#x22; },
}"
/>

Outputs: \`workspaceCreated\` and \`workspaceUpdated\` (the \`Workspace\` as the server now has it) and \`askFollowUp\`
(\`AskFollowUp\`). \`addWorkspace()\` opens the "Add workspace" dialog from code.

A workspace opened right after its creation takes the keyboard focus (the dialog that had it is gone): the Upload button,
since the new workspace is empty, or the search box for someone who cannot upload. A workspace opened from the list does
not. A host that lays out its own \`<workspace-detail>\` gets the same with \`[focusOnReady]="true"\`.

## Pitfalls [#pitfalls]

<Accordions>
  <Accordion title="Uploads fail at once, or never start">
    \`uploadEndpoint\` defaults to an empty string, which is no endpoint. Give the tus endpoint of your backend — a
    relative path is resolved against the configured \`backendUrl\`.
  </Accordion>

  <Accordion title="Counts show a raw plural message instead of a number">
    The catalogs write plurals in ICU. Without \`provideTranslocoMessageformat()\` Transloco prints the message
    untouched. Add the provider next to \`provideTransloco()\`.
  </Accordion>

  <Accordion title="The view is blank, with no error">
    The shell has no height of its own. A parent with \`height: auto\` collapses it to nothing — give it one
    (\`h-[40rem]\`, or a flex parent with \`min-h-0 flex-1\`).
  </Accordion>
</Accordions>

## What's next [#whats-next]

<Cards>
  <Card title="List and detail" href="/atomic-angular/workspaces/list-and-detail">
    Lay the parts out yourself instead.
  </Card>

  <Card title="Custom elements" href="/atomic-angular/workspaces/custom-elements">
    The shell as \`<lexiq-workspaces>\`.
  </Card>
</Cards>
`,a={contents:[{heading:void 0,content:'`<workspaces-shell>` is the piece that decides where things go: choosing a workspace opens it, "Add workspace"\nopens the dialog and then the new workspace, leaving a workspace goes back to the list.'},{heading:`minimal-example`,content:"The shell fills its parent (`h-full`), so give it a height — and let it scroll itself: the list and the document\narea scroll inside it, the title and the toolbar stay in place."},{heading:`how-it-works`,content:"`workspaceId` is what is shown. `null` is the list; an id is that workspace, with its documents. It is a two-way\nmodel, so a host can open a workspace and is told which one is open."},{heading:`options`,content:`<TypeTable
  type="{
  workspaceId: { type: &#x22;string | null&#x22;, default: &#x22;null&#x22;, description: &#x22;The workspace shown; null is the list. A two-way model (workspaceIdChange).&#x22; },
  uploadEndpoint: { type: &#x22;string&#x22;, default: '&#x22;&#x22;', description: &#x22;The tus endpoint uploads go to. A relative path resolves against the configured backend.&#x22; },
  queryName: { type: &#x22;string&#x22;, default: '&#x22;_mint_query&#x22;', description: &#x22;The query the preview web service renders a document for.&#x22; },
  theme: { type: '&#x22;light&#x22; | &#x22;dark&#x22; | null', default: &#x22;null&#x22;, description: &#x22;dark turns the dark tokens on for the shell; otherwise it follows the page.&#x22; },
}"
/>`},{heading:`options`,content:'Outputs: `workspaceCreated` and `workspaceUpdated` (the `Workspace` as the server now has it) and `askFollowUp`\n(`AskFollowUp`). `addWorkspace()` opens the "Add workspace" dialog from code.'},{heading:`options`,content:'A workspace opened right after its creation takes the keyboard focus (the dialog that had it is gone): the Upload button,\nsince the new workspace is empty, or the search box for someone who cannot upload. A workspace opened from the list does\nnot. A host that lays out its own `<workspace-detail>` gets the same with `[focusOnReady]="true"`.'},{heading:`pitfalls`,content:"`uploadEndpoint` defaults to an empty string, which is no endpoint. Give the tus endpoint of your backend — a\nrelative path is resolved against the configured `backendUrl`."},{heading:`pitfalls`,content:"The catalogs write plurals in ICU. Without `provideTranslocoMessageformat()` Transloco prints the message\nuntouched. Add the provider next to `provideTransloco()`."},{heading:`pitfalls`,content:"The shell has no height of its own. A parent with `height: auto` collapses it to nothing — give it one\n(`h-[40rem]`, or a flex parent with `min-h-0 flex-1`)."},{heading:`whats-next`,content:`Lay the parts out yourself instead.`},{heading:`whats-next`,content:"The shell as `<lexiq-workspaces>`."}],headings:[{id:`minimal-example`,content:`Minimal example`},{id:`how-it-works`,content:`How it works`},{id:`recipes`,content:`Recipes`},{id:`open-on-a-workspace-and-follow-the-route`,content:`Open on a workspace, and follow the route`},{id:`hand-a-previewed-document-to-a-chat`,content:`Hand a previewed document to a chat`},{id:`options`,content:`Options`},{id:`pitfalls`,content:`Pitfalls`},{id:`whats-next`,content:`What's next`}]},o=[{depth:2,url:`#minimal-example`,title:(0,n.jsx)(n.Fragment,{children:`Minimal example`})},{depth:2,url:`#how-it-works`,title:(0,n.jsx)(n.Fragment,{children:`How it works`})},{depth:2,url:`#recipes`,title:(0,n.jsx)(n.Fragment,{children:`Recipes`})},{depth:3,url:`#open-on-a-workspace-and-follow-the-route`,title:(0,n.jsx)(n.Fragment,{children:`Open on a workspace, and follow the route`})},{depth:3,url:`#hand-a-previewed-document-to-a-chat`,title:(0,n.jsx)(n.Fragment,{children:`Hand a previewed document to a chat`})},{depth:2,url:`#options`,title:(0,n.jsx)(n.Fragment,{children:`Options`})},{depth:2,url:`#pitfalls`,title:(0,n.jsx)(n.Fragment,{children:`Pitfalls`})},{depth:2,url:`#whats-next`,title:(0,n.jsx)(n.Fragment,{children:`What's next`})}];function s(e){let t={code:`code`,h2:`h2`,h3:`h3`,p:`p`,pre:`pre`,span:`span`,...e.components},{Accordion:r,Accordions:i,Card:a,Cards:o,CodeSample:s,Lang:c,Mermaid:u,TypeTable:d}=t;return r||l(`Accordion`,!0),i||l(`Accordions`,!0),a||l(`Card`,!0),o||l(`Cards`,!0),s||l(`CodeSample`,!0),c||l(`Lang`,!0),u||l(`Mermaid`,!0),d||l(`TypeTable`,!0),(0,n.jsxs)(n.Fragment,{children:[(0,n.jsxs)(t.p,{children:[(0,n.jsx)(t.code,{children:`<workspaces-shell>`}),` is the piece that decides where things go: choosing a workspace opens it, "Add workspace"
opens the dialog and then the new workspace, leaving a workspace goes back to the list.`]}),`
`,(0,n.jsx)(t.h2,{id:`minimal-example`,children:`Minimal example`}),`
`,(0,n.jsx)(s,{id:`workspaces-shell-basic`,title:`The workspaces view in a page`,children:(0,n.jsx)(c,{value:`angular`,children:(0,n.jsx)(n.Fragment,{children:(0,n.jsx)(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-light":`#24292e`,"--shiki-dark":`#e1e4e8`,"--shiki-light-bg":`#fff`,"--shiki-dark-bg":`#24292e`},tabIndex:`0`,title:`workspaces.page.ts`,icon:`<svg viewBox="0 0 24 24"><path d="M1.125 0C.502 0 0 .502 0 1.125v21.75C0 23.498.502 24 1.125 24h21.75c.623 0 1.125-.502 1.125-1.125V1.125C24 .502 23.498 0 22.875 0zm17.363 9.75c.612 0 1.154.037 1.627.111a6.38 6.38 0 0 1 1.306.34v2.458a3.95 3.95 0 0 0-.643-.361 5.093 5.093 0 0 0-.717-.26 5.453 5.453 0 0 0-1.426-.2c-.3 0-.573.028-.819.086a2.1 2.1 0 0 0-.623.242c-.17.104-.3.229-.393.374a.888.888 0 0 0-.14.49c0 .196.053.373.156.529.104.156.252.304.443.444s.423.276.696.41c.273.135.582.274.926.416.47.197.892.407 1.266.628.374.222.695.473.963.753.268.279.472.598.614.957.142.359.214.776.214 1.253 0 .657-.125 1.21-.373 1.656a3.033 3.033 0 0 1-1.012 1.085 4.38 4.38 0 0 1-1.487.596c-.566.12-1.163.18-1.79.18a9.916 9.916 0 0 1-1.84-.164 5.544 5.544 0 0 1-1.512-.493v-2.63a5.033 5.033 0 0 0 3.237 1.2c.333 0 .624-.03.872-.09.249-.06.456-.144.623-.25.166-.108.29-.234.373-.38a1.023 1.023 0 0 0-.074-1.089 2.12 2.12 0 0 0-.537-.5 5.597 5.597 0 0 0-.807-.444 27.72 27.72 0 0 0-1.007-.436c-.918-.383-1.602-.852-2.053-1.405-.45-.553-.676-1.222-.676-2.005 0-.614.123-1.141.369-1.582.246-.441.58-.804 1.004-1.089a4.494 4.494 0 0 1 1.47-.629 7.536 7.536 0 0 1 1.77-.201zm-15.113.188h9.563v2.166H9.506v9.646H6.789v-9.646H3.375z" fill="currentColor" /></svg>`,children:(0,n.jsxs)(t.code,{children:[(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`import`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` { Component } `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`from`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:` "@angular/core"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`;`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`import`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` { WorkspacesShell } `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`from`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:` "@sinequa/atomic-angular/document-workspaces"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`;`})]}),`
`,(0,n.jsx)(t.span,{className:`line`}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`@`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:`Component`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`({`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`  selector: `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`"workspaces-page"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`,`})]}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`  imports: [WorkspacesShell],`})}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`  template: `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:'`<workspaces-shell class="h-[40rem]" uploadEndpoint="/tus" />`'}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`,`})]}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`})`})}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`export`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:` class`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:` WorkspacesPage`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` {}`})]})]})})})})}),`
`,(0,n.jsxs)(t.p,{children:[`The shell fills its parent (`,(0,n.jsx)(t.code,{children:`h-full`}),`), so give it a height — and let it scroll itself: the list and the document
area scroll inside it, the title and the toolbar stay in place.`]}),`
`,(0,n.jsx)(t.h2,{id:`how-it-works`,children:`How it works`}),`
`,(0,n.jsxs)(t.p,{children:[(0,n.jsx)(t.code,{children:`workspaceId`}),` is what is shown. `,(0,n.jsx)(t.code,{children:`null`}),` is the list; an id is that workspace, with its documents. It is a two-way
model, so a host can open a workspace and is told which one is open.`]}),`
`,(0,n.jsx)(u,{svg:`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 476.588 285.20000000000005" width="476.588" height="285.20000000000005" style="--bg:var(--color-fd-card);--fg:var(--color-fd-foreground);--line:var(--color-fd-muted-foreground);--accent:var(--color-fd-primary);--muted:var(--color-fd-muted-foreground);--surface:var(--color-fd-secondary);--border:color-mix(in oklab, var(--color-fd-muted-foreground) 70%, var(--color-fd-border))">
<style>
  
  text { font-family: inherit; }
  svg {
    /* Derived from --bg and --fg (overridable via --line, --accent, etc.) */
    --_text:          var(--fg);
    --_text-sec:      var(--muted, color-mix(in srgb, var(--fg) 60%, var(--bg)));
    --_text-muted:    var(--muted, color-mix(in srgb, var(--fg) 40%, var(--bg)));
    --_text-faint:    color-mix(in srgb, var(--fg) 25%, var(--bg));
    --_line:          var(--line, color-mix(in srgb, var(--fg) 50%, var(--bg)));
    --_arrow:         var(--accent, color-mix(in srgb, var(--fg) 85%, var(--bg)));
    --_node-fill:     var(--surface, color-mix(in srgb, var(--fg) 3%, var(--bg)));
    --_node-stroke:   var(--border, color-mix(in srgb, var(--fg) 20%, var(--bg)));
    --_group-fill:    var(--bg);
    --_group-hdr:     color-mix(in srgb, var(--fg) 5%, var(--bg));
    --_inner-stroke:  color-mix(in srgb, var(--fg) 12%, var(--bg));
    --_key-badge:     color-mix(in srgb, var(--fg) 10%, var(--bg));
  }
</style>
<defs>
  <marker id="arrowhead" markerWidth="8" markerHeight="5" refX="7" refY="2.5" orient="auto">
    <polygon points="0 0, 8 2.5, 0 5" fill="var(--_arrow)" stroke="var(--_arrow)" stroke-width="0.75" stroke-linejoin="round" />
  </marker>
  <marker id="arrowhead-start" markerWidth="8" markerHeight="5" refX="1" refY="2.5" orient="auto-start-reverse">
    <polygon points="8 0, 0 2.5, 8 5" fill="var(--_arrow)" stroke="var(--_arrow)" stroke-width="0.75" stroke-linejoin="round" />
  </marker>
</defs>
<polyline class="edge" data-from="_start" data-to="List" data-style="solid" data-arrow-start="false" data-arrow-end="true" points="210.35200000000003,36 210.352,84" fill="none" stroke="var(--_line)" stroke-width="1" marker-end="url(#arrowhead)" />
<polyline class="edge" data-from="List" data-to="Detail" data-style="solid" data-arrow-start="false" data-arrow-end="true" data-label="a workspace is chosen" points="194.307,120.9 194.307,156.9 67.5,156.9 67.5,225.20000000000002 191.7135,225.20000000000002 191.7135,237.20000000000002" fill="none" stroke="var(--_line)" stroke-width="1" marker-end="url(#arrowhead)" />
<polyline class="edge" data-from="List" data-to="Detail" data-style="solid" data-arrow-start="false" data-arrow-end="true" data-label="Add workspace, once saved" points="210.352,120.9 210.35200000000003,237.20000000000002" fill="none" stroke="var(--_line)" stroke-width="1" marker-end="url(#arrowhead)" />
<polyline class="edge" data-from="Detail" data-to="List" data-style="solid" data-arrow-start="false" data-arrow-end="true" data-label="back, or the workspace is deleted" points="228.99050000000003,237.20000000000002 228.99050000000003,225.20000000000002 376.65200000000004,225.20000000000002 376.65200000000004,156.9 226.397,156.9 226.397,120.9" fill="none" stroke="var(--_line)" stroke-width="1" marker-end="url(#arrowhead)" />
<g class="edge-label" data-from="List" data-to="Detail" data-label="a workspace is chosen">
  <rect x="4" y="187.9" width="126.35200000000003" height="30.3" rx="2" ry="2" fill="var(--bg)" stroke="var(--_inner-stroke)" stroke-width="1" />
  <text x="67.17600000000002" y="203.05" text-anchor="middle" font-size="11" font-weight="400" fill="var(--_text-sec)" dy="3.8499999999999996">a workspace is chosen</text>
</g>
<g class="edge-label" data-from="List" data-to="Detail" data-label="Add workspace, once saved">
  <rect x="134.35200000000003" y="163.9" width="151.30000000000004" height="30.3" rx="2" ry="2" fill="var(--bg)" stroke="var(--_inner-stroke)" stroke-width="1" />
  <text x="210.00200000000007" y="179.05" text-anchor="middle" font-size="11" font-weight="400" fill="var(--_text-sec)" dy="3.8499999999999996">Add workspace, once saved</text>
</g>
<g class="edge-label" data-from="Detail" data-to="List" data-label="back, or the workspace is deleted">
  <rect x="289.65200000000004" y="187.9" width="173.87199999999999" height="30.3" rx="2" ry="2" fill="var(--bg)" stroke="var(--_inner-stroke)" stroke-width="1" />
  <text x="376.588" y="203.05" text-anchor="middle" font-size="11" font-weight="400" fill="var(--_text-sec)" dy="3.8499999999999996">back, or the workspace is deleted</text>
</g>
<g class="node" data-id="_start" data-label="" data-shape="state-start">
  <circle cx="210.35200000000003" cy="22" r="12" fill="var(--_text)" stroke="none" />
</g>
<g class="node" data-id="List" data-label="List" data-shape="rounded">
  <rect x="178.262" y="84" width="64.17999999999999" height="36.900000000000006" rx="6" ry="6" fill="var(--_node-fill)" stroke="var(--_node-stroke)" stroke-width="0.75" />
  <text x="210.352" y="102.45" text-anchor="middle" font-size="13" font-weight="500" fill="var(--_text)" dy="4.55">List</text>
</g>
<g class="node" data-id="Detail" data-label="Detail" data-shape="rounded">
  <rect x="173.07500000000002" y="237.20000000000002" width="74.554" height="36.900000000000006" rx="6" ry="6" fill="var(--_node-fill)" stroke="var(--_node-stroke)" stroke-width="0.75" />
  <text x="210.35200000000003" y="255.65000000000003" text-anchor="middle" font-size="13" font-weight="500" fill="var(--_text)" dy="4.55">Detail</text>
</g>
</svg>`,chart:`stateDiagram-v2
  [*] --> List
  List --> Detail: a workspace is chosen
  List --> Detail: Add workspace, once saved
  Detail --> List: back, or the workspace is deleted`}),`
`,(0,n.jsx)(t.h2,{id:`recipes`,children:`Recipes`}),`
`,(0,n.jsx)(t.h3,{id:`open-on-a-workspace-and-follow-the-route`,children:`Open on a workspace, and follow the route`}),`
`,(0,n.jsx)(s,{id:`workspaces-shell-route`,title:`A workspace id in the URL`,children:(0,n.jsx)(c,{value:`angular`,children:(0,n.jsx)(n.Fragment,{children:(0,n.jsx)(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-light":`#24292e`,"--shiki-dark":`#e1e4e8`,"--shiki-light-bg":`#fff`,"--shiki-dark-bg":`#24292e`},tabIndex:`0`,title:`workspaces.page.ts`,icon:`<svg viewBox="0 0 24 24"><path d="M1.125 0C.502 0 0 .502 0 1.125v21.75C0 23.498.502 24 1.125 24h21.75c.623 0 1.125-.502 1.125-1.125V1.125C24 .502 23.498 0 22.875 0zm17.363 9.75c.612 0 1.154.037 1.627.111a6.38 6.38 0 0 1 1.306.34v2.458a3.95 3.95 0 0 0-.643-.361 5.093 5.093 0 0 0-.717-.26 5.453 5.453 0 0 0-1.426-.2c-.3 0-.573.028-.819.086a2.1 2.1 0 0 0-.623.242c-.17.104-.3.229-.393.374a.888.888 0 0 0-.14.49c0 .196.053.373.156.529.104.156.252.304.443.444s.423.276.696.41c.273.135.582.274.926.416.47.197.892.407 1.266.628.374.222.695.473.963.753.268.279.472.598.614.957.142.359.214.776.214 1.253 0 .657-.125 1.21-.373 1.656a3.033 3.033 0 0 1-1.012 1.085 4.38 4.38 0 0 1-1.487.596c-.566.12-1.163.18-1.79.18a9.916 9.916 0 0 1-1.84-.164 5.544 5.544 0 0 1-1.512-.493v-2.63a5.033 5.033 0 0 0 3.237 1.2c.333 0 .624-.03.872-.09.249-.06.456-.144.623-.25.166-.108.29-.234.373-.38a1.023 1.023 0 0 0-.074-1.089 2.12 2.12 0 0 0-.537-.5 5.597 5.597 0 0 0-.807-.444 27.72 27.72 0 0 0-1.007-.436c-.918-.383-1.602-.852-2.053-1.405-.45-.553-.676-1.222-.676-2.005 0-.614.123-1.141.369-1.582.246-.441.58-.804 1.004-1.089a4.494 4.494 0 0 1 1.47-.629 7.536 7.536 0 0 1 1.77-.201zm-15.113.188h9.563v2.166H9.506v9.646H6.789v-9.646H3.375z" fill="currentColor" /></svg>`,children:(0,n.jsxs)(t.code,{children:[(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`import`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` { Component, inject, input } `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`from`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:` "@angular/core"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`;`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`import`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` { Router } `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`from`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:` "@angular/router"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`;`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`import`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` { WorkspacesShell } `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`from`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:` "@sinequa/atomic-angular/document-workspaces"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`;`})]}),`
`,(0,n.jsx)(t.span,{className:`line`}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`@`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:`Component`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`({`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`  selector: `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`"workspaces-page"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`,`})]}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`  imports: [WorkspacesShell],`})}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`  template: `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:'`<workspaces-shell class="h-[40rem]" uploadEndpoint="/tus" [workspaceId]="id() ?? null" (workspaceIdChange)="open($event)" />`'}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`,`})]}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`})`})}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`export`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:` class`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:` WorkspacesPage`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` {`})]}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#6A737D`,"--shiki-dark":`#6A737D`},children:"  /** From the route, e.g. `withComponentInputBinding()` and a `:id` segment. */"})}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`  readonly`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#E36209`,"--shiki-dark":`#FFAB70`},children:` id`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:` =`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:` input`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`<`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#005CC5`,"--shiki-dark":`#79B8FF`},children:`string`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`>();`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`  private`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:` readonly`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#E36209`,"--shiki-dark":`#FFAB70`},children:` router`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:` =`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:` inject`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`(Router);`})]}),`
`,(0,n.jsx)(t.span,{className:`line`}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:`  open`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`(`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#E36209`,"--shiki-dark":`#FFAB70`},children:`id`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`:`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#005CC5`,"--shiki-dark":`#79B8FF`},children:` string`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:` |`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#005CC5`,"--shiki-dark":`#79B8FF`},children:` null`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`) {`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`    void`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#005CC5`,"--shiki-dark":`#79B8FF`},children:` this`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`.router.`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:`navigate`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`(id `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`?`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` [`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`"/workspaces"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`, id] `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`:`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` [`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`"/workspaces"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`]);`})]}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`  }`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`}`})})]})})})})}),`
`,(0,n.jsx)(t.h3,{id:`hand-a-previewed-document-to-a-chat`,children:`Hand a previewed document to a chat`}),`
`,(0,n.jsx)(s,{id:`workspaces-shell-follow-up`,title:`Ask follow-up`,children:(0,n.jsx)(c,{value:`angular`,children:(0,n.jsx)(n.Fragment,{children:(0,n.jsx)(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-light":`#24292e`,"--shiki-dark":`#e1e4e8`,"--shiki-light-bg":`#fff`,"--shiki-dark-bg":`#24292e`},tabIndex:`0`,title:`workspaces.page.ts`,icon:`<svg viewBox="0 0 24 24"><path d="M1.125 0C.502 0 0 .502 0 1.125v21.75C0 23.498.502 24 1.125 24h21.75c.623 0 1.125-.502 1.125-1.125V1.125C24 .502 23.498 0 22.875 0zm17.363 9.75c.612 0 1.154.037 1.627.111a6.38 6.38 0 0 1 1.306.34v2.458a3.95 3.95 0 0 0-.643-.361 5.093 5.093 0 0 0-.717-.26 5.453 5.453 0 0 0-1.426-.2c-.3 0-.573.028-.819.086a2.1 2.1 0 0 0-.623.242c-.17.104-.3.229-.393.374a.888.888 0 0 0-.14.49c0 .196.053.373.156.529.104.156.252.304.443.444s.423.276.696.41c.273.135.582.274.926.416.47.197.892.407 1.266.628.374.222.695.473.963.753.268.279.472.598.614.957.142.359.214.776.214 1.253 0 .657-.125 1.21-.373 1.656a3.033 3.033 0 0 1-1.012 1.085 4.38 4.38 0 0 1-1.487.596c-.566.12-1.163.18-1.79.18a9.916 9.916 0 0 1-1.84-.164 5.544 5.544 0 0 1-1.512-.493v-2.63a5.033 5.033 0 0 0 3.237 1.2c.333 0 .624-.03.872-.09.249-.06.456-.144.623-.25.166-.108.29-.234.373-.38a1.023 1.023 0 0 0-.074-1.089 2.12 2.12 0 0 0-.537-.5 5.597 5.597 0 0 0-.807-.444 27.72 27.72 0 0 0-1.007-.436c-.918-.383-1.602-.852-2.053-1.405-.45-.553-.676-1.222-.676-2.005 0-.614.123-1.141.369-1.582.246-.441.58-.804 1.004-1.089a4.494 4.494 0 0 1 1.47-.629 7.536 7.536 0 0 1 1.77-.201zm-15.113.188h9.563v2.166H9.506v9.646H6.789v-9.646H3.375z" fill="currentColor" /></svg>`,children:(0,n.jsxs)(t.code,{children:[(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`import`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` { Component } `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`from`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:` "@angular/core"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`;`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`import`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` { AskFollowUp, WorkspacesShell } `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`from`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:` "@sinequa/atomic-angular/document-workspaces"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`;`})]}),`
`,(0,n.jsx)(t.span,{className:`line`}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`@`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:`Component`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`({`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`  selector: `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`"workspaces-page"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`,`})]}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`  imports: [WorkspacesShell],`})}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`  template: `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:'`<workspaces-shell class="h-[40rem]" uploadEndpoint="/tus" (askFollowUp)="ask($event)" />`'}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`,`})]}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`})`})}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`export`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:` class`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:` WorkspacesPage`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` {`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:`  ask`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`(`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#E36209`,"--shiki-dark":`#FFAB70`},children:`followUp`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`:`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:` AskFollowUp`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`) {`})]}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#6A737D`,"--shiki-dark":`#6A737D`},children:`    // The title and type of the document, a placeholder and three suggestions, already translated.`})}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`    console.`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:`log`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`(followUp.title, followUp.suggestions);`})]}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`  }`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`}`})})]})})})})}),`
`,(0,n.jsx)(t.h2,{id:`options`,children:`Options`}),`
`,(0,n.jsx)(d,{type:{workspaceId:{type:`string | null`,default:`null`,description:`The workspace shown; null is the list. A two-way model (workspaceIdChange).`},uploadEndpoint:{type:`string`,default:`""`,description:`The tus endpoint uploads go to. A relative path resolves against the configured backend.`},queryName:{type:`string`,default:`"_mint_query"`,description:`The query the preview web service renders a document for.`},theme:{type:`"light" | "dark" | null`,default:`null`,description:`dark turns the dark tokens on for the shell; otherwise it follows the page.`}}}),`
`,(0,n.jsxs)(t.p,{children:[`Outputs: `,(0,n.jsx)(t.code,{children:`workspaceCreated`}),` and `,(0,n.jsx)(t.code,{children:`workspaceUpdated`}),` (the `,(0,n.jsx)(t.code,{children:`Workspace`}),` as the server now has it) and `,(0,n.jsx)(t.code,{children:`askFollowUp`}),`
(`,(0,n.jsx)(t.code,{children:`AskFollowUp`}),`). `,(0,n.jsx)(t.code,{children:`addWorkspace()`}),` opens the "Add workspace" dialog from code.`]}),`
`,(0,n.jsxs)(t.p,{children:[`A workspace opened right after its creation takes the keyboard focus (the dialog that had it is gone): the Upload button,
since the new workspace is empty, or the search box for someone who cannot upload. A workspace opened from the list does
not. A host that lays out its own `,(0,n.jsx)(t.code,{children:`<workspace-detail>`}),` gets the same with `,(0,n.jsx)(t.code,{children:`[focusOnReady]="true"`}),`.`]}),`
`,(0,n.jsx)(t.h2,{id:`pitfalls`,children:`Pitfalls`}),`
`,(0,n.jsxs)(i,{children:[(0,n.jsx)(r,{title:`Uploads fail at once, or never start`,children:(0,n.jsxs)(t.p,{children:[(0,n.jsx)(t.code,{children:`uploadEndpoint`}),` defaults to an empty string, which is no endpoint. Give the tus endpoint of your backend — a
relative path is resolved against the configured `,(0,n.jsx)(t.code,{children:`backendUrl`}),`.`]})}),(0,n.jsx)(r,{title:`Counts show a raw plural message instead of a number`,children:(0,n.jsxs)(t.p,{children:[`The catalogs write plurals in ICU. Without `,(0,n.jsx)(t.code,{children:`provideTranslocoMessageformat()`}),` Transloco prints the message
untouched. Add the provider next to `,(0,n.jsx)(t.code,{children:`provideTransloco()`}),`.`]})}),(0,n.jsx)(r,{title:`The view is blank, with no error`,children:(0,n.jsxs)(t.p,{children:[`The shell has no height of its own. A parent with `,(0,n.jsx)(t.code,{children:`height: auto`}),` collapses it to nothing — give it one
(`,(0,n.jsx)(t.code,{children:`h-[40rem]`}),`, or a flex parent with `,(0,n.jsx)(t.code,{children:`min-h-0 flex-1`}),`).`]})})]}),`
`,(0,n.jsx)(t.h2,{id:`whats-next`,children:`What's next`}),`
`,(0,n.jsxs)(o,{children:[(0,n.jsx)(a,{title:`List and detail`,href:`/atomic-angular/workspaces/list-and-detail`,children:(0,n.jsx)(t.p,{children:`Lay the parts out yourself instead.`})}),(0,n.jsx)(a,{title:`Custom elements`,href:`/atomic-angular/workspaces/custom-elements`,children:(0,n.jsxs)(t.p,{children:[`The shell as `,(0,n.jsx)(t.code,{children:`<lexiq-workspaces>`}),`.`]})})]})]})}function c(e={}){let{wrapper:t}=e.components||{};return t?(0,n.jsx)(t,{...e,children:(0,n.jsx)(s,{...e})}):s(e)}function l(e,t){throw Error(`Expected `+(t?`component`:`object`)+" `"+e+"` to be defined: you likely forgot to import, pass, or provide it.")}export{i as _markdown,c as default,r as frontmatter,a as structuredData,o as toc};