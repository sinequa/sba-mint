import{r as e}from"./rolldown-runtime-XKyaHtl9.js";import{t}from"./jsx-runtime-LKYXHABd.js";var n=e(t()),r={title:`Preview a document`,description:`Show the converted copy of a workspace document in a frame, with a zoom, a find-in-text box and an "Ask follow-up" action.`,icon:`FileSearch`},i=`

\`<document-preview-panel>\` previews one document. \`<workspace-detail>\` opens it beside the list when a document is
chosen; use the panel on its own to preview a \`WorkspaceDocument\` anywhere else.

## Minimal example [#minimal-example]

<CodeSample id="preview-a-document-basic" title="A panel for one document">
  <Lang value="angular">
    \`\`\`ts title="preview.component.ts"
    import { Component } from "@angular/core";
    import { AskFollowUp, DocumentPreviewPanel, type WorkspaceDocument } from "@sinequa/atomic-angular/document-workspaces";

    @Component({
      selector: "preview-example",
      imports: [DocumentPreviewPanel],
      template: \`
        <document-preview-panel class="h-[40rem] w-[28rem]" [document]="document" (closed)="close()" (askFollowUp)="ask($event)" />
      \`,
    })
    export class PreviewExample {
      document!: WorkspaceDocument;

      close() {}

      ask(followUp: AskFollowUp) {
        console.log(followUp.title);
      }
    }
    \`\`\`
  </Lang>
</CodeSample>

## How it works [#how-it-works]

The panel asks the preview web service for the document by id, as a search application does, and shows the converted
copy the service points at in a frame. Until the backend hands out the index id for an uploaded document (the listing
carries the upload-side id) the service answers an error — the panel then says the document cannot be previewed,
rather than showing a stand-in.

Finding text has to read the frame, so it only works when the converted copy is served from the **same origin** as
the page. Otherwise the box is disabled, and says why in its tooltip.

## Options [#options]

<TypeTable
  type="{
  document: { type: &#x22;WorkspaceDocument&#x22;, description: &#x22;Required. The document to preview.&#x22; },
  queryName: { type: &#x22;string&#x22;, default: '&#x22;_mint_query&#x22;', description: &#x22;The query the preview web service renders the document for. If the call with this name fails (an agent has no app), the panel retries once with \`_mint_query\`.&#x22; },
}"
/>

Outputs: \`closed\`, and \`askFollowUp\` (\`AskFollowUp\`: the document's \`title\` and \`type\`, a \`placeholder\` and
three \`suggestions\`, already translated).

## Pitfalls [#pitfalls]

<Accordions>
  <Accordion title="The panel says the document cannot be previewed">
    The preview service did not know the id — "This document cannot be previewed." For an uploaded document the
    listing only carries the upload-side id, so the service has nothing to convert until the backend exposes the index id.
  </Accordion>

  <Accordion title="The find box is greyed out">
    The frame is from another origin, so the page may not read its text ("This document cannot be searched from here."). Serve
    the converted copy under the page's own origin, for instance behind a reverse proxy, to enable the search.
  </Accordion>
</Accordions>

## What's next [#whats-next]

<Cards>
  <Card title="List and detail" href="/atomic-angular/workspaces/list-and-detail">
    The detail view that opens the panel beside the documents.
  </Card>
</Cards>
`,a={contents:[{heading:void 0,content:"`<document-preview-panel>` previews one document. `<workspace-detail>` opens it beside the list when a document is\nchosen; use the panel on its own to preview a `WorkspaceDocument` anywhere else."},{heading:`how-it-works`,content:`The panel asks the preview web service for the document by id, as a search application does, and shows the converted
copy the service points at in a frame. Until the backend hands out the index id for an uploaded document (the listing
carries the upload-side id) the service answers an error — the panel then says the document cannot be previewed,
rather than showing a stand-in.`},{heading:`how-it-works`,content:`Finding text has to read the frame, so it only works when the converted copy is served from the **same origin** as
the page. Otherwise the box is disabled, and says why in its tooltip.`},{heading:`options`,content:`<TypeTable
  type="{
  document: { type: &#x22;WorkspaceDocument&#x22;, description: &#x22;Required. The document to preview.&#x22; },
  queryName: { type: &#x22;string&#x22;, default: '&#x22;_mint_query&#x22;', description: &#x22;The query the preview web service renders the document for. If the call with this name fails (an agent has no app), the panel retries once with \`_mint_query\`.&#x22; },
}"
/>`},{heading:`options`,content:"Outputs: `closed`, and `askFollowUp` (`AskFollowUp`: the document's `title` and `type`, a `placeholder` and\nthree `suggestions`, already translated)."},{heading:`pitfalls`,content:`The preview service did not know the id — "This document cannot be previewed." For an uploaded document the
listing only carries the upload-side id, so the service has nothing to convert until the backend exposes the index id.`},{heading:`pitfalls`,content:`The frame is from another origin, so the page may not read its text ("This document cannot be searched from here."). Serve
the converted copy under the page's own origin, for instance behind a reverse proxy, to enable the search.`},{heading:`whats-next`,content:`The detail view that opens the panel beside the documents.`}],headings:[{id:`minimal-example`,content:`Minimal example`},{id:`how-it-works`,content:`How it works`},{id:`options`,content:`Options`},{id:`pitfalls`,content:`Pitfalls`},{id:`whats-next`,content:`What's next`}]},o=[{depth:2,url:`#minimal-example`,title:(0,n.jsx)(n.Fragment,{children:`Minimal example`})},{depth:2,url:`#how-it-works`,title:(0,n.jsx)(n.Fragment,{children:`How it works`})},{depth:2,url:`#options`,title:(0,n.jsx)(n.Fragment,{children:`Options`})},{depth:2,url:`#pitfalls`,title:(0,n.jsx)(n.Fragment,{children:`Pitfalls`})},{depth:2,url:`#whats-next`,title:(0,n.jsx)(n.Fragment,{children:`What's next`})}];function s(e){let t={code:`code`,h2:`h2`,p:`p`,pre:`pre`,span:`span`,strong:`strong`,...e.components},{Accordion:r,Accordions:i,Card:a,Cards:o,CodeSample:s,Lang:c,TypeTable:u}=t;return r||l(`Accordion`,!0),i||l(`Accordions`,!0),a||l(`Card`,!0),o||l(`Cards`,!0),s||l(`CodeSample`,!0),c||l(`Lang`,!0),u||l(`TypeTable`,!0),(0,n.jsxs)(n.Fragment,{children:[(0,n.jsxs)(t.p,{children:[(0,n.jsx)(t.code,{children:`<document-preview-panel>`}),` previews one document. `,(0,n.jsx)(t.code,{children:`<workspace-detail>`}),` opens it beside the list when a document is
chosen; use the panel on its own to preview a `,(0,n.jsx)(t.code,{children:`WorkspaceDocument`}),` anywhere else.`]}),`
`,(0,n.jsx)(t.h2,{id:`minimal-example`,children:`Minimal example`}),`
`,(0,n.jsx)(s,{id:`preview-a-document-basic`,title:`A panel for one document`,children:(0,n.jsx)(c,{value:`angular`,children:(0,n.jsx)(n.Fragment,{children:(0,n.jsx)(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-light":`#24292e`,"--shiki-dark":`#e1e4e8`,"--shiki-light-bg":`#fff`,"--shiki-dark-bg":`#24292e`},tabIndex:`0`,title:`preview.component.ts`,icon:`<svg viewBox="0 0 24 24"><path d="M1.125 0C.502 0 0 .502 0 1.125v21.75C0 23.498.502 24 1.125 24h21.75c.623 0 1.125-.502 1.125-1.125V1.125C24 .502 23.498 0 22.875 0zm17.363 9.75c.612 0 1.154.037 1.627.111a6.38 6.38 0 0 1 1.306.34v2.458a3.95 3.95 0 0 0-.643-.361 5.093 5.093 0 0 0-.717-.26 5.453 5.453 0 0 0-1.426-.2c-.3 0-.573.028-.819.086a2.1 2.1 0 0 0-.623.242c-.17.104-.3.229-.393.374a.888.888 0 0 0-.14.49c0 .196.053.373.156.529.104.156.252.304.443.444s.423.276.696.41c.273.135.582.274.926.416.47.197.892.407 1.266.628.374.222.695.473.963.753.268.279.472.598.614.957.142.359.214.776.214 1.253 0 .657-.125 1.21-.373 1.656a3.033 3.033 0 0 1-1.012 1.085 4.38 4.38 0 0 1-1.487.596c-.566.12-1.163.18-1.79.18a9.916 9.916 0 0 1-1.84-.164 5.544 5.544 0 0 1-1.512-.493v-2.63a5.033 5.033 0 0 0 3.237 1.2c.333 0 .624-.03.872-.09.249-.06.456-.144.623-.25.166-.108.29-.234.373-.38a1.023 1.023 0 0 0-.074-1.089 2.12 2.12 0 0 0-.537-.5 5.597 5.597 0 0 0-.807-.444 27.72 27.72 0 0 0-1.007-.436c-.918-.383-1.602-.852-2.053-1.405-.45-.553-.676-1.222-.676-2.005 0-.614.123-1.141.369-1.582.246-.441.58-.804 1.004-1.089a4.494 4.494 0 0 1 1.47-.629 7.536 7.536 0 0 1 1.77-.201zm-15.113.188h9.563v2.166H9.506v9.646H6.789v-9.646H3.375z" fill="currentColor" /></svg>`,children:(0,n.jsxs)(t.code,{children:[(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`import`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` { Component } `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`from`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:` "@angular/core"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`;`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`import`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` { AskFollowUp, DocumentPreviewPanel, `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`type`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` WorkspaceDocument } `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`from`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:` "@sinequa/atomic-angular/document-workspaces"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`;`})]}),`
`,(0,n.jsx)(t.span,{className:`line`}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`@`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:`Component`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`({`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`  selector: `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`"preview-example"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`,`})]}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`  imports: [DocumentPreviewPanel],`})}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`  template: `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:"`"})]}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`    <document-preview-panel class="h-[40rem] w-[28rem]" [document]="document" (closed)="close()" (askFollowUp)="ask($event)" />`})}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:"  `"}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`,`})]}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`})`})}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`export`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:` class`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:` PreviewExample`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` {`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#E36209`,"--shiki-dark":`#FFAB70`},children:`  document`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`!:`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:` WorkspaceDocument`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`;`})]}),`
`,(0,n.jsx)(t.span,{className:`line`}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:`  close`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`() {}`})]}),`
`,(0,n.jsx)(t.span,{className:`line`}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:`  ask`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`(`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#E36209`,"--shiki-dark":`#FFAB70`},children:`followUp`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`:`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:` AskFollowUp`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`) {`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`    console.`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:`log`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`(followUp.title);`})]}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`  }`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`}`})})]})})})})}),`
`,(0,n.jsx)(t.h2,{id:`how-it-works`,children:`How it works`}),`
`,(0,n.jsx)(t.p,{children:`The panel asks the preview web service for the document by id, as a search application does, and shows the converted
copy the service points at in a frame. Until the backend hands out the index id for an uploaded document (the listing
carries the upload-side id) the service answers an error — the panel then says the document cannot be previewed,
rather than showing a stand-in.`}),`
`,(0,n.jsxs)(t.p,{children:[`Finding text has to read the frame, so it only works when the converted copy is served from the `,(0,n.jsx)(t.strong,{children:`same origin`}),` as
the page. Otherwise the box is disabled, and says why in its tooltip.`]}),`
`,(0,n.jsx)(t.h2,{id:`options`,children:`Options`}),`
`,(0,n.jsx)(u,{type:{document:{type:`WorkspaceDocument`,description:`Required. The document to preview.`},queryName:{type:`string`,default:`"_mint_query"`,description:"The query the preview web service renders the document for. If the call with this name fails (an agent has no app), the panel retries once with `_mint_query`."}}}),`
`,(0,n.jsxs)(t.p,{children:[`Outputs: `,(0,n.jsx)(t.code,{children:`closed`}),`, and `,(0,n.jsx)(t.code,{children:`askFollowUp`}),` (`,(0,n.jsx)(t.code,{children:`AskFollowUp`}),`: the document's `,(0,n.jsx)(t.code,{children:`title`}),` and `,(0,n.jsx)(t.code,{children:`type`}),`, a `,(0,n.jsx)(t.code,{children:`placeholder`}),` and
three `,(0,n.jsx)(t.code,{children:`suggestions`}),`, already translated).`]}),`
`,(0,n.jsx)(t.h2,{id:`pitfalls`,children:`Pitfalls`}),`
`,(0,n.jsxs)(i,{children:[(0,n.jsx)(r,{title:`The panel says the document cannot be previewed`,children:(0,n.jsx)(t.p,{children:`The preview service did not know the id — "This document cannot be previewed." For an uploaded document the
listing only carries the upload-side id, so the service has nothing to convert until the backend exposes the index id.`})}),(0,n.jsx)(r,{title:`The find box is greyed out`,children:(0,n.jsx)(t.p,{children:`The frame is from another origin, so the page may not read its text ("This document cannot be searched from here."). Serve
the converted copy under the page's own origin, for instance behind a reverse proxy, to enable the search.`})})]}),`
`,(0,n.jsx)(t.h2,{id:`whats-next`,children:`What's next`}),`
`,(0,n.jsx)(o,{children:(0,n.jsx)(a,{title:`List and detail`,href:`/atomic-angular/workspaces/list-and-detail`,children:(0,n.jsx)(t.p,{children:`The detail view that opens the panel beside the documents.`})})})]})}function c(e={}){let{wrapper:t}=e.components||{};return t?(0,n.jsx)(t,{...e,children:(0,n.jsx)(s,{...e})}):s(e)}function l(e,t){throw Error(`Expected `+(t?`component`:`object`)+" `"+e+"` to be defined: you likely forgot to import, pass, or provide it.")}export{i as _markdown,c as default,r as frontmatter,a as structuredData,o as toc};