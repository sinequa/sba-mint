# Manual step 11 - angular.json (/mint/integration/reintegrate-assistant/angular-json)



*Part of the [manual procedure](/mint/integration/reintegrate-assistant/manual-procedure). Green lines are to be added, red ones replaced; see [how to read the code blocks](/mint/integration/reintegrate-assistant/manual-procedure#how-to-read-the-code-blocks).*

## Step 11: The angular.json file [#step-11-the-angularjson-file]

One item in `angular.json`, made of two edits, and **it is required**: without it the build may print many warnings about
CommonJS modules (`prismjs`, `@flowjs/flow.js`), and the code blocks of the assistant have no highlighting
theme. To run Mint against the assistant, `npm start` is enough: there is no dedicated configuration. The edits are all in `angular.json`, all under `projects` → `sinequa-mint` → `architect`.

**1. `build` → `options`** — two edits. Add `prismjs` and `@flowjs/flow.js` to `allowedCommonJsDependencies`
(the application builder warns about CommonJS modules that are not listed), and the Prism theme to `styles`,
emitted as its own `highlight` bundle:

```jsonc
"build": {
  "builder": "@angular/build:application",
  "options": {
    // …
    "allowedCommonJsDependencies": ["@messageformat/core", "lodash", "is-buffer", "extend", "@statelyai/inspect"], // [!code --]
    "allowedCommonJsDependencies": ["prismjs", "@messageformat/core", "lodash", "is-buffer", "extend", "@flowjs/flow.js", "@statelyai/inspect"], // [!code ++]
    "index": "src/index.html",
    // …
    "styles": ["src/styles.css", { "input": "src/assets/preview.css", "inject": false }], // [!code --]
    // [!code ++:4]
    "styles": [
      "src/styles.css",
      { "input": "src/assets/preview.css", "inject": false },
      { "input": "node_modules/prismjs/themes/prism-okaidia.css", "bundleName": "highlight" }
    ],
    "scripts": []
  },
```

Previous: [Step 10: preview tabs](/mint/integration/reintegrate-assistant/preview-tabs)
Next: [Verify the result](/mint/integration/reintegrate-assistant/manual-procedure#verify)
