# Branding (/mint/customize/branding)



Branding splits cleanly. &#x2A;*Logos and the window title come from the administration.** Colours, radii,
spacing, fonts and the sidebar come from the stylesheets, and need a rebuild.

## Without a rebuild [#without-a-rebuild]

```json title="general customisation JSON"
{
  "name": "Acme Knowledge",
  "logo": {
    "alt": "Acme",
    "light": { "small": "/logo-sm.svg", "large": "/logo.svg", "sidebar": "/logo-side.svg" },
    "dark": { "small": "/logo-sm-dark.svg", "large": "/logo-dark.svg", "sidebar": "/logo-side-dark.svg" }
  }
}
```

Those values are written onto `<html>` as custom properties at startup, and the stylesheets read them
through built-in fallbacks. Three sizes, two themes, plus the alt text.

Not every size is drawn by Mint's own screens any more. The sidebar uses `sidebar` (expanded) and `small`
(collapsed). `large` was the logo of the home page, which now shows a greeting instead (see
[With a rebuild](#with-a-rebuild)): the value is still written to `--logo-large`, and nothing in Mint reads it.
Keep setting it if a page of your own needs it.

### The text of the logos [#the-text-of-the-logos]

The company logo is drawn in the sidebar, as the large image when it is expanded and as the small mark
when it is collapsed, and it is **one piece of information, so it carries one name**. The image exposes that
name, written as `alt` and as `aria-label`:

1. **`logo.alt`** from the `general` JSON above, when it is set, used as it is. This is the way to
   rename the logo for a client, without a rebuild.
2. Otherwise &#x2A;*`general.name`**, phrased as `Logo <name>` (`Logo Acme Knowledge`) through the
   `logoAltNamed` translation, so that the image reads as a logo and not as a bare brand name. It is the
   same fallback the library applies to `--logo-alt-text`.
3. Otherwise the **`logoAlt` translation**, plain `Logo`.

A deployment that ships its own translation files can change the wording of 2 and 3, per language: both
keys are in the application's own root files — see [Translations](/mint/customize/translations).

Where the JSON becomes a custom property: `ApplicationService.setGeneralApp()` in
`@sinequa/atomic-angular` (`services/application.service.ts`) writes `--logo-alt-text` from
`general.logo.alt`, or else `general.name`. Mint no longer reads that property: it reads the same two
values from the store, because a text after the slash of a CSS `content` overrides `aria-label`.

Set `logo.alt` to the name of the client's brand (`"Acme"`) when `name` is a product title that does not
read well after "Logo"; avoid describing the image ("blue square with a flame").

The small logo shown when the sidebar is collapsed is **decorative** (`aria-hidden`): its name is
carried by the large logo of the expanded state, and the button that expands the sidebar is the
informative element there. It takes no text.

<Callout type="info" title="The text lives in the template, not in the CSS">
  Do not put an alternative after the slash of a `content` declaration (`content: url(…) / "text"`) to name
  a logo. That text replaces the element and &#x2A;*overrides `aria-label`**, so both images used to be announced
  as the bare name `Sinequa` whatever their `alt` said. The `content` rules of the logos now carry the
  picture only.
</Callout>

`name` does **not** appear in the interface. It is the prefix of the browser title —
`Acme Knowledge - Search` — applied by each page layout. Without it the title is the page name alone,
`Search`; the static title in `index.html` only survives until the first page sets one.

<Callout type="warn" title="An empty string does not clear a logo, and the alt text is the exception">
  Each of the six **logo URLs** is written only when its key is non-empty, so setting one to `""` leaves
  the built-in Sinequa fallback in place rather than removing it. To hide a logo you need CSS, not the JSON.

  `--logo-alt-text` does **not** get that guard: it is written unconditionally, as `alt` or else `name`. It
  is no longer what names the logos (see above), so a `general` object with neither `alt` nor `name` can
  only leave this custom property as the literal `undefined`, which nothing in Mint reads.
</Callout>

<Callout type="warn" title="The client's logos never appear before sign-in">
  They are read during the authenticated initialisation, so the login page and the error page always show
  the built-in defaults. Branding cannot be verified from the login screen.
</Callout>

## With a rebuild [#with-a-rebuild]

<TypeTable
  type="{
  &#x22;Palette, radii, spacing, shadows&#x22;: {
    type: &#x22;the token sheets&#x22;,
    description:
      &#x22;src/styles/galactik-tokens.css for the light values and its dark twin for the rest. They mirror the design system — rebrand in src/styles/brand.css, by reassigning the primitives or the semantic tokens, rather than editing the mirror.&#x22;
  },
  &#x22;The home page&#x22;: {
    type: &#x22;src/styles/tokens/app-defaults.css, or brand.css&#x22;,
    description:
      &#x22;The greeting rises into place when the page opens (not under reduced motion). It reads --home-greeting-size and paints the name with a gradient from --home-greeting-from to --home-greeting-to. The company logo is not drawn on this page.&#x22;
  },
  &#x22;The history panel&#x22;: {
    type: &#x22;src/styles/tokens/app-defaults.css&#x22;,
    description:
      &#x22;Fourteen --history-panel-* tokens (background, text, muted text, icon, hover, active, the All / Favorites track, the favorite star, the delete button). Like the sidebar it sits next to, it is dark in both themes, so they are declared once and not restated in the dark block.&#x22;
  },
  &#x22;The sidebar&#x22;: {
    type: &#x22;src/styles/app-defaults.css&#x22;,
    description: &#x22;It is dark in both themes, by design. Its twelve tokens are declared there, nine of them restated in the dark block — override the same shape in src/styles/brand.css to rebrand it.&#x22;
  },
  Fonts: {
    type: &#x22;the files are shipped, the rule is missing&#x22;,
    description:
      &#x22;The .ttf files are in src/assets/fonts and the build copies them. What does not exist on the live path is an @font-face rule for them: the body rule and the design system both name Hanken Grotesk, and the only place it is declared is the stylesheet of the static error pages.&#x22;
  },
  &#x22;A theme selector&#x22;: {
    type: &#x22;not wired&#x22;,
    description:
      &#x22;The library ships one, along with a theme store and a palette format. Mint references none of it. Light and dark are a class on <html>, persisted through the user settings.&#x22;
  }
}"
/>

## Pitfalls [#pitfalls]

<Accordions>
  <Accordion title="Text renders in the system font">
    The font files are shipped; the `@font-face` rule that would load them is not on the live path. The
    family is named in three places, and the only place it is declared is the stylesheet of the static error pages.

    FontAwesome is the counter-example, and the reason this is easy to misdiagnose: it brings its own
    `@font-face` rules through the vendor layer, so **icons work while text does not**.
  </Accordion>

  <Accordion title="A component renders with no background at all">
    It uses a utility whose token does not resolve. A class like `bg-menu` or `text-foreground` emits no CSS
    when its token is not in a `@theme` block — `--color-menu` does not exist at all, and
    `--color-foreground` is one of the gated agent tokens, so it resolves to nothing outside the chat route.

    The reason this is hard to find: those classes are almost never in Mint's own markup — they are in the
    &#x2A;*libraries'**, which Tailwind scans through its `@source` declarations. So grepping `src/` finds only
    comments. See [Theming](/mint/core/theming).
  </Accordion>

  <Accordion title="A logo is announced as « Sinequa » whatever its alt says">
    The `content` property of the image holds an alternative text (`content: url(…) / "Sinequa"`). That
    text replaces the element, and it beats `alt` and `aria-label` in the accessible name. Remove the
    `/ "…"` part from the logo's `content` and let the template's `alt` / `aria-label` speak — they come
    from `logo.alt`, then `general.name`, then the `logoAlt` translation.
  </Accordion>

  <Accordion title="A label vanishes into its own background in dark mode">
    A pair of semantic tokens each lightening independently — a dark-text token and a light-surface token both
    moving toward light gives you light on light. For an inverted surface, pair a light-on-dark font token
    with a white background token explicitly.
  </Accordion>
</Accordions>

## What's next [#whats-next]

<Cards>
  <Card title="CSS token layers" href="/mint/reference/css-tokens">
    The layered sheets, and which one is yours.
  </Card>

  <Card title="Theming" href="/mint/core/theming">
    Why there is only one Tailwind pass, and what that forces.
  </Card>

  <Card title="Translations" href="/mint/customize/translations">
    Changing the words rather than the colours.
  </Card>
</Cards>
