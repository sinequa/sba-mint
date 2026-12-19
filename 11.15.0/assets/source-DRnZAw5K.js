import{r as e}from"./rolldown-runtime-XKyaHtl9.js";import{t}from"./jsx-runtime-LKYXHABd.js";var n=e(t()),r={title:`Quick filters`,description:`A pill that opens the user's named sets of filters, to apply them again in one click.`,icon:`ListFilter`},i=`

\`<quick-filters>\` is a pill that opens the user's **quick filters**: named sets of filters (say "Recent PDFs" = PDF plus
the last 30 days) that one click applies again. It is made to lead a \`<filters-bar appearance="pill">\`, in its
\`filtersBarStart\` slot, and wears the same outline as the filters beside it.

## Minimal example [#minimal-example]

<CodeSample id="quick-filters-basic" title="Quick filters leading a bar of pills">
  <Lang value="angular">
    \`\`\`ts title="sample.component.ts"
    import { Component } from "@angular/core";
    import { FiltersBarComponent, QuickFiltersComponent } from "@sinequa/atomic-angular";

    @Component({
      selector: "sample-component",
      imports: [FiltersBarComponent, QuickFiltersComponent],
      template: \`
        <filters-bar appearance="pill" alignment="center">
          <quick-filters filtersBarStart appearance="pill" />
        </filters-bar>
      \`,
    })
    export class SampleComponent {}
    \`\`\`
  </Lang>
</CodeSample>

## Behaviour [#behaviour]

* A click on a quick filter **replaces** the active filters by its own, closes the popover and announces it. The list is
  searchable and each row says how many filters it holds; hovering (or focusing) a row shows them as chips in a card under it, each as the icon the application gave the aggregation of the filter (the \`icon\` of the "filters" custom JSON, as on the filter button) and the value; an aggregation without an icon keeps its name.
* A handle on the top edge of the popover (and one on the bottom edge when there is room) resizes its height, with the mouse and with the arrow keys; the height is kept while the page is open, and the popover is placed again by Floating UI (flipped, shifted) each time it opens and each time the page scrolls under it. When there is less than 240px under the pill (a short window, a 200% zoom), it covers the pill and takes the height of the viewport instead of being squeezed under it.
* The cross at the end of a row (or \`Del\` when the row has the focus) deletes the quick filter, with a toast, without applying it. Quick filters are made from the filters of the results page; this pill is where they are applied and deleted.
* The list itself is \`<quick-filters-list>\` (\`QuickFiltersListComponent\`): the same rows, hover card, cross and empty state, with no container, to be placed inline as the "Quick Filters" view of \`<filters-panel>\` does. Inputs \`searchable\`, \`deletable\` (default \`true\`) and \`emptyHint\`, outputs \`applied\` and \`deleted\`.
* They are stored in the user settings (\`UserSettingsStore.quickFilters\`), so they follow the user from one page to the other.

## Options [#options]

\`<quick-filters>\`:

<TypeTable
  type="{
  scheme: { type: &#x22;FilterScheme&#x22;, default: '&#x22;sage&#x22;', description: &#x22;Colour family of the pill.&#x22; },
  appearance: { type: '&#x22;default&#x22; | &#x22;pill&#x22;', default: '&#x22;pill&#x22;', description: &#x22;The look of the trigger.&#x22; },
  position: { type: &#x22;Placement&#x22;, default: '&#x22;bottom-start&#x22;', description: &#x22;Where the popover goes.&#x22; },
  offset: { type: &#x22;number&#x22;, default: &#x22;8&#x22;, description: &#x22;Distance in pixels between the pill and its popover.&#x22; },
  applied: { type: &#x22;OutputEmitterRef<QuickFilter>&#x22;, description: &#x22;Emitted when a click has applied a quick filter.&#x22; },
}"
/>

\`<quick-filters-list>\`:

<TypeTable
  type="{
  searchable: { type: &#x22;boolean&#x22;, default: &#x22;false&#x22;, description: &#x22;Shows a field that narrows the list by name, once there is something to narrow.&#x22; },
  deletable: { type: &#x22;boolean&#x22;, default: &#x22;true&#x22;, description: &#x22;Shows the cross (and enables Del) that deletes a quick filter.&#x22; },
  emptyHint: { type: &#x22;string | undefined&#x22;, description: &#x22;Text shown when there is no quick filter.&#x22; },
  applied: { type: &#x22;OutputEmitterRef<QuickFilter>&#x22;, description: &#x22;Emitted with the quick filter a click has just applied.&#x22; },
  deleted: { type: &#x22;OutputEmitterRef<QuickFilter>&#x22;, description: &#x22;Emitted when a quick filter has been deleted.&#x22; },
}"
/>

Translations come from the \`quick-filters\` scope (\`en\`, \`fr\`, \`de\`).
`,a={contents:[{heading:void 0,content:'`<quick-filters>` is a pill that opens the user\'s **quick filters**: named sets of filters (say "Recent PDFs" = PDF plus\nthe last 30 days) that one click applies again. It is made to lead a `<filters-bar appearance="pill">`, in its\n`filtersBarStart` slot, and wears the same outline as the filters beside it.'},{heading:`behaviour`,content:'A click on a quick filter **replaces** the active filters by its own, closes the popover and announces it. The list is\nsearchable and each row says how many filters it holds; hovering (or focusing) a row shows them as chips in a card under it, each as the icon the application gave the aggregation of the filter (the `icon` of the "filters" custom JSON, as on the filter button) and the value; an aggregation without an icon keeps its name.'},{heading:`behaviour`,content:`A handle on the top edge of the popover (and one on the bottom edge when there is room) resizes its height, with the mouse and with the arrow keys; the height is kept while the page is open, and the popover is placed again by Floating UI (flipped, shifted) each time it opens and each time the page scrolls under it. When there is less than 240px under the pill (a short window, a 200% zoom), it covers the pill and takes the height of the viewport instead of being squeezed under it.`},{heading:`behaviour`,content:"The cross at the end of a row (or `Del` when the row has the focus) deletes the quick filter, with a toast, without applying it. Quick filters are made from the filters of the results page; this pill is where they are applied and deleted."},{heading:`behaviour`,content:'The list itself is `<quick-filters-list>` (`QuickFiltersListComponent`): the same rows, hover card, cross and empty state, with no container, to be placed inline as the "Quick Filters" view of `<filters-panel>` does. Inputs `searchable`, `deletable` (default `true`) and `emptyHint`, outputs `applied` and `deleted`.'},{heading:`behaviour`,content:"They are stored in the user settings (`UserSettingsStore.quickFilters`), so they follow the user from one page to the other."},{heading:`options`,content:"`<quick-filters>`:"},{heading:`options`,content:`<TypeTable
  type="{
  scheme: { type: &#x22;FilterScheme&#x22;, default: '&#x22;sage&#x22;', description: &#x22;Colour family of the pill.&#x22; },
  appearance: { type: '&#x22;default&#x22; | &#x22;pill&#x22;', default: '&#x22;pill&#x22;', description: &#x22;The look of the trigger.&#x22; },
  position: { type: &#x22;Placement&#x22;, default: '&#x22;bottom-start&#x22;', description: &#x22;Where the popover goes.&#x22; },
  offset: { type: &#x22;number&#x22;, default: &#x22;8&#x22;, description: &#x22;Distance in pixels between the pill and its popover.&#x22; },
  applied: { type: &#x22;OutputEmitterRef<QuickFilter>&#x22;, description: &#x22;Emitted when a click has applied a quick filter.&#x22; },
}"
/>`},{heading:`options`,content:"`<quick-filters-list>`:"},{heading:`options`,content:`<TypeTable
  type="{
  searchable: { type: &#x22;boolean&#x22;, default: &#x22;false&#x22;, description: &#x22;Shows a field that narrows the list by name, once there is something to narrow.&#x22; },
  deletable: { type: &#x22;boolean&#x22;, default: &#x22;true&#x22;, description: &#x22;Shows the cross (and enables Del) that deletes a quick filter.&#x22; },
  emptyHint: { type: &#x22;string | undefined&#x22;, description: &#x22;Text shown when there is no quick filter.&#x22; },
  applied: { type: &#x22;OutputEmitterRef<QuickFilter>&#x22;, description: &#x22;Emitted with the quick filter a click has just applied.&#x22; },
  deleted: { type: &#x22;OutputEmitterRef<QuickFilter>&#x22;, description: &#x22;Emitted when a quick filter has been deleted.&#x22; },
}"
/>`},{heading:`options`,content:"Translations come from the `quick-filters` scope (`en`, `fr`, `de`)."}],headings:[{id:`minimal-example`,content:`Minimal example`},{id:`behaviour`,content:`Behaviour`},{id:`options`,content:`Options`}]},o=[{depth:2,url:`#minimal-example`,title:(0,n.jsx)(n.Fragment,{children:`Minimal example`})},{depth:2,url:`#behaviour`,title:(0,n.jsx)(n.Fragment,{children:`Behaviour`})},{depth:2,url:`#options`,title:(0,n.jsx)(n.Fragment,{children:`Options`})}];function s(e){let t={code:`code`,h2:`h2`,li:`li`,p:`p`,pre:`pre`,span:`span`,strong:`strong`,ul:`ul`,...e.components},{CodeSample:r,Lang:i,TypeTable:a}=t;return r||l(`CodeSample`,!0),i||l(`Lang`,!0),a||l(`TypeTable`,!0),(0,n.jsxs)(n.Fragment,{children:[(0,n.jsxs)(t.p,{children:[(0,n.jsx)(t.code,{children:`<quick-filters>`}),` is a pill that opens the user's `,(0,n.jsx)(t.strong,{children:`quick filters`}),`: named sets of filters (say "Recent PDFs" = PDF plus
the last 30 days) that one click applies again. It is made to lead a `,(0,n.jsx)(t.code,{children:`<filters-bar appearance="pill">`}),`, in its
`,(0,n.jsx)(t.code,{children:`filtersBarStart`}),` slot, and wears the same outline as the filters beside it.`]}),`
`,(0,n.jsx)(t.h2,{id:`minimal-example`,children:`Minimal example`}),`
`,(0,n.jsx)(r,{id:`quick-filters-basic`,title:`Quick filters leading a bar of pills`,children:(0,n.jsx)(i,{value:`angular`,children:(0,n.jsx)(n.Fragment,{children:(0,n.jsx)(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-light":`#24292e`,"--shiki-dark":`#e1e4e8`,"--shiki-light-bg":`#fff`,"--shiki-dark-bg":`#24292e`},tabIndex:`0`,title:`sample.component.ts`,icon:`<svg viewBox="0 0 24 24"><path d="M1.125 0C.502 0 0 .502 0 1.125v21.75C0 23.498.502 24 1.125 24h21.75c.623 0 1.125-.502 1.125-1.125V1.125C24 .502 23.498 0 22.875 0zm17.363 9.75c.612 0 1.154.037 1.627.111a6.38 6.38 0 0 1 1.306.34v2.458a3.95 3.95 0 0 0-.643-.361 5.093 5.093 0 0 0-.717-.26 5.453 5.453 0 0 0-1.426-.2c-.3 0-.573.028-.819.086a2.1 2.1 0 0 0-.623.242c-.17.104-.3.229-.393.374a.888.888 0 0 0-.14.49c0 .196.053.373.156.529.104.156.252.304.443.444s.423.276.696.41c.273.135.582.274.926.416.47.197.892.407 1.266.628.374.222.695.473.963.753.268.279.472.598.614.957.142.359.214.776.214 1.253 0 .657-.125 1.21-.373 1.656a3.033 3.033 0 0 1-1.012 1.085 4.38 4.38 0 0 1-1.487.596c-.566.12-1.163.18-1.79.18a9.916 9.916 0 0 1-1.84-.164 5.544 5.544 0 0 1-1.512-.493v-2.63a5.033 5.033 0 0 0 3.237 1.2c.333 0 .624-.03.872-.09.249-.06.456-.144.623-.25.166-.108.29-.234.373-.38a1.023 1.023 0 0 0-.074-1.089 2.12 2.12 0 0 0-.537-.5 5.597 5.597 0 0 0-.807-.444 27.72 27.72 0 0 0-1.007-.436c-.918-.383-1.602-.852-2.053-1.405-.45-.553-.676-1.222-.676-2.005 0-.614.123-1.141.369-1.582.246-.441.58-.804 1.004-1.089a4.494 4.494 0 0 1 1.47-.629 7.536 7.536 0 0 1 1.77-.201zm-15.113.188h9.563v2.166H9.506v9.646H6.789v-9.646H3.375z" fill="currentColor" /></svg>`,children:(0,n.jsxs)(t.code,{children:[(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`import`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` { Component } `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`from`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:` "@angular/core"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`;`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`import`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` { FiltersBarComponent, QuickFiltersComponent } `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`from`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:` "@sinequa/atomic-angular"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`;`})]}),`
`,(0,n.jsx)(t.span,{className:`line`}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`@`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:`Component`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`({`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`  selector: `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`"sample-component"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`,`})]}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`  imports: [FiltersBarComponent, QuickFiltersComponent],`})}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`  template: `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:"`"})]}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`    <filters-bar appearance="pill" alignment="center">`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`      <quick-filters filtersBarStart appearance="pill" />`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`    </filters-bar>`})}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:"  `"}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`,`})]}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`})`})}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`export`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:` class`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:` SampleComponent`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` {}`})]})]})})})})}),`
`,(0,n.jsx)(t.h2,{id:`behaviour`,children:`Behaviour`}),`
`,(0,n.jsxs)(t.ul,{children:[`
`,(0,n.jsxs)(t.li,{children:[`A click on a quick filter `,(0,n.jsx)(t.strong,{children:`replaces`}),` the active filters by its own, closes the popover and announces it. The list is
searchable and each row says how many filters it holds; hovering (or focusing) a row shows them as chips in a card under it, each as the icon the application gave the aggregation of the filter (the `,(0,n.jsx)(t.code,{children:`icon`}),` of the "filters" custom JSON, as on the filter button) and the value; an aggregation without an icon keeps its name.`]}),`
`,(0,n.jsx)(t.li,{children:`A handle on the top edge of the popover (and one on the bottom edge when there is room) resizes its height, with the mouse and with the arrow keys; the height is kept while the page is open, and the popover is placed again by Floating UI (flipped, shifted) each time it opens and each time the page scrolls under it. When there is less than 240px under the pill (a short window, a 200% zoom), it covers the pill and takes the height of the viewport instead of being squeezed under it.`}),`
`,(0,n.jsxs)(t.li,{children:[`The cross at the end of a row (or `,(0,n.jsx)(t.code,{children:`Del`}),` when the row has the focus) deletes the quick filter, with a toast, without applying it. Quick filters are made from the filters of the results page; this pill is where they are applied and deleted.`]}),`
`,(0,n.jsxs)(t.li,{children:[`The list itself is `,(0,n.jsx)(t.code,{children:`<quick-filters-list>`}),` (`,(0,n.jsx)(t.code,{children:`QuickFiltersListComponent`}),`): the same rows, hover card, cross and empty state, with no container, to be placed inline as the "Quick Filters" view of `,(0,n.jsx)(t.code,{children:`<filters-panel>`}),` does. Inputs `,(0,n.jsx)(t.code,{children:`searchable`}),`, `,(0,n.jsx)(t.code,{children:`deletable`}),` (default `,(0,n.jsx)(t.code,{children:`true`}),`) and `,(0,n.jsx)(t.code,{children:`emptyHint`}),`, outputs `,(0,n.jsx)(t.code,{children:`applied`}),` and `,(0,n.jsx)(t.code,{children:`deleted`}),`.`]}),`
`,(0,n.jsxs)(t.li,{children:[`They are stored in the user settings (`,(0,n.jsx)(t.code,{children:`UserSettingsStore.quickFilters`}),`), so they follow the user from one page to the other.`]}),`
`]}),`
`,(0,n.jsx)(t.h2,{id:`options`,children:`Options`}),`
`,(0,n.jsxs)(t.p,{children:[(0,n.jsx)(t.code,{children:`<quick-filters>`}),`:`]}),`
`,(0,n.jsx)(a,{type:{scheme:{type:`FilterScheme`,default:`"sage"`,description:`Colour family of the pill.`},appearance:{type:`"default" | "pill"`,default:`"pill"`,description:`The look of the trigger.`},position:{type:`Placement`,default:`"bottom-start"`,description:`Where the popover goes.`},offset:{type:`number`,default:`8`,description:`Distance in pixels between the pill and its popover.`},applied:{type:`OutputEmitterRef<QuickFilter>`,description:`Emitted when a click has applied a quick filter.`}}}),`
`,(0,n.jsxs)(t.p,{children:[(0,n.jsx)(t.code,{children:`<quick-filters-list>`}),`:`]}),`
`,(0,n.jsx)(a,{type:{searchable:{type:`boolean`,default:`false`,description:`Shows a field that narrows the list by name, once there is something to narrow.`},deletable:{type:`boolean`,default:`true`,description:`Shows the cross (and enables Del) that deletes a quick filter.`},emptyHint:{type:`string | undefined`,description:`Text shown when there is no quick filter.`},applied:{type:`OutputEmitterRef<QuickFilter>`,description:`Emitted with the quick filter a click has just applied.`},deleted:{type:`OutputEmitterRef<QuickFilter>`,description:`Emitted when a quick filter has been deleted.`}}}),`
`,(0,n.jsxs)(t.p,{children:[`Translations come from the `,(0,n.jsx)(t.code,{children:`quick-filters`}),` scope (`,(0,n.jsx)(t.code,{children:`en`}),`, `,(0,n.jsx)(t.code,{children:`fr`}),`, `,(0,n.jsx)(t.code,{children:`de`}),`).`]})]})}function c(e={}){let{wrapper:t}=e.components||{};return t?(0,n.jsx)(t,{...e,children:(0,n.jsx)(s,{...e})}):s(e)}function l(e,t){throw Error(`Expected `+(t?`component`:`object`)+" `"+e+"` to be defined: you likely forgot to import, pass, or provide it.")}export{i as _markdown,c as default,r as frontmatter,a as structuredData,o as toc};