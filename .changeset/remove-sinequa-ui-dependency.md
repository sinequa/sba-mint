---
"sinequa-mint": patch
---

Migrate every remaining `@sinequa/ui` import (icons, `BreakpointObserverService`, `Resizable*`, `ButtonComponent`) to `@sinequa/galactik` and drop `@sinequa/ui` from Mint's own dependencies. The `TooltipDirective` is replaced by the native `title` attribute and `Separator` by a plain `role="separator"` element. `@sinequa/ui` is still installed transitively as a peer dependency of `@sinequa/atomic-angular`.
