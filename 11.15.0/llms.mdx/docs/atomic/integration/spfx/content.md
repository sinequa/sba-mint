# SharePoint Framework (/atomic/integration/spfx)



Inside a SharePoint Framework web part, requests must travel through the host's `AadHttpClient` — that is what
attaches the Azure AD token. A plain `fetch` leaves without one, the server answers anonymously, and your web
part ends up showing a login form in a page the user is already signed into.

Import from the `./spfx` subpath, which re-exports everything from the root plus the SharePoint transport.

```bash title="the optional peer dependency"
npm install @microsoft/sp-http --save-peer
```

## Wiring the transport [#wiring-the-transport]

Two ways, and the second is the one to prefer in new code.

<CodeSample id="spfx-setup" title="A web part with a Sinequa client">
  <Lang value="js">
    ```ts title="src/webparts/search/SearchWebPart.ts"
    import { createAtomicClient, createSpfxHttpAdapter } from "@sinequa/atomic/spfx";
    import type { AtomicClient } from "@sinequa/atomic";

    /**
     * The type the SharePoint SDK provides. Declared here so the example stands alone;
     * in a real web part it comes from `@microsoft/sp-http`.
     */
    type AadHttpClientFactoryLike = {
      getClient(resource: string): Promise<never>;
    };

    export class SearchWebPart {
      private client?: AtomicClient;

      /** Called from the web part's onInit(). */
      async initialize(factory: AadHttpClientFactoryLike, resource: string) {
        const aad = await factory.getClient(resource);

        // Explicit transport: the client routes every request through it, so the
        // Azure AD token is attached and no password is ever asked for.
        this.client = createAtomicClient({
          app: "<your-app>",
          backendUrl: resource,
          httpAdapter: createSpfxHttpAdapter(aad),
        });

        await this.client.initializeConfig();
        await this.client.auth.login();
      }

      search(text: string) {
        if (!this.client) throw new Error("initialize() was not awaited.");

        return this.client.api.query.search({ name: "<your-query>", text, pageSize: 10 });
      }
    }
    ```
  </Lang>

  <Lang value="angular">
    ```ts title="src/app/spfx-sinequa.ts"
    import { InjectionToken } from "@angular/core";
    import { createAtomicClient, createSpfxHttpAdapter } from "@sinequa/atomic/spfx";
    import type { AtomicClient } from "@sinequa/atomic";

    /**
     * The SharePoint client, handed in by the web part that hosts this application.
     * Declared as a minimal shape so the example stands alone.
     */
    type AadHttpClientLikeShape = { constructor: unknown };

    let host: { client: unknown; resource: string } | undefined;

    /** Called by the web part before bootstrapping Angular. */
    export function setSpfxHost(client: unknown, resource: string) {
      host = { client, resource };
    }

    export const SINEQUA = new InjectionToken<AtomicClient>("Sinequa client", {
      factory: () => {
        if (!host) throw new Error("setSpfxHost() must run before bootstrap.");

        return createAtomicClient({
          app: "<your-app>",
          backendUrl: host.resource,
          // The transport carries the Azure AD token; without it the requests leave
          // unauthenticated and the mode falls back to a credentials form.
          httpAdapter: createSpfxHttpAdapter(host.client as AadHttpClientLikeShape as never),
        });
      },
    });
    ```
  </Lang>

  <Lang value="react">
    ```ts title="src/sinequa.ts"
    import { createAtomicClient, createSpfxHttpAdapter } from "@sinequa/atomic/spfx";
    import type { AtomicClient } from "@sinequa/atomic";

    let client: AtomicClient | undefined;

    /**
     * Called from the web part's onInit(), before rendering. `aad` is the
     * AadHttpClient the SharePoint factory produced.
     */
    export async function initialize(aad: unknown, resource: string) {
      client = createAtomicClient({
        app: "<your-app>",
        backendUrl: resource,
        // The transport carries the Azure AD token; without it the requests leave
        // unauthenticated and the mode falls back to a credentials form.
        httpAdapter: createSpfxHttpAdapter(aad as never),
      });

      await client.initializeConfig();
      await client.auth.login();

      return client;
    }

    export function sinequa(): AtomicClient {
      if (!client) throw new Error("initialize() must be awaited before use.");
      return client;
    }
    ```
  </Lang>
</CodeSample>

### The older, global form [#the-older-global-form]

`initializeAadHttpClient(aad)` registers the client globally, and every free function then routes through it:

```ts title="the global registration" partial
import { fetchQuery, initializeAadHttpClient } from "@sinequa/atomic/spfx";

// In onInit()
initializeAadHttpClient(await context.aadHttpClientFactory.getClient(resource));

// Anywhere after that
const result = await fetchQuery({ name: "<your-query>", text: "hello" });

// In onDispose()
initializeAadHttpClient(null);
```

It still works, and a client created **without** an explicit `httpAdapter` falls back to it — resolved per
request, so a host that registers late is still picked up. Prefer the explicit adapter: it is what a second
client targeting another AAD resource needs, and it makes the dependency visible.

## What the transport changes [#what-the-transport-changes]

<TypeTable
  type="{
  &#x22;the auth mode&#x22;: {
    type: &#x22;resolved to sso&#x22;,
    description:
      &#x22;A configured transport authenticates every request itself, so an ambiguous mode is settled as sso before any stored marker is consulted — a fact about this page rather than a guess about a previous one.&#x22;,
  },
  &#x22;the Authorization header&#x22;: {
    type: &#x22;not added&#x22;,
    description:
      &#x22;The transport attaches its own Azure AD token. The library deliberately adds none, because two Authorization headers on one request corrupt it.&#x22;,
  },
  noAutoAuthentication: {
    type: &#x22;false&#x22;,
    description:
      &#x22;Follows from the sso resolution, which is correct: a token-carrying transport authenticates request by request.&#x22;,
  },
  &#x22;the verbs&#x22;: {
    type: &#x22;get · post · fetch&#x22;,
    description:
      &#x22;GET and POST use the SDK's dedicated methods; every other verb goes through its fetch(). Nothing for you to do — it is what the adapter maps.&#x22;,
  },
}"
/>

## Pitfalls [#pitfalls]

<Accordions>
  <Accordion title="A login form inside SharePoint">
    The symptom of requests leaving without the Azure AD token. Either no transport was registered, or a client was
    created before the registration happened.

    Note that this used to bite even with the global registration: `createAtomicClient()` resolved **no** transport
    unless handed one, so `provideAtomicClient(environment)` in an Angular web part used plain `fetch`. A client with
    no transport of its own now falls back to the page's registered client. If you are on an older version, pass the
    adapter explicitly.
  </Accordion>

  <Accordion title="Serving an SPFx build from the same host as a credentials application">
    `localhost`, typically, during development. The credentials marker lives in `localStorage`, which is **per
    origin** — so a session authenticated by the host used to be labelled `credentials`, and the web part offered a
    password form for an application SharePoint had already signed in.

    A configured transport now settles the mode as `sso` before that marker is read. An adapter that does *not*
    authenticate — one added for logging or retries — should declare `authMode` explicitly instead of relying on
    this.
  </Accordion>

  <Accordion title="Importing from both entry points">
    `./spfx` re-exports everything from the root, so a web part should import from it exclusively. Mixing the two
    gives you two module instances of the same library in the bundle, and the global transport registered through
    one is invisible to the other.
  </Accordion>

  <Accordion title="Forgetting to detach on dispose">
    `initializeAadHttpClient(null)` releases the client. A web part removed from the page while its registration
    stands leaves a transport pointing at a disposed context.
  </Accordion>

  <Accordion title="Expecting a document preview to work like elsewhere">
    The preview `<iframe>` is fetched by the browser, not by the transport — so it carries no Azure AD token and
    relies on the session cookie. Whether that cookie exists depends on how the Sinequa server is configured for
    this host; see [Bearer token](/atomic/auth/bearer), where the same constraint is described in detail.
  </Accordion>

  <Accordion title="Typing the AadHttpClient in a shared module">
    `AadHttpClientLike` and `AadHttpResponseLike` are exported from `./spfx` only, while `HttpAdapter` comes from the
    root. So a module that types an adapter's return value cannot name that response type without importing from the
    subpath — a rough edge worth knowing before you fight the compiler.
  </Accordion>
</Accordions>

## What's next [#whats-next]

<Cards>
  <Card title="A custom transport" href="/atomic/integration/custom-transport">
    The same mechanism, for a host that is not SharePoint.
  </Card>

  <Card title="Windows and proxy SSO" href="/atomic/auth/sso">
    Why a transport-authenticated page resolves to `sso`.
  </Card>

  <Card title="Install" href="/atomic/start/install">
    The two entry points, and what the subpath adds.
  </Card>
</Cards>
