# Autocomplete (/atomic/search/autocomplete)



Suggestions come from an *autocomplete web service* the administrator configured: which sources feed it, how
many characters trigger it, whether results are grouped. Your side is a debounced call and a list.

<Callout title="Concept — a suggest query">
  The autocomplete service draws on named *suggest queries* — a dictionary of terms, a list of people, past
  searches. Each suggestion comes back tagged with the `category` it came from, which is what lets you group them
  under headings.
</Callout>

## Two calls, two purposes [#two-calls-two-purposes]

<TypeTable
  type="{
  &#x22;suggest.list(name, text, params?)&#x22;: {
    type: &#x22;Promise<Suggestion[]>&#x22;,
    description:
      &#x22;Suggestions from a suggest query, by its name — one of the `suggestQueries` of the app's autocomplete web service, not the service's own name. The general case: terms, entities, past searches. `params` takes `filter`, `kinds`, `showSource` and the request options (`signal`…) in one object. `suggest.get`, which spelled them as positional arguments, is deprecated.&#x22;,
  },
  &#x22;suggest.field(text, fields, query?)&#x22;: {
    type: &#x22;Promise<Suggestion[]>&#x22;,
    description:
      &#x22;Values of specific index columns matching the text — for completing a filter on `authors` or `docformat` rather than the search box.&#x22;,
  },
}"
/>

A `Suggestion` carries `display` (what to show), `category` (what to group by), and optionally `frequency`,
`id` and `normalized`.

## A search box with suggestions [#a-search-box-with-suggestions]

The whole difficulty is that the user types faster than the server answers. Debounce the input, and ignore any
reply that is no longer current — otherwise suggestions for a prefix overwrite those for the full word.

<CodeSample id="autocomplete-box" title="Debounced, cancelled, grouped by category">
  <Lang value="js">
    ```ts title="src/autocomplete.ts"
    import { createAtomicClient, sysLang } from "@sinequa/atomic";
    import type { CCApp, CCAutocomplete, Suggestion } from "@sinequa/atomic";

    const client = createAtomicClient({
      app: "<your-app>",
      backendUrl: "https://<your-sinequa-server>",
    });

    await client.initializeConfig();
    await client.auth.login();

    // What feeds autocomplete is configuration, not a constant to invent.
    const app = await client.api.app.get();
    const suggestQueries = suggestQueriesOf(app);

    /**
     * The suggest queries behind the app's autocomplete web service. `app.autocomplete` names the
     * service; `suggest.get` takes one of the suggest queries it lists, never the service's name.
     */
    function suggestQueriesOf(app: CCApp): string[] {
      const service = app.webServices[app.autocomplete] as CCAutocomplete | undefined;
      if (!service || service.enabled === false) return [];
      return service.suggestQueries.split(",").map((name) => name.trim()).filter(Boolean);
    }

    let timer: ReturnType<typeof setTimeout> | undefined;
    let generation = 0;

    export function onInput(text: string, render: (groups: Map<string, Suggestion[]>) => void) {
      clearTimeout(timer);

      // Below a couple of characters the server matches nearly everything.
      if (text.length < 2) {
        render(new Map());
        return;
      }

      timer = setTimeout(async () => {
        // Each request claims a generation; a late reply from an older one is dropped.
        const mine = ++generation;
        const replies = await Promise.all(suggestQueries.map((name) => client.api.suggest.list(name, text)));
        if (mine !== generation) return;

        render(groupByCategory(replies.flat()));
      }, 150);
    }

    function groupByCategory(suggestions: Suggestion[]) {
      const groups = new Map<string, Suggestion[]>();

      for (const suggestion of suggestions) {
        // The category is a raw, possibly multilingual label.
        const heading = sysLang(suggestion.category ?? "", navigator.language) || "Other";
        const list = groups.get(heading) ?? [];
        list.push(suggestion);
        groups.set(heading, list);
      }

      return groups;
    }
    ```
  </Lang>

  <Lang value="angular">
    ```ts title="src/app/autocomplete.component.ts"
    import { ChangeDetectionStrategy, Component, computed, inject, resource, signal } from "@angular/core";
    import { sysLang } from "@sinequa/atomic";
    import type { CCApp, CCAutocomplete, Suggestion } from "@sinequa/atomic";
    import { SINEQUA } from "./sinequa";

    /**
     * The suggest queries behind the app's autocomplete web service. `app.autocomplete` names the
     * service; `suggest.get` takes one of the suggest queries it lists, never the service's name.
     */
    function suggestQueriesOf(app: CCApp): string[] {
      const service = app.webServices[app.autocomplete] as CCAutocomplete | undefined;
      if (!service || service.enabled === false) return [];
      return service.suggestQueries.split(",").map((name) => name.trim()).filter(Boolean);
    }

    @Component({
      selector: "app-autocomplete",
      changeDetection: ChangeDetectionStrategy.OnPush,
      template: `
        <input
          [value]="text()"
          (input)="text.set(value($event))"
          role="combobox"
          [attr.aria-expanded]="groups().length > 0"
          aria-autocomplete="list"
          aria-label="Search"
        />

        @if (suggestions.isLoading()) {
          <p>Looking…</p>
        }

        <ul role="listbox">
          @for (group of groups(); track group.heading) {
            <li role="presentation">
              <strong>{{ group.heading }}</strong>
              <ul>
                @for (suggestion of group.items; track suggestion.display) {
                  <li role="option" [attr.aria-selected]="false">
                    <button type="button" (click)="accept(suggestion)">{{ suggestion.display }}</button>
                  </li>
                }
              </ul>
            </li>
          }
        </ul>
      `,
    })
    export class AutocompleteComponent {
      private readonly client = inject(SINEQUA);

      readonly text = signal("");

      /** The configured suggest queries — read from CCApp, never hardcoded. */
      private readonly app = resource({ loader: () => this.client.api.app.get() });
      readonly suggestQueries = computed(() => {
        const app = this.app.value();
        return app ? suggestQueriesOf(app) : [];
      });

      readonly suggestions = resource({
        params: () => ({ text: this.text(), queries: this.suggestQueries() }),
        loader: async ({ params, abortSignal }) => {
          // Below two characters the server matches nearly everything.
          if (!params.queries.length || params.text.length < 2) return [];

          // `resource` aborts the previous load itself, so a stale reply is discarded
          // without a generation counter.
          abortSignal.throwIfAborted();
          const replies = await Promise.all(params.queries.map((name) => this.client.api.suggest.list(name, params.text)));
          return replies.flat();
        },
      });

      readonly groups = computed(() => {
        const byHeading = new Map<string, Suggestion[]>();

        for (const suggestion of this.suggestions.value() ?? []) {
          const heading = sysLang(suggestion.category ?? "", navigator.language) || "Other";
          byHeading.set(heading, [...(byHeading.get(heading) ?? []), suggestion]);
        }

        return [...byHeading].map(([heading, items]) => ({ heading, items }));
      });

      accept(suggestion: Suggestion) {
        this.text.set(suggestion.display);
      }

      value(event: Event) {
        return (event.target as HTMLInputElement).value;
      }
    }
    ```
  </Lang>

  <Lang value="react">
    ```tsx title="src/Autocomplete.tsx"
    import { sysLang } from "@sinequa/atomic";
    import type { CCApp, CCAutocomplete, Suggestion } from "@sinequa/atomic";
    import { useEffect, useMemo, useState } from "react";
    import { ready, sinequa } from "./sinequa";

    /**
     * The suggest queries behind the app's autocomplete web service. `app.autocomplete` names the
     * service; `suggest.get` takes one of the suggest queries it lists, never the service's name.
     */
    function suggestQueriesOf(app: CCApp): string[] {
      const service = app.webServices[app.autocomplete] as CCAutocomplete | undefined;
      if (!service || service.enabled === false) return [];
      return service.suggestQueries.split(",").map((name) => name.trim()).filter(Boolean);
    }

    export function Autocomplete({ onAccept }: { onAccept: (value: string) => void }) {
      const [text, setText] = useState("");
      const [queries, setQueries] = useState<string[]>([]);
      const [suggestions, setSuggestions] = useState<Suggestion[]>([]);

      // What feeds autocomplete is configuration, not a constant to invent.
      useEffect(() => {
        ready.then(() => sinequa.api.app.get()).then((app) => setQueries(suggestQueriesOf(app)));
      }, []);

      useEffect(() => {
        // Below two characters the server matches nearly everything.
        if (!queries.length || text.length < 2) {
          setSuggestions([]);
          return;
        }

        let active = true;
        const timer = setTimeout(async () => {
          const replies = await Promise.all(queries.map((name) => sinequa.api.suggest.list(name, text)));
          // The user types faster than the server answers: drop a stale reply.
          if (active) setSuggestions(replies.flat());
        }, 150);

        return () => {
          active = false;
          clearTimeout(timer);
        };
      }, [text, queries]);

      const groups = useMemo(() => {
        const byHeading = new Map<string, Suggestion[]>();

        for (const suggestion of suggestions) {
          const heading = sysLang(suggestion.category ?? "", navigator.language) || "Other";
          byHeading.set(heading, [...(byHeading.get(heading) ?? []), suggestion]);
        }

        return [...byHeading];
      }, [suggestions]);

      return (
        <>
          <input
            value={text}
            onChange={(event) => setText(event.target.value)}
            role="combobox"
            aria-expanded={groups.length > 0}
            aria-autocomplete="list"
            aria-label="Search"
          />

          <ul role="listbox">
            {groups.map(([heading, items]) => (
              <li key={heading} role="presentation">
                <strong>{heading}</strong>
                <ul>
                  {items.map((suggestion) => (
                    <li key={suggestion.display} role="option" aria-selected={false}>
                      <button type="button" onClick={() => onAccept(suggestion.display)}>
                        {suggestion.display}
                      </button>
                    </li>
                  ))}
                </ul>
              </li>
            ))}
          </ul>
        </>
      );
    }
    ```
  </Lang>
</CodeSample>

## Completing a filter value instead [#completing-a-filter-value-instead]

When the user is filling a facet rather than the search box, `suggest.field` returns matching **values of
columns**:

```ts title="completing an author name" partial
const authors = await client.api.suggest.field("smi", ["authors"]);
// → suggestions whose display is an actual value of the authors column

query.filters = filter.eq("authors", authors[0].display);
```

Passing the current `query` scopes the suggestions to the result set in view, so you offer values that will
actually match something.

## What the configuration decides [#what-the-configuration-decides]

`CCAutocomplete` — reachable as `app.webServices[app.autocomplete]` — carries the behaviour you should respect
rather than reinvent: whether autocomplete is `enabled`, which `suggestQueries` feed it, the
`inputLengthTrigger` below which nothing should be requested, and `groupSuggestionsByCategory`.

Reading `inputLengthTrigger` instead of hardcoding two characters is the difference between an interface that
follows the deployment and one that fights it.

## Pitfalls [#pitfalls]

<Accordions>
  <Accordion title="Suggestions arriving out of order">
    Type "rep", "repo", "report" quickly and three requests are in flight. They can answer in any order, so the
    list ends up showing suggestions for "rep" while the box reads "report".

    Every example above guards against it — a generation counter, `resource`'s own abort, or an `active` flag in
    the effect cleanup. Debouncing alone does not fix it: it only reduces how often it happens.
  </Accordion>

  <Accordion title="&#x22;Suggest query … not found in configuration&#x22;">
    `app.autocomplete` is the name of the autocomplete **web service**, not of a suggest query. Passing it to
    `suggest.get` fails with exactly that message, on a backend whose configuration is correct.

    `suggest.get` wants one of the service's `suggestQueries` — a comma-separated list in
    `app.webServices[app.autocomplete]`. Query each of them and merge the replies, as every example above does.
  </Accordion>

  <Accordion title="Hardcoding the autocomplete service name">
    The service to call is `app.autocomplete`, a name the administrator chose. A literal works on one deployment
    and returns nothing on the next.

    The same goes for the trigger length: `CCAutocomplete.inputLengthTrigger` exists precisely so the interface
    does not decide.
  </Accordion>

  <Accordion title="Displaying category raw">
    `category` is a label, and labels in Sinequa are multilingual strings — `people[fr]personnes`. Rendered raw, the
    heading shows every translation. `sysLang(category, locale)` returns the right one.
  </Accordion>

  <Accordion title="Using fetchSuggestQuery">
    It targets an older endpoint and is deprecated. `suggest.list` — `fetchSuggestions` as a free function — is the
    current one and covers the same ground.
  </Accordion>

  <Accordion title="Requesting on every keystroke with no lower bound">
    With one character the server matches nearly everything, which is slow to compute, large to transfer and
    useless to read. Respect `inputLengthTrigger`, defaulting to two.
  </Accordion>
</Accordions>

## What's next [#whats-next]

<Cards>
  <Card title="Query syntax" href="/atomic/search/query-syntax">
    Turning an accepted suggestion into a concept in the search text.
  </Card>

  <Card title="Filtering results" href="/atomic/search/filters">
    Where `suggest.field` values usually end up.
  </Card>

  <Card title="Localization" href="/atomic/integration/localization">
    Decoding multilingual labels properly.
  </Card>
</Cards>
