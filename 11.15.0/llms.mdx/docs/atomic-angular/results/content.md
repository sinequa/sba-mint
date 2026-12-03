# Results (/atomic-angular/results)



Once a query has filters (see [Filtering results](/atomic-angular/filters)), this section covers the rest of the
loop: issuing the request, telling a genuine zero-match apart from a failed one, correcting or expanding a
misspelled query, and the small components a result list and its rows are built from.

## What's next [#whats-next]

<Cards>
  <Card title="Query" href="/atomic-angular/results/query">
    Search, tell a failed request apart from a genuine zero results, and page through a result.
  </Card>

  <Card title="Autocomplete" href="/atomic-angular/results/autocomplete">
    Suggestions as the user types, from configured suggest queries or from their own history.
  </Card>

  <Card title="Did You Mean" href="/atomic-angular/results/did-you-mean">
    Turn the engine's spelling correction into the right message — corrected, expanded, or merely suggested.
  </Card>

  <Card title="Sort Selector" href="/atomic-angular/results/sort-selector">
    A dropdown of the sort choices a tab or query configuration actually offers.
  </Card>

  <Card title="No Result" href="/atomic-angular/results/no-result">
    The zero-match message — and where pagination for a result list actually lives now.
  </Card>

  <Card title="Missing Terms" href="/atomic-angular/results/missing-terms">
    Which query terms this particular document doesn't contain, each a link to search for them all.
  </Card>

  <Card title="Document Locator" href="/atomic-angular/results/document-locator">
    A document's place in a hierarchy, as breadcrumbs that overflow into a dropdown.
  </Card>

  <Card title="Metadata & Source" href="/atomic-angular/results/metadata-and-source">
    An article field as a row of tags, and the icon identifying which source or collection it came from.
  </Card>

  <Card title="Sponsored Results" href="/atomic-angular/results/sponsored-results">
    Up to three promoted links relevant to the current query.
  </Card>

  <Card title="Converter Select" href="/atomic-angular/results/converter-select">
    Pick which converted format previews a document, when more than one is configured.
  </Card>

  <Card title="Infinite Scroll & Overflow" href="/atomic-angular/results/infinite-scroll-and-overflow">
    Two small layout directives: load more on scroll, and count how many items actually fit.
  </Card>
</Cards>
