# Filtering results (/atomic-angular/filters)



A search rarely stays a plain text query. The user ticks "PDF only", expands a folder in a tree, picks "last
month" — each facet renders one aggregation of the query's result, and clicking an item turns into a filter on
the next query. This section covers that whole loop: rendering a facet, applying and clearing its selection,
and showing the user what is currently filtered.

## What's next [#whats-next]

<Cards>
  <Card title="Aggregation" href="/atomic-angular/filters/aggregation">
    Render a facet as a list, a tree or a date range, and turn a click into an applied filter.
  </Card>

  <Card title="Aggregation date" href="/atomic-angular/filters/aggregation-date">
    The date variant's preset options and custom-range dialog, live or deferred.
  </Card>

  <Card title="Filters bar" href="/atomic-angular/filters/filters-bar">
    One popover button per authorized facet, with overflow handled by More.
  </Card>

  <Card title="Filter button" href="/atomic-angular/filters/filter-button">
    The single-facet popover the bar renders one of.
  </Card>

  <Card title="More" href="/atomic-angular/filters/more">
    Filters beyond the bar's visible count — popover or Dialog (full height on mobile).
  </Card>

  <Card title="Aside filters" href="/atomic-angular/filters/aside-filters">
    The same stacked facets, in a persistent sidebar accordion.
  </Card>

  <Card title="Applied filters" href="/atomic-angular/filters/applied-filters">
    What the query is currently filtered by — one removable chip per value.
  </Card>

  <Card title="Refine" href="/atomic-angular/filters/refine">
    Narrow the current search with a mandatory term, and strict refine.
  </Card>
</Cards>
