# Toggle (/galactik/buttons/toggle)



`Toggle` is a pill-shaped pressed/unpressed button. Used alone it is a self-contained two-way `[(pressed)]`
control; nested inside a `ToggleGroup` it becomes an item of a segmented control — `single` (exclusive, like a
radio group) or `multi` (independent selections).

## Minimal example [#minimal-example]

<CodeSample id="toggle-basic" title="A standalone favourite toggle">
  <Lang value="angular">
    ```ts title="favorite-toggle.component.ts"
    import { Component, signal } from "@angular/core";
    import { ToggleComponent, TOGGLE_ICON_CLASS, TOGGLE_LABEL_CLASS } from "@sinequa/galactik";

    @Component({
      selector: "favorite-toggle",
      imports: [ToggleComponent],
      template: `
        <Toggle variant="multi" [(pressed)]="bookmarked">
          <span [class]="iconClass">★</span>
          <span [class]="labelClass">Favorite</span>
        </Toggle>
      `,
    })
    export class FavoriteToggleComponent {
      bookmarked = signal(false);
      protected readonly iconClass = TOGGLE_ICON_CLASS;
      protected readonly labelClass = TOGGLE_LABEL_CLASS;
    }
    ```
  </Lang>
</CodeSample>

## How it works [#how-it-works]

`Toggle` (standalone) and `Toggle[value]` (grouped item) are two distinct components sharing the `Toggle`/
`toggle` tag name, discriminated by the presence of the `value` attribute. Grouped items require an ancestor
`<ToggleGroup>`. The group applies `@angular/aria/toolbar` as a host directive, which provides the roving tabindex and
the arrow keys; since `@angular/aria` 22.2 the toolbar no longer carries a selection, so the **group owns it** (its `value`
model and `multi`) and the items drive it.

```mermaid
flowchart TD
    User -- click / Space / Enter --> ToggleItem["Toggle[value] item"]
    User -- arrow keys --> Toolbar["Toolbar (roving focus)"]
    ToggleItem -- "toggle(value)" --> ToggleGroup
    ToggleGroup -- "[(value)] / valueChange" --> Host[["Host component state"]]
    ToggleGroup -- "isSelected(value) → aria-pressed" --> ToggleItem
    ToggleGroup -- itemVariant --> ToggleItem
```

## Recipes [#recipes]

### A single-selection segmented control [#a-single-selection-segmented-control]

The group's `value` model is always a `string[]`, even in single-selection mode — bind an array signal.

<CodeSample id="toggle-group" title="An exclusive status filter">
  <Lang value="angular">
    ```ts title="status-filter.component.ts"
    import { Component, signal } from "@angular/core";
    import { ToggleGroupComponent, ToggleItemComponent } from "@sinequa/galactik";

    @Component({
      selector: "status-filter",
      imports: [ToggleGroupComponent, ToggleItemComponent],
      template: `
        <ToggleGroup [(value)]="selected">
          <Toggle value="all">All</Toggle>
          <Toggle value="open">Open</Toggle>
          <Toggle value="closed">Closed</Toggle>
        </ToggleGroup>
      `,
    })
    export class StatusFilterComponent {
      selected = signal<string[]>(["all"]);
    }
    ```
  </Lang>
</CodeSample>

### Icon-only toggles, in a row or a column [#icon-only-toggles-in-a-row-or-a-column]

With `iconOnly`, each toggle is a square (24px, 36px with `size="md"`) and its icon is centred. In a vertical group the
squares stay square and are centred in the column, not stretched to its width. A vertical group fills its container, so wrap it in a `w-fit` box to keep it narrow. Each toggle needs an `aria-label`.

<CodeSample id="toggle-icon-only" title="A vertical group of icon-only toggles">
  <Lang value="angular">
    ```ts title="view-switcher.component.ts"
    import { Component, signal } from "@angular/core";
    import { ClockIcon, FileIcon, ToggleGroupComponent, ToggleItemComponent } from "@sinequa/galactik";

    @Component({
      selector: "view-switcher",
      imports: [ToggleGroupComponent, ToggleItemComponent, ClockIcon, FileIcon],
      template: `
        <div class="w-fit">
          <ToggleGroup orientation="vertical" aria-label="View" [(value)]="selected">
            <Toggle value="recent" iconOnly aria-label="Recent"><ClockIcon class="toggle-icon" /></Toggle>
            <Toggle value="docs" iconOnly aria-label="Documents"><FileIcon class="toggle-icon" /></Toggle>
          </ToggleGroup>
        </div>
      `,
    })
    export class ViewSwitcherComponent {
      selected = signal<string[]>(["docs"]);
    }
    ```
  </Lang>
</CodeSample>

### An icon and a label [#an-icon-and-a-label]

Put the two side by side: `class="toggle-icon"` on the icon and `class="toggle-label"` on the text (`TOGGLE_ICON_CLASS` /
`TOGGLE_LABEL_CLASS`). Unlike `iconOnly`, the toggle keeps its padding and takes the width of its content, and the label is
the accessible name. In a vertical group each toggle fills the width, icon and label at the start.

<CodeSample id="toggle-icon-label" title="A vertical group of toggles with an icon and a label">
  <Lang value="angular">
    ```ts title="view-switcher.component.ts"
    import { Component, signal } from "@angular/core";
    import { ClockIcon, FileIcon, ToggleGroupComponent, ToggleItemComponent } from "@sinequa/galactik";

    @Component({
      selector: "view-switcher",
      imports: [ToggleGroupComponent, ToggleItemComponent, ClockIcon, FileIcon],
      template: `
        <div class="w-48">
          <ToggleGroup orientation="vertical" aria-label="View" [(value)]="selected">
            <Toggle value="recent"><ClockIcon class="toggle-icon" /><span class="toggle-label">Recent</span></Toggle>
            <Toggle value="docs"><FileIcon class="toggle-icon" /><span class="toggle-label">Documents</span></Toggle>
          </ToggleGroup>
        </div>
      `,
    })
    export class ViewSwitcherComponent {
      selected = signal<string[]>(["docs"]);
    }
    ```
  </Lang>
</CodeSample>

### A colour theme [#a-colour-theme]

`scheme` colours a toggle like `Badge`, `Tag` and `Bullet` (twelve names, `sage` by default). The scheme shows **on hover**
and **when the toggle is pressed**: soft fill, text, ring and underline of the scheme. Set it on the `ToggleGroup` for all the
toggles, or on a single `Toggle` to override.

<CodeSample id="toggle-scheme" title="A group in the success scheme, one toggle in error">
  <Lang value="angular">
    ```ts title="status-filter.component.ts"
    import { Component, signal } from "@angular/core";
    import { ToggleGroupComponent, ToggleItemComponent } from "@sinequa/galactik";

    @Component({
      selector: "status-filter",
      imports: [ToggleGroupComponent, ToggleItemComponent],
      template: `
        <ToggleGroup scheme="success" aria-label="Status" [(value)]="selected">
          <Toggle value="ok">Healthy</Toggle>
          <Toggle value="warn">Degraded</Toggle>
          <Toggle value="ko" scheme="error">Failing</Toggle>
        </ToggleGroup>
      `,
    })
    export class StatusFilterComponent {
      selected = signal<string[]>(["ok"]);
    }
    ```
  </Lang>
</CodeSample>

### Without the underline [#without-the-underline]

A pressed toggle with a label is underlined. `underline="false"` removes the line, the pressed fill and ring still mark the state.
Set it on the `ToggleGroup` for all the toggles, or on a single `Toggle`.

<CodeSample id="toggle-underline" title="A group without the underline">
  <Lang value="angular">
    ```ts title="content-type.component.ts"
    import { Component, signal } from "@angular/core";
    import { ToggleGroupComponent, ToggleItemComponent } from "@sinequa/galactik";

    @Component({
      selector: "content-type",
      imports: [ToggleGroupComponent, ToggleItemComponent],
      template: `
        <ToggleGroup [underline]="false" aria-label="Content type" [(value)]="selected">
          <Toggle value="all">All</Toggle>
          <Toggle value="docs">Documents</Toggle>
        </ToggleGroup>
      `,
    })
    export class ContentTypeComponent {
      selected = signal<string[]>(["all"]);
    }
    ```
  </Lang>
</CodeSample>

## Options [#options]

<TypeTable
  type="{
  variant: { type: '&#x22;unique&#x22; | &#x22;multi&#x22;', default: '&#x22;unique&#x22;', description: &#x22;Color palette (`unique` and `multi` are drawn identically). A grouped item inherits its parent ToggleGroup's palette unless it sets its own.&#x22; },
  size: { type: '&#x22;sm&#x22; | &#x22;md&#x22;', default: '&#x22;sm&#x22;', description: '&#x22;small&#x22;/&#x22;medium&#x22; accepted as legacy aliases.' },
  scheme: { type: '&#x22;sage&#x22; | &#x22;almond&#x22; | &#x22;pink&#x22; | &#x22;grey&#x22; | &#x22;yellow&#x22; | &#x22;cherry&#x22; | &#x22;indigo&#x22; | &#x22;cyan&#x22; | &#x22;success&#x22; | &#x22;warning&#x22; | &#x22;info&#x22; | &#x22;error&#x22;', default: '&#x22;sage&#x22;', description: &#x22;Colour theme shown on hover and when pressed. On a ToggleGroup it is inherited by the toggles unless one sets its own.&#x22; },
  underline: { type: &#x22;boolean&#x22;, default: &#x22;true&#x22;, description: &#x22;Underline under the label of a pressed toggle. false removes it, the fill and the ring still mark the state. On a ToggleGroup it is inherited by the toggles unless one sets its own.&#x22; },
  iconOnly: { type: &#x22;boolean&#x22;, default: &#x22;false&#x22;, description: &#x22;Renders a square, icon-only pill. Give it an aria-label.&#x22; },
  disabled: { type: &#x22;boolean&#x22;, default: &#x22;false&#x22;, description: &#x22;Disables the toggle (aria-disabled, not focusable, click ignored). On a ToggleGroup it disables the whole group.&#x22; },
  class: { type: &#x22;string&#x22;, description: &#x22;Extra class(es), merged via cn.&#x22; },
  &#x22;ToggleGroup.multi&#x22;: { type: &#x22;boolean&#x22;, default: &#x22;false&#x22;, description: &#x22;Independent selections instead of an exclusive one.&#x22; },
  &#x22;ToggleGroup.value&#x22;: { type: &#x22;string[]&#x22;, default: &#x22;[]&#x22;, description: &#x22;Model — identities of the pressed toggles, two-way bindable with [(value)].&#x22; },
  &#x22;ToggleGroup.orientation&#x22;: { type: '&#x22;horizontal&#x22; | &#x22;vertical&#x22; | undefined', description: &#x22;Forces the arrow-key axis, aria-orientation and the layout. Absent, the group adapts to its container: a row while the toggles fit, a column otherwise.&#x22; },
  &#x22;ToggleGroup.shape&#x22;: { type: '&#x22;pill&#x22; | &#x22;square&#x22;', default: '&#x22;pill&#x22;', description: &#x22;Corner style: pill-shaped toggles in a group whose corners are capped at 12px (so a group that wraps onto several rows is not an ellipse), or the softer corners of the tables. Inherited by the toggles (a Toggle can set its own). Always square when the group is a column.&#x22; },
  pressed: { type: &#x22;boolean&#x22;, default: &#x22;false&#x22;, description: &#x22;Standalone Toggle only — two-way bindable pressed state.&#x22; },
  value: { type: &#x22;string&#x22;, description: &#x22;Grouped item only. Required — the widget's identity within the parent ToggleGroup's selection.&#x22; },
}"
/>

## Pitfalls [#pitfalls]

<Accordions>
  <Accordion title="The group is announced as a toolbar with no name, or an icon-only toggle has no name">
    `ToggleGroup` carries `role="toolbar"` but has no `aria-label` input: set a plain `aria-label` (or `aria-labelledby`)
    attribute on the group, e.g. `<ToggleGroup aria-label="Content type">`. A `Toggle` with `iconOnly` has no text, so give it
    an `aria-label` as well.
  </Accordion>

  <Accordion title="My toggles turn into a column (or are cut off) in a narrow container">
    With no `orientation`, the group follows the width of its container: a row while every toggle fits, a column when they no
    longer do (nothing is clipped). Set `orientation="horizontal"` to keep a row — the toggles then wrap onto the next row.
    If you still see a clip, a parent with `overflow: hidden` is narrower than a single toggle.
  </Accordion>

  <Accordion title="Re-clicking the active item in a single-selection group empties the whole selection">
    Intended behavior of `ToggleGroup.toggle()`, not a bug: in single-selection mode, re-activating
    the currently selected item deselects it (`value` becomes `[]`). If a view must always have exactly one active item (a view-mode
    switcher, say), bind the group with a one-way `[value]` + `(valueChange)` pair and reject empty emissions in
    the handler, rather than `[(value)]`.
  </Accordion>

  <Accordion title="A grouped Toggle[value] throws or reports a violation with no ancestor group">
    A grouped item requires an ancestor `<ToggleGroup>` (or any `ngToolbar`) — `ToolbarWidget` resolves
    `inject(Toolbar)` through the regular element-injector hierarchy, so `<Toggle value>` items must be light-DOM
    descendants of `<ToggleGroup>`, not children of some other wrapping component.
  </Accordion>
</Accordions>
