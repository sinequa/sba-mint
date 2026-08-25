---
title: Aggregation Chart
sidebar_class_name: new
---

`<AggregationChart>` renders a Sinequa aggregation as a bar, pie or doughnut chart.

Ships from the **secondary entry point** `@sinequa/atomic-angular/charts`, which requires `chart.js`:

```bash
npm i chart.js
```

`chart.js` is an **optional** peer dependency. An application that never imports from `/charts` does not need it installed, and npm will not warn about it.

## Features

- Bar, pie and doughnut from one input.
- Tooltip showing **both** the share and the raw count.
- Click a slice to get its label back, ready to turn into a filter.
- Colours from the galactik design tokens, resolved at runtime.

### It does not fetch

Like `<Aggregation>` in controlled mode, this component takes an `aggregation` as an input and never touches a store. Feed it from `AggregationsStore` when the data is already loaded, from `QueryService.search()`, or from `fetchQuery()` — the component does not care, and stays testable without a server.

## Usage

```typescript title="sample.component.ts"
import { AggregationChartComponent } from '@sinequa/atomic-angular/charts';
import { AggregationsService, AggregationsStore, QueryParamsStore } from '@sinequa/atomic-angular';

@Component({
  selector: 'sample',
  imports: [AggregationChartComponent],
  // The parent MUST have a resolved height: a canvas with no layout measures 0x0.
  template: `
    <div class="h-80">
      <AggregationChart
        [aggregation]="companies()"
        type="bar"
        label="Documents"
        (itemSelected)="applyFilter($event)" />
    </div>
  `,
})
export class SampleComponent {
  private readonly store = inject(AggregationsStore);
  private readonly aggregationsService = inject(AggregationsService);
  private readonly queryParamsStore = inject(QueryParamsStore);

  readonly companies = computed(() => this.store.getAggregation('Company'));

  applyFilter(label: string) {
    const aggregation = this.companies();
    const item = aggregation?.items.find(i => (i.display ?? String(i.value)) === label);
    if (!aggregation || !item) return;

    const filter = this.aggregationsService.toFilter(item, aggregation.column, aggregation.name, !!aggregation.isDistribution);
    this.queryParamsStore.updateFilter(filter);
  }
}
```

## API Reference

### Inputs

| Name | Type | Required | Description |
|------|------|:--------:|-------------|
| `aggregation` | `AggregationLike \| undefined` | | The aggregation to render. Default: `undefined`. |
| `type` | `'bar' \| 'pie' \| 'doughnut'` | | Chart type. Default: `'bar'`. |
| `label` | `string` | | Dataset label, shown in the legend and tooltip. Default: `''`. |
| `limit` | `number` | | Items kept, largest first. Default: `10`. |
| `asPercentage` | `boolean` | | Plot shares of the total instead of raw counts. Default: `false`. |
| `weightField` | `string \| undefined` | | Read `operatorResults[weightField]` instead of `count`. Default: `undefined`. |
| `emptyLabel` | `string` | | Text shown when there is nothing to display. Default: `'No data'`. |
| `class` | `string` | | Extra classes for the host element. Default: `''`. |

### Outputs

| Name | Payload | Description |
|------|---------|-------------|
| `itemSelected` | `string` | Label of the clicked slice. |

## Schemas

### Component Interaction

```mermaid
flowchart TD
  A[aggregation input] --> B[toSeries: labels + values]
  B --> C[toPercentages]
  B --> D[computed ChartConfiguration]
  C --> D
  E[galactik palette] --> D
  D --> F[ChartCanvas]
  F --> G[new Chart on afterNextRender]
  F -- type or theme changed --> H[destroy and rebuild]
  F -- data changed --> I[chart.update]
  G -- onClick --> J[itemSelected]
```

### Store Interaction

```mermaid
flowchart LR
  S[AggregationsStore] -- getAggregation --> H[Host component]
  H -- aggregation input --> C[AggregationChart]
  C -- itemSelected --> H
  H -- toFilter --> A[AggregationsService]
  A -- LegacyFilter --> Q[QueryParamsStore]
```

## Notes

- **A container with a height is required.** Chart.js sizes the canvas from its parent box; a blank chart is nearly always a parent with no resolved height.
- **Legend.** Shown for pie and doughnut, hidden for bar — a bar axis already labels every bar.
- **Colours.** One colour per slice for circular charts, a single colour for bars so the eye compares lengths rather than hues. Values come from the galactik *primitive* ramps, which are invariant across themes, so a series keeps its identity when the theme flips. Chart chrome (axis text, grid) uses *semantic* tokens and does follow the theme.
- **Theme switching rebuilds the chart.** Chart.js reads `Chart.defaults` at construction time only, so `update()` would leave the axes in the previous colour. `<ChartCanvas>` destroys and recreates the instance instead.
