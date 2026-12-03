import{r as e}from"./rolldown-runtime-XKyaHtl9.js";import{t}from"./jsx-runtime-LKYXHABd.js";var n=e(t()),r={title:`Cross-cutting pipes`,description:`Seven template pipes with no search-specific meaning of their own — legacy filter display, a translated system string, locale-aware dates and numbers, file sizes, and search-term highlighting.`,icon:`Waypoints`},i=`

None of these pipes know anything about a query or a result — they format a value for display, and are useful
anywhere in an application, not only in a search screen.

## \`highlightWord\` — mark a search term inside text [#highlightword--mark-a-search-term-inside-text]

<CodeSample id="pipes-highlight-word" title="Highlighting the current search text">
  <Lang value="angular">
    \`\`\`ts title="sample.component.ts"
    import { Component, input } from "@angular/core";
    import { HighlightWordPipe } from "@sinequa/atomic-angular";

    @Component({
      selector: "sample-component",
      imports: [HighlightWordPipe],
      template: \`<span *ngFor="let chunk of text() | highlightWord: query()" [class.font-bold]="chunk.match">{{ chunk.text }}</span>\`,
    })
    export class SampleComponent {
      readonly text = input.required<string>();
      readonly query = input.required<string>();
    }
    \`\`\`
  </Lang>
</CodeSample>

Returns an array of \`HighlightWords.Chunk\` (from the \`highlight-words\` package), not a string — render each
chunk yourself, styling the ones with \`match: true\`. Matching is accent-insensitive on both sides (\`café\`
highlights on a search for \`cafe\`), since both the text and the query are Unicode-normalized and stripped of
combining diacritics before comparing.

## \`syslang\` — a translated system string [#syslang--a-translated-system-string]

<CodeSample id="pipes-syslang" title="A label carrying its own translations">
  <Lang value="angular">
    \`\`\`ts title="sample.component.ts" partial
    import { SyslangPipe } from "@sinequa/atomic-angular";

    // template: {{ 'Hello[fr]Bonjour' | syslang }}
    // → "Bonjour" if the current interface language is "fr", "Hello" otherwise
    // {{ 'Hello[fr]Bonjour' | syslang: 'fr' }} forces "fr" regardless of the current language
    \`\`\`
  </Lang>
</CodeSample>

A compatibility bridge for a legacy \`Text[lang]Translation\` syntax that predates Angular i18n — most
applications never author strings in this format themselves, but the server still returns some. Impure by
design: it re-evaluates on every \`TranslocoService.langChanges$\` emission, not only on a new input value, so a
label already on screen updates when the user switches language without any component code reacting to it.

## \`translocoDate\` — a locale-aware \`DatePipe\` [#translocodate--a-locale-aware-datepipe]

<CodeSample id="pipes-transloco-date" title="A date formatted in the interface language">
  <Lang value="angular">
    \`\`\`ts title="sample.component.ts" partial
    import { TranslocoDateImpurePipe } from "@sinequa/atomic-angular";

    // template: {{ document.modified | translocoDate: 'mediumDate' }}
    \`\`\`
  </Lang>
</CodeSample>

Extends Angular's own \`DatePipe\`, passing \`TranslocoService\`'s current language as the \`locale\` argument on
every transform — the format string (\`'mediumDate'\`, \`'short'\`, …) is Angular's own, only the locale follows
the interface language automatically instead of the app's static \`LOCALE_ID\`.

## \`fileSize\` — bytes to a unit and a magnitude [#filesize--bytes-to-a-unit-and-a-magnitude]

<CodeSample id="pipes-file-size" title="A size in bytes, split for translation">
  <Lang value="angular">
    \`\`\`ts title="sample.component.ts" partial
    import { FileSizePipe } from "@sinequa/atomic-angular";

    // template: {{ (document.size | fileSize).value | number: '1.0-1' }} {{ (document.size | fileSize).key | transloco }}
    \`\`\`
  </Lang>
</CodeSample>

Returns \`{ key: string; value: number }\` — a translation key (\`memorySize.kb\`, \`.mb\`, \`.gb\`, \`.tb\`, \`.pb\`, or
\`memorySize.bytes\` below 1 KB) and the numeric magnitude in that unit, **not** a formatted string. Your
application's translation catalog must define those keys; pass \`value\` through a number pipe and \`key\` through
your own translation pipe separately.

## \`localizedNumber\` — a number in the interface language [#localizednumber--a-number-in-the-interface-language]

<CodeSample id="pipes-localized-number" title="A count written for the interface language">
  <Lang value="angular">
    \`\`\`ts title="sample.component.ts" partial
    import { LocalizedNumberPipe } from "@sinequa/atomic-angular";

    // template: {{ result.rowCount | localizedNumber }}
    // → "1,060" in English, "1 060" in French, "1.060" in German
    \`\`\`
  </Lang>
</CodeSample>

Formats with \`Intl.NumberFormat\` in the language \`TranslocoService\` holds. Angular's \`number\` pipe follows \`LOCALE_ID\`, which an
application fixes once, so it cannot follow a language change; this one reads the language as a signal and stays pure while still
updating the text when the user switches language. \`null\` and \`undefined\` are written as \`0\`. The result is a string: pass it to a
translation (\`{ count: n | localizedNumber }\`) after choosing the singular or plural key from the number itself.

## \`operator\` — a legacy filter as a comparison string [#operator--a-legacy-filter-as-a-comparison-string]

<CodeSample id="pipes-operator" title="Rendering a stored legacy filter">
  <Lang value="angular">
    \`\`\`ts title="sample.component.ts" partial
    import { OperatorPipe } from "@sinequa/atomic-angular";

    // template: {{ storedFilter | operator }}
    // → "≥ 2026-01-01 ≤ 2026-03-31" for a between/and-of-gte-lte range, "= pdf" for a plain comparison
    \`\`\`
  </Lang>
</CodeSample>

Takes a \`LegacyFilter\` (from \`@sinequa/atomic\`) and renders it as a human-readable comparison, using the
interface language's date formatting for any date-valued operand. \`between\` and an \`and\` of \`gte\`/\`lte\`
collapse into one range string; every other operator renders as its symbol (\`=\`, \`≠\`, \`<\`, \`≤\`, \`>\`, \`≥\`)
followed by the value.

## Options [#options]

<TypeTable
  type="{
  &#x22;highlightWord: (word: string, clipBy?: number)&#x22;: {
    type: &#x22;HighlightWords.Chunk[]&#x22;,
    description: &#x22;word to highlight, clipBy optionally limits the returned text's length.&#x22;,
  },
  &#x22;syslang: (lang?: string)&#x22;: {
    type: &#x22;string | null&#x22;,
    description: &#x22;lang forces a language regardless of the current interface language.&#x22;,
  },
  &#x22;translocoDate: (format?: string, timezone?: string)&#x22;: {
    type: &#x22;string | null&#x22;,
    description: &#x22;Same signature as Angular's DatePipe — format defaults to DatePipe's own default.&#x22;,
  },
  fileSize: {
    type: &#x22;{ key: string; value: number }&#x22;,
    description: &#x22;No arguments. key is one of memorySize.{bytes,kb,mb,gb,tb,pb} — your app must translate it.&#x22;,
  },
  operator: {
    type: &#x22;string&#x22;,
    description: &#x22;No arguments beyond the LegacyFilter itself.&#x22;,
  },
  localizedNumber: {
    type: &#x22;string&#x22;,
    description: &#x22;No arguments. Groups the digits as the interface language does; null and undefined give 0.&#x22;,
  },
}"
/>

## Pitfalls [#pitfalls]

<Accordions>
  <Accordion title="fileSize renders '[object Object]' in the template">
    \`{{ value | fileSize }}\` alone stringifies the returned \`{ key, value }\` object. Read \`.value\` and \`.key\`
    separately — see the recipe above — and translate \`.key\` through your application's own translation pipe.
  </Accordion>

  <Accordion title="A label piped through highlightWord/syslang/operator/translocoDate doesn't update when the interface language changes">
    Check the pipe is not being called from a template expression Angular has cached as pure — these four are all
    declared \`pure: false\` specifically so they re-run on every change-detection pass and pick up
    \`TranslocoService.langChanges$\`. If the surrounding component uses \`OnPush\` and never triggers change detection
    on a language change on its own, nothing re-evaluates any pipe, pure or not; \`bootstrapApp\` and the request-body
    interceptor already trigger enough application-wide activity that this is rarely the actual cause in practice.
  </Accordion>

  <Accordion title="sourceIcon returns a Font Awesome class that renders nothing">
    \`SourceIconPipe\` is \`@deprecated\` and kept only for backward compatibility — it returns a \`fa-*\` class string
    looked up against \`AppStore.sources()\`, a workplace-search-only shape most applications' custom JSON does not
    populate, in which case it silently falls back to \`"far fa-file"\`. Do not reach for it in new code; prefer a
    source-specific icon resolved from the document's own metadata instead.
  </Accordion>
</Accordions>

## What's next [#whats-next]

<Cards>
  <Card title="Cross-cutting interceptors" href="/atomic-angular/integration/interceptors">
    The request-side counterpart — the interface language sent with every request body.
  </Card>
</Cards>
`,a={contents:[{heading:void 0,content:`None of these pipes know anything about a query or a result — they format a value for display, and are useful
anywhere in an application, not only in a search screen.`},{heading:`highlightword--mark-a-search-term-inside-text`,content:"Returns an array of `HighlightWords.Chunk` (from the `highlight-words` package), not a string — render each\nchunk yourself, styling the ones with `match: true`. Matching is accent-insensitive on both sides (`café`\nhighlights on a search for `cafe`), since both the text and the query are Unicode-normalized and stripped of\ncombining diacritics before comparing."},{heading:`syslang--a-translated-system-string`,content:"A compatibility bridge for a legacy `Text[lang]Translation` syntax that predates Angular i18n — most\napplications never author strings in this format themselves, but the server still returns some. Impure by\ndesign: it re-evaluates on every `TranslocoService.langChanges$` emission, not only on a new input value, so a\nlabel already on screen updates when the user switches language without any component code reacting to it."},{heading:`translocodate--a-locale-aware-datepipe`,content:"Extends Angular's own `DatePipe`, passing `TranslocoService`'s current language as the `locale` argument on\nevery transform — the format string (`'mediumDate'`, `'short'`, …) is Angular's own, only the locale follows\nthe interface language automatically instead of the app's static `LOCALE_ID`."},{heading:`filesize--bytes-to-a-unit-and-a-magnitude`,content:"Returns `{ key: string; value: number }` — a translation key (`memorySize.kb`, `.mb`, `.gb`, `.tb`, `.pb`, or\n`memorySize.bytes` below 1 KB) and the numeric magnitude in that unit, **not** a formatted string. Your\napplication's translation catalog must define those keys; pass `value` through a number pipe and `key` through\nyour own translation pipe separately."},{heading:`localizednumber--a-number-in-the-interface-language`,content:"Formats with `Intl.NumberFormat` in the language `TranslocoService` holds. Angular's `number` pipe follows `LOCALE_ID`, which an\napplication fixes once, so it cannot follow a language change; this one reads the language as a signal and stays pure while still\nupdating the text when the user switches language. `null` and `undefined` are written as `0`. The result is a string: pass it to a\ntranslation (`{ count: n | localizedNumber }`) after choosing the singular or plural key from the number itself."},{heading:`operator--a-legacy-filter-as-a-comparison-string`,content:"Takes a `LegacyFilter` (from `@sinequa/atomic`) and renders it as a human-readable comparison, using the\ninterface language's date formatting for any date-valued operand. `between` and an `and` of `gte`/`lte`\ncollapse into one range string; every other operator renders as its symbol (`=`, `≠`, `<`, `≤`, `>`, `≥`)\nfollowed by the value."},{heading:`options`,content:`<TypeTable
  type="{
  &#x22;highlightWord: (word: string, clipBy?: number)&#x22;: {
    type: &#x22;HighlightWords.Chunk[]&#x22;,
    description: &#x22;word to highlight, clipBy optionally limits the returned text's length.&#x22;,
  },
  &#x22;syslang: (lang?: string)&#x22;: {
    type: &#x22;string | null&#x22;,
    description: &#x22;lang forces a language regardless of the current interface language.&#x22;,
  },
  &#x22;translocoDate: (format?: string, timezone?: string)&#x22;: {
    type: &#x22;string | null&#x22;,
    description: &#x22;Same signature as Angular's DatePipe — format defaults to DatePipe's own default.&#x22;,
  },
  fileSize: {
    type: &#x22;{ key: string; value: number }&#x22;,
    description: &#x22;No arguments. key is one of memorySize.{bytes,kb,mb,gb,tb,pb} — your app must translate it.&#x22;,
  },
  operator: {
    type: &#x22;string&#x22;,
    description: &#x22;No arguments beyond the LegacyFilter itself.&#x22;,
  },
  localizedNumber: {
    type: &#x22;string&#x22;,
    description: &#x22;No arguments. Groups the digits as the interface language does; null and undefined give 0.&#x22;,
  },
}"
/>`},{heading:`pitfalls`,content:"`{{ value | fileSize }}` alone stringifies the returned `{ key, value }` object. Read `.value` and `.key`\nseparately — see the recipe above — and translate `.key` through your application's own translation pipe."},{heading:`pitfalls`,content:"Check the pipe is not being called from a template expression Angular has cached as pure — these four are all\ndeclared `pure: false` specifically so they re-run on every change-detection pass and pick up\n`TranslocoService.langChanges$`. If the surrounding component uses `OnPush` and never triggers change detection\non a language change on its own, nothing re-evaluates any pipe, pure or not; `bootstrapApp` and the request-body\ninterceptor already trigger enough application-wide activity that this is rarely the actual cause in practice."},{heading:`pitfalls`,content:"`SourceIconPipe` is `@deprecated` and kept only for backward compatibility — it returns a `fa-*` class string\nlooked up against `AppStore.sources()`, a workplace-search-only shape most applications' custom JSON does not\npopulate, in which case it silently falls back to `\"far fa-file\"`. Do not reach for it in new code; prefer a\nsource-specific icon resolved from the document's own metadata instead."},{heading:`whats-next`,content:`The request-side counterpart — the interface language sent with every request body.`}],headings:[{id:`highlightword--mark-a-search-term-inside-text`,content:"`highlightWord` — mark a search term inside text"},{id:`syslang--a-translated-system-string`,content:"`syslang` — a translated system string"},{id:`translocodate--a-locale-aware-datepipe`,content:"`translocoDate` — a locale-aware `DatePipe`"},{id:`filesize--bytes-to-a-unit-and-a-magnitude`,content:"`fileSize` — bytes to a unit and a magnitude"},{id:`localizednumber--a-number-in-the-interface-language`,content:"`localizedNumber` — a number in the interface language"},{id:`operator--a-legacy-filter-as-a-comparison-string`,content:"`operator` — a legacy filter as a comparison string"},{id:`options`,content:`Options`},{id:`pitfalls`,content:`Pitfalls`},{id:`whats-next`,content:`What's next`}]},o=[{depth:2,url:`#highlightword--mark-a-search-term-inside-text`,title:(0,n.jsxs)(n.Fragment,{children:[(0,n.jsx)(`code`,{children:`highlightWord`}),` — mark a search term inside text`]})},{depth:2,url:`#syslang--a-translated-system-string`,title:(0,n.jsxs)(n.Fragment,{children:[(0,n.jsx)(`code`,{children:`syslang`}),` — a translated system string`]})},{depth:2,url:`#translocodate--a-locale-aware-datepipe`,title:(0,n.jsxs)(n.Fragment,{children:[(0,n.jsx)(`code`,{children:`translocoDate`}),` — a locale-aware `,(0,n.jsx)(`code`,{children:`DatePipe`})]})},{depth:2,url:`#filesize--bytes-to-a-unit-and-a-magnitude`,title:(0,n.jsxs)(n.Fragment,{children:[(0,n.jsx)(`code`,{children:`fileSize`}),` — bytes to a unit and a magnitude`]})},{depth:2,url:`#localizednumber--a-number-in-the-interface-language`,title:(0,n.jsxs)(n.Fragment,{children:[(0,n.jsx)(`code`,{children:`localizedNumber`}),` — a number in the interface language`]})},{depth:2,url:`#operator--a-legacy-filter-as-a-comparison-string`,title:(0,n.jsxs)(n.Fragment,{children:[(0,n.jsx)(`code`,{children:`operator`}),` — a legacy filter as a comparison string`]})},{depth:2,url:`#options`,title:(0,n.jsx)(n.Fragment,{children:`Options`})},{depth:2,url:`#pitfalls`,title:(0,n.jsx)(n.Fragment,{children:`Pitfalls`})},{depth:2,url:`#whats-next`,title:(0,n.jsx)(n.Fragment,{children:`What's next`})}];function s(e){let t={code:`code`,h2:`h2`,p:`p`,pre:`pre`,span:`span`,strong:`strong`,...e.components},{Accordion:r,Accordions:i,Card:a,Cards:o,CodeSample:s,Lang:c,TypeTable:u}=t;return r||l(`Accordion`,!0),i||l(`Accordions`,!0),a||l(`Card`,!0),o||l(`Cards`,!0),s||l(`CodeSample`,!0),c||l(`Lang`,!0),u||l(`TypeTable`,!0),(0,n.jsxs)(n.Fragment,{children:[(0,n.jsx)(t.p,{children:`None of these pipes know anything about a query or a result — they format a value for display, and are useful
anywhere in an application, not only in a search screen.`}),`
`,(0,n.jsxs)(t.h2,{id:`highlightword--mark-a-search-term-inside-text`,children:[(0,n.jsx)(t.code,{children:`highlightWord`}),` — mark a search term inside text`]}),`
`,(0,n.jsx)(s,{id:`pipes-highlight-word`,title:`Highlighting the current search text`,children:(0,n.jsx)(c,{value:`angular`,children:(0,n.jsx)(n.Fragment,{children:(0,n.jsx)(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-light":`#24292e`,"--shiki-dark":`#e1e4e8`,"--shiki-light-bg":`#fff`,"--shiki-dark-bg":`#24292e`},tabIndex:`0`,title:`sample.component.ts`,icon:`<svg viewBox="0 0 24 24"><path d="M1.125 0C.502 0 0 .502 0 1.125v21.75C0 23.498.502 24 1.125 24h21.75c.623 0 1.125-.502 1.125-1.125V1.125C24 .502 23.498 0 22.875 0zm17.363 9.75c.612 0 1.154.037 1.627.111a6.38 6.38 0 0 1 1.306.34v2.458a3.95 3.95 0 0 0-.643-.361 5.093 5.093 0 0 0-.717-.26 5.453 5.453 0 0 0-1.426-.2c-.3 0-.573.028-.819.086a2.1 2.1 0 0 0-.623.242c-.17.104-.3.229-.393.374a.888.888 0 0 0-.14.49c0 .196.053.373.156.529.104.156.252.304.443.444s.423.276.696.41c.273.135.582.274.926.416.47.197.892.407 1.266.628.374.222.695.473.963.753.268.279.472.598.614.957.142.359.214.776.214 1.253 0 .657-.125 1.21-.373 1.656a3.033 3.033 0 0 1-1.012 1.085 4.38 4.38 0 0 1-1.487.596c-.566.12-1.163.18-1.79.18a9.916 9.916 0 0 1-1.84-.164 5.544 5.544 0 0 1-1.512-.493v-2.63a5.033 5.033 0 0 0 3.237 1.2c.333 0 .624-.03.872-.09.249-.06.456-.144.623-.25.166-.108.29-.234.373-.38a1.023 1.023 0 0 0-.074-1.089 2.12 2.12 0 0 0-.537-.5 5.597 5.597 0 0 0-.807-.444 27.72 27.72 0 0 0-1.007-.436c-.918-.383-1.602-.852-2.053-1.405-.45-.553-.676-1.222-.676-2.005 0-.614.123-1.141.369-1.582.246-.441.58-.804 1.004-1.089a4.494 4.494 0 0 1 1.47-.629 7.536 7.536 0 0 1 1.77-.201zm-15.113.188h9.563v2.166H9.506v9.646H6.789v-9.646H3.375z" fill="currentColor" /></svg>`,children:(0,n.jsxs)(t.code,{children:[(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`import`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` { Component, input } `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`from`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:` "@angular/core"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`;`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`import`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` { HighlightWordPipe } `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`from`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:` "@sinequa/atomic-angular"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`;`})]}),`
`,(0,n.jsx)(t.span,{className:`line`}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`@`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:`Component`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`({`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`  selector: `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`"sample-component"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`,`})]}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`  imports: [HighlightWordPipe],`})}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`  template: `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:'`<span *ngFor="let chunk of text() | highlightWord: query()" [class.font-bold]="chunk.match">{{ chunk.text }}</span>`'}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`,`})]}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`})`})}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`export`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:` class`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:` SampleComponent`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` {`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`  readonly`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#E36209`,"--shiki-dark":`#FFAB70`},children:` text`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:` =`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` input.`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:`required`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`<`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#005CC5`,"--shiki-dark":`#79B8FF`},children:`string`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`>();`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`  readonly`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#E36209`,"--shiki-dark":`#FFAB70`},children:` query`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:` =`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` input.`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:`required`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`<`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#005CC5`,"--shiki-dark":`#79B8FF`},children:`string`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`>();`})]}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`}`})})]})})})})}),`
`,(0,n.jsxs)(t.p,{children:[`Returns an array of `,(0,n.jsx)(t.code,{children:`HighlightWords.Chunk`}),` (from the `,(0,n.jsx)(t.code,{children:`highlight-words`}),` package), not a string — render each
chunk yourself, styling the ones with `,(0,n.jsx)(t.code,{children:`match: true`}),`. Matching is accent-insensitive on both sides (`,(0,n.jsx)(t.code,{children:`café`}),`
highlights on a search for `,(0,n.jsx)(t.code,{children:`cafe`}),`), since both the text and the query are Unicode-normalized and stripped of
combining diacritics before comparing.`]}),`
`,(0,n.jsxs)(t.h2,{id:`syslang--a-translated-system-string`,children:[(0,n.jsx)(t.code,{children:`syslang`}),` — a translated system string`]}),`
`,(0,n.jsx)(s,{id:`pipes-syslang`,title:`A label carrying its own translations`,children:(0,n.jsx)(c,{value:`angular`,children:(0,n.jsx)(n.Fragment,{children:(0,n.jsx)(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-light":`#24292e`,"--shiki-dark":`#e1e4e8`,"--shiki-light-bg":`#fff`,"--shiki-dark-bg":`#24292e`},tabIndex:`0`,title:`sample.component.ts`,icon:`<svg viewBox="0 0 24 24"><path d="M1.125 0C.502 0 0 .502 0 1.125v21.75C0 23.498.502 24 1.125 24h21.75c.623 0 1.125-.502 1.125-1.125V1.125C24 .502 23.498 0 22.875 0zm17.363 9.75c.612 0 1.154.037 1.627.111a6.38 6.38 0 0 1 1.306.34v2.458a3.95 3.95 0 0 0-.643-.361 5.093 5.093 0 0 0-.717-.26 5.453 5.453 0 0 0-1.426-.2c-.3 0-.573.028-.819.086a2.1 2.1 0 0 0-.623.242c-.17.104-.3.229-.393.374a.888.888 0 0 0-.14.49c0 .196.053.373.156.529.104.156.252.304.443.444s.423.276.696.41c.273.135.582.274.926.416.47.197.892.407 1.266.628.374.222.695.473.963.753.268.279.472.598.614.957.142.359.214.776.214 1.253 0 .657-.125 1.21-.373 1.656a3.033 3.033 0 0 1-1.012 1.085 4.38 4.38 0 0 1-1.487.596c-.566.12-1.163.18-1.79.18a9.916 9.916 0 0 1-1.84-.164 5.544 5.544 0 0 1-1.512-.493v-2.63a5.033 5.033 0 0 0 3.237 1.2c.333 0 .624-.03.872-.09.249-.06.456-.144.623-.25.166-.108.29-.234.373-.38a1.023 1.023 0 0 0-.074-1.089 2.12 2.12 0 0 0-.537-.5 5.597 5.597 0 0 0-.807-.444 27.72 27.72 0 0 0-1.007-.436c-.918-.383-1.602-.852-2.053-1.405-.45-.553-.676-1.222-.676-2.005 0-.614.123-1.141.369-1.582.246-.441.58-.804 1.004-1.089a4.494 4.494 0 0 1 1.47-.629 7.536 7.536 0 0 1 1.77-.201zm-15.113.188h9.563v2.166H9.506v9.646H6.789v-9.646H3.375z" fill="currentColor" /></svg>`,children:(0,n.jsxs)(t.code,{children:[(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`import`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` { SyslangPipe } `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`from`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:` "@sinequa/atomic-angular"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`;`})]}),`
`,(0,n.jsx)(t.span,{className:`line`}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#6A737D`,"--shiki-dark":`#6A737D`},children:`// template: {{ 'Hello[fr]Bonjour' | syslang }}`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#6A737D`,"--shiki-dark":`#6A737D`},children:`// → "Bonjour" if the current interface language is "fr", "Hello" otherwise`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#6A737D`,"--shiki-dark":`#6A737D`},children:`// {{ 'Hello[fr]Bonjour' | syslang: 'fr' }} forces "fr" regardless of the current language`})})]})})})})}),`
`,(0,n.jsxs)(t.p,{children:[`A compatibility bridge for a legacy `,(0,n.jsx)(t.code,{children:`Text[lang]Translation`}),` syntax that predates Angular i18n — most
applications never author strings in this format themselves, but the server still returns some. Impure by
design: it re-evaluates on every `,(0,n.jsx)(t.code,{children:`TranslocoService.langChanges$`}),` emission, not only on a new input value, so a
label already on screen updates when the user switches language without any component code reacting to it.`]}),`
`,(0,n.jsxs)(t.h2,{id:`translocodate--a-locale-aware-datepipe`,children:[(0,n.jsx)(t.code,{children:`translocoDate`}),` — a locale-aware `,(0,n.jsx)(t.code,{children:`DatePipe`})]}),`
`,(0,n.jsx)(s,{id:`pipes-transloco-date`,title:`A date formatted in the interface language`,children:(0,n.jsx)(c,{value:`angular`,children:(0,n.jsx)(n.Fragment,{children:(0,n.jsx)(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-light":`#24292e`,"--shiki-dark":`#e1e4e8`,"--shiki-light-bg":`#fff`,"--shiki-dark-bg":`#24292e`},tabIndex:`0`,title:`sample.component.ts`,icon:`<svg viewBox="0 0 24 24"><path d="M1.125 0C.502 0 0 .502 0 1.125v21.75C0 23.498.502 24 1.125 24h21.75c.623 0 1.125-.502 1.125-1.125V1.125C24 .502 23.498 0 22.875 0zm17.363 9.75c.612 0 1.154.037 1.627.111a6.38 6.38 0 0 1 1.306.34v2.458a3.95 3.95 0 0 0-.643-.361 5.093 5.093 0 0 0-.717-.26 5.453 5.453 0 0 0-1.426-.2c-.3 0-.573.028-.819.086a2.1 2.1 0 0 0-.623.242c-.17.104-.3.229-.393.374a.888.888 0 0 0-.14.49c0 .196.053.373.156.529.104.156.252.304.443.444s.423.276.696.41c.273.135.582.274.926.416.47.197.892.407 1.266.628.374.222.695.473.963.753.268.279.472.598.614.957.142.359.214.776.214 1.253 0 .657-.125 1.21-.373 1.656a3.033 3.033 0 0 1-1.012 1.085 4.38 4.38 0 0 1-1.487.596c-.566.12-1.163.18-1.79.18a9.916 9.916 0 0 1-1.84-.164 5.544 5.544 0 0 1-1.512-.493v-2.63a5.033 5.033 0 0 0 3.237 1.2c.333 0 .624-.03.872-.09.249-.06.456-.144.623-.25.166-.108.29-.234.373-.38a1.023 1.023 0 0 0-.074-1.089 2.12 2.12 0 0 0-.537-.5 5.597 5.597 0 0 0-.807-.444 27.72 27.72 0 0 0-1.007-.436c-.918-.383-1.602-.852-2.053-1.405-.45-.553-.676-1.222-.676-2.005 0-.614.123-1.141.369-1.582.246-.441.58-.804 1.004-1.089a4.494 4.494 0 0 1 1.47-.629 7.536 7.536 0 0 1 1.77-.201zm-15.113.188h9.563v2.166H9.506v9.646H6.789v-9.646H3.375z" fill="currentColor" /></svg>`,children:(0,n.jsxs)(t.code,{children:[(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`import`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` { TranslocoDateImpurePipe } `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`from`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:` "@sinequa/atomic-angular"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`;`})]}),`
`,(0,n.jsx)(t.span,{className:`line`}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#6A737D`,"--shiki-dark":`#6A737D`},children:`// template: {{ document.modified | translocoDate: 'mediumDate' }}`})})]})})})})}),`
`,(0,n.jsxs)(t.p,{children:[`Extends Angular's own `,(0,n.jsx)(t.code,{children:`DatePipe`}),`, passing `,(0,n.jsx)(t.code,{children:`TranslocoService`}),`'s current language as the `,(0,n.jsx)(t.code,{children:`locale`}),` argument on
every transform — the format string (`,(0,n.jsx)(t.code,{children:`'mediumDate'`}),`, `,(0,n.jsx)(t.code,{children:`'short'`}),`, …) is Angular's own, only the locale follows
the interface language automatically instead of the app's static `,(0,n.jsx)(t.code,{children:`LOCALE_ID`}),`.`]}),`
`,(0,n.jsxs)(t.h2,{id:`filesize--bytes-to-a-unit-and-a-magnitude`,children:[(0,n.jsx)(t.code,{children:`fileSize`}),` — bytes to a unit and a magnitude`]}),`
`,(0,n.jsx)(s,{id:`pipes-file-size`,title:`A size in bytes, split for translation`,children:(0,n.jsx)(c,{value:`angular`,children:(0,n.jsx)(n.Fragment,{children:(0,n.jsx)(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-light":`#24292e`,"--shiki-dark":`#e1e4e8`,"--shiki-light-bg":`#fff`,"--shiki-dark-bg":`#24292e`},tabIndex:`0`,title:`sample.component.ts`,icon:`<svg viewBox="0 0 24 24"><path d="M1.125 0C.502 0 0 .502 0 1.125v21.75C0 23.498.502 24 1.125 24h21.75c.623 0 1.125-.502 1.125-1.125V1.125C24 .502 23.498 0 22.875 0zm17.363 9.75c.612 0 1.154.037 1.627.111a6.38 6.38 0 0 1 1.306.34v2.458a3.95 3.95 0 0 0-.643-.361 5.093 5.093 0 0 0-.717-.26 5.453 5.453 0 0 0-1.426-.2c-.3 0-.573.028-.819.086a2.1 2.1 0 0 0-.623.242c-.17.104-.3.229-.393.374a.888.888 0 0 0-.14.49c0 .196.053.373.156.529.104.156.252.304.443.444s.423.276.696.41c.273.135.582.274.926.416.47.197.892.407 1.266.628.374.222.695.473.963.753.268.279.472.598.614.957.142.359.214.776.214 1.253 0 .657-.125 1.21-.373 1.656a3.033 3.033 0 0 1-1.012 1.085 4.38 4.38 0 0 1-1.487.596c-.566.12-1.163.18-1.79.18a9.916 9.916 0 0 1-1.84-.164 5.544 5.544 0 0 1-1.512-.493v-2.63a5.033 5.033 0 0 0 3.237 1.2c.333 0 .624-.03.872-.09.249-.06.456-.144.623-.25.166-.108.29-.234.373-.38a1.023 1.023 0 0 0-.074-1.089 2.12 2.12 0 0 0-.537-.5 5.597 5.597 0 0 0-.807-.444 27.72 27.72 0 0 0-1.007-.436c-.918-.383-1.602-.852-2.053-1.405-.45-.553-.676-1.222-.676-2.005 0-.614.123-1.141.369-1.582.246-.441.58-.804 1.004-1.089a4.494 4.494 0 0 1 1.47-.629 7.536 7.536 0 0 1 1.77-.201zm-15.113.188h9.563v2.166H9.506v9.646H6.789v-9.646H3.375z" fill="currentColor" /></svg>`,children:(0,n.jsxs)(t.code,{children:[(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`import`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` { FileSizePipe } `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`from`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:` "@sinequa/atomic-angular"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`;`})]}),`
`,(0,n.jsx)(t.span,{className:`line`}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#6A737D`,"--shiki-dark":`#6A737D`},children:`// template: {{ (document.size | fileSize).value | number: '1.0-1' }} {{ (document.size | fileSize).key | transloco }}`})})]})})})})}),`
`,(0,n.jsxs)(t.p,{children:[`Returns `,(0,n.jsx)(t.code,{children:`{ key: string; value: number }`}),` — a translation key (`,(0,n.jsx)(t.code,{children:`memorySize.kb`}),`, `,(0,n.jsx)(t.code,{children:`.mb`}),`, `,(0,n.jsx)(t.code,{children:`.gb`}),`, `,(0,n.jsx)(t.code,{children:`.tb`}),`, `,(0,n.jsx)(t.code,{children:`.pb`}),`, or
`,(0,n.jsx)(t.code,{children:`memorySize.bytes`}),` below 1 KB) and the numeric magnitude in that unit, `,(0,n.jsx)(t.strong,{children:`not`}),` a formatted string. Your
application's translation catalog must define those keys; pass `,(0,n.jsx)(t.code,{children:`value`}),` through a number pipe and `,(0,n.jsx)(t.code,{children:`key`}),` through
your own translation pipe separately.`]}),`
`,(0,n.jsxs)(t.h2,{id:`localizednumber--a-number-in-the-interface-language`,children:[(0,n.jsx)(t.code,{children:`localizedNumber`}),` — a number in the interface language`]}),`
`,(0,n.jsx)(s,{id:`pipes-localized-number`,title:`A count written for the interface language`,children:(0,n.jsx)(c,{value:`angular`,children:(0,n.jsx)(n.Fragment,{children:(0,n.jsx)(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-light":`#24292e`,"--shiki-dark":`#e1e4e8`,"--shiki-light-bg":`#fff`,"--shiki-dark-bg":`#24292e`},tabIndex:`0`,title:`sample.component.ts`,icon:`<svg viewBox="0 0 24 24"><path d="M1.125 0C.502 0 0 .502 0 1.125v21.75C0 23.498.502 24 1.125 24h21.75c.623 0 1.125-.502 1.125-1.125V1.125C24 .502 23.498 0 22.875 0zm17.363 9.75c.612 0 1.154.037 1.627.111a6.38 6.38 0 0 1 1.306.34v2.458a3.95 3.95 0 0 0-.643-.361 5.093 5.093 0 0 0-.717-.26 5.453 5.453 0 0 0-1.426-.2c-.3 0-.573.028-.819.086a2.1 2.1 0 0 0-.623.242c-.17.104-.3.229-.393.374a.888.888 0 0 0-.14.49c0 .196.053.373.156.529.104.156.252.304.443.444s.423.276.696.41c.273.135.582.274.926.416.47.197.892.407 1.266.628.374.222.695.473.963.753.268.279.472.598.614.957.142.359.214.776.214 1.253 0 .657-.125 1.21-.373 1.656a3.033 3.033 0 0 1-1.012 1.085 4.38 4.38 0 0 1-1.487.596c-.566.12-1.163.18-1.79.18a9.916 9.916 0 0 1-1.84-.164 5.544 5.544 0 0 1-1.512-.493v-2.63a5.033 5.033 0 0 0 3.237 1.2c.333 0 .624-.03.872-.09.249-.06.456-.144.623-.25.166-.108.29-.234.373-.38a1.023 1.023 0 0 0-.074-1.089 2.12 2.12 0 0 0-.537-.5 5.597 5.597 0 0 0-.807-.444 27.72 27.72 0 0 0-1.007-.436c-.918-.383-1.602-.852-2.053-1.405-.45-.553-.676-1.222-.676-2.005 0-.614.123-1.141.369-1.582.246-.441.58-.804 1.004-1.089a4.494 4.494 0 0 1 1.47-.629 7.536 7.536 0 0 1 1.77-.201zm-15.113.188h9.563v2.166H9.506v9.646H6.789v-9.646H3.375z" fill="currentColor" /></svg>`,children:(0,n.jsxs)(t.code,{children:[(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`import`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` { LocalizedNumberPipe } `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`from`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:` "@sinequa/atomic-angular"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`;`})]}),`
`,(0,n.jsx)(t.span,{className:`line`}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#6A737D`,"--shiki-dark":`#6A737D`},children:`// template: {{ result.rowCount | localizedNumber }}`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#6A737D`,"--shiki-dark":`#6A737D`},children:`// → "1,060" in English, "1 060" in French, "1.060" in German`})})]})})})})}),`
`,(0,n.jsxs)(t.p,{children:[`Formats with `,(0,n.jsx)(t.code,{children:`Intl.NumberFormat`}),` in the language `,(0,n.jsx)(t.code,{children:`TranslocoService`}),` holds. Angular's `,(0,n.jsx)(t.code,{children:`number`}),` pipe follows `,(0,n.jsx)(t.code,{children:`LOCALE_ID`}),`, which an
application fixes once, so it cannot follow a language change; this one reads the language as a signal and stays pure while still
updating the text when the user switches language. `,(0,n.jsx)(t.code,{children:`null`}),` and `,(0,n.jsx)(t.code,{children:`undefined`}),` are written as `,(0,n.jsx)(t.code,{children:`0`}),`. The result is a string: pass it to a
translation (`,(0,n.jsx)(t.code,{children:`{ count: n | localizedNumber }`}),`) after choosing the singular or plural key from the number itself.`]}),`
`,(0,n.jsxs)(t.h2,{id:`operator--a-legacy-filter-as-a-comparison-string`,children:[(0,n.jsx)(t.code,{children:`operator`}),` — a legacy filter as a comparison string`]}),`
`,(0,n.jsx)(s,{id:`pipes-operator`,title:`Rendering a stored legacy filter`,children:(0,n.jsx)(c,{value:`angular`,children:(0,n.jsx)(n.Fragment,{children:(0,n.jsx)(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-light":`#24292e`,"--shiki-dark":`#e1e4e8`,"--shiki-light-bg":`#fff`,"--shiki-dark-bg":`#24292e`},tabIndex:`0`,title:`sample.component.ts`,icon:`<svg viewBox="0 0 24 24"><path d="M1.125 0C.502 0 0 .502 0 1.125v21.75C0 23.498.502 24 1.125 24h21.75c.623 0 1.125-.502 1.125-1.125V1.125C24 .502 23.498 0 22.875 0zm17.363 9.75c.612 0 1.154.037 1.627.111a6.38 6.38 0 0 1 1.306.34v2.458a3.95 3.95 0 0 0-.643-.361 5.093 5.093 0 0 0-.717-.26 5.453 5.453 0 0 0-1.426-.2c-.3 0-.573.028-.819.086a2.1 2.1 0 0 0-.623.242c-.17.104-.3.229-.393.374a.888.888 0 0 0-.14.49c0 .196.053.373.156.529.104.156.252.304.443.444s.423.276.696.41c.273.135.582.274.926.416.47.197.892.407 1.266.628.374.222.695.473.963.753.268.279.472.598.614.957.142.359.214.776.214 1.253 0 .657-.125 1.21-.373 1.656a3.033 3.033 0 0 1-1.012 1.085 4.38 4.38 0 0 1-1.487.596c-.566.12-1.163.18-1.79.18a9.916 9.916 0 0 1-1.84-.164 5.544 5.544 0 0 1-1.512-.493v-2.63a5.033 5.033 0 0 0 3.237 1.2c.333 0 .624-.03.872-.09.249-.06.456-.144.623-.25.166-.108.29-.234.373-.38a1.023 1.023 0 0 0-.074-1.089 2.12 2.12 0 0 0-.537-.5 5.597 5.597 0 0 0-.807-.444 27.72 27.72 0 0 0-1.007-.436c-.918-.383-1.602-.852-2.053-1.405-.45-.553-.676-1.222-.676-2.005 0-.614.123-1.141.369-1.582.246-.441.58-.804 1.004-1.089a4.494 4.494 0 0 1 1.47-.629 7.536 7.536 0 0 1 1.77-.201zm-15.113.188h9.563v2.166H9.506v9.646H6.789v-9.646H3.375z" fill="currentColor" /></svg>`,children:(0,n.jsxs)(t.code,{children:[(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`import`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` { OperatorPipe } `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`from`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:` "@sinequa/atomic-angular"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`;`})]}),`
`,(0,n.jsx)(t.span,{className:`line`}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#6A737D`,"--shiki-dark":`#6A737D`},children:`// template: {{ storedFilter | operator }}`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#6A737D`,"--shiki-dark":`#6A737D`},children:`// → "≥ 2026-01-01 ≤ 2026-03-31" for a between/and-of-gte-lte range, "= pdf" for a plain comparison`})})]})})})})}),`
`,(0,n.jsxs)(t.p,{children:[`Takes a `,(0,n.jsx)(t.code,{children:`LegacyFilter`}),` (from `,(0,n.jsx)(t.code,{children:`@sinequa/atomic`}),`) and renders it as a human-readable comparison, using the
interface language's date formatting for any date-valued operand. `,(0,n.jsx)(t.code,{children:`between`}),` and an `,(0,n.jsx)(t.code,{children:`and`}),` of `,(0,n.jsx)(t.code,{children:`gte`}),`/`,(0,n.jsx)(t.code,{children:`lte`}),`
collapse into one range string; every other operator renders as its symbol (`,(0,n.jsx)(t.code,{children:`=`}),`, `,(0,n.jsx)(t.code,{children:`≠`}),`, `,(0,n.jsx)(t.code,{children:`<`}),`, `,(0,n.jsx)(t.code,{children:`≤`}),`, `,(0,n.jsx)(t.code,{children:`>`}),`, `,(0,n.jsx)(t.code,{children:`≥`}),`)
followed by the value.`]}),`
`,(0,n.jsx)(t.h2,{id:`options`,children:`Options`}),`
`,(0,n.jsx)(u,{type:{"highlightWord: (word: string, clipBy?: number)":{type:`HighlightWords.Chunk[]`,description:`word to highlight, clipBy optionally limits the returned text's length.`},"syslang: (lang?: string)":{type:`string | null`,description:`lang forces a language regardless of the current interface language.`},"translocoDate: (format?: string, timezone?: string)":{type:`string | null`,description:`Same signature as Angular's DatePipe — format defaults to DatePipe's own default.`},fileSize:{type:`{ key: string; value: number }`,description:`No arguments. key is one of memorySize.{bytes,kb,mb,gb,tb,pb} — your app must translate it.`},operator:{type:`string`,description:`No arguments beyond the LegacyFilter itself.`},localizedNumber:{type:`string`,description:`No arguments. Groups the digits as the interface language does; null and undefined give 0.`}}}),`
`,(0,n.jsx)(t.h2,{id:`pitfalls`,children:`Pitfalls`}),`
`,(0,n.jsxs)(i,{children:[(0,n.jsx)(r,{title:`fileSize renders '[object Object]' in the template`,children:(0,n.jsxs)(t.p,{children:[(0,n.jsx)(t.code,{children:`{{ value | fileSize }}`}),` alone stringifies the returned `,(0,n.jsx)(t.code,{children:`{ key, value }`}),` object. Read `,(0,n.jsx)(t.code,{children:`.value`}),` and `,(0,n.jsx)(t.code,{children:`.key`}),`
separately — see the recipe above — and translate `,(0,n.jsx)(t.code,{children:`.key`}),` through your application's own translation pipe.`]})}),(0,n.jsx)(r,{title:`A label piped through highlightWord/syslang/operator/translocoDate doesn't update when the interface language changes`,children:(0,n.jsxs)(t.p,{children:[`Check the pipe is not being called from a template expression Angular has cached as pure — these four are all
declared `,(0,n.jsx)(t.code,{children:`pure: false`}),` specifically so they re-run on every change-detection pass and pick up
`,(0,n.jsx)(t.code,{children:`TranslocoService.langChanges$`}),`. If the surrounding component uses `,(0,n.jsx)(t.code,{children:`OnPush`}),` and never triggers change detection
on a language change on its own, nothing re-evaluates any pipe, pure or not; `,(0,n.jsx)(t.code,{children:`bootstrapApp`}),` and the request-body
interceptor already trigger enough application-wide activity that this is rarely the actual cause in practice.`]})}),(0,n.jsx)(r,{title:`sourceIcon returns a Font Awesome class that renders nothing`,children:(0,n.jsxs)(t.p,{children:[(0,n.jsx)(t.code,{children:`SourceIconPipe`}),` is `,(0,n.jsx)(t.code,{children:`@deprecated`}),` and kept only for backward compatibility — it returns a `,(0,n.jsx)(t.code,{children:`fa-*`}),` class string
looked up against `,(0,n.jsx)(t.code,{children:`AppStore.sources()`}),`, a workplace-search-only shape most applications' custom JSON does not
populate, in which case it silently falls back to `,(0,n.jsx)(t.code,{children:`"far fa-file"`}),`. Do not reach for it in new code; prefer a
source-specific icon resolved from the document's own metadata instead.`]})})]}),`
`,(0,n.jsx)(t.h2,{id:`whats-next`,children:`What's next`}),`
`,(0,n.jsx)(o,{children:(0,n.jsx)(a,{title:`Cross-cutting interceptors`,href:`/atomic-angular/integration/interceptors`,children:(0,n.jsx)(t.p,{children:`The request-side counterpart — the interface language sent with every request body.`})})})]})}function c(e={}){let{wrapper:t}=e.components||{};return t?(0,n.jsx)(t,{...e,children:(0,n.jsx)(s,{...e})}):s(e)}function l(e,t){throw Error(`Expected `+(t?`component`:`object`)+" `"+e+"` to be defined: you likely forgot to import, pass, or provide it.")}export{i as _markdown,c as default,r as frontmatter,a as structuredData,o as toc};