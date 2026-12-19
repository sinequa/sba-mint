import{r as e}from"./rolldown-runtime-XKyaHtl9.js";import{t}from"./jsx-runtime-LKYXHABd.js";var n=e(t()),r={title:`Where user data lives`,description:`One endpoint, one write path, scoped per user and per application — and the three cases where the interface reports a success that never reached the server.`,icon:`Database`},i=`

Bookmarks, collections, saved searches and recent searches all live in the same place and travel the
same way. That is convenient, and it means one class of bug affects all four — which is the real reason
this page exists.

The favorites of the History panel (\`favoriteSearches\`) and the quick filters (\`quickFilters\`) are stored the
same way, under their own keys. Both **roll back** the visible list when the write fails, which the four
older kinds do not — the pitfalls below are about those.

## One endpoint [#one-endpoint]

<Mermaid
  svg="<svg xmlns=&#x22;http://www.w3.org/2000/svg&#x22; viewBox=&#x22;0 0 488.39649999999995 310.70000000000005&#x22; width=&#x22;488.39649999999995&#x22; height=&#x22;310.70000000000005&#x22; style=&#x22;--bg:var(--color-fd-card);--fg:var(--color-fd-foreground);--line:var(--color-fd-muted-foreground);--accent:var(--color-fd-primary);--muted:var(--color-fd-muted-foreground);--surface:var(--color-fd-secondary);--border:color-mix(in oklab, var(--color-fd-muted-foreground) 70%, var(--color-fd-border))&#x22;>
<style>
  
  text { font-family: inherit; }
  svg {
    /* Derived from --bg and --fg (overridable via --line, --accent, etc.) */
    --_text:          var(--fg);
    --_text-sec:      var(--muted, color-mix(in srgb, var(--fg) 60%, var(--bg)));
    --_text-muted:    var(--muted, color-mix(in srgb, var(--fg) 40%, var(--bg)));
    --_text-faint:    color-mix(in srgb, var(--fg) 25%, var(--bg));
    --_line:          var(--line, color-mix(in srgb, var(--fg) 50%, var(--bg)));
    --_arrow:         var(--accent, color-mix(in srgb, var(--fg) 85%, var(--bg)));
    --_node-fill:     var(--surface, color-mix(in srgb, var(--fg) 3%, var(--bg)));
    --_node-stroke:   var(--border, color-mix(in srgb, var(--fg) 20%, var(--bg)));
    --_group-fill:    var(--bg);
    --_group-hdr:     color-mix(in srgb, var(--fg) 5%, var(--bg));
    --_inner-stroke:  color-mix(in srgb, var(--fg) 12%, var(--bg));
    --_key-badge:     color-mix(in srgb, var(--fg) 10%, var(--bg));
  }
</style>
<defs>
  <marker id=&#x22;arrowhead&#x22; markerWidth=&#x22;8&#x22; markerHeight=&#x22;5&#x22; refX=&#x22;7&#x22; refY=&#x22;2.5&#x22; orient=&#x22;auto&#x22;>
    <polygon points=&#x22;0 0, 8 2.5, 0 5&#x22; fill=&#x22;var(--_arrow)&#x22; stroke=&#x22;var(--_arrow)&#x22; stroke-width=&#x22;0.75&#x22; stroke-linejoin=&#x22;round&#x22; />
  </marker>
  <marker id=&#x22;arrowhead-start&#x22; markerWidth=&#x22;8&#x22; markerHeight=&#x22;5&#x22; refX=&#x22;1&#x22; refY=&#x22;2.5&#x22; orient=&#x22;auto-start-reverse&#x22;>
    <polygon points=&#x22;8 0, 0 2.5, 8 5&#x22; fill=&#x22;var(--_arrow)&#x22; stroke=&#x22;var(--_arrow)&#x22; stroke-width=&#x22;0.75&#x22; stroke-linejoin=&#x22;round&#x22; />
  </marker>
</defs>
<polyline class=&#x22;edge&#x22; data-from=&#x22;A&#x22; data-to=&#x22;B&#x22; data-style=&#x22;solid&#x22; data-arrow-start=&#x22;false&#x22; data-arrow-end=&#x22;true&#x22; points=&#x22;140.4955,44.900000000000006 140.4955,92.9&#x22; fill=&#x22;none&#x22; stroke=&#x22;var(--_line)&#x22; stroke-width=&#x22;1&#x22; marker-end=&#x22;url(#arrowhead)&#x22; />
<polyline class=&#x22;edge&#x22; data-from=&#x22;B&#x22; data-to=&#x22;C&#x22; data-style=&#x22;solid&#x22; data-arrow-start=&#x22;false&#x22; data-arrow-end=&#x22;true&#x22; points=&#x22;140.4955,129.8 140.4955,177.8&#x22; fill=&#x22;none&#x22; stroke=&#x22;var(--_line)&#x22; stroke-width=&#x22;1&#x22; marker-end=&#x22;url(#arrowhead)&#x22; />
<polyline class=&#x22;edge&#x22; data-from=&#x22;C&#x22; data-to=&#x22;D&#x22; data-style=&#x22;solid&#x22; data-arrow-start=&#x22;false&#x22; data-arrow-end=&#x22;true&#x22; points=&#x22;140.4955,214.70000000000002 140.4955,262.70000000000005&#x22; fill=&#x22;none&#x22; stroke=&#x22;var(--_line)&#x22; stroke-width=&#x22;1&#x22; marker-end=&#x22;url(#arrowhead)&#x22; />
<polyline class=&#x22;edge&#x22; data-from=&#x22;E&#x22; data-to=&#x22;F&#x22; data-style=&#x22;solid&#x22; data-arrow-start=&#x22;false&#x22; data-arrow-end=&#x22;true&#x22; points=&#x22;356.05199999999996,44.900000000000006 356.05199999999996,92.9&#x22; fill=&#x22;none&#x22; stroke=&#x22;var(--_line)&#x22; stroke-width=&#x22;1&#x22; marker-end=&#x22;url(#arrowhead)&#x22; />
<polyline class=&#x22;edge&#x22; data-from=&#x22;F&#x22; data-to=&#x22;G&#x22; data-style=&#x22;solid&#x22; data-arrow-start=&#x22;false&#x22; data-arrow-end=&#x22;true&#x22; points=&#x22;356.05199999999996,129.8 356.05199999999996,177.8&#x22; fill=&#x22;none&#x22; stroke=&#x22;var(--_line)&#x22; stroke-width=&#x22;1&#x22; marker-end=&#x22;url(#arrowhead)&#x22; />
<g class=&#x22;node&#x22; data-id=&#x22;A&#x22; data-label=&#x22;the interface&#x22; data-shape=&#x22;rectangle&#x22;>
  <rect x=&#x22;83.582&#x22; y=&#x22;8&#x22; width=&#x22;113.827&#x22; height=&#x22;36.900000000000006&#x22; rx=&#x22;0&#x22; ry=&#x22;0&#x22; fill=&#x22;var(--_node-fill)&#x22; stroke=&#x22;var(--_node-stroke)&#x22; stroke-width=&#x22;0.75&#x22; />
  <text x=&#x22;140.4955&#x22; y=&#x22;26.450000000000003&#x22; text-anchor=&#x22;middle&#x22; font-size=&#x22;13&#x22; font-weight=&#x22;500&#x22; fill=&#x22;var(--_text)&#x22; dy=&#x22;4.55&#x22;>the interface</text>
</g>
<g class=&#x22;node&#x22; data-id=&#x22;B&#x22; data-label=&#x22;a store method&#x22; data-shape=&#x22;rectangle&#x22;>
  <rect x=&#x22;77.2835&#x22; y=&#x22;92.9&#x22; width=&#x22;126.424&#x22; height=&#x22;36.900000000000006&#x22; rx=&#x22;0&#x22; ry=&#x22;0&#x22; fill=&#x22;var(--_node-fill)&#x22; stroke=&#x22;var(--_node-stroke)&#x22; stroke-width=&#x22;0.75&#x22; />
  <text x=&#x22;140.4955&#x22; y=&#x22;111.35000000000001&#x22; text-anchor=&#x22;middle&#x22; font-size=&#x22;13&#x22; font-weight=&#x22;500&#x22; fill=&#x22;var(--_text)&#x22; dy=&#x22;4.55&#x22;>a store method</text>
</g>
<g class=&#x22;node&#x22; data-id=&#x22;C&#x22; data-label=&#x22;injectUserSettingsPatch&#x22; data-shape=&#x22;rectangle&#x22;>
  <rect x=&#x22;48.3845&#x22; y=&#x22;177.8&#x22; width=&#x22;184.22199999999998&#x22; height=&#x22;36.900000000000006&#x22; rx=&#x22;0&#x22; ry=&#x22;0&#x22; fill=&#x22;var(--_node-fill)&#x22; stroke=&#x22;var(--_node-stroke)&#x22; stroke-width=&#x22;0.75&#x22; />
  <text x=&#x22;140.4955&#x22; y=&#x22;196.25&#x22; text-anchor=&#x22;middle&#x22; font-size=&#x22;13&#x22; font-weight=&#x22;500&#x22; fill=&#x22;var(--_text)&#x22; dy=&#x22;4.55&#x22;>injectUserSettingsPatch</text>
</g>
<g class=&#x22;node&#x22; data-id=&#x22;D&#x22; data-label=&#x22;POST api/v1/usersettings, action patch&#x22; data-shape=&#x22;rectangle&#x22;>
  <rect x=&#x22;8&#x22; y=&#x22;262.70000000000005&#x22; width=&#x22;264.991&#x22; height=&#x22;36.900000000000006&#x22; rx=&#x22;0&#x22; ry=&#x22;0&#x22; fill=&#x22;var(--_node-fill)&#x22; stroke=&#x22;var(--_node-stroke)&#x22; stroke-width=&#x22;0.75&#x22; />
  <text x=&#x22;140.4955&#x22; y=&#x22;281.15000000000003&#x22; text-anchor=&#x22;middle&#x22; font-size=&#x22;13&#x22; font-weight=&#x22;500&#x22; fill=&#x22;var(--_text)&#x22; dy=&#x22;4.55&#x22;>POST api/v1/usersettings, action patch</text>
</g>
<g class=&#x22;node&#x22; data-id=&#x22;E&#x22; data-label=&#x22;startup&#x22; data-shape=&#x22;rectangle&#x22;>
  <rect x=&#x22;314.32899999999995&#x22; y=&#x22;8&#x22; width=&#x22;83.446&#x22; height=&#x22;36.900000000000006&#x22; rx=&#x22;0&#x22; ry=&#x22;0&#x22; fill=&#x22;var(--_node-fill)&#x22; stroke=&#x22;var(--_node-stroke)&#x22; stroke-width=&#x22;0.75&#x22; />
  <text x=&#x22;356.05199999999996&#x22; y=&#x22;26.450000000000003&#x22; text-anchor=&#x22;middle&#x22; font-size=&#x22;13&#x22; font-weight=&#x22;500&#x22; fill=&#x22;var(--_text)&#x22; dy=&#x22;4.55&#x22;>startup</text>
</g>
<g class=&#x22;node&#x22; data-id=&#x22;F&#x22; data-label=&#x22;GET api/v1/usersettings, action load&#x22; data-shape=&#x22;rectangle&#x22;>
  <rect x=&#x22;231.70749999999998&#x22; y=&#x22;92.9&#x22; width=&#x22;248.68899999999996&#x22; height=&#x22;36.900000000000006&#x22; rx=&#x22;0&#x22; ry=&#x22;0&#x22; fill=&#x22;var(--_node-fill)&#x22; stroke=&#x22;var(--_node-stroke)&#x22; stroke-width=&#x22;0.75&#x22; />
  <text x=&#x22;356.05199999999996&#x22; y=&#x22;111.35000000000001&#x22; text-anchor=&#x22;middle&#x22; font-size=&#x22;13&#x22; font-weight=&#x22;500&#x22; fill=&#x22;var(--_text)&#x22; dy=&#x22;4.55&#x22;>GET api/v1/usersettings, action load</text>
</g>
<g class=&#x22;node&#x22; data-id=&#x22;G&#x22; data-label=&#x22;layered over the defaults&#x22; data-shape=&#x22;rectangle&#x22;>
  <rect x=&#x22;262.8295&#x22; y=&#x22;177.8&#x22; width=&#x22;186.44499999999996&#x22; height=&#x22;36.900000000000006&#x22; rx=&#x22;0&#x22; ry=&#x22;0&#x22; fill=&#x22;var(--_node-fill)&#x22; stroke=&#x22;var(--_node-stroke)&#x22; stroke-width=&#x22;0.75&#x22; />
  <text x=&#x22;356.05199999999996&#x22; y=&#x22;196.25&#x22; text-anchor=&#x22;middle&#x22; font-size=&#x22;13&#x22; font-weight=&#x22;500&#x22; fill=&#x22;var(--_text)&#x22; dy=&#x22;4.55&#x22;>layered over the defaults</text>
</g>
</svg>"
  chart="flowchart TD
  A[&#x22;the interface&#x22;] --> B[&#x22;a store method&#x22;]
  B --> C[&#x22;injectUserSettingsPatch&#x22;]
  C --> D[&#x22;POST api/v1/usersettings, action patch&#x22;]
  E[&#x22;startup&#x22;] --> F[&#x22;GET api/v1/usersettings, action load&#x22;]
  F --> G[&#x22;layered over the defaults&#x22;]"
/>

<TypeTable
  type="{
  &#x22;Where&#x22;: {
    type: &#x22;the Sinequa user settings&#x22;,
    description: &#x22;api/v1/usersettings — load on startup, patch on every change. Nothing is stored in the browser: no localStorage, no sessionStorage, anywhere in this domain.&#x22;
  },
  &#x22;Scope&#x22;: {
    type: &#x22;per user AND per application&#x22;,
    description:
      &#x22;The application name is a query parameter on the read and is injected into the body of every write. Two SBAs on the same server therefore have entirely separate bookmarks.&#x22;
  },
  &#x22;What survives&#x22;: {
    type: &#x22;a reload, another browser, another machine&#x22;,
    description: &#x22;It is server-side. What does not survive is a change of user — see below.&#x22;
  },
  &#x22;One write path&#x22;: {
    type: &#x22;patch, never save&#x22;,
    description:
      &#x22;All six features go through the same helper, which only ever patches. A full save exists in the client API and nothing in the store calls it.&#x22;
  }
}"
/>

**A change of user resets rather than inherits.** Initialisation layers the fetched settings **over the
defaults**, so a key the new user does not have goes back to empty instead of keeping the previous
user's value. That is deliberate: initialisation re-runs on every impersonation, and it is what makes
impersonation safe.

## Purging everything [#purging-everything]

The user menu offers a reset, which calls the API's own reset — a full save of an empty object. There is
no partial purge and no expiry: nothing ages out on its own.

## Pitfalls [#pitfalls]

All three are variations of the same shape, and they are the reason this page comes first.

<Accordions>
  <Accordion title="A success toast appears and nothing was written">
    The write is a **no-op before the first successful load**. If loading the settings failed — a 401, a
    network error — the patch logs a debug line and returns. It *resolves*, so the caller believes it wrote,
    the local state updates, and the success notification fires.

    Nothing in the interface says otherwise. The value is simply gone on the next load.
  </Accordion>

  <Accordion title="A green success and a red error appear side by side">
    Four places start the persistence promise without awaiting or catching it, then notify success
    immediately — bookmarks, saved searches, and the saved-search popover twice.

    So on a 500 the user sees **both**. And on a 401 or a 404 — neither of which produces a toast at all,
    see [Errors](/mint/core/errors) — they see **only the success**, and the change is undone on reload.
  </Accordion>

  <Accordion title="A deletion reappears on reload, then vanishes on its own later">
    The remove paths splice the entry out of the state array **before** awaiting the write. If the write
    throws, the visible list is unchanged — but the state no longer holds the entry.

    The next *successful* write, for something else entirely, then persists that deletion. Applies to
    bookmarks, collections and both kinds of saved search.
  </Accordion>

  <Accordion title="A failed write raises no toast at all">
    The notification rule is four statuses — 400, 403, 500, 503 — on both request channels. A 401 outside
    impersonation, and any network failure without a status, produce nothing.

    Which of those the user-settings endpoint actually returns when it refuses has not been established
    here, so it is worth checking before relying on the user being told.
  </Accordion>
</Accordions>

<Callout type="warn" title="Not verified here">
  Whether the server's \`patch\` merges at the top level of keys — the client assumes it does, sending
  \`{ bookmarks: [...] }\` and expecting recent searches to be untouched. Nothing in this repository proves
  it. Confirm against the web service's documentation before relying on it.
</Callout>

## What's next [#whats-next]

<Cards>
  <Card title="Bookmarks and collections" href="/mint/user-data/bookmarks-and-collections">
    The two features most exposed to the pitfalls above.
  </Card>

  <Card title="Saved and recent searches" href="/mint/user-data/saved-and-recent-searches">
    Automatic versus deliberate, and what each one stores.
  </Card>

  <Card title="Errors" href="/mint/core/errors">
    Why only four statuses reach the user.
  </Card>
</Cards>
`,a={contents:[{heading:void 0,content:`Bookmarks, collections, saved searches and recent searches all live in the same place and travel the
same way. That is convenient, and it means one class of bug affects all four — which is the real reason
this page exists.`},{heading:void 0,content:"The favorites of the History panel (`favoriteSearches`) and the quick filters (`quickFilters`) are stored the\nsame way, under their own keys. Both **roll back** the visible list when the write fails, which the four\nolder kinds do not — the pitfalls below are about those."},{heading:`one-endpoint`,content:`<TypeTable
  type="{
  &#x22;Where&#x22;: {
    type: &#x22;the Sinequa user settings&#x22;,
    description: &#x22;api/v1/usersettings — load on startup, patch on every change. Nothing is stored in the browser: no localStorage, no sessionStorage, anywhere in this domain.&#x22;
  },
  &#x22;Scope&#x22;: {
    type: &#x22;per user AND per application&#x22;,
    description:
      &#x22;The application name is a query parameter on the read and is injected into the body of every write. Two SBAs on the same server therefore have entirely separate bookmarks.&#x22;
  },
  &#x22;What survives&#x22;: {
    type: &#x22;a reload, another browser, another machine&#x22;,
    description: &#x22;It is server-side. What does not survive is a change of user — see below.&#x22;
  },
  &#x22;One write path&#x22;: {
    type: &#x22;patch, never save&#x22;,
    description:
      &#x22;All six features go through the same helper, which only ever patches. A full save exists in the client API and nothing in the store calls it.&#x22;
  }
}"
/>`},{heading:`one-endpoint`,content:`**A change of user resets rather than inherits.** Initialisation layers the fetched settings **over the
defaults**, so a key the new user does not have goes back to empty instead of keeping the previous
user's value. That is deliberate: initialisation re-runs on every impersonation, and it is what makes
impersonation safe.`},{heading:`purging-everything`,content:`The user menu offers a reset, which calls the API's own reset — a full save of an empty object. There is
no partial purge and no expiry: nothing ages out on its own.`},{heading:`pitfalls`,content:`All three are variations of the same shape, and they are the reason this page comes first.`},{heading:`pitfalls`,content:`The write is a **no-op before the first successful load**. If loading the settings failed — a 401, a
network error — the patch logs a debug line and returns. It *resolves*, so the caller believes it wrote,
the local state updates, and the success notification fires.`},{heading:`pitfalls`,content:`Nothing in the interface says otherwise. The value is simply gone on the next load.`},{heading:`pitfalls`,content:`Four places start the persistence promise without awaiting or catching it, then notify success
immediately — bookmarks, saved searches, and the saved-search popover twice.`},{heading:`pitfalls`,content:`So on a 500 the user sees **both**. And on a 401 or a 404 — neither of which produces a toast at all,
see Errors — they see **only the success**, and the change is undone on reload.`},{heading:`pitfalls`,content:`The remove paths splice the entry out of the state array **before** awaiting the write. If the write
throws, the visible list is unchanged — but the state no longer holds the entry.`},{heading:`pitfalls`,content:`The next *successful* write, for something else entirely, then persists that deletion. Applies to
bookmarks, collections and both kinds of saved search.`},{heading:`pitfalls`,content:`The notification rule is four statuses — 400, 403, 500, 503 — on both request channels. A 401 outside
impersonation, and any network failure without a status, produce nothing.`},{heading:`pitfalls`,content:`Which of those the user-settings endpoint actually returns when it refuses has not been established
here, so it is worth checking before relying on the user being told.`},{heading:`pitfalls`,content:"Whether the server's `patch` merges at the top level of keys — the client assumes it does, sending\n`{ bookmarks: [...] }` and expecting recent searches to be untouched. Nothing in this repository proves\nit. Confirm against the web service's documentation before relying on it."},{heading:`whats-next`,content:`The two features most exposed to the pitfalls above.`},{heading:`whats-next`,content:`Automatic versus deliberate, and what each one stores.`},{heading:`whats-next`,content:`Why only four statuses reach the user.`}],headings:[{id:`one-endpoint`,content:`One endpoint`},{id:`purging-everything`,content:`Purging everything`},{id:`pitfalls`,content:`Pitfalls`},{id:`whats-next`,content:`What's next`}]},o=[{depth:2,url:`#one-endpoint`,title:(0,n.jsx)(n.Fragment,{children:`One endpoint`})},{depth:2,url:`#purging-everything`,title:(0,n.jsx)(n.Fragment,{children:`Purging everything`})},{depth:2,url:`#pitfalls`,title:(0,n.jsx)(n.Fragment,{children:`Pitfalls`})},{depth:2,url:`#whats-next`,title:(0,n.jsx)(n.Fragment,{children:`What's next`})}];function s(e){let t={a:`a`,code:`code`,em:`em`,h2:`h2`,p:`p`,strong:`strong`,...e.components},{Accordion:r,Accordions:i,Callout:a,Card:o,Cards:s,Mermaid:c,TypeTable:u}=t;return r||l(`Accordion`,!0),i||l(`Accordions`,!0),a||l(`Callout`,!0),o||l(`Card`,!0),s||l(`Cards`,!0),c||l(`Mermaid`,!0),u||l(`TypeTable`,!0),(0,n.jsxs)(n.Fragment,{children:[(0,n.jsx)(t.p,{children:`Bookmarks, collections, saved searches and recent searches all live in the same place and travel the
same way. That is convenient, and it means one class of bug affects all four — which is the real reason
this page exists.`}),`
`,(0,n.jsxs)(t.p,{children:[`The favorites of the History panel (`,(0,n.jsx)(t.code,{children:`favoriteSearches`}),`) and the quick filters (`,(0,n.jsx)(t.code,{children:`quickFilters`}),`) are stored the
same way, under their own keys. Both `,(0,n.jsx)(t.strong,{children:`roll back`}),` the visible list when the write fails, which the four
older kinds do not — the pitfalls below are about those.`]}),`
`,(0,n.jsx)(t.h2,{id:`one-endpoint`,children:`One endpoint`}),`
`,(0,n.jsx)(c,{svg:`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 488.39649999999995 310.70000000000005" width="488.39649999999995" height="310.70000000000005" style="--bg:var(--color-fd-card);--fg:var(--color-fd-foreground);--line:var(--color-fd-muted-foreground);--accent:var(--color-fd-primary);--muted:var(--color-fd-muted-foreground);--surface:var(--color-fd-secondary);--border:color-mix(in oklab, var(--color-fd-muted-foreground) 70%, var(--color-fd-border))">
<style>
  
  text { font-family: inherit; }
  svg {
    /* Derived from --bg and --fg (overridable via --line, --accent, etc.) */
    --_text:          var(--fg);
    --_text-sec:      var(--muted, color-mix(in srgb, var(--fg) 60%, var(--bg)));
    --_text-muted:    var(--muted, color-mix(in srgb, var(--fg) 40%, var(--bg)));
    --_text-faint:    color-mix(in srgb, var(--fg) 25%, var(--bg));
    --_line:          var(--line, color-mix(in srgb, var(--fg) 50%, var(--bg)));
    --_arrow:         var(--accent, color-mix(in srgb, var(--fg) 85%, var(--bg)));
    --_node-fill:     var(--surface, color-mix(in srgb, var(--fg) 3%, var(--bg)));
    --_node-stroke:   var(--border, color-mix(in srgb, var(--fg) 20%, var(--bg)));
    --_group-fill:    var(--bg);
    --_group-hdr:     color-mix(in srgb, var(--fg) 5%, var(--bg));
    --_inner-stroke:  color-mix(in srgb, var(--fg) 12%, var(--bg));
    --_key-badge:     color-mix(in srgb, var(--fg) 10%, var(--bg));
  }
</style>
<defs>
  <marker id="arrowhead" markerWidth="8" markerHeight="5" refX="7" refY="2.5" orient="auto">
    <polygon points="0 0, 8 2.5, 0 5" fill="var(--_arrow)" stroke="var(--_arrow)" stroke-width="0.75" stroke-linejoin="round" />
  </marker>
  <marker id="arrowhead-start" markerWidth="8" markerHeight="5" refX="1" refY="2.5" orient="auto-start-reverse">
    <polygon points="8 0, 0 2.5, 8 5" fill="var(--_arrow)" stroke="var(--_arrow)" stroke-width="0.75" stroke-linejoin="round" />
  </marker>
</defs>
<polyline class="edge" data-from="A" data-to="B" data-style="solid" data-arrow-start="false" data-arrow-end="true" points="140.4955,44.900000000000006 140.4955,92.9" fill="none" stroke="var(--_line)" stroke-width="1" marker-end="url(#arrowhead)" />
<polyline class="edge" data-from="B" data-to="C" data-style="solid" data-arrow-start="false" data-arrow-end="true" points="140.4955,129.8 140.4955,177.8" fill="none" stroke="var(--_line)" stroke-width="1" marker-end="url(#arrowhead)" />
<polyline class="edge" data-from="C" data-to="D" data-style="solid" data-arrow-start="false" data-arrow-end="true" points="140.4955,214.70000000000002 140.4955,262.70000000000005" fill="none" stroke="var(--_line)" stroke-width="1" marker-end="url(#arrowhead)" />
<polyline class="edge" data-from="E" data-to="F" data-style="solid" data-arrow-start="false" data-arrow-end="true" points="356.05199999999996,44.900000000000006 356.05199999999996,92.9" fill="none" stroke="var(--_line)" stroke-width="1" marker-end="url(#arrowhead)" />
<polyline class="edge" data-from="F" data-to="G" data-style="solid" data-arrow-start="false" data-arrow-end="true" points="356.05199999999996,129.8 356.05199999999996,177.8" fill="none" stroke="var(--_line)" stroke-width="1" marker-end="url(#arrowhead)" />
<g class="node" data-id="A" data-label="the interface" data-shape="rectangle">
  <rect x="83.582" y="8" width="113.827" height="36.900000000000006" rx="0" ry="0" fill="var(--_node-fill)" stroke="var(--_node-stroke)" stroke-width="0.75" />
  <text x="140.4955" y="26.450000000000003" text-anchor="middle" font-size="13" font-weight="500" fill="var(--_text)" dy="4.55">the interface</text>
</g>
<g class="node" data-id="B" data-label="a store method" data-shape="rectangle">
  <rect x="77.2835" y="92.9" width="126.424" height="36.900000000000006" rx="0" ry="0" fill="var(--_node-fill)" stroke="var(--_node-stroke)" stroke-width="0.75" />
  <text x="140.4955" y="111.35000000000001" text-anchor="middle" font-size="13" font-weight="500" fill="var(--_text)" dy="4.55">a store method</text>
</g>
<g class="node" data-id="C" data-label="injectUserSettingsPatch" data-shape="rectangle">
  <rect x="48.3845" y="177.8" width="184.22199999999998" height="36.900000000000006" rx="0" ry="0" fill="var(--_node-fill)" stroke="var(--_node-stroke)" stroke-width="0.75" />
  <text x="140.4955" y="196.25" text-anchor="middle" font-size="13" font-weight="500" fill="var(--_text)" dy="4.55">injectUserSettingsPatch</text>
</g>
<g class="node" data-id="D" data-label="POST api/v1/usersettings, action patch" data-shape="rectangle">
  <rect x="8" y="262.70000000000005" width="264.991" height="36.900000000000006" rx="0" ry="0" fill="var(--_node-fill)" stroke="var(--_node-stroke)" stroke-width="0.75" />
  <text x="140.4955" y="281.15000000000003" text-anchor="middle" font-size="13" font-weight="500" fill="var(--_text)" dy="4.55">POST api/v1/usersettings, action patch</text>
</g>
<g class="node" data-id="E" data-label="startup" data-shape="rectangle">
  <rect x="314.32899999999995" y="8" width="83.446" height="36.900000000000006" rx="0" ry="0" fill="var(--_node-fill)" stroke="var(--_node-stroke)" stroke-width="0.75" />
  <text x="356.05199999999996" y="26.450000000000003" text-anchor="middle" font-size="13" font-weight="500" fill="var(--_text)" dy="4.55">startup</text>
</g>
<g class="node" data-id="F" data-label="GET api/v1/usersettings, action load" data-shape="rectangle">
  <rect x="231.70749999999998" y="92.9" width="248.68899999999996" height="36.900000000000006" rx="0" ry="0" fill="var(--_node-fill)" stroke="var(--_node-stroke)" stroke-width="0.75" />
  <text x="356.05199999999996" y="111.35000000000001" text-anchor="middle" font-size="13" font-weight="500" fill="var(--_text)" dy="4.55">GET api/v1/usersettings, action load</text>
</g>
<g class="node" data-id="G" data-label="layered over the defaults" data-shape="rectangle">
  <rect x="262.8295" y="177.8" width="186.44499999999996" height="36.900000000000006" rx="0" ry="0" fill="var(--_node-fill)" stroke="var(--_node-stroke)" stroke-width="0.75" />
  <text x="356.05199999999996" y="196.25" text-anchor="middle" font-size="13" font-weight="500" fill="var(--_text)" dy="4.55">layered over the defaults</text>
</g>
</svg>`,chart:`flowchart TD
  A["the interface"] --> B["a store method"]
  B --> C["injectUserSettingsPatch"]
  C --> D["POST api/v1/usersettings, action patch"]
  E["startup"] --> F["GET api/v1/usersettings, action load"]
  F --> G["layered over the defaults"]`}),`
`,(0,n.jsx)(u,{type:{Where:{type:`the Sinequa user settings`,description:`api/v1/usersettings — load on startup, patch on every change. Nothing is stored in the browser: no localStorage, no sessionStorage, anywhere in this domain.`},Scope:{type:`per user AND per application`,description:`The application name is a query parameter on the read and is injected into the body of every write. Two SBAs on the same server therefore have entirely separate bookmarks.`},"What survives":{type:`a reload, another browser, another machine`,description:`It is server-side. What does not survive is a change of user — see below.`},"One write path":{type:`patch, never save`,description:`All six features go through the same helper, which only ever patches. A full save exists in the client API and nothing in the store calls it.`}}}),`
`,(0,n.jsxs)(t.p,{children:[(0,n.jsx)(t.strong,{children:`A change of user resets rather than inherits.`}),` Initialisation layers the fetched settings `,(0,n.jsx)(t.strong,{children:`over the
defaults`}),`, so a key the new user does not have goes back to empty instead of keeping the previous
user's value. That is deliberate: initialisation re-runs on every impersonation, and it is what makes
impersonation safe.`]}),`
`,(0,n.jsx)(t.h2,{id:`purging-everything`,children:`Purging everything`}),`
`,(0,n.jsx)(t.p,{children:`The user menu offers a reset, which calls the API's own reset — a full save of an empty object. There is
no partial purge and no expiry: nothing ages out on its own.`}),`
`,(0,n.jsx)(t.h2,{id:`pitfalls`,children:`Pitfalls`}),`
`,(0,n.jsx)(t.p,{children:`All three are variations of the same shape, and they are the reason this page comes first.`}),`
`,(0,n.jsxs)(i,{children:[(0,n.jsxs)(r,{title:`A success toast appears and nothing was written`,children:[(0,n.jsxs)(t.p,{children:[`The write is a `,(0,n.jsx)(t.strong,{children:`no-op before the first successful load`}),`. If loading the settings failed — a 401, a
network error — the patch logs a debug line and returns. It `,(0,n.jsx)(t.em,{children:`resolves`}),`, so the caller believes it wrote,
the local state updates, and the success notification fires.`]}),(0,n.jsx)(t.p,{children:`Nothing in the interface says otherwise. The value is simply gone on the next load.`})]}),(0,n.jsxs)(r,{title:`A green success and a red error appear side by side`,children:[(0,n.jsx)(t.p,{children:`Four places start the persistence promise without awaiting or catching it, then notify success
immediately — bookmarks, saved searches, and the saved-search popover twice.`}),(0,n.jsxs)(t.p,{children:[`So on a 500 the user sees `,(0,n.jsx)(t.strong,{children:`both`}),`. And on a 401 or a 404 — neither of which produces a toast at all,
see `,(0,n.jsx)(t.a,{href:`/mint/core/errors`,children:`Errors`}),` — they see `,(0,n.jsx)(t.strong,{children:`only the success`}),`, and the change is undone on reload.`]})]}),(0,n.jsxs)(r,{title:`A deletion reappears on reload, then vanishes on its own later`,children:[(0,n.jsxs)(t.p,{children:[`The remove paths splice the entry out of the state array `,(0,n.jsx)(t.strong,{children:`before`}),` awaiting the write. If the write
throws, the visible list is unchanged — but the state no longer holds the entry.`]}),(0,n.jsxs)(t.p,{children:[`The next `,(0,n.jsx)(t.em,{children:`successful`}),` write, for something else entirely, then persists that deletion. Applies to
bookmarks, collections and both kinds of saved search.`]})]}),(0,n.jsxs)(r,{title:`A failed write raises no toast at all`,children:[(0,n.jsx)(t.p,{children:`The notification rule is four statuses — 400, 403, 500, 503 — on both request channels. A 401 outside
impersonation, and any network failure without a status, produce nothing.`}),(0,n.jsx)(t.p,{children:`Which of those the user-settings endpoint actually returns when it refuses has not been established
here, so it is worth checking before relying on the user being told.`})]})]}),`
`,(0,n.jsx)(a,{type:`warn`,title:`Not verified here`,children:(0,n.jsxs)(t.p,{children:[`Whether the server's `,(0,n.jsx)(t.code,{children:`patch`}),` merges at the top level of keys — the client assumes it does, sending
`,(0,n.jsx)(t.code,{children:`{ bookmarks: [...] }`}),` and expecting recent searches to be untouched. Nothing in this repository proves
it. Confirm against the web service's documentation before relying on it.`]})}),`
`,(0,n.jsx)(t.h2,{id:`whats-next`,children:`What's next`}),`
`,(0,n.jsxs)(s,{children:[(0,n.jsx)(o,{title:`Bookmarks and collections`,href:`/mint/user-data/bookmarks-and-collections`,children:(0,n.jsx)(t.p,{children:`The two features most exposed to the pitfalls above.`})}),(0,n.jsx)(o,{title:`Saved and recent searches`,href:`/mint/user-data/saved-and-recent-searches`,children:(0,n.jsx)(t.p,{children:`Automatic versus deliberate, and what each one stores.`})}),(0,n.jsx)(o,{title:`Errors`,href:`/mint/core/errors`,children:(0,n.jsx)(t.p,{children:`Why only four statuses reach the user.`})})]})]})}function c(e={}){let{wrapper:t}=e.components||{};return t?(0,n.jsx)(t,{...e,children:(0,n.jsx)(s,{...e})}):s(e)}function l(e,t){throw Error(`Expected `+(t?`component`:`object`)+" `"+e+"` to be defined: you likely forgot to import, pass, or provide it.")}export{i as _markdown,c as default,r as frontmatter,a as structuredData,o as toc};