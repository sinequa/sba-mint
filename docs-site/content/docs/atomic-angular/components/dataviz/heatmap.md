---
title: Heatmap
sidebar_class_name: new
---

`<Heatmap>` renders a two-dimensional Sinequa aggregation — a cross-distribution — as a grid of intensity-shaded cells. It ships from the main entry point and needs **no charting dependency**.

## Features

- Decodes the **three encodings** Sinequa uses for a cross-distribution.
- **Axis labels are real buttons**: clicking a whole row or column is supported.
- **Quantile colour scale**, so skewed distributions stay readable.
- Axes truncated to the most significant rows and columns, not to the first ones returned.
- Accessible and selectable — it is DOM, not a canvas.

### Why CSS grid rather than a canvas

A heatmap is capped at `maxX` × `maxY` (20 × 20 by default), so the node count stays in the hundreds and the DOM handles it comfortably. That choice buys three things a canvas cannot give: axis labels that are clickable without hit-testing painted pixels, screen-reader access, and theming through classes. Do not lift the caps into the thousands — past that point a canvas is the right tool and the trade-off reverses.

### The three encodings

Sinequa packs both dimensions into a single `value` string, in one of three shapes. Pick the one matching your aggregation; if unsure, log a single `item.value` and compare.

| `encoding.kind` | `item.value` looks like | Decoded by |
|---|---|---|
| `"separator"` | `Apple$@$Steve Jobs` | splitting on the delimiter |
| `"cooccurrence"` | `(Bill Gates)#(Microsoft)` | stripping outer parentheses, splitting on `)#(` |
| `"cross"` | ``​`Apple/Steve Jobs`:(company:`Apple` AND person:`Steve Jobs`)`` | labels from `display`, values from the fielded expression |

The `"cross"` form needs **both** fields: `display` carries the labels, `value` carries the filterable values. When the expression does not parse, the component falls back to the display labels rather than dropping the cell.

## Usage

```typescript title="sample.component.ts"
import { HeatmapComponent, type HeatmapCellSelection } from '@sinequa/atomic-angular';

@Component({
  selector: 'sample',
  imports: [HeatmapComponent],
  // The host needs a resolved height: the grid fills it.
  template: `
    <div class="h-80">
      <Heatmap
        [aggregation]="crossAggregation()"
        [encoding]="{ kind: 'separator', separator: '$@$' }"
        (cellSelected)="onCell($event)"
        (axisSelected)="onAxis($event)" />
    </div>
  `,
})
export class SampleComponent {
  private readonly aggregations = inject(AggregationsStore);
  readonly crossAggregation = computed(() => this.aggregations.getAggregation('SourceByFileType'));

  onCell(selection: HeatmapCellSelection) { /* build a filter on both dimensions */ }
  onAxis(selection: HeatmapAxisSelection) { /* filter a whole row or column */ }
}
```

## API Reference

### Inputs

| Name | Type | Required | Description |
|------|------|:--------:|-------------|
| `aggregation` | `AggregationLike \| undefined` | | The two-dimensional aggregation to render. Default: `undefined`. |
| `encoding` | `HeatmapEncoding` | | How both dimensions are encoded in `item.value`. Default: `{ kind: 'separator', separator: '$@$' }`. |
| `maxX` | `number` | | Columns kept, ranked by total weight. Default: `20`. |
| `maxY` | `number` | | Rows kept, ranked by total weight. Default: `20`. |
| `emptyLabel` | `string` | | Text shown when there is nothing to display. Default: `'No data'`. |
| `class` | `string` | | Extra classes for the host element. Default: `''`. |

### Outputs

| Name | Payload | Description |
|------|---------|-------------|
| `cellSelected` | `HeatmapCellSelection` | A cell was clicked. Carries both labels **and** both filterable values, plus the count. |
| `axisSelected` | `HeatmapAxisSelection` | An axis label was clicked: `{ axis: 'x' \| 'y', label }`. |

## Schemas

### Component Interaction

```mermaid
flowchart TD
  A[aggregation input] --> B[buildHeatmap]
  B --> C{encoding kind}
  C -- separator --> D[split on delimiter]
  C -- cooccurrence --> E[strip parens, split on )#(]
  C -- cross --> F[display for labels, expression for values]
  D --> G[rank axes by total weight]
  E --> G
  F --> G
  G --> H[truncate to maxX / maxY]
  H --> I[quantileScale over cell counts]
  I --> J[CSS grid of buttons]
  J -- click cell --> K[cellSelected]
  J -- click axis label --> L[axisSelected]
```

### Store Interaction

```mermaid
flowchart LR
  S[AggregationsStore] -- getAggregation --> H[Host component]
  H -- aggregation input --> M[Heatmap]
  M -- cellSelected --> H
  H -- toFilter --> A[AggregationsService]
  A -- LegacyFilter --> Q[QueryParamsStore]
```

The component reads no store of its own. Like `<Aggregation>` in controlled mode, it takes its data as an input and reports through outputs — the host decides what a click means.

## Notes

- **Colour scale.** Intensity comes from a quantile scale, not from `count / max`. Real distributions are heavily skewed, and a linear ramp flattens every cell but the largest to near-transparent. Quantiles give each bucket the same *number* of cells, so contrast lands where the data actually varies.
- **Missing combinations** are rendered as a faint neutral rather than left blank, so the grid still reads as a grid instead of developing holes.
- **Colours** come from the galactik primitive ramps, resolved at runtime with an inlined fallback.
