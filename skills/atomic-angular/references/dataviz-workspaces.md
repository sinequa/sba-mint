# Dataviz and document workspaces

Contents: Dataviz (main entry, `/charts`, `/charts/heatmap`) - Document workspaces (`/document-workspaces`) - Custom elements (`/workspace-elements`).

## Dataviz

All dataviz components follow the controlled-mode contract of `<Aggregation>`: they take an `aggregation` / `aggregations` input (type `AggregationLike`, a `@sinequa/atomic` `Aggregation` fits without cast), never read or write `QueryParamsStore` / `AggregationsStore`, and report clicks through outputs. Feed them from `queryService.result().aggregations` (`AggregationsStore` is empty unless your page fills it, see `services.md`) or `fetchQuery()` and turn the output into a filter yourself (for example `QueryParamsStore.addFilter(...)`). Give the host a resolved height (a canvas in a zero-height parent renders blank).

| Component | Entry point | Selector and main inputs / outputs |
| --- | --- | --- |
| `HeatmapComponent` | main | `<Heatmap [aggregation] [encoding] [maxX]=20 [maxY]=20 [emptyLabel]>`, CSS grid, no dependency |
| `TagCloudComponent` | main | `<TagCloud [aggregations] [limit]=50 [countThreshold] [uniformRepartition] [showCount] (tagSelected)>` |
| `WordCloudComponent` | main | `<WordCloud ...same inputs... (tagSelected)>` compact spiral layout |
| `AggregationChartComponent` | `/charts` | `<AggregationChart [aggregation] [type]="bar\|pie\|doughnut" [label] [limit]=10 [asPercentage] [weightField] [emptyLabel] (itemSelected)>` |
| `AggregationTimelineComponent` | `/charts` | `<AggregationTimeline [series] [mask]="YYYY-MM-DD" [enableSelection] [dashSecondary] (rangeSelected)>` |
| `AggregationHeatmapComponent` | `/charts/heatmap` | `<AggregationHeatmap [aggregation] [encoding] [maxX] [maxY] [enableAxisSelection] (cellSelected) (axisSelected)>`, canvas, for big matrices |

`/charts` needs the optional peer `chart.js ^4.4`; `/charts/heatmap` also needs `chartjs-chart-matrix ^3`. Importing the entry points registers nothing; Chart.js registration happens in `ChartCanvas` (idempotent). The Chart.js entry points rebuild when the color theme flips. Example:

```ts
import { AggregationChartComponent } from "@sinequa/atomic-angular/charts";
@Component({
  imports: [AggregationChartComponent],
  template: `<div class="h-64"><AggregationChart [aggregation]="agg()" label="Documents" (itemSelected)="onSelect($event)" /></div>`,
})
```

## Document workspaces

A workspace is a user-managed set of documents (created, uploaded into, shared, previewed). Backed by the Agent Workspace API of `@sinequa/atomic` (`api/v2/agent-workspace/*`): needs `@sinequa/atomic >=2.10` with this lib, and a backend exposing that API. (In the API vocabulary a workspace is a "container"; the Angular API says workspace.) Not available in the 1.x line.

Prerequisites: a configured client, Transloco with the `document-workspaces` scope (en, fr, de, ja) copied by `transloco-scoped-libs`, `provideTranslocoMessageformat()` (plurals are ICU), the app's Tailwind build scanning the library, and a `tus` upload endpoint.

```ts
import { WorkspacesShell } from "@sinequa/atomic-angular/document-workspaces";
@Component({
  imports: [WorkspacesShell],
  template: `<workspaces-shell class="h-[40rem]" uploadEndpoint="/tus" [workspaceId]="id() ?? null" (workspaceIdChange)="open($event)" />`,
})
```

- `<workspaces-shell>` is the whole view (list, detail with documents and preview, dialogs, upload tracker). Inputs: `uploadEndpoint` (default `""` = uploads fail or never start; a relative path resolves against `backendUrl`), `workspaceId` (two-way model, `null` = list), `queryName` (default `"_query"`, used by the preview), `theme` (`"light" | "dark" | null`). Outputs: `workspaceCreated`, `workspaceUpdated`, `askFollowUp` (`AskFollowUp`). Method `addWorkspace()`. It fills its parent (`h-full`): without a parent height it renders blank.
- Building blocks for a custom layout, all reading the same `WorkspacesStore`: `WorkspaceList`, `UploadTracker`, `PickWorkspace` (callable picker dialog), `WorkspaceMention` and its parts (`WorkspaceMentionList`, `...Search`, `...SelectAll`, `...Tabs`, `...New`, `...Rows`, `injectWorkspaceMention`), `ConfirmAction`, `Dropzone`, `WriterOnly`, `WorkspaceRoleTag`, `DocumentStatusBadge`, `DocumentTypeIcon`; state and services: `WorkspacesStore`, `UploadService`, `UploadTrackerStore`, `UPLOAD_FACTORY`, `CurrentUserService`, `PrincipalDirectory`; composables `injectSelection`, `injectTextSearch`, `injectWorkspaceFilter`, `injectDocumentLabels`, `injectOnlineStatus`. None of the parts navigates or opens a dialog it does not own: each one emits what the user asked for.
- Known limit (documented): `<document-preview-panel>` cannot preview a freshly uploaded document until the backend listing carries the index id.

## Custom elements (`/workspace-elements`)

For pages that are not Angular: `<lexiq-workspaces>` (attributes `upload-endpoint`, `query-name`, `theme`, `workspace-id`; methods `showList()`, `showDetail(id)`, `addWorkspace()`; events `lexiq-workspaces:workspace-created`, `:workspace-updated`, `:ask-followup`), `<lexiq-workspace-picker>` (methods `openSaveCard(anchor, { documents })`, `openMoveMenu(anchor, documentIds, { fromWorkspaceId })`; events `save`, `moved`), `<lexiq-workspace-mention-list>`. Importing the entry registers nothing: in Angular add `provideLexiqWorkspacesElements()`; in plain JS `await bootstrapLexiqWorkspacesElements({ providers: [...] })`; or `defineLexiqWorkspaces(injector)` / `defineLexiqWorkspacePicker(injector)` / `defineLexiqWorkspaceMentionList(injector)` / `registerLexiqWorkspacesElements(injector)`. Requires the optional peer `@angular/elements`. The elements render in the page DOM (no shadow root): the page provides the styles (Tailwind scan + galactik tokens, or the ready-made `@sinequa/atomic-angular/workspace-elements/styles/lexiq-workspaces.css`). An Angular app should use the components of `/document-workspaces` directly instead.
