# Filter button (/atomic-angular/filters/filter-button)



`<filter-button>` is what [Filters bar](/atomic-angular/filters/filters-bar) renders one of, per authorized aggregation: a pill
button that opens the aggregation's facet in a native popover.

## Minimal example [#minimal-example]

<CodeSample id="filter-button-basic" title="A single facet button, standalone">
  <Lang value="angular">
    ```ts title="sample.component.ts"
    import { Component } from "@angular/core";
    import { FilterButtonComponent } from "@sinequa/atomic-angular";

    @Component({
      selector: "sample-component",
      imports: [FilterButtonComponent],
      template: ` <filter-button name="Sources" column="treepath" /> `,
    })
    export class SampleComponent {}
    ```
  </Lang>
</CodeSample>

The button's label follows the same `display`/`name` precedence as [Aggregation](/atomic-angular/filters/aggregation), and shows
a count badge once more than one value is selected. A date column renders its currently-applied range inline
instead of a plain label.

## How it works [#how-it-works]

The popover is a native `[popover]` element (top layer): it can never be clipped by an ancestor's
`overflow`/`z-index`, and only the viewport itself bounds its size. Its inner `<Aggregation>` is capped to the
actual available space between the trigger and the viewport edge:

```mermaid
flowchart TD
    A["click / Space / Enter"] --> B["native [popover] opens"]
    B --> C["floating-ui size() middleware"]
    C --> D["--popover-available-height CSS var"]
    D --> E["Aggregation wrapped in a scrollable div, capped to it"]
```

Without this, `flip()`/`shift()` alone only reposition the popover — they never shrink it — so a facet with
many values could overflow past the viewport in the gap between the trigger and the screen edge.

When the room under the button is short (less than 240px — a short window, a 200% zoom), shrinking the popover to it would
leave a list of two lines, and `flip()` never fires since a shrunk popover does not overflow. The popover then covers its
button and takes the height of the viewport (`fillViewportWhenTight` of the galactik `PopoverDirective`): a short facet
stays on its button, a tall one fills the window. The `More` button of the bar behaves the same.

### What the popover holds [#what-the-popover-holds]

The popover shows the facet alone, `headless`: no icon, no title and no collapse chevron, since the button already
says which facet it is. Under the search field a bar holds a **Clear all** button and, while a choice is pending, **Apply** — without an icon.
Right above the items, a list or tree facet has a **Select all** row: its checkbox is labelled, and the label carries the
number of selected items ("Select all (3)", "Deselect all (12)" once everything is checked; a live text gives the count to
screen readers). The checkbox is mixed while only some items are selected, applied ones included. **Clear all** is disabled
while nothing is selected or applied; it empties the selection and keeps the popover open so another choice can be made.
Only **Apply** closes the popover. A date facet has no search field, so it gets the same bar at its top.

The popover can be resized in height, from a handle on its top edge (which keeps the bottom edge where it is) and one on its
bottom edge (which keeps the top edge where it is, also when the popover sits above its button; it only shortens a popover
that already reaches the bottom of the viewport, and is hidden when it has nothing left to do). The handles take the mouse, a finger and the keyboard: they are
focusable separators, and Up and Down move them by 16px, Home goes to the smallest height and End to the largest. The facet fills
the height it is given and its list scrolls. From the first resize the popover stays where it is while it is open, instead of
flipping or shifting under the pointer; closing it, or scrolling the page, lets Floating UI place it again, and the height the
user chose is kept.

## Recipes [#recipes]

### A fixed placement, ignoring available space [#a-fixed-placement-ignoring-available-space]

<CodeSample id="filter-button-locked" title="Always open below, never flipped">
  <Lang value="angular">
    ```ts title="sample.component.ts"
    import { Component } from "@angular/core";
    import { FilterButtonComponent } from "@sinequa/atomic-angular";

    @Component({
      selector: "sample-component",
      imports: [FilterButtonComponent],
      template: ` <filter-button name="Authors" column="authors" position="bottom-start" [lockPosition]="true" /> `,
    })
    export class SampleComponent {}
    ```
  </Lang>
</CodeSample>

## Options [#options]

<TypeTable
  type="{
  name: { type: &#x22;string | undefined&#x22; },
  column: { type: &#x22;string&#x22;, description: &#x22;Required.&#x22; },
  position: { type: &#x22;Placement&#x22;, default: '&#x22;bottom-start&#x22;' },
  offset: { type: &#x22;number&#x22;, default: &#x22;8&#x22; },
  lockPosition: { type: &#x22;boolean&#x22;, default: &#x22;false&#x22; },
  expandedLevel: { type: &#x22;number | undefined&#x22;, description: &#x22;Relayed to the inner Aggregation, for a tree facet.&#x22; },
}"
/>

## Pitfalls [#pitfalls]

<Accordions>
  <Accordion title="The button renders permanently disabled">
    Check the aggregation actually has items — `disabled` follows `!agg?.items?.length`, **unless** the column is
    a date column, which is never disabled even with zero buckets (a date's custom range stays usable regardless,
    the same exemption `<aggregation-date>` itself has — see
    [its pitfall](/atomic-angular/filters/aggregation-date#hidewhenempty-has-no-effect-on-a-date-facet)).
  </Accordion>

  <Accordion title="Tabbing away leaves the popover open, overlaying the rest of the page">
    Also a regression to report, not expected — the component closes its own popover on `focusout` once focus
    genuinely leaves the button and its panel (checked via `contains()` on the `relatedTarget`). A `null`
    `relatedTarget` — focus leaving the document entirely (alt-tab, browser chrome) — is the one case where it is
    deliberately left open, so it survives a window switch.
  </Accordion>
</Accordions>

## What's next [#whats-next]

<Cards>
  <Card title="Filters bar" href="/atomic-angular/filters/filters-bar">
    Where these buttons are rendered from, and how overflow is handled.
  </Card>

  <Card title="Aggregation" href="/atomic-angular/filters/aggregation">
    What actually renders inside the popover.
  </Card>
</Cards>
