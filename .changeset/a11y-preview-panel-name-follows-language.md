---
"sinequa-mint": patch
---

Name the preview panel in the interface language (RGAA 7.1, 8.7).

The generic title of the preview side sheet (« Aperçu ») was read once with `transloco.translate()` inside a `computed`: when the French file was not loaded yet the panel was named « Preview », and it stayed that way after a language change. It now comes from `selectTranslate`, so it follows both.
