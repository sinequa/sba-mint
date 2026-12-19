# Branches and releases (/mint/contributing/branches-and-releases)



## Where the code lives [#where-the-code-lives]

Two remotes, with different contents:

<TypeTable
  type="{
  &#x22;The GitLab origin&#x22;: {
    type: &#x22;everything&#x22;,
    description: &#x22;All branches and all tags. This is where the work happens and where merge requests go.&#x22;
  },
  &#x22;The public GitHub mirror&#x22;: {
    type: &#x22;release branches only&#x22;,
    description: &#x22;Four branches, and no development branch at all. Pushing to it is a separate, deliberate operation.&#x22;
  }
}"
/>

<Callout type="warn" title="The default branch is not the working branch">
  Both remotes default to a branch whose last commit is months old, while **all** the work happens on
  `develop`.

  Not a mistake to fix casually — the CI build job accepts merge requests targeting `release/*`, `dev/*` **or**
  `develop` — but it is a real trap for anyone cloning and starting from the default.
</Callout>

## The release lines [#the-release-lines]

Two things about them that are surprising if you go by the names.

**Three release branches are the same commit.** The 11.14 branch and both 26.x branches point at one
commit, and its `package.json` still says `11.14.0`. The 26.x branches are **reserved placeholders**,
without a version bump.

**The 26.x numbering is already in use — as `develop`'s build tags.** Roughly 1 700 tags follow a
`es-<major>.<minor>.<patch>.<build>` scheme, and the `es-26.*` ones are reachable &#x2A;*only from `develop`**.
So "26" today means the tag series of the development branch, not the state of the branches named after
it. How those two meet is documented nowhere.

## `develop` versus the release line [#develop-versus-the-release-line]

The divergence is large and structural, not a matter of a few commits: hundreds each way, Angular 22
against Angular 20, galactik present on one side and absent on the other, and `src/app` still present on
the release line.

That last one is the mechanical reason for the next section.

## Backports go one way, and are rewritten [#backports-go-one-way-and-are-rewritten]

**`release/*` → `develop`, never the reverse.**

And they are **not cherry-picked**: the whole history contains only two cherry-pick trailers. Each backport
is re-authored by hand, because the release branches carry **two** application folders where this one has a
single `src/app` — and, worse, `src/app` there is the *legacy* application while `src/app2` is the new
one. The same path means opposite things on the two sides. See
[Project structure](/mint/contributing/project-structure).

Conventions in use: a branch named after the ticket and the target, and a `(11.13.0 backport)` suffix on the
message.

## Commits and merge requests [#commits-and-merge-requests]

Conventional commits, followed in about three quarters of recent history. The overwhelmingly common
trailer is `#noJiraCheck` — used when a change has no ticket.

<Callout type="warn" title="Nothing enforces the commit message locally">
  There is no `commit-msg` hook. The only validation is a CI job, and it checks the **merge-request title**,
  not the commits.
</Callout>

There is also **no merge-request template**, on either remote, and the code-owners file exists with every
line commented out — so it is inert.

## Publishing [#publishing]

No pipeline job publishes anything: no artefacts, no pages job.

The documentation site's only publication path is a GitHub workflow whose push trigger is **commented
out** — so it runs on manual dispatch only. The CI configuration says as much in a comment: publishing the
documentation stays manual, and stays on GitHub.

## What's next [#whats-next]

<Cards>
  <Card title="Dependencies" href="/mint/contributing/dependencies">
    Why the two release lines cannot share a lock file.
  </Card>

  <Card title="Project structure" href="/mint/contributing/project-structure">
    Why `src/app` means opposite things on the two sides, and what that costs a backport.
  </Card>

  <Card title="Writing docs" href="/mint/contributing/writing-docs">
    What the manual publication step actually runs.
  </Card>
</Cards>
