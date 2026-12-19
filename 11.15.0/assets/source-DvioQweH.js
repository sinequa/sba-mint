import{r as e}from"./rolldown-runtime-XKyaHtl9.js";import{t}from"./jsx-runtime-LKYXHABd.js";var n=e(t()),r={title:`User data`,description:`Bookmarks, collections, saved and recent searches — where they live, which surface shows each one, and why the same feature can behave differently in two places.`,icon:`UserRound`},i=`

Four kinds of user data, all stored the same way, all shown in **more than one place** — a panel, the
search field, a full page. Both of those facts cause more confusion than the features themselves, so they
come first.

<Callout title="Everything is server-side">
  Nothing is in \`localStorage\`. All four kinds live in the Sinequa **user settings**, behind a single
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
    a \`?b=<name>\` link.

  The pages that managed them (\`/widgets/*\`), the home tabs and the sidebar popovers have all been removed. A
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
`,a={contents:[{heading:void 0,content:`Four kinds of user data, all stored the same way, all shown in **more than one place** — a panel, the
search field, a full page. Both of those facts cause more confusion than the features themselves, so they
come first.`},{heading:void 0,content:`Nothing is in \`localStorage\`. All four kinds live in the Sinequa **user settings**, behind a single
endpoint, scoped to one user **and one application**. So two SBAs on the same server have separate
bookmarks — and a shared link never carries them.`},{heading:void 0,content:`The consequences, including the three ways a write silently does nothing, are on
Where user data lives. Read it before the others; they refer to it rather than
repeating it.`},{heading:void 0,content:`**Recent searches** are listed by the library's History panel, opened from the sidebar.`},{heading:void 0,content:`**Saved searches** are listed by the Saved tab of the library's search field.`},{heading:void 0,content:"**Bookmarks** appear as a category of that field's suggestions; **collections** only as a card-menu dialog and\na `?b=<name>` link."},{heading:void 0,content:'The pages that managed them (`/widgets/*`), the home tabs and the sidebar popovers have all been removed. A\nstatement about "the bookmarks widget" describes code that no longer exists.'},{heading:void 0,content:`One endpoint, one write path, and the three cases where a success message is a lie.`},{heading:void 0,content:`What the home page actually contains, where its widget tabs went, and what an integrator can
change.`},{heading:void 0,content:`Setting a document aside — one at a time, or in a named set the server resolves.`},{heading:void 0,content:`Automatic versus deliberate, the History panel, favorites, quick filters, and how much of a search
survives being replayed.`}],headings:[]},o=[];function s(e){let t={a:`a`,code:`code`,li:`li`,p:`p`,strong:`strong`,ul:`ul`,...e.components},{Callout:r,Card:i,Cards:a}=t;return r||l(`Callout`,!0),i||l(`Card`,!0),a||l(`Cards`,!0),(0,n.jsxs)(n.Fragment,{children:[(0,n.jsxs)(t.p,{children:[`Four kinds of user data, all stored the same way, all shown in `,(0,n.jsx)(t.strong,{children:`more than one place`}),` — a panel, the
search field, a full page. Both of those facts cause more confusion than the features themselves, so they
come first.`]}),`
`,(0,n.jsxs)(r,{title:`Everything is server-side`,children:[(0,n.jsxs)(t.p,{children:[`Nothing is in `,(0,n.jsx)(t.code,{children:`localStorage`}),`. All four kinds live in the Sinequa `,(0,n.jsx)(t.strong,{children:`user settings`}),`, behind a single
endpoint, scoped to one user `,(0,n.jsx)(t.strong,{children:`and one application`}),`. So two SBAs on the same server have separate
bookmarks — and a shared link never carries them.`]}),(0,n.jsxs)(t.p,{children:[`The consequences, including the three ways a write silently does nothing, are on
`,(0,n.jsx)(t.a,{href:`/mint/user-data/storage`,children:`Where user data lives`}),`. Read it before the others; they refer to it rather than
repeating it.`]})]}),`
`,(0,n.jsxs)(r,{type:`warn`,title:`Only two of the four have a list, and bookmarks and collections have none`,children:[(0,n.jsxs)(t.ul,{children:[`
`,(0,n.jsxs)(t.li,{children:[(0,n.jsx)(t.strong,{children:`Recent searches`}),` are listed by the library's History panel, opened from the sidebar.`]}),`
`,(0,n.jsxs)(t.li,{children:[(0,n.jsx)(t.strong,{children:`Saved searches`}),` are listed by the Saved tab of the library's search field.`]}),`
`,(0,n.jsxs)(t.li,{children:[(0,n.jsx)(t.strong,{children:`Bookmarks`}),` appear as a category of that field's suggestions; `,(0,n.jsx)(t.strong,{children:`collections`}),` only as a card-menu dialog and
a `,(0,n.jsx)(t.code,{children:`?b=<name>`}),` link.`]}),`
`]}),(0,n.jsxs)(t.p,{children:[`The pages that managed them (`,(0,n.jsx)(t.code,{children:`/widgets/*`}),`), the home tabs and the sidebar popovers have all been removed. A
statement about "the bookmarks widget" describes code that no longer exists.`]})]}),`
`,(0,n.jsxs)(a,{children:[(0,n.jsx)(i,{title:`Where user data lives`,href:`/mint/user-data/storage`,children:(0,n.jsx)(t.p,{children:`One endpoint, one write path, and the three cases where a success message is a lie.`})}),(0,n.jsx)(i,{title:`The home page`,href:`/mint/user-data/home-and-widgets`,children:(0,n.jsx)(t.p,{children:`What the home page actually contains, where its widget tabs went, and what an integrator can
change.`})}),(0,n.jsx)(i,{title:`Bookmarks and collections`,href:`/mint/user-data/bookmarks-and-collections`,children:(0,n.jsx)(t.p,{children:`Setting a document aside — one at a time, or in a named set the server resolves.`})}),(0,n.jsx)(i,{title:`Saved and recent searches`,href:`/mint/user-data/saved-and-recent-searches`,children:(0,n.jsx)(t.p,{children:`Automatic versus deliberate, the History panel, favorites, quick filters, and how much of a search
survives being replayed.`})})]})]})}function c(e={}){let{wrapper:t}=e.components||{};return t?(0,n.jsx)(t,{...e,children:(0,n.jsx)(s,{...e})}):s(e)}function l(e,t){throw Error(`Expected `+(t?`component`:`object`)+" `"+e+"` to be defined: you likely forgot to import, pass, or provide it.")}export{i as _markdown,c as default,r as frontmatter,a as structuredData,o as toc};