# Recent searches (/atomic-angular/bookmarks-and-searches/recent-searches)



`<recent-searches>` lists the searches a user has actually run, most recent first — populated automatically by
`UserSettingsStore` as the user searches, with no explicit "save" step. It shares its row shape (filter-count
badge, relative date) and its reopen mechanism with [saved searches](/atomic-angular/bookmarks-and-searches/saved-searches).

## Minimal example [#minimal-example]

<CodeSample id="recent-searches-basic" title="The recent-searches list">
  <Lang value="angular">
    ```ts title="sample.component.ts"
    import { Component } from "@angular/core";
    import { RecentSearchesComponent } from "@sinequa/atomic-angular";

    @Component({
      selector: "sample-component",
      imports: [RecentSearchesComponent],
      template: `<recent-searches />`,
    })
    export class SampleComponent {}
    ```
  </Lang>
</CodeSample>

## How it works [#how-it-works]

```mermaid
flowchart TD
    Store["UserSettingsStore"] -- "records each run search" --> History["recentSearches()"]
    List["RecentSearchesComponent"] -- "reads recentSearches()" --> History
    List -- "itemClick(search)" --> Navigate["navigateToSearch() — parses the stored URL"]
    List -- "delete({item, index})" --> Store
```

Reopening a recent search and deleting one both work exactly like their [saved
searches](/atomic-angular/bookmarks-and-searches/saved-searches#how-it-works) counterparts — the two components are effectively the same list
shape over two different backing arrays.

## Keyboard [#keyboard]

The list is a **single tab stop**: `Tab` enters it, and the keys below do the rest. Saved searches, bookmarks and
[collections](/atomic-angular/collections-and-labels/collections) share this behaviour — they are the same list.

* `↑` / `↓` move from one row to the next.
* `Enter` (or `Space`) opens the row, as a click does.
* `Delete` removes it, as the cross does — and `Backspace` too on a Mac, whose keyboard has no dedicated
  `Delete` key.

Nothing in a bare list says so, which is why the interface does, **only while the keyboard focus is in the list**
(a mouse click on a row never shows it):

* the row grows by one line that reads "Press `Del` to delete", the key drawn as a keycap, while its tag and
  cross stay centred on the whole row;
* the footer, to the left of "See all", reads "↑ ↓ to navigate" and "Enter to open", the keys drawn as keycaps.

A screen reader is told differently, so that nothing is announced twice: the row carries the delete sentence as
its description (read when the row takes focus), and the footer hint is hidden from assistive technology since the
listbox already announces its own navigation. All of it is translated (`en`, `fr`, `de`).

## Options [#options]

<TypeTable
  type="{
  options: {
    type: &#x22;SearchesConfig&#x22;,
    description: &#x22;{ itemsPerPage?, showLoadMore?, routerLink? }, merged over RECENT_SEARCHES_CONFIG's default (10 items, load-more shown, /recent-searches).&#x22;,
  },
}"
/>

## What's next [#whats-next]

<Cards>
  <Card title="Saved searches" href="/atomic-angular/bookmarks-and-searches/saved-searches">
    The explicitly-named counterpart — a starred toggle and a save dialog.
  </Card>
</Cards>
