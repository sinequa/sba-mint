import{r as e}from"./rolldown-runtime-XKyaHtl9.js";import{t}from"./jsx-runtime-LKYXHABd.js";var n=e(t()),r={title:`Branding`,description:`The logos and title an administrator can change without a rebuild, and everything else — colours, fonts, the sidebar — that needs the token sheets.`,icon:`Palette`},i=`

Branding splits cleanly. &#x2A;*Logos and the window title come from the administration.** Colours, radii,
spacing, fonts and the sidebar come from the stylesheets, and need a rebuild.

## Without a rebuild [#without-a-rebuild]

\`\`\`json title="general customisation JSON"
{
  "name": "Acme Knowledge",
  "logo": {
    "alt": "Acme",
    "light": { "small": "/logo-sm.svg", "large": "/logo.svg", "sidebar": "/logo-side.svg" },
    "dark": { "small": "/logo-sm-dark.svg", "large": "/logo-dark.svg", "sidebar": "/logo-side-dark.svg" }
  }
}
\`\`\`

Those values are written onto \`<html>\` as custom properties at startup, and the stylesheets read them
through built-in fallbacks. Three sizes, two themes, plus the alt text.

Not every size is drawn by Mint's own screens any more. The sidebar uses \`sidebar\` (expanded) and \`small\`
(collapsed). \`large\` was the logo of the home page, which now shows a greeting instead (see
[With a rebuild](#with-a-rebuild)): the value is still written to \`--logo-large\`, and nothing in Mint reads it.
Keep setting it if a page of your own needs it.

### The text of the logos [#the-text-of-the-logos]

The company logo is drawn in the sidebar, as the large image when it is expanded and as the small mark
when it is collapsed, and it is **one piece of information, so it carries one name**. The image exposes that
name, written as \`alt\` and as \`aria-label\`:

1. **\`logo.alt\`** from the \`general\` JSON above, when it is set, used as it is. This is the way to
   rename the logo for a client, without a rebuild.
2. Otherwise &#x2A;*\`general.name\`**, phrased as \`Logo <name>\` (\`Logo Acme Knowledge\`) through the
   \`logoAltNamed\` translation, so that the image reads as a logo and not as a bare brand name. It is the
   same fallback the library applies to \`--logo-alt-text\`.
3. Otherwise the **\`logoAlt\` translation**, plain \`Logo\`.

A deployment that ships its own translation files can change the wording of 2 and 3, per language: both
keys are in the application's own root files — see [Translations](/mint/customize/translations).

Where the JSON becomes a custom property: \`ApplicationService.setGeneralApp()\` in
\`@sinequa/atomic-angular\` (\`services/application.service.ts\`) writes \`--logo-alt-text\` from
\`general.logo.alt\`, or else \`general.name\`. Mint no longer reads that property: it reads the same two
values from the store, because a text after the slash of a CSS \`content\` overrides \`aria-label\`.

Set \`logo.alt\` to the name of the client's brand (\`"Acme"\`) when \`name\` is a product title that does not
read well after "Logo"; avoid describing the image ("blue square with a flame").

The small logo shown when the sidebar is collapsed is **decorative** (\`aria-hidden\`): its name is
carried by the large logo of the expanded state, and the button that expands the sidebar is the
informative element there. It takes no text.

<Callout type="info" title="The text lives in the template, not in the CSS">
  Do not put an alternative after the slash of a \`content\` declaration (\`content: url(…) / "text"\`) to name
  a logo. That text replaces the element and &#x2A;*overrides \`aria-label\`**, so both images used to be announced
  as the bare name \`Sinequa\` whatever their \`alt\` said. The \`content\` rules of the logos now carry the
  picture only.
</Callout>

\`name\` does **not** appear in the interface. It is the prefix of the browser title —
\`Acme Knowledge - Search\` — applied by each page layout. Without it the title is the page name alone,
\`Search\`; the static title in \`index.html\` only survives until the first page sets one.

<Callout type="warn" title="An empty string does not clear a logo, and the alt text is the exception">
  Each of the six **logo URLs** is written only when its key is non-empty, so setting one to \`""\` leaves
  the built-in Sinequa fallback in place rather than removing it. To hide a logo you need CSS, not the JSON.

  \`--logo-alt-text\` does **not** get that guard: it is written unconditionally, as \`alt\` or else \`name\`. It
  is no longer what names the logos (see above), so a \`general\` object with neither \`alt\` nor \`name\` can
  only leave this custom property as the literal \`undefined\`, which nothing in Mint reads.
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
    The font files are shipped; the \`@font-face\` rule that would load them is not on the live path. The
    family is named in three places, and the only place it is declared is the stylesheet of the static error pages.

    FontAwesome is the counter-example, and the reason this is easy to misdiagnose: it brings its own
    \`@font-face\` rules through the vendor layer, so **icons work while text does not**.
  </Accordion>

  <Accordion title="A component renders with no background at all">
    It uses a utility whose token does not resolve. A class like \`bg-menu\` or \`text-foreground\` emits no CSS
    when its token is not in a \`@theme\` block — \`--color-menu\` does not exist at all, and
    \`--color-foreground\` is one of the gated agent tokens, so it resolves to nothing outside the chat route.

    The reason this is hard to find: those classes are almost never in Mint's own markup — they are in the
    &#x2A;*libraries'**, which Tailwind scans through its \`@source\` declarations. So grepping \`src/\` finds only
    comments. See [Theming](/mint/core/theming).
  </Accordion>

  <Accordion title="A logo is announced as «\xA0Sinequa\xA0» whatever its alt says">
    The \`content\` property of the image holds an alternative text (\`content: url(…) / "Sinequa"\`). That
    text replaces the element, and it beats \`alt\` and \`aria-label\` in the accessible name. Remove the
    \`/ "…"\` part from the logo's \`content\` and let the template's \`alt\` / \`aria-label\` speak — they come
    from \`logo.alt\`, then \`general.name\`, then the \`logoAlt\` translation.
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
`,a={contents:[{heading:void 0,content:`Branding splits cleanly. &#x2A;*Logos and the window title come from the administration.** Colours, radii,
spacing, fonts and the sidebar come from the stylesheets, and need a rebuild.`},{heading:`without-a-rebuild`,content:"Those values are written onto `<html>` as custom properties at startup, and the stylesheets read them\nthrough built-in fallbacks. Three sizes, two themes, plus the alt text."},{heading:`without-a-rebuild`,content:"Not every size is drawn by Mint's own screens any more. The sidebar uses `sidebar` (expanded) and `small`\n(collapsed). `large` was the logo of the home page, which now shows a greeting instead (see\nWith a rebuild): the value is still written to `--logo-large`, and nothing in Mint reads it.\nKeep setting it if a page of your own needs it."},{heading:`the-text-of-the-logos`,content:"The company logo is drawn in the sidebar, as the large image when it is expanded and as the small mark\nwhen it is collapsed, and it is **one piece of information, so it carries one name**. The image exposes that\nname, written as `alt` and as `aria-label`:"},{heading:`the-text-of-the-logos`,content:"**`logo.alt`** from the `general` JSON above, when it is set, used as it is. This is the way to\nrename the logo for a client, without a rebuild."},{heading:`the-text-of-the-logos`,content:"Otherwise &#x2A;*`general.name`**, phrased as `Logo <name>` (`Logo Acme Knowledge`) through the\n`logoAltNamed` translation, so that the image reads as a logo and not as a bare brand name. It is the\nsame fallback the library applies to `--logo-alt-text`."},{heading:`the-text-of-the-logos`,content:"Otherwise the **`logoAlt` translation**, plain `Logo`."},{heading:`the-text-of-the-logos`,content:`A deployment that ships its own translation files can change the wording of 2 and 3, per language: both
keys are in the application's own root files — see Translations.`},{heading:`the-text-of-the-logos`,content:"Where the JSON becomes a custom property: `ApplicationService.setGeneralApp()` in\n`@sinequa/atomic-angular` (`services/application.service.ts`) writes `--logo-alt-text` from\n`general.logo.alt`, or else `general.name`. Mint no longer reads that property: it reads the same two\nvalues from the store, because a text after the slash of a CSS `content` overrides `aria-label`."},{heading:`the-text-of-the-logos`,content:'Set `logo.alt` to the name of the client\'s brand (`"Acme"`) when `name` is a product title that does not\nread well after "Logo"; avoid describing the image ("blue square with a flame").'},{heading:`the-text-of-the-logos`,content:`The small logo shown when the sidebar is collapsed is **decorative** (\`aria-hidden\`): its name is
carried by the large logo of the expanded state, and the button that expands the sidebar is the
informative element there. It takes no text.`},{heading:`the-text-of-the-logos`,content:'Do not put an alternative after the slash of a `content` declaration (`content: url(…) / "text"`) to name\na logo. That text replaces the element and &#x2A;*overrides `aria-label`**, so both images used to be announced\nas the bare name `Sinequa` whatever their `alt` said. The `content` rules of the logos now carry the\npicture only.'},{heading:`the-text-of-the-logos`,content:"`name` does **not** appear in the interface. It is the prefix of the browser title —\n`Acme Knowledge - Search` — applied by each page layout. Without it the title is the page name alone,\n`Search`; the static title in `index.html` only survives until the first page sets one."},{heading:`the-text-of-the-logos`,content:'Each of the six **logo URLs** is written only when its key is non-empty, so setting one to `""` leaves\nthe built-in Sinequa fallback in place rather than removing it. To hide a logo you need CSS, not the JSON.'},{heading:`the-text-of-the-logos`,content:"`--logo-alt-text` does **not** get that guard: it is written unconditionally, as `alt` or else `name`. It\nis no longer what names the logos (see above), so a `general` object with neither `alt` nor `name` can\nonly leave this custom property as the literal `undefined`, which nothing in Mint reads."},{heading:`the-text-of-the-logos`,content:`They are read during the authenticated initialisation, so the login page and the error page always show
the built-in defaults. Branding cannot be verified from the login screen.`},{heading:`with-a-rebuild`,content:`<TypeTable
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
/>`},{heading:`pitfalls`,content:"The font files are shipped; the `@font-face` rule that would load them is not on the live path. The\nfamily is named in three places, and the only place it is declared is the stylesheet of the static error pages."},{heading:`pitfalls`,content:"FontAwesome is the counter-example, and the reason this is easy to misdiagnose: it brings its own\n`@font-face` rules through the vendor layer, so **icons work while text does not**."},{heading:`pitfalls`,content:"It uses a utility whose token does not resolve. A class like `bg-menu` or `text-foreground` emits no CSS\nwhen its token is not in a `@theme` block — `--color-menu` does not exist at all, and\n`--color-foreground` is one of the gated agent tokens, so it resolves to nothing outside the chat route."},{heading:`pitfalls`,content:"The reason this is hard to find: those classes are almost never in Mint's own markup — they are in the\n&#x2A;*libraries'**, which Tailwind scans through its `@source` declarations. So grepping `src/` finds only\ncomments. See Theming."},{heading:`pitfalls`,content:'The `content` property of the image holds an alternative text (`content: url(…) / "Sinequa"`). That\ntext replaces the element, and it beats `alt` and `aria-label` in the accessible name. Remove the\n`/ "…"` part from the logo\'s `content` and let the template\'s `alt` / `aria-label` speak — they come\nfrom `logo.alt`, then `general.name`, then the `logoAlt` translation.'},{heading:`pitfalls`,content:`A pair of semantic tokens each lightening independently — a dark-text token and a light-surface token both
moving toward light gives you light on light. For an inverted surface, pair a light-on-dark font token
with a white background token explicitly.`},{heading:`whats-next`,content:`The layered sheets, and which one is yours.`},{heading:`whats-next`,content:`Why there is only one Tailwind pass, and what that forces.`},{heading:`whats-next`,content:`Changing the words rather than the colours.`}],headings:[{id:`without-a-rebuild`,content:`Without a rebuild`},{id:`the-text-of-the-logos`,content:`The text of the logos`},{id:`with-a-rebuild`,content:`With a rebuild`},{id:`pitfalls`,content:`Pitfalls`},{id:`whats-next`,content:`What's next`}]},o=[{depth:2,url:`#without-a-rebuild`,title:(0,n.jsx)(n.Fragment,{children:`Without a rebuild`})},{depth:3,url:`#the-text-of-the-logos`,title:(0,n.jsx)(n.Fragment,{children:`The text of the logos`})},{depth:2,url:`#with-a-rebuild`,title:(0,n.jsx)(n.Fragment,{children:`With a rebuild`})},{depth:2,url:`#pitfalls`,title:(0,n.jsx)(n.Fragment,{children:`Pitfalls`})},{depth:2,url:`#whats-next`,title:(0,n.jsx)(n.Fragment,{children:`What's next`})}];function s(e){let t={a:`a`,code:`code`,h2:`h2`,h3:`h3`,li:`li`,ol:`ol`,p:`p`,pre:`pre`,span:`span`,strong:`strong`,...e.components},{Accordion:r,Accordions:i,Callout:a,Card:o,Cards:s,TypeTable:c}=t;return r||l(`Accordion`,!0),i||l(`Accordions`,!0),a||l(`Callout`,!0),o||l(`Card`,!0),s||l(`Cards`,!0),c||l(`TypeTable`,!0),(0,n.jsxs)(n.Fragment,{children:[(0,n.jsxs)(t.p,{children:[`Branding splits cleanly. `,(0,n.jsx)(t.strong,{children:`Logos and the window title come from the administration.`}),` Colours, radii,
spacing, fonts and the sidebar come from the stylesheets, and need a rebuild.`]}),`
`,(0,n.jsx)(t.h2,{id:`without-a-rebuild`,children:`Without a rebuild`}),`
`,(0,n.jsx)(n.Fragment,{children:(0,n.jsx)(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-light":`#24292e`,"--shiki-dark":`#e1e4e8`,"--shiki-light-bg":`#fff`,"--shiki-dark-bg":`#24292e`},tabIndex:`0`,title:`general customisation JSON`,icon:`<svg viewBox="0 0 24 24"><path d="M 6,1 C 4.354992,1 3,2.354992 3,4 v 16 c 0,1.645008 1.354992,3 3,3 h 12 c 1.645008,0 3,-1.354992 3,-3 V 8 7 A 1.0001,1.0001 0 0 0 20.707031,6.2929687 l -5,-5 A 1.0001,1.0001 0 0 0 15,1 h -1 z m 0,2 h 7 v 3 c 0,1.645008 1.354992,3 3,3 h 3 v 11 c 0,0.564129 -0.435871,1 -1,1 H 6 C 5.4358712,21 5,20.564129 5,20 V 4 C 5,3.4358712 5.4358712,3 6,3 Z M 15,3.4140625 18.585937,7 H 16 C 15.435871,7 15,6.5641288 15,6 Z" fill="currentColor" /></svg>`,children:(0,n.jsxs)(t.code,{children:[(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`{`})}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#005CC5`,"--shiki-dark":`#79B8FF`},children:`  "name"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`: `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`"Acme Knowledge"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`,`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#005CC5`,"--shiki-dark":`#79B8FF`},children:`  "logo"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`: {`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#005CC5`,"--shiki-dark":`#79B8FF`},children:`    "alt"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`: `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`"Acme"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`,`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#005CC5`,"--shiki-dark":`#79B8FF`},children:`    "light"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`: { `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#005CC5`,"--shiki-dark":`#79B8FF`},children:`"small"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`: `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`"/logo-sm.svg"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`, `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#005CC5`,"--shiki-dark":`#79B8FF`},children:`"large"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`: `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`"/logo.svg"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`, `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#005CC5`,"--shiki-dark":`#79B8FF`},children:`"sidebar"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`: `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`"/logo-side.svg"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` },`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#005CC5`,"--shiki-dark":`#79B8FF`},children:`    "dark"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`: { `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#005CC5`,"--shiki-dark":`#79B8FF`},children:`"small"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`: `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`"/logo-sm-dark.svg"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`, `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#005CC5`,"--shiki-dark":`#79B8FF`},children:`"large"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`: `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`"/logo-dark.svg"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`, `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#005CC5`,"--shiki-dark":`#79B8FF`},children:`"sidebar"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`: `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`"/logo-side-dark.svg"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` }`})]}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`  }`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`}`})})]})})}),`
`,(0,n.jsxs)(t.p,{children:[`Those values are written onto `,(0,n.jsx)(t.code,{children:`<html>`}),` as custom properties at startup, and the stylesheets read them
through built-in fallbacks. Three sizes, two themes, plus the alt text.`]}),`
`,(0,n.jsxs)(t.p,{children:[`Not every size is drawn by Mint's own screens any more. The sidebar uses `,(0,n.jsx)(t.code,{children:`sidebar`}),` (expanded) and `,(0,n.jsx)(t.code,{children:`small`}),`
(collapsed). `,(0,n.jsx)(t.code,{children:`large`}),` was the logo of the home page, which now shows a greeting instead (see
`,(0,n.jsx)(t.a,{href:`#with-a-rebuild`,children:`With a rebuild`}),`): the value is still written to `,(0,n.jsx)(t.code,{children:`--logo-large`}),`, and nothing in Mint reads it.
Keep setting it if a page of your own needs it.`]}),`
`,(0,n.jsx)(t.h3,{id:`the-text-of-the-logos`,children:`The text of the logos`}),`
`,(0,n.jsxs)(t.p,{children:[`The company logo is drawn in the sidebar, as the large image when it is expanded and as the small mark
when it is collapsed, and it is `,(0,n.jsx)(t.strong,{children:`one piece of information, so it carries one name`}),`. The image exposes that
name, written as `,(0,n.jsx)(t.code,{children:`alt`}),` and as `,(0,n.jsx)(t.code,{children:`aria-label`}),`:`]}),`
`,(0,n.jsxs)(t.ol,{children:[`
`,(0,n.jsxs)(t.li,{children:[(0,n.jsx)(t.strong,{children:(0,n.jsx)(t.code,{children:`logo.alt`})}),` from the `,(0,n.jsx)(t.code,{children:`general`}),` JSON above, when it is set, used as it is. This is the way to
rename the logo for a client, without a rebuild.`]}),`
`,(0,n.jsxs)(t.li,{children:[`Otherwise `,(0,n.jsx)(t.strong,{children:(0,n.jsx)(t.code,{children:`general.name`})}),`, phrased as `,(0,n.jsx)(t.code,{children:`Logo <name>`}),` (`,(0,n.jsx)(t.code,{children:`Logo Acme Knowledge`}),`) through the
`,(0,n.jsx)(t.code,{children:`logoAltNamed`}),` translation, so that the image reads as a logo and not as a bare brand name. It is the
same fallback the library applies to `,(0,n.jsx)(t.code,{children:`--logo-alt-text`}),`.`]}),`
`,(0,n.jsxs)(t.li,{children:[`Otherwise the `,(0,n.jsxs)(t.strong,{children:[(0,n.jsx)(t.code,{children:`logoAlt`}),` translation`]}),`, plain `,(0,n.jsx)(t.code,{children:`Logo`}),`.`]}),`
`]}),`
`,(0,n.jsxs)(t.p,{children:[`A deployment that ships its own translation files can change the wording of 2 and 3, per language: both
keys are in the application's own root files — see `,(0,n.jsx)(t.a,{href:`/mint/customize/translations`,children:`Translations`}),`.`]}),`
`,(0,n.jsxs)(t.p,{children:[`Where the JSON becomes a custom property: `,(0,n.jsx)(t.code,{children:`ApplicationService.setGeneralApp()`}),` in
`,(0,n.jsx)(t.code,{children:`@sinequa/atomic-angular`}),` (`,(0,n.jsx)(t.code,{children:`services/application.service.ts`}),`) writes `,(0,n.jsx)(t.code,{children:`--logo-alt-text`}),` from
`,(0,n.jsx)(t.code,{children:`general.logo.alt`}),`, or else `,(0,n.jsx)(t.code,{children:`general.name`}),`. Mint no longer reads that property: it reads the same two
values from the store, because a text after the slash of a CSS `,(0,n.jsx)(t.code,{children:`content`}),` overrides `,(0,n.jsx)(t.code,{children:`aria-label`}),`.`]}),`
`,(0,n.jsxs)(t.p,{children:[`Set `,(0,n.jsx)(t.code,{children:`logo.alt`}),` to the name of the client's brand (`,(0,n.jsx)(t.code,{children:`"Acme"`}),`) when `,(0,n.jsx)(t.code,{children:`name`}),` is a product title that does not
read well after "Logo"; avoid describing the image ("blue square with a flame").`]}),`
`,(0,n.jsxs)(t.p,{children:[`The small logo shown when the sidebar is collapsed is `,(0,n.jsx)(t.strong,{children:`decorative`}),` (`,(0,n.jsx)(t.code,{children:`aria-hidden`}),`): its name is
carried by the large logo of the expanded state, and the button that expands the sidebar is the
informative element there. It takes no text.`]}),`
`,(0,n.jsx)(a,{type:`info`,title:`The text lives in the template, not in the CSS`,children:(0,n.jsxs)(t.p,{children:[`Do not put an alternative after the slash of a `,(0,n.jsx)(t.code,{children:`content`}),` declaration (`,(0,n.jsx)(t.code,{children:`content: url(…) / "text"`}),`) to name
a logo. That text replaces the element and `,(0,n.jsxs)(t.strong,{children:[`overrides `,(0,n.jsx)(t.code,{children:`aria-label`})]}),`, so both images used to be announced
as the bare name `,(0,n.jsx)(t.code,{children:`Sinequa`}),` whatever their `,(0,n.jsx)(t.code,{children:`alt`}),` said. The `,(0,n.jsx)(t.code,{children:`content`}),` rules of the logos now carry the
picture only.`]})}),`
`,(0,n.jsxs)(t.p,{children:[(0,n.jsx)(t.code,{children:`name`}),` does `,(0,n.jsx)(t.strong,{children:`not`}),` appear in the interface. It is the prefix of the browser title —
`,(0,n.jsx)(t.code,{children:`Acme Knowledge - Search`}),` — applied by each page layout. Without it the title is the page name alone,
`,(0,n.jsx)(t.code,{children:`Search`}),`; the static title in `,(0,n.jsx)(t.code,{children:`index.html`}),` only survives until the first page sets one.`]}),`
`,(0,n.jsxs)(a,{type:`warn`,title:`An empty string does not clear a logo, and the alt text is the exception`,children:[(0,n.jsxs)(t.p,{children:[`Each of the six `,(0,n.jsx)(t.strong,{children:`logo URLs`}),` is written only when its key is non-empty, so setting one to `,(0,n.jsx)(t.code,{children:`""`}),` leaves
the built-in Sinequa fallback in place rather than removing it. To hide a logo you need CSS, not the JSON.`]}),(0,n.jsxs)(t.p,{children:[(0,n.jsx)(t.code,{children:`--logo-alt-text`}),` does `,(0,n.jsx)(t.strong,{children:`not`}),` get that guard: it is written unconditionally, as `,(0,n.jsx)(t.code,{children:`alt`}),` or else `,(0,n.jsx)(t.code,{children:`name`}),`. It
is no longer what names the logos (see above), so a `,(0,n.jsx)(t.code,{children:`general`}),` object with neither `,(0,n.jsx)(t.code,{children:`alt`}),` nor `,(0,n.jsx)(t.code,{children:`name`}),` can
only leave this custom property as the literal `,(0,n.jsx)(t.code,{children:`undefined`}),`, which nothing in Mint reads.`]})]}),`
`,(0,n.jsx)(a,{type:`warn`,title:`The client's logos never appear before sign-in`,children:(0,n.jsx)(t.p,{children:`They are read during the authenticated initialisation, so the login page and the error page always show
the built-in defaults. Branding cannot be verified from the login screen.`})}),`
`,(0,n.jsx)(t.h2,{id:`with-a-rebuild`,children:`With a rebuild`}),`
`,(0,n.jsx)(c,{type:{"Palette, radii, spacing, shadows":{type:`the token sheets`,description:`src/styles/galactik-tokens.css for the light values and its dark twin for the rest. They mirror the design system — rebrand in src/styles/brand.css, by reassigning the primitives or the semantic tokens, rather than editing the mirror.`},"The home page":{type:`src/styles/tokens/app-defaults.css, or brand.css`,description:`The greeting rises into place when the page opens (not under reduced motion). It reads --home-greeting-size and paints the name with a gradient from --home-greeting-from to --home-greeting-to. The company logo is not drawn on this page.`},"The history panel":{type:`src/styles/tokens/app-defaults.css`,description:`Fourteen --history-panel-* tokens (background, text, muted text, icon, hover, active, the All / Favorites track, the favorite star, the delete button). Like the sidebar it sits next to, it is dark in both themes, so they are declared once and not restated in the dark block.`},"The sidebar":{type:`src/styles/app-defaults.css`,description:`It is dark in both themes, by design. Its twelve tokens are declared there, nine of them restated in the dark block — override the same shape in src/styles/brand.css to rebrand it.`},Fonts:{type:`the files are shipped, the rule is missing`,description:`The .ttf files are in src/assets/fonts and the build copies them. What does not exist on the live path is an @font-face rule for them: the body rule and the design system both name Hanken Grotesk, and the only place it is declared is the stylesheet of the static error pages.`},"A theme selector":{type:`not wired`,description:`The library ships one, along with a theme store and a palette format. Mint references none of it. Light and dark are a class on <html>, persisted through the user settings.`}}}),`
`,(0,n.jsx)(t.h2,{id:`pitfalls`,children:`Pitfalls`}),`
`,(0,n.jsxs)(i,{children:[(0,n.jsxs)(r,{title:`Text renders in the system font`,children:[(0,n.jsxs)(t.p,{children:[`The font files are shipped; the `,(0,n.jsx)(t.code,{children:`@font-face`}),` rule that would load them is not on the live path. The
family is named in three places, and the only place it is declared is the stylesheet of the static error pages.`]}),(0,n.jsxs)(t.p,{children:[`FontAwesome is the counter-example, and the reason this is easy to misdiagnose: it brings its own
`,(0,n.jsx)(t.code,{children:`@font-face`}),` rules through the vendor layer, so `,(0,n.jsx)(t.strong,{children:`icons work while text does not`}),`.`]})]}),(0,n.jsxs)(r,{title:`A component renders with no background at all`,children:[(0,n.jsxs)(t.p,{children:[`It uses a utility whose token does not resolve. A class like `,(0,n.jsx)(t.code,{children:`bg-menu`}),` or `,(0,n.jsx)(t.code,{children:`text-foreground`}),` emits no CSS
when its token is not in a `,(0,n.jsx)(t.code,{children:`@theme`}),` block — `,(0,n.jsx)(t.code,{children:`--color-menu`}),` does not exist at all, and
`,(0,n.jsx)(t.code,{children:`--color-foreground`}),` is one of the gated agent tokens, so it resolves to nothing outside the chat route.`]}),(0,n.jsxs)(t.p,{children:[`The reason this is hard to find: those classes are almost never in Mint's own markup — they are in the
`,(0,n.jsx)(t.strong,{children:`libraries'`}),`, which Tailwind scans through its `,(0,n.jsx)(t.code,{children:`@source`}),` declarations. So grepping `,(0,n.jsx)(t.code,{children:`src/`}),` finds only
comments. See `,(0,n.jsx)(t.a,{href:`/mint/core/theming`,children:`Theming`}),`.`]})]}),(0,n.jsx)(r,{title:`A logo is announced as «\xA0Sinequa\xA0» whatever its alt says`,children:(0,n.jsxs)(t.p,{children:[`The `,(0,n.jsx)(t.code,{children:`content`}),` property of the image holds an alternative text (`,(0,n.jsx)(t.code,{children:`content: url(…) / "Sinequa"`}),`). That
text replaces the element, and it beats `,(0,n.jsx)(t.code,{children:`alt`}),` and `,(0,n.jsx)(t.code,{children:`aria-label`}),` in the accessible name. Remove the
`,(0,n.jsx)(t.code,{children:`/ "…"`}),` part from the logo's `,(0,n.jsx)(t.code,{children:`content`}),` and let the template's `,(0,n.jsx)(t.code,{children:`alt`}),` / `,(0,n.jsx)(t.code,{children:`aria-label`}),` speak — they come
from `,(0,n.jsx)(t.code,{children:`logo.alt`}),`, then `,(0,n.jsx)(t.code,{children:`general.name`}),`, then the `,(0,n.jsx)(t.code,{children:`logoAlt`}),` translation.`]})}),(0,n.jsx)(r,{title:`A label vanishes into its own background in dark mode`,children:(0,n.jsx)(t.p,{children:`A pair of semantic tokens each lightening independently — a dark-text token and a light-surface token both
moving toward light gives you light on light. For an inverted surface, pair a light-on-dark font token
with a white background token explicitly.`})})]}),`
`,(0,n.jsx)(t.h2,{id:`whats-next`,children:`What's next`}),`
`,(0,n.jsxs)(s,{children:[(0,n.jsx)(o,{title:`CSS token layers`,href:`/mint/reference/css-tokens`,children:(0,n.jsx)(t.p,{children:`The layered sheets, and which one is yours.`})}),(0,n.jsx)(o,{title:`Theming`,href:`/mint/core/theming`,children:(0,n.jsx)(t.p,{children:`Why there is only one Tailwind pass, and what that forces.`})}),(0,n.jsx)(o,{title:`Translations`,href:`/mint/customize/translations`,children:(0,n.jsx)(t.p,{children:`Changing the words rather than the colours.`})})]})]})}function c(e={}){let{wrapper:t}=e.components||{};return t?(0,n.jsx)(t,{...e,children:(0,n.jsx)(s,{...e})}):s(e)}function l(e,t){throw Error(`Expected `+(t?`component`:`object`)+" `"+e+"` to be defined: you likely forgot to import, pass, or provide it.")}export{i as _markdown,c as default,r as frontmatter,a as structuredData,o as toc};