# Manual steps 1 to 5, the base (/mint/integration/reintegrate-assistant/setup)



*Part of the [manual procedure](/mint/integration/reintegrate-assistant/manual-procedure). Green lines are to be added, red ones replaced; see [how to read the code blocks](/mint/integration/reintegrate-assistant/manual-procedure#how-to-read-the-code-blocks).*

## Step 1: Install the dependencies [#step-1-install-the-dependencies]

Run these from the repository root. Each is a single line, so it works in any shell:

```bash
npm install --save "@sinequa/assistant@^4.0.4" "@flowjs/flow.js@^2.14.1" "@flowjs/ngx-flow@^0.6.0" "date-fns@^2.29.3" "prismjs@^1.29.0" "prismjs-components-importer@^0.2.0" "safecolor@^1.0.1"
npm install --save-dev "@types/flowjs@^2.13.14"
```

The version ranges are the ones Mint had before the removal; npm records the latest
version each range allows (for example `^4.0.4` may become `^4.1.0`).

npm then runs the project's `postinstall`, as it does after any install: it extracts the translation scopes.
To skip it, add `--ignore-scripts` to both commands and run the extraction yourself (the
[Translations](#step-3-translations) step does):

```bash
npm run transloco:extract-scoped-libs
```

npm may report that it removed or changed a dozen packages: that is
harmless.

## Step 2: Restore the files [#step-2-restore-the-files]

From the repository root, run the script that sits next to the templates (Node only, same on Windows,
macOS and Linux):

```bash
node scripts/assistant/templates/restore-files.mjs
```

It copies every `.tpl` file of `scripts/assistant/templates/` to the same path in the repository, without
the `.tpl` extension. It refuses to overwrite: if one of
the files already exists it copies nothing and lists them. Add `--force` to overwrite.

You end up with these 15 files:

```text
src/
├── core/registry/
│   └── preview-assistant-registry.ts          # provider of the preview tabs' slot
├── pages/assistant/
│   ├── index.ts                               # barrel
│   ├── assistant.ts                           # AssistantComponent, the chat
│   ├── assistant.layout.ts                    # the /assistant page
│   ├── assistant.css
│   ├── assistant.providers.ts                 # provideAssistant()
│   ├── inject-assistant-layout.ts
│   ├── assistant-overview.ts                  # SearchOverviewComponent, the AI overview
│   ├── assistant-slot-adapter.ts              # mounts the assistant in a preview tab
│   ├── sidebar-group-assistant.ts             # the "Assistant" sidebar entry
│   └── document-upload/
│       ├── assistant-upload.ts
│       └── upload.dialog.ts
└── styles/overrides/
    ├── chat-v3.css                            # imported in step 4 (Styles)
    ├── saved-chat-v3.css                      # imported in step 4 (Styles)
    └── bootstrap-to-tailwind.css              # imported in step 4 (Styles)
```

## Step 3: Translations [#step-3-translations]

Two things: let Transloco extract the library's own translations, and put Mint's own keys back.

**1. `transloco.config.ts`** (at the repository root) — add the assistant to `scopedLibs`:

```ts
const config: TranslocoGlobalConfig = {
  // …
  scopedLibs: [
    {
      src: "@sinequa/atomic-angular",
      dist: ["src/assets/i18n"]
    },
    // [!code ++:4]
    {
      src: "@sinequa/assistant",
      dist: ["src/assets/i18n"]
    },
    {
      src: "@sinequa/agent",
      dist: ["src/assets/i18n"]
    }
  ]
};
```

Then let Transloco extract the library's translations:

```bash
npm run transloco:extract-scoped-libs
```

**2. Mint's own keys.** The library ships its texts; these ones belong to Mint's screens. In
`src/assets/i18n/en.json`:

```jsonc
{
  // …
  "home": "Home",
  "agent": "Agent",
  // …
  "administration": "Administration",
  // [!code ++:2]
  "askAI": "Ask AI",
  "aiOverview": "AI Overview",
  "pageTitle": {
    "sitemap": "Site map",
    "home": "Home",
    "search": "Search",
    // [!code ++:1]
    "assistant": "Assistant",
    "agent": "Agent",
    "preview": "Preview"
  },
  // [!code ++:18]
  "assistant": {
    "userPrompt": "Hi, my name is [[principal.fullName]].",
    "connectionErrorMessage": "Connection lost! Please check your network connection and try again.",
    "genericChatErrorMessage": "Sorry, an error happened while processing your request… 🥺",
    "searchWarningMessage": "You must perform a full text search to retrieve some results.",
    "disclaimer": "This content is AI-generated and may contain errors. Please verify the citations for accuracy.",
    "panel": "Panel",
    "workspace": "Workspace",
    "saved-chats": "Discussions",
    "new-discussion": "New discussion",
    "my-documents": "My Documents",
    "upload": "Upload",
    "uploaded": "Uploaded",
    "delete-all": "Delete All",
    "refresh": "Refresh",
    "expand-saved-chats": "Show more discussions",
    "collapse-saved-chats": "Show fewer discussions"
  },
  "skipToContent": "Skip to main content",
  // …
  "previewDialog": {
    "expand": "Expand",
    "collapse": "Back to the page",
    // [!code ++:2]
    "chat": "Chat",
    "summary": "Summary",
    "find": "Find",
    // …
  },
  "previewNavbar": {
    "copyPreviewLink": "Copy preview link",
    "linkCopiedToClipboard": "Link copied to clipboard"
  },
  // [!code ++:4]
  "previewTabs": {
    "summarize": "Summary",
    "discussion": "Discussion"
  },
  "userMenu": {
    "tryNewLayout": "Try the new UI"
  },
  // …
  "searchZones": {
    // …
    "results": "Results",
    // [!code ++:1]
    "overview": "AI overview",
    // …
    "filtersPanel": "Filters panel"
  }
}
```

and in `src/assets/i18n/article/en.json`:

```jsonc
{
  "openMenu": "Open article menu",
  "editLabels": "Edit labels",
  "addToCollection": "Add to collection",
  // [!code ++:1]
  "addToAIOverview": "Add to the AI Overview",
  "missingTerms": "Missing terms:",
  // …
}
```

<Callout type="warn" title="`previewTabs` is already a key — and was a duplicate before the removal">
  Each locale file (`en.json`, `fr.json`, `de.json`) already contains a **string** key further down:
  `"previewTabs": "Document preview tabs"` in English, and its translation in the other two. Mint had both that
  string and the object above at the root of the same file before the assistant was removed. JSON keeps the
  **last** duplicate, so the string wins and the object is ignored: the Summary and Discussion tab titles then
  show the raw keys `previewTabs.summarize` and `previewTabs.discussion`. `assistant:enable` reproduces this.

  **Recommended fix**, to do in the three locale files: rename the string, keeping each language's text.

  ```jsonc
    "previewTabs": "Document preview tabs", // [!code --]
    "previewTabsLabel": "Document preview tabs", // [!code ++]
  ```

  and use the new name in `preview-tabs.ts`, in the [Preview tabs](/mint/integration/reintegrate-assistant/preview-tabs#step-10-preview-tabs) step. If you skip this
  fix, everything else works; only the two tab titles are wrong. That one binding is the only other place that
  uses the string, so nothing else needs renaming.
</Callout>

Do the same in `fr.json`, `de.json`, `article/fr.json` and `article/de.json`, at the same places, with
these values. They are shown as one object, but **merge each value into the existing file**: `pageTitle`,
`previewDialog` and `searchZones` already exist, so add the one new key inside each of them; do not paste the
braces as new root keys (that would create duplicate keys that overwrite the existing objects). The new root
keys go at the same places as in English: `askAI` and `aiOverview` after
`administration`, and the `previewTabs` object after `previewNavbar`.

<Accordions>
  <Accordion title="French values (fr)">
    ```json
    {
      "askAI": "Demander à l'IA",
      "aiOverview": "Synthèse IA",
      "pageTitle": { "assistant": "Assistant" },
      "assistant": {
        "userPrompt": "Bonjour, je m'appelle [[principal.fullName]].",
        "connectionErrorMessage": "Erreur de connexion ! Veuillez vérifier votre connexion réseau et réessayer.",
        "genericChatErrorMessage": "Désolé, une erreur s'est produite lors du traitement de votre demande… 🥺",
        "searchWarningMessage": "Vous devez effectuer une recherche en texte intégral pour récupérer des résultats.",
        "disclaimer": "Ce contenu est généré par l'IA et peut contenir des erreurs. Veuillez vérifier les citations pour leur exactitude.",
        "panel": "Panneau",
        "workspace": "Espace de travail",
        "saved-chats": "Discussions",
        "new-discussion": "Nouvelle discussion",
        "my-documents": "Mes Documents",
        "upload": "Téléverser",
        "uploaded": "Importé",
        "delete-all": "Tout supprimer",
        "refresh": "Rafraîchir",
        "expand-saved-chats": "Afficher plus de discussions",
        "collapse-saved-chats": "Afficher moins de discussions"
      },
      "previewDialog": { "chat": "Chat", "summary": "Résumé" },
      "previewTabs": { "summarize": "Résumé", "discussion": "Discussion" },
      "searchZones": { "overview": "Résumé IA" }
    }
    ```

    and in `article/fr.json`: `"addToAIOverview": "Ajouter à l'AI Overview"`.
  </Accordion>

  <Accordion title="German values (de)">
    ```json
    {
      "askAI": "KI fragen",
      "aiOverview": "KI-Übersicht",
      "pageTitle": { "assistant": "Assistent" },
      "assistant": {
        "userPrompt": "Hallo, mein Name ist [[principal.fullName]].",
        "connectionErrorMessage": "Verbindung verloren! Bitte überprüfen Sie Ihre Netzwerkverbindung und versuchen Sie es erneut.",
        "genericChatErrorMessage": "Entschuldigung, bei der Bearbeitung Ihrer Anfrage ist ein Fehler aufgetreten… 🥺",
        "searchWarningMessage": "Sie müssen eine Volltextsuche durchführen, um Ergebnisse zu erhalten.",
        "disclaimer": "Dieser Inhalt wurde von KI generiert und kann Fehler enthalten. Bitte überprüfen Sie die Zitate auf Richtigkeit.",
        "panel": "Bereich",
        "workspace": "Arbeitsbereich",
        "saved-chats": "Diskussionen",
        "new-discussion": "Neue Diskussion",
        "my-documents": "Meine Dokumente",
        "upload": "Hochladen",
        "uploaded": "Hochgeladen",
        "delete-all": "Alle löschen",
        "refresh": "Aktualisieren",
        "expand-saved-chats": "Mehr Unterhaltungen anzeigen",
        "collapse-saved-chats": "Weniger Unterhaltungen anzeigen"
      },
      "previewDialog": { "chat": "Chat", "summary": "Zusammenfassung" },
      "previewTabs": { "summarize": "Zusammenfassung", "discussion": "Diskussion" },
      "searchZones": { "overview": "KI-Zusammenfassung" }
    }
    ```

    and in `article/de.json`: `"addToAIOverview": "Zur KI-Übersicht hinzufügen"`.
  </Accordion>
</Accordions>

`assistant:enable` copies all of this from `patches.json`.

## Step 4: Styles [#step-4-styles]

Three small edits. The first two are in `src/styles.css`, the third in `src/styles/overrides/styles.css`. The
CSS files themselves were restored in the [Restore the files](#step-2-restore-the-files) step.

**1. `src/styles.css` — let Tailwind scan the library.** The assistant's markup uses plain Tailwind class
names; without this line they produce no CSS. After the other `@source` lines:

```css
@source "../node_modules/@sinequa/galactik";
@source "../node_modules/@sinequa/atomic-angular";
@source "../node_modules/@sinequa/agent";
/* [!code ++:3] */
/* the Assistant markup uses plenty of plain Tailwind class names: scanning it lets Tailwind emit
   them, so styles/overrides/bootstrap-to-tailwind.css only has to cover real Bootstrap classes */
@source "../node_modules/@sinequa/assistant";
```

**2. `src/styles.css` — the `.scrollbar-stable` utility.** Right after the `body` rule, before
`@layer components`:

```css
body {
  font-family: "Hanken Grotesk", sans-serif;
  position: relative;
}

/* [!code ++:8] */
@layer utilities {
  /* Reserves the scrollbar's width whether it is showing or not, so content does not shift
     sideways when a list grows past its container. Tailwind has no equivalent; this utility is
     referenced by assistant.layout.ts. */
  .scrollbar-stable {
    scrollbar-gutter: stable;
  }
}

@layer components {
  /* … */
}
```

**3. `src/styles/overrides/styles.css`** — import the three chat stylesheets, after `angular-cdk.css`. The
file only contains the first line today:

```css
@import "./angular-cdk.css";
/* [!code ++:5] */

/* chat v3 css overrides */
@import "./bootstrap-to-tailwind.css";
@import "./chat-v3.css";
@import "./saved-chat-v3.css";
```

## Step 5: Providers [#step-5-providers]

`src/app/app.config.ts` is where Mint registers what the whole application needs. The assistant needs two
things there:

* `provideAssistant()` (from `src/pages/assistant/assistant.providers.ts`) registers the assistant's custom
  elements (document, page and image references, table tools), its markdown-it plugins and the upload
  library's `FlowInjectionToken`, and provides `provideNoopAnimations()`;
* a provider for the `PREVIEW_ASSISTANT_COMPONENT` token, which tells the preview tabs which component to
  mount (the [Preview tabs](/mint/integration/reintegrate-assistant/preview-tabs#step-10-preview-tabs) step reads it).

Three edits: the imports, then the two providers.

**1. The imports**, at the top of the file. Two new lines; and three names join the existing, long import
from `@sinequa/atomic-angular` — `AppStore` at the start, `PREVIEW_ASSISTANT_COMPONENT` between `HIGHLIGHTS`
and `PREVIEW_CONFIG`, and `SelectionStore` at the end (which gives the last name a comma):

```ts
import { CustomReuseStrategy } from "@core/bootstrap/custom-reuse-strategy";
import { appInterceptors } from "@core/http/http-interceptors";
// [!code ++:1]
import { provideAssistant } from "@pages/assistant/assistant.providers";
import { provideToasts } from "@core/providers/toast.providers";
import { provideTranslocoProviders } from "@core/i18n/transloco-providers";
import { getComponentsForDocumentType } from "@core/registry/document-type-registry";
// [!code ++:1]
import { providePreviewAssistantSlot } from "@core/registry/preview-assistant-registry";
import {
  // [!code ++:1]
  AppStore,
  BOOKMARKS_CONFIG,
  // …
  HIGHLIGHTS,
  // [!code ++:1]
  PREVIEW_ASSISTANT_COMPONENT,
  PREVIEW_CONFIG,
  // …
  SAVED_SEARCHES_CONFIG,
  SAVED_SEARCHES_OPTIONS,
  // [!code ++:1]
  SelectionStore
} from "@sinequa/atomic-angular";
```

**2. `provideAssistant()`**, right after `provideAppInitializer(...)` and before the `LOCALE_ID`
provider — the place it had before it was removed.

```ts
export const appConfig: ApplicationConfig = {
  providers: [
    provideZonelessChangeDetection(),
    provideRouter(routes, withHashLocation(), withComponentInputBinding()),
    provideHttpClient(withInterceptors(appInterceptors)),
    // …
    provideAppInitializer(() => bootstrapApp({ createRoutes: true })),

    // [!code ++:2]
    /* assistant's providers */
    provideAssistant(),
    // the agent's providers live on the lazy `/chat` route (pages/agent/agent.routes.ts)

    { provide: LOCALE_ID, useValue: "fr-FR" },
    // …
```

**3. The preview slot token**, right after the `COMPONENTS_FOR_DOCUMENT_TYPE` provider and before the
`PREVIEW_CONFIG` one:

```ts
    {
      provide: COMPONENTS_FOR_DOCUMENT_TYPE,
      useValue: getComponentsForDocumentType
    },

    // [!code ++:7]
    // this token is used to configure the component to mount in a PreviewTabs assistant tab
    // ("summary"/"discussion"); returning undefined hides that tab entirely
    {
      provide: PREVIEW_ASSISTANT_COMPONENT,
      useFactory: providePreviewAssistantSlot,
      deps: [AppStore, SelectionStore]
    },

    // …
```

`app.config.ts` is read at startup, so a typo here breaks the whole application, not only the assistant:
build before going on:

```bash
npm run build
```

Previous: [The manual procedure](/mint/integration/reintegrate-assistant/manual-procedure)
Next: [Step 6: route and sidebar](/mint/integration/reintegrate-assistant/route-and-sidebar)
