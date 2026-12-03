import{r as e}from"./rolldown-runtime-XKyaHtl9.js";import{t}from"./jsx-runtime-LKYXHABd.js";var n=e(t()),r={title:`Conventions`,description:`The idioms this codebase actually follows — signals throughout, zoneless, inline templates, static attribute bindings — and the galactik migration that cannot be completed from here.`,icon:`Ruler`},i=`

These are the conventions the code follows, measured rather than aspired to. Where a habit is residual
rather than current, this page says so.

## Signals, and how little RxJS is left [#signals-and-how-little-rxjs-is-left]

The counts are lopsided enough to be a rule rather than a preference: 130 \`computed\`, 71 \`signal\`, 59
\`input\`, 52 \`effect\`, 21 \`viewChild\`, 19 \`output\`.

Against that: **zero** \`@Output\`, \`@ViewChild\`, \`@HostListener\`, \`@HostBinding\`, \`BehaviorSubject\` and
\`| async\`. And **zero lifecycle hooks** — no \`ngOnInit\`, no \`ngOnDestroy\`, anywhere in \`src/\`.

What is left of the old style is two files: one \`@Input\` and one \`Subject\`. RxJS survives where it belongs
— sixteen \`.subscribe\` calls against twenty \`takeUntilDestroyed\`, all of it interop with library
observables.

## Zoneless [#zoneless]

\`provideZonelessChangeDetection()\`, and the polyfills file contains a single line that has nothing to do
with Zone.js. \`zone.js\` is still declared as a dependency and referenced nowhere — a dead entry.

<Callout title="\`OnPush\` is a vestige here, not a convention">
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

Write \`variant="ghost"\`, not \`[variant]="'ghost'"\`. Verified: the codebase has **one** real violation.

The nineteen other matches are legitimate and worth recognising, so nobody "fixes" them: an
\`[attr.x]="'key' | transloco"\` needs the binding syntax, because there is an expression on the right.

## Icons, and the one system that renders [#icons-and-the-one-system-that-renders]

There is **no \`fa-\` class in any template**, and FontAwesome is not a declared dependency. Every icon
rendered comes from an SVG component in \`@sinequa/galactik\`.

The FontAwesome bundle is nevertheless still vendored and still imported, into a \`vendor\` CSS layer — which
is why icon *fonts* work while the text font does not. That layer's position is load-bearing; see
[Theming](/mint/core/theming).

## galactik, not \`@sinequa/ui\` [#galactik-not-sinequaui]

The migration is done: Mint imports every component and icon from galactik, and nothing from
\`@sinequa/ui\`. Keep it that way.

<Callout type="info" title="The package may still be installed">
  \`@sinequa/agent\`, installed by the postinstall, still references \`@sinequa/ui\` in its type declarations,
  so the package can remain in \`node_modules\`. That is a dependency of the agent library, not something
  Mint uses.

  Nothing enforces the rule either: there is no restricted-import rule anywhere. It is a discipline.
</Callout>

## Internationalisation [#internationalisation]

\`| transloco\` appears 204 times across 35 files; the structural directive form is used nowhere. Scopes are
declared per component in its providers.

<Callout type="warn" title="Use \`selectTranslate\`, not the signal helper">
  Five files carry this reasoning in a comment, which says how often it bites: the signal helper captures the
  **active** scope, so called from a component that provides its own it resolves the key in the wrong
  namespace and returns the key itself.
</Callout>

## The design-system document is not ours [#the-design-system-document-is-not-ours]

\`DESIGN_SYSTEM.md\` at the root is a **copy** of galactik's own, and an outdated one — it is missing several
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
`,a={contents:[{heading:void 0,content:`These are the conventions the code follows, measured rather than aspired to. Where a habit is residual
rather than current, this page says so.`},{heading:`signals-and-how-little-rxjs-is-left`,content:"The counts are lopsided enough to be a rule rather than a preference: 130 `computed`, 71 `signal`, 59\n`input`, 52 `effect`, 21 `viewChild`, 19 `output`."},{heading:`signals-and-how-little-rxjs-is-left`,content:"Against that: **zero** `@Output`, `@ViewChild`, `@HostListener`, `@HostBinding`, `BehaviorSubject` and\n`| async`. And **zero lifecycle hooks** — no `ngOnInit`, no `ngOnDestroy`, anywhere in `src/`."},{heading:`signals-and-how-little-rxjs-is-left`,content:"What is left of the old style is two files: one `@Input` and one `Subject`. RxJS survives where it belongs\n— sixteen `.subscribe` calls against twenty `takeUntilDestroyed`, all of it interop with library\nobservables."},{heading:`zoneless`,content:"`provideZonelessChangeDetection()`, and the polyfills file contains a single line that has nothing to do\nwith Zone.js. `zone.js` is still declared as a dependency and referenced nowhere — a dead entry."},{heading:`zoneless`,content:`It appears in seven of the forty-nine components. Under zoneless change detection it no longer buys
anything, so do not add it for consistency — and do not remove the existing ones as cleanup either.`},{heading:`the-shape-of-a-component`,content:`<TypeTable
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
/>`},{heading:`static-attribute-bindings`,content:'Write `variant="ghost"`, not `[variant]="\'ghost\'"`. Verified: the codebase has **one** real violation.'},{heading:`static-attribute-bindings`,content:`The nineteen other matches are legitimate and worth recognising, so nobody "fixes" them: an
\`[attr.x]="'key' | transloco"\` needs the binding syntax, because there is an expression on the right.`},{heading:`icons-and-the-one-system-that-renders`,content:"There is **no `fa-` class in any template**, and FontAwesome is not a declared dependency. Every icon\nrendered comes from an SVG component in `@sinequa/galactik`."},{heading:`icons-and-the-one-system-that-renders`,content:`The FontAwesome bundle is nevertheless still vendored and still imported, into a \`vendor\` CSS layer — which
is why icon *fonts* work while the text font does not. That layer's position is load-bearing; see
Theming.`},{heading:`galactik-not-sinequaui`,content:"The migration is done: Mint imports every component and icon from galactik, and nothing from\n`@sinequa/ui`. Keep it that way."},{heading:`galactik-not-sinequaui`,content:"`@sinequa/agent`, installed by the postinstall, still references `@sinequa/ui` in its type declarations,\nso the package can remain in `node_modules`. That is a dependency of the agent library, not something\nMint uses."},{heading:`galactik-not-sinequaui`,content:`Nothing enforces the rule either: there is no restricted-import rule anywhere. It is a discipline.`},{heading:`internationalisation`,content:"`| transloco` appears 204 times across 35 files; the structural directive form is used nowhere. Scopes are\ndeclared per component in its providers."},{heading:`internationalisation`,content:`Five files carry this reasoning in a comment, which says how often it bites: the signal helper captures the
**active** scope, so called from a component that provides its own it resolves the key in the wrong
namespace and returns the key itself.`},{heading:`the-design-system-document-is-not-ours`,content:`\`DESIGN_SYSTEM.md\` at the root is a **copy** of galactik's own, and an outdated one — it is missing several
components the library now exports, its relative links point into galactik's tree, and its icon guidance
describes galactik's *sources* rather than the published package.`},{heading:`the-design-system-document-is-not-ours`,content:`Read the upstream file instead. The companion FontAwesome note is likewise historical: it describes fifty
icons used through CSS classes, and the count in this codebase is zero.`},{heading:`whats-next`,content:`What is actually enforced, and where.`},{heading:`whats-next`,content:`Where these components live and which way they may import.`},{heading:`whats-next`,content:`The idioms that are not negotiable.`}],headings:[{id:`signals-and-how-little-rxjs-is-left`,content:`Signals, and how little RxJS is left`},{id:`zoneless`,content:`Zoneless`},{id:`the-shape-of-a-component`,content:`The shape of a component`},{id:`static-attribute-bindings`,content:`Static attribute bindings`},{id:`icons-and-the-one-system-that-renders`,content:`Icons, and the one system that renders`},{id:`galactik-not-sinequaui`,content:"galactik, not `@sinequa/ui`"},{id:`internationalisation`,content:`Internationalisation`},{id:`the-design-system-document-is-not-ours`,content:`The design-system document is not ours`},{id:`whats-next`,content:`What's next`}]},o=[{depth:2,url:`#signals-and-how-little-rxjs-is-left`,title:(0,n.jsx)(n.Fragment,{children:`Signals, and how little RxJS is left`})},{depth:2,url:`#zoneless`,title:(0,n.jsx)(n.Fragment,{children:`Zoneless`})},{depth:2,url:`#the-shape-of-a-component`,title:(0,n.jsx)(n.Fragment,{children:`The shape of a component`})},{depth:2,url:`#static-attribute-bindings`,title:(0,n.jsx)(n.Fragment,{children:`Static attribute bindings`})},{depth:2,url:`#icons-and-the-one-system-that-renders`,title:(0,n.jsx)(n.Fragment,{children:`Icons, and the one system that renders`})},{depth:2,url:`#galactik-not-sinequaui`,title:(0,n.jsxs)(n.Fragment,{children:[`galactik, not `,(0,n.jsx)(`code`,{children:`@sinequa/ui`})]})},{depth:2,url:`#internationalisation`,title:(0,n.jsx)(n.Fragment,{children:`Internationalisation`})},{depth:2,url:`#the-design-system-document-is-not-ours`,title:(0,n.jsx)(n.Fragment,{children:`The design-system document is not ours`})},{depth:2,url:`#whats-next`,title:(0,n.jsx)(n.Fragment,{children:`What's next`})}];function s(e){let t={a:`a`,code:`code`,em:`em`,h2:`h2`,p:`p`,strong:`strong`,...e.components},{Callout:r,Card:i,Cards:a,TypeTable:o}=t;return r||l(`Callout`,!0),i||l(`Card`,!0),a||l(`Cards`,!0),o||l(`TypeTable`,!0),(0,n.jsxs)(n.Fragment,{children:[(0,n.jsx)(t.p,{children:`These are the conventions the code follows, measured rather than aspired to. Where a habit is residual
rather than current, this page says so.`}),`
`,(0,n.jsx)(t.h2,{id:`signals-and-how-little-rxjs-is-left`,children:`Signals, and how little RxJS is left`}),`
`,(0,n.jsxs)(t.p,{children:[`The counts are lopsided enough to be a rule rather than a preference: 130 `,(0,n.jsx)(t.code,{children:`computed`}),`, 71 `,(0,n.jsx)(t.code,{children:`signal`}),`, 59
`,(0,n.jsx)(t.code,{children:`input`}),`, 52 `,(0,n.jsx)(t.code,{children:`effect`}),`, 21 `,(0,n.jsx)(t.code,{children:`viewChild`}),`, 19 `,(0,n.jsx)(t.code,{children:`output`}),`.`]}),`
`,(0,n.jsxs)(t.p,{children:[`Against that: `,(0,n.jsx)(t.strong,{children:`zero`}),` `,(0,n.jsx)(t.code,{children:`@Output`}),`, `,(0,n.jsx)(t.code,{children:`@ViewChild`}),`, `,(0,n.jsx)(t.code,{children:`@HostListener`}),`, `,(0,n.jsx)(t.code,{children:`@HostBinding`}),`, `,(0,n.jsx)(t.code,{children:`BehaviorSubject`}),` and
`,(0,n.jsx)(t.code,{children:`| async`}),`. And `,(0,n.jsx)(t.strong,{children:`zero lifecycle hooks`}),` — no `,(0,n.jsx)(t.code,{children:`ngOnInit`}),`, no `,(0,n.jsx)(t.code,{children:`ngOnDestroy`}),`, anywhere in `,(0,n.jsx)(t.code,{children:`src/`}),`.`]}),`
`,(0,n.jsxs)(t.p,{children:[`What is left of the old style is two files: one `,(0,n.jsx)(t.code,{children:`@Input`}),` and one `,(0,n.jsx)(t.code,{children:`Subject`}),`. RxJS survives where it belongs
— sixteen `,(0,n.jsx)(t.code,{children:`.subscribe`}),` calls against twenty `,(0,n.jsx)(t.code,{children:`takeUntilDestroyed`}),`, all of it interop with library
observables.`]}),`
`,(0,n.jsx)(t.h2,{id:`zoneless`,children:`Zoneless`}),`
`,(0,n.jsxs)(t.p,{children:[(0,n.jsx)(t.code,{children:`provideZonelessChangeDetection()`}),`, and the polyfills file contains a single line that has nothing to do
with Zone.js. `,(0,n.jsx)(t.code,{children:`zone.js`}),` is still declared as a dependency and referenced nowhere — a dead entry.`]}),`
`,(0,n.jsx)(r,{title:"`OnPush` is a vestige here, not a convention",children:(0,n.jsx)(t.p,{children:`It appears in seven of the forty-nine components. Under zoneless change detection it no longer buys
anything, so do not add it for consistency — and do not remove the existing ones as cleanup either.`})}),`
`,(0,n.jsx)(t.h2,{id:`the-shape-of-a-component`,children:`The shape of a component`}),`
`,(0,n.jsx)(o,{type:{"Inline templates":{type:`37 of 49`,description:`And no separate .html file has been added since June. The thirteen that exist are frozen; write new components with an inline template.`},"No styles block":{type:`43 of 49`,description:`Tailwind only. A styles block is the exception and wants a reason.`},standalone:{type:`explicit in 6`,description:`The rest rely on the default. Do not add it.`},"File naming":{type:`bare names`,description:`52 of 85 files carry no suffix. The .component.ts ones all date from before February and none has been added since — the suffix is now reserved for cross-cutting roles: .layout, .providers, .page, .dialog, .directive, .service, .pipe.`}}}),`
`,(0,n.jsx)(t.h2,{id:`static-attribute-bindings`,children:`Static attribute bindings`}),`
`,(0,n.jsxs)(t.p,{children:[`Write `,(0,n.jsx)(t.code,{children:`variant="ghost"`}),`, not `,(0,n.jsx)(t.code,{children:`[variant]="'ghost'"`}),`. Verified: the codebase has `,(0,n.jsx)(t.strong,{children:`one`}),` real violation.`]}),`
`,(0,n.jsxs)(t.p,{children:[`The nineteen other matches are legitimate and worth recognising, so nobody "fixes" them: an
`,(0,n.jsx)(t.code,{children:`[attr.x]="'key' | transloco"`}),` needs the binding syntax, because there is an expression on the right.`]}),`
`,(0,n.jsx)(t.h2,{id:`icons-and-the-one-system-that-renders`,children:`Icons, and the one system that renders`}),`
`,(0,n.jsxs)(t.p,{children:[`There is `,(0,n.jsxs)(t.strong,{children:[`no `,(0,n.jsx)(t.code,{children:`fa-`}),` class in any template`]}),`, and FontAwesome is not a declared dependency. Every icon
rendered comes from an SVG component in `,(0,n.jsx)(t.code,{children:`@sinequa/galactik`}),`.`]}),`
`,(0,n.jsxs)(t.p,{children:[`The FontAwesome bundle is nevertheless still vendored and still imported, into a `,(0,n.jsx)(t.code,{children:`vendor`}),` CSS layer — which
is why icon `,(0,n.jsx)(t.em,{children:`fonts`}),` work while the text font does not. That layer's position is load-bearing; see
`,(0,n.jsx)(t.a,{href:`/mint/core/theming`,children:`Theming`}),`.`]}),`
`,(0,n.jsxs)(t.h2,{id:`galactik-not-sinequaui`,children:[`galactik, not `,(0,n.jsx)(t.code,{children:`@sinequa/ui`})]}),`
`,(0,n.jsxs)(t.p,{children:[`The migration is done: Mint imports every component and icon from galactik, and nothing from
`,(0,n.jsx)(t.code,{children:`@sinequa/ui`}),`. Keep it that way.`]}),`
`,(0,n.jsxs)(r,{type:`info`,title:`The package may still be installed`,children:[(0,n.jsxs)(t.p,{children:[(0,n.jsx)(t.code,{children:`@sinequa/agent`}),`, installed by the postinstall, still references `,(0,n.jsx)(t.code,{children:`@sinequa/ui`}),` in its type declarations,
so the package can remain in `,(0,n.jsx)(t.code,{children:`node_modules`}),`. That is a dependency of the agent library, not something
Mint uses.`]}),(0,n.jsx)(t.p,{children:`Nothing enforces the rule either: there is no restricted-import rule anywhere. It is a discipline.`})]}),`
`,(0,n.jsx)(t.h2,{id:`internationalisation`,children:`Internationalisation`}),`
`,(0,n.jsxs)(t.p,{children:[(0,n.jsx)(t.code,{children:`| transloco`}),` appears 204 times across 35 files; the structural directive form is used nowhere. Scopes are
declared per component in its providers.`]}),`
`,(0,n.jsx)(r,{type:`warn`,title:"Use `selectTranslate`, not the signal helper",children:(0,n.jsxs)(t.p,{children:[`Five files carry this reasoning in a comment, which says how often it bites: the signal helper captures the
`,(0,n.jsx)(t.strong,{children:`active`}),` scope, so called from a component that provides its own it resolves the key in the wrong
namespace and returns the key itself.`]})}),`
`,(0,n.jsx)(t.h2,{id:`the-design-system-document-is-not-ours`,children:`The design-system document is not ours`}),`
`,(0,n.jsxs)(t.p,{children:[(0,n.jsx)(t.code,{children:`DESIGN_SYSTEM.md`}),` at the root is a `,(0,n.jsx)(t.strong,{children:`copy`}),` of galactik's own, and an outdated one — it is missing several
components the library now exports, its relative links point into galactik's tree, and its icon guidance
describes galactik's `,(0,n.jsx)(t.em,{children:`sources`}),` rather than the published package.`]}),`
`,(0,n.jsx)(t.p,{children:`Read the upstream file instead. The companion FontAwesome note is likewise historical: it describes fifty
icons used through CSS classes, and the count in this codebase is zero.`}),`
`,(0,n.jsx)(t.h2,{id:`whats-next`,children:`What's next`}),`
`,(0,n.jsxs)(a,{children:[(0,n.jsx)(i,{title:`Lint and format`,href:`/mint/contributing/lint-and-format`,children:(0,n.jsx)(t.p,{children:`What is actually enforced, and where.`})}),(0,n.jsx)(i,{title:`Project structure`,href:`/mint/contributing/project-structure`,children:(0,n.jsx)(t.p,{children:`Where these components live and which way they may import.`})}),(0,n.jsx)(i,{title:`Accessibility`,href:`/mint/contributing/accessibility`,children:(0,n.jsx)(t.p,{children:`The idioms that are not negotiable.`})})]})]})}function c(e={}){let{wrapper:t}=e.components||{};return t?(0,n.jsx)(t,{...e,children:(0,n.jsx)(s,{...e})}):s(e)}function l(e,t){throw Error(`Expected `+(t?`component`:`object`)+" `"+e+"` to be defined: you likely forgot to import, pass, or provide it.")}export{i as _markdown,c as default,r as frontmatter,a as structuredData,o as toc};