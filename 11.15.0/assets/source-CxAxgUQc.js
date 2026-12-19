import{r as e}from"./rolldown-runtime-XKyaHtl9.js";import{t}from"./jsx-runtime-LKYXHABd.js";var n=e(t()),r={title:`Applied filters`,description:`Show what the query is currently filtered by, as one removable chip per value — the counterpart of the filters bar, which shows what a user can filter on.`,icon:`Tags`},i=`

\`<applied-filters>\` shows what the query **is** filtered by, one chip per value. Contrast with
[Filters bar](/atomic-angular/filters/filters-bar), which shows what a user **can** filter on.

<Callout title="Concept — one entry, several chips">
  \`QueryParamsStore\` keeps **one filter entry per field or per aggregation** — three selected authors are a
  single \`values\` array, and two selected date buckets are a nested \`or\` tree. Rendering that directly would
  show one chip for three choices, and removing it would drop all three. \`<applied-filters>\` expands each entry
  into one chip per value first, so each one can be removed independently.
</Callout>

## Minimal example [#minimal-example]

<CodeSample id="applied-filters-basic" title="One removable chip per applied value">
  <Lang value="angular">
    \`\`\`ts title="search.page.ts"
    import { Component, inject } from "@angular/core";
    import { AppliedFiltersComponent } from "@sinequa/atomic-angular";
    import { QueryService } from "@sinequa/atomic-angular";

    @Component({
      selector: "search-page",
      imports: [AppliedFiltersComponent],
      template: \` <applied-filters (changed)="search()" /> \`
    })
    export class SearchPage {
      private readonly queryService = inject(QueryService);

      protected search() {
        this.queryService.search().subscribe();
      }
    }
    \`\`\`
  </Lang>
</CodeSample>

\`(changed)\` fires on any mutation — a removal or a full clear alike — so a host that only needs to re-run its
query can bind that one output and ignore the more precise \`(removed)\`/\`(cleared)\`.

## How it works [#how-it-works]

<Mermaid
  svg="<svg xmlns=&#x22;http://www.w3.org/2000/svg&#x22; viewBox=&#x22;0 0 468.7599999999999 633.7&#x22; width=&#x22;468.7599999999999&#x22; height=&#x22;633.7&#x22; style=&#x22;--bg:var(--color-fd-card);--fg:var(--color-fd-foreground);--line:var(--color-fd-muted-foreground);--accent:var(--color-fd-primary);--muted:var(--color-fd-muted-foreground);--surface:var(--color-fd-secondary);--border:color-mix(in oklab, var(--color-fd-muted-foreground) 70%, var(--color-fd-border))&#x22;>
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
<polyline class=&#x22;edge&#x22; data-from=&#x22;A&#x22; data-to=&#x22;B&#x22; data-style=&#x22;solid&#x22; data-arrow-start=&#x22;false&#x22; data-arrow-end=&#x22;true&#x22; points=&#x22;215.48449999999997,44.900000000000006 215.48449999999997,92.9&#x22; fill=&#x22;none&#x22; stroke=&#x22;var(--_line)&#x22; stroke-width=&#x22;1&#x22; marker-end=&#x22;url(#arrowhead)&#x22; />
<polyline class=&#x22;edge&#x22; data-from=&#x22;B&#x22; data-to=&#x22;C&#x22; data-style=&#x22;solid&#x22; data-arrow-start=&#x22;false&#x22; data-arrow-end=&#x22;true&#x22; points=&#x22;215.48449999999997,129.8 215.48449999999997,177.8&#x22; fill=&#x22;none&#x22; stroke=&#x22;var(--_line)&#x22; stroke-width=&#x22;1&#x22; marker-end=&#x22;url(#arrowhead)&#x22; />
<polyline class=&#x22;edge&#x22; data-from=&#x22;C&#x22; data-to=&#x22;D&#x22; data-style=&#x22;solid&#x22; data-arrow-start=&#x22;false&#x22; data-arrow-end=&#x22;true&#x22; points=&#x22;215.48449999999997,214.70000000000002 215.48449999999997,262.70000000000005&#x22; fill=&#x22;none&#x22; stroke=&#x22;var(--_line)&#x22; stroke-width=&#x22;1&#x22; marker-end=&#x22;url(#arrowhead)&#x22; />
<polyline class=&#x22;edge&#x22; data-from=&#x22;D&#x22; data-to=&#x22;E&#x22; data-style=&#x22;solid&#x22; data-arrow-start=&#x22;false&#x22; data-arrow-end=&#x22;true&#x22; points=&#x22;215.48449999999997,299.6 215.48449999999997,347.6&#x22; fill=&#x22;none&#x22; stroke=&#x22;var(--_line)&#x22; stroke-width=&#x22;1&#x22; marker-end=&#x22;url(#arrowhead)&#x22; />
<polyline class=&#x22;edge&#x22; data-from=&#x22;E&#x22; data-to=&#x22;F&#x22; data-style=&#x22;solid&#x22; data-arrow-start=&#x22;false&#x22; data-arrow-end=&#x22;true&#x22; data-label=&#x22;values remain&#x22; points=&#x22;181.07583333333332,384.5 181.07583333333332,420.50000000000006 95.2945,420.50000000000006 95.2945,500.80000000000007&#x22; fill=&#x22;none&#x22; stroke=&#x22;var(--_line)&#x22; stroke-width=&#x22;1&#x22; marker-end=&#x22;url(#arrowhead)&#x22; />
<polyline class=&#x22;edge&#x22; data-from=&#x22;E&#x22; data-to=&#x22;G&#x22; data-style=&#x22;solid&#x22; data-arrow-start=&#x22;false&#x22; data-arrow-end=&#x22;true&#x22; data-label=&#x22;nothing remains&#x22; points=&#x22;249.89316666666664,384.5 249.89316666666664,420.50000000000006 335.67449999999997,420.50000000000006 335.67449999999997,500.80000000000007&#x22; fill=&#x22;none&#x22; stroke=&#x22;var(--_line)&#x22; stroke-width=&#x22;1&#x22; marker-end=&#x22;url(#arrowhead)&#x22; />
<polyline class=&#x22;edge&#x22; data-from=&#x22;F&#x22; data-to=&#x22;H&#x22; data-style=&#x22;solid&#x22; data-arrow-start=&#x22;false&#x22; data-arrow-end=&#x22;true&#x22; points=&#x22;95.2945,537.7 95.2945,561.7 215.4845,561.7 215.4845,585.7&#x22; fill=&#x22;none&#x22; stroke=&#x22;var(--_line)&#x22; stroke-width=&#x22;1&#x22; marker-end=&#x22;url(#arrowhead)&#x22; />
<polyline class=&#x22;edge&#x22; data-from=&#x22;G&#x22; data-to=&#x22;H&#x22; data-style=&#x22;solid&#x22; data-arrow-start=&#x22;false&#x22; data-arrow-end=&#x22;true&#x22; points=&#x22;335.67449999999997,537.7 335.67449999999997,561.7 215.4845,561.7 215.4845,585.7&#x22; fill=&#x22;none&#x22; stroke=&#x22;var(--_line)&#x22; stroke-width=&#x22;1&#x22; marker-end=&#x22;url(#arrowhead)&#x22; />
<g class=&#x22;edge-label&#x22; data-from=&#x22;E&#x22; data-to=&#x22;F&#x22; data-label=&#x22;values remain&#x22;>
  <rect x=&#x22;53.2945&#x22; y=&#x22;427.50000000000006&#x22; width=&#x22;83.584&#x22; height=&#x22;30.3&#x22; rx=&#x22;2&#x22; ry=&#x22;2&#x22; fill=&#x22;var(--bg)&#x22; stroke=&#x22;var(--_inner-stroke)&#x22; stroke-width=&#x22;1&#x22; />
  <text x=&#x22;95.0865&#x22; y=&#x22;442.65000000000003&#x22; text-anchor=&#x22;middle&#x22; font-size=&#x22;11&#x22; font-weight=&#x22;400&#x22; fill=&#x22;var(--_text-sec)&#x22; dy=&#x22;3.8499999999999996&#x22;>values remain</text>
</g>
<g class=&#x22;edge-label&#x22; data-from=&#x22;E&#x22; data-to=&#x22;G&#x22; data-label=&#x22;nothing remains&#x22;>
  <rect x=&#x22;289.67449999999997&#x22; y=&#x22;427.50000000000006&#x22; width=&#x22;91.9&#x22; height=&#x22;30.3&#x22; rx=&#x22;2&#x22; ry=&#x22;2&#x22; fill=&#x22;var(--bg)&#x22; stroke=&#x22;var(--_inner-stroke)&#x22; stroke-width=&#x22;1&#x22; />
  <text x=&#x22;335.62449999999995&#x22; y=&#x22;442.65000000000003&#x22; text-anchor=&#x22;middle&#x22; font-size=&#x22;11&#x22; font-weight=&#x22;400&#x22; fill=&#x22;var(--_text-sec)&#x22; dy=&#x22;3.8499999999999996&#x22;>nothing remains</text>
</g>
<g class=&#x22;node&#x22; data-id=&#x22;A&#x22; data-label=&#x22;QueryParamsStore.filters()&#x22; data-shape=&#x22;rectangle&#x22;>
  <rect x=&#x22;115.2225&#x22; y=&#x22;8&#x22; width=&#x22;200.52399999999994&#x22; height=&#x22;36.900000000000006&#x22; rx=&#x22;0&#x22; ry=&#x22;0&#x22; fill=&#x22;var(--_node-fill)&#x22; stroke=&#x22;var(--_node-stroke)&#x22; stroke-width=&#x22;0.75&#x22; />
  <text x=&#x22;215.48449999999997&#x22; y=&#x22;26.450000000000003&#x22; text-anchor=&#x22;middle&#x22; font-size=&#x22;13&#x22; font-weight=&#x22;500&#x22; fill=&#x22;var(--_text)&#x22; dy=&#x22;4.55&#x22;>QueryParamsStore.filters()</text>
</g>
<g class=&#x22;node&#x22; data-id=&#x22;B&#x22; data-label=&#x22;filterLeaves — flatten and/or trees&#x22; data-shape=&#x22;rectangle&#x22;>
  <rect x=&#x22;98.54999999999995&#x22; y=&#x22;92.9&#x22; width=&#x22;233.869&#x22; height=&#x22;36.900000000000006&#x22; rx=&#x22;0&#x22; ry=&#x22;0&#x22; fill=&#x22;var(--_node-fill)&#x22; stroke=&#x22;var(--_node-stroke)&#x22; stroke-width=&#x22;0.75&#x22; />
  <text x=&#x22;215.48449999999997&#x22; y=&#x22;111.35000000000001&#x22; text-anchor=&#x22;middle&#x22; font-size=&#x22;13&#x22; font-weight=&#x22;500&#x22; fill=&#x22;var(--_text)&#x22; dy=&#x22;4.55&#x22;>filterLeaves — flatten and/or trees</text>
</g>
<g class=&#x22;node&#x22; data-id=&#x22;C&#x22; data-label=&#x22;one chip per value&#x22; data-shape=&#x22;rectangle&#x22;>
  <rect x=&#x22;140.78699999999998&#x22; y=&#x22;177.8&#x22; width=&#x22;149.395&#x22; height=&#x22;36.900000000000006&#x22; rx=&#x22;0&#x22; ry=&#x22;0&#x22; fill=&#x22;var(--_node-fill)&#x22; stroke=&#x22;var(--_node-stroke)&#x22; stroke-width=&#x22;0.75&#x22; />
  <text x=&#x22;215.48449999999997&#x22; y=&#x22;196.25&#x22; text-anchor=&#x22;middle&#x22; font-size=&#x22;13&#x22; font-weight=&#x22;500&#x22; fill=&#x22;var(--_text)&#x22; dy=&#x22;4.55&#x22;>one chip per value</text>
</g>
<g class=&#x22;node&#x22; data-id=&#x22;D&#x22; data-label=&#x22;click x on a chip&#x22; data-shape=&#x22;rectangle&#x22;>
  <rect x=&#x22;148.56749999999997&#x22; y=&#x22;262.70000000000005&#x22; width=&#x22;133.834&#x22; height=&#x22;36.900000000000006&#x22; rx=&#x22;0&#x22; ry=&#x22;0&#x22; fill=&#x22;var(--_node-fill)&#x22; stroke=&#x22;var(--_node-stroke)&#x22; stroke-width=&#x22;0.75&#x22; />
  <text x=&#x22;215.48449999999997&#x22; y=&#x22;281.15000000000003&#x22; text-anchor=&#x22;middle&#x22; font-size=&#x22;13&#x22; font-weight=&#x22;500&#x22; fill=&#x22;var(--_text)&#x22; dy=&#x22;4.55&#x22;>click x on a chip</text>
</g>
<g class=&#x22;node&#x22; data-id=&#x22;E&#x22; data-label=&#x22;rebuildWithout(source, chip)&#x22; data-shape=&#x22;rectangle&#x22;>
  <rect x=&#x22;112.2585&#x22; y=&#x22;347.6&#x22; width=&#x22;206.45199999999994&#x22; height=&#x22;36.900000000000006&#x22; rx=&#x22;0&#x22; ry=&#x22;0&#x22; fill=&#x22;var(--_node-fill)&#x22; stroke=&#x22;var(--_node-stroke)&#x22; stroke-width=&#x22;0.75&#x22; />
  <text x=&#x22;215.48449999999997&#x22; y=&#x22;366.05&#x22; text-anchor=&#x22;middle&#x22; font-size=&#x22;13&#x22; font-weight=&#x22;500&#x22; fill=&#x22;var(--_text)&#x22; dy=&#x22;4.55&#x22;>rebuildWithout(source, chip)</text>
</g>
<g class=&#x22;node&#x22; data-id=&#x22;F&#x22; data-label=&#x22;updateFilter / addFilter&#x22; data-shape=&#x22;rectangle&#x22;>
  <rect x=&#x22;8&#x22; y=&#x22;500.80000000000007&#x22; width=&#x22;174.589&#x22; height=&#x22;36.900000000000006&#x22; rx=&#x22;0&#x22; ry=&#x22;0&#x22; fill=&#x22;var(--_node-fill)&#x22; stroke=&#x22;var(--_node-stroke)&#x22; stroke-width=&#x22;0.75&#x22; />
  <text x=&#x22;95.2945&#x22; y=&#x22;519.2500000000001&#x22; text-anchor=&#x22;middle&#x22; font-size=&#x22;13&#x22; font-weight=&#x22;500&#x22; fill=&#x22;var(--_text)&#x22; dy=&#x22;4.55&#x22;>updateFilter / addFilter</text>
</g>
<g class=&#x22;node&#x22; data-id=&#x22;G&#x22; data-label=&#x22;removeFilterByName / removeFilter&#x22; data-shape=&#x22;rectangle&#x22;>
  <rect x=&#x22;210.589&#x22; y=&#x22;500.80000000000007&#x22; width=&#x22;250.17099999999994&#x22; height=&#x22;36.900000000000006&#x22; rx=&#x22;0&#x22; ry=&#x22;0&#x22; fill=&#x22;var(--_node-fill)&#x22; stroke=&#x22;var(--_node-stroke)&#x22; stroke-width=&#x22;0.75&#x22; />
  <text x=&#x22;335.67449999999997&#x22; y=&#x22;519.2500000000001&#x22; text-anchor=&#x22;middle&#x22; font-size=&#x22;13&#x22; font-weight=&#x22;500&#x22; fill=&#x22;var(--_text)&#x22; dy=&#x22;4.55&#x22;>removeFilterByName / removeFilter</text>
</g>
<g class=&#x22;node&#x22; data-id=&#x22;H&#x22; data-label=&#x22;changed&#x22; data-shape=&#x22;rectangle&#x22;>
  <rect x=&#x22;168.5745&#x22; y=&#x22;585.7&#x22; width=&#x22;93.82&#x22; height=&#x22;36.900000000000006&#x22; rx=&#x22;0&#x22; ry=&#x22;0&#x22; fill=&#x22;var(--_node-fill)&#x22; stroke=&#x22;var(--_node-stroke)&#x22; stroke-width=&#x22;0.75&#x22; />
  <text x=&#x22;215.4845&#x22; y=&#x22;604.1500000000001&#x22; text-anchor=&#x22;middle&#x22; font-size=&#x22;13&#x22; font-weight=&#x22;500&#x22; fill=&#x22;var(--_text)&#x22; dy=&#x22;4.55&#x22;>changed</text>
</g>
</svg>"
  chart="flowchart TD
    A[&#x22;QueryParamsStore.filters()&#x22;] --> B[&#x22;filterLeaves — flatten and/or trees&#x22;]
    B --> C[&#x22;one chip per value&#x22;]
    C --> D[&#x22;click x on a chip&#x22;]
    D --> E[&#x22;rebuildWithout(source, chip)&#x22;]
    E -->|&#x22;values remain&#x22;| F[&#x22;updateFilter / addFilter&#x22;]
    E -->|&#x22;nothing remains&#x22;| G[&#x22;removeFilterByName / removeFilter&#x22;]
    F --> H[&#x22;changed&#x22;]
    G --> H"
/>

Removing a chip never deletes the whole stored entry outright: \`rebuildWithout\` returns the entry **minus**
that one value, so the aggregation's other selections survive. A named entry (one carrying the aggregation's
\`name\`) is *replaced* through \`updateFilter\` rather than patched, because \`updateFilter\` only ever merges —
growing a selection, never shrinking it.

Two values applied on the same field without a name — two metadata clicks, say — are
stored as an \`or\` group of the two leaves, so each chip keeps its \`display\` ("company: Apple", not
"company: APPLE"). The query still sends them as the \`in\` list they used to be (\`QueryParamsStore.getQuery()\`):
the server ranks the two shapes differently. An \`and\` of values (both values required, "Google AND Bill Gates")
shows one chip per value, prefixed by its own field; removing one leaves the other as a plain filter. Only an \`and\`
of comparisons on one field (a bounded distribution bucket) is a single chip.

A chip's identity is its **leaf filter**, not its value: a date distribution's two bounds can share one value
("This year" is \`modified >= 2026-01-01\`, "Before this year" is \`modified < 2026-01-01\`, differing only by
operator), so tracking by value would make removing one chip drop both.

## Recipes [#recipes]

### Two backends sharing one screen [#two-backends-sharing-one-screen]

Both scopes would otherwise fight over the URL query parameters they have in common.

<CodeSample id="applied-filters-no-sync" title="A second, independent filter list">
  <Lang value="angular">
    \`\`\`ts title="sample.component.ts"
    import { Component } from "@angular/core";
    import { AppliedFiltersComponent } from "@sinequa/atomic-angular";

    @Component({
      selector: "sample-component",
      imports: [AppliedFiltersComponent],
      template: \` <applied-filters [syncUrl]="false" (changed)="search()" /> \`
    })
    export class SampleComponent {
      protected search() {
        // re-run the second backend's own query here
      }
    }
    \`\`\`
  </Lang>
</CodeSample>

### Controlled — the caller owns the state [#controlled--the-caller-owns-the-state]

<CodeSample id="applied-filters-controlled" title="Filters supplied and stored by the host">
  <Lang value="angular">
    \`\`\`ts title="sample.component.ts"
    import { Component, signal } from "@angular/core";
    import { AppliedFiltersComponent } from "@sinequa/atomic-angular";
    import type { LegacyFilter } from "@sinequa/atomic";

    @Component({
      selector: "sample-component",
      imports: [AppliedFiltersComponent],
      template: \`
        <applied-filters
          [filters]="applied()"
          (filtersChange)="applied.set($event)"
          (changed)="search()" />
      \`
    })
    export class SampleComponent {
      protected readonly applied = signal<LegacyFilter[]>([]);

      protected search() {
        // re-run the query against applied()
      }
    }
    \`\`\`
  </Lang>
</CodeSample>

Providing \`[filters]\` writes nothing to \`QueryParamsStore\`: the component only renders what it is given and
emits what the caller should keep on \`(filtersChange)\`.

### Aggregation icon instead of its name [#aggregation-icon-instead-of-its-name]

When the aggregation has an \`icon\` in the custom JSON \`filters\` (the entry that dresses its facet title), the
chip shows that icon in place of the \`<name>:\` prefix. The name remains the icon's tooltip and its text for
screen readers, and an aggregation without an icon keeps \`<name>:\`. Turn it off to always show the name.

<CodeSample id="applied-filters-field-icon" title="Always show the name, never the icon">
  <Lang value="angular">
    \`\`\`ts title="sample.component.ts"
    import { Component } from "@angular/core";
    import { AppliedFiltersComponent } from "@sinequa/atomic-angular";

    @Component({
      selector: "sample-component",
      imports: [AppliedFiltersComponent],
      template: \` <applied-filters [fieldIcon]="false" /> \`
    })
    export class SampleComponent {}
    \`\`\`
  </Lang>
</CodeSample>

The icon is looked up by aggregation name first, then by column, like the facet's own title. It only applies
while \`showField\` is on.

### Reconciling a facet's own selection after a removal [#reconciling-a-facets-own-selection-after-a-removal]

A facet lit from its own local selection state has to reconcile after a chip is removed elsewhere on the
page — neither the value nor the object reference survives the round-trip (the store rebuilds entries by
spreading them), so compare on \`filterKey\` instead:

\`\`\`ts title="reconcile.ts" partial
import { filterKey, filterLeaves } from "@sinequa/atomic-angular";

const inStore = new Set(
  queryParamsStore.filters().flatMap(filterLeaves).map(filterKey)
);
selection.update(current =>
  current.filter(s => inStore.has(filterKey(s.filter)))
);
\`\`\`

## Options [#options]

<TypeTable
  type="{
  filters: {
    type: &#x22;LegacyFilter[] | undefined&#x22;,
    description: &#x22;Switches to controlled mode. Omit to read QueryParamsStore.&#x22;
  },
  syncUrl: {
    type: &#x22;boolean&#x22;,
    default: &#x22;true&#x22;,
    description: &#x22;Whether a removal is reflected in the URL.&#x22;
  },
  showField: {
    type: &#x22;boolean&#x22;,
    default: &#x22;true&#x22;,
    description:
      &#x22;Whether each chip is prefixed with its aggregation (or field) name. No prefix when there is none, or when it equals the chip's display.&#x22;
  },
  fieldIcon: {
    type: &#x22;boolean&#x22;,
    default: &#x22;true&#x22;,
    description:
      &#x22;Show the aggregation's custom-JSON icon instead of its name, when it has one. Needs showField.&#x22;
  },
  variant: {
    type: 'TagVariants[&#x22;variant&#x22;]',
    description:
      &#x22;Chip fill, passed to galactik's tag. null opts out — and silently neutralises scheme too, see Pitfalls.&#x22;
  },
  scheme: { type: 'TagVariants[&#x22;scheme&#x22;]', default: '&#x22;grey&#x22;' },
  size: { type: 'TagVariants[&#x22;size&#x22;]', default: '&#x22;sm&#x22;' },
  chipClass: {
    type: &#x22;string&#x22;,
    default: '&#x22;&#x22;',
    description: &#x22;Extra classes merged onto each chip.&#x22;
  }
}"
/>

### Exports [#exports]

<TypeTable
  type="{
  AppliedFilterChip: {
    type: &#x22;type&#x22;,
    description:
      &#x22;{ field, name?, icon?, value, display, leaf, source, id } — one rendered value.&#x22;
  },
  filterLeaves: {
    type: &#x22;(filter: LegacyFilter) => LegacyFilter[]&#x22;,
    description:
      &#x22;The leaf filters of an entry, flattening a nested and/or tree.&#x22;
  },
  filterValues: {
    type: &#x22;(filter: LegacyFilter) => string[]&#x22;,
    description:
      &#x22;Every value a filter carries. Not unique — see filterLeaves for identity.&#x22;
  },
  filterKey: {
    type: &#x22;(leaf: LegacyFilter) => string&#x22;,
    description: 'A leaf\\'s stable identity: &#x22;field|operator|value|values&#x22;.'
  },
  rebuildWithout: {
    type: &#x22;(source, chip) => LegacyFilter | undefined&#x22;,
    description:
      &#x22;The filter left once one chip is dropped, or undefined when nothing remains.&#x22;
  }
}"
/>

## Folding [#folding]

When the chips wrap onto more than \`maxLines\` lines (2 by default), the list is folded to that height: the rest sits behind a
fade, and a **Show more** button appears at the bottom right of the zone while the pointer is on it or the focus is in it (always
on a screen with no hover). It unfolds the list with a short height animation, and the same button says **Show less**. The chips in
the folded part are \`inert\`, so a remove button nobody can see is not a tab stop. \`maxLines="0"\` never folds.

## Pitfalls [#pitfalls]

<Accordions>
  <Accordion title="Removing one value from a multi-value filter removes them all">
    That would mean \`rebuildWithout\` is being bypassed — check that removal goes through the component's own
    \`(click)\` handler rather than a custom one calling \`queryParamsStore.removeFilter\` directly, which drops the
    whole entry regardless of which value was clicked.
  </Accordion>

  <Accordion title="Two chips with different labels both disappear when only one is removed">
    This is the distribution-bounds trap: two chips can share the same **value** (two ends of a bucket), so a
    value-keyed removal drops both. \`<applied-filters>\` itself keys removal on the chip's **leaf**, not its value,
    so this should not happen inside the component — but if you reconcile your own selection state afterward,
    make sure you compare with \`filterKey\`, not the chip's \`value\`.
  </Accordion>

  <Accordion title="Passing variant=null unexpectedly changes the chip's colour scheme too">
    Documented, not a bug: the tag's colours come from a \`variant\` × \`scheme\` compound pair, and
    \`class-variance-authority\` treats an explicit \`null\` as opting out of the whole variant — which silently
    neutralises \`scheme\` along with it. Leave \`variant\` \`undefined\` (the default) unless you specifically want to
    opt out of both together.
  </Accordion>

  <Accordion title="The component takes up no space when nothing is applied, but I expected a placeholder">
    Deliberate — the host is hidden (\`class.hidden\`) whenever there are zero chips, so no empty gap is left in a
    \`flex\`/\`grid\` layout that uses \`gap\` between siblings. There is no built-in "no filters applied" placeholder;
    render your own conditionally on the chip count if you need one.
  </Accordion>
</Accordions>

## What's next [#whats-next]

<Cards>
  <Card title="Filters bar" href="/atomic-angular/filters/filters-bar">
    What a user can filter on — the counterpart this component's chips come
    from.
  </Card>

  <Card title="Aggregation" href="/atomic-angular/filters/aggregation">
    Where a selection actually gets made, before it reaches the applied-filters
    store.
  </Card>
</Cards>
`,a={contents:[{heading:void 0,content:"`<applied-filters>` shows what the query **is** filtered by, one chip per value. Contrast with\nFilters bar, which shows what a user **can** filter on."},{heading:void 0,content:"`QueryParamsStore` keeps **one filter entry per field or per aggregation** — three selected authors are a\nsingle `values` array, and two selected date buckets are a nested `or` tree. Rendering that directly would\nshow one chip for three choices, and removing it would drop all three. `<applied-filters>` expands each entry\ninto one chip per value first, so each one can be removed independently."},{heading:`minimal-example`,content:"`(changed)` fires on any mutation — a removal or a full clear alike — so a host that only needs to re-run its\nquery can bind that one output and ignore the more precise `(removed)`/`(cleared)`."},{heading:`how-it-works`,content:"Removing a chip never deletes the whole stored entry outright: `rebuildWithout` returns the entry **minus**\nthat one value, so the aggregation's other selections survive. A named entry (one carrying the aggregation's\n`name`) is *replaced* through `updateFilter` rather than patched, because `updateFilter` only ever merges —\ngrowing a selection, never shrinking it."},{heading:`how-it-works`,content:'Two values applied on the same field without a name — two metadata clicks, say — are\nstored as an `or` group of the two leaves, so each chip keeps its `display` ("company: Apple", not\n"company: APPLE"). The query still sends them as the `in` list they used to be (`QueryParamsStore.getQuery()`):\nthe server ranks the two shapes differently. An `and` of values (both values required, "Google AND Bill Gates")\nshows one chip per value, prefixed by its own field; removing one leaves the other as a plain filter. Only an `and`\nof comparisons on one field (a bounded distribution bucket) is a single chip.'},{heading:`how-it-works`,content:`A chip's identity is its **leaf filter**, not its value: a date distribution's two bounds can share one value
("This year" is \`modified >= 2026-01-01\`, "Before this year" is \`modified < 2026-01-01\`, differing only by
operator), so tracking by value would make removing one chip drop both.`},{heading:`two-backends-sharing-one-screen`,content:`Both scopes would otherwise fight over the URL query parameters they have in common.`},{heading:`controlled--the-caller-owns-the-state`,content:"Providing `[filters]` writes nothing to `QueryParamsStore`: the component only renders what it is given and\nemits what the caller should keep on `(filtersChange)`."},{heading:`aggregation-icon-instead-of-its-name`,content:"When the aggregation has an `icon` in the custom JSON `filters` (the entry that dresses its facet title), the\nchip shows that icon in place of the `<name>:` prefix. The name remains the icon's tooltip and its text for\nscreen readers, and an aggregation without an icon keeps `<name>:`. Turn it off to always show the name."},{heading:`aggregation-icon-instead-of-its-name`,content:"The icon is looked up by aggregation name first, then by column, like the facet's own title. It only applies\nwhile `showField` is on."},{heading:`reconciling-a-facets-own-selection-after-a-removal`,content:`A facet lit from its own local selection state has to reconcile after a chip is removed elsewhere on the
page — neither the value nor the object reference survives the round-trip (the store rebuilds entries by
spreading them), so compare on \`filterKey\` instead:`},{heading:`options`,content:`<TypeTable
  type="{
  filters: {
    type: &#x22;LegacyFilter[] | undefined&#x22;,
    description: &#x22;Switches to controlled mode. Omit to read QueryParamsStore.&#x22;
  },
  syncUrl: {
    type: &#x22;boolean&#x22;,
    default: &#x22;true&#x22;,
    description: &#x22;Whether a removal is reflected in the URL.&#x22;
  },
  showField: {
    type: &#x22;boolean&#x22;,
    default: &#x22;true&#x22;,
    description:
      &#x22;Whether each chip is prefixed with its aggregation (or field) name. No prefix when there is none, or when it equals the chip's display.&#x22;
  },
  fieldIcon: {
    type: &#x22;boolean&#x22;,
    default: &#x22;true&#x22;,
    description:
      &#x22;Show the aggregation's custom-JSON icon instead of its name, when it has one. Needs showField.&#x22;
  },
  variant: {
    type: 'TagVariants[&#x22;variant&#x22;]',
    description:
      &#x22;Chip fill, passed to galactik's tag. null opts out — and silently neutralises scheme too, see Pitfalls.&#x22;
  },
  scheme: { type: 'TagVariants[&#x22;scheme&#x22;]', default: '&#x22;grey&#x22;' },
  size: { type: 'TagVariants[&#x22;size&#x22;]', default: '&#x22;sm&#x22;' },
  chipClass: {
    type: &#x22;string&#x22;,
    default: '&#x22;&#x22;',
    description: &#x22;Extra classes merged onto each chip.&#x22;
  }
}"
/>`},{heading:`exports`,content:`<TypeTable
  type="{
  AppliedFilterChip: {
    type: &#x22;type&#x22;,
    description:
      &#x22;{ field, name?, icon?, value, display, leaf, source, id } — one rendered value.&#x22;
  },
  filterLeaves: {
    type: &#x22;(filter: LegacyFilter) => LegacyFilter[]&#x22;,
    description:
      &#x22;The leaf filters of an entry, flattening a nested and/or tree.&#x22;
  },
  filterValues: {
    type: &#x22;(filter: LegacyFilter) => string[]&#x22;,
    description:
      &#x22;Every value a filter carries. Not unique — see filterLeaves for identity.&#x22;
  },
  filterKey: {
    type: &#x22;(leaf: LegacyFilter) => string&#x22;,
    description: 'A leaf\\'s stable identity: &#x22;field|operator|value|values&#x22;.'
  },
  rebuildWithout: {
    type: &#x22;(source, chip) => LegacyFilter | undefined&#x22;,
    description:
      &#x22;The filter left once one chip is dropped, or undefined when nothing remains.&#x22;
  }
}"
/>`},{heading:`folding`,content:'When the chips wrap onto more than `maxLines` lines (2 by default), the list is folded to that height: the rest sits behind a\nfade, and a **Show more** button appears at the bottom right of the zone while the pointer is on it or the focus is in it (always\non a screen with no hover). It unfolds the list with a short height animation, and the same button says **Show less**. The chips in\nthe folded part are `inert`, so a remove button nobody can see is not a tab stop. `maxLines="0"` never folds.'},{heading:`pitfalls`,content:"That would mean `rebuildWithout` is being bypassed — check that removal goes through the component's own\n`(click)` handler rather than a custom one calling `queryParamsStore.removeFilter` directly, which drops the\nwhole entry regardless of which value was clicked."},{heading:`pitfalls`,content:"This is the distribution-bounds trap: two chips can share the same **value** (two ends of a bucket), so a\nvalue-keyed removal drops both. `<applied-filters>` itself keys removal on the chip's **leaf**, not its value,\nso this should not happen inside the component — but if you reconcile your own selection state afterward,\nmake sure you compare with `filterKey`, not the chip's `value`."},{heading:`pitfalls`,content:"Documented, not a bug: the tag's colours come from a `variant` × `scheme` compound pair, and\n`class-variance-authority` treats an explicit `null` as opting out of the whole variant — which silently\nneutralises `scheme` along with it. Leave `variant` `undefined` (the default) unless you specifically want to\nopt out of both together."},{heading:`pitfalls`,content:'Deliberate — the host is hidden (`class.hidden`) whenever there are zero chips, so no empty gap is left in a\n`flex`/`grid` layout that uses `gap` between siblings. There is no built-in "no filters applied" placeholder;\nrender your own conditionally on the chip count if you need one.'},{heading:`whats-next`,content:`What a user can filter on — the counterpart this component's chips come
from.`},{heading:`whats-next`,content:`Where a selection actually gets made, before it reaches the applied-filters
store.`}],headings:[{id:`minimal-example`,content:`Minimal example`},{id:`how-it-works`,content:`How it works`},{id:`recipes`,content:`Recipes`},{id:`two-backends-sharing-one-screen`,content:`Two backends sharing one screen`},{id:`controlled--the-caller-owns-the-state`,content:`Controlled — the caller owns the state`},{id:`aggregation-icon-instead-of-its-name`,content:`Aggregation icon instead of its name`},{id:`reconciling-a-facets-own-selection-after-a-removal`,content:`Reconciling a facet's own selection after a removal`},{id:`options`,content:`Options`},{id:`exports`,content:`Exports`},{id:`folding`,content:`Folding`},{id:`pitfalls`,content:`Pitfalls`},{id:`whats-next`,content:`What's next`}]},o=[{depth:2,url:`#minimal-example`,title:(0,n.jsx)(n.Fragment,{children:`Minimal example`})},{depth:2,url:`#how-it-works`,title:(0,n.jsx)(n.Fragment,{children:`How it works`})},{depth:2,url:`#recipes`,title:(0,n.jsx)(n.Fragment,{children:`Recipes`})},{depth:3,url:`#two-backends-sharing-one-screen`,title:(0,n.jsx)(n.Fragment,{children:`Two backends sharing one screen`})},{depth:3,url:`#controlled--the-caller-owns-the-state`,title:(0,n.jsx)(n.Fragment,{children:`Controlled — the caller owns the state`})},{depth:3,url:`#aggregation-icon-instead-of-its-name`,title:(0,n.jsx)(n.Fragment,{children:`Aggregation icon instead of its name`})},{depth:3,url:`#reconciling-a-facets-own-selection-after-a-removal`,title:(0,n.jsx)(n.Fragment,{children:`Reconciling a facet's own selection after a removal`})},{depth:2,url:`#options`,title:(0,n.jsx)(n.Fragment,{children:`Options`})},{depth:3,url:`#exports`,title:(0,n.jsx)(n.Fragment,{children:`Exports`})},{depth:2,url:`#folding`,title:(0,n.jsx)(n.Fragment,{children:`Folding`})},{depth:2,url:`#pitfalls`,title:(0,n.jsx)(n.Fragment,{children:`Pitfalls`})},{depth:2,url:`#whats-next`,title:(0,n.jsx)(n.Fragment,{children:`What's next`})}];function s(e){let t={a:`a`,code:`code`,em:`em`,h2:`h2`,h3:`h3`,p:`p`,pre:`pre`,span:`span`,strong:`strong`,...e.components},{Accordion:r,Accordions:i,Callout:a,Card:o,Cards:s,CodeSample:c,Lang:u,Mermaid:d,TypeTable:f}=t;return r||l(`Accordion`,!0),i||l(`Accordions`,!0),a||l(`Callout`,!0),o||l(`Card`,!0),s||l(`Cards`,!0),c||l(`CodeSample`,!0),u||l(`Lang`,!0),d||l(`Mermaid`,!0),f||l(`TypeTable`,!0),(0,n.jsxs)(n.Fragment,{children:[(0,n.jsxs)(t.p,{children:[(0,n.jsx)(t.code,{children:`<applied-filters>`}),` shows what the query `,(0,n.jsx)(t.strong,{children:`is`}),` filtered by, one chip per value. Contrast with
`,(0,n.jsx)(t.a,{href:`/atomic-angular/filters/filters-bar`,children:`Filters bar`}),`, which shows what a user `,(0,n.jsx)(t.strong,{children:`can`}),` filter on.`]}),`
`,(0,n.jsx)(a,{title:`Concept — one entry, several chips`,children:(0,n.jsxs)(t.p,{children:[(0,n.jsx)(t.code,{children:`QueryParamsStore`}),` keeps `,(0,n.jsx)(t.strong,{children:`one filter entry per field or per aggregation`}),` — three selected authors are a
single `,(0,n.jsx)(t.code,{children:`values`}),` array, and two selected date buckets are a nested `,(0,n.jsx)(t.code,{children:`or`}),` tree. Rendering that directly would
show one chip for three choices, and removing it would drop all three. `,(0,n.jsx)(t.code,{children:`<applied-filters>`}),` expands each entry
into one chip per value first, so each one can be removed independently.`]})}),`
`,(0,n.jsx)(t.h2,{id:`minimal-example`,children:`Minimal example`}),`
`,(0,n.jsx)(c,{id:`applied-filters-basic`,title:`One removable chip per applied value`,children:(0,n.jsx)(u,{value:`angular`,children:(0,n.jsx)(n.Fragment,{children:(0,n.jsx)(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-light":`#24292e`,"--shiki-dark":`#e1e4e8`,"--shiki-light-bg":`#fff`,"--shiki-dark-bg":`#24292e`},tabIndex:`0`,title:`search.page.ts`,icon:`<svg viewBox="0 0 24 24"><path d="M1.125 0C.502 0 0 .502 0 1.125v21.75C0 23.498.502 24 1.125 24h21.75c.623 0 1.125-.502 1.125-1.125V1.125C24 .502 23.498 0 22.875 0zm17.363 9.75c.612 0 1.154.037 1.627.111a6.38 6.38 0 0 1 1.306.34v2.458a3.95 3.95 0 0 0-.643-.361 5.093 5.093 0 0 0-.717-.26 5.453 5.453 0 0 0-1.426-.2c-.3 0-.573.028-.819.086a2.1 2.1 0 0 0-.623.242c-.17.104-.3.229-.393.374a.888.888 0 0 0-.14.49c0 .196.053.373.156.529.104.156.252.304.443.444s.423.276.696.41c.273.135.582.274.926.416.47.197.892.407 1.266.628.374.222.695.473.963.753.268.279.472.598.614.957.142.359.214.776.214 1.253 0 .657-.125 1.21-.373 1.656a3.033 3.033 0 0 1-1.012 1.085 4.38 4.38 0 0 1-1.487.596c-.566.12-1.163.18-1.79.18a9.916 9.916 0 0 1-1.84-.164 5.544 5.544 0 0 1-1.512-.493v-2.63a5.033 5.033 0 0 0 3.237 1.2c.333 0 .624-.03.872-.09.249-.06.456-.144.623-.25.166-.108.29-.234.373-.38a1.023 1.023 0 0 0-.074-1.089 2.12 2.12 0 0 0-.537-.5 5.597 5.597 0 0 0-.807-.444 27.72 27.72 0 0 0-1.007-.436c-.918-.383-1.602-.852-2.053-1.405-.45-.553-.676-1.222-.676-2.005 0-.614.123-1.141.369-1.582.246-.441.58-.804 1.004-1.089a4.494 4.494 0 0 1 1.47-.629 7.536 7.536 0 0 1 1.77-.201zm-15.113.188h9.563v2.166H9.506v9.646H6.789v-9.646H3.375z" fill="currentColor" /></svg>`,children:(0,n.jsxs)(t.code,{children:[(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`import`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` { Component, inject } `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`from`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:` "@angular/core"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`;`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`import`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` { AppliedFiltersComponent } `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`from`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:` "@sinequa/atomic-angular"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`;`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`import`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` { QueryService } `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`from`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:` "@sinequa/atomic-angular"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`;`})]}),`
`,(0,n.jsx)(t.span,{className:`line`}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`@`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:`Component`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`({`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`  selector: `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`"search-page"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`,`})]}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`  imports: [AppliedFiltersComponent],`})}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`  template: `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:'` <applied-filters (changed)="search()" /> `'})]}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`})`})}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`export`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:` class`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:` SearchPage`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` {`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`  private`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:` readonly`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#E36209`,"--shiki-dark":`#FFAB70`},children:` queryService`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:` =`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:` inject`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`(QueryService);`})]}),`
`,(0,n.jsx)(t.span,{className:`line`}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`  protected`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:` search`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`() {`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#005CC5`,"--shiki-dark":`#79B8FF`},children:`    this`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`.queryService.`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:`search`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`().`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:`subscribe`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`();`})]}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`  }`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`}`})})]})})})})}),`
`,(0,n.jsxs)(t.p,{children:[(0,n.jsx)(t.code,{children:`(changed)`}),` fires on any mutation — a removal or a full clear alike — so a host that only needs to re-run its
query can bind that one output and ignore the more precise `,(0,n.jsx)(t.code,{children:`(removed)`}),`/`,(0,n.jsx)(t.code,{children:`(cleared)`}),`.`]}),`
`,(0,n.jsx)(t.h2,{id:`how-it-works`,children:`How it works`}),`
`,(0,n.jsx)(d,{svg:`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 468.7599999999999 633.7" width="468.7599999999999" height="633.7" style="--bg:var(--color-fd-card);--fg:var(--color-fd-foreground);--line:var(--color-fd-muted-foreground);--accent:var(--color-fd-primary);--muted:var(--color-fd-muted-foreground);--surface:var(--color-fd-secondary);--border:color-mix(in oklab, var(--color-fd-muted-foreground) 70%, var(--color-fd-border))">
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
<polyline class="edge" data-from="A" data-to="B" data-style="solid" data-arrow-start="false" data-arrow-end="true" points="215.48449999999997,44.900000000000006 215.48449999999997,92.9" fill="none" stroke="var(--_line)" stroke-width="1" marker-end="url(#arrowhead)" />
<polyline class="edge" data-from="B" data-to="C" data-style="solid" data-arrow-start="false" data-arrow-end="true" points="215.48449999999997,129.8 215.48449999999997,177.8" fill="none" stroke="var(--_line)" stroke-width="1" marker-end="url(#arrowhead)" />
<polyline class="edge" data-from="C" data-to="D" data-style="solid" data-arrow-start="false" data-arrow-end="true" points="215.48449999999997,214.70000000000002 215.48449999999997,262.70000000000005" fill="none" stroke="var(--_line)" stroke-width="1" marker-end="url(#arrowhead)" />
<polyline class="edge" data-from="D" data-to="E" data-style="solid" data-arrow-start="false" data-arrow-end="true" points="215.48449999999997,299.6 215.48449999999997,347.6" fill="none" stroke="var(--_line)" stroke-width="1" marker-end="url(#arrowhead)" />
<polyline class="edge" data-from="E" data-to="F" data-style="solid" data-arrow-start="false" data-arrow-end="true" data-label="values remain" points="181.07583333333332,384.5 181.07583333333332,420.50000000000006 95.2945,420.50000000000006 95.2945,500.80000000000007" fill="none" stroke="var(--_line)" stroke-width="1" marker-end="url(#arrowhead)" />
<polyline class="edge" data-from="E" data-to="G" data-style="solid" data-arrow-start="false" data-arrow-end="true" data-label="nothing remains" points="249.89316666666664,384.5 249.89316666666664,420.50000000000006 335.67449999999997,420.50000000000006 335.67449999999997,500.80000000000007" fill="none" stroke="var(--_line)" stroke-width="1" marker-end="url(#arrowhead)" />
<polyline class="edge" data-from="F" data-to="H" data-style="solid" data-arrow-start="false" data-arrow-end="true" points="95.2945,537.7 95.2945,561.7 215.4845,561.7 215.4845,585.7" fill="none" stroke="var(--_line)" stroke-width="1" marker-end="url(#arrowhead)" />
<polyline class="edge" data-from="G" data-to="H" data-style="solid" data-arrow-start="false" data-arrow-end="true" points="335.67449999999997,537.7 335.67449999999997,561.7 215.4845,561.7 215.4845,585.7" fill="none" stroke="var(--_line)" stroke-width="1" marker-end="url(#arrowhead)" />
<g class="edge-label" data-from="E" data-to="F" data-label="values remain">
  <rect x="53.2945" y="427.50000000000006" width="83.584" height="30.3" rx="2" ry="2" fill="var(--bg)" stroke="var(--_inner-stroke)" stroke-width="1" />
  <text x="95.0865" y="442.65000000000003" text-anchor="middle" font-size="11" font-weight="400" fill="var(--_text-sec)" dy="3.8499999999999996">values remain</text>
</g>
<g class="edge-label" data-from="E" data-to="G" data-label="nothing remains">
  <rect x="289.67449999999997" y="427.50000000000006" width="91.9" height="30.3" rx="2" ry="2" fill="var(--bg)" stroke="var(--_inner-stroke)" stroke-width="1" />
  <text x="335.62449999999995" y="442.65000000000003" text-anchor="middle" font-size="11" font-weight="400" fill="var(--_text-sec)" dy="3.8499999999999996">nothing remains</text>
</g>
<g class="node" data-id="A" data-label="QueryParamsStore.filters()" data-shape="rectangle">
  <rect x="115.2225" y="8" width="200.52399999999994" height="36.900000000000006" rx="0" ry="0" fill="var(--_node-fill)" stroke="var(--_node-stroke)" stroke-width="0.75" />
  <text x="215.48449999999997" y="26.450000000000003" text-anchor="middle" font-size="13" font-weight="500" fill="var(--_text)" dy="4.55">QueryParamsStore.filters()</text>
</g>
<g class="node" data-id="B" data-label="filterLeaves — flatten and/or trees" data-shape="rectangle">
  <rect x="98.54999999999995" y="92.9" width="233.869" height="36.900000000000006" rx="0" ry="0" fill="var(--_node-fill)" stroke="var(--_node-stroke)" stroke-width="0.75" />
  <text x="215.48449999999997" y="111.35000000000001" text-anchor="middle" font-size="13" font-weight="500" fill="var(--_text)" dy="4.55">filterLeaves — flatten and/or trees</text>
</g>
<g class="node" data-id="C" data-label="one chip per value" data-shape="rectangle">
  <rect x="140.78699999999998" y="177.8" width="149.395" height="36.900000000000006" rx="0" ry="0" fill="var(--_node-fill)" stroke="var(--_node-stroke)" stroke-width="0.75" />
  <text x="215.48449999999997" y="196.25" text-anchor="middle" font-size="13" font-weight="500" fill="var(--_text)" dy="4.55">one chip per value</text>
</g>
<g class="node" data-id="D" data-label="click x on a chip" data-shape="rectangle">
  <rect x="148.56749999999997" y="262.70000000000005" width="133.834" height="36.900000000000006" rx="0" ry="0" fill="var(--_node-fill)" stroke="var(--_node-stroke)" stroke-width="0.75" />
  <text x="215.48449999999997" y="281.15000000000003" text-anchor="middle" font-size="13" font-weight="500" fill="var(--_text)" dy="4.55">click x on a chip</text>
</g>
<g class="node" data-id="E" data-label="rebuildWithout(source, chip)" data-shape="rectangle">
  <rect x="112.2585" y="347.6" width="206.45199999999994" height="36.900000000000006" rx="0" ry="0" fill="var(--_node-fill)" stroke="var(--_node-stroke)" stroke-width="0.75" />
  <text x="215.48449999999997" y="366.05" text-anchor="middle" font-size="13" font-weight="500" fill="var(--_text)" dy="4.55">rebuildWithout(source, chip)</text>
</g>
<g class="node" data-id="F" data-label="updateFilter / addFilter" data-shape="rectangle">
  <rect x="8" y="500.80000000000007" width="174.589" height="36.900000000000006" rx="0" ry="0" fill="var(--_node-fill)" stroke="var(--_node-stroke)" stroke-width="0.75" />
  <text x="95.2945" y="519.2500000000001" text-anchor="middle" font-size="13" font-weight="500" fill="var(--_text)" dy="4.55">updateFilter / addFilter</text>
</g>
<g class="node" data-id="G" data-label="removeFilterByName / removeFilter" data-shape="rectangle">
  <rect x="210.589" y="500.80000000000007" width="250.17099999999994" height="36.900000000000006" rx="0" ry="0" fill="var(--_node-fill)" stroke="var(--_node-stroke)" stroke-width="0.75" />
  <text x="335.67449999999997" y="519.2500000000001" text-anchor="middle" font-size="13" font-weight="500" fill="var(--_text)" dy="4.55">removeFilterByName / removeFilter</text>
</g>
<g class="node" data-id="H" data-label="changed" data-shape="rectangle">
  <rect x="168.5745" y="585.7" width="93.82" height="36.900000000000006" rx="0" ry="0" fill="var(--_node-fill)" stroke="var(--_node-stroke)" stroke-width="0.75" />
  <text x="215.4845" y="604.1500000000001" text-anchor="middle" font-size="13" font-weight="500" fill="var(--_text)" dy="4.55">changed</text>
</g>
</svg>`,chart:`flowchart TD
    A["QueryParamsStore.filters()"] --> B["filterLeaves — flatten and/or trees"]
    B --> C["one chip per value"]
    C --> D["click x on a chip"]
    D --> E["rebuildWithout(source, chip)"]
    E -->|"values remain"| F["updateFilter / addFilter"]
    E -->|"nothing remains"| G["removeFilterByName / removeFilter"]
    F --> H["changed"]
    G --> H`}),`
`,(0,n.jsxs)(t.p,{children:[`Removing a chip never deletes the whole stored entry outright: `,(0,n.jsx)(t.code,{children:`rebuildWithout`}),` returns the entry `,(0,n.jsx)(t.strong,{children:`minus`}),`
that one value, so the aggregation's other selections survive. A named entry (one carrying the aggregation's
`,(0,n.jsx)(t.code,{children:`name`}),`) is `,(0,n.jsx)(t.em,{children:`replaced`}),` through `,(0,n.jsx)(t.code,{children:`updateFilter`}),` rather than patched, because `,(0,n.jsx)(t.code,{children:`updateFilter`}),` only ever merges —
growing a selection, never shrinking it.`]}),`
`,(0,n.jsxs)(t.p,{children:[`Two values applied on the same field without a name — two metadata clicks, say — are
stored as an `,(0,n.jsx)(t.code,{children:`or`}),` group of the two leaves, so each chip keeps its `,(0,n.jsx)(t.code,{children:`display`}),` ("company: Apple", not
"company: APPLE"). The query still sends them as the `,(0,n.jsx)(t.code,{children:`in`}),` list they used to be (`,(0,n.jsx)(t.code,{children:`QueryParamsStore.getQuery()`}),`):
the server ranks the two shapes differently. An `,(0,n.jsx)(t.code,{children:`and`}),` of values (both values required, "Google AND Bill Gates")
shows one chip per value, prefixed by its own field; removing one leaves the other as a plain filter. Only an `,(0,n.jsx)(t.code,{children:`and`}),`
of comparisons on one field (a bounded distribution bucket) is a single chip.`]}),`
`,(0,n.jsxs)(t.p,{children:[`A chip's identity is its `,(0,n.jsx)(t.strong,{children:`leaf filter`}),`, not its value: a date distribution's two bounds can share one value
("This year" is `,(0,n.jsx)(t.code,{children:`modified >= 2026-01-01`}),`, "Before this year" is `,(0,n.jsx)(t.code,{children:`modified < 2026-01-01`}),`, differing only by
operator), so tracking by value would make removing one chip drop both.`]}),`
`,(0,n.jsx)(t.h2,{id:`recipes`,children:`Recipes`}),`
`,(0,n.jsx)(t.h3,{id:`two-backends-sharing-one-screen`,children:`Two backends sharing one screen`}),`
`,(0,n.jsx)(t.p,{children:`Both scopes would otherwise fight over the URL query parameters they have in common.`}),`
`,(0,n.jsx)(c,{id:`applied-filters-no-sync`,title:`A second, independent filter list`,children:(0,n.jsx)(u,{value:`angular`,children:(0,n.jsx)(n.Fragment,{children:(0,n.jsx)(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-light":`#24292e`,"--shiki-dark":`#e1e4e8`,"--shiki-light-bg":`#fff`,"--shiki-dark-bg":`#24292e`},tabIndex:`0`,title:`sample.component.ts`,icon:`<svg viewBox="0 0 24 24"><path d="M1.125 0C.502 0 0 .502 0 1.125v21.75C0 23.498.502 24 1.125 24h21.75c.623 0 1.125-.502 1.125-1.125V1.125C24 .502 23.498 0 22.875 0zm17.363 9.75c.612 0 1.154.037 1.627.111a6.38 6.38 0 0 1 1.306.34v2.458a3.95 3.95 0 0 0-.643-.361 5.093 5.093 0 0 0-.717-.26 5.453 5.453 0 0 0-1.426-.2c-.3 0-.573.028-.819.086a2.1 2.1 0 0 0-.623.242c-.17.104-.3.229-.393.374a.888.888 0 0 0-.14.49c0 .196.053.373.156.529.104.156.252.304.443.444s.423.276.696.41c.273.135.582.274.926.416.47.197.892.407 1.266.628.374.222.695.473.963.753.268.279.472.598.614.957.142.359.214.776.214 1.253 0 .657-.125 1.21-.373 1.656a3.033 3.033 0 0 1-1.012 1.085 4.38 4.38 0 0 1-1.487.596c-.566.12-1.163.18-1.79.18a9.916 9.916 0 0 1-1.84-.164 5.544 5.544 0 0 1-1.512-.493v-2.63a5.033 5.033 0 0 0 3.237 1.2c.333 0 .624-.03.872-.09.249-.06.456-.144.623-.25.166-.108.29-.234.373-.38a1.023 1.023 0 0 0-.074-1.089 2.12 2.12 0 0 0-.537-.5 5.597 5.597 0 0 0-.807-.444 27.72 27.72 0 0 0-1.007-.436c-.918-.383-1.602-.852-2.053-1.405-.45-.553-.676-1.222-.676-2.005 0-.614.123-1.141.369-1.582.246-.441.58-.804 1.004-1.089a4.494 4.494 0 0 1 1.47-.629 7.536 7.536 0 0 1 1.77-.201zm-15.113.188h9.563v2.166H9.506v9.646H6.789v-9.646H3.375z" fill="currentColor" /></svg>`,children:(0,n.jsxs)(t.code,{children:[(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`import`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` { Component } `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`from`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:` "@angular/core"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`;`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`import`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` { AppliedFiltersComponent } `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`from`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:` "@sinequa/atomic-angular"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`;`})]}),`
`,(0,n.jsx)(t.span,{className:`line`}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`@`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:`Component`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`({`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`  selector: `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`"sample-component"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`,`})]}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`  imports: [AppliedFiltersComponent],`})}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`  template: `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:'` <applied-filters [syncUrl]="false" (changed)="search()" /> `'})]}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`})`})}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`export`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:` class`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:` SampleComponent`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` {`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`  protected`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:` search`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`() {`})]}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#6A737D`,"--shiki-dark":`#6A737D`},children:`    // re-run the second backend's own query here`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`  }`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`}`})})]})})})})}),`
`,(0,n.jsx)(t.h3,{id:`controlled--the-caller-owns-the-state`,children:`Controlled — the caller owns the state`}),`
`,(0,n.jsx)(c,{id:`applied-filters-controlled`,title:`Filters supplied and stored by the host`,children:(0,n.jsx)(u,{value:`angular`,children:(0,n.jsx)(n.Fragment,{children:(0,n.jsx)(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-light":`#24292e`,"--shiki-dark":`#e1e4e8`,"--shiki-light-bg":`#fff`,"--shiki-dark-bg":`#24292e`},tabIndex:`0`,title:`sample.component.ts`,icon:`<svg viewBox="0 0 24 24"><path d="M1.125 0C.502 0 0 .502 0 1.125v21.75C0 23.498.502 24 1.125 24h21.75c.623 0 1.125-.502 1.125-1.125V1.125C24 .502 23.498 0 22.875 0zm17.363 9.75c.612 0 1.154.037 1.627.111a6.38 6.38 0 0 1 1.306.34v2.458a3.95 3.95 0 0 0-.643-.361 5.093 5.093 0 0 0-.717-.26 5.453 5.453 0 0 0-1.426-.2c-.3 0-.573.028-.819.086a2.1 2.1 0 0 0-.623.242c-.17.104-.3.229-.393.374a.888.888 0 0 0-.14.49c0 .196.053.373.156.529.104.156.252.304.443.444s.423.276.696.41c.273.135.582.274.926.416.47.197.892.407 1.266.628.374.222.695.473.963.753.268.279.472.598.614.957.142.359.214.776.214 1.253 0 .657-.125 1.21-.373 1.656a3.033 3.033 0 0 1-1.012 1.085 4.38 4.38 0 0 1-1.487.596c-.566.12-1.163.18-1.79.18a9.916 9.916 0 0 1-1.84-.164 5.544 5.544 0 0 1-1.512-.493v-2.63a5.033 5.033 0 0 0 3.237 1.2c.333 0 .624-.03.872-.09.249-.06.456-.144.623-.25.166-.108.29-.234.373-.38a1.023 1.023 0 0 0-.074-1.089 2.12 2.12 0 0 0-.537-.5 5.597 5.597 0 0 0-.807-.444 27.72 27.72 0 0 0-1.007-.436c-.918-.383-1.602-.852-2.053-1.405-.45-.553-.676-1.222-.676-2.005 0-.614.123-1.141.369-1.582.246-.441.58-.804 1.004-1.089a4.494 4.494 0 0 1 1.47-.629 7.536 7.536 0 0 1 1.77-.201zm-15.113.188h9.563v2.166H9.506v9.646H6.789v-9.646H3.375z" fill="currentColor" /></svg>`,children:(0,n.jsxs)(t.code,{children:[(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`import`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` { Component, signal } `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`from`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:` "@angular/core"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`;`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`import`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` { AppliedFiltersComponent } `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`from`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:` "@sinequa/atomic-angular"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`;`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`import`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:` type`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` { LegacyFilter } `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`from`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:` "@sinequa/atomic"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`;`})]}),`
`,(0,n.jsx)(t.span,{className:`line`}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`@`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:`Component`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`({`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`  selector: `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`"sample-component"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`,`})]}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`  imports: [AppliedFiltersComponent],`})}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`  template: `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:"`"})]}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`    <applied-filters`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`      [filters]="applied()"`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`      (filtersChange)="applied.set($event)"`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`      (changed)="search()" />`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:"  `"})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`})`})}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`export`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:` class`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:` SampleComponent`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` {`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`  protected`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:` readonly`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#E36209`,"--shiki-dark":`#FFAB70`},children:` applied`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:` =`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:` signal`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`<`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:`LegacyFilter`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`[]>([]);`})]}),`
`,(0,n.jsx)(t.span,{className:`line`}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`  protected`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:` search`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`() {`})]}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#6A737D`,"--shiki-dark":`#6A737D`},children:`    // re-run the query against applied()`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`  }`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`}`})})]})})})})}),`
`,(0,n.jsxs)(t.p,{children:[`Providing `,(0,n.jsx)(t.code,{children:`[filters]`}),` writes nothing to `,(0,n.jsx)(t.code,{children:`QueryParamsStore`}),`: the component only renders what it is given and
emits what the caller should keep on `,(0,n.jsx)(t.code,{children:`(filtersChange)`}),`.`]}),`
`,(0,n.jsx)(t.h3,{id:`aggregation-icon-instead-of-its-name`,children:`Aggregation icon instead of its name`}),`
`,(0,n.jsxs)(t.p,{children:[`When the aggregation has an `,(0,n.jsx)(t.code,{children:`icon`}),` in the custom JSON `,(0,n.jsx)(t.code,{children:`filters`}),` (the entry that dresses its facet title), the
chip shows that icon in place of the `,(0,n.jsx)(t.code,{children:`<name>:`}),` prefix. The name remains the icon's tooltip and its text for
screen readers, and an aggregation without an icon keeps `,(0,n.jsx)(t.code,{children:`<name>:`}),`. Turn it off to always show the name.`]}),`
`,(0,n.jsx)(c,{id:`applied-filters-field-icon`,title:`Always show the name, never the icon`,children:(0,n.jsx)(u,{value:`angular`,children:(0,n.jsx)(n.Fragment,{children:(0,n.jsx)(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-light":`#24292e`,"--shiki-dark":`#e1e4e8`,"--shiki-light-bg":`#fff`,"--shiki-dark-bg":`#24292e`},tabIndex:`0`,title:`sample.component.ts`,icon:`<svg viewBox="0 0 24 24"><path d="M1.125 0C.502 0 0 .502 0 1.125v21.75C0 23.498.502 24 1.125 24h21.75c.623 0 1.125-.502 1.125-1.125V1.125C24 .502 23.498 0 22.875 0zm17.363 9.75c.612 0 1.154.037 1.627.111a6.38 6.38 0 0 1 1.306.34v2.458a3.95 3.95 0 0 0-.643-.361 5.093 5.093 0 0 0-.717-.26 5.453 5.453 0 0 0-1.426-.2c-.3 0-.573.028-.819.086a2.1 2.1 0 0 0-.623.242c-.17.104-.3.229-.393.374a.888.888 0 0 0-.14.49c0 .196.053.373.156.529.104.156.252.304.443.444s.423.276.696.41c.273.135.582.274.926.416.47.197.892.407 1.266.628.374.222.695.473.963.753.268.279.472.598.614.957.142.359.214.776.214 1.253 0 .657-.125 1.21-.373 1.656a3.033 3.033 0 0 1-1.012 1.085 4.38 4.38 0 0 1-1.487.596c-.566.12-1.163.18-1.79.18a9.916 9.916 0 0 1-1.84-.164 5.544 5.544 0 0 1-1.512-.493v-2.63a5.033 5.033 0 0 0 3.237 1.2c.333 0 .624-.03.872-.09.249-.06.456-.144.623-.25.166-.108.29-.234.373-.38a1.023 1.023 0 0 0-.074-1.089 2.12 2.12 0 0 0-.537-.5 5.597 5.597 0 0 0-.807-.444 27.72 27.72 0 0 0-1.007-.436c-.918-.383-1.602-.852-2.053-1.405-.45-.553-.676-1.222-.676-2.005 0-.614.123-1.141.369-1.582.246-.441.58-.804 1.004-1.089a4.494 4.494 0 0 1 1.47-.629 7.536 7.536 0 0 1 1.77-.201zm-15.113.188h9.563v2.166H9.506v9.646H6.789v-9.646H3.375z" fill="currentColor" /></svg>`,children:(0,n.jsxs)(t.code,{children:[(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`import`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` { Component } `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`from`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:` "@angular/core"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`;`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`import`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` { AppliedFiltersComponent } `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`from`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:` "@sinequa/atomic-angular"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`;`})]}),`
`,(0,n.jsx)(t.span,{className:`line`}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`@`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:`Component`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`({`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`  selector: `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`"sample-component"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`,`})]}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`  imports: [AppliedFiltersComponent],`})}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`  template: `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:'` <applied-filters [fieldIcon]="false" /> `'})]}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`})`})}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`export`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:` class`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:` SampleComponent`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` {}`})]})]})})})})}),`
`,(0,n.jsxs)(t.p,{children:[`The icon is looked up by aggregation name first, then by column, like the facet's own title. It only applies
while `,(0,n.jsx)(t.code,{children:`showField`}),` is on.`]}),`
`,(0,n.jsx)(t.h3,{id:`reconciling-a-facets-own-selection-after-a-removal`,children:`Reconciling a facet's own selection after a removal`}),`
`,(0,n.jsxs)(t.p,{children:[`A facet lit from its own local selection state has to reconcile after a chip is removed elsewhere on the
page — neither the value nor the object reference survives the round-trip (the store rebuilds entries by
spreading them), so compare on `,(0,n.jsx)(t.code,{children:`filterKey`}),` instead:`]}),`
`,(0,n.jsx)(n.Fragment,{children:(0,n.jsx)(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-light":`#24292e`,"--shiki-dark":`#e1e4e8`,"--shiki-light-bg":`#fff`,"--shiki-dark-bg":`#24292e`},tabIndex:`0`,title:`reconcile.ts`,icon:`<svg viewBox="0 0 24 24"><path d="M1.125 0C.502 0 0 .502 0 1.125v21.75C0 23.498.502 24 1.125 24h21.75c.623 0 1.125-.502 1.125-1.125V1.125C24 .502 23.498 0 22.875 0zm17.363 9.75c.612 0 1.154.037 1.627.111a6.38 6.38 0 0 1 1.306.34v2.458a3.95 3.95 0 0 0-.643-.361 5.093 5.093 0 0 0-.717-.26 5.453 5.453 0 0 0-1.426-.2c-.3 0-.573.028-.819.086a2.1 2.1 0 0 0-.623.242c-.17.104-.3.229-.393.374a.888.888 0 0 0-.14.49c0 .196.053.373.156.529.104.156.252.304.443.444s.423.276.696.41c.273.135.582.274.926.416.47.197.892.407 1.266.628.374.222.695.473.963.753.268.279.472.598.614.957.142.359.214.776.214 1.253 0 .657-.125 1.21-.373 1.656a3.033 3.033 0 0 1-1.012 1.085 4.38 4.38 0 0 1-1.487.596c-.566.12-1.163.18-1.79.18a9.916 9.916 0 0 1-1.84-.164 5.544 5.544 0 0 1-1.512-.493v-2.63a5.033 5.033 0 0 0 3.237 1.2c.333 0 .624-.03.872-.09.249-.06.456-.144.623-.25.166-.108.29-.234.373-.38a1.023 1.023 0 0 0-.074-1.089 2.12 2.12 0 0 0-.537-.5 5.597 5.597 0 0 0-.807-.444 27.72 27.72 0 0 0-1.007-.436c-.918-.383-1.602-.852-2.053-1.405-.45-.553-.676-1.222-.676-2.005 0-.614.123-1.141.369-1.582.246-.441.58-.804 1.004-1.089a4.494 4.494 0 0 1 1.47-.629 7.536 7.536 0 0 1 1.77-.201zm-15.113.188h9.563v2.166H9.506v9.646H6.789v-9.646H3.375z" fill="currentColor" /></svg>`,children:(0,n.jsxs)(t.code,{children:[(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`import`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` { filterKey, filterLeaves } `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`from`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:` "@sinequa/atomic-angular"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`;`})]}),`
`,(0,n.jsx)(t.span,{className:`line`}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`const`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#005CC5`,"--shiki-dark":`#79B8FF`},children:` inStore`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:` =`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:` new`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:` Set`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`(`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`  queryParamsStore.`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:`filters`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`().`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:`flatMap`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`(filterLeaves).`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:`map`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`(filterKey)`})]}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`);`})}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`selection.`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:`update`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`(`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#E36209`,"--shiki-dark":`#FFAB70`},children:`current`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:` =>`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`  current.`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:`filter`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`(`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#E36209`,"--shiki-dark":`#FFAB70`},children:`s`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:` =>`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` inStore.`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:`has`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`(`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:`filterKey`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`(s.filter)))`})]}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`);`})})]})})}),`
`,(0,n.jsx)(t.h2,{id:`options`,children:`Options`}),`
`,(0,n.jsx)(f,{type:{filters:{type:`LegacyFilter[] | undefined`,description:`Switches to controlled mode. Omit to read QueryParamsStore.`},syncUrl:{type:`boolean`,default:`true`,description:`Whether a removal is reflected in the URL.`},showField:{type:`boolean`,default:`true`,description:`Whether each chip is prefixed with its aggregation (or field) name. No prefix when there is none, or when it equals the chip's display.`},fieldIcon:{type:`boolean`,default:`true`,description:`Show the aggregation's custom-JSON icon instead of its name, when it has one. Needs showField.`},variant:{type:`TagVariants["variant"]`,description:`Chip fill, passed to galactik's tag. null opts out — and silently neutralises scheme too, see Pitfalls.`},scheme:{type:`TagVariants["scheme"]`,default:`"grey"`},size:{type:`TagVariants["size"]`,default:`"sm"`},chipClass:{type:`string`,default:`""`,description:`Extra classes merged onto each chip.`}}}),`
`,(0,n.jsx)(t.h3,{id:`exports`,children:`Exports`}),`
`,(0,n.jsx)(f,{type:{AppliedFilterChip:{type:`type`,description:`{ field, name?, icon?, value, display, leaf, source, id } — one rendered value.`},filterLeaves:{type:`(filter: LegacyFilter) => LegacyFilter[]`,description:`The leaf filters of an entry, flattening a nested and/or tree.`},filterValues:{type:`(filter: LegacyFilter) => string[]`,description:`Every value a filter carries. Not unique — see filterLeaves for identity.`},filterKey:{type:`(leaf: LegacyFilter) => string`,description:`A leaf's stable identity: "field|operator|value|values".`},rebuildWithout:{type:`(source, chip) => LegacyFilter | undefined`,description:`The filter left once one chip is dropped, or undefined when nothing remains.`}}}),`
`,(0,n.jsx)(t.h2,{id:`folding`,children:`Folding`}),`
`,(0,n.jsxs)(t.p,{children:[`When the chips wrap onto more than `,(0,n.jsx)(t.code,{children:`maxLines`}),` lines (2 by default), the list is folded to that height: the rest sits behind a
fade, and a `,(0,n.jsx)(t.strong,{children:`Show more`}),` button appears at the bottom right of the zone while the pointer is on it or the focus is in it (always
on a screen with no hover). It unfolds the list with a short height animation, and the same button says `,(0,n.jsx)(t.strong,{children:`Show less`}),`. The chips in
the folded part are `,(0,n.jsx)(t.code,{children:`inert`}),`, so a remove button nobody can see is not a tab stop. `,(0,n.jsx)(t.code,{children:`maxLines="0"`}),` never folds.`]}),`
`,(0,n.jsx)(t.h2,{id:`pitfalls`,children:`Pitfalls`}),`
`,(0,n.jsxs)(i,{children:[(0,n.jsx)(r,{title:`Removing one value from a multi-value filter removes them all`,children:(0,n.jsxs)(t.p,{children:[`That would mean `,(0,n.jsx)(t.code,{children:`rebuildWithout`}),` is being bypassed — check that removal goes through the component's own
`,(0,n.jsx)(t.code,{children:`(click)`}),` handler rather than a custom one calling `,(0,n.jsx)(t.code,{children:`queryParamsStore.removeFilter`}),` directly, which drops the
whole entry regardless of which value was clicked.`]})}),(0,n.jsx)(r,{title:`Two chips with different labels both disappear when only one is removed`,children:(0,n.jsxs)(t.p,{children:[`This is the distribution-bounds trap: two chips can share the same `,(0,n.jsx)(t.strong,{children:`value`}),` (two ends of a bucket), so a
value-keyed removal drops both. `,(0,n.jsx)(t.code,{children:`<applied-filters>`}),` itself keys removal on the chip's `,(0,n.jsx)(t.strong,{children:`leaf`}),`, not its value,
so this should not happen inside the component — but if you reconcile your own selection state afterward,
make sure you compare with `,(0,n.jsx)(t.code,{children:`filterKey`}),`, not the chip's `,(0,n.jsx)(t.code,{children:`value`}),`.`]})}),(0,n.jsx)(r,{title:`Passing variant=null unexpectedly changes the chip's colour scheme too`,children:(0,n.jsxs)(t.p,{children:[`Documented, not a bug: the tag's colours come from a `,(0,n.jsx)(t.code,{children:`variant`}),` × `,(0,n.jsx)(t.code,{children:`scheme`}),` compound pair, and
`,(0,n.jsx)(t.code,{children:`class-variance-authority`}),` treats an explicit `,(0,n.jsx)(t.code,{children:`null`}),` as opting out of the whole variant — which silently
neutralises `,(0,n.jsx)(t.code,{children:`scheme`}),` along with it. Leave `,(0,n.jsx)(t.code,{children:`variant`}),` `,(0,n.jsx)(t.code,{children:`undefined`}),` (the default) unless you specifically want to
opt out of both together.`]})}),(0,n.jsx)(r,{title:`The component takes up no space when nothing is applied, but I expected a placeholder`,children:(0,n.jsxs)(t.p,{children:[`Deliberate — the host is hidden (`,(0,n.jsx)(t.code,{children:`class.hidden`}),`) whenever there are zero chips, so no empty gap is left in a
`,(0,n.jsx)(t.code,{children:`flex`}),`/`,(0,n.jsx)(t.code,{children:`grid`}),` layout that uses `,(0,n.jsx)(t.code,{children:`gap`}),` between siblings. There is no built-in "no filters applied" placeholder;
render your own conditionally on the chip count if you need one.`]})})]}),`
`,(0,n.jsx)(t.h2,{id:`whats-next`,children:`What's next`}),`
`,(0,n.jsxs)(s,{children:[(0,n.jsx)(o,{title:`Filters bar`,href:`/atomic-angular/filters/filters-bar`,children:(0,n.jsx)(t.p,{children:`What a user can filter on — the counterpart this component's chips come
from.`})}),(0,n.jsx)(o,{title:`Aggregation`,href:`/atomic-angular/filters/aggregation`,children:(0,n.jsx)(t.p,{children:`Where a selection actually gets made, before it reaches the applied-filters
store.`})})]})]})}function c(e={}){let{wrapper:t}=e.components||{};return t?(0,n.jsx)(t,{...e,children:(0,n.jsx)(s,{...e})}):s(e)}function l(e,t){throw Error(`Expected `+(t?`component`:`object`)+" `"+e+"` to be defined: you likely forgot to import, pass, or provide it.")}export{i as _markdown,c as default,r as frontmatter,a as structuredData,o as toc};