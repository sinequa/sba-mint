# Export

Dialog to export the current query results (or a selection) to CSV / XLSX / JSON. Invoked via the `Export` callable. The output format uses the galactik `SelectMenu`, the columns use it in **multiple** mode, and the max-lines field is a plain number input — the whole dialog is a [signal form](https://angular.dev/guide/forms/signals) (no `ngModel`).

## Example

<demo-export></demo-export>

```ts
import { Export } from "@sinequa/atomic-angular";

// export the current query results…
Export.call(undefined, { injector });

// …or a selection (flips the "from" toggle to Selection)
Export.call(selectionIds, { injector });
```

## A selection made in several searches

The server exports the selected ids that the query it receives also returns. A selection can span several searches
(the selection survives a new search), so the query of the current search would drop the ids picked earlier. What the
export sends depends on the query's `allowEmptySearch`:

- **Empty search allowed**: only the query name is sent. The bare query returns every document, so one file holds the
  whole selection.
- **Empty search not allowed**: the server answers a bare query with an empty file, so the export has to use real
  queries. `SelectionStore` remembers the query active when each document was selected (`multiSelectionQueries`), and
  the export runs **one export per search**. The dialog warns the user beforehand with a notice giving the number of
  files. Limit: the server takes one query per export, so such a selection is downloaded as several files, and
  `maxCount` applies to each of them.

### Empty search not allowed: one file per search

<demo-export-several-searches></demo-export-several-searches>

```ts
import { Export, QueryParamsStore, SelectionStore } from "@sinequa/atomic-angular";

// Each search's query is remembered when the document is selected
queryParams.setFromUrl("#/search?q=contract");
selection.addArticleToMultiSelection(contractArticle);
queryParams.setFromUrl("#/search?q=nuclear");
selection.addArticleToMultiSelection(nuclearArticle);

// allowEmptySearch is false: the dialog shows "2 files", the download saves one file per search
Export.call(selection.multiSelection().map(a => a.id), { injector });
```

### Empty search allowed: a single file

<demo-export-empty-search-allowed></demo-export-empty-search-allowed>

```ts
// allowEmptySearch is true: no notice, one export with the query name only, one file with the whole selection
Export.call(selection.multiSelection().map(a => a.id), { injector });
```

## Notes

- Backed by `AppStore` (reads the `queryExport` web service for the exportable columns and `allowEmptySearch`), `QueryParamsStore`, `SelectionStore` (the query of each selected document) and `ExportService` (all `providedIn: 'root'`).
- The form fields (`format`, `columns`, `maxCount`) live in a single `form()` — the `SelectMenu`s are wired to the fields via `[value]`/`(valueChange)`, the number input is controlled on its field.
- _Download_ is asynchronous: the button is disabled and shows an animated spinner with "Downloading…" while the request runs, and the dialog closes once the file has been saved. If the request fails, the dialog stays open with an error message so the user can retry; closing it meanwhile (Cancel, Escape) cancels the request.
- The demo seeds a sample `queryexport` web service and stubs `api/v1/query.export` with a 2.5 s delay (so the spinner is visible), then returns a small CSV that is saved locally.
