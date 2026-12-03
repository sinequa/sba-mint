import{r as e}from"./rolldown-runtime-XKyaHtl9.js";import{t}from"./jsx-runtime-LKYXHABd.js";var n=e(t()),r={title:`Injection tokens`,description:`The tokens Mint sets and how each differs from its default, the ones worth overriding in your own application, and three that nothing injects.`,icon:`Plug`},i=`

Mint configures the library through injection tokens, declared inline in \`src/app/app.config.ts\`. This
page is not the full list — it is the part where Mint's value **differs from the default**, plus what is
worth overriding yourself.

## Where Mint departs from the defaults [#where-mint-departs-from-the-defaults]

Everything else Mint provides matches the token's own factory, so it tells you nothing.

<TypeTable
  type="{
  HIGHLIGHTS: {
    type: &#x22;PreviewHighlight[]&#x22;,
    default: &#x22;5 entries&#x22;,
    description:
      &#x22;Mint declares seven, adding money and entity12. The default has company, geo, person, extractslocations and matchlocations.&#x22;
  },
  PREVIEW_CONFIG: {
    type: &#x22;{ allowWorker: boolean }&#x22;,
    default: &#x22;{ allowWorker: false }&#x22;,
    description:
      &#x22;Mint turns the worker on. Its entire effect is which of two message action strings is posted to the iframe — see the iframe protocol page.&#x22;
  },
  FILTERS_BREAKPOINT: {
    type: &#x22;number&#x22;,
    default: &#x22;5&#x22;,
    description: &#x22;Mint allows 10 filter buttons in the bar before the rest collapse into the more menu.&#x22;
  },
  RouteReuseStrategy: {
    type: &#x22;Angular&#x22;,
    default: &#x22;destroy on leave&#x22;,
    description: &#x22;Replaced by CustomReuseStrategy, which keeps a route alive when its data declares reuse.&#x22;
  },
  ROUTE_COMPONENTS: {
    type: &#x22;RouteComponent[]&#x22;,
    default: &#x22;[]&#x22;,
    description:
      &#x22;Mint registers the search layout and the search-all page. Not optional despite reading like it — see the pitfalls.&#x22;
  }
}"
/>

## Worth overriding in your own application [#worth-overriding-in-your-own-application]

Three tokens Mint leaves at the default that an integrator has a real reason to change.

<TypeTable
  type="{
  NON_SEARCHABLE_COLUMNS: {
    type: &#x22;string[]&#x22;,
    default: '[&#x22;concepts&#x22;, &#x22;size&#x22;]',
    description:
      &#x22;Columns whose facet never gets a search field, whatever the filters JSON says. Extend it for any column where a search box answers nothing useful.&#x22;
  },
  FILTER_DATE_ALLOW_CUSTOM_RANGE: {
    type: &#x22;boolean&#x22;,
    default: &#x22;true&#x22;,
    description: &#x22;Whether a date facet offers a custom range in addition to its preset periods.&#x22;
  },
  COMPONENTS_FOR_DOCUMENT_TYPE: {
    type: &#x22;a function&#x22;,
    default: &#x22;none — mandatory&#x22;,
    description:
      &#x22;How a document type maps to the components that render it. Mint provides its own registry; replacing that function is the supported way to render a new document type.&#x22;
  }
}"
/>

<Callout type="warn" title="\`ATOMIC_CLIENT\` is deliberately not provided">
  The obvious move — provide the client through DI — is the wrong one here, and \`app.config.ts\` explains
  why at length.

  The library's free functions and \`@sinequa/agent\` both read the **module-level**
  \`globalConfig\` object rather than an injected client. That object is live and shared by reference, and the
  default client is built from it. Providing a second client through DI would give the Angular tree one
  configuration and those two consumers another.

  So the configuration path is \`setGlobalConfig\`, not a provider. Read that comment before changing it.
</Callout>

## Declared and injected by nobody [#declared-and-injected-by-nobody]

<TypeTable
  type="{
  AGGREGATIONS_NAMES: {
    type: &#x22;deprecated, but it has a factory&#x22;,
    description:
      &#x22;So it resolves — it is simply injected by nobody, anywhere. Worse than merely dead: app.config.ts carries a commented-out provider for it, which is dead documentation inviting you to override a token that has no reader.&#x22;
  },
  APP_FEATURES: {
    type: &#x22;deprecated, and no factory at all&#x22;,
    description: &#x22;No factory and no injector. Injecting it would throw.&#x22;
  },
  &#x22;DRAWER_COMPONENT, DRAWER_STACK_MAX_COUNT&#x22;: {
    type: &#x22;irrelevant here, and a trap if you change that&#x22;,
    description:
      &#x22;Read only by a drawer-stack component Mint never renders — so dead for Mint, not dead in the library. And DRAWER_COMPONENT has no factory while that component injects it unconditionally: rendering a drawer stack without providing it throws a NullInjectorError.&#x22;
  }
}"
/>

## Pitfalls [#pitfalls]

<Accordions>
  <Accordion title="\`ROUTE_COMPONENTS\` is a hard precondition, not a customisation point">
    The comment beside it reads like an option — *use it if you want a different component*. It is not.
    Route building throws outright on an empty list, so clearing it fails the bootstrap. And the search
    component is overwritten unconditionally, so overriding that one entry does nothing.
  </Accordion>

  <Accordion title="The categories of the search field are overridable, and Mint overrides nothing">
    The search field's popup groups its suggestions by category. The order and the icons of those categories come
    from two tokens exported by the library, \`SEARCH_BOX_CATEGORIES_SORT\` and \`SEARCH_BOX_CATEGORY_ICONS\`. Mint
    provides neither, so the library's defaults apply; provide them in \`app.config.ts\` to change the order or the
    icons. (Mint used to carry two local tokens for this, \`AUTOCOMPLETE_CATEGORIES_*\`, which were not exported.
    They went with its own autocomplete component.)
  </Accordion>
</Accordions>

## What's next [#whats-next]

<Cards>
  <Card title="Environment keys" href="/mint/reference/environment-keys">
    The other half of the configuration surface, and the fallbacks that make most of it optional.
  </Card>

  <Card title="Admin JSON files" href="/mint/reference/admin-json-files">
    What can be changed without a rebuild at all.
  </Card>
</Cards>
`,a={contents:[{heading:void 0,content:`Mint configures the library through injection tokens, declared inline in \`src/app/app.config.ts\`. This
page is not the full list — it is the part where Mint's value **differs from the default**, plus what is
worth overriding yourself.`},{heading:`where-mint-departs-from-the-defaults`,content:`Everything else Mint provides matches the token's own factory, so it tells you nothing.`},{heading:`where-mint-departs-from-the-defaults`,content:`<TypeTable
  type="{
  HIGHLIGHTS: {
    type: &#x22;PreviewHighlight[]&#x22;,
    default: &#x22;5 entries&#x22;,
    description:
      &#x22;Mint declares seven, adding money and entity12. The default has company, geo, person, extractslocations and matchlocations.&#x22;
  },
  PREVIEW_CONFIG: {
    type: &#x22;{ allowWorker: boolean }&#x22;,
    default: &#x22;{ allowWorker: false }&#x22;,
    description:
      &#x22;Mint turns the worker on. Its entire effect is which of two message action strings is posted to the iframe — see the iframe protocol page.&#x22;
  },
  FILTERS_BREAKPOINT: {
    type: &#x22;number&#x22;,
    default: &#x22;5&#x22;,
    description: &#x22;Mint allows 10 filter buttons in the bar before the rest collapse into the more menu.&#x22;
  },
  RouteReuseStrategy: {
    type: &#x22;Angular&#x22;,
    default: &#x22;destroy on leave&#x22;,
    description: &#x22;Replaced by CustomReuseStrategy, which keeps a route alive when its data declares reuse.&#x22;
  },
  ROUTE_COMPONENTS: {
    type: &#x22;RouteComponent[]&#x22;,
    default: &#x22;[]&#x22;,
    description:
      &#x22;Mint registers the search layout and the search-all page. Not optional despite reading like it — see the pitfalls.&#x22;
  }
}"
/>`},{heading:`worth-overriding-in-your-own-application`,content:`Three tokens Mint leaves at the default that an integrator has a real reason to change.`},{heading:`worth-overriding-in-your-own-application`,content:`<TypeTable
  type="{
  NON_SEARCHABLE_COLUMNS: {
    type: &#x22;string[]&#x22;,
    default: '[&#x22;concepts&#x22;, &#x22;size&#x22;]',
    description:
      &#x22;Columns whose facet never gets a search field, whatever the filters JSON says. Extend it for any column where a search box answers nothing useful.&#x22;
  },
  FILTER_DATE_ALLOW_CUSTOM_RANGE: {
    type: &#x22;boolean&#x22;,
    default: &#x22;true&#x22;,
    description: &#x22;Whether a date facet offers a custom range in addition to its preset periods.&#x22;
  },
  COMPONENTS_FOR_DOCUMENT_TYPE: {
    type: &#x22;a function&#x22;,
    default: &#x22;none — mandatory&#x22;,
    description:
      &#x22;How a document type maps to the components that render it. Mint provides its own registry; replacing that function is the supported way to render a new document type.&#x22;
  }
}"
/>`},{heading:`worth-overriding-in-your-own-application`,content:"The obvious move — provide the client through DI — is the wrong one here, and `app.config.ts` explains\nwhy at length."},{heading:`worth-overriding-in-your-own-application`,content:"The library's free functions and `@sinequa/agent` both read the **module-level**\n`globalConfig` object rather than an injected client. That object is live and shared by reference, and the\ndefault client is built from it. Providing a second client through DI would give the Angular tree one\nconfiguration and those two consumers another."},{heading:`worth-overriding-in-your-own-application`,content:"So the configuration path is `setGlobalConfig`, not a provider. Read that comment before changing it."},{heading:`declared-and-injected-by-nobody`,content:`<TypeTable
  type="{
  AGGREGATIONS_NAMES: {
    type: &#x22;deprecated, but it has a factory&#x22;,
    description:
      &#x22;So it resolves — it is simply injected by nobody, anywhere. Worse than merely dead: app.config.ts carries a commented-out provider for it, which is dead documentation inviting you to override a token that has no reader.&#x22;
  },
  APP_FEATURES: {
    type: &#x22;deprecated, and no factory at all&#x22;,
    description: &#x22;No factory and no injector. Injecting it would throw.&#x22;
  },
  &#x22;DRAWER_COMPONENT, DRAWER_STACK_MAX_COUNT&#x22;: {
    type: &#x22;irrelevant here, and a trap if you change that&#x22;,
    description:
      &#x22;Read only by a drawer-stack component Mint never renders — so dead for Mint, not dead in the library. And DRAWER_COMPONENT has no factory while that component injects it unconditionally: rendering a drawer stack without providing it throws a NullInjectorError.&#x22;
  }
}"
/>`},{heading:`pitfalls`,content:`The comment beside it reads like an option — *use it if you want a different component*. It is not.
Route building throws outright on an empty list, so clearing it fails the bootstrap. And the search
component is overwritten unconditionally, so overriding that one entry does nothing.`},{heading:`pitfalls`,content:"The search field's popup groups its suggestions by category. The order and the icons of those categories come\nfrom two tokens exported by the library, `SEARCH_BOX_CATEGORIES_SORT` and `SEARCH_BOX_CATEGORY_ICONS`. Mint\nprovides neither, so the library's defaults apply; provide them in `app.config.ts` to change the order or the\nicons. (Mint used to carry two local tokens for this, `AUTOCOMPLETE_CATEGORIES_*`, which were not exported.\nThey went with its own autocomplete component.)"},{heading:`whats-next`,content:`The other half of the configuration surface, and the fallbacks that make most of it optional.`},{heading:`whats-next`,content:`What can be changed without a rebuild at all.`}],headings:[{id:`where-mint-departs-from-the-defaults`,content:`Where Mint departs from the defaults`},{id:`worth-overriding-in-your-own-application`,content:`Worth overriding in your own application`},{id:`declared-and-injected-by-nobody`,content:`Declared and injected by nobody`},{id:`pitfalls`,content:`Pitfalls`},{id:`whats-next`,content:`What's next`}]},o=[{depth:2,url:`#where-mint-departs-from-the-defaults`,title:(0,n.jsx)(n.Fragment,{children:`Where Mint departs from the defaults`})},{depth:2,url:`#worth-overriding-in-your-own-application`,title:(0,n.jsx)(n.Fragment,{children:`Worth overriding in your own application`})},{depth:2,url:`#declared-and-injected-by-nobody`,title:(0,n.jsx)(n.Fragment,{children:`Declared and injected by nobody`})},{depth:2,url:`#pitfalls`,title:(0,n.jsx)(n.Fragment,{children:`Pitfalls`})},{depth:2,url:`#whats-next`,title:(0,n.jsx)(n.Fragment,{children:`What's next`})}];function s(e){let t={code:`code`,em:`em`,h2:`h2`,p:`p`,strong:`strong`,...e.components},{Accordion:r,Accordions:i,Callout:a,Card:o,Cards:s,TypeTable:c}=t;return r||l(`Accordion`,!0),i||l(`Accordions`,!0),a||l(`Callout`,!0),o||l(`Card`,!0),s||l(`Cards`,!0),c||l(`TypeTable`,!0),(0,n.jsxs)(n.Fragment,{children:[(0,n.jsxs)(t.p,{children:[`Mint configures the library through injection tokens, declared inline in `,(0,n.jsx)(t.code,{children:`src/app/app.config.ts`}),`. This
page is not the full list — it is the part where Mint's value `,(0,n.jsx)(t.strong,{children:`differs from the default`}),`, plus what is
worth overriding yourself.`]}),`
`,(0,n.jsx)(t.h2,{id:`where-mint-departs-from-the-defaults`,children:`Where Mint departs from the defaults`}),`
`,(0,n.jsx)(t.p,{children:`Everything else Mint provides matches the token's own factory, so it tells you nothing.`}),`
`,(0,n.jsx)(c,{type:{HIGHLIGHTS:{type:`PreviewHighlight[]`,default:`5 entries`,description:`Mint declares seven, adding money and entity12. The default has company, geo, person, extractslocations and matchlocations.`},PREVIEW_CONFIG:{type:`{ allowWorker: boolean }`,default:`{ allowWorker: false }`,description:`Mint turns the worker on. Its entire effect is which of two message action strings is posted to the iframe — see the iframe protocol page.`},FILTERS_BREAKPOINT:{type:`number`,default:`5`,description:`Mint allows 10 filter buttons in the bar before the rest collapse into the more menu.`},RouteReuseStrategy:{type:`Angular`,default:`destroy on leave`,description:`Replaced by CustomReuseStrategy, which keeps a route alive when its data declares reuse.`},ROUTE_COMPONENTS:{type:`RouteComponent[]`,default:`[]`,description:`Mint registers the search layout and the search-all page. Not optional despite reading like it — see the pitfalls.`}}}),`
`,(0,n.jsx)(t.h2,{id:`worth-overriding-in-your-own-application`,children:`Worth overriding in your own application`}),`
`,(0,n.jsx)(t.p,{children:`Three tokens Mint leaves at the default that an integrator has a real reason to change.`}),`
`,(0,n.jsx)(c,{type:{NON_SEARCHABLE_COLUMNS:{type:`string[]`,default:`["concepts", "size"]`,description:`Columns whose facet never gets a search field, whatever the filters JSON says. Extend it for any column where a search box answers nothing useful.`},FILTER_DATE_ALLOW_CUSTOM_RANGE:{type:`boolean`,default:`true`,description:`Whether a date facet offers a custom range in addition to its preset periods.`},COMPONENTS_FOR_DOCUMENT_TYPE:{type:`a function`,default:`none — mandatory`,description:`How a document type maps to the components that render it. Mint provides its own registry; replacing that function is the supported way to render a new document type.`}}}),`
`,(0,n.jsxs)(a,{type:`warn`,title:"`ATOMIC_CLIENT` is deliberately not provided",children:[(0,n.jsxs)(t.p,{children:[`The obvious move — provide the client through DI — is the wrong one here, and `,(0,n.jsx)(t.code,{children:`app.config.ts`}),` explains
why at length.`]}),(0,n.jsxs)(t.p,{children:[`The library's free functions and `,(0,n.jsx)(t.code,{children:`@sinequa/agent`}),` both read the `,(0,n.jsx)(t.strong,{children:`module-level`}),`
`,(0,n.jsx)(t.code,{children:`globalConfig`}),` object rather than an injected client. That object is live and shared by reference, and the
default client is built from it. Providing a second client through DI would give the Angular tree one
configuration and those two consumers another.`]}),(0,n.jsxs)(t.p,{children:[`So the configuration path is `,(0,n.jsx)(t.code,{children:`setGlobalConfig`}),`, not a provider. Read that comment before changing it.`]})]}),`
`,(0,n.jsx)(t.h2,{id:`declared-and-injected-by-nobody`,children:`Declared and injected by nobody`}),`
`,(0,n.jsx)(c,{type:{AGGREGATIONS_NAMES:{type:`deprecated, but it has a factory`,description:`So it resolves — it is simply injected by nobody, anywhere. Worse than merely dead: app.config.ts carries a commented-out provider for it, which is dead documentation inviting you to override a token that has no reader.`},APP_FEATURES:{type:`deprecated, and no factory at all`,description:`No factory and no injector. Injecting it would throw.`},"DRAWER_COMPONENT, DRAWER_STACK_MAX_COUNT":{type:`irrelevant here, and a trap if you change that`,description:`Read only by a drawer-stack component Mint never renders — so dead for Mint, not dead in the library. And DRAWER_COMPONENT has no factory while that component injects it unconditionally: rendering a drawer stack without providing it throws a NullInjectorError.`}}}),`
`,(0,n.jsx)(t.h2,{id:`pitfalls`,children:`Pitfalls`}),`
`,(0,n.jsxs)(i,{children:[(0,n.jsx)(r,{title:"`ROUTE_COMPONENTS` is a hard precondition, not a customisation point",children:(0,n.jsxs)(t.p,{children:[`The comment beside it reads like an option — `,(0,n.jsx)(t.em,{children:`use it if you want a different component`}),`. It is not.
Route building throws outright on an empty list, so clearing it fails the bootstrap. And the search
component is overwritten unconditionally, so overriding that one entry does nothing.`]})}),(0,n.jsx)(r,{title:`The categories of the search field are overridable, and Mint overrides nothing`,children:(0,n.jsxs)(t.p,{children:[`The search field's popup groups its suggestions by category. The order and the icons of those categories come
from two tokens exported by the library, `,(0,n.jsx)(t.code,{children:`SEARCH_BOX_CATEGORIES_SORT`}),` and `,(0,n.jsx)(t.code,{children:`SEARCH_BOX_CATEGORY_ICONS`}),`. Mint
provides neither, so the library's defaults apply; provide them in `,(0,n.jsx)(t.code,{children:`app.config.ts`}),` to change the order or the
icons. (Mint used to carry two local tokens for this, `,(0,n.jsx)(t.code,{children:`AUTOCOMPLETE_CATEGORIES_*`}),`, which were not exported.
They went with its own autocomplete component.)`]})})]}),`
`,(0,n.jsx)(t.h2,{id:`whats-next`,children:`What's next`}),`
`,(0,n.jsxs)(s,{children:[(0,n.jsx)(o,{title:`Environment keys`,href:`/mint/reference/environment-keys`,children:(0,n.jsx)(t.p,{children:`The other half of the configuration surface, and the fallbacks that make most of it optional.`})}),(0,n.jsx)(o,{title:`Admin JSON files`,href:`/mint/reference/admin-json-files`,children:(0,n.jsx)(t.p,{children:`What can be changed without a rebuild at all.`})})]})]})}function c(e={}){let{wrapper:t}=e.components||{};return t?(0,n.jsx)(t,{...e,children:(0,n.jsx)(s,{...e})}):s(e)}function l(e,t){throw Error(`Expected `+(t?`component`:`object`)+" `"+e+"` to be defined: you likely forgot to import, pass, or provide it.")}export{i as _markdown,c as default,r as frontmatter,a as structuredData,o as toc};