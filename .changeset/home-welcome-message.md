---
"sinequa-mint": patch
---

The greeting of the home page is now the `<welcome-message>` component of `@sinequa/atomic-angular` (2.18), so that the search home page and the agent share one implementation. It looks the same: the name still comes from the user profile, then the principal, in an animated gradient that follows `--home-greeting-size`, `--home-greeting-from` and `--home-greeting-to`. The texts come from the library (en, fr, de) and the `homeGreeting` and `homeGreetingAnonymous` keys are removed from the application translations.
