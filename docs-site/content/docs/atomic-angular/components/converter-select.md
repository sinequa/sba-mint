---
title: ConverterSelect
sidebar_class_name: new
---

`ConverterSelectComponent` renders the dropdown that lets a user pick which converter/format to preview a document with.

## Features

- Built from `general.converters` (configured with `display: true`), matched against the loaded `previewData.conversions`
- Only renders when the `previewMultiConversion` feature is enabled and at least one matching conversion exists — otherwise the host is hidden (zero footprint), so it can be dropped into any layout without leaving a gap
- Defaults to the default converter, then the primary one, when several match
- Emits the selected `CConverter` via `onConversionSelect`

## Inputs

- `previewData` (optional): loaded `PreviewData`, whose `conversions` are matched against the configured converters

## Outputs

- `onConversionSelect`: emits the currently selected `CConverter`, or `undefined` when none applies

## Usage

```html
<converter-select [previewData]="previewData()" (onConversionSelect)="conversion.set($event)" />
```

Feed the emitted converter into `<preview-content [conversion]="...">` so the previewed URL switches accordingly.

## Notes

- The host hides itself (`[class.hidden]`) rather than being conditionally rendered by the caller, so it can sit inline in a tab bar or toolbar row without the caller needing to know whether a dropdown will actually appear.
