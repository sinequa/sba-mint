# Mint (/)



Mint is a complete Angular search application for Sinequa: authentication, a search page with
facets and tabs, document preview, an agent chat, and the personal-data pages that
go with them. You clone it, point it at a server, and change it.

<Callout title="Not a library">
  Nothing here is installed as a dependency. Mint **is** the application — the code becomes yours
  the moment you copy it, and there is no upgrade path back to an upstream. That is the trade: total
  freedom over the result, and no framework to hide behind when something has to change.

  The libraries underneath it *are* dependencies, and they are documented separately —
  `@sinequa/atomic` for everything that talks to the server, `@sinequa/atomic-angular` for the
  Angular layer above it. Use the documentation selector at the top of the sidebar to reach them.
</Callout>

## Where to start [#where-to-start]

<Cards>
  <Card title="Install and run" href="/mint/start/install-and-run">
    Two commands and a browser, against a live demo server, before any configuration of your own.
  </Card>

  <Card title="Connect a backend" href="/mint/start/connect-a-backend">
    Point it at your own Sinequa server, and understand what the development proxy stands in for.
  </Card>

  <Card title="Your first change" href="/mint/start/first-customization">
    Replace the logo — the shortest path through the layering every other customisation follows.
  </Card>

  <Card title="Filters and facets" href="/mint/search/filters-and-facets">
    The customisation most integrations need first: which columns the user can narrow results by.
  </Card>
</Cards>

## What you get [#what-you-get]

|                   |                                                                                                                                                             |
| ----------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **Search**        | Full text with facets, tabs, sorting, a search field with suggestions and saved searches, infinite scroll, and the URL as the source of truth for all of it |
| **Documents**     | Preview with entity highlighting, metadata panels, extracts, and multi-selection                                                                            |
| **Agent**         | The `/chat` page, backed by `@sinequa/agent`, with its own saved conversations                                                                              |
| **Personal data** | Recent searches (the History panel), saved searches (the search field), bookmarks and collections (starred from a result card), and quick filters           |
| **Accessibility** | Landmark zones, skip links, a site map as a second navigation system, and a keyboard shortcut engine                                                        |

## Built on [#built-on]

Angular 22, zoneless, with signals throughout. TypeScript 6.

|                           |                                                                                                                                                                                                               |
| ------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `@sinequa/atomic`         | The Sinequa client: authentication, queries, everything that reaches the server                                                                                                                               |
| `@sinequa/atomic-angular` | The Angular layer — stores, components, the injection tokens Mint configures                                                                                                                                  |
| `@sinequa/galactik`       | The design system and its tokens: every component, icon and token Mint uses                                                                                                                                   |
| `@sinequa/agent`          | The chat product, installed by the postinstall rather than the lock file. The deprecated `@sinequa/assistant` is no longer shipped — see [Reintegrate the assistant](/mint/integration/reintegrate-assistant) |
| `@ngrx/signals`           | Signal stores, for state that outlives a component                                                                                                                                                            |
| TanStack Query            | Server state: the search itself, and its caching                                                                                                                                                              |
| Transloco                 | Translations, including the libraries' own scoped ones                                                                                                                                                        |
| Tailwind CSS 4            | Styling, driven by galactik's tokens rather than by literal values                                                                                                                                            |

Which version of each library goes with which release line: [Library versions](/mint/reference/library-versions).

## What it is not [#what-it-is-not]

* **Not a product.** There is no version of Mint to upgrade to. It is a starting point, and it
  expects to be edited.
* **Not configurable into everything.** A good deal is driven by the app's customisation JSON —
  filters, tabs, logos, feature flags — but anything past that is a code change, and this
  documentation says which is which.
* **Not the libraries.** When a behaviour surprises you, the question is usually which of the two
  layers owns it. The pages here name the boundary each time it matters.

<Callout type="info" title="Galactik only">
  Mint's code imports nothing from `@sinequa/ui` any more, and neither does `@sinequa/atomic-angular`:
  galactik is the only component library. The older package may still be installed, because
  `@sinequa/agent` — added by the postinstall — references it in its type declarations. Do not import it.
</Callout>

<Callout type="info" title="This documentation is being rewritten">
  The sections above are new. `Configurations`, `Features` and `In depth`, further down the sidebar,
  are the previous documentation: still accurate in places, stale in others, and being replaced
  section by section. Where the two disagree, trust the new one — it is written from the source and
  its examples are compiled.
</Callout>
