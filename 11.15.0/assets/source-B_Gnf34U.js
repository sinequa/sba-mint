import{r as e}from"./rolldown-runtime-XKyaHtl9.js";import{t}from"./jsx-runtime-LKYXHABd.js";var n=e(t()),r={title:`Preview Actions`,description:`The action bar above a document preview — a find field with its results panel, a converter select, a highlights popover, zoom buttons and page navigation — plus a slot for app-specific actions.`,icon:`SlidersHorizontal`},i=`

\`<preview-actions>\` is the bar \`<preview-content>\` shows above its document: the "Find text…" field with its
results panel on the left; on the right the converter select, a highlights popover, the host's own actions, the
zoom buttons and the page navigation. It is everything a zoomable, searchable \`PreviewService\` needs, all in
view — when the room runs out, the right-hand group wraps under the field and stays right-aligned.

## Minimal example [#minimal-example]

<CodeSample id="preview-actions-basic" title="The toolbar over a custom preview surface">
  <Lang value="angular">
    \`\`\`ts title="custom-preview.component.ts"
    import { Component, signal } from "@angular/core";
    import { PreviewActionsComponent } from "@sinequa/atomic-angular";
    import type { CConverter } from "@sinequa/atomic-angular";
    import type { PreviewData } from "@sinequa/atomic";

    @Component({
      selector: "custom-preview",
      imports: [PreviewActionsComponent],
      template: \`
        <preview-actions
          [previewData]="previewData()"
          [activeConversion]="activeConversion()"
          (onConversionSelect)="activeConversion.set($event)"
        />
      \`,
    })
    export class CustomPreviewComponent {
      protected readonly previewData = signal<PreviewData | undefined>(undefined);
      protected readonly activeConversion = signal<CConverter | undefined>(undefined);
    }
    \`\`\`
  </Lang>
</CodeSample>

Every action here reads \`previewData\` and calls straight into the injected \`PreviewService\` — nothing about
zoom or highlights needs wiring beyond passing the loaded data in. \`<preview-content>\` already does this for
you; use \`<preview-actions>\` directly only when building a preview surface of your own.

### The find field [#the-find-field]

The field submits to \`SelectionStore.queryText\`: the preview reloads with the text highlighted in the document.
Its results panel — **Snippet** (where the text matches), **Extracts**, **Entities**, then Labels and Similar
documents when the document has them — opens under the field as soon as it takes the focus, and closes on

<kbd>Escape</kbd> or on a press anywhere else (a click inside the document's iframe included). Emptying the field
lifts the search.

### Zoom and pages [#zoom-and-pages]

The zoom buttons act on the iframe through \`PreviewService\`, and disable themselves at the bounds the iframe
announces. The page navigation shows only while the document has more than one page, follows the page being read
as the user scrolls, and takes the first and last page on <kbd>Home</kbd> and <kbd>End</kbd> in its field.

### The highlights popover [#the-highlights-popover]

The highlights button opens a list of the document's highlight categories (extracts, search terms, entities…). Each row
has a round mark in the category's colour when it is on and a bare ring when it is off, its name and its count. The previous
and next arrows, which walk through the occurrences of a category in the document, take the place of the count while the
row is hovered or focused. A name that does not fit — with the arrows or without them — is cut with an ellipsis and shown
in full in a tooltip. The **Show all** switch at the foot turns every category on or off at once, and reads "n of N shown"
when only some are on. The choice is kept in the user's settings.

The popover stays open while the arrows are clicked. It closes on the highlights button, on <kbd>Escape</kbd>, on a
press anywhere else, and when the focus lands outside it — <kbd>Tab</kbd> from its last control onto the zoom buttons,
for instance.

## Recipes [#recipes]

### Add an app-specific action [#add-an-app-specific-action]

The built-in actions (find, converter, zoom, pages, highlights) are generic to any preview — anything app-specific,
like an AI-description toggle, is projected into the \`extra-actions\` slot instead of being hard-coded here.

<CodeSample id="preview-actions-extra" title="An AI-description toggle next to the built-in actions">
  <Lang value="angular">
    \`\`\`ts title="preview-with-ai-toggle.component.ts"
    import { Component, signal } from "@angular/core";
    import { PreviewActionsComponent } from "@sinequa/atomic-angular";
    import type { PreviewData } from "@sinequa/atomic";

    @Component({
      selector: "preview-with-ai-toggle",
      imports: [PreviewActionsComponent],
      template: \`
        <preview-actions [previewData]="previewData()">
          @if (hasAIDescription()) {
            <ng-container slot="extra-actions">
              <button variant="tertiary" scheme="neutral" [iconOnly]="true" size="md" aria-label="Toggle the AI description" (click)="toggleAIDescription()">AI</button>
            </ng-container>
          }
        </preview-actions>
      \`,
    })
    export class PreviewWithAiToggleComponent {
      protected readonly previewData = signal<PreviewData | undefined>(undefined);
      protected readonly hasAIDescription = signal(false);

      protected toggleAIDescription(): void {
        /* … */
      }
    }
    \`\`\`
  </Lang>
</CodeSample>

## Options [#options]

<TypeTable
  type="{
  previewData: { type: &#x22;PreviewData | undefined&#x22;, description: &#x22;Forwarded to the converter dropdown and the highlights popover.&#x22; },
  activeConversion: {
    type: &#x22;CConverter | undefined&#x22;,
    description: &#x22;The conversion already active upstream, so the dropdown re-syncs its selection on remount instead of resetting to the first option.&#x22;,
  },
  showSearch: {
    type: &#x22;boolean&#x22;,
    default: &#x22;true&#x22;,
    description: &#x22;false hides the find field and its results panel entirely. Zoom and highlights stay unaffected.&#x22;,
  },
  showHighlights: {
    type: &#x22;boolean&#x22;,
    default: &#x22;true&#x22;,
    description: &#x22;false hides the highlights popover — for a preview whose content is not the instrumented iframe.&#x22;,
  },
  showPages: {
    type: &#x22;boolean&#x22;,
    default: &#x22;true&#x22;,
    description: &#x22;false hides the page navigation. It is hidden anyway while the document has a single page or none.&#x22;,
  },
  zoomMode: {
    type: '&#x22;iframe&#x22; | &#x22;manual&#x22;',
    default: '&#x22;iframe&#x22;',
    description: '&#x22;iframe&#x22; zooms the iframe through PreviewService. &#x22;manual&#x22; is for a preview with no iframe: the buttons only emit zoomIn / zoomOut / zoomFit.',
  },
  findPanel: {
    type: '&#x22;popover&#x22; | &#x22;pinned&#x22;',
    default: '&#x22;popover&#x22;',
    description: '&#x22;pinned&#x22; is for a host that shows the results itself, beside the document: no popover, the field only submits, and a toggle at the end of the bar shows or hides the panel of the host.',
  },
  findPanelOpen: { type: &#x22;boolean (two-way)&#x22;, default: &#x22;true&#x22;, description: 'In &#x22;pinned&#x22; mode, whether the panel of the host is shown. The field opens it when it takes the focus.' },
  canZoomIn: { type: &#x22;boolean&#x22;, default: &#x22;true&#x22;, description: &#x22;In manual zoom mode, whether zooming in can still change anything.&#x22; },
  canZoomOut: { type: &#x22;boolean&#x22;, default: &#x22;true&#x22;, description: &#x22;In manual zoom mode, whether zooming out can still change anything.&#x22; },
}"
/>

Outputs: \`onConversionSelect\` (\`OutputEmitterRef<CConverter | undefined>\`) forwards the converter select's pick;
\`zoomIn\`, \`zoomOut\` and \`zoomFit\` (\`OutputEmitterRef<void>\`) fire in manual zoom mode only.

## Pitfalls [#pitfalls]

<Accordions>
  <Accordion title="A conditionally-projected extra action never shows up">
    A bare \`@if\` around projected content does not carry the \`slot\` attribute the content projection matches on —
    wrap it in an \`<ng-container slot="extra-actions">\` (as in the recipe above), not a bare \`@if\` directly around
    the action.
  </Accordion>

  <Accordion title="The search or highlights popover closes on the first click inside it">
    Both popovers are opened with \`{ closeOnClick: false }\` deliberately — they host repeated interaction (typing
    a search, clicking prev/next through entity occurrences), and a popover that closed on its first inner click
    would make that unusable. If you build a similar popover yourself, remember the option; the default closes on
    any click inside.
  </Accordion>

  <Accordion title="The find panel is a manual popover, and does not light-dismiss">
    A native (auto) popover would close on a click into the field that owns it, and on a click on one of its own
    tabs, which takes the focus out of the field. The panel is \`popover="manual"\` instead: it opens on the field's
    focus, and the bar closes it on <kbd>Escape</kbd>, on a press outside the panel and the field, and when the
    window loses the focus (a press inside the iframe).
  </Accordion>
</Accordions>

## What's next [#whats-next]

<Cards>
  <Card title="Preview Content" href="/atomic-angular/preview/preview-content">
    The full preview surface this bar is normally nested inside.
  </Card>

  <Card title="Preview service" href="/atomic-angular/preview/preview">
    The service every action here delegates to.
  </Card>
</Cards>
`,a={contents:[{heading:void 0,content:'`<preview-actions>` is the bar `<preview-content>` shows above its document: the "Find text…" field with its\nresults panel on the left; on the right the converter select, a highlights popover, the host\'s own actions, the\nzoom buttons and the page navigation. It is everything a zoomable, searchable `PreviewService` needs, all in\nview — when the room runs out, the right-hand group wraps under the field and stays right-aligned.'},{heading:`minimal-example`,content:"Every action here reads `previewData` and calls straight into the injected `PreviewService` — nothing about\nzoom or highlights needs wiring beyond passing the loaded data in. `<preview-content>` already does this for\nyou; use `<preview-actions>` directly only when building a preview surface of your own."},{heading:`the-find-field`,content:`The field submits to \`SelectionStore.queryText\`: the preview reloads with the text highlighted in the document.
Its results panel — **Snippet** (where the text matches), **Extracts**, **Entities**, then Labels and Similar
documents when the document has them — opens under the field as soon as it takes the focus, and closes on`},{heading:`the-find-field`,content:`Escape or on a press anywhere else (a click inside the document's iframe included). Emptying the field
lifts the search.`},{heading:`zoom-and-pages`,content:`The zoom buttons act on the iframe through \`PreviewService\`, and disable themselves at the bounds the iframe
announces. The page navigation shows only while the document has more than one page, follows the page being read
as the user scrolls, and takes the first and last page on Home and End in its field.`},{heading:`the-highlights-popover`,content:`The highlights button opens a list of the document's highlight categories (extracts, search terms, entities…). Each row
has a round mark in the category's colour when it is on and a bare ring when it is off, its name and its count. The previous
and next arrows, which walk through the occurrences of a category in the document, take the place of the count while the
row is hovered or focused. A name that does not fit — with the arrows or without them — is cut with an ellipsis and shown
in full in a tooltip. The **Show all** switch at the foot turns every category on or off at once, and reads "n of N shown"
when only some are on. The choice is kept in the user's settings.`},{heading:`the-highlights-popover`,content:`The popover stays open while the arrows are clicked. It closes on the highlights button, on Escape, on a
press anywhere else, and when the focus lands outside it — Tab from its last control onto the zoom buttons,
for instance.`},{heading:`add-an-app-specific-action`,content:"The built-in actions (find, converter, zoom, pages, highlights) are generic to any preview — anything app-specific,\nlike an AI-description toggle, is projected into the `extra-actions` slot instead of being hard-coded here."},{heading:`options`,content:`<TypeTable
  type="{
  previewData: { type: &#x22;PreviewData | undefined&#x22;, description: &#x22;Forwarded to the converter dropdown and the highlights popover.&#x22; },
  activeConversion: {
    type: &#x22;CConverter | undefined&#x22;,
    description: &#x22;The conversion already active upstream, so the dropdown re-syncs its selection on remount instead of resetting to the first option.&#x22;,
  },
  showSearch: {
    type: &#x22;boolean&#x22;,
    default: &#x22;true&#x22;,
    description: &#x22;false hides the find field and its results panel entirely. Zoom and highlights stay unaffected.&#x22;,
  },
  showHighlights: {
    type: &#x22;boolean&#x22;,
    default: &#x22;true&#x22;,
    description: &#x22;false hides the highlights popover — for a preview whose content is not the instrumented iframe.&#x22;,
  },
  showPages: {
    type: &#x22;boolean&#x22;,
    default: &#x22;true&#x22;,
    description: &#x22;false hides the page navigation. It is hidden anyway while the document has a single page or none.&#x22;,
  },
  zoomMode: {
    type: '&#x22;iframe&#x22; | &#x22;manual&#x22;',
    default: '&#x22;iframe&#x22;',
    description: '&#x22;iframe&#x22; zooms the iframe through PreviewService. &#x22;manual&#x22; is for a preview with no iframe: the buttons only emit zoomIn / zoomOut / zoomFit.',
  },
  findPanel: {
    type: '&#x22;popover&#x22; | &#x22;pinned&#x22;',
    default: '&#x22;popover&#x22;',
    description: '&#x22;pinned&#x22; is for a host that shows the results itself, beside the document: no popover, the field only submits, and a toggle at the end of the bar shows or hides the panel of the host.',
  },
  findPanelOpen: { type: &#x22;boolean (two-way)&#x22;, default: &#x22;true&#x22;, description: 'In &#x22;pinned&#x22; mode, whether the panel of the host is shown. The field opens it when it takes the focus.' },
  canZoomIn: { type: &#x22;boolean&#x22;, default: &#x22;true&#x22;, description: &#x22;In manual zoom mode, whether zooming in can still change anything.&#x22; },
  canZoomOut: { type: &#x22;boolean&#x22;, default: &#x22;true&#x22;, description: &#x22;In manual zoom mode, whether zooming out can still change anything.&#x22; },
}"
/>`},{heading:`options`,content:"Outputs: `onConversionSelect` (`OutputEmitterRef<CConverter | undefined>`) forwards the converter select's pick;\n`zoomIn`, `zoomOut` and `zoomFit` (`OutputEmitterRef<void>`) fire in manual zoom mode only."},{heading:`pitfalls`,content:'A bare `@if` around projected content does not carry the `slot` attribute the content projection matches on —\nwrap it in an `<ng-container slot="extra-actions">` (as in the recipe above), not a bare `@if` directly around\nthe action.'},{heading:`pitfalls`,content:`Both popovers are opened with \`{ closeOnClick: false }\` deliberately — they host repeated interaction (typing
a search, clicking prev/next through entity occurrences), and a popover that closed on its first inner click
would make that unusable. If you build a similar popover yourself, remember the option; the default closes on
any click inside.`},{heading:`pitfalls`,content:`A native (auto) popover would close on a click into the field that owns it, and on a click on one of its own
tabs, which takes the focus out of the field. The panel is \`popover="manual"\` instead: it opens on the field's
focus, and the bar closes it on Escape, on a press outside the panel and the field, and when the
window loses the focus (a press inside the iframe).`},{heading:`whats-next`,content:`The full preview surface this bar is normally nested inside.`},{heading:`whats-next`,content:`The service every action here delegates to.`}],headings:[{id:`minimal-example`,content:`Minimal example`},{id:`the-find-field`,content:`The find field`},{id:`zoom-and-pages`,content:`Zoom and pages`},{id:`the-highlights-popover`,content:`The highlights popover`},{id:`recipes`,content:`Recipes`},{id:`add-an-app-specific-action`,content:`Add an app-specific action`},{id:`options`,content:`Options`},{id:`pitfalls`,content:`Pitfalls`},{id:`whats-next`,content:`What's next`}]},o=[{depth:2,url:`#minimal-example`,title:(0,n.jsx)(n.Fragment,{children:`Minimal example`})},{depth:3,url:`#the-find-field`,title:(0,n.jsx)(n.Fragment,{children:`The find field`})},{depth:3,url:`#zoom-and-pages`,title:(0,n.jsx)(n.Fragment,{children:`Zoom and pages`})},{depth:3,url:`#the-highlights-popover`,title:(0,n.jsx)(n.Fragment,{children:`The highlights popover`})},{depth:2,url:`#recipes`,title:(0,n.jsx)(n.Fragment,{children:`Recipes`})},{depth:3,url:`#add-an-app-specific-action`,title:(0,n.jsx)(n.Fragment,{children:`Add an app-specific action`})},{depth:2,url:`#options`,title:(0,n.jsx)(n.Fragment,{children:`Options`})},{depth:2,url:`#pitfalls`,title:(0,n.jsx)(n.Fragment,{children:`Pitfalls`})},{depth:2,url:`#whats-next`,title:(0,n.jsx)(n.Fragment,{children:`What's next`})}];function s(e){let t={code:`code`,h2:`h2`,h3:`h3`,p:`p`,pre:`pre`,span:`span`,strong:`strong`,...e.components},{Accordion:r,Accordions:i,Card:a,Cards:o,CodeSample:s,Lang:c,TypeTable:u}=t;return r||l(`Accordion`,!0),i||l(`Accordions`,!0),a||l(`Card`,!0),o||l(`Cards`,!0),s||l(`CodeSample`,!0),c||l(`Lang`,!0),u||l(`TypeTable`,!0),(0,n.jsxs)(n.Fragment,{children:[(0,n.jsxs)(t.p,{children:[(0,n.jsx)(t.code,{children:`<preview-actions>`}),` is the bar `,(0,n.jsx)(t.code,{children:`<preview-content>`}),` shows above its document: the "Find text…" field with its
results panel on the left; on the right the converter select, a highlights popover, the host's own actions, the
zoom buttons and the page navigation. It is everything a zoomable, searchable `,(0,n.jsx)(t.code,{children:`PreviewService`}),` needs, all in
view — when the room runs out, the right-hand group wraps under the field and stays right-aligned.`]}),`
`,(0,n.jsx)(t.h2,{id:`minimal-example`,children:`Minimal example`}),`
`,(0,n.jsx)(s,{id:`preview-actions-basic`,title:`The toolbar over a custom preview surface`,children:(0,n.jsx)(c,{value:`angular`,children:(0,n.jsx)(n.Fragment,{children:(0,n.jsx)(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-light":`#24292e`,"--shiki-dark":`#e1e4e8`,"--shiki-light-bg":`#fff`,"--shiki-dark-bg":`#24292e`},tabIndex:`0`,title:`custom-preview.component.ts`,icon:`<svg viewBox="0 0 24 24"><path d="M1.125 0C.502 0 0 .502 0 1.125v21.75C0 23.498.502 24 1.125 24h21.75c.623 0 1.125-.502 1.125-1.125V1.125C24 .502 23.498 0 22.875 0zm17.363 9.75c.612 0 1.154.037 1.627.111a6.38 6.38 0 0 1 1.306.34v2.458a3.95 3.95 0 0 0-.643-.361 5.093 5.093 0 0 0-.717-.26 5.453 5.453 0 0 0-1.426-.2c-.3 0-.573.028-.819.086a2.1 2.1 0 0 0-.623.242c-.17.104-.3.229-.393.374a.888.888 0 0 0-.14.49c0 .196.053.373.156.529.104.156.252.304.443.444s.423.276.696.41c.273.135.582.274.926.416.47.197.892.407 1.266.628.374.222.695.473.963.753.268.279.472.598.614.957.142.359.214.776.214 1.253 0 .657-.125 1.21-.373 1.656a3.033 3.033 0 0 1-1.012 1.085 4.38 4.38 0 0 1-1.487.596c-.566.12-1.163.18-1.79.18a9.916 9.916 0 0 1-1.84-.164 5.544 5.544 0 0 1-1.512-.493v-2.63a5.033 5.033 0 0 0 3.237 1.2c.333 0 .624-.03.872-.09.249-.06.456-.144.623-.25.166-.108.29-.234.373-.38a1.023 1.023 0 0 0-.074-1.089 2.12 2.12 0 0 0-.537-.5 5.597 5.597 0 0 0-.807-.444 27.72 27.72 0 0 0-1.007-.436c-.918-.383-1.602-.852-2.053-1.405-.45-.553-.676-1.222-.676-2.005 0-.614.123-1.141.369-1.582.246-.441.58-.804 1.004-1.089a4.494 4.494 0 0 1 1.47-.629 7.536 7.536 0 0 1 1.77-.201zm-15.113.188h9.563v2.166H9.506v9.646H6.789v-9.646H3.375z" fill="currentColor" /></svg>`,children:(0,n.jsxs)(t.code,{children:[(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`import`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` { Component, signal } `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`from`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:` "@angular/core"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`;`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`import`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` { PreviewActionsComponent } `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`from`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:` "@sinequa/atomic-angular"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`;`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`import`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:` type`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` { CConverter } `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`from`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:` "@sinequa/atomic-angular"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`;`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`import`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:` type`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` { PreviewData } `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`from`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:` "@sinequa/atomic"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`;`})]}),`
`,(0,n.jsx)(t.span,{className:`line`}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`@`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:`Component`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`({`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`  selector: `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`"custom-preview"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`,`})]}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`  imports: [PreviewActionsComponent],`})}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`  template: `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:"`"})]}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`    <preview-actions`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`      [previewData]="previewData()"`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`      [activeConversion]="activeConversion()"`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`      (onConversionSelect)="activeConversion.set($event)"`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`    />`})}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:"  `"}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`,`})]}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`})`})}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`export`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:` class`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:` CustomPreviewComponent`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` {`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`  protected`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:` readonly`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#E36209`,"--shiki-dark":`#FFAB70`},children:` previewData`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:` =`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:` signal`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`<`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:`PreviewData`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:` |`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#005CC5`,"--shiki-dark":`#79B8FF`},children:` undefined`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`>(`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#005CC5`,"--shiki-dark":`#79B8FF`},children:`undefined`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`);`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`  protected`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:` readonly`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#E36209`,"--shiki-dark":`#FFAB70`},children:` activeConversion`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:` =`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:` signal`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`<`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:`CConverter`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:` |`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#005CC5`,"--shiki-dark":`#79B8FF`},children:` undefined`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`>(`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#005CC5`,"--shiki-dark":`#79B8FF`},children:`undefined`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`);`})]}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`}`})})]})})})})}),`
`,(0,n.jsxs)(t.p,{children:[`Every action here reads `,(0,n.jsx)(t.code,{children:`previewData`}),` and calls straight into the injected `,(0,n.jsx)(t.code,{children:`PreviewService`}),` — nothing about
zoom or highlights needs wiring beyond passing the loaded data in. `,(0,n.jsx)(t.code,{children:`<preview-content>`}),` already does this for
you; use `,(0,n.jsx)(t.code,{children:`<preview-actions>`}),` directly only when building a preview surface of your own.`]}),`
`,(0,n.jsx)(t.h3,{id:`the-find-field`,children:`The find field`}),`
`,(0,n.jsxs)(t.p,{children:[`The field submits to `,(0,n.jsx)(t.code,{children:`SelectionStore.queryText`}),`: the preview reloads with the text highlighted in the document.
Its results panel — `,(0,n.jsx)(t.strong,{children:`Snippet`}),` (where the text matches), `,(0,n.jsx)(t.strong,{children:`Extracts`}),`, `,(0,n.jsx)(t.strong,{children:`Entities`}),`, then Labels and Similar
documents when the document has them — opens under the field as soon as it takes the focus, and closes on`]}),`
`,(0,n.jsxs)(t.p,{children:[(0,n.jsx)(`kbd`,{children:`Escape`}),` or on a press anywhere else (a click inside the document's iframe included). Emptying the field
lifts the search.`]}),`
`,(0,n.jsx)(t.h3,{id:`zoom-and-pages`,children:`Zoom and pages`}),`
`,(0,n.jsxs)(t.p,{children:[`The zoom buttons act on the iframe through `,(0,n.jsx)(t.code,{children:`PreviewService`}),`, and disable themselves at the bounds the iframe
announces. The page navigation shows only while the document has more than one page, follows the page being read
as the user scrolls, and takes the first and last page on `,(0,n.jsx)(`kbd`,{children:`Home`}),` and `,(0,n.jsx)(`kbd`,{children:`End`}),` in its field.`]}),`
`,(0,n.jsx)(t.h3,{id:`the-highlights-popover`,children:`The highlights popover`}),`
`,(0,n.jsxs)(t.p,{children:[`The highlights button opens a list of the document's highlight categories (extracts, search terms, entities…). Each row
has a round mark in the category's colour when it is on and a bare ring when it is off, its name and its count. The previous
and next arrows, which walk through the occurrences of a category in the document, take the place of the count while the
row is hovered or focused. A name that does not fit — with the arrows or without them — is cut with an ellipsis and shown
in full in a tooltip. The `,(0,n.jsx)(t.strong,{children:`Show all`}),` switch at the foot turns every category on or off at once, and reads "n of N shown"
when only some are on. The choice is kept in the user's settings.`]}),`
`,(0,n.jsxs)(t.p,{children:[`The popover stays open while the arrows are clicked. It closes on the highlights button, on `,(0,n.jsx)(`kbd`,{children:`Escape`}),`, on a
press anywhere else, and when the focus lands outside it — `,(0,n.jsx)(`kbd`,{children:`Tab`}),` from its last control onto the zoom buttons,
for instance.`]}),`
`,(0,n.jsx)(t.h2,{id:`recipes`,children:`Recipes`}),`
`,(0,n.jsx)(t.h3,{id:`add-an-app-specific-action`,children:`Add an app-specific action`}),`
`,(0,n.jsxs)(t.p,{children:[`The built-in actions (find, converter, zoom, pages, highlights) are generic to any preview — anything app-specific,
like an AI-description toggle, is projected into the `,(0,n.jsx)(t.code,{children:`extra-actions`}),` slot instead of being hard-coded here.`]}),`
`,(0,n.jsx)(s,{id:`preview-actions-extra`,title:`An AI-description toggle next to the built-in actions`,children:(0,n.jsx)(c,{value:`angular`,children:(0,n.jsx)(n.Fragment,{children:(0,n.jsx)(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-light":`#24292e`,"--shiki-dark":`#e1e4e8`,"--shiki-light-bg":`#fff`,"--shiki-dark-bg":`#24292e`},tabIndex:`0`,title:`preview-with-ai-toggle.component.ts`,icon:`<svg viewBox="0 0 24 24"><path d="M1.125 0C.502 0 0 .502 0 1.125v21.75C0 23.498.502 24 1.125 24h21.75c.623 0 1.125-.502 1.125-1.125V1.125C24 .502 23.498 0 22.875 0zm17.363 9.75c.612 0 1.154.037 1.627.111a6.38 6.38 0 0 1 1.306.34v2.458a3.95 3.95 0 0 0-.643-.361 5.093 5.093 0 0 0-.717-.26 5.453 5.453 0 0 0-1.426-.2c-.3 0-.573.028-.819.086a2.1 2.1 0 0 0-.623.242c-.17.104-.3.229-.393.374a.888.888 0 0 0-.14.49c0 .196.053.373.156.529.104.156.252.304.443.444s.423.276.696.41c.273.135.582.274.926.416.47.197.892.407 1.266.628.374.222.695.473.963.753.268.279.472.598.614.957.142.359.214.776.214 1.253 0 .657-.125 1.21-.373 1.656a3.033 3.033 0 0 1-1.012 1.085 4.38 4.38 0 0 1-1.487.596c-.566.12-1.163.18-1.79.18a9.916 9.916 0 0 1-1.84-.164 5.544 5.544 0 0 1-1.512-.493v-2.63a5.033 5.033 0 0 0 3.237 1.2c.333 0 .624-.03.872-.09.249-.06.456-.144.623-.25.166-.108.29-.234.373-.38a1.023 1.023 0 0 0-.074-1.089 2.12 2.12 0 0 0-.537-.5 5.597 5.597 0 0 0-.807-.444 27.72 27.72 0 0 0-1.007-.436c-.918-.383-1.602-.852-2.053-1.405-.45-.553-.676-1.222-.676-2.005 0-.614.123-1.141.369-1.582.246-.441.58-.804 1.004-1.089a4.494 4.494 0 0 1 1.47-.629 7.536 7.536 0 0 1 1.77-.201zm-15.113.188h9.563v2.166H9.506v9.646H6.789v-9.646H3.375z" fill="currentColor" /></svg>`,children:(0,n.jsxs)(t.code,{children:[(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`import`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` { Component, signal } `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`from`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:` "@angular/core"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`;`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`import`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` { PreviewActionsComponent } `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`from`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:` "@sinequa/atomic-angular"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`;`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`import`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:` type`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` { PreviewData } `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`from`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:` "@sinequa/atomic"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`;`})]}),`
`,(0,n.jsx)(t.span,{className:`line`}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`@`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:`Component`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`({`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`  selector: `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`"preview-with-ai-toggle"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`,`})]}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`  imports: [PreviewActionsComponent],`})}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`  template: `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:"`"})]}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`    <preview-actions [previewData]="previewData()">`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`      @if (hasAIDescription()) {`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`        <ng-container slot="extra-actions">`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`          <button variant="tertiary" scheme="neutral" [iconOnly]="true" size="md" aria-label="Toggle the AI description" (click)="toggleAIDescription()">AI</button>`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`        </ng-container>`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`      }`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`    </preview-actions>`})}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:"  `"}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`,`})]}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`})`})}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`export`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:` class`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:` PreviewWithAiToggleComponent`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` {`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`  protected`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:` readonly`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#E36209`,"--shiki-dark":`#FFAB70`},children:` previewData`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:` =`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:` signal`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`<`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:`PreviewData`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:` |`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#005CC5`,"--shiki-dark":`#79B8FF`},children:` undefined`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`>(`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#005CC5`,"--shiki-dark":`#79B8FF`},children:`undefined`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`);`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`  protected`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:` readonly`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#E36209`,"--shiki-dark":`#FFAB70`},children:` hasAIDescription`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:` =`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:` signal`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`(`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#005CC5`,"--shiki-dark":`#79B8FF`},children:`false`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`);`})]}),`
`,(0,n.jsx)(t.span,{className:`line`}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`  protected`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:` toggleAIDescription`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`()`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`:`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#005CC5`,"--shiki-dark":`#79B8FF`},children:` void`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` {`})]}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#6A737D`,"--shiki-dark":`#6A737D`},children:`    /* … */`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`  }`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`}`})})]})})})})}),`
`,(0,n.jsx)(t.h2,{id:`options`,children:`Options`}),`
`,(0,n.jsx)(u,{type:{previewData:{type:`PreviewData | undefined`,description:`Forwarded to the converter dropdown and the highlights popover.`},activeConversion:{type:`CConverter | undefined`,description:`The conversion already active upstream, so the dropdown re-syncs its selection on remount instead of resetting to the first option.`},showSearch:{type:`boolean`,default:`true`,description:`false hides the find field and its results panel entirely. Zoom and highlights stay unaffected.`},showHighlights:{type:`boolean`,default:`true`,description:`false hides the highlights popover — for a preview whose content is not the instrumented iframe.`},showPages:{type:`boolean`,default:`true`,description:`false hides the page navigation. It is hidden anyway while the document has a single page or none.`},zoomMode:{type:`"iframe" | "manual"`,default:`"iframe"`,description:`"iframe" zooms the iframe through PreviewService. "manual" is for a preview with no iframe: the buttons only emit zoomIn / zoomOut / zoomFit.`},findPanel:{type:`"popover" | "pinned"`,default:`"popover"`,description:`"pinned" is for a host that shows the results itself, beside the document: no popover, the field only submits, and a toggle at the end of the bar shows or hides the panel of the host.`},findPanelOpen:{type:`boolean (two-way)`,default:`true`,description:`In "pinned" mode, whether the panel of the host is shown. The field opens it when it takes the focus.`},canZoomIn:{type:`boolean`,default:`true`,description:`In manual zoom mode, whether zooming in can still change anything.`},canZoomOut:{type:`boolean`,default:`true`,description:`In manual zoom mode, whether zooming out can still change anything.`}}}),`
`,(0,n.jsxs)(t.p,{children:[`Outputs: `,(0,n.jsx)(t.code,{children:`onConversionSelect`}),` (`,(0,n.jsx)(t.code,{children:`OutputEmitterRef<CConverter | undefined>`}),`) forwards the converter select's pick;
`,(0,n.jsx)(t.code,{children:`zoomIn`}),`, `,(0,n.jsx)(t.code,{children:`zoomOut`}),` and `,(0,n.jsx)(t.code,{children:`zoomFit`}),` (`,(0,n.jsx)(t.code,{children:`OutputEmitterRef<void>`}),`) fire in manual zoom mode only.`]}),`
`,(0,n.jsx)(t.h2,{id:`pitfalls`,children:`Pitfalls`}),`
`,(0,n.jsxs)(i,{children:[(0,n.jsx)(r,{title:`A conditionally-projected extra action never shows up`,children:(0,n.jsxs)(t.p,{children:[`A bare `,(0,n.jsx)(t.code,{children:`@if`}),` around projected content does not carry the `,(0,n.jsx)(t.code,{children:`slot`}),` attribute the content projection matches on —
wrap it in an `,(0,n.jsx)(t.code,{children:`<ng-container slot="extra-actions">`}),` (as in the recipe above), not a bare `,(0,n.jsx)(t.code,{children:`@if`}),` directly around
the action.`]})}),(0,n.jsx)(r,{title:`The search or highlights popover closes on the first click inside it`,children:(0,n.jsxs)(t.p,{children:[`Both popovers are opened with `,(0,n.jsx)(t.code,{children:`{ closeOnClick: false }`}),` deliberately — they host repeated interaction (typing
a search, clicking prev/next through entity occurrences), and a popover that closed on its first inner click
would make that unusable. If you build a similar popover yourself, remember the option; the default closes on
any click inside.`]})}),(0,n.jsx)(r,{title:`The find panel is a manual popover, and does not light-dismiss`,children:(0,n.jsxs)(t.p,{children:[`A native (auto) popover would close on a click into the field that owns it, and on a click on one of its own
tabs, which takes the focus out of the field. The panel is `,(0,n.jsx)(t.code,{children:`popover="manual"`}),` instead: it opens on the field's
focus, and the bar closes it on `,(0,n.jsx)(`kbd`,{children:`Escape`}),`, on a press outside the panel and the field, and when the
window loses the focus (a press inside the iframe).`]})})]}),`
`,(0,n.jsx)(t.h2,{id:`whats-next`,children:`What's next`}),`
`,(0,n.jsxs)(o,{children:[(0,n.jsx)(a,{title:`Preview Content`,href:`/atomic-angular/preview/preview-content`,children:(0,n.jsx)(t.p,{children:`The full preview surface this bar is normally nested inside.`})}),(0,n.jsx)(a,{title:`Preview service`,href:`/atomic-angular/preview/preview`,children:(0,n.jsx)(t.p,{children:`The service every action here delegates to.`})})]})]})}function c(e={}){let{wrapper:t}=e.components||{};return t?(0,n.jsx)(t,{...e,children:(0,n.jsx)(s,{...e})}):s(e)}function l(e,t){throw Error(`Expected `+(t?`component`:`object`)+" `"+e+"` to be defined: you likely forgot to import, pass, or provide it.")}export{i as _markdown,c as default,r as frontmatter,a as structuredData,o as toc};