import{r as e}from"./rolldown-runtime-XKyaHtl9.js";import{t}from"./jsx-runtime-LKYXHABd.js";var n=e(t()),r={title:`The home page`,description:`What the home page (the root route) actually contains, where the four personal lists went when its widget tabs disappeared, the one flag that puts a facet there, and what an integrator can change without rebuilding.`,icon:`House`},i=`

The home page is the root route of the application (\`#/\`; the former \`#/home\` falls back on it). It is short, and knowing exactly what is on it saves looking for things that are not.

## What is actually on it [#what-is-actually-on-it]

In DOM order: a screen-reader-only heading; the greeting; a search landmark holding the
search field; a **filters section**, which always exists; and the preview sheet.

That is all. There is no carousel, no "recent documents" and **no widget tabs**: the four lists the page
used to show are gone from it (see [Where the four lists went](#where-the-four-lists-went)).

The page is a grid of three rows: the search field is the middle one, so it sits at the very middle of the page, the
greeting is at the bottom of the row above it and the filters hang from the top of the row under it. The field stays put
when its popup opens (the filters become invisible and the popup takes their place), whatever the height of the window;
a window too short for all three scrolls.

## New search [#new-search]

The "New search" entry of the sidebar (Alt+N) starts over: it goes to the home page and empties the search text, the
filters and the page, tab and sort that went with them. It does so once the home page is shown, so that the results page does
not send an empty query while it is still on screen. Already on the home page, it empties the filters that were picked
from the pills.

<TypeTable
  type="{
  &#x22;The greeting&#x22;: {
    type: &#x22;<welcome-message>&#x22;,
    description:
      &#x22;The library's greeting, \\&#x22;Hi, <name>.\\&#x22;, where the name is the full name of the user profile, then of the principal, then the user id without its domain prefix. The name is painted with a gradient that slides while the page is open (not under reduced motion, and a plain colour in forced-colors mode). It rises into place from below the search field when the page opens (not under reduced motion). Nothing is shown until the name is known, and a user with no name at all reads \\&#x22;Welcome.\\&#x22;.&#x22;
  },
  &#x22;The search field&#x22;: {
    type: &#x22;<search-box size=\\&#x22;hero\\&#x22; popup=\\&#x22;inline\\&#x22;>&#x22;,
    description:
      &#x22;The library's search box. Its popup is flat, under the field, with two tabs: Suggestions and Saved. The company logo is no longer drawn on this page.&#x22;
  },
  &#x22;The filters section&#x22;: {
    type: &#x22;pill filters, then Quick Filters&#x22;,
    description:
      &#x22;A centred row of pill filters, led by the Quick Filters pill. While the search popup is open the section is made invisible rather than removed: the popup takes its place under the field, and the field does not move.&#x22;
  }
}"
/>

The whole block is centred in the height of the page, because \`<main>\` is a column that fills it. Two page
zones exist for \`F6\`: the query and the filters.

<Callout title="The home page issues a search you never asked for">
  After first render it runs a first-page query with no text, for one purpose: to populate the
  aggregations store so the facets have something to show. Without it there are no facet pills on the home
  page at all.
</Callout>

## Where the four lists went [#where-the-four-lists-went]

The sidebar no longer has a widgets group, the home page no longer has tabs, and the \`/widgets/*\` pages have
been **deleted**, with their routes. Each list kept the places below, and nothing else.

<TypeTable
  type="{
  &#x22;Recent searches&#x22;: {
    type: &#x22;the History panel&#x22;,
    description: &#x22;The History entry of the sidebar (Alt+S) opens a panel beside it. See Saved and recent searches.&#x22;
  },
  &#x22;Saved searches&#x22;: {
    type: &#x22;the Saved tab of the search field&#x22;,
    description: &#x22;Opening the field shows Suggestions and Saved. The star that saves the current search is in the field itself.&#x22;
  },
  &#x22;Bookmarks&#x22;: {
    type: &#x22;suggestions, and the card star&#x22;,
    description:
      &#x22;They appear as the Bookmarks category of the Suggestions tab. They are created by the star of a result card. There is no screen that lists, opens or deletes them any more.&#x22;
  },
  &#x22;Collections&#x22;: {
    type: &#x22;the card menu, and ?b=<name>&#x22;,
    description:
      &#x22;Adding a document to a collection, or creating one, is done from the menu of a result card. A collection is opened by a search link carrying ?b=<name>. There is no screen to rename, reorder or delete one any more.&#x22;
  },
  &#x22;Alerts&#x22;: {
    type: &#x22;nothing&#x22;,
    description:
      &#x22;The alerts list had no route: it was a popover of the sidebar's widgets group. It is not reachable from the interface at the moment.&#x22;
  }
}"
/>

<Callout type="warn" title="Bookmarks and collections can be created and no longer managed">
  The pages that renamed, reordered and deleted them went with the widgets. The data is still in the user
  settings and still works (the star, the card menu, \`?b=\`), but with the current screens a user cannot remove a
  bookmark or a collection. That is expected for now: bookmarks and collections are to be reworked as part of
  **Workspaces**, whose sidebar entry is disabled ("Coming soon") until its component exists. Favourites are another case: they
  are managed in the History panel, where the star of an entry adds or removes one.
</Callout>

## Putting a facet on the home page [#putting-a-facet-on-the-home-page]

One flag, per filter, in the \`filters\` customisation JSON:

\`\`\`json title="filters customisation JSON"
{
  "filters": [{ "name": "Treepath", "column": "treepath", "display": "Sources", "homepage": true }]
}
\`\`\`

It is an **opt-in per facet**, not a global switch. The bar of the home page shows only the filters carrying
it. With none flagged the bar shows no filter pill — but the section still exists, because the Quick Filters
pill leads it whether or not there is anything to filter on. That is a change: the section used to be left
out when no facet was flagged.

<Callout type="warn" title="\`features.filters.homepage\` does nothing">
  There is a feature flag by that name, it appears in the flags dialog labelled "Filters on homepage", and
  **nothing reads it**. The home page hardcodes the attribute; the per-facet \`homepage\` key above is the
  real control.
</Callout>

## What an integrator can change [#what-an-integrator-can-change]

|                                             | Without a rebuild                                                                       |
| ------------------------------------------- | --------------------------------------------------------------------------------------- |
| Which facets appear on the home page        | **yes** — \`homepage: true\` per filter                                                   |
| Autocomplete suggestion counts per category | **yes** — the \`autocomplete\` key                                                        |
| The logo and its alt text                   | **yes**, in the sidebar; the home page no longer shows it                               |
| The size and colours of the greeting        | no — the \`--home-greeting-size\`, \`--home-greeting-from\` and \`--home-greeting-to\` tokens |
| Which lists exist, and where                | no — hardcoded                                                                          |

## Pitfalls [#pitfalls]

<Accordions>
  <Accordion title="The home page has no facets while /search has ten">
    No entry in the \`filters\` JSON carries \`homepage: true\`. And note the flag above is not it. The page is not
    broken: the Quick Filters pill is there, alone.
  </Accordion>

  <Accordion title="Filters chosen on /search are still active on the home page, with no way to clear them there">
    The filter state survives navigating back from \`/search\`, so the pills of the home page show it. The bar is
    rendered without its clear-all and clear-basket buttons — the page asks the library to hide them — so the
    way out is to apply a quick filter, which **replaces** the active filters, or to clear them on \`/search\`.
  </Accordion>

  <Accordion title="The facet order never matches the current tab's query">
    The authorised-filters lookup sorts by the query name it reads from route data — but it reads it from a
    store provided at the **root**, so the route is the root route, whose data is empty. The query name
    therefore always falls back to the first query.

    Mechanism confirmed; the visible consequence was not run.
  </Accordion>
</Accordions>

## What's next [#whats-next]

<Cards>
  <Card title="Bookmarks and collections" href="/mint/user-data/bookmarks-and-collections">
    Two of the four lists, now without a screen of their own.
  </Card>

  <Card title="Saved and recent searches" href="/mint/user-data/saved-and-recent-searches">
    The History panel, the Saved tab, favorites and the quick filters.
  </Card>

  <Card title="Filters and facets" href="/mint/search/filters-and-facets">
    The \`filters\` JSON in full, including the whitelist rule.
  </Card>

  <Card title="Where user data lives" href="/mint/user-data/storage">
    What all of them read from.
  </Card>
</Cards>
`,a={contents:[{heading:void 0,content:"The home page is the root route of the application (`#/`; the former `#/home` falls back on it). It is short, and knowing exactly what is on it saves looking for things that are not."},{heading:`what-is-actually-on-it`,content:`In DOM order: a screen-reader-only heading; the greeting; a search landmark holding the
search field; a **filters section**, which always exists; and the preview sheet.`},{heading:`what-is-actually-on-it`,content:`That is all. There is no carousel, no "recent documents" and **no widget tabs**: the four lists the page
used to show are gone from it (see Where the four lists went).`},{heading:`what-is-actually-on-it`,content:`The page is a grid of three rows: the search field is the middle one, so it sits at the very middle of the page, the
greeting is at the bottom of the row above it and the filters hang from the top of the row under it. The field stays put
when its popup opens (the filters become invisible and the popup takes their place), whatever the height of the window;
a window too short for all three scrolls.`},{heading:`new-search`,content:`The "New search" entry of the sidebar (Alt+N) starts over: it goes to the home page and empties the search text, the
filters and the page, tab and sort that went with them. It does so once the home page is shown, so that the results page does
not send an empty query while it is still on screen. Already on the home page, it empties the filters that were picked
from the pills.`},{heading:`new-search`,content:`<TypeTable
  type="{
  &#x22;The greeting&#x22;: {
    type: &#x22;<welcome-message>&#x22;,
    description:
      &#x22;The library's greeting, \\&#x22;Hi, <name>.\\&#x22;, where the name is the full name of the user profile, then of the principal, then the user id without its domain prefix. The name is painted with a gradient that slides while the page is open (not under reduced motion, and a plain colour in forced-colors mode). It rises into place from below the search field when the page opens (not under reduced motion). Nothing is shown until the name is known, and a user with no name at all reads \\&#x22;Welcome.\\&#x22;.&#x22;
  },
  &#x22;The search field&#x22;: {
    type: &#x22;<search-box size=\\&#x22;hero\\&#x22; popup=\\&#x22;inline\\&#x22;>&#x22;,
    description:
      &#x22;The library's search box. Its popup is flat, under the field, with two tabs: Suggestions and Saved. The company logo is no longer drawn on this page.&#x22;
  },
  &#x22;The filters section&#x22;: {
    type: &#x22;pill filters, then Quick Filters&#x22;,
    description:
      &#x22;A centred row of pill filters, led by the Quick Filters pill. While the search popup is open the section is made invisible rather than removed: the popup takes its place under the field, and the field does not move.&#x22;
  }
}"
/>`},{heading:`new-search`,content:"The whole block is centred in the height of the page, because `<main>` is a column that fills it. Two page\nzones exist for `F6`: the query and the filters."},{heading:`new-search`,content:`After first render it runs a first-page query with no text, for one purpose: to populate the
aggregations store so the facets have something to show. Without it there are no facet pills on the home
page at all.`},{heading:`where-the-four-lists-went`,content:"The sidebar no longer has a widgets group, the home page no longer has tabs, and the `/widgets/*` pages have\nbeen **deleted**, with their routes. Each list kept the places below, and nothing else."},{heading:`where-the-four-lists-went`,content:`<TypeTable
  type="{
  &#x22;Recent searches&#x22;: {
    type: &#x22;the History panel&#x22;,
    description: &#x22;The History entry of the sidebar (Alt+S) opens a panel beside it. See Saved and recent searches.&#x22;
  },
  &#x22;Saved searches&#x22;: {
    type: &#x22;the Saved tab of the search field&#x22;,
    description: &#x22;Opening the field shows Suggestions and Saved. The star that saves the current search is in the field itself.&#x22;
  },
  &#x22;Bookmarks&#x22;: {
    type: &#x22;suggestions, and the card star&#x22;,
    description:
      &#x22;They appear as the Bookmarks category of the Suggestions tab. They are created by the star of a result card. There is no screen that lists, opens or deletes them any more.&#x22;
  },
  &#x22;Collections&#x22;: {
    type: &#x22;the card menu, and ?b=<name>&#x22;,
    description:
      &#x22;Adding a document to a collection, or creating one, is done from the menu of a result card. A collection is opened by a search link carrying ?b=<name>. There is no screen to rename, reorder or delete one any more.&#x22;
  },
  &#x22;Alerts&#x22;: {
    type: &#x22;nothing&#x22;,
    description:
      &#x22;The alerts list had no route: it was a popover of the sidebar's widgets group. It is not reachable from the interface at the moment.&#x22;
  }
}"
/>`},{heading:`where-the-four-lists-went`,content:`The pages that renamed, reordered and deleted them went with the widgets. The data is still in the user
settings and still works (the star, the card menu, \`?b=\`), but with the current screens a user cannot remove a
bookmark or a collection. That is expected for now: bookmarks and collections are to be reworked as part of
**Workspaces**, whose sidebar entry is disabled ("Coming soon") until its component exists. Favourites are another case: they
are managed in the History panel, where the star of an entry adds or removes one.`},{heading:`putting-a-facet-on-the-home-page`,content:"One flag, per filter, in the `filters` customisation JSON:"},{heading:`putting-a-facet-on-the-home-page`,content:`It is an **opt-in per facet**, not a global switch. The bar of the home page shows only the filters carrying
it. With none flagged the bar shows no filter pill — but the section still exists, because the Quick Filters
pill leads it whether or not there is anything to filter on. That is a change: the section used to be left
out when no facet was flagged.`},{heading:`putting-a-facet-on-the-home-page`,content:`There is a feature flag by that name, it appears in the flags dialog labelled "Filters on homepage", and
**nothing reads it**. The home page hardcodes the attribute; the per-facet \`homepage\` key above is the
real control.`},{heading:`what-an-integrator-can-change`,content:`Without a rebuild`},{heading:`what-an-integrator-can-change`,content:`Which facets appear on the home page`},{heading:`what-an-integrator-can-change`,content:"**yes** — `homepage: true` per filter"},{heading:`what-an-integrator-can-change`,content:`Autocomplete suggestion counts per category`},{heading:`what-an-integrator-can-change`,content:"**yes** — the `autocomplete` key"},{heading:`what-an-integrator-can-change`,content:`The logo and its alt text`},{heading:`what-an-integrator-can-change`,content:`**yes**, in the sidebar; the home page no longer shows it`},{heading:`what-an-integrator-can-change`,content:`The size and colours of the greeting`},{heading:`what-an-integrator-can-change`,content:"no — the `--home-greeting-size`, `--home-greeting-from` and `--home-greeting-to` tokens"},{heading:`what-an-integrator-can-change`,content:`Which lists exist, and where`},{heading:`what-an-integrator-can-change`,content:`no — hardcoded`},{heading:`pitfalls`,content:"No entry in the `filters` JSON carries `homepage: true`. And note the flag above is not it. The page is not\nbroken: the Quick Filters pill is there, alone."},{heading:`pitfalls`,content:"The filter state survives navigating back from `/search`, so the pills of the home page show it. The bar is\nrendered without its clear-all and clear-basket buttons — the page asks the library to hide them — so the\nway out is to apply a quick filter, which **replaces** the active filters, or to clear them on `/search`."},{heading:`pitfalls`,content:`The authorised-filters lookup sorts by the query name it reads from route data — but it reads it from a
store provided at the **root**, so the route is the root route, whose data is empty. The query name
therefore always falls back to the first query.`},{heading:`pitfalls`,content:`Mechanism confirmed; the visible consequence was not run.`},{heading:`whats-next`,content:`Two of the four lists, now without a screen of their own.`},{heading:`whats-next`,content:`The History panel, the Saved tab, favorites and the quick filters.`},{heading:`whats-next`,content:"The `filters` JSON in full, including the whitelist rule."},{heading:`whats-next`,content:`What all of them read from.`}],headings:[{id:`what-is-actually-on-it`,content:`What is actually on it`},{id:`new-search`,content:`New search`},{id:`where-the-four-lists-went`,content:`Where the four lists went`},{id:`putting-a-facet-on-the-home-page`,content:`Putting a facet on the home page`},{id:`what-an-integrator-can-change`,content:`What an integrator can change`},{id:`pitfalls`,content:`Pitfalls`},{id:`whats-next`,content:`What's next`}]},o=[{depth:2,url:`#what-is-actually-on-it`,title:(0,n.jsx)(n.Fragment,{children:`What is actually on it`})},{depth:2,url:`#new-search`,title:(0,n.jsx)(n.Fragment,{children:`New search`})},{depth:2,url:`#where-the-four-lists-went`,title:(0,n.jsx)(n.Fragment,{children:`Where the four lists went`})},{depth:2,url:`#putting-a-facet-on-the-home-page`,title:(0,n.jsx)(n.Fragment,{children:`Putting a facet on the home page`})},{depth:2,url:`#what-an-integrator-can-change`,title:(0,n.jsx)(n.Fragment,{children:`What an integrator can change`})},{depth:2,url:`#pitfalls`,title:(0,n.jsx)(n.Fragment,{children:`Pitfalls`})},{depth:2,url:`#whats-next`,title:(0,n.jsx)(n.Fragment,{children:`What's next`})}];function s(e){let t={a:`a`,code:`code`,h2:`h2`,p:`p`,pre:`pre`,span:`span`,strong:`strong`,table:`table`,tbody:`tbody`,td:`td`,th:`th`,thead:`thead`,tr:`tr`,...e.components},{Accordion:r,Accordions:i,Callout:a,Card:o,Cards:s,TypeTable:c}=t;return r||l(`Accordion`,!0),i||l(`Accordions`,!0),a||l(`Callout`,!0),o||l(`Card`,!0),s||l(`Cards`,!0),c||l(`TypeTable`,!0),(0,n.jsxs)(n.Fragment,{children:[(0,n.jsxs)(t.p,{children:[`The home page is the root route of the application (`,(0,n.jsx)(t.code,{children:`#/`}),`; the former `,(0,n.jsx)(t.code,{children:`#/home`}),` falls back on it). It is short, and knowing exactly what is on it saves looking for things that are not.`]}),`
`,(0,n.jsx)(t.h2,{id:`what-is-actually-on-it`,children:`What is actually on it`}),`
`,(0,n.jsxs)(t.p,{children:[`In DOM order: a screen-reader-only heading; the greeting; a search landmark holding the
search field; a `,(0,n.jsx)(t.strong,{children:`filters section`}),`, which always exists; and the preview sheet.`]}),`
`,(0,n.jsxs)(t.p,{children:[`That is all. There is no carousel, no "recent documents" and `,(0,n.jsx)(t.strong,{children:`no widget tabs`}),`: the four lists the page
used to show are gone from it (see `,(0,n.jsx)(t.a,{href:`#where-the-four-lists-went`,children:`Where the four lists went`}),`).`]}),`
`,(0,n.jsx)(t.p,{children:`The page is a grid of three rows: the search field is the middle one, so it sits at the very middle of the page, the
greeting is at the bottom of the row above it and the filters hang from the top of the row under it. The field stays put
when its popup opens (the filters become invisible and the popup takes their place), whatever the height of the window;
a window too short for all three scrolls.`}),`
`,(0,n.jsx)(t.h2,{id:`new-search`,children:`New search`}),`
`,(0,n.jsx)(t.p,{children:`The "New search" entry of the sidebar (Alt+N) starts over: it goes to the home page and empties the search text, the
filters and the page, tab and sort that went with them. It does so once the home page is shown, so that the results page does
not send an empty query while it is still on screen. Already on the home page, it empties the filters that were picked
from the pills.`}),`
`,(0,n.jsx)(c,{type:{"The greeting":{type:`<welcome-message>`,description:`The library's greeting, "Hi, <name>.", where the name is the full name of the user profile, then of the principal, then the user id without its domain prefix. The name is painted with a gradient that slides while the page is open (not under reduced motion, and a plain colour in forced-colors mode). It rises into place from below the search field when the page opens (not under reduced motion). Nothing is shown until the name is known, and a user with no name at all reads "Welcome.".`},"The search field":{type:`<search-box size="hero" popup="inline">`,description:`The library's search box. Its popup is flat, under the field, with two tabs: Suggestions and Saved. The company logo is no longer drawn on this page.`},"The filters section":{type:`pill filters, then Quick Filters`,description:`A centred row of pill filters, led by the Quick Filters pill. While the search popup is open the section is made invisible rather than removed: the popup takes its place under the field, and the field does not move.`}}}),`
`,(0,n.jsxs)(t.p,{children:[`The whole block is centred in the height of the page, because `,(0,n.jsx)(t.code,{children:`<main>`}),` is a column that fills it. Two page
zones exist for `,(0,n.jsx)(t.code,{children:`F6`}),`: the query and the filters.`]}),`
`,(0,n.jsx)(a,{title:`The home page issues a search you never asked for`,children:(0,n.jsx)(t.p,{children:`After first render it runs a first-page query with no text, for one purpose: to populate the
aggregations store so the facets have something to show. Without it there are no facet pills on the home
page at all.`})}),`
`,(0,n.jsx)(t.h2,{id:`where-the-four-lists-went`,children:`Where the four lists went`}),`
`,(0,n.jsxs)(t.p,{children:[`The sidebar no longer has a widgets group, the home page no longer has tabs, and the `,(0,n.jsx)(t.code,{children:`/widgets/*`}),` pages have
been `,(0,n.jsx)(t.strong,{children:`deleted`}),`, with their routes. Each list kept the places below, and nothing else.`]}),`
`,(0,n.jsx)(c,{type:{"Recent searches":{type:`the History panel`,description:`The History entry of the sidebar (Alt+S) opens a panel beside it. See Saved and recent searches.`},"Saved searches":{type:`the Saved tab of the search field`,description:`Opening the field shows Suggestions and Saved. The star that saves the current search is in the field itself.`},Bookmarks:{type:`suggestions, and the card star`,description:`They appear as the Bookmarks category of the Suggestions tab. They are created by the star of a result card. There is no screen that lists, opens or deletes them any more.`},Collections:{type:`the card menu, and ?b=<name>`,description:`Adding a document to a collection, or creating one, is done from the menu of a result card. A collection is opened by a search link carrying ?b=<name>. There is no screen to rename, reorder or delete one any more.`},Alerts:{type:`nothing`,description:`The alerts list had no route: it was a popover of the sidebar's widgets group. It is not reachable from the interface at the moment.`}}}),`
`,(0,n.jsx)(a,{type:`warn`,title:`Bookmarks and collections can be created and no longer managed`,children:(0,n.jsxs)(t.p,{children:[`The pages that renamed, reordered and deleted them went with the widgets. The data is still in the user
settings and still works (the star, the card menu, `,(0,n.jsx)(t.code,{children:`?b=`}),`), but with the current screens a user cannot remove a
bookmark or a collection. That is expected for now: bookmarks and collections are to be reworked as part of
`,(0,n.jsx)(t.strong,{children:`Workspaces`}),`, whose sidebar entry is disabled ("Coming soon") until its component exists. Favourites are another case: they
are managed in the History panel, where the star of an entry adds or removes one.`]})}),`
`,(0,n.jsx)(t.h2,{id:`putting-a-facet-on-the-home-page`,children:`Putting a facet on the home page`}),`
`,(0,n.jsxs)(t.p,{children:[`One flag, per filter, in the `,(0,n.jsx)(t.code,{children:`filters`}),` customisation JSON:`]}),`
`,(0,n.jsx)(n.Fragment,{children:(0,n.jsx)(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-light":`#24292e`,"--shiki-dark":`#e1e4e8`,"--shiki-light-bg":`#fff`,"--shiki-dark-bg":`#24292e`},tabIndex:`0`,title:`filters customisation JSON`,icon:`<svg viewBox="0 0 24 24"><path d="M 6,1 C 4.354992,1 3,2.354992 3,4 v 16 c 0,1.645008 1.354992,3 3,3 h 12 c 1.645008,0 3,-1.354992 3,-3 V 8 7 A 1.0001,1.0001 0 0 0 20.707031,6.2929687 l -5,-5 A 1.0001,1.0001 0 0 0 15,1 h -1 z m 0,2 h 7 v 3 c 0,1.645008 1.354992,3 3,3 h 3 v 11 c 0,0.564129 -0.435871,1 -1,1 H 6 C 5.4358712,21 5,20.564129 5,20 V 4 C 5,3.4358712 5.4358712,3 6,3 Z M 15,3.4140625 18.585937,7 H 16 C 15.435871,7 15,6.5641288 15,6 Z" fill="currentColor" /></svg>`,children:(0,n.jsxs)(t.code,{children:[(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`{`})}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#005CC5`,"--shiki-dark":`#79B8FF`},children:`  "filters"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`: [{ `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#005CC5`,"--shiki-dark":`#79B8FF`},children:`"name"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`: `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`"Treepath"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`, `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#005CC5`,"--shiki-dark":`#79B8FF`},children:`"column"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`: `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`"treepath"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`, `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#005CC5`,"--shiki-dark":`#79B8FF`},children:`"display"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`: `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`"Sources"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`, `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#005CC5`,"--shiki-dark":`#79B8FF`},children:`"homepage"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`: `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#005CC5`,"--shiki-dark":`#79B8FF`},children:`true`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` }]`})]}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`}`})})]})})}),`
`,(0,n.jsxs)(t.p,{children:[`It is an `,(0,n.jsx)(t.strong,{children:`opt-in per facet`}),`, not a global switch. The bar of the home page shows only the filters carrying
it. With none flagged the bar shows no filter pill — but the section still exists, because the Quick Filters
pill leads it whether or not there is anything to filter on. That is a change: the section used to be left
out when no facet was flagged.`]}),`
`,(0,n.jsx)(a,{type:`warn`,title:"`features.filters.homepage` does nothing",children:(0,n.jsxs)(t.p,{children:[`There is a feature flag by that name, it appears in the flags dialog labelled "Filters on homepage", and
`,(0,n.jsx)(t.strong,{children:`nothing reads it`}),`. The home page hardcodes the attribute; the per-facet `,(0,n.jsx)(t.code,{children:`homepage`}),` key above is the
real control.`]})}),`
`,(0,n.jsx)(t.h2,{id:`what-an-integrator-can-change`,children:`What an integrator can change`}),`
`,(0,n.jsxs)(t.table,{children:[(0,n.jsx)(t.thead,{children:(0,n.jsxs)(t.tr,{children:[(0,n.jsx)(t.th,{}),(0,n.jsx)(t.th,{children:`Without a rebuild`})]})}),(0,n.jsxs)(t.tbody,{children:[(0,n.jsxs)(t.tr,{children:[(0,n.jsx)(t.td,{children:`Which facets appear on the home page`}),(0,n.jsxs)(t.td,{children:[(0,n.jsx)(t.strong,{children:`yes`}),` — `,(0,n.jsx)(t.code,{children:`homepage: true`}),` per filter`]})]}),(0,n.jsxs)(t.tr,{children:[(0,n.jsx)(t.td,{children:`Autocomplete suggestion counts per category`}),(0,n.jsxs)(t.td,{children:[(0,n.jsx)(t.strong,{children:`yes`}),` — the `,(0,n.jsx)(t.code,{children:`autocomplete`}),` key`]})]}),(0,n.jsxs)(t.tr,{children:[(0,n.jsx)(t.td,{children:`The logo and its alt text`}),(0,n.jsxs)(t.td,{children:[(0,n.jsx)(t.strong,{children:`yes`}),`, in the sidebar; the home page no longer shows it`]})]}),(0,n.jsxs)(t.tr,{children:[(0,n.jsx)(t.td,{children:`The size and colours of the greeting`}),(0,n.jsxs)(t.td,{children:[`no — the `,(0,n.jsx)(t.code,{children:`--home-greeting-size`}),`, `,(0,n.jsx)(t.code,{children:`--home-greeting-from`}),` and `,(0,n.jsx)(t.code,{children:`--home-greeting-to`}),` tokens`]})]}),(0,n.jsxs)(t.tr,{children:[(0,n.jsx)(t.td,{children:`Which lists exist, and where`}),(0,n.jsx)(t.td,{children:`no — hardcoded`})]})]})]}),`
`,(0,n.jsx)(t.h2,{id:`pitfalls`,children:`Pitfalls`}),`
`,(0,n.jsxs)(i,{children:[(0,n.jsx)(r,{title:`The home page has no facets while /search has ten`,children:(0,n.jsxs)(t.p,{children:[`No entry in the `,(0,n.jsx)(t.code,{children:`filters`}),` JSON carries `,(0,n.jsx)(t.code,{children:`homepage: true`}),`. And note the flag above is not it. The page is not
broken: the Quick Filters pill is there, alone.`]})}),(0,n.jsx)(r,{title:`Filters chosen on /search are still active on the home page, with no way to clear them there`,children:(0,n.jsxs)(t.p,{children:[`The filter state survives navigating back from `,(0,n.jsx)(t.code,{children:`/search`}),`, so the pills of the home page show it. The bar is
rendered without its clear-all and clear-basket buttons — the page asks the library to hide them — so the
way out is to apply a quick filter, which `,(0,n.jsx)(t.strong,{children:`replaces`}),` the active filters, or to clear them on `,(0,n.jsx)(t.code,{children:`/search`}),`.`]})}),(0,n.jsxs)(r,{title:`The facet order never matches the current tab's query`,children:[(0,n.jsxs)(t.p,{children:[`The authorised-filters lookup sorts by the query name it reads from route data — but it reads it from a
store provided at the `,(0,n.jsx)(t.strong,{children:`root`}),`, so the route is the root route, whose data is empty. The query name
therefore always falls back to the first query.`]}),(0,n.jsx)(t.p,{children:`Mechanism confirmed; the visible consequence was not run.`})]})]}),`
`,(0,n.jsx)(t.h2,{id:`whats-next`,children:`What's next`}),`
`,(0,n.jsxs)(s,{children:[(0,n.jsx)(o,{title:`Bookmarks and collections`,href:`/mint/user-data/bookmarks-and-collections`,children:(0,n.jsx)(t.p,{children:`Two of the four lists, now without a screen of their own.`})}),(0,n.jsx)(o,{title:`Saved and recent searches`,href:`/mint/user-data/saved-and-recent-searches`,children:(0,n.jsx)(t.p,{children:`The History panel, the Saved tab, favorites and the quick filters.`})}),(0,n.jsx)(o,{title:`Filters and facets`,href:`/mint/search/filters-and-facets`,children:(0,n.jsxs)(t.p,{children:[`The `,(0,n.jsx)(t.code,{children:`filters`}),` JSON in full, including the whitelist rule.`]})}),(0,n.jsx)(o,{title:`Where user data lives`,href:`/mint/user-data/storage`,children:(0,n.jsx)(t.p,{children:`What all of them read from.`})})]})]})}function c(e={}){let{wrapper:t}=e.components||{};return t?(0,n.jsx)(t,{...e,children:(0,n.jsx)(s,{...e})}):s(e)}function l(e,t){throw Error(`Expected `+(t?`component`:`object`)+" `"+e+"` to be defined: you likely forgot to import, pass, or provide it.")}export{i as _markdown,c as default,r as frontmatter,a as structuredData,o as toc};