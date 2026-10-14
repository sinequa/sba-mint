---
"sinequa-mint": patch
---

Preview: update `@sinequa/atomic-angular` to `2.0.0-next.67`. The icon of the "preview unavailable" message is centred above its text again and now sits on a tinted, rounded tile, like the icons of the document workspaces. A galactik icon is an `svg`, which Tailwind makes `display: block`, so the library's `text-center` no longer centred it; the library now lays the message out as a centred flex column.
