import{r as e}from"./rolldown-runtime-XKyaHtl9.js";import{t}from"./jsx-runtime-LKYXHABd.js";var n=e(t()),r={title:`Logging`,description:`Setting the log level, and the reason DevTools links every entry to your code instead of to the library.`,icon:`ScrollText`},i=`

Four functions, one level, one switch:

\`\`\`ts title="configuring it" partial
import { LogLevel, configureLogger, debug, info, warn, error } from "@sinequa/atomic";

configureLogger({ level: LogLevel.DEBUG });

debug("query sent", { name: "<your-query>" });
\`\`\`

\`LogLevel\` is \`DEBUG\` (0), \`INFO\` (1), \`WARN\` (2), \`ERROR\` (3), \`NONE\` (4) — and the default is \`INFO\`, so
\`debug()\` is silent until you ask for it. \`setGlobalConfig({ logLevel })\` is a shortcut for the same call; a
client created with \`createAtomicClient\` ignores its own \`logLevel\` (see the pitfalls below).

## Why the source link is right [#why-the-source-link-is-right]

This is the part worth understanding, because it explains a constraint further down.

The four functions are not wrappers. They are the **bound console methods**, reassigned by \`configureLogger\`:

<Mermaid
  svg="<svg xmlns=&#x22;http://www.w3.org/2000/svg&#x22; viewBox=&#x22;0 0 401.322 134.70000000000002&#x22; width=&#x22;401.322&#x22; height=&#x22;134.70000000000002&#x22; style=&#x22;--bg:var(--color-fd-card);--fg:var(--color-fd-foreground);--line:var(--color-fd-muted-foreground);--accent:var(--color-fd-primary);--muted:var(--color-fd-muted-foreground);--surface:var(--color-fd-secondary);--border:color-mix(in oklab, var(--color-fd-muted-foreground) 70%, var(--color-fd-border))&#x22;>
<style>
  
  text { font-family: inherit; }
  svg {
    /* Derived from --bg and --fg (overridable via --line, --accent, etc.) */
    --_text:          var(--fg);
    --_text-sec:      var(--muted, color-mix(in srgb, var(--fg) 60%, var(--bg)));
    --_text-muted:    var(--muted, color-mix(in srgb, var(--fg) 40%, var(--bg)));
    --_text-faint:    color-mix(in srgb, var(--fg) 25%, var(--bg));
    --_line:          var(--line, color-mix(in srgb, var(--fg) 50%, var(--bg)));
    --_arrow:         var(--accent, color-mix(in srgb, var(--fg) 85%, var(--bg)));
    --_node-fill:     var(--surface, color-mix(in srgb, var(--fg) 3%, var(--bg)));
    --_node-stroke:   var(--border, color-mix(in srgb, var(--fg) 20%, var(--bg)));
    --_group-fill:    var(--bg);
    --_group-hdr:     color-mix(in srgb, var(--fg) 5%, var(--bg));
    --_inner-stroke:  color-mix(in srgb, var(--fg) 12%, var(--bg));
    --_key-badge:     color-mix(in srgb, var(--fg) 10%, var(--bg));
  }
</style>
<defs>
  <marker id=&#x22;arrowhead&#x22; markerWidth=&#x22;8&#x22; markerHeight=&#x22;5&#x22; refX=&#x22;7&#x22; refY=&#x22;2.5&#x22; orient=&#x22;auto&#x22;>
    <polygon points=&#x22;0 0, 8 2.5, 0 5&#x22; fill=&#x22;var(--_arrow)&#x22; stroke=&#x22;var(--_arrow)&#x22; stroke-width=&#x22;0.75&#x22; stroke-linejoin=&#x22;round&#x22; />
  </marker>
  <marker id=&#x22;arrowhead-start&#x22; markerWidth=&#x22;8&#x22; markerHeight=&#x22;5&#x22; refX=&#x22;1&#x22; refY=&#x22;2.5&#x22; orient=&#x22;auto-start-reverse&#x22;>
    <polygon points=&#x22;8 0, 0 2.5, 8 5&#x22; fill=&#x22;var(--_arrow)&#x22; stroke=&#x22;var(--_arrow)&#x22; stroke-width=&#x22;0.75&#x22; stroke-linejoin=&#x22;round&#x22; />
  </marker>
</defs>
<polyline class=&#x22;edge&#x22; data-from=&#x22;wrapper&#x22; data-to=&#x22;blame&#x22; data-style=&#x22;solid&#x22; data-arrow-start=&#x22;false&#x22; data-arrow-end=&#x22;true&#x22; points=&#x22;201.855,34.900000000000006 249.855,34.900000000000006&#x22; fill=&#x22;none&#x22; stroke=&#x22;var(--_line)&#x22; stroke-width=&#x22;1&#x22; marker-end=&#x22;url(#arrowhead)&#x22; />
<g class=&#x22;node&#x22; data-id=&#x22;wrapper&#x22; data-label=&#x22;one internal logMessage()
&lt;i&gt;a wrapper&lt;/i&gt;&#x22; data-shape=&#x22;rectangle&#x22;>
  <rect x=&#x22;8&#x22; y=&#x22;8&#x22; width=&#x22;193.855&#x22; height=&#x22;53.800000000000004&#x22; rx=&#x22;0&#x22; ry=&#x22;0&#x22; fill=&#x22;var(--_node-fill)&#x22; stroke=&#x22;var(--_node-stroke)&#x22; stroke-width=&#x22;0.75&#x22; />
  <text x=&#x22;104.9275&#x22; y=&#x22;34.900000000000006&#x22; text-anchor=&#x22;middle&#x22; font-size=&#x22;13&#x22; font-weight=&#x22;500&#x22; fill=&#x22;var(--_text)&#x22;><tspan x=&#x22;104.9275&#x22; dy=&#x22;-3.9000000000000012&#x22;>one internal logMessage()</tspan><tspan x=&#x22;104.9275&#x22; dy=&#x22;16.900000000000002&#x22;><tspan font-style=&#x22;italic&#x22;>a wrapper</tspan></tspan></text>
</g>
<g class=&#x22;node&#x22; data-id=&#x22;blame&#x22; data-label=&#x22;DevTools blames
logger.ts, always&#x22; data-shape=&#x22;rectangle&#x22;>
  <rect x=&#x22;249.855&#x22; y=&#x22;8&#x22; width=&#x22;143.467&#x22; height=&#x22;53.800000000000004&#x22; rx=&#x22;0&#x22; ry=&#x22;0&#x22; fill=&#x22;var(--_node-fill)&#x22; stroke=&#x22;var(--_node-stroke)&#x22; stroke-width=&#x22;0.75&#x22; />
  <text x=&#x22;321.5885&#x22; y=&#x22;34.900000000000006&#x22; text-anchor=&#x22;middle&#x22; font-size=&#x22;13&#x22; font-weight=&#x22;500&#x22; fill=&#x22;var(--_text)&#x22;><tspan x=&#x22;321.5885&#x22; dy=&#x22;-3.9000000000000012&#x22;>DevTools blames</tspan><tspan x=&#x22;321.5885&#x22; dy=&#x22;16.900000000000002&#x22;>logger.ts, always</tspan></text>
</g>
<g class=&#x22;node&#x22; data-id=&#x22;bound&#x22; data-label=&#x22;&quot;console.debug.bind(console, '[DEBUG&#x22; data-shape=&#x22;rectangle&#x22;>
  <rect x=&#x22;8&#x22; y=&#x22;89.80000000000001&#x22; width=&#x22;268.6959999999999&#x22; height=&#x22;36.900000000000006&#x22; rx=&#x22;0&#x22; ry=&#x22;0&#x22; fill=&#x22;var(--_node-fill)&#x22; stroke=&#x22;var(--_node-stroke)&#x22; stroke-width=&#x22;0.75&#x22; />
  <text x=&#x22;142.34799999999996&#x22; y=&#x22;108.25000000000001&#x22; text-anchor=&#x22;middle&#x22; font-size=&#x22;13&#x22; font-weight=&#x22;500&#x22; fill=&#x22;var(--_text)&#x22; dy=&#x22;4.55&#x22;>&quot;console.debug.bind(console, &#39;[DEBUG</text>
</g>
</svg>"
  chart="flowchart LR
  wrapper[&#x22;one internal logMessage()<br/><i>a wrapper</i>&#x22;] --> blame[&#x22;DevTools blames<br/>logger.ts, always&#x22;]
  bound[&#x22;console.debug.bind(console, '[DEBUG]')<br/><i>what the library exports</i>&#x22;] --> right[&#x22;DevTools blames<br/>the code that logged&#x22;]"
/>

The browser attributes a console entry to the frame that *called* \`console.*\`. Routing every level through one
helper made every line of every application link to \`logger.ts\`, and the real caller was unreachable. Exporting
the bound method makes the caller the invoking frame.

Two consequences follow, and both are observable:

* **The level prefix is a separate argument** — \`console.error("[ERROR]", message, data)\` rather than a
  concatenated string. It renders the same, but a \`%c\` or \`%s\` directive inside your message is no longer
  interpreted, and a call with no \`data\` no longer logs a trailing \`""\`.
* **The console method is captured when the binding is built.** Anything replacing \`console.*\` afterwards is
  bypassed — see the pitfalls, this one bites in tests.

## Turning it down in production [#turning-it-down-in-production]

<CodeSample id="logging-setup" title="Verbose in development, quiet in production">
  <Lang value="js">
    \`\`\`ts title="src/logging.ts"
    import { LogLevel, configureLogger } from "@sinequa/atomic";

    const isProduction = process.env.NODE_ENV === "production";

    // Call this before anything else logs — the library logs during sign-in.
    configureLogger({
      level: isProduction ? LogLevel.WARN : LogLevel.DEBUG,
      enableConsoleOutput: true,
    });
    \`\`\`
  </Lang>

  <Lang value="angular">
    \`\`\`ts title="src/app/logging.ts"
    import { provideEnvironmentInitializer } from "@angular/core";
    import { LogLevel, configureLogger } from "@sinequa/atomic";
    import { environment } from "../environments/environment";

    /**
     * Runs before the application initializers, so the level is in force by the time
     * the sign-in starts logging.
     *
     * Note: \`logLevel\` on \`createAtomicClient(...)\` / \`client.configure(...)\` is not
     * applied (the logger is process-wide). \`setGlobalConfig({ logLevel })\` is.
     */
    export function provideLogging() {
      return provideEnvironmentInitializer(() => {
        configureLogger({
          level: environment.production ? LogLevel.WARN : LogLevel.DEBUG,
          enableConsoleOutput: true,
        });
      });
    }
    \`\`\`
  </Lang>

  <Lang value="react">
    \`\`\`ts title="src/logging.ts"
    import { LogLevel, configureLogger } from "@sinequa/atomic";

    /**
     * Imported first in the entry point, before the client module — the library logs
     * during sign-in, and the level has to be in force by then.
     */
    configureLogger({
      level: import.meta.env.PROD ? LogLevel.WARN : LogLevel.DEBUG,
      enableConsoleOutput: true,
    });
    \`\`\`
  </Lang>
</CodeSample>

## What the library logs, and where [#what-the-library-logs-and-where]

Worth knowing when a level is too quiet to diagnose something:

| Level   | What                                                                                                                                            |
| ------- | ----------------------------------------------------------------------------------------------------------------------------------------------- |
| \`debug\` | Best-effort failures it deliberately absorbs — a CSRF probe that failed, a recovery hook that threw, a refused cookie exchange in \`bearer\` mode |
| \`info\`  | Decisions with visible consequences — falling back to a credentials form, continuing on the token alone                                         |
| \`warn\`  | A stored token that could not be parsed, an impersonation refusal                                                                               |
| \`error\` | A logout the server did not confirm, empty credentials                                                                                          |

The \`info\` lines are the ones to read first when a sign-in behaves unexpectedly: the fallback to a credentials
form is announced there rather than happening silently.

## Injecting a logger instead [#injecting-a-logger-instead]

\`configureLogger\` is global. For a per-client logger — two backends, or a test asserting on what was logged —
pass one through the configuration:

\`\`\`ts title="a logger scoped to one client" partial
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
\`\`\`

That is the \`AtomicLogger\` interface, and it is what the authentication layer uses. Without one it falls back to
the module-level functions — through getters, so the fallback follows a later \`configureLogger\` rather than
freezing the level in force when the module was evaluated.

## Pitfalls [#pitfalls]

<Accordions>
  <Accordion title="Setting logLevel on the configuration and expecting quieter logs">
    \`logLevel\` exists on the configuration type, and where it is honoured depends on how you set it:

    * \`setGlobalConfig({ logLevel })\` applies it, by calling \`configureLogger({ level })\` (since 2.4);
    * \`createAtomicClient({ logLevel })\` and \`client.configure({ logLevel })\` **do not**: the library logger is
      process-wide, and a second client repointing it would silence the first. Call \`configureLogger\` yourself, or
      inject \`auth.logger\` to scope the logging to one client.

    This one costs people time precisely because the key looks like it should work on a client.
  </Accordion>

  <Accordion title="A test spy on console.* that never fires">
    The console method is captured when the binding is built — at module evaluation. A spy installed afterwards is
    bypassed, so \`vi.spyOn(console, "debug")\` sees nothing.

    Two ways out: install the spy **before** importing the library, or call \`configureLogger({})\` afterwards to
    rebuild the bindings against it. For a test asserting on log output, injecting an \`AtomicLogger\` per client is
    cleaner than either.
  </Accordion>

  <Accordion title="Asserting on the exact console arguments">
    The prefix is passed as its own argument, so the call is \`console.error("[ERROR]", message, data)\`. A test
    expecting \`"[ERROR] message"\` as a single string fails, even though the console renders it identically.
  </Accordion>

  <Accordion title="A %c or %s directive in the message">
    No longer interpreted: \`message\` is not the first argument any more, and the console only expands directives in
    the first one. Styled log output has to go through \`console.*\` directly.
  </Accordion>

  <Accordion title="Destructuring the log functions">
    \`\`\`ts title="freezes the level" partial
    const { debug } = await import("@sinequa/atomic");
    \`\`\`

    They are reassigned by \`configureLogger\`, so a destructured reference keeps whichever binding was in force at
    that moment. \`import { debug }\` follows the reassignment; a destructured copy does not.
  </Accordion>

  <Accordion title="Typing a configuration object">
    \`LoggerConfig\` is **not exported**, so there is no type to annotate an object you build separately with. Pass
    the literal inline — \`configureLogger({ level: LogLevel.WARN })\` — or type it yourself. It is listed as a rough
    edge.
  </Accordion>

  <Accordion title="An imported \`error\` shadowing the module's own">
    \`debug\`, \`info\`, \`warn\` and \`error\` are exported under exactly those names, from a barrel that re-exports
    everything. In a module with its own \`error\` variable, the import shadows or conflicts.

    Import them aliased if that happens: \`import { error as logError } from "@sinequa/atomic"\`.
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
`,a={contents:[{heading:void 0,content:`Four functions, one level, one switch:`},{heading:void 0,content:"`LogLevel` is `DEBUG` (0), `INFO` (1), `WARN` (2), `ERROR` (3), `NONE` (4) — and the default is `INFO`, so\n`debug()` is silent until you ask for it. `setGlobalConfig({ logLevel })` is a shortcut for the same call; a\nclient created with `createAtomicClient` ignores its own `logLevel` (see the pitfalls below)."},{heading:`why-the-source-link-is-right`,content:`This is the part worth understanding, because it explains a constraint further down.`},{heading:`why-the-source-link-is-right`,content:"The four functions are not wrappers. They are the **bound console methods**, reassigned by `configureLogger`:"},{heading:`why-the-source-link-is-right`,content:"The browser attributes a console entry to the frame that *called* `console.*`. Routing every level through one\nhelper made every line of every application link to `logger.ts`, and the real caller was unreachable. Exporting\nthe bound method makes the caller the invoking frame."},{heading:`why-the-source-link-is-right`,content:`Two consequences follow, and both are observable:`},{heading:`why-the-source-link-is-right`,content:'**The level prefix is a separate argument** — `console.error("[ERROR]", message, data)` rather than a\nconcatenated string. It renders the same, but a `%c` or `%s` directive inside your message is no longer\ninterpreted, and a call with no `data` no longer logs a trailing `""`.'},{heading:`why-the-source-link-is-right`,content:"**The console method is captured when the binding is built.** Anything replacing `console.*` afterwards is\nbypassed — see the pitfalls, this one bites in tests."},{heading:`what-the-library-logs-and-where`,content:`Worth knowing when a level is too quiet to diagnose something:`},{heading:`what-the-library-logs-and-where`,content:`Level`},{heading:`what-the-library-logs-and-where`,content:`What`},{heading:`what-the-library-logs-and-where`,content:"`debug`"},{heading:`what-the-library-logs-and-where`,content:"Best-effort failures it deliberately absorbs — a CSRF probe that failed, a recovery hook that threw, a refused cookie exchange in `bearer` mode"},{heading:`what-the-library-logs-and-where`,content:"`info`"},{heading:`what-the-library-logs-and-where`,content:`Decisions with visible consequences — falling back to a credentials form, continuing on the token alone`},{heading:`what-the-library-logs-and-where`,content:"`warn`"},{heading:`what-the-library-logs-and-where`,content:`A stored token that could not be parsed, an impersonation refusal`},{heading:`what-the-library-logs-and-where`,content:"`error`"},{heading:`what-the-library-logs-and-where`,content:`A logout the server did not confirm, empty credentials`},{heading:`what-the-library-logs-and-where`,content:"The `info` lines are the ones to read first when a sign-in behaves unexpectedly: the fallback to a credentials\nform is announced there rather than happening silently."},{heading:`injecting-a-logger-instead`,content:"`configureLogger` is global. For a per-client logger — two backends, or a test asserting on what was logged —\npass one through the configuration:"},{heading:`injecting-a-logger-instead`,content:"That is the `AtomicLogger` interface, and it is what the authentication layer uses. Without one it falls back to\nthe module-level functions — through getters, so the fallback follows a later `configureLogger` rather than\nfreezing the level in force when the module was evaluated."},{heading:`pitfalls`,content:"`logLevel` exists on the configuration type, and where it is honoured depends on how you set it:"},{heading:`pitfalls`,content:"`setGlobalConfig({ logLevel })` applies it, by calling `configureLogger({ level })` (since 2.4);"},{heading:`pitfalls`,content:"`createAtomicClient({ logLevel })` and `client.configure({ logLevel })` **do not**: the library logger is\nprocess-wide, and a second client repointing it would silence the first. Call `configureLogger` yourself, or\ninject `auth.logger` to scope the logging to one client."},{heading:`pitfalls`,content:`This one costs people time precisely because the key looks like it should work on a client.`},{heading:`pitfalls`,content:'The console method is captured when the binding is built — at module evaluation. A spy installed afterwards is\nbypassed, so `vi.spyOn(console, "debug")` sees nothing.'},{heading:`pitfalls`,content:"Two ways out: install the spy **before** importing the library, or call `configureLogger({})` afterwards to\nrebuild the bindings against it. For a test asserting on log output, injecting an `AtomicLogger` per client is\ncleaner than either."},{heading:`pitfalls`,content:'The prefix is passed as its own argument, so the call is `console.error("[ERROR]", message, data)`. A test\nexpecting `"[ERROR] message"` as a single string fails, even though the console renders it identically.'},{heading:`pitfalls`,content:"No longer interpreted: `message` is not the first argument any more, and the console only expands directives in\nthe first one. Styled log output has to go through `console.*` directly."},{heading:`pitfalls`,content:"They are reassigned by `configureLogger`, so a destructured reference keeps whichever binding was in force at\nthat moment. `import { debug }` follows the reassignment; a destructured copy does not."},{heading:`pitfalls`,content:"`LoggerConfig` is **not exported**, so there is no type to annotate an object you build separately with. Pass\nthe literal inline — `configureLogger({ level: LogLevel.WARN })` — or type it yourself. It is listed as a rough\nedge."},{heading:`pitfalls`,content:"`debug`, `info`, `warn` and `error` are exported under exactly those names, from a barrel that re-exports\neverything. In a module with its own `error` variable, the import shadows or conflicts."},{heading:`pitfalls`,content:'Import them aliased if that happens: `import { error as logError } from "@sinequa/atomic"`.'},{heading:`whats-next`,content:`Injecting a logger rather than spying on the console.`},{heading:`whats-next`,content:`Messages meant for a user rather than a console.`},{heading:`whats-next`,content:`The keys that are read, and the three that are not.`}],headings:[{id:`why-the-source-link-is-right`,content:`Why the source link is right`},{id:`turning-it-down-in-production`,content:`Turning it down in production`},{id:`what-the-library-logs-and-where`,content:`What the library logs, and where`},{id:`injecting-a-logger-instead`,content:`Injecting a logger instead`},{id:`pitfalls`,content:`Pitfalls`},{id:`whats-next`,content:`What's next`}]},o=[{depth:2,url:`#why-the-source-link-is-right`,title:(0,n.jsx)(n.Fragment,{children:`Why the source link is right`})},{depth:2,url:`#turning-it-down-in-production`,title:(0,n.jsx)(n.Fragment,{children:`Turning it down in production`})},{depth:2,url:`#what-the-library-logs-and-where`,title:(0,n.jsx)(n.Fragment,{children:`What the library logs, and where`})},{depth:2,url:`#injecting-a-logger-instead`,title:(0,n.jsx)(n.Fragment,{children:`Injecting a logger instead`})},{depth:2,url:`#pitfalls`,title:(0,n.jsx)(n.Fragment,{children:`Pitfalls`})},{depth:2,url:`#whats-next`,title:(0,n.jsx)(n.Fragment,{children:`What's next`})}];function s(e){let t={code:`code`,em:`em`,h2:`h2`,li:`li`,p:`p`,pre:`pre`,span:`span`,strong:`strong`,table:`table`,tbody:`tbody`,td:`td`,th:`th`,thead:`thead`,tr:`tr`,ul:`ul`,...e.components},{Accordion:r,Accordions:i,Card:a,Cards:o,CodeSample:s,Lang:c,Mermaid:u}=t;return r||l(`Accordion`,!0),i||l(`Accordions`,!0),a||l(`Card`,!0),o||l(`Cards`,!0),s||l(`CodeSample`,!0),c||l(`Lang`,!0),u||l(`Mermaid`,!0),(0,n.jsxs)(n.Fragment,{children:[(0,n.jsx)(t.p,{children:`Four functions, one level, one switch:`}),`
`,(0,n.jsx)(n.Fragment,{children:(0,n.jsx)(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-light":`#24292e`,"--shiki-dark":`#e1e4e8`,"--shiki-light-bg":`#fff`,"--shiki-dark-bg":`#24292e`},tabIndex:`0`,title:`configuring it`,icon:`<svg viewBox="0 0 24 24"><path d="M1.125 0C.502 0 0 .502 0 1.125v21.75C0 23.498.502 24 1.125 24h21.75c.623 0 1.125-.502 1.125-1.125V1.125C24 .502 23.498 0 22.875 0zm17.363 9.75c.612 0 1.154.037 1.627.111a6.38 6.38 0 0 1 1.306.34v2.458a3.95 3.95 0 0 0-.643-.361 5.093 5.093 0 0 0-.717-.26 5.453 5.453 0 0 0-1.426-.2c-.3 0-.573.028-.819.086a2.1 2.1 0 0 0-.623.242c-.17.104-.3.229-.393.374a.888.888 0 0 0-.14.49c0 .196.053.373.156.529.104.156.252.304.443.444s.423.276.696.41c.273.135.582.274.926.416.47.197.892.407 1.266.628.374.222.695.473.963.753.268.279.472.598.614.957.142.359.214.776.214 1.253 0 .657-.125 1.21-.373 1.656a3.033 3.033 0 0 1-1.012 1.085 4.38 4.38 0 0 1-1.487.596c-.566.12-1.163.18-1.79.18a9.916 9.916 0 0 1-1.84-.164 5.544 5.544 0 0 1-1.512-.493v-2.63a5.033 5.033 0 0 0 3.237 1.2c.333 0 .624-.03.872-.09.249-.06.456-.144.623-.25.166-.108.29-.234.373-.38a1.023 1.023 0 0 0-.074-1.089 2.12 2.12 0 0 0-.537-.5 5.597 5.597 0 0 0-.807-.444 27.72 27.72 0 0 0-1.007-.436c-.918-.383-1.602-.852-2.053-1.405-.45-.553-.676-1.222-.676-2.005 0-.614.123-1.141.369-1.582.246-.441.58-.804 1.004-1.089a4.494 4.494 0 0 1 1.47-.629 7.536 7.536 0 0 1 1.77-.201zm-15.113.188h9.563v2.166H9.506v9.646H6.789v-9.646H3.375z" fill="currentColor" /></svg>`,children:(0,n.jsxs)(t.code,{children:[(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`import`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` { LogLevel, configureLogger, debug, info, warn, error } `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`from`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:` "@sinequa/atomic"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`;`})]}),`
`,(0,n.jsx)(t.span,{className:`line`}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:`configureLogger`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`({ level: LogLevel.`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#005CC5`,"--shiki-dark":`#79B8FF`},children:`DEBUG`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` });`})]}),`
`,(0,n.jsx)(t.span,{className:`line`}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:`debug`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`(`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`"query sent"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`, { name: `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`"<your-query>"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` });`})]})]})})}),`
`,(0,n.jsxs)(t.p,{children:[(0,n.jsx)(t.code,{children:`LogLevel`}),` is `,(0,n.jsx)(t.code,{children:`DEBUG`}),` (0), `,(0,n.jsx)(t.code,{children:`INFO`}),` (1), `,(0,n.jsx)(t.code,{children:`WARN`}),` (2), `,(0,n.jsx)(t.code,{children:`ERROR`}),` (3), `,(0,n.jsx)(t.code,{children:`NONE`}),` (4) — and the default is `,(0,n.jsx)(t.code,{children:`INFO`}),`, so
`,(0,n.jsx)(t.code,{children:`debug()`}),` is silent until you ask for it. `,(0,n.jsx)(t.code,{children:`setGlobalConfig({ logLevel })`}),` is a shortcut for the same call; a
client created with `,(0,n.jsx)(t.code,{children:`createAtomicClient`}),` ignores its own `,(0,n.jsx)(t.code,{children:`logLevel`}),` (see the pitfalls below).`]}),`
`,(0,n.jsx)(t.h2,{id:`why-the-source-link-is-right`,children:`Why the source link is right`}),`
`,(0,n.jsx)(t.p,{children:`This is the part worth understanding, because it explains a constraint further down.`}),`
`,(0,n.jsxs)(t.p,{children:[`The four functions are not wrappers. They are the `,(0,n.jsx)(t.strong,{children:`bound console methods`}),`, reassigned by `,(0,n.jsx)(t.code,{children:`configureLogger`}),`:`]}),`
`,(0,n.jsx)(u,{svg:`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 401.322 134.70000000000002" width="401.322" height="134.70000000000002" style="--bg:var(--color-fd-card);--fg:var(--color-fd-foreground);--line:var(--color-fd-muted-foreground);--accent:var(--color-fd-primary);--muted:var(--color-fd-muted-foreground);--surface:var(--color-fd-secondary);--border:color-mix(in oklab, var(--color-fd-muted-foreground) 70%, var(--color-fd-border))">
<style>
  
  text { font-family: inherit; }
  svg {
    /* Derived from --bg and --fg (overridable via --line, --accent, etc.) */
    --_text:          var(--fg);
    --_text-sec:      var(--muted, color-mix(in srgb, var(--fg) 60%, var(--bg)));
    --_text-muted:    var(--muted, color-mix(in srgb, var(--fg) 40%, var(--bg)));
    --_text-faint:    color-mix(in srgb, var(--fg) 25%, var(--bg));
    --_line:          var(--line, color-mix(in srgb, var(--fg) 50%, var(--bg)));
    --_arrow:         var(--accent, color-mix(in srgb, var(--fg) 85%, var(--bg)));
    --_node-fill:     var(--surface, color-mix(in srgb, var(--fg) 3%, var(--bg)));
    --_node-stroke:   var(--border, color-mix(in srgb, var(--fg) 20%, var(--bg)));
    --_group-fill:    var(--bg);
    --_group-hdr:     color-mix(in srgb, var(--fg) 5%, var(--bg));
    --_inner-stroke:  color-mix(in srgb, var(--fg) 12%, var(--bg));
    --_key-badge:     color-mix(in srgb, var(--fg) 10%, var(--bg));
  }
</style>
<defs>
  <marker id="arrowhead" markerWidth="8" markerHeight="5" refX="7" refY="2.5" orient="auto">
    <polygon points="0 0, 8 2.5, 0 5" fill="var(--_arrow)" stroke="var(--_arrow)" stroke-width="0.75" stroke-linejoin="round" />
  </marker>
  <marker id="arrowhead-start" markerWidth="8" markerHeight="5" refX="1" refY="2.5" orient="auto-start-reverse">
    <polygon points="8 0, 0 2.5, 8 5" fill="var(--_arrow)" stroke="var(--_arrow)" stroke-width="0.75" stroke-linejoin="round" />
  </marker>
</defs>
<polyline class="edge" data-from="wrapper" data-to="blame" data-style="solid" data-arrow-start="false" data-arrow-end="true" points="201.855,34.900000000000006 249.855,34.900000000000006" fill="none" stroke="var(--_line)" stroke-width="1" marker-end="url(#arrowhead)" />
<g class="node" data-id="wrapper" data-label="one internal logMessage()
&lt;i&gt;a wrapper&lt;/i&gt;" data-shape="rectangle">
  <rect x="8" y="8" width="193.855" height="53.800000000000004" rx="0" ry="0" fill="var(--_node-fill)" stroke="var(--_node-stroke)" stroke-width="0.75" />
  <text x="104.9275" y="34.900000000000006" text-anchor="middle" font-size="13" font-weight="500" fill="var(--_text)"><tspan x="104.9275" dy="-3.9000000000000012">one internal logMessage()</tspan><tspan x="104.9275" dy="16.900000000000002"><tspan font-style="italic">a wrapper</tspan></tspan></text>
</g>
<g class="node" data-id="blame" data-label="DevTools blames
logger.ts, always" data-shape="rectangle">
  <rect x="249.855" y="8" width="143.467" height="53.800000000000004" rx="0" ry="0" fill="var(--_node-fill)" stroke="var(--_node-stroke)" stroke-width="0.75" />
  <text x="321.5885" y="34.900000000000006" text-anchor="middle" font-size="13" font-weight="500" fill="var(--_text)"><tspan x="321.5885" dy="-3.9000000000000012">DevTools blames</tspan><tspan x="321.5885" dy="16.900000000000002">logger.ts, always</tspan></text>
</g>
<g class="node" data-id="bound" data-label="&quot;console.debug.bind(console, '[DEBUG" data-shape="rectangle">
  <rect x="8" y="89.80000000000001" width="268.6959999999999" height="36.900000000000006" rx="0" ry="0" fill="var(--_node-fill)" stroke="var(--_node-stroke)" stroke-width="0.75" />
  <text x="142.34799999999996" y="108.25000000000001" text-anchor="middle" font-size="13" font-weight="500" fill="var(--_text)" dy="4.55">&quot;console.debug.bind(console, &#39;[DEBUG</text>
</g>
</svg>`,chart:`flowchart LR
  wrapper["one internal logMessage()<br/><i>a wrapper</i>"] --> blame["DevTools blames<br/>logger.ts, always"]
  bound["console.debug.bind(console, '[DEBUG]')<br/><i>what the library exports</i>"] --> right["DevTools blames<br/>the code that logged"]`}),`
`,(0,n.jsxs)(t.p,{children:[`The browser attributes a console entry to the frame that `,(0,n.jsx)(t.em,{children:`called`}),` `,(0,n.jsx)(t.code,{children:`console.*`}),`. Routing every level through one
helper made every line of every application link to `,(0,n.jsx)(t.code,{children:`logger.ts`}),`, and the real caller was unreachable. Exporting
the bound method makes the caller the invoking frame.`]}),`
`,(0,n.jsx)(t.p,{children:`Two consequences follow, and both are observable:`}),`
`,(0,n.jsxs)(t.ul,{children:[`
`,(0,n.jsxs)(t.li,{children:[(0,n.jsx)(t.strong,{children:`The level prefix is a separate argument`}),` — `,(0,n.jsx)(t.code,{children:`console.error("[ERROR]", message, data)`}),` rather than a
concatenated string. It renders the same, but a `,(0,n.jsx)(t.code,{children:`%c`}),` or `,(0,n.jsx)(t.code,{children:`%s`}),` directive inside your message is no longer
interpreted, and a call with no `,(0,n.jsx)(t.code,{children:`data`}),` no longer logs a trailing `,(0,n.jsx)(t.code,{children:`""`}),`.`]}),`
`,(0,n.jsxs)(t.li,{children:[(0,n.jsx)(t.strong,{children:`The console method is captured when the binding is built.`}),` Anything replacing `,(0,n.jsx)(t.code,{children:`console.*`}),` afterwards is
bypassed — see the pitfalls, this one bites in tests.`]}),`
`]}),`
`,(0,n.jsx)(t.h2,{id:`turning-it-down-in-production`,children:`Turning it down in production`}),`
`,(0,n.jsxs)(s,{id:`logging-setup`,title:`Verbose in development, quiet in production`,children:[(0,n.jsx)(c,{value:`js`,children:(0,n.jsx)(n.Fragment,{children:(0,n.jsx)(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-light":`#24292e`,"--shiki-dark":`#e1e4e8`,"--shiki-light-bg":`#fff`,"--shiki-dark-bg":`#24292e`},tabIndex:`0`,title:`src/logging.ts`,icon:`<svg viewBox="0 0 24 24"><path d="M1.125 0C.502 0 0 .502 0 1.125v21.75C0 23.498.502 24 1.125 24h21.75c.623 0 1.125-.502 1.125-1.125V1.125C24 .502 23.498 0 22.875 0zm17.363 9.75c.612 0 1.154.037 1.627.111a6.38 6.38 0 0 1 1.306.34v2.458a3.95 3.95 0 0 0-.643-.361 5.093 5.093 0 0 0-.717-.26 5.453 5.453 0 0 0-1.426-.2c-.3 0-.573.028-.819.086a2.1 2.1 0 0 0-.623.242c-.17.104-.3.229-.393.374a.888.888 0 0 0-.14.49c0 .196.053.373.156.529.104.156.252.304.443.444s.423.276.696.41c.273.135.582.274.926.416.47.197.892.407 1.266.628.374.222.695.473.963.753.268.279.472.598.614.957.142.359.214.776.214 1.253 0 .657-.125 1.21-.373 1.656a3.033 3.033 0 0 1-1.012 1.085 4.38 4.38 0 0 1-1.487.596c-.566.12-1.163.18-1.79.18a9.916 9.916 0 0 1-1.84-.164 5.544 5.544 0 0 1-1.512-.493v-2.63a5.033 5.033 0 0 0 3.237 1.2c.333 0 .624-.03.872-.09.249-.06.456-.144.623-.25.166-.108.29-.234.373-.38a1.023 1.023 0 0 0-.074-1.089 2.12 2.12 0 0 0-.537-.5 5.597 5.597 0 0 0-.807-.444 27.72 27.72 0 0 0-1.007-.436c-.918-.383-1.602-.852-2.053-1.405-.45-.553-.676-1.222-.676-2.005 0-.614.123-1.141.369-1.582.246-.441.58-.804 1.004-1.089a4.494 4.494 0 0 1 1.47-.629 7.536 7.536 0 0 1 1.77-.201zm-15.113.188h9.563v2.166H9.506v9.646H6.789v-9.646H3.375z" fill="currentColor" /></svg>`,children:(0,n.jsxs)(t.code,{children:[(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`import`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` { LogLevel, configureLogger } `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`from`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:` "@sinequa/atomic"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`;`})]}),`
`,(0,n.jsx)(t.span,{className:`line`}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`const`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#005CC5`,"--shiki-dark":`#79B8FF`},children:` isProduction`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:` =`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` process.env.`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#005CC5`,"--shiki-dark":`#79B8FF`},children:`NODE_ENV`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:` ===`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:` "production"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`;`})]}),`
`,(0,n.jsx)(t.span,{className:`line`}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#6A737D`,"--shiki-dark":`#6A737D`},children:`// Call this before anything else logs — the library logs during sign-in.`})}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:`configureLogger`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`({`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`  level: isProduction `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`?`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` LogLevel.`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#005CC5`,"--shiki-dark":`#79B8FF`},children:`WARN`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:` :`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` LogLevel.`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#005CC5`,"--shiki-dark":`#79B8FF`},children:`DEBUG`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`,`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`  enableConsoleOutput: `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#005CC5`,"--shiki-dark":`#79B8FF`},children:`true`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`,`})]}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`});`})})]})})})}),(0,n.jsx)(c,{value:`angular`,children:(0,n.jsx)(n.Fragment,{children:(0,n.jsx)(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-light":`#24292e`,"--shiki-dark":`#e1e4e8`,"--shiki-light-bg":`#fff`,"--shiki-dark-bg":`#24292e`},tabIndex:`0`,title:`src/app/logging.ts`,icon:`<svg viewBox="0 0 24 24"><path d="M1.125 0C.502 0 0 .502 0 1.125v21.75C0 23.498.502 24 1.125 24h21.75c.623 0 1.125-.502 1.125-1.125V1.125C24 .502 23.498 0 22.875 0zm17.363 9.75c.612 0 1.154.037 1.627.111a6.38 6.38 0 0 1 1.306.34v2.458a3.95 3.95 0 0 0-.643-.361 5.093 5.093 0 0 0-.717-.26 5.453 5.453 0 0 0-1.426-.2c-.3 0-.573.028-.819.086a2.1 2.1 0 0 0-.623.242c-.17.104-.3.229-.393.374a.888.888 0 0 0-.14.49c0 .196.053.373.156.529.104.156.252.304.443.444s.423.276.696.41c.273.135.582.274.926.416.47.197.892.407 1.266.628.374.222.695.473.963.753.268.279.472.598.614.957.142.359.214.776.214 1.253 0 .657-.125 1.21-.373 1.656a3.033 3.033 0 0 1-1.012 1.085 4.38 4.38 0 0 1-1.487.596c-.566.12-1.163.18-1.79.18a9.916 9.916 0 0 1-1.84-.164 5.544 5.544 0 0 1-1.512-.493v-2.63a5.033 5.033 0 0 0 3.237 1.2c.333 0 .624-.03.872-.09.249-.06.456-.144.623-.25.166-.108.29-.234.373-.38a1.023 1.023 0 0 0-.074-1.089 2.12 2.12 0 0 0-.537-.5 5.597 5.597 0 0 0-.807-.444 27.72 27.72 0 0 0-1.007-.436c-.918-.383-1.602-.852-2.053-1.405-.45-.553-.676-1.222-.676-2.005 0-.614.123-1.141.369-1.582.246-.441.58-.804 1.004-1.089a4.494 4.494 0 0 1 1.47-.629 7.536 7.536 0 0 1 1.77-.201zm-15.113.188h9.563v2.166H9.506v9.646H6.789v-9.646H3.375z" fill="currentColor" /></svg>`,children:(0,n.jsxs)(t.code,{children:[(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`import`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` { provideEnvironmentInitializer } `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`from`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:` "@angular/core"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`;`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`import`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` { LogLevel, configureLogger } `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`from`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:` "@sinequa/atomic"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`;`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`import`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` { environment } `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`from`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:` "../environments/environment"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`;`})]}),`
`,(0,n.jsx)(t.span,{className:`line`}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#6A737D`,"--shiki-dark":`#6A737D`},children:`/**`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#6A737D`,"--shiki-dark":`#6A737D`},children:` * Runs before the application initializers, so the level is in force by the time`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#6A737D`,"--shiki-dark":`#6A737D`},children:` * the sign-in starts logging.`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#6A737D`,"--shiki-dark":`#6A737D`},children:` *`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#6A737D`,"--shiki-dark":`#6A737D`},children:" * Note: `logLevel` on `createAtomicClient(...)` / `client.configure(...)` is not"})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#6A737D`,"--shiki-dark":`#6A737D`},children:" * applied (the logger is process-wide). `setGlobalConfig({ logLevel })` is."})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#6A737D`,"--shiki-dark":`#6A737D`},children:` */`})}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`export`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:` function`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:` provideLogging`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`() {`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`  return`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:` provideEnvironmentInitializer`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`(() `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`=>`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` {`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:`    configureLogger`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`({`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`      level: environment.production `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`?`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` LogLevel.`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#005CC5`,"--shiki-dark":`#79B8FF`},children:`WARN`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:` :`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` LogLevel.`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#005CC5`,"--shiki-dark":`#79B8FF`},children:`DEBUG`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`,`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`      enableConsoleOutput: `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#005CC5`,"--shiki-dark":`#79B8FF`},children:`true`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`,`})]}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`    });`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`  });`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`}`})})]})})})}),(0,n.jsx)(c,{value:`react`,children:(0,n.jsx)(n.Fragment,{children:(0,n.jsx)(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-light":`#24292e`,"--shiki-dark":`#e1e4e8`,"--shiki-light-bg":`#fff`,"--shiki-dark-bg":`#24292e`},tabIndex:`0`,title:`src/logging.ts`,icon:`<svg viewBox="0 0 24 24"><path d="M1.125 0C.502 0 0 .502 0 1.125v21.75C0 23.498.502 24 1.125 24h21.75c.623 0 1.125-.502 1.125-1.125V1.125C24 .502 23.498 0 22.875 0zm17.363 9.75c.612 0 1.154.037 1.627.111a6.38 6.38 0 0 1 1.306.34v2.458a3.95 3.95 0 0 0-.643-.361 5.093 5.093 0 0 0-.717-.26 5.453 5.453 0 0 0-1.426-.2c-.3 0-.573.028-.819.086a2.1 2.1 0 0 0-.623.242c-.17.104-.3.229-.393.374a.888.888 0 0 0-.14.49c0 .196.053.373.156.529.104.156.252.304.443.444s.423.276.696.41c.273.135.582.274.926.416.47.197.892.407 1.266.628.374.222.695.473.963.753.268.279.472.598.614.957.142.359.214.776.214 1.253 0 .657-.125 1.21-.373 1.656a3.033 3.033 0 0 1-1.012 1.085 4.38 4.38 0 0 1-1.487.596c-.566.12-1.163.18-1.79.18a9.916 9.916 0 0 1-1.84-.164 5.544 5.544 0 0 1-1.512-.493v-2.63a5.033 5.033 0 0 0 3.237 1.2c.333 0 .624-.03.872-.09.249-.06.456-.144.623-.25.166-.108.29-.234.373-.38a1.023 1.023 0 0 0-.074-1.089 2.12 2.12 0 0 0-.537-.5 5.597 5.597 0 0 0-.807-.444 27.72 27.72 0 0 0-1.007-.436c-.918-.383-1.602-.852-2.053-1.405-.45-.553-.676-1.222-.676-2.005 0-.614.123-1.141.369-1.582.246-.441.58-.804 1.004-1.089a4.494 4.494 0 0 1 1.47-.629 7.536 7.536 0 0 1 1.77-.201zm-15.113.188h9.563v2.166H9.506v9.646H6.789v-9.646H3.375z" fill="currentColor" /></svg>`,children:(0,n.jsxs)(t.code,{children:[(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`import`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` { LogLevel, configureLogger } `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`from`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:` "@sinequa/atomic"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`;`})]}),`
`,(0,n.jsx)(t.span,{className:`line`}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#6A737D`,"--shiki-dark":`#6A737D`},children:`/**`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#6A737D`,"--shiki-dark":`#6A737D`},children:` * Imported first in the entry point, before the client module — the library logs`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#6A737D`,"--shiki-dark":`#6A737D`},children:` * during sign-in, and the level has to be in force by then.`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#6A737D`,"--shiki-dark":`#6A737D`},children:` */`})}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:`configureLogger`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`({`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`  level: `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`import`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`.`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#005CC5`,"--shiki-dark":`#79B8FF`},children:`meta`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`.env.`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#005CC5`,"--shiki-dark":`#79B8FF`},children:`PROD`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:` ?`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` LogLevel.`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#005CC5`,"--shiki-dark":`#79B8FF`},children:`WARN`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:` :`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` LogLevel.`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#005CC5`,"--shiki-dark":`#79B8FF`},children:`DEBUG`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`,`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`  enableConsoleOutput: `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#005CC5`,"--shiki-dark":`#79B8FF`},children:`true`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`,`})]}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`});`})})]})})})})]}),`
`,(0,n.jsx)(t.h2,{id:`what-the-library-logs-and-where`,children:`What the library logs, and where`}),`
`,(0,n.jsx)(t.p,{children:`Worth knowing when a level is too quiet to diagnose something:`}),`
`,(0,n.jsxs)(t.table,{children:[(0,n.jsx)(t.thead,{children:(0,n.jsxs)(t.tr,{children:[(0,n.jsx)(t.th,{children:`Level`}),(0,n.jsx)(t.th,{children:`What`})]})}),(0,n.jsxs)(t.tbody,{children:[(0,n.jsxs)(t.tr,{children:[(0,n.jsx)(t.td,{children:(0,n.jsx)(t.code,{children:`debug`})}),(0,n.jsxs)(t.td,{children:[`Best-effort failures it deliberately absorbs — a CSRF probe that failed, a recovery hook that threw, a refused cookie exchange in `,(0,n.jsx)(t.code,{children:`bearer`}),` mode`]})]}),(0,n.jsxs)(t.tr,{children:[(0,n.jsx)(t.td,{children:(0,n.jsx)(t.code,{children:`info`})}),(0,n.jsx)(t.td,{children:`Decisions with visible consequences — falling back to a credentials form, continuing on the token alone`})]}),(0,n.jsxs)(t.tr,{children:[(0,n.jsx)(t.td,{children:(0,n.jsx)(t.code,{children:`warn`})}),(0,n.jsx)(t.td,{children:`A stored token that could not be parsed, an impersonation refusal`})]}),(0,n.jsxs)(t.tr,{children:[(0,n.jsx)(t.td,{children:(0,n.jsx)(t.code,{children:`error`})}),(0,n.jsx)(t.td,{children:`A logout the server did not confirm, empty credentials`})]})]})]}),`
`,(0,n.jsxs)(t.p,{children:[`The `,(0,n.jsx)(t.code,{children:`info`}),` lines are the ones to read first when a sign-in behaves unexpectedly: the fallback to a credentials
form is announced there rather than happening silently.`]}),`
`,(0,n.jsx)(t.h2,{id:`injecting-a-logger-instead`,children:`Injecting a logger instead`}),`
`,(0,n.jsxs)(t.p,{children:[(0,n.jsx)(t.code,{children:`configureLogger`}),` is global. For a per-client logger — two backends, or a test asserting on what was logged —
pass one through the configuration:`]}),`
`,(0,n.jsx)(n.Fragment,{children:(0,n.jsx)(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-light":`#24292e`,"--shiki-dark":`#e1e4e8`,"--shiki-light-bg":`#fff`,"--shiki-dark-bg":`#24292e`},tabIndex:`0`,title:`a logger scoped to one client`,icon:`<svg viewBox="0 0 24 24"><path d="M1.125 0C.502 0 0 .502 0 1.125v21.75C0 23.498.502 24 1.125 24h21.75c.623 0 1.125-.502 1.125-1.125V1.125C24 .502 23.498 0 22.875 0zm17.363 9.75c.612 0 1.154.037 1.627.111a6.38 6.38 0 0 1 1.306.34v2.458a3.95 3.95 0 0 0-.643-.361 5.093 5.093 0 0 0-.717-.26 5.453 5.453 0 0 0-1.426-.2c-.3 0-.573.028-.819.086a2.1 2.1 0 0 0-.623.242c-.17.104-.3.229-.393.374a.888.888 0 0 0-.14.49c0 .196.053.373.156.529.104.156.252.304.443.444s.423.276.696.41c.273.135.582.274.926.416.47.197.892.407 1.266.628.374.222.695.473.963.753.268.279.472.598.614.957.142.359.214.776.214 1.253 0 .657-.125 1.21-.373 1.656a3.033 3.033 0 0 1-1.012 1.085 4.38 4.38 0 0 1-1.487.596c-.566.12-1.163.18-1.79.18a9.916 9.916 0 0 1-1.84-.164 5.544 5.544 0 0 1-1.512-.493v-2.63a5.033 5.033 0 0 0 3.237 1.2c.333 0 .624-.03.872-.09.249-.06.456-.144.623-.25.166-.108.29-.234.373-.38a1.023 1.023 0 0 0-.074-1.089 2.12 2.12 0 0 0-.537-.5 5.597 5.597 0 0 0-.807-.444 27.72 27.72 0 0 0-1.007-.436c-.918-.383-1.602-.852-2.053-1.405-.45-.553-.676-1.222-.676-2.005 0-.614.123-1.141.369-1.582.246-.441.58-.804 1.004-1.089a4.494 4.494 0 0 1 1.47-.629 7.536 7.536 0 0 1 1.77-.201zm-15.113.188h9.563v2.166H9.506v9.646H6.789v-9.646H3.375z" fill="currentColor" /></svg>`,children:(0,n.jsxs)(t.code,{children:[(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`const`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#005CC5`,"--shiki-dark":`#79B8FF`},children:` client`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:` =`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:` createAtomicClient`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`({`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`  app: `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`"<your-app>"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`,`})]}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`  auth: {`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`    logger: {`})}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:`      debug`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`: (`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#E36209`,"--shiki-dark":`#FFAB70`},children:`message`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`, `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#E36209`,"--shiki-dark":`#FFAB70`},children:`data`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`) `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`=>`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` sink.`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:`push`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`([`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`"debug"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`, message, data]),`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:`      info`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`: (`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#E36209`,"--shiki-dark":`#FFAB70`},children:`message`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`, `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#E36209`,"--shiki-dark":`#FFAB70`},children:`data`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`) `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`=>`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` sink.`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:`push`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`([`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`"info"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`, message, data]),`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:`      warn`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`: (`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#E36209`,"--shiki-dark":`#FFAB70`},children:`message`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`, `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#E36209`,"--shiki-dark":`#FFAB70`},children:`data`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`) `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`=>`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` sink.`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:`push`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`([`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`"warn"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`, message, data]),`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:`      error`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`: (`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#E36209`,"--shiki-dark":`#FFAB70`},children:`message`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`, `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#E36209`,"--shiki-dark":`#FFAB70`},children:`data`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`) `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`=>`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` sink.`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:`push`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`([`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`"error"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`, message, data]),`})]}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`    },`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`  },`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`});`})})]})})}),`
`,(0,n.jsxs)(t.p,{children:[`That is the `,(0,n.jsx)(t.code,{children:`AtomicLogger`}),` interface, and it is what the authentication layer uses. Without one it falls back to
the module-level functions — through getters, so the fallback follows a later `,(0,n.jsx)(t.code,{children:`configureLogger`}),` rather than
freezing the level in force when the module was evaluated.`]}),`
`,(0,n.jsx)(t.h2,{id:`pitfalls`,children:`Pitfalls`}),`
`,(0,n.jsxs)(i,{children:[(0,n.jsxs)(r,{title:`Setting logLevel on the configuration and expecting quieter logs`,children:[(0,n.jsxs)(t.p,{children:[(0,n.jsx)(t.code,{children:`logLevel`}),` exists on the configuration type, and where it is honoured depends on how you set it:`]}),(0,n.jsxs)(t.ul,{children:[`
`,(0,n.jsxs)(t.li,{children:[(0,n.jsx)(t.code,{children:`setGlobalConfig({ logLevel })`}),` applies it, by calling `,(0,n.jsx)(t.code,{children:`configureLogger({ level })`}),` (since 2.4);`]}),`
`,(0,n.jsxs)(t.li,{children:[(0,n.jsx)(t.code,{children:`createAtomicClient({ logLevel })`}),` and `,(0,n.jsx)(t.code,{children:`client.configure({ logLevel })`}),` `,(0,n.jsx)(t.strong,{children:`do not`}),`: the library logger is
process-wide, and a second client repointing it would silence the first. Call `,(0,n.jsx)(t.code,{children:`configureLogger`}),` yourself, or
inject `,(0,n.jsx)(t.code,{children:`auth.logger`}),` to scope the logging to one client.`]}),`
`]}),(0,n.jsx)(t.p,{children:`This one costs people time precisely because the key looks like it should work on a client.`})]}),(0,n.jsxs)(r,{title:`A test spy on console.* that never fires`,children:[(0,n.jsxs)(t.p,{children:[`The console method is captured when the binding is built — at module evaluation. A spy installed afterwards is
bypassed, so `,(0,n.jsx)(t.code,{children:`vi.spyOn(console, "debug")`}),` sees nothing.`]}),(0,n.jsxs)(t.p,{children:[`Two ways out: install the spy `,(0,n.jsx)(t.strong,{children:`before`}),` importing the library, or call `,(0,n.jsx)(t.code,{children:`configureLogger({})`}),` afterwards to
rebuild the bindings against it. For a test asserting on log output, injecting an `,(0,n.jsx)(t.code,{children:`AtomicLogger`}),` per client is
cleaner than either.`]})]}),(0,n.jsx)(r,{title:`Asserting on the exact console arguments`,children:(0,n.jsxs)(t.p,{children:[`The prefix is passed as its own argument, so the call is `,(0,n.jsx)(t.code,{children:`console.error("[ERROR]", message, data)`}),`. A test
expecting `,(0,n.jsx)(t.code,{children:`"[ERROR] message"`}),` as a single string fails, even though the console renders it identically.`]})}),(0,n.jsx)(r,{title:`A %c or %s directive in the message`,children:(0,n.jsxs)(t.p,{children:[`No longer interpreted: `,(0,n.jsx)(t.code,{children:`message`}),` is not the first argument any more, and the console only expands directives in
the first one. Styled log output has to go through `,(0,n.jsx)(t.code,{children:`console.*`}),` directly.`]})}),(0,n.jsxs)(r,{title:`Destructuring the log functions`,children:[(0,n.jsx)(n.Fragment,{children:(0,n.jsx)(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-light":`#24292e`,"--shiki-dark":`#e1e4e8`,"--shiki-light-bg":`#fff`,"--shiki-dark-bg":`#24292e`},tabIndex:`0`,title:`freezes the level`,icon:`<svg viewBox="0 0 24 24"><path d="M1.125 0C.502 0 0 .502 0 1.125v21.75C0 23.498.502 24 1.125 24h21.75c.623 0 1.125-.502 1.125-1.125V1.125C24 .502 23.498 0 22.875 0zm17.363 9.75c.612 0 1.154.037 1.627.111a6.38 6.38 0 0 1 1.306.34v2.458a3.95 3.95 0 0 0-.643-.361 5.093 5.093 0 0 0-.717-.26 5.453 5.453 0 0 0-1.426-.2c-.3 0-.573.028-.819.086a2.1 2.1 0 0 0-.623.242c-.17.104-.3.229-.393.374a.888.888 0 0 0-.14.49c0 .196.053.373.156.529.104.156.252.304.443.444s.423.276.696.41c.273.135.582.274.926.416.47.197.892.407 1.266.628.374.222.695.473.963.753.268.279.472.598.614.957.142.359.214.776.214 1.253 0 .657-.125 1.21-.373 1.656a3.033 3.033 0 0 1-1.012 1.085 4.38 4.38 0 0 1-1.487.596c-.566.12-1.163.18-1.79.18a9.916 9.916 0 0 1-1.84-.164 5.544 5.544 0 0 1-1.512-.493v-2.63a5.033 5.033 0 0 0 3.237 1.2c.333 0 .624-.03.872-.09.249-.06.456-.144.623-.25.166-.108.29-.234.373-.38a1.023 1.023 0 0 0-.074-1.089 2.12 2.12 0 0 0-.537-.5 5.597 5.597 0 0 0-.807-.444 27.72 27.72 0 0 0-1.007-.436c-.918-.383-1.602-.852-2.053-1.405-.45-.553-.676-1.222-.676-2.005 0-.614.123-1.141.369-1.582.246-.441.58-.804 1.004-1.089a4.494 4.494 0 0 1 1.47-.629 7.536 7.536 0 0 1 1.77-.201zm-15.113.188h9.563v2.166H9.506v9.646H6.789v-9.646H3.375z" fill="currentColor" /></svg>`,children:(0,n.jsx)(t.code,{children:(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`const`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` { `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#005CC5`,"--shiki-dark":`#79B8FF`},children:`debug`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` } `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`=`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:` await`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:` import`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`(`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`"@sinequa/atomic"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`);`})]})})})}),(0,n.jsxs)(t.p,{children:[`They are reassigned by `,(0,n.jsx)(t.code,{children:`configureLogger`}),`, so a destructured reference keeps whichever binding was in force at
that moment. `,(0,n.jsx)(t.code,{children:`import { debug }`}),` follows the reassignment; a destructured copy does not.`]})]}),(0,n.jsx)(r,{title:`Typing a configuration object`,children:(0,n.jsxs)(t.p,{children:[(0,n.jsx)(t.code,{children:`LoggerConfig`}),` is `,(0,n.jsx)(t.strong,{children:`not exported`}),`, so there is no type to annotate an object you build separately with. Pass
the literal inline — `,(0,n.jsx)(t.code,{children:`configureLogger({ level: LogLevel.WARN })`}),` — or type it yourself. It is listed as a rough
edge.`]})}),(0,n.jsxs)(r,{title:"An imported `error` shadowing the module's own",children:[(0,n.jsxs)(t.p,{children:[(0,n.jsx)(t.code,{children:`debug`}),`, `,(0,n.jsx)(t.code,{children:`info`}),`, `,(0,n.jsx)(t.code,{children:`warn`}),` and `,(0,n.jsx)(t.code,{children:`error`}),` are exported under exactly those names, from a barrel that re-exports
everything. In a module with its own `,(0,n.jsx)(t.code,{children:`error`}),` variable, the import shadows or conflicts.`]}),(0,n.jsxs)(t.p,{children:[`Import them aliased if that happens: `,(0,n.jsx)(t.code,{children:`import { error as logError } from "@sinequa/atomic"`}),`.`]})]})]}),`
`,(0,n.jsx)(t.h2,{id:`whats-next`,children:`What's next`}),`
`,(0,n.jsxs)(o,{children:[(0,n.jsx)(a,{title:`Testing`,href:`/atomic/integration/testing`,children:(0,n.jsx)(t.p,{children:`Injecting a logger rather than spying on the console.`})}),(0,n.jsx)(a,{title:`Notifications`,href:`/atomic/integration/notifications`,children:(0,n.jsx)(t.p,{children:`Messages meant for a user rather than a console.`})}),(0,n.jsx)(a,{title:`Configuration`,href:`/atomic/core/configuration`,children:(0,n.jsx)(t.p,{children:`The keys that are read, and the three that are not.`})})]})]})}function c(e={}){let{wrapper:t}=e.components||{};return t?(0,n.jsx)(t,{...e,children:(0,n.jsx)(s,{...e})}):s(e)}function l(e,t){throw Error(`Expected `+(t?`component`:`object`)+" `"+e+"` to be defined: you likely forgot to import, pass, or provide it.")}export{i as _markdown,c as default,r as frontmatter,a as structuredData,o as toc};