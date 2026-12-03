# Searching (/mint/search)



The search page is the largest thing in Mint, and almost none of it is a function you call. A
search is described by the URL, run by a query hook, and rendered from stores — so changing its
behaviour usually means changing what goes into that description, not writing a request.

<Callout title="One rule holds the page together">
  The **URL is the source of truth**. Not a store, not component state: every parameter of a search
  lives in the address bar, and the stores are downstream of it. That is what makes a search
  shareable, bookmarkable and survivable across a reload — and it is why a change that does not go
  through the URL appears to work and then vanishes on the next navigation.
</Callout>

<Cards>
  <Card title="Query and results" href="/mint/search/query-and-results">
    What happens between a URL and a rendered list: the gate that decides whether the server is
    asked at all, the infinite query, and the two failure modes that used to look like success.
  </Card>

  <Card title="The URL as state" href="/mint/search/url-state">
    The eight parameters, how they reach the store and come back, and what breaks when a change
    bypasses them.
  </Card>

  <Card title="Filters and facets" href="/mint/search/filters-and-facets">
    Which columns the user can narrow results by, where each facet renders, and why a declared
    filter sometimes renders nothing.
  </Card>

  <Card title="Tabs and sorting" href="/mint/search/tabs-and-sorting">
    Where the tab bar comes from, what a tab click costs you, and the flag that decides whether your
    filters survive it.
  </Card>

  <Card title="Result cards" href="/mint/search/result-cards">
    How a result is rendered, which file decides that, and the injection token that looks like the
    extension point and is not.
  </Card>

  <Card title="Multi-selection" href="/mint/search/multi-selection">
    Selecting several results and acting on them — and why a selection can outlive the page that
    made it.
  </Card>
</Cards>
