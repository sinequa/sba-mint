# Reintegrate the assistant (/mint/integration/reintegrate-assistant)



`@sinequa/assistant` is deprecated, so Mint **no longer ships it**: the `/assistant` page, the AI Overview,
the "Ask AI" button, the result-menu entry and the preview tabs were removed, together with the
dependencies that only existed for them.

Nothing is lost, though. Everything that was removed is kept as a **kit** in `scripts/assistant/`, and one
command restores it. The assistant's own packages are on the public NPM registry; the one private registry
Mint still needs is described in [Before you start](#before-you-start).

<Callout title="Prefer the agent for anything new">
  The assistant is the generation being superseded by the agent (`@sinequa/agent`, route `/chat`), which is
  still part of Mint. Reintegrate the assistant to keep an existing deployment working, not to build on it.
  See [Assistant and agent](/mint/assistant).
</Callout>

## Before you start [#before-you-start]

**You need**

* a Mint checkout on a **clean branch**: `git status` must show nothing to commit. Every change is plain text,
  so a branch — and one commit per step if you go by hand — makes any mistake easy to undo;

  ```bash
  git status
  git switch -c feature/reintegrate-assistant
  ```

* the Node.js and npm versions Mint already requires; access to the public registry `registry.npmjs.org`
  (the assistant's packages and every other dependency);

* **an assistant configured on your Sinequa backend**. Without it everything comes back but nothing is
  displayed: see [What the backend must provide](#what-the-backend-must-provide).

**Two ways to reintegrate**

|                | When                                                                                     | Where                                                                               |
| -------------- | ---------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------- |
| **The script** | Always try this first.                                                                   | [The short way](#the-short-way)                                                     |
| **By hand**    | The script stopped on a block it could not find, or you want to understand every change. | [When the script refuses](/mint/integration/reintegrate-assistant/manual-procedure) |

**Words used on this page**

| Term                | Meaning                                                                                                                                    |
| ------------------- | ------------------------------------------------------------------------------------------------------------------------------------------ |
| kit                 | The folder `scripts/assistant/`: what the removal deleted (`templates/`) and how to put back what it edited (`patches.json`).              |
| template            | A deleted file, stored with a `.tpl` extension so the compiler ignores it.                                                                 |
| patch               | One edit to a file Mint still owns, described as a "before" and an "after" block of text.                                                  |
| instance id         | The name of one assistant in the backend configuration (`standalone-assistant`, …). A feature is shown only if its instance is configured. |
| slot                | A placeholder: the preview tabs render whatever component the `PREVIEW_ASSISTANT_COMPONENT` token returns.                                 |
| signal, `computed`  | Angular reactive values: `x()` reads one, `computed(() => …)` derives one from others.                                                     |
| `viewChild`         | Angular's way of getting a reference to a component or element of a template.                                                              |
| `ngComponentOutlet` | Angular's way of rendering a component chosen at runtime, and passing it `inputs`.                                                         |

## The short way [#the-short-way]

```bash
npm run assistant:status    # where are we? (enabled / disabled / partial)
npm run assistant:enable    # put the assistant back
npm run assistant:disable   # take it out again
```

Start with a rehearsal, which changes nothing and tells you whether the script will go through:

```bash
npm run assistant:enable -- --dry-run
```

If it ends on a list of blocks it cannot find, note the files it names: those are the only ones you will
do [by hand](/mint/integration/reintegrate-assistant/manual-procedure). If it ends cleanly, run it without
`--dry-run`.

`assistant:enable` does five things, in this order:

<Steps>
  <Step>
    **Checks every change before making any.** Each file to patch is searched for the exact code block the
    patch expects. If one block cannot be found — you customised that file — the command stops and lists
    what it could not do. &#x2A;*Nothing has been written at that point.**
  </Step>

  <Step>
    **Recreates the deleted files** from `scripts/assistant/templates/`: the `src/pages/assistant/` folder,
    the preview slot registry, and the three CSS overrides. A file that already exists and differs from the kit is never overwritten without `--force`.
  </Step>

  <Step>
    **Patches the files Mint still owns** — the routes, `app.config.ts`, the sidebar, the search page and its
    layouts, the search bar, the result card menu, the preview tabs and dialog, `angular.json`,
    `transloco.config.ts`, `styles.css` and the translation files.
  </Step>

  <Step>
    **Installs the dependencies** the assistant needs: `@sinequa/assistant`, `@flowjs/flow.js`,
    `@flowjs/ngx-flow`, `date-fns`, `prismjs`, `prismjs-components-importer`, `safecolor`, and
    `@types/flowjs` as a dev dependency. The `@sinequa` scope is pointed at `registry.npmjs.org` for that one
    command; `package.json` and the lock file are updated normally.
  </Step>

  <Step>
    **Extracts the translation scopes** of the library, through the `postinstall` that npm runs after the
    install.
  </Step>
</Steps>

Then check the result and commit it:

```bash
npm run build      # must pass
git status         # review everything that changed
git add <the files git status lists>
git commit -m "Reintegrate the assistant"
```

Finish with the [checklist in the browser](#check-that-it-works).

The command is **idempotent**: running it twice changes nothing the second time, and a half-applied state
(an interrupted run) is finished by running it again.

| Option           | Effect                                                                  |
| ---------------- | ----------------------------------------------------------------------- |
| `--dry-run`      | Prints what would be patched, created or deleted, and changes nothing.  |
| `--force`        | Overwrites (or, for `disable`, deletes) files that differ from the kit. |
| `--skip-install` | Does not run npm; prints the command to run yourself.                   |

<Callout type="info" title="What the status looks like">
  `assistant:status` ends on `mode: disabled` (the assistant is out), `mode: enabled` (it is back) or
  `mode: partial` (some parts are in, some are not — an interrupted run, or a half-done manual procedure). In
  the last case it lists the patch blocks and files that disagree. If it lists blocks as `missing` or
  `ambiguous`, those files cannot be patched automatically — use the [manual procedure](/mint/integration/reintegrate-assistant/manual-procedure) for them.
</Callout>

## What comes back, and where [#what-comes-back-and-where]

| What the user sees                                      | Where it lives                                                                    |
| ------------------------------------------------------- | --------------------------------------------------------------------------------- |
| The `/assistant` page and its "Assistant" sidebar entry | `src/pages/assistant/`, `routes.ts`, `sidebar.ts`                                 |
| The AI Overview block and its switch on `/search`       | `search-all.ts`, the two search layouts, `search-actions.ts`                      |
| The "Ask AI" button in the search bar                   | `ask-ai-button.ts`, the three `<search-box>` (home, `search-all`, desktop layout) |
| "Add to the AI Overview" in a result's menu             | `card-menu.ts`, `record-card`, `slide-card`                                       |
| The summary and discussion tabs of the preview          | `preview-tabs.ts`, `preview-assistant-registry.ts`                                |

The `Alt+H` shortcut for the assistant page comes back with it. How each of these works is described in
[The assistant page](/mint/assistant/assistant-page) and
[Attachments and upload](/mint/assistant/attachments-and-upload).

## What the backend must provide [#what-the-backend-must-provide]

The restored code **hides itself** unless the application configuration on your Sinequa backend declares the
assistant. `AppStore.isAssistantAllowed(instanceId)` is true when the `assistants` object of the application's
customization JSON has an entry for that instance id &#x2A;*with a `defaultValues.service_id`**. Each feature looks
for its own instance:

| Feature                                                       | Instance id                     |
| ------------------------------------------------------------- | ------------------------------- |
| `/assistant` page, "Ask AI" button, "Assistant" sidebar entry | `standalone-assistant`          |
| AI Overview on `/search`                                      | `search-results-assistant`      |
| Summary tab (preview)                                         | `preview-summarize-assistant`   |
| Discussion tab (preview)                                      | `preview-chatwithdoc-assistant` |

If `general.features.assistant.usePrefixName` is `true`, the application name is put in front of the id
(`<app>-standalone-assistant`); the sidebar entry always uses the unprefixed one. "Add to the AI Overview" in a
result's menu additionally needs `modeSettings.enabledUserInput` to be `true` on the AI Overview instance.

Nothing to configure here means nothing to see: if a feature does not show up after the build passes, check
this table first.

## Check that it works [#check-that-it-works]

Once the build passes, with a backend that has the assistant configured, in the browser:

1. The &#x2A;*"Assistant"** entry is last in the sidebar (and stays there on `/assistant`), `Alt+H` and the entry open `/assistant`, and the chat answers.
2. On `/search`, with some text typed, the **AI Overview** block is above the results, and the **AI Overview**
   switch is in the options bar.
3. With some text in the search field, the **Ask AI** button is after the send button, on the home page and on
   `/search`; it opens `/assistant` on that text.
4. A result's `…&#x60; menu has &#x2A;*"Add to the AI Overview"**.
5. Opening a document shows the **Summary** and **Discussion** tabs, and the expanded preview has the chat
   and summary side panels.

A missing item is almost always a [configuration](#what-the-backend-must-provide) matter before it is a code
one; see also [Troubleshooting](#troubleshooting).

## Troubleshooting [#troubleshooting]

<Accordions>
  <Accordion title="Everything builds, but nothing about the assistant shows up">
    The code does not decide: the backend does. See [What the backend must provide](#what-the-backend-must-provide):
    the instance id of the feature (for example `standalone-assistant`) needs an entry in the application's
    `assistants` configuration with a `service_id`. Also check `general.features.assistant.usePrefixName`, which
    changes the id the code looks for.
  </Accordion>

  <Accordion title="`NG0303: Can't set value of the 'allowAI' input` : the results list does not render">
    The `allowAI` input was added on one side only. `search-all.html` passes it to every result card through
    `ngComponentOutlet`, which fails on an input the card does not declare: restore it in `record-card.ts` as well
    (see the [result menu](/mint/integration/reintegrate-assistant/ask-ai-and-result-menu#step-9-add-to-the-ai-overview-in-the-result-menu) step) — or remove it from `search-all.html`.
  </Accordion>

  <Accordion title="`NG8002: Can't bind to 'allowAI' since it isn't a known property`">
    Same cause at compile time: a template passes `[allowAI]` (to `app-search-actions` or `card-menu`) but the
    component does not declare the input yet. Add the `allowAI` input in `search-actions.ts` or `card-menu.ts`.
  </Accordion>

  <Accordion title="`NullInjectorError: No provider for PREVIEW_ASSISTANT_COMPONENT`">
    The preview tabs were restored but the provider was not: do the third edit of the
    [Providers](/mint/integration/reintegrate-assistant/setup#step-5-providers) step.
  </Accordion>

  <Accordion title="`/assistant` is blank, or the sidebar shows `pageTitle.assistant`">
    A blank page: the route is missing or the user is not allowed (see
    [the route](/mint/integration/reintegrate-assistant/route-and-sidebar#step-6-the-route-the-sidebar-and-the-shortcut) and the backend table). A raw `pageTitle.assistant` key
    on screen: the [translations](/mint/integration/reintegrate-assistant/setup#step-3-translations) were not restored, or `npm run
    transloco:extract-scoped-libs` was not run.
  </Accordion>

  <Accordion title="The AI Overview shows once but does not reload when the search changes">
    The chat component of the overview (`src/pages/assistant/assistant.ts&#x60;) must hand the query to the library
    as a &#x2A;*`computed`**, bound as `[query]="_query()"`. Mint is zoneless: a plain field rewritten from an
    `effect()` never marks the view dirty, so the library never sees the new query and does not reload. The
    restored file already does it right; if you customised that file, or restored it from an earlier copy of
    the kit, check that `_query` is a `computed` and that no `effect()` reassigns it.
  </Accordion>

  <Accordion title="The chat is there but looks broken (no spacing, no colours)">
    The [Styles](/mint/integration/reintegrate-assistant/setup#step-4-styles) step is incomplete: the `@source` line in `src/styles.css`, or the three imports in
    `src/styles/overrides/styles.css`.
  </Accordion>

  <Accordion title="`assistant:enable` stops with `block not found (file customised?)`">
    That file was edited around the lines the patch targets. Nothing was written. Apply the change of that
    file by hand (`patches.json` gives the exact blocks), then run `assistant:enable` again: the files that
    are already in their final state are recognised and skipped.
  </Accordion>

  <Accordion title="The build fails on `PREVIEW_ASSISTANT_COMPONENT` or `No provider for …`">
    A part of the procedure is missing. The status command lists what is still in the "disabled" state:

    ```bash
    npm run assistant:status
    ```
  </Accordion>

  <Accordion title="`assistant:enable` fails on `npm install`">
    The sources are already switched at that point, only the dependencies are missing. Run the command that
    the script printed, or skip the install in the script and do it yourself:

    ```bash
    npm run assistant:enable -- --skip-install
    ```
  </Accordion>

  <Accordion title="I updated Mint with `git pull` and now `assistant:status` reports a conflict">
    Mint changed one of the files the kit patches. If you can, disable the assistant **before** the update, then
    enable it again after it:

    ```bash
    npm run assistant:disable
    git pull
    npm run assistant:enable
    ```

    Otherwise resolve the merge, then apply the changed hunk by hand.
  </Accordion>
</Accordions>

## For maintainers [#for-maintainers]

The kit is generated and checked in CI: see [Maintaining the assistant kit](/mint/integration/reintegrate-assistant/maintaining-the-kit).
