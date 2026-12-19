# Theming (/mint/core/theming)



The interesting problem here is not light and dark. It is that Mint consumes **two libraries with
two different theming contracts**, has to satisfy both at once, and can only run **one** Tailwind
pass to do it.

<Callout title="Mint does not use the library's theme engine">
  `@sinequa/atomic-angular` ships a complete one — `THEMES`, `ThemeStore`, `ThemeProviderDirective`,
  `ThemeSelectorComponent`, `processCssVars`, and four more exports. &#x2A;*Mint references none of them.**

  Theming here is CSS custom properties plus a `.dark` class on `<html>`. Nothing else. Stated up front
  because the library's API is the first thing anyone finds.
</Callout>

## Why one Tailwind pass [#why-one-tailwind-pass]

The obvious way to theme a library differently on one route is a second Tailwind bundle scoped to it.
That was tried, and it does not work: &#x2A;*two bundles collide in `@layer utilities`.**

The second bundle's `.hidden` outranked the first bundle's `.md:block`, and the sidebar disappeared. Layer
order is global; two passes cannot both own `utilities`.

So the constraint is: one pass, one set of utility classes, for everything.

## The gate [#the-gate]

Which forces the per-route difference down to **values** rather than rules. Every token in the agent
bridge is written as:

```css title="src/styles/agent-theme.css"
--color-background: var(--agt-gate, var(--bg-neutral-white));
```

`:root` sets `--agt-gate` to an **empty** value, so `var()` substitutes nothing, the declaration is
invalid, and it is dropped. On the chat route a class on `<html>` sets it to `initial` — guaranteed
invalid inside a `var()` — so the fallback applies.

The rules exist everywhere; only their values are gated.

<Callout type="warn" title="`@theme static` is load-bearing">
  The bridge declares its tokens in a `@theme static` block, not a plain one. The libraries read some
  variables as raw `var(--color-focus)` inside their own code, which Tailwind cannot detect — and would
  therefore tree-shake away.
</Callout>

## The two contracts [#the-two-contracts]

<TypeTable
  type="{
  &#x22;@sinequa/agent&#x22;: {
    type: &#x22;--color-* through the gate&#x22;,
    description:
      &#x22;Its own demo's theme.css is the reference shape. Mint reimplements it against galactik tokens, gated to the chat route, and imports the library's utilities.css for the handful of classes it defines itself.&#x22;
  },
  &#x22;sonner-a11y&#x22;: {
    type: &#x22;--sonner-* on the toaster host&#x22;,
    description:
      &#x22;The toasts render inside a shadow root, so no class from the page reaches them. Custom properties inherit through it; classes do not. Hence a token bridge and no dark block — every value already points at a semantic token.&#x22;
  }
}"
/>

The agent library also uses about twenty `light-dark()` functions, including on the host of its settings
modal. Mint declares `color-scheme: light` on `:root` and `dark` on `.dark` purely so those resolve to
the right branch — without it, every one falls back to light.

## Where `.dark` comes from [#where-dark-comes-from]

Four live writers: once after bootstrap, a reactive effect in the shell, a `prefers-color-scheme`
listener that only acts in system mode, and the user's own choice in the account menu. Persisted through
the user settings.

The effect rather than the one-shot is deliberate: a sign-out followed by a sign-in never reloads the
page, so a one-shot would leave the previous user's theme in place.

## Pitfalls [#pitfalls]

<Accordions>
  <Accordion title="Dark mode flashes white during startup">
    Nothing sets `.dark` before first paint, and the body's background token resolves to the light value. The
    class arrives only after `bootstrapApplication` resolves — which waits on the whole authenticated
    startup.

    So a dark-theme user sees a white page for the length of that round trip, then a hard switch. Fixing it
    means an inline script in `index.html`, before Angular.
  </Accordion>

  <Accordion title="A class works on the chat route and renders transparent everywhere else">
    The gate. `bg-background`, `text-foreground` and `text-muted-foreground` resolve to nothing off that
    route, because their tokens live only in the gated bridge.

    Observable and currently live in four places, including the mobile header — which is `fixed` and
    therefore lets page content scroll visibly underneath it. Use the design-system semantic token,
    `var(--bg-neutral-white)`, not the agent's `--color-*` twin.
  </Accordion>

  <Accordion title="Two tokens in the application layer look like leftovers">
    `--sage-975` and `--bg-success-lighter` are referenced by the agent library and **absent from the design
    system**. They are declared in `src/styles/app-defaults.css` to fill that gap. Removing them leaves the
    agent's settings modal with a transparent background.
  </Accordion>

  <Accordion title="Text renders in the system font, never in the intended one">
    There is no `@font-face` for the **text family** on the live path. The body rule and the design system's
    `--family-base` both name Hanken Grotesk, and galactik reads that token — but the only place it is
    actually declared is the stylesheet of the static error pages, which the application never loads.

    The font files themselves **are** in the repository and **are** shipped by the build. What is missing is
    only the rule that loads them. (FontAwesome, by contrast, brings its own `@font-face` rules through the
    vendor layer, which is why icons work and text does not.)
  </Accordion>

  <Accordion title="A label disappears into its own background in dark mode">
    A pair of semantic tokens that each lighten independently — a "black text" token and a "white surface"
    token both moving toward light. For an inverted surface, pair a light-on-dark font token with a white
    background token instead of relying on the default pair.
  </Accordion>

  <Accordion title="A second layer-order declaration is a latent trap">
    The entry point declares six layers before any import; the design-system sheet redeclares four, without
    `vendor` or `agent`. The first declaration wins, so it is a no-op today.

    The day import order changes and that sheet comes first, `vendor` would be appended **after**
    `utilities`, FontAwesome would outrank the utilities again, and a `sr-only @min-xl:not-sr-only` label
    would stay invisible at every width — which is exactly the bug the entry point's comment describes as
    solved.
  </Accordion>
</Accordions>

## What's next [#whats-next]

<Cards>
  <Card title="CSS token layers" href="/mint/reference/css-tokens">
    The layered sheets, and which one you override.
  </Card>

  <Card title="Branding" href="/mint/customize/branding">
    What can be rebranded without a rebuild, and what cannot.
  </Card>

  <Card title="Errors" href="/mint/core/errors">
    The toasts whose colours depend on that token bridge.
  </Card>
</Cards>
