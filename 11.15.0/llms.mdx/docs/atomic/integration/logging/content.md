# Logging (/atomic/integration/logging)



Four functions, one level, one switch:

```ts title="configuring it" partial
import { LogLevel, configureLogger, debug, info, warn, error } from "@sinequa/atomic";

configureLogger({ level: LogLevel.DEBUG });

debug("query sent", { name: "<your-query>" });
```

`LogLevel` is `DEBUG` (0), `INFO` (1), `WARN` (2), `ERROR` (3), `NONE` (4) — and the default is `INFO`, so
`debug()` is silent until you ask for it. `setGlobalConfig({ logLevel })` is a shortcut for the same call; a
client created with `createAtomicClient` ignores its own `logLevel` (see the pitfalls below).

## Why the source link is right [#why-the-source-link-is-right]

This is the part worth understanding, because it explains a constraint further down.

The four functions are not wrappers. They are the **bound console methods**, reassigned by `configureLogger`:

```mermaid
flowchart LR
  wrapper["one internal logMessage()<br/><i>a wrapper</i>"] --> blame["DevTools blames<br/>logger.ts, always"]
  bound["console.debug.bind(console, '[DEBUG]')<br/><i>what the library exports</i>"] --> right["DevTools blames<br/>the code that logged"]
```

The browser attributes a console entry to the frame that *called* `console.*`. Routing every level through one
helper made every line of every application link to `logger.ts`, and the real caller was unreachable. Exporting
the bound method makes the caller the invoking frame.

Two consequences follow, and both are observable:

* **The level prefix is a separate argument** — `console.error("[ERROR]", message, data)` rather than a
  concatenated string. It renders the same, but a `%c` or `%s` directive inside your message is no longer
  interpreted, and a call with no `data` no longer logs a trailing `""`.
* **The console method is captured when the binding is built.** Anything replacing `console.*` afterwards is
  bypassed — see the pitfalls, this one bites in tests.

## Turning it down in production [#turning-it-down-in-production]

<CodeSample id="logging-setup" title="Verbose in development, quiet in production">
  <Lang value="js">
    ```ts title="src/logging.ts"
    import { LogLevel, configureLogger } from "@sinequa/atomic";

    const isProduction = process.env.NODE_ENV === "production";

    // Call this before anything else logs — the library logs during sign-in.
    configureLogger({
      level: isProduction ? LogLevel.WARN : LogLevel.DEBUG,
      enableConsoleOutput: true,
    });
    ```
  </Lang>

  <Lang value="angular">
    ```ts title="src/app/logging.ts"
    import { provideEnvironmentInitializer } from "@angular/core";
    import { LogLevel, configureLogger } from "@sinequa/atomic";
    import { environment } from "../environments/environment";

    /**
     * Runs before the application initializers, so the level is in force by the time
     * the sign-in starts logging.
     *
     * Note: `logLevel` on `createAtomicClient(...)` / `client.configure(...)` is not
     * applied (the logger is process-wide). `setGlobalConfig({ logLevel })` is.
     */
    export function provideLogging() {
      return provideEnvironmentInitializer(() => {
        configureLogger({
          level: environment.production ? LogLevel.WARN : LogLevel.DEBUG,
          enableConsoleOutput: true,
        });
      });
    }
    ```
  </Lang>

  <Lang value="react">
    ```ts title="src/logging.ts"
    import { LogLevel, configureLogger } from "@sinequa/atomic";

    /**
     * Imported first in the entry point, before the client module — the library logs
     * during sign-in, and the level has to be in force by then.
     */
    configureLogger({
      level: import.meta.env.PROD ? LogLevel.WARN : LogLevel.DEBUG,
      enableConsoleOutput: true,
    });
    ```
  </Lang>
</CodeSample>

## What the library logs, and where [#what-the-library-logs-and-where]

Worth knowing when a level is too quiet to diagnose something:

| Level   | What                                                                                                                                            |
| ------- | ----------------------------------------------------------------------------------------------------------------------------------------------- |
| `debug` | Best-effort failures it deliberately absorbs — a CSRF probe that failed, a recovery hook that threw, a refused cookie exchange in `bearer` mode |
| `info`  | Decisions with visible consequences — falling back to a credentials form, continuing on the token alone                                         |
| `warn`  | A stored token that could not be parsed, an impersonation refusal                                                                               |
| `error` | A logout the server did not confirm, empty credentials                                                                                          |

The `info` lines are the ones to read first when a sign-in behaves unexpectedly: the fallback to a credentials
form is announced there rather than happening silently.

## Injecting a logger instead [#injecting-a-logger-instead]

`configureLogger` is global. For a per-client logger — two backends, or a test asserting on what was logged —
pass one through the configuration:

```ts title="a logger scoped to one client" partial
const client = createAtomicClient({
  app: "<your-app>",
  auth: {
    logger: {
      debug: (message, data) => sink.push(["debug", message, data]),
      info: (message, data) => sink.push(["info", message, data]),
      warn: (message, data) => sink.push(["warn", message, data]),
      error: (message, data) => sink.push(["error", message, data]),
    },
  },
});
```

That is the `AtomicLogger` interface, and it is what the authentication layer uses. Without one it falls back to
the module-level functions — through getters, so the fallback follows a later `configureLogger` rather than
freezing the level in force when the module was evaluated.

## Pitfalls [#pitfalls]

<Accordions>
  <Accordion title="Setting logLevel on the configuration and expecting quieter logs">
    `logLevel` exists on the configuration type, and where it is honoured depends on how you set it:

    * `setGlobalConfig({ logLevel })` applies it, by calling `configureLogger({ level })` (since 2.4);
    * `createAtomicClient({ logLevel })` and `client.configure({ logLevel })` **do not**: the library logger is
      process-wide, and a second client repointing it would silence the first. Call `configureLogger` yourself, or
      inject `auth.logger` to scope the logging to one client.

    This one costs people time precisely because the key looks like it should work on a client.
  </Accordion>

  <Accordion title="A test spy on console.* that never fires">
    The console method is captured when the binding is built — at module evaluation. A spy installed afterwards is
    bypassed, so `vi.spyOn(console, "debug")` sees nothing.

    Two ways out: install the spy **before** importing the library, or call `configureLogger({})` afterwards to
    rebuild the bindings against it. For a test asserting on log output, injecting an `AtomicLogger` per client is
    cleaner than either.
  </Accordion>

  <Accordion title="Asserting on the exact console arguments">
    The prefix is passed as its own argument, so the call is `console.error("[ERROR]", message, data)`. A test
    expecting `"[ERROR] message"` as a single string fails, even though the console renders it identically.
  </Accordion>

  <Accordion title="A %c or %s directive in the message">
    No longer interpreted: `message` is not the first argument any more, and the console only expands directives in
    the first one. Styled log output has to go through `console.*` directly.
  </Accordion>

  <Accordion title="Destructuring the log functions">
    ```ts title="freezes the level" partial
    const { debug } = await import("@sinequa/atomic");
    ```

    They are reassigned by `configureLogger`, so a destructured reference keeps whichever binding was in force at
    that moment. `import { debug }` follows the reassignment; a destructured copy does not.
  </Accordion>

  <Accordion title="Typing a configuration object">
    `LoggerConfig` is **not exported**, so there is no type to annotate an object you build separately with. Pass
    the literal inline — `configureLogger({ level: LogLevel.WARN })` — or type it yourself. It is listed as a rough
    edge.
  </Accordion>

  <Accordion title="An imported `error` shadowing the module's own">
    `debug`, `info`, `warn` and `error` are exported under exactly those names, from a barrel that re-exports
    everything. In a module with its own `error` variable, the import shadows or conflicts.

    Import them aliased if that happens: `import { error as logError } from "@sinequa/atomic"`.
  </Accordion>
</Accordions>

## What's next [#whats-next]

<Cards>
  <Card title="Testing" href="/atomic/integration/testing">
    Injecting a logger rather than spying on the console.
  </Card>

  <Card title="Notifications" href="/atomic/integration/notifications">
    Messages meant for a user rather than a console.
  </Card>

  <Card title="Configuration" href="/atomic/core/configuration">
    The keys that are read, and the three that are not.
  </Card>
</Cards>
