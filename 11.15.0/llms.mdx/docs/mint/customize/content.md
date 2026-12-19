# Customising (/mint/customize)



This section answers one question per topic: &#x2A;*can I change this without rebuilding?**

The answer is more often yes than people expect — and, in a few well-hidden places, a firm no that is
worth knowing before you spend a day looking.

## The short version [#the-short-version]

| You want to change                                       | Without a rebuild                                               |
| -------------------------------------------------------- | --------------------------------------------------------------- |
| Logos, the title prefix                                  | **yes** — the `general` JSON                                    |
| Which facets are offered, their labels, icons, placement | **yes** — the `filters` JSON                                    |
| Which result tabs exist                                  | **yes** — the query web service's tab search                    |
| Tab names, order, icons                                  | **yes** — the `routes` JSON                                     |
| Feature flags                                            | **yes** — `general.features`                                    |
| Translations of *admin-authored* labels                  | **yes** — the `syslang` inline format                           |
| Colours, radii, spacing, fonts                           | no — the token sheets                                           |
| Translations of application or library strings           | no — the i18n files                                             |
| **Any page outside `/search`**                           | **no** — see [Routes and tabs](/mint/customize/routes-and-tabs) |
| A sidebar entry, a keyboard shortcut                     | no — three separate files                                       |

<Callout title="There is a dialog that lists every flag">
  `Ctrl+Shift+F` opens a feature-flags dialog. It edits `general` **live in the store** — flags, feedback
  switches, logo URLs, converters — without a reload and without touching the JSON. Nothing is persisted to
  the server.

  The shortcut itself is unconditional; it is the **dialog** that gates its content, so a non-administrator
  who presses it gets an "admin only" notice rather than nothing.

  It is the fastest way to find out what a flag does, and the best entry point into this section. With one
  caveat: &#x2A;*three of its nineteen toggles control nothing at all.** `features.filters.homepage`,
  `features.allowChatDrawer` and `features.editablepartition` have no reader anywhere — the last one is
  especially misleading, because the gate that looks like its reader takes a similarly-named field from the
  *principal*, which is server state.
</Callout>

## Search and agent modes [#search-and-agent-modes]

Mint shows the search, the agent (chat), or both. Without any flag the rule is automatic: if an agent is
configured in the `agents` JSON **and** the licence allows it (`features.isAvailable.agentStore`), Mint
runs in *agent* mode (chat and workspaces; no search, history or collections). Otherwise it runs in
*search* mode (search, history and collections; no chat or workspaces).

Five keys of `general.features` override that rule. A flag set to `true` or `false` wins over the licence
and the other JSONs; an absent flag leaves the automatic rule in charge.

| Flag                | Effect                                                                                                                  | When absent                |
| ------------------- | ----------------------------------------------------------------------------------------------------------------------- | -------------------------- |
| `allowSearch`       | Shows (`true`) or hides (`false`) the search, new search, history and collections                                       | shown when the chat is not |
| `allowAgent`        | Shows or hides the agent (chat)                                                                                         | shown in agent mode        |
| `allowWorkspaces`   | Shows or hides the workspaces                                                                                           | shown in agent mode        |
| `allowAgentBuilder` | Must be `true` (and the licence must allow it) for the Agent Builder to show; it cannot force it on without the licence | `false`                    |
| `agentHome`         | When both the search and the agent are shown, `/` opens the agent instead of the search                                 | `/` opens the search       |

What `/` displays for a few `general.features` values:

| `general.features`                                               | `/`             | Search home page |
| ---------------------------------------------------------------- | --------------- | ---------------- |
| `{ "allowSearch": true, "allowAgent": true }`                    | search          | `/`              |
| `{ "allowSearch": true, "allowAgent": true, "agentHome": true }` | agent (`/chat`) | `/home`          |
| `{ "allowSearch": false, "allowAgent": true }`                   | agent (`/chat`) | none             |
| `{ "allowAgent": false, "agentHome": true }`                     | search          | `/`              |

Two guard rails keep the application from ending up with no home page: the search is always shown when the
chat is not, and `agentHome` is ignored while the agent is unavailable. With `agentHome`, the "New search"
entry of the sidebar and its shortcut lead to `/home`.

The source of truth is `AppModeService` (`src/core/app-mode.service.ts`); the routes only ask it through
guards.

## Where the files live [#where-the-files-live]

All six customisation files resolve the same way — a side file of that name first, then the key of the
same name inside the application's own blob. `routes` implements that rule in its own code rather than
the shared resolver, which is why it is the one matched **case-sensitively**.

The full inventory, key by key, with which ones have readers, is
[Admin JSON files](/mint/reference/admin-json-files). Read that before writing one.

<Cards>
  <Card title="Branding" href="/mint/customize/branding">
    Logos and the title from the administration; colours, fonts and the sidebar from the token sheets.
  </Card>

  <Card title="Routes and tabs" href="/mint/customize/routes-and-tabs">
    What the `routes` JSON really controls — and the categorical limit that surprises everyone.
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
