import{r as e}from"./rolldown-runtime-XKyaHtl9.js";import{t}from"./jsx-runtime-LKYXHABd.js";var n=e(t()),r={title:`Search Bar`,description:`A self-contained, pill-shaped search field with a leading icon and built-in clear/send controls, meant to stand on its own rather than inside a form.`,icon:`Search`},i=`

A self-contained search field — think an application's global search — with a leading magnifier icon and
built-in clear (×) and send controls, distinct from [\`SearchInput\`](/galactik/form/search-input) which blends into a
form alongside other fields.

## Minimal example [#minimal-example]

<CodeSample id="search-bar-basic" title="A search field with a submit output">
  <Lang value="angular">
    \`\`\`ts title="sample.component.ts"
    import { Component, signal } from "@angular/core";
    import { SearchBarComponent } from "@sinequa/galactik";

    @Component({
      selector: "sample-component",
      imports: [SearchBarComponent],
      template: \`<SearchBar [(value)]="query" placeholder="Search…" (search)="onSearch($event)" />\`,
    })
    export class SampleComponent {
      query = signal("");

      onSearch(query: string) {
        console.log("Submitted:", query);
      }
    }
    \`\`\`
  </Lang>
</CodeSample>

## How it works [#how-it-works]

The clear (×) button appears automatically once \`value\` is non-empty and calls \`value.set("")\` internally.
\`SearchBar\` never navigates or calls a backend itself — \`search\` only reports the submitted text, leaving
persistence/navigation entirely to the host.

\`search\` is emitted with the current \`value()\`, always a \`string\`, in these cases:

* a click on the send button, or <kbd>Enter</kbd> pressed while it has the focus;
* <kbd>Enter</kbd> pressed in the field (plain bar only). It is not emitted while an IME composition is running
  (that <kbd>Enter</kbd> validates a candidate) nor while the bar is disabled, and it is emitted for an empty
  field too: whether an empty query means anything is up to the host. The keydown is not stopped, so a
  \`(keydown.enter)\` on the host still hears it.

The bar with \`suggestions\` is a combobox: <kbd>Enter</kbd> in its field commits the active option and does not
emit \`search\`, so listen to the send button's output, or to the value you bind, for the free-text query.

The native DOM \`search\` event that Chromium fires on <kbd>Enter</kbd> in an \`<input type="search">\` is stopped
inside the component, so \`(search)\` on \`<SearchBar>\` only ever receives that \`string\`.

<Callout title="Before the fix" type="warn">
  Up to \`@sinequa/galactik\` 2.3.0, <kbd>Enter</kbd> in the field did not emit the output, and \`(search)\` on the host
  received the browser's native \`search\` \`Event\` instead of text (a \`[object Event]\` in the field or in a URL).
  On those versions, listen to \`(keydown.enter)\` on the host (reading your bound value) and ignore anything that
  is not a string in \`(search)\`.
</Callout>

Content projected into the pill lands in one of two places: the **default** slot, between the clear and send
buttons (query-scoped actions like a favourite toggle), or \`slot="trailing"\`, after the send button (an
end-of-pill call to action).

## Recipes [#recipes]

### Projecting app actions on both sides of the send button [#projecting-app-actions-on-both-sides-of-the-send-button]

<CodeSample id="search-bar-slots" title="A favourite toggle before send, an AI action after it">
  <Lang value="angular">
    \`\`\`html title="search-actions.html"
    <SearchBar [(value)]="query" (search)="onSearch($event)">
      <!-- query-scoped action: sits right before the send button -->
      <button variant="tertiary" scheme="neutral" [iconOnly]="true" size="sm" type="button" (click)="toggleFavorite()">
        ★
      </button>

      <!-- end-of-pill call to action: stays after the send button -->
      <button variant="accent" size="sm" slot="trailing" type="button" (click)="askAI()">Ask AI</button>
    </SearchBar>
    \`\`\`
  </Lang>
</CodeSample>

Conditional trailing content needs the \`slot="trailing"\` marker on an \`<ng-container>\` wrapping the block —
Angular only hoists a block's marker onto the block itself when it has a single root node, and a sibling
element or a \`@let\` breaks that (see [Pitfalls](#pitfalls)).

## With suggestions [#with-suggestions]

Without suggestions, \`SearchBar\` is a native search field. To show suggestions under it, add the static \`suggestions\`
attribute and import \`SearchBarSuggestionsComponent\` instead: the inner \`<input>\` then carries \`ngCombobox\` and is announced
as a combobox, which it is once a popup is attached. The popup is an \`ng-template\` bound to the combobox exposed by
\`combobox()\`, exactly as for [\`SearchInput\`](/galactik/form/search-input#with-suggestions); the send button still submits the free-text
query. The attribute is a choice made once, when the bar is created.

## On a landscape tablet [#on-a-landscape-tablet]

In landscape the on-screen keyboard of an iPad covers half of the screen, and the popup of its suggestions is left with a sliver to
show itself in. While the page is driven with a finger and the screen is landscape, the field gets a keyboard button: it puts
the keyboard away while the field keeps the focus and its popup stays open, and brings it back at the next tap. The field
opens its keyboard as usual each time it takes the focus, and a hardware keyboard types in it all the same. Nothing changes
with a mouse or on a phone held upright (and the plain bar, which has no popup, never shows the button).

The button's accessible names are \`hideKeyboardLabel\` (default "Hide keyboard") and \`keyboardLabel\` ("Show keyboard"): pass
them translated. The behaviour comes from \`VirtualKeyboardDirective\` (\`input[virtualKeyboard]\`: \`applicable()\`, \`hidden()\`,
\`toggle()\`), which you can put on an input of your own that opens a popup.

## Options [#options]

<TypeTable
  type="{
  value: { type: &#x22;string&#x22;, default: '&#x22;&#x22;', description: &#x22;The search text (two-way binding). Also the FormValueControl<string> contract member.&#x22; },
  placeholder: { type: &#x22;string&#x22;, default: '&#x22;Search...&#x22;', description: &#x22;Placeholder text of the inner input.&#x22; },
  disabled: { type: &#x22;boolean&#x22;, default: &#x22;false&#x22;, description: &#x22;Disables the field and both action buttons.&#x22; },
  search: { type: &#x22;OutputEmitterRef<string>&#x22;, description: &#x22;The submitted text: send button click or Enter, Enter in the field (plain bar), never an Event.&#x22; },
  clearLabel: { type: &#x22;string&#x22;, default: '&#x22;Clear search&#x22;', description: &#x22;Accessible name of the clear button. Nothing in the library translates: pass it translated.&#x22; },
  sendLabel: { type: &#x22;string&#x22;, default: '&#x22;Send&#x22;', description: &#x22;Accessible name of the send button. Nothing in the library translates: pass it translated.&#x22; },
  showSend: { type: &#x22;boolean&#x22;, default: &#x22;true&#x22;, description: &#x22;Whether the send button is rendered. When false it is absent from the DOM and the clear button takes its place at the end of the bar: the search is then emitted by Enter in the field (plain bar only).&#x22; },
  hotkey: { type: &#x22;string&#x22;, description: &#x22;Value written to aria-keyshortcuts — informational only, no global key listener is wired.&#x22; },
  size: { type: '&#x22;small&#x22; | &#x22;medium&#x22; | &#x22;large&#x22;', default: '&#x22;large&#x22;', description: &#x22;Field height and icon size.&#x22; },
}"
/>

## Pitfalls [#pitfalls]

<Accordions>
  <Accordion title="Conditional trailing content silently falls back to the default slot">
    Angular hoists a \`slot="trailing"\` marker onto a block only when that block has a single root node. Putting the
    marker on an element that is itself inside an \`@if\`/\`@for\`, or beside a \`@let\`, breaks the hoist (the compiler
    reports \`NG8011\`) and the content lands in the default slot instead. Put the marker on an \`<ng-container>\`
    wrapping the whole block:

    \`\`\`html title="fix" partial
    <ng-container slot="trailing">
      @if (allowAI()) {
        <button variant="accent" size="sm" type="button">Ask AI</button>
      }
    </ng-container>
    \`\`\`
  </Accordion>

  <Accordion title="Projecting a disabled action greys out and disables the whole search bar">
    \`searchBarVariants\` styles the disabled state with \`has-disabled:\` (\`:has(:disabled)\`), which matches **any**
    disabled descendant — including your own projected content — and greys out the entire pill. Use \`aria-disabled\`
    plus \`pointer-events-none opacity-50\` and guard the handler yourself instead of the native \`disabled\` attribute
    on projected content.
  </Accordion>

  <Accordion title="A projected bare icon collapses to zero width">
    Galactik icons render with \`display: contents\`, so the \`<svg>\` itself is the flex item — inside the pill's tight
    layout it collapses without an explicit size. Add \`shrink-0\` to a bare projected icon; icons already wrapped in
    a \`<Button>\` are unaffected.
  </Accordion>
</Accordions>

## What's next [#whats-next]

<Cards>
  <Card title="Search Input" href="/galactik/form/search-input">
    The inline-form sibling, styled like InputGroup, no send button.
  </Card>
</Cards>
`,a={contents:[{heading:void 0,content:`A self-contained search field — think an application's global search — with a leading magnifier icon and
built-in clear (×) and send controls, distinct from \`SearchInput\` which blends into a
form alongside other fields.`},{heading:`how-it-works`,content:'The clear (×) button appears automatically once `value` is non-empty and calls `value.set("")` internally.\n`SearchBar` never navigates or calls a backend itself — `search` only reports the submitted text, leaving\npersistence/navigation entirely to the host.'},{heading:`how-it-works`,content:"`search` is emitted with the current `value()`, always a `string`, in these cases:"},{heading:`how-it-works`,content:`a click on the send button, or Enter pressed while it has the focus;`},{heading:`how-it-works`,content:`Enter pressed in the field (plain bar only). It is not emitted while an IME composition is running
(that Enter validates a candidate) nor while the bar is disabled, and it is emitted for an empty
field too: whether an empty query means anything is up to the host. The keydown is not stopped, so a
\`(keydown.enter)\` on the host still hears it.`},{heading:`how-it-works`,content:"The bar with `suggestions` is a combobox: Enter in its field commits the active option and does not\nemit `search`, so listen to the send button's output, or to the value you bind, for the free-text query."},{heading:`how-it-works`,content:'The native DOM `search` event that Chromium fires on Enter in an `<input type="search">` is stopped\ninside the component, so `(search)` on `<SearchBar>` only ever receives that `string`.'},{heading:`how-it-works`,content:"Up to `@sinequa/galactik` 2.3.0, Enter in the field did not emit the output, and `(search)` on the host\nreceived the browser's native `search` `Event` instead of text (a `[object Event]` in the field or in a URL).\nOn those versions, listen to `(keydown.enter)` on the host (reading your bound value) and ignore anything that\nis not a string in `(search)`."},{heading:`how-it-works`,content:`Content projected into the pill lands in one of two places: the **default** slot, between the clear and send
buttons (query-scoped actions like a favourite toggle), or \`slot="trailing"\`, after the send button (an
end-of-pill call to action).`},{heading:`projecting-app-actions-on-both-sides-of-the-send-button`,content:'Conditional trailing content needs the `slot="trailing"` marker on an `<ng-container>` wrapping the block —\nAngular only hoists a block\'s marker onto the block itself when it has a single root node, and a sibling\nelement or a `@let` breaks that (see Pitfalls).'},{heading:`with-suggestions`,content:"Without suggestions, `SearchBar` is a native search field. To show suggestions under it, add the static `suggestions`\nattribute and import `SearchBarSuggestionsComponent` instead: the inner `<input>` then carries `ngCombobox` and is announced\nas a combobox, which it is once a popup is attached. The popup is an `ng-template` bound to the combobox exposed by\n`combobox()`, exactly as for `SearchInput`; the send button still submits the free-text\nquery. The attribute is a choice made once, when the bar is created."},{heading:`on-a-landscape-tablet`,content:`In landscape the on-screen keyboard of an iPad covers half of the screen, and the popup of its suggestions is left with a sliver to
show itself in. While the page is driven with a finger and the screen is landscape, the field gets a keyboard button: it puts
the keyboard away while the field keeps the focus and its popup stays open, and brings it back at the next tap. The field
opens its keyboard as usual each time it takes the focus, and a hardware keyboard types in it all the same. Nothing changes
with a mouse or on a phone held upright (and the plain bar, which has no popup, never shows the button).`},{heading:`on-a-landscape-tablet`,content:'The button\'s accessible names are `hideKeyboardLabel` (default "Hide keyboard") and `keyboardLabel` ("Show keyboard"): pass\nthem translated. The behaviour comes from `VirtualKeyboardDirective` (`input[virtualKeyboard]`: `applicable()`, `hidden()`,\n`toggle()`), which you can put on an input of your own that opens a popup.'},{heading:`options`,content:`<TypeTable
  type="{
  value: { type: &#x22;string&#x22;, default: '&#x22;&#x22;', description: &#x22;The search text (two-way binding). Also the FormValueControl<string> contract member.&#x22; },
  placeholder: { type: &#x22;string&#x22;, default: '&#x22;Search...&#x22;', description: &#x22;Placeholder text of the inner input.&#x22; },
  disabled: { type: &#x22;boolean&#x22;, default: &#x22;false&#x22;, description: &#x22;Disables the field and both action buttons.&#x22; },
  search: { type: &#x22;OutputEmitterRef<string>&#x22;, description: &#x22;The submitted text: send button click or Enter, Enter in the field (plain bar), never an Event.&#x22; },
  clearLabel: { type: &#x22;string&#x22;, default: '&#x22;Clear search&#x22;', description: &#x22;Accessible name of the clear button. Nothing in the library translates: pass it translated.&#x22; },
  sendLabel: { type: &#x22;string&#x22;, default: '&#x22;Send&#x22;', description: &#x22;Accessible name of the send button. Nothing in the library translates: pass it translated.&#x22; },
  showSend: { type: &#x22;boolean&#x22;, default: &#x22;true&#x22;, description: &#x22;Whether the send button is rendered. When false it is absent from the DOM and the clear button takes its place at the end of the bar: the search is then emitted by Enter in the field (plain bar only).&#x22; },
  hotkey: { type: &#x22;string&#x22;, description: &#x22;Value written to aria-keyshortcuts — informational only, no global key listener is wired.&#x22; },
  size: { type: '&#x22;small&#x22; | &#x22;medium&#x22; | &#x22;large&#x22;', default: '&#x22;large&#x22;', description: &#x22;Field height and icon size.&#x22; },
}"
/>`},{heading:`pitfalls`,content:'Angular hoists a `slot="trailing"` marker onto a block only when that block has a single root node. Putting the\nmarker on an element that is itself inside an `@if`/`@for`, or beside a `@let`, breaks the hoist (the compiler\nreports `NG8011`) and the content lands in the default slot instead. Put the marker on an `<ng-container>`\nwrapping the whole block:'},{heading:`pitfalls`,content:"`searchBarVariants` styles the disabled state with `has-disabled:` (`:has(:disabled)`), which matches **any**\ndisabled descendant — including your own projected content — and greys out the entire pill. Use `aria-disabled`\nplus `pointer-events-none opacity-50` and guard the handler yourself instead of the native `disabled` attribute\non projected content."},{heading:`pitfalls`,content:"Galactik icons render with `display: contents`, so the `<svg>` itself is the flex item — inside the pill's tight\nlayout it collapses without an explicit size. Add `shrink-0` to a bare projected icon; icons already wrapped in\na `<Button>` are unaffected."},{heading:`whats-next`,content:`The inline-form sibling, styled like InputGroup, no send button.`}],headings:[{id:`minimal-example`,content:`Minimal example`},{id:`how-it-works`,content:`How it works`},{id:`recipes`,content:`Recipes`},{id:`projecting-app-actions-on-both-sides-of-the-send-button`,content:`Projecting app actions on both sides of the send button`},{id:`with-suggestions`,content:`With suggestions`},{id:`on-a-landscape-tablet`,content:`On a landscape tablet`},{id:`options`,content:`Options`},{id:`pitfalls`,content:`Pitfalls`},{id:`whats-next`,content:`What's next`}]},o=[{depth:2,url:`#minimal-example`,title:(0,n.jsx)(n.Fragment,{children:`Minimal example`})},{depth:2,url:`#how-it-works`,title:(0,n.jsx)(n.Fragment,{children:`How it works`})},{depth:2,url:`#recipes`,title:(0,n.jsx)(n.Fragment,{children:`Recipes`})},{depth:3,url:`#projecting-app-actions-on-both-sides-of-the-send-button`,title:(0,n.jsx)(n.Fragment,{children:`Projecting app actions on both sides of the send button`})},{depth:2,url:`#with-suggestions`,title:(0,n.jsx)(n.Fragment,{children:`With suggestions`})},{depth:2,url:`#on-a-landscape-tablet`,title:(0,n.jsx)(n.Fragment,{children:`On a landscape tablet`})},{depth:2,url:`#options`,title:(0,n.jsx)(n.Fragment,{children:`Options`})},{depth:2,url:`#pitfalls`,title:(0,n.jsx)(n.Fragment,{children:`Pitfalls`})},{depth:2,url:`#whats-next`,title:(0,n.jsx)(n.Fragment,{children:`What's next`})}];function s(e){let t={a:`a`,code:`code`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,pre:`pre`,span:`span`,strong:`strong`,ul:`ul`,...e.components},{Accordion:r,Accordions:i,Callout:a,Card:o,Cards:s,CodeSample:c,Lang:u,TypeTable:d}=t;return r||l(`Accordion`,!0),i||l(`Accordions`,!0),a||l(`Callout`,!0),o||l(`Card`,!0),s||l(`Cards`,!0),c||l(`CodeSample`,!0),u||l(`Lang`,!0),d||l(`TypeTable`,!0),(0,n.jsxs)(n.Fragment,{children:[(0,n.jsxs)(t.p,{children:[`A self-contained search field — think an application's global search — with a leading magnifier icon and
built-in clear (×) and send controls, distinct from `,(0,n.jsx)(t.a,{href:`/galactik/form/search-input`,children:(0,n.jsx)(t.code,{children:`SearchInput`})}),` which blends into a
form alongside other fields.`]}),`
`,(0,n.jsx)(t.h2,{id:`minimal-example`,children:`Minimal example`}),`
`,(0,n.jsx)(c,{id:`search-bar-basic`,title:`A search field with a submit output`,children:(0,n.jsx)(u,{value:`angular`,children:(0,n.jsx)(n.Fragment,{children:(0,n.jsx)(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-light":`#24292e`,"--shiki-dark":`#e1e4e8`,"--shiki-light-bg":`#fff`,"--shiki-dark-bg":`#24292e`},tabIndex:`0`,title:`sample.component.ts`,icon:`<svg viewBox="0 0 24 24"><path d="M1.125 0C.502 0 0 .502 0 1.125v21.75C0 23.498.502 24 1.125 24h21.75c.623 0 1.125-.502 1.125-1.125V1.125C24 .502 23.498 0 22.875 0zm17.363 9.75c.612 0 1.154.037 1.627.111a6.38 6.38 0 0 1 1.306.34v2.458a3.95 3.95 0 0 0-.643-.361 5.093 5.093 0 0 0-.717-.26 5.453 5.453 0 0 0-1.426-.2c-.3 0-.573.028-.819.086a2.1 2.1 0 0 0-.623.242c-.17.104-.3.229-.393.374a.888.888 0 0 0-.14.49c0 .196.053.373.156.529.104.156.252.304.443.444s.423.276.696.41c.273.135.582.274.926.416.47.197.892.407 1.266.628.374.222.695.473.963.753.268.279.472.598.614.957.142.359.214.776.214 1.253 0 .657-.125 1.21-.373 1.656a3.033 3.033 0 0 1-1.012 1.085 4.38 4.38 0 0 1-1.487.596c-.566.12-1.163.18-1.79.18a9.916 9.916 0 0 1-1.84-.164 5.544 5.544 0 0 1-1.512-.493v-2.63a5.033 5.033 0 0 0 3.237 1.2c.333 0 .624-.03.872-.09.249-.06.456-.144.623-.25.166-.108.29-.234.373-.38a1.023 1.023 0 0 0-.074-1.089 2.12 2.12 0 0 0-.537-.5 5.597 5.597 0 0 0-.807-.444 27.72 27.72 0 0 0-1.007-.436c-.918-.383-1.602-.852-2.053-1.405-.45-.553-.676-1.222-.676-2.005 0-.614.123-1.141.369-1.582.246-.441.58-.804 1.004-1.089a4.494 4.494 0 0 1 1.47-.629 7.536 7.536 0 0 1 1.77-.201zm-15.113.188h9.563v2.166H9.506v9.646H6.789v-9.646H3.375z" fill="currentColor" /></svg>`,children:(0,n.jsxs)(t.code,{children:[(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`import`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` { Component, signal } `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`from`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:` "@angular/core"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`;`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`import`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` { SearchBarComponent } `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`from`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:` "@sinequa/galactik"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`;`})]}),`
`,(0,n.jsx)(t.span,{className:`line`}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`@`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:`Component`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`({`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`  selector: `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`"sample-component"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`,`})]}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`  imports: [SearchBarComponent],`})}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`  template: `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:'`<SearchBar [(value)]="query" placeholder="Search…" (search)="onSearch($event)" />`'}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`,`})]}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`})`})}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`export`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:` class`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:` SampleComponent`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` {`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#E36209`,"--shiki-dark":`#FFAB70`},children:`  query`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:` =`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:` signal`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`(`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`""`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`);`})]}),`
`,(0,n.jsx)(t.span,{className:`line`}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:`  onSearch`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`(`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#E36209`,"--shiki-dark":`#FFAB70`},children:`query`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`:`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#005CC5`,"--shiki-dark":`#79B8FF`},children:` string`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`) {`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`    console.`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:`log`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`(`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`"Submitted:"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`, query);`})]}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`  }`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`}`})})]})})})})}),`
`,(0,n.jsx)(t.h2,{id:`how-it-works`,children:`How it works`}),`
`,(0,n.jsxs)(t.p,{children:[`The clear (×) button appears automatically once `,(0,n.jsx)(t.code,{children:`value`}),` is non-empty and calls `,(0,n.jsx)(t.code,{children:`value.set("")`}),` internally.
`,(0,n.jsx)(t.code,{children:`SearchBar`}),` never navigates or calls a backend itself — `,(0,n.jsx)(t.code,{children:`search`}),` only reports the submitted text, leaving
persistence/navigation entirely to the host.`]}),`
`,(0,n.jsxs)(t.p,{children:[(0,n.jsx)(t.code,{children:`search`}),` is emitted with the current `,(0,n.jsx)(t.code,{children:`value()`}),`, always a `,(0,n.jsx)(t.code,{children:`string`}),`, in these cases:`]}),`
`,(0,n.jsxs)(t.ul,{children:[`
`,(0,n.jsxs)(t.li,{children:[`a click on the send button, or `,(0,n.jsx)(`kbd`,{children:`Enter`}),` pressed while it has the focus;`]}),`
`,(0,n.jsxs)(t.li,{children:[(0,n.jsx)(`kbd`,{children:`Enter`}),` pressed in the field (plain bar only). It is not emitted while an IME composition is running
(that `,(0,n.jsx)(`kbd`,{children:`Enter`}),` validates a candidate) nor while the bar is disabled, and it is emitted for an empty
field too: whether an empty query means anything is up to the host. The keydown is not stopped, so a
`,(0,n.jsx)(t.code,{children:`(keydown.enter)`}),` on the host still hears it.`]}),`
`]}),`
`,(0,n.jsxs)(t.p,{children:[`The bar with `,(0,n.jsx)(t.code,{children:`suggestions`}),` is a combobox: `,(0,n.jsx)(`kbd`,{children:`Enter`}),` in its field commits the active option and does not
emit `,(0,n.jsx)(t.code,{children:`search`}),`, so listen to the send button's output, or to the value you bind, for the free-text query.`]}),`
`,(0,n.jsxs)(t.p,{children:[`The native DOM `,(0,n.jsx)(t.code,{children:`search`}),` event that Chromium fires on `,(0,n.jsx)(`kbd`,{children:`Enter`}),` in an `,(0,n.jsx)(t.code,{children:`<input type="search">`}),` is stopped
inside the component, so `,(0,n.jsx)(t.code,{children:`(search)`}),` on `,(0,n.jsx)(t.code,{children:`<SearchBar>`}),` only ever receives that `,(0,n.jsx)(t.code,{children:`string`}),`.`]}),`
`,(0,n.jsx)(a,{title:`Before the fix`,type:`warn`,children:(0,n.jsxs)(t.p,{children:[`Up to `,(0,n.jsx)(t.code,{children:`@sinequa/galactik`}),` 2.3.0, `,(0,n.jsx)(`kbd`,{children:`Enter`}),` in the field did not emit the output, and `,(0,n.jsx)(t.code,{children:`(search)`}),` on the host
received the browser's native `,(0,n.jsx)(t.code,{children:`search`}),` `,(0,n.jsx)(t.code,{children:`Event`}),` instead of text (a `,(0,n.jsx)(t.code,{children:`[object Event]`}),` in the field or in a URL).
On those versions, listen to `,(0,n.jsx)(t.code,{children:`(keydown.enter)`}),` on the host (reading your bound value) and ignore anything that
is not a string in `,(0,n.jsx)(t.code,{children:`(search)`}),`.`]})}),`
`,(0,n.jsxs)(t.p,{children:[`Content projected into the pill lands in one of two places: the `,(0,n.jsx)(t.strong,{children:`default`}),` slot, between the clear and send
buttons (query-scoped actions like a favourite toggle), or `,(0,n.jsx)(t.code,{children:`slot="trailing"`}),`, after the send button (an
end-of-pill call to action).`]}),`
`,(0,n.jsx)(t.h2,{id:`recipes`,children:`Recipes`}),`
`,(0,n.jsx)(t.h3,{id:`projecting-app-actions-on-both-sides-of-the-send-button`,children:`Projecting app actions on both sides of the send button`}),`
`,(0,n.jsx)(c,{id:`search-bar-slots`,title:`A favourite toggle before send, an AI action after it`,children:(0,n.jsx)(u,{value:`angular`,children:(0,n.jsx)(n.Fragment,{children:(0,n.jsx)(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-light":`#24292e`,"--shiki-dark":`#e1e4e8`,"--shiki-light-bg":`#fff`,"--shiki-dark-bg":`#24292e`},tabIndex:`0`,title:`search-actions.html`,icon:`<svg viewBox="0 0 24 24"><path d="M 6,1 C 4.354992,1 3,2.354992 3,4 v 16 c 0,1.645008 1.354992,3 3,3 h 12 c 1.645008,0 3,-1.354992 3,-3 V 8 7 A 1.0001,1.0001 0 0 0 20.707031,6.2929687 l -5,-5 A 1.0001,1.0001 0 0 0 15,1 h -1 z m 0,2 h 7 v 3 c 0,1.645008 1.354992,3 3,3 h 3 v 11 c 0,0.564129 -0.435871,1 -1,1 H 6 C 5.4358712,21 5,20.564129 5,20 V 4 C 5,3.4358712 5.4358712,3 6,3 Z M 15,3.4140625 18.585937,7 H 16 C 15.435871,7 15,6.5641288 15,6 Z" fill="currentColor" /></svg>`,children:(0,n.jsxs)(t.code,{children:[(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`<`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#B31D28`,"--shiki-light-font-style":`italic`,"--shiki-dark":`#FDAEB7`,"--shiki-dark-font-style":`italic`},children:`SearchBar`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:` [(value)]`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`=`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`"query"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:` (search)`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`=`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`"onSearch($event)"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`>`})]}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#6A737D`,"--shiki-dark":`#6A737D`},children:`  <!-- query-scoped action: sits right before the send button -->`})}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`  <`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#22863A`,"--shiki-dark":`#85E89D`},children:`button`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:` variant`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`=`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`"tertiary"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:` scheme`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`=`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`"neutral"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:` [iconOnly]`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`=`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`"true"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:` size`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`=`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`"sm"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:` type`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`=`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`"button"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:` (click)`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`=`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`"toggleFavorite()"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`>`})]}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`    ★`})}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`  </`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#22863A`,"--shiki-dark":`#85E89D`},children:`button`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`>`})]}),`
`,(0,n.jsx)(t.span,{className:`line`}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#6A737D`,"--shiki-dark":`#6A737D`},children:`  <!-- end-of-pill call to action: stays after the send button -->`})}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`  <`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#22863A`,"--shiki-dark":`#85E89D`},children:`button`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:` variant`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`=`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`"accent"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:` size`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`=`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`"sm"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:` slot`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`=`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`"trailing"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:` type`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`=`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`"button"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:` (click)`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`=`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`"askAI()"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`>Ask AI</`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#22863A`,"--shiki-dark":`#85E89D`},children:`button`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`>`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`</`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#B31D28`,"--shiki-light-font-style":`italic`,"--shiki-dark":`#FDAEB7`,"--shiki-dark-font-style":`italic`},children:`SearchBar`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`>`})]})]})})})})}),`
`,(0,n.jsxs)(t.p,{children:[`Conditional trailing content needs the `,(0,n.jsx)(t.code,{children:`slot="trailing"`}),` marker on an `,(0,n.jsx)(t.code,{children:`<ng-container>`}),` wrapping the block —
Angular only hoists a block's marker onto the block itself when it has a single root node, and a sibling
element or a `,(0,n.jsx)(t.code,{children:`@let`}),` breaks that (see `,(0,n.jsx)(t.a,{href:`#pitfalls`,children:`Pitfalls`}),`).`]}),`
`,(0,n.jsx)(t.h2,{id:`with-suggestions`,children:`With suggestions`}),`
`,(0,n.jsxs)(t.p,{children:[`Without suggestions, `,(0,n.jsx)(t.code,{children:`SearchBar`}),` is a native search field. To show suggestions under it, add the static `,(0,n.jsx)(t.code,{children:`suggestions`}),`
attribute and import `,(0,n.jsx)(t.code,{children:`SearchBarSuggestionsComponent`}),` instead: the inner `,(0,n.jsx)(t.code,{children:`<input>`}),` then carries `,(0,n.jsx)(t.code,{children:`ngCombobox`}),` and is announced
as a combobox, which it is once a popup is attached. The popup is an `,(0,n.jsx)(t.code,{children:`ng-template`}),` bound to the combobox exposed by
`,(0,n.jsx)(t.code,{children:`combobox()`}),`, exactly as for `,(0,n.jsx)(t.a,{href:`/galactik/form/search-input#with-suggestions`,children:(0,n.jsx)(t.code,{children:`SearchInput`})}),`; the send button still submits the free-text
query. The attribute is a choice made once, when the bar is created.`]}),`
`,(0,n.jsx)(t.h2,{id:`on-a-landscape-tablet`,children:`On a landscape tablet`}),`
`,(0,n.jsx)(t.p,{children:`In landscape the on-screen keyboard of an iPad covers half of the screen, and the popup of its suggestions is left with a sliver to
show itself in. While the page is driven with a finger and the screen is landscape, the field gets a keyboard button: it puts
the keyboard away while the field keeps the focus and its popup stays open, and brings it back at the next tap. The field
opens its keyboard as usual each time it takes the focus, and a hardware keyboard types in it all the same. Nothing changes
with a mouse or on a phone held upright (and the plain bar, which has no popup, never shows the button).`}),`
`,(0,n.jsxs)(t.p,{children:[`The button's accessible names are `,(0,n.jsx)(t.code,{children:`hideKeyboardLabel`}),` (default "Hide keyboard") and `,(0,n.jsx)(t.code,{children:`keyboardLabel`}),` ("Show keyboard"): pass
them translated. The behaviour comes from `,(0,n.jsx)(t.code,{children:`VirtualKeyboardDirective`}),` (`,(0,n.jsx)(t.code,{children:`input[virtualKeyboard]`}),`: `,(0,n.jsx)(t.code,{children:`applicable()`}),`, `,(0,n.jsx)(t.code,{children:`hidden()`}),`,
`,(0,n.jsx)(t.code,{children:`toggle()`}),`), which you can put on an input of your own that opens a popup.`]}),`
`,(0,n.jsx)(t.h2,{id:`options`,children:`Options`}),`
`,(0,n.jsx)(d,{type:{value:{type:`string`,default:`""`,description:`The search text (two-way binding). Also the FormValueControl<string> contract member.`},placeholder:{type:`string`,default:`"Search..."`,description:`Placeholder text of the inner input.`},disabled:{type:`boolean`,default:`false`,description:`Disables the field and both action buttons.`},search:{type:`OutputEmitterRef<string>`,description:`The submitted text: send button click or Enter, Enter in the field (plain bar), never an Event.`},clearLabel:{type:`string`,default:`"Clear search"`,description:`Accessible name of the clear button. Nothing in the library translates: pass it translated.`},sendLabel:{type:`string`,default:`"Send"`,description:`Accessible name of the send button. Nothing in the library translates: pass it translated.`},showSend:{type:`boolean`,default:`true`,description:`Whether the send button is rendered. When false it is absent from the DOM and the clear button takes its place at the end of the bar: the search is then emitted by Enter in the field (plain bar only).`},hotkey:{type:`string`,description:`Value written to aria-keyshortcuts — informational only, no global key listener is wired.`},size:{type:`"small" | "medium" | "large"`,default:`"large"`,description:`Field height and icon size.`}}}),`
`,(0,n.jsx)(t.h2,{id:`pitfalls`,children:`Pitfalls`}),`
`,(0,n.jsxs)(i,{children:[(0,n.jsxs)(r,{title:`Conditional trailing content silently falls back to the default slot`,children:[(0,n.jsxs)(t.p,{children:[`Angular hoists a `,(0,n.jsx)(t.code,{children:`slot="trailing"`}),` marker onto a block only when that block has a single root node. Putting the
marker on an element that is itself inside an `,(0,n.jsx)(t.code,{children:`@if`}),`/`,(0,n.jsx)(t.code,{children:`@for`}),`, or beside a `,(0,n.jsx)(t.code,{children:`@let`}),`, breaks the hoist (the compiler
reports `,(0,n.jsx)(t.code,{children:`NG8011`}),`) and the content lands in the default slot instead. Put the marker on an `,(0,n.jsx)(t.code,{children:`<ng-container>`}),`
wrapping the whole block:`]}),(0,n.jsx)(n.Fragment,{children:(0,n.jsx)(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-light":`#24292e`,"--shiki-dark":`#e1e4e8`,"--shiki-light-bg":`#fff`,"--shiki-dark-bg":`#24292e`},tabIndex:`0`,title:`fix`,icon:`<svg viewBox="0 0 24 24"><path d="M 6,1 C 4.354992,1 3,2.354992 3,4 v 16 c 0,1.645008 1.354992,3 3,3 h 12 c 1.645008,0 3,-1.354992 3,-3 V 8 7 A 1.0001,1.0001 0 0 0 20.707031,6.2929687 l -5,-5 A 1.0001,1.0001 0 0 0 15,1 h -1 z m 0,2 h 7 v 3 c 0,1.645008 1.354992,3 3,3 h 3 v 11 c 0,0.564129 -0.435871,1 -1,1 H 6 C 5.4358712,21 5,20.564129 5,20 V 4 C 5,3.4358712 5.4358712,3 6,3 Z M 15,3.4140625 18.585937,7 H 16 C 15.435871,7 15,6.5641288 15,6 Z" fill="currentColor" /></svg>`,children:(0,n.jsxs)(t.code,{children:[(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`<`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#22863A`,"--shiki-dark":`#85E89D`},children:`ng-container`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:` slot`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`=`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`"trailing"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`>`})]}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`  @if (allowAI()) {`})}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`    <`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#22863A`,"--shiki-dark":`#85E89D`},children:`button`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:` variant`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`=`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`"accent"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:` size`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`=`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`"sm"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:` type`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`=`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`"button"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`>Ask AI</`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#22863A`,"--shiki-dark":`#85E89D`},children:`button`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`>`})]}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`  }`})}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`</`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#22863A`,"--shiki-dark":`#85E89D`},children:`ng-container`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`>`})]})]})})})]}),(0,n.jsx)(r,{title:`Projecting a disabled action greys out and disables the whole search bar`,children:(0,n.jsxs)(t.p,{children:[(0,n.jsx)(t.code,{children:`searchBarVariants`}),` styles the disabled state with `,(0,n.jsx)(t.code,{children:`has-disabled:`}),` (`,(0,n.jsx)(t.code,{children:`:has(:disabled)`}),`), which matches `,(0,n.jsx)(t.strong,{children:`any`}),`
disabled descendant — including your own projected content — and greys out the entire pill. Use `,(0,n.jsx)(t.code,{children:`aria-disabled`}),`
plus `,(0,n.jsx)(t.code,{children:`pointer-events-none opacity-50`}),` and guard the handler yourself instead of the native `,(0,n.jsx)(t.code,{children:`disabled`}),` attribute
on projected content.`]})}),(0,n.jsx)(r,{title:`A projected bare icon collapses to zero width`,children:(0,n.jsxs)(t.p,{children:[`Galactik icons render with `,(0,n.jsx)(t.code,{children:`display: contents`}),`, so the `,(0,n.jsx)(t.code,{children:`<svg>`}),` itself is the flex item — inside the pill's tight
layout it collapses without an explicit size. Add `,(0,n.jsx)(t.code,{children:`shrink-0`}),` to a bare projected icon; icons already wrapped in
a `,(0,n.jsx)(t.code,{children:`<Button>`}),` are unaffected.`]})})]}),`
`,(0,n.jsx)(t.h2,{id:`whats-next`,children:`What's next`}),`
`,(0,n.jsx)(s,{children:(0,n.jsx)(o,{title:`Search Input`,href:`/galactik/form/search-input`,children:(0,n.jsx)(t.p,{children:`The inline-form sibling, styled like InputGroup, no send button.`})})})]})}function c(e={}){let{wrapper:t}=e.components||{};return t?(0,n.jsx)(t,{...e,children:(0,n.jsx)(s,{...e})}):s(e)}function l(e,t){throw Error(`Expected `+(t?`component`:`object`)+" `"+e+"` to be defined: you likely forgot to import, pass, or provide it.")}export{i as _markdown,c as default,r as frontmatter,a as structuredData,o as toc};