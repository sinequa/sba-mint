# Dependencies (/mint/contributing/dependencies)



Angular 22, TypeScript 6. Every `@sinequa/*` dependency is a caret range — **none is pinned** — and one of
them is not really governed by the lock file at all. Which major of each library goes with which release
line is in [Library versions](/mint/reference/library-versions).

<Callout type="warn" title="There is no `engines` field">
  `@angular/core` requires a specific set of Node versions, and nothing here declares one. So npm has nothing
  to compare against, and a build on an unsupported Node fails **without ever naming Node** as the cause.
</Callout>

## One library escapes the lock [#one-library-escapes-the-lock]

The `postinstall` script re-installs `@sinequa/agent` from a dist-tag, with `--no-save`. The deprecated
`@sinequa/assistant` is no longer part of it — see
[Reintegrate the assistant](/mint/integration/reintegrate-assistant).

Consequences worth holding onto:

* the declared range in `package.json` is **not** the installed version — it was at `4.1.0` while the
  file said `^4.0.4`;
* the next `npm ci` will take whatever that tag points at **now**, with neither the lock nor
  `package.json` objecting;
* **any `npm install --no-save` undoes it**, by re-resolving the tree. That is why the SPFx script
  re-applies the override inside its own npm call — see [SharePoint Framework](/mint/integration/spfx).

## One library is a symlink [#one-library-is-a-symlink]

`node_modules/@sinequa/atomic` is a symlink to a local checkout, at a **different version** from the one
the lock file pins — and the lock does not record it as a link.

Two consequences for anyone verifying anything:

* **a green check locally proves nothing about what CI installs.** Re-verify load-bearing claims against
  the tag the lock names.
* **a recursive grep from `node_modules/@sinequa/` does not descend into it.** Anything you conclude is
  "used by nobody" from such a search may be wrong. Name the path through the link explicitly.

## One `file:` link, and it is fine [#one-file-link-and-it-is-fine]

`ngx-sonner` resolves to `shims/ngx-sonner`, a three-file compatibility layer that maps that API onto
`sonner-a11y` — because `@sinequa/agent` imports `toast` from `ngx-sonner` at the top of its bundle.

The path is inside the repository and the files are committed, so `npm ci` works in CI. See
[Notifications](/mint/integration/notifications) for what the shim actually does.

<Callout type="warn" title="A `file:` link survives being pinned to a version">
  Changing a dependency from `file:../pkg` to a version range does **not** undo the link: the lock keeps its
  link entry, and `npm ci` then breaks in CI. Regenerate the lock rather than editing the range.
</Callout>

## `npm audit` at zero, and how it is held there [#npm-audit-at-zero-and-how-it-is-held-there]

Zero vulnerabilities at every severity, across roughly 755 dependencies. That is maintained by a set of
`overrides`, and the security notes document five of them — including one that is **not** a CVE fix but a
deduplication guarantee: a nested copy of the translation library breaks dependency injection.

Three of the eight overrides are documented nowhere. That is a real gap, worth either filling or
deliberately accepting.

<Callout type="warn" title="Never run a bare `npm update`">
  It re-resolves everything, drops the `postinstall` pins, and can pull a major that no override anticipates.

  The security notes also forbid porting a specific set of overrides from a release branch onto `develop`,
  where they would become active and force an unvalidated build tool.
</Callout>

## The lock carries three platforms of native binaries on purpose [#the-lock-carries-three-platforms-of-native-binaries-on-purpose]

89 Linux-restricted entries, 29 Darwin, 32 Windows. That is deliberate, and it was learned the hard way:
CI's first real run failed on a missing Linux binary that `npm ci` had installed cleanly — because the
binary was never in the lock file.

<Callout type="warn" title="Regenerating the lock on Windows drops the others">
  A lock regenerated with `node_modules` present captures only the current platform. The only reliable
  recipe is to remove both `node_modules` and the lock file, then reinstall.
</Callout>

## Two dead dependencies [#two-dead-dependencies]

`zone.js` — the application is zoneless and nothing references it. And two state-management packages
declared and absent from `src/` entirely.

## Pitfalls [#pitfalls]

<Accordions>
  <Accordion title="`npm ci` fails with EINTEGRITY on a `@sinequa` package">
    A package was republished under the same version, so the hash in the lock no longer matches.

    Replace the hash by hand. Do **not** run `npm install --package-lock-only` to fix it — that re-resolves
    far more than the one entry.
  </Accordion>

  <Accordion title="The agent page breaks on missing exports after an install">
    The `postinstall` pins were dropped. Re-run `npm install` — or, if you were enabling SPFx, use the npm
    script rather than installing the package by hand.
  </Accordion>

  <Accordion title="CI fails on a native module that installs fine locally">
    The lock was regenerated on one platform. See above.
  </Accordion>

  <Accordion title="A symbol is reported missing and the code compiles anyway">
    The symlinked local checkout is ahead of the pinned version. Check against the tag the lock names before
    concluding anything about an API.
  </Accordion>
</Accordions>

## What's next [#whats-next]

<Cards>
  <Card title="Verifying a change" href="/mint/contributing/verifying-a-change">
    Why the symlink makes a local check weaker than it looks.
  </Card>

  <Card title="Branches and releases" href="/mint/contributing/branches-and-releases">
    The release lines these versions track.
  </Card>

  <Card title="SharePoint Framework" href="/mint/integration/spfx">
    The one place that re-applies the `postinstall` pins deliberately.
  </Card>
</Cards>
