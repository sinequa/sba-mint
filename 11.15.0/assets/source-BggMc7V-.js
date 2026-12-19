import{r as e}from"./rolldown-runtime-XKyaHtl9.js";import{t}from"./jsx-runtime-LKYXHABd.js";var n=e(t()),r={title:`Customising`,description:`What you can change in the Sinequa administration without rebuilding, what needs a code change, and the dialog that shows you every feature flag at once.`,icon:`SlidersHorizontal`},i=`

This section answers one question per topic: &#x2A;*can I change this without rebuilding?**

The answer is more often yes than people expect — and, in a few well-hidden places, a firm no that is
worth knowing before you spend a day looking.

## The short version [#the-short-version]

| You want to change                                       | Without a rebuild                                               |
| -------------------------------------------------------- | --------------------------------------------------------------- |
| Logos, the title prefix                                  | **yes** — the \`general\` JSON                                    |
| Which facets are offered, their labels, icons, placement | **yes** — the \`filters\` JSON                                    |
| Which result tabs exist                                  | **yes** — the query web service's tab search                    |
| Tab names, order, icons                                  | **yes** — the \`routes\` JSON                                     |
| Feature flags                                            | **yes** — \`general.features\`                                    |
| Translations of *admin-authored* labels                  | **yes** — the \`syslang\` inline format                           |
| Colours, radii, spacing, fonts                           | no — the token sheets                                           |
| Translations of application or library strings           | no — the i18n files                                             |
| **Any page outside \`/search\`**                           | **no** — see [Routes and tabs](/mint/customize/routes-and-tabs) |
| A sidebar entry, a keyboard shortcut                     | no — three separate files                                       |

<Callout title="There is a dialog that lists every flag">
  \`Ctrl+Shift+F\` opens a feature-flags dialog. It edits \`general\` **live in the store** — flags, feedback
  switches, logo URLs, converters — without a reload and without touching the JSON. Nothing is persisted to
  the server.

  The shortcut itself is unconditional; it is the **dialog** that gates its content, so a non-administrator
  who presses it gets an "admin only" notice rather than nothing.

  It is the fastest way to find out what a flag does, and the best entry point into this section. With one
  caveat: &#x2A;*three of its nineteen toggles control nothing at all.** \`features.filters.homepage\`,
  \`features.allowChatDrawer\` and \`features.editablepartition\` have no reader anywhere — the last one is
  especially misleading, because the gate that looks like its reader takes a similarly-named field from the
  *principal*, which is server state.
</Callout>

## Search and agent modes [#search-and-agent-modes]

Mint shows the search, the agent (chat), or both. Without any flag the rule is automatic: if an agent is
configured in the \`agents\` JSON **and** the licence allows it (\`features.isAvailable.agentStore\`), Mint
runs in *agent* mode (chat and workspaces; no search, history or collections). Otherwise it runs in
*search* mode (search, history and collections; no chat or workspaces).

Five keys of \`general.features\` override that rule. A flag set to \`true\` or \`false\` wins over the licence
and the other JSONs; an absent flag leaves the automatic rule in charge.

| Flag                | Effect                                                                                                                  | When absent                |
| ------------------- | ----------------------------------------------------------------------------------------------------------------------- | -------------------------- |
| \`allowSearch\`       | Shows (\`true\`) or hides (\`false\`) the search, new search, history and collections                                       | shown when the chat is not |
| \`allowAgent\`        | Shows or hides the agent (chat)                                                                                         | shown in agent mode        |
| \`allowWorkspaces\`   | Shows or hides the workspaces                                                                                           | shown in agent mode        |
| \`allowAgentBuilder\` | Must be \`true\` (and the licence must allow it) for the Agent Builder to show; it cannot force it on without the licence | \`false\`                    |
| \`agentHome\`         | When both the search and the agent are shown, \`/\` opens the agent instead of the search                                 | \`/\` opens the search       |

What \`/\` displays for a few \`general.features\` values:

| \`general.features\`                                               | \`/\`             | Search home page |
| ---------------------------------------------------------------- | --------------- | ---------------- |
| \`{ "allowSearch": true, "allowAgent": true }\`                    | search          | \`/\`              |
| \`{ "allowSearch": true, "allowAgent": true, "agentHome": true }\` | agent (\`/chat\`) | \`/home\`          |
| \`{ "allowSearch": false, "allowAgent": true }\`                   | agent (\`/chat\`) | none             |
| \`{ "allowAgent": false, "agentHome": true }\`                     | search          | \`/\`              |

Two guard rails keep the application from ending up with no home page: the search is always shown when the
chat is not, and \`agentHome\` is ignored while the agent is unavailable. With \`agentHome\`, the "New search"
entry of the sidebar and its shortcut lead to \`/home\`.

The source of truth is \`AppModeService\` (\`src/core/app-mode.service.ts\`); the routes only ask it through
guards.

## Where the files live [#where-the-files-live]

All six customisation files resolve the same way — a side file of that name first, then the key of the
same name inside the application's own blob. \`routes\` implements that rule in its own code rather than
the shared resolver, which is why it is the one matched **case-sensitively**.

The full inventory, key by key, with which ones have readers, is
[Admin JSON files](/mint/reference/admin-json-files). Read that before writing one.

<Cards>
  <Card title="Branding" href="/mint/customize/branding">
    Logos and the title from the administration; colours, fonts and the sidebar from the token sheets.
  </Card>

  <Card title="Routes and tabs" href="/mint/customize/routes-and-tabs">
    What the \`routes\` JSON really controls — and the categorical limit that surprises everyone.
  </Card>

  <Card title="Translations" href="/mint/customize/translations">
    Three languages, forty-eight scopes, and the override mechanism for library strings.
  </Card>

  <Card title="Adding a page" href="/mint/customize/adding-a-page">
    The seven files a page with a sidebar entry and a shortcut actually touches.
  </Card>

  <Card title="Filters and facets" href="/mint/search/filters-and-facets">
    Covered with the search page rather than duplicated here — it is the same mechanism seen from the
    user's side.
  </Card>
</Cards>
`,a={contents:[{heading:void 0,content:`This section answers one question per topic: &#x2A;*can I change this without rebuilding?**`},{heading:void 0,content:`The answer is more often yes than people expect — and, in a few well-hidden places, a firm no that is
worth knowing before you spend a day looking.`},{heading:`the-short-version`,content:`You want to change`},{heading:`the-short-version`,content:`Without a rebuild`},{heading:`the-short-version`,content:`Logos, the title prefix`},{heading:`the-short-version`,content:"**yes** — the `general` JSON"},{heading:`the-short-version`,content:`Which facets are offered, their labels, icons, placement`},{heading:`the-short-version`,content:"**yes** — the `filters` JSON"},{heading:`the-short-version`,content:`Which result tabs exist`},{heading:`the-short-version`,content:`**yes** — the query web service's tab search`},{heading:`the-short-version`,content:`Tab names, order, icons`},{heading:`the-short-version`,content:"**yes** — the `routes` JSON"},{heading:`the-short-version`,content:`Feature flags`},{heading:`the-short-version`,content:"**yes** — `general.features`"},{heading:`the-short-version`,content:`Translations of *admin-authored* labels`},{heading:`the-short-version`,content:"**yes** — the `syslang` inline format"},{heading:`the-short-version`,content:`Colours, radii, spacing, fonts`},{heading:`the-short-version`,content:`no — the token sheets`},{heading:`the-short-version`,content:`Translations of application or library strings`},{heading:`the-short-version`,content:`no — the i18n files`},{heading:`the-short-version`,content:"**Any page outside `/search`**"},{heading:`the-short-version`,content:`**no** — see Routes and tabs`},{heading:`the-short-version`,content:`A sidebar entry, a keyboard shortcut`},{heading:`the-short-version`,content:`no — three separate files`},{heading:`the-short-version`,content:"`Ctrl+Shift+F` opens a feature-flags dialog. It edits `general` **live in the store** — flags, feedback\nswitches, logo URLs, converters — without a reload and without touching the JSON. Nothing is persisted to\nthe server."},{heading:`the-short-version`,content:`The shortcut itself is unconditional; it is the **dialog** that gates its content, so a non-administrator
who presses it gets an "admin only" notice rather than nothing.`},{heading:`the-short-version`,content:"It is the fastest way to find out what a flag does, and the best entry point into this section. With one\ncaveat: &#x2A;*three of its nineteen toggles control nothing at all.** `features.filters.homepage`,\n`features.allowChatDrawer` and `features.editablepartition` have no reader anywhere — the last one is\nespecially misleading, because the gate that looks like its reader takes a similarly-named field from the\n*principal*, which is server state."},{heading:`search-and-agent-modes`,content:"Mint shows the search, the agent (chat), or both. Without any flag the rule is automatic: if an agent is\nconfigured in the `agents` JSON **and** the licence allows it (`features.isAvailable.agentStore`), Mint\nruns in *agent* mode (chat and workspaces; no search, history or collections). Otherwise it runs in\n*search* mode (search, history and collections; no chat or workspaces)."},{heading:`search-and-agent-modes`,content:"Five keys of `general.features` override that rule. A flag set to `true` or `false` wins over the licence\nand the other JSONs; an absent flag leaves the automatic rule in charge."},{heading:`search-and-agent-modes`,content:`Flag`},{heading:`search-and-agent-modes`,content:`Effect`},{heading:`search-and-agent-modes`,content:`When absent`},{heading:`search-and-agent-modes`,content:"`allowSearch`"},{heading:`search-and-agent-modes`,content:"Shows (`true`) or hides (`false`) the search, new search, history and collections"},{heading:`search-and-agent-modes`,content:`shown when the chat is not`},{heading:`search-and-agent-modes`,content:"`allowAgent`"},{heading:`search-and-agent-modes`,content:`Shows or hides the agent (chat)`},{heading:`search-and-agent-modes`,content:`shown in agent mode`},{heading:`search-and-agent-modes`,content:"`allowWorkspaces`"},{heading:`search-and-agent-modes`,content:`Shows or hides the workspaces`},{heading:`search-and-agent-modes`,content:`shown in agent mode`},{heading:`search-and-agent-modes`,content:"`allowAgentBuilder`"},{heading:`search-and-agent-modes`,content:"Must be `true` (and the licence must allow it) for the Agent Builder to show; it cannot force it on without the licence"},{heading:`search-and-agent-modes`,content:"`false`"},{heading:`search-and-agent-modes`,content:"`agentHome`"},{heading:`search-and-agent-modes`,content:"When both the search and the agent are shown, `/` opens the agent instead of the search"},{heading:`search-and-agent-modes`,content:"`/` opens the search"},{heading:`search-and-agent-modes`,content:"What `/` displays for a few `general.features` values:"},{heading:`search-and-agent-modes`,content:"`general.features`"},{heading:`search-and-agent-modes`,content:"`/`"},{heading:`search-and-agent-modes`,content:`Search home page`},{heading:`search-and-agent-modes`,content:'`{ "allowSearch": true, "allowAgent": true }`'},{heading:`search-and-agent-modes`,content:`search`},{heading:`search-and-agent-modes`,content:"`/`"},{heading:`search-and-agent-modes`,content:'`{ "allowSearch": true, "allowAgent": true, "agentHome": true }`'},{heading:`search-and-agent-modes`,content:"agent (`/chat`)"},{heading:`search-and-agent-modes`,content:"`/home`"},{heading:`search-and-agent-modes`,content:'`{ "allowSearch": false, "allowAgent": true }`'},{heading:`search-and-agent-modes`,content:"agent (`/chat`)"},{heading:`search-and-agent-modes`,content:`none`},{heading:`search-and-agent-modes`,content:'`{ "allowAgent": false, "agentHome": true }`'},{heading:`search-and-agent-modes`,content:`search`},{heading:`search-and-agent-modes`,content:"`/`"},{heading:`search-and-agent-modes`,content:'Two guard rails keep the application from ending up with no home page: the search is always shown when the\nchat is not, and `agentHome` is ignored while the agent is unavailable. With `agentHome`, the "New search"\nentry of the sidebar and its shortcut lead to `/home`.'},{heading:`search-and-agent-modes`,content:"The source of truth is `AppModeService` (`src/core/app-mode.service.ts`); the routes only ask it through\nguards."},{heading:`where-the-files-live`,content:`All six customisation files resolve the same way — a side file of that name first, then the key of the
same name inside the application's own blob. \`routes\` implements that rule in its own code rather than
the shared resolver, which is why it is the one matched **case-sensitively**.`},{heading:`where-the-files-live`,content:`The full inventory, key by key, with which ones have readers, is
Admin JSON files. Read that before writing one.`},{heading:`where-the-files-live`,content:`Logos and the title from the administration; colours, fonts and the sidebar from the token sheets.`},{heading:`where-the-files-live`,content:"What the `routes` JSON really controls — and the categorical limit that surprises everyone."},{heading:`where-the-files-live`,content:`Three languages, forty-eight scopes, and the override mechanism for library strings.`},{heading:`where-the-files-live`,content:`The seven files a page with a sidebar entry and a shortcut actually touches.`},{heading:`where-the-files-live`,content:`Covered with the search page rather than duplicated here — it is the same mechanism seen from the
user's side.`}],headings:[{id:`the-short-version`,content:`The short version`},{id:`search-and-agent-modes`,content:`Search and agent modes`},{id:`where-the-files-live`,content:`Where the files live`}]},o=[{depth:2,url:`#the-short-version`,title:(0,n.jsx)(n.Fragment,{children:`The short version`})},{depth:2,url:`#search-and-agent-modes`,title:(0,n.jsx)(n.Fragment,{children:`Search and agent modes`})},{depth:2,url:`#where-the-files-live`,title:(0,n.jsx)(n.Fragment,{children:`Where the files live`})}];function s(e){let t={a:`a`,code:`code`,em:`em`,h2:`h2`,p:`p`,strong:`strong`,table:`table`,tbody:`tbody`,td:`td`,th:`th`,thead:`thead`,tr:`tr`,...e.components},{Callout:r,Card:i,Cards:a}=t;return r||l(`Callout`,!0),i||l(`Card`,!0),a||l(`Cards`,!0),(0,n.jsxs)(n.Fragment,{children:[(0,n.jsxs)(t.p,{children:[`This section answers one question per topic: `,(0,n.jsx)(t.strong,{children:`can I change this without rebuilding?`})]}),`
`,(0,n.jsx)(t.p,{children:`The answer is more often yes than people expect — and, in a few well-hidden places, a firm no that is
worth knowing before you spend a day looking.`}),`
`,(0,n.jsx)(t.h2,{id:`the-short-version`,children:`The short version`}),`
`,(0,n.jsxs)(t.table,{children:[(0,n.jsx)(t.thead,{children:(0,n.jsxs)(t.tr,{children:[(0,n.jsx)(t.th,{children:`You want to change`}),(0,n.jsx)(t.th,{children:`Without a rebuild`})]})}),(0,n.jsxs)(t.tbody,{children:[(0,n.jsxs)(t.tr,{children:[(0,n.jsx)(t.td,{children:`Logos, the title prefix`}),(0,n.jsxs)(t.td,{children:[(0,n.jsx)(t.strong,{children:`yes`}),` — the `,(0,n.jsx)(t.code,{children:`general`}),` JSON`]})]}),(0,n.jsxs)(t.tr,{children:[(0,n.jsx)(t.td,{children:`Which facets are offered, their labels, icons, placement`}),(0,n.jsxs)(t.td,{children:[(0,n.jsx)(t.strong,{children:`yes`}),` — the `,(0,n.jsx)(t.code,{children:`filters`}),` JSON`]})]}),(0,n.jsxs)(t.tr,{children:[(0,n.jsx)(t.td,{children:`Which result tabs exist`}),(0,n.jsxs)(t.td,{children:[(0,n.jsx)(t.strong,{children:`yes`}),` — the query web service's tab search`]})]}),(0,n.jsxs)(t.tr,{children:[(0,n.jsx)(t.td,{children:`Tab names, order, icons`}),(0,n.jsxs)(t.td,{children:[(0,n.jsx)(t.strong,{children:`yes`}),` — the `,(0,n.jsx)(t.code,{children:`routes`}),` JSON`]})]}),(0,n.jsxs)(t.tr,{children:[(0,n.jsx)(t.td,{children:`Feature flags`}),(0,n.jsxs)(t.td,{children:[(0,n.jsx)(t.strong,{children:`yes`}),` — `,(0,n.jsx)(t.code,{children:`general.features`})]})]}),(0,n.jsxs)(t.tr,{children:[(0,n.jsxs)(t.td,{children:[`Translations of `,(0,n.jsx)(t.em,{children:`admin-authored`}),` labels`]}),(0,n.jsxs)(t.td,{children:[(0,n.jsx)(t.strong,{children:`yes`}),` — the `,(0,n.jsx)(t.code,{children:`syslang`}),` inline format`]})]}),(0,n.jsxs)(t.tr,{children:[(0,n.jsx)(t.td,{children:`Colours, radii, spacing, fonts`}),(0,n.jsx)(t.td,{children:`no — the token sheets`})]}),(0,n.jsxs)(t.tr,{children:[(0,n.jsx)(t.td,{children:`Translations of application or library strings`}),(0,n.jsx)(t.td,{children:`no — the i18n files`})]}),(0,n.jsxs)(t.tr,{children:[(0,n.jsx)(t.td,{children:(0,n.jsxs)(t.strong,{children:[`Any page outside `,(0,n.jsx)(t.code,{children:`/search`})]})}),(0,n.jsxs)(t.td,{children:[(0,n.jsx)(t.strong,{children:`no`}),` — see `,(0,n.jsx)(t.a,{href:`/mint/customize/routes-and-tabs`,children:`Routes and tabs`})]})]}),(0,n.jsxs)(t.tr,{children:[(0,n.jsx)(t.td,{children:`A sidebar entry, a keyboard shortcut`}),(0,n.jsx)(t.td,{children:`no — three separate files`})]})]})]}),`
`,(0,n.jsxs)(r,{title:`There is a dialog that lists every flag`,children:[(0,n.jsxs)(t.p,{children:[(0,n.jsx)(t.code,{children:`Ctrl+Shift+F`}),` opens a feature-flags dialog. It edits `,(0,n.jsx)(t.code,{children:`general`}),` `,(0,n.jsx)(t.strong,{children:`live in the store`}),` — flags, feedback
switches, logo URLs, converters — without a reload and without touching the JSON. Nothing is persisted to
the server.`]}),(0,n.jsxs)(t.p,{children:[`The shortcut itself is unconditional; it is the `,(0,n.jsx)(t.strong,{children:`dialog`}),` that gates its content, so a non-administrator
who presses it gets an "admin only" notice rather than nothing.`]}),(0,n.jsxs)(t.p,{children:[`It is the fastest way to find out what a flag does, and the best entry point into this section. With one
caveat: `,(0,n.jsx)(t.strong,{children:`three of its nineteen toggles control nothing at all.`}),` `,(0,n.jsx)(t.code,{children:`features.filters.homepage`}),`,
`,(0,n.jsx)(t.code,{children:`features.allowChatDrawer`}),` and `,(0,n.jsx)(t.code,{children:`features.editablepartition`}),` have no reader anywhere — the last one is
especially misleading, because the gate that looks like its reader takes a similarly-named field from the
`,(0,n.jsx)(t.em,{children:`principal`}),`, which is server state.`]})]}),`
`,(0,n.jsx)(t.h2,{id:`search-and-agent-modes`,children:`Search and agent modes`}),`
`,(0,n.jsxs)(t.p,{children:[`Mint shows the search, the agent (chat), or both. Without any flag the rule is automatic: if an agent is
configured in the `,(0,n.jsx)(t.code,{children:`agents`}),` JSON `,(0,n.jsx)(t.strong,{children:`and`}),` the licence allows it (`,(0,n.jsx)(t.code,{children:`features.isAvailable.agentStore`}),`), Mint
runs in `,(0,n.jsx)(t.em,{children:`agent`}),` mode (chat and workspaces; no search, history or collections). Otherwise it runs in
`,(0,n.jsx)(t.em,{children:`search`}),` mode (search, history and collections; no chat or workspaces).`]}),`
`,(0,n.jsxs)(t.p,{children:[`Five keys of `,(0,n.jsx)(t.code,{children:`general.features`}),` override that rule. A flag set to `,(0,n.jsx)(t.code,{children:`true`}),` or `,(0,n.jsx)(t.code,{children:`false`}),` wins over the licence
and the other JSONs; an absent flag leaves the automatic rule in charge.`]}),`
`,(0,n.jsxs)(t.table,{children:[(0,n.jsx)(t.thead,{children:(0,n.jsxs)(t.tr,{children:[(0,n.jsx)(t.th,{children:`Flag`}),(0,n.jsx)(t.th,{children:`Effect`}),(0,n.jsx)(t.th,{children:`When absent`})]})}),(0,n.jsxs)(t.tbody,{children:[(0,n.jsxs)(t.tr,{children:[(0,n.jsx)(t.td,{children:(0,n.jsx)(t.code,{children:`allowSearch`})}),(0,n.jsxs)(t.td,{children:[`Shows (`,(0,n.jsx)(t.code,{children:`true`}),`) or hides (`,(0,n.jsx)(t.code,{children:`false`}),`) the search, new search, history and collections`]}),(0,n.jsx)(t.td,{children:`shown when the chat is not`})]}),(0,n.jsxs)(t.tr,{children:[(0,n.jsx)(t.td,{children:(0,n.jsx)(t.code,{children:`allowAgent`})}),(0,n.jsx)(t.td,{children:`Shows or hides the agent (chat)`}),(0,n.jsx)(t.td,{children:`shown in agent mode`})]}),(0,n.jsxs)(t.tr,{children:[(0,n.jsx)(t.td,{children:(0,n.jsx)(t.code,{children:`allowWorkspaces`})}),(0,n.jsx)(t.td,{children:`Shows or hides the workspaces`}),(0,n.jsx)(t.td,{children:`shown in agent mode`})]}),(0,n.jsxs)(t.tr,{children:[(0,n.jsx)(t.td,{children:(0,n.jsx)(t.code,{children:`allowAgentBuilder`})}),(0,n.jsxs)(t.td,{children:[`Must be `,(0,n.jsx)(t.code,{children:`true`}),` (and the licence must allow it) for the Agent Builder to show; it cannot force it on without the licence`]}),(0,n.jsx)(t.td,{children:(0,n.jsx)(t.code,{children:`false`})})]}),(0,n.jsxs)(t.tr,{children:[(0,n.jsx)(t.td,{children:(0,n.jsx)(t.code,{children:`agentHome`})}),(0,n.jsxs)(t.td,{children:[`When both the search and the agent are shown, `,(0,n.jsx)(t.code,{children:`/`}),` opens the agent instead of the search`]}),(0,n.jsxs)(t.td,{children:[(0,n.jsx)(t.code,{children:`/`}),` opens the search`]})]})]})]}),`
`,(0,n.jsxs)(t.p,{children:[`What `,(0,n.jsx)(t.code,{children:`/`}),` displays for a few `,(0,n.jsx)(t.code,{children:`general.features`}),` values:`]}),`
`,(0,n.jsxs)(t.table,{children:[(0,n.jsx)(t.thead,{children:(0,n.jsxs)(t.tr,{children:[(0,n.jsx)(t.th,{children:(0,n.jsx)(t.code,{children:`general.features`})}),(0,n.jsx)(t.th,{children:(0,n.jsx)(t.code,{children:`/`})}),(0,n.jsx)(t.th,{children:`Search home page`})]})}),(0,n.jsxs)(t.tbody,{children:[(0,n.jsxs)(t.tr,{children:[(0,n.jsx)(t.td,{children:(0,n.jsx)(t.code,{children:`{ "allowSearch": true, "allowAgent": true }`})}),(0,n.jsx)(t.td,{children:`search`}),(0,n.jsx)(t.td,{children:(0,n.jsx)(t.code,{children:`/`})})]}),(0,n.jsxs)(t.tr,{children:[(0,n.jsx)(t.td,{children:(0,n.jsx)(t.code,{children:`{ "allowSearch": true, "allowAgent": true, "agentHome": true }`})}),(0,n.jsxs)(t.td,{children:[`agent (`,(0,n.jsx)(t.code,{children:`/chat`}),`)`]}),(0,n.jsx)(t.td,{children:(0,n.jsx)(t.code,{children:`/home`})})]}),(0,n.jsxs)(t.tr,{children:[(0,n.jsx)(t.td,{children:(0,n.jsx)(t.code,{children:`{ "allowSearch": false, "allowAgent": true }`})}),(0,n.jsxs)(t.td,{children:[`agent (`,(0,n.jsx)(t.code,{children:`/chat`}),`)`]}),(0,n.jsx)(t.td,{children:`none`})]}),(0,n.jsxs)(t.tr,{children:[(0,n.jsx)(t.td,{children:(0,n.jsx)(t.code,{children:`{ "allowAgent": false, "agentHome": true }`})}),(0,n.jsx)(t.td,{children:`search`}),(0,n.jsx)(t.td,{children:(0,n.jsx)(t.code,{children:`/`})})]})]})]}),`
`,(0,n.jsxs)(t.p,{children:[`Two guard rails keep the application from ending up with no home page: the search is always shown when the
chat is not, and `,(0,n.jsx)(t.code,{children:`agentHome`}),` is ignored while the agent is unavailable. With `,(0,n.jsx)(t.code,{children:`agentHome`}),`, the "New search"
entry of the sidebar and its shortcut lead to `,(0,n.jsx)(t.code,{children:`/home`}),`.`]}),`
`,(0,n.jsxs)(t.p,{children:[`The source of truth is `,(0,n.jsx)(t.code,{children:`AppModeService`}),` (`,(0,n.jsx)(t.code,{children:`src/core/app-mode.service.ts`}),`); the routes only ask it through
guards.`]}),`
`,(0,n.jsx)(t.h2,{id:`where-the-files-live`,children:`Where the files live`}),`
`,(0,n.jsxs)(t.p,{children:[`All six customisation files resolve the same way — a side file of that name first, then the key of the
same name inside the application's own blob. `,(0,n.jsx)(t.code,{children:`routes`}),` implements that rule in its own code rather than
the shared resolver, which is why it is the one matched `,(0,n.jsx)(t.strong,{children:`case-sensitively`}),`.`]}),`
`,(0,n.jsxs)(t.p,{children:[`The full inventory, key by key, with which ones have readers, is
`,(0,n.jsx)(t.a,{href:`/mint/reference/admin-json-files`,children:`Admin JSON files`}),`. Read that before writing one.`]}),`
`,(0,n.jsxs)(a,{children:[(0,n.jsx)(i,{title:`Branding`,href:`/mint/customize/branding`,children:(0,n.jsx)(t.p,{children:`Logos and the title from the administration; colours, fonts and the sidebar from the token sheets.`})}),(0,n.jsx)(i,{title:`Routes and tabs`,href:`/mint/customize/routes-and-tabs`,children:(0,n.jsxs)(t.p,{children:[`What the `,(0,n.jsx)(t.code,{children:`routes`}),` JSON really controls — and the categorical limit that surprises everyone.`]})}),(0,n.jsx)(i,{title:`Translations`,href:`/mint/customize/translations`,children:(0,n.jsx)(t.p,{children:`Three languages, forty-eight scopes, and the override mechanism for library strings.`})}),(0,n.jsx)(i,{title:`Adding a page`,href:`/mint/customize/adding-a-page`,children:(0,n.jsx)(t.p,{children:`The seven files a page with a sidebar entry and a shortcut actually touches.`})}),(0,n.jsx)(i,{title:`Filters and facets`,href:`/mint/search/filters-and-facets`,children:(0,n.jsx)(t.p,{children:`Covered with the search page rather than duplicated here — it is the same mechanism seen from the
user's side.`})})]})]})}function c(e={}){let{wrapper:t}=e.components||{};return t?(0,n.jsx)(t,{...e,children:(0,n.jsx)(s,{...e})}):s(e)}function l(e,t){throw Error(`Expected `+(t?`component`:`object`)+" `"+e+"` to be defined: you likely forgot to import, pass, or provide it.")}export{i as _markdown,c as default,r as frontmatter,a as structuredData,o as toc};