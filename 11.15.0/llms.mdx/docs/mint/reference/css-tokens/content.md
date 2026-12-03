# CSS token layers (/mint/reference/css-tokens)



Mint's styling is CSS custom properties, in layered sheets. Only one of them is yours.

<Callout type="warn" title="If you are looking for `src/themes/`, it does not exist">
  Neither does `src/theme.css`. Both were removed, and any copy you find outside `src/styles/` is not
  imported — editing one produces no effect at all, which is a confusing afternoon.

  The live entry point is `src/styles.css`, and the token sheets it imports from `src/styles/`.
</Callout>

## The layers [#the-layers]

| Layer                         | Where                                                                  | What it holds                                                                                                                                                                                                                                                                                                                                                                                    | Yours?                                                                                                                    |
| ----------------------------- | ---------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------- |
| **1 — design system mirror**  | `src/styles/galactik-tokens.css`, and `…-dark.css` for the dark values | Primitives (twelve colour ramps), semantics (`--font-*`, `--bg-*`, `--stroke-*`, `--layer-*`), metrics (`--spacing-*`, `--radius-*`, `--size-*`, `--icon-*`, `--shadow-*`)                                                                                                                                                                                                                       | **No.** It is a faithful mirror of the design system. Rebrand by reassigning the primitives or the semantics in layer 2b. |
| **2a — application defaults** | `src/styles/app-defaults.css`                                          | Mint's own answers to what layer 1 does not cover: the sidebar and tooltip pairs, which must adjust rather than invert in dark mode; the `--history-panel-*` tokens of the panel beside the sidebar; the logo fallback chain; the home page's greeting tokens; and two gap-filler tokens the agent library expects but the design system does not publish (`--sage-975`, `--bg-success-lighter`) | **No.** Maintained by Mint. Your overrides go in 2b.                                                                      |
| **2b — brand overrides**      | `src/styles/brand.css`                                                 | Empty by default. The **last** `@import` in `src/styles.css` — whatever you redeclare here wins the cascade over every sheet above it, without needing `!important`                                                                                                                                                                                                                              | **Yes. This is the override surface.**                                                                                    |
| **3 — library bridges**       | `src/styles/agent-theme.css`, `src/styles/sonner-tokens.css`           | `--agt-*` gating for the agent, `--sonner-*` for the toasts                                                                                                                                                                                                                                                                                                                                      | Only when retheming that one library.                                                                                     |

<Callout type="warn" title="No alias layer — you override semantic tokens directly">
  There is no third alias like `--primary` or `--background` sitting between layer 1's `--bg-primary-base`
  and your brand. Components read the design-system tokens straight, so that is what layer 2b redeclares —
  usually the whole primitive ramp a semantic family derives from (`--sage-*` for "primary"), rather than one
  semantic token at a time.
</Callout>

Redeclaring a **primitive ramp** in layer 2b needs no second `.dark` block: the dark sheet only reassigns
*semantic* tokens to other primitives, never the primitives themselves, so both themes read your new ramp
with a single declaration. The sidebar and tooltip in layer 2a are the exception — they intentionally break
from the semantic pattern, so they declare an explicit `:root`/`.dark` pair each. Reproduce that same shape
in layer 2b if you need to override them.

## Dark mode [#dark-mode]

The dark values are a separate sheet that restates the tokens under `:root.dark` — deliberately
`:root.dark` rather than `.dark`, for the specificity: `(0,2,0)` beats a bare class, which several
libraries need it to.

<Callout title="The `light-dark()` workaround, and what replaced it">
  There is **no `light-dark()` in Mint's own stylesheets**. The Chrome bug that motivated the old
  workaround is no longer the reason for anything here — but the *shape* of that workaround is now the
  norm at design-system scale: light values stated directly on `:root`, dark values restated explicitly.

  Where `light-dark()` still matters is **inbound**. The agent library uses about twenty of them,
  including on the host of its settings modal. So Mint declares `color-scheme: light` on `:root` and
  `dark` on `.dark` purely so those resolve to the right branch — without it, every one of them falls back
  to light.
</Callout>

## Tokens written at runtime [#tokens-written-at-runtime]

The logo tokens are not in any stylesheet. `--logo-alt-text` and `--logo-{light,dark}-{small,large,sidebar}`
are written onto `<html>` from the `general` admin JSON, after a successful authenticated
initialisation. `src/styles/app-defaults.css` declares the built-in fallbacks they are read through, and
`src/styles/brand.css` is where a deployment overrides them.

Two consequences: the client's logos **never appear on the login page or the error page**, because
initialisation has not completed there; and `--logo-alt-text` is written unconditionally, so with a
`general` object that has neither `logo.alt` nor `name` it is the string `undefined`. Mint does not read
it any more: the logos are named in the templates, from `logo.alt`, then `general.name`, then the `logoAlt` translation (see
[Branding](/mint/customize/branding)), because a text after the slash of a CSS `content` overrides
`aria-label`.

<Callout type="warn" title="The library's theme engine is not Mint's mechanism">
  `@sinequa/atomic-angular` ships a complete theme system — `THEMES`, `ThemeStore`,
  `ThemeProviderDirective`, `ThemeSelectorComponent`, `processCssVars`, `themeColorsToCssVariables` and
  four more exports.

  **Mint uses none of them.** Zero references across the whole application. Theming here is CSS tokens
  plus a `.dark` class on `<html>`, and nothing else. Say so before someone spends a day on the wrong API.
</Callout>

## Pitfalls [#pitfalls]

<Accordions>
  <Accordion title="A token works on /chat and is transparent everywhere else">
    `--color-background`, `--color-foreground`, `--color-muted-foreground` and their neighbours exist **only**
    inside the agent bridge, behind a gate that is opened by a class added to `<html>` on the chat route. Off
    that route the declaration is invalid and resolves to nothing.

    Observable: a `bg-background` element renders transparent, with page content scrolling visibly
    underneath it. Use a layer-1 semantic token — `var(--bg-neutral-white)` — not the agent's `--color-*` twin.
  </Accordion>

  <Accordion title="Dark mode flashes white during startup">
    Nothing sets `.dark` before first paint. The class is applied after `bootstrapApplication` resolves,
    which waits on the whole authenticated initialisation — configuration, sign-in, application fetch, user
    settings.

    So a user on the dark theme sees a white page for the length of that round trip, then a hard switch.
    Fixing it means an inline script in `index.html`, before Angular.
  </Accordion>

  <Accordion title="Two tokens in layer 2a look like leftovers and are not">
    `--sage-975` and `--bg-success-lighter` are referenced by the agent library and **absent from the design
    system**. They are declared in `src/styles/app-defaults.css` to fill that gap. Removing them leaves the
    agent's settings modal with a transparent background. If you redefine the `--sage-*` ramp in `brand.css`,
    include a `--sage-975` of your own — `galactik-tokens-dark.css` also reads it, for `--bg-primary-lightest`.
  </Accordion>

  <Accordion title="Toasts ignore your classes entirely">
    The toast library renders into a **shadow root**, so no class from the page reaches it. The only channel
    is the `--sonner-*` custom properties, set on the toaster host — which is why that bridge exists and why
    it has no dark block: every value already points at a semantic token.
  </Accordion>
</Accordions>

## What's next [#whats-next]

<Cards>
  <Card title="Admin JSON files" href="/mint/reference/admin-json-files">
    Where the `general.logo` values that become `--logo-*` are edited.
  </Card>

  <Card title="Injection tokens" href="/mint/reference/injection-tokens">
    The other configuration surface, in code rather than CSS.
  </Card>
</Cards>
