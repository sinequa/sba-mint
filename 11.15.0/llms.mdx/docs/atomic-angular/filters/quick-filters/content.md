# Quick filters (/atomic-angular/filters/quick-filters)



`<quick-filters>` is a pill that opens the user's **quick filters**: named sets of filters (say "Recent PDFs" = PDF plus
the last 30 days) that one click applies again. It is made to lead a `<filters-bar appearance="pill">`, in its
`filtersBarStart` slot, and wears the same outline as the filters beside it.

## Minimal example [#minimal-example]

<CodeSample id="quick-filters-basic" title="Quick filters leading a bar of pills">
  <Lang value="angular">
    ```ts title="sample.component.ts"
    import { Component } from "@angular/core";
    import { FiltersBarComponent, QuickFiltersComponent } from "@sinequa/atomic-angular";

    @Component({
      selector: "sample-component",
      imports: [FiltersBarComponent, QuickFiltersComponent],
      template: `
        <filters-bar appearance="pill" alignment="center">
          <quick-filters filtersBarStart appearance="pill" />
        </filters-bar>
      `,
    })
    export class SampleComponent {}
    ```
  </Lang>
</CodeSample>

## Behaviour [#behaviour]

* A click on a quick filter **replaces** the active filters by its own, closes the popover and announces it. The list is
  searchable and each row says how many filters it holds; hovering (or focusing) a row shows them as chips in a card under it, each as the icon the application gave the aggregation of the filter (the `icon` of the "filters" custom JSON, as on the filter button) and the value; an aggregation without an icon keeps its name.
* A handle on the top edge of the popover (and one on the bottom edge when there is room) resizes its height, with the mouse and with the arrow keys; the height is kept while the page is open, and the popover is placed again by Floating UI (flipped, shifted) each time it opens and each time the page scrolls under it. When there is less than 240px under the pill (a short window, a 200% zoom), it covers the pill and takes the height of the viewport instead of being squeezed under it.
* The cross at the end of a row (or `Del` when the row has the focus) deletes the quick filter, with a toast, without applying it. Quick filters are made from the filters of the results page; this pill is where they are applied and deleted.
* The list itself is `<quick-filters-list>` (`QuickFiltersListComponent`): the same rows, hover card, cross and empty state, with no container, to be placed inline as the "Quick Filters" view of `<filters-panel>` does. Inputs `searchable`, `deletable` (default `true`) and `emptyHint`, outputs `applied` and `deleted`.
* They are stored in the user settings (`UserSettingsStore.quickFilters`), so they follow the user from one page to the other.

## Options [#options]

`<quick-filters>`:

<TypeTable
  type="{
  scheme: { type: &#x22;FilterScheme&#x22;, default: '&#x22;sage&#x22;', description: &#x22;Colour family of the pill.&#x22; },
  appearance: { type: '&#x22;default&#x22; | &#x22;pill&#x22;', default: '&#x22;pill&#x22;', description: &#x22;The look of the trigger.&#x22; },
  position: { type: &#x22;Placement&#x22;, default: '&#x22;bottom-start&#x22;', description: &#x22;Where the popover goes.&#x22; },
  offset: { type: &#x22;number&#x22;, default: &#x22;8&#x22;, description: &#x22;Distance in pixels between the pill and its popover.&#x22; },
  applied: { type: &#x22;OutputEmitterRef<QuickFilter>&#x22;, description: &#x22;Emitted when a click has applied a quick filter.&#x22; },
}"
/>

`<quick-filters-list>`:

<TypeTable
  type="{
  searchable: { type: &#x22;boolean&#x22;, default: &#x22;false&#x22;, description: &#x22;Shows a field that narrows the list by name, once there is something to narrow.&#x22; },
  deletable: { type: &#x22;boolean&#x22;, default: &#x22;true&#x22;, description: &#x22;Shows the cross (and enables Del) that deletes a quick filter.&#x22; },
  emptyHint: { type: &#x22;string | undefined&#x22;, description: &#x22;Text shown when there is no quick filter.&#x22; },
  applied: { type: &#x22;OutputEmitterRef<QuickFilter>&#x22;, description: &#x22;Emitted with the quick filter a click has just applied.&#x22; },
  deleted: { type: &#x22;OutputEmitterRef<QuickFilter>&#x22;, description: &#x22;Emitted when a quick filter has been deleted.&#x22; },
}"
/>

Translations come from the `quick-filters` scope (`en`, `fr`, `de`).
