---
title: Word Cloud
sidebar_class_name: new
---

`<WordCloud>` packs aggregation values into a compact cloud: large words in the middle, smaller ones tucked into the gaps, a share of them rotated. It ships from the main entry point and needs **no dependency** — the placement algorithm is built in.

For a simple wrapping list of tags, prefer [`<TagCloud>`](./tag-cloud.md), which is far lighter.

## Features

- **Spiral placement with collision detection** — the d3-cloud algorithm, without d3.
- Text measured on a detached canvas, so the packing matches what is painted.
- Re-lays out on resize and once webfonts have loaded.
- **Words that find no room are reported, not silently dropped.**
- Rendered as SVG: focusable, keyboard-activatable, screen-reader friendly.

### How the placement works

1. Sort by weight, biggest first — a large word placed late has nowhere left to go.
2. For each word, walk an Archimedean spiral outwards from the centre.
3. Stop at the first position whose bounding box hits nothing already placed.
4. Give up after a bounded number of steps rather than looping forever.

Collision uses axis-aligned bounding boxes. Real word clouds use pixel masks, which pack tighter but need an offscreen bitmap per word; AABB is a few lines and indistinguishable at these sizes.

### Three things that are easy to get wrong

- **Font size scales with the square root of the weight.** Size is linear but the eye reads *area*, which grows quadratically. Scaling linearly makes the largest word look several times more important than it is — the classic word-cloud distortion.
- **Measurement must happen after fonts load.** Run it against fallback metrics and every box is wrong, so words overlap once the real font swaps in. The component waits on `document.fonts.ready` and re-runs the layout once.
- **The layout is computed for one box size.** A `ResizeObserver` on the host feeds a signal; in a zoneless application, that signal write is what schedules the redraw.

## Usage

```typescript title="sample.component.ts"
import { WordCloudComponent, type TagCloudEntry } from '@sinequa/atomic-angular';

@Component({
  selector: 'sample',
  imports: [WordCloudComponent],
  // A word cloud needs room. In a narrow container, prefer <TagCloud>.
  template: `
    <div class="h-72">
      <WordCloud
        [aggregations]="[companies(), people()]"
        [limit]="40"
        (tagSelected)="applyFilter($event)" />
    </div>
  `,
})
export class SampleComponent {
  private readonly aggregations = inject(AggregationsStore);
  readonly companies = computed(() => this.aggregations.getAggregation('Company'));
  readonly people = computed(() => this.aggregations.getAggregation('Person'));

  applyFilter(entry: TagCloudEntry) { /* ... */ }
}
```

## API Reference

### Inputs

| Name | Type | Required | Description |
|------|------|:--------:|-------------|
| `aggregations` | `ReadonlyArray<AggregationLike \| undefined>` | | One or more aggregations. Default: `[]`. |
| `limit` | `number` | | Words considered. Some may still be dropped for lack of space. Default: `50`. |
| `countThreshold` | `number` | | Drop items at or below this count. Default: `0`. |
| `uniformRepartition` | `boolean` | | Give each aggregation an equal share of `limit`. Default: `false`. |
| `showCount` | `boolean` | | Append the count. It is measured as part of the word, so it affects the packing. Default: `false`. |
| `emptyLabel` | `string` | | Text shown when there is nothing to display. Default: `'No data'`. |
| `class` | `string` | | Extra classes for the host element. Default: `''`. |

### Outputs

| Name | Payload | Description |
|------|---------|-------------|
| `tagSelected` | `TagCloudEntry` | A word was clicked, or activated with Enter/Space. |

## Schemas

### Component Interaction

```mermaid
flowchart TD
  A[aggregations input] --> B[buildTagCloud: weights]
  R[ResizeObserver on host] --> S[size signal]
  F[document.fonts.ready] --> G[fontsReady signal]
  B --> L[layoutWordCloud]
  S --> L
  G --> L
  L --> M[measure text on detached canvas]
  M --> N[spiral search + AABB collision]
  N --> O[placed words]
  N --> P[skipped count]
  O --> Q[SVG text nodes]
  P --> T[N not shown]
  Q -- click / Enter / Space --> U[tagSelected]
```

### Store Interaction

```mermaid
flowchart LR
  S[AggregationsStore] -- getAggregation --> H[Host component]
  H -- aggregations input --> W[WordCloud]
  W -- tagSelected --> H
  H -- toFilter --> A[AggregationsService]
  A -- LegacyFilter --> Q[QueryParamsStore]
```

## Notes

- **Words are dropped when there is no room**, and the count is surfaced as a discreet `N not shown`. A cloud that quietly loses items reads as broken data. With a typical fourteen-tag set, a wide container places all of them while a 300 × 150 box drops around a third.
- **Rotation is deterministic** — every Nth word — so the cloud does not reshuffle on every render. The trade-off is that orientation follows weight rank rather than available space.
- **Two layout passes on a cold cache**: one on the first resize, one after fonts land. Deliberate; the alternative is a cloud measured against the wrong metrics.
- The placement lives in `layoutWordCloud`, a pure function that takes a `measure` callback — it is testable without a DOM, a canvas or a font.
