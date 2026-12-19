# Install (/atomic/start/install)



```bash title="npm"
npm install @sinequa/atomic
```

Node 18 or later, or any current browser. The package has **no runtime dependencies** — nothing else is
installed with it.

## Entry points [#entry-points]

Two for the client — the difference matters only in SharePoint — and three more for drawing a network graph.

<Files>
  <Folder name="@sinequa/atomic">
    <File name="." />

    <File name="spfx" />

    <Folder name="network">
      <File name="." />

      <File name="vis" />

      <File name="cosmos" />
    </Folder>
  </Folder>
</Files>

| Import from                                                     | Use it when                                                                                                                 |
| --------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------- |
| `@sinequa/atomic`                                               | Everywhere: browser, Node, Angular, React, a web component.                                                                 |
| `@sinequa/atomic/spfx`                                          | Inside a SharePoint Framework web part, where requests must travel through the host's `AadHttpClient`.                      |
| `@sinequa/atomic/network`                                       | Drawing entities and their co-occurrences as a graph: the model and the aggregation provider.                               |
| `@sinequa/atomic/network/vis`, `@sinequa/atomic/network/cosmos` | The engine that draws it, each on its own optional peer dependency. See [Network graph](/atomic/integration/network-graph). |

The `spfx` entry point **re-exports everything** from the root one and adds the SharePoint transport, so a web
part imports from it exclusively rather than mixing the two.

```ts title="src/webpart.ts"
// Everything the root entry point offers, plus the SharePoint transport.
import { createAtomicClient, createSpfxHttpAdapter } from "@sinequa/atomic/spfx";
```

Its peer dependency is optional — install it only for that case:

```bash title="SharePoint only"
npm install @microsoft/sp-http --save-peer
```

See [SharePoint Framework](/atomic/integration/spfx) for the full setup.

## Module formats [#module-formats]

Both are published, and your bundler picks one from the `exports` map:

| Format | File              | Chosen by                     |
| ------ | ----------------- | ----------------------------- |
| ESM    | `dist/atomic.js`  | Bundlers and `import` in Node |
| CJS    | `dist/atomic.cjs` | `require()`                   |

Type declarations ship alongside, so nothing needs `@types/*`.

The library is written as free functions and plain objects, with no side effects at import time beyond module
evaluation — so a bundler drops what you do not use. Importing `filter` alone does not pull in the preview or
audit code.

## Verifying the install [#verifying-the-install]

This is the smallest thing that proves the package resolves and the types are visible. It makes no network
call, so it works before any server configuration exists:

```ts title="src/check.ts"
import { AuthMode, filter } from "@sinequa/atomic";

// A filter is a plain object — no client, no configuration, no request.
console.log(filter.eq("docformat", "pdf"));
// { field: 'docformat', operator: 'eq', value: 'pdf' }

console.log(AuthMode.credentials().kind);
// 'credentials'
```

If your editor resolves `filter` and `AuthMode` and the script prints those two lines, the install is sound and
everything left to configure is on the server side.

## What's next [#whats-next]

<Cards>
  <Card title="Developing against a remote server" href="/atomic/start/proxy">
    Unless your application is served by the Sinequa server itself, you need a proxy — read this before the
    first request.
  </Card>

  <Card title="Prerequisites" href="/atomic/start/prerequisites">
    What must exist on the server before a request can succeed.
  </Card>

  <Card title="Your first search" href="/atomic/start/first-search">
    From an empty file to rendered results.
  </Card>
</Cards>
