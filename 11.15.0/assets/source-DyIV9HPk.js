import{r as e}from"./rolldown-runtime-XKyaHtl9.js";import{t}from"./jsx-runtime-LKYXHABd.js";var n=e(t()),r={title:`Preview service`,description:`Fetch a document's preview data, drive its zoom and pagination, and toggle its highlights — the service every preview component delegates to.`,icon:`FileSearch`},i=`

\`PreviewService\` is what \`<preview-content>\` and \`<preview-actions>\` both delegate to: fetching the preview
data for a document, talking to the preview iframe through \`postMessage\`, and tracking zoom/page/highlight
state. Inject it directly only when building a preview surface that does not compose the existing components.

## Minimal example [#minimal-example]

<CodeSample id="preview-service-basic" title="Fetching and closing a preview manually">
  <Lang value="angular">
    \`\`\`ts title="manual-preview.component.ts"
    import { Component, inject } from "@angular/core";
    import { PreviewService } from "@sinequa/atomic-angular";

    @Component({
      selector: "manual-preview",
      template: \`<button (click)="open('doc-42')">Open preview</button>\`,
    })
    export class ManualPreviewComponent {
      private readonly previewService = inject(PreviewService);

      protected open(id: string) {
        this.previewService.preview(id, { name: "my-query", text: "" }).subscribe(data => {
          console.log("Preview loaded:", data.record?.title);
        });
      }
    }
    \`\`\`
  </Lang>
</CodeSample>

## Recipes [#recipes]

### Paginate a multi-page conversion [#paginate-a-multi-page-conversion]

\`gotoPage\`/\`nextPage\`/\`prevPage\`/\`firstPage\`/\`lastPage\` all message the iframe directly, and stay between the
first and the last page; \`currentPage\` and \`totalPages\` are signals a toolbar can read to render page numbers.
\`currentPage\` follows the page being read as the user scrolls through the document, and \`isFirstPage\` /
\`isLastPage\` tell the ends apart, to disable a button.

<CodeSample id="preview-service-pagination" title="A page-number readout with next/previous buttons">
  <Lang value="angular">
    \`\`\`ts title="page-controls.component.ts"
    import { Component, inject } from "@angular/core";
    import { PreviewService } from "@sinequa/atomic-angular";

    @Component({
      selector: "page-controls",
      template: \`
        <button (click)="previewService.prevPage()">Previous</button>
        <span>{{ previewService.currentPage() }} / {{ previewService.totalPages() }}</span>
        <button (click)="previewService.nextPage()">Next</button>
      \`,
    })
    export class PageControlsComponent {
      protected readonly previewService = inject(PreviewService);
    }
    \`\`\`
  </Lang>
</CodeSample>

## Options [#options]

<TypeTable
  type="{
  &#x22;preview(id, q, customHighlights?, audit?)&#x22;: {
    type: &#x22;(id: string, q: Partial<Query>, customHighlights?: CustomHighlights[], audit?: AuditEvents) => Observable<PreviewData>&#x22;,
    description: &#x22;Fetches preview data for a document.&#x22;,
  },
  &#x22;close(id, query)&#x22;: { type: &#x22;(id: string, query: Partial<Query>) => void&#x22;, description: &#x22;Closes a preview and updates the audit log.&#x22; },
  &#x22;openExternal(article)&#x22;: { type: &#x22;(article: Article) => void&#x22;, description: &#x22;Opens an article's preview in a new browser tab.&#x22; },
  &#x22;zoomFit() · zoomIn() · zoomOut()&#x22;: { type: &#x22;() => void&#x22;, description: &#x22;Message the iframe to fit/zoom the current page.&#x22; },
  &#x22;gotoPage(page) · nextPage() · prevPage() · firstPage() · lastPage()&#x22;: {
    type: &#x22;(page?: number) => void&#x22;,
    description: &#x22;Page navigation inside a multi-page conversion, driven through postMessage.&#x22;,
  },
  &#x22;toggle(extracts, entities)&#x22;: { type: &#x22;(extracts: boolean, entities: boolean) => void&#x22;, description: &#x22;Toggles extract and entity highlight categories in the preview.&#x22; },
  &#x22;toggleAIDescription(enabled)&#x22;: { type: &#x22;(enabled: boolean) => void&#x22;, description: &#x22;Enables or disables the AI-generated page description overlay.&#x22; },
  &#x22;totalPages · currentPage&#x22;: { type: &#x22;Signal<number>&#x22;, description: &#x22;Current pagination state, read-only from outside the service. currentPage is one-based and follows the reader's scroll.&#x22; },
  &#x22;isFirstPage · isLastPage&#x22;: { type: &#x22;Signal<boolean>&#x22;, description: &#x22;Whether the current page is the first, or the last of a document whose length is known.&#x22; },
  &#x22;zoomFactor&#x22;: { type: &#x22;Signal<number | undefined>&#x22;, description: &#x22;The scale the iframe announced with its zoom-changed message; undefined until it did.&#x22; },
  &#x22;canZoomIn · canZoomOut&#x22;: { type: &#x22;Signal<boolean>&#x22;, description: &#x22;Whether a zoom step can still change something. true while the iframe has not announced its bounds.&#x22; },
}"
/>

Lower-level, for a custom preview surface: \`setIframe(iframe)\` registers the iframe window the service talks
to; \`setPreviewData(data)\` updates the active highlight category from freshly-loaded data; \`sendMessage(msg)\`
posts an arbitrary message; \`retrieveHtmlContent(id, highlightCategory, previewData)\` asks the iframe for a
highlight category's HTML. \`setMarkdownHost(element)\` registers the \`<div>\` of a rendered Markdown conversion
instead: while it is set, \`sendMessage\` acts on that \`<div>\`'s highlight spans (\`select\`, \`unselect\`, \`highlight\`,
\`check-highlights\`, \`get-html\`) rather than posting to an iframe. Pass \`null\` when the \`<div>\` goes away.

## Pitfalls [#pitfalls]

<Accordions>
  <Accordion title="Calling zoomFit()/nextPage()/toggle() before the iframe has loaded does nothing">
    Every one of these methods \`postMessage\`s the iframe registered through \`setIframe()\` — \`<preview-content>\`
    does that registration for you once its own iframe mounts. Called before any iframe is registered (or while
    the previous document's iframe is still tearing down), the message has nowhere to go and is silently dropped;
    there is no queueing or replay.
  </Accordion>
</Accordions>

## What's next [#whats-next]

<Cards>
  <Card title="Preview Content" href="/atomic-angular/preview/preview-content">
    The component that wires this service to a real iframe.
  </Card>

  <Card title="Text Chunk" href="/atomic-angular/preview/text-chunk">
    Fetch surrounding-context text chunks for a set of highlight locations.
  </Card>
</Cards>
`,a={contents:[{heading:void 0,content:"`PreviewService` is what `<preview-content>` and `<preview-actions>` both delegate to: fetching the preview\ndata for a document, talking to the preview iframe through `postMessage`, and tracking zoom/page/highlight\nstate. Inject it directly only when building a preview surface that does not compose the existing components."},{heading:`paginate-a-multi-page-conversion`,content:"`gotoPage`/`nextPage`/`prevPage`/`firstPage`/`lastPage` all message the iframe directly, and stay between the\nfirst and the last page; `currentPage` and `totalPages` are signals a toolbar can read to render page numbers.\n`currentPage` follows the page being read as the user scrolls through the document, and `isFirstPage` /\n`isLastPage` tell the ends apart, to disable a button."},{heading:`options`,content:`<TypeTable
  type="{
  &#x22;preview(id, q, customHighlights?, audit?)&#x22;: {
    type: &#x22;(id: string, q: Partial<Query>, customHighlights?: CustomHighlights[], audit?: AuditEvents) => Observable<PreviewData>&#x22;,
    description: &#x22;Fetches preview data for a document.&#x22;,
  },
  &#x22;close(id, query)&#x22;: { type: &#x22;(id: string, query: Partial<Query>) => void&#x22;, description: &#x22;Closes a preview and updates the audit log.&#x22; },
  &#x22;openExternal(article)&#x22;: { type: &#x22;(article: Article) => void&#x22;, description: &#x22;Opens an article's preview in a new browser tab.&#x22; },
  &#x22;zoomFit() · zoomIn() · zoomOut()&#x22;: { type: &#x22;() => void&#x22;, description: &#x22;Message the iframe to fit/zoom the current page.&#x22; },
  &#x22;gotoPage(page) · nextPage() · prevPage() · firstPage() · lastPage()&#x22;: {
    type: &#x22;(page?: number) => void&#x22;,
    description: &#x22;Page navigation inside a multi-page conversion, driven through postMessage.&#x22;,
  },
  &#x22;toggle(extracts, entities)&#x22;: { type: &#x22;(extracts: boolean, entities: boolean) => void&#x22;, description: &#x22;Toggles extract and entity highlight categories in the preview.&#x22; },
  &#x22;toggleAIDescription(enabled)&#x22;: { type: &#x22;(enabled: boolean) => void&#x22;, description: &#x22;Enables or disables the AI-generated page description overlay.&#x22; },
  &#x22;totalPages · currentPage&#x22;: { type: &#x22;Signal<number>&#x22;, description: &#x22;Current pagination state, read-only from outside the service. currentPage is one-based and follows the reader's scroll.&#x22; },
  &#x22;isFirstPage · isLastPage&#x22;: { type: &#x22;Signal<boolean>&#x22;, description: &#x22;Whether the current page is the first, or the last of a document whose length is known.&#x22; },
  &#x22;zoomFactor&#x22;: { type: &#x22;Signal<number | undefined>&#x22;, description: &#x22;The scale the iframe announced with its zoom-changed message; undefined until it did.&#x22; },
  &#x22;canZoomIn · canZoomOut&#x22;: { type: &#x22;Signal<boolean>&#x22;, description: &#x22;Whether a zoom step can still change something. true while the iframe has not announced its bounds.&#x22; },
}"
/>`},{heading:`options`,content:"Lower-level, for a custom preview surface: `setIframe(iframe)` registers the iframe window the service talks\nto; `setPreviewData(data)` updates the active highlight category from freshly-loaded data; `sendMessage(msg)`\nposts an arbitrary message; `retrieveHtmlContent(id, highlightCategory, previewData)` asks the iframe for a\nhighlight category's HTML. `setMarkdownHost(element)` registers the `<div>` of a rendered Markdown conversion\ninstead: while it is set, `sendMessage` acts on that `<div>`'s highlight spans (`select`, `unselect`, `highlight`,\n`check-highlights`, `get-html`) rather than posting to an iframe. Pass `null` when the `<div>` goes away."},{heading:`pitfalls`,content:"Every one of these methods `postMessage`s the iframe registered through `setIframe()` — `<preview-content>`\ndoes that registration for you once its own iframe mounts. Called before any iframe is registered (or while\nthe previous document's iframe is still tearing down), the message has nowhere to go and is silently dropped;\nthere is no queueing or replay."},{heading:`whats-next`,content:`The component that wires this service to a real iframe.`},{heading:`whats-next`,content:`Fetch surrounding-context text chunks for a set of highlight locations.`}],headings:[{id:`minimal-example`,content:`Minimal example`},{id:`recipes`,content:`Recipes`},{id:`paginate-a-multi-page-conversion`,content:`Paginate a multi-page conversion`},{id:`options`,content:`Options`},{id:`pitfalls`,content:`Pitfalls`},{id:`whats-next`,content:`What's next`}]},o=[{depth:2,url:`#minimal-example`,title:(0,n.jsx)(n.Fragment,{children:`Minimal example`})},{depth:2,url:`#recipes`,title:(0,n.jsx)(n.Fragment,{children:`Recipes`})},{depth:3,url:`#paginate-a-multi-page-conversion`,title:(0,n.jsx)(n.Fragment,{children:`Paginate a multi-page conversion`})},{depth:2,url:`#options`,title:(0,n.jsx)(n.Fragment,{children:`Options`})},{depth:2,url:`#pitfalls`,title:(0,n.jsx)(n.Fragment,{children:`Pitfalls`})},{depth:2,url:`#whats-next`,title:(0,n.jsx)(n.Fragment,{children:`What's next`})}];function s(e){let t={code:`code`,h2:`h2`,h3:`h3`,p:`p`,pre:`pre`,span:`span`,...e.components},{Accordion:r,Accordions:i,Card:a,Cards:o,CodeSample:s,Lang:c,TypeTable:u}=t;return r||l(`Accordion`,!0),i||l(`Accordions`,!0),a||l(`Card`,!0),o||l(`Cards`,!0),s||l(`CodeSample`,!0),c||l(`Lang`,!0),u||l(`TypeTable`,!0),(0,n.jsxs)(n.Fragment,{children:[(0,n.jsxs)(t.p,{children:[(0,n.jsx)(t.code,{children:`PreviewService`}),` is what `,(0,n.jsx)(t.code,{children:`<preview-content>`}),` and `,(0,n.jsx)(t.code,{children:`<preview-actions>`}),` both delegate to: fetching the preview
data for a document, talking to the preview iframe through `,(0,n.jsx)(t.code,{children:`postMessage`}),`, and tracking zoom/page/highlight
state. Inject it directly only when building a preview surface that does not compose the existing components.`]}),`
`,(0,n.jsx)(t.h2,{id:`minimal-example`,children:`Minimal example`}),`
`,(0,n.jsx)(s,{id:`preview-service-basic`,title:`Fetching and closing a preview manually`,children:(0,n.jsx)(c,{value:`angular`,children:(0,n.jsx)(n.Fragment,{children:(0,n.jsx)(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-light":`#24292e`,"--shiki-dark":`#e1e4e8`,"--shiki-light-bg":`#fff`,"--shiki-dark-bg":`#24292e`},tabIndex:`0`,title:`manual-preview.component.ts`,icon:`<svg viewBox="0 0 24 24"><path d="M1.125 0C.502 0 0 .502 0 1.125v21.75C0 23.498.502 24 1.125 24h21.75c.623 0 1.125-.502 1.125-1.125V1.125C24 .502 23.498 0 22.875 0zm17.363 9.75c.612 0 1.154.037 1.627.111a6.38 6.38 0 0 1 1.306.34v2.458a3.95 3.95 0 0 0-.643-.361 5.093 5.093 0 0 0-.717-.26 5.453 5.453 0 0 0-1.426-.2c-.3 0-.573.028-.819.086a2.1 2.1 0 0 0-.623.242c-.17.104-.3.229-.393.374a.888.888 0 0 0-.14.49c0 .196.053.373.156.529.104.156.252.304.443.444s.423.276.696.41c.273.135.582.274.926.416.47.197.892.407 1.266.628.374.222.695.473.963.753.268.279.472.598.614.957.142.359.214.776.214 1.253 0 .657-.125 1.21-.373 1.656a3.033 3.033 0 0 1-1.012 1.085 4.38 4.38 0 0 1-1.487.596c-.566.12-1.163.18-1.79.18a9.916 9.916 0 0 1-1.84-.164 5.544 5.544 0 0 1-1.512-.493v-2.63a5.033 5.033 0 0 0 3.237 1.2c.333 0 .624-.03.872-.09.249-.06.456-.144.623-.25.166-.108.29-.234.373-.38a1.023 1.023 0 0 0-.074-1.089 2.12 2.12 0 0 0-.537-.5 5.597 5.597 0 0 0-.807-.444 27.72 27.72 0 0 0-1.007-.436c-.918-.383-1.602-.852-2.053-1.405-.45-.553-.676-1.222-.676-2.005 0-.614.123-1.141.369-1.582.246-.441.58-.804 1.004-1.089a4.494 4.494 0 0 1 1.47-.629 7.536 7.536 0 0 1 1.77-.201zm-15.113.188h9.563v2.166H9.506v9.646H6.789v-9.646H3.375z" fill="currentColor" /></svg>`,children:(0,n.jsxs)(t.code,{children:[(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`import`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` { Component, inject } `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`from`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:` "@angular/core"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`;`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`import`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` { PreviewService } `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`from`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:` "@sinequa/atomic-angular"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`;`})]}),`
`,(0,n.jsx)(t.span,{className:`line`}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`@`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:`Component`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`({`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`  selector: `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`"manual-preview"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`,`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`  template: `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`\`<button (click)="open('doc-42')">Open preview</button>\``}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`,`})]}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`})`})}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`export`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:` class`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:` ManualPreviewComponent`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` {`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`  private`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:` readonly`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#E36209`,"--shiki-dark":`#FFAB70`},children:` previewService`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:` =`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:` inject`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`(PreviewService);`})]}),`
`,(0,n.jsx)(t.span,{className:`line`}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`  protected`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:` open`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`(`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#E36209`,"--shiki-dark":`#FFAB70`},children:`id`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`:`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#005CC5`,"--shiki-dark":`#79B8FF`},children:` string`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`) {`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#005CC5`,"--shiki-dark":`#79B8FF`},children:`    this`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`.previewService.`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:`preview`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`(id, { name: `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`"my-query"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`, text: `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`""`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` }).`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:`subscribe`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`(`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#E36209`,"--shiki-dark":`#FFAB70`},children:`data`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:` =>`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` {`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`      console.`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:`log`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`(`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`"Preview loaded:"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`, data.record?.title);`})]}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`    });`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`  }`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`}`})})]})})})})}),`
`,(0,n.jsx)(t.h2,{id:`recipes`,children:`Recipes`}),`
`,(0,n.jsx)(t.h3,{id:`paginate-a-multi-page-conversion`,children:`Paginate a multi-page conversion`}),`
`,(0,n.jsxs)(t.p,{children:[(0,n.jsx)(t.code,{children:`gotoPage`}),`/`,(0,n.jsx)(t.code,{children:`nextPage`}),`/`,(0,n.jsx)(t.code,{children:`prevPage`}),`/`,(0,n.jsx)(t.code,{children:`firstPage`}),`/`,(0,n.jsx)(t.code,{children:`lastPage`}),` all message the iframe directly, and stay between the
first and the last page; `,(0,n.jsx)(t.code,{children:`currentPage`}),` and `,(0,n.jsx)(t.code,{children:`totalPages`}),` are signals a toolbar can read to render page numbers.
`,(0,n.jsx)(t.code,{children:`currentPage`}),` follows the page being read as the user scrolls through the document, and `,(0,n.jsx)(t.code,{children:`isFirstPage`}),` /
`,(0,n.jsx)(t.code,{children:`isLastPage`}),` tell the ends apart, to disable a button.`]}),`
`,(0,n.jsx)(s,{id:`preview-service-pagination`,title:`A page-number readout with next/previous buttons`,children:(0,n.jsx)(c,{value:`angular`,children:(0,n.jsx)(n.Fragment,{children:(0,n.jsx)(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-light":`#24292e`,"--shiki-dark":`#e1e4e8`,"--shiki-light-bg":`#fff`,"--shiki-dark-bg":`#24292e`},tabIndex:`0`,title:`page-controls.component.ts`,icon:`<svg viewBox="0 0 24 24"><path d="M1.125 0C.502 0 0 .502 0 1.125v21.75C0 23.498.502 24 1.125 24h21.75c.623 0 1.125-.502 1.125-1.125V1.125C24 .502 23.498 0 22.875 0zm17.363 9.75c.612 0 1.154.037 1.627.111a6.38 6.38 0 0 1 1.306.34v2.458a3.95 3.95 0 0 0-.643-.361 5.093 5.093 0 0 0-.717-.26 5.453 5.453 0 0 0-1.426-.2c-.3 0-.573.028-.819.086a2.1 2.1 0 0 0-.623.242c-.17.104-.3.229-.393.374a.888.888 0 0 0-.14.49c0 .196.053.373.156.529.104.156.252.304.443.444s.423.276.696.41c.273.135.582.274.926.416.47.197.892.407 1.266.628.374.222.695.473.963.753.268.279.472.598.614.957.142.359.214.776.214 1.253 0 .657-.125 1.21-.373 1.656a3.033 3.033 0 0 1-1.012 1.085 4.38 4.38 0 0 1-1.487.596c-.566.12-1.163.18-1.79.18a9.916 9.916 0 0 1-1.84-.164 5.544 5.544 0 0 1-1.512-.493v-2.63a5.033 5.033 0 0 0 3.237 1.2c.333 0 .624-.03.872-.09.249-.06.456-.144.623-.25.166-.108.29-.234.373-.38a1.023 1.023 0 0 0-.074-1.089 2.12 2.12 0 0 0-.537-.5 5.597 5.597 0 0 0-.807-.444 27.72 27.72 0 0 0-1.007-.436c-.918-.383-1.602-.852-2.053-1.405-.45-.553-.676-1.222-.676-2.005 0-.614.123-1.141.369-1.582.246-.441.58-.804 1.004-1.089a4.494 4.494 0 0 1 1.47-.629 7.536 7.536 0 0 1 1.77-.201zm-15.113.188h9.563v2.166H9.506v9.646H6.789v-9.646H3.375z" fill="currentColor" /></svg>`,children:(0,n.jsxs)(t.code,{children:[(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`import`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` { Component, inject } `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`from`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:` "@angular/core"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`;`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`import`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` { PreviewService } `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`from`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:` "@sinequa/atomic-angular"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`;`})]}),`
`,(0,n.jsx)(t.span,{className:`line`}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`@`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:`Component`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`({`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`  selector: `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`"page-controls"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`,`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`  template: `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:"`"})]}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`    <button (click)="previewService.prevPage()">Previous</button>`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`    <span>{{ previewService.currentPage() }} / {{ previewService.totalPages() }}</span>`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`    <button (click)="previewService.nextPage()">Next</button>`})}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:"  `"}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`,`})]}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`})`})}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`export`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:` class`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:` PageControlsComponent`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` {`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`  protected`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:` readonly`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#E36209`,"--shiki-dark":`#FFAB70`},children:` previewService`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:` =`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:` inject`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`(PreviewService);`})]}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`}`})})]})})})})}),`
`,(0,n.jsx)(t.h2,{id:`options`,children:`Options`}),`
`,(0,n.jsx)(u,{type:{"preview(id, q, customHighlights?, audit?)":{type:`(id: string, q: Partial<Query>, customHighlights?: CustomHighlights[], audit?: AuditEvents) => Observable<PreviewData>`,description:`Fetches preview data for a document.`},"close(id, query)":{type:`(id: string, query: Partial<Query>) => void`,description:`Closes a preview and updates the audit log.`},"openExternal(article)":{type:`(article: Article) => void`,description:`Opens an article's preview in a new browser tab.`},"zoomFit() · zoomIn() · zoomOut()":{type:`() => void`,description:`Message the iframe to fit/zoom the current page.`},"gotoPage(page) · nextPage() · prevPage() · firstPage() · lastPage()":{type:`(page?: number) => void`,description:`Page navigation inside a multi-page conversion, driven through postMessage.`},"toggle(extracts, entities)":{type:`(extracts: boolean, entities: boolean) => void`,description:`Toggles extract and entity highlight categories in the preview.`},"toggleAIDescription(enabled)":{type:`(enabled: boolean) => void`,description:`Enables or disables the AI-generated page description overlay.`},"totalPages · currentPage":{type:`Signal<number>`,description:`Current pagination state, read-only from outside the service. currentPage is one-based and follows the reader's scroll.`},"isFirstPage · isLastPage":{type:`Signal<boolean>`,description:`Whether the current page is the first, or the last of a document whose length is known.`},zoomFactor:{type:`Signal<number | undefined>`,description:`The scale the iframe announced with its zoom-changed message; undefined until it did.`},"canZoomIn · canZoomOut":{type:`Signal<boolean>`,description:`Whether a zoom step can still change something. true while the iframe has not announced its bounds.`}}}),`
`,(0,n.jsxs)(t.p,{children:[`Lower-level, for a custom preview surface: `,(0,n.jsx)(t.code,{children:`setIframe(iframe)`}),` registers the iframe window the service talks
to; `,(0,n.jsx)(t.code,{children:`setPreviewData(data)`}),` updates the active highlight category from freshly-loaded data; `,(0,n.jsx)(t.code,{children:`sendMessage(msg)`}),`
posts an arbitrary message; `,(0,n.jsx)(t.code,{children:`retrieveHtmlContent(id, highlightCategory, previewData)`}),` asks the iframe for a
highlight category's HTML. `,(0,n.jsx)(t.code,{children:`setMarkdownHost(element)`}),` registers the `,(0,n.jsx)(t.code,{children:`<div>`}),` of a rendered Markdown conversion
instead: while it is set, `,(0,n.jsx)(t.code,{children:`sendMessage`}),` acts on that `,(0,n.jsx)(t.code,{children:`<div>`}),`'s highlight spans (`,(0,n.jsx)(t.code,{children:`select`}),`, `,(0,n.jsx)(t.code,{children:`unselect`}),`, `,(0,n.jsx)(t.code,{children:`highlight`}),`,
`,(0,n.jsx)(t.code,{children:`check-highlights`}),`, `,(0,n.jsx)(t.code,{children:`get-html`}),`) rather than posting to an iframe. Pass `,(0,n.jsx)(t.code,{children:`null`}),` when the `,(0,n.jsx)(t.code,{children:`<div>`}),` goes away.`]}),`
`,(0,n.jsx)(t.h2,{id:`pitfalls`,children:`Pitfalls`}),`
`,(0,n.jsx)(i,{children:(0,n.jsx)(r,{title:`Calling zoomFit()/nextPage()/toggle() before the iframe has loaded does nothing`,children:(0,n.jsxs)(t.p,{children:[`Every one of these methods `,(0,n.jsx)(t.code,{children:`postMessage`}),`s the iframe registered through `,(0,n.jsx)(t.code,{children:`setIframe()`}),` — `,(0,n.jsx)(t.code,{children:`<preview-content>`}),`
does that registration for you once its own iframe mounts. Called before any iframe is registered (or while
the previous document's iframe is still tearing down), the message has nowhere to go and is silently dropped;
there is no queueing or replay.`]})})}),`
`,(0,n.jsx)(t.h2,{id:`whats-next`,children:`What's next`}),`
`,(0,n.jsxs)(o,{children:[(0,n.jsx)(a,{title:`Preview Content`,href:`/atomic-angular/preview/preview-content`,children:(0,n.jsx)(t.p,{children:`The component that wires this service to a real iframe.`})}),(0,n.jsx)(a,{title:`Text Chunk`,href:`/atomic-angular/preview/text-chunk`,children:(0,n.jsx)(t.p,{children:`Fetch surrounding-context text chunks for a set of highlight locations.`})})]})]})}function c(e={}){let{wrapper:t}=e.components||{};return t?(0,n.jsx)(t,{...e,children:(0,n.jsx)(s,{...e})}):s(e)}function l(e,t){throw Error(`Expected `+(t?`component`:`object`)+" `"+e+"` to be defined: you likely forgot to import, pass, or provide it.")}export{i as _markdown,c as default,r as frontmatter,a as structuredData,o as toc};