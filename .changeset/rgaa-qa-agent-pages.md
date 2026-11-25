---
"sinequa-mint": patch
---

Accessibility fixes on the agent pages (RGAA QA feedback):

- The tab title of the Agents page is "Agents" and that of the Agent Builder is "Agent Builder", the names of their sidebar entries; both read "Agent" before (RGAA 8.6).
- The agent page has an `<h1>` naming its sidebar entry, "Agents", on the welcome screen and in a conversation (RGAA 9.1).
- The sidebar logo is named "Logo Sinequa by Argonos", its visible text, when no sidebar logo is configured; the `general.name` fallback applies to a custom logo only (RGAA 1.1).
- User menu: the "Agent Debug" switch is drawn after its label again, as a presentational indicator of the menu item that carries the state.
- `@sinequa/atomic-angular` 2.24.0 and `@sinequa/galactik` 2.16.2. The Agent Builder is still shown only when the "agent_builder" json has a valid `defaultAgent`, now checked in Mint since `AppStore.isAgentBuilderAllowed` was removed from the library.
