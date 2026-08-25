---
title: Aggregation Timeline
sidebar_class_name: new
---

`<AggregationTimeline>` renders one or more time-bucketed aggregations as a step line, with drag-to-select range selection.

Ships from the **secondary entry point** `@sinequa/atomic-angular/charts`, which requires `chart.js`:

```bash
npm i chart.js
```

`chart.js` is an **optional** peer dependency — an application that never imports from `/charts` does not need it.

## Features

- **Gap filling**: buckets the server omitted are drawn flat at zero, not skipped.
- **Drag-to-select** range selection, without d3.
- Compare periods with dashed secondary series.
- Adaptive resolution helper for wide time ranges.

### No d3

The d3 timeline this replaces was around 800 lines. The mapping:

| d3 | here |
|---|---|
| `d3.curveStep` | `stepped: "middle"` |
| `d3.area()` | `fill: true` with an alpha-derived colour |
| `d3.scaleUtc` + axis | a `category` axis over labels resolved in `timeline-data.ts` |
| `d3.brushX` | `createTimelineBrushPlugin()`, ~60 lines |
| `d3.bisector` tooltip | `interaction: { mode: 'index', intersect: false }` |
| gap filling, resolution picking | pure functions |

The real gain is not the removed dependency: all the time-axis logic became pure and testable instead of being welded to the rendering.

### A `category` axis, never `time`

Chart.js can do a real time axis, but only with a date adapter, which this library does not ship. The time axis is resolved up front and Chart.js is handed ready-made string labels.

> Setting `scales.x.type = 'time'` without an adapter **compiles perfectly** and then throws at runtime: *"This method is not implemented: Check that a complete date adapter is provided."*

### Gap filling

Sinequa returns only populated buckets. Three days with no activity are not zeros — they are absent, and a naive chart draws a straight line across them.

```
aggregation: [    # #         # # #   #     # #       # # #    ]
series:      [  0 # # 0     0 # # # 0 # 0 0 # # 0   0 # # # 0  ]
```

The component distinguishes two cases, and the difference matters: a bucket **inside** a series' own range with no events is `0` and drawn flat; a bucket **outside** it is `null` and bridged by `spanGaps`. Confusing the two makes the chart lie in one direction or the other.

## Usage

```typescript title="sample.component.ts"
import { AggregationTimelineComponent, type TimelineRange } from '@sinequa/atomic-angular/charts';

@Component({
  selector: 'sample',
  imports: [AggregationTimelineComponent],
  template: `
    <div class="h-72" (dblclick)="zoomOut()">
      <AggregationTimeline
        [series]="timelineSeries()"
        mask="YYYY-MM-DD"
        (rangeSelected)="zoomIn($event)" />
    </div>
  `,
})
export class SampleComponent {
  private readonly zoomStack = signal<readonly TimelineRange[]>([]);
  readonly currentRange = computed(() => this.zoomStack().at(-1));

  readonly timelineSeries = computed(() => [
    { label: 'Searches', primary: true, aggregation: this.searches() },
  ]);

  zoomIn(range: TimelineRange) {
    if (range.from === range.to) return;
    this.zoomStack.update(stack => [...stack, range]);
    // In a real application: push a date filter and refetch, possibly at a finer mask.
  }

  zoomOut() {
    this.zoomStack.update(stack => stack.slice(0, -1));
  }
}
```

## API Reference

### Inputs

| Name | Type | Required | Description |
|------|------|:--------:|-------------|
| `series` | `readonly TimelineSeriesInput[]` | | Series to plot, each carrying an aggregation of date buckets. Default: `[]`. |
| `mask` | `TimelineMask \| undefined` | | Bucket width. **Without it there is no gap filling.** Default: `'YYYY-MM-DD'`. |
| `enableSelection` | `boolean` | | Enable the drag-to-select brush. Default: `true`. |
| `dashSecondary` | `boolean` | | Render every second series dashed — the "previous period" convention. Default: `false`. |
| `emptyLabel` | `string` | | Text shown when there is nothing to display. Default: `'No data'`. |
| `class` | `string` | | Extra classes for the host element. Default: `''`. |

### Outputs

| Name | Payload | Description |
|------|---------|-------------|
| `rangeSelected` | `TimelineRange` | First and last bucket labels covered by the drag. |

## Schemas

### Component Interaction

```mermaid
flowchart TD
  A[series input] --> B[buildTimeline]
  B --> C[parse bucket keys, local time]
  C --> D[build complete axis at mask step]
  D --> E{bucket present?}
  E -- yes --> F[value]
  E -- no, inside series range --> G[0, drawn flat]
  E -- no, outside range --> H[null, bridged by spanGaps]
  F --> I[computed ChartConfiguration]
  G --> I
  H --> I
  I --> J[ChartCanvas]
  K[timeline brush plugin] --> J
  J -- mouseup --> L[rangeSelected]
```

### Store Interaction

```mermaid
flowchart LR
  S[AggregationsStore] -- getAggregation --> H[Host component]
  H -- series input --> T[AggregationTimeline]
  T -- rangeSelected --> H
  H -- push range on stack --> H
  H -- date filter --> Q[QueryParamsStore]
  Q -- refetch --> S
```

## Notes

- **`(rangeSelected)` only reports a range.** If the host does nothing with it, you drag, a rectangle appears, it vanishes, and the chart is unchanged — the component is working, the loop is simply not closed. This is the most likely reason a freshly wired timeline looks dead. Keep a stack of ranges: a drag pushes one, a control pops it.
- **Zoom out belongs to the host**, because only the host knows the selection history. Continuous wheel zoom has no equivalent here; `chartjs-plugin-zoom` provides it, but consider whether brush plus history already covers the need.
- **The brush needs `options.events` declared**, including `mousedown` and `mouseup` — Chart.js' default list has neither. The component does this; if you build your own configuration, do not omit it, as the failure is silent.
- **`pickResolution()`** picks the finest mask that still covers a range. A daily aggregation over twenty years is 7300 unreadable points; a yearly one over a month is a single dot.
- **A container with a resolved height is required**, as for every chart.
