# Verifying a change (/mint/contributing/verifying-a-change)



<Callout type="warn" title="Start here: there is no test suite">
  Zero spec files, no `test` target, and `ng lint` cannot run — its builder was never installed.

  So nothing checks a change automatically except the pre-commit hook and a build. The rest is manual, and
  knowing the details below is the difference between verifying something and thinking you did.
</Callout>

## What actually runs [#what-actually-runs]

<TypeTable
  type="{
  &#x22;Pre-commit&#x22;: {
    type: &#x22;the only automatic gate&#x22;,
    description:
      &#x22;lint-staged: oxlint on staged .js/.ts, oxfmt on staged .js/.ts/.css/.scss/.json, prettier on staged .html. Nothing else, and there is no commit-msg hook.&#x22;
  },
  &#x22;CI&#x22;: {
    type: &#x22;builds, does not lint&#x22;,
    description:
      &#x22;Pipelines run on merge requests only — never on a push. The build job runs npm ci and npm run build. No job runs oxlint, oxfmt, biome or prettier.&#x22;
  },
  &#x22;The documentation checks&#x22;: {
    type: &#x22;allowed to fail&#x22;,
    description: &#x22;Three docs jobs exist and all are allow_failure, one of them manual. A red check does not block anything.&#x22;
  }
}"
/>

## Running the application [#running-the-application]

```bash
npm start
```

<Callout type="warn" title="The dev server is HTTPS">
  `ssl: true` in the development configuration, with a self-signed certificate. A `curl` over `http://`
  returns an empty response, which reads exactly like a dead server — it is not.
</Callout>

Two more things about it worth knowing before debugging anything in a browser:

* **routes are hash-based**, so a URL is `https://localhost:4200/#/search`;
* **`?noDevNotice=1` disarms the "under development" dialog**. That dialog traps focus, which quietly makes
  any keyboard or accessibility check look clean.

## The five build configurations [#the-five-build-configurations]

| Configuration           | Notes                                                                         |
| ----------------------- | ----------------------------------------------------------------------------- |
| `development` (default) | HTTPS, the dev proxy                                                          |
| `production`            | what ships                                                                    |
| `spfx`                  | needs provisioning first — see [SharePoint Framework](/mint/integration/spfx) |
| `spfx-production`       | the deployable SPFx build, hashing disabled                                   |
| `insight`               | **broken** — its environment file and proxy configuration do not exist        |

## Verifying by area [#verifying-by-area]

<Accordions>
  <Accordion title="Anything touching the preview's assets">
    `preview.js` and `preview.css` are not covered by anything and could not usefully be: every constraint on
    them comes from converter output, which a fixture does not reproduce.

    Verify against **real converted documents**, and against more than one conversion — a page-sheet PDF and a
    flowing document behave differently at almost every point. See
    [Internals and performance](/mint/documents/internals).
  </Accordion>

  <Accordion title="Anything touching startup">
    Watch which failure path you land on, because they say different things. A failure inside the startup
    sequence routes to `/error` **with the message in the URL**; a failure of `bootstrapApplication` itself
    goes to a static page and hides its reason in `localStorage`. See [Bootstrap](/mint/core/bootstrap).
  </Accordion>

  <Accordion title="Anything touching a library boundary">
    The shipped `@sinequa/atomic-angular` bundle is **not minified and keeps its comments**, which makes it the
    most reliable source in the repository — more so than several comments in `src/`, which have drifted.

    Read it directly rather than inferring from the `.d.ts`.
  </Accordion>

  <Accordion title="Anything touching accessibility">
    There is a real harness for this, in `.claude/`, and it drives a browser rather than a DOM snapshot. See
    [Accessibility](/mint/contributing/accessibility) — including its list of known false positives.
  </Accordion>

  <Accordion title="Anything touching SPFx">
    Remember the mode un-provisions itself on the next ordinary `npm install`, silently. `npm run spfx:status`
    is the only way to know where you stand.
  </Accordion>
</Accordions>

## Two traps in the harness itself [#two-traps-in-the-harness-itself]

<Accordions>
  <Accordion title="A green local check does not prove what CI will install">
    `node_modules/@sinequa/atomic` is a **symlink to a local checkout**, at a different version from the one
    the lock file pins. So a verification that passes here can pass against code CI will never see.

    Consequence for searching, too: a recursive grep from `node_modules/@sinequa/` does **not** descend into
    the symlink. Name the path through it explicitly. See [Dependencies](/mint/contributing/dependencies).
  </Accordion>

  <Accordion title="`oxfmt --check` reports 36 unformatted files and 34 are line endings">
    Not a formatting backlog. Those 34 are exactly the files still stored with CRLF in the index, which
    `.gitattributes` normalises only when a file is next committed.

    Only two are genuinely unformatted. Do not treat that number as work to do — and do not reformat in bulk;
    see [Lint and format](/mint/contributing/lint-and-format).
  </Accordion>
</Accordions>

## What's next [#whats-next]

<Cards>
  <Card title="Lint and format" href="/mint/contributing/lint-and-format">
    The four tools, and which one never runs.
  </Card>

  <Card title="Dependencies" href="/mint/contributing/dependencies">
    The symlink, and the two libraries that escape the lock.
  </Card>

  <Card title="Accessibility" href="/mint/contributing/accessibility">
    The one harness in this repository that really checks something.
  </Card>
</Cards>
