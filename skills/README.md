# Sinequa agent skills

Skills for coding agents (Claude Code, Cursor, Copilot...) that teach how to build on the Sinequa libraries.
Install one into your project with the [`skills`](https://skills.sh) CLI:

```bash
# @sinequa/atomic: TypeScript SDK for the Sinequa REST API
npx skills add https://gitlab.chapsvision.in/sinequa/rnd/sba-mint.git --skill atomic
# @sinequa/atomic-angular: Angular 22 search UI building blocks
npx skills add https://gitlab.chapsvision.in/sinequa/rnd/sba-mint.git --skill atomic-angular
# @sinequa/galactik: Galactik design system for Angular
npx skills add https://gitlab.chapsvision.in/sinequa/rnd/sba-mint.git --skill galactik
```

List what is available without installing: add `--list` instead of `--skill <name>`.

These folders are **copies**. Their sources live next to the libraries (`skills/` in the `atomic` and
`atomic-angular` repositories) and are re-synchronised here when they change. Do not edit them here directly.
