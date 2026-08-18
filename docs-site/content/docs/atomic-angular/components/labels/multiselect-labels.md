---
title: Multiselect Labels
sidebar_class_name: update
---

The `Multiselect Labels` feature allows users to search within all labels, or to create some, to apply them on an article. It displays an input to search or create, and below it are the badges of all applied ones which can also be removed on click.

## Features

- Displays the currently applied labels as tags
- Add and remove labels with keyboard or mouse
- Suggests labels as you type (debounced, backend search), only once at least 1 character has been typed
- Shows a loading spinner while suggestions are being fetched, and a "no results" row when the search comes back empty
- Suggestions popover stays open across picks — select several suggestions in a row without retyping
- Free-text creation: pressing Enter with no suggestions showing creates a new label from the typed text
- Supports both public and private labels
- Integrates with i18n for UI strings

## Usage

### Basic Example

```ts title="sample.component.ts"
import { MultiSelectLabelsComponent } from "@sinequa/atomic-angular";

@Component({
  selector: "sample-component",
  imports: [MultiSelectLabelsComponent],
  template: `
    <multiselect-labels
      [(article)]="article"
      labelsField="publicLabels"
      [isPublic]="true"
      [allowModification]="false"
    />
  `,
})
export class SampleComponent {
  article = { /* ... */ };
}
```

### Selectors

```html
<multiselect-labels ... />
<multiselectlabels ... />
<MultiSelectLabels ... />
```

## API Reference

### Inputs

| Name | Type | Default | Description |
|---|---|---|---|
| `article` | `model<Article \| undefined>` | `undefined` | The article to manage the labels for (two-way binding — updated in place when labels change). |
| `isPublic` | `input<boolean>` | `false` | Whether to search/apply public or private labels. |
| `allowModification` | `input<boolean>` | `false` | Whether the currently applied labels can be removed. |
| `labelsField` | `input<string \| undefined>` | `undefined` | The `article` field where the current labels array is read from and written to. |

### Outputs

This component has no dedicated outputs — changes are reflected through the `article` two-way binding.

## Schemas

### Component Interaction

```mermaid
flowchart TD
    User -- types --> MultiSelectLabelsComponent
    MultiSelectLabelsComponent -- labelsResource loader: fetchLabels(text, isPublic) --> Backend[("@sinequa/atomic")]
    Backend -- suggestions --> MultiSelectLabelsComponent
    User -- picks suggestion(s) / presses Enter --> MultiSelectLabelsComponent
    MultiSelectLabelsComponent -- labels.add / labels.remove --> Backend
    MultiSelectLabelsComponent -- updates --> Article[["article[labelsField]"]]
```

## Notes

- The suggestions popover is built on `@angular/aria`'s `ngCombobox` + `ngComboboxPopup` + `ngListbox` (multi-selection, `selectionMode="explicit"`) — the same accessible primitives used by `SearchInput` and `SelectMenu` elsewhere in the design system. Popover items use `ListItem`/`ListItemText` (`variant="list-menu"`) and the popover surface reuses `SelectMenu`'s `selectMenuVariants()` chrome.
- Suggestions loading is powered by Angular's `resource()` (`labelsResource`, stable as of Angular 22) — its `params()` function encodes the minimum-length threshold, so no request is made and the popover stays closed below it. The debounced input itself uses `debounced()` (`@angular/core`, experimental as of Angular 22).
- The popover only opens (and only triggers a backend fetch) once the debounced input reaches 1 character.
- Picking a suggestion adds it immediately (one `labels.add` call per pick) but only removes that suggestion from the list — the popover stays open with the remaining ones and the typed text is left untouched, so several labels can be picked in the same session.
- Pressing Enter creates a free-text label only when no suggestions are currently shown; otherwise Enter validates the active suggestion, per standard combobox/listbox keyboard behavior.
- The component is fully standalone and can be used in dialogs or forms.
