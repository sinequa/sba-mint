# Core (/mint/core)



Everything on this page happens **before the application renders anything**. Startup blocks on it:
configuration, sign-in, the application configuration, the user settings. By the time the first
component exists, all of that has already succeeded — or the user is on the error page.

That is worth stating up front because it explains a whole class of symptom. If something is missing at
first paint, it is usually not a rendering problem.

<Callout title="Two things to hold on to">
  **Mint defines no store.** Not one. Every store comes from the library, every one is provided at the
  root, and every write goes through a store method. So the question "is this state local or global" has a
  single answer here: global.

  **The configuration object is live and shared by reference.** It is not injected, and that is
  deliberate — three libraries read it directly rather than through Angular. Configuring the application
  means writing to that object, not providing a service.
</Callout>

<Cards>
  <Card title="Bootstrap" href="/mint/core/bootstrap">
    The startup sequence in order, what blocks the first render, what re-runs it, and the three exits
    on failure.
  </Card>

  <Card title="Configuration and state" href="/mint/core/configuration">
    Two planes that look alike and never talk: the live configuration object, and the signal stores.
    Plus the precedence rules that decide who wins.
  </Card>

  <Card title="Request channels" href="/mint/core/request-channels">
    Two disjoint channels, the interceptor chain, the 401 recovery on each side, and the endpoints
    that are deliberately silent.
  </Card>

  <Card title="Routing" href="/mint/core/routing">
    Why the route table you read is not the route table that runs, hash routing, input binding, and
    the reuse strategy.
  </Card>

  <Card title="Theming" href="/mint/core/theming">
    How Mint supplies a theme to three libraries that do not ship one — and why a single Tailwind pass
    is a constraint rather than a choice.
  </Card>

  <Card title="Errors" href="/mint/core/errors">
    Where an error surfaces, where it is swallowed on purpose, and the four HTTP statuses that are the
    only ones anyone hears about.
  </Card>
</Cards>
