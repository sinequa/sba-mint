# Project structure (/mint/contributing/project-structure)



## The shape of it [#the-shape-of-it]

<Files>
  <Folder name="src">
    <Folder name="app">
      <File name="the application shell: routes, pages, app.config.ts" />
    </Folder>

    <Folder name="components">
      <File name="the shared library — preview, cards, widgets, search, sidebar groups" />
    </Folder>

    <Folder name="config">
      <File name="providers, interceptors, the reuse strategy, SPFx, Transloco" />
    </Folder>

    <Folder name="composables">
      <File name="injectXxx functions, callable in an injection context" />
    </Folder>

    <Folder name="styles">
      <File name="the token sheets and library bridges" />
    </Folder>

    <File name="registry, services, pipes, utils, environments, assets" />
  </Folder>
</Files>

## `src/app`, and the name it used to have [#srcapp-and-the-name-it-used-to-have]

You will find `app2&#x60; in older commits, comments and branches. It was a transition name: the folder
arrived as &#x2A;"the new app that will replace the previous one"*, beside the original `src/app`. That legacy
application was **deleted** — forty-nine files — when the Angular 22 work merged, and the folder has since
been renamed back to `app`.

<Callout type="warn" title="On a release branch, `src/app` means the opposite">
  This is the trap the rename creates, and it matters for every backport.

  The release branches still carry **both** folders: there, `src/app` is the **legacy** application and
  `src/app2` is the new one. Here, `src/app` **is** the new one.

  So the same path names opposite things depending on the branch. That — rather than the old name — is the
  mechanical reason a fix does not cherry-pick: on the release side the same change often has to be applied
  to both folders, and to one here.
</Callout>

## Which way the dependencies point [#which-way-the-dependencies-point]

`src/components` is the shared library; `src/app/components` holds **two** files, both specific to the
shell.

The rule is one-directional and measured: &#x2A;*twenty-six imports from `app` into `components`, none the
other way.** And it is encoded in `tsconfig.json` — the path aliases `@components`, `@config`, `@pipes`,
`@registry`, `@services` and `@utils` cover exactly the shared layer. There is deliberately &#x2A;*no alias for
the application layer or for `composables`**, which is why pages reach sideways with relative paths.

## Conventions worth knowing per folder [#conventions-worth-knowing-per-folder]

<TypeTable
  type="{
  composables: {
    type: &#x22;injectXxx&#x22;,
    description:
      &#x22;Functions callable in an injection context. Its README records the rejection of an abstract base class, with four reasons — worth reading before proposing one again.&#x22;
  },
  registry: {
    type: &#x22;document types&#x22;,
    description:
      &#x22;Maps a document format to the components that render it. A linear find with a default entry, and the lookup is an EXACT match — despite a comment asking for the array to be sorted by specificity, which has no effect.&#x22;
  },
  &#x22;styles vs css-overrides&#x22;: {
    type: &#x22;both live&#x22;,
    description: &#x22;styles/ holds the token sheets, library bridges, Mint's own defaults (app-defaults.css) and the brand override entry point (brand.css, always the last import); css-overrides/ holds per-library patches. Both are imported by src/styles.css, which has no CSS rules of its own beyond those imports.&#x22;
  }
}"
/>

## Three declared things that do not work [#three-declared-things-that-do-not-work]

<Accordions>
  <Accordion title="`ng lint` cannot run">
    The target is in `angular.json` and its builder is in neither `package.json` nor `node_modules`. Running
    it reports that it cannot find the builder's package. Linting is the pre-commit hook's job — see
    [Lint and format](/mint/contributing/lint-and-format).
  </Accordion>

  <Accordion title="There is no `test` target, and no tests">
    Zero spec files. `npm test` cannot work, and the spec tsconfig is a leftover. See
    [Verifying a change](/mint/contributing/verifying-a-change) for what to do instead.
  </Accordion>

  <Accordion title="`ng build --configuration insight` fails">
    That configuration replaces the environment with a file that does not exist, and its serve counterpart
    names a proxy configuration that does not exist either. Advertised in `angular.json`, not usable.
  </Accordion>
</Accordions>

<Callout type="warn" title="One file that looks like the startup path and is not">
  `src/config/bootstrap-new-app.ts` is exported and imported by nobody. It duplicates the entry point's
  logic and has since **diverged** from it — it redirects to a different static page.

  Fixing a startup problem there produces no change at runtime.
</Callout>

## Comments that no longer hold [#comments-that-no-longer-hold]

Worth knowing before trusting one, since they are otherwise a good source in this repository:

* the composables README says they are shared &#x2A;"between `src/app` and `src/app2`"* — there is only one
  application folder now;
* one composable's header still speaks of &#x2A;"app1 (legacy) and app2 (future)"*;
* the root README describes Angular 20, an `/app` folder for business logic, and a route file at a path
  that no longer exists.

## What's next [#whats-next]

<Cards>
  <Card title="Conventions" href="/mint/contributing/conventions">
    The idioms these folders actually follow.
  </Card>

  <Card title="Verifying a change" href="/mint/contributing/verifying-a-change">
    What to run, given the three broken things above.
  </Card>

  <Card title="Configuration and state" href="/mint/core/configuration">
    Where state lives — which is not in `src/` at all.
  </Card>
</Cards>
