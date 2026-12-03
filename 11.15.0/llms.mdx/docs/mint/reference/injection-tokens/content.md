# Injection tokens (/mint/reference/injection-tokens)



Mint configures the library through injection tokens, declared inline in `src/app/app.config.ts`. This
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

<Callout type="warn" title="`ATOMIC_CLIENT` is deliberately not provided">
  The obvious move — provide the client through DI — is the wrong one here, and `app.config.ts` explains
  why at length.

  The library's free functions and `@sinequa/agent` both read the **module-level**
  `globalConfig` object rather than an injected client. That object is live and shared by reference, and the
  default client is built from it. Providing a second client through DI would give the Angular tree one
  configuration and those two consumers another.

  So the configuration path is `setGlobalConfig`, not a provider. Read that comment before changing it.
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
  <Accordion title="`ROUTE_COMPONENTS` is a hard precondition, not a customisation point">
    The comment beside it reads like an option — *use it if you want a different component*. It is not.
    Route building throws outright on an empty list, so clearing it fails the bootstrap. And the search
    component is overwritten unconditionally, so overriding that one entry does nothing.
  </Accordion>

  <Accordion title="The categories of the search field are overridable, and Mint overrides nothing">
    The search field's popup groups its suggestions by category. The order and the icons of those categories come
    from two tokens exported by the library, `SEARCH_BOX_CATEGORIES_SORT` and `SEARCH_BOX_CATEGORY_ICONS`. Mint
    provides neither, so the library's defaults apply; provide them in `app.config.ts` to change the order or the
    icons. (Mint used to carry two local tokens for this, `AUTOCOMPLETE_CATEGORIES_*`, which were not exported.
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
