import{r as e}from"./rolldown-runtime-XKyaHtl9.js";import{t}from"./jsx-runtime-LKYXHABd.js";var n=e(t()),r={title:`Preview Header`,description:`The header of a document preview — a title (a link when it has an href), the document's actions, always-visible metadata lines and a More details section — you provide the content, the component owns the layout.`,icon:`PanelTop`},i=`

\`<preview-header>\` is the header of a document preview: the title (a link when you give it an \`href\`), the
document's actions next to it, a few always-visible lines of metadata, and the rest behind a **More details**
toggle. It owns only the layout — which metadata fields to show, and what renders them, is entirely up to the
consuming app.

| Slot                  | What goes there                                                                                                          |
| --------------------- | ------------------------------------------------------------------------------------------------------------------------ |
| \`[slot='icon']\`       | The document-type icon, before the title.                                                                                |
| \`[slot='actions']\`    | The buttons at the end of the title row (bookmark, close, a menu…). Each icon-only button needs its own accessible name. |
| \`<tr slot="summary">\` | The lines that are always visible, under the title.                                                                      |
| any other \`<tr>\`      | The lines behind **More details**, which is not there when there are none.                                               |

## Minimal example [#minimal-example]

<CodeSample id="preview-header-basic" title="Two metadata rows above a preview">
  <Lang value="angular">
    \`\`\`ts title="my-preview.component.ts"
    import { Component, input } from "@angular/core";
    import { PreviewHeaderComponent } from "@sinequa/atomic-angular";
    import type { Article } from "@sinequa/atomic";

    @Component({
      selector: "my-preview",
      imports: [PreviewHeaderComponent],
      template: \`
        <preview-header [title]="article().title" [href]="article().url1" (titleClick)="open($event)">
          <tr slot="summary">
            <th>Date</th>
            <td>{{ article().modified }}</td>
          </tr>
          <tr>
            <th>Type</th>
            <td>{{ article().docformat }}</td>
          </tr>
          @if (article().authors?.length) {
            <tr>
              <th>Author</th>
              <td>{{ article().authors?.join(", ") }}</td>
            </tr>
          }
        </preview-header>
      \`,
    })
    export class MyPreviewComponent {
      readonly article = input.required<Article>();
    }
    \`\`\`
  </Lang>
</CodeSample>

Two different host apps can project entirely different rows into the same \`<preview-header>\` — fewer fields,
or app-specific ones — without forking the component. A conditional row is an \`@if\` around a single \`<tr>\`: the
block is projected by that root element, so a conditional \`<tr slot="summary">\` stays in the summary.

On a header 40rem wide or more, the summary lines sit side by side instead of stacking, and the last one — a breadcrumb,
which shortens itself to the room it has — takes the remaining width. The rows behind **More details** stay a column.

The title is a link only with an \`href\` (it opens in a new tab); without one it is plain text. \`titleClick\` fires
with the click event: call \`preventDefault()\` to open the document your own way (an audit event, a custom viewer).
The open icon at the end of the title shows on hover and on keyboard focus.

## Options [#options]

<TypeTable
  type="{
  title: { type: &#x22;string&#x22;, description: &#x22;Required. The document's title.&#x22; },
  href: { type: &#x22;string | undefined&#x22;, description: &#x22;Where the title links to. Without one the title is plain text.&#x22; },
}"
/>

Output: \`titleClick\` (\`OutputEmitterRef<MouseEvent>\`), fired when the title is clicked. The **More details** section
manages its own state internally (closed by default).

## Pitfalls [#pitfalls]

<Accordions>
  <Accordion title="A row shows a third column, or its value is misaligned">
    The table is a native two-column table: every projected \`<tr>\` must contain exactly one \`<th>\` (the key) and
    one \`<td>\` (the value). A cell given a non-table \`display\` (for example \`inline-flex\` on the \`<td>\`) leaves the
    table layout and is rendered as an extra anonymous cell. Put the layout on a \`<div>\` inside the \`<td>\` instead.
  </Accordion>
</Accordions>

## What's next [#whats-next]

<Cards>
  <Card title="Preview Content" href="/atomic-angular/preview/preview-content">
    Where this header typically sits, above the iframe or Markdown fallback.
  </Card>
</Cards>
`,a={contents:[{heading:void 0,content:"`<preview-header>` is the header of a document preview: the title (a link when you give it an `href`), the\ndocument's actions next to it, a few always-visible lines of metadata, and the rest behind a **More details**\ntoggle. It owns only the layout — which metadata fields to show, and what renders them, is entirely up to the\nconsuming app."},{heading:void 0,content:`Slot`},{heading:void 0,content:`What goes there`},{heading:void 0,content:"`[slot='icon']`"},{heading:void 0,content:`The document-type icon, before the title.`},{heading:void 0,content:"`[slot='actions']`"},{heading:void 0,content:`The buttons at the end of the title row (bookmark, close, a menu…). Each icon-only button needs its own accessible name.`},{heading:void 0,content:'`<tr slot="summary">`'},{heading:void 0,content:`The lines that are always visible, under the title.`},{heading:void 0,content:"any other `<tr>`"},{heading:void 0,content:`The lines behind **More details**, which is not there when there are none.`},{heading:`minimal-example`,content:'Two different host apps can project entirely different rows into the same `<preview-header>` — fewer fields,\nor app-specific ones — without forking the component. A conditional row is an `@if` around a single `<tr>`: the\nblock is projected by that root element, so a conditional `<tr slot="summary">` stays in the summary.'},{heading:`minimal-example`,content:`On a header 40rem wide or more, the summary lines sit side by side instead of stacking, and the last one — a breadcrumb,
which shortens itself to the room it has — takes the remaining width. The rows behind **More details** stay a column.`},{heading:`minimal-example`,content:"The title is a link only with an `href` (it opens in a new tab); without one it is plain text. `titleClick` fires\nwith the click event: call `preventDefault()` to open the document your own way (an audit event, a custom viewer).\nThe open icon at the end of the title shows on hover and on keyboard focus."},{heading:`options`,content:`<TypeTable
  type="{
  title: { type: &#x22;string&#x22;, description: &#x22;Required. The document's title.&#x22; },
  href: { type: &#x22;string | undefined&#x22;, description: &#x22;Where the title links to. Without one the title is plain text.&#x22; },
}"
/>`},{heading:`options`,content:"Output: `titleClick` (`OutputEmitterRef<MouseEvent>`), fired when the title is clicked. The **More details** section\nmanages its own state internally (closed by default)."},{heading:`pitfalls`,content:"The table is a native two-column table: every projected `<tr>` must contain exactly one `<th>` (the key) and\none `<td>` (the value). A cell given a non-table `display` (for example `inline-flex` on the `<td>`) leaves the\ntable layout and is rendered as an extra anonymous cell. Put the layout on a `<div>` inside the `<td>` instead."},{heading:`whats-next`,content:`Where this header typically sits, above the iframe or Markdown fallback.`}],headings:[{id:`minimal-example`,content:`Minimal example`},{id:`options`,content:`Options`},{id:`pitfalls`,content:`Pitfalls`},{id:`whats-next`,content:`What's next`}]},o=[{depth:2,url:`#minimal-example`,title:(0,n.jsx)(n.Fragment,{children:`Minimal example`})},{depth:2,url:`#options`,title:(0,n.jsx)(n.Fragment,{children:`Options`})},{depth:2,url:`#pitfalls`,title:(0,n.jsx)(n.Fragment,{children:`Pitfalls`})},{depth:2,url:`#whats-next`,title:(0,n.jsx)(n.Fragment,{children:`What's next`})}];function s(e){let t={code:`code`,h2:`h2`,p:`p`,pre:`pre`,span:`span`,strong:`strong`,table:`table`,tbody:`tbody`,td:`td`,th:`th`,thead:`thead`,tr:`tr`,...e.components},{Accordion:r,Accordions:i,Card:a,Cards:o,CodeSample:s,Lang:c,TypeTable:u}=t;return r||l(`Accordion`,!0),i||l(`Accordions`,!0),a||l(`Card`,!0),o||l(`Cards`,!0),s||l(`CodeSample`,!0),c||l(`Lang`,!0),u||l(`TypeTable`,!0),(0,n.jsxs)(n.Fragment,{children:[(0,n.jsxs)(t.p,{children:[(0,n.jsx)(t.code,{children:`<preview-header>`}),` is the header of a document preview: the title (a link when you give it an `,(0,n.jsx)(t.code,{children:`href`}),`), the
document's actions next to it, a few always-visible lines of metadata, and the rest behind a `,(0,n.jsx)(t.strong,{children:`More details`}),`
toggle. It owns only the layout — which metadata fields to show, and what renders them, is entirely up to the
consuming app.`]}),`
`,(0,n.jsxs)(t.table,{children:[(0,n.jsx)(t.thead,{children:(0,n.jsxs)(t.tr,{children:[(0,n.jsx)(t.th,{children:`Slot`}),(0,n.jsx)(t.th,{children:`What goes there`})]})}),(0,n.jsxs)(t.tbody,{children:[(0,n.jsxs)(t.tr,{children:[(0,n.jsx)(t.td,{children:(0,n.jsx)(t.code,{children:`[slot='icon']`})}),(0,n.jsx)(t.td,{children:`The document-type icon, before the title.`})]}),(0,n.jsxs)(t.tr,{children:[(0,n.jsx)(t.td,{children:(0,n.jsx)(t.code,{children:`[slot='actions']`})}),(0,n.jsx)(t.td,{children:`The buttons at the end of the title row (bookmark, close, a menu…). Each icon-only button needs its own accessible name.`})]}),(0,n.jsxs)(t.tr,{children:[(0,n.jsx)(t.td,{children:(0,n.jsx)(t.code,{children:`<tr slot="summary">`})}),(0,n.jsx)(t.td,{children:`The lines that are always visible, under the title.`})]}),(0,n.jsxs)(t.tr,{children:[(0,n.jsxs)(t.td,{children:[`any other `,(0,n.jsx)(t.code,{children:`<tr>`})]}),(0,n.jsxs)(t.td,{children:[`The lines behind `,(0,n.jsx)(t.strong,{children:`More details`}),`, which is not there when there are none.`]})]})]})]}),`
`,(0,n.jsx)(t.h2,{id:`minimal-example`,children:`Minimal example`}),`
`,(0,n.jsx)(s,{id:`preview-header-basic`,title:`Two metadata rows above a preview`,children:(0,n.jsx)(c,{value:`angular`,children:(0,n.jsx)(n.Fragment,{children:(0,n.jsx)(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-light":`#24292e`,"--shiki-dark":`#e1e4e8`,"--shiki-light-bg":`#fff`,"--shiki-dark-bg":`#24292e`},tabIndex:`0`,title:`my-preview.component.ts`,icon:`<svg viewBox="0 0 24 24"><path d="M1.125 0C.502 0 0 .502 0 1.125v21.75C0 23.498.502 24 1.125 24h21.75c.623 0 1.125-.502 1.125-1.125V1.125C24 .502 23.498 0 22.875 0zm17.363 9.75c.612 0 1.154.037 1.627.111a6.38 6.38 0 0 1 1.306.34v2.458a3.95 3.95 0 0 0-.643-.361 5.093 5.093 0 0 0-.717-.26 5.453 5.453 0 0 0-1.426-.2c-.3 0-.573.028-.819.086a2.1 2.1 0 0 0-.623.242c-.17.104-.3.229-.393.374a.888.888 0 0 0-.14.49c0 .196.053.373.156.529.104.156.252.304.443.444s.423.276.696.41c.273.135.582.274.926.416.47.197.892.407 1.266.628.374.222.695.473.963.753.268.279.472.598.614.957.142.359.214.776.214 1.253 0 .657-.125 1.21-.373 1.656a3.033 3.033 0 0 1-1.012 1.085 4.38 4.38 0 0 1-1.487.596c-.566.12-1.163.18-1.79.18a9.916 9.916 0 0 1-1.84-.164 5.544 5.544 0 0 1-1.512-.493v-2.63a5.033 5.033 0 0 0 3.237 1.2c.333 0 .624-.03.872-.09.249-.06.456-.144.623-.25.166-.108.29-.234.373-.38a1.023 1.023 0 0 0-.074-1.089 2.12 2.12 0 0 0-.537-.5 5.597 5.597 0 0 0-.807-.444 27.72 27.72 0 0 0-1.007-.436c-.918-.383-1.602-.852-2.053-1.405-.45-.553-.676-1.222-.676-2.005 0-.614.123-1.141.369-1.582.246-.441.58-.804 1.004-1.089a4.494 4.494 0 0 1 1.47-.629 7.536 7.536 0 0 1 1.77-.201zm-15.113.188h9.563v2.166H9.506v9.646H6.789v-9.646H3.375z" fill="currentColor" /></svg>`,children:(0,n.jsxs)(t.code,{children:[(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`import`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` { Component, input } `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`from`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:` "@angular/core"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`;`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`import`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` { PreviewHeaderComponent } `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`from`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:` "@sinequa/atomic-angular"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`;`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`import`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:` type`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` { Article } `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`from`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:` "@sinequa/atomic"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`;`})]}),`
`,(0,n.jsx)(t.span,{className:`line`}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`@`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:`Component`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`({`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`  selector: `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`"my-preview"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`,`})]}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`  imports: [PreviewHeaderComponent],`})}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`  template: `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:"`"})]}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`    <preview-header [title]="article().title" [href]="article().url1" (titleClick)="open($event)">`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`      <tr slot="summary">`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`        <th>Date</th>`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`        <td>{{ article().modified }}</td>`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`      </tr>`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`      <tr>`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`        <th>Type</th>`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`        <td>{{ article().docformat }}</td>`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`      </tr>`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`      @if (article().authors?.length) {`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`        <tr>`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`          <th>Author</th>`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`          <td>{{ article().authors?.join(", ") }}</td>`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`        </tr>`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`      }`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`    </preview-header>`})}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:"  `"}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`,`})]}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`})`})}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`export`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:` class`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:` MyPreviewComponent`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` {`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`  readonly`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#E36209`,"--shiki-dark":`#FFAB70`},children:` article`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:` =`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` input.`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:`required`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`<`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:`Article`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`>();`})]}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`}`})})]})})})})}),`
`,(0,n.jsxs)(t.p,{children:[`Two different host apps can project entirely different rows into the same `,(0,n.jsx)(t.code,{children:`<preview-header>`}),` — fewer fields,
or app-specific ones — without forking the component. A conditional row is an `,(0,n.jsx)(t.code,{children:`@if`}),` around a single `,(0,n.jsx)(t.code,{children:`<tr>`}),`: the
block is projected by that root element, so a conditional `,(0,n.jsx)(t.code,{children:`<tr slot="summary">`}),` stays in the summary.`]}),`
`,(0,n.jsxs)(t.p,{children:[`On a header 40rem wide or more, the summary lines sit side by side instead of stacking, and the last one — a breadcrumb,
which shortens itself to the room it has — takes the remaining width. The rows behind `,(0,n.jsx)(t.strong,{children:`More details`}),` stay a column.`]}),`
`,(0,n.jsxs)(t.p,{children:[`The title is a link only with an `,(0,n.jsx)(t.code,{children:`href`}),` (it opens in a new tab); without one it is plain text. `,(0,n.jsx)(t.code,{children:`titleClick`}),` fires
with the click event: call `,(0,n.jsx)(t.code,{children:`preventDefault()`}),` to open the document your own way (an audit event, a custom viewer).
The open icon at the end of the title shows on hover and on keyboard focus.`]}),`
`,(0,n.jsx)(t.h2,{id:`options`,children:`Options`}),`
`,(0,n.jsx)(u,{type:{title:{type:`string`,description:`Required. The document's title.`},href:{type:`string | undefined`,description:`Where the title links to. Without one the title is plain text.`}}}),`
`,(0,n.jsxs)(t.p,{children:[`Output: `,(0,n.jsx)(t.code,{children:`titleClick`}),` (`,(0,n.jsx)(t.code,{children:`OutputEmitterRef<MouseEvent>`}),`), fired when the title is clicked. The `,(0,n.jsx)(t.strong,{children:`More details`}),` section
manages its own state internally (closed by default).`]}),`
`,(0,n.jsx)(t.h2,{id:`pitfalls`,children:`Pitfalls`}),`
`,(0,n.jsx)(i,{children:(0,n.jsx)(r,{title:`A row shows a third column, or its value is misaligned`,children:(0,n.jsxs)(t.p,{children:[`The table is a native two-column table: every projected `,(0,n.jsx)(t.code,{children:`<tr>`}),` must contain exactly one `,(0,n.jsx)(t.code,{children:`<th>`}),` (the key) and
one `,(0,n.jsx)(t.code,{children:`<td>`}),` (the value). A cell given a non-table `,(0,n.jsx)(t.code,{children:`display`}),` (for example `,(0,n.jsx)(t.code,{children:`inline-flex`}),` on the `,(0,n.jsx)(t.code,{children:`<td>`}),`) leaves the
table layout and is rendered as an extra anonymous cell. Put the layout on a `,(0,n.jsx)(t.code,{children:`<div>`}),` inside the `,(0,n.jsx)(t.code,{children:`<td>`}),` instead.`]})})}),`
`,(0,n.jsx)(t.h2,{id:`whats-next`,children:`What's next`}),`
`,(0,n.jsx)(o,{children:(0,n.jsx)(a,{title:`Preview Content`,href:`/atomic-angular/preview/preview-content`,children:(0,n.jsx)(t.p,{children:`Where this header typically sits, above the iframe or Markdown fallback.`})})})]})}function c(e={}){let{wrapper:t}=e.components||{};return t?(0,n.jsx)(t,{...e,children:(0,n.jsx)(s,{...e})}):s(e)}function l(e,t){throw Error(`Expected `+(t?`component`:`object`)+" `"+e+"` to be defined: you likely forgot to import, pass, or provide it.")}export{i as _markdown,c as default,r as frontmatter,a as structuredData,o as toc};