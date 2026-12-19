import{r as e}from"./rolldown-runtime-XKyaHtl9.js";import{t}from"./jsx-runtime-LKYXHABd.js";var n=e(t()),r={title:`Saved and recent searches`,description:`Automatic versus deliberate, where each list is shown (the History panel, the search field), what favorites and quick filters add, and how much of a search survives being replayed.`,icon:`RotateCcwClock`},i=`

Two lists that look alike and are recorded, capped and replayed differently — and two small features that
hang off them, favorites and quick filters.

## The comparison [#the-comparison]

<TypeTable
  type="{
  &#x22;Recent searches&#x22;: {
    type: &#x22;automatic&#x22;,
    description:
      &#x22;Recorded on every search that has text, and only when the search parameters actually changed since the last recording. The label is the query text. NO cap and no expiry — the list only shrinks by deleting a row, resetting the settings, or changing user. Shown in the History panel.&#x22;
  },
  &#x22;Saved searches&#x22;: {
    type: &#x22;deliberate&#x22;,
    description:
      &#x22;The star button, then a naming dialog; or the star of a suggestion in the search field. The label is the name the user typed. Capped at 100, and it is the OLDEST that is dropped. Two entries with the same name coexist — there is no deduplication. Shown in the Saved tab of the search field.&#x22;
  }
}"
/>

Recent searches are deduplicated on the query text: an identical search is moved to the top and
re-dated rather than added again.

## What each one stores [#what-each-one-stores]

A stored search is a URL, a path, a display label, a date, and optionally the parsed query parameters
and the tab.

They do not store the same subset. The automatic path writes the URL, the path, the label, the date and
the query object. The deliberate path writes **only** the URL, the date, the tab and the display name —
no path, no query parameters. So every surface that replays one reconstructs the parameters from what it
has.

## The History panel [#the-history-panel]

The **History** entry of the sidebar (\`Alt+S\`) opens a panel beside it. It is the library's
\`<history-panel>\`, mounted in \`app.html\` between the sidebar and the page, and its open state lives in
\`HistoryPanelService\` (\`src/app/shell/history-panel/\`) because what opens it — the sidebar entry — is another
component of another file.

* **On a desktop viewport** it is a flex child that grows from nothing, so it **pushes the page aside**
  rather than covering it, and it stays open when a search is picked. Closed, it is \`inert\` and hidden from
  assistive technology. \`Escape\` and its close button close it.
* **On mobile** it is a sheet sliding in from the left, and it closes once a search is picked, so that the
  results are in view.
* It lists the **recent searches only**, not the saved ones, grouped under *Today*, *Yesterday* and then one
  heading per month, most recent first. A title that does not fit scrolls while its row is hovered or
  focused, and a tooltip gives it whole.
* Clicking a row re-runs the search. Two buttons appear on a row when it is hovered or focused: remove, and
  a star that marks it as a favorite. A row that is already a favorite keeps its star visible.
* Two toggles, **All** and **Favorites**, choose what it lists.

Its colours are not the page's: the panel belongs to the sidebar, which is dark in both themes, so it reads
the \`--history-panel-*\` tokens declared in \`src/styles/tokens/app-defaults.css\` (the values of the design
prototype). Without them it would fall back on semantic tokens that invert in dark mode and put a light card
beside a dark sidebar. See [CSS token layers](/mint/reference/css-tokens).

### Favorites [#favorites]

A favorite is **not a third list**. It is a mark on a recent search: the user settings hold a \`favoriteSearches\`
array of strings, each the label of a recent search, and the Favorites toggle simply filters the recent searches
on it.

Two consequences follow from that. Searching the same text again keeps the mark, because the recent search is
moved and re-dated under the same label. And deleting a recent search **drops its favorite too**: both the
single delete and the bulk update of the recent searches keep only the favorites that still match a recent
search. A favorite cannot outlive its row.

The toggle is applied at once and **rolled back** if the write fails, which is more than the other lists do —
see [Where user data lives](/mint/user-data/storage).

## The search field: Suggestions and Saved [#the-search-field-suggestions-and-saved]

Opening the search field (on the home page and on \`/search\`) shows a popup with two tabs.

* **Suggestions** mixes the server's suggestions with **recent searches, saved searches and bookmarks**,
  matched case-insensitively — on the display label for the searches, on the label for the bookmarks — under
  one heading per category. With nothing typed it shows the user's own lists.
* **Saved** lists the saved searches. Choosing one runs it as it was saved: text, filters and tab.

On the Suggestions tab a row has a star to save or unsave its text, and \`Ctrl+Enter\` does the same on the
highlighted row; what it did is announced to screen readers. The saved-search star next to the field, which
opens the naming dialog, is shown once there is text or a filter.

The per-category count of the suggestions is administrable, and it is the one thing here that needs no rebuild:

\`\`\`json title="the application's own customisation JSON"
{
  "autocomplete": { "recentSearches": 5, "savedSearches": 3, "bookmarks": 2 }
}
\`\`\`

The default is 3 each. Note this key lives in the **main** customisation blob, not in a side file —
unlike \`filters\`. The order and the icons of the categories are two injection tokens of the library,
\`SEARCH_BOX_CATEGORIES_SORT\` and \`SEARCH_BOX_CATEGORY_ICONS\`, which Mint does not provide.

<Callout type="warn" title="Replaying a search loses parameters, and not the same ones">
  Both screens that replay a search drop the same set (the \`/widgets\` pages, which kept more, are gone):

  | Replayed from                                        | Restores      | Loses                                    |
  | ---------------------------------------------------- | ------------- | ---------------------------------------- |
  | the History panel, the Saved tab of the search field | \`q\`, \`t\`, \`f\` | the page, the query name, **the basket** |

  The basket is lost on all of them, which matters because a basket is one of the things that makes a
  text-less search legitimate. See [Query and results](/mint/search/query-and-results).
</Callout>

## Quick filters [#quick-filters]

A **quick filter** is a named set of filters that one click applies again. It is not a search: it holds no
text, only filters, and it is stored in the user settings under \`quickFilters\` as a list of \`{ id, name, filters }\`.

The **Quick Filters pill** leads the filters bar, on the home page and on \`/search\`. It opens a popover with a
search field and the list; its height can be resized with the pointer or with the arrow keys. Hovering the
count of filters of a row shows what that quick filter holds.

Choosing one **replaces** the active filters by its own — it does not add to them — and closes the popover.
Applying is all the pill does.

<Callout type="warn" title="Nothing creates a quick filter yet">
  The store has \`addQuickFilter\`, \`updateQuickFilter\` and \`removeQuickFilter\`, and the empty state of the popover
  says that quick filters are saved "from the filters of the results page". But in the library version Mint
  builds against, no component calls those three methods, and Mint does not either: the pill only lists and
  applies what is already in the user settings. Read from the compiled library, not exercised in a browser.
</Callout>

## Pitfalls [#pitfalls]

<Accordions>
  <Accordion title="A search saved from the home page: fixed for new saves, not for old ones">
    Saving stores \`window.location.hash\` — which on the home page is \`/\` (it was \`/home\`), with no query string at all. That
    used to break everything downstream: the lookup that decides whether the current search is already saved
    needs a \`q=\` in the stored URL, so the star stayed hollow and the row replayed to the home page.

    The library version Mint now builds against rebuilds \`/search?q=<text>\` when it is given the text and the
    current URL has no \`q=\`, and its lookup and the **Saved tab** fall back on the display name and on
    \`/search\` when the stored URL has no text. So a new save from the home page replays.

    One thing remains, by reading the code: an entry **already saved** with \`/home\` or \`/\` as its URL is still
    stored that way, and only the Saved tab's fallback makes it replay.
  </Accordion>

  <Accordion title="Renaming a saved search does not change whether the star is filled">
    The lookup compares the \`q=\` of the stored URL with the text in the field, and the display name only when the
    stored URL has none. So two searches with the same text and different names are indistinguishable, and renaming
    has no effect on the star.
  </Accordion>

  <Accordion title="Deleting a recent search finds its row by reference identity">
    The History panel looks the row up with \`indexOf\` on the state array. That holds because the day grouping does
    not copy the objects, and a \`-1\` — the state was replaced in between — is **guarded**: it deletes nothing.
    The store's own \`deleteRecentSearch(index)\` is not: given \`-1\` it would splice out **the last** entry, which
    is what the deleted \`/widgets/recent-searches\` page could do. Mind it if a screen calls it again.
  </Accordion>

  <Accordion title="A favorite disappears with nobody having removed it">
    It follows its recent search. Delete the row from the panel, or reset the
    settings, and the favorite goes with it. There is no list of favorites that exists apart from the recent
    searches.
  </Accordion>
</Accordions>

## What's next [#whats-next]

<Cards>
  <Card title="The URL as state" href="/mint/search/url-state">
    The eight parameters a replayed search is rebuilt from.
  </Card>

  <Card title="Where user data lives" href="/mint/user-data/storage">
    The endpoint and the write path every list shares.
  </Card>

  <Card title="Bookmarks and collections" href="/mint/user-data/bookmarks-and-collections">
    The third list the search field draws on.
  </Card>
</Cards>
`,a={contents:[{heading:void 0,content:`Two lists that look alike and are recorded, capped and replayed differently — and two small features that
hang off them, favorites and quick filters.`},{heading:`the-comparison`,content:`<TypeTable
  type="{
  &#x22;Recent searches&#x22;: {
    type: &#x22;automatic&#x22;,
    description:
      &#x22;Recorded on every search that has text, and only when the search parameters actually changed since the last recording. The label is the query text. NO cap and no expiry — the list only shrinks by deleting a row, resetting the settings, or changing user. Shown in the History panel.&#x22;
  },
  &#x22;Saved searches&#x22;: {
    type: &#x22;deliberate&#x22;,
    description:
      &#x22;The star button, then a naming dialog; or the star of a suggestion in the search field. The label is the name the user typed. Capped at 100, and it is the OLDEST that is dropped. Two entries with the same name coexist — there is no deduplication. Shown in the Saved tab of the search field.&#x22;
  }
}"
/>`},{heading:`the-comparison`,content:`Recent searches are deduplicated on the query text: an identical search is moved to the top and
re-dated rather than added again.`},{heading:`what-each-one-stores`,content:`A stored search is a URL, a path, a display label, a date, and optionally the parsed query parameters
and the tab.`},{heading:`what-each-one-stores`,content:`They do not store the same subset. The automatic path writes the URL, the path, the label, the date and
the query object. The deliberate path writes **only** the URL, the date, the tab and the display name —
no path, no query parameters. So every surface that replays one reconstructs the parameters from what it
has.`},{heading:`the-history-panel`,content:"The **History** entry of the sidebar (`Alt+S`) opens a panel beside it. It is the library's\n`<history-panel>`, mounted in `app.html` between the sidebar and the page, and its open state lives in\n`HistoryPanelService` (`src/app/shell/history-panel/`) because what opens it — the sidebar entry — is another\ncomponent of another file."},{heading:`the-history-panel`,content:"**On a desktop viewport** it is a flex child that grows from nothing, so it **pushes the page aside**\nrather than covering it, and it stays open when a search is picked. Closed, it is `inert` and hidden from\nassistive technology. `Escape` and its close button close it."},{heading:`the-history-panel`,content:`**On mobile** it is a sheet sliding in from the left, and it closes once a search is picked, so that the
results are in view.`},{heading:`the-history-panel`,content:`It lists the **recent searches only**, not the saved ones, grouped under *Today*, *Yesterday* and then one
heading per month, most recent first. A title that does not fit scrolls while its row is hovered or
focused, and a tooltip gives it whole.`},{heading:`the-history-panel`,content:`Clicking a row re-runs the search. Two buttons appear on a row when it is hovered or focused: remove, and
a star that marks it as a favorite. A row that is already a favorite keeps its star visible.`},{heading:`the-history-panel`,content:`Two toggles, **All** and **Favorites**, choose what it lists.`},{heading:`the-history-panel`,content:"Its colours are not the page's: the panel belongs to the sidebar, which is dark in both themes, so it reads\nthe `--history-panel-*` tokens declared in `src/styles/tokens/app-defaults.css` (the values of the design\nprototype). Without them it would fall back on semantic tokens that invert in dark mode and put a light card\nbeside a dark sidebar. See CSS token layers."},{heading:`favorites`,content:`A favorite is **not a third list**. It is a mark on a recent search: the user settings hold a \`favoriteSearches\`
array of strings, each the label of a recent search, and the Favorites toggle simply filters the recent searches
on it.`},{heading:`favorites`,content:`Two consequences follow from that. Searching the same text again keeps the mark, because the recent search is
moved and re-dated under the same label. And deleting a recent search **drops its favorite too**: both the
single delete and the bulk update of the recent searches keep only the favorites that still match a recent
search. A favorite cannot outlive its row.`},{heading:`favorites`,content:`The toggle is applied at once and **rolled back** if the write fails, which is more than the other lists do —
see Where user data lives.`},{heading:`the-search-field-suggestions-and-saved`,content:"Opening the search field (on the home page and on `/search`) shows a popup with two tabs."},{heading:`the-search-field-suggestions-and-saved`,content:`**Suggestions** mixes the server's suggestions with **recent searches, saved searches and bookmarks**,
matched case-insensitively — on the display label for the searches, on the label for the bookmarks — under
one heading per category. With nothing typed it shows the user's own lists.`},{heading:`the-search-field-suggestions-and-saved`,content:`**Saved** lists the saved searches. Choosing one runs it as it was saved: text, filters and tab.`},{heading:`the-search-field-suggestions-and-saved`,content:`On the Suggestions tab a row has a star to save or unsave its text, and \`Ctrl+Enter\` does the same on the
highlighted row; what it did is announced to screen readers. The saved-search star next to the field, which
opens the naming dialog, is shown once there is text or a filter.`},{heading:`the-search-field-suggestions-and-saved`,content:`The per-category count of the suggestions is administrable, and it is the one thing here that needs no rebuild:`},{heading:`the-search-field-suggestions-and-saved`,content:"The default is 3 each. Note this key lives in the **main** customisation blob, not in a side file —\nunlike `filters`. The order and the icons of the categories are two injection tokens of the library,\n`SEARCH_BOX_CATEGORIES_SORT` and `SEARCH_BOX_CATEGORY_ICONS`, which Mint does not provide."},{heading:`the-search-field-suggestions-and-saved`,content:"Both screens that replay a search drop the same set (the `/widgets` pages, which kept more, are gone):"},{heading:`the-search-field-suggestions-and-saved`,content:`Replayed from`},{heading:`the-search-field-suggestions-and-saved`,content:`Restores`},{heading:`the-search-field-suggestions-and-saved`,content:`Loses`},{heading:`the-search-field-suggestions-and-saved`,content:`the History panel, the Saved tab of the search field`},{heading:`the-search-field-suggestions-and-saved`,content:"`q`, `t`, `f`"},{heading:`the-search-field-suggestions-and-saved`,content:`the page, the query name, **the basket**`},{heading:`the-search-field-suggestions-and-saved`,content:`The basket is lost on all of them, which matters because a basket is one of the things that makes a
text-less search legitimate. See Query and results.`},{heading:`quick-filters`,content:"A **quick filter** is a named set of filters that one click applies again. It is not a search: it holds no\ntext, only filters, and it is stored in the user settings under `quickFilters` as a list of `{ id, name, filters }`."},{heading:`quick-filters`,content:`The **Quick Filters pill** leads the filters bar, on the home page and on \`/search\`. It opens a popover with a
search field and the list; its height can be resized with the pointer or with the arrow keys. Hovering the
count of filters of a row shows what that quick filter holds.`},{heading:`quick-filters`,content:`Choosing one **replaces** the active filters by its own — it does not add to them — and closes the popover.
Applying is all the pill does.`},{heading:`quick-filters`,content:'The store has `addQuickFilter`, `updateQuickFilter` and `removeQuickFilter`, and the empty state of the popover\nsays that quick filters are saved "from the filters of the results page". But in the library version Mint\nbuilds against, no component calls those three methods, and Mint does not either: the pill only lists and\napplies what is already in the user settings. Read from the compiled library, not exercised in a browser.'},{heading:`pitfalls`,content:"Saving stores `window.location.hash` — which on the home page is `/` (it was `/home`), with no query string at all. That\nused to break everything downstream: the lookup that decides whether the current search is already saved\nneeds a `q=` in the stored URL, so the star stayed hollow and the row replayed to the home page."},{heading:`pitfalls`,content:"The library version Mint now builds against rebuilds `/search?q=<text>` when it is given the text and the\ncurrent URL has no `q=`, and its lookup and the **Saved tab** fall back on the display name and on\n`/search` when the stored URL has no text. So a new save from the home page replays."},{heading:`pitfalls`,content:"One thing remains, by reading the code: an entry **already saved** with `/home` or `/` as its URL is still\nstored that way, and only the Saved tab's fallback makes it replay."},{heading:`pitfalls`,content:`The lookup compares the \`q=\` of the stored URL with the text in the field, and the display name only when the
stored URL has none. So two searches with the same text and different names are indistinguishable, and renaming
has no effect on the star.`},{heading:`pitfalls`,content:"The History panel looks the row up with `indexOf` on the state array. That holds because the day grouping does\nnot copy the objects, and a `-1` — the state was replaced in between — is **guarded**: it deletes nothing.\nThe store's own `deleteRecentSearch(index)` is not: given `-1` it would splice out **the last** entry, which\nis what the deleted `/widgets/recent-searches` page could do. Mind it if a screen calls it again."},{heading:`pitfalls`,content:`It follows its recent search. Delete the row from the panel, or reset the
settings, and the favorite goes with it. There is no list of favorites that exists apart from the recent
searches.`},{heading:`whats-next`,content:`The eight parameters a replayed search is rebuilt from.`},{heading:`whats-next`,content:`The endpoint and the write path every list shares.`},{heading:`whats-next`,content:`The third list the search field draws on.`}],headings:[{id:`the-comparison`,content:`The comparison`},{id:`what-each-one-stores`,content:`What each one stores`},{id:`the-history-panel`,content:`The History panel`},{id:`favorites`,content:`Favorites`},{id:`the-search-field-suggestions-and-saved`,content:`The search field: Suggestions and Saved`},{id:`quick-filters`,content:`Quick filters`},{id:`pitfalls`,content:`Pitfalls`},{id:`whats-next`,content:`What's next`}]},o=[{depth:2,url:`#the-comparison`,title:(0,n.jsx)(n.Fragment,{children:`The comparison`})},{depth:2,url:`#what-each-one-stores`,title:(0,n.jsx)(n.Fragment,{children:`What each one stores`})},{depth:2,url:`#the-history-panel`,title:(0,n.jsx)(n.Fragment,{children:`The History panel`})},{depth:3,url:`#favorites`,title:(0,n.jsx)(n.Fragment,{children:`Favorites`})},{depth:2,url:`#the-search-field-suggestions-and-saved`,title:(0,n.jsx)(n.Fragment,{children:`The search field: Suggestions and Saved`})},{depth:2,url:`#quick-filters`,title:(0,n.jsx)(n.Fragment,{children:`Quick filters`})},{depth:2,url:`#pitfalls`,title:(0,n.jsx)(n.Fragment,{children:`Pitfalls`})},{depth:2,url:`#whats-next`,title:(0,n.jsx)(n.Fragment,{children:`What's next`})}];function s(e){let t={a:`a`,code:`code`,em:`em`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,pre:`pre`,span:`span`,strong:`strong`,table:`table`,tbody:`tbody`,td:`td`,th:`th`,thead:`thead`,tr:`tr`,ul:`ul`,...e.components},{Accordion:r,Accordions:i,Callout:a,Card:o,Cards:s,TypeTable:c}=t;return r||l(`Accordion`,!0),i||l(`Accordions`,!0),a||l(`Callout`,!0),o||l(`Card`,!0),s||l(`Cards`,!0),c||l(`TypeTable`,!0),(0,n.jsxs)(n.Fragment,{children:[(0,n.jsx)(t.p,{children:`Two lists that look alike and are recorded, capped and replayed differently — and two small features that
hang off them, favorites and quick filters.`}),`
`,(0,n.jsx)(t.h2,{id:`the-comparison`,children:`The comparison`}),`
`,(0,n.jsx)(c,{type:{"Recent searches":{type:`automatic`,description:`Recorded on every search that has text, and only when the search parameters actually changed since the last recording. The label is the query text. NO cap and no expiry — the list only shrinks by deleting a row, resetting the settings, or changing user. Shown in the History panel.`},"Saved searches":{type:`deliberate`,description:`The star button, then a naming dialog; or the star of a suggestion in the search field. The label is the name the user typed. Capped at 100, and it is the OLDEST that is dropped. Two entries with the same name coexist — there is no deduplication. Shown in the Saved tab of the search field.`}}}),`
`,(0,n.jsx)(t.p,{children:`Recent searches are deduplicated on the query text: an identical search is moved to the top and
re-dated rather than added again.`}),`
`,(0,n.jsx)(t.h2,{id:`what-each-one-stores`,children:`What each one stores`}),`
`,(0,n.jsx)(t.p,{children:`A stored search is a URL, a path, a display label, a date, and optionally the parsed query parameters
and the tab.`}),`
`,(0,n.jsxs)(t.p,{children:[`They do not store the same subset. The automatic path writes the URL, the path, the label, the date and
the query object. The deliberate path writes `,(0,n.jsx)(t.strong,{children:`only`}),` the URL, the date, the tab and the display name —
no path, no query parameters. So every surface that replays one reconstructs the parameters from what it
has.`]}),`
`,(0,n.jsx)(t.h2,{id:`the-history-panel`,children:`The History panel`}),`
`,(0,n.jsxs)(t.p,{children:[`The `,(0,n.jsx)(t.strong,{children:`History`}),` entry of the sidebar (`,(0,n.jsx)(t.code,{children:`Alt+S`}),`) opens a panel beside it. It is the library's
`,(0,n.jsx)(t.code,{children:`<history-panel>`}),`, mounted in `,(0,n.jsx)(t.code,{children:`app.html`}),` between the sidebar and the page, and its open state lives in
`,(0,n.jsx)(t.code,{children:`HistoryPanelService`}),` (`,(0,n.jsx)(t.code,{children:`src/app/shell/history-panel/`}),`) because what opens it — the sidebar entry — is another
component of another file.`]}),`
`,(0,n.jsxs)(t.ul,{children:[`
`,(0,n.jsxs)(t.li,{children:[(0,n.jsx)(t.strong,{children:`On a desktop viewport`}),` it is a flex child that grows from nothing, so it `,(0,n.jsx)(t.strong,{children:`pushes the page aside`}),`
rather than covering it, and it stays open when a search is picked. Closed, it is `,(0,n.jsx)(t.code,{children:`inert`}),` and hidden from
assistive technology. `,(0,n.jsx)(t.code,{children:`Escape`}),` and its close button close it.`]}),`
`,(0,n.jsxs)(t.li,{children:[(0,n.jsx)(t.strong,{children:`On mobile`}),` it is a sheet sliding in from the left, and it closes once a search is picked, so that the
results are in view.`]}),`
`,(0,n.jsxs)(t.li,{children:[`It lists the `,(0,n.jsx)(t.strong,{children:`recent searches only`}),`, not the saved ones, grouped under `,(0,n.jsx)(t.em,{children:`Today`}),`, `,(0,n.jsx)(t.em,{children:`Yesterday`}),` and then one
heading per month, most recent first. A title that does not fit scrolls while its row is hovered or
focused, and a tooltip gives it whole.`]}),`
`,(0,n.jsx)(t.li,{children:`Clicking a row re-runs the search. Two buttons appear on a row when it is hovered or focused: remove, and
a star that marks it as a favorite. A row that is already a favorite keeps its star visible.`}),`
`,(0,n.jsxs)(t.li,{children:[`Two toggles, `,(0,n.jsx)(t.strong,{children:`All`}),` and `,(0,n.jsx)(t.strong,{children:`Favorites`}),`, choose what it lists.`]}),`
`]}),`
`,(0,n.jsxs)(t.p,{children:[`Its colours are not the page's: the panel belongs to the sidebar, which is dark in both themes, so it reads
the `,(0,n.jsx)(t.code,{children:`--history-panel-*`}),` tokens declared in `,(0,n.jsx)(t.code,{children:`src/styles/tokens/app-defaults.css`}),` (the values of the design
prototype). Without them it would fall back on semantic tokens that invert in dark mode and put a light card
beside a dark sidebar. See `,(0,n.jsx)(t.a,{href:`/mint/reference/css-tokens`,children:`CSS token layers`}),`.`]}),`
`,(0,n.jsx)(t.h3,{id:`favorites`,children:`Favorites`}),`
`,(0,n.jsxs)(t.p,{children:[`A favorite is `,(0,n.jsx)(t.strong,{children:`not a third list`}),`. It is a mark on a recent search: the user settings hold a `,(0,n.jsx)(t.code,{children:`favoriteSearches`}),`
array of strings, each the label of a recent search, and the Favorites toggle simply filters the recent searches
on it.`]}),`
`,(0,n.jsxs)(t.p,{children:[`Two consequences follow from that. Searching the same text again keeps the mark, because the recent search is
moved and re-dated under the same label. And deleting a recent search `,(0,n.jsx)(t.strong,{children:`drops its favorite too`}),`: both the
single delete and the bulk update of the recent searches keep only the favorites that still match a recent
search. A favorite cannot outlive its row.`]}),`
`,(0,n.jsxs)(t.p,{children:[`The toggle is applied at once and `,(0,n.jsx)(t.strong,{children:`rolled back`}),` if the write fails, which is more than the other lists do —
see `,(0,n.jsx)(t.a,{href:`/mint/user-data/storage`,children:`Where user data lives`}),`.`]}),`
`,(0,n.jsx)(t.h2,{id:`the-search-field-suggestions-and-saved`,children:`The search field: Suggestions and Saved`}),`
`,(0,n.jsxs)(t.p,{children:[`Opening the search field (on the home page and on `,(0,n.jsx)(t.code,{children:`/search`}),`) shows a popup with two tabs.`]}),`
`,(0,n.jsxs)(t.ul,{children:[`
`,(0,n.jsxs)(t.li,{children:[(0,n.jsx)(t.strong,{children:`Suggestions`}),` mixes the server's suggestions with `,(0,n.jsx)(t.strong,{children:`recent searches, saved searches and bookmarks`}),`,
matched case-insensitively — on the display label for the searches, on the label for the bookmarks — under
one heading per category. With nothing typed it shows the user's own lists.`]}),`
`,(0,n.jsxs)(t.li,{children:[(0,n.jsx)(t.strong,{children:`Saved`}),` lists the saved searches. Choosing one runs it as it was saved: text, filters and tab.`]}),`
`]}),`
`,(0,n.jsxs)(t.p,{children:[`On the Suggestions tab a row has a star to save or unsave its text, and `,(0,n.jsx)(t.code,{children:`Ctrl+Enter`}),` does the same on the
highlighted row; what it did is announced to screen readers. The saved-search star next to the field, which
opens the naming dialog, is shown once there is text or a filter.`]}),`
`,(0,n.jsx)(t.p,{children:`The per-category count of the suggestions is administrable, and it is the one thing here that needs no rebuild:`}),`
`,(0,n.jsx)(n.Fragment,{children:(0,n.jsx)(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-light":`#24292e`,"--shiki-dark":`#e1e4e8`,"--shiki-light-bg":`#fff`,"--shiki-dark-bg":`#24292e`},tabIndex:`0`,title:`the application's own customisation JSON`,icon:`<svg viewBox="0 0 24 24"><path d="M 6,1 C 4.354992,1 3,2.354992 3,4 v 16 c 0,1.645008 1.354992,3 3,3 h 12 c 1.645008,0 3,-1.354992 3,-3 V 8 7 A 1.0001,1.0001 0 0 0 20.707031,6.2929687 l -5,-5 A 1.0001,1.0001 0 0 0 15,1 h -1 z m 0,2 h 7 v 3 c 0,1.645008 1.354992,3 3,3 h 3 v 11 c 0,0.564129 -0.435871,1 -1,1 H 6 C 5.4358712,21 5,20.564129 5,20 V 4 C 5,3.4358712 5.4358712,3 6,3 Z M 15,3.4140625 18.585937,7 H 16 C 15.435871,7 15,6.5641288 15,6 Z" fill="currentColor" /></svg>`,children:(0,n.jsxs)(t.code,{children:[(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`{`})}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#005CC5`,"--shiki-dark":`#79B8FF`},children:`  "autocomplete"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`: { `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#005CC5`,"--shiki-dark":`#79B8FF`},children:`"recentSearches"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`: `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#005CC5`,"--shiki-dark":`#79B8FF`},children:`5`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`, `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#005CC5`,"--shiki-dark":`#79B8FF`},children:`"savedSearches"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`: `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#005CC5`,"--shiki-dark":`#79B8FF`},children:`3`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`, `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#005CC5`,"--shiki-dark":`#79B8FF`},children:`"bookmarks"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`: `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#005CC5`,"--shiki-dark":`#79B8FF`},children:`2`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` }`})]}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`}`})})]})})}),`
`,(0,n.jsxs)(t.p,{children:[`The default is 3 each. Note this key lives in the `,(0,n.jsx)(t.strong,{children:`main`}),` customisation blob, not in a side file —
unlike `,(0,n.jsx)(t.code,{children:`filters`}),`. The order and the icons of the categories are two injection tokens of the library,
`,(0,n.jsx)(t.code,{children:`SEARCH_BOX_CATEGORIES_SORT`}),` and `,(0,n.jsx)(t.code,{children:`SEARCH_BOX_CATEGORY_ICONS`}),`, which Mint does not provide.`]}),`
`,(0,n.jsxs)(a,{type:`warn`,title:`Replaying a search loses parameters, and not the same ones`,children:[(0,n.jsxs)(t.p,{children:[`Both screens that replay a search drop the same set (the `,(0,n.jsx)(t.code,{children:`/widgets`}),` pages, which kept more, are gone):`]}),(0,n.jsxs)(t.table,{children:[(0,n.jsx)(t.thead,{children:(0,n.jsxs)(t.tr,{children:[(0,n.jsx)(t.th,{children:`Replayed from`}),(0,n.jsx)(t.th,{children:`Restores`}),(0,n.jsx)(t.th,{children:`Loses`})]})}),(0,n.jsx)(t.tbody,{children:(0,n.jsxs)(t.tr,{children:[(0,n.jsx)(t.td,{children:`the History panel, the Saved tab of the search field`}),(0,n.jsxs)(t.td,{children:[(0,n.jsx)(t.code,{children:`q`}),`, `,(0,n.jsx)(t.code,{children:`t`}),`, `,(0,n.jsx)(t.code,{children:`f`})]}),(0,n.jsxs)(t.td,{children:[`the page, the query name, `,(0,n.jsx)(t.strong,{children:`the basket`})]})]})})]}),(0,n.jsxs)(t.p,{children:[`The basket is lost on all of them, which matters because a basket is one of the things that makes a
text-less search legitimate. See `,(0,n.jsx)(t.a,{href:`/mint/search/query-and-results`,children:`Query and results`}),`.`]})]}),`
`,(0,n.jsx)(t.h2,{id:`quick-filters`,children:`Quick filters`}),`
`,(0,n.jsxs)(t.p,{children:[`A `,(0,n.jsx)(t.strong,{children:`quick filter`}),` is a named set of filters that one click applies again. It is not a search: it holds no
text, only filters, and it is stored in the user settings under `,(0,n.jsx)(t.code,{children:`quickFilters`}),` as a list of `,(0,n.jsx)(t.code,{children:`{ id, name, filters }`}),`.`]}),`
`,(0,n.jsxs)(t.p,{children:[`The `,(0,n.jsx)(t.strong,{children:`Quick Filters pill`}),` leads the filters bar, on the home page and on `,(0,n.jsx)(t.code,{children:`/search`}),`. It opens a popover with a
search field and the list; its height can be resized with the pointer or with the arrow keys. Hovering the
count of filters of a row shows what that quick filter holds.`]}),`
`,(0,n.jsxs)(t.p,{children:[`Choosing one `,(0,n.jsx)(t.strong,{children:`replaces`}),` the active filters by its own — it does not add to them — and closes the popover.
Applying is all the pill does.`]}),`
`,(0,n.jsx)(a,{type:`warn`,title:`Nothing creates a quick filter yet`,children:(0,n.jsxs)(t.p,{children:[`The store has `,(0,n.jsx)(t.code,{children:`addQuickFilter`}),`, `,(0,n.jsx)(t.code,{children:`updateQuickFilter`}),` and `,(0,n.jsx)(t.code,{children:`removeQuickFilter`}),`, and the empty state of the popover
says that quick filters are saved "from the filters of the results page". But in the library version Mint
builds against, no component calls those three methods, and Mint does not either: the pill only lists and
applies what is already in the user settings. Read from the compiled library, not exercised in a browser.`]})}),`
`,(0,n.jsx)(t.h2,{id:`pitfalls`,children:`Pitfalls`}),`
`,(0,n.jsxs)(i,{children:[(0,n.jsxs)(r,{title:`A search saved from the home page: fixed for new saves, not for old ones`,children:[(0,n.jsxs)(t.p,{children:[`Saving stores `,(0,n.jsx)(t.code,{children:`window.location.hash`}),` — which on the home page is `,(0,n.jsx)(t.code,{children:`/`}),` (it was `,(0,n.jsx)(t.code,{children:`/home`}),`), with no query string at all. That
used to break everything downstream: the lookup that decides whether the current search is already saved
needs a `,(0,n.jsx)(t.code,{children:`q=`}),` in the stored URL, so the star stayed hollow and the row replayed to the home page.`]}),(0,n.jsxs)(t.p,{children:[`The library version Mint now builds against rebuilds `,(0,n.jsx)(t.code,{children:`/search?q=<text>`}),` when it is given the text and the
current URL has no `,(0,n.jsx)(t.code,{children:`q=`}),`, and its lookup and the `,(0,n.jsx)(t.strong,{children:`Saved tab`}),` fall back on the display name and on
`,(0,n.jsx)(t.code,{children:`/search`}),` when the stored URL has no text. So a new save from the home page replays.`]}),(0,n.jsxs)(t.p,{children:[`One thing remains, by reading the code: an entry `,(0,n.jsx)(t.strong,{children:`already saved`}),` with `,(0,n.jsx)(t.code,{children:`/home`}),` or `,(0,n.jsx)(t.code,{children:`/`}),` as its URL is still
stored that way, and only the Saved tab's fallback makes it replay.`]})]}),(0,n.jsx)(r,{title:`Renaming a saved search does not change whether the star is filled`,children:(0,n.jsxs)(t.p,{children:[`The lookup compares the `,(0,n.jsx)(t.code,{children:`q=`}),` of the stored URL with the text in the field, and the display name only when the
stored URL has none. So two searches with the same text and different names are indistinguishable, and renaming
has no effect on the star.`]})}),(0,n.jsx)(r,{title:`Deleting a recent search finds its row by reference identity`,children:(0,n.jsxs)(t.p,{children:[`The History panel looks the row up with `,(0,n.jsx)(t.code,{children:`indexOf`}),` on the state array. That holds because the day grouping does
not copy the objects, and a `,(0,n.jsx)(t.code,{children:`-1`}),` — the state was replaced in between — is `,(0,n.jsx)(t.strong,{children:`guarded`}),`: it deletes nothing.
The store's own `,(0,n.jsx)(t.code,{children:`deleteRecentSearch(index)`}),` is not: given `,(0,n.jsx)(t.code,{children:`-1`}),` it would splice out `,(0,n.jsx)(t.strong,{children:`the last`}),` entry, which
is what the deleted `,(0,n.jsx)(t.code,{children:`/widgets/recent-searches`}),` page could do. Mind it if a screen calls it again.`]})}),(0,n.jsx)(r,{title:`A favorite disappears with nobody having removed it`,children:(0,n.jsx)(t.p,{children:`It follows its recent search. Delete the row from the panel, or reset the
settings, and the favorite goes with it. There is no list of favorites that exists apart from the recent
searches.`})})]}),`
`,(0,n.jsx)(t.h2,{id:`whats-next`,children:`What's next`}),`
`,(0,n.jsxs)(s,{children:[(0,n.jsx)(o,{title:`The URL as state`,href:`/mint/search/url-state`,children:(0,n.jsx)(t.p,{children:`The eight parameters a replayed search is rebuilt from.`})}),(0,n.jsx)(o,{title:`Where user data lives`,href:`/mint/user-data/storage`,children:(0,n.jsx)(t.p,{children:`The endpoint and the write path every list shares.`})}),(0,n.jsx)(o,{title:`Bookmarks and collections`,href:`/mint/user-data/bookmarks-and-collections`,children:(0,n.jsx)(t.p,{children:`The third list the search field draws on.`})})]})]})}function c(e={}){let{wrapper:t}=e.components||{};return t?(0,n.jsx)(t,{...e,children:(0,n.jsx)(s,{...e})}):s(e)}function l(e,t){throw Error(`Expected `+(t?`component`:`object`)+" `"+e+"` to be defined: you likely forgot to import, pass, or provide it.")}export{i as _markdown,c as default,r as frontmatter,a as structuredData,o as toc};