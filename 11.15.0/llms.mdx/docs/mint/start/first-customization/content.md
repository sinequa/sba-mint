# Your first change (/mint/start/first-customization)



Replacing the logo is a small change on purpose. It is the shortest path through the layering
Mint uses everywhere else: the server proposes, the application falls back, and the templates
read a variable rather than a file.

## Minimal example [#minimal-example]

Three logo files live in `src/assets/logo/`. Point the fallbacks at your own and the interface
changes on the next reload — no server, no administration, no rebuild of anything but the styles.

```css title="src/styles/brand.css"
:root {
  --logo-small-url: url("../assets/logo/my-mark.svg");
  --logo-large-url: url("../assets/logo/my-logo.svg");
  --logo-large-alt-url: url("../assets/logo/my-logo-on-dark.svg");
  --logo-alt-text: "Contoso";
}
```

Three files rather than one, because they are used on two backgrounds: a mark for the collapsed sidebar, a
light-on-dark variant for the expanded sidebar, which is dark in both themes, and a full logo, `--logo-large-url`,
that no screen of Mint draws since the home page swapped it for a greeting — it stays for pages of your own.

<Callout title="Why src/styles/brand.css">
  It is the **last** `@import` in `src/styles.css` — shipped empty, on purpose, as the one file meant
  to be edited for a deployment's own branding. Whatever you declare here wins the cascade over
  Mint's own defaults without needing `!important`, and because Mint never writes to this file, a
  `git pull` from Mint never conflicts with your changes to it. Everything in this guide is written
  into that file, not into `styles.css` itself.
</Callout>

## How it works [#how-it-works]

The variable a template reads is never the one you set. Each is a fallback chain, and that is the
whole mechanism.

```mermaid
flowchart TD
  A["general JSON, in the administration"] --> B["ApplicationService.setGeneralApp() writes --logo-light-* and --logo-dark-* on html"]
  C["src/styles/app-defaults.css — Mint's own --logo-*-url fallbacks"] --> D["--logo-small: var(--logo-light-small, var(--logo-small-url))"]
  Z["src/styles/brand.css — your --logo-*-url, if you set one"] -.overrides.-> C
  B --> D
  D --> E["the template: bg-(image:--logo-small)"]
```

`ApplicationService.setGeneralApp()`, reached from `bootstrapApp()` through
`applicationService.initialize()`, reads the app's `general` configuration and writes the CSS custom
properties onto the `<html>` element: `--logo-light-small`, `--logo-light-large`,
`--logo-light-sidebar`, their three `--logo-dark-*` counterparts, and `--logo-alt-text`. The
declarations in `src/styles/app-defaults.css` are the second half of each chain — Mint's built-in
value, used when the server said nothing — and `src/styles/brand.css`, imported after it, is where
a deployment supplies its own.

So the server wins when it speaks, your `brand.css` is what a fresh instance shows if you set one,
and Mint's own defaults are the last resort. All three are real answers — the first for a deployed
customer instance, the second for the application you are building, the third for a completely
untouched checkout.

<Callout title="Why not edit the token sheets">
  `src/styles/galactik-tokens.css` is a faithful mirror of the galactik design system, and
  `galactik-tokens-dark.css` its dark counterpart. Application values do not go there: an edit is
  lost the next time the mirror is refreshed, and the diff hides what you actually changed.
  Don't edit `src/styles/app-defaults.css` either — it is Mint's own file, not yours, and it changes
  with every release. Everything of yours belongs in `src/styles/brand.css`.
</Callout>

## Recipes [#recipes]

### Change the brand colour [#change-the-brand-colour]

`--bg-primary-base` is the one to reach for: galactik's default scheme uses it for every filled
surface — buttons, a checked switch, a checked checkbox — so a change shows up on every page.

**Two blocks, not one**, and this is the part that catches everyone:

```css title="src/styles/brand.css"
:root {
  --bg-primary-base: var(--sage-600);
}

/* Required. Without it the change reverts in dark mode — see the pitfall below. */
:root.dark {
  --bg-primary-base: var(--sage-500);
}
```

Two values because the dark theme is not a filter over the light one: it assigns each semantic
token its own primitive. `--bg-primary-base` is `--sage-800` in light and `--sage-700` in dark, and
a single override has to answer both questions.

<Callout type="warn" title="A single token only recolours that one state">
  `--bg-primary-base` alone leaves `--bg-primary-hovered`, `-pressed` and every `--font-primary-*` /
  `--stroke-primary-*` pointing at the original sage ramp: hover and pressed states stay teal. For a
  full rebrand, redeclare the whole `--sage-*` ramp (`--sage-50` through `--sage-975`) in
  `brand.css` instead of one semantic token — every state follows in both themes, with no
  `:root.dark` block needed, since the dark sheet only reassigns semantics and never the primitives.
  See [CSS token layers](/mint/reference/css-tokens).
</Callout>

<Callout type="warn" title="Not --bg-accent-base">
  The obvious-looking accent token is a poor demonstration: its only real consumers are the date
  picker's "today" cell and some accents on the `/chat` page — nothing open by default in a fresh
  checkout. Change it and nothing in view moves, which reads as a broken token rather than a
  badly-chosen demo.
</Callout>

### Change the browser tab's title [#change-the-browser-tabs-title]

Two halves, and both are local.

The **page** half comes from this repository: each route's `data.display` is a translation key, and
the pages resolve it through transloco. The **static fallback** is `src/index.html`, whose `<title>`
is what the tab shows before Angular has resolved anything.

`general.name` from the customisation JSON is only a **prefix**: when the app declares one the title
becomes `<name> - <page>`, and when it does not, the page title stands alone. So the server can brand
the tab, and nothing breaks when it says nothing.

## Pitfalls [#pitfalls]

<Accordions>
  <Accordion title="I set the logo and nothing changed in the sidebar">
    Three variables, and the sidebar uses two of them. The expanded sidebar uses `--logo-sidebar`, whose fallback
    is `--logo-large-alt-url` — the light-on-dark variant — because that sidebar is dark in both themes. The
    collapsed sidebar shows `--logo-small`.

    Setting `--logo-large-url` alone therefore changes **nothing** that Mint draws: the home page used to show it,
    and no longer draws a logo at all.
  </Accordion>

  <Accordion title="Nothing changes, and the file path is right">
    The value is a CSS `url()` resolved relative to the stylesheet that declares it. `brand.css` lives
    in `src/styles/`, so `url("../assets/logo/x.svg")` is what reaches `src/assets/logo/x.svg` — a bare
    `./assets/...`, copied from a rule that used to live in `styles.css` itself, resolves one directory
    too shallow. A leading slash instead points at the served root, which is a different place again and
    usually empty in development.

    The other half of this: an SVG that fails to load leaves the element blank rather than showing a
    broken-image marker, because these are `content:` and `background-image:` values, not `<img
    src>`. So a wrong path looks like a variable that had no effect.
  </Accordion>

  <Accordion title="A colour I set is right in light mode and reverts in dark">
    Not a primitive-versus-literal problem — a **specificity** one, and pointing at a primitive does
    not help.

    `galactik-tokens-dark.css` reassigns *semantic* tokens to other primitives and never touches the
    primitives themselves, and it does so under `:root.dark`. That selector is specificity (0,2,0),
    deliberately, so that it wins over the light values whatever the injection order — including over
    `brand.css`, even though it is imported later. A `:root { … }` override in `brand.css` is (0,1,0),
    so in dark mode the dark sheet still wins and your value disappears — whether you wrote
    `var(--sage-600)` or `#0f766e`.

    The fix is to write both blocks, `:root` and `:root.dark`, as the recipe above does. Preferring a
    primitive over a literal remains good practice for consistency with the palette, but it is not what
    makes an override survive the theme.
  </Accordion>

  <Accordion title="An inverted surface comes out light on light">
    A different trap, and a real one. `--font-neutral-black` and `--font-neutral-white` mean "the black
    text colour" and "the white text colour", and galactik lightens **both** in dark mode — so using
    them as a pair gives light text on a light ground.

    For a surface that has to invert, `--font-primary-dark` with `--bg-neutral-white` is the pair that
    actually does: roughly 11:1 in light and 10:1 in dark.
  </Accordion>
</Accordions>

## What's next [#whats-next]

<Cards>
  <Card title="Filters and facets" href="/mint/search/filters-and-facets">
    The first customisation most integrations really need: which columns the user can narrow by.
  </Card>

  <Card title="Glossary" href="/mint/start/glossary">
    The terms this documentation uses that belong to Mint rather than to the platform.
  </Card>
</Cards>
