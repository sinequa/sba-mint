import{r as e}from"./rolldown-runtime-XKyaHtl9.js";import{t}from"./jsx-runtime-LKYXHABd.js";var n=e(t()),r={title:`Bookmarks and collections`,description:`Setting a document aside — one at a time as a bookmark, or in a named set the server resolves — and the vocabulary mismatch between the code and the interface.`,icon:`Bookmark`},i=`

Two features, one gesture: putting a document aside from a result card. A bookmark is one document; a
collection is a named set.

<Callout type="warn" title="Two words for one thing">
  The code says **basket** everywhere — the state, the type, the store feature, the \`?b=\` query parameter.
  The interface says **collection** — the translations, the configuration token. The user-settings key is \`baskets\` too.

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
\`/widgets/*\` pages that did are gone (see [The home page](/mint/user-data/home-and-widgets)). What remains:

* the star and the "add to collection" entry of the card menu, which still create the data;
* the **Bookmarks** category of the search field's suggestions, which opens a bookmark's search;
* \`?b=<name>\`, which opens a collection as a search, from any link.

So a user can no longer rename, reorder or delete a collection, nor remove a bookmark. This is temporary: bookmarks and
collections are to be reworked as part of **Workspaces**, whose sidebar entry is disabled for now. (Favourites are a different
thing: they are managed in the History panel.)

## Collections [#collections]

A collection is a \`name\`, an optional description, and a list of document ids. **The name is the
identity** — there is no id.

Opening one is a search: \`?b=<name>\`. That parameter becomes the query's basket and is sent to the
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
    rename of the deleted \`/widgets/collections\` page used — performs **no uniqueness check at all**. Nothing in
    Mint calls it now; it is a trap for the next screen that does.

    Observable: two rows with the same name, and \`?b=<name>\` resolving to only one of them.
  </Accordion>

  <Accordion title="A bookmark's parent-folder label never appears">
    Nothing ever writes it, and no screen renders it any more.
    Two neighbouring icon fields are neither written nor read, and \`source\` is written and never read.
  </Accordion>

  <Accordion title="\`removeFromBasket()\` adds instead of removing">
    A real defect in the library: the body is a copy of the add method — same loop, same push, same
    \`Basket_AddDoc\` audit event.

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
`,a={contents:[{heading:void 0,content:`Two features, one gesture: putting a document aside from a result card. A bookmark is one document; a
collection is a named set.`},{heading:void 0,content:"The code says **basket** everywhere — the state, the type, the store feature, the `?b=` query parameter.\nThe interface says **collection** — the translations, the configuration token. The user-settings key is `baskets` too."},{heading:void 0,content:`They are the same thing. This page says *collection* for the feature and *basket* when naming the code,
because no reader can connect the two otherwise.`},{heading:`bookmarks`,content:`A bookmark is a **flat object, not a document reference**: an id, and copies of the label, source and
author. Plus the query name it was bookmarked from.`},{heading:`bookmarks`,content:`That last field is what reopens it: choosing a bookmark in the suggestions searches with it.`},{heading:`bookmarks`,content:`Setting one is the star button on a result card, in the card list, the slide card and the preview
navbar. **There is no limit** on how many.`},{heading:`bookmarks`,content:`Bookmarks also surface in the search field, as the **Bookmarks** category of its Suggestions tab, matched on
their label — see Saved and recent searches.`},{heading:`where-to-find-them`,content:"Nothing lists bookmarks or collections any more: the sidebar's widgets group, the home page tabs and the\n`/widgets/*` pages that did are gone (see The home page). What remains:"},{heading:`where-to-find-them`,content:`the star and the "add to collection" entry of the card menu, which still create the data;`},{heading:`where-to-find-them`,content:`the **Bookmarks** category of the search field's suggestions, which opens a bookmark's search;`},{heading:`where-to-find-them`,content:"`?b=<name>`, which opens a collection as a search, from any link."},{heading:`where-to-find-them`,content:`So a user can no longer rename, reorder or delete a collection, nor remove a bookmark. This is temporary: bookmarks and
collections are to be reworked as part of **Workspaces**, whose sidebar entry is disabled for now. (Favourites are a different
thing: they are managed in the History panel.)`},{heading:`collections`,content:"A collection is a `name`, an optional description, and a list of document ids. **The name is the\nidentity** — there is no id."},{heading:`collections`,content:`Opening one is a search: \`?b=<name>\`. That parameter becomes the query's basket and is sent to the
server as-is, and **the server** restricts the results. So the stored ids are never filtered by the
client — they work because the server reads the same user settings.`},{heading:`collections`,content:`<TypeTable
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
/>`},{heading:`pitfalls`,content:`Creating one refuses a duplicate name, and so does updating a single one. But the bulk update — which the
rename of the deleted \`/widgets/collections\` page used — performs **no uniqueness check at all**. Nothing in
Mint calls it now; it is a trap for the next screen that does.`},{heading:`pitfalls`,content:"Observable: two rows with the same name, and `?b=<name>` resolving to only one of them."},{heading:`pitfalls`,content:"Nothing ever writes it, and no screen renders it any more.\nTwo neighbouring icon fields are neither written nor read, and `source` is written and never read."},{heading:`pitfalls`,content:"A real defect in the library: the body is a copy of the add method — same loop, same push, same\n`Basket_AddDoc` audit event."},{heading:`pitfalls`,content:`**No symptom today**, because nothing calls it: the add-to-collection dialog goes through the update
method instead. It is a trap waiting for a caller, not an active bug. Worth knowing before wiring it up.`},{heading:`pitfalls`,content:`All three variants of the storage pitfalls — the optimistic toast, the pre-await splice, and the silent
no-op before the first load. See Where user data lives; they apply to both features here
and they are the most common failure in this area.`},{heading:`pitfalls`,content:`The add-to-collection dialog resolves the collection **by name** before writing, rather than by its
position in the rendered list. That is correct, and worth knowing if you extend the dialog: the index in
a virtualised list is not the index in the store.`},{heading:`whats-next`,content:`The other two kinds of user data, the History panel, and what a replayed search loses.`},{heading:`whats-next`,content:`The endpoint, and the three ways a write silently fails.`},{heading:`whats-next`,content:`Why switching tabs can drop the basket and empty the page.`}],headings:[{id:`bookmarks`,content:`Bookmarks`},{id:`where-to-find-them`,content:`Where to find them`},{id:`collections`,content:`Collections`},{id:`pitfalls`,content:`Pitfalls`},{id:`whats-next`,content:`What's next`}]},o=[{depth:2,url:`#bookmarks`,title:(0,n.jsx)(n.Fragment,{children:`Bookmarks`})},{depth:2,url:`#where-to-find-them`,title:(0,n.jsx)(n.Fragment,{children:`Where to find them`})},{depth:2,url:`#collections`,title:(0,n.jsx)(n.Fragment,{children:`Collections`})},{depth:2,url:`#pitfalls`,title:(0,n.jsx)(n.Fragment,{children:`Pitfalls`})},{depth:2,url:`#whats-next`,title:(0,n.jsx)(n.Fragment,{children:`What's next`})}];function s(e){let t={a:`a`,code:`code`,em:`em`,h2:`h2`,li:`li`,p:`p`,strong:`strong`,ul:`ul`,...e.components},{Accordion:r,Accordions:i,Callout:a,Card:o,Cards:s,TypeTable:c}=t;return r||l(`Accordion`,!0),i||l(`Accordions`,!0),a||l(`Callout`,!0),o||l(`Card`,!0),s||l(`Cards`,!0),c||l(`TypeTable`,!0),(0,n.jsxs)(n.Fragment,{children:[(0,n.jsx)(t.p,{children:`Two features, one gesture: putting a document aside from a result card. A bookmark is one document; a
collection is a named set.`}),`
`,(0,n.jsxs)(a,{type:`warn`,title:`Two words for one thing`,children:[(0,n.jsxs)(t.p,{children:[`The code says `,(0,n.jsx)(t.strong,{children:`basket`}),` everywhere — the state, the type, the store feature, the `,(0,n.jsx)(t.code,{children:`?b=`}),` query parameter.
The interface says `,(0,n.jsx)(t.strong,{children:`collection`}),` — the translations, the configuration token. The user-settings key is `,(0,n.jsx)(t.code,{children:`baskets`}),` too.`]}),(0,n.jsxs)(t.p,{children:[`They are the same thing. This page says `,(0,n.jsx)(t.em,{children:`collection`}),` for the feature and `,(0,n.jsx)(t.em,{children:`basket`}),` when naming the code,
because no reader can connect the two otherwise.`]})]}),`
`,(0,n.jsx)(t.h2,{id:`bookmarks`,children:`Bookmarks`}),`
`,(0,n.jsxs)(t.p,{children:[`A bookmark is a `,(0,n.jsx)(t.strong,{children:`flat object, not a document reference`}),`: an id, and copies of the label, source and
author. Plus the query name it was bookmarked from.`]}),`
`,(0,n.jsx)(t.p,{children:`That last field is what reopens it: choosing a bookmark in the suggestions searches with it.`}),`
`,(0,n.jsxs)(t.p,{children:[`Setting one is the star button on a result card, in the card list, the slide card and the preview
navbar. `,(0,n.jsx)(t.strong,{children:`There is no limit`}),` on how many.`]}),`
`,(0,n.jsxs)(t.p,{children:[`Bookmarks also surface in the search field, as the `,(0,n.jsx)(t.strong,{children:`Bookmarks`}),` category of its Suggestions tab, matched on
their label — see `,(0,n.jsx)(t.a,{href:`/mint/user-data/saved-and-recent-searches#the-search-field-suggestions-and-saved`,children:`Saved and recent searches`}),`.`]}),`
`,(0,n.jsx)(t.h2,{id:`where-to-find-them`,children:`Where to find them`}),`
`,(0,n.jsxs)(t.p,{children:[`Nothing lists bookmarks or collections any more: the sidebar's widgets group, the home page tabs and the
`,(0,n.jsx)(t.code,{children:`/widgets/*`}),` pages that did are gone (see `,(0,n.jsx)(t.a,{href:`/mint/user-data/home-and-widgets`,children:`The home page`}),`). What remains:`]}),`
`,(0,n.jsxs)(t.ul,{children:[`
`,(0,n.jsx)(t.li,{children:`the star and the "add to collection" entry of the card menu, which still create the data;`}),`
`,(0,n.jsxs)(t.li,{children:[`the `,(0,n.jsx)(t.strong,{children:`Bookmarks`}),` category of the search field's suggestions, which opens a bookmark's search;`]}),`
`,(0,n.jsxs)(t.li,{children:[(0,n.jsx)(t.code,{children:`?b=<name>`}),`, which opens a collection as a search, from any link.`]}),`
`]}),`
`,(0,n.jsxs)(t.p,{children:[`So a user can no longer rename, reorder or delete a collection, nor remove a bookmark. This is temporary: bookmarks and
collections are to be reworked as part of `,(0,n.jsx)(t.strong,{children:`Workspaces`}),`, whose sidebar entry is disabled for now. (Favourites are a different
thing: they are managed in the History panel.)`]}),`
`,(0,n.jsx)(t.h2,{id:`collections`,children:`Collections`}),`
`,(0,n.jsxs)(t.p,{children:[`A collection is a `,(0,n.jsx)(t.code,{children:`name`}),`, an optional description, and a list of document ids. `,(0,n.jsx)(t.strong,{children:`The name is the
identity`}),` — there is no id.`]}),`
`,(0,n.jsxs)(t.p,{children:[`Opening one is a search: `,(0,n.jsx)(t.code,{children:`?b=<name>`}),`. That parameter becomes the query's basket and is sent to the
server as-is, and `,(0,n.jsx)(t.strong,{children:`the server`}),` restricts the results. So the stored ids are never filtered by the
client — they work because the server reads the same user settings.`]}),`
`,(0,n.jsx)(c,{type:{"Add a document":{type:`the card menu`,description:`A dialog with a checkbox per collection. The checkbox is a TOGGLE — ticking it on a document already in the collection removes it. It can also create one.`},"Rename, reorder, delete":{type:`nowhere`,description:`The /widgets/collections page that did it (blur handler, drag-and-drop) has been deleted.`}}}),`
`,(0,n.jsx)(t.h2,{id:`pitfalls`,children:`Pitfalls`}),`
`,(0,n.jsxs)(i,{children:[(0,n.jsxs)(r,{title:`Two collections can end up with the same name`,children:[(0,n.jsxs)(t.p,{children:[`Creating one refuses a duplicate name, and so does updating a single one. But the bulk update — which the
rename of the deleted `,(0,n.jsx)(t.code,{children:`/widgets/collections`}),` page used — performs `,(0,n.jsx)(t.strong,{children:`no uniqueness check at all`}),`. Nothing in
Mint calls it now; it is a trap for the next screen that does.`]}),(0,n.jsxs)(t.p,{children:[`Observable: two rows with the same name, and `,(0,n.jsx)(t.code,{children:`?b=<name>`}),` resolving to only one of them.`]})]}),(0,n.jsx)(r,{title:`A bookmark's parent-folder label never appears`,children:(0,n.jsxs)(t.p,{children:[`Nothing ever writes it, and no screen renders it any more.
Two neighbouring icon fields are neither written nor read, and `,(0,n.jsx)(t.code,{children:`source`}),` is written and never read.`]})}),(0,n.jsxs)(r,{title:"`removeFromBasket()` adds instead of removing",children:[(0,n.jsxs)(t.p,{children:[`A real defect in the library: the body is a copy of the add method — same loop, same push, same
`,(0,n.jsx)(t.code,{children:`Basket_AddDoc`}),` audit event.`]}),(0,n.jsxs)(t.p,{children:[(0,n.jsx)(t.strong,{children:`No symptom today`}),`, because nothing calls it: the add-to-collection dialog goes through the update
method instead. It is a trap waiting for a caller, not an active bug. Worth knowing before wiring it up.`]})]}),(0,n.jsx)(r,{title:`Attaching, deleting or renaming (should a screen offer it again) reports success and does not persist`,children:(0,n.jsxs)(t.p,{children:[`All three variants of the storage pitfalls — the optimistic toast, the pre-await splice, and the silent
no-op before the first load. See `,(0,n.jsx)(t.a,{href:`/mint/user-data/storage`,children:`Where user data lives`}),`; they apply to both features here
and they are the most common failure in this area.`]})}),(0,n.jsx)(r,{title:`The checkbox position is not the store index`,children:(0,n.jsxs)(t.p,{children:[`The add-to-collection dialog resolves the collection `,(0,n.jsx)(t.strong,{children:`by name`}),` before writing, rather than by its
position in the rendered list. That is correct, and worth knowing if you extend the dialog: the index in
a virtualised list is not the index in the store.`]})})]}),`
`,(0,n.jsx)(t.h2,{id:`whats-next`,children:`What's next`}),`
`,(0,n.jsxs)(s,{children:[(0,n.jsx)(o,{title:`Saved and recent searches`,href:`/mint/user-data/saved-and-recent-searches`,children:(0,n.jsx)(t.p,{children:`The other two kinds of user data, the History panel, and what a replayed search loses.`})}),(0,n.jsx)(o,{title:`Where user data lives`,href:`/mint/user-data/storage`,children:(0,n.jsx)(t.p,{children:`The endpoint, and the three ways a write silently fails.`})}),(0,n.jsx)(o,{title:`Tabs and sorting`,href:`/mint/search/tabs-and-sorting`,children:(0,n.jsx)(t.p,{children:`Why switching tabs can drop the basket and empty the page.`})})]})]})}function c(e={}){let{wrapper:t}=e.components||{};return t?(0,n.jsx)(t,{...e,children:(0,n.jsx)(s,{...e})}):s(e)}function l(e,t){throw Error(`Expected `+(t?`component`:`object`)+" `"+e+"` to be defined: you likely forgot to import, pass, or provide it.")}export{i as _markdown,c as default,r as frontmatter,a as structuredData,o as toc};