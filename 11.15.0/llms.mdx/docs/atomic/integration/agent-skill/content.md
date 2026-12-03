# AI agent skill (/atomic/integration/agent-skill)



An [agent skill](https://skills.sh) is a folder of instructions that a coding agent (Claude Code, Cursor,
Copilot...) loads when it works with a given library. The `atomic` skill teaches the agent how to use
`@sinequa/atomic` correctly, so it stops guessing at the API.

It targets **consumers of the library** — people building an application on top of `@sinequa/atomic` — not
contributors to the library itself.

## Install [#install]

Run this in the project that depends on `@sinequa/atomic`:

```sh
npx skills add sinequa/sba-mint --skill atomic
```

<Callout type="warn">
  The skill is hosted in the public Sinequa Mint repository ([`sinequa/sba-mint`](https://github.com/sinequa/sba-mint)),
  not in the npm package. The command above clones it from GitHub, so no extra access is needed.
</Callout>

## What it contains [#what-it-contains]

* **Setup** — configuring the client and the first search.
* **Authentication** — the supported modes and how to choose one.
* **Search** — building a query and reading the result.
* **SharePoint Framework** — the `./spfx` entry point.
* **Common pitfalls** — the mistakes that cost the most time.

The detail is split into reference files (API, authentication, SPFx, examples) that the agent reads only when
the task needs them. The source lives in the repository under `skills/atomic`.
