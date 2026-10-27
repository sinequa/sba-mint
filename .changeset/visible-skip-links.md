---
"sinequa-mint": patch
---

Make the skip links visible when focused (ES-32643): the global skip link and the page zone skip links ("Search query", "Filters", "Shortcuts and history") stayed clipped to 0×0 by the legacy `.sr-only` rule, so Tab from the user menu landed on invisible buttons before the search field. They now appear centered at the top edge of the window, as a tab with rounded bottom corners, and the page zone links read "Skip to: <zone>" (translated in English, French and German).
