---
"sinequa-mint": patch
---

Give the icon-only buttons of the search bar and of the sidebar triggers a name that survives with the stylesheets off, and a tooltip (RGAA 10.2).

The clear and send buttons of the search bar now get their translated labels (`searchInput.clearSearch`, new `searchInput.sendSearch`) instead of the English defaults of the library. The three sidebar triggers (open, close, show/hide) hold their label in a `sr-only` span rather than an `aria-label`, so it is plain text without CSS, and show it in a tooltip.
