# Refine (/atomic-angular/filters/refine)



`<Refine>` adds a **mandatory** term to the search in progress: `sinequa` refined by `cloud` becomes
`+sinequa +(cloud)`. It is a facet of its own, beside the others — the search box replaces the question, this field
narrows the answer. The refines already applied are shown by [Applied filters](/atomic-angular/filters/applied-filters), one removable chip each.

<Callout title="Concept — a refine is part of the search text">
  A refine is not a filter: it lives in the full-text query (`QueryParamsStore.text`), as a `+(group)`. The filters, the tab and
  the sort are left alone. A `+(group)` typed by hand counts as a refine too — the two cannot be told apart, and need not be.
</Callout>

## Minimal example [#minimal-example]

<CodeSample id="refine-basic" title="A refine field and its chips">
  <Lang value="angular">
    ```ts title="search.page.ts"
    import { Component, inject } from "@angular/core";
    import { AppliedFiltersComponent, QueryService, RefineComponent } from "@sinequa/atomic-angular";

    @Component({
      selector: "search-page",
      imports: [RefineComponent, AppliedFiltersComponent],
      template: `
        <Refine (changed)="search()" />
        <applied-filters [showRefines]="true" (changed)="search()" />
      `
    })
    export class SearchPage {
      private readonly queryService = inject(QueryService);

      protected search() {
        this.queryService.search().subscribe();
      }
    }
    ```
  </Lang>
</CodeSample>

Validating (Enter or the button) writes the new text to `QueryParamsStore`, puts the search back on its first page and records a
`Search_Refine` audit event. The field is emptied: what was applied is now a chip.

## Suggestions [#suggestions]

As the user types, the application's suggest queries propose **terms**, through `AutocompleteService.suggestTerms(text)`: one flat list, without the recent searches, saved searches or bookmarks of the [search box](/atomic-angular/bookmarks-and-searches/search-box) — those are whole searches, not terms to add. The first row is always the text **as typed**, so Enter refines with what was written and the arrows reach the proposals; a proposal that repeats the typed text (whatever its case) is left out. With no suggest query configured, `[suggestions]="false"`, or nothing proposed, the field is a plain one and Enter refines with the typed text. A failed query is said in the list (`Search failed`) and leaves Enter working; an expired session (401) starts the sign-in flow, as in the search box. A request a newer text supersedes is **cancelled** on the network (the `signal` goes through `suggestTerms` to `client.api.suggest.list`), and a cancellation is neither shown nor logged as a failure. The field is galactik's `Autocomplete`, so the keyboard, the debounce, the cancelled searches and, on a touch device, the 44px rows and the button that puts the on-screen keyboard away come with it.

## How it works [#how-it-works]

```mermaid
flowchart TD
    A["user types cloud"] --> B["addRefine(text, cloud)"]
    B --> C["terms already there become mandatory, - exclusions stay"]
    C --> D["+sinequa +(cloud)"]
    D --> E["QueryParamsStore.patch — text, page reset, Search_Refine"]
    E --> F["QueryService.search()"]
    F --> G{"strict refine and isRefinementOf(previous, next)?"}
    G -->|"yes"| H["send the previous queryId"]
    G -->|"no"| I["search afresh, no queryId"]
```

`addRefine` makes the existing terms mandatory so the new search is a subset of the previous one, **except the exclusions**: `-legacy`
stays `-legacy`, since turning it into `+legacy` would change "without" into "with". A refine already present is not added twice, and
parentheses typed in the field are dropped (they would end the group early).

## Strict refine [#strict-refine]

When the query is configured in strict refine mode in the application (`strictRefine` on the query), a refined search may only return
documents the previous search already returned. The engine hands back an id (`result.attributes.queryid`) that the client sends on the
next search as `query.queryId`.

There is nothing to wire. `QueryService` keeps the id of the last search and sends it back **only** when the new search can only narrow
that one (`isRefinementOf`): same query name, tab and basket; every term still there with the same effect; every filter condition still
there unchanged. Sort and page are ignored, as they reorder or slice the same documents.

| Change from the previous search | `queryId` sent             |
| ------------------------------- | -------------------------- |
| A refine added                  | yes                        |
| A filter added                  | yes                        |
| Another page or another sort    | yes                        |
| New text                        | no                         |
| A refine or a filter removed    | no — it widens the results |
| Another tab, query or basket    | no                         |
| The previous search failed      | no                         |

The id is not in the URL and not in `QueryParamsStore`: it belongs to a result the engine holds for the session and means nothing after
a reload. It is also forgotten each time the application is (re-)initialized — a first login, a sign-in after a logout, a user override — next to the reset of `QueryParamsStore`, so one session's id never reaches the next one (`StrictRefineMemory.clear()` does it, for a host that starts sessions itself). `AppStore.isStrictRefine(queryName?)` tells whether a query runs in this mode.

## Recipes [#recipes]

### Chips inside the field [#chips-inside-the-field]

`chips="inline"` draws the refines already applied as chips **inside the field**, and Backspace in an empty field removes the last one. It is off by default, because `<applied-filters [showRefines]>` shows the same chips with the other filters: turn one of the two off to avoid saying it twice.

<CodeSample id="refine-inline-chips" title="Refines as chips of the field">
  <Lang value="angular">
    ```ts title="sample.component.ts"
    import { Component } from "@angular/core";
    import { RefineComponent } from "@sinequa/atomic-angular";

    @Component({
      selector: "sample-component",
      imports: [RefineComponent],
      template: ` <Refine chips="inline" (removed)="search()" /> `
    })
    export class SampleComponent {
      protected search() {
        // re-run the query
      }
    }
    ```
  </Lang>
</CodeSample>

### The search text as a chip [#the-search-text-as-a-chip]

<CodeSample id="refine-text-chip" title="What the query is made of: text, refines and filters">
  <Lang value="angular">
    ```ts title="sample.component.ts"
    import { Component } from "@angular/core";
    import { AppliedFiltersComponent, RefineComponent } from "@sinequa/atomic-angular";

    @Component({
      selector: "sample-component",
      imports: [RefineComponent, AppliedFiltersComponent],
      template: `
        <Refine />
        <applied-filters [showText]="true" [showRefines]="true" />
      `
    })
    export class SampleComponent {}
    ```
  </Lang>
</CodeSample>

`showText` adds a chip for the text without its refines (`+sinequa -legacy +(cloud)` reads `sinequa -legacy`). Removing it empties the text
and keeps the refines. **Clear all** empties whatever is shown: the filters, the refines and, with `showText`, the text.

### Using the helpers [#using-the-helpers]

The helpers are pure and exported, for a host that builds its own UI.

<CodeSample id="refine-helpers" title="Add, read and remove a refine">
  <Lang value="angular">
    ```ts title="sample.ts"
    import { addRefine, getRefines, removeRefine } from "@sinequa/atomic-angular";

    const text = addRefine("sinequa -legacy", "cloud"); // "+sinequa -legacy +(cloud)"
    getRefines(text); // ["cloud"]
    removeRefine(text, "cloud"); // "+sinequa -legacy"
    ```
  </Lang>
</CodeSample>

## Options [#options]

### Refine [#refine]

<TypeTable
  type="{
  size: {
    type: '&#x22;sm&#x22; | &#x22;md&#x22; | &#x22;lg&#x22;',
    default: '&#x22;md&#x22;',
    description: &#x22;Size of the field. lg is the 44px a touch device needs.&#x22;
  },
  placeholder: {
    type: &#x22;string&#x22;,
    description: &#x22;Replaces the translated placeholder.&#x22;
  },
  syncUrl: {
    type: &#x22;boolean&#x22;,
    default: &#x22;true&#x22;,
    description: &#x22;Whether the refine is reflected in the URL.&#x22;
  },
  chips: {
    type: '&#x22;inline&#x22; | &#x22;none&#x22;',
    default: '&#x22;none&#x22;',
    description: &#x22;Draws the refines already applied as chips inside the field.&#x22;
  },
  suggestions: {
    type: &#x22;boolean&#x22;,
    default: &#x22;true&#x22;,
    description: &#x22;Whether the suggest queries propose terms as the user types.&#x22;
  },
  suggestDelay: {
    type: &#x22;number&#x22;,
    default: &#x22;300&#x22;,
    description: &#x22;Milliseconds of silence before the suggestions are asked for.&#x22;
  },
  changed: {
    type: &#x22;output<string>&#x22;,
    description: &#x22;Emitted with the refine that was added, once the search is updated.&#x22;
  },
  removed: {
    type: &#x22;output<string>&#x22;,
    description: &#x22;Emitted with the refine removed from its chip in the field (chips inline).&#x22;
  }
}"
/>

### Applied filters [#applied-filters]

<TypeTable
  type="{
  showRefines: {
    type: &#x22;boolean&#x22;,
    default: &#x22;false&#x22;,
    description: &#x22;One removable chip per refine. Always read from and written to QueryParamsStore, even with a controlled filters.&#x22;
  },
  showText: {
    type: &#x22;boolean&#x22;,
    default: &#x22;false&#x22;,
    description: &#x22;A chip for the search text apart from its refines. Removing it empties the text.&#x22;
  }
}"
/>

### Helpers [#helpers]

<TypeTable
  type="{
  addRefine: { type: &#x22;(text, refine) => string&#x22;, description: &#x22;The text once the refine is added.&#x22; },
  getRefines: { type: &#x22;(text) => string[]&#x22;, description: &#x22;The mandatory +(group) patterns, oldest first.&#x22; },
  removeRefine: { type: &#x22;(text, refine) => string&#x22;, description: &#x22;The text without one refine.&#x22; },
  clearRefines: { type: &#x22;(text) => string&#x22;, description: &#x22;The text without any refine.&#x22; },
  getBaseText: { type: &#x22;(text) => string&#x22;, description: &#x22;The text as it reads, without refines nor the + they put on terms.&#x22; },
  parseQueryText: { type: &#x22;(text) => TextPattern[]&#x22;, description: &#x22;Splits a full-text query into group, adjacent, exact, regex and token patterns.&#x22; },
  rewriteQueryText: { type: &#x22;(patterns) => string&#x22;, description: &#x22;The inverse of parseQueryText.&#x22; },
  isRefinementOf: { type: &#x22;(previous, next) => boolean&#x22;, description: &#x22;Whether the next search can only narrow the previous one.&#x22; }
}"
/>

## Pitfalls [#pitfalls]

<Accordions>
  <Accordion title="Strict refine never kicks in">
    The query is not configured for it: `AppStore.isStrictRefine()` reads `strictRefine` on the query of the application. Also check
    that the search that precedes the refine succeeded and came back with `attributes.queryid` — a failed search forgets the id.
  </Accordion>

  <Accordion title="The id is dropped although only a refine was added">
    `isRefinementOf` compares the previous **sent** query with the new one. A change in tab, query name or basket, or a filter that
    disappeared, makes the new search a different one. A filter whose value list grew (`in` with one more value) widens the results and
    counts as a different search too.
  </Accordion>

  <Accordion title="No suggestions appear">
    The application has no suggest query configured (`autocomplete` web service, `suggestQueries`), `[suggestions]` is `false`, or the suggest
    queries found nothing for that text — the field then says "No suggestion" and Enter still refines with the typed text. Suggestions
    are fetched once the user pauses (`suggestDelay`, 300 ms).
  </Accordion>

  <Accordion title="Enter refines with the text, not with a suggestion">
    The first row is the text as typed and it is the one highlighted when the list opens, so Enter refines with what was written. Press
    the down arrow to move to a proposal.
  </Accordion>

  <Accordion title="An excluded term became mandatory">
    Not with `addRefine`: exclusions (`-term`) are kept. If your own code turns every term into `+term`, it will change "without X" into "with X".
  </Accordion>
</Accordions>

## What's next [#whats-next]

<Cards>
  <Card title="Applied filters" href="/atomic-angular/filters/applied-filters">
    The chips that show the refines and let each one go.
  </Card>

  <Card title="Query" href="/atomic-angular/results/query">
    How a search is sent, and the result it publishes.
  </Card>
</Cards>
