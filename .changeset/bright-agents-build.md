---
"sinequa-mint": minor
---

Add the Agent Builder: when the license makes the Agent store available (`features.isAvailable.agentStore` in `GET /api/v2/version`), an "Agent Builder" entry appears in the sidebar (shortcut `Alt+B`) and in the site map, and opens the list, chat and edit views of `@sinequa/agent-builder` at `/agents`. Without the capability, or when the request fails, nothing related to the Agent Builder is shown. The Agent Builder reads the `agent_builder` customization JSON of the application.
