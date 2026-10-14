---
"sinequa-mint": patch
---

Give the company logo the same accessible name on the sidebar and on the home page, and make the collapsed sidebar logo decorative (RGAA 1.1, 1.3, 10.2).

Both large logos carry `alt` and `aria-label` from `injectLogoAlt()`: the `logo.alt` of the `general` administration JSON, else `Logo <general.name>` (the `logoAltNamed` translation; the fallback `@sinequa/atomic-angular` already applies to `--logo-alt-text`), else the `logoAlt` translation ("Logo"). The CSS `content: url() / "text"` alternative is dropped: it replaced the element and overrode `aria-label`, so both images were exposed as the bare name "Sinequa". The home logo had an empty `alt`. The small logo shown when the sidebar is collapsed is `aria-hidden`: the button that expands the sidebar is the informative element there. The Branding page of the documentation explains how a client renames the logo.
