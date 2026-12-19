# Glossary (/mint/start/glossary)



Only Mint's own vocabulary is here. The platform's terms — app, query web service, aggregation,
index, collection — are defined once in
[atomic's glossary](/atomic/start/glossary), and repeating them would only let the two drift
apart.

## Configuration [#configuration]

**Customisation JSON** — the single JSON object an app carries in the administration, which the
interface reads through `appStore.customizationJson()`. Its top-level keys are `filters`,
`autocomplete`, `tabs`, `sources`, `features`, `allowAdvancedFilters`, `general` and
`documentsUploadSettings`. Its authoritative shape is the `CJsonMint` type in
`@sinequa/atomic-angular` — named after Mint, because Mint is what reads it.

**Side JSON** — a *named* JSON attached to the app beside that one, with its own `data` and a
`preLogin` flag saying whether it is readable before authentication. These are what the
administration presents as separate files. Distinct from the customisation JSON above, and often
confused with it.

**Environment** — a compiled-in file under `src/environments/`, one per build configuration, whose
type is `Partial<AppGlobalConfig> & { production: boolean }`. It says which app on which server,
not what the interface looks like.

**Global config** — the one object `setGlobalConfig()` installs and everything reads *live*, by
reference. Not a copy: that is why `@sinequa/agent` sees the same values
as the rest of the application without being told anything.

## Pages [#pages]

**Widget** — a former list of personal data (recent searches, saved searches, bookmarks, collections), shown as a
card on the home page, as a popover of the sidebar and as a page under `/widgets`. None of the three exists any
more (see [The home page](/mint/user-data/home-and-widgets)); the word survives in the library's `*_CONFIG` tokens.

**History panel** — the panel the History entry of the sidebar opens beside it: the recent searches, grouped
by day, with a switch to show only the favorites.

**Assistant page** — the former route at `/assistant`, backed by the deprecated `@sinequa/assistant`.
No longer shipped; see [Reintegrate the assistant](/mint/integration/reintegrate-assistant).

**Agent page**, or **chat** — the route at `/chat`, backed by `@sinequa/agent`. A different
product from the assistant, with its own theme contract and its own saved-conversation drawer.

**Site map** — the route at `/sitemap`, which lists every route a visitor can navigate to that
carries a `display` label — wildcards, redirects and parameterised segments are dropped before the
label is even read, so `chat/:id` is excluded by design. It exists as a second navigation system for
accessibility, and it needs no maintenance when a route is added: it reads the live router config.

## Search [#search]

**Filter bar** — the horizontal row of facets above the results. A filter with no `position` lands
here, and it is *not rendered at all* below 1024px.

**Left drawer** — Mint's floating, non-modal filter panel, collapsed by default. A filter reaches
it with `position: "left"`, or both places with `"both"`.

**Tab** — a named subset of a search, declared under the `tabs` key. Each carries its own list of
filters, referring to them by `name`.

**Empty-search gate** — the rule that nothing below the search field renders when the parameters
do not describe a search the server would run. Its most common trigger is landing on `/search`
with no text on an app whose query web service has "Allow empty search" off.

## Theming [#theming]

**Primitive** — a raw palette value, `--sage-800` or `--pink-200`. The dark theme never touches
these; they mean the same colour in both themes.

**Semantic token** — a named role pointing at a primitive: `--bg-primary-base`,
`--font-neutral-muted`. What templates and components should use, and **what the dark theme
reassigns** — each semantic token is given a different primitive under `:root.dark`. So overriding
one in an application takes two blocks, `:root` and `:root.dark`, because the dark sheet's
specificity (0,2,0) beats a plain `:root` whatever the injection order.

**Token mirror** — `src/styles/galactik-tokens.css` and its dark counterpart, faithful copies of
the galactik design system. Not a place for application values: Mint's own defaults go in
`src/styles/app-defaults.css`, and a deployment's brand overrides go in `src/styles/brand.css` —
the last import in `src/styles.css`, so it always wins the cascade.

**Gate** — a variable that scopes a whole theme to one route, as `--agt-gate` does for the agent
page. It exists because a second Tailwind pass cannot work here: a separate bundle overrides the
first one's variants.

## What's next [#whats-next]

<Cards>
  <Card title="Platform glossary" href="/atomic/start/glossary">
    App, query web service, aggregation, index — the terms that belong to Sinequa itself.
  </Card>

  <Card title="Filters and facets" href="/mint/search/filters-and-facets">
    Where most of this vocabulary is first put to work.
  </Card>
</Cards>
