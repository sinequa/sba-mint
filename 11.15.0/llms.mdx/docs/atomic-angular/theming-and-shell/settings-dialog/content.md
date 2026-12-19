# Settings dialog (/atomic-angular/theming-and-shell/settings-dialog)



`Settings` is a callable dialog: a navigation on the left, the panel the user picked on the right. It ships with four
panels — account, appearance, alerts and keyboard shortcuts — and accepts extra ones at call time, so a feature that
lives outside `@sinequa/atomic-angular` can put its own configuration screen where users already look for settings.

## Minimal example [#minimal-example]

<CodeSample id="settings-dialog-basic" title="Open the settings on a given panel">
  <Lang value="angular">
    ```ts title="sample.component.ts"
    import { Component, inject, Injector } from "@angular/core";
    import { Settings } from "@sinequa/atomic-angular";

    @Component({
      selector: "sample-component",
      template: `<button type="button" (click)="open()">Appearance</button>`,
    })
    export class SampleComponent {
      private readonly injector = inject(Injector);

      protected open() {
        return Settings.call({ panel: "appearance" }, { injector: this.injector });
      }
    }
    ```
  </Lang>
</CodeSample>

`Settings.call` needs `provideCallable()` in the application providers. `panel` is optional and defaults to
`account`.

## How it works [#how-it-works]

The shell builds one list of entries — the four native panels, then the ones you pass in `panels` — and renders the
current one with `NgComponentOutlet`. Native panels are described exactly like yours, so there is a single path for
listing and rendering.

```mermaid
flowchart TD
    Call["Settings.call({ panel, panels })"] --> Merge["native panels + panels"]
    Merge --> Dup{"id already taken?"}
    Dup -- yes --> Warn["entry ignored, warning logged"]
    Dup -- no --> List["entry added to the navigation"]
    List --> Pick{"panel matches an entry?"}
    Pick -- yes --> Show["that panel is shown"]
    Pick -- no --> Account["the account panel is shown"]
```

Opening the settings while they are already open does not stack a second dialog: the open one switches to the
requested `panel` and takes the new `panels`.

## Recipes [#recipes]

### Add a panel from your application or from another library [#add-a-panel-from-your-application-or-from-another-library]

A panel is a plain standalone component. It can inject `SETTINGS_DIALOG_CONTEXT` to close the settings — the shell
cannot bind outputs on a component it renders dynamically.

<CodeSample id="settings-dialog-extra-panel" title="An extra Integrations panel">
  <Lang value="angular">
    ```ts title="integrations-panel.component.ts"
    import { Component, inject } from "@angular/core";
    import { SETTINGS_DIALOG_CONTEXT } from "@sinequa/atomic-angular";

    @Component({
      selector: "integrations-panel",
      template: `
        <h2>Integrations</h2>
        <button type="button" (click)="close()">Save and close</button>
      `,
    })
    export class IntegrationsPanelComponent {
      private readonly settings = inject(SETTINGS_DIALOG_CONTEXT);

      protected close() {
        this.settings.close();
      }
    }
    ```

    ```ts title="sample.component.ts"
    import { Component, inject, Injector } from "@angular/core";
    import { Settings, type SettingsPanel } from "@sinequa/atomic-angular";
    import { IntegrationsPanelComponent } from "./integrations-panel.component";

    const integrations: SettingsPanel = {
      id: "integrations",
      title: "Integrations",
      component: IntegrationsPanelComponent,
    };

    @Component({
      selector: "sample-component",
      template: `<button type="button" (click)="open()">Integrations</button>`,
    })
    export class SampleComponent {
      private readonly injector = inject(Injector);

      protected open() {
        return Settings.call({ panel: "integrations", panels: [integrations] }, { injector: this.injector });
      }
    }
    ```
  </Lang>
</CodeSample>

When the settings are already open, a second call that carries `panels` replaces the extra entries; a call without
`panels` leaves them as they are. The same goes for `nativePanels`.

### Keep only some native panels, or replace one of them [#keep-only-some-native-panels-or-replace-one-of-them]

`nativePanels` lists the native panels to offer, in that order. The id of a native panel left out is free again, so a
library that brings its own Appearance panel can take the `appearance` id:

```ts title="partial.ts" partial
Settings.call({
  panel: "account",
  nativePanels: ["account"], // no appearance, alerts or keyboard shortcuts
  panels: [{ id: "personalization", title: "Personalisation", component: PersonalizationPanel }, { id: "appearance", title: "Appearance", component: AppearancePanel }]
});
```

An empty list offers them all: the dialog never opens on nothing.

### Add a section to the Appearance panel [#add-a-section-to-the-appearance-panel]

Keep the native Appearance panel — the theme and the language stay — and add a block under them with
`appearanceSections`. It is what to use rather than replacing the whole panel, which would leave two copies of the
theme and language pickers to maintain.

```ts title="partial.ts" partial
Settings.call({
  panel: "appearance",
  appearanceSections: [{ id: "layout", component: LayoutSection }],
});
```

Each section is rendered after a separator. It brings its own markup, touch targets and display condition (a
desktop-only section hides itself under `md`). Like `panels`, a second call on the dialog already open replaces the
sections only when it carries some.

### Translate the title, pass inputs, add an icon [#translate-the-title-pass-inputs-add-an-icon]

`title` is displayed as-is. Set `translate: true` to run it through Transloco instead — the native panels do, with
keys such as `settings.account.nav`. `icon` takes an icon component (galactik's, or your own) rendered before the
title, and `inputs` are set on `component` when it is created.

## Options [#options]

<TypeTable
  type="{
  panel: { type: &#x22;SettingsPanelId&#x22;, default: '&#x22;account&#x22;', description: &#x22;The panel shown first: one of 'account', 'appearance', 'alerts', 'shortcuts', or the id of an entry of panels.&#x22; },
  panels: { type: &#x22;SettingsPanel[]&#x22;, description: &#x22;Panels added after the native ones.&#x22; },
  appearanceSections: { type: &#x22;SettingsAppearanceSection[]&#x22;, description: &#x22;Blocks added under the theme and the language of the native Appearance panel. Without effect when that panel is not offered.&#x22; },
  nativePanels: { type: &#x22;SettingsNativePanelId[]&#x22;, default: &#x22;all four&#x22;, description: &#x22;The native panels to offer, in this order. Ids left out are free for your own panels. An empty list offers them all.&#x22; },
}"
/>

`SettingsPanel`:

<TypeTable
  type="{
  id: { type: &#x22;string&#x22;, description: &#x22;Unique. An id already used, by a native panel or an earlier entry, is ignored with a logged warning.&#x22; },
  title: { type: &#x22;string&#x22;, description: &#x22;The label in the navigation.&#x22; },
  translate: { type: &#x22;boolean&#x22;, default: &#x22;false&#x22;, description: &#x22;Pass title through Transloco.&#x22; },
  icon: { type: &#x22;Type<unknown>&#x22;, description: &#x22;An icon component shown before the title, hidden from assistive technology.&#x22; },
  component: { type: &#x22;Type<unknown>&#x22;, description: &#x22;The panel, rendered in the right-hand area.&#x22; },
  inputs: { type: &#x22;Record<string, unknown>&#x22;, description: &#x22;Inputs set on component.&#x22; },
}"
/>

`SettingsAppearanceSection`:

<TypeTable
  type="{
  id: { type: &#x22;string&#x22;, description: &#x22;Unique within the panel.&#x22; },
  component: { type: &#x22;Type<unknown>&#x22;, description: &#x22;The block, rendered after a separator.&#x22; },
  inputs: { type: &#x22;Record<string, unknown>&#x22;, description: &#x22;Inputs set on component.&#x22; },
}"
/>

`SETTINGS_DIALOG_CONTEXT` provides `{ close(): void }` to any component rendered by the dialog. It is only provided
there: inject it with `{ optional: true }` in a component that can also live elsewhere.

## Pitfalls [#pitfalls]

<Accordions>
  <Accordion title="My panel does not appear and the console says it was ignored">
    Its `id` is already taken — by one of `account`, `appearance`, `alerts`, `shortcuts`, or by an earlier entry of
    `panels`. A native panel cannot be replaced by mistake. Pick another `id`.
  </Accordion>

  <Accordion title="My Appearance section does not show">
    `appearanceSections` only reaches the native Appearance panel. If `nativePanels` leaves `appearance` out, or you
    replaced it with a panel of your own under that id, there is nothing to add the section to.
  </Accordion>

  <Accordion title="The settings open on Account when I asked for my panel">
    `panel` names an id that is not in the list, so the shell falls back to the account panel. Check that the same call
    passes the entry in `panels`: `panel` alone does not register anything.
  </Accordion>

  <Accordion title="My panel cannot close the settings">
    The shell renders it dynamically, so `(closeRequested)`-style outputs are never bound. Inject
    `SETTINGS_DIALOG_CONTEXT` and call `close()`.
  </Accordion>

  <Accordion title="The Keyboard shortcuts entry is missing on a tablet">
    It is left out while the page is driven with a finger and `provideInputModality()` is set — a list of shortcuts means
    nothing without a keyboard. It stays when the settings are opened on that very panel. Your own panels are always
    listed.
  </Accordion>

  <Accordion title="My panel is hard to use on a touch screen">
    The shell only styles its navigation. A panel owns its content: give controls a 44px target with `pointer-coarse:`
    and show nothing that depends on hover alone.
  </Accordion>
</Accordions>

## What's next [#whats-next]

<Cards>
  <Card title="User profile" href="/atomic-angular/reference/user-profile">
    The Account panel: what it shows and how the administrator configures it.
  </Card>

  <Card title="Theme" href="/atomic-angular/theming-and-shell/theme">
    The themes the Appearance panel lets users pick from.
  </Card>

  <Card title="Alerts" href="/atomic-angular/notifications/alerts">
    The list and form hosted by the Alerts panel.
  </Card>
</Cards>
