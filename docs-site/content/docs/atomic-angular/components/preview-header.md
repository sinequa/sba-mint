---
title: PreviewHeader
sidebar_class_name: new
---

`PreviewHeaderComponent` is a collapsible container for document-preview details: a title, a toggle chevron, and a table body whose rows are entirely projected by the caller. It owns only the shell — which metadata fields to show, and what renders them, is entirely up to the consuming app.

## Features

- Collapsible `<details>`/`<summary>` shell, open by default
- Title shown in the always-visible summary
- Each projected `<tr>` becomes a two-column grid row (label / value)
- A conditional row is written with a plain `@if` around a `<tr>`, same as any other content projection

## Inputs

- `title` (**required**): the document's title, shown in the summary

## Usage

```html
<preview-header [title]="article().title">
  <tr>
    <th>{{ "location" | transloco }}</th>
    <td><document-locator [article]="article()" aggregation="Sources" /></td>
  </tr>

  @if ((article().authors || []).length > 0) {
    <tr>
      <th>{{ "lastUpdatedBy" | transloco }}</th>
      <td><metadata [article]="article()" metadata="authors" /></td>
    </tr>
  }
</preview-header>
```

## Example

```ts
@Component({
  selector: "my-preview",
  imports: [PreviewHeaderComponent, MetadataComponent, DocumentLocatorComponent, TranslocoPipe],
  template: `
    <preview-header [title]="article().title">
      <tr>
        <th>Type</th>
        <td><metadata [article]="article()" metadata="docformat" /></td>
      </tr>
    </preview-header>
  `
})
export class MyPreview {
  article = input.required<Article>();
}
```

## Notes

- Two different host apps can project entirely different rows into the same `PreviewHeader` — fewer fields, or app-specific ones — without forking the component.
- The `<table>` is wrapped in `<details>`/`<summary>` because `table` renders as `flex` in this design system, and `hidden` does not combine with `flex`.
