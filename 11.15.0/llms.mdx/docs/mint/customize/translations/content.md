# Translations (/mint/customize/translations)



Transloco, three languages — `en`, `fr`, `de` — with `en` as both default and fallback. The interesting
part is not the setup: it is **which files you may edit**, because most of them are regenerated on every
install.

## The one thing an administrator can translate [#the-one-thing-an-administrator-can-translate]

Labels authored in the administration — tab names, facet titles — pass through `syslang` before Transloco.
That format lets a single field carry every language inline:

```json title="any admin-authored display value"
"all[fr]tous[de]alle"
```

That is the only translation path that does not need a rebuild. Everything else is a file.

## Where the files are [#where-the-files-are]

<Files>
  <Folder name="src/assets/i18n">
    <File name="en.json — the application's own strings" />

    <File name="fr.json" />

    <File name="de.json" />

    <Folder name="article, preview, user-menu">
      <File name="the three scopes the application owns" />
    </Folder>

    <Folder name="…thirty-two more">
      <File name="generated from the libraries — do not edit" />
    </Folder>

    <Folder name="recent-searches, saved-searches">
      <File name="orphans — no library declares them any more" />
    </Folder>
  </Folder>
</Files>

<Callout type="warn" title="Thirty-two of the thirty-eight scope folders are regenerated and gitignored">
  A Sinequa library publishes its translations through the `i18n` array of its own `package.json`, and a
  tool copies them in on `postinstall` — nineteen scopes from `@sinequa/atomic-angular`, thirteen from
  `@sinequa/agent`. (The ten scopes of `@sinequa/assistant` are gone with it — see [Reintegrate the assistant](/mint/integration/reintegrate-assistant).)

  The `.gitignore` is a **whitelist**: everything under `src/assets/i18n` is ignored except the three
  root files and the four folders the application owns. So an edit to a library scope is not tracked, and it
  disappears at the next install.

  `@sinequa/atomic` and `@sinequa/galactik` publish no translations at all.
</Callout>

<Callout type="warn" title="The file named `transloco-loader.ts` is not the loader">
  `src/core/i18n/transloco-loader.ts` exists and is imported by nothing. The one actually provided is
  `TranslocoHttpLoaderOverrides`, in the file below.

  So the obvious file to open is the wrong one, and editing it has no effect at all.
</Callout>

## Overriding a library string [#overriding-a-library-string]

The loader can layer **your** file on top of a library scope. The library file stays untouched (and is
regenerated on every install); yours is tracked and wins wherever both define the same key.

```text
base translations  +  your overrides  =  final translations
{ label: "Bookmarks" }  +  { label: "My Saved Items" }  =  { label: "My Saved Items" }
```

<Files>
  <Folder name="src/assets/i18n">
    <Folder name="feedback">
      <File name="en.json, fr.json, de.json — library base, do not edit" />
    </Folder>

    <Folder name="overrides">
      <Folder name="feedback">
        <File name="en.json" />

        <File name="fr.json" />

        <File name="de.json" />
      </Folder>
    </Folder>
  </Folder>
</Files>

The rule: mirror the scope folder and the language file under `overrides/`.

<Steps>
  <Step>
    **Find the key.** Open the generated file, e.g. `src/assets/i18n/feedback/en.json`.
  </Step>

  <Step>
    **Declare the scope.** The mechanism is opt-in, per scope, in
    `src/core/i18n/transloco-loader-overrides.ts`:

    ```ts title="src/core/i18n/transloco-loader-overrides.ts"
    const OVERRIDDEN_SCOPES: string[] = ["feedback"];
    ```

    A scope that is not listed is loaded from the generated file only; the overrides directory is never read.
  </Step>

  <Step>
    **Create the override files** — only the keys you change, in each language you support:

    ```json title="src/assets/i18n/overrides/feedback/en.json"
    {
      "label": "Feedback"
    }
    ```
  </Step>

  <Step>
    **Rebuild.** Adding a scope to `OVERRIDDEN_SCOPES` is a code change.
  </Step>
</Steps>

The merge is deep, so nested keys work too: overriding `actions.save` keeps `actions.cancel` from the
library. A missing override file (HTTP 404) is treated as `{}` — the base loads normally — but create all
three languages anyway to avoid a failed request per scope.

## Declaring a scope in a component [#declaring-a-scope-in-a-component]

A scope is declared per component, in its providers:

```ts title="any component" partial
@Component({
  providers: [provideTranslocoScope("preview")]
})
```

<Callout type="warn" title="Use `selectTranslate`, not the signal helper">
  Five places in the application carry the reasoning in a comment, which is a good sign of how often it
  bites: the `translateSignal` helper captures the **active** scope and resolves the key in it. Called from a component
  that provides its own scope, it looks up the key in the wrong namespace and returns the key.

  `transloco.selectTranslate()` takes the scope explicitly. Prefer it.
</Callout>

## Pitfalls [#pitfalls]

<Accordions>
  <Accordion title="A fix to a library translation file disappears after `npm install`">
    The central pitfall of this page. Those thirty-two folders are regenerated by the `postinstall` script and
    gitignored — the edit was never tracked and is now gone.

    Use the override mechanism above.
  </Accordion>

  <Accordion title="An overrides file was created and has no effect">
    The scope is not listed in `OVERRIDDEN_SCOPES`, so the loader never reads the overrides directory. Adding the
    file is not enough.
  </Accordion>

  <Accordion title="A key renders raw even though it exists in the scope's JSON">
    Either the component rendering it does not provide that scope, or it uses the signal helper under a
    different active scope. See the callout above.
  </Accordion>

  <Accordion title="A label stays English in a French interface">
    Hardcoded in a library component. Known cases have been worked around with explicit labels — the sidebar
    trigger announced "Toggle Sidebar" until one was passed — and at least one remains: the navigation
    group's own label is not translated.
  </Accordion>

  <Accordion title="A `ja.json` appears in a scope folder">
    The generator copies whatever the library ships, regardless of the three configured languages, so the file
    is inert. And it is not a curiosity: it appears in **every** one of the thirteen agent scopes, systematically.

    Two scope folders are orphans in the other direction — `recent-searches` and `saved-searches`, declared
    by no library any more (the current scope is `searches`), left behind by an earlier version, and not in
    the `.gitignore` whitelist. They can be deleted.
  </Accordion>

  <Accordion title="`LOCALE_ID` is `fr-FR` and that is not the interface language">
    Unrelated to Transloco, and hardcoded. It changes no formatting — the application uses no native `date`,
    `number` or `currency` pipe — but it is **not** inert: the agent sends it to its
    backend as its connection's language headers. So `fr-FR` is announced for every user whatever they are
    reading.

    See [Configuration and state](/mint/core/configuration).
  </Accordion>
</Accordions>

## What's next [#whats-next]

<Cards>
  <Card title="Routes and tabs" href="/mint/customize/routes-and-tabs">
    Where the `syslang` format is most useful.
  </Card>

  <Card title="Adding a page" href="/mint/customize/adding-a-page">
    Which i18n file a new page's title goes in.
  </Card>
</Cards>
