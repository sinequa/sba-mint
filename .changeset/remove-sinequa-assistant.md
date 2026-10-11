---
"sinequa-mint": minor
---

Remove the deprecated `@sinequa/assistant` library and everything built on it: the `/assistant` page and its sidebar entry, the AI Overview block and switch on `/search`, the "Ask AI" button of the search bar, the "Add to the AI Overview" entry of the result menu, and the summary/discussion tabs of the preview. Their dependencies (`@sinequa/assistant`, `@flowjs/*`, `date-fns`, `safecolor`, `prismjs`) and the `assistant` development configuration are removed, and the `Alt+3` shortcut is freed (the agent keeps `Alt+4`). The integration is not lost: `npm run assistant:enable` puts it all back (and `assistant:disable` removes it again), and `docs/mint/integration/reintegrate-assistant/index.mdx` describes every change step by step for customised forks.
