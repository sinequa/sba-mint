# Server configuration (/atomic/core/server-config)



Almost nothing about a Sinequa interface is your decision. Which facets exist, which tabs, which sort options,
which columns are searchable and what they are called — all of it is configured on the server, and `GET
api/v1/app` hands you the whole tree.

An interface that hardcodes that list works until the administrator changes it. One that reads it adapts.

<Callout title="Concept — the CC prefix">
  Types starting with `CC` are *configuration* types: `CCApp`, `CCQuery`, `CCColumn`. They describe what the
  administrator set up, as your code reads it. You never construct one.
</Callout>

## Reading it [#reading-it]

<CodeSample id="server-config-read" title="Build the interface from the configuration">
  <Lang value="js">
    ```ts title="src/interface-shape.ts"
    import { createAtomicClient, sysLang } from "@sinequa/atomic";
    import type { CCApp, CCQuery } from "@sinequa/atomic";

    const client = createAtomicClient({
      app: "<your-app>",
      backendUrl: "https://<your-sinequa-server>",
    });

    await client.initializeConfig();
    await client.auth.login();

    const app: CCApp = await client.api.app.get();

    // Which query web service to search through. Do not assume "<your-query>".
    const queryName = app.defaultQueryName ?? Object.keys(app.queries)[0];
    const query: CCQuery = app.queries[queryName];

    describe(query);

    function describe(query: CCQuery) {
      console.log("page size:", query.pageSize);

      // Facets to render, in the order the administrator put them.
      for (const aggregation of query.aggregations ?? []) {
        console.log(`facet ${aggregation.name} on column ${aggregation.column}`);
      }

      // Sort options: `sort` on a query takes one of these names, not an SQL clause.
      for (const choice of query.sortingChoices ?? []) {
        // Labels come in Sinequa's multilingual format; decode before displaying.
        console.log(`sort ${choice.name}: ${sysLang(choice.display ?? choice.name, "en-US")}`);
      }

      // Tabs, each of which the server counts separately.
      for (const tab of query.tabSearch?.tabs ?? []) {
        console.log(`tab ${tab.value}${tab.isDefault ? " (default)" : ""}`);
      }
    }
    ```
  </Lang>

  <Lang value="angular">
    ```ts title="src/app/server-config.service.ts"
    import { Injectable, computed, inject, resource } from "@angular/core";
    import { sysLang } from "@sinequa/atomic";
    import { SINEQUA } from "./sinequa";

    /**
     * The server's configuration, fetched once and shared. Facets, tabs and sort
     * options are read from here rather than hardcoded, so an administrator's change
     * reaches the interface without a release.
     */
    @Injectable({ providedIn: "root" })
    export class ServerConfigService {
      private readonly client = inject(SINEQUA);

      readonly app = resource({ loader: () => this.client.api.app.get() });

      readonly query = computed(() => {
        const app = this.app.value();
        if (!app) return undefined;
        return app.queries[app.defaultQueryName ?? Object.keys(app.queries)[0]];
      });

      readonly facets = computed(() => this.query()?.aggregations ?? []);
      readonly tabs = computed(() => this.query()?.tabSearch?.tabs ?? []);

      /** Sort labels are multilingual strings; decode them for the current locale. */
      readonly sortOptions = computed(() =>
        (this.query()?.sortingChoices ?? []).map((choice) => ({
          name: choice.name,
          label: sysLang(choice.display ?? choice.name, navigator.language),
        })),
      );
    }
    ```
  </Lang>

  <Lang value="react">
    ```ts title="src/useServerConfig.ts"
    import { sysLang } from "@sinequa/atomic";
    import type { CCApp, CCQuery } from "@sinequa/atomic";
    import { useEffect, useMemo, useState } from "react";
    import { ready, sinequa } from "./sinequa";

    /**
     * The server's configuration, fetched once. Facets, tabs and sort options are read
     * from here rather than hardcoded, so an administrator's change reaches the
     * interface without a release.
     */
    export function useServerConfig() {
      const [app, setApp] = useState<CCApp>();

      useEffect(() => {
        let active = true;
        ready
          .then(() => sinequa.api.app.get())
          .then((next) => active && setApp(next));
        return () => {
          active = false;
        };
      }, []);

      const query: CCQuery | undefined = useMemo(() => {
        if (!app) return undefined;
        return app.queries[app.defaultQueryName ?? Object.keys(app.queries)[0]];
      }, [app]);

      const sortOptions = useMemo(
        () =>
          (query?.sortingChoices ?? []).map((choice) => ({
            name: choice.name,
            // Labels are multilingual strings; decode for the current locale.
            label: sysLang(choice.display ?? choice.name, navigator.language),
          })),
        [query],
      );

      return {
        app,
        query,
        facets: query?.aggregations ?? [],
        tabs: query?.tabSearch?.tabs ?? [],
        sortOptions,
      };
    }
    ```
  </Lang>
</CodeSample>

## What `CCApp` contains [#what-ccapp-contains]

<TypeTable
  type="{
  queries: {
    type: &#x22;Record<string, CCQuery>&#x22;,
    description:
      &#x22;The query web services, keyed by name. Everything that shapes a search lives in one of these.&#x22;,
  },
  defaultQueryName: {
    type: &#x22;string&#x22;,
    description: &#x22;Which of them to use by default. Read it instead of assuming _query.&#x22;,
  },
  indexes: {
    type: &#x22;{ _: CCIndex } & Record<string, CCIndex>&#x22;,
    description:
      &#x22;The index schemas. The `_` key is the merged schema across all indexes — where a column's real definition is found.&#x22;,
  },
  webServices: {
    type: &#x22;Record<string, CCWebService>&#x22;,
    description: &#x22;The configured services and their kind: preview, autocomplete, labels, dataset… The query web services are in `queries`, not here, and `webServiceType` is mixed-case on a real server (`Autocomplete`, `Preview`) although it is typed lowercase — compare it case-insensitively.&#x22;,
  },
  &#x22;labels · preview · autocomplete · sponsoredLinks · queryExport&#x22;: {
    type: &#x22;string&#x22;,
    description: &#x22;The name of the service to use for each of those features, so you do not hardcode one.&#x22;,
  },
  lists: {
    type: &#x22;Record<string, CCList>&#x22;,
    description: &#x22;Administrator-managed value lists — for a dropdown whose options are curated server-side.&#x22;,
  },
  data: {
    type: &#x22;Record<string, unknown>&#x22;,
    description: &#x22;Free-form application data set by the administrator.&#x22;,
  },
  customJSONs: {
    type: &#x22;Array<{ name; data; … }>&#x22;,
    description:
      &#x22;The real extension point: arbitrary JSON declared server-side and read by your interface. Use it for configuration that should change without a deployment.&#x22;,
  },
  versionId: { type: &#x22;string&#x22;, description: &#x22;Changes when the configuration changes — the basis of a refresh check.&#x22; },
  apiVersion: { type: &#x22;string&#x22;, description: &#x22;The server's API version.&#x22; },
}"
/>

`CCQuery` is where a search's shape comes from: `pageSize`, `aggregations`, `columnsInfo`, `sortingChoices`,
`scopes`, `tabSearch`, plus relevance settings (`sCMode`, `questionPrecision`, `questionStrategy`, `isNeural`)
and which indexes it searches.

## Columns and their aliases [#columns-and-their-aliases]

An interface talks about `recordType`; the index stores `sourcestr1`. That mapping is configuration, and it
exists at two levels — per query web service, and in the index schema.

`resolveToColumnName` walks both, in the right order:

```ts title="resolving a display alias to a real column" partial
import { resolveToColumnName } from "@sinequa/atomic";

const column = resolveToColumnName("recordType", app, "<your-query>");
// "sourcestr1" — the query web service's aliases win over the index schema

filters = filter.eq(column ?? "recordType", "email");
```

Passing the query name matters: an alias declared on the query web service takes precedence over the same alias
in the index schema. Without it, only the schema is consulted.

The query name is matched against the keys of `app.queries` without regard to case, an exact key winning over a key that
only differs by case. Up to 2.11.1 only a lower-case key was found, so a query declared with a mixed-case key
silently skipped its own columns.

The query's aliases are a comma-separated list, and the server writes a space after the comma
(`"treepath, source"`): each item is trimmed before the comparison, and the comparison is **exact** (and
case-sensitive) — `"source"` does not match a column aliased `"resource"`. Only aliases resolve: a string that is
already a real column name, and no alias, gives `undefined`, hence the `?? name` above. Up to 2.11.1 the items were not trimmed — a second alias after `", "` never matched — and an
index-schema alias written as a string was matched by substring.

<Callout type="warn" title="The two `aliases` fields have different types">
  `CCColumnInfo.aliases` is a **comma-separated string**; `CCColumn.aliases&#x60; is a &#x2A;*`string[]`**. That is why
  resolution has two branches, and why reading one as the other silently finds nothing.
</Callout>

`makeColumn(name, type, typeModifier?, aliases?)` builds a `CCColumn` from the textual type the server reports,
translating it into the engine's enums. `extraColumns` holds the fourteen system columns a record carries but
the index schema does not declare — `id`, `text`, `matchlocations`, `accesslists` and the like.

## Pitfalls [#pitfalls]

<Accordions>
  <Accordion title="resolveToColumnName on an app with no merged schema">
    `app.indexes._` is the schema merged across every index, and a configuration need not carry it. The call
    returns `undefined` in that case, like any other unresolved alias — no guard needed.

    Before 2.5.0 it dereferenced the key unconditionally and raised a `TypeError` there, which is why older code
    often wraps it in `app.indexes?._ ? … : undefined`.
  </Accordion>

  <Accordion title="Displaying a label raw shows the other languages">
    Labels in the configuration — sorting choices, tab names, column labels — use Sinequa's inline multilingual
    format:

    ```text title="what a raw label looks like"
    all[fr]tous[de]alle
    ```

    `sysLang(label, locale)` returns the right one, and returns the string unchanged when it is not multilingual.
    See [Localization](/atomic/integration/localization).
  </Accordion>

  <Accordion title="Assuming _query exists">
    It is a convention. `app.defaultQueryName` is the configured answer, and `Object.keys(app.queries)` is the
    exhaustive one. An application shipped against one deployment and installed on another is where this bites.
  </Accordion>

  <Accordion title="Fetching the configuration on every search">
    `CCApp` is a large object and it changes when an administrator edits it — which is to say, rarely. Fetch it
    once at start-up and keep it.

    `versionId` is what changes when the configuration does, if you ever need to check for staleness.
  </Accordion>
</Accordions>

## What's next [#whats-next]

<Cards>
  <Card title="Tabs, scopes and sorting" href="/atomic/search/tabs-scopes-sorting">
    Putting the configured tabs and sort options to work.
  </Card>

  <Card title="Aggregations" href="/atomic/search/aggregations">
    Rendering the facets this configuration declares.
  </Card>

  <Card title="Localization" href="/atomic/integration/localization">
    Decoding multilingual labels, and telling the server which language to answer in.
  </Card>
</Cards>
