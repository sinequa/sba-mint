# Install and run (/mint/start/install-and-run)



Mint ships pointed at a public Sinequa demo server, so the first run needs nothing from you:
install, start, and you get a working search interface. Connecting it to your own server comes
next, and it is easier to do once you have seen it work.

## Prerequisites [#prerequisites]

<TypeTable
  type="{
  &#x22;Node.js&#x22;: {
    type: &#x22;^22.22.3 || ^24.15.0 || >=26&#x22;,
    description:
      &#x22;What `@angular/core` declares in its own `engines`. Node 20 is out — worth saying, because this repository declares no `engines` field of its own, so nothing stops you on an unsupported version and you find out through a build error instead.&#x22;
  },
  npm: {
    type: &#x22;>=10&#x22;,
    description: &#x22;Ships with Node. Yarn and pnpm are not used here; the lock file is npm's.&#x22;
  }
}"
/>

Angular's CLI is **not** a prerequisite: it is a dependency of the project, so `npm start` uses
the local one. A globally installed CLI of another major version is a common source of confusing
errors here — prefer not to have one.

The libraries Mint installs depend on the release line: see [Library versions](/mint/reference/library-versions).

## Install and start [#install-and-start]

```sh
npm install
npm start
```

Then open &#x2A;*[https://localhost:4200](https://localhost:4200)**.

Note the scheme. `npm start` is `ng serve`, whose default configuration in `angular.json` sets
`ssl: true`, so the dev server speaks HTTPS with a self-signed certificate. Your browser will ask
you to accept it once.

## What just happened [#what-just-happened]

More than either command suggests, and two parts of it are worth knowing before they surprise you.

**`npm install` re-fetches one package after resolving the lock file.** The postinstall installs
`@sinequa/agent` with `--no-save`, by **dist-tag** rather than by version —
so what lands is whatever that tag points at today, not what `package.json` resolved a moment
earlier. It powers the chat page, and the pitfall below is the consequence. (The deprecated
`@sinequa/assistant` is no longer installed — see
[Reintegrate the assistant](/mint/integration/reintegrate-assistant).)

```mermaid
flowchart TD
  A["npm install"] --> B["postinstall"]
  B --> C["@sinequa/agent, with --no-save"]
  B --> D["transloco: extract the libraries' scoped translations"]
```

**`npm start` proxies the backend.** `proxy.conf.json` forwards `/api`, `/xdownload`,
`/auth/redirect`, `/saml/redirect`, `/r`, `/endpoints` and `/assets` to
`https://su-sba.demo.sinequa.com`. Why a proxy at all is the subject of the next page.

```mermaid
flowchart TD
  E["npm start = ng serve"] --> F["configuration development, by default"]
  F --> G["ssl: true, so https://localhost:4200"]
  F --> H["proxy.conf.json"]
  H --> I["su-sba.demo.sinequa.com"]
```

## Other ways to start it [#other-ways-to-start-it]

<TypeTable
  type="{
  &#x22;npm start&#x22;: {
    type: &#x22;ng serve&#x22;,
    description:
      &#x22;The development configuration: HTTPS, and `proxy.conf.json` pointing at the public demo server.&#x22;
  },
  &#x22;npm run start:backend&#x22;: {
    type: &#x22;node scripts/serve-backend.mjs&#x22;,
    description:
      &#x22;Same, against a backend named in `backends.json` or `backends.local.json` — `npm run start:backend -- local` for a Sinequa server running on your own machine.&#x22;
  },
  &#x22;npm run build&#x22;: {
    type: &#x22;ng build&#x22;,
    description:
      &#x22;A production bundle in `dist/`. No proxy is involved: a deployed build is served by the Sinequa server itself, so its API calls are already same-origin.&#x22;
  }
}"
/>

## Pitfalls [#pitfalls]

<Accordions>
  <Accordion title="The chat page is broken after `npm update`">
    The package *is* declared in `package.json` — that is the trap. `npm update` resolves that
    declared range and installs the matching published version, replacing the tagged build the
    postinstall had fetched. So the package is present, at a plausible version, and simply missing the
    exports the application uses: a page failing on an unknown export rather than an absent dependency,
    which sends you looking in the wrong place.

    Re-run `npm install`: the postinstall fetches the tagged build again.
  </Accordion>

  <Accordion title="The browser refuses to open https://localhost:4200">
    The certificate is self-signed, so this is expected once per browser profile — accept it and
    continue. What is *not* expected is reaching for `http://localhost:4200`: it answers nothing at
    all, because the dev server is only listening on TLS. An empty response there looks exactly like
    a server that failed to start, which is what makes it worth a minute of your time rather than
    twenty.
  </Accordion>

  <Accordion title="Search returns nothing, and the page looks otherwise fine">
    The demo server the default proxy points at is shared and its content changes. Before suspecting
    the application, confirm the request itself: the network tab should show a `POST` to
    `api/v1/query` answering 200 with a non-zero `rowCount`. Bulk requests go to `api/v1/multi`.

    If the request never leaves, the parameters do not describe a search the server would run — see
    the empty-search gate in [Filters and facets](/mint/search/filters-and-facets).
  </Accordion>
</Accordions>

## What's next [#whats-next]

<Cards>
  <Card title="Connect a backend" href="/mint/start/connect-a-backend">
    Point it at your own server, and understand what the proxy is standing in for.
  </Card>

  <Card title="Sinequa in 5 minutes" href="/atomic/start/sinequa-in-5-minutes">
    What an app and a query web service are, if those words are new.
  </Card>
</Cards>
