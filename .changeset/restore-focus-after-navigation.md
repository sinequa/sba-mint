---
"sinequa-mint": patch
---

Keep the keyboard focus after a navigation (ES-32643): activating "See all" in a home widget (or any control whose page is replaced) left the focus on the page body, so the next Tab restarted from the top and a screen reader announced nothing. Once the new page is rendered, the focus now goes to the main content, unless an element already holds it. The first navigation after loading is left alone, so the skip link stays the first Tab stop.
