# Settings

Settings dialog: the Account panel views and edits the current user's profile (name, mail, job title, …); the Appearance panel changes the theme and the application language; the Alerts panel lists the user's alerts and shows the alert form in the panel itself, without opening a second dialog; the Keyboard shortcuts panel lists the registered shortcuts. Invoked via the `Settings` callable. The whole profile is a single [signal forms](https://angular.dev/guide/forms/signals) field tree inside a real `<form>`.

## Example

<demo-settings></demo-settings>

```ts
import { Settings } from "@sinequa/atomic-angular";

Settings.call({ panel: "account" }, { injector });
```

The dialog wraps the standalone `<user-profile-form>` component, which can also be embedded on its own.

## Extra panels

An application, or a library other than atomic-angular, adds its own entries: a title in the navigation on the left, a component in the area on the right. They come after the native panels. `panel` can name one of them.

<demo-settings-custom-panels></demo-settings-custom-panels>

```ts
import { Settings, SETTINGS_DIALOG_CONTEXT, type SettingsPanel } from "@sinequa/atomic-angular";
import { BellIcon } from "@sinequa/galactik";

const integrations: SettingsPanel = {
  id: "integrations", // unique: an id already taken (a native one included) is ignored, with a logged warning
  title: "Integrations", // plain text; add `translate: true` to pass it through Transloco
  icon: BellIcon, // optional
  component: IntegrationsPanel, // inject(SETTINGS_DIALOG_CONTEXT).close() closes the settings
  inputs: {} // optional, set on the component
};

Settings.call({ panel: "integrations", panels: [integrations] }, { injector });
```

A panel is responsible for its own touch targets (44px minimum with `pointer-coarse:`) and its own translations.

A panel whose text lives in a Transloco scope of its own (a library's translation file) sets `scope` (e.g. `scope: "agt-settings"`): the navigation loads that scope for each language and the title follows a language change. `title` may then be the key inside the scope or a full key, and setting `scope` implies `translate`.

`nativePanels` chooses which native panels are offered, and in which order (default: all four, `"account"`, `"appearance"`, `"alerts"`, `"shortcuts"`). An application that brings its own version of one lists the others and provides its own through `panels`:

```ts
Settings.call({ nativePanels: ["account", "appearance"], panels: [integrations] }, { injector });
```

## Extra section in Appearance

The theme and the language of the Appearance panel are always there. An application adds its own block under them with `appearanceSections`: a component rendered after a separator. Nothing is replaced, so there is no second copy of the theme and language pickers to keep in line.

<demo-settings-appearance-section></demo-settings-appearance-section>

```ts
import { Settings, type SettingsAppearanceSection } from "@sinequa/atomic-angular";

const density: SettingsAppearanceSection = {
  id: "density", // unique in the panel
  component: DensitySection, // its own markup, touch targets and condition of display (hide it under md yourself if it is desktop-only)
  inputs: {} // optional, set on the component
};

Settings.call({ panel: "appearance", appearanceSections: [density] }, { injector });
```

Without effect when `nativePanels` leaves the Appearance panel out. The panel also takes `[sections]` when it is embedded on its own.

## Notes

- On a touch screen the **Keyboard shortcuts** entry is not offered (with `provideInputModality()`: while the page is driven with a finger, and back at the first keyboard use, including a shortcut pressed with Ctrl, Cmd or Option). It stays when the dialog is opened on that very panel (`Settings.call({ panel: "shortcuts" })`).
- Under 768px (a phone) the navigation is a strip of buttons on top of the panel, that scrolls sideways, instead of a column beside it.
- Backed by `PrincipalStore`, `AppStore`, `UserSettingsStore` and `UserProfileService` (all `providedIn: 'root'`).
- Which fields are shown comes from `appStore.general().features.userProfile.data` (falls back to a sensible default set).
- Free-form properties come from `features.userProfile.customData`: an entry is a name (`"nickname"`) or an object giving a default (`{ "team": "Design" }`). A boolean is a switch, saved as soon as it is flipped; an array is shown as tags and edited as JSON, as a whole; an object is shown leaf by leaf, each leaf editable and written at its path — the structure belongs to the administrator's custom JSON. A `/`-separated entry (`agent/favorites`) is a nested property. `features.userProfile.privateCustomData` takes the same entries; its values are only visible to their owner, shown in a "Private" tab, and go through the private endpoints only.
- One property is edited at a time: each row is read-only (through the schema's `readonly()` rule) until it is clicked or reached with the keyboard, which starts the edit in place: `Enter` saves (a `PATCH` for that single property), `Escape` or the cancel button discards the draft, and so does leaving the row. There is no edit or save button on a text row. An array is shown as tags that open its JSON editor when clicked or focused; it is saved with `Ctrl+Enter` (`Cmd+Enter`) and cancelled with `Escape` or its cancel button, as `Enter` adds a line in its text area. Without a keyboard (touch) a save button appears instead, since `Ctrl+Enter` is out of reach.
- Keyboard-friendly: tabbing into a field starts its edit and shows the cancel button, the focus stays on the field after save or cancel (`Enter` on a read-only field edits it again), and the focus returns to the tags of an array.
- Fully described to assistive technology: each row is a `role="group"` named by its `<label>`, the buttons are named after the property they act on, and a polite live region announces edit / save / cancel / delete.
- The demo has an editor for the administrator's `general.features.userProfile` JSON: change it, apply it, and reopen the dialog to see how the Account panel renders each kind of entry. Saves and deletions (nested `customData` paths included) are kept in memory until the reset.
- The demo seeds a sample principal and stubs `api/v2/user-profile/{id}` (+ `usersettings`), so the profile loads and edits / language changes complete locally.
- The Account panel offers **Change password** when the application allows it: `general.features.allowChangePassword`, the `credentials` auth mode and an editable partition. The demo turns all three on (the auth mode only while this page is shown), so the button is there next to the profile; it shows the bare `<change-password-form>` in the panel — no logo, no card. The demo stubs the change endpoint with a refusal, so submitting shows the inline error and nothing else happens.
