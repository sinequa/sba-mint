import{r as e}from"./rolldown-runtime-XKyaHtl9.js";import{t}from"./jsx-runtime-LKYXHABd.js";var n=e(t()),r={title:`Dependencies`,description:`One Sinequa library that escapes the lock file, one that is a symlink to a local checkout, the overrides that keep the audit at zero, and the commands that quietly undo all of it.`,icon:`Package`},i=`

Angular 22, TypeScript 6. Every \`@sinequa/*\` dependency is a caret range — **none is pinned** — and one of
them is not really governed by the lock file at all. Which major of each library goes with which release
line is in [Library versions](/mint/reference/library-versions).

<Callout type="warn" title="There is no \`engines\` field">
  \`@angular/core\` requires a specific set of Node versions, and nothing here declares one. So npm has nothing
  to compare against, and a build on an unsupported Node fails **without ever naming Node** as the cause.
</Callout>

## One library escapes the lock [#one-library-escapes-the-lock]

The \`postinstall\` script re-installs \`@sinequa/agent\` from a dist-tag, with \`--no-save\`. The deprecated
\`@sinequa/assistant\` is no longer part of it — see
[Reintegrate the assistant](/mint/integration/reintegrate-assistant).

Consequences worth holding onto:

* the declared range in \`package.json\` is **not** the installed version — it was at \`4.1.0\` while the
  file said \`^4.0.4\`;
* the next \`npm ci\` will take whatever that tag points at **now**, with neither the lock nor
  \`package.json\` objecting;
* **any \`npm install --no-save\` undoes it**, by re-resolving the tree. That is why the SPFx script
  re-applies the override inside its own npm call — see [SharePoint Framework](/mint/integration/spfx).

## One library is a symlink [#one-library-is-a-symlink]

\`node_modules/@sinequa/atomic\` is a symlink to a local checkout, at a **different version** from the one
the lock file pins — and the lock does not record it as a link.

Two consequences for anyone verifying anything:

* **a green check locally proves nothing about what CI installs.** Re-verify load-bearing claims against
  the tag the lock names.
* **a recursive grep from \`node_modules/@sinequa/\` does not descend into it.** Anything you conclude is
  "used by nobody" from such a search may be wrong. Name the path through the link explicitly.

## One \`file:\` link, and it is fine [#one-file-link-and-it-is-fine]

\`ngx-sonner\` resolves to \`shims/ngx-sonner\`, a three-file compatibility layer that maps that API onto
\`sonner-a11y\` — because \`@sinequa/agent\` imports \`toast\` from \`ngx-sonner\` at the top of its bundle.

The path is inside the repository and the files are committed, so \`npm ci\` works in CI. See
[Notifications](/mint/integration/notifications) for what the shim actually does.

<Callout type="warn" title="A \`file:\` link survives being pinned to a version">
  Changing a dependency from \`file:../pkg\` to a version range does **not** undo the link: the lock keeps its
  link entry, and \`npm ci\` then breaks in CI. Regenerate the lock rather than editing the range.
</Callout>

## \`npm audit\` at zero, and how it is held there [#npm-audit-at-zero-and-how-it-is-held-there]

Zero vulnerabilities at every severity, across roughly 755 dependencies. That is maintained by a set of
\`overrides\`, and the security notes document five of them — including one that is **not** a CVE fix but a
deduplication guarantee: a nested copy of the translation library breaks dependency injection.

Three of the eight overrides are documented nowhere. That is a real gap, worth either filling or
deliberately accepting.

<Callout type="warn" title="Never run a bare \`npm update\`">
  It re-resolves everything, drops the \`postinstall\` pins, and can pull a major that no override anticipates.

  The security notes also forbid porting a specific set of overrides from a release branch onto \`develop\`,
  where they would become active and force an unvalidated build tool.
</Callout>

## The lock carries three platforms of native binaries on purpose [#the-lock-carries-three-platforms-of-native-binaries-on-purpose]

89 Linux-restricted entries, 29 Darwin, 32 Windows. That is deliberate, and it was learned the hard way:
CI's first real run failed on a missing Linux binary that \`npm ci\` had installed cleanly — because the
binary was never in the lock file.

<Callout type="warn" title="Regenerating the lock on Windows drops the others">
  A lock regenerated with \`node_modules\` present captures only the current platform. The only reliable
  recipe is to remove both \`node_modules\` and the lock file, then reinstall.
</Callout>

## Two dead dependencies [#two-dead-dependencies]

\`zone.js\` — the application is zoneless and nothing references it. And two state-management packages
declared and absent from \`src/\` entirely.

## Pitfalls [#pitfalls]

<Accordions>
  <Accordion title="\`npm ci\` fails with EINTEGRITY on a \`@sinequa\` package">
    A package was republished under the same version, so the hash in the lock no longer matches.

    Replace the hash by hand. Do **not** run \`npm install --package-lock-only\` to fix it — that re-resolves
    far more than the one entry.
  </Accordion>

  <Accordion title="The agent page breaks on missing exports after an install">
    The \`postinstall\` pins were dropped. Re-run \`npm install\` — or, if you were enabling SPFx, use the npm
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
    The one place that re-applies the \`postinstall\` pins deliberately.
  </Card>
</Cards>
`,a={contents:[{heading:void 0,content:`Angular 22, TypeScript 6. Every \`@sinequa/*\` dependency is a caret range — **none is pinned** — and one of
them is not really governed by the lock file at all. Which major of each library goes with which release
line is in Library versions.`},{heading:void 0,content:"`@angular/core` requires a specific set of Node versions, and nothing here declares one. So npm has nothing\nto compare against, and a build on an unsupported Node fails **without ever naming Node** as the cause."},{heading:`one-library-escapes-the-lock`,content:"The `postinstall` script re-installs `@sinequa/agent` from a dist-tag, with `--no-save`. The deprecated\n`@sinequa/assistant` is no longer part of it — see\nReintegrate the assistant."},{heading:`one-library-escapes-the-lock`,content:`Consequences worth holding onto:`},{heading:`one-library-escapes-the-lock`,content:"the declared range in `package.json` is **not** the installed version — it was at `4.1.0` while the\nfile said `^4.0.4`;"},{heading:`one-library-escapes-the-lock`,content:"the next `npm ci` will take whatever that tag points at **now**, with neither the lock nor\n`package.json` objecting;"},{heading:`one-library-escapes-the-lock`,content:"**any `npm install --no-save` undoes it**, by re-resolving the tree. That is why the SPFx script\nre-applies the override inside its own npm call — see SharePoint Framework."},{heading:`one-library-is-a-symlink`,content:"`node_modules/@sinequa/atomic` is a symlink to a local checkout, at a **different version** from the one\nthe lock file pins — and the lock does not record it as a link."},{heading:`one-library-is-a-symlink`,content:`Two consequences for anyone verifying anything:`},{heading:`one-library-is-a-symlink`,content:`**a green check locally proves nothing about what CI installs.** Re-verify load-bearing claims against
the tag the lock names.`},{heading:`one-library-is-a-symlink`,content:'**a recursive grep from `node_modules/@sinequa/` does not descend into it.** Anything you conclude is\n"used by nobody" from such a search may be wrong. Name the path through the link explicitly.'},{heading:`one-file-link-and-it-is-fine`,content:"`ngx-sonner` resolves to `shims/ngx-sonner`, a three-file compatibility layer that maps that API onto\n`sonner-a11y` — because `@sinequa/agent` imports `toast` from `ngx-sonner` at the top of its bundle."},{heading:`one-file-link-and-it-is-fine`,content:"The path is inside the repository and the files are committed, so `npm ci` works in CI. See\nNotifications for what the shim actually does."},{heading:`one-file-link-and-it-is-fine`,content:"Changing a dependency from `file:../pkg` to a version range does **not** undo the link: the lock keeps its\nlink entry, and `npm ci` then breaks in CI. Regenerate the lock rather than editing the range."},{heading:`npm-audit-at-zero-and-how-it-is-held-there`,content:`Zero vulnerabilities at every severity, across roughly 755 dependencies. That is maintained by a set of
\`overrides\`, and the security notes document five of them — including one that is **not** a CVE fix but a
deduplication guarantee: a nested copy of the translation library breaks dependency injection.`},{heading:`npm-audit-at-zero-and-how-it-is-held-there`,content:`Three of the eight overrides are documented nowhere. That is a real gap, worth either filling or
deliberately accepting.`},{heading:`npm-audit-at-zero-and-how-it-is-held-there`,content:"It re-resolves everything, drops the `postinstall` pins, and can pull a major that no override anticipates."},{heading:`npm-audit-at-zero-and-how-it-is-held-there`,content:"The security notes also forbid porting a specific set of overrides from a release branch onto `develop`,\nwhere they would become active and force an unvalidated build tool."},{heading:`the-lock-carries-three-platforms-of-native-binaries-on-purpose`,content:`89 Linux-restricted entries, 29 Darwin, 32 Windows. That is deliberate, and it was learned the hard way:
CI's first real run failed on a missing Linux binary that \`npm ci\` had installed cleanly — because the
binary was never in the lock file.`},{heading:`the-lock-carries-three-platforms-of-native-binaries-on-purpose`,content:"A lock regenerated with `node_modules` present captures only the current platform. The only reliable\nrecipe is to remove both `node_modules` and the lock file, then reinstall."},{heading:`two-dead-dependencies`,content:"`zone.js` — the application is zoneless and nothing references it. And two state-management packages\ndeclared and absent from `src/` entirely."},{heading:`pitfalls`,content:`A package was republished under the same version, so the hash in the lock no longer matches.`},{heading:`pitfalls`,content:"Replace the hash by hand. Do **not** run `npm install --package-lock-only` to fix it — that re-resolves\nfar more than the one entry."},{heading:`pitfalls`,content:"The `postinstall` pins were dropped. Re-run `npm install` — or, if you were enabling SPFx, use the npm\nscript rather than installing the package by hand."},{heading:`pitfalls`,content:`The lock was regenerated on one platform. See above.`},{heading:`pitfalls`,content:`The symlinked local checkout is ahead of the pinned version. Check against the tag the lock names before
concluding anything about an API.`},{heading:`whats-next`,content:`Why the symlink makes a local check weaker than it looks.`},{heading:`whats-next`,content:`The release lines these versions track.`},{heading:`whats-next`,content:"The one place that re-applies the `postinstall` pins deliberately."}],headings:[{id:`one-library-escapes-the-lock`,content:`One library escapes the lock`},{id:`one-library-is-a-symlink`,content:`One library is a symlink`},{id:`one-file-link-and-it-is-fine`,content:"One `file:` link, and it is fine"},{id:`npm-audit-at-zero-and-how-it-is-held-there`,content:"`npm audit` at zero, and how it is held there"},{id:`the-lock-carries-three-platforms-of-native-binaries-on-purpose`,content:`The lock carries three platforms of native binaries on purpose`},{id:`two-dead-dependencies`,content:`Two dead dependencies`},{id:`pitfalls`,content:`Pitfalls`},{id:`whats-next`,content:`What's next`}]},o=[{depth:2,url:`#one-library-escapes-the-lock`,title:(0,n.jsx)(n.Fragment,{children:`One library escapes the lock`})},{depth:2,url:`#one-library-is-a-symlink`,title:(0,n.jsx)(n.Fragment,{children:`One library is a symlink`})},{depth:2,url:`#one-file-link-and-it-is-fine`,title:(0,n.jsxs)(n.Fragment,{children:[`One `,(0,n.jsx)(`code`,{children:`file:`}),` link, and it is fine`]})},{depth:2,url:`#npm-audit-at-zero-and-how-it-is-held-there`,title:(0,n.jsxs)(n.Fragment,{children:[(0,n.jsx)(`code`,{children:`npm audit`}),` at zero, and how it is held there`]})},{depth:2,url:`#the-lock-carries-three-platforms-of-native-binaries-on-purpose`,title:(0,n.jsx)(n.Fragment,{children:`The lock carries three platforms of native binaries on purpose`})},{depth:2,url:`#two-dead-dependencies`,title:(0,n.jsx)(n.Fragment,{children:`Two dead dependencies`})},{depth:2,url:`#pitfalls`,title:(0,n.jsx)(n.Fragment,{children:`Pitfalls`})},{depth:2,url:`#whats-next`,title:(0,n.jsx)(n.Fragment,{children:`What's next`})}];function s(e){let t={a:`a`,code:`code`,h2:`h2`,li:`li`,p:`p`,strong:`strong`,ul:`ul`,...e.components},{Accordion:r,Accordions:i,Callout:a,Card:o,Cards:s}=t;return r||l(`Accordion`,!0),i||l(`Accordions`,!0),a||l(`Callout`,!0),o||l(`Card`,!0),s||l(`Cards`,!0),(0,n.jsxs)(n.Fragment,{children:[(0,n.jsxs)(t.p,{children:[`Angular 22, TypeScript 6. Every `,(0,n.jsx)(t.code,{children:`@sinequa/*`}),` dependency is a caret range — `,(0,n.jsx)(t.strong,{children:`none is pinned`}),` — and one of
them is not really governed by the lock file at all. Which major of each library goes with which release
line is in `,(0,n.jsx)(t.a,{href:`/mint/reference/library-versions`,children:`Library versions`}),`.`]}),`
`,(0,n.jsx)(a,{type:`warn`,title:"There is no `engines` field",children:(0,n.jsxs)(t.p,{children:[(0,n.jsx)(t.code,{children:`@angular/core`}),` requires a specific set of Node versions, and nothing here declares one. So npm has nothing
to compare against, and a build on an unsupported Node fails `,(0,n.jsx)(t.strong,{children:`without ever naming Node`}),` as the cause.`]})}),`
`,(0,n.jsx)(t.h2,{id:`one-library-escapes-the-lock`,children:`One library escapes the lock`}),`
`,(0,n.jsxs)(t.p,{children:[`The `,(0,n.jsx)(t.code,{children:`postinstall`}),` script re-installs `,(0,n.jsx)(t.code,{children:`@sinequa/agent`}),` from a dist-tag, with `,(0,n.jsx)(t.code,{children:`--no-save`}),`. The deprecated
`,(0,n.jsx)(t.code,{children:`@sinequa/assistant`}),` is no longer part of it — see
`,(0,n.jsx)(t.a,{href:`/mint/integration/reintegrate-assistant`,children:`Reintegrate the assistant`}),`.`]}),`
`,(0,n.jsx)(t.p,{children:`Consequences worth holding onto:`}),`
`,(0,n.jsxs)(t.ul,{children:[`
`,(0,n.jsxs)(t.li,{children:[`the declared range in `,(0,n.jsx)(t.code,{children:`package.json`}),` is `,(0,n.jsx)(t.strong,{children:`not`}),` the installed version — it was at `,(0,n.jsx)(t.code,{children:`4.1.0`}),` while the
file said `,(0,n.jsx)(t.code,{children:`^4.0.4`}),`;`]}),`
`,(0,n.jsxs)(t.li,{children:[`the next `,(0,n.jsx)(t.code,{children:`npm ci`}),` will take whatever that tag points at `,(0,n.jsx)(t.strong,{children:`now`}),`, with neither the lock nor
`,(0,n.jsx)(t.code,{children:`package.json`}),` objecting;`]}),`
`,(0,n.jsxs)(t.li,{children:[(0,n.jsxs)(t.strong,{children:[`any `,(0,n.jsx)(t.code,{children:`npm install --no-save`}),` undoes it`]}),`, by re-resolving the tree. That is why the SPFx script
re-applies the override inside its own npm call — see `,(0,n.jsx)(t.a,{href:`/mint/integration/spfx`,children:`SharePoint Framework`}),`.`]}),`
`]}),`
`,(0,n.jsx)(t.h2,{id:`one-library-is-a-symlink`,children:`One library is a symlink`}),`
`,(0,n.jsxs)(t.p,{children:[(0,n.jsx)(t.code,{children:`node_modules/@sinequa/atomic`}),` is a symlink to a local checkout, at a `,(0,n.jsx)(t.strong,{children:`different version`}),` from the one
the lock file pins — and the lock does not record it as a link.`]}),`
`,(0,n.jsx)(t.p,{children:`Two consequences for anyone verifying anything:`}),`
`,(0,n.jsxs)(t.ul,{children:[`
`,(0,n.jsxs)(t.li,{children:[(0,n.jsx)(t.strong,{children:`a green check locally proves nothing about what CI installs.`}),` Re-verify load-bearing claims against
the tag the lock names.`]}),`
`,(0,n.jsxs)(t.li,{children:[(0,n.jsxs)(t.strong,{children:[`a recursive grep from `,(0,n.jsx)(t.code,{children:`node_modules/@sinequa/`}),` does not descend into it.`]}),` Anything you conclude is
"used by nobody" from such a search may be wrong. Name the path through the link explicitly.`]}),`
`]}),`
`,(0,n.jsxs)(t.h2,{id:`one-file-link-and-it-is-fine`,children:[`One `,(0,n.jsx)(t.code,{children:`file:`}),` link, and it is fine`]}),`
`,(0,n.jsxs)(t.p,{children:[(0,n.jsx)(t.code,{children:`ngx-sonner`}),` resolves to `,(0,n.jsx)(t.code,{children:`shims/ngx-sonner`}),`, a three-file compatibility layer that maps that API onto
`,(0,n.jsx)(t.code,{children:`sonner-a11y`}),` — because `,(0,n.jsx)(t.code,{children:`@sinequa/agent`}),` imports `,(0,n.jsx)(t.code,{children:`toast`}),` from `,(0,n.jsx)(t.code,{children:`ngx-sonner`}),` at the top of its bundle.`]}),`
`,(0,n.jsxs)(t.p,{children:[`The path is inside the repository and the files are committed, so `,(0,n.jsx)(t.code,{children:`npm ci`}),` works in CI. See
`,(0,n.jsx)(t.a,{href:`/mint/integration/notifications`,children:`Notifications`}),` for what the shim actually does.`]}),`
`,(0,n.jsx)(a,{type:`warn`,title:"A `file:` link survives being pinned to a version",children:(0,n.jsxs)(t.p,{children:[`Changing a dependency from `,(0,n.jsx)(t.code,{children:`file:../pkg`}),` to a version range does `,(0,n.jsx)(t.strong,{children:`not`}),` undo the link: the lock keeps its
link entry, and `,(0,n.jsx)(t.code,{children:`npm ci`}),` then breaks in CI. Regenerate the lock rather than editing the range.`]})}),`
`,(0,n.jsxs)(t.h2,{id:`npm-audit-at-zero-and-how-it-is-held-there`,children:[(0,n.jsx)(t.code,{children:`npm audit`}),` at zero, and how it is held there`]}),`
`,(0,n.jsxs)(t.p,{children:[`Zero vulnerabilities at every severity, across roughly 755 dependencies. That is maintained by a set of
`,(0,n.jsx)(t.code,{children:`overrides`}),`, and the security notes document five of them — including one that is `,(0,n.jsx)(t.strong,{children:`not`}),` a CVE fix but a
deduplication guarantee: a nested copy of the translation library breaks dependency injection.`]}),`
`,(0,n.jsx)(t.p,{children:`Three of the eight overrides are documented nowhere. That is a real gap, worth either filling or
deliberately accepting.`}),`
`,(0,n.jsxs)(a,{type:`warn`,title:"Never run a bare `npm update`",children:[(0,n.jsxs)(t.p,{children:[`It re-resolves everything, drops the `,(0,n.jsx)(t.code,{children:`postinstall`}),` pins, and can pull a major that no override anticipates.`]}),(0,n.jsxs)(t.p,{children:[`The security notes also forbid porting a specific set of overrides from a release branch onto `,(0,n.jsx)(t.code,{children:`develop`}),`,
where they would become active and force an unvalidated build tool.`]})]}),`
`,(0,n.jsx)(t.h2,{id:`the-lock-carries-three-platforms-of-native-binaries-on-purpose`,children:`The lock carries three platforms of native binaries on purpose`}),`
`,(0,n.jsxs)(t.p,{children:[`89 Linux-restricted entries, 29 Darwin, 32 Windows. That is deliberate, and it was learned the hard way:
CI's first real run failed on a missing Linux binary that `,(0,n.jsx)(t.code,{children:`npm ci`}),` had installed cleanly — because the
binary was never in the lock file.`]}),`
`,(0,n.jsx)(a,{type:`warn`,title:`Regenerating the lock on Windows drops the others`,children:(0,n.jsxs)(t.p,{children:[`A lock regenerated with `,(0,n.jsx)(t.code,{children:`node_modules`}),` present captures only the current platform. The only reliable
recipe is to remove both `,(0,n.jsx)(t.code,{children:`node_modules`}),` and the lock file, then reinstall.`]})}),`
`,(0,n.jsx)(t.h2,{id:`two-dead-dependencies`,children:`Two dead dependencies`}),`
`,(0,n.jsxs)(t.p,{children:[(0,n.jsx)(t.code,{children:`zone.js`}),` — the application is zoneless and nothing references it. And two state-management packages
declared and absent from `,(0,n.jsx)(t.code,{children:`src/`}),` entirely.`]}),`
`,(0,n.jsx)(t.h2,{id:`pitfalls`,children:`Pitfalls`}),`
`,(0,n.jsxs)(i,{children:[(0,n.jsxs)(r,{title:"`npm ci` fails with EINTEGRITY on a `@sinequa` package",children:[(0,n.jsx)(t.p,{children:`A package was republished under the same version, so the hash in the lock no longer matches.`}),(0,n.jsxs)(t.p,{children:[`Replace the hash by hand. Do `,(0,n.jsx)(t.strong,{children:`not`}),` run `,(0,n.jsx)(t.code,{children:`npm install --package-lock-only`}),` to fix it — that re-resolves
far more than the one entry.`]})]}),(0,n.jsx)(r,{title:`The agent page breaks on missing exports after an install`,children:(0,n.jsxs)(t.p,{children:[`The `,(0,n.jsx)(t.code,{children:`postinstall`}),` pins were dropped. Re-run `,(0,n.jsx)(t.code,{children:`npm install`}),` — or, if you were enabling SPFx, use the npm
script rather than installing the package by hand.`]})}),(0,n.jsx)(r,{title:`CI fails on a native module that installs fine locally`,children:(0,n.jsx)(t.p,{children:`The lock was regenerated on one platform. See above.`})}),(0,n.jsx)(r,{title:`A symbol is reported missing and the code compiles anyway`,children:(0,n.jsx)(t.p,{children:`The symlinked local checkout is ahead of the pinned version. Check against the tag the lock names before
concluding anything about an API.`})})]}),`
`,(0,n.jsx)(t.h2,{id:`whats-next`,children:`What's next`}),`
`,(0,n.jsxs)(s,{children:[(0,n.jsx)(o,{title:`Verifying a change`,href:`/mint/contributing/verifying-a-change`,children:(0,n.jsx)(t.p,{children:`Why the symlink makes a local check weaker than it looks.`})}),(0,n.jsx)(o,{title:`Branches and releases`,href:`/mint/contributing/branches-and-releases`,children:(0,n.jsx)(t.p,{children:`The release lines these versions track.`})}),(0,n.jsx)(o,{title:`SharePoint Framework`,href:`/mint/integration/spfx`,children:(0,n.jsxs)(t.p,{children:[`The one place that re-applies the `,(0,n.jsx)(t.code,{children:`postinstall`}),` pins deliberately.`]})})]})]})}function c(e={}){let{wrapper:t}=e.components||{};return t?(0,n.jsx)(t,{...e,children:(0,n.jsx)(s,{...e})}):s(e)}function l(e,t){throw Error(`Expected `+(t?`component`:`object`)+" `"+e+"` to be defined: you likely forgot to import, pass, or provide it.")}export{i as _markdown,c as default,r as frontmatter,a as structuredData,o as toc};