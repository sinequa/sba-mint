# Saved and recent searches (/mint/user-data/saved-and-recent-searches)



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

The **History** entry of the sidebar (`Alt+S`) opens a panel beside it. It is the library's
`<history-panel>`, mounted in `app.html` between the sidebar and the page, and its open state lives in
`HistoryPanelService` (`src/app/shell/history-panel/`) because what opens it — the sidebar entry — is another
component of another file.

* **On a desktop viewport** it is a flex child that grows from nothing, so it **pushes the page aside**
  rather than covering it, and it stays open when a search is picked. Closed, it is `inert` and hidden from
  assistive technology. `Escape` and its close button close it.
* **On mobile** it is a sheet sliding in from the left, and it closes once a search is picked, so that the
  results are in view.
* It lists the **recent searches only**, not the saved ones, grouped under *Today*, *Yesterday* and then one
  heading per month, most recent first. A title that does not fit scrolls while its row is hovered or
  focused, and a tooltip gives it whole.
* Clicking a row re-runs the search. Two buttons appear on a row when it is hovered or focused: remove, and
  a star that marks it as a favorite. A row that is already a favorite keeps its star visible.
* Two toggles, **All** and **Favorites**, choose what it lists.

Its colours are not the page's: the panel belongs to the sidebar, which is dark in both themes, so it reads
the `--history-panel-*` tokens declared in `src/styles/tokens/app-defaults.css` (the values of the design
prototype). Without them it would fall back on semantic tokens that invert in dark mode and put a light card
beside a dark sidebar. See [CSS token layers](/mint/reference/css-tokens).

### Favorites [#favorites]

A favorite is **not a third list**. It is a mark on a recent search: the user settings hold a `favoriteSearches`
array of strings, each the label of a recent search, and the Favorites toggle simply filters the recent searches
on it.

Two consequences follow from that. Searching the same text again keeps the mark, because the recent search is
moved and re-dated under the same label. And deleting a recent search **drops its favorite too**: both the
single delete and the bulk update of the recent searches keep only the favorites that still match a recent
search. A favorite cannot outlive its row.

The toggle is applied at once and **rolled back** if the write fails, which is more than the other lists do —
see [Where user data lives](/mint/user-data/storage).

## The search field: Suggestions and Saved [#the-search-field-suggestions-and-saved]

Opening the search field (on the home page and on `/search`) shows a popup with two tabs.

* **Suggestions** mixes the server's suggestions with **recent searches, saved searches and bookmarks**,
  matched case-insensitively — on the display label for the searches, on the label for the bookmarks — under
  one heading per category. With nothing typed it shows the user's own lists.
* **Saved** lists the saved searches. Choosing one runs it as it was saved: text, filters and tab.

On the Suggestions tab a row has a star to save or unsave its text, and `Ctrl+Enter` does the same on the
highlighted row; what it did is announced to screen readers. The saved-search star next to the field, which
opens the naming dialog, is shown once there is text or a filter.

The per-category count of the suggestions is administrable, and it is the one thing here that needs no rebuild:

```json title="the application's own customisation JSON"
{
  "autocomplete": { "recentSearches": 5, "savedSearches": 3, "bookmarks": 2 }
}
```

The default is 3 each. Note this key lives in the **main** customisation blob, not in a side file —
unlike `filters`. The order and the icons of the categories are two injection tokens of the library,
`SEARCH_BOX_CATEGORIES_SORT` and `SEARCH_BOX_CATEGORY_ICONS`, which Mint does not provide.

<Callout type="warn" title="Replaying a search loses parameters, and not the same ones">
  Both screens that replay a search drop the same set (the `/widgets` pages, which kept more, are gone):

  | Replayed from                                        | Restores      | Loses                                    |
  | ---------------------------------------------------- | ------------- | ---------------------------------------- |
  | the History panel, the Saved tab of the search field | `q`, `t`, `f` | the page, the query name, **the basket** |

  The basket is lost on all of them, which matters because a basket is one of the things that makes a
  text-less search legitimate. See [Query and results](/mint/search/query-and-results).
</Callout>

## Quick filters [#quick-filters]

A **quick filter** is a named set of filters that one click applies again. It is not a search: it holds no
text, only filters, and it is stored in the user settings under `quickFilters` as a list of `{ id, name, filters }`.

The **Quick Filters pill** leads the filters bar, on the home page and on `/search`. It opens a popover with a
search field and the list; its height can be resized with the pointer or with the arrow keys. Hovering the
count of filters of a row shows what that quick filter holds.

Choosing one **replaces** the active filters by its own — it does not add to them — and closes the popover.
Applying is all the pill does.

<Callout type="warn" title="Nothing creates a quick filter yet">
  The store has `addQuickFilter`, `updateQuickFilter` and `removeQuickFilter`, and the empty state of the popover
  says that quick filters are saved "from the filters of the results page". But in the library version Mint
  builds against, no component calls those three methods, and Mint does not either: the pill only lists and
  applies what is already in the user settings. Read from the compiled library, not exercised in a browser.
</Callout>

## Pitfalls [#pitfalls]

<Accordions>
  <Accordion title="A search saved from the home page: fixed for new saves, not for old ones">
    Saving stores `window.location.hash` — which on the home page is `/` (it was `/home`), with no query string at all. That
    used to break everything downstream: the lookup that decides whether the current search is already saved
    needs a `q=` in the stored URL, so the star stayed hollow and the row replayed to the home page.

    The library version Mint now builds against rebuilds `/search?q=<text>` when it is given the text and the
    current URL has no `q=`, and its lookup and the **Saved tab** fall back on the display name and on
    `/search` when the stored URL has no text. So a new save from the home page replays.

    One thing remains, by reading the code: an entry **already saved** with `/home` or `/` as its URL is still
    stored that way, and only the Saved tab's fallback makes it replay.
  </Accordion>

  <Accordion title="Renaming a saved search does not change whether the star is filled">
    The lookup compares the `q=` of the stored URL with the text in the field, and the display name only when the
    stored URL has none. So two searches with the same text and different names are indistinguishable, and renaming
    has no effect on the star.
  </Accordion>

  <Accordion title="Deleting a recent search finds its row by reference identity">
    The History panel looks the row up with `indexOf` on the state array. That holds because the day grouping does
    not copy the objects, and a `-1` — the state was replaced in between — is **guarded**: it deletes nothing.
    The store's own `deleteRecentSearch(index)` is not: given `-1` it would splice out **the last** entry, which
    is what the deleted `/widgets/recent-searches` page could do. Mind it if a screen calls it again.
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
