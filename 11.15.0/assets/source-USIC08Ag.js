import{r as e}from"./rolldown-runtime-XKyaHtl9.js";import{t}from"./jsx-runtime-LKYXHABd.js";var n=e(t()),r={title:`Glossary`,description:`The terms this documentation uses that belong to Mint rather than to the Sinequa platform.`,icon:`BookMarked`},i=`

Only Mint's own vocabulary is here. The platform's terms — app, query web service, aggregation,
index, collection — are defined once in
[atomic's glossary](/atomic/start/glossary), and repeating them would only let the two drift
apart.

## Configuration [#configuration]

**Customisation JSON** — the single JSON object an app carries in the administration, which the
interface reads through \`appStore.customizationJson()\`. Its top-level keys are \`filters\`,
\`autocomplete\`, \`tabs\`, \`sources\`, \`features\`, \`allowAdvancedFilters\`, \`general\` and
\`documentsUploadSettings\`. Its authoritative shape is the \`CJsonMint\` type in
\`@sinequa/atomic-angular\` — named after Mint, because Mint is what reads it.

**Side JSON** — a *named* JSON attached to the app beside that one, with its own \`data\` and a
\`preLogin\` flag saying whether it is readable before authentication. These are what the
administration presents as separate files. Distinct from the customisation JSON above, and often
confused with it.

**Environment** — a compiled-in file under \`src/environments/\`, one per build configuration, whose
type is \`Partial<AppGlobalConfig> & { production: boolean }\`. It says which app on which server,
not what the interface looks like.

**Global config** — the one object \`setGlobalConfig()\` installs and everything reads *live*, by
reference. Not a copy: that is why \`@sinequa/agent\` sees the same values
as the rest of the application without being told anything.

## Pages [#pages]

**Widget** — a former list of personal data (recent searches, saved searches, bookmarks, collections), shown as a
card on the home page, as a popover of the sidebar and as a page under \`/widgets\`. None of the three exists any
more (see [The home page](/mint/user-data/home-and-widgets)); the word survives in the library's \`*_CONFIG\` tokens.

**History panel** — the panel the History entry of the sidebar opens beside it: the recent searches, grouped
by day, with a switch to show only the favorites.

**Assistant page** — the former route at \`/assistant\`, backed by the deprecated \`@sinequa/assistant\`.
No longer shipped; see [Reintegrate the assistant](/mint/integration/reintegrate-assistant).

**Agent page**, or **chat** — the route at \`/chat\`, backed by \`@sinequa/agent\`. A different
product from the assistant, with its own theme contract and its own saved-conversation drawer.

**Site map** — the route at \`/sitemap\`, which lists every route a visitor can navigate to that
carries a \`display\` label — wildcards, redirects and parameterised segments are dropped before the
label is even read, so \`chat/:id\` is excluded by design. It exists as a second navigation system for
accessibility, and it needs no maintenance when a route is added: it reads the live router config.

## Search [#search]

**Filter bar** — the horizontal row of facets above the results. A filter with no \`position\` lands
here, and it is *not rendered at all* below 1024px.

**Left drawer** — Mint's floating, non-modal filter panel, collapsed by default. A filter reaches
it with \`position: "left"\`, or both places with \`"both"\`.

**Tab** — a named subset of a search, declared under the \`tabs\` key. Each carries its own list of
filters, referring to them by \`name\`.

**Empty-search gate** — the rule that nothing below the search field renders when the parameters
do not describe a search the server would run. Its most common trigger is landing on \`/search\`
with no text on an app whose query web service has "Allow empty search" off.

## Theming [#theming]

**Primitive** — a raw palette value, \`--sage-800\` or \`--pink-200\`. The dark theme never touches
these; they mean the same colour in both themes.

**Semantic token** — a named role pointing at a primitive: \`--bg-primary-base\`,
\`--font-neutral-muted\`. What templates and components should use, and **what the dark theme
reassigns** — each semantic token is given a different primitive under \`:root.dark\`. So overriding
one in an application takes two blocks, \`:root\` and \`:root.dark\`, because the dark sheet's
specificity (0,2,0) beats a plain \`:root\` whatever the injection order.

**Token mirror** — \`src/styles/galactik-tokens.css\` and its dark counterpart, faithful copies of
the galactik design system. Not a place for application values: Mint's own defaults go in
\`src/styles/app-defaults.css\`, and a deployment's brand overrides go in \`src/styles/brand.css\` —
the last import in \`src/styles.css\`, so it always wins the cascade.

**Gate** — a variable that scopes a whole theme to one route, as \`--agt-gate\` does for the agent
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
`,a={contents:[{heading:void 0,content:`Only Mint's own vocabulary is here. The platform's terms — app, query web service, aggregation,
index, collection — are defined once in
atomic's glossary, and repeating them would only let the two drift
apart.`},{heading:`configuration`,content:"**Customisation JSON** — the single JSON object an app carries in the administration, which the\ninterface reads through `appStore.customizationJson()`. Its top-level keys are `filters`,\n`autocomplete`, `tabs`, `sources`, `features`, `allowAdvancedFilters`, `general` and\n`documentsUploadSettings`. Its authoritative shape is the `CJsonMint` type in\n`@sinequa/atomic-angular` — named after Mint, because Mint is what reads it."},{heading:`configuration`,content:"**Side JSON** — a *named* JSON attached to the app beside that one, with its own `data` and a\n`preLogin` flag saying whether it is readable before authentication. These are what the\nadministration presents as separate files. Distinct from the customisation JSON above, and often\nconfused with it."},{heading:`configuration`,content:"**Environment** — a compiled-in file under `src/environments/`, one per build configuration, whose\ntype is `Partial<AppGlobalConfig> & { production: boolean }`. It says which app on which server,\nnot what the interface looks like."},{heading:`configuration`,content:"**Global config** — the one object `setGlobalConfig()` installs and everything reads *live*, by\nreference. Not a copy: that is why `@sinequa/agent` sees the same values\nas the rest of the application without being told anything."},{heading:`pages`,content:"**Widget** — a former list of personal data (recent searches, saved searches, bookmarks, collections), shown as a\ncard on the home page, as a popover of the sidebar and as a page under `/widgets`. None of the three exists any\nmore (see The home page); the word survives in the library's `*_CONFIG` tokens."},{heading:`pages`,content:`**History panel** — the panel the History entry of the sidebar opens beside it: the recent searches, grouped
by day, with a switch to show only the favorites.`},{heading:`pages`,content:"**Assistant page** — the former route at `/assistant`, backed by the deprecated `@sinequa/assistant`.\nNo longer shipped; see Reintegrate the assistant."},{heading:`pages`,content:"**Agent page**, or **chat** — the route at `/chat`, backed by `@sinequa/agent`. A different\nproduct from the assistant, with its own theme contract and its own saved-conversation drawer."},{heading:`pages`,content:"**Site map** — the route at `/sitemap`, which lists every route a visitor can navigate to that\ncarries a `display` label — wildcards, redirects and parameterised segments are dropped before the\nlabel is even read, so `chat/:id` is excluded by design. It exists as a second navigation system for\naccessibility, and it needs no maintenance when a route is added: it reads the live router config."},{heading:`search`,content:"**Filter bar** — the horizontal row of facets above the results. A filter with no `position` lands\nhere, and it is *not rendered at all* below 1024px."},{heading:`search`,content:'**Left drawer** — Mint\'s floating, non-modal filter panel, collapsed by default. A filter reaches\nit with `position: "left"`, or both places with `"both"`.'},{heading:`search`,content:"**Tab** — a named subset of a search, declared under the `tabs` key. Each carries its own list of\nfilters, referring to them by `name`."},{heading:`search`,content:`**Empty-search gate** — the rule that nothing below the search field renders when the parameters
do not describe a search the server would run. Its most common trigger is landing on \`/search\`
with no text on an app whose query web service has "Allow empty search" off.`},{heading:`theming`,content:"**Primitive** — a raw palette value, `--sage-800` or `--pink-200`. The dark theme never touches\nthese; they mean the same colour in both themes."},{heading:`theming`,content:"**Semantic token** — a named role pointing at a primitive: `--bg-primary-base`,\n`--font-neutral-muted`. What templates and components should use, and **what the dark theme\nreassigns** — each semantic token is given a different primitive under `:root.dark`. So overriding\none in an application takes two blocks, `:root` and `:root.dark`, because the dark sheet's\nspecificity (0,2,0) beats a plain `:root` whatever the injection order."},{heading:`theming`,content:"**Token mirror** — `src/styles/galactik-tokens.css` and its dark counterpart, faithful copies of\nthe galactik design system. Not a place for application values: Mint's own defaults go in\n`src/styles/app-defaults.css`, and a deployment's brand overrides go in `src/styles/brand.css` —\nthe last import in `src/styles.css`, so it always wins the cascade."},{heading:`theming`,content:`**Gate** — a variable that scopes a whole theme to one route, as \`--agt-gate\` does for the agent
page. It exists because a second Tailwind pass cannot work here: a separate bundle overrides the
first one's variants.`},{heading:`whats-next`,content:`App, query web service, aggregation, index — the terms that belong to Sinequa itself.`},{heading:`whats-next`,content:`Where most of this vocabulary is first put to work.`}],headings:[{id:`configuration`,content:`Configuration`},{id:`pages`,content:`Pages`},{id:`search`,content:`Search`},{id:`theming`,content:`Theming`},{id:`whats-next`,content:`What's next`}]},o=[{depth:2,url:`#configuration`,title:(0,n.jsx)(n.Fragment,{children:`Configuration`})},{depth:2,url:`#pages`,title:(0,n.jsx)(n.Fragment,{children:`Pages`})},{depth:2,url:`#search`,title:(0,n.jsx)(n.Fragment,{children:`Search`})},{depth:2,url:`#theming`,title:(0,n.jsx)(n.Fragment,{children:`Theming`})},{depth:2,url:`#whats-next`,title:(0,n.jsx)(n.Fragment,{children:`What's next`})}];function s(e){let t={a:`a`,code:`code`,em:`em`,h2:`h2`,p:`p`,strong:`strong`,...e.components},{Card:r,Cards:i}=t;return r||l(`Card`,!0),i||l(`Cards`,!0),(0,n.jsxs)(n.Fragment,{children:[(0,n.jsxs)(t.p,{children:[`Only Mint's own vocabulary is here. The platform's terms — app, query web service, aggregation,
index, collection — are defined once in
`,(0,n.jsx)(t.a,{href:`/atomic/start/glossary`,children:`atomic's glossary`}),`, and repeating them would only let the two drift
apart.`]}),`
`,(0,n.jsx)(t.h2,{id:`configuration`,children:`Configuration`}),`
`,(0,n.jsxs)(t.p,{children:[(0,n.jsx)(t.strong,{children:`Customisation JSON`}),` — the single JSON object an app carries in the administration, which the
interface reads through `,(0,n.jsx)(t.code,{children:`appStore.customizationJson()`}),`. Its top-level keys are `,(0,n.jsx)(t.code,{children:`filters`}),`,
`,(0,n.jsx)(t.code,{children:`autocomplete`}),`, `,(0,n.jsx)(t.code,{children:`tabs`}),`, `,(0,n.jsx)(t.code,{children:`sources`}),`, `,(0,n.jsx)(t.code,{children:`features`}),`, `,(0,n.jsx)(t.code,{children:`allowAdvancedFilters`}),`, `,(0,n.jsx)(t.code,{children:`general`}),` and
`,(0,n.jsx)(t.code,{children:`documentsUploadSettings`}),`. Its authoritative shape is the `,(0,n.jsx)(t.code,{children:`CJsonMint`}),` type in
`,(0,n.jsx)(t.code,{children:`@sinequa/atomic-angular`}),` — named after Mint, because Mint is what reads it.`]}),`
`,(0,n.jsxs)(t.p,{children:[(0,n.jsx)(t.strong,{children:`Side JSON`}),` — a `,(0,n.jsx)(t.em,{children:`named`}),` JSON attached to the app beside that one, with its own `,(0,n.jsx)(t.code,{children:`data`}),` and a
`,(0,n.jsx)(t.code,{children:`preLogin`}),` flag saying whether it is readable before authentication. These are what the
administration presents as separate files. Distinct from the customisation JSON above, and often
confused with it.`]}),`
`,(0,n.jsxs)(t.p,{children:[(0,n.jsx)(t.strong,{children:`Environment`}),` — a compiled-in file under `,(0,n.jsx)(t.code,{children:`src/environments/`}),`, one per build configuration, whose
type is `,(0,n.jsx)(t.code,{children:`Partial<AppGlobalConfig> & { production: boolean }`}),`. It says which app on which server,
not what the interface looks like.`]}),`
`,(0,n.jsxs)(t.p,{children:[(0,n.jsx)(t.strong,{children:`Global config`}),` — the one object `,(0,n.jsx)(t.code,{children:`setGlobalConfig()`}),` installs and everything reads `,(0,n.jsx)(t.em,{children:`live`}),`, by
reference. Not a copy: that is why `,(0,n.jsx)(t.code,{children:`@sinequa/agent`}),` sees the same values
as the rest of the application without being told anything.`]}),`
`,(0,n.jsx)(t.h2,{id:`pages`,children:`Pages`}),`
`,(0,n.jsxs)(t.p,{children:[(0,n.jsx)(t.strong,{children:`Widget`}),` — a former list of personal data (recent searches, saved searches, bookmarks, collections), shown as a
card on the home page, as a popover of the sidebar and as a page under `,(0,n.jsx)(t.code,{children:`/widgets`}),`. None of the three exists any
more (see `,(0,n.jsx)(t.a,{href:`/mint/user-data/home-and-widgets`,children:`The home page`}),`); the word survives in the library's `,(0,n.jsx)(t.code,{children:`*_CONFIG`}),` tokens.`]}),`
`,(0,n.jsxs)(t.p,{children:[(0,n.jsx)(t.strong,{children:`History panel`}),` — the panel the History entry of the sidebar opens beside it: the recent searches, grouped
by day, with a switch to show only the favorites.`]}),`
`,(0,n.jsxs)(t.p,{children:[(0,n.jsx)(t.strong,{children:`Assistant page`}),` — the former route at `,(0,n.jsx)(t.code,{children:`/assistant`}),`, backed by the deprecated `,(0,n.jsx)(t.code,{children:`@sinequa/assistant`}),`.
No longer shipped; see `,(0,n.jsx)(t.a,{href:`/mint/integration/reintegrate-assistant`,children:`Reintegrate the assistant`}),`.`]}),`
`,(0,n.jsxs)(t.p,{children:[(0,n.jsx)(t.strong,{children:`Agent page`}),`, or `,(0,n.jsx)(t.strong,{children:`chat`}),` — the route at `,(0,n.jsx)(t.code,{children:`/chat`}),`, backed by `,(0,n.jsx)(t.code,{children:`@sinequa/agent`}),`. A different
product from the assistant, with its own theme contract and its own saved-conversation drawer.`]}),`
`,(0,n.jsxs)(t.p,{children:[(0,n.jsx)(t.strong,{children:`Site map`}),` — the route at `,(0,n.jsx)(t.code,{children:`/sitemap`}),`, which lists every route a visitor can navigate to that
carries a `,(0,n.jsx)(t.code,{children:`display`}),` label — wildcards, redirects and parameterised segments are dropped before the
label is even read, so `,(0,n.jsx)(t.code,{children:`chat/:id`}),` is excluded by design. It exists as a second navigation system for
accessibility, and it needs no maintenance when a route is added: it reads the live router config.`]}),`
`,(0,n.jsx)(t.h2,{id:`search`,children:`Search`}),`
`,(0,n.jsxs)(t.p,{children:[(0,n.jsx)(t.strong,{children:`Filter bar`}),` — the horizontal row of facets above the results. A filter with no `,(0,n.jsx)(t.code,{children:`position`}),` lands
here, and it is `,(0,n.jsx)(t.em,{children:`not rendered at all`}),` below 1024px.`]}),`
`,(0,n.jsxs)(t.p,{children:[(0,n.jsx)(t.strong,{children:`Left drawer`}),` — Mint's floating, non-modal filter panel, collapsed by default. A filter reaches
it with `,(0,n.jsx)(t.code,{children:`position: "left"`}),`, or both places with `,(0,n.jsx)(t.code,{children:`"both"`}),`.`]}),`
`,(0,n.jsxs)(t.p,{children:[(0,n.jsx)(t.strong,{children:`Tab`}),` — a named subset of a search, declared under the `,(0,n.jsx)(t.code,{children:`tabs`}),` key. Each carries its own list of
filters, referring to them by `,(0,n.jsx)(t.code,{children:`name`}),`.`]}),`
`,(0,n.jsxs)(t.p,{children:[(0,n.jsx)(t.strong,{children:`Empty-search gate`}),` — the rule that nothing below the search field renders when the parameters
do not describe a search the server would run. Its most common trigger is landing on `,(0,n.jsx)(t.code,{children:`/search`}),`
with no text on an app whose query web service has "Allow empty search" off.`]}),`
`,(0,n.jsx)(t.h2,{id:`theming`,children:`Theming`}),`
`,(0,n.jsxs)(t.p,{children:[(0,n.jsx)(t.strong,{children:`Primitive`}),` — a raw palette value, `,(0,n.jsx)(t.code,{children:`--sage-800`}),` or `,(0,n.jsx)(t.code,{children:`--pink-200`}),`. The dark theme never touches
these; they mean the same colour in both themes.`]}),`
`,(0,n.jsxs)(t.p,{children:[(0,n.jsx)(t.strong,{children:`Semantic token`}),` — a named role pointing at a primitive: `,(0,n.jsx)(t.code,{children:`--bg-primary-base`}),`,
`,(0,n.jsx)(t.code,{children:`--font-neutral-muted`}),`. What templates and components should use, and `,(0,n.jsx)(t.strong,{children:`what the dark theme
reassigns`}),` — each semantic token is given a different primitive under `,(0,n.jsx)(t.code,{children:`:root.dark`}),`. So overriding
one in an application takes two blocks, `,(0,n.jsx)(t.code,{children:`:root`}),` and `,(0,n.jsx)(t.code,{children:`:root.dark`}),`, because the dark sheet's
specificity (0,2,0) beats a plain `,(0,n.jsx)(t.code,{children:`:root`}),` whatever the injection order.`]}),`
`,(0,n.jsxs)(t.p,{children:[(0,n.jsx)(t.strong,{children:`Token mirror`}),` — `,(0,n.jsx)(t.code,{children:`src/styles/galactik-tokens.css`}),` and its dark counterpart, faithful copies of
the galactik design system. Not a place for application values: Mint's own defaults go in
`,(0,n.jsx)(t.code,{children:`src/styles/app-defaults.css`}),`, and a deployment's brand overrides go in `,(0,n.jsx)(t.code,{children:`src/styles/brand.css`}),` —
the last import in `,(0,n.jsx)(t.code,{children:`src/styles.css`}),`, so it always wins the cascade.`]}),`
`,(0,n.jsxs)(t.p,{children:[(0,n.jsx)(t.strong,{children:`Gate`}),` — a variable that scopes a whole theme to one route, as `,(0,n.jsx)(t.code,{children:`--agt-gate`}),` does for the agent
page. It exists because a second Tailwind pass cannot work here: a separate bundle overrides the
first one's variants.`]}),`
`,(0,n.jsx)(t.h2,{id:`whats-next`,children:`What's next`}),`
`,(0,n.jsxs)(i,{children:[(0,n.jsx)(r,{title:`Platform glossary`,href:`/atomic/start/glossary`,children:(0,n.jsx)(t.p,{children:`App, query web service, aggregation, index — the terms that belong to Sinequa itself.`})}),(0,n.jsx)(r,{title:`Filters and facets`,href:`/mint/search/filters-and-facets`,children:(0,n.jsx)(t.p,{children:`Where most of this vocabulary is first put to work.`})})]})]})}function c(e={}){let{wrapper:t}=e.components||{};return t?(0,n.jsx)(t,{...e,children:(0,n.jsx)(s,{...e})}):s(e)}function l(e,t){throw Error(`Expected `+(t?`component`:`object`)+" `"+e+"` to be defined: you likely forgot to import, pass, or provide it.")}export{i as _markdown,c as default,r as frontmatter,a as structuredData,o as toc};