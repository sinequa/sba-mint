---
title: PreviewContent
sidebar_class_name: new
---

`PreviewContentComponent` renders the previewed document itself: the converted-document iframe (with scroll-to-page, an AI-description overlay hook, and a loading spinner while the frame catches up to the requested page), or a markdown fallback when no HTML conversion is available.

## Features

- Renders the document conversion in an `<iframe>`, listening for its `current-page` / `description-visible` / `ready` `postMessage` events
- Shows `<preview-navigator>` and `<preview-actions>` overlaid on the iframe
- Falls back to rendering the raw content as markdown (via `MarkdownPipe`) when no preview conversion is available
- Surfaces a "preview unavailable" message when neither is possible
- Optionally renders `<article-highlights>` when passage/highlight data is available

## Inputs

- `conversion` (optional): the `CConverter` to request from the preview service

## Outputs

- `onLoadedData`: emits the loaded `PreviewData` once available

## Usage

```html
<preview-content [conversion]="conversion()" (onLoadedData)="previewData.set($event)" />
```

## Dependencies

`PreviewContentComponent` uses `MarkdownPipe` (backed by `MarkdownRendererService`, a thin wrapper around `markdown-it`) for its markdown fallback. `markdown-it` is declared as an **optional peer dependency** of `@sinequa/atomic-angular` — an app only needs to install it if it actually renders documents through this fallback path.

## Notes

- The AI-description toggle itself is not part of this component — it is app-specific and belongs in the `extra-actions` slot of the neighboring `<preview-actions>` (see its own doc page).
- An overlay is shown while a new iframe navigates and scrolls to the requested page, so the user never sees the intermediate scroll jump.
