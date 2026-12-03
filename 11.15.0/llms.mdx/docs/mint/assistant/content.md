# Assistant and agent (/mint/assistant)



Mint knows **two generations of conversational search**. The **agent** is the agentic version and is part
of Mint. The **assistant** is the original: it is deprecated and **no longer in Mint's default build**, but it can be put back with one command — see
[Reintegrate the assistant](/mint/integration/reintegrate-assistant).

They share almost nothing in the code — different libraries, different configuration, different theming,
different translations. So this section describes them separately, and the table below is what tells you
which one you are looking at.

<Callout title="Which one to build on">
  New work belongs on the **agent**. The assistant is documented here because deployments that reintegrate
  it still need to understand it, not because it is the target.

  Nothing is shared between them, so nothing carries over: a change to one is not a change to the other.
</Callout>

## Telling them apart [#telling-them-apart]

|                    | Assistant                                                      | Agent                                    |
| ------------------ | -------------------------------------------------------------- | ---------------------------------------- |
| Status             | the original — deprecated, opt-in (`npm run assistant:enable`) | the agentic version, the target, shipped |
| Route              | `/assistant`                                                   | **`/chat`**                              |
| Library            | `@sinequa/assistant`                                           | `@sinequa/agent`                         |
| Configuration      | the `assistants` JSON                                          | the `agents` JSON                        |
| Instance name      | `standalone-assistant`                                         | `chatSearchInstance`                     |
| Theme contract     | `--ast-*` on `:root`                                           | a gated bridge onto galactik tokens      |
| i18n scopes        | `chat*`, `saved-chats`, …                                      | `agt-*`                                  |
| Saved chats        | a column inside the page                                       | the application sidebar                  |
| Opening a document | a modal sheet **over** the page                                | splits the page 60/40, draggable         |

<Callout type="warn" title="The names are crossed, and it trips everyone">
  The **assistant*&#x2A; is the one labelled &#x2A;*"Chats"** in the navigation. The **agent*&#x2A; is the one whose route
  is &#x2A;*`/chat`**.

  So the sidebar entry named "Chats" does *not* lead to `/chat`. Read the table above before mapping
  anything by name.
</Callout>

## What Mint owns [#what-mint-owns]

Very little in both cases, and knowing the boundary saves looking in the wrong repository.

For the **assistant** (once reintegrated), Mint owns one wrapper component — which serves four call sites, only one of which
is the page — plus the theme token bridge and the search context it passes in.

For the **agent**, Mint mounts **one** library component on the page. Everything below it — the composer,
message rendering, tool cards, the state machine, the SignalR transport, saved-chat persistence, the
settings modal — is the library's, and not Mint's to configure.

<Cards>
  <Card title="The assistant page" href="/mint/assistant/assistant-page">
    The wrapper, the search context that flows in from the URL, and the chain that opens a cited
    document.
  </Card>

  <Card title="The agent page" href="/mint/assistant/agent-page">
    The newer generation: its own configuration, its own theme gate, a resizable split, and the
    connection toasts Mint wires by hand.
  </Card>

  <Card title="Attachments and upload" href="/mint/assistant/attachments-and-upload">
    Three things that share a name and nothing else — attaching an indexed document, uploading a file,
    and the Sources facet.
  </Card>
</Cards>
