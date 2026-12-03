# Datasets and bulk queries (/atomic/search/datasets)



Two ways to get more than one answer at a time, for two different needs.

|                  | Use it for                                                                               |
| ---------------- | ---------------------------------------------------------------------------------------- |
| **Datasets**     | Named queries the administrator wrote, with parameters. Dashboards, analytics, counters. |
| **Bulk queries** | Several *ordinary* searches your code composed, in one round trip.                       |

<Callout title="Concept — a dataset">
  A dataset is a query stored on the server, in a *dataset web service*, and invoked by name. The SQL and the
  tuning live server-side; your code passes parameters and renders the result. It is how a dashboard tile gets its
  numbers without your application knowing how they are computed.
</Callout>

## Datasets [#datasets]

Three calls, and the first thing to do is discover what exists:

<TypeTable
  type="{
  &#x22;dataset.list(webserviceName)&#x22;: {
    type: &#x22;Promise<DatasetDescription[]>&#x22;,
    description: &#x22;The datasets available in that web service, each with a name and an optional description.&#x22;,
  },
  &#x22;dataset.get(webserviceName, datasetName, parameters?)&#x22;: {
    type: &#x22;Promise<Result>&#x22;,
    description: &#x22;Runs one dataset. Throws when the server returns an error envelope for it.&#x22;,
  },
  &#x22;dataset.getMany(webserviceName, { datasets?, parameters? })&#x22;: {
    type: &#x22;Promise<DataSet<Result>>&#x22;,
    description:
      &#x22;Runs several in one request, keyed by name. A failed one comes back as an error entry rather than throwing.&#x22;,
  },
}"
/>

<CodeSample id="datasets-dashboard" title="A dashboard from several datasets in one request">
  <Lang value="js">
    ```ts title="src/dashboard.ts"
    import { createAtomicClient } from "@sinequa/atomic";
    import type { DatasetError, Result } from "@sinequa/atomic";

    const client = createAtomicClient({
      app: "<your-app>",
      backendUrl: "https://<your-sinequa-server>",
    });

    await client.initializeConfig();
    await client.auth.login();

    // The dataset web service is named in the configuration, like every other service.
    const app = await client.api.app.get();
    const service = Object.entries(app.webServices).find(
      // The real values are mixed-case (`Dataset`), whatever the declared type says.
      ([, ws]) => ws.webServiceType.toLowerCase() === "dataset",
    )?.[0];

    if (!service) throw new Error("This application has no dataset web service.");

    // What can we ask for?
    for (const { name, description } of await client.api.dataset.list(service)) {
      console.log(name, description ?? "");
    }

    // One request, several datasets, shared parameters.
    const tiles = await client.api.dataset.getMany(service, {
      datasets: ["documentsPerSource", "searchesPerDay"],
      parameters: { period: "last30days" },
    });

    for (const [name, value] of Object.entries(tiles)) {
      // getMany does not throw: a failed dataset arrives as an error entry.
      if (isError(value)) {
        console.error(`${name} failed: ${value.errorMessage}`);
        continue;
      }
      console.log(`${name}: ${value.rowCount} row(s)`);
    }

    function isError(value: Result | DatasetError): value is DatasetError {
      return "errorCode" in value;
    }
    ```
  </Lang>

  <Lang value="angular">
    ```ts title="src/app/dashboard.service.ts"
    import { Injectable, inject, resource, signal } from "@angular/core";
    import type { DatasetError, Result } from "@sinequa/atomic";
    import { SINEQUA } from "./sinequa";

    @Injectable({ providedIn: "root" })
    export class DashboardService {
      private readonly client = inject(SINEQUA);

      /** The dataset web service name, read from the configuration. */
      readonly service = signal("");
      readonly period = signal("last30days");

      readonly tiles = resource({
        params: () => ({ service: this.service(), period: this.period() }),
        loader: ({ params }) => {
          if (!params.service) return Promise.resolve({});

          // One request for the whole dashboard rather than one per tile.
          return this.client.api.dataset.getMany(params.service, {
            datasets: ["documentsPerSource", "searchesPerDay"],
            parameters: { period: params.period },
          });
        },
      });

      /** getMany reports per-dataset failures inline instead of rejecting. */
      isError(value: Result | DatasetError): value is DatasetError {
        return "errorCode" in value;
      }
    }
    ```
  </Lang>

  <Lang value="react">
    ```ts title="src/useDashboard.ts"
    import type { DataSet, DatasetError, Result } from "@sinequa/atomic";
    import { useEffect, useState } from "react";
    import { ready, sinequa } from "./sinequa";

    export function isDatasetError(value: Result | DatasetError): value is DatasetError {
      return "errorCode" in value;
    }

    export function useDashboard(service: string, period: string) {
      const [tiles, setTiles] = useState<DataSet<Result>>({});

      useEffect(() => {
        if (!service) return;
        let active = true;

        ready
          .then(() =>
            // One request for the whole dashboard rather than one per tile.
            sinequa.api.dataset.getMany(service, {
              datasets: ["documentsPerSource", "searchesPerDay"],
              parameters: { period },
            }),
          )
          .then((next) => active && setTiles(next));

        return () => {
          active = false;
        };
      }, [service, period]);

      return tiles;
    }
    ```
  </Lang>
</CodeSample>

### Failures behave differently between the two [#failures-behave-differently-between-the-two]

This asymmetry is worth remembering:

* **`dataset.get`** throws when the server answers with an error envelope for that dataset — an `Error` carrying
  the server's `errorMessage`.
* **`dataset.getMany`** does not. Each entry of the returned record is either a `Result` or a `DatasetError`
  (`{ errorCode, errorMessage }`), so one broken tile does not take the dashboard down.

Narrow with `"errorCode" in value`, as the examples do.

<Callout type="warn" title="The dataset name is lowercased on its first letter">
  `dataset.get` lowercases the first character of the dataset name before building the URL. A dataset the
  administrator named `DocumentsPerSource` is requested as `documentsPerSource`. Harmless most of the time, but it
  explains a 404 that looks impossible.
</Callout>

## Bulk queries [#bulk-queries]

`client.api.query.bulk(queries, mode?)` sends several **ordinary** queries in one request and returns one
result per query, in order. Use it when a view needs two or three searches that would otherwise be sequential
round trips — a result list plus a sidebar counter, say.

```ts title="two searches, one round trip" partial
const [documents, people] = await client.api.query.bulk([
  { name: "<your-query>", text: "onboarding", pageSize: 10 },
  { name: "people", text: "onboarding", pageSize: 5 },
]);
```

Passing `"parallel"` as the mode asks the server to run them concurrently rather than in sequence.

Each result gets the same post-processing as a single search — pagination fields, the aggregations' `$hasMore`,
tree paths — so results are interchangeable with those of `query.search`.

## Pitfalls [#pitfalls]

<Accordions>
  <Accordion title="Hardcoding the dataset web service name">
    Like every service, it is named in `CCApp`. Find it by `webServiceType` (compared case-insensitively: a real server answers `Dataset`), or read the name the
    application was configured with. A literal breaks on the next deployment.
  </Accordion>

  <Accordion title="Expecting getMany to throw on a bad dataset">
    It resolves. A dataset that failed is present in the record as `{ errorCode, errorMessage }`, and code that
    reads `.rowCount` on it gets `undefined` rather than an exception — which then surfaces as a tile showing
    nothing, with no error anywhere.

    Check `"errorCode" in value` on every entry.
  </Accordion>

  <Accordion title="Typing a dataset result as a search Result without checking">
    `fetchDataset<T extends Result>` lets you narrow the shape, which is useful — a dataset returning aggregated
    rows does not look like a document search. But the generic is a *claim*, not a validation: nothing verifies the
    server's shape against `T`.

    Keep the default `Result` unless you know the dataset's shape, and narrow at the point of use.
  </Accordion>

  <Accordion title="Using bulk for datasets, or datasets for a plain search">
    They are not interchangeable. `bulk` takes `Query` objects — your searches, with your filters. Datasets are
    server-authored and take parameters, not filters.

    If you find yourself passing a `filters` array to a dataset, the query belongs in `query.search`. If you find
    yourself pasting SQL into `orderBy`, it probably belongs in a dataset.
  </Accordion>

  <Accordion title="Assuming bulk results come back in a different order">
    They are positional: result *i* corresponds to query *i*. There is no name to match on, so do not sort or
    filter the array before pairing it with your queries.
  </Accordion>
</Accordions>

## What's next [#whats-next]

<Cards>
  <Card title="Export" href="/atomic/search/export">
    Handing the user a file of a result set.
  </Card>

  <Card title="Query anatomy" href="/atomic/core/query">
    What goes into each of the queries a bulk call carries.
  </Card>

  <Card title="Audit" href="/atomic/integration/audit">
    Recording what a dashboard was used for.
  </Card>
</Cards>
