import{r as e}from"./rolldown-runtime-XKyaHtl9.js";import{t}from"./jsx-runtime-LKYXHABd.js";var n=e(t()),r={title:`Filters panel`,description:`The filters column of a search page in one piece — facets with a search field, and the user's quick filters.`,icon:`PanelLeftOpen`},i=`

\`<filters-panel>\` is the content of the filters column of a search page: a header with a close button, a switch between two
views, and the view itself. It holds the [Aside filters](/atomic-angular/filters/aside-filters) and the [Quick filters](/atomic-angular/filters/quick-filters) of the
user, which it drives from the same stores as they do: nothing to wire but the count of documents and what to do on close.

The panel is the content only. It fills the height it is given and scrolls inside; whether it is a column next to the results,
an overlay or a sheet, and the card around it, belong to the page.

## Minimal example [#minimal-example]

<CodeSample id="filters-panel-basic" title="A filters column">
  <Lang value="angular">
    \`\`\`ts title="sample.component.ts"
    import { Component, signal } from "@angular/core";
    import { FiltersPanelComponent } from "@sinequa/atomic-angular";

    @Component({
      selector: "sample-component",
      imports: [FiltersPanelComponent],
      template: \`
        @if (open()) {
          <aside class="h-96 w-80">
            <filters-panel [documentCount]="1060" (closed)="open.set(false)" />
          </aside>
        }
      \`,
    })
    export class SampleComponent {
      readonly open = signal(true);
    }
    \`\`\`
  </Lang>
</CodeSample>

## The two views [#the-two-views]

**All** shows the facets of the search through \`<aside-filters>\`. Unlike a bare \`<aside-filters>\`, the panel does **not** apply the \`position\`
rule of the \`filters\` configuration (LexiQ has no left/right notion): every configured facet the user is authorized to see is listed,
except the ones the administrator marked \`hidden\`.

\`includeFilters\` and \`excludeFilters\` trim that list by facet \`name\` (\`excludeFilters\` wins when a name is in both). They start from
the panel's own list, so \`includeFilters=['Geo']\` shows \`Geo\` even when its \`position\` is \`right\`. This differs from the same two
inputs on \`<aside-filters>\`, which narrow the \`position\`-driven list and can only restrict it (see [Aside filters](/atomic-angular/filters/aside-filters)).
The panel hands \`<aside-filters>\` an explicit list of names, so the two inputs are applied by the panel itself, not relayed.
The field above narrows them by name; with no match, a message replaces them. Under the field, a bar holds the count of documents
and **Save as Quick Filter**, which opens a card under the button asking for a name and saves the filters applied at that moment.
The button is disabled while no filter is applied. \`Escape\` closes the card only, and the focus goes back to the button.

**Quick Filters** is the list of the [Quick filters](/atomic-angular/filters/quick-filters) pill, inline (\`<quick-filters-list>\`), one line each:

* a click **replaces all the applied filters** by the quick filter's own, and keeps the rest of the query — the text above all;
* hovering (or focusing) a line shows its filters as chips in a card; \`Escape\` closes the card before anything else;
* the cross, shown when the line is hovered or holds the focus (and \`Del\` on the line), deletes the quick filter and says so with a toast;
* with none saved, the empty state says how to make one.

## Options [#options]

<TypeTable
  type="{
  documentCount: {
    type: &#x22;number&#x22;,
    default: &#x22;0&#x22;,
    description: &#x22;How many documents the search found: the count under the field, written with the number format of the interface language. The panel does not run the search.&#x22;,
  },
  includeFilters: {
    type: &#x22;string[]&#x22;,
    default: &#x22;[]&#x22;,
    description: &#x22;Names of the facets to show, e.g. ['Geo', 'Authors']: the others are hidden. Empty shows every facet the user may see. Same semantics as includeFilters of the filters bar.&#x22;,
  },
  excludeFilters: {
    type: &#x22;string[]&#x22;,
    default: &#x22;[]&#x22;,
    description: &#x22;Names of the facets to hide. Wins over includeFilters when a name is in both.&#x22;,
  },
  closed: {
    type: &#x22;output<void>&#x22;,
    description: &#x22;Emitted when the user presses the close button of the header. Closing is the host's: it decides how the panel is shown.&#x22;,
  },
}"
/>

## Pitfalls [#pitfalls]

<Accordions>
  <Accordion title="The panel is empty or has no height">
    It fills \`100%\` of its parent and scrolls inside, so the parent needs a height (a fixed one, or a flex/grid cell that has one).
    The host element is \`display: block\` with \`min-height: 0\` for the same reason.
  </Accordion>

  <Accordion title="Save as Quick Filter is disabled">
    By design while no filter is applied: a quick filter with no filter would apply nothing. The count it checks is that of the
    values of the query's filters (\`QueryParamsStore.filters()\`), a group being counted through the filters it holds.
  </Accordion>

  <Accordion title="Quick filters do not appear or are not saved">
    They live in the user settings (\`UserSettingsStore\`), loaded with the application. The save fails silently for the panel when the
    store refuses it (no name, or the request failed); the card then stays open.
  </Accordion>
</Accordions>

## What's next [#whats-next]

<Cards>
  <Card title="Aside filters" href="/atomic-angular/filters/aside-filters">
    The facets of the "All" view, usable on their own.
  </Card>

  <Card title="Quick filters" href="/atomic-angular/filters/quick-filters">
    The pill version of the user's quick filters.
  </Card>

  <Card title="Applied filters" href="/atomic-angular/filters/applied-filters">
    The chips of the filters in use, usually above the results.
  </Card>
</Cards>
`,a={contents:[{heading:void 0,content:`\`<filters-panel>\` is the content of the filters column of a search page: a header with a close button, a switch between two
views, and the view itself. It holds the Aside filters and the Quick filters of the
user, which it drives from the same stores as they do: nothing to wire but the count of documents and what to do on close.`},{heading:void 0,content:`The panel is the content only. It fills the height it is given and scrolls inside; whether it is a column next to the results,
an overlay or a sheet, and the card around it, belong to the page.`},{heading:`the-two-views`,content:"**All** shows the facets of the search through `<aside-filters>`. Unlike a bare `<aside-filters>`, the panel does **not** apply the `position`\nrule of the `filters` configuration (LexiQ has no left/right notion): every configured facet the user is authorized to see is listed,\nexcept the ones the administrator marked `hidden`."},{heading:`the-two-views`,content:"`includeFilters` and `excludeFilters` trim that list by facet `name` (`excludeFilters` wins when a name is in both). They start from\nthe panel's own list, so `includeFilters=['Geo']` shows `Geo` even when its `position` is `right`. This differs from the same two\ninputs on `<aside-filters>`, which narrow the `position`-driven list and can only restrict it (see Aside filters).\nThe panel hands `<aside-filters>` an explicit list of names, so the two inputs are applied by the panel itself, not relayed.\nThe field above narrows them by name; with no match, a message replaces them. Under the field, a bar holds the count of documents\nand **Save as Quick Filter**, which opens a card under the button asking for a name and saves the filters applied at that moment.\nThe button is disabled while no filter is applied. `Escape` closes the card only, and the focus goes back to the button."},{heading:`the-two-views`,content:"**Quick Filters** is the list of the Quick filters pill, inline (`<quick-filters-list>`), one line each:"},{heading:`the-two-views`,content:`a click **replaces all the applied filters** by the quick filter's own, and keeps the rest of the query — the text above all;`},{heading:`the-two-views`,content:"hovering (or focusing) a line shows its filters as chips in a card; `Escape` closes the card before anything else;"},{heading:`the-two-views`,content:"the cross, shown when the line is hovered or holds the focus (and `Del` on the line), deletes the quick filter and says so with a toast;"},{heading:`the-two-views`,content:`with none saved, the empty state says how to make one.`},{heading:`options`,content:`<TypeTable
  type="{
  documentCount: {
    type: &#x22;number&#x22;,
    default: &#x22;0&#x22;,
    description: &#x22;How many documents the search found: the count under the field, written with the number format of the interface language. The panel does not run the search.&#x22;,
  },
  includeFilters: {
    type: &#x22;string[]&#x22;,
    default: &#x22;[]&#x22;,
    description: &#x22;Names of the facets to show, e.g. ['Geo', 'Authors']: the others are hidden. Empty shows every facet the user may see. Same semantics as includeFilters of the filters bar.&#x22;,
  },
  excludeFilters: {
    type: &#x22;string[]&#x22;,
    default: &#x22;[]&#x22;,
    description: &#x22;Names of the facets to hide. Wins over includeFilters when a name is in both.&#x22;,
  },
  closed: {
    type: &#x22;output<void>&#x22;,
    description: &#x22;Emitted when the user presses the close button of the header. Closing is the host's: it decides how the panel is shown.&#x22;,
  },
}"
/>`},{heading:`pitfalls`,content:"It fills `100%` of its parent and scrolls inside, so the parent needs a height (a fixed one, or a flex/grid cell that has one).\nThe host element is `display: block` with `min-height: 0` for the same reason."},{heading:`pitfalls`,content:"By design while no filter is applied: a quick filter with no filter would apply nothing. The count it checks is that of the\nvalues of the query's filters (`QueryParamsStore.filters()`), a group being counted through the filters it holds."},{heading:`pitfalls`,content:"They live in the user settings (`UserSettingsStore`), loaded with the application. The save fails silently for the panel when the\nstore refuses it (no name, or the request failed); the card then stays open."},{heading:`whats-next`,content:`The facets of the "All" view, usable on their own.`},{heading:`whats-next`,content:`The pill version of the user's quick filters.`},{heading:`whats-next`,content:`The chips of the filters in use, usually above the results.`}],headings:[{id:`minimal-example`,content:`Minimal example`},{id:`the-two-views`,content:`The two views`},{id:`options`,content:`Options`},{id:`pitfalls`,content:`Pitfalls`},{id:`whats-next`,content:`What's next`}]},o=[{depth:2,url:`#minimal-example`,title:(0,n.jsx)(n.Fragment,{children:`Minimal example`})},{depth:2,url:`#the-two-views`,title:(0,n.jsx)(n.Fragment,{children:`The two views`})},{depth:2,url:`#options`,title:(0,n.jsx)(n.Fragment,{children:`Options`})},{depth:2,url:`#pitfalls`,title:(0,n.jsx)(n.Fragment,{children:`Pitfalls`})},{depth:2,url:`#whats-next`,title:(0,n.jsx)(n.Fragment,{children:`What's next`})}];function s(e){let t={a:`a`,code:`code`,h2:`h2`,li:`li`,p:`p`,pre:`pre`,span:`span`,strong:`strong`,ul:`ul`,...e.components},{Accordion:r,Accordions:i,Card:a,Cards:o,CodeSample:s,Lang:c,TypeTable:u}=t;return r||l(`Accordion`,!0),i||l(`Accordions`,!0),a||l(`Card`,!0),o||l(`Cards`,!0),s||l(`CodeSample`,!0),c||l(`Lang`,!0),u||l(`TypeTable`,!0),(0,n.jsxs)(n.Fragment,{children:[(0,n.jsxs)(t.p,{children:[(0,n.jsx)(t.code,{children:`<filters-panel>`}),` is the content of the filters column of a search page: a header with a close button, a switch between two
views, and the view itself. It holds the `,(0,n.jsx)(t.a,{href:`/atomic-angular/filters/aside-filters`,children:`Aside filters`}),` and the `,(0,n.jsx)(t.a,{href:`/atomic-angular/filters/quick-filters`,children:`Quick filters`}),` of the
user, which it drives from the same stores as they do: nothing to wire but the count of documents and what to do on close.`]}),`
`,(0,n.jsx)(t.p,{children:`The panel is the content only. It fills the height it is given and scrolls inside; whether it is a column next to the results,
an overlay or a sheet, and the card around it, belong to the page.`}),`
`,(0,n.jsx)(t.h2,{id:`minimal-example`,children:`Minimal example`}),`
`,(0,n.jsx)(s,{id:`filters-panel-basic`,title:`A filters column`,children:(0,n.jsx)(c,{value:`angular`,children:(0,n.jsx)(n.Fragment,{children:(0,n.jsx)(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-light":`#24292e`,"--shiki-dark":`#e1e4e8`,"--shiki-light-bg":`#fff`,"--shiki-dark-bg":`#24292e`},tabIndex:`0`,title:`sample.component.ts`,icon:`<svg viewBox="0 0 24 24"><path d="M1.125 0C.502 0 0 .502 0 1.125v21.75C0 23.498.502 24 1.125 24h21.75c.623 0 1.125-.502 1.125-1.125V1.125C24 .502 23.498 0 22.875 0zm17.363 9.75c.612 0 1.154.037 1.627.111a6.38 6.38 0 0 1 1.306.34v2.458a3.95 3.95 0 0 0-.643-.361 5.093 5.093 0 0 0-.717-.26 5.453 5.453 0 0 0-1.426-.2c-.3 0-.573.028-.819.086a2.1 2.1 0 0 0-.623.242c-.17.104-.3.229-.393.374a.888.888 0 0 0-.14.49c0 .196.053.373.156.529.104.156.252.304.443.444s.423.276.696.41c.273.135.582.274.926.416.47.197.892.407 1.266.628.374.222.695.473.963.753.268.279.472.598.614.957.142.359.214.776.214 1.253 0 .657-.125 1.21-.373 1.656a3.033 3.033 0 0 1-1.012 1.085 4.38 4.38 0 0 1-1.487.596c-.566.12-1.163.18-1.79.18a9.916 9.916 0 0 1-1.84-.164 5.544 5.544 0 0 1-1.512-.493v-2.63a5.033 5.033 0 0 0 3.237 1.2c.333 0 .624-.03.872-.09.249-.06.456-.144.623-.25.166-.108.29-.234.373-.38a1.023 1.023 0 0 0-.074-1.089 2.12 2.12 0 0 0-.537-.5 5.597 5.597 0 0 0-.807-.444 27.72 27.72 0 0 0-1.007-.436c-.918-.383-1.602-.852-2.053-1.405-.45-.553-.676-1.222-.676-2.005 0-.614.123-1.141.369-1.582.246-.441.58-.804 1.004-1.089a4.494 4.494 0 0 1 1.47-.629 7.536 7.536 0 0 1 1.77-.201zm-15.113.188h9.563v2.166H9.506v9.646H6.789v-9.646H3.375z" fill="currentColor" /></svg>`,children:(0,n.jsxs)(t.code,{children:[(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`import`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` { Component, signal } `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`from`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:` "@angular/core"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`;`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`import`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` { FiltersPanelComponent } `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`from`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:` "@sinequa/atomic-angular"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`;`})]}),`
`,(0,n.jsx)(t.span,{className:`line`}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`@`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:`Component`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`({`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`  selector: `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`"sample-component"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`,`})]}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`  imports: [FiltersPanelComponent],`})}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`  template: `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:"`"})]}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`    @if (open()) {`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`      <aside class="h-96 w-80">`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`        <filters-panel [documentCount]="1060" (closed)="open.set(false)" />`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`      </aside>`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`    }`})}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:"  `"}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`,`})]}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`})`})}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`export`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:` class`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:` SampleComponent`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` {`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`  readonly`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#E36209`,"--shiki-dark":`#FFAB70`},children:` open`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:` =`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:` signal`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`(`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#005CC5`,"--shiki-dark":`#79B8FF`},children:`true`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`);`})]}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`}`})})]})})})})}),`
`,(0,n.jsx)(t.h2,{id:`the-two-views`,children:`The two views`}),`
`,(0,n.jsxs)(t.p,{children:[(0,n.jsx)(t.strong,{children:`All`}),` shows the facets of the search through `,(0,n.jsx)(t.code,{children:`<aside-filters>`}),`. Unlike a bare `,(0,n.jsx)(t.code,{children:`<aside-filters>`}),`, the panel does `,(0,n.jsx)(t.strong,{children:`not`}),` apply the `,(0,n.jsx)(t.code,{children:`position`}),`
rule of the `,(0,n.jsx)(t.code,{children:`filters`}),` configuration (LexiQ has no left/right notion): every configured facet the user is authorized to see is listed,
except the ones the administrator marked `,(0,n.jsx)(t.code,{children:`hidden`}),`.`]}),`
`,(0,n.jsxs)(t.p,{children:[(0,n.jsx)(t.code,{children:`includeFilters`}),` and `,(0,n.jsx)(t.code,{children:`excludeFilters`}),` trim that list by facet `,(0,n.jsx)(t.code,{children:`name`}),` (`,(0,n.jsx)(t.code,{children:`excludeFilters`}),` wins when a name is in both). They start from
the panel's own list, so `,(0,n.jsx)(t.code,{children:`includeFilters=['Geo']`}),` shows `,(0,n.jsx)(t.code,{children:`Geo`}),` even when its `,(0,n.jsx)(t.code,{children:`position`}),` is `,(0,n.jsx)(t.code,{children:`right`}),`. This differs from the same two
inputs on `,(0,n.jsx)(t.code,{children:`<aside-filters>`}),`, which narrow the `,(0,n.jsx)(t.code,{children:`position`}),`-driven list and can only restrict it (see `,(0,n.jsx)(t.a,{href:`/atomic-angular/filters/aside-filters`,children:`Aside filters`}),`).
The panel hands `,(0,n.jsx)(t.code,{children:`<aside-filters>`}),` an explicit list of names, so the two inputs are applied by the panel itself, not relayed.
The field above narrows them by name; with no match, a message replaces them. Under the field, a bar holds the count of documents
and `,(0,n.jsx)(t.strong,{children:`Save as Quick Filter`}),`, which opens a card under the button asking for a name and saves the filters applied at that moment.
The button is disabled while no filter is applied. `,(0,n.jsx)(t.code,{children:`Escape`}),` closes the card only, and the focus goes back to the button.`]}),`
`,(0,n.jsxs)(t.p,{children:[(0,n.jsx)(t.strong,{children:`Quick Filters`}),` is the list of the `,(0,n.jsx)(t.a,{href:`/atomic-angular/filters/quick-filters`,children:`Quick filters`}),` pill, inline (`,(0,n.jsx)(t.code,{children:`<quick-filters-list>`}),`), one line each:`]}),`
`,(0,n.jsxs)(t.ul,{children:[`
`,(0,n.jsxs)(t.li,{children:[`a click `,(0,n.jsx)(t.strong,{children:`replaces all the applied filters`}),` by the quick filter's own, and keeps the rest of the query — the text above all;`]}),`
`,(0,n.jsxs)(t.li,{children:[`hovering (or focusing) a line shows its filters as chips in a card; `,(0,n.jsx)(t.code,{children:`Escape`}),` closes the card before anything else;`]}),`
`,(0,n.jsxs)(t.li,{children:[`the cross, shown when the line is hovered or holds the focus (and `,(0,n.jsx)(t.code,{children:`Del`}),` on the line), deletes the quick filter and says so with a toast;`]}),`
`,(0,n.jsx)(t.li,{children:`with none saved, the empty state says how to make one.`}),`
`]}),`
`,(0,n.jsx)(t.h2,{id:`options`,children:`Options`}),`
`,(0,n.jsx)(u,{type:{documentCount:{type:`number`,default:`0`,description:`How many documents the search found: the count under the field, written with the number format of the interface language. The panel does not run the search.`},includeFilters:{type:`string[]`,default:`[]`,description:`Names of the facets to show, e.g. ['Geo', 'Authors']: the others are hidden. Empty shows every facet the user may see. Same semantics as includeFilters of the filters bar.`},excludeFilters:{type:`string[]`,default:`[]`,description:`Names of the facets to hide. Wins over includeFilters when a name is in both.`},closed:{type:`output<void>`,description:`Emitted when the user presses the close button of the header. Closing is the host's: it decides how the panel is shown.`}}}),`
`,(0,n.jsx)(t.h2,{id:`pitfalls`,children:`Pitfalls`}),`
`,(0,n.jsxs)(i,{children:[(0,n.jsx)(r,{title:`The panel is empty or has no height`,children:(0,n.jsxs)(t.p,{children:[`It fills `,(0,n.jsx)(t.code,{children:`100%`}),` of its parent and scrolls inside, so the parent needs a height (a fixed one, or a flex/grid cell that has one).
The host element is `,(0,n.jsx)(t.code,{children:`display: block`}),` with `,(0,n.jsx)(t.code,{children:`min-height: 0`}),` for the same reason.`]})}),(0,n.jsx)(r,{title:`Save as Quick Filter is disabled`,children:(0,n.jsxs)(t.p,{children:[`By design while no filter is applied: a quick filter with no filter would apply nothing. The count it checks is that of the
values of the query's filters (`,(0,n.jsx)(t.code,{children:`QueryParamsStore.filters()`}),`), a group being counted through the filters it holds.`]})}),(0,n.jsx)(r,{title:`Quick filters do not appear or are not saved`,children:(0,n.jsxs)(t.p,{children:[`They live in the user settings (`,(0,n.jsx)(t.code,{children:`UserSettingsStore`}),`), loaded with the application. The save fails silently for the panel when the
store refuses it (no name, or the request failed); the card then stays open.`]})})]}),`
`,(0,n.jsx)(t.h2,{id:`whats-next`,children:`What's next`}),`
`,(0,n.jsxs)(o,{children:[(0,n.jsx)(a,{title:`Aside filters`,href:`/atomic-angular/filters/aside-filters`,children:(0,n.jsx)(t.p,{children:`The facets of the "All" view, usable on their own.`})}),(0,n.jsx)(a,{title:`Quick filters`,href:`/atomic-angular/filters/quick-filters`,children:(0,n.jsx)(t.p,{children:`The pill version of the user's quick filters.`})}),(0,n.jsx)(a,{title:`Applied filters`,href:`/atomic-angular/filters/applied-filters`,children:(0,n.jsx)(t.p,{children:`The chips of the filters in use, usually above the results.`})})]})]})}function c(e={}){let{wrapper:t}=e.components||{};return t?(0,n.jsx)(t,{...e,children:(0,n.jsx)(s,{...e})}):s(e)}function l(e,t){throw Error(`Expected `+(t?`component`:`object`)+" `"+e+"` to be defined: you likely forgot to import, pass, or provide it.")}export{i as _markdown,c as default,r as frontmatter,a as structuredData,o as toc};