# Contributing (/mint/contributing)



Everything before this section is written for someone building a search application **with** Mint. This
one is for changing Mint itself.

<Callout type="warn" title="Two facts to get out of the way">
  **There are no tests.** Not one spec file, and no `test` target that could run any. So "verify a change"
  does not mean "run the suite" here — it means something else, which is why that has a page.

  **`ng lint` is dead.** The target is declared in `angular.json` and its builder was never installed.
  Linting happens in the pre-commit hook and nowhere else.

  Neither is a temporary state to work around; both shape how a change gets checked.
</Callout>

<Cards>
  <Card title="Project structure" href="/mint/contributing/project-structure">
    What lives where, which way the dependencies point, and why the application folder is called
    `app`.
  </Card>

  <Card title="Conventions" href="/mint/contributing/conventions">
    Signals, zoneless, inline templates — and the galactik migration that cannot be finished.
  </Card>

  <Card title="Verifying a change" href="/mint/contributing/verifying-a-change">
    With no tests: what to run, the six build configurations, and the flag that unblocks the dev
    server.
  </Card>

  <Card title="Accessibility" href="/mint/contributing/accessibility">
    The audit harness in this repository, the idioms it enforces, and how much of the application is
    actually covered.
  </Card>

  <Card title="Lint and format" href="/mint/contributing/lint-and-format">
    Four tools, one of which never runs; what the pre-commit hook does; and why 34 files look
    unformatted and are not.
  </Card>

  <Card title="Dependencies" href="/mint/contributing/dependencies">
    Two libraries that escape the lock file, one that is a symlink, and the audit-zero recipe.
  </Card>

  <Card title="Branches and releases" href="/mint/contributing/branches-and-releases">
    Two remotes, a default branch nobody works on, and backports that are rewritten by hand.
  </Card>

  <Card title="Writing docs" href="/mint/contributing/writing-docs">
    Where the pages live, the frontmatter contract, and the ten checks — plus what fails the build and
    what does not.
  </Card>
</Cards>
