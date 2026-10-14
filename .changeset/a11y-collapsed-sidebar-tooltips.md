---
"sinequa-mint": patch
---

Show a tooltip, on the right, on every visible entry of the collapsed sidebar, and align the "go to page" icon of the widgets entries with the "new tab" icons of Help and Administration.

The entries used the native `title`, which a keyboard user never sees; the widgets entries carried it on an `aria-hidden` span that cannot take focus.
