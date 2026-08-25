---
title: Tag Cloud
sidebar_class_name: new
---

`<TagCloud>` renders aggregation values as a wrapping list of tags, sized by count. It ships from the main entry point and needs **no dependency**.

This is the lightweight option, and the one to reach for by default. For the compact, interleaved look — words packed around a centre, some rotated — use [`<WordCloud>`](./word-cloud.md) instead.

## Features

- Font size derived from the count, in ten discrete steps.
- Accepts **several aggregations at once**, coloured by source.
- `uniformRepartition` so one high-cardinality field cannot crowd out the others.
- Real `<button>` elements: clickable, focusable, readable by a screen reader.

### Why two components rather than one option

`<TagCloud>` and `<WordCloud>` share their weighting but nothing else. The word cloud carries a spiral placement algorithm, collision detection, canvas text measurement and a `ResizeObserver` — a few hundred lines that a single component with a `layout` option would ship into *every* bundle, including those that only wanted this list. Their inputs differ too: `minFontSize` and `rotateRatio` mean nothing here.

## Usage

```typescript title="sample.component.ts"
import { TagCloudComponent, type TagCloudEntry } from '@sinequa/atomic-angular';

@Component({
  selector: 'sample',
  imports: [TagCloudComponent],
  template: `
    <div class="h-64">
      <TagCloud
        [aggregations]="[companies(), people()]"
        [limit]="30"
        [uniformRepartition]="true"
        (tagSelected)="applyFilter($event)" />
    </div>
  `,
})
export class SampleComponent {
  private readonly aggregations = inject(AggregationsStore);
  readonly companies = computed(() => this.aggregations.getAggregation('Company'));
  readonly people = computed(() => this.aggregations.getAggregation('Person'));

  applyFilter(entry: TagCloudEntry) { /* entry.value is the filterable value */ }
}
```

## API Reference

### Inputs

| Name | Type | Required | Description |
|------|------|:--------:|-------------|
| `aggregations` | `ReadonlyArray<AggregationLike \| undefined>` | | One or more aggregations. Default: `[]`. |
| `limit` | `number` | | Maximum number of tags displayed. Default: `50`. |
| `countThreshold` | `number` | | Drop items at or below this count. Default: `0`. |
| `uniformRepartition` | `boolean` | | Give each aggregation an equal share of `limit`. Default: `false`. |
| `showCount` | `boolean` | | Append the count after each label. Default: `false`. |
| `emptyLabel` | `string` | | Text shown when there is nothing to display. Default: `'No data'`. |
| `class` | `string` | | Extra classes for the host element. Default: `''`. |

### Outputs

| Name | Payload | Description |
|------|---------|-------------|
| `tagSelected` | `TagCloudEntry` | A tag was clicked. Carries `label`, `value`, `count`, `weight` and `source`. |

## Schemas

### Component Interaction

```mermaid
flowchart TD
  A[aggregations input] --> B[buildTagCloud]
  B --> C{uniformRepartition?}
  C -- yes --> D[equal share per aggregation]
  C -- no --> E[globally largest items]
  D --> F[makeWeightScale: min-max onto 1..10]
  E --> F
  F --> G[flex list of buttons]
  G -- font-size --> H[weight * 0.25rem + 0.5rem]
  G -- colour --> I[galactik ramp by source order]
  G -- click --> J[tagSelected]
```

### Store Interaction

```mermaid
flowchart LR
  S[AggregationsStore] -- getAggregation --> H[Host component]
  H -- aggregations input --> T[TagCloud]
  T -- tagSelected --> H
  H -- toFilter --> A[AggregationsService]
  A -- LegacyFilter --> Q[QueryParamsStore]
```

The component reads no store: it takes its data as an input and reports through an output.

## Notes

- **Weighting** is a linear min–max scaling of counts onto ten steps. When every count is identical the range collapses; the component then returns the middle step rather than dividing by zero.
- **Passing several aggregations is the common case.** A useful cloud mixes entity types (company, person, location), which in Sinequa are separate aggregations. Colours follow the order in which they were supplied, so they stay stable whatever the counts do.
