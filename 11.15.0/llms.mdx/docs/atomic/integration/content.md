# Integration (/atomic/integration)



Cross-cutting concerns: everything that is not a Sinequa feature but decides how the library behaves inside
your application.

<Cards>
  <Card title="The HTTP layer" href="/atomic/integration/http-layer">
    Calling an endpoint with no typed wrapper, and the per-request options every call accepts.
  </Card>

  <Card title="Multiple backends" href="/atomic/integration/multiple-backends">
    Two servers on one page, and the storage prefix that keeps their sessions apart.
  </Card>

  <Card title="Several apps, one backend" href="/atomic/integration/multiple-apps">
    Two applications on the same server — two configurations, one shared session.
  </Card>

  <Card title="SharePoint Framework" href="/atomic/integration/spfx">
    The `./spfx` entry point, and why a web part must route through the host's client.
  </Card>

  <Card title="Network graph" href="/atomic/integration/network-graph">
    The `./network` entry points: entities and co-occurrences drawn as a graph.
  </Card>

  <Card title="A custom transport" href="/atomic/integration/custom-transport">
    Replacing `fetch` — for retries, tracing, or a host that owns the network.
  </Card>
</Cards>

<Cards>
  <Card title="Localization" href="/atomic/integration/localization">
    Telling the server which language to answer in, and decoding the labels it returns.
  </Card>

  <Card title="Notifications" href="/atomic/integration/notifications">
    The event contract the library uses to surface messages without importing a UI.
  </Card>

  <Card title="Logging" href="/atomic/integration/logging">
    `configureLogger`, and why the console blames your code rather than the library.
  </Card>

  <Card title="Audit" href="/atomic/integration/audit">
    Usage telemetry, what it carries, and what it feeds.
  </Card>
</Cards>

<Cards>
  <Card title="Agent Workspace" href="/atomic/integration/agent-workspace">
    Workspaces of user-uploaded documents, their roles and their locks.
  </Card>

  <Card title="Testing" href="/atomic/integration/testing">
    Injecting `fetch`, storage and logger — no module mocks required.
  </Card>

  <Card title="AI agent skill" href="/atomic/integration/agent-skill">
    Installing the skill that teaches a coding agent to use the library.
  </Card>
</Cards>
