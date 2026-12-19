# Reintegrate the assistant by hand (/mint/integration/reintegrate-assistant/manual-procedure)



## When the script refuses [#when-the-script-refuses]

The patches are **text blocks, not line numbers**, so unrelated edits do not break them. They do break
when you changed the very lines a patch looks for. In that case apply the change by hand, using the
step pages listed below.

**You do not have to do everything by hand.** Run the script in dry-run mode: it names the files it cannot
patch.

```bash
npm run assistant:enable -- --dry-run
```

Do only the steps that match them, then run the script again — it recognises what is already in place and
does the rest.

```bash
npm run assistant:enable
```

| File the script could not patch                                                        | Step                                                                                                                                                           |
| -------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `package.json`                                                                         | [Install the dependencies](/mint/integration/reintegrate-assistant/setup#step-1-install-the-dependencies)                                                      |
| `transloco.config.ts`, `src/assets/i18n/**`                                            | [Translations](/mint/integration/reintegrate-assistant/setup#step-3-translations)                                                                              |
| `src/styles.css`, `src/styles/overrides/styles.css`                                    | [Styles](/mint/integration/reintegrate-assistant/setup#step-4-styles)                                                                                          |
| `src/app/app.config.ts`                                                                | [Providers](/mint/integration/reintegrate-assistant/setup#step-5-providers)                                                                                    |
| `src/app/routes.ts`, `…/sidebar/sidebar.ts`, `src/core/navigation-shortcuts.ts`        | [The route, the sidebar and the shortcut](/mint/integration/reintegrate-assistant/route-and-sidebar#step-6-the-route-the-sidebar-and-the-shortcut)             |
| `search-all.*`, `search-page-layout.ts`, `search-layout-state.ts`, `search-actions.ts` | [AI Overview on the search page](/mint/integration/reintegrate-assistant/ai-overview#step-7-ai-overview-on-the-search-page)                                    |
| `src/pages/home/home.ts`, `search-all.*`, `src/pages/assistant/ask-ai-button.ts`       | ["Ask AI" in the search bar](/mint/integration/reintegrate-assistant/ask-ai-and-result-menu#step-8-ask-ai-in-the-search-bar)                                   |
| `card-menu.ts`, `record-card.*`, `slide-card.html`                                     | ["Add to the AI Overview" in the result menu](/mint/integration/reintegrate-assistant/ask-ai-and-result-menu#step-9-add-to-the-ai-overview-in-the-result-menu) |
| `preview-tabs.ts`                                                                      | [Preview tabs](/mint/integration/reintegrate-assistant/preview-tabs#step-10-preview-tabs)                                                                      |
| `angular.json`                                                                         | [The angular.json file](/mint/integration/reintegrate-assistant/angular-json#step-11-the-angularjson-file)                                                     |

**Doing it all by hand?** The first five steps are the base and always needed; then take only the features
you want:

| You want                                      | Steps                                                                                                                             |
| --------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------- |
| The base                                      | [1 to 5](/mint/integration/reintegrate-assistant/setup), and item 1 of [11](/mint/integration/reintegrate-assistant/angular-json) |
| + the `/assistant` page and its sidebar entry | [6](/mint/integration/reintegrate-assistant/route-and-sidebar)                                                                    |
| + the AI Overview on `/search`                | [7](/mint/integration/reintegrate-assistant/ai-overview), except item 8                                                           |
| + the "Ask AI" button                         | [8](/mint/integration/reintegrate-assistant/ask-ai-and-result-menu#step-8-ask-ai-in-the-search-bar)                               |
| + "Add to the AI Overview" in the result menu | [9](/mint/integration/reintegrate-assistant/ask-ai-and-result-menu), plus item 8 of step 7 (needs the `allowAI` of 7)             |
| + the preview tabs                            | [10](/mint/integration/reintegrate-assistant/preview-tabs)                                                                        |

After the first five steps Mint should still build, possibly with harmless CommonJS warnings about `prismjs` and `@flowjs/flow.js` until you do item 1 of the
[angular.json](/mint/integration/reintegrate-assistant/angular-json#step-11-the-angularjson-file) step (which you can do right away). After each of the next ones, build: if it
fails, the cause is in the step you just did. Then commit, so that each step is a separate commit.

```bash
npm run build
git add <the files of the step>
git commit -m "Reintegrate the assistant: <step>"
```

<Callout type="info" title="How to read the code blocks">
  **Green lines are to be added.** Where an existing line is **replaced**, the old version is shown in red just
  above the new one. Lines without a colour, and the `// …` placeholders, are the surrounding code, shown only
  so you can find the place — &#x2A;*do not paste the `// …`**. Indentation is that of the file. Colour is the only
  marker, so each block says in words what it adds.

  Every change is shown on the step pages. For reference, `scripts/assistant/patches.json` holds the same changes in machine form: for each file, the blocks as
  they were **with** the assistant (`before`) and **without** it (`after`).
</Callout>

## Verify [#verify]

1. The build passes. It may print a warning that the initial bundle exceeds its 3 MB budget (about
   4.4 MB with the assistant, which is part of the initial bundle): that is expected, the error limit is 5 MB.
2. The status ends on `mode: enabled`. After a manual procedure it may say `partial` if you formatted or
   reworded a block: the dry-run then shows which one differs, and whether it matters. The
   [browser checklist](/mint/integration/reintegrate-assistant#check-that-it-works) is the real test.
3. Lint and format checks pass.
4. Commit.

```bash
npm run build
npm run assistant:status
npm run assistant:enable -- --dry-run
npm run lint
npx oxfmt --check <the files you edited>
git commit -am "Reintegrate the assistant"
```

Start with [steps 1 to 5](/mint/integration/reintegrate-assistant/setup).
