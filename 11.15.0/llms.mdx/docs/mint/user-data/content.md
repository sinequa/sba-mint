# User data (/mint/user-data)



Four kinds of user data, all stored the same way, all shown in **more than one place** — a panel, the
search field, a full page. Both of those facts cause more confusion than the features themselves, so they
come first.

<Callout title="Everything is server-side">
  Nothing is in `localStorage`. All four kinds live in the Sinequa **user settings**, behind a single
  endpoint, scoped to one user **and one application**. So two SBAs on the same server have separate
  bookmarks — and a shared link never carries them.

  The consequences, including the three ways a write silently does nothing, are on
  [Where user data lives](/mint/user-data/storage). Read it before the others; they refer to it rather than
  repeating it.
</Callout>

<Callout type="warn" title="Only two of the four have a list, and bookmarks and collections have none">
  * **Recent searches** are listed by the library's History panel, opened from the sidebar.
  * **Saved searches** are listed by the Saved tab of the library's search field.
  * **Bookmarks** appear as a category of that field's suggestions; **collections** only as a card-menu dialog and
    a `?b=<name>` link.

  The pages that managed them (`/widgets/*`), the home tabs and the sidebar popovers have all been removed. A
  statement about "the bookmarks widget" describes code that no longer exists.
</Callout>

<Cards>
  <Card title="Where user data lives" href="/mint/user-data/storage">
    One endpoint, one write path, and the three cases where a success message is a lie.
  </Card>

  <Card title="The home page" href="/mint/user-data/home-and-widgets">
    What the home page actually contains, where its widget tabs went, and what an integrator can
    change.
  </Card>

  <Card title="Bookmarks and collections" href="/mint/user-data/bookmarks-and-collections">
    Setting a document aside — one at a time, or in a named set the server resolves.
  </Card>

  <Card title="Saved and recent searches" href="/mint/user-data/saved-and-recent-searches">
    Automatic versus deliberate, the History panel, favorites, quick filters, and how much of a search
    survives being replayed.
  </Card>
</Cards>
