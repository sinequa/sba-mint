---
"sinequa-mint": minor
---

ES-33873: Mint now starts in either "agent" or "search" mode. With an agent configured in the "agents" custom json and a license that allows it, only the chat and workspaces are available ("/" leads to the chat); otherwise only the search, history and collections are. The `allowSearch`, `allowAgent`, `allowWorkspaces` and `allowAgentBuilder` features of the "general" custom json override the rule (`true` shows, `false` hides).
