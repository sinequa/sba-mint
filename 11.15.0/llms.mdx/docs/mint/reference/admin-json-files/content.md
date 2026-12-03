# Admin JSON files (/mint/reference/admin-json-files)



Six JSON files, edited in the Sinequa administration, no rebuild. Five are resolved by one shared helper
with a closed list of names; `routes` resolves in its own code, and that is where the first trap lives.

## The six files [#the-six-files]

<Callout title="Two places, one fallback order">
  The resolver looks first for a **side file** with that name, then falls back to the key of the same name
  inside the application's own customisation blob. An empty object counts as absent, so a `{}` side file
  falls through to the blob rather than overriding it with nothing.

  **All six work that way**, `routes` included — it just implements its own copy of the rule, in the route
  builder rather than in the shared resolver. Which is where its one real difference comes from: see the
  case-sensitivity warning below.

  The genuine exception is `agents`, and it is not the file — it is the reader. See below.
</Callout>

| File         | Type                               | What is read                                                                                                                                                                                     |
| ------------ | ---------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| `filters`    | `CFilter[]`                        | `name`, `column`, `icon`, `display`, `searchable`, `expandedLevel`, `hidden`, `homepage`, `position`, `items[]` — **all ten have readers**                                                       |
| `general`    | inline                             | `name`, `logo.{alt, light/dark.{small, large, sidebar}}`, `features.*`, `converters[]`, `feedback.{like, dislike, content, ui, lang, other}`                                                     |
| `sources`    | `CSources`                         | `collection.*`, `source.*`, `connector.*`, each `{ iconClass, iconPath }` — **plus an undeclared array form**, `[{ name, icon }]`, which the code handles and the type does not                  |
| `assistants` | `Record<string, AssistantDetails>` | **Nothing in Mint reads it any more** — the assistant is no longer shipped ([Reintegrate the assistant](/mint/integration/reintegrate-assistant)). The type remains in `@sinequa/atomic-angular` |
| `agents`     | `Record<string, …>`                | read by the agent library through its own helper — see below                                                                                                                                     |
| `routes`     | **untyped**                        | `path`, `wsName`, `wsQueryTab`, `display`, `icon`                                                                                                                                                |

<Callout type="warn" title="Three inconsistencies that cost an afternoon each">
  **`routes` is matched case-sensitively.** The other five lower-case the stored name before comparing, so
  `Filters` and `FILTERS` both work. `routes` — which resolves in its own code rather than the shared
  resolver — compares with a strict equality against the lowercase literal, so a side file named `Routes`
  in the administration **silently does nothing** and falls through to the blob.

  **`agents` does not get the fallback — because of who reads it.** The shared resolver does offer it, but
  the agent library does not use the shared resolver: it asks for the named JSON directly, through a helper
  that looks only at side files. So the agent configuration must be a side file named `agents`; a key
  inside the main blob is never seen.

  **`features` is not a root key.** Every reader — fourteen in Mint, ten in the library — goes through
  `general.features`. `features` at the top level of the application blob is typed and read by nobody.

  The flags that choose which of the search and the agent is shown — `allowSearch`, `allowAgent`,
  `allowWorkspaces`, `allowAgentBuilder` and `agentHome` — are described in
  [Search and agent modes](/mint/customize#search-and-agent-modes).
</Callout>

## What the `routes` file produces [#what-the-routes-file-produces]

`routes` is the one file whose effect is structural: it feeds the router. Which is why the route `data`
keys are documented here rather than on their own page — three of the five are only ever written by this
file.

| `data` key   | Written by                                                                                        | Read by                                                                      |
| ------------ | ------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------- |
| `queryName`  | a **resolver** on the home page (`/`) and `/search/**`; static data on library-generated children | the filters, the query store, the tab links, `search.component`              |
| `display`    | `routes.ts`, and the library for generated tabs                                                   | the **site map** — the presence of the key is the opt-in — and the tab label |
| `wsQueryTab` | **only** the `routes` JSON                                                                        | the tab count lookup and the tab link                                        |
| `icon`       | **only** the `routes` JSON                                                                        | the tab icon, and the tab's minimum width                                    |
| `reuse`      | no route sets it by default (it was `/assistant`)                                                 | `CustomReuseStrategy`                                                        |

Two things the type does not tell you. **`reuse` is load-bearing and undeclared** — it reaches `data&#x60;
through the index signature, so the four documented keys are an incomplete inventory of their own file.
And **`queryName` arrives through a resolver**, which Angular merges *over* static `data` of the same
name; that resolver ignores the route entirely and returns the default query. A hand-written
`data.queryName` on one of those routes would be silently overwritten.

## Declared and read by nobody [#declared-and-read-by-nobody]

Six entries. They are typed, they autocomplete, and setting them does nothing.

<TypeTable
  type="{
  &#x22;tabs.<name>.filters&#x22;: {
    type: &#x22;string[]&#x22;,
    description:
      &#x22;Reads like a way to give each tab its own facets. Nothing consumes it — searched across atomic, atomic-angular, agent and this repository. The facet set per tab is a server setting.&#x22;
  },
  &#x22;tabs.<name>.overviews.<n>.minRelevance&#x22;: {
    type: &#x22;number&#x22;,
    description: &#x22;The sibling of the above, and equally dead. The whole tabs branch of the type has no reader.&#x22;
  },
  &#x22;features (root level)&#x22;: {
    type: &#x22;CFeatures&#x22;,
    description: &#x22;Every reader goes through general.features instead.&#x22;
  },
  &#x22;features.editablepartition&#x22;: {
    type: &#x22;boolean&#x22;,
    description:
      &#x22;Appears only in the toggle catalogue an admin editor renders. The gate that looks like its reader takes editablePartition — different casing — from the principal, i.e. from server-side state.&#x22;
  },
  &#x22;features.allowChatDrawer&#x22;: {
    type: &#x22;boolean&#x22;,
    description: &#x22;In the toggle catalogue and nowhere else.&#x22;
  },
  &#x22;features.filters.homepage&#x22;: {
    type: &#x22;boolean&#x22;,
    description: &#x22;In the catalogue only. The homepage gate is per filter — the homepage key of a filters entry — not a global flag.&#x22;
  }
}"
/>

<Callout type="warn" title="Why a typo here is invisible">
  `CJson` is `Record<string, any>`, and it is intersected into the application's customisation type. So
  **every** property read on the customisation JSON compiles, and `CFeatures` has an index signature too.

  A misspelled key produces no compile error and no runtime error — just a feature that stays off. When
  something declared does not take effect, check the spelling against this page before checking the code.
</Callout>

## Pitfalls [#pitfalls]

<Accordions>
  <Accordion title="`filters` is typed two incompatible ways">
    The store exposes it as `CFilter[]`, but its fallback branch — the one that reads the key out of the
    main blob rather than a side file — returns a value declared `CAggregation[]`. The two types share only
    `name`, `column`, `icon`, `display`, `items` and `position`.

    So the declared type is accurate for a side file and a lie on the fallback path. Anything outside that
    shared set is unreliable when the filters live in the blob.
  </Accordion>

  <Accordion title="`agents` is typed as one field and needs seven">
    The type in atomic-angular declares a single `defaultAgent`. The agent library's own schema requires
    seven: `defaultAgent`, `availableAgents`, `globalSettings`, `connectionSettings`, `savedChatSettings`,
    `auditSettings` and `additionalToolProperties`.

    The type is a misleading subset. The agent library's own documentation owns that shape — write the file
    against it, not against the type here.
  </Accordion>

  <Accordion title="`routes` has no usable type">
    It is reached through the untyped index of the customisation blob. There is an exported type that looks
    like it covers it, and it declares `routes?: []` — the *empty tuple*, which admits no elements at all.
    That type is imported by nothing.

    So the `routes` file is validated by nothing. The key list in the table above is the contract.
  </Accordion>

  <Accordion title="A `general.features` change after startup does not take effect everywhere">
    Six call sites read `general()?.features` **eagerly, at field initialisation**, rather than inside a
    computed. If the application configuration is re-fetched — which happens on a user override — those six
    keep the value they saw at construction.

    Not verified at runtime, and there is no reported symptom. Worth knowing before adding a seventh.
  </Accordion>
</Accordions>

## What's next [#whats-next]

<Cards>
  <Card title="Filters and facets" href="/mint/search/filters-and-facets">
    The `filters` file in use, with its recipes and its four conditions.
  </Card>

  <Card title="Tabs and sorting" href="/mint/search/tabs-and-sorting">
    What the `routes` file does to the tab bar, including the ordering rule.
  </Card>

  <Card title="CSS token layers" href="/mint/reference/css-tokens">
    Where `general.logo` ends up, and which layer is yours to override.
  </Card>
</Cards>
