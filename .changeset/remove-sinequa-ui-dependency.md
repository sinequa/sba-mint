---
"sinequa-mint": patch
---

Migrate every remaining `@sinequa/ui` import (icons, `BreakpointObserverService`, `Resizable*`, `ButtonComponent`) to `@sinequa/galactik`, and move to `@sinequa/atomic-angular@2.0.0-next.49` and `@sinequa/galactik@2.0.0-next.40`, which no longer depend on `@sinequa/ui`. The `TooltipDirective` is replaced by the native `title` attribute and `Separator` by a plain `role="separator"` element. `@sinequa/ui` stays declared in `package.json` only because `@sinequa/agent@4.2.11` still imports `MenuComponent` and `cn` from it; it can be dropped once an agent release without it is published.
