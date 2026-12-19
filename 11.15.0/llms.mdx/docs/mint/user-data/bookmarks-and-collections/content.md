# Bookmarks and collections (/mint/user-data/bookmarks-and-collections)



Two features, one gesture: putting a document aside from a result card. A bookmark is one document; a
collection is a named set.

<Callout type="warn" title="Two words for one thing">
  The code says **basket** everywhere — the state, the type, the store feature, the `?b=` query parameter.
  The interface says **collection** — the translations, the configuration token. The user-settings key is `baskets` too.

  They are the same thing. This page says *collection* for the feature and *basket* when naming the code,
  because no reader can connect the two otherwise.
</Callout>

## Bookmarks [#bookmarks]

A bookmark is a **flat object, not a document reference**: an id, and copies of the label, source and
author. Plus the query name it was bookmarked from.

That last field is what reopens it: choosing a bookmark in the suggestions searches with it.

Setting one is the star button on a result card, in the card list, the slide card and the preview
navbar. **There is no limit** on how many.

Bookmarks also surface in the search field, as the **Bookmarks** category of its Suggestions tab, matched on
their label — see [Saved and recent searches](/mint/user-data/saved-and-recent-searches#the-search-field-suggestions-and-saved).

## Where to find them [#where-to-find-them]

Nothing lists bookmarks or collections any more: the sidebar's widgets group, the home page tabs and the
`/widgets/*` pages that did are gone (see [The home page](/mint/user-data/home-and-widgets)). What remains:

* the star and the "add to collection" entry of the card menu, which still create the data;
* the **Bookmarks** category of the search field's suggestions, which opens a bookmark's search;
* `?b=<name>`, which opens a collection as a search, from any link.

So a user can no longer rename, reorder or delete a collection, nor remove a bookmark. This is temporary: bookmarks and
collections are to be reworked as part of **Workspaces**, whose sidebar entry is disabled for now. (Favourites are a different
thing: they are managed in the History panel.)

## Collections [#collections]

A collection is a `name`, an optional description, and a list of document ids. **The name is the
identity** — there is no id.

Opening one is a search: `?b=<name>`. That parameter becomes the query's basket and is sent to the
server as-is, and **the server** restricts the results. So the stored ids are never filtered by the
client — they work because the server reads the same user settings.

<TypeTable
  type="{
  &#x22;Add a document&#x22;: {
    type: &#x22;the card menu&#x22;,
    description:
      &#x22;A dialog with a checkbox per collection. The checkbox is a TOGGLE — ticking it on a document already in the collection removes it. It can also create one.&#x22;
  },
  &#x22;Rename, reorder, delete&#x22;: {
    type: &#x22;nowhere&#x22;,
    description: &#x22;The /widgets/collections page that did it (blur handler, drag-and-drop) has been deleted.&#x22;
  }
}"
/>

## Pitfalls [#pitfalls]

<Accordions>
  <Accordion title="Two collections can end up with the same name">
    Creating one refuses a duplicate name, and so does updating a single one. But the bulk update — which the
    rename of the deleted `/widgets/collections` page used — performs **no uniqueness check at all**. Nothing in
    Mint calls it now; it is a trap for the next screen that does.

    Observable: two rows with the same name, and `?b=<name>` resolving to only one of them.
  </Accordion>

  <Accordion title="A bookmark's parent-folder label never appears">
    Nothing ever writes it, and no screen renders it any more.
    Two neighbouring icon fields are neither written nor read, and `source` is written and never read.
  </Accordion>

  <Accordion title="`removeFromBasket()` adds instead of removing">
    A real defect in the library: the body is a copy of the add method — same loop, same push, same
    `Basket_AddDoc` audit event.

    **No symptom today**, because nothing calls it: the add-to-collection dialog goes through the update
    method instead. It is a trap waiting for a caller, not an active bug. Worth knowing before wiring it up.
  </Accordion>

  <Accordion title="Attaching, deleting or renaming (should a screen offer it again) reports success and does not persist">
    All three variants of the storage pitfalls — the optimistic toast, the pre-await splice, and the silent
    no-op before the first load. See [Where user data lives](/mint/user-data/storage); they apply to both features here
    and they are the most common failure in this area.
  </Accordion>

  <Accordion title="The checkbox position is not the store index">
    The add-to-collection dialog resolves the collection **by name** before writing, rather than by its
    position in the rendered list. That is correct, and worth knowing if you extend the dialog: the index in
    a virtualised list is not the index in the store.
  </Accordion>
</Accordions>

## What's next [#whats-next]

<Cards>
  <Card title="Saved and recent searches" href="/mint/user-data/saved-and-recent-searches">
    The other two kinds of user data, the History panel, and what a replayed search loses.
  </Card>

  <Card title="Where user data lives" href="/mint/user-data/storage">
    The endpoint, and the three ways a write silently fails.
  </Card>

  <Card title="Tabs and sorting" href="/mint/search/tabs-and-sorting">
    Why switching tabs can drop the basket and empty the page.
  </Card>
</Cards>
