import{r as e}from"./rolldown-runtime-XKyaHtl9.js";import{t}from"./jsx-runtime-LKYXHABd.js";var n=e(t()),r={title:`RowGrid`,description:`A keyboard-navigable ARIA grid shell for a list of rows that hold more than one focusable control — reach for it instead of List/ListItem in that case.`,icon:`Rows3`},i=`

\`RowGrid\` is a keyboard-navigable ARIA grid shell for a list of rows: \`↑\`/\`↓\` walk the rows, \`Tab\` enters the
focused row's own controls, \`Enter\` activates the row. Row content is fully projected, so it fits any row
shape a consumer needs. Reach for it instead of [\`List\`](/galactik/display/list)/\`ListItem\` whenever a row holds more than
one focusable control — a listbox \`option\` cannot contain one at all.

## Minimal example [#minimal-example]

<CodeSample id="row-grid-basic" title="A row-activated results grid">
  <Lang value="angular">
    \`\`\`ts title="sample.component.ts"
    import { Component } from "@angular/core";
    import { RowGridComponent } from "@sinequa/galactik";

    type Result = { id: string; url: string; title: string };

    @Component({
      selector: "sample-component",
      imports: [RowGridComponent],
      template: \`
        <row-grid [items]="results" [ariaLabel]="'Results'" (rowActivate)="open($event)">
          <ng-template let-item let-index="index">
            <a [href]="item.url">{{ item.title }}</a>
          </ng-template>
        </row-grid>
      \`,
    })
    export class SampleComponent {
      results: Result[] = [];

      open(item: Result): void {
        /* … */
      }
    }
    \`\`\`
  </Lang>
</CodeSample>

## How it works [#how-it-works]

Roles, keyboard navigation and the reflected state come entirely from \`@angular/aria/grid\`'s
\`Grid\`/\`GridRow\`/\`GridCell\` — \`RowGrid\` renders no ARIA behavior of its own, only the shell around it and its
two outputs.

<Mermaid
  svg="<svg xmlns=&#x22;http://www.w3.org/2000/svg&#x22; viewBox=&#x22;0 0 460.59966666666674 515.6000000000001&#x22; width=&#x22;460.59966666666674&#x22; height=&#x22;515.6000000000001&#x22; style=&#x22;--bg:var(--color-fd-card);--fg:var(--color-fd-foreground);--line:var(--color-fd-muted-foreground);--accent:var(--color-fd-primary);--muted:var(--color-fd-muted-foreground);--surface:var(--color-fd-secondary);--border:color-mix(in oklab, var(--color-fd-muted-foreground) 70%, var(--color-fd-border))&#x22;>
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
<polyline class=&#x22;edge&#x22; data-from=&#x22;RowGrid&#x22; data-to=&#x22;Row&#x22; data-style=&#x22;solid&#x22; data-arrow-start=&#x22;false&#x22; data-arrow-end=&#x22;true&#x22; data-label=&#x22;renders&#x22; points=&#x22;163.8942,44.900000000000006 163.8942,80.9 61.57899999999999,80.9 61.579,161.2&#x22; fill=&#x22;none&#x22; stroke=&#x22;var(--_line)&#x22; stroke-width=&#x22;1&#x22; marker-end=&#x22;url(#arrowhead)&#x22; />
<polyline class=&#x22;edge&#x22; data-from=&#x22;Row&#x22; data-to=&#x22;Cell&#x22; data-style=&#x22;solid&#x22; data-arrow-start=&#x22;false&#x22; data-arrow-end=&#x22;true&#x22; data-label=&#x22;renders&#x22; points=&#x22;61.579,198.10000000000002 61.57899999999999,302.40000000000003 105.00283333333334,302.40000000000003 105.00283333333334,314.40000000000003&#x22; fill=&#x22;none&#x22; stroke=&#x22;var(--_line)&#x22; stroke-width=&#x22;1&#x22; marker-end=&#x22;url(#arrowhead)&#x22; />
<polyline class=&#x22;edge&#x22; data-from=&#x22;Cell&#x22; data-to=&#x22;Content&#x22; data-style=&#x22;solid&#x22; data-arrow-start=&#x22;false&#x22; data-arrow-end=&#x22;true&#x22; data-label=&#x22;ng-template outlet&#x22; points=&#x22;122.3685,351.3 122.36850000000001,467.6000000000001&#x22; fill=&#x22;none&#x22; stroke=&#x22;var(--_line)&#x22; stroke-width=&#x22;1&#x22; marker-end=&#x22;url(#arrowhead)&#x22; />
<polyline class=&#x22;edge&#x22; data-from=&#x22;Cell&#x22; data-to=&#x22;RowGrid&#x22; data-style=&#x22;solid&#x22; data-arrow-start=&#x22;false&#x22; data-arrow-end=&#x22;true&#x22; data-label=&#x22;keydown.enter&#x22; points=&#x22;139.73416666666668,314.40000000000003 139.73416666666668,302.40000000000003 183.158,302.40000000000003 183.158,234.10000000000002 195.4034,234.10000000000002 195.4034,44.900000000000006&#x22; fill=&#x22;none&#x22; stroke=&#x22;var(--_line)&#x22; stroke-width=&#x22;1&#x22; marker-end=&#x22;url(#arrowhead)&#x22; />
<polyline class=&#x22;edge&#x22; data-from=&#x22;RowGrid&#x22; data-to=&#x22;Caller&#x22; data-style=&#x22;solid&#x22; data-arrow-start=&#x22;false&#x22; data-arrow-end=&#x22;true&#x22; data-label=&#x22;rowActivate(item)&#x22; points=&#x22;226.9126,44.900000000000006 226.9126,80.90000000000003 257.94866666666667,80.90000000000003 257.94866666666667,149.20000000000005 296.40200000000004,149.20000000000005 296.40200000000004,161.20000000000005&#x22; fill=&#x22;none&#x22; stroke=&#x22;var(--_line)&#x22; stroke-width=&#x22;1&#x22; marker-end=&#x22;url(#arrowhead)&#x22; />
<polyline class=&#x22;edge&#x22; data-from=&#x22;RowGrid&#x22; data-to=&#x22;RowGrid&#x22; data-style=&#x22;solid&#x22; data-arrow-start=&#x22;false&#x22; data-arrow-end=&#x22;true&#x22; data-label=&#x22;focusin, near the end&#x22; points=&#x22;132.385,20.300000000000004 122.38499999999999,20.300000000000004 122.38499999999999,32.60000000000001 132.385,32.60000000000001&#x22; fill=&#x22;none&#x22; stroke=&#x22;var(--_line)&#x22; stroke-width=&#x22;1&#x22; marker-end=&#x22;url(#arrowhead)&#x22; />
<polyline class=&#x22;edge&#x22; data-from=&#x22;RowGrid&#x22; data-to=&#x22;Caller&#x22; data-style=&#x22;solid&#x22; data-arrow-start=&#x22;false&#x22; data-arrow-end=&#x22;true&#x22; data-label=&#x22;endApproached()&#x22; points=&#x22;258.42179999999996,44.900000000000006 258.42179999999996,80.90000000000003 360.6946666666667,80.90000000000003 360.6946666666667,149.20000000000005 322.2413333333334,149.20000000000005 322.2413333333334,161.20000000000005&#x22; fill=&#x22;none&#x22; stroke=&#x22;var(--_line)&#x22; stroke-width=&#x22;1&#x22; marker-end=&#x22;url(#arrowhead)&#x22; />
<g class=&#x22;edge-label&#x22; data-from=&#x22;RowGrid&#x22; data-to=&#x22;Row&#x22; data-label=&#x22;renders&#x22;>
  <rect x=&#x22;33.07899999999999&#x22; y=&#x22;87.9&#x22; width=&#x22;56.854&#x22; height=&#x22;30.3&#x22; rx=&#x22;2&#x22; ry=&#x22;2&#x22; fill=&#x22;var(--bg)&#x22; stroke=&#x22;var(--_inner-stroke)&#x22; stroke-width=&#x22;1&#x22; />
  <text x=&#x22;61.50599999999999&#x22; y=&#x22;103.05000000000001&#x22; text-anchor=&#x22;middle&#x22; font-size=&#x22;11&#x22; font-weight=&#x22;400&#x22; fill=&#x22;var(--_text-sec)&#x22; dy=&#x22;3.8499999999999996&#x22;>renders</text>
</g>
<g class=&#x22;edge-label&#x22; data-from=&#x22;Row&#x22; data-to=&#x22;Cell&#x22; data-label=&#x22;renders&#x22;>
  <rect x=&#x22;33.07899999999999&#x22; y=&#x22;241.1&#x22; width=&#x22;56.854&#x22; height=&#x22;30.3&#x22; rx=&#x22;2&#x22; ry=&#x22;2&#x22; fill=&#x22;var(--bg)&#x22; stroke=&#x22;var(--_inner-stroke)&#x22; stroke-width=&#x22;1&#x22; />
  <text x=&#x22;61.50599999999999&#x22; y=&#x22;256.25&#x22; text-anchor=&#x22;middle&#x22; font-size=&#x22;11&#x22; font-weight=&#x22;400&#x22; fill=&#x22;var(--_text-sec)&#x22; dy=&#x22;3.8499999999999996&#x22;>renders</text>
</g>
<g class=&#x22;edge-label&#x22; data-from=&#x22;Cell&#x22; data-to=&#x22;Content&#x22; data-label=&#x22;ng-template outlet&#x22;>
  <rect x=&#x22;73.36849999999998&#x22; y=&#x22;394.30000000000007&#x22; width=&#x22;97.24600000000002&#x22; height=&#x22;30.3&#x22; rx=&#x22;2&#x22; ry=&#x22;2&#x22; fill=&#x22;var(--bg)&#x22; stroke=&#x22;var(--_inner-stroke)&#x22; stroke-width=&#x22;1&#x22; />
  <text x=&#x22;121.9915&#x22; y=&#x22;409.45000000000005&#x22; text-anchor=&#x22;middle&#x22; font-size=&#x22;11&#x22; font-weight=&#x22;400&#x22; fill=&#x22;var(--_text-sec)&#x22; dy=&#x22;3.8499999999999996&#x22;>ng-template outlet</text>
</g>
<g class=&#x22;edge-label&#x22; data-from=&#x22;Cell&#x22; data-to=&#x22;RowGrid&#x22; data-label=&#x22;keydown.enter&#x22;>
  <rect x=&#x22;139.15800000000002&#x22; y=&#x22;241.1&#x22; width=&#x22;87.74200000000003&#x22; height=&#x22;30.3&#x22; rx=&#x22;2&#x22; ry=&#x22;2&#x22; fill=&#x22;var(--bg)&#x22; stroke=&#x22;var(--_inner-stroke)&#x22; stroke-width=&#x22;1&#x22; />
  <text x=&#x22;183.02900000000002&#x22; y=&#x22;256.25&#x22; text-anchor=&#x22;middle&#x22; font-size=&#x22;11&#x22; font-weight=&#x22;400&#x22; fill=&#x22;var(--_text-sec)&#x22; dy=&#x22;3.8499999999999996&#x22;>keydown.enter</text>
</g>
<g class=&#x22;edge-label&#x22; data-from=&#x22;RowGrid&#x22; data-to=&#x22;Caller&#x22; data-label=&#x22;rowActivate(item)&#x22;>
  <rect x=&#x22;208.94866666666672&#x22; y=&#x22;87.90000000000003&#x22; width=&#x22;97.24600000000001&#x22; height=&#x22;30.3&#x22; rx=&#x22;2&#x22; ry=&#x22;2&#x22; fill=&#x22;var(--bg)&#x22; stroke=&#x22;var(--_inner-stroke)&#x22; stroke-width=&#x22;1&#x22; />
  <text x=&#x22;257.5716666666667&#x22; y=&#x22;103.05000000000004&#x22; text-anchor=&#x22;middle&#x22; font-size=&#x22;11&#x22; font-weight=&#x22;400&#x22; fill=&#x22;var(--_text-sec)&#x22; dy=&#x22;3.8499999999999996&#x22;>rowActivate(item)</text>
</g>
<g class=&#x22;edge-label&#x22; data-from=&#x22;RowGrid&#x22; data-to=&#x22;RowGrid&#x22; data-label=&#x22;focusin, near the end&#x22;>
  <rect x=&#x22;9.912999999999954&#x22; y=&#x22;11.300000000000002&#x22; width=&#x22;114.47200000000004&#x22; height=&#x22;30.3&#x22; rx=&#x22;2&#x22; ry=&#x22;2&#x22; fill=&#x22;var(--bg)&#x22; stroke=&#x22;var(--_inner-stroke)&#x22; stroke-width=&#x22;1&#x22; />
  <text x=&#x22;67.14899999999997&#x22; y=&#x22;26.450000000000003&#x22; text-anchor=&#x22;middle&#x22; font-size=&#x22;11&#x22; font-weight=&#x22;400&#x22; fill=&#x22;var(--_text-sec)&#x22; dy=&#x22;3.8499999999999996&#x22;>focusin, near the end</text>
</g>
<g class=&#x22;edge-label&#x22; data-from=&#x22;RowGrid&#x22; data-to=&#x22;Caller&#x22; data-label=&#x22;endApproached()&#x22;>
  <rect x=&#x22;310.1946666666667&#x22; y=&#x22;87.90000000000003&#x22; width=&#x22;100.81000000000002&#x22; height=&#x22;30.3&#x22; rx=&#x22;2&#x22; ry=&#x22;2&#x22; fill=&#x22;var(--bg)&#x22; stroke=&#x22;var(--_inner-stroke)&#x22; stroke-width=&#x22;1&#x22; />
  <text x=&#x22;360.59966666666674&#x22; y=&#x22;103.05000000000004&#x22; text-anchor=&#x22;middle&#x22; font-size=&#x22;11&#x22; font-weight=&#x22;400&#x22; fill=&#x22;var(--_text-sec)&#x22; dy=&#x22;3.8499999999999996&#x22;>endApproached()</text>
</g>
<g class=&#x22;node&#x22; data-id=&#x22;RowGrid&#x22; data-label=&#x22;RowGridComponent&#x22; data-shape=&#x22;rectangle&#x22;>
  <rect x=&#x22;132.385&#x22; y=&#x22;8&#x22; width=&#x22;157.546&#x22; height=&#x22;36.900000000000006&#x22; rx=&#x22;0&#x22; ry=&#x22;0&#x22; fill=&#x22;var(--_node-fill)&#x22; stroke=&#x22;var(--_node-stroke)&#x22; stroke-width=&#x22;0.75&#x22; />
  <text x=&#x22;211.158&#x22; y=&#x22;26.450000000000003&#x22; text-anchor=&#x22;middle&#x22; font-size=&#x22;13&#x22; font-weight=&#x22;500&#x22; fill=&#x22;var(--_text)&#x22; dy=&#x22;4.55&#x22;>RowGridComponent</text>
</g>
<g class=&#x22;node&#x22; data-id=&#x22;Row&#x22; data-label=&#x22;ngGridRow&#x22; data-shape=&#x22;rectangle&#x22;>
  <rect x=&#x22;8&#x22; y=&#x22;161.2&#x22; width=&#x22;107.158&#x22; height=&#x22;36.900000000000006&#x22; rx=&#x22;0&#x22; ry=&#x22;0&#x22; fill=&#x22;var(--_node-fill)&#x22; stroke=&#x22;var(--_node-stroke)&#x22; stroke-width=&#x22;0.75&#x22; />
  <text x=&#x22;61.579&#x22; y=&#x22;179.64999999999998&#x22; text-anchor=&#x22;middle&#x22; font-size=&#x22;13&#x22; font-weight=&#x22;500&#x22; fill=&#x22;var(--_text)&#x22; dy=&#x22;4.55&#x22;>ngGridRow</text>
</g>
<g class=&#x22;node&#x22; data-id=&#x22;Cell&#x22; data-label=&#x22;ngGridCell&#x22; data-shape=&#x22;rectangle&#x22;>
  <rect x=&#x22;70.2715&#x22; y=&#x22;314.40000000000003&#x22; width=&#x22;104.194&#x22; height=&#x22;36.900000000000006&#x22; rx=&#x22;0&#x22; ry=&#x22;0&#x22; fill=&#x22;var(--_node-fill)&#x22; stroke=&#x22;var(--_node-stroke)&#x22; stroke-width=&#x22;0.75&#x22; />
  <text x=&#x22;122.36850000000001&#x22; y=&#x22;332.85&#x22; text-anchor=&#x22;middle&#x22; font-size=&#x22;13&#x22; font-weight=&#x22;500&#x22; fill=&#x22;var(--_text)&#x22; dy=&#x22;4.55&#x22;>ngGridCell</text>
</g>
<g class=&#x22;node&#x22; data-id=&#x22;Content&#x22; data-label=&#x22;Caller-projected row content&#x22; data-shape=&#x22;rectangle&#x22;>
  <rect x=&#x22;18.772000000000013&#x22; y=&#x22;467.6000000000001&#x22; width=&#x22;207.19299999999998&#x22; height=&#x22;36.900000000000006&#x22; rx=&#x22;0&#x22; ry=&#x22;0&#x22; fill=&#x22;var(--_node-fill)&#x22; stroke=&#x22;var(--_node-stroke)&#x22; stroke-width=&#x22;0.75&#x22; />
  <text x=&#x22;122.36850000000001&#x22; y=&#x22;486.05000000000007&#x22; text-anchor=&#x22;middle&#x22; font-size=&#x22;13&#x22; font-weight=&#x22;500&#x22; fill=&#x22;var(--_text)&#x22; dy=&#x22;4.55&#x22;>Caller-projected row content</text>
</g>
<g class=&#x22;node&#x22; data-id=&#x22;Caller&#x22; data-label=&#x22;Caller&#x22; data-shape=&#x22;rectangle&#x22;>
  <rect x=&#x22;270.5626666666667&#x22; y=&#x22;161.20000000000005&#x22; width=&#x22;77.518&#x22; height=&#x22;36.900000000000006&#x22; rx=&#x22;0&#x22; ry=&#x22;0&#x22; fill=&#x22;var(--_node-fill)&#x22; stroke=&#x22;var(--_node-stroke)&#x22; stroke-width=&#x22;0.75&#x22; />
  <text x=&#x22;309.3216666666667&#x22; y=&#x22;179.65000000000003&#x22; text-anchor=&#x22;middle&#x22; font-size=&#x22;13&#x22; font-weight=&#x22;500&#x22; fill=&#x22;var(--_text)&#x22; dy=&#x22;4.55&#x22;>Caller</text>
</g>
</svg>"
  chart="flowchart TD
    RowGrid[RowGridComponent] -- &#x22;renders&#x22; --> Row[ngGridRow]
    Row -- &#x22;renders&#x22; --> Cell[ngGridCell]
    Cell -- &#x22;ng-template outlet&#x22; --> Content[Caller-projected row content]
    Cell -- &#x22;keydown.enter&#x22; --> RowGrid
    RowGrid -- &#x22;rowActivate(item)&#x22; --> Caller
    RowGrid -- &#x22;focusin, near the end&#x22; --> RowGrid
    RowGrid -- &#x22;endApproached()&#x22; --> Caller"
/>

\`rowActivate\` fires on \`Enter\` because the interactive cell sits above the projected content in the DOM.
\`endApproached\` fires once keyboard focus reaches the last \`rowsBeforeEnd\` rows, so an infinite-scroll list can
keep growing for a keyboard user who never touches the mouse wheel.

## Recipes [#recipes]

### Infinite scroll [#infinite-scroll]

<CodeSample id="row-grid-infinite" title="Loading more as focus approaches the end">
  <Lang value="angular">
    \`\`\`ts title="sample.component.ts"
    import { Component } from "@angular/core";
    import { RowGridComponent } from "@sinequa/galactik";

    type Result = { id: string; url: string; title: string };

    @Component({
      selector: "sample-component",
      imports: [RowGridComponent],
      template: \`
        <row-grid [items]="results" [ariaRowCount]="totalCount" (endApproached)="loadMore()">
          <ng-template let-item>{{ item.title }}</ng-template>
        </row-grid>
      \`,
    })
    export class SampleComponent {
      results: Result[] = [];
      totalCount = 0;

      loadMore(): void {
        /* fetch the next page and append to results */
      }
    }
    \`\`\`
  </Lang>
</CodeSample>

## Options [#options]

<TypeTable
  type="{
  items: { type: &#x22;readonly T[]&#x22;, description: &#x22;Required. The rows to render.&#x22; },
  ariaLabel: { type: &#x22;string | undefined&#x22;, description: &#x22;Names the grid for assistive technology.&#x22; },
  ariaRowCount: { type: &#x22;number | null&#x22;, default: &#x22;null&#x22;, description: &#x22;Total row count when items is only a partial page. Leave unset for a fully-loaded list.&#x22; },
  trackBy: { type: &#x22;(item: T, index: number) => unknown&#x22;, default: &#x22;(_, index) => index&#x22;, description: &#x22;Track function for the @for loop.&#x22; },
  rowsBeforeEnd: { type: &#x22;number&#x22;, default: &#x22;2&#x22;, description: &#x22;How many rows from the end a keyboard focus move starts requesting more via endApproached.&#x22; },
  gridClass: { type: &#x22;string&#x22;, default: '&#x22;gap-(--spacing-sm)&#x22;', description: &#x22;Spacing between rows.&#x22; },
  cellClass: { type: &#x22;string&#x22;, default: '&#x22;rounded-(--radius-lg)&#x22;', description: &#x22;Shape of a row's cell.&#x22; },
}"
/>

## Pitfalls [#pitfalls]

<Accordions>
  <Accordion title="ArrowUp on the first row jumps to the last one, unexpectedly">
    It should not — \`RowGrid\` sets \`rowWrap="nowrap"\` deliberately: wrapping would send a keyboard user on a
    pointless trip to the far end of an infinitely-scrolling list. If you see wrapping, check that no surrounding
    code is overriding the grid's wrap behavior.
  </Accordion>
</Accordions>

## What's next [#whats-next]

<Cards>
  <Card title="List" href="/galactik/display/list">
    The selection-oriented alternative, for rows without their own focusable controls.
  </Card>

  <Card title="RowFeed" href="/galactik/display/row-feed">
    The WAI-ARIA feed, for a list of cards that is not a table.
  </Card>
</Cards>
`,a={contents:[{heading:void 0,content:"`RowGrid` is a keyboard-navigable ARIA grid shell for a list of rows: `↑`/`↓` walk the rows, `Tab` enters the\nfocused row's own controls, `Enter` activates the row. Row content is fully projected, so it fits any row\nshape a consumer needs. Reach for it instead of `List`/`ListItem` whenever a row holds more than\none focusable control — a listbox `option` cannot contain one at all."},{heading:`how-it-works`,content:"Roles, keyboard navigation and the reflected state come entirely from `@angular/aria/grid`'s\n`Grid`/`GridRow`/`GridCell` — `RowGrid` renders no ARIA behavior of its own, only the shell around it and its\ntwo outputs."},{heading:`how-it-works`,content:"`rowActivate` fires on `Enter` because the interactive cell sits above the projected content in the DOM.\n`endApproached` fires once keyboard focus reaches the last `rowsBeforeEnd` rows, so an infinite-scroll list can\nkeep growing for a keyboard user who never touches the mouse wheel."},{heading:`options`,content:`<TypeTable
  type="{
  items: { type: &#x22;readonly T[]&#x22;, description: &#x22;Required. The rows to render.&#x22; },
  ariaLabel: { type: &#x22;string | undefined&#x22;, description: &#x22;Names the grid for assistive technology.&#x22; },
  ariaRowCount: { type: &#x22;number | null&#x22;, default: &#x22;null&#x22;, description: &#x22;Total row count when items is only a partial page. Leave unset for a fully-loaded list.&#x22; },
  trackBy: { type: &#x22;(item: T, index: number) => unknown&#x22;, default: &#x22;(_, index) => index&#x22;, description: &#x22;Track function for the @for loop.&#x22; },
  rowsBeforeEnd: { type: &#x22;number&#x22;, default: &#x22;2&#x22;, description: &#x22;How many rows from the end a keyboard focus move starts requesting more via endApproached.&#x22; },
  gridClass: { type: &#x22;string&#x22;, default: '&#x22;gap-(--spacing-sm)&#x22;', description: &#x22;Spacing between rows.&#x22; },
  cellClass: { type: &#x22;string&#x22;, default: '&#x22;rounded-(--radius-lg)&#x22;', description: &#x22;Shape of a row's cell.&#x22; },
}"
/>`},{heading:`pitfalls`,content:'It should not — `RowGrid` sets `rowWrap="nowrap"` deliberately: wrapping would send a keyboard user on a\npointless trip to the far end of an infinitely-scrolling list. If you see wrapping, check that no surrounding\ncode is overriding the grid\'s wrap behavior.'},{heading:`whats-next`,content:`The selection-oriented alternative, for rows without their own focusable controls.`},{heading:`whats-next`,content:`The WAI-ARIA feed, for a list of cards that is not a table.`}],headings:[{id:`minimal-example`,content:`Minimal example`},{id:`how-it-works`,content:`How it works`},{id:`recipes`,content:`Recipes`},{id:`infinite-scroll`,content:`Infinite scroll`},{id:`options`,content:`Options`},{id:`pitfalls`,content:`Pitfalls`},{id:`whats-next`,content:`What's next`}]},o=[{depth:2,url:`#minimal-example`,title:(0,n.jsx)(n.Fragment,{children:`Minimal example`})},{depth:2,url:`#how-it-works`,title:(0,n.jsx)(n.Fragment,{children:`How it works`})},{depth:2,url:`#recipes`,title:(0,n.jsx)(n.Fragment,{children:`Recipes`})},{depth:3,url:`#infinite-scroll`,title:(0,n.jsx)(n.Fragment,{children:`Infinite scroll`})},{depth:2,url:`#options`,title:(0,n.jsx)(n.Fragment,{children:`Options`})},{depth:2,url:`#pitfalls`,title:(0,n.jsx)(n.Fragment,{children:`Pitfalls`})},{depth:2,url:`#whats-next`,title:(0,n.jsx)(n.Fragment,{children:`What's next`})}];function s(e){let t={a:`a`,code:`code`,h2:`h2`,h3:`h3`,p:`p`,pre:`pre`,span:`span`,...e.components},{Accordion:r,Accordions:i,Card:a,Cards:o,CodeSample:s,Lang:c,Mermaid:u,TypeTable:d}=t;return r||l(`Accordion`,!0),i||l(`Accordions`,!0),a||l(`Card`,!0),o||l(`Cards`,!0),s||l(`CodeSample`,!0),c||l(`Lang`,!0),u||l(`Mermaid`,!0),d||l(`TypeTable`,!0),(0,n.jsxs)(n.Fragment,{children:[(0,n.jsxs)(t.p,{children:[(0,n.jsx)(t.code,{children:`RowGrid`}),` is a keyboard-navigable ARIA grid shell for a list of rows: `,(0,n.jsx)(t.code,{children:`↑`}),`/`,(0,n.jsx)(t.code,{children:`↓`}),` walk the rows, `,(0,n.jsx)(t.code,{children:`Tab`}),` enters the
focused row's own controls, `,(0,n.jsx)(t.code,{children:`Enter`}),` activates the row. Row content is fully projected, so it fits any row
shape a consumer needs. Reach for it instead of `,(0,n.jsx)(t.a,{href:`/galactik/display/list`,children:(0,n.jsx)(t.code,{children:`List`})}),`/`,(0,n.jsx)(t.code,{children:`ListItem`}),` whenever a row holds more than
one focusable control — a listbox `,(0,n.jsx)(t.code,{children:`option`}),` cannot contain one at all.`]}),`
`,(0,n.jsx)(t.h2,{id:`minimal-example`,children:`Minimal example`}),`
`,(0,n.jsx)(s,{id:`row-grid-basic`,title:`A row-activated results grid`,children:(0,n.jsx)(c,{value:`angular`,children:(0,n.jsx)(n.Fragment,{children:(0,n.jsx)(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-light":`#24292e`,"--shiki-dark":`#e1e4e8`,"--shiki-light-bg":`#fff`,"--shiki-dark-bg":`#24292e`},tabIndex:`0`,title:`sample.component.ts`,icon:`<svg viewBox="0 0 24 24"><path d="M1.125 0C.502 0 0 .502 0 1.125v21.75C0 23.498.502 24 1.125 24h21.75c.623 0 1.125-.502 1.125-1.125V1.125C24 .502 23.498 0 22.875 0zm17.363 9.75c.612 0 1.154.037 1.627.111a6.38 6.38 0 0 1 1.306.34v2.458a3.95 3.95 0 0 0-.643-.361 5.093 5.093 0 0 0-.717-.26 5.453 5.453 0 0 0-1.426-.2c-.3 0-.573.028-.819.086a2.1 2.1 0 0 0-.623.242c-.17.104-.3.229-.393.374a.888.888 0 0 0-.14.49c0 .196.053.373.156.529.104.156.252.304.443.444s.423.276.696.41c.273.135.582.274.926.416.47.197.892.407 1.266.628.374.222.695.473.963.753.268.279.472.598.614.957.142.359.214.776.214 1.253 0 .657-.125 1.21-.373 1.656a3.033 3.033 0 0 1-1.012 1.085 4.38 4.38 0 0 1-1.487.596c-.566.12-1.163.18-1.79.18a9.916 9.916 0 0 1-1.84-.164 5.544 5.544 0 0 1-1.512-.493v-2.63a5.033 5.033 0 0 0 3.237 1.2c.333 0 .624-.03.872-.09.249-.06.456-.144.623-.25.166-.108.29-.234.373-.38a1.023 1.023 0 0 0-.074-1.089 2.12 2.12 0 0 0-.537-.5 5.597 5.597 0 0 0-.807-.444 27.72 27.72 0 0 0-1.007-.436c-.918-.383-1.602-.852-2.053-1.405-.45-.553-.676-1.222-.676-2.005 0-.614.123-1.141.369-1.582.246-.441.58-.804 1.004-1.089a4.494 4.494 0 0 1 1.47-.629 7.536 7.536 0 0 1 1.77-.201zm-15.113.188h9.563v2.166H9.506v9.646H6.789v-9.646H3.375z" fill="currentColor" /></svg>`,children:(0,n.jsxs)(t.code,{children:[(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`import`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` { Component } `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`from`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:` "@angular/core"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`;`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`import`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` { RowGridComponent } `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`from`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:` "@sinequa/galactik"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`;`})]}),`
`,(0,n.jsx)(t.span,{className:`line`}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`type`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:` Result`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:` =`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` { `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#E36209`,"--shiki-dark":`#FFAB70`},children:`id`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`:`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#005CC5`,"--shiki-dark":`#79B8FF`},children:` string`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`; `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#E36209`,"--shiki-dark":`#FFAB70`},children:`url`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`:`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#005CC5`,"--shiki-dark":`#79B8FF`},children:` string`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`; `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#E36209`,"--shiki-dark":`#FFAB70`},children:`title`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`:`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#005CC5`,"--shiki-dark":`#79B8FF`},children:` string`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` };`})]}),`
`,(0,n.jsx)(t.span,{className:`line`}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`@`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:`Component`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`({`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`  selector: `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`"sample-component"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`,`})]}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`  imports: [RowGridComponent],`})}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`  template: `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:"`"})]}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`    <row-grid [items]="results" [ariaLabel]="'Results'" (rowActivate)="open($event)">`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`      <ng-template let-item let-index="index">`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`        <a [href]="item.url">{{ item.title }}</a>`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`      </ng-template>`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`    </row-grid>`})}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:"  `"}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`,`})]}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`})`})}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`export`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:` class`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:` SampleComponent`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` {`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#E36209`,"--shiki-dark":`#FFAB70`},children:`  results`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`:`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:` Result`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`[] `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`=`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` [];`})]}),`
`,(0,n.jsx)(t.span,{className:`line`}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:`  open`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`(`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#E36209`,"--shiki-dark":`#FFAB70`},children:`item`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`:`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:` Result`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`)`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`:`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#005CC5`,"--shiki-dark":`#79B8FF`},children:` void`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` {`})]}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#6A737D`,"--shiki-dark":`#6A737D`},children:`    /* … */`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`  }`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`}`})})]})})})})}),`
`,(0,n.jsx)(t.h2,{id:`how-it-works`,children:`How it works`}),`
`,(0,n.jsxs)(t.p,{children:[`Roles, keyboard navigation and the reflected state come entirely from `,(0,n.jsx)(t.code,{children:`@angular/aria/grid`}),`'s
`,(0,n.jsx)(t.code,{children:`Grid`}),`/`,(0,n.jsx)(t.code,{children:`GridRow`}),`/`,(0,n.jsx)(t.code,{children:`GridCell`}),` — `,(0,n.jsx)(t.code,{children:`RowGrid`}),` renders no ARIA behavior of its own, only the shell around it and its
two outputs.`]}),`
`,(0,n.jsx)(u,{svg:`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 460.59966666666674 515.6000000000001" width="460.59966666666674" height="515.6000000000001" style="--bg:var(--color-fd-card);--fg:var(--color-fd-foreground);--line:var(--color-fd-muted-foreground);--accent:var(--color-fd-primary);--muted:var(--color-fd-muted-foreground);--surface:var(--color-fd-secondary);--border:color-mix(in oklab, var(--color-fd-muted-foreground) 70%, var(--color-fd-border))">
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
<polyline class="edge" data-from="RowGrid" data-to="Row" data-style="solid" data-arrow-start="false" data-arrow-end="true" data-label="renders" points="163.8942,44.900000000000006 163.8942,80.9 61.57899999999999,80.9 61.579,161.2" fill="none" stroke="var(--_line)" stroke-width="1" marker-end="url(#arrowhead)" />
<polyline class="edge" data-from="Row" data-to="Cell" data-style="solid" data-arrow-start="false" data-arrow-end="true" data-label="renders" points="61.579,198.10000000000002 61.57899999999999,302.40000000000003 105.00283333333334,302.40000000000003 105.00283333333334,314.40000000000003" fill="none" stroke="var(--_line)" stroke-width="1" marker-end="url(#arrowhead)" />
<polyline class="edge" data-from="Cell" data-to="Content" data-style="solid" data-arrow-start="false" data-arrow-end="true" data-label="ng-template outlet" points="122.3685,351.3 122.36850000000001,467.6000000000001" fill="none" stroke="var(--_line)" stroke-width="1" marker-end="url(#arrowhead)" />
<polyline class="edge" data-from="Cell" data-to="RowGrid" data-style="solid" data-arrow-start="false" data-arrow-end="true" data-label="keydown.enter" points="139.73416666666668,314.40000000000003 139.73416666666668,302.40000000000003 183.158,302.40000000000003 183.158,234.10000000000002 195.4034,234.10000000000002 195.4034,44.900000000000006" fill="none" stroke="var(--_line)" stroke-width="1" marker-end="url(#arrowhead)" />
<polyline class="edge" data-from="RowGrid" data-to="Caller" data-style="solid" data-arrow-start="false" data-arrow-end="true" data-label="rowActivate(item)" points="226.9126,44.900000000000006 226.9126,80.90000000000003 257.94866666666667,80.90000000000003 257.94866666666667,149.20000000000005 296.40200000000004,149.20000000000005 296.40200000000004,161.20000000000005" fill="none" stroke="var(--_line)" stroke-width="1" marker-end="url(#arrowhead)" />
<polyline class="edge" data-from="RowGrid" data-to="RowGrid" data-style="solid" data-arrow-start="false" data-arrow-end="true" data-label="focusin, near the end" points="132.385,20.300000000000004 122.38499999999999,20.300000000000004 122.38499999999999,32.60000000000001 132.385,32.60000000000001" fill="none" stroke="var(--_line)" stroke-width="1" marker-end="url(#arrowhead)" />
<polyline class="edge" data-from="RowGrid" data-to="Caller" data-style="solid" data-arrow-start="false" data-arrow-end="true" data-label="endApproached()" points="258.42179999999996,44.900000000000006 258.42179999999996,80.90000000000003 360.6946666666667,80.90000000000003 360.6946666666667,149.20000000000005 322.2413333333334,149.20000000000005 322.2413333333334,161.20000000000005" fill="none" stroke="var(--_line)" stroke-width="1" marker-end="url(#arrowhead)" />
<g class="edge-label" data-from="RowGrid" data-to="Row" data-label="renders">
  <rect x="33.07899999999999" y="87.9" width="56.854" height="30.3" rx="2" ry="2" fill="var(--bg)" stroke="var(--_inner-stroke)" stroke-width="1" />
  <text x="61.50599999999999" y="103.05000000000001" text-anchor="middle" font-size="11" font-weight="400" fill="var(--_text-sec)" dy="3.8499999999999996">renders</text>
</g>
<g class="edge-label" data-from="Row" data-to="Cell" data-label="renders">
  <rect x="33.07899999999999" y="241.1" width="56.854" height="30.3" rx="2" ry="2" fill="var(--bg)" stroke="var(--_inner-stroke)" stroke-width="1" />
  <text x="61.50599999999999" y="256.25" text-anchor="middle" font-size="11" font-weight="400" fill="var(--_text-sec)" dy="3.8499999999999996">renders</text>
</g>
<g class="edge-label" data-from="Cell" data-to="Content" data-label="ng-template outlet">
  <rect x="73.36849999999998" y="394.30000000000007" width="97.24600000000002" height="30.3" rx="2" ry="2" fill="var(--bg)" stroke="var(--_inner-stroke)" stroke-width="1" />
  <text x="121.9915" y="409.45000000000005" text-anchor="middle" font-size="11" font-weight="400" fill="var(--_text-sec)" dy="3.8499999999999996">ng-template outlet</text>
</g>
<g class="edge-label" data-from="Cell" data-to="RowGrid" data-label="keydown.enter">
  <rect x="139.15800000000002" y="241.1" width="87.74200000000003" height="30.3" rx="2" ry="2" fill="var(--bg)" stroke="var(--_inner-stroke)" stroke-width="1" />
  <text x="183.02900000000002" y="256.25" text-anchor="middle" font-size="11" font-weight="400" fill="var(--_text-sec)" dy="3.8499999999999996">keydown.enter</text>
</g>
<g class="edge-label" data-from="RowGrid" data-to="Caller" data-label="rowActivate(item)">
  <rect x="208.94866666666672" y="87.90000000000003" width="97.24600000000001" height="30.3" rx="2" ry="2" fill="var(--bg)" stroke="var(--_inner-stroke)" stroke-width="1" />
  <text x="257.5716666666667" y="103.05000000000004" text-anchor="middle" font-size="11" font-weight="400" fill="var(--_text-sec)" dy="3.8499999999999996">rowActivate(item)</text>
</g>
<g class="edge-label" data-from="RowGrid" data-to="RowGrid" data-label="focusin, near the end">
  <rect x="9.912999999999954" y="11.300000000000002" width="114.47200000000004" height="30.3" rx="2" ry="2" fill="var(--bg)" stroke="var(--_inner-stroke)" stroke-width="1" />
  <text x="67.14899999999997" y="26.450000000000003" text-anchor="middle" font-size="11" font-weight="400" fill="var(--_text-sec)" dy="3.8499999999999996">focusin, near the end</text>
</g>
<g class="edge-label" data-from="RowGrid" data-to="Caller" data-label="endApproached()">
  <rect x="310.1946666666667" y="87.90000000000003" width="100.81000000000002" height="30.3" rx="2" ry="2" fill="var(--bg)" stroke="var(--_inner-stroke)" stroke-width="1" />
  <text x="360.59966666666674" y="103.05000000000004" text-anchor="middle" font-size="11" font-weight="400" fill="var(--_text-sec)" dy="3.8499999999999996">endApproached()</text>
</g>
<g class="node" data-id="RowGrid" data-label="RowGridComponent" data-shape="rectangle">
  <rect x="132.385" y="8" width="157.546" height="36.900000000000006" rx="0" ry="0" fill="var(--_node-fill)" stroke="var(--_node-stroke)" stroke-width="0.75" />
  <text x="211.158" y="26.450000000000003" text-anchor="middle" font-size="13" font-weight="500" fill="var(--_text)" dy="4.55">RowGridComponent</text>
</g>
<g class="node" data-id="Row" data-label="ngGridRow" data-shape="rectangle">
  <rect x="8" y="161.2" width="107.158" height="36.900000000000006" rx="0" ry="0" fill="var(--_node-fill)" stroke="var(--_node-stroke)" stroke-width="0.75" />
  <text x="61.579" y="179.64999999999998" text-anchor="middle" font-size="13" font-weight="500" fill="var(--_text)" dy="4.55">ngGridRow</text>
</g>
<g class="node" data-id="Cell" data-label="ngGridCell" data-shape="rectangle">
  <rect x="70.2715" y="314.40000000000003" width="104.194" height="36.900000000000006" rx="0" ry="0" fill="var(--_node-fill)" stroke="var(--_node-stroke)" stroke-width="0.75" />
  <text x="122.36850000000001" y="332.85" text-anchor="middle" font-size="13" font-weight="500" fill="var(--_text)" dy="4.55">ngGridCell</text>
</g>
<g class="node" data-id="Content" data-label="Caller-projected row content" data-shape="rectangle">
  <rect x="18.772000000000013" y="467.6000000000001" width="207.19299999999998" height="36.900000000000006" rx="0" ry="0" fill="var(--_node-fill)" stroke="var(--_node-stroke)" stroke-width="0.75" />
  <text x="122.36850000000001" y="486.05000000000007" text-anchor="middle" font-size="13" font-weight="500" fill="var(--_text)" dy="4.55">Caller-projected row content</text>
</g>
<g class="node" data-id="Caller" data-label="Caller" data-shape="rectangle">
  <rect x="270.5626666666667" y="161.20000000000005" width="77.518" height="36.900000000000006" rx="0" ry="0" fill="var(--_node-fill)" stroke="var(--_node-stroke)" stroke-width="0.75" />
  <text x="309.3216666666667" y="179.65000000000003" text-anchor="middle" font-size="13" font-weight="500" fill="var(--_text)" dy="4.55">Caller</text>
</g>
</svg>`,chart:`flowchart TD
    RowGrid[RowGridComponent] -- "renders" --> Row[ngGridRow]
    Row -- "renders" --> Cell[ngGridCell]
    Cell -- "ng-template outlet" --> Content[Caller-projected row content]
    Cell -- "keydown.enter" --> RowGrid
    RowGrid -- "rowActivate(item)" --> Caller
    RowGrid -- "focusin, near the end" --> RowGrid
    RowGrid -- "endApproached()" --> Caller`}),`
`,(0,n.jsxs)(t.p,{children:[(0,n.jsx)(t.code,{children:`rowActivate`}),` fires on `,(0,n.jsx)(t.code,{children:`Enter`}),` because the interactive cell sits above the projected content in the DOM.
`,(0,n.jsx)(t.code,{children:`endApproached`}),` fires once keyboard focus reaches the last `,(0,n.jsx)(t.code,{children:`rowsBeforeEnd`}),` rows, so an infinite-scroll list can
keep growing for a keyboard user who never touches the mouse wheel.`]}),`
`,(0,n.jsx)(t.h2,{id:`recipes`,children:`Recipes`}),`
`,(0,n.jsx)(t.h3,{id:`infinite-scroll`,children:`Infinite scroll`}),`
`,(0,n.jsx)(s,{id:`row-grid-infinite`,title:`Loading more as focus approaches the end`,children:(0,n.jsx)(c,{value:`angular`,children:(0,n.jsx)(n.Fragment,{children:(0,n.jsx)(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-light":`#24292e`,"--shiki-dark":`#e1e4e8`,"--shiki-light-bg":`#fff`,"--shiki-dark-bg":`#24292e`},tabIndex:`0`,title:`sample.component.ts`,icon:`<svg viewBox="0 0 24 24"><path d="M1.125 0C.502 0 0 .502 0 1.125v21.75C0 23.498.502 24 1.125 24h21.75c.623 0 1.125-.502 1.125-1.125V1.125C24 .502 23.498 0 22.875 0zm17.363 9.75c.612 0 1.154.037 1.627.111a6.38 6.38 0 0 1 1.306.34v2.458a3.95 3.95 0 0 0-.643-.361 5.093 5.093 0 0 0-.717-.26 5.453 5.453 0 0 0-1.426-.2c-.3 0-.573.028-.819.086a2.1 2.1 0 0 0-.623.242c-.17.104-.3.229-.393.374a.888.888 0 0 0-.14.49c0 .196.053.373.156.529.104.156.252.304.443.444s.423.276.696.41c.273.135.582.274.926.416.47.197.892.407 1.266.628.374.222.695.473.963.753.268.279.472.598.614.957.142.359.214.776.214 1.253 0 .657-.125 1.21-.373 1.656a3.033 3.033 0 0 1-1.012 1.085 4.38 4.38 0 0 1-1.487.596c-.566.12-1.163.18-1.79.18a9.916 9.916 0 0 1-1.84-.164 5.544 5.544 0 0 1-1.512-.493v-2.63a5.033 5.033 0 0 0 3.237 1.2c.333 0 .624-.03.872-.09.249-.06.456-.144.623-.25.166-.108.29-.234.373-.38a1.023 1.023 0 0 0-.074-1.089 2.12 2.12 0 0 0-.537-.5 5.597 5.597 0 0 0-.807-.444 27.72 27.72 0 0 0-1.007-.436c-.918-.383-1.602-.852-2.053-1.405-.45-.553-.676-1.222-.676-2.005 0-.614.123-1.141.369-1.582.246-.441.58-.804 1.004-1.089a4.494 4.494 0 0 1 1.47-.629 7.536 7.536 0 0 1 1.77-.201zm-15.113.188h9.563v2.166H9.506v9.646H6.789v-9.646H3.375z" fill="currentColor" /></svg>`,children:(0,n.jsxs)(t.code,{children:[(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`import`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` { Component } `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`from`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:` "@angular/core"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`;`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`import`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` { RowGridComponent } `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`from`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:` "@sinequa/galactik"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`;`})]}),`
`,(0,n.jsx)(t.span,{className:`line`}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`type`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:` Result`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:` =`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` { `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#E36209`,"--shiki-dark":`#FFAB70`},children:`id`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`:`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#005CC5`,"--shiki-dark":`#79B8FF`},children:` string`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`; `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#E36209`,"--shiki-dark":`#FFAB70`},children:`url`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`:`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#005CC5`,"--shiki-dark":`#79B8FF`},children:` string`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`; `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#E36209`,"--shiki-dark":`#FFAB70`},children:`title`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`:`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#005CC5`,"--shiki-dark":`#79B8FF`},children:` string`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` };`})]}),`
`,(0,n.jsx)(t.span,{className:`line`}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`@`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:`Component`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`({`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`  selector: `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`"sample-component"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`,`})]}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`  imports: [RowGridComponent],`})}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`  template: `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:"`"})]}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`    <row-grid [items]="results" [ariaRowCount]="totalCount" (endApproached)="loadMore()">`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`      <ng-template let-item>{{ item.title }}</ng-template>`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`    </row-grid>`})}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:"  `"}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`,`})]}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`})`})}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`export`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:` class`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:` SampleComponent`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` {`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#E36209`,"--shiki-dark":`#FFAB70`},children:`  results`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`:`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:` Result`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`[] `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`=`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` [];`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#E36209`,"--shiki-dark":`#FFAB70`},children:`  totalCount`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:` =`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#005CC5`,"--shiki-dark":`#79B8FF`},children:` 0`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`;`})]}),`
`,(0,n.jsx)(t.span,{className:`line`}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:`  loadMore`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`()`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`:`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#005CC5`,"--shiki-dark":`#79B8FF`},children:` void`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` {`})]}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#6A737D`,"--shiki-dark":`#6A737D`},children:`    /* fetch the next page and append to results */`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`  }`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`}`})})]})})})})}),`
`,(0,n.jsx)(t.h2,{id:`options`,children:`Options`}),`
`,(0,n.jsx)(d,{type:{items:{type:`readonly T[]`,description:`Required. The rows to render.`},ariaLabel:{type:`string | undefined`,description:`Names the grid for assistive technology.`},ariaRowCount:{type:`number | null`,default:`null`,description:`Total row count when items is only a partial page. Leave unset for a fully-loaded list.`},trackBy:{type:`(item: T, index: number) => unknown`,default:`(_, index) => index`,description:`Track function for the @for loop.`},rowsBeforeEnd:{type:`number`,default:`2`,description:`How many rows from the end a keyboard focus move starts requesting more via endApproached.`},gridClass:{type:`string`,default:`"gap-(--spacing-sm)"`,description:`Spacing between rows.`},cellClass:{type:`string`,default:`"rounded-(--radius-lg)"`,description:`Shape of a row's cell.`}}}),`
`,(0,n.jsx)(t.h2,{id:`pitfalls`,children:`Pitfalls`}),`
`,(0,n.jsx)(i,{children:(0,n.jsx)(r,{title:`ArrowUp on the first row jumps to the last one, unexpectedly`,children:(0,n.jsxs)(t.p,{children:[`It should not — `,(0,n.jsx)(t.code,{children:`RowGrid`}),` sets `,(0,n.jsx)(t.code,{children:`rowWrap="nowrap"`}),` deliberately: wrapping would send a keyboard user on a
pointless trip to the far end of an infinitely-scrolling list. If you see wrapping, check that no surrounding
code is overriding the grid's wrap behavior.`]})})}),`
`,(0,n.jsx)(t.h2,{id:`whats-next`,children:`What's next`}),`
`,(0,n.jsxs)(o,{children:[(0,n.jsx)(a,{title:`List`,href:`/galactik/display/list`,children:(0,n.jsx)(t.p,{children:`The selection-oriented alternative, for rows without their own focusable controls.`})}),(0,n.jsx)(a,{title:`RowFeed`,href:`/galactik/display/row-feed`,children:(0,n.jsx)(t.p,{children:`The WAI-ARIA feed, for a list of cards that is not a table.`})})]})]})}function c(e={}){let{wrapper:t}=e.components||{};return t?(0,n.jsx)(t,{...e,children:(0,n.jsx)(s,{...e})}):s(e)}function l(e,t){throw Error(`Expected `+(t?`component`:`object`)+" `"+e+"` to be defined: you likely forgot to import, pass, or provide it.")}export{i as _markdown,c as default,r as frontmatter,a as structuredData,o as toc};