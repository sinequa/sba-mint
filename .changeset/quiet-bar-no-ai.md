---
"sinequa-mint": patch
---

Assistant reintegration kit: `npm run assistant:enable` now also binds `[allowAI]="true"` on the multi-selection bar in `search-all.html`, and `assistant:disable` removes it. Without the assistant, the bar no longer offers "Add to the AI Overview" (ES-34224). **Requires a `@sinequa/atomic-angular` version that has the `allowAI` input of `MultiSelectionToolbar`** — bump the dependency once it is released, before reintegrating the assistant.
