# Feature flags (/atomic-angular/reference/feature-flags)



An application customizes its behavior mostly through the `general` object of its JSON configuration (a
top-level `general` key, or a `general` customJSON side-file) — read once through `AppStore.general()`. This
page is the one place that lists every key of `general.features`/`general.feedback` **and says which ones a
consumer actually checks**, since a name in the type is not a promise that anything reads it.

<Callout title="Concept — customJSON">
  Sinequa configuration ships either **inline**, inside the app's main JSON, or as a named **customJSON**
  side-file merged in under the same key at runtime. `general.features.quickFilter` reads identically either
  way — `AppStore.general()` resolves whichever source is present, inline or customJSON, and returns `{}` if
  neither is.
</Callout>

## Minimal example [#minimal-example]

Opening the live editor — an imperative dialog, like every other dialog in this library.

<CodeSample id="feature-flags-basic" title="Open the feature-flags editor">
  <Lang value="angular">
    ```ts title="sample.component.ts"
    import { Component, inject, Injector } from "@angular/core";
    import { FeatureFlags } from "@sinequa/atomic-angular";

    @Component({
      selector: "sample-component",
      template: `<button type="button" (click)="openFeatureFlags()">Feature flags</button>`,
    })
    export class SampleComponent {
      private readonly injector = inject(Injector);

      protected openFeatureFlags() {
        FeatureFlags.call(undefined, { injector: this.injector });
      }
    }
    ```
  </Lang>
</CodeSample>

## How it works [#how-it-works]

`FeatureFlagsDialogComponent` reads `AppStore.general()` and lets an **administrator** edit it live: every
edit rewrites the whole `general` object back onto the store through the same source it was read from (the
`general` customJSON if the app has one, otherwise inline `data.general`), so unknown keys the dialog does not
know about survive the round-trip. A non-administrator still gets the dialog, with an "admin only" notice
instead of the editor — there is no separate access check to remember on the caller's side.

```mermaid
flowchart TD
    Caller -- "FeatureFlags.call()" --> Dialog[FeatureFlagsDialogComponent]
    Dialog -- "isAdministrator() / isDelegatedAdmin()" --> Gate{Administrator?}
    Gate -->|no| Notice["Admin-only notice"]
    Gate -->|yes| Editor[Grouped toggles, feedback switches, logos, converters]
    Editor -- "setAt(path)" --> Apply[applyGeneral]
    Apply -- "general customJSON exists?" --> Branch{Source}
    Branch -->|yes| WriteJSON["AppStore.update customJSONs"]
    Branch -->|no| WriteData["AppStore.update data.general"]
```

Changes apply to the current session only — nothing is persisted back to the backend configuration — which is
what makes the tool suitable for testing a behavior without touching the deployment.

## Options [#options]

### `general.features` — boolean flags [#generalfeatures--boolean-flags]

<TypeTable
  type="{
  quickFilter: { type: &#x22;boolean&#x22;, description: &#x22;List/tree: clicking an item's label applies its filter immediately. Consumed — see aggregation Pitfalls.&#x22; },
  showAggregationItemCount: { type: &#x22;boolean&#x22;, description: &#x22;Consumed by the aggregation item count display.&#x22; },
  previewMultiConversion: { type: &#x22;boolean&#x22;, description: &#x22;Consumed by the preview's format-conversion picker.&#x22; },
  persistFiltersAcrossTabs: { type: &#x22;boolean&#x22;, description: &#x22;Consumed by the tabs feature to keep filters when switching tabs.&#x22; },
  filterLinkChildren: { type: &#x22;boolean&#x22;, default: &#x22;true&#x22;, description: &#x22;Parent/children cascade of aggregation trees. A missing key means true, only an explicit false turns it off. A selected parent is sent as `/parent/*`.&#x22; },
  allowChangePassword: {
    type: &#x22;boolean&#x22;,
    description: &#x22;Consumed — gates the change-password entry point together with an editable partition and a credentials auth mode.&#x22;,
  },
  editablepartition: {
    type: &#x22;boolean&#x22;,
    description: &#x22;Deprecated and inert — nothing in the library or in Mint reads this key. No longer listed in the dialog's catalog: it only shows up there, as an extra flag, when the stored configuration still carries it. Drop it from your configuration.&#x22;,
  },
  advancedSearch: {
    type: &#x22;boolean&#x22;,
    description: &#x22;Deprecated and inert — nothing in the library or in Mint reads this key. No longer listed in the dialog's catalog: it only shows up there, as an extra flag, when the stored configuration still carries it. Drop it from your configuration.&#x22;,
  },
  allowChatDrawer: {
    type: &#x22;boolean&#x22;,
    description: &#x22;Deprecated and inert — it gated the chat of the removed drawer. No longer listed in the dialog's catalog: it only shows up there, as an extra flag, when the stored configuration still carries it. Drop it from your configuration.&#x22;,
  },
  expandPreview: {
    type: &#x22;boolean&#x22;,
    description: &#x22;Deprecated and inert — nothing in the library or in Mint reads this key. No longer listed in the dialog's catalog: it only shows up there, as an extra flag, when the stored configuration still carries it. Drop it from your configuration.&#x22;,
  },
  allowSearch: {
    type: &#x22;boolean&#x22;,
    description: &#x22;Typed only — the library never reads it. Application-level switch for search, new search, history and collections: `true` shows them, `false` hides them, absent keeps the application's automatic rule.&#x22;,
  },
  allowAgent: {
    type: &#x22;boolean&#x22;,
    description: &#x22;Typed only — the library never reads it. Application-level switch for the agent (chat): `true` shows it, `false` hides it, absent keeps the application's automatic rule (license, agents configuration).&#x22;,
  },
  agentHome: {
    type: &#x22;boolean&#x22;,
    description: &#x22;Typed only — the library never reads it. Application-level switch: when both the search and the agent are shown, `true` makes the root page open the agent instead of the search; absent or `false` keeps the search. Ignored while the agent is not shown.&#x22;,
  },
  allowWorkspaces: {
    type: &#x22;boolean&#x22;,
    description: &#x22;Typed only — the library never reads it. Application-level switch for the workspaces: `true` shows them, `false` hides them, absent keeps the application's automatic rule. It does not replace the license: the application also requires `LicenseCapabilitiesService.agentWorkspaceAvailable()` (`features.isAvailable.agentWorkspace`), so `true` never shows the workspaces on a grid whose license does not grant them.&#x22;,
  },
  allowAgentBuilder: {
    type: &#x22;boolean&#x22;,
    description: &#x22;Read by `LicenseCapabilitiesService.agentBuilderAvailable()`: the Agent Builder is allowed only when the license allows it AND this flag is `true`. Absent or `false` means not allowed.&#x22;,
  },
  &#x22;assistant.usePrefixName&#x22;: { type: &#x22;boolean&#x22;, description: &#x22;Consumed by the assistant feature.&#x22; },
  &#x22;filters.homepage&#x22;: { type: &#x22;boolean&#x22;, description: &#x22;Consumed — see Filters bar's homepage behavior.&#x22; },
  &#x22;userProfile.enabled&#x22;: { type: &#x22;boolean&#x22;, description: &#x22;Consumed — gates the User Profile entry point.&#x22; },
}"
/>

### `general.feedback` — six independent switches [#generalfeedback--six-independent-switches]

<TypeTable
  type="{
  like: { type: &#x22;boolean&#x22;, default: &#x22;true&#x22;, description: &#x22;Absent is treated as enabled — every switch defaults to on.&#x22; },
  dislike: { type: &#x22;boolean&#x22;, default: &#x22;true&#x22; },
  content: { type: &#x22;boolean&#x22;, default: &#x22;true&#x22; },
  ui: { type: &#x22;boolean&#x22;, default: &#x22;true&#x22; },
  lang: { type: &#x22;boolean&#x22;, default: &#x22;true&#x22; },
  other: { type: &#x22;boolean&#x22;, default: &#x22;true&#x22; },
}"
/>

## Pitfalls [#pitfalls]

<Accordions>
  <Accordion title="Toggling a flag in the editor changes nothing in the running app">
    Check it against the tables above first. `allowSearch`, `allowAgent`, `agentHome`, `allowWorkspaces` and `allowAgentBuilder` are
    typed and editable here, but the library never reads them (except `allowAgentBuilder`, read by `LicenseCapabilitiesService`): the application decides what each one gates (an application showing the Workspaces should also require `LicenseCapabilitiesService.agentWorkspaceAvailable()`, the license part: `features.isAvailable.agentWorkspace`), so
    toggling them only has an effect in an application that reads them. `editablepartition`, `advancedSearch` and
    `expandPreview` are deprecated: nothing reads them anywhere, so they are no longer in the editor's catalog and only
    show up there, as extras, when a stored configuration still carries them. This was confirmed by searching the
    library's sources (and Mint's) for a reader of each key, not assumed from the name.
  </Accordion>

  <Accordion title="APP_FEATURES injection token has no effect">
    `APP_FEATURES` is deprecated — it is a separate, older injection token, unrelated to `general.features` and not
    read by this dialog or by `AppStore`. Use `general.features` (edited here, read via `AppStore.general()`)
    instead.
  </Accordion>
</Accordions>

## What's next [#whats-next]

<Cards>
  <Card title="Keyboard shortcuts" href="/atomic-angular/reference/keyboard-shortcuts">
    The service, directive and help dialog behind every registered shortcut.
  </Card>
</Cards>
