import{r as e}from"./rolldown-runtime-XKyaHtl9.js";import{t}from"./jsx-runtime-LKYXHABd.js";var n=e(t()),r={title:`Filters bar`,description:`A toolbar listing the facets a user can filter on — one popover button per aggregation, with overflow handled by a "More" button.`,icon:`SlidersHorizontal`},i=`

\`<filters-bar>\` renders one [filter button](/atomic-angular/filters/filter-button) per authorized aggregation, in a group of buttons you walk through with \`Tab\`, and folds whatever does not fit into a ["More" button](/atomic-angular/filters/more). It shows what a user
**can** filter on — contrast with [Applied filters](/atomic-angular/filters/applied-filters), which shows what the query **is**
currently filtered by.

<Callout title="Concept — authorized filters">
  An aggregation becomes a filter button only if the app's \`filters\` customization JSON lists it — an entry
  matched against the aggregation by \`name\` when it has one, by \`column\` otherwise — and the admin has not marked it
  \`hidden\`. The bar excludes only entries whose \`position\` is \`"left"\`: an entry with no \`position\`, or with \`"both"\`,
  shows in the bar (\`<aside-filters>\` is the one that takes \`"left"\` and \`"both"\`, and ignores an entry with no
  \`position\`). Resolving that list is \`AggregationsService.getAuthorizedFilters\` — the bar and \`<more-button>\` call
  through it; \`<aside-filters>\` applies the same \`hidden\` rule on its own list.

  That JSON is a **whitelist**: an aggregation the query returns but the JSON does not list is rendered nowhere. The
  \`tabs.<tab>.filters\` field of the customization JSON is typed in \`CJsonMint\` but read by nothing in the library, so
  it has no effect.
</Callout>

## Minimal example [#minimal-example]

<CodeSample id="filters-bar-basic" title="A toolbar over the current query's aggregations">
  <Lang value="angular">
    \`\`\`ts title="sample.component.ts"
    import { Component } from "@angular/core";
    import { FiltersBarComponent } from "@sinequa/atomic-angular";

    @Component({
      selector: "sample-component",
      imports: [FiltersBarComponent],
      template: \` <filters-bar /> \`,
    })
    export class SampleComponent {}
    \`\`\`
  </Lang>
</CodeSample>

Each button opens its aggregation in a popover — see [Filter button](/atomic-angular/filters/filter-button). Once more filters
are authorized than \`filtersCount\` allows, the remaining ones move into the "More" button rather than
overflowing the toolbar.

## How it works [#how-it-works]

<Mermaid
  svg="<svg xmlns=&#x22;http://www.w3.org/2000/svg&#x22; viewBox=&#x22;0 0 371.49174999999997 379&#x22; width=&#x22;371.49174999999997&#x22; height=&#x22;379&#x22; style=&#x22;--bg:var(--color-fd-card);--fg:var(--color-fd-foreground);--line:var(--color-fd-muted-foreground);--accent:var(--color-fd-primary);--muted:var(--color-fd-muted-foreground);--surface:var(--color-fd-secondary);--border:color-mix(in oklab, var(--color-fd-muted-foreground) 70%, var(--color-fd-border))&#x22;>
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
<polyline class=&#x22;edge&#x22; data-from=&#x22;A&#x22; data-to=&#x22;B&#x22; data-style=&#x22;solid&#x22; data-arrow-start=&#x22;false&#x22; data-arrow-end=&#x22;true&#x22; points=&#x22;183.10299999999992,44.900000000000006 183.10299999999992,92.9&#x22; fill=&#x22;none&#x22; stroke=&#x22;var(--_line)&#x22; stroke-width=&#x22;1&#x22; marker-end=&#x22;url(#arrowhead)&#x22; />
<polyline class=&#x22;edge&#x22; data-from=&#x22;B&#x22; data-to=&#x22;C&#x22; data-style=&#x22;solid&#x22; data-arrow-start=&#x22;false&#x22; data-arrow-end=&#x22;true&#x22; points=&#x22;183.10299999999992,129.8 183.10299999999992,177.8&#x22; fill=&#x22;none&#x22; stroke=&#x22;var(--_line)&#x22; stroke-width=&#x22;1&#x22; marker-end=&#x22;url(#arrowhead)&#x22; />
<polyline class=&#x22;edge&#x22; data-from=&#x22;C&#x22; data-to=&#x22;D&#x22; data-style=&#x22;solid&#x22; data-arrow-start=&#x22;false&#x22; data-arrow-end=&#x22;true&#x22; data-label=&#x22;fits&#x22; points=&#x22;124.73533333333329,214.70000000000002 124.73533333333329,250.70000000000002 94.22024999999994,250.70000000000002 94.22024999999994,331&#x22; fill=&#x22;none&#x22; stroke=&#x22;var(--_line)&#x22; stroke-width=&#x22;1&#x22; marker-end=&#x22;url(#arrowhead)&#x22; />
<polyline class=&#x22;edge&#x22; data-from=&#x22;C&#x22; data-to=&#x22;E&#x22; data-style=&#x22;solid&#x22; data-arrow-start=&#x22;false&#x22; data-arrow-end=&#x22;true&#x22; data-label=&#x22;doesn't fit&#x22; points=&#x22;241.47066666666657,214.70000000000002 241.47066666666657,250.70000000000002 271.98574999999994,250.70000000000002 271.98574999999994,331&#x22; fill=&#x22;none&#x22; stroke=&#x22;var(--_line)&#x22; stroke-width=&#x22;1&#x22; marker-end=&#x22;url(#arrowhead)&#x22; />
<g class=&#x22;edge-label&#x22; data-from=&#x22;C&#x22; data-to=&#x22;D&#x22; data-label=&#x22;fits&#x22;>
  <rect x=&#x22;78.72024999999994&#x22; y=&#x22;257.70000000000005&#x22; width=&#x22;30.718000000000004&#x22; height=&#x22;30.3&#x22; rx=&#x22;2&#x22; ry=&#x22;2&#x22; fill=&#x22;var(--bg)&#x22; stroke=&#x22;var(--_inner-stroke)&#x22; stroke-width=&#x22;1&#x22; />
  <text x=&#x22;94.07924999999994&#x22; y=&#x22;272.85&#x22; text-anchor=&#x22;middle&#x22; font-size=&#x22;11&#x22; font-weight=&#x22;400&#x22; fill=&#x22;var(--_text-sec)&#x22; dy=&#x22;3.8499999999999996&#x22;>fits</text>
</g>
<g class=&#x22;edge-label&#x22; data-from=&#x22;C&#x22; data-to=&#x22;E&#x22; data-label=&#x22;doesn't fit&#x22;>
  <rect x=&#x22;240.98574999999997&#x22; y=&#x22;257.70000000000005&#x22; width=&#x22;61.01200000000001&#x22; height=&#x22;30.3&#x22; rx=&#x22;2&#x22; ry=&#x22;2&#x22; fill=&#x22;var(--bg)&#x22; stroke=&#x22;var(--_inner-stroke)&#x22; stroke-width=&#x22;1&#x22; />
  <text x=&#x22;271.49174999999997&#x22; y=&#x22;272.85&#x22; text-anchor=&#x22;middle&#x22; font-size=&#x22;11&#x22; font-weight=&#x22;400&#x22; fill=&#x22;var(--_text-sec)&#x22; dy=&#x22;3.8499999999999996&#x22;>doesn&#39;t fit</text>
</g>
<g class=&#x22;node&#x22; data-id=&#x22;A&#x22; data-label=&#x22;FiltersBarComponent&#x22; data-shape=&#x22;rectangle&#x22;>
  <rect x=&#x22;99.14299999999993&#x22; y=&#x22;8&#x22; width=&#x22;167.92&#x22; height=&#x22;36.900000000000006&#x22; rx=&#x22;0&#x22; ry=&#x22;0&#x22; fill=&#x22;var(--_node-fill)&#x22; stroke=&#x22;var(--_node-stroke)&#x22; stroke-width=&#x22;0.75&#x22; />
  <text x=&#x22;183.10299999999992&#x22; y=&#x22;26.450000000000003&#x22; text-anchor=&#x22;middle&#x22; font-size=&#x22;13&#x22; font-weight=&#x22;500&#x22; fill=&#x22;var(--_text)&#x22; dy=&#x22;4.55&#x22;>FiltersBarComponent</text>
</g>
<g class=&#x22;node&#x22; data-id=&#x22;B&#x22; data-label=&#x22;getAuthorizedFilters()&#x22; data-shape=&#x22;rectangle&#x22;>
  <rect x=&#x22;97.66099999999994&#x22; y=&#x22;92.9&#x22; width=&#x22;170.88399999999996&#x22; height=&#x22;36.900000000000006&#x22; rx=&#x22;0&#x22; ry=&#x22;0&#x22; fill=&#x22;var(--_node-fill)&#x22; stroke=&#x22;var(--_node-stroke)&#x22; stroke-width=&#x22;0.75&#x22; />
  <text x=&#x22;183.10299999999992&#x22; y=&#x22;111.35000000000001&#x22; text-anchor=&#x22;middle&#x22; font-size=&#x22;13&#x22; font-weight=&#x22;500&#x22; fill=&#x22;var(--_text)&#x22; dy=&#x22;4.55&#x22;>getAuthorizedFilters()</text>
</g>
<g class=&#x22;node&#x22; data-id=&#x22;C&#x22; data-label=&#x22;OverflowManagerDirective measures available width&#x22; data-shape=&#x22;rectangle&#x22;>
  <rect x=&#x22;8&#x22; y=&#x22;177.8&#x22; width=&#x22;350.20599999999985&#x22; height=&#x22;36.900000000000006&#x22; rx=&#x22;0&#x22; ry=&#x22;0&#x22; fill=&#x22;var(--_node-fill)&#x22; stroke=&#x22;var(--_node-stroke)&#x22; stroke-width=&#x22;0.75&#x22; />
  <text x=&#x22;183.10299999999992&#x22; y=&#x22;196.25&#x22; text-anchor=&#x22;middle&#x22; font-size=&#x22;13&#x22; font-weight=&#x22;500&#x22; fill=&#x22;var(--_text)&#x22; dy=&#x22;4.55&#x22;>OverflowManagerDirective measures available width</text>
</g>
<g class=&#x22;node&#x22; data-id=&#x22;D&#x22; data-label=&#x22;FilterButton ×N&#x22; data-shape=&#x22;rectangle&#x22;>
  <rect x=&#x22;29.896749999999948&#x22; y=&#x22;331&#x22; width=&#x22;128.647&#x22; height=&#x22;36.900000000000006&#x22; rx=&#x22;0&#x22; ry=&#x22;0&#x22; fill=&#x22;var(--_node-fill)&#x22; stroke=&#x22;var(--_node-stroke)&#x22; stroke-width=&#x22;0.75&#x22; />
  <text x=&#x22;94.22024999999994&#x22; y=&#x22;349.45&#x22; text-anchor=&#x22;middle&#x22; font-size=&#x22;13&#x22; font-weight=&#x22;500&#x22; fill=&#x22;var(--_text)&#x22; dy=&#x22;4.55&#x22;>FilterButton ×N</text>
</g>
<g class=&#x22;node&#x22; data-id=&#x22;E&#x22; data-label=&#x22;MoreButton (overflow)&#x22; data-shape=&#x22;rectangle&#x22;>
  <rect x=&#x22;186.54374999999993&#x22; y=&#x22;331&#x22; width=&#x22;170.884&#x22; height=&#x22;36.900000000000006&#x22; rx=&#x22;0&#x22; ry=&#x22;0&#x22; fill=&#x22;var(--_node-fill)&#x22; stroke=&#x22;var(--_node-stroke)&#x22; stroke-width=&#x22;0.75&#x22; />
  <text x=&#x22;271.98574999999994&#x22; y=&#x22;349.45&#x22; text-anchor=&#x22;middle&#x22; font-size=&#x22;13&#x22; font-weight=&#x22;500&#x22; fill=&#x22;var(--_text)&#x22; dy=&#x22;4.55&#x22;>MoreButton (overflow)</text>
</g>
</svg>"
  chart="flowchart TD
    A[&#x22;FiltersBarComponent&#x22;] --> B[&#x22;getAuthorizedFilters()&#x22;]
    B --> C[&#x22;OverflowManagerDirective measures available width&#x22;]
    C -->|&#x22;fits&#x22;| D[&#x22;FilterButton ×N&#x22;]
    C -->|&#x22;doesn't fit&#x22;| E[&#x22;MoreButton (overflow)&#x22;]"
/>

The bar is a plain \`role="group"\` of native buttons: \`Tab\` and \`Shift+Tab\` move between them (no roving focus, the arrow keys are left alone), and the overflow manager recounts how
many fit whenever the container resizes or the applied filters/basket change — a button hidden by overflow
emits no resize notification of its own when its natural width changes, so the recount is driven by the store
instead.

## Recipes [#recipes]

### Limit and reorder the visible filters [#limit-and-reorder-the-visible-filters]

<CodeSample id="filters-bar-limited" title="Only two filters, before overflowing to More">
  <Lang value="angular">
    \`\`\`ts title="sample.component.ts"
    import { Component } from "@angular/core";
    import { FiltersBarComponent } from "@sinequa/atomic-angular";

    @Component({
      selector: "sample-component",
      imports: [FiltersBarComponent],
      template: \` <filters-bar [filtersCount]="2" [excludeFilters]="['Sources']" /> \`,
    })
    export class SampleComponent {}
    \`\`\`
  </Lang>
</CodeSample>

\`filtersCount\` can also be set application-wide through the \`FILTERS_BREAKPOINT\` injection token, rather than
repeating it on every \`<filters-bar>\`:

\`\`\`ts title="app.config.ts" partial
import { FILTERS_BREAKPOINT } from "@sinequa/atomic-angular";

providers: [{ provide: FILTERS_BREAKPOINT, useValue: 3 }];
\`\`\`

### A vertical bar, for a sidebar layout [#a-vertical-bar-for-a-sidebar-layout]

<CodeSample id="filters-bar-vertical" title="Filters stacked in a narrow column">
  <Lang value="angular">
    \`\`\`ts title="sample.component.ts"
    import { Component } from "@angular/core";
    import { FiltersBarComponent } from "@sinequa/atomic-angular";

    @Component({
      selector: "sample-component",
      imports: [FiltersBarComponent],
      template: \` <filters-bar direction="vertical" position="right" class="w-56" /> \`,
    })
    export class SampleComponent {}
    \`\`\`
  </Lang>
</CodeSample>

### Pills, with a leading "quick filters" entry [#pills-with-a-leading-quick-filters-entry]

<CodeSample id="filters-bar-pill" title="A pill-shaped bar with its own button first and no clear buttons">
  <Lang value="angular">
    \`\`\`ts title="sample.component.ts"
    import { Component } from "@angular/core";
    import { FiltersBarComponent } from "@sinequa/atomic-angular";

    @Component({
      selector: "sample-component",
      imports: [FiltersBarComponent],
      template: \`
        <filters-bar appearance="pill" [showClearButtons]="false" [enrichedThreshold]="6">
          <button filtersBarStart type="button">Quick filters</button>
        </filters-bar>
      \`,
    })
    export class SampleComponent {}
    \`\`\`
  </Lang>
</CodeSample>

\`appearance="pill"\` makes every filter button (and the "More" button) a rounded outlined pill that stays that pill, with no fill, once its
filter holds a selection (the \`+N\` badge it then carries would not sit on every coloured background). \`scheme\` picks its colour family — one of the twelve schemes of the galactik \`Tag\`, \`sage\` by
default — and it moves the border and the hover (the tint of an open popover included) together; the text is
unchanged. A filter that holds a selection stays the same outlined pill, with no fill. Anything marked \`filtersBarStart\` is projected **before** the group of buttons, not inside it: it
is a tab stop of its own, and it
stays visible when the bar has no filter to show. \`hasContent()\` tells a page whether the bar renders anything.

## Options [#options]

<TypeTable
  type="{
  ariaLabel: { type: &#x22;string&#x22;, description: &#x22;Overrides the translated filters.filterControls. Set it when a page shows more than one bar.&#x22; },
  direction: { type: '&#x22;horizontal&#x22; | &#x22;vertical&#x22;', default: '&#x22;horizontal&#x22;' },
  position: { type: &#x22;Placement&#x22;, default: '&#x22;bottom-start&#x22;', description: &#x22;Popover placement for each filter button.&#x22; },
  morePosition: { type: &#x22;Placement&#x22;, default: '&#x22;bottom-end&#x22;', description: &#x22;Popover placement for the More button.&#x22; },
  lockPosition: { type: &#x22;boolean&#x22;, default: &#x22;false&#x22;, description: &#x22;Disables floating-ui's automatic repositioning for every popover in the bar.&#x22; },
  aggregations: { type: &#x22;Aggregation[] | undefined&#x22;, description: &#x22;Explicit aggregation list, bypassing AppStore's own JSON-driven authorization.&#x22; },
  includeFilters: { type: &#x22;string[]&#x22;, default: &#x22;[]&#x22; },
  excludeFilters: { type: &#x22;string[]&#x22;, default: &#x22;[]&#x22; },
  filtersCount: { type: &#x22;number&#x22;, default: &#x22;inject(FILTERS_BREAKPOINT) — 5&#x22;, description: &#x22;Filters shown before the rest overflow into More.&#x22; },
  showMoreFiltersButton: { type: &#x22;boolean&#x22;, default: &#x22;true&#x22; },
  homepage: { type: &#x22;boolean&#x22;, default: &#x22;false&#x22;, description: &#x22;Only filters flagged homepage: true in the app's JSON; none if none are flagged.&#x22; },
  offset: { type: &#x22;number&#x22;, default: &#x22;8&#x22;, description: &#x22;Distance in pixels between a popover and its trigger.&#x22; },
  appearance: { type: '&#x22;default&#x22; | &#x22;pill&#x22;', default: '&#x22;default&#x22;', description: &#x22;Look of the filter buttons and of the More button.&#x22; },
  align: { type: '&#x22;start&#x22; | &#x22;center&#x22;', default: '&#x22;start&#x22;', description: &#x22;Where the row sits: from the start, or centred as one group with the element in the filtersBarStart slot (under a home page's search field).&#x22; },
  spacing: { type: '&#x22;compact&#x22; | &#x22;comfortable&#x22;', default: '&#x22;compact&#x22;', description: &#x22;How far apart the buttons are: the tight spacing of a toolbar, or comfortable, 20px (--spacing-lg) between every button, the quick filters pill and More included (under a home page's search field).&#x22; },
  scheme: { type: &#x22;FilterScheme&#x22;, default: '&#x22;sage&#x22;', description: &#x22;Colour family of the pill look: its border and its hover. Nothing else changes.&#x22; },
  showClearButtons: { type: &#x22;boolean&#x22;, default: &#x22;true&#x22;, description: &#x22;Shows the clear-all-filters and clear-basket buttons.&#x22; },
  enrichedThreshold: { type: &#x22;number | undefined&#x22;, description: &#x22;Relayed to the More button: above this many overflow filters it opens a modal dialog.&#x22; },
  hideWhenEmpty: { type: &#x22;boolean&#x22;, default: &#x22;false&#x22;, description: &#x22;Relayed to the More button: a section with no item leaves the layout.&#x22; },
  moreLayout: { type: '&#x22;drilldown&#x22; | &#x22;accordion&#x22;', default: '&#x22;drilldown&#x22;', description: &#x22;Relayed to the More button: a list of filters that opens one at a time with a back button, or collapsible sections.&#x22; },
  applyOnSelect: { type: &#x22;boolean&#x22;, default: &#x22;false&#x22;, description: &#x22;Relayed to the More button: a gesture in an opened filter applies at once, without the Apply button.&#x22; },
}"
/>

## Pitfalls [#pitfalls]

<Accordions>
  <Accordion title="A filter that exists in the app's configuration never shows in the bar">
    Check the \`filters\` customization JSON first: the aggregation must be listed there (matched by \`name\`, else by
    \`column\`) — it is a whitelist. Then check its \`position\`: the bar excludes only \`"left"\`, so an entry with no
    \`position\` or with \`"both"\` shows in the bar, while a \`"left"\` facet lives in the drawer, never the bar. The admin
    \`hidden\` rule is applied on top of that. These checks happen in \`AggregationsService.getAuthorizedFilters\`, shared
    with \`<more-button>\` — if the facet is missing from the bar, the "More" menu and \`<aside-filters>\`, the
    configuration is the first thing to check, not the component.
  </Accordion>

  <Accordion title="The bar renders empty and announces nothing, even though filters exist">
    If this happens transiently on load, it is expected and harmless: the toolbar is only rendered once
    \`hasFilters() || currentBasket() || hasAggregations()\` is true, specifically so a keyboard user never lands
    on an empty, zero-height strip that still announces "Filter controls".
  </Accordion>

  <Accordion title="The &#x22;More&#x22; button is hidden even though more filters exist beyond the visible count">
    \`showMoreFiltersButton\` might be \`false\`, but if not: the overflow count is measured against the **full**
    authorized list, not the list capped by \`filtersCount\` — so this should not happen. If it does, check that
    \`aggregations\`/\`includeFilters\`/\`excludeFilters\` are consistent between what you expect and what
    \`getAuthorizedFilters\` actually resolves; the "More" button and the bar always agree with each other, but not
    necessarily with an assumption made outside the component.
  </Accordion>
</Accordions>

## What's next [#whats-next]

<Cards>
  <Card title="Filter button" href="/atomic-angular/filters/filter-button">
    What a single button in the bar opens, and how its popover sizes itself to the viewport.
  </Card>

  <Card title="More" href="/atomic-angular/filters/more">
    Where the filters beyond filtersCount go, and how it adapts to mobile.
  </Card>

  <Card title="Applied filters" href="/atomic-angular/filters/applied-filters">
    What the bar's siblings show once a filter from it is actually applied.
  </Card>
</Cards>
`,a={contents:[{heading:void 0,content:'`<filters-bar>` renders one filter button per authorized aggregation, in a group of buttons you walk through with `Tab`, and folds whatever does not fit into a "More" button. It shows what a user\n**can** filter on — contrast with Applied filters, which shows what the query **is**\ncurrently filtered by.'},{heading:void 0,content:'An aggregation becomes a filter button only if the app\'s `filters` customization JSON lists it — an entry\nmatched against the aggregation by `name` when it has one, by `column` otherwise — and the admin has not marked it\n`hidden`. The bar excludes only entries whose `position` is `"left"`: an entry with no `position`, or with `"both"`,\nshows in the bar (`<aside-filters>` is the one that takes `"left"` and `"both"`, and ignores an entry with no\n`position`). Resolving that list is `AggregationsService.getAuthorizedFilters` — the bar and `<more-button>` call\nthrough it; `<aside-filters>` applies the same `hidden` rule on its own list.'},{heading:void 0,content:"That JSON is a **whitelist**: an aggregation the query returns but the JSON does not list is rendered nowhere. The\n`tabs.<tab>.filters` field of the customization JSON is typed in `CJsonMint` but read by nothing in the library, so\nit has no effect."},{heading:`minimal-example`,content:`Each button opens its aggregation in a popover — see Filter button. Once more filters
are authorized than \`filtersCount\` allows, the remaining ones move into the "More" button rather than
overflowing the toolbar.`},{heading:`how-it-works`,content:'The bar is a plain `role="group"` of native buttons: `Tab` and `Shift+Tab` move between them (no roving focus, the arrow keys are left alone), and the overflow manager recounts how\nmany fit whenever the container resizes or the applied filters/basket change — a button hidden by overflow\nemits no resize notification of its own when its natural width changes, so the recount is driven by the store\ninstead.'},{heading:`limit-and-reorder-the-visible-filters`,content:"`filtersCount` can also be set application-wide through the `FILTERS_BREAKPOINT` injection token, rather than\nrepeating it on every `<filters-bar>`:"},{heading:`pills-with-a-leading-quick-filters-entry`,content:'`appearance="pill"` makes every filter button (and the "More" button) a rounded outlined pill that stays that pill, with no fill, once its\nfilter holds a selection (the `+N` badge it then carries would not sit on every coloured background). `scheme` picks its colour family — one of the twelve schemes of the galactik `Tag`, `sage` by\ndefault — and it moves the border and the hover (the tint of an open popover included) together; the text is\nunchanged. A filter that holds a selection stays the same outlined pill, with no fill. Anything marked `filtersBarStart` is projected **before** the group of buttons, not inside it: it\nis a tab stop of its own, and it\nstays visible when the bar has no filter to show. `hasContent()` tells a page whether the bar renders anything.'},{heading:`options`,content:`<TypeTable
  type="{
  ariaLabel: { type: &#x22;string&#x22;, description: &#x22;Overrides the translated filters.filterControls. Set it when a page shows more than one bar.&#x22; },
  direction: { type: '&#x22;horizontal&#x22; | &#x22;vertical&#x22;', default: '&#x22;horizontal&#x22;' },
  position: { type: &#x22;Placement&#x22;, default: '&#x22;bottom-start&#x22;', description: &#x22;Popover placement for each filter button.&#x22; },
  morePosition: { type: &#x22;Placement&#x22;, default: '&#x22;bottom-end&#x22;', description: &#x22;Popover placement for the More button.&#x22; },
  lockPosition: { type: &#x22;boolean&#x22;, default: &#x22;false&#x22;, description: &#x22;Disables floating-ui's automatic repositioning for every popover in the bar.&#x22; },
  aggregations: { type: &#x22;Aggregation[] | undefined&#x22;, description: &#x22;Explicit aggregation list, bypassing AppStore's own JSON-driven authorization.&#x22; },
  includeFilters: { type: &#x22;string[]&#x22;, default: &#x22;[]&#x22; },
  excludeFilters: { type: &#x22;string[]&#x22;, default: &#x22;[]&#x22; },
  filtersCount: { type: &#x22;number&#x22;, default: &#x22;inject(FILTERS_BREAKPOINT) — 5&#x22;, description: &#x22;Filters shown before the rest overflow into More.&#x22; },
  showMoreFiltersButton: { type: &#x22;boolean&#x22;, default: &#x22;true&#x22; },
  homepage: { type: &#x22;boolean&#x22;, default: &#x22;false&#x22;, description: &#x22;Only filters flagged homepage: true in the app's JSON; none if none are flagged.&#x22; },
  offset: { type: &#x22;number&#x22;, default: &#x22;8&#x22;, description: &#x22;Distance in pixels between a popover and its trigger.&#x22; },
  appearance: { type: '&#x22;default&#x22; | &#x22;pill&#x22;', default: '&#x22;default&#x22;', description: &#x22;Look of the filter buttons and of the More button.&#x22; },
  align: { type: '&#x22;start&#x22; | &#x22;center&#x22;', default: '&#x22;start&#x22;', description: &#x22;Where the row sits: from the start, or centred as one group with the element in the filtersBarStart slot (under a home page's search field).&#x22; },
  spacing: { type: '&#x22;compact&#x22; | &#x22;comfortable&#x22;', default: '&#x22;compact&#x22;', description: &#x22;How far apart the buttons are: the tight spacing of a toolbar, or comfortable, 20px (--spacing-lg) between every button, the quick filters pill and More included (under a home page's search field).&#x22; },
  scheme: { type: &#x22;FilterScheme&#x22;, default: '&#x22;sage&#x22;', description: &#x22;Colour family of the pill look: its border and its hover. Nothing else changes.&#x22; },
  showClearButtons: { type: &#x22;boolean&#x22;, default: &#x22;true&#x22;, description: &#x22;Shows the clear-all-filters and clear-basket buttons.&#x22; },
  enrichedThreshold: { type: &#x22;number | undefined&#x22;, description: &#x22;Relayed to the More button: above this many overflow filters it opens a modal dialog.&#x22; },
  hideWhenEmpty: { type: &#x22;boolean&#x22;, default: &#x22;false&#x22;, description: &#x22;Relayed to the More button: a section with no item leaves the layout.&#x22; },
  moreLayout: { type: '&#x22;drilldown&#x22; | &#x22;accordion&#x22;', default: '&#x22;drilldown&#x22;', description: &#x22;Relayed to the More button: a list of filters that opens one at a time with a back button, or collapsible sections.&#x22; },
  applyOnSelect: { type: &#x22;boolean&#x22;, default: &#x22;false&#x22;, description: &#x22;Relayed to the More button: a gesture in an opened filter applies at once, without the Apply button.&#x22; },
}"
/>`},{heading:`pitfalls`,content:'Check the `filters` customization JSON first: the aggregation must be listed there (matched by `name`, else by\n`column`) — it is a whitelist. Then check its `position`: the bar excludes only `"left"`, so an entry with no\n`position` or with `"both"` shows in the bar, while a `"left"` facet lives in the drawer, never the bar. The admin\n`hidden` rule is applied on top of that. These checks happen in `AggregationsService.getAuthorizedFilters`, shared\nwith `<more-button>` — if the facet is missing from the bar, the "More" menu and `<aside-filters>`, the\nconfiguration is the first thing to check, not the component.'},{heading:`pitfalls`,content:`If this happens transiently on load, it is expected and harmless: the toolbar is only rendered once
\`hasFilters() || currentBasket() || hasAggregations()\` is true, specifically so a keyboard user never lands
on an empty, zero-height strip that still announces "Filter controls".`},{heading:`pitfalls`,content:'`showMoreFiltersButton` might be `false`, but if not: the overflow count is measured against the **full**\nauthorized list, not the list capped by `filtersCount` — so this should not happen. If it does, check that\n`aggregations`/`includeFilters`/`excludeFilters` are consistent between what you expect and what\n`getAuthorizedFilters` actually resolves; the "More" button and the bar always agree with each other, but not\nnecessarily with an assumption made outside the component.'},{heading:`whats-next`,content:`What a single button in the bar opens, and how its popover sizes itself to the viewport.`},{heading:`whats-next`,content:`Where the filters beyond filtersCount go, and how it adapts to mobile.`},{heading:`whats-next`,content:`What the bar's siblings show once a filter from it is actually applied.`}],headings:[{id:`minimal-example`,content:`Minimal example`},{id:`how-it-works`,content:`How it works`},{id:`recipes`,content:`Recipes`},{id:`limit-and-reorder-the-visible-filters`,content:`Limit and reorder the visible filters`},{id:`a-vertical-bar-for-a-sidebar-layout`,content:`A vertical bar, for a sidebar layout`},{id:`pills-with-a-leading-quick-filters-entry`,content:`Pills, with a leading "quick filters" entry`},{id:`options`,content:`Options`},{id:`pitfalls`,content:`Pitfalls`},{id:`whats-next`,content:`What's next`}]},o=[{depth:2,url:`#minimal-example`,title:(0,n.jsx)(n.Fragment,{children:`Minimal example`})},{depth:2,url:`#how-it-works`,title:(0,n.jsx)(n.Fragment,{children:`How it works`})},{depth:2,url:`#recipes`,title:(0,n.jsx)(n.Fragment,{children:`Recipes`})},{depth:3,url:`#limit-and-reorder-the-visible-filters`,title:(0,n.jsx)(n.Fragment,{children:`Limit and reorder the visible filters`})},{depth:3,url:`#a-vertical-bar-for-a-sidebar-layout`,title:(0,n.jsx)(n.Fragment,{children:`A vertical bar, for a sidebar layout`})},{depth:3,url:`#pills-with-a-leading-quick-filters-entry`,title:(0,n.jsx)(n.Fragment,{children:`Pills, with a leading "quick filters" entry`})},{depth:2,url:`#options`,title:(0,n.jsx)(n.Fragment,{children:`Options`})},{depth:2,url:`#pitfalls`,title:(0,n.jsx)(n.Fragment,{children:`Pitfalls`})},{depth:2,url:`#whats-next`,title:(0,n.jsx)(n.Fragment,{children:`What's next`})}];function s(e){let t={a:`a`,code:`code`,h2:`h2`,h3:`h3`,p:`p`,pre:`pre`,span:`span`,strong:`strong`,...e.components},{Accordion:r,Accordions:i,Callout:a,Card:o,Cards:s,CodeSample:c,Lang:u,Mermaid:d,TypeTable:f}=t;return r||l(`Accordion`,!0),i||l(`Accordions`,!0),a||l(`Callout`,!0),o||l(`Card`,!0),s||l(`Cards`,!0),c||l(`CodeSample`,!0),u||l(`Lang`,!0),d||l(`Mermaid`,!0),f||l(`TypeTable`,!0),(0,n.jsxs)(n.Fragment,{children:[(0,n.jsxs)(t.p,{children:[(0,n.jsx)(t.code,{children:`<filters-bar>`}),` renders one `,(0,n.jsx)(t.a,{href:`/atomic-angular/filters/filter-button`,children:`filter button`}),` per authorized aggregation, in a group of buttons you walk through with `,(0,n.jsx)(t.code,{children:`Tab`}),`, and folds whatever does not fit into a `,(0,n.jsx)(t.a,{href:`/atomic-angular/filters/more`,children:`"More" button`}),`. It shows what a user
`,(0,n.jsx)(t.strong,{children:`can`}),` filter on — contrast with `,(0,n.jsx)(t.a,{href:`/atomic-angular/filters/applied-filters`,children:`Applied filters`}),`, which shows what the query `,(0,n.jsx)(t.strong,{children:`is`}),`
currently filtered by.`]}),`
`,(0,n.jsxs)(a,{title:`Concept — authorized filters`,children:[(0,n.jsxs)(t.p,{children:[`An aggregation becomes a filter button only if the app's `,(0,n.jsx)(t.code,{children:`filters`}),` customization JSON lists it — an entry
matched against the aggregation by `,(0,n.jsx)(t.code,{children:`name`}),` when it has one, by `,(0,n.jsx)(t.code,{children:`column`}),` otherwise — and the admin has not marked it
`,(0,n.jsx)(t.code,{children:`hidden`}),`. The bar excludes only entries whose `,(0,n.jsx)(t.code,{children:`position`}),` is `,(0,n.jsx)(t.code,{children:`"left"`}),`: an entry with no `,(0,n.jsx)(t.code,{children:`position`}),`, or with `,(0,n.jsx)(t.code,{children:`"both"`}),`,
shows in the bar (`,(0,n.jsx)(t.code,{children:`<aside-filters>`}),` is the one that takes `,(0,n.jsx)(t.code,{children:`"left"`}),` and `,(0,n.jsx)(t.code,{children:`"both"`}),`, and ignores an entry with no
`,(0,n.jsx)(t.code,{children:`position`}),`). Resolving that list is `,(0,n.jsx)(t.code,{children:`AggregationsService.getAuthorizedFilters`}),` — the bar and `,(0,n.jsx)(t.code,{children:`<more-button>`}),` call
through it; `,(0,n.jsx)(t.code,{children:`<aside-filters>`}),` applies the same `,(0,n.jsx)(t.code,{children:`hidden`}),` rule on its own list.`]}),(0,n.jsxs)(t.p,{children:[`That JSON is a `,(0,n.jsx)(t.strong,{children:`whitelist`}),`: an aggregation the query returns but the JSON does not list is rendered nowhere. The
`,(0,n.jsx)(t.code,{children:`tabs.<tab>.filters`}),` field of the customization JSON is typed in `,(0,n.jsx)(t.code,{children:`CJsonMint`}),` but read by nothing in the library, so
it has no effect.`]})]}),`
`,(0,n.jsx)(t.h2,{id:`minimal-example`,children:`Minimal example`}),`
`,(0,n.jsx)(c,{id:`filters-bar-basic`,title:`A toolbar over the current query's aggregations`,children:(0,n.jsx)(u,{value:`angular`,children:(0,n.jsx)(n.Fragment,{children:(0,n.jsx)(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-light":`#24292e`,"--shiki-dark":`#e1e4e8`,"--shiki-light-bg":`#fff`,"--shiki-dark-bg":`#24292e`},tabIndex:`0`,title:`sample.component.ts`,icon:`<svg viewBox="0 0 24 24"><path d="M1.125 0C.502 0 0 .502 0 1.125v21.75C0 23.498.502 24 1.125 24h21.75c.623 0 1.125-.502 1.125-1.125V1.125C24 .502 23.498 0 22.875 0zm17.363 9.75c.612 0 1.154.037 1.627.111a6.38 6.38 0 0 1 1.306.34v2.458a3.95 3.95 0 0 0-.643-.361 5.093 5.093 0 0 0-.717-.26 5.453 5.453 0 0 0-1.426-.2c-.3 0-.573.028-.819.086a2.1 2.1 0 0 0-.623.242c-.17.104-.3.229-.393.374a.888.888 0 0 0-.14.49c0 .196.053.373.156.529.104.156.252.304.443.444s.423.276.696.41c.273.135.582.274.926.416.47.197.892.407 1.266.628.374.222.695.473.963.753.268.279.472.598.614.957.142.359.214.776.214 1.253 0 .657-.125 1.21-.373 1.656a3.033 3.033 0 0 1-1.012 1.085 4.38 4.38 0 0 1-1.487.596c-.566.12-1.163.18-1.79.18a9.916 9.916 0 0 1-1.84-.164 5.544 5.544 0 0 1-1.512-.493v-2.63a5.033 5.033 0 0 0 3.237 1.2c.333 0 .624-.03.872-.09.249-.06.456-.144.623-.25.166-.108.29-.234.373-.38a1.023 1.023 0 0 0-.074-1.089 2.12 2.12 0 0 0-.537-.5 5.597 5.597 0 0 0-.807-.444 27.72 27.72 0 0 0-1.007-.436c-.918-.383-1.602-.852-2.053-1.405-.45-.553-.676-1.222-.676-2.005 0-.614.123-1.141.369-1.582.246-.441.58-.804 1.004-1.089a4.494 4.494 0 0 1 1.47-.629 7.536 7.536 0 0 1 1.77-.201zm-15.113.188h9.563v2.166H9.506v9.646H6.789v-9.646H3.375z" fill="currentColor" /></svg>`,children:(0,n.jsxs)(t.code,{children:[(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`import`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` { Component } `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`from`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:` "@angular/core"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`;`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`import`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` { FiltersBarComponent } `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`from`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:` "@sinequa/atomic-angular"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`;`})]}),`
`,(0,n.jsx)(t.span,{className:`line`}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`@`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:`Component`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`({`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`  selector: `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`"sample-component"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`,`})]}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`  imports: [FiltersBarComponent],`})}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`  template: `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:"` <filters-bar /> `"}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`,`})]}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`})`})}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`export`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:` class`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:` SampleComponent`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` {}`})]})]})})})})}),`
`,(0,n.jsxs)(t.p,{children:[`Each button opens its aggregation in a popover — see `,(0,n.jsx)(t.a,{href:`/atomic-angular/filters/filter-button`,children:`Filter button`}),`. Once more filters
are authorized than `,(0,n.jsx)(t.code,{children:`filtersCount`}),` allows, the remaining ones move into the "More" button rather than
overflowing the toolbar.`]}),`
`,(0,n.jsx)(t.h2,{id:`how-it-works`,children:`How it works`}),`
`,(0,n.jsx)(d,{svg:`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 371.49174999999997 379" width="371.49174999999997" height="379" style="--bg:var(--color-fd-card);--fg:var(--color-fd-foreground);--line:var(--color-fd-muted-foreground);--accent:var(--color-fd-primary);--muted:var(--color-fd-muted-foreground);--surface:var(--color-fd-secondary);--border:color-mix(in oklab, var(--color-fd-muted-foreground) 70%, var(--color-fd-border))">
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
<polyline class="edge" data-from="A" data-to="B" data-style="solid" data-arrow-start="false" data-arrow-end="true" points="183.10299999999992,44.900000000000006 183.10299999999992,92.9" fill="none" stroke="var(--_line)" stroke-width="1" marker-end="url(#arrowhead)" />
<polyline class="edge" data-from="B" data-to="C" data-style="solid" data-arrow-start="false" data-arrow-end="true" points="183.10299999999992,129.8 183.10299999999992,177.8" fill="none" stroke="var(--_line)" stroke-width="1" marker-end="url(#arrowhead)" />
<polyline class="edge" data-from="C" data-to="D" data-style="solid" data-arrow-start="false" data-arrow-end="true" data-label="fits" points="124.73533333333329,214.70000000000002 124.73533333333329,250.70000000000002 94.22024999999994,250.70000000000002 94.22024999999994,331" fill="none" stroke="var(--_line)" stroke-width="1" marker-end="url(#arrowhead)" />
<polyline class="edge" data-from="C" data-to="E" data-style="solid" data-arrow-start="false" data-arrow-end="true" data-label="doesn't fit" points="241.47066666666657,214.70000000000002 241.47066666666657,250.70000000000002 271.98574999999994,250.70000000000002 271.98574999999994,331" fill="none" stroke="var(--_line)" stroke-width="1" marker-end="url(#arrowhead)" />
<g class="edge-label" data-from="C" data-to="D" data-label="fits">
  <rect x="78.72024999999994" y="257.70000000000005" width="30.718000000000004" height="30.3" rx="2" ry="2" fill="var(--bg)" stroke="var(--_inner-stroke)" stroke-width="1" />
  <text x="94.07924999999994" y="272.85" text-anchor="middle" font-size="11" font-weight="400" fill="var(--_text-sec)" dy="3.8499999999999996">fits</text>
</g>
<g class="edge-label" data-from="C" data-to="E" data-label="doesn't fit">
  <rect x="240.98574999999997" y="257.70000000000005" width="61.01200000000001" height="30.3" rx="2" ry="2" fill="var(--bg)" stroke="var(--_inner-stroke)" stroke-width="1" />
  <text x="271.49174999999997" y="272.85" text-anchor="middle" font-size="11" font-weight="400" fill="var(--_text-sec)" dy="3.8499999999999996">doesn&#39;t fit</text>
</g>
<g class="node" data-id="A" data-label="FiltersBarComponent" data-shape="rectangle">
  <rect x="99.14299999999993" y="8" width="167.92" height="36.900000000000006" rx="0" ry="0" fill="var(--_node-fill)" stroke="var(--_node-stroke)" stroke-width="0.75" />
  <text x="183.10299999999992" y="26.450000000000003" text-anchor="middle" font-size="13" font-weight="500" fill="var(--_text)" dy="4.55">FiltersBarComponent</text>
</g>
<g class="node" data-id="B" data-label="getAuthorizedFilters()" data-shape="rectangle">
  <rect x="97.66099999999994" y="92.9" width="170.88399999999996" height="36.900000000000006" rx="0" ry="0" fill="var(--_node-fill)" stroke="var(--_node-stroke)" stroke-width="0.75" />
  <text x="183.10299999999992" y="111.35000000000001" text-anchor="middle" font-size="13" font-weight="500" fill="var(--_text)" dy="4.55">getAuthorizedFilters()</text>
</g>
<g class="node" data-id="C" data-label="OverflowManagerDirective measures available width" data-shape="rectangle">
  <rect x="8" y="177.8" width="350.20599999999985" height="36.900000000000006" rx="0" ry="0" fill="var(--_node-fill)" stroke="var(--_node-stroke)" stroke-width="0.75" />
  <text x="183.10299999999992" y="196.25" text-anchor="middle" font-size="13" font-weight="500" fill="var(--_text)" dy="4.55">OverflowManagerDirective measures available width</text>
</g>
<g class="node" data-id="D" data-label="FilterButton ×N" data-shape="rectangle">
  <rect x="29.896749999999948" y="331" width="128.647" height="36.900000000000006" rx="0" ry="0" fill="var(--_node-fill)" stroke="var(--_node-stroke)" stroke-width="0.75" />
  <text x="94.22024999999994" y="349.45" text-anchor="middle" font-size="13" font-weight="500" fill="var(--_text)" dy="4.55">FilterButton ×N</text>
</g>
<g class="node" data-id="E" data-label="MoreButton (overflow)" data-shape="rectangle">
  <rect x="186.54374999999993" y="331" width="170.884" height="36.900000000000006" rx="0" ry="0" fill="var(--_node-fill)" stroke="var(--_node-stroke)" stroke-width="0.75" />
  <text x="271.98574999999994" y="349.45" text-anchor="middle" font-size="13" font-weight="500" fill="var(--_text)" dy="4.55">MoreButton (overflow)</text>
</g>
</svg>`,chart:`flowchart TD
    A["FiltersBarComponent"] --> B["getAuthorizedFilters()"]
    B --> C["OverflowManagerDirective measures available width"]
    C -->|"fits"| D["FilterButton ×N"]
    C -->|"doesn't fit"| E["MoreButton (overflow)"]`}),`
`,(0,n.jsxs)(t.p,{children:[`The bar is a plain `,(0,n.jsx)(t.code,{children:`role="group"`}),` of native buttons: `,(0,n.jsx)(t.code,{children:`Tab`}),` and `,(0,n.jsx)(t.code,{children:`Shift+Tab`}),` move between them (no roving focus, the arrow keys are left alone), and the overflow manager recounts how
many fit whenever the container resizes or the applied filters/basket change — a button hidden by overflow
emits no resize notification of its own when its natural width changes, so the recount is driven by the store
instead.`]}),`
`,(0,n.jsx)(t.h2,{id:`recipes`,children:`Recipes`}),`
`,(0,n.jsx)(t.h3,{id:`limit-and-reorder-the-visible-filters`,children:`Limit and reorder the visible filters`}),`
`,(0,n.jsx)(c,{id:`filters-bar-limited`,title:`Only two filters, before overflowing to More`,children:(0,n.jsx)(u,{value:`angular`,children:(0,n.jsx)(n.Fragment,{children:(0,n.jsx)(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-light":`#24292e`,"--shiki-dark":`#e1e4e8`,"--shiki-light-bg":`#fff`,"--shiki-dark-bg":`#24292e`},tabIndex:`0`,title:`sample.component.ts`,icon:`<svg viewBox="0 0 24 24"><path d="M1.125 0C.502 0 0 .502 0 1.125v21.75C0 23.498.502 24 1.125 24h21.75c.623 0 1.125-.502 1.125-1.125V1.125C24 .502 23.498 0 22.875 0zm17.363 9.75c.612 0 1.154.037 1.627.111a6.38 6.38 0 0 1 1.306.34v2.458a3.95 3.95 0 0 0-.643-.361 5.093 5.093 0 0 0-.717-.26 5.453 5.453 0 0 0-1.426-.2c-.3 0-.573.028-.819.086a2.1 2.1 0 0 0-.623.242c-.17.104-.3.229-.393.374a.888.888 0 0 0-.14.49c0 .196.053.373.156.529.104.156.252.304.443.444s.423.276.696.41c.273.135.582.274.926.416.47.197.892.407 1.266.628.374.222.695.473.963.753.268.279.472.598.614.957.142.359.214.776.214 1.253 0 .657-.125 1.21-.373 1.656a3.033 3.033 0 0 1-1.012 1.085 4.38 4.38 0 0 1-1.487.596c-.566.12-1.163.18-1.79.18a9.916 9.916 0 0 1-1.84-.164 5.544 5.544 0 0 1-1.512-.493v-2.63a5.033 5.033 0 0 0 3.237 1.2c.333 0 .624-.03.872-.09.249-.06.456-.144.623-.25.166-.108.29-.234.373-.38a1.023 1.023 0 0 0-.074-1.089 2.12 2.12 0 0 0-.537-.5 5.597 5.597 0 0 0-.807-.444 27.72 27.72 0 0 0-1.007-.436c-.918-.383-1.602-.852-2.053-1.405-.45-.553-.676-1.222-.676-2.005 0-.614.123-1.141.369-1.582.246-.441.58-.804 1.004-1.089a4.494 4.494 0 0 1 1.47-.629 7.536 7.536 0 0 1 1.77-.201zm-15.113.188h9.563v2.166H9.506v9.646H6.789v-9.646H3.375z" fill="currentColor" /></svg>`,children:(0,n.jsxs)(t.code,{children:[(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`import`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` { Component } `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`from`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:` "@angular/core"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`;`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`import`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` { FiltersBarComponent } `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`from`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:` "@sinequa/atomic-angular"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`;`})]}),`
`,(0,n.jsx)(t.span,{className:`line`}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`@`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:`Component`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`({`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`  selector: `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`"sample-component"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`,`})]}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`  imports: [FiltersBarComponent],`})}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`  template: `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`\` <filters-bar [filtersCount]="2" [excludeFilters]="['Sources']" /> \``}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`,`})]}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`})`})}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`export`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:` class`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:` SampleComponent`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` {}`})]})]})})})})}),`
`,(0,n.jsxs)(t.p,{children:[(0,n.jsx)(t.code,{children:`filtersCount`}),` can also be set application-wide through the `,(0,n.jsx)(t.code,{children:`FILTERS_BREAKPOINT`}),` injection token, rather than
repeating it on every `,(0,n.jsx)(t.code,{children:`<filters-bar>`}),`:`]}),`
`,(0,n.jsx)(n.Fragment,{children:(0,n.jsx)(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-light":`#24292e`,"--shiki-dark":`#e1e4e8`,"--shiki-light-bg":`#fff`,"--shiki-dark-bg":`#24292e`},tabIndex:`0`,title:`app.config.ts`,icon:`<svg viewBox="0 0 24 24"><path d="M1.125 0C.502 0 0 .502 0 1.125v21.75C0 23.498.502 24 1.125 24h21.75c.623 0 1.125-.502 1.125-1.125V1.125C24 .502 23.498 0 22.875 0zm17.363 9.75c.612 0 1.154.037 1.627.111a6.38 6.38 0 0 1 1.306.34v2.458a3.95 3.95 0 0 0-.643-.361 5.093 5.093 0 0 0-.717-.26 5.453 5.453 0 0 0-1.426-.2c-.3 0-.573.028-.819.086a2.1 2.1 0 0 0-.623.242c-.17.104-.3.229-.393.374a.888.888 0 0 0-.14.49c0 .196.053.373.156.529.104.156.252.304.443.444s.423.276.696.41c.273.135.582.274.926.416.47.197.892.407 1.266.628.374.222.695.473.963.753.268.279.472.598.614.957.142.359.214.776.214 1.253 0 .657-.125 1.21-.373 1.656a3.033 3.033 0 0 1-1.012 1.085 4.38 4.38 0 0 1-1.487.596c-.566.12-1.163.18-1.79.18a9.916 9.916 0 0 1-1.84-.164 5.544 5.544 0 0 1-1.512-.493v-2.63a5.033 5.033 0 0 0 3.237 1.2c.333 0 .624-.03.872-.09.249-.06.456-.144.623-.25.166-.108.29-.234.373-.38a1.023 1.023 0 0 0-.074-1.089 2.12 2.12 0 0 0-.537-.5 5.597 5.597 0 0 0-.807-.444 27.72 27.72 0 0 0-1.007-.436c-.918-.383-1.602-.852-2.053-1.405-.45-.553-.676-1.222-.676-2.005 0-.614.123-1.141.369-1.582.246-.441.58-.804 1.004-1.089a4.494 4.494 0 0 1 1.47-.629 7.536 7.536 0 0 1 1.77-.201zm-15.113.188h9.563v2.166H9.506v9.646H6.789v-9.646H3.375z" fill="currentColor" /></svg>`,children:(0,n.jsxs)(t.code,{children:[(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`import`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` { FILTERS_BREAKPOINT } `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`from`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:` "@sinequa/atomic-angular"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`;`})]}),`
`,(0,n.jsx)(t.span,{className:`line`}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:`providers`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`: [{ provide: `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#005CC5`,"--shiki-dark":`#79B8FF`},children:`FILTERS_BREAKPOINT`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`, useValue: `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#005CC5`,"--shiki-dark":`#79B8FF`},children:`3`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` }];`})]})]})})}),`
`,(0,n.jsx)(t.h3,{id:`a-vertical-bar-for-a-sidebar-layout`,children:`A vertical bar, for a sidebar layout`}),`
`,(0,n.jsx)(c,{id:`filters-bar-vertical`,title:`Filters stacked in a narrow column`,children:(0,n.jsx)(u,{value:`angular`,children:(0,n.jsx)(n.Fragment,{children:(0,n.jsx)(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-light":`#24292e`,"--shiki-dark":`#e1e4e8`,"--shiki-light-bg":`#fff`,"--shiki-dark-bg":`#24292e`},tabIndex:`0`,title:`sample.component.ts`,icon:`<svg viewBox="0 0 24 24"><path d="M1.125 0C.502 0 0 .502 0 1.125v21.75C0 23.498.502 24 1.125 24h21.75c.623 0 1.125-.502 1.125-1.125V1.125C24 .502 23.498 0 22.875 0zm17.363 9.75c.612 0 1.154.037 1.627.111a6.38 6.38 0 0 1 1.306.34v2.458a3.95 3.95 0 0 0-.643-.361 5.093 5.093 0 0 0-.717-.26 5.453 5.453 0 0 0-1.426-.2c-.3 0-.573.028-.819.086a2.1 2.1 0 0 0-.623.242c-.17.104-.3.229-.393.374a.888.888 0 0 0-.14.49c0 .196.053.373.156.529.104.156.252.304.443.444s.423.276.696.41c.273.135.582.274.926.416.47.197.892.407 1.266.628.374.222.695.473.963.753.268.279.472.598.614.957.142.359.214.776.214 1.253 0 .657-.125 1.21-.373 1.656a3.033 3.033 0 0 1-1.012 1.085 4.38 4.38 0 0 1-1.487.596c-.566.12-1.163.18-1.79.18a9.916 9.916 0 0 1-1.84-.164 5.544 5.544 0 0 1-1.512-.493v-2.63a5.033 5.033 0 0 0 3.237 1.2c.333 0 .624-.03.872-.09.249-.06.456-.144.623-.25.166-.108.29-.234.373-.38a1.023 1.023 0 0 0-.074-1.089 2.12 2.12 0 0 0-.537-.5 5.597 5.597 0 0 0-.807-.444 27.72 27.72 0 0 0-1.007-.436c-.918-.383-1.602-.852-2.053-1.405-.45-.553-.676-1.222-.676-2.005 0-.614.123-1.141.369-1.582.246-.441.58-.804 1.004-1.089a4.494 4.494 0 0 1 1.47-.629 7.536 7.536 0 0 1 1.77-.201zm-15.113.188h9.563v2.166H9.506v9.646H6.789v-9.646H3.375z" fill="currentColor" /></svg>`,children:(0,n.jsxs)(t.code,{children:[(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`import`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` { Component } `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`from`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:` "@angular/core"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`;`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`import`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` { FiltersBarComponent } `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`from`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:` "@sinequa/atomic-angular"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`;`})]}),`
`,(0,n.jsx)(t.span,{className:`line`}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`@`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:`Component`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`({`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`  selector: `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`"sample-component"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`,`})]}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`  imports: [FiltersBarComponent],`})}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`  template: `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:'` <filters-bar direction="vertical" position="right" class="w-56" /> `'}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`,`})]}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`})`})}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`export`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:` class`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:` SampleComponent`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` {}`})]})]})})})})}),`
`,(0,n.jsx)(t.h3,{id:`pills-with-a-leading-quick-filters-entry`,children:`Pills, with a leading "quick filters" entry`}),`
`,(0,n.jsx)(c,{id:`filters-bar-pill`,title:`A pill-shaped bar with its own button first and no clear buttons`,children:(0,n.jsx)(u,{value:`angular`,children:(0,n.jsx)(n.Fragment,{children:(0,n.jsx)(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-light":`#24292e`,"--shiki-dark":`#e1e4e8`,"--shiki-light-bg":`#fff`,"--shiki-dark-bg":`#24292e`},tabIndex:`0`,title:`sample.component.ts`,icon:`<svg viewBox="0 0 24 24"><path d="M1.125 0C.502 0 0 .502 0 1.125v21.75C0 23.498.502 24 1.125 24h21.75c.623 0 1.125-.502 1.125-1.125V1.125C24 .502 23.498 0 22.875 0zm17.363 9.75c.612 0 1.154.037 1.627.111a6.38 6.38 0 0 1 1.306.34v2.458a3.95 3.95 0 0 0-.643-.361 5.093 5.093 0 0 0-.717-.26 5.453 5.453 0 0 0-1.426-.2c-.3 0-.573.028-.819.086a2.1 2.1 0 0 0-.623.242c-.17.104-.3.229-.393.374a.888.888 0 0 0-.14.49c0 .196.053.373.156.529.104.156.252.304.443.444s.423.276.696.41c.273.135.582.274.926.416.47.197.892.407 1.266.628.374.222.695.473.963.753.268.279.472.598.614.957.142.359.214.776.214 1.253 0 .657-.125 1.21-.373 1.656a3.033 3.033 0 0 1-1.012 1.085 4.38 4.38 0 0 1-1.487.596c-.566.12-1.163.18-1.79.18a9.916 9.916 0 0 1-1.84-.164 5.544 5.544 0 0 1-1.512-.493v-2.63a5.033 5.033 0 0 0 3.237 1.2c.333 0 .624-.03.872-.09.249-.06.456-.144.623-.25.166-.108.29-.234.373-.38a1.023 1.023 0 0 0-.074-1.089 2.12 2.12 0 0 0-.537-.5 5.597 5.597 0 0 0-.807-.444 27.72 27.72 0 0 0-1.007-.436c-.918-.383-1.602-.852-2.053-1.405-.45-.553-.676-1.222-.676-2.005 0-.614.123-1.141.369-1.582.246-.441.58-.804 1.004-1.089a4.494 4.494 0 0 1 1.47-.629 7.536 7.536 0 0 1 1.77-.201zm-15.113.188h9.563v2.166H9.506v9.646H6.789v-9.646H3.375z" fill="currentColor" /></svg>`,children:(0,n.jsxs)(t.code,{children:[(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`import`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` { Component } `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`from`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:` "@angular/core"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`;`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`import`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` { FiltersBarComponent } `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`from`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:` "@sinequa/atomic-angular"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`;`})]}),`
`,(0,n.jsx)(t.span,{className:`line`}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`@`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:`Component`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`({`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`  selector: `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`"sample-component"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`,`})]}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`  imports: [FiltersBarComponent],`})}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`  template: `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:"`"})]}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`    <filters-bar appearance="pill" [showClearButtons]="false" [enrichedThreshold]="6">`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`      <button filtersBarStart type="button">Quick filters</button>`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`    </filters-bar>`})}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:"  `"}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`,`})]}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`})`})}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`export`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:` class`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:` SampleComponent`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` {}`})]})]})})})})}),`
`,(0,n.jsxs)(t.p,{children:[(0,n.jsx)(t.code,{children:`appearance="pill"`}),` makes every filter button (and the "More" button) a rounded outlined pill that stays that pill, with no fill, once its
filter holds a selection (the `,(0,n.jsx)(t.code,{children:`+N`}),` badge it then carries would not sit on every coloured background). `,(0,n.jsx)(t.code,{children:`scheme`}),` picks its colour family — one of the twelve schemes of the galactik `,(0,n.jsx)(t.code,{children:`Tag`}),`, `,(0,n.jsx)(t.code,{children:`sage`}),` by
default — and it moves the border and the hover (the tint of an open popover included) together; the text is
unchanged. A filter that holds a selection stays the same outlined pill, with no fill. Anything marked `,(0,n.jsx)(t.code,{children:`filtersBarStart`}),` is projected `,(0,n.jsx)(t.strong,{children:`before`}),` the group of buttons, not inside it: it
is a tab stop of its own, and it
stays visible when the bar has no filter to show. `,(0,n.jsx)(t.code,{children:`hasContent()`}),` tells a page whether the bar renders anything.`]}),`
`,(0,n.jsx)(t.h2,{id:`options`,children:`Options`}),`
`,(0,n.jsx)(f,{type:{ariaLabel:{type:`string`,description:`Overrides the translated filters.filterControls. Set it when a page shows more than one bar.`},direction:{type:`"horizontal" | "vertical"`,default:`"horizontal"`},position:{type:`Placement`,default:`"bottom-start"`,description:`Popover placement for each filter button.`},morePosition:{type:`Placement`,default:`"bottom-end"`,description:`Popover placement for the More button.`},lockPosition:{type:`boolean`,default:`false`,description:`Disables floating-ui's automatic repositioning for every popover in the bar.`},aggregations:{type:`Aggregation[] | undefined`,description:`Explicit aggregation list, bypassing AppStore's own JSON-driven authorization.`},includeFilters:{type:`string[]`,default:`[]`},excludeFilters:{type:`string[]`,default:`[]`},filtersCount:{type:`number`,default:`inject(FILTERS_BREAKPOINT) — 5`,description:`Filters shown before the rest overflow into More.`},showMoreFiltersButton:{type:`boolean`,default:`true`},homepage:{type:`boolean`,default:`false`,description:`Only filters flagged homepage: true in the app's JSON; none if none are flagged.`},offset:{type:`number`,default:`8`,description:`Distance in pixels between a popover and its trigger.`},appearance:{type:`"default" | "pill"`,default:`"default"`,description:`Look of the filter buttons and of the More button.`},align:{type:`"start" | "center"`,default:`"start"`,description:`Where the row sits: from the start, or centred as one group with the element in the filtersBarStart slot (under a home page's search field).`},spacing:{type:`"compact" | "comfortable"`,default:`"compact"`,description:`How far apart the buttons are: the tight spacing of a toolbar, or comfortable, 20px (--spacing-lg) between every button, the quick filters pill and More included (under a home page's search field).`},scheme:{type:`FilterScheme`,default:`"sage"`,description:`Colour family of the pill look: its border and its hover. Nothing else changes.`},showClearButtons:{type:`boolean`,default:`true`,description:`Shows the clear-all-filters and clear-basket buttons.`},enrichedThreshold:{type:`number | undefined`,description:`Relayed to the More button: above this many overflow filters it opens a modal dialog.`},hideWhenEmpty:{type:`boolean`,default:`false`,description:`Relayed to the More button: a section with no item leaves the layout.`},moreLayout:{type:`"drilldown" | "accordion"`,default:`"drilldown"`,description:`Relayed to the More button: a list of filters that opens one at a time with a back button, or collapsible sections.`},applyOnSelect:{type:`boolean`,default:`false`,description:`Relayed to the More button: a gesture in an opened filter applies at once, without the Apply button.`}}}),`
`,(0,n.jsx)(t.h2,{id:`pitfalls`,children:`Pitfalls`}),`
`,(0,n.jsxs)(i,{children:[(0,n.jsx)(r,{title:`A filter that exists in the app's configuration never shows in the bar`,children:(0,n.jsxs)(t.p,{children:[`Check the `,(0,n.jsx)(t.code,{children:`filters`}),` customization JSON first: the aggregation must be listed there (matched by `,(0,n.jsx)(t.code,{children:`name`}),`, else by
`,(0,n.jsx)(t.code,{children:`column`}),`) — it is a whitelist. Then check its `,(0,n.jsx)(t.code,{children:`position`}),`: the bar excludes only `,(0,n.jsx)(t.code,{children:`"left"`}),`, so an entry with no
`,(0,n.jsx)(t.code,{children:`position`}),` or with `,(0,n.jsx)(t.code,{children:`"both"`}),` shows in the bar, while a `,(0,n.jsx)(t.code,{children:`"left"`}),` facet lives in the drawer, never the bar. The admin
`,(0,n.jsx)(t.code,{children:`hidden`}),` rule is applied on top of that. These checks happen in `,(0,n.jsx)(t.code,{children:`AggregationsService.getAuthorizedFilters`}),`, shared
with `,(0,n.jsx)(t.code,{children:`<more-button>`}),` — if the facet is missing from the bar, the "More" menu and `,(0,n.jsx)(t.code,{children:`<aside-filters>`}),`, the
configuration is the first thing to check, not the component.`]})}),(0,n.jsx)(r,{title:`The bar renders empty and announces nothing, even though filters exist`,children:(0,n.jsxs)(t.p,{children:[`If this happens transiently on load, it is expected and harmless: the toolbar is only rendered once
`,(0,n.jsx)(t.code,{children:`hasFilters() || currentBasket() || hasAggregations()`}),` is true, specifically so a keyboard user never lands
on an empty, zero-height strip that still announces "Filter controls".`]})}),(0,n.jsx)(r,{title:`The "More" button is hidden even though more filters exist beyond the visible count`,children:(0,n.jsxs)(t.p,{children:[(0,n.jsx)(t.code,{children:`showMoreFiltersButton`}),` might be `,(0,n.jsx)(t.code,{children:`false`}),`, but if not: the overflow count is measured against the `,(0,n.jsx)(t.strong,{children:`full`}),`
authorized list, not the list capped by `,(0,n.jsx)(t.code,{children:`filtersCount`}),` — so this should not happen. If it does, check that
`,(0,n.jsx)(t.code,{children:`aggregations`}),`/`,(0,n.jsx)(t.code,{children:`includeFilters`}),`/`,(0,n.jsx)(t.code,{children:`excludeFilters`}),` are consistent between what you expect and what
`,(0,n.jsx)(t.code,{children:`getAuthorizedFilters`}),` actually resolves; the "More" button and the bar always agree with each other, but not
necessarily with an assumption made outside the component.`]})})]}),`
`,(0,n.jsx)(t.h2,{id:`whats-next`,children:`What's next`}),`
`,(0,n.jsxs)(s,{children:[(0,n.jsx)(o,{title:`Filter button`,href:`/atomic-angular/filters/filter-button`,children:(0,n.jsx)(t.p,{children:`What a single button in the bar opens, and how its popover sizes itself to the viewport.`})}),(0,n.jsx)(o,{title:`More`,href:`/atomic-angular/filters/more`,children:(0,n.jsx)(t.p,{children:`Where the filters beyond filtersCount go, and how it adapts to mobile.`})}),(0,n.jsx)(o,{title:`Applied filters`,href:`/atomic-angular/filters/applied-filters`,children:(0,n.jsx)(t.p,{children:`What the bar's siblings show once a filter from it is actually applied.`})})]})]})}function c(e={}){let{wrapper:t}=e.components||{};return t?(0,n.jsx)(t,{...e,children:(0,n.jsx)(s,{...e})}):s(e)}function l(e,t){throw Error(`Expected `+(t?`component`:`object`)+" `"+e+"` to be defined: you likely forgot to import, pass, or provide it.")}export{i as _markdown,c as default,r as frontmatter,a as structuredData,o as toc};