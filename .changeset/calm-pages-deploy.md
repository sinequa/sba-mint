---
"sinequa-mint": patch
---

Docs tooling only: add a `deploy:ghpages` script to the docs site that publishes the static documentation and the atomic-angular demo app to the `gh-pages` branch of any GitHub repository (with `--create`, `--no-demo`, `--demo-repo` and `--dry-run`), to preview the docs before the official publication. The docs navigation gets a "Demo" link when the demo is published with the site, and the "Versions" link of such a preview targets the official site (`--versions-url`). No change to the application.
