# Core concepts (/atomic/core)



What the rest of the documentation builds on. Read `The client` and `Query anatomy` and most of the guides stop
needing explanation.

<Cards>
  <Card title="The client" href="/atomic/core/client">
    What a client owns, how to create exactly one, and when the free-function form is the right one instead.
  </Card>

  <Card title="Configuration" href="/atomic/core/configuration">
    Which keys matter, what the server resolves for you, and the three keys that are not what they look like.
  </Card>

  <Card title="Query anatomy" href="/atomic/core/query">
    The object you send on every search — and the property that changes the type of the response.
  </Card>

  <Card title="Result anatomy" href="/atomic/core/result">
    What comes back, and how a failed request differs from an empty result.
  </Card>

  <Card title="Server configuration" href="/atomic/core/server-config">
    The configuration the administrator owns: facets, tabs, sorting, column aliases.
  </Card>

  <Card title="Errors" href="/atomic/core/errors">
    The error hierarchy, what lands in `cause`, and the events that report a failed request.
  </Card>
</Cards>
