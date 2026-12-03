# Searching (/atomic/search)



One call does the searching: `client.api.query.search(query)`. The pages here are about everything you build
around it.

```ts title="the one call" partial
const result = await client.api.query.search({
  name: "<your-query>",
  text: "quarterly report",
  pageSize: 10,
});
```

Documents come back in `records`, facet counts in `aggregations` — one request, both answers. That is the single
most useful thing to know before reading further.

## The interface, piece by piece [#the-interface-piece-by-piece]

<Cards>
  <Card title="Text and paging" href="/atomic/search/text-and-paging">
    The search box and the pager, including how to read pagination back without arithmetic.
  </Card>

  <Card title="Query syntax" href="/atomic/search/query-syntax">
    What a user can type: exact phrases, concepts, exclusions, patterns.
  </Card>

  <Card title="Filtering results" href="/atomic/search/filters">
    Turning facet clicks, checkboxes and date ranges into a query's filters.
  </Card>

  <Card title="Aggregations" href="/atomic/search/aggregations">
    Rendering facets, loading more items, expanding tree facets.
  </Card>

  <Card title="Tabs, scopes and sorting" href="/atomic/search/tabs-scopes-sorting">
    The three server-configured selectors, and why you should not hardcode their options.
  </Card>

  <Card title="Autocomplete" href="/atomic/search/autocomplete">
    Search-as-you-type suggestions, and cancelling the ones the user outran.
  </Card>
</Cards>

## Beyond keyword search [#beyond-keyword-search]

<Cards>
  <Card title="Language features" href="/atomic/search/nlp-features">
    Answers, passages, spelling correction, query analysis and query intents.
  </Card>

  <Card title="Datasets" href="/atomic/search/datasets">
    Named, parameterised queries for dashboards — and running several searches in one request.
  </Card>

  <Card title="URL state" href="/atomic/search/url-state">
    Making a search shareable and navigable through the address bar.
  </Card>

  <Card title="Export" href="/atomic/search/export">
    Handing the user a CSV or XLSX of a result set.
  </Card>
</Cards>
