# Export (/atomic/search/export)



`client.api.query.export()&#x60; asks the server to render a result set as a file. Unlike every other call in this
library, it does not resolve to parsed data: at runtime it resolves to a &#x2A;*`Blob`** — the file itself — which
is yours to turn into a download.

> **The declared type is wrong.** `fetchQueryExport` is typed `Promise<Response>`, but it requests
> `responseType: "blob"`, so the value is a `Blob` (and `undefined` on a `204` or an empty body). Calling
> `.blob()` or reading `.headers` on it throws or gives `undefined`. The declaration is left as is because
> correcting it is a breaking type change: read the value as a `Blob`, with the cast shown below. The
> response headers, `content-disposition` included, are not reachable through this call: name the file
> yourself.

## Exporting the current results [#exporting-the-current-results]

<CodeSample id="export-download" title="Export, then hand the file to the browser">
  <Lang value="js">
    ```ts title="src/export.ts"
    import { createAtomicClient } from "@sinequa/atomic";
    import type { ExportQueryModel, Query } from "@sinequa/atomic";

    const client = createAtomicClient({
      app: "<your-app>",
      backendUrl: "https://<your-sinequa-server>",
    });

    await client.initializeConfig();
    await client.auth.login();

    // The export web service is named in the configuration, like every other one.
    const app = await client.api.app.get();

    export async function exportResults(query: Query) {
      const model: ExportQueryModel = {
        format: "Xlsx",
        export: "Result", // the whole result set, not just the current page
        webservice: app.queryExport,
        maxcount: 5000,
        queryName: query.name,
        filename: "search-results",
        // Omit to let the server decide which columns to include.
        exportedColumns: ["title", "modified", "docformat", "authors"],
      };

      // At runtime this resolves to a Blob (the file), although it is declared as a Response:
      // the cast tells the compiler what the value really is.
      const blob = (await client.api.query.export({
        model,
        appName: app.name ?? "<your-app>",
        query,
      })) as unknown as Blob | undefined;

      if (blob) download(blob, `${model.filename}.xlsx`);
    }

    function download(blob: Blob, name: string) {
      const url = URL.createObjectURL(blob);
      const anchor = document.createElement("a");
      anchor.href = url;
      anchor.download = name;
      anchor.click();

      // Release the blob, or it is held for the lifetime of the document.
      URL.revokeObjectURL(url);
    }
    ```
  </Lang>

  <Lang value="angular">
    ```ts title="src/app/export.service.ts"
    import { Injectable, inject, signal } from "@angular/core";
    import type { CCApp, ExportQueryModel, Query } from "@sinequa/atomic";
    import { SINEQUA } from "./sinequa";

    @Injectable({ providedIn: "root" })
    export class ExportService {
      private readonly client = inject(SINEQUA);

      readonly busy = signal(false);

      /**
       * Exports a result set and triggers the browser download. At runtime the call resolves to
       * a Blob — the file itself — although it is declared as a Response.
       */
      async export(app: CCApp, query: Query, format: ExportQueryModel["format"] = "Xlsx") {
        this.busy.set(true);

        try {
          const model: ExportQueryModel = {
            format,
            export: "Result",
            webservice: app.queryExport,
            maxcount: 5000,
            queryName: query.name,
            filename: "search-results",
          };

          const blob = (await this.client.api.query.export({
            model,
            appName: app.name ?? "",
            query,
          })) as unknown as Blob | undefined;

          if (blob) this.download(blob, `${model.filename}.${format.toLowerCase()}`);
        } finally {
          this.busy.set(false);
        }
      }

      private download(blob: Blob, name: string) {
        const url = URL.createObjectURL(blob);
        const anchor = document.createElement("a");
        anchor.href = url;
        anchor.download = name;
        anchor.click();

        // Release the blob, or it is held for the lifetime of the document.
        URL.revokeObjectURL(url);
      }
    }
    ```
  </Lang>

  <Lang value="react">
    ```ts title="src/useExport.ts"
    import type { CCApp, ExportQueryModel, Query } from "@sinequa/atomic";
    import { useCallback, useState } from "react";
    import { ready, sinequa } from "./sinequa";

    function download(blob: Blob, name: string) {
      const url = URL.createObjectURL(blob);
      const anchor = document.createElement("a");
      anchor.href = url;
      anchor.download = name;
      anchor.click();

      // Release the blob, or it is held for the lifetime of the document.
      URL.revokeObjectURL(url);
    }

    export function useExport(app: CCApp | undefined) {
      const [busy, setBusy] = useState(false);

      const run = useCallback(
        async (query: Query, format: ExportQueryModel["format"] = "Xlsx") => {
          if (!app) return;
          setBusy(true);

          try {
            const model: ExportQueryModel = {
              format,
              export: "Result",
              webservice: app.queryExport,
              maxcount: 5000,
              queryName: query.name,
              filename: "search-results",
            };

            await ready;
            // Resolves to a Blob at runtime, although it is declared as a Response.
            const blob = (await sinequa.api.query.export({
              model,
              appName: app.name ?? "",
              query,
            })) as unknown as Blob | undefined;

            if (blob) download(blob, `${model.filename}.${format.toLowerCase()}`);
          } finally {
            setBusy(false);
          }
        },
        [app],
      );

      return { run, busy };
    }
    ```
  </Lang>
</CodeSample>

## The model [#the-model]

<TypeTable
  type="{
  format: {
    type: '&#x22;None&#x22; | &#x22;Csv&#x22; | &#x22;Xlsx&#x22; | &#x22;Json&#x22;',
    description: &#x22;The output file format.&#x22;,
  },
  export: {
    type: '&#x22;None&#x22; | &#x22;Result&#x22; | &#x22;Selection&#x22; | &#x22;SavedQuery&#x22;',
    description:
      &#x22;What to export: the whole result set, the user's selection, or a saved query. Not the current page — a result set is exported in full, up to maxcount.&#x22;,
  },
  webservice: {
    type: &#x22;string&#x22;,
    description: &#x22;The export web service, from `app.queryExport`. Never a literal.&#x22;,
  },
  maxcount: {
    type: &#x22;number&#x22;,
    description: &#x22;Upper bound on exported rows. The server also enforces its own limit.&#x22;,
  },
  queryName: { type: &#x22;string&#x22;, description: &#x22;The query web service the result set came from.&#x22; },
  exportedColumns: {
    type: &#x22;string[]&#x22;,
    description: &#x22;Index column names to include. Omit to let the server's configuration decide.&#x22;,
  },
  filename: { type: &#x22;string&#x22;, description: &#x22;Suggested name, without the extension.&#x22; },
}"
/>

Exporting a **selection** means the documents the user picked, so your interface has to have tracked them —
`$selected` on each record is there for that, and it is yours to maintain.

## Pitfalls [#pitfalls]

<Accordions>
  <Accordion title="Treating the return value as data">
    Every other call resolves to parsed content; this one resolves to a `Blob`. Reading `.records` on it gives
    `undefined`, with no error.

    Use the `Blob` directly — `blob.text()` for a CSV you want to process in the page rather than download.
  </Accordion>

  <Accordion title="Leaking the object URL">
    `URL.createObjectURL` holds the blob until the document is unloaded or you revoke it. An export button used a
    dozen times then pins a dozen files in memory.

    `URL.revokeObjectURL(url)` right after the click, as the examples do.
  </Accordion>

  <Accordion title="Calling .blob() or reading headers on the result">
    The call is declared as `Promise<Response>`, so `response.blob()` and `response.headers.get(...)` type-check —
    and then fail: the value is already a `Blob`, which has neither (`TypeError: response.blob is not a function`).
    Cast it (`as unknown as Blob`) and use it as is.

    It also means the `content-disposition` header the server sends is out of reach through this call: derive the
    file name and extension from the `format` you requested. If you need the headers, send the request yourself with
    `client.http.post("api/v1/search.queryexport", body, { responseType: "response" })`.
  </Accordion>

  <Accordion title="Exporting the current page">
    There is no page-sized export: `export: "Result"` sends the whole result set, bounded by `maxcount` and by the
    server's own limit. Users who expect "export what I see" get more than that — say so in the interface, or
    export their selection instead.
  </Accordion>

  <Accordion title="Using ExportDialogModel">
    It is a deprecated duplicate of `ExportQueryModel` with different casing (`webService`, `maxCount`). Use
    `ExportQueryModel` — your editor already strikes the other one through.
  </Accordion>

  <Accordion title="A blank file in bearer mode">
    An export is a file the *browser* fetches semantics-wise, and a token-authenticated deployment needs the session
    cookie for that path. If exports come back empty while searches work, see [Bearer token](/atomic/auth/bearer) — the
    same cause as blank document previews.
  </Accordion>
</Accordions>

## What's next [#whats-next]

<Cards>
  <Card title="Datasets" href="/atomic/search/datasets">
    Server-authored queries, when an export is really a report.
  </Card>

  <Card title="Result anatomy" href="/atomic/core/result">
    `$selected`, and the fields an export can include.
  </Card>

  <Card title="The HTTP layer" href="/atomic/integration/http-layer">
    `responseType` and the other request options.
  </Card>
</Cards>
