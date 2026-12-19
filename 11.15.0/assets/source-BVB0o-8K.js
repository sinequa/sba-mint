import{r as e}from"./rolldown-runtime-XKyaHtl9.js";import{t}from"./jsx-runtime-LKYXHABd.js";var n=e(t()),r={title:`Aggregation`,description:`Render a facet as a list, a tree or a date range from a query's aggregations, and turn a click into an applied filter — with a custom item template or full control over the data.`,icon:`ListFilter`},i=`

A facet — "Sources", "Authors", "Modified date" — is one **aggregation** of a query's result, rendered so the
user can turn a bucket into a filter with a click. \`<Aggregation>\` picks and renders the right shape (a flat
list, a tree, or a date range) for a given column, and handles selecting, applying and clearing the filter for
you.

<Callout title="Concept — aggregation">
  An **aggregation** is a bucketed count over one column of the result set — how many documents have each
  value of \`docformat\`, how many fall in each date range of \`modified\`. The server computes it alongside the
  result records; \`<Aggregation>\` never computes it itself, only renders and lets the user filter on it.
</Callout>

## Minimal example [#minimal-example]

<CodeSample id="aggregation-basic" title="A facet that applies a filter on selection">
  <Lang value="angular">
    \`\`\`ts title="sample.component.ts"
    import { Component } from "@angular/core";
    import { AggregationComponent } from "@sinequa/atomic-angular";
    import type { AggregationItem } from "@sinequa/atomic";

    @Component({
      selector: "sample-component",
      imports: [AggregationComponent],
      template: \`
        <Aggregation
          name="Sources"
          column="treepath"
          [searchable]="true"
          [showFiltersCount]="true"
          (onSelect)="handleSelect($event)"
        />
      \`,
    })
    export class SampleComponent {
      protected handleSelect(items: AggregationItem[]) {
        console.log(
          "Selected:",
          items.map((item) => item.value),
        );
      }
    }
    \`\`\`
  </Lang>
</CodeSample>

\`name\` and \`column\` identify which aggregation of the current query's result to render — \`name\` is matched
first against the app's aggregation configuration, \`column\` as a fallback. Selecting an item and clicking
**Apply** (or ticking a value in a facet search) writes the corresponding filter to the shared
\`QueryParamsStore\` (and into the URL, unless \`syncUrl\` is \`false\`). It does **not** run the search: nothing in the
library re-runs the main query when the store changes, so the page must call \`QueryService.search()\` itself — see
[Who runs the search](/atomic-angular/results/query#who-runs-the-search).

<Callout title="The page fills AggregationsStore" type="warn">
  \`<Aggregation>\` does not read the search result: it looks its data up in \`AggregationsStore\`, and nothing in the
  library fills that store. The page that runs the search hands it each result's aggregations — without this line
  the facet counts as missing and is hidden, with no error:

  \`\`\`ts title="search-page.component.ts" partial
  private readonly aggregations = inject(AggregationsStore);

  this.queryService.search().subscribe(result => this.aggregations.update(result.aggregations ?? []));
  \`\`\`

  [Minimal application](/atomic-angular/minimal-app) shows it in a complete page.
</Callout>

## How it works [#how-it-works]

\`<Aggregation>\` does not render anything itself — it resolves which of three sub-components actually renders,
then delegates:

<Mermaid
  svg="<svg xmlns=&#x22;http://www.w3.org/2000/svg&#x22; viewBox=&#x22;0 0 453.8860000000001 763.2679999999999&#x22; width=&#x22;453.8860000000001&#x22; height=&#x22;763.2679999999999&#x22; style=&#x22;--bg:var(--color-fd-card);--fg:var(--color-fd-foreground);--line:var(--color-fd-muted-foreground);--accent:var(--color-fd-primary);--muted:var(--color-fd-muted-foreground);--surface:var(--color-fd-secondary);--border:color-mix(in oklab, var(--color-fd-muted-foreground) 70%, var(--color-fd-border))&#x22;>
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
<polyline class=&#x22;edge&#x22; data-from=&#x22;A&#x22; data-to=&#x22;B&#x22; data-style=&#x22;solid&#x22; data-arrow-start=&#x22;false&#x22; data-arrow-end=&#x22;true&#x22; points=&#x22;175.35725000000002,44.900000000000006 175.35725000000002,92.9&#x22; fill=&#x22;none&#x22; stroke=&#x22;var(--_line)&#x22; stroke-width=&#x22;1&#x22; marker-end=&#x22;url(#arrowhead)&#x22; />
<polyline class=&#x22;edge&#x22; data-from=&#x22;B&#x22; data-to=&#x22;D&#x22; data-style=&#x22;solid&#x22; data-arrow-start=&#x22;false&#x22; data-arrow-end=&#x22;true&#x22; data-label=&#x22;yes&#x22; points=&#x22;141.64158333333336,261.4783333333333 141.64158333333336,550.068 78.9925,550.068 78.9925,630.3679999999999&#x22; fill=&#x22;none&#x22; stroke=&#x22;var(--_line)&#x22; stroke-width=&#x22;1&#x22; marker-end=&#x22;url(#arrowhead)&#x22; />
<polyline class=&#x22;edge&#x22; data-from=&#x22;B&#x22; data-to=&#x22;C&#x22; data-style=&#x22;solid&#x22; data-arrow-start=&#x22;false&#x22; data-arrow-end=&#x22;true&#x22; data-label=&#x22;no&#x22; points=&#x22;209.07291666666669,261.4783333333333 209.07291666666669,331.19399999999996 271.722,331.19399999999996 271.722,411.494&#x22; fill=&#x22;none&#x22; stroke=&#x22;var(--_line)&#x22; stroke-width=&#x22;1&#x22; marker-end=&#x22;url(#arrowhead)&#x22; />
<polyline class=&#x22;edge&#x22; data-from=&#x22;C&#x22; data-to=&#x22;T&#x22; data-style=&#x22;solid&#x22; data-arrow-start=&#x22;false&#x22; data-arrow-end=&#x22;true&#x22; data-label=&#x22;yes&#x22; points=&#x22;240.47633333333334,567.7223333333334 240.47633333333334,634.968 189.323,634.968 189.323,715.2679999999999&#x22; fill=&#x22;none&#x22; stroke=&#x22;var(--_line)&#x22; stroke-width=&#x22;1&#x22; marker-end=&#x22;url(#arrowhead)&#x22; />
<polyline class=&#x22;edge&#x22; data-from=&#x22;C&#x22; data-to=&#x22;L&#x22; data-style=&#x22;solid&#x22; data-arrow-start=&#x22;false&#x22; data-arrow-end=&#x22;true&#x22; data-label=&#x22;no&#x22; points=&#x22;302.9676666666667,567.7223333333334 302.9676666666667,634.968 354.1210000000001,634.968 354.12100000000004,715.2679999999999&#x22; fill=&#x22;none&#x22; stroke=&#x22;var(--_line)&#x22; stroke-width=&#x22;1&#x22; marker-end=&#x22;url(#arrowhead)&#x22; />
<g class=&#x22;edge-label&#x22; data-from=&#x22;B&#x22; data-to=&#x22;D&#x22; data-label=&#x22;yes&#x22;>
  <rect x=&#x22;60.99250000000001&#x22; y=&#x22;557.068&#x22; width=&#x22;35.47&#x22; height=&#x22;30.3&#x22; rx=&#x22;2&#x22; ry=&#x22;2&#x22; fill=&#x22;var(--bg)&#x22; stroke=&#x22;var(--_inner-stroke)&#x22; stroke-width=&#x22;1&#x22; />
  <text x=&#x22;78.7275&#x22; y=&#x22;572.218&#x22; text-anchor=&#x22;middle&#x22; font-size=&#x22;11&#x22; font-weight=&#x22;400&#x22; fill=&#x22;var(--_text-sec)&#x22; dy=&#x22;3.8499999999999996&#x22;>yes</text>
</g>
<g class=&#x22;edge-label&#x22; data-from=&#x22;B&#x22; data-to=&#x22;C&#x22; data-label=&#x22;no&#x22;>
  <rect x=&#x22;256.722&#x22; y=&#x22;338.19399999999996&#x22; width=&#x22;29.53&#x22; height=&#x22;30.3&#x22; rx=&#x22;2&#x22; ry=&#x22;2&#x22; fill=&#x22;var(--bg)&#x22; stroke=&#x22;var(--_inner-stroke)&#x22; stroke-width=&#x22;1&#x22; />
  <text x=&#x22;271.48699999999997&#x22; y=&#x22;353.34399999999994&#x22; text-anchor=&#x22;middle&#x22; font-size=&#x22;11&#x22; font-weight=&#x22;400&#x22; fill=&#x22;var(--_text-sec)&#x22; dy=&#x22;3.8499999999999996&#x22;>no</text>
</g>
<g class=&#x22;edge-label&#x22; data-from=&#x22;C&#x22; data-to=&#x22;T&#x22; data-label=&#x22;yes&#x22;>
  <rect x=&#x22;171.32299999999998&#x22; y=&#x22;641.968&#x22; width=&#x22;35.47&#x22; height=&#x22;30.3&#x22; rx=&#x22;2&#x22; ry=&#x22;2&#x22; fill=&#x22;var(--bg)&#x22; stroke=&#x22;var(--_inner-stroke)&#x22; stroke-width=&#x22;1&#x22; />
  <text x=&#x22;189.058&#x22; y=&#x22;657.1179999999999&#x22; text-anchor=&#x22;middle&#x22; font-size=&#x22;11&#x22; font-weight=&#x22;400&#x22; fill=&#x22;var(--_text-sec)&#x22; dy=&#x22;3.8499999999999996&#x22;>yes</text>
</g>
<g class=&#x22;edge-label&#x22; data-from=&#x22;C&#x22; data-to=&#x22;L&#x22; data-label=&#x22;no&#x22;>
  <rect x=&#x22;339.1210000000001&#x22; y=&#x22;641.968&#x22; width=&#x22;29.53&#x22; height=&#x22;30.3&#x22; rx=&#x22;2&#x22; ry=&#x22;2&#x22; fill=&#x22;var(--bg)&#x22; stroke=&#x22;var(--_inner-stroke)&#x22; stroke-width=&#x22;1&#x22; />
  <text x=&#x22;353.8860000000001&#x22; y=&#x22;657.1179999999999&#x22; text-anchor=&#x22;middle&#x22; font-size=&#x22;11&#x22; font-weight=&#x22;400&#x22; fill=&#x22;var(--_text-sec)&#x22; dy=&#x22;3.8499999999999996&#x22;>no</text>
</g>
<g class=&#x22;node&#x22; data-id=&#x22;A&#x22; data-label=&#x22;Aggregation (type: auto)&#x22; data-shape=&#x22;rectangle&#x22;>
  <rect x=&#x22;85.46925000000002&#x22; y=&#x22;8&#x22; width=&#x22;179.77599999999998&#x22; height=&#x22;36.900000000000006&#x22; rx=&#x22;0&#x22; ry=&#x22;0&#x22; fill=&#x22;var(--_node-fill)&#x22; stroke=&#x22;var(--_node-stroke)&#x22; stroke-width=&#x22;0.75&#x22; />
  <text x=&#x22;175.35725000000002&#x22; y=&#x22;26.450000000000003&#x22; text-anchor=&#x22;middle&#x22; font-size=&#x22;13&#x22; font-weight=&#x22;500&#x22; fill=&#x22;var(--_text)&#x22; dy=&#x22;4.55&#x22;>Aggregation (type: auto)</text>
</g>
<g class=&#x22;node&#x22; data-id=&#x22;B&#x22; data-label=&#x22;isDateColumn(column)?&#x22; data-shape=&#x22;diamond&#x22;>
  <polygon points=&#x22;175.35725000000002,92.9 276.50425,194.047 175.35725000000002,295.19399999999996 74.21025000000003,194.047&#x22; fill=&#x22;var(--_node-fill)&#x22; stroke=&#x22;var(--_node-stroke)&#x22; stroke-width=&#x22;0.75&#x22; />
  <text x=&#x22;175.35725000000002&#x22; y=&#x22;194.047&#x22; text-anchor=&#x22;middle&#x22; font-size=&#x22;13&#x22; font-weight=&#x22;500&#x22; fill=&#x22;var(--_text)&#x22; dy=&#x22;4.55&#x22;>isDateColumn(column)?</text>
</g>
<g class=&#x22;node&#x22; data-id=&#x22;D&#x22; data-label=&#x22;aggregation-date&#x22; data-shape=&#x22;rectangle&#x22;>
  <rect x=&#x22;8&#x22; y=&#x22;630.3679999999999&#x22; width=&#x22;141.985&#x22; height=&#x22;36.900000000000006&#x22; rx=&#x22;0&#x22; ry=&#x22;0&#x22; fill=&#x22;var(--_node-fill)&#x22; stroke=&#x22;var(--_node-stroke)&#x22; stroke-width=&#x22;0.75&#x22; />
  <text x=&#x22;78.9925&#x22; y=&#x22;648.818&#x22; text-anchor=&#x22;middle&#x22; font-size=&#x22;13&#x22; font-weight=&#x22;500&#x22; fill=&#x22;var(--_text)&#x22; dy=&#x22;4.55&#x22;>aggregation-date</text>
</g>
<g class=&#x22;node&#x22; data-id=&#x22;C&#x22; data-label=&#x22;aggregation.isTree?&#x22; data-shape=&#x22;diamond&#x22;>
  <polygon points=&#x22;271.722,411.494 365.45899999999995,505.231 271.722,598.968 177.98499999999999,505.231&#x22; fill=&#x22;var(--_node-fill)&#x22; stroke=&#x22;var(--_node-stroke)&#x22; stroke-width=&#x22;0.75&#x22; />
  <text x=&#x22;271.722&#x22; y=&#x22;505.231&#x22; text-anchor=&#x22;middle&#x22; font-size=&#x22;13&#x22; font-weight=&#x22;500&#x22; fill=&#x22;var(--_text)&#x22; dy=&#x22;4.55&#x22;>aggregation.isTree?</text>
</g>
<g class=&#x22;node&#x22; data-id=&#x22;T&#x22; data-label=&#x22;aggregation-tree&#x22; data-shape=&#x22;rectangle&#x22;>
  <rect x=&#x22;119.07149999999999&#x22; y=&#x22;715.2679999999999&#x22; width=&#x22;140.50300000000001&#x22; height=&#x22;36.900000000000006&#x22; rx=&#x22;0&#x22; ry=&#x22;0&#x22; fill=&#x22;var(--_node-fill)&#x22; stroke=&#x22;var(--_node-stroke)&#x22; stroke-width=&#x22;0.75&#x22; />
  <text x=&#x22;189.32299999999998&#x22; y=&#x22;733.718&#x22; text-anchor=&#x22;middle&#x22; font-size=&#x22;13&#x22; font-weight=&#x22;500&#x22; fill=&#x22;var(--_text)&#x22; dy=&#x22;4.55&#x22;>aggregation-tree</text>
</g>
<g class=&#x22;node&#x22; data-id=&#x22;L&#x22; data-label=&#x22;aggregation-list&#x22; data-shape=&#x22;rectangle&#x22;>
  <rect x=&#x22;287.57450000000006&#x22; y=&#x22;715.2679999999999&#x22; width=&#x22;133.09300000000002&#x22; height=&#x22;36.900000000000006&#x22; rx=&#x22;0&#x22; ry=&#x22;0&#x22; fill=&#x22;var(--_node-fill)&#x22; stroke=&#x22;var(--_node-stroke)&#x22; stroke-width=&#x22;0.75&#x22; />
  <text x=&#x22;354.1210000000001&#x22; y=&#x22;733.718&#x22; text-anchor=&#x22;middle&#x22; font-size=&#x22;13&#x22; font-weight=&#x22;500&#x22; fill=&#x22;var(--_text)&#x22; dy=&#x22;4.55&#x22;>aggregation-list</text>
</g>
</svg>"
  chart="flowchart TD
    A[&#x22;Aggregation (type: auto)&#x22;] --> B{&#x22;isDateColumn(column)?&#x22;}
    B -->|&#x22;yes&#x22;| D[&#x22;aggregation-date&#x22;]
    B -->|&#x22;no&#x22;| C{&#x22;aggregation.isTree?&#x22;}
    C -->|&#x22;yes&#x22;| T[&#x22;aggregation-tree&#x22;]
    C -->|&#x22;no&#x22;| L[&#x22;aggregation-list&#x22;]"
/>

Set \`type\` explicitly (\`"list" | "tree" | "date"\`, instead of the default \`"auto"\`) when the heuristic cannot
apply — a date facet of a query the app's column map does not know about, for instance.

### Missing vs. empty [#missing-vs-empty]

Two different situations can leave a facet with nothing to show, and \`<Aggregation>\` treats them differently:

| Case                                                                                                         | Behaviour                                                                                         |
| ------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------- |
| **Missing** — no entry in the store matching \`name\`/\`column\`, or an empty \`[aggregation]\` in controlled mode | Always hidden, unconditionally                                                                    |
| **Resolves to zero items**                                                                                   | Visible with a dimmed, non-expandable header by default; hidden too when \`[hideWhenEmpty]="true"\` |

A missing aggregation is a misconfiguration (a typo'd \`name\`, an aggregation removed from the app's setup) —
not a state worth showing the user anything about — so it always disappears. A facet that genuinely resolves
to zero items is a legitimate, often temporary state, so it stays by default and only disappears once you opt
in with \`hideWhenEmpty\`. Two exemptions keep a facet the user can still act on regardless of that input: a
date facet (no "resolved but empty" state exists for it — see [Pitfalls](#pitfalls)) and a facet currently
carrying an applied filter (hiding it would leave no way to clear that filter from the facet itself).

### Controlled vs. uncontrolled [#controlled-vs-uncontrolled]

By default \`<Aggregation>\` reads and writes the shared \`QueryParamsStore\`/\`AggregationsStore\` and the URL. Set
any of \`query\`, \`aggregation\` or \`selection\` to switch the whole instance to **controlled mode**: it then
reads only from those inputs, holds its own state, and never touches the shared stores, the URL or
\`sessionStorage\` — changes surface exclusively through \`(selectionChange)\`/\`(filtersChange)\`. This is what lets
several independent facet instances coexist on one page, each over its own query.

## Recipes [#recipes]

### Custom item content, in a list [#custom-item-content-in-a-list]

Project an \`<ng-template aggregationItem>\` to own the content/label region of each row; \`<aggregation-list>\`
keeps the checkbox, click-to-select, count and virtualization.

<CodeSample id="aggregation-custom-item" title="A flag next to each language">
  <Lang value="angular">
    \`\`\`ts title="languages-facet.component.ts"
    import { Component, input } from "@angular/core";
    import { AggregationItemDirective, AggregationListComponent } from "@sinequa/atomic-angular";
    import type { Aggregation } from "@sinequa/atomic";

    @Component({
      selector: "languages-facet",
      imports: [AggregationListComponent, AggregationItemDirective],
      template: \`
        <aggregation-list name="Languages" column="language" [aggregation]="aggregation()">
          <ng-template aggregationItem let-item let-name="name" let-count="count" let-selected="selected">
            <img [src]="'/flags/' + item.value + '.svg'" alt="" class="size-4" />
            <span [class.font-semibold]="selected">{{ name }}</span>
            <span class="badge">{{ count }}</span>
          </ng-template>
        </aggregation-list>
      \`,
    })
    export class LanguagesFacetComponent {
      readonly aggregation = input.required<Aggregation>();
    }
    \`\`\`
  </Lang>
</CodeSample>

The same directive works on \`<aggregation-tree>\` — the context gains \`level\`/\`expanded\`/\`hasChildren\`, typed
as required through \`AggregationTreeItemContext\` if you annotate \`let-*\` manually.

### Announce a state the row only shows visually [#announce-a-state-the-row-only-shows-visually]

Each row carries an \`aria-label\` (its name), which replaces whatever the row renders in the accessible name — so a
"not applied yet" mark drawn inside an \`aggregationItem\` template, even as \`sr-only\` text, is never read. Give
\`itemDescription\` a callback instead: a non-empty string is exposed through \`aria-describedby\` on the row and
announced after its name.

<CodeSample id="aggregation-item-description" title="Announce the rows ticked but not applied">
  <Lang value="angular">
    \`\`\`ts title="pending-facet.component.ts"
    import { Component, input } from "@angular/core";
    import { AggregationComponent } from "@sinequa/atomic-angular";
    import type { AggregationItemDescription } from "@sinequa/atomic-angular";
    import type { Aggregation } from "@sinequa/atomic";

    @Component({
      selector: "pending-facet",
      imports: [AggregationComponent],
      template: \`
        <Aggregation
          name="Languages"
          column="language"
          [aggregation]="aggregation()"
          [itemDescription]="describe"
        />
      \`,
    })
    export class PendingFacetComponent {
      readonly aggregation = input.required<Aggregation>();

      // Runs during the facet's change detection: signals read here are tracked.
      protected readonly describe: AggregationItemDescription = (_item, { selected }) =>
        selected ? "Selected, not applied yet" : null;
    }
    \`\`\`
  </Lang>
</CodeSample>

The callback receives the item and \`{ selected, level? }\` (\`level\` is tree-only). It does not apply to the date
variant.

### Full control over the data and the selection [#full-control-over-the-data-and-the-selection]

Set \`query\`, \`aggregation\` and \`selection\` together to render an aggregation that belongs to a query the
current app does not manage — an independent facet panel over a per-agent query, for instance. Nothing is
read from or written to the shared stores; every change surfaces through the outputs.

<CodeSample id="aggregation-controlled" title="A facet over an unmanaged query">
  <Lang value="angular">
    \`\`\`ts title="agent-language-facet.component.ts"
    import { Component, computed, inject, signal } from "@angular/core";
    import { AggregationComponent } from "@sinequa/atomic-angular";
    import type { AggregationSelection } from "@sinequa/atomic-angular";
    import { fetchQuery, type Aggregation, type Filter, type Query } from "@sinequa/atomic";

    @Component({
      selector: "agent-language-facet",
      imports: [AggregationComponent],
      template: \`
        <Aggregation
          name="Languages"
          column="language"
          [aggregation]="languagesAggregation()"
          [selection]="selection()"
          [query]="agentQuery"
          (selectionChange)="selection.set($event)"
          (filtersChange)="applyToQuery($event)"
        />
      \`,
    })
    export class AgentLanguageFacetComponent {
      private readonly agentQuery: Query = { name: "agent-query", text: "" };

      protected readonly selection = signal<AggregationSelection | undefined>(undefined);

      // A stable, typed reference: an inline \`{ ...agg, display }\` literal in the
      // template would reseed the instance on every change-detection pass — see Pitfalls.
      protected readonly languagesAggregation = computed<Aggregation>(() => this.rawAggregation());

      private readonly rawAggregation = signal<Aggregation>({
        name: "Languages",
        column: "language",
        items: [],
      } as unknown as Aggregation);

      protected async applyToQuery(filters: Filter | undefined) {
        await fetchQuery({ ...this.agentQuery, filters });
      }
    }
    \`\`\`
  </Lang>
</CodeSample>

The \`aggregation\` input is deep-cloned on the way in, so the host's object is never mutated and several
instances can safely share one source object — but any **reference change** of that input reseeds the whole
internal state (pages loaded through load-more, tree nodes opened by the user are discarded).

## Options [#options]

<TypeTable
  type="{
  name: { type: &#x22;string&#x22;, description: &#x22;Matched first against the app's aggregation configuration.&#x22; },
  column: { type: &#x22;string&#x22;, description: &#x22;Fallback match, and the column passed to filter.* when applying.&#x22; },
  displayName: {
    type: &#x22;string | undefined&#x22;,
    description:
      &#x22;Header label of the facet, shown as given: no Transloco or syslang lookup. Wins over the display of the filters customization JSON and over the name fallback. Handed to the list, tree or date facet as its header label, so its header, its accessible name and its Search in … texts all follow it. The icon of the facet is not shown, as with a projected label, which still wins over it.&#x22;,
  },
  type: {
    type: '&#x22;auto&#x22; | &#x22;list&#x22; | &#x22;tree&#x22; | &#x22;date&#x22;',
    default: '&#x22;auto&#x22;',
    description:
      &#x22;Which sub-component renders. auto keeps the isDateColumn / isTree heuristic; set explicitly when it cannot apply.&#x22;,
  },
  searchable: { type: &#x22;boolean | undefined&#x22;, description: &#x22;Search-within-facet. Undefined defers to the aggregation's own setting.&#x22; },
  showFiltersCount: { type: &#x22;boolean&#x22;, default: &#x22;false&#x22;, description: &#x22;Shows the count of currently applied filters in the header.&#x22; },
  headless: {
    type: &#x22;boolean&#x22;,
    default: &#x22;false&#x22;,
    description:
      &#x22;Leaves out the header (icon, title, collapse chevron) for a popover that holds this one facet: the facet is shown without its header. Clear all and Apply are not in the header whichever way the facet is shown: they sit in a bar under the search field, and Select all is a row of its own right above the items. Set by the filter button.&#x22;,
  },
  showCheckbox: {
    type: &#x22;boolean&#x22;,
    default: &#x22;true&#x22;,
    description: &#x22;Whether to render the per-item checkbox. Selection still toggles on row click when false — pair with a custom aggregationItem template. Ignored by the date variant.&#x22;,
  },
  applyOnSelect: {
    type: &#x22;boolean&#x22;,
    default: &#x22;false&#x22;,
    description: &#x22;Every selection gesture (row, checkbox, Space/Enter) applies immediately instead of only revealing Apply. Independent of the app-wide quickFilter flag — see Pitfalls.&#x22;,
  },
  itemDescription: {
    type: &#x22;AggregationItemDescription | undefined&#x22;,
    description: &#x22;List/tree only. (item, { selected, level? }) => string | null | undefined. A non-empty result is exposed through aria-describedby on the row.&#x22;,
  },
  hideWhenEmpty: {
    type: &#x22;boolean&#x22;,
    default: &#x22;false&#x22;,
    description: &#x22;Hide the host once it resolves to zero items, instead of a dimmed non-expandable header. Never affects a missing aggregation, which always hides. See How it works.&#x22;,
  },
  syncUrl: { type: &#x22;boolean&#x22;, default: &#x22;true&#x22;, description: &#x22;When false, applying/clearing updates the store without touching browser history or the URL.&#x22; },
}"
/>

### Controlled mode [#controlled-mode]

<TypeTable
  type="{
  query: { type: &#x22;Query | undefined&#x22;, description: &#x22;Switches to controlled mode. Operations run against this query instead of the shared one.&#x22; },
  aggregation: { type: &#x22;Aggregation | undefined&#x22;, description: &#x22;Switches to controlled mode. Rendered instead of reading from the shared store — deep-cloned on the way in.&#x22; },
  selection: {
    type: &#x22;AggregationSelection | undefined&#x22;,
    description:
      'Switches to controlled mode. { kind: &#x22;values&#x22; | &#x22;paths&#x22; | &#x22;option&#x22; | &#x22;range&#x22;, ... } depending on list / tree / date.',
  },
  emitOn: {
    type: '&#x22;selection&#x22; | &#x22;apply&#x22;',
    default: '&#x22;selection&#x22;',
    description: &#x22;Date variant only. selection emits live on every pick/confirm; apply defers to an Apply button, matching list/tree.&#x22;,
  },
}"
/>

## Pitfalls [#pitfalls]

<Accordions>
  <Accordion title="A label projected into the aggregation component is ignored">
    \`<Aggregation>\` projects no \`<label>\`: anything you put inside it is not rendered in the header. Set \`displayName\`
    for a plain text label. For custom markup (an icon, some formatting), skip the wrapper and use
    \`<aggregation-list>\`, \`<aggregation-tree>\` or \`<aggregation-date>\` directly, with a projected \`<label>\`. That
    label wins over \`displayName\`, and the accessible names of the facet follow it.
  </Accordion>

  <Accordion title="A facet doesn't render at all, even though the column exists">
    \`<Aggregation>\` (and \`<aggregation-list>\`/\`<aggregation-tree>\` directly) hides itself **unconditionally** when
    the aggregation is **missing** — no entry in the store matching \`name\`/\`column\`, most often a typo, or an
    empty \`[aggregation]\` in controlled mode. This is different from resolving to zero items, which stays visible
    by default. \`hideWhenEmpty\` has no effect on a missing aggregation. Check first that the page fills the store
    after each search (\`aggregationsStore.update(result.aggregations)\`, see above) — when it does not, every facet
    is missing, whatever its \`name\`; then check the \`name\`/\`column\` values against the aggregations the query
    actually returns.
  </Accordion>

  <Accordion title="hideWhenEmpty is set, but the date facet never hides">
    Expected — a date facet has no "resolved but empty" state: it is either missing (always hidden) or present
    (always visible), because its custom range stays usable with no bucket at all. \`hideWhenEmpty\` only ever
    affects \`<aggregation-list>\`/\`<aggregation-tree>\`.
  </Accordion>

  <Accordion title="Ticking a tree node's checkbox doesn't apply the filter, even with quickFilter on">
    Expected, and the same contract as the list. The app-wide \`features.quickFilter\` flag is a **node-label**
    shortcut only — clicking the label applies in one gesture, but the checkbox, the row and Space/Enter always
    just select and reveal the **Apply** button. Set \`[applyOnSelect]="true"\` on the instance to make every
    gesture apply immediately, independently of the app-wide flag.
  </Accordion>

  <Accordion title="Text added inside an aggregationItem template is never announced by a screen reader">
    Each row (the list's \`option\`, the tree's \`treeitem\`) is named by an \`aria-label\` the component sets, and an
    \`aria-label\` replaces the row's content in its accessible name — \`sr-only\` included. Use \`itemDescription\`
    instead (see Recipes): it goes through \`aria-describedby\`, which the \`aria-label\` does not override.
  </Accordion>

  <Accordion title="A custom aggregationItem template stops highlighting the search match, and clicking it no longer applies instantly">
    Both behaviours are part of the **default** label only. Projecting a custom template replaces that whole
    region, so you lose the built-in search highlight and the quick-filter click-to-apply along with it — this is
    intentional, not a bug to work around. Re-apply the highlight yourself with the public \`highlightWord\` pipe,
    using the \`searchText\` the template context already gives you.
  </Accordion>

  <Accordion title="A custom item template in a list renders with overlapping or misaligned rows">
    The **list** virtualizer estimates row height at a fixed \\~32px and never measures — keep a custom list item
    roughly that height, or rows start to overlap. The **tree** virtualizer measures each row instead, so a custom
    tree item is free to vary in height.
  </Accordion>

  <Accordion title="A controlled instance keeps reseeding, or the template fails to compile">
    An inline object literal on \`[aggregation]\` — \`[aggregation]="{ ...agg, display: label }"\` — is a **new
    reference on every change-detection pass**, and any reference change reseeds the whole instance (discarding
    load-more pages and open tree nodes). It also fails to compile: the raw \`Aggregation\` type from
    \`@sinequa/atomic\` has no \`display\` field, so the literal trips the excess-property check.

    Build the object once, in a \`computed()\` or a plain field, and pass that stable reference instead — see
    [Full control over the data and the selection](#full-control-over-the-data-and-the-selection) above.
  </Accordion>
</Accordions>

## What's next [#whats-next]

<Cards>
  <Card title="Data visualization" href="/atomic-angular/dataviz">
    Render the same aggregation data as a chart instead of a list — bar charts, heatmaps, timelines.
  </Card>

  <Card title="Getting started" href="/atomic-angular/start">
    Connect a client and run your first query, if you have not yet.
  </Card>
</Cards>
`,a={contents:[{heading:void 0,content:`A facet — "Sources", "Authors", "Modified date" — is one **aggregation** of a query's result, rendered so the
user can turn a bucket into a filter with a click. \`<Aggregation>\` picks and renders the right shape (a flat
list, a tree, or a date range) for a given column, and handles selecting, applying and clearing the filter for
you.`},{heading:void 0,content:"An **aggregation** is a bucketed count over one column of the result set — how many documents have each\nvalue of `docformat`, how many fall in each date range of `modified`. The server computes it alongside the\nresult records; `<Aggregation>` never computes it itself, only renders and lets the user filter on it."},{heading:`minimal-example`,content:"`name` and `column` identify which aggregation of the current query's result to render — `name` is matched\nfirst against the app's aggregation configuration, `column` as a fallback. Selecting an item and clicking\n**Apply** (or ticking a value in a facet search) writes the corresponding filter to the shared\n`QueryParamsStore` (and into the URL, unless `syncUrl` is `false`). It does **not** run the search: nothing in the\nlibrary re-runs the main query when the store changes, so the page must call `QueryService.search()` itself — see\nWho runs the search."},{heading:`minimal-example`,content:"`<Aggregation>` does not read the search result: it looks its data up in `AggregationsStore`, and nothing in the\nlibrary fills that store. The page that runs the search hands it each result's aggregations — without this line\nthe facet counts as missing and is hidden, with no error:"},{heading:`minimal-example`,content:`Minimal application shows it in a complete page.`},{heading:`how-it-works`,content:"`<Aggregation>` does not render anything itself — it resolves which of three sub-components actually renders,\nthen delegates:"},{heading:`how-it-works`,content:'Set `type` explicitly (`"list" | "tree" | "date"`, instead of the default `"auto"`) when the heuristic cannot\napply — a date facet of a query the app\'s column map does not know about, for instance.'},{heading:`missing-vs-empty`,content:"Two different situations can leave a facet with nothing to show, and `<Aggregation>` treats them differently:"},{heading:`missing-vs-empty`,content:`Case`},{heading:`missing-vs-empty`,content:`Behaviour`},{heading:`missing-vs-empty`,content:"**Missing** — no entry in the store matching `name`/`column`, or an empty `[aggregation]` in controlled mode"},{heading:`missing-vs-empty`,content:`Always hidden, unconditionally`},{heading:`missing-vs-empty`,content:`**Resolves to zero items**`},{heading:`missing-vs-empty`,content:'Visible with a dimmed, non-expandable header by default; hidden too when `[hideWhenEmpty]="true"`'},{heading:`missing-vs-empty`,content:`A missing aggregation is a misconfiguration (a typo'd \`name\`, an aggregation removed from the app's setup) —
not a state worth showing the user anything about — so it always disappears. A facet that genuinely resolves
to zero items is a legitimate, often temporary state, so it stays by default and only disappears once you opt
in with \`hideWhenEmpty\`. Two exemptions keep a facet the user can still act on regardless of that input: a
date facet (no "resolved but empty" state exists for it — see Pitfalls) and a facet currently
carrying an applied filter (hiding it would leave no way to clear that filter from the facet itself).`},{heading:`controlled-vs-uncontrolled`,content:"By default `<Aggregation>` reads and writes the shared `QueryParamsStore`/`AggregationsStore` and the URL. Set\nany of `query`, `aggregation` or `selection` to switch the whole instance to **controlled mode**: it then\nreads only from those inputs, holds its own state, and never touches the shared stores, the URL or\n`sessionStorage` — changes surface exclusively through `(selectionChange)`/`(filtersChange)`. This is what lets\nseveral independent facet instances coexist on one page, each over its own query."},{heading:`custom-item-content-in-a-list`,content:"Project an `<ng-template aggregationItem>` to own the content/label region of each row; `<aggregation-list>`\nkeeps the checkbox, click-to-select, count and virtualization."},{heading:`custom-item-content-in-a-list`,content:"The same directive works on `<aggregation-tree>` — the context gains `level`/`expanded`/`hasChildren`, typed\nas required through `AggregationTreeItemContext` if you annotate `let-*` manually."},{heading:`announce-a-state-the-row-only-shows-visually`,content:'Each row carries an `aria-label` (its name), which replaces whatever the row renders in the accessible name — so a\n"not applied yet" mark drawn inside an `aggregationItem` template, even as `sr-only` text, is never read. Give\n`itemDescription` a callback instead: a non-empty string is exposed through `aria-describedby` on the row and\nannounced after its name.'},{heading:`announce-a-state-the-row-only-shows-visually`,content:"The callback receives the item and `{ selected, level? }` (`level` is tree-only). It does not apply to the date\nvariant."},{heading:`full-control-over-the-data-and-the-selection`,content:"Set `query`, `aggregation` and `selection` together to render an aggregation that belongs to a query the\ncurrent app does not manage — an independent facet panel over a per-agent query, for instance. Nothing is\nread from or written to the shared stores; every change surfaces through the outputs."},{heading:`full-control-over-the-data-and-the-selection`,content:`The \`aggregation\` input is deep-cloned on the way in, so the host's object is never mutated and several
instances can safely share one source object — but any **reference change** of that input reseeds the whole
internal state (pages loaded through load-more, tree nodes opened by the user are discarded).`},{heading:`options`,content:`<TypeTable
  type="{
  name: { type: &#x22;string&#x22;, description: &#x22;Matched first against the app's aggregation configuration.&#x22; },
  column: { type: &#x22;string&#x22;, description: &#x22;Fallback match, and the column passed to filter.* when applying.&#x22; },
  displayName: {
    type: &#x22;string | undefined&#x22;,
    description:
      &#x22;Header label of the facet, shown as given: no Transloco or syslang lookup. Wins over the display of the filters customization JSON and over the name fallback. Handed to the list, tree or date facet as its header label, so its header, its accessible name and its Search in … texts all follow it. The icon of the facet is not shown, as with a projected label, which still wins over it.&#x22;,
  },
  type: {
    type: '&#x22;auto&#x22; | &#x22;list&#x22; | &#x22;tree&#x22; | &#x22;date&#x22;',
    default: '&#x22;auto&#x22;',
    description:
      &#x22;Which sub-component renders. auto keeps the isDateColumn / isTree heuristic; set explicitly when it cannot apply.&#x22;,
  },
  searchable: { type: &#x22;boolean | undefined&#x22;, description: &#x22;Search-within-facet. Undefined defers to the aggregation's own setting.&#x22; },
  showFiltersCount: { type: &#x22;boolean&#x22;, default: &#x22;false&#x22;, description: &#x22;Shows the count of currently applied filters in the header.&#x22; },
  headless: {
    type: &#x22;boolean&#x22;,
    default: &#x22;false&#x22;,
    description:
      &#x22;Leaves out the header (icon, title, collapse chevron) for a popover that holds this one facet: the facet is shown without its header. Clear all and Apply are not in the header whichever way the facet is shown: they sit in a bar under the search field, and Select all is a row of its own right above the items. Set by the filter button.&#x22;,
  },
  showCheckbox: {
    type: &#x22;boolean&#x22;,
    default: &#x22;true&#x22;,
    description: &#x22;Whether to render the per-item checkbox. Selection still toggles on row click when false — pair with a custom aggregationItem template. Ignored by the date variant.&#x22;,
  },
  applyOnSelect: {
    type: &#x22;boolean&#x22;,
    default: &#x22;false&#x22;,
    description: &#x22;Every selection gesture (row, checkbox, Space/Enter) applies immediately instead of only revealing Apply. Independent of the app-wide quickFilter flag — see Pitfalls.&#x22;,
  },
  itemDescription: {
    type: &#x22;AggregationItemDescription | undefined&#x22;,
    description: &#x22;List/tree only. (item, { selected, level? }) => string | null | undefined. A non-empty result is exposed through aria-describedby on the row.&#x22;,
  },
  hideWhenEmpty: {
    type: &#x22;boolean&#x22;,
    default: &#x22;false&#x22;,
    description: &#x22;Hide the host once it resolves to zero items, instead of a dimmed non-expandable header. Never affects a missing aggregation, which always hides. See How it works.&#x22;,
  },
  syncUrl: { type: &#x22;boolean&#x22;, default: &#x22;true&#x22;, description: &#x22;When false, applying/clearing updates the store without touching browser history or the URL.&#x22; },
}"
/>`},{heading:`controlled-mode`,content:`<TypeTable
  type="{
  query: { type: &#x22;Query | undefined&#x22;, description: &#x22;Switches to controlled mode. Operations run against this query instead of the shared one.&#x22; },
  aggregation: { type: &#x22;Aggregation | undefined&#x22;, description: &#x22;Switches to controlled mode. Rendered instead of reading from the shared store — deep-cloned on the way in.&#x22; },
  selection: {
    type: &#x22;AggregationSelection | undefined&#x22;,
    description:
      'Switches to controlled mode. { kind: &#x22;values&#x22; | &#x22;paths&#x22; | &#x22;option&#x22; | &#x22;range&#x22;, ... } depending on list / tree / date.',
  },
  emitOn: {
    type: '&#x22;selection&#x22; | &#x22;apply&#x22;',
    default: '&#x22;selection&#x22;',
    description: &#x22;Date variant only. selection emits live on every pick/confirm; apply defers to an Apply button, matching list/tree.&#x22;,
  },
}"
/>`},{heading:`pitfalls`,content:"`<Aggregation>` projects no `<label>`: anything you put inside it is not rendered in the header. Set `displayName`\nfor a plain text label. For custom markup (an icon, some formatting), skip the wrapper and use\n`<aggregation-list>`, `<aggregation-tree>` or `<aggregation-date>` directly, with a projected `<label>`. That\nlabel wins over `displayName`, and the accessible names of the facet follow it."},{heading:`pitfalls`,content:"`<Aggregation>` (and `<aggregation-list>`/`<aggregation-tree>` directly) hides itself **unconditionally** when\nthe aggregation is **missing** — no entry in the store matching `name`/`column`, most often a typo, or an\nempty `[aggregation]` in controlled mode. This is different from resolving to zero items, which stays visible\nby default. `hideWhenEmpty` has no effect on a missing aggregation. Check first that the page fills the store\nafter each search (`aggregationsStore.update(result.aggregations)`, see above) — when it does not, every facet\nis missing, whatever its `name`; then check the `name`/`column` values against the aggregations the query\nactually returns."},{heading:`pitfalls`,content:'Expected — a date facet has no "resolved but empty" state: it is either missing (always hidden) or present\n(always visible), because its custom range stays usable with no bucket at all. `hideWhenEmpty` only ever\naffects `<aggregation-list>`/`<aggregation-tree>`.'},{heading:`pitfalls`,content:'Expected, and the same contract as the list. The app-wide `features.quickFilter` flag is a **node-label**\nshortcut only — clicking the label applies in one gesture, but the checkbox, the row and Space/Enter always\njust select and reveal the **Apply** button. Set `[applyOnSelect]="true"` on the instance to make every\ngesture apply immediately, independently of the app-wide flag.'},{heading:`pitfalls`,content:"Each row (the list's `option`, the tree's `treeitem`) is named by an `aria-label` the component sets, and an\n`aria-label` replaces the row's content in its accessible name — `sr-only` included. Use `itemDescription`\ninstead (see Recipes): it goes through `aria-describedby`, which the `aria-label` does not override."},{heading:`pitfalls`,content:"Both behaviours are part of the **default** label only. Projecting a custom template replaces that whole\nregion, so you lose the built-in search highlight and the quick-filter click-to-apply along with it — this is\nintentional, not a bug to work around. Re-apply the highlight yourself with the public `highlightWord` pipe,\nusing the `searchText` the template context already gives you."},{heading:`pitfalls`,content:`The **list** virtualizer estimates row height at a fixed \\~32px and never measures — keep a custom list item
roughly that height, or rows start to overlap. The **tree** virtualizer measures each row instead, so a custom
tree item is free to vary in height.`},{heading:`pitfalls`,content:'An inline object literal on `[aggregation]` — `[aggregation]="{ ...agg, display: label }"` — is a **new\nreference on every change-detection pass**, and any reference change reseeds the whole instance (discarding\nload-more pages and open tree nodes). It also fails to compile: the raw `Aggregation` type from\n`@sinequa/atomic` has no `display` field, so the literal trips the excess-property check.'},{heading:`pitfalls`,content:"Build the object once, in a `computed()` or a plain field, and pass that stable reference instead — see\nFull control over the data and the selection above."},{heading:`whats-next`,content:`Render the same aggregation data as a chart instead of a list — bar charts, heatmaps, timelines.`},{heading:`whats-next`,content:`Connect a client and run your first query, if you have not yet.`}],headings:[{id:`minimal-example`,content:`Minimal example`},{id:`how-it-works`,content:`How it works`},{id:`missing-vs-empty`,content:`Missing vs. empty`},{id:`controlled-vs-uncontrolled`,content:`Controlled vs. uncontrolled`},{id:`recipes`,content:`Recipes`},{id:`custom-item-content-in-a-list`,content:`Custom item content, in a list`},{id:`announce-a-state-the-row-only-shows-visually`,content:`Announce a state the row only shows visually`},{id:`full-control-over-the-data-and-the-selection`,content:`Full control over the data and the selection`},{id:`options`,content:`Options`},{id:`controlled-mode`,content:`Controlled mode`},{id:`pitfalls`,content:`Pitfalls`},{id:`whats-next`,content:`What's next`}]},o=[{depth:2,url:`#minimal-example`,title:(0,n.jsx)(n.Fragment,{children:`Minimal example`})},{depth:2,url:`#how-it-works`,title:(0,n.jsx)(n.Fragment,{children:`How it works`})},{depth:3,url:`#missing-vs-empty`,title:(0,n.jsx)(n.Fragment,{children:`Missing vs. empty`})},{depth:3,url:`#controlled-vs-uncontrolled`,title:(0,n.jsx)(n.Fragment,{children:`Controlled vs. uncontrolled`})},{depth:2,url:`#recipes`,title:(0,n.jsx)(n.Fragment,{children:`Recipes`})},{depth:3,url:`#custom-item-content-in-a-list`,title:(0,n.jsx)(n.Fragment,{children:`Custom item content, in a list`})},{depth:3,url:`#announce-a-state-the-row-only-shows-visually`,title:(0,n.jsx)(n.Fragment,{children:`Announce a state the row only shows visually`})},{depth:3,url:`#full-control-over-the-data-and-the-selection`,title:(0,n.jsx)(n.Fragment,{children:`Full control over the data and the selection`})},{depth:2,url:`#options`,title:(0,n.jsx)(n.Fragment,{children:`Options`})},{depth:3,url:`#controlled-mode`,title:(0,n.jsx)(n.Fragment,{children:`Controlled mode`})},{depth:2,url:`#pitfalls`,title:(0,n.jsx)(n.Fragment,{children:`Pitfalls`})},{depth:2,url:`#whats-next`,title:(0,n.jsx)(n.Fragment,{children:`What's next`})}];function s(e){let t={a:`a`,code:`code`,h2:`h2`,h3:`h3`,p:`p`,pre:`pre`,span:`span`,strong:`strong`,table:`table`,tbody:`tbody`,td:`td`,th:`th`,thead:`thead`,tr:`tr`,...e.components},{Accordion:r,Accordions:i,Callout:a,Card:o,Cards:s,CodeSample:c,Lang:u,Mermaid:d,TypeTable:f}=t;return r||l(`Accordion`,!0),i||l(`Accordions`,!0),a||l(`Callout`,!0),o||l(`Card`,!0),s||l(`Cards`,!0),c||l(`CodeSample`,!0),u||l(`Lang`,!0),d||l(`Mermaid`,!0),f||l(`TypeTable`,!0),(0,n.jsxs)(n.Fragment,{children:[(0,n.jsxs)(t.p,{children:[`A facet — "Sources", "Authors", "Modified date" — is one `,(0,n.jsx)(t.strong,{children:`aggregation`}),` of a query's result, rendered so the
user can turn a bucket into a filter with a click. `,(0,n.jsx)(t.code,{children:`<Aggregation>`}),` picks and renders the right shape (a flat
list, a tree, or a date range) for a given column, and handles selecting, applying and clearing the filter for
you.`]}),`
`,(0,n.jsx)(a,{title:`Concept — aggregation`,children:(0,n.jsxs)(t.p,{children:[`An `,(0,n.jsx)(t.strong,{children:`aggregation`}),` is a bucketed count over one column of the result set — how many documents have each
value of `,(0,n.jsx)(t.code,{children:`docformat`}),`, how many fall in each date range of `,(0,n.jsx)(t.code,{children:`modified`}),`. The server computes it alongside the
result records; `,(0,n.jsx)(t.code,{children:`<Aggregation>`}),` never computes it itself, only renders and lets the user filter on it.`]})}),`
`,(0,n.jsx)(t.h2,{id:`minimal-example`,children:`Minimal example`}),`
`,(0,n.jsx)(c,{id:`aggregation-basic`,title:`A facet that applies a filter on selection`,children:(0,n.jsx)(u,{value:`angular`,children:(0,n.jsx)(n.Fragment,{children:(0,n.jsx)(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-light":`#24292e`,"--shiki-dark":`#e1e4e8`,"--shiki-light-bg":`#fff`,"--shiki-dark-bg":`#24292e`},tabIndex:`0`,title:`sample.component.ts`,icon:`<svg viewBox="0 0 24 24"><path d="M1.125 0C.502 0 0 .502 0 1.125v21.75C0 23.498.502 24 1.125 24h21.75c.623 0 1.125-.502 1.125-1.125V1.125C24 .502 23.498 0 22.875 0zm17.363 9.75c.612 0 1.154.037 1.627.111a6.38 6.38 0 0 1 1.306.34v2.458a3.95 3.95 0 0 0-.643-.361 5.093 5.093 0 0 0-.717-.26 5.453 5.453 0 0 0-1.426-.2c-.3 0-.573.028-.819.086a2.1 2.1 0 0 0-.623.242c-.17.104-.3.229-.393.374a.888.888 0 0 0-.14.49c0 .196.053.373.156.529.104.156.252.304.443.444s.423.276.696.41c.273.135.582.274.926.416.47.197.892.407 1.266.628.374.222.695.473.963.753.268.279.472.598.614.957.142.359.214.776.214 1.253 0 .657-.125 1.21-.373 1.656a3.033 3.033 0 0 1-1.012 1.085 4.38 4.38 0 0 1-1.487.596c-.566.12-1.163.18-1.79.18a9.916 9.916 0 0 1-1.84-.164 5.544 5.544 0 0 1-1.512-.493v-2.63a5.033 5.033 0 0 0 3.237 1.2c.333 0 .624-.03.872-.09.249-.06.456-.144.623-.25.166-.108.29-.234.373-.38a1.023 1.023 0 0 0-.074-1.089 2.12 2.12 0 0 0-.537-.5 5.597 5.597 0 0 0-.807-.444 27.72 27.72 0 0 0-1.007-.436c-.918-.383-1.602-.852-2.053-1.405-.45-.553-.676-1.222-.676-2.005 0-.614.123-1.141.369-1.582.246-.441.58-.804 1.004-1.089a4.494 4.494 0 0 1 1.47-.629 7.536 7.536 0 0 1 1.77-.201zm-15.113.188h9.563v2.166H9.506v9.646H6.789v-9.646H3.375z" fill="currentColor" /></svg>`,children:(0,n.jsxs)(t.code,{children:[(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`import`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` { Component } `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`from`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:` "@angular/core"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`;`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`import`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` { AggregationComponent } `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`from`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:` "@sinequa/atomic-angular"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`;`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`import`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:` type`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` { AggregationItem } `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`from`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:` "@sinequa/atomic"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`;`})]}),`
`,(0,n.jsx)(t.span,{className:`line`}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`@`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:`Component`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`({`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`  selector: `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`"sample-component"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`,`})]}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`  imports: [AggregationComponent],`})}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`  template: `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:"`"})]}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`    <Aggregation`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`      name="Sources"`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`      column="treepath"`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`      [searchable]="true"`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`      [showFiltersCount]="true"`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`      (onSelect)="handleSelect($event)"`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`    />`})}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:"  `"}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`,`})]}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`})`})}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`export`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:` class`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:` SampleComponent`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` {`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`  protected`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:` handleSelect`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`(`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#E36209`,"--shiki-dark":`#FFAB70`},children:`items`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`:`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:` AggregationItem`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`[]) {`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`    console.`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:`log`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`(`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`      "Selected:"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`,`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`      items.`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:`map`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`((`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#E36209`,"--shiki-dark":`#FFAB70`},children:`item`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`) `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`=>`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` item.value),`})]}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`    );`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`  }`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`}`})})]})})})})}),`
`,(0,n.jsxs)(t.p,{children:[(0,n.jsx)(t.code,{children:`name`}),` and `,(0,n.jsx)(t.code,{children:`column`}),` identify which aggregation of the current query's result to render — `,(0,n.jsx)(t.code,{children:`name`}),` is matched
first against the app's aggregation configuration, `,(0,n.jsx)(t.code,{children:`column`}),` as a fallback. Selecting an item and clicking
`,(0,n.jsx)(t.strong,{children:`Apply`}),` (or ticking a value in a facet search) writes the corresponding filter to the shared
`,(0,n.jsx)(t.code,{children:`QueryParamsStore`}),` (and into the URL, unless `,(0,n.jsx)(t.code,{children:`syncUrl`}),` is `,(0,n.jsx)(t.code,{children:`false`}),`). It does `,(0,n.jsx)(t.strong,{children:`not`}),` run the search: nothing in the
library re-runs the main query when the store changes, so the page must call `,(0,n.jsx)(t.code,{children:`QueryService.search()`}),` itself — see
`,(0,n.jsx)(t.a,{href:`/atomic-angular/results/query#who-runs-the-search`,children:`Who runs the search`}),`.`]}),`
`,(0,n.jsxs)(a,{title:`The page fills AggregationsStore`,type:`warn`,children:[(0,n.jsxs)(t.p,{children:[(0,n.jsx)(t.code,{children:`<Aggregation>`}),` does not read the search result: it looks its data up in `,(0,n.jsx)(t.code,{children:`AggregationsStore`}),`, and nothing in the
library fills that store. The page that runs the search hands it each result's aggregations — without this line
the facet counts as missing and is hidden, with no error:`]}),(0,n.jsx)(n.Fragment,{children:(0,n.jsx)(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-light":`#24292e`,"--shiki-dark":`#e1e4e8`,"--shiki-light-bg":`#fff`,"--shiki-dark-bg":`#24292e`},tabIndex:`0`,title:`search-page.component.ts`,icon:`<svg viewBox="0 0 24 24"><path d="M1.125 0C.502 0 0 .502 0 1.125v21.75C0 23.498.502 24 1.125 24h21.75c.623 0 1.125-.502 1.125-1.125V1.125C24 .502 23.498 0 22.875 0zm17.363 9.75c.612 0 1.154.037 1.627.111a6.38 6.38 0 0 1 1.306.34v2.458a3.95 3.95 0 0 0-.643-.361 5.093 5.093 0 0 0-.717-.26 5.453 5.453 0 0 0-1.426-.2c-.3 0-.573.028-.819.086a2.1 2.1 0 0 0-.623.242c-.17.104-.3.229-.393.374a.888.888 0 0 0-.14.49c0 .196.053.373.156.529.104.156.252.304.443.444s.423.276.696.41c.273.135.582.274.926.416.47.197.892.407 1.266.628.374.222.695.473.963.753.268.279.472.598.614.957.142.359.214.776.214 1.253 0 .657-.125 1.21-.373 1.656a3.033 3.033 0 0 1-1.012 1.085 4.38 4.38 0 0 1-1.487.596c-.566.12-1.163.18-1.79.18a9.916 9.916 0 0 1-1.84-.164 5.544 5.544 0 0 1-1.512-.493v-2.63a5.033 5.033 0 0 0 3.237 1.2c.333 0 .624-.03.872-.09.249-.06.456-.144.623-.25.166-.108.29-.234.373-.38a1.023 1.023 0 0 0-.074-1.089 2.12 2.12 0 0 0-.537-.5 5.597 5.597 0 0 0-.807-.444 27.72 27.72 0 0 0-1.007-.436c-.918-.383-1.602-.852-2.053-1.405-.45-.553-.676-1.222-.676-2.005 0-.614.123-1.141.369-1.582.246-.441.58-.804 1.004-1.089a4.494 4.494 0 0 1 1.47-.629 7.536 7.536 0 0 1 1.77-.201zm-15.113.188h9.563v2.166H9.506v9.646H6.789v-9.646H3.375z" fill="currentColor" /></svg>`,children:(0,n.jsxs)(t.code,{children:[(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`private readonly aggregations `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`=`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:` inject`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`(AggregationsStore);`})]}),`
`,(0,n.jsx)(t.span,{className:`line`}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#005CC5`,"--shiki-dark":`#79B8FF`},children:`this`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`.queryService.`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:`search`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`().`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:`subscribe`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`(`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#E36209`,"--shiki-dark":`#FFAB70`},children:`result`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:` =>`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#005CC5`,"--shiki-dark":`#79B8FF`},children:` this`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`.aggregations.`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:`update`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`(result.aggregations `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`??`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` []));`})]})]})})}),(0,n.jsxs)(t.p,{children:[(0,n.jsx)(t.a,{href:`/atomic-angular/minimal-app`,children:`Minimal application`}),` shows it in a complete page.`]})]}),`
`,(0,n.jsx)(t.h2,{id:`how-it-works`,children:`How it works`}),`
`,(0,n.jsxs)(t.p,{children:[(0,n.jsx)(t.code,{children:`<Aggregation>`}),` does not render anything itself — it resolves which of three sub-components actually renders,
then delegates:`]}),`
`,(0,n.jsx)(d,{svg:`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 453.8860000000001 763.2679999999999" width="453.8860000000001" height="763.2679999999999" style="--bg:var(--color-fd-card);--fg:var(--color-fd-foreground);--line:var(--color-fd-muted-foreground);--accent:var(--color-fd-primary);--muted:var(--color-fd-muted-foreground);--surface:var(--color-fd-secondary);--border:color-mix(in oklab, var(--color-fd-muted-foreground) 70%, var(--color-fd-border))">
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
<polyline class="edge" data-from="A" data-to="B" data-style="solid" data-arrow-start="false" data-arrow-end="true" points="175.35725000000002,44.900000000000006 175.35725000000002,92.9" fill="none" stroke="var(--_line)" stroke-width="1" marker-end="url(#arrowhead)" />
<polyline class="edge" data-from="B" data-to="D" data-style="solid" data-arrow-start="false" data-arrow-end="true" data-label="yes" points="141.64158333333336,261.4783333333333 141.64158333333336,550.068 78.9925,550.068 78.9925,630.3679999999999" fill="none" stroke="var(--_line)" stroke-width="1" marker-end="url(#arrowhead)" />
<polyline class="edge" data-from="B" data-to="C" data-style="solid" data-arrow-start="false" data-arrow-end="true" data-label="no" points="209.07291666666669,261.4783333333333 209.07291666666669,331.19399999999996 271.722,331.19399999999996 271.722,411.494" fill="none" stroke="var(--_line)" stroke-width="1" marker-end="url(#arrowhead)" />
<polyline class="edge" data-from="C" data-to="T" data-style="solid" data-arrow-start="false" data-arrow-end="true" data-label="yes" points="240.47633333333334,567.7223333333334 240.47633333333334,634.968 189.323,634.968 189.323,715.2679999999999" fill="none" stroke="var(--_line)" stroke-width="1" marker-end="url(#arrowhead)" />
<polyline class="edge" data-from="C" data-to="L" data-style="solid" data-arrow-start="false" data-arrow-end="true" data-label="no" points="302.9676666666667,567.7223333333334 302.9676666666667,634.968 354.1210000000001,634.968 354.12100000000004,715.2679999999999" fill="none" stroke="var(--_line)" stroke-width="1" marker-end="url(#arrowhead)" />
<g class="edge-label" data-from="B" data-to="D" data-label="yes">
  <rect x="60.99250000000001" y="557.068" width="35.47" height="30.3" rx="2" ry="2" fill="var(--bg)" stroke="var(--_inner-stroke)" stroke-width="1" />
  <text x="78.7275" y="572.218" text-anchor="middle" font-size="11" font-weight="400" fill="var(--_text-sec)" dy="3.8499999999999996">yes</text>
</g>
<g class="edge-label" data-from="B" data-to="C" data-label="no">
  <rect x="256.722" y="338.19399999999996" width="29.53" height="30.3" rx="2" ry="2" fill="var(--bg)" stroke="var(--_inner-stroke)" stroke-width="1" />
  <text x="271.48699999999997" y="353.34399999999994" text-anchor="middle" font-size="11" font-weight="400" fill="var(--_text-sec)" dy="3.8499999999999996">no</text>
</g>
<g class="edge-label" data-from="C" data-to="T" data-label="yes">
  <rect x="171.32299999999998" y="641.968" width="35.47" height="30.3" rx="2" ry="2" fill="var(--bg)" stroke="var(--_inner-stroke)" stroke-width="1" />
  <text x="189.058" y="657.1179999999999" text-anchor="middle" font-size="11" font-weight="400" fill="var(--_text-sec)" dy="3.8499999999999996">yes</text>
</g>
<g class="edge-label" data-from="C" data-to="L" data-label="no">
  <rect x="339.1210000000001" y="641.968" width="29.53" height="30.3" rx="2" ry="2" fill="var(--bg)" stroke="var(--_inner-stroke)" stroke-width="1" />
  <text x="353.8860000000001" y="657.1179999999999" text-anchor="middle" font-size="11" font-weight="400" fill="var(--_text-sec)" dy="3.8499999999999996">no</text>
</g>
<g class="node" data-id="A" data-label="Aggregation (type: auto)" data-shape="rectangle">
  <rect x="85.46925000000002" y="8" width="179.77599999999998" height="36.900000000000006" rx="0" ry="0" fill="var(--_node-fill)" stroke="var(--_node-stroke)" stroke-width="0.75" />
  <text x="175.35725000000002" y="26.450000000000003" text-anchor="middle" font-size="13" font-weight="500" fill="var(--_text)" dy="4.55">Aggregation (type: auto)</text>
</g>
<g class="node" data-id="B" data-label="isDateColumn(column)?" data-shape="diamond">
  <polygon points="175.35725000000002,92.9 276.50425,194.047 175.35725000000002,295.19399999999996 74.21025000000003,194.047" fill="var(--_node-fill)" stroke="var(--_node-stroke)" stroke-width="0.75" />
  <text x="175.35725000000002" y="194.047" text-anchor="middle" font-size="13" font-weight="500" fill="var(--_text)" dy="4.55">isDateColumn(column)?</text>
</g>
<g class="node" data-id="D" data-label="aggregation-date" data-shape="rectangle">
  <rect x="8" y="630.3679999999999" width="141.985" height="36.900000000000006" rx="0" ry="0" fill="var(--_node-fill)" stroke="var(--_node-stroke)" stroke-width="0.75" />
  <text x="78.9925" y="648.818" text-anchor="middle" font-size="13" font-weight="500" fill="var(--_text)" dy="4.55">aggregation-date</text>
</g>
<g class="node" data-id="C" data-label="aggregation.isTree?" data-shape="diamond">
  <polygon points="271.722,411.494 365.45899999999995,505.231 271.722,598.968 177.98499999999999,505.231" fill="var(--_node-fill)" stroke="var(--_node-stroke)" stroke-width="0.75" />
  <text x="271.722" y="505.231" text-anchor="middle" font-size="13" font-weight="500" fill="var(--_text)" dy="4.55">aggregation.isTree?</text>
</g>
<g class="node" data-id="T" data-label="aggregation-tree" data-shape="rectangle">
  <rect x="119.07149999999999" y="715.2679999999999" width="140.50300000000001" height="36.900000000000006" rx="0" ry="0" fill="var(--_node-fill)" stroke="var(--_node-stroke)" stroke-width="0.75" />
  <text x="189.32299999999998" y="733.718" text-anchor="middle" font-size="13" font-weight="500" fill="var(--_text)" dy="4.55">aggregation-tree</text>
</g>
<g class="node" data-id="L" data-label="aggregation-list" data-shape="rectangle">
  <rect x="287.57450000000006" y="715.2679999999999" width="133.09300000000002" height="36.900000000000006" rx="0" ry="0" fill="var(--_node-fill)" stroke="var(--_node-stroke)" stroke-width="0.75" />
  <text x="354.1210000000001" y="733.718" text-anchor="middle" font-size="13" font-weight="500" fill="var(--_text)" dy="4.55">aggregation-list</text>
</g>
</svg>`,chart:`flowchart TD
    A["Aggregation (type: auto)"] --> B{"isDateColumn(column)?"}
    B -->|"yes"| D["aggregation-date"]
    B -->|"no"| C{"aggregation.isTree?"}
    C -->|"yes"| T["aggregation-tree"]
    C -->|"no"| L["aggregation-list"]`}),`
`,(0,n.jsxs)(t.p,{children:[`Set `,(0,n.jsx)(t.code,{children:`type`}),` explicitly (`,(0,n.jsx)(t.code,{children:`"list" | "tree" | "date"`}),`, instead of the default `,(0,n.jsx)(t.code,{children:`"auto"`}),`) when the heuristic cannot
apply — a date facet of a query the app's column map does not know about, for instance.`]}),`
`,(0,n.jsx)(t.h3,{id:`missing-vs-empty`,children:`Missing vs. empty`}),`
`,(0,n.jsxs)(t.p,{children:[`Two different situations can leave a facet with nothing to show, and `,(0,n.jsx)(t.code,{children:`<Aggregation>`}),` treats them differently:`]}),`
`,(0,n.jsxs)(t.table,{children:[(0,n.jsx)(t.thead,{children:(0,n.jsxs)(t.tr,{children:[(0,n.jsx)(t.th,{children:`Case`}),(0,n.jsx)(t.th,{children:`Behaviour`})]})}),(0,n.jsxs)(t.tbody,{children:[(0,n.jsxs)(t.tr,{children:[(0,n.jsxs)(t.td,{children:[(0,n.jsx)(t.strong,{children:`Missing`}),` — no entry in the store matching `,(0,n.jsx)(t.code,{children:`name`}),`/`,(0,n.jsx)(t.code,{children:`column`}),`, or an empty `,(0,n.jsx)(t.code,{children:`[aggregation]`}),` in controlled mode`]}),(0,n.jsx)(t.td,{children:`Always hidden, unconditionally`})]}),(0,n.jsxs)(t.tr,{children:[(0,n.jsx)(t.td,{children:(0,n.jsx)(t.strong,{children:`Resolves to zero items`})}),(0,n.jsxs)(t.td,{children:[`Visible with a dimmed, non-expandable header by default; hidden too when `,(0,n.jsx)(t.code,{children:`[hideWhenEmpty]="true"`})]})]})]})]}),`
`,(0,n.jsxs)(t.p,{children:[`A missing aggregation is a misconfiguration (a typo'd `,(0,n.jsx)(t.code,{children:`name`}),`, an aggregation removed from the app's setup) —
not a state worth showing the user anything about — so it always disappears. A facet that genuinely resolves
to zero items is a legitimate, often temporary state, so it stays by default and only disappears once you opt
in with `,(0,n.jsx)(t.code,{children:`hideWhenEmpty`}),`. Two exemptions keep a facet the user can still act on regardless of that input: a
date facet (no "resolved but empty" state exists for it — see `,(0,n.jsx)(t.a,{href:`#pitfalls`,children:`Pitfalls`}),`) and a facet currently
carrying an applied filter (hiding it would leave no way to clear that filter from the facet itself).`]}),`
`,(0,n.jsx)(t.h3,{id:`controlled-vs-uncontrolled`,children:`Controlled vs. uncontrolled`}),`
`,(0,n.jsxs)(t.p,{children:[`By default `,(0,n.jsx)(t.code,{children:`<Aggregation>`}),` reads and writes the shared `,(0,n.jsx)(t.code,{children:`QueryParamsStore`}),`/`,(0,n.jsx)(t.code,{children:`AggregationsStore`}),` and the URL. Set
any of `,(0,n.jsx)(t.code,{children:`query`}),`, `,(0,n.jsx)(t.code,{children:`aggregation`}),` or `,(0,n.jsx)(t.code,{children:`selection`}),` to switch the whole instance to `,(0,n.jsx)(t.strong,{children:`controlled mode`}),`: it then
reads only from those inputs, holds its own state, and never touches the shared stores, the URL or
`,(0,n.jsx)(t.code,{children:`sessionStorage`}),` — changes surface exclusively through `,(0,n.jsx)(t.code,{children:`(selectionChange)`}),`/`,(0,n.jsx)(t.code,{children:`(filtersChange)`}),`. This is what lets
several independent facet instances coexist on one page, each over its own query.`]}),`
`,(0,n.jsx)(t.h2,{id:`recipes`,children:`Recipes`}),`
`,(0,n.jsx)(t.h3,{id:`custom-item-content-in-a-list`,children:`Custom item content, in a list`}),`
`,(0,n.jsxs)(t.p,{children:[`Project an `,(0,n.jsx)(t.code,{children:`<ng-template aggregationItem>`}),` to own the content/label region of each row; `,(0,n.jsx)(t.code,{children:`<aggregation-list>`}),`
keeps the checkbox, click-to-select, count and virtualization.`]}),`
`,(0,n.jsx)(c,{id:`aggregation-custom-item`,title:`A flag next to each language`,children:(0,n.jsx)(u,{value:`angular`,children:(0,n.jsx)(n.Fragment,{children:(0,n.jsx)(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-light":`#24292e`,"--shiki-dark":`#e1e4e8`,"--shiki-light-bg":`#fff`,"--shiki-dark-bg":`#24292e`},tabIndex:`0`,title:`languages-facet.component.ts`,icon:`<svg viewBox="0 0 24 24"><path d="M1.125 0C.502 0 0 .502 0 1.125v21.75C0 23.498.502 24 1.125 24h21.75c.623 0 1.125-.502 1.125-1.125V1.125C24 .502 23.498 0 22.875 0zm17.363 9.75c.612 0 1.154.037 1.627.111a6.38 6.38 0 0 1 1.306.34v2.458a3.95 3.95 0 0 0-.643-.361 5.093 5.093 0 0 0-.717-.26 5.453 5.453 0 0 0-1.426-.2c-.3 0-.573.028-.819.086a2.1 2.1 0 0 0-.623.242c-.17.104-.3.229-.393.374a.888.888 0 0 0-.14.49c0 .196.053.373.156.529.104.156.252.304.443.444s.423.276.696.41c.273.135.582.274.926.416.47.197.892.407 1.266.628.374.222.695.473.963.753.268.279.472.598.614.957.142.359.214.776.214 1.253 0 .657-.125 1.21-.373 1.656a3.033 3.033 0 0 1-1.012 1.085 4.38 4.38 0 0 1-1.487.596c-.566.12-1.163.18-1.79.18a9.916 9.916 0 0 1-1.84-.164 5.544 5.544 0 0 1-1.512-.493v-2.63a5.033 5.033 0 0 0 3.237 1.2c.333 0 .624-.03.872-.09.249-.06.456-.144.623-.25.166-.108.29-.234.373-.38a1.023 1.023 0 0 0-.074-1.089 2.12 2.12 0 0 0-.537-.5 5.597 5.597 0 0 0-.807-.444 27.72 27.72 0 0 0-1.007-.436c-.918-.383-1.602-.852-2.053-1.405-.45-.553-.676-1.222-.676-2.005 0-.614.123-1.141.369-1.582.246-.441.58-.804 1.004-1.089a4.494 4.494 0 0 1 1.47-.629 7.536 7.536 0 0 1 1.77-.201zm-15.113.188h9.563v2.166H9.506v9.646H6.789v-9.646H3.375z" fill="currentColor" /></svg>`,children:(0,n.jsxs)(t.code,{children:[(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`import`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` { Component, input } `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`from`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:` "@angular/core"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`;`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`import`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` { AggregationItemDirective, AggregationListComponent } `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`from`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:` "@sinequa/atomic-angular"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`;`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`import`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:` type`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` { Aggregation } `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`from`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:` "@sinequa/atomic"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`;`})]}),`
`,(0,n.jsx)(t.span,{className:`line`}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`@`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:`Component`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`({`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`  selector: `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`"languages-facet"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`,`})]}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`  imports: [AggregationListComponent, AggregationItemDirective],`})}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`  template: `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:"`"})]}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`    <aggregation-list name="Languages" column="language" [aggregation]="aggregation()">`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`      <ng-template aggregationItem let-item let-name="name" let-count="count" let-selected="selected">`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`        <img [src]="'/flags/' + item.value + '.svg'" alt="" class="size-4" />`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`        <span [class.font-semibold]="selected">{{ name }}</span>`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`        <span class="badge">{{ count }}</span>`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`      </ng-template>`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`    </aggregation-list>`})}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:"  `"}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`,`})]}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`})`})}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`export`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:` class`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:` LanguagesFacetComponent`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` {`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`  readonly`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#E36209`,"--shiki-dark":`#FFAB70`},children:` aggregation`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:` =`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` input.`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:`required`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`<`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:`Aggregation`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`>();`})]}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`}`})})]})})})})}),`
`,(0,n.jsxs)(t.p,{children:[`The same directive works on `,(0,n.jsx)(t.code,{children:`<aggregation-tree>`}),` — the context gains `,(0,n.jsx)(t.code,{children:`level`}),`/`,(0,n.jsx)(t.code,{children:`expanded`}),`/`,(0,n.jsx)(t.code,{children:`hasChildren`}),`, typed
as required through `,(0,n.jsx)(t.code,{children:`AggregationTreeItemContext`}),` if you annotate `,(0,n.jsx)(t.code,{children:`let-*`}),` manually.`]}),`
`,(0,n.jsx)(t.h3,{id:`announce-a-state-the-row-only-shows-visually`,children:`Announce a state the row only shows visually`}),`
`,(0,n.jsxs)(t.p,{children:[`Each row carries an `,(0,n.jsx)(t.code,{children:`aria-label`}),` (its name), which replaces whatever the row renders in the accessible name — so a
"not applied yet" mark drawn inside an `,(0,n.jsx)(t.code,{children:`aggregationItem`}),` template, even as `,(0,n.jsx)(t.code,{children:`sr-only`}),` text, is never read. Give
`,(0,n.jsx)(t.code,{children:`itemDescription`}),` a callback instead: a non-empty string is exposed through `,(0,n.jsx)(t.code,{children:`aria-describedby`}),` on the row and
announced after its name.`]}),`
`,(0,n.jsx)(c,{id:`aggregation-item-description`,title:`Announce the rows ticked but not applied`,children:(0,n.jsx)(u,{value:`angular`,children:(0,n.jsx)(n.Fragment,{children:(0,n.jsx)(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-light":`#24292e`,"--shiki-dark":`#e1e4e8`,"--shiki-light-bg":`#fff`,"--shiki-dark-bg":`#24292e`},tabIndex:`0`,title:`pending-facet.component.ts`,icon:`<svg viewBox="0 0 24 24"><path d="M1.125 0C.502 0 0 .502 0 1.125v21.75C0 23.498.502 24 1.125 24h21.75c.623 0 1.125-.502 1.125-1.125V1.125C24 .502 23.498 0 22.875 0zm17.363 9.75c.612 0 1.154.037 1.627.111a6.38 6.38 0 0 1 1.306.34v2.458a3.95 3.95 0 0 0-.643-.361 5.093 5.093 0 0 0-.717-.26 5.453 5.453 0 0 0-1.426-.2c-.3 0-.573.028-.819.086a2.1 2.1 0 0 0-.623.242c-.17.104-.3.229-.393.374a.888.888 0 0 0-.14.49c0 .196.053.373.156.529.104.156.252.304.443.444s.423.276.696.41c.273.135.582.274.926.416.47.197.892.407 1.266.628.374.222.695.473.963.753.268.279.472.598.614.957.142.359.214.776.214 1.253 0 .657-.125 1.21-.373 1.656a3.033 3.033 0 0 1-1.012 1.085 4.38 4.38 0 0 1-1.487.596c-.566.12-1.163.18-1.79.18a9.916 9.916 0 0 1-1.84-.164 5.544 5.544 0 0 1-1.512-.493v-2.63a5.033 5.033 0 0 0 3.237 1.2c.333 0 .624-.03.872-.09.249-.06.456-.144.623-.25.166-.108.29-.234.373-.38a1.023 1.023 0 0 0-.074-1.089 2.12 2.12 0 0 0-.537-.5 5.597 5.597 0 0 0-.807-.444 27.72 27.72 0 0 0-1.007-.436c-.918-.383-1.602-.852-2.053-1.405-.45-.553-.676-1.222-.676-2.005 0-.614.123-1.141.369-1.582.246-.441.58-.804 1.004-1.089a4.494 4.494 0 0 1 1.47-.629 7.536 7.536 0 0 1 1.77-.201zm-15.113.188h9.563v2.166H9.506v9.646H6.789v-9.646H3.375z" fill="currentColor" /></svg>`,children:(0,n.jsxs)(t.code,{children:[(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`import`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` { Component, input } `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`from`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:` "@angular/core"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`;`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`import`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` { AggregationComponent } `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`from`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:` "@sinequa/atomic-angular"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`;`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`import`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:` type`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` { AggregationItemDescription } `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`from`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:` "@sinequa/atomic-angular"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`;`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`import`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:` type`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` { Aggregation } `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`from`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:` "@sinequa/atomic"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`;`})]}),`
`,(0,n.jsx)(t.span,{className:`line`}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`@`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:`Component`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`({`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`  selector: `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`"pending-facet"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`,`})]}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`  imports: [AggregationComponent],`})}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`  template: `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:"`"})]}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`    <Aggregation`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`      name="Languages"`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`      column="language"`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`      [aggregation]="aggregation()"`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`      [itemDescription]="describe"`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`    />`})}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:"  `"}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`,`})]}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`})`})}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`export`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:` class`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:` PendingFacetComponent`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` {`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`  readonly`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#E36209`,"--shiki-dark":`#FFAB70`},children:` aggregation`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:` =`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` input.`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:`required`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`<`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:`Aggregation`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`>();`})]}),`
`,(0,n.jsx)(t.span,{className:`line`}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#6A737D`,"--shiki-dark":`#6A737D`},children:`  // Runs during the facet's change detection: signals read here are tracked.`})}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`  protected`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:` readonly`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:` describe`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`:`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:` AggregationItemDescription`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:` =`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` (`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#E36209`,"--shiki-dark":`#FFAB70`},children:`_item`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`, { `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#E36209`,"--shiki-dark":`#FFAB70`},children:`selected`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` }) `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`=>`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`    selected `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`?`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:` "Selected, not applied yet"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:` :`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#005CC5`,"--shiki-dark":`#79B8FF`},children:` null`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`;`})]}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`}`})})]})})})})}),`
`,(0,n.jsxs)(t.p,{children:[`The callback receives the item and `,(0,n.jsx)(t.code,{children:`{ selected, level? }`}),` (`,(0,n.jsx)(t.code,{children:`level`}),` is tree-only). It does not apply to the date
variant.`]}),`
`,(0,n.jsx)(t.h3,{id:`full-control-over-the-data-and-the-selection`,children:`Full control over the data and the selection`}),`
`,(0,n.jsxs)(t.p,{children:[`Set `,(0,n.jsx)(t.code,{children:`query`}),`, `,(0,n.jsx)(t.code,{children:`aggregation`}),` and `,(0,n.jsx)(t.code,{children:`selection`}),` together to render an aggregation that belongs to a query the
current app does not manage — an independent facet panel over a per-agent query, for instance. Nothing is
read from or written to the shared stores; every change surfaces through the outputs.`]}),`
`,(0,n.jsx)(c,{id:`aggregation-controlled`,title:`A facet over an unmanaged query`,children:(0,n.jsx)(u,{value:`angular`,children:(0,n.jsx)(n.Fragment,{children:(0,n.jsx)(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-light":`#24292e`,"--shiki-dark":`#e1e4e8`,"--shiki-light-bg":`#fff`,"--shiki-dark-bg":`#24292e`},tabIndex:`0`,title:`agent-language-facet.component.ts`,icon:`<svg viewBox="0 0 24 24"><path d="M1.125 0C.502 0 0 .502 0 1.125v21.75C0 23.498.502 24 1.125 24h21.75c.623 0 1.125-.502 1.125-1.125V1.125C24 .502 23.498 0 22.875 0zm17.363 9.75c.612 0 1.154.037 1.627.111a6.38 6.38 0 0 1 1.306.34v2.458a3.95 3.95 0 0 0-.643-.361 5.093 5.093 0 0 0-.717-.26 5.453 5.453 0 0 0-1.426-.2c-.3 0-.573.028-.819.086a2.1 2.1 0 0 0-.623.242c-.17.104-.3.229-.393.374a.888.888 0 0 0-.14.49c0 .196.053.373.156.529.104.156.252.304.443.444s.423.276.696.41c.273.135.582.274.926.416.47.197.892.407 1.266.628.374.222.695.473.963.753.268.279.472.598.614.957.142.359.214.776.214 1.253 0 .657-.125 1.21-.373 1.656a3.033 3.033 0 0 1-1.012 1.085 4.38 4.38 0 0 1-1.487.596c-.566.12-1.163.18-1.79.18a9.916 9.916 0 0 1-1.84-.164 5.544 5.544 0 0 1-1.512-.493v-2.63a5.033 5.033 0 0 0 3.237 1.2c.333 0 .624-.03.872-.09.249-.06.456-.144.623-.25.166-.108.29-.234.373-.38a1.023 1.023 0 0 0-.074-1.089 2.12 2.12 0 0 0-.537-.5 5.597 5.597 0 0 0-.807-.444 27.72 27.72 0 0 0-1.007-.436c-.918-.383-1.602-.852-2.053-1.405-.45-.553-.676-1.222-.676-2.005 0-.614.123-1.141.369-1.582.246-.441.58-.804 1.004-1.089a4.494 4.494 0 0 1 1.47-.629 7.536 7.536 0 0 1 1.77-.201zm-15.113.188h9.563v2.166H9.506v9.646H6.789v-9.646H3.375z" fill="currentColor" /></svg>`,children:(0,n.jsxs)(t.code,{children:[(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`import`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` { Component, computed, inject, signal } `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`from`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:` "@angular/core"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`;`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`import`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` { AggregationComponent } `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`from`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:` "@sinequa/atomic-angular"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`;`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`import`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:` type`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` { AggregationSelection } `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`from`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:` "@sinequa/atomic-angular"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`;`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`import`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` { fetchQuery, `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`type`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` Aggregation, `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`type`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` Filter, `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`type`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` Query } `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`from`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:` "@sinequa/atomic"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`;`})]}),`
`,(0,n.jsx)(t.span,{className:`line`}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`@`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:`Component`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`({`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`  selector: `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`"agent-language-facet"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`,`})]}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`  imports: [AggregationComponent],`})}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`  template: `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:"`"})]}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`    <Aggregation`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`      name="Languages"`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`      column="language"`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`      [aggregation]="languagesAggregation()"`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`      [selection]="selection()"`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`      [query]="agentQuery"`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`      (selectionChange)="selection.set($event)"`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`      (filtersChange)="applyToQuery($event)"`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`    />`})}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:"  `"}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`,`})]}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`})`})}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`export`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:` class`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:` AgentLanguageFacetComponent`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` {`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`  private`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:` readonly`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#E36209`,"--shiki-dark":`#FFAB70`},children:` agentQuery`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`:`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:` Query`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:` =`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` { name: `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`"agent-query"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`, text: `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`""`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` };`})]}),`
`,(0,n.jsx)(t.span,{className:`line`}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`  protected`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:` readonly`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#E36209`,"--shiki-dark":`#FFAB70`},children:` selection`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:` =`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:` signal`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`<`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:`AggregationSelection`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:` |`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#005CC5`,"--shiki-dark":`#79B8FF`},children:` undefined`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`>(`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#005CC5`,"--shiki-dark":`#79B8FF`},children:`undefined`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`);`})]}),`
`,(0,n.jsx)(t.span,{className:`line`}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#6A737D`,"--shiki-dark":`#6A737D`},children:"  // A stable, typed reference: an inline `{ ...agg, display }` literal in the"})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#6A737D`,"--shiki-dark":`#6A737D`},children:`  // template would reseed the instance on every change-detection pass — see Pitfalls.`})}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`  protected`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:` readonly`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#E36209`,"--shiki-dark":`#FFAB70`},children:` languagesAggregation`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:` =`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:` computed`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`<`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:`Aggregation`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`>(() `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`=>`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#005CC5`,"--shiki-dark":`#79B8FF`},children:` this`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`.`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:`rawAggregation`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`());`})]}),`
`,(0,n.jsx)(t.span,{className:`line`}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`  private`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:` readonly`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#E36209`,"--shiki-dark":`#FFAB70`},children:` rawAggregation`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:` =`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:` signal`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`<`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:`Aggregation`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`>({`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`    name: `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`"Languages"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`,`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`    column: `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`"language"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`,`})]}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`    items: [],`})}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`  } `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`as`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#005CC5`,"--shiki-dark":`#79B8FF`},children:` unknown`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:` as`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:` Aggregation`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`);`})]}),`
`,(0,n.jsx)(t.span,{className:`line`}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`  protected`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:` async`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:` applyToQuery`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`(`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#E36209`,"--shiki-dark":`#FFAB70`},children:`filters`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`:`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:` Filter`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:` |`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#005CC5`,"--shiki-dark":`#79B8FF`},children:` undefined`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`) {`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`    await`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:` fetchQuery`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`({ `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`...`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#005CC5`,"--shiki-dark":`#79B8FF`},children:`this`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`.agentQuery, filters });`})]}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`  }`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`}`})})]})})})})}),`
`,(0,n.jsxs)(t.p,{children:[`The `,(0,n.jsx)(t.code,{children:`aggregation`}),` input is deep-cloned on the way in, so the host's object is never mutated and several
instances can safely share one source object — but any `,(0,n.jsx)(t.strong,{children:`reference change`}),` of that input reseeds the whole
internal state (pages loaded through load-more, tree nodes opened by the user are discarded).`]}),`
`,(0,n.jsx)(t.h2,{id:`options`,children:`Options`}),`
`,(0,n.jsx)(f,{type:{name:{type:`string`,description:`Matched first against the app's aggregation configuration.`},column:{type:`string`,description:`Fallback match, and the column passed to filter.* when applying.`},displayName:{type:`string | undefined`,description:`Header label of the facet, shown as given: no Transloco or syslang lookup. Wins over the display of the filters customization JSON and over the name fallback. Handed to the list, tree or date facet as its header label, so its header, its accessible name and its Search in … texts all follow it. The icon of the facet is not shown, as with a projected label, which still wins over it.`},type:{type:`"auto" | "list" | "tree" | "date"`,default:`"auto"`,description:`Which sub-component renders. auto keeps the isDateColumn / isTree heuristic; set explicitly when it cannot apply.`},searchable:{type:`boolean | undefined`,description:`Search-within-facet. Undefined defers to the aggregation's own setting.`},showFiltersCount:{type:`boolean`,default:`false`,description:`Shows the count of currently applied filters in the header.`},headless:{type:`boolean`,default:`false`,description:`Leaves out the header (icon, title, collapse chevron) for a popover that holds this one facet: the facet is shown without its header. Clear all and Apply are not in the header whichever way the facet is shown: they sit in a bar under the search field, and Select all is a row of its own right above the items. Set by the filter button.`},showCheckbox:{type:`boolean`,default:`true`,description:`Whether to render the per-item checkbox. Selection still toggles on row click when false — pair with a custom aggregationItem template. Ignored by the date variant.`},applyOnSelect:{type:`boolean`,default:`false`,description:`Every selection gesture (row, checkbox, Space/Enter) applies immediately instead of only revealing Apply. Independent of the app-wide quickFilter flag — see Pitfalls.`},itemDescription:{type:`AggregationItemDescription | undefined`,description:`List/tree only. (item, { selected, level? }) => string | null | undefined. A non-empty result is exposed through aria-describedby on the row.`},hideWhenEmpty:{type:`boolean`,default:`false`,description:`Hide the host once it resolves to zero items, instead of a dimmed non-expandable header. Never affects a missing aggregation, which always hides. See How it works.`},syncUrl:{type:`boolean`,default:`true`,description:`When false, applying/clearing updates the store without touching browser history or the URL.`}}}),`
`,(0,n.jsx)(t.h3,{id:`controlled-mode`,children:`Controlled mode`}),`
`,(0,n.jsx)(f,{type:{query:{type:`Query | undefined`,description:`Switches to controlled mode. Operations run against this query instead of the shared one.`},aggregation:{type:`Aggregation | undefined`,description:`Switches to controlled mode. Rendered instead of reading from the shared store — deep-cloned on the way in.`},selection:{type:`AggregationSelection | undefined`,description:`Switches to controlled mode. { kind: "values" | "paths" | "option" | "range", ... } depending on list / tree / date.`},emitOn:{type:`"selection" | "apply"`,default:`"selection"`,description:`Date variant only. selection emits live on every pick/confirm; apply defers to an Apply button, matching list/tree.`}}}),`
`,(0,n.jsx)(t.h2,{id:`pitfalls`,children:`Pitfalls`}),`
`,(0,n.jsxs)(i,{children:[(0,n.jsx)(r,{title:`A label projected into the aggregation component is ignored`,children:(0,n.jsxs)(t.p,{children:[(0,n.jsx)(t.code,{children:`<Aggregation>`}),` projects no `,(0,n.jsx)(t.code,{children:`<label>`}),`: anything you put inside it is not rendered in the header. Set `,(0,n.jsx)(t.code,{children:`displayName`}),`
for a plain text label. For custom markup (an icon, some formatting), skip the wrapper and use
`,(0,n.jsx)(t.code,{children:`<aggregation-list>`}),`, `,(0,n.jsx)(t.code,{children:`<aggregation-tree>`}),` or `,(0,n.jsx)(t.code,{children:`<aggregation-date>`}),` directly, with a projected `,(0,n.jsx)(t.code,{children:`<label>`}),`. That
label wins over `,(0,n.jsx)(t.code,{children:`displayName`}),`, and the accessible names of the facet follow it.`]})}),(0,n.jsx)(r,{title:`A facet doesn't render at all, even though the column exists`,children:(0,n.jsxs)(t.p,{children:[(0,n.jsx)(t.code,{children:`<Aggregation>`}),` (and `,(0,n.jsx)(t.code,{children:`<aggregation-list>`}),`/`,(0,n.jsx)(t.code,{children:`<aggregation-tree>`}),` directly) hides itself `,(0,n.jsx)(t.strong,{children:`unconditionally`}),` when
the aggregation is `,(0,n.jsx)(t.strong,{children:`missing`}),` — no entry in the store matching `,(0,n.jsx)(t.code,{children:`name`}),`/`,(0,n.jsx)(t.code,{children:`column`}),`, most often a typo, or an
empty `,(0,n.jsx)(t.code,{children:`[aggregation]`}),` in controlled mode. This is different from resolving to zero items, which stays visible
by default. `,(0,n.jsx)(t.code,{children:`hideWhenEmpty`}),` has no effect on a missing aggregation. Check first that the page fills the store
after each search (`,(0,n.jsx)(t.code,{children:`aggregationsStore.update(result.aggregations)`}),`, see above) — when it does not, every facet
is missing, whatever its `,(0,n.jsx)(t.code,{children:`name`}),`; then check the `,(0,n.jsx)(t.code,{children:`name`}),`/`,(0,n.jsx)(t.code,{children:`column`}),` values against the aggregations the query
actually returns.`]})}),(0,n.jsx)(r,{title:`hideWhenEmpty is set, but the date facet never hides`,children:(0,n.jsxs)(t.p,{children:[`Expected — a date facet has no "resolved but empty" state: it is either missing (always hidden) or present
(always visible), because its custom range stays usable with no bucket at all. `,(0,n.jsx)(t.code,{children:`hideWhenEmpty`}),` only ever
affects `,(0,n.jsx)(t.code,{children:`<aggregation-list>`}),`/`,(0,n.jsx)(t.code,{children:`<aggregation-tree>`}),`.`]})}),(0,n.jsx)(r,{title:`Ticking a tree node's checkbox doesn't apply the filter, even with quickFilter on`,children:(0,n.jsxs)(t.p,{children:[`Expected, and the same contract as the list. The app-wide `,(0,n.jsx)(t.code,{children:`features.quickFilter`}),` flag is a `,(0,n.jsx)(t.strong,{children:`node-label`}),`
shortcut only — clicking the label applies in one gesture, but the checkbox, the row and Space/Enter always
just select and reveal the `,(0,n.jsx)(t.strong,{children:`Apply`}),` button. Set `,(0,n.jsx)(t.code,{children:`[applyOnSelect]="true"`}),` on the instance to make every
gesture apply immediately, independently of the app-wide flag.`]})}),(0,n.jsx)(r,{title:`Text added inside an aggregationItem template is never announced by a screen reader`,children:(0,n.jsxs)(t.p,{children:[`Each row (the list's `,(0,n.jsx)(t.code,{children:`option`}),`, the tree's `,(0,n.jsx)(t.code,{children:`treeitem`}),`) is named by an `,(0,n.jsx)(t.code,{children:`aria-label`}),` the component sets, and an
`,(0,n.jsx)(t.code,{children:`aria-label`}),` replaces the row's content in its accessible name — `,(0,n.jsx)(t.code,{children:`sr-only`}),` included. Use `,(0,n.jsx)(t.code,{children:`itemDescription`}),`
instead (see Recipes): it goes through `,(0,n.jsx)(t.code,{children:`aria-describedby`}),`, which the `,(0,n.jsx)(t.code,{children:`aria-label`}),` does not override.`]})}),(0,n.jsx)(r,{title:`A custom aggregationItem template stops highlighting the search match, and clicking it no longer applies instantly`,children:(0,n.jsxs)(t.p,{children:[`Both behaviours are part of the `,(0,n.jsx)(t.strong,{children:`default`}),` label only. Projecting a custom template replaces that whole
region, so you lose the built-in search highlight and the quick-filter click-to-apply along with it — this is
intentional, not a bug to work around. Re-apply the highlight yourself with the public `,(0,n.jsx)(t.code,{children:`highlightWord`}),` pipe,
using the `,(0,n.jsx)(t.code,{children:`searchText`}),` the template context already gives you.`]})}),(0,n.jsx)(r,{title:`A custom item template in a list renders with overlapping or misaligned rows`,children:(0,n.jsxs)(t.p,{children:[`The `,(0,n.jsx)(t.strong,{children:`list`}),` virtualizer estimates row height at a fixed ~32px and never measures — keep a custom list item
roughly that height, or rows start to overlap. The `,(0,n.jsx)(t.strong,{children:`tree`}),` virtualizer measures each row instead, so a custom
tree item is free to vary in height.`]})}),(0,n.jsxs)(r,{title:`A controlled instance keeps reseeding, or the template fails to compile`,children:[(0,n.jsxs)(t.p,{children:[`An inline object literal on `,(0,n.jsx)(t.code,{children:`[aggregation]`}),` — `,(0,n.jsx)(t.code,{children:`[aggregation]="{ ...agg, display: label }"`}),` — is a `,(0,n.jsx)(t.strong,{children:`new
reference on every change-detection pass`}),`, and any reference change reseeds the whole instance (discarding
load-more pages and open tree nodes). It also fails to compile: the raw `,(0,n.jsx)(t.code,{children:`Aggregation`}),` type from
`,(0,n.jsx)(t.code,{children:`@sinequa/atomic`}),` has no `,(0,n.jsx)(t.code,{children:`display`}),` field, so the literal trips the excess-property check.`]}),(0,n.jsxs)(t.p,{children:[`Build the object once, in a `,(0,n.jsx)(t.code,{children:`computed()`}),` or a plain field, and pass that stable reference instead — see
`,(0,n.jsx)(t.a,{href:`#full-control-over-the-data-and-the-selection`,children:`Full control over the data and the selection`}),` above.`]})]})]}),`
`,(0,n.jsx)(t.h2,{id:`whats-next`,children:`What's next`}),`
`,(0,n.jsxs)(s,{children:[(0,n.jsx)(o,{title:`Data visualization`,href:`/atomic-angular/dataviz`,children:(0,n.jsx)(t.p,{children:`Render the same aggregation data as a chart instead of a list — bar charts, heatmaps, timelines.`})}),(0,n.jsx)(o,{title:`Getting started`,href:`/atomic-angular/start`,children:(0,n.jsx)(t.p,{children:`Connect a client and run your first query, if you have not yet.`})})]})]})}function c(e={}){let{wrapper:t}=e.components||{};return t?(0,n.jsx)(t,{...e,children:(0,n.jsx)(s,{...e})}):s(e)}function l(e,t){throw Error(`Expected `+(t?`component`:`object`)+" `"+e+"` to be defined: you likely forgot to import, pass, or provide it.")}export{i as _markdown,c as default,r as frontmatter,a as structuredData,o as toc};