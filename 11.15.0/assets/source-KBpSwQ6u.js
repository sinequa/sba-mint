import{r as e}from"./rolldown-runtime-XKyaHtl9.js";import{t}from"./jsx-runtime-LKYXHABd.js";var n=e(t()),r={title:`Resizable`,description:`Lay a row or column of panels out and let the user move the boundary between two of them, by dragging or by arrowing the handle.`,icon:`GripVertical`},i=`

\`ResizablePanelGroup\` lays a row (or column) of panels out and lets the user move the boundary between two of
them, by dragging the handle or by arrowing it. Three components work together: \`ResizablePanelGroup\` (the
flex container and single owner of the sizes), \`ResizablePanel\` (one region, sized as a share of the group)
and \`ResizableHandle\` (the divider, focusable and draggable).

<Callout title="Concept — percentages, not pixels">
  Sizes are percentages of the group, never pixels — that is what makes a layout survive a window resize. The
  group normalizes whatever \`defaultSize\`s you give so they sum to 100.
</Callout>

## Minimal example [#minimal-example]

The group takes the full size of its parent (\`size-full\`), so it needs a parent with a height — one in a
plain \`<div>\` with no height collapses.

<CodeSample id="resizable-basic" title="Two panels, side by side">
  <Lang value="angular">
    \`\`\`ts title="sample.component.ts"
    import { Component } from "@angular/core";
    import { ResizableHandleComponent, ResizablePanelComponent, ResizablePanelGroupComponent } from "@sinequa/galactik";

    @Component({
      selector: "sample-component",
      imports: [ResizablePanelGroupComponent, ResizablePanelComponent, ResizableHandleComponent],
      template: \`
        <div class="h-96">
          <resizable-panel-group direction="horizontal">
            <resizable-panel [defaultSize]="30" [minSize]="20">Filters</resizable-panel>
            <resizable-handle [withHandle]="true" aria-label="Resize the filters panel" />
            <resizable-panel [defaultSize]="70">Results</resizable-panel>
          </resizable-panel-group>
        </div>
      \`,
    })
    export class SampleComponent {}
    \`\`\`
  </Lang>
</CodeSample>

## How it works [#how-it-works]

\`minSize\`/\`maxSize\` per panel are honoured by both the pointer and the keyboard — what one panel refuses to
take, its neighbour keeps, so the total always stays at 100%. The handle implements the ARIA
[window-splitter](https://www.w3.org/WAI/ARIA/apg/patterns/windowsplitter/) pattern: \`role="separator"\`,
\`aria-orientation\` (the orientation of the *line*, not of the group — a separator between side-by-side panels
is vertical), and \`aria-valuenow\`/\`valuemin\`/\`valuemax\` bounded by the panel before it. Arrow keys move the
focused handle by 10% of the group, along the axis the group's \`direction\` implies — a resize is therefore
fully reachable without a pointer (WCAG 2.1.1). Dragging uses pointer events with pointer capture, so the drag
follows the pointer far outside the handle with no window-level listener, and a full-page overlay during the
drag keeps an \`<iframe>\` in a panel from swallowing the pointer.

## Recipes [#recipes]

### Remembering the layout [#remembering-the-layout]

Give the group an \`autoSaveId\` and the layout is remembered in \`localStorage\`, under the key
\`resizable-panel:<autoSaveId>\` — restored on the next visit, but only if the group still has the same number
of panels; otherwise the panels' own \`defaultSize\`s are the better answer.

\`\`\`html
<resizable-panel-group direction="horizontal" autoSaveId="search-results">…</resizable-panel-group>
\`\`\`

### Driving the layout from the outside [#driving-the-layout-from-the-outside]

<CodeSample id="resizable-external" title="Reading and resetting the layout from a button">
  <Lang value="angular">
    \`\`\`ts title="sample.component.ts"
    import { Component, signal } from "@angular/core";
    import { ResizableHandleComponent, ResizablePanelComponent, ResizablePanelGroupComponent } from "@sinequa/galactik";

    @Component({
      selector: "sample-component",
      imports: [ResizablePanelGroupComponent, ResizablePanelComponent, ResizableHandleComponent],
      template: \`
        <resizable-panel-group #group="resizablePanelGroup" direction="horizontal" (layout)="sizes.set($event)">
          <resizable-panel [defaultSize]="50">Left</resizable-panel>
          <resizable-handle [withHandle]="true" aria-label="Resize panels" />
          <resizable-panel [defaultSize]="50">Right</resizable-panel>
        </resizable-panel-group>
        <button type="button" (click)="group.setLayout([50, 50])">Reset</button>
      \`,
    })
    export class SampleComponent {
      readonly sizes = signal<number[]>([]);
    }
    \`\`\`
  </Lang>
</CodeSample>

\`setLayout()\` is ignored unless the array covers exactly the panels present — a partial layout would leave the
group summing to something other than 100%.

## Options [#options]

<TypeTable
  type="{
  direction: { type: '&#x22;horizontal&#x22; | &#x22;vertical&#x22;', default: '&#x22;horizontal&#x22;', description: &#x22;Axis the panels are laid out along.&#x22; },
  autoSaveId: { type: &#x22;string | undefined&#x22;, description: &#x22;Key the layout is persisted under. Without it, nothing is stored.&#x22; },
}"
/>

### \`ResizablePanel\` [#resizablepanel]

<TypeTable
  type="{
  id: { type: &#x22;string&#x22;, default: '&#x22;resizable-panel-<n>&#x22;', description: &#x22;Written to the DOM — what the handle points at with aria-controls.&#x22; },
  defaultSize: { type: &#x22;number&#x22;, default: &#x22;50&#x22;, description: &#x22;Share before any resize, in percent. Normalized across siblings.&#x22; },
  minSize: { type: &#x22;number&#x22;, default: &#x22;0&#x22;, description: &#x22;Lower bound, in percent.&#x22; },
  maxSize: { type: &#x22;number&#x22;, default: &#x22;100&#x22;, description: &#x22;Upper bound, in percent.&#x22; },
}"
/>

### \`ResizableHandle\` [#resizablehandle]

<TypeTable
  type="{
  withHandle: { type: &#x22;boolean&#x22;, default: &#x22;false&#x22;, description: &#x22;Shows the grip pill on the line.&#x22; },
  &#x22;aria-label&#x22;: { type: &#x22;string&#x22;, default: '&#x22;Resize panels&#x22;', description: &#x22;Accessible name of the separator. Override per handle when a group has several.&#x22; },
}"
/>

## Pitfalls [#pitfalls]

<Accordions>
  <Accordion title="Dragging a handle does nothing">
    A group with no measurable size (a hidden route, \`display: none\`) cannot turn a pointer move into a
    percentage, and the drag is simply ignored until the group has a size again. Check that the group's parent
    actually has a height — a bare \`<div>\` with no height collapses the whole group to zero.
  </Accordion>

  <Accordion title="Two adjacent handles seem to control the wrong panels">
    One handle sits between every two panels, in document order — the group pairs the handle at index *i* with
    the panels at index *i* and *i+1*. A handle placed elsewhere in the projected content resizes nothing.
  </Accordion>

  <Accordion title="A screen-reader user hears the same 'Resize panels' announced twice">
    That is the default \`aria-label\`, shared by every handle. Give each handle its own \`aria-label\` whenever a
    group has more than one.
  </Accordion>

  <Accordion title="layout fires far more often than expected, and a heavy handler stutters the drag">
    \`layout\` fires on every pointer move during a drag, not only when it settles. Persist through \`autoSaveId\`
    instead of a manual handler, or debounce anything expensive you attach to it directly.
  </Accordion>
</Accordions>

## What's next [#whats-next]

<Cards>
  <Card title="Sidebar" href="/galactik/navigation/sidebar">
    Another panel-composition component, collapsible rather than resizable.
  </Card>
</Cards>
`,a={contents:[{heading:void 0,content:"`ResizablePanelGroup` lays a row (or column) of panels out and lets the user move the boundary between two of\nthem, by dragging the handle or by arrowing it. Three components work together: `ResizablePanelGroup` (the\nflex container and single owner of the sizes), `ResizablePanel` (one region, sized as a share of the group)\nand `ResizableHandle` (the divider, focusable and draggable)."},{heading:void 0,content:"Sizes are percentages of the group, never pixels — that is what makes a layout survive a window resize. The\ngroup normalizes whatever `defaultSize`s you give so they sum to 100."},{heading:`minimal-example`,content:"The group takes the full size of its parent (`size-full`), so it needs a parent with a height — one in a\nplain `<div>` with no height collapses."},{heading:`how-it-works`,content:'`minSize`/`maxSize` per panel are honoured by both the pointer and the keyboard — what one panel refuses to\ntake, its neighbour keeps, so the total always stays at 100%. The handle implements the ARIA\nwindow-splitter pattern: `role="separator"`,\n`aria-orientation` (the orientation of the *line*, not of the group — a separator between side-by-side panels\nis vertical), and `aria-valuenow`/`valuemin`/`valuemax` bounded by the panel before it. Arrow keys move the\nfocused handle by 10% of the group, along the axis the group\'s `direction` implies — a resize is therefore\nfully reachable without a pointer (WCAG 2.1.1). Dragging uses pointer events with pointer capture, so the drag\nfollows the pointer far outside the handle with no window-level listener, and a full-page overlay during the\ndrag keeps an `<iframe>` in a panel from swallowing the pointer.'},{heading:`remembering-the-layout`,content:"Give the group an `autoSaveId` and the layout is remembered in `localStorage`, under the key\n`resizable-panel:<autoSaveId>` — restored on the next visit, but only if the group still has the same number\nof panels; otherwise the panels' own `defaultSize`s are the better answer."},{heading:`driving-the-layout-from-the-outside`,content:"`setLayout()` is ignored unless the array covers exactly the panels present — a partial layout would leave the\ngroup summing to something other than 100%."},{heading:`options`,content:`<TypeTable
  type="{
  direction: { type: '&#x22;horizontal&#x22; | &#x22;vertical&#x22;', default: '&#x22;horizontal&#x22;', description: &#x22;Axis the panels are laid out along.&#x22; },
  autoSaveId: { type: &#x22;string | undefined&#x22;, description: &#x22;Key the layout is persisted under. Without it, nothing is stored.&#x22; },
}"
/>`},{heading:`resizablepanel`,content:`<TypeTable
  type="{
  id: { type: &#x22;string&#x22;, default: '&#x22;resizable-panel-<n>&#x22;', description: &#x22;Written to the DOM — what the handle points at with aria-controls.&#x22; },
  defaultSize: { type: &#x22;number&#x22;, default: &#x22;50&#x22;, description: &#x22;Share before any resize, in percent. Normalized across siblings.&#x22; },
  minSize: { type: &#x22;number&#x22;, default: &#x22;0&#x22;, description: &#x22;Lower bound, in percent.&#x22; },
  maxSize: { type: &#x22;number&#x22;, default: &#x22;100&#x22;, description: &#x22;Upper bound, in percent.&#x22; },
}"
/>`},{heading:`resizablehandle`,content:`<TypeTable
  type="{
  withHandle: { type: &#x22;boolean&#x22;, default: &#x22;false&#x22;, description: &#x22;Shows the grip pill on the line.&#x22; },
  &#x22;aria-label&#x22;: { type: &#x22;string&#x22;, default: '&#x22;Resize panels&#x22;', description: &#x22;Accessible name of the separator. Override per handle when a group has several.&#x22; },
}"
/>`},{heading:`pitfalls`,content:"A group with no measurable size (a hidden route, `display: none`) cannot turn a pointer move into a\npercentage, and the drag is simply ignored until the group has a size again. Check that the group's parent\nactually has a height — a bare `<div>` with no height collapses the whole group to zero."},{heading:`pitfalls`,content:`One handle sits between every two panels, in document order — the group pairs the handle at index *i* with
the panels at index *i* and *i+1*. A handle placed elsewhere in the projected content resizes nothing.`},{heading:`pitfalls`,content:"That is the default `aria-label`, shared by every handle. Give each handle its own `aria-label` whenever a\ngroup has more than one."},{heading:`pitfalls`,content:"`layout` fires on every pointer move during a drag, not only when it settles. Persist through `autoSaveId`\ninstead of a manual handler, or debounce anything expensive you attach to it directly."},{heading:`whats-next`,content:`Another panel-composition component, collapsible rather than resizable.`}],headings:[{id:`minimal-example`,content:`Minimal example`},{id:`how-it-works`,content:`How it works`},{id:`recipes`,content:`Recipes`},{id:`remembering-the-layout`,content:`Remembering the layout`},{id:`driving-the-layout-from-the-outside`,content:`Driving the layout from the outside`},{id:`options`,content:`Options`},{id:`resizablepanel`,content:"`ResizablePanel`"},{id:`resizablehandle`,content:"`ResizableHandle`"},{id:`pitfalls`,content:`Pitfalls`},{id:`whats-next`,content:`What's next`}]},o=[{depth:2,url:`#minimal-example`,title:(0,n.jsx)(n.Fragment,{children:`Minimal example`})},{depth:2,url:`#how-it-works`,title:(0,n.jsx)(n.Fragment,{children:`How it works`})},{depth:2,url:`#recipes`,title:(0,n.jsx)(n.Fragment,{children:`Recipes`})},{depth:3,url:`#remembering-the-layout`,title:(0,n.jsx)(n.Fragment,{children:`Remembering the layout`})},{depth:3,url:`#driving-the-layout-from-the-outside`,title:(0,n.jsx)(n.Fragment,{children:`Driving the layout from the outside`})},{depth:2,url:`#options`,title:(0,n.jsx)(n.Fragment,{children:`Options`})},{depth:3,url:`#resizablepanel`,title:(0,n.jsx)(n.Fragment,{children:(0,n.jsx)(`code`,{children:`ResizablePanel`})})},{depth:3,url:`#resizablehandle`,title:(0,n.jsx)(n.Fragment,{children:(0,n.jsx)(`code`,{children:`ResizableHandle`})})},{depth:2,url:`#pitfalls`,title:(0,n.jsx)(n.Fragment,{children:`Pitfalls`})},{depth:2,url:`#whats-next`,title:(0,n.jsx)(n.Fragment,{children:`What's next`})}];function s(e){let t={a:`a`,code:`code`,em:`em`,h2:`h2`,h3:`h3`,p:`p`,pre:`pre`,span:`span`,...e.components},{Accordion:r,Accordions:i,Callout:a,Card:o,Cards:s,CodeSample:c,Lang:u,TypeTable:d}=t;return r||l(`Accordion`,!0),i||l(`Accordions`,!0),a||l(`Callout`,!0),o||l(`Card`,!0),s||l(`Cards`,!0),c||l(`CodeSample`,!0),u||l(`Lang`,!0),d||l(`TypeTable`,!0),(0,n.jsxs)(n.Fragment,{children:[(0,n.jsxs)(t.p,{children:[(0,n.jsx)(t.code,{children:`ResizablePanelGroup`}),` lays a row (or column) of panels out and lets the user move the boundary between two of
them, by dragging the handle or by arrowing it. Three components work together: `,(0,n.jsx)(t.code,{children:`ResizablePanelGroup`}),` (the
flex container and single owner of the sizes), `,(0,n.jsx)(t.code,{children:`ResizablePanel`}),` (one region, sized as a share of the group)
and `,(0,n.jsx)(t.code,{children:`ResizableHandle`}),` (the divider, focusable and draggable).`]}),`
`,(0,n.jsx)(a,{title:`Concept — percentages, not pixels`,children:(0,n.jsxs)(t.p,{children:[`Sizes are percentages of the group, never pixels — that is what makes a layout survive a window resize. The
group normalizes whatever `,(0,n.jsx)(t.code,{children:`defaultSize`}),`s you give so they sum to 100.`]})}),`
`,(0,n.jsx)(t.h2,{id:`minimal-example`,children:`Minimal example`}),`
`,(0,n.jsxs)(t.p,{children:[`The group takes the full size of its parent (`,(0,n.jsx)(t.code,{children:`size-full`}),`), so it needs a parent with a height — one in a
plain `,(0,n.jsx)(t.code,{children:`<div>`}),` with no height collapses.`]}),`
`,(0,n.jsx)(c,{id:`resizable-basic`,title:`Two panels, side by side`,children:(0,n.jsx)(u,{value:`angular`,children:(0,n.jsx)(n.Fragment,{children:(0,n.jsx)(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-light":`#24292e`,"--shiki-dark":`#e1e4e8`,"--shiki-light-bg":`#fff`,"--shiki-dark-bg":`#24292e`},tabIndex:`0`,title:`sample.component.ts`,icon:`<svg viewBox="0 0 24 24"><path d="M1.125 0C.502 0 0 .502 0 1.125v21.75C0 23.498.502 24 1.125 24h21.75c.623 0 1.125-.502 1.125-1.125V1.125C24 .502 23.498 0 22.875 0zm17.363 9.75c.612 0 1.154.037 1.627.111a6.38 6.38 0 0 1 1.306.34v2.458a3.95 3.95 0 0 0-.643-.361 5.093 5.093 0 0 0-.717-.26 5.453 5.453 0 0 0-1.426-.2c-.3 0-.573.028-.819.086a2.1 2.1 0 0 0-.623.242c-.17.104-.3.229-.393.374a.888.888 0 0 0-.14.49c0 .196.053.373.156.529.104.156.252.304.443.444s.423.276.696.41c.273.135.582.274.926.416.47.197.892.407 1.266.628.374.222.695.473.963.753.268.279.472.598.614.957.142.359.214.776.214 1.253 0 .657-.125 1.21-.373 1.656a3.033 3.033 0 0 1-1.012 1.085 4.38 4.38 0 0 1-1.487.596c-.566.12-1.163.18-1.79.18a9.916 9.916 0 0 1-1.84-.164 5.544 5.544 0 0 1-1.512-.493v-2.63a5.033 5.033 0 0 0 3.237 1.2c.333 0 .624-.03.872-.09.249-.06.456-.144.623-.25.166-.108.29-.234.373-.38a1.023 1.023 0 0 0-.074-1.089 2.12 2.12 0 0 0-.537-.5 5.597 5.597 0 0 0-.807-.444 27.72 27.72 0 0 0-1.007-.436c-.918-.383-1.602-.852-2.053-1.405-.45-.553-.676-1.222-.676-2.005 0-.614.123-1.141.369-1.582.246-.441.58-.804 1.004-1.089a4.494 4.494 0 0 1 1.47-.629 7.536 7.536 0 0 1 1.77-.201zm-15.113.188h9.563v2.166H9.506v9.646H6.789v-9.646H3.375z" fill="currentColor" /></svg>`,children:(0,n.jsxs)(t.code,{children:[(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`import`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` { Component } `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`from`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:` "@angular/core"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`;`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`import`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` { ResizableHandleComponent, ResizablePanelComponent, ResizablePanelGroupComponent } `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`from`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:` "@sinequa/galactik"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`;`})]}),`
`,(0,n.jsx)(t.span,{className:`line`}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`@`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:`Component`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`({`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`  selector: `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`"sample-component"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`,`})]}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`  imports: [ResizablePanelGroupComponent, ResizablePanelComponent, ResizableHandleComponent],`})}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`  template: `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:"`"})]}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`    <div class="h-96">`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`      <resizable-panel-group direction="horizontal">`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`        <resizable-panel [defaultSize]="30" [minSize]="20">Filters</resizable-panel>`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`        <resizable-handle [withHandle]="true" aria-label="Resize the filters panel" />`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`        <resizable-panel [defaultSize]="70">Results</resizable-panel>`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`      </resizable-panel-group>`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`    </div>`})}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:"  `"}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`,`})]}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`})`})}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`export`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:` class`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:` SampleComponent`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` {}`})]})]})})})})}),`
`,(0,n.jsx)(t.h2,{id:`how-it-works`,children:`How it works`}),`
`,(0,n.jsxs)(t.p,{children:[(0,n.jsx)(t.code,{children:`minSize`}),`/`,(0,n.jsx)(t.code,{children:`maxSize`}),` per panel are honoured by both the pointer and the keyboard — what one panel refuses to
take, its neighbour keeps, so the total always stays at 100%. The handle implements the ARIA
`,(0,n.jsx)(t.a,{href:`https://www.w3.org/WAI/ARIA/apg/patterns/windowsplitter/`,children:`window-splitter`}),` pattern: `,(0,n.jsx)(t.code,{children:`role="separator"`}),`,
`,(0,n.jsx)(t.code,{children:`aria-orientation`}),` (the orientation of the `,(0,n.jsx)(t.em,{children:`line`}),`, not of the group — a separator between side-by-side panels
is vertical), and `,(0,n.jsx)(t.code,{children:`aria-valuenow`}),`/`,(0,n.jsx)(t.code,{children:`valuemin`}),`/`,(0,n.jsx)(t.code,{children:`valuemax`}),` bounded by the panel before it. Arrow keys move the
focused handle by 10% of the group, along the axis the group's `,(0,n.jsx)(t.code,{children:`direction`}),` implies — a resize is therefore
fully reachable without a pointer (WCAG 2.1.1). Dragging uses pointer events with pointer capture, so the drag
follows the pointer far outside the handle with no window-level listener, and a full-page overlay during the
drag keeps an `,(0,n.jsx)(t.code,{children:`<iframe>`}),` in a panel from swallowing the pointer.`]}),`
`,(0,n.jsx)(t.h2,{id:`recipes`,children:`Recipes`}),`
`,(0,n.jsx)(t.h3,{id:`remembering-the-layout`,children:`Remembering the layout`}),`
`,(0,n.jsxs)(t.p,{children:[`Give the group an `,(0,n.jsx)(t.code,{children:`autoSaveId`}),` and the layout is remembered in `,(0,n.jsx)(t.code,{children:`localStorage`}),`, under the key
`,(0,n.jsx)(t.code,{children:`resizable-panel:<autoSaveId>`}),` — restored on the next visit, but only if the group still has the same number
of panels; otherwise the panels' own `,(0,n.jsx)(t.code,{children:`defaultSize`}),`s are the better answer.`]}),`
`,(0,n.jsx)(n.Fragment,{children:(0,n.jsx)(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-light":`#24292e`,"--shiki-dark":`#e1e4e8`,"--shiki-light-bg":`#fff`,"--shiki-dark-bg":`#24292e`},tabIndex:`0`,icon:`<svg viewBox="0 0 24 24"><path d="M 6,1 C 4.354992,1 3,2.354992 3,4 v 16 c 0,1.645008 1.354992,3 3,3 h 12 c 1.645008,0 3,-1.354992 3,-3 V 8 7 A 1.0001,1.0001 0 0 0 20.707031,6.2929687 l -5,-5 A 1.0001,1.0001 0 0 0 15,1 h -1 z m 0,2 h 7 v 3 c 0,1.645008 1.354992,3 3,3 h 3 v 11 c 0,0.564129 -0.435871,1 -1,1 H 6 C 5.4358712,21 5,20.564129 5,20 V 4 C 5,3.4358712 5.4358712,3 6,3 Z M 15,3.4140625 18.585937,7 H 16 C 15.435871,7 15,6.5641288 15,6 Z" fill="currentColor" /></svg>`,children:(0,n.jsx)(t.code,{children:(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`<`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#22863A`,"--shiki-dark":`#85E89D`},children:`resizable-panel-group`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:` direction`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`=`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`"horizontal"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:` autoSaveId`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`=`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`"search-results"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`>…</`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#22863A`,"--shiki-dark":`#85E89D`},children:`resizable-panel-group`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`>`})]})})})}),`
`,(0,n.jsx)(t.h3,{id:`driving-the-layout-from-the-outside`,children:`Driving the layout from the outside`}),`
`,(0,n.jsx)(c,{id:`resizable-external`,title:`Reading and resetting the layout from a button`,children:(0,n.jsx)(u,{value:`angular`,children:(0,n.jsx)(n.Fragment,{children:(0,n.jsx)(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-light":`#24292e`,"--shiki-dark":`#e1e4e8`,"--shiki-light-bg":`#fff`,"--shiki-dark-bg":`#24292e`},tabIndex:`0`,title:`sample.component.ts`,icon:`<svg viewBox="0 0 24 24"><path d="M1.125 0C.502 0 0 .502 0 1.125v21.75C0 23.498.502 24 1.125 24h21.75c.623 0 1.125-.502 1.125-1.125V1.125C24 .502 23.498 0 22.875 0zm17.363 9.75c.612 0 1.154.037 1.627.111a6.38 6.38 0 0 1 1.306.34v2.458a3.95 3.95 0 0 0-.643-.361 5.093 5.093 0 0 0-.717-.26 5.453 5.453 0 0 0-1.426-.2c-.3 0-.573.028-.819.086a2.1 2.1 0 0 0-.623.242c-.17.104-.3.229-.393.374a.888.888 0 0 0-.14.49c0 .196.053.373.156.529.104.156.252.304.443.444s.423.276.696.41c.273.135.582.274.926.416.47.197.892.407 1.266.628.374.222.695.473.963.753.268.279.472.598.614.957.142.359.214.776.214 1.253 0 .657-.125 1.21-.373 1.656a3.033 3.033 0 0 1-1.012 1.085 4.38 4.38 0 0 1-1.487.596c-.566.12-1.163.18-1.79.18a9.916 9.916 0 0 1-1.84-.164 5.544 5.544 0 0 1-1.512-.493v-2.63a5.033 5.033 0 0 0 3.237 1.2c.333 0 .624-.03.872-.09.249-.06.456-.144.623-.25.166-.108.29-.234.373-.38a1.023 1.023 0 0 0-.074-1.089 2.12 2.12 0 0 0-.537-.5 5.597 5.597 0 0 0-.807-.444 27.72 27.72 0 0 0-1.007-.436c-.918-.383-1.602-.852-2.053-1.405-.45-.553-.676-1.222-.676-2.005 0-.614.123-1.141.369-1.582.246-.441.58-.804 1.004-1.089a4.494 4.494 0 0 1 1.47-.629 7.536 7.536 0 0 1 1.77-.201zm-15.113.188h9.563v2.166H9.506v9.646H6.789v-9.646H3.375z" fill="currentColor" /></svg>`,children:(0,n.jsxs)(t.code,{children:[(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`import`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` { Component, signal } `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`from`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:` "@angular/core"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`;`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`import`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` { ResizableHandleComponent, ResizablePanelComponent, ResizablePanelGroupComponent } `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`from`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:` "@sinequa/galactik"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`;`})]}),`
`,(0,n.jsx)(t.span,{className:`line`}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`@`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:`Component`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`({`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`  selector: `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`"sample-component"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`,`})]}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`  imports: [ResizablePanelGroupComponent, ResizablePanelComponent, ResizableHandleComponent],`})}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`  template: `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:"`"})]}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`    <resizable-panel-group #group="resizablePanelGroup" direction="horizontal" (layout)="sizes.set($event)">`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`      <resizable-panel [defaultSize]="50">Left</resizable-panel>`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`      <resizable-handle [withHandle]="true" aria-label="Resize panels" />`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`      <resizable-panel [defaultSize]="50">Right</resizable-panel>`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`    </resizable-panel-group>`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`    <button type="button" (click)="group.setLayout([50, 50])">Reset</button>`})}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:"  `"}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`,`})]}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`})`})}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`export`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:` class`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:` SampleComponent`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` {`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`  readonly`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#E36209`,"--shiki-dark":`#FFAB70`},children:` sizes`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:` =`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:` signal`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`<`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#005CC5`,"--shiki-dark":`#79B8FF`},children:`number`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`[]>([]);`})]}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`}`})})]})})})})}),`
`,(0,n.jsxs)(t.p,{children:[(0,n.jsx)(t.code,{children:`setLayout()`}),` is ignored unless the array covers exactly the panels present — a partial layout would leave the
group summing to something other than 100%.`]}),`
`,(0,n.jsx)(t.h2,{id:`options`,children:`Options`}),`
`,(0,n.jsx)(d,{type:{direction:{type:`"horizontal" | "vertical"`,default:`"horizontal"`,description:`Axis the panels are laid out along.`},autoSaveId:{type:`string | undefined`,description:`Key the layout is persisted under. Without it, nothing is stored.`}}}),`
`,(0,n.jsx)(t.h3,{id:`resizablepanel`,children:(0,n.jsx)(t.code,{children:`ResizablePanel`})}),`
`,(0,n.jsx)(d,{type:{id:{type:`string`,default:`"resizable-panel-<n>"`,description:`Written to the DOM — what the handle points at with aria-controls.`},defaultSize:{type:`number`,default:`50`,description:`Share before any resize, in percent. Normalized across siblings.`},minSize:{type:`number`,default:`0`,description:`Lower bound, in percent.`},maxSize:{type:`number`,default:`100`,description:`Upper bound, in percent.`}}}),`
`,(0,n.jsx)(t.h3,{id:`resizablehandle`,children:(0,n.jsx)(t.code,{children:`ResizableHandle`})}),`
`,(0,n.jsx)(d,{type:{withHandle:{type:`boolean`,default:`false`,description:`Shows the grip pill on the line.`},"aria-label":{type:`string`,default:`"Resize panels"`,description:`Accessible name of the separator. Override per handle when a group has several.`}}}),`
`,(0,n.jsx)(t.h2,{id:`pitfalls`,children:`Pitfalls`}),`
`,(0,n.jsxs)(i,{children:[(0,n.jsx)(r,{title:`Dragging a handle does nothing`,children:(0,n.jsxs)(t.p,{children:[`A group with no measurable size (a hidden route, `,(0,n.jsx)(t.code,{children:`display: none`}),`) cannot turn a pointer move into a
percentage, and the drag is simply ignored until the group has a size again. Check that the group's parent
actually has a height — a bare `,(0,n.jsx)(t.code,{children:`<div>`}),` with no height collapses the whole group to zero.`]})}),(0,n.jsx)(r,{title:`Two adjacent handles seem to control the wrong panels`,children:(0,n.jsxs)(t.p,{children:[`One handle sits between every two panels, in document order — the group pairs the handle at index `,(0,n.jsx)(t.em,{children:`i`}),` with
the panels at index `,(0,n.jsx)(t.em,{children:`i`}),` and `,(0,n.jsx)(t.em,{children:`i+1`}),`. A handle placed elsewhere in the projected content resizes nothing.`]})}),(0,n.jsx)(r,{title:`A screen-reader user hears the same 'Resize panels' announced twice`,children:(0,n.jsxs)(t.p,{children:[`That is the default `,(0,n.jsx)(t.code,{children:`aria-label`}),`, shared by every handle. Give each handle its own `,(0,n.jsx)(t.code,{children:`aria-label`}),` whenever a
group has more than one.`]})}),(0,n.jsx)(r,{title:`layout fires far more often than expected, and a heavy handler stutters the drag`,children:(0,n.jsxs)(t.p,{children:[(0,n.jsx)(t.code,{children:`layout`}),` fires on every pointer move during a drag, not only when it settles. Persist through `,(0,n.jsx)(t.code,{children:`autoSaveId`}),`
instead of a manual handler, or debounce anything expensive you attach to it directly.`]})})]}),`
`,(0,n.jsx)(t.h2,{id:`whats-next`,children:`What's next`}),`
`,(0,n.jsx)(s,{children:(0,n.jsx)(o,{title:`Sidebar`,href:`/galactik/navigation/sidebar`,children:(0,n.jsx)(t.p,{children:`Another panel-composition component, collapsible rather than resizable.`})})})]})}function c(e={}){let{wrapper:t}=e.components||{};return t?(0,n.jsx)(t,{...e,children:(0,n.jsx)(s,{...e})}):s(e)}function l(e,t){throw Error(`Expected `+(t?`component`:`object`)+" `"+e+"` to be defined: you likely forgot to import, pass, or provide it.")}export{i as _markdown,c as default,r as frontmatter,a as structuredData,o as toc};