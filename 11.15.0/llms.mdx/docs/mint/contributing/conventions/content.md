# Conventions (/mint/contributing/conventions)



These are the conventions the code follows, measured rather than aspired to. Where a habit is residual
rather than current, this page says so.

## Signals, and how little RxJS is left [#signals-and-how-little-rxjs-is-left]

The counts are lopsided enough to be a rule rather than a preference: 130 `computed`, 71 `signal`, 59
`input`, 52 `effect`, 21 `viewChild`, 19 `output`.

Against that: **zero** `@Output`, `@ViewChild`, `@HostListener`, `@HostBinding`, `BehaviorSubject` and
`| async`. And **zero lifecycle hooks** — no `ngOnInit`, no `ngOnDestroy`, anywhere in `src/`.

What is left of the old style is two files: one `@Input` and one `Subject`. RxJS survives where it belongs
— sixteen `.subscribe` calls against twenty `takeUntilDestroyed`, all of it interop with library
observables.

## Zoneless [#zoneless]

`provideZonelessChangeDetection()`, and the polyfills file contains a single line that has nothing to do
with Zone.js. `zone.js` is still declared as a dependency and referenced nowhere — a dead entry.

<Callout title="`OnPush` is a vestige here, not a convention">
  It appears in seven of the forty-nine components. Under zoneless change detection it no longer buys
  anything, so do not add it for consistency — and do not remove the existing ones as cleanup either.
</Callout>

## The shape of a component [#the-shape-of-a-component]

<TypeTable
  type="{
  &#x22;Inline templates&#x22;: {
    type: &#x22;37 of 49&#x22;,
    description:
      &#x22;And no separate .html file has been added since June. The thirteen that exist are frozen; write new components with an inline template.&#x22;
  },
  &#x22;No styles block&#x22;: {
    type: &#x22;43 of 49&#x22;,
    description: &#x22;Tailwind only. A styles block is the exception and wants a reason.&#x22;
  },
  standalone: {
    type: &#x22;explicit in 6&#x22;,
    description: &#x22;The rest rely on the default. Do not add it.&#x22;
  },
  &#x22;File naming&#x22;: {
    type: &#x22;bare names&#x22;,
    description:
      &#x22;52 of 85 files carry no suffix. The .component.ts ones all date from before February and none has been added since — the suffix is now reserved for cross-cutting roles: .layout, .providers, .page, .dialog, .directive, .service, .pipe.&#x22;
  }
}"
/>

## Static attribute bindings [#static-attribute-bindings]

Write `variant="ghost"`, not `[variant]="'ghost'"`. Verified: the codebase has **one** real violation.

The nineteen other matches are legitimate and worth recognising, so nobody "fixes" them: an
`[attr.x]="'key' | transloco"` needs the binding syntax, because there is an expression on the right.

## Icons, and the one system that renders [#icons-and-the-one-system-that-renders]

There is **no `fa-` class in any template**, and FontAwesome is not a declared dependency. Every icon
rendered comes from an SVG component in `@sinequa/galactik`.

The FontAwesome bundle is nevertheless still vendored and still imported, into a `vendor` CSS layer — which
is why icon *fonts* work while the text font does not. That layer's position is load-bearing; see
[Theming](/mint/core/theming).

## galactik, not `@sinequa/ui` [#galactik-not-sinequaui]

The migration is done: Mint imports every component and icon from galactik, and nothing from
`@sinequa/ui`. Keep it that way.

<Callout type="info" title="The package may still be installed">
  `@sinequa/agent`, installed by the postinstall, still references `@sinequa/ui` in its type declarations,
  so the package can remain in `node_modules`. That is a dependency of the agent library, not something
  Mint uses.

  Nothing enforces the rule either: there is no restricted-import rule anywhere. It is a discipline.
</Callout>

## Internationalisation [#internationalisation]

`| transloco` appears 204 times across 35 files; the structural directive form is used nowhere. Scopes are
declared per component in its providers.

<Callout type="warn" title="Use `selectTranslate`, not the signal helper">
  Five files carry this reasoning in a comment, which says how often it bites: the signal helper captures the
  **active** scope, so called from a component that provides its own it resolves the key in the wrong
  namespace and returns the key itself.
</Callout>

## The design-system document is not ours [#the-design-system-document-is-not-ours]

`DESIGN_SYSTEM.md` at the root is a **copy** of galactik's own, and an outdated one — it is missing several
components the library now exports, its relative links point into galactik's tree, and its icon guidance
describes galactik's *sources* rather than the published package.

Read the upstream file instead. The companion FontAwesome note is likewise historical: it describes fifty
icons used through CSS classes, and the count in this codebase is zero.

## What's next [#whats-next]

<Cards>
  <Card title="Lint and format" href="/mint/contributing/lint-and-format">
    What is actually enforced, and where.
  </Card>

  <Card title="Project structure" href="/mint/contributing/project-structure">
    Where these components live and which way they may import.
  </Card>

  <Card title="Accessibility" href="/mint/contributing/accessibility">
    The idioms that are not negotiable.
  </Card>
</Cards>
