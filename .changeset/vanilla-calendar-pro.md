---
"sinequa-mint": patch
---

Move to `@sinequa/atomic-angular@2.0.0-next.51`: the date facet's custom range is now picked in a single two-month calendar built on `vanilla-calendar-pro`, with the whole range visible and its month and weekday names following the interface language. `src/styles.css` imports `@sinequa/atomic-angular/styles/calendar.css` instead of its local datepicker copy, and `main.ts`/`main.spfx.ts` no longer register `vanillajs-datepicker` locales. `vanillajs-datepicker` stays installed only because `@sinequa/ui` — still required by `@sinequa/agent` — imports it at load time; it goes away with `@sinequa/ui`. A deployment restyles the calendar through the `--vc-*` custom properties on `date-range-calendar` (see the theming tutorial).
