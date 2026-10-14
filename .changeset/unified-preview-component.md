---
"sinequa-mint": minor
---

Preview: a single `<preview>` component now renders the document in a panel (`mode="panel"`, default) or in a side sheet (`mode="sheet"`), replacing `<sheet-previewer>`. The tab title is set from an effect instead of a computed, and the sheet and the panel share the same close, focus and region-label handling.

The "expand" button of the preview is now always available (no `features.expandPreview` flag, no `showExpandButton` option). Expanding no longer opens a second preview in a dialog: the same surface — and the same iframe, so the document is fetched once — grows into a big centered box with a find sidebar, morphing with a view transition, and `Escape` or the same button shrinks it back.

The preview no longer renders a tab bar when there is only one tab (the document preview): `<preview-tabs>` shows `<preview-content>` directly and the document gets that height back. The bar comes back as soon as a second tab is added (the assistant's summary and discussion).

The preview's tooltips now use galactik's `[tooltip]` directive instead of the native `title` attribute, and the navbar's "Back" button is labelled "Close", which is what it does.
