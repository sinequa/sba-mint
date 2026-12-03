# Developing against a remote server (/atomic/start/proxy)



The examples in this documentation set `backendUrl` to the Sinequa server. That works when your application is
**served from that server**, and it is the deployed case. In development it usually is not: your application
runs on `localhost` and the server is somewhere else — and then it fails.

The fix is a development proxy, and it is not optional.

## Why not just configure CORS [#why-not-just-configure-cors]

Because the session is a cookie, and cookies are harder than headers.

```mermaid
flowchart TB
  app["localhost:4200"] -->|"cross-origin request"| server["search.example.com"]
  server --> cors{"CORS allows<br/>the origin?"}
  cors -->|"no"| blocked["blocked by the browser"]
  cors -->|"yes"| cookie{"cookie accepted?"}
  cookie -->|"third-party,<br/>SameSite"| nosession["request goes through,<br/><b>no session</b>"]
  cookie -->|"yes"| ok["works"]
```

Two obstacles, and CORS only removes the first:

* **CORS.** The server must name your origin explicitly. With credentials in play,
  `Access-Control-Allow-Origin: *` is rejected by the browser — a wildcard and cookies are mutually exclusive.
* **The cookie itself.** From `localhost` to another origin, the session cookie is a third-party cookie.
  Current browsers restrict those by default, so the requests can succeed while carrying no session at all —
  which surfaces as a login form that reappears after every successful sign-in.

A proxy sidesteps both: the browser only ever talks to your own origin, so nothing is cross-origin and nothing
is third-party.

<Callout title="With a proxy, omit backendUrl">
  Leave it out and the library builds **relative** URLs, which the dev server then forwards. Setting it to the
  remote server defeats the proxy — the browser goes straight there, cross-origin, and you are back to both
  problems.
</Callout>

## What has to be proxied [#what-has-to-be-proxied]

Not just `/api`. A search interface reaches the server through several paths, and the ones that are easy to
forget are precisely the ones whose failure is hard to read.

| Path                               | Why                                                                     |
| ---------------------------------- | ----------------------------------------------------------------------- |
| `/api`                             | Every call the library makes                                            |
| `/assets`                          | Stylesheets and images a document preview's cached rendition references |
| `/xdownload`                       | Document downloads and query exports                                    |
| `/auth/redirect`, `/saml/redirect` | Where an identity provider returns after an OAuth or SAML sign-in       |
| `/r`                               | Server-side redirection links                                           |
| `/endpoints`                       | Server-declared endpoints                                               |

Miss `/assets` and previews render unstyled. Miss the redirect paths and a provider sign-in never comes back —
the loop guard fires and reports that the callback is not authorised for this application, which is technically
true and thoroughly misleading.

<Callout title="API served under a path, such as /sinequa">
  Some deployments expose the API as `https://host/sinequa/api/v1/...` rather than `https://host/api/v1/...`. Tell
  the library with [`apiPrefix`](/atomic/reference/config-keys): `apiPrefix: "/sinequa"` makes it request
  `/sinequa/api/v1/query`. Behind a dev proxy, proxy `/sinequa` **instead of** `/api` — the other paths in the table
  stay as they are, unless the server also moves them under the prefix.
</Callout>

## The configuration [#the-configuration]

<Callout title="Where these come from">
  The Angular configuration below is one taken from a working deployment — the path list in particular is what
  practice settled on, not what a specification says. The Vite variant applies that same list, but it has not been
  proven the same way: treat it as a starting point, and add whatever your own deployment turns out to reach.
</Callout>

<CodeSample id="proxy-config" title="A development proxy for a remote Sinequa server">
  <Lang value="js">
    ```ts title="vite.config.ts" partial
    import basicSsl from "@vitejs/plugin-basic-ssl";
    import { defineConfig } from "vite";

    /** Everything a search interface reaches on the server, not only /api. */
    const PROXIED = ["/api", "/assets", "/xdownload", "/auth/redirect", "/saml/redirect", "/r", "/endpoints"];

    const target = "https://<your-sinequa-server>";

    export default defineConfig({
      // HTTPS is required, not a precaution: the session cookie is `Secure`, so it is
      // only kept on an https origin. Unlike the Angular CLI, Vite generates no
      // certificate — this plugin does. `npm i -D @vitejs/plugin-basic-ssl`
      plugins: [basicSsl()],

      server: {
        proxy: Object.fromEntries(
          PROXIED.map((path) => [
            path,
            {
              target,
              changeOrigin: true,
              // `false` only for a server with a self-signed certificate.
              secure: true,
              ws: true,
            },
          ]),
        ),
      },
    });
    ```
  </Lang>

  <Lang value="angular">
    <Tabs items="[&#x22;proxy.conf.json&#x22;, &#x22;angular.json&#x22;, &#x22;sinequa.ts&#x22;]">
      <Tab value="proxy.conf.json">
        ```json title="proxy.conf.json"
        [
          {
            "context": [
              "/api",
              "/xdownload",
              "/auth/redirect",
              "/saml/redirect",
              "/r",
              "/endpoints",
              "/assets"
            ],
            "target": "https://<your-sinequa-server>",
            "secure": true,
            "changeOrigin": true,
            "ws": true
          }
        ]
        ```
      </Tab>

      <Tab value="angular.json">
        ```json title="angular.json (excerpt)"
        {
          "projects": {
            "my-app": {
              "architect": {
                "serve": {
                  "options": {
                    "proxyConfig": "proxy.conf.json",
                    "ssl": true
                  }
                }
              }
            }
          }
        }
        ```

        `ssl: true` serves the development application over **HTTPS**, and it belongs with the proxy rather than being
        an extra precaution. The session cookie the server issues is marked `Secure`, and the proxied responses carry it
        through to your local origin — so that origin has to be `https://localhost`, not `http://`. Without it the
        requests succeed and the session quietly does not stick.

        The Angular CLI generates a self-signed certificate on its own, which the browser asks you to accept once.
        `sslKey` and `sslCert` point at your own certificate when you have one.
      </Tab>

      <Tab value="sinequa.ts">
        ```ts title="src/app/sinequa.ts" partial
        import { InjectionToken } from "@angular/core";
        import { type AtomicClient, createAtomicClient } from "@sinequa/atomic";

        export const SINEQUA = new InjectionToken<AtomicClient>("Sinequa client", {
          factory: () =>
            createAtomicClient({
              app: "<your-app>",
              // No backendUrl: requests stay relative and the proxy forwards them.
              // In production, the application is served by the Sinequa server, so
              // relative URLs are correct there too — the same build works in both.
            }),
        });
        ```
      </Tab>
    </Tabs>
  </Lang>

  <Lang value="react">
    ```ts title="vite.config.ts" partial
    import basicSsl from "@vitejs/plugin-basic-ssl";
    import { defineConfig } from "vite";

    /** Everything a search interface reaches on the server, not only /api. */
    const PROXIED = ["/api", "/assets", "/xdownload", "/auth/redirect", "/saml/redirect", "/r", "/endpoints"];

    const target = "https://<your-sinequa-server>";

    export default defineConfig({
      // HTTPS is required, not a precaution: the session cookie is `Secure`, so it is
      // only kept on an https origin. Unlike the Angular CLI, Vite generates no
      // certificate — this plugin does. `npm i -D @vitejs/plugin-basic-ssl`
      plugins: [basicSsl()],

      server: {
        proxy: Object.fromEntries(
          PROXIED.map((path) => [
            path,
            {
              target,
              changeOrigin: true,
              // `false` only for a server with a self-signed certificate.
              secure: true,
              ws: true,
            },
          ]),
        ),
      },
    });
    ```
  </Lang>
</CodeSample>

Then run the dev server as usual — `ng serve`, `vite` — and the application talks only to `localhost`.

<Callout type="warn" title="HTTPS is required on both sides">
  Not only the target: **your own dev server** has to serve HTTPS. The session cookie is `Secure`, so it is
  dropped on an `http://` origin — the requests then succeed while the session silently fails to stick, which
  looks exactly like a broken sign-in.

  The Angular CLI generates the certificate for you with `ssl: true`. Vite does not, which is why the
  configuration above adds [`@vitejs/plugin-basic-ssl`](https://github.com/vitejs/vite-plugin-basic-ssl). Your
  browser asks you to accept the certificate once, on first load.
</Callout>

## The one build that works everywhere [#the-one-build-that-works-everywhere]

Omitting `backendUrl` is not a development-only trick. In production the application is served **by** the
Sinequa server, so relative URLs are already correct. The same build therefore works in both places, and there
is no environment switch to get wrong.

Keep `backendUrl` for the cases that genuinely need it: a second backend on one page, a headless consumer with
no origin of its own, or a deployment where CORS is properly configured and the cookie is not an obstacle.

## Pitfalls [#pitfalls]

<Accordions>
  <Accordion title="Everything works except document previews, which come back unstyled">
    `/assets` is missing from the proxied paths. The preview's HTML loads through `/api`, then references its
    stylesheet and images under `/assets` — which go unproxied, cross-origin, and fail.
  </Accordion>

  <Accordion title="An OAuth or SAML sign-in never returns">
    The redirect paths are not proxied, so the identity provider's callback lands somewhere your dev server does not
    forward. The session cookie is then set on the wrong origin, the application boots without one, and the loop
    guard raises &#x2A;"did not establish a session — its callback is likely not authorized for this application"*.

    Proxy `/auth/redirect` and `/saml/redirect`, and register the callback against your development origin. See
    [OAuth and SAML](/atomic/auth/oauth-saml).
  </Accordion>

  <Accordion title="Setting backendUrl and configuring a proxy">
    They contradict each other. With `backendUrl` set, the library builds absolute URLs and the browser goes
    straight to the server — the proxy is never involved, and both the CORS and the cookie problem return.

    Pick one. In development, the proxy.
  </Accordion>

  <Accordion title="The server answers an HTML page instead of JSON on /api/v1/app">
    The API is not at the root of the server: the request reached its web application, which answered `200&#x60; with an
    HTML page. The library reports it as &#x2A;"Expected a JSON response … but the body is not JSON (content-type:
    text/html)"*.

    Check where the server really exposes the API — `https://host/sinequa/api/v1/app` answering JSON, for instance —
    and set `apiPrefix` to that path (`"/sinequa"`), then proxy that path rather than `/api`.

    In a browser, `initializeConfig()` derives it for you when your application is served from the server itself, at
    `/sinequa/app/<name>/`, and `backendUrl` is not set. It cannot on a development origin such as `localhost`, whose
    URL says nothing about the server: set `apiPrefix` explicitly there. An explicit value always wins, and
    `apiPrefix: ""` turns the derivation off.
  </Accordion>

  <Accordion title="Serving the application under a sub-path">
    The library builds relative URLs **without a leading slash**: `api/v1/query`, not `/api/v1/query`. Served from
    the root that resolves to `/api/v1/query` and the proxy matches. Served from `/search/`, it resolves to
    `/search/api/v1/query`, which no `/api` rule catches.

    Serve the development application from the root, or add the sub-path to the proxied contexts. This is about where
    *your application* is served; for an API the *server* exposes under a path, use `apiPrefix` (previous item).
  </Accordion>

  <Accordion title="A self-signed certificate on the server">
    `secure: true` rejects it and the proxy fails with a certificate error. `secure: false` accepts it — acceptable
    for a development server on your own network, never a habit to carry into anything else.
  </Accordion>

  <Accordion title="Redirects and cookies come back pointing at `localhost`">
    Without it the proxy forwards your `localhost` Host header, and a server that validates the host — or issues
    redirects and cookies against it — answers in ways that are hard to attribute. Set it.
  </Accordion>
</Accordions>

## What's next [#whats-next]

<Cards>
  <Card title="Prerequisites" href="/atomic/start/prerequisites">
    The rest of what must be in place, and how to verify each piece.
  </Card>

  <Card title="Your first search" href="/atomic/start/first-search">
    From an empty file to rendered results.
  </Card>

  <Card title="Configuration" href="/atomic/core/configuration">
    What `backendUrl` does when you do set it.
  </Card>
</Cards>
