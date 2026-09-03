---
title: PreviewActions
sidebar_class_name: new
---

`PreviewActionsComponent` renders the zoom controls for a previewed document (fit / zoom in / zoom out), wired to the injected `PreviewService`, plus an optional `extra-actions` slot for anything app-specific.

## Features

- Zoom fit / in / out buttons, calling `PreviewService.zoomFit()` / `zoomIn()` / `zoomOut()`
- `[slot='extra-actions']` content-projection slot rendered after the zoom buttons, for app-specific controls (e.g. an AI-description toggle) that a generic preview surface shouldn't need to know about

## Usage

```html
<preview-actions>
  <ng-container slot="extra-actions">
    <button variant="tertiary" [iconOnly]="true" size="sm" (click)="toggleAIDescription()">
      <sparkles-icon />
    </button>
  </ng-container>
</preview-actions>
```

## Example

```ts
@Component({
  selector: "my-preview",
  imports: [PreviewActionsComponent],
  template: `
    <preview-actions [class]="'absolute top-2 right-2'">
      @if (hasAIDescription()) {
        <ng-container slot="extra-actions">
          <button (click)="toggleAIDescription()">AI</button>
        </ng-container>
      }
    </preview-actions>
  `
})
export class MyPreview {
  hasAIDescription = signal(false);
  toggleAIDescription(): void {
    /* … */
  }
}
```

## Notes

- A bare `@if` around projected content does not carry the `slot` attribute — wrap conditional projected content in an `<ng-container slot="...">`.
- The zoom buttons are kept built-in on purpose: they're a real generic default (any app with a zoomable preview needs them), unlike the AI-description toggle, which is specific to apps with a document-summarization feature.
