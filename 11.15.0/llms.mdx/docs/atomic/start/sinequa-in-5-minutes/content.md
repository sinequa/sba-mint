# Sinequa in 5 minutes (/atomic/start/sinequa-in-5-minutes)



You do not need to administer Sinequa to build an interface on it, but you do need to know what the words mean.
Seven concepts cover everything in this documentation. None of them is a client-side idea — they all describe
things configured on the server, which is exactly why they keep appearing in your code.

## The shape of the system [#the-shape-of-the-system]

```mermaid
flowchart TB
  subgraph server["Sinequa server"]
    connectors["Connectors<br/>(SharePoint, mail, DBs…)"] --> index[("Index<br/>documents as typed rows")]
    app["Web application<br/><i>your app name</i>"] --> ws["Query web service<br/><i>_query</i>"]
    ws --> index
  end

  client["Your application"] -->|"GET api/v1/app"| app
  client -->|"POST api/v1/query"| ws
  ws -->|"records + aggregations"| client
```

## 1. The index [#1-the-index]

Sinequa crawls your content and stores it as **rows with typed columns** — much like a database table. A row is
a document; columns are `title`, `modified`, `size`, `docformat`, `treepath`, `authors`, plus whatever the
administrator mapped from the source (often into generic slots named `sourcestr1`, `sourcecsv2`…).

This is why filtering always names a column, and why a *display* label is not usable as a filter field. See
[Filtering results](/atomic/search/filters).

## 2. The connectors [#2-the-connectors]

What fills the index. Irrelevant to your code, with one consequence worth knowing: which metadata exists is a
property of the deployment, not of this library. A field your colleague uses may not exist in your index.

## 3. The web application — your `app` [#3-the-web-application--your-app]

An administrator declares a **web application** on the server: a named configuration for one front end. Its
name is the `app` value you pass to the client, and every request carries it.

It is not a namespace for your code — it is a set of decisions already made for you: which query web services
exist, which facets they expose, which tabs and sort options are offered, which index columns are searchable.

Read it with a single call, and your interface can build itself from it:

<CodeSample id="five-minutes-app" title="Ask the server what it offers">
  <Lang value="js">
    ```ts title="src/discover.ts"
    import { createAtomicClient } from "@sinequa/atomic";

    const client = createAtomicClient({
      app: "<your-app>",
      backendUrl: "https://<your-sinequa-server>",
    });

    await client.initializeConfig();
    await client.auth.login();

    const app = await client.api.app.get();

    // Query web services available to this application.
    console.log("queries:", Object.keys(app.queries));

    const query = app.queries[app.defaultQueryName ?? "<your-query>"];

    console.log("page size:", query.pageSize);
    console.log("facets:", query.aggregations?.map((a) => `${a.name} (${a.column})`));
    console.log("sort options:", query.sortingChoices?.map((s) => s.name));
    console.log("tabs:", query.tabSearch?.tabs?.map((t) => t.value));
    ```
  </Lang>

  <Lang value="angular">
    ```ts title="src/app/server-config.service.ts"
    import { Injectable, inject, resource } from "@angular/core";
    import { SINEQUA } from "./sinequa";

    /**
     * The server's own configuration, fetched once. Facets, tabs and sort options all
     * come from here — the interface should not hardcode a list the administrator owns.
     */
    @Injectable({ providedIn: "root" })
    export class ServerConfigService {
      private readonly client = inject(SINEQUA);

      readonly app = resource({
        loader: () => this.client.api.app.get(),
      });

      /** The query web service configuration this interface searches through. */
      readonly query = () => {
        const app = this.app.value();
        return app?.queries[app.defaultQueryName ?? "<your-query>"];
      };
    }
    ```
  </Lang>

  <Lang value="react">
    ```ts title="src/useServerConfig.ts"
    import type { CCApp, CCQuery } from "@sinequa/atomic";
    import { useEffect, useState } from "react";
    import { ready, sinequa } from "./sinequa";

    /**
     * The server's own configuration. Facets, tabs and sort options come from here —
     * the interface should not hardcode a list the administrator owns.
     */
    export function useServerConfig() {
      const [app, setApp] = useState<CCApp>();

      useEffect(() => {
        let active = true;
        ready
          .then(() => sinequa.api.app.get())
          .then((next) => {
            if (active) setApp(next);
          });
        return () => {
          active = false;
        };
      }, []);

      const query: CCQuery | undefined = app?.queries[app.defaultQueryName ?? "<your-query>"];

      return { app, query };
    }
    ```
  </Lang>
</CodeSample>

## 4. The web services — `_query` and friends [#4-the-web-services--_query-and-friends]

A **web service** is one configured operation. The library's calls always name the one they use, which is why
`name: "<your-query>"` appears in every search: it identifies the *query web service* to run, not the query itself.

| Kind             | What it configures                                        | Where it appears                                     |
| ---------------- | --------------------------------------------------------- | ---------------------------------------------------- |
| `query`          | Search: index selection, facets, tabs, sorting, relevance | `name` of every [query](/atomic/core/query)          |
| `preview`        | The cached, highlightable rendition of a document         | [Document preview](/atomic/documents/preview)        |
| `autocomplete`   | Suggestion sources for search-as-you-type                 | [Autocomplete](/atomic/search/autocomplete)          |
| `labels`         | User-applied tags, public and private                     | [Labels](/atomic/documents/labels)                   |
| `dataset`        | Named, parameterised queries — dashboards, analytics      | [Datasets](/atomic/search/datasets)                  |
| `queryexport`    | CSV/XLSX export of a result set                           | [Export](/atomic/search/export)                      |
| `sponsoredlinks` | Editorially promoted links, outside the engine's ranking  | [Sponsored links](/atomic/documents/sponsored-links) |

<Callout title="The default query name is not always `_query`">
  `_query` is the conventional name and the one used throughout this documentation, but it is only a default.
  Read `app.defaultQueryName`, or list `app.queries`, rather than assuming it.
</Callout>

## 5. Aggregations — what a facet really is [#5-aggregations--what-a-facet-really-is]

An **aggregation** counts documents per value of a column, computed over the whole result set and returned
*alongside* the results. "PDF (412), Word (87)" in a sidebar is an aggregation on `docformat`.

Three things follow, and each one has bitten someone:

* Aggregations come back **with the search response**, in `result.aggregations`. You do not request them
  separately for a normal search.
* Which aggregations exist is decided by the query web service, not by your code.
* Some aggregations are **distributions**: their items are ranges (dates, sizes), and the item's value is an
  expression rather than a value. Filtering on one needs a dedicated helper — see
  [Filtering results](/atomic/search/filters).

## 6. The principal — who is asking [#6-the-principal--who-is-asking]

A **principal** is the authenticated identity: the user, their groups, and their administrative flags. Security
is applied **in the index**, per document, from the access lists captured at crawl time.

The practical consequence is the one to remember: **results are already filtered by the user's rights**. Two
users running the identical query legitimately get different counts. There is nothing to check client-side, and
a document missing from the results may simply be one this user cannot see.

## 7. The session — a cookie and a token [#7-the-session--a-cookie-and-a-token]

Signing in exchanges credentials for two things: a **JWT in an HTTP-only cookie**, which JavaScript never sees,
and a **CSRF token**, which the library stores and sends back on every request. Any response may carry a
refreshed token, so an active user's session slides forward and does not expire under them.

You rarely deal with this directly — `login()` covers every mode the server supports — but it explains two
observable behaviours: requests need `credentials: "include"` (the default), and a document preview shown in an
`<iframe>` relies on the cookie rather than on any header your code sets. See
[How authentication works](/atomic/auth/how-it-works).

## That is the whole vocabulary [#that-is-the-whole-vocabulary]

<Cards>
  <Card title="Prerequisites" href="/atomic/start/prerequisites">
    What must exist on the server before your first request can succeed.
  </Card>

  <Card title="Your first search" href="/atomic/start/first-search">
    Put all seven concepts to work, step by step.
  </Card>

  <Card title="Glossary" href="/atomic/start/glossary">
    The same terms, in one page, for looking up later.
  </Card>
</Cards>
