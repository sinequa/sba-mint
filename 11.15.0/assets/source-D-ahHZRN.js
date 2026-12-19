import{r as e}from"./rolldown-runtime-XKyaHtl9.js";import{t}from"./jsx-runtime-LKYXHABd.js";var n=e(t()),r={title:`Search Input`,description:`A search field styled like InputGroup, meant to sit inline among other form fields rather than standing alone as a pill.`,icon:`SearchSlash`},i=`

\`SearchInput\` reuses [\`InputGroup\`](/galactik/form/input)'s visual system (icon slots, border/focus/disabled states) and
adds only a clear (×) button — no send button, no pill shape. For a self-contained search field with its own
submit control, see [\`SearchBar\`](/galactik/form/search-bar) instead.

## Minimal example [#minimal-example]

<CodeSample id="search-input-basic" title="A search field inline with other fields">
  <Lang value="angular">
    \`\`\`ts title="sample.component.ts"
    import { Component, signal } from "@angular/core";
    import { SearchInputComponent, InputComponent, InputControlDirective } from "@sinequa/galactik";

    @Component({
      selector: "sample-component",
      imports: [SearchInputComponent, InputComponent, InputControlDirective],
      template: \`
        <form class="flex flex-col gap-4">
          <input-group>
            <input input-control type="text" placeholder="First name" />
          </input-group>

          <SearchInput [(value)]="query" placeholder="Search documents…" />
        </form>
      \`,
    })
    export class SampleComponent {
      query = signal("");
    }
    \`\`\`
  </Lang>
</CodeSample>

## With suggestions [#with-suggestions]

Without suggestions, \`SearchInput\` is a native search field. To show a list of suggestions under it, add the static
\`suggestions\` attribute and import \`SearchInputSuggestionsComponent\` instead: its inner \`<input>\` then carries
\`ngCombobox\`, so assistive technology announces a combobox only when there is a popup to go with it. The popup is yours:
an \`ng-template\` bound to the combobox the component exposes through \`combobox()\`.

<CodeSample id="search-input-suggestions" title="A search field with a suggestions list">
  <Lang value="angular">
    \`\`\`ts title="sample.component.ts"
    import { ComboboxPopup, ComboboxWidget } from "@angular/aria/combobox";
    import { Listbox, Option } from "@angular/aria/listbox";
    import { Component, computed, signal } from "@angular/core";
    import { SearchInputSuggestionsComponent } from "@sinequa/galactik";

    const FRUITS = ["Apple", "Apricot", "Banana", "Cherry"];

    @Component({
      selector: "sample-component",
      imports: [SearchInputSuggestionsComponent, ComboboxPopup, ComboboxWidget, Listbox, Option],
      template: \`
        <SearchInput suggestions #si aria-label="Fruit" [(value)]="query" />

        <ng-template ngComboboxPopup [combobox]="si.combobox()">
          <ul
            ngComboboxWidget
            ngListbox
            #lb="ngListbox"
            focusMode="activedescendant"
            selectionMode="explicit"
            [activeDescendant]="lb.activeDescendant()"
            (valueChange)="pick($event)">
            @for (fruit of matches(); track fruit) {
              <li ngOption [value]="fruit">{{ fruit }}</li>
            }
          </ul>
        </ng-template>
      \`,
    })
    export class SampleComponent {
      query = signal("");
      matches = computed(() => FRUITS.filter(fruit => fruit.toLowerCase().includes(this.query().toLowerCase())));

      pick(values: readonly string[]) {
        const picked = values.at(-1);
        if (picked) this.query.set(picked);
      }
    }
    \`\`\`
  </Lang>
</CodeSample>

The \`suggestions\` attribute is a choice made once, when the field is created: it cannot be bound or toggled afterwards.
\`SearchBar\` works the same way (\`SearchBarSuggestionsComponent\`).

## On a landscape tablet [#on-a-landscape-tablet]

In landscape the on-screen keyboard of an iPad covers half of the screen, and the popup of its suggestions is left with a sliver to
show itself in. While the page is driven with a finger and the screen is landscape, the field gets a keyboard button: it puts
the keyboard away while the field keeps the focus and its popup stays open, and brings it back at the next tap. The field
opens its keyboard as usual each time it takes the focus, and a hardware keyboard types in it all the same. Nothing changes
with a mouse or on a phone held upright (and the plain field, which has no popup, never shows the button).

The button's accessible names are \`hideKeyboardLabel\` (default "Hide keyboard") and \`keyboardLabel\` ("Show keyboard"): pass
them translated. The behaviour comes from \`VirtualKeyboardDirective\` (\`input[virtualKeyboard]\`: \`applicable()\`, \`hidden()\`,
\`toggle()\`), which you can put on an input of your own that opens a popup.

## Options [#options]

<TypeTable
  type="{
  value: { type: &#x22;string&#x22;, default: '&#x22;&#x22;', description: &#x22;The search text (two-way binding). Also the FormValueControl<string> contract member.&#x22; },
  placeholder: { type: &#x22;string&#x22;, default: '&#x22;Search...&#x22;', description: &#x22;Placeholder text of the inner input.&#x22; },
  disabled: { type: &#x22;boolean&#x22;, default: &#x22;false&#x22;, description: &#x22;Disables the field and dims the host.&#x22; },
  clearLabel: { type: &#x22;string&#x22;, default: '&#x22;Clear search&#x22;', description: &#x22;Accessible name of the clear button. Nothing in the library translates: pass it translated.&#x22; },
  hotkey: { type: &#x22;string&#x22;, description: &#x22;Value written to aria-keyshortcuts — informational only, no global key listener is wired.&#x22; },
}"
/>

## Pitfalls [#pitfalls]

<Accordions>
  <Accordion title="A test on input.disabled fails on a field with suggestions">
    Only with the \`suggestions\` attribute: the inner \`<input>\` then carries the combobox directive, which takes over
    \`[disabled]\` and exposes \`aria-disabled="true"\` and \`readonly\`, while the host is dimmed and ignores the pointer. The DOM
    \`disabled\` property stays \`false\`, and the field stays reachable with \`Tab\`. Assert on \`input.getAttribute("aria-disabled")\`
    instead. This follows the combobox pattern, which wants a disabled field to remain focusable. Without \`suggestions\` the
    field is a native input and \`disabled\` is the DOM property.
  </Accordion>

  <Accordion title="Pressing Enter doesn't submit anything">
    Expected — \`SearchInput\` has no \`search\` output and no send button by design: submission is driven by the
    surrounding form (native \`submit\`, a button, or \`(keydown.enter)\` on the input), consistent with it being "just
    another field" in a larger form. A \`(search)\` written on \`<SearchInput>\` would only listen to the browser's native
    \`search\` event (an \`Event\`, not text): do not use it. Reach for \`SearchBar\` when a self-contained field with its own submit is
    wanted.
  </Accordion>
</Accordions>

## What's next [#whats-next]

<Cards>
  <Card title="Search Bar" href="/galactik/form/search-bar">
    The self-contained sibling — a pill with its own clear and send controls.
  </Card>
</Cards>
`,a={contents:[{heading:void 0,content:"`SearchInput` reuses `InputGroup`'s visual system (icon slots, border/focus/disabled states) and\nadds only a clear (×) button — no send button, no pill shape. For a self-contained search field with its own\nsubmit control, see `SearchBar` instead."},{heading:`with-suggestions`,content:"Without suggestions, `SearchInput` is a native search field. To show a list of suggestions under it, add the static\n`suggestions` attribute and import `SearchInputSuggestionsComponent` instead: its inner `<input>` then carries\n`ngCombobox`, so assistive technology announces a combobox only when there is a popup to go with it. The popup is yours:\nan `ng-template` bound to the combobox the component exposes through `combobox()`."},{heading:`with-suggestions`,content:"The `suggestions` attribute is a choice made once, when the field is created: it cannot be bound or toggled afterwards.\n`SearchBar` works the same way (`SearchBarSuggestionsComponent`)."},{heading:`on-a-landscape-tablet`,content:`In landscape the on-screen keyboard of an iPad covers half of the screen, and the popup of its suggestions is left with a sliver to
show itself in. While the page is driven with a finger and the screen is landscape, the field gets a keyboard button: it puts
the keyboard away while the field keeps the focus and its popup stays open, and brings it back at the next tap. The field
opens its keyboard as usual each time it takes the focus, and a hardware keyboard types in it all the same. Nothing changes
with a mouse or on a phone held upright (and the plain field, which has no popup, never shows the button).`},{heading:`on-a-landscape-tablet`,content:'The button\'s accessible names are `hideKeyboardLabel` (default "Hide keyboard") and `keyboardLabel` ("Show keyboard"): pass\nthem translated. The behaviour comes from `VirtualKeyboardDirective` (`input[virtualKeyboard]`: `applicable()`, `hidden()`,\n`toggle()`), which you can put on an input of your own that opens a popup.'},{heading:`options`,content:`<TypeTable
  type="{
  value: { type: &#x22;string&#x22;, default: '&#x22;&#x22;', description: &#x22;The search text (two-way binding). Also the FormValueControl<string> contract member.&#x22; },
  placeholder: { type: &#x22;string&#x22;, default: '&#x22;Search...&#x22;', description: &#x22;Placeholder text of the inner input.&#x22; },
  disabled: { type: &#x22;boolean&#x22;, default: &#x22;false&#x22;, description: &#x22;Disables the field and dims the host.&#x22; },
  clearLabel: { type: &#x22;string&#x22;, default: '&#x22;Clear search&#x22;', description: &#x22;Accessible name of the clear button. Nothing in the library translates: pass it translated.&#x22; },
  hotkey: { type: &#x22;string&#x22;, description: &#x22;Value written to aria-keyshortcuts — informational only, no global key listener is wired.&#x22; },
}"
/>`},{heading:`pitfalls`,content:'Only with the `suggestions` attribute: the inner `<input>` then carries the combobox directive, which takes over\n`[disabled]` and exposes `aria-disabled="true"` and `readonly`, while the host is dimmed and ignores the pointer. The DOM\n`disabled` property stays `false`, and the field stays reachable with `Tab`. Assert on `input.getAttribute("aria-disabled")`\ninstead. This follows the combobox pattern, which wants a disabled field to remain focusable. Without `suggestions` the\nfield is a native input and `disabled` is the DOM property.'},{heading:`pitfalls`,content:'Expected — `SearchInput` has no `search` output and no send button by design: submission is driven by the\nsurrounding form (native `submit`, a button, or `(keydown.enter)` on the input), consistent with it being "just\nanother field" in a larger form. A `(search)` written on `<SearchInput>` would only listen to the browser\'s native\n`search` event (an `Event`, not text): do not use it. Reach for `SearchBar` when a self-contained field with its own submit is\nwanted.'},{heading:`whats-next`,content:`The self-contained sibling — a pill with its own clear and send controls.`}],headings:[{id:`minimal-example`,content:`Minimal example`},{id:`with-suggestions`,content:`With suggestions`},{id:`on-a-landscape-tablet`,content:`On a landscape tablet`},{id:`options`,content:`Options`},{id:`pitfalls`,content:`Pitfalls`},{id:`whats-next`,content:`What's next`}]},o=[{depth:2,url:`#minimal-example`,title:(0,n.jsx)(n.Fragment,{children:`Minimal example`})},{depth:2,url:`#with-suggestions`,title:(0,n.jsx)(n.Fragment,{children:`With suggestions`})},{depth:2,url:`#on-a-landscape-tablet`,title:(0,n.jsx)(n.Fragment,{children:`On a landscape tablet`})},{depth:2,url:`#options`,title:(0,n.jsx)(n.Fragment,{children:`Options`})},{depth:2,url:`#pitfalls`,title:(0,n.jsx)(n.Fragment,{children:`Pitfalls`})},{depth:2,url:`#whats-next`,title:(0,n.jsx)(n.Fragment,{children:`What's next`})}];function s(e){let t={a:`a`,code:`code`,h2:`h2`,p:`p`,pre:`pre`,span:`span`,...e.components},{Accordion:r,Accordions:i,Card:a,Cards:o,CodeSample:s,Lang:c,TypeTable:u}=t;return r||l(`Accordion`,!0),i||l(`Accordions`,!0),a||l(`Card`,!0),o||l(`Cards`,!0),s||l(`CodeSample`,!0),c||l(`Lang`,!0),u||l(`TypeTable`,!0),(0,n.jsxs)(n.Fragment,{children:[(0,n.jsxs)(t.p,{children:[(0,n.jsx)(t.code,{children:`SearchInput`}),` reuses `,(0,n.jsx)(t.a,{href:`/galactik/form/input`,children:(0,n.jsx)(t.code,{children:`InputGroup`})}),`'s visual system (icon slots, border/focus/disabled states) and
adds only a clear (×) button — no send button, no pill shape. For a self-contained search field with its own
submit control, see `,(0,n.jsx)(t.a,{href:`/galactik/form/search-bar`,children:(0,n.jsx)(t.code,{children:`SearchBar`})}),` instead.`]}),`
`,(0,n.jsx)(t.h2,{id:`minimal-example`,children:`Minimal example`}),`
`,(0,n.jsx)(s,{id:`search-input-basic`,title:`A search field inline with other fields`,children:(0,n.jsx)(c,{value:`angular`,children:(0,n.jsx)(n.Fragment,{children:(0,n.jsx)(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-light":`#24292e`,"--shiki-dark":`#e1e4e8`,"--shiki-light-bg":`#fff`,"--shiki-dark-bg":`#24292e`},tabIndex:`0`,title:`sample.component.ts`,icon:`<svg viewBox="0 0 24 24"><path d="M1.125 0C.502 0 0 .502 0 1.125v21.75C0 23.498.502 24 1.125 24h21.75c.623 0 1.125-.502 1.125-1.125V1.125C24 .502 23.498 0 22.875 0zm17.363 9.75c.612 0 1.154.037 1.627.111a6.38 6.38 0 0 1 1.306.34v2.458a3.95 3.95 0 0 0-.643-.361 5.093 5.093 0 0 0-.717-.26 5.453 5.453 0 0 0-1.426-.2c-.3 0-.573.028-.819.086a2.1 2.1 0 0 0-.623.242c-.17.104-.3.229-.393.374a.888.888 0 0 0-.14.49c0 .196.053.373.156.529.104.156.252.304.443.444s.423.276.696.41c.273.135.582.274.926.416.47.197.892.407 1.266.628.374.222.695.473.963.753.268.279.472.598.614.957.142.359.214.776.214 1.253 0 .657-.125 1.21-.373 1.656a3.033 3.033 0 0 1-1.012 1.085 4.38 4.38 0 0 1-1.487.596c-.566.12-1.163.18-1.79.18a9.916 9.916 0 0 1-1.84-.164 5.544 5.544 0 0 1-1.512-.493v-2.63a5.033 5.033 0 0 0 3.237 1.2c.333 0 .624-.03.872-.09.249-.06.456-.144.623-.25.166-.108.29-.234.373-.38a1.023 1.023 0 0 0-.074-1.089 2.12 2.12 0 0 0-.537-.5 5.597 5.597 0 0 0-.807-.444 27.72 27.72 0 0 0-1.007-.436c-.918-.383-1.602-.852-2.053-1.405-.45-.553-.676-1.222-.676-2.005 0-.614.123-1.141.369-1.582.246-.441.58-.804 1.004-1.089a4.494 4.494 0 0 1 1.47-.629 7.536 7.536 0 0 1 1.77-.201zm-15.113.188h9.563v2.166H9.506v9.646H6.789v-9.646H3.375z" fill="currentColor" /></svg>`,children:(0,n.jsxs)(t.code,{children:[(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`import`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` { Component, signal } `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`from`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:` "@angular/core"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`;`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`import`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` { SearchInputComponent, InputComponent, InputControlDirective } `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`from`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:` "@sinequa/galactik"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`;`})]}),`
`,(0,n.jsx)(t.span,{className:`line`}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`@`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:`Component`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`({`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`  selector: `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`"sample-component"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`,`})]}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`  imports: [SearchInputComponent, InputComponent, InputControlDirective],`})}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`  template: `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:"`"})]}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`    <form class="flex flex-col gap-4">`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`      <input-group>`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`        <input input-control type="text" placeholder="First name" />`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`      </input-group>`})}),`
`,(0,n.jsx)(t.span,{className:`line`}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`      <SearchInput [(value)]="query" placeholder="Search documents…" />`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`    </form>`})}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:"  `"}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`,`})]}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`})`})}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`export`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:` class`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:` SampleComponent`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` {`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#E36209`,"--shiki-dark":`#FFAB70`},children:`  query`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:` =`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:` signal`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`(`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`""`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`);`})]}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`}`})})]})})})})}),`
`,(0,n.jsx)(t.h2,{id:`with-suggestions`,children:`With suggestions`}),`
`,(0,n.jsxs)(t.p,{children:[`Without suggestions, `,(0,n.jsx)(t.code,{children:`SearchInput`}),` is a native search field. To show a list of suggestions under it, add the static
`,(0,n.jsx)(t.code,{children:`suggestions`}),` attribute and import `,(0,n.jsx)(t.code,{children:`SearchInputSuggestionsComponent`}),` instead: its inner `,(0,n.jsx)(t.code,{children:`<input>`}),` then carries
`,(0,n.jsx)(t.code,{children:`ngCombobox`}),`, so assistive technology announces a combobox only when there is a popup to go with it. The popup is yours:
an `,(0,n.jsx)(t.code,{children:`ng-template`}),` bound to the combobox the component exposes through `,(0,n.jsx)(t.code,{children:`combobox()`}),`.`]}),`
`,(0,n.jsx)(s,{id:`search-input-suggestions`,title:`A search field with a suggestions list`,children:(0,n.jsx)(c,{value:`angular`,children:(0,n.jsx)(n.Fragment,{children:(0,n.jsx)(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-light":`#24292e`,"--shiki-dark":`#e1e4e8`,"--shiki-light-bg":`#fff`,"--shiki-dark-bg":`#24292e`},tabIndex:`0`,title:`sample.component.ts`,icon:`<svg viewBox="0 0 24 24"><path d="M1.125 0C.502 0 0 .502 0 1.125v21.75C0 23.498.502 24 1.125 24h21.75c.623 0 1.125-.502 1.125-1.125V1.125C24 .502 23.498 0 22.875 0zm17.363 9.75c.612 0 1.154.037 1.627.111a6.38 6.38 0 0 1 1.306.34v2.458a3.95 3.95 0 0 0-.643-.361 5.093 5.093 0 0 0-.717-.26 5.453 5.453 0 0 0-1.426-.2c-.3 0-.573.028-.819.086a2.1 2.1 0 0 0-.623.242c-.17.104-.3.229-.393.374a.888.888 0 0 0-.14.49c0 .196.053.373.156.529.104.156.252.304.443.444s.423.276.696.41c.273.135.582.274.926.416.47.197.892.407 1.266.628.374.222.695.473.963.753.268.279.472.598.614.957.142.359.214.776.214 1.253 0 .657-.125 1.21-.373 1.656a3.033 3.033 0 0 1-1.012 1.085 4.38 4.38 0 0 1-1.487.596c-.566.12-1.163.18-1.79.18a9.916 9.916 0 0 1-1.84-.164 5.544 5.544 0 0 1-1.512-.493v-2.63a5.033 5.033 0 0 0 3.237 1.2c.333 0 .624-.03.872-.09.249-.06.456-.144.623-.25.166-.108.29-.234.373-.38a1.023 1.023 0 0 0-.074-1.089 2.12 2.12 0 0 0-.537-.5 5.597 5.597 0 0 0-.807-.444 27.72 27.72 0 0 0-1.007-.436c-.918-.383-1.602-.852-2.053-1.405-.45-.553-.676-1.222-.676-2.005 0-.614.123-1.141.369-1.582.246-.441.58-.804 1.004-1.089a4.494 4.494 0 0 1 1.47-.629 7.536 7.536 0 0 1 1.77-.201zm-15.113.188h9.563v2.166H9.506v9.646H6.789v-9.646H3.375z" fill="currentColor" /></svg>`,children:(0,n.jsxs)(t.code,{children:[(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`import`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` { ComboboxPopup, ComboboxWidget } `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`from`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:` "@angular/aria/combobox"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`;`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`import`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` { Listbox, Option } `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`from`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:` "@angular/aria/listbox"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`;`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`import`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` { Component, computed, signal } `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`from`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:` "@angular/core"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`;`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`import`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` { SearchInputSuggestionsComponent } `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`from`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:` "@sinequa/galactik"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`;`})]}),`
`,(0,n.jsx)(t.span,{className:`line`}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`const`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#005CC5`,"--shiki-dark":`#79B8FF`},children:` FRUITS`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:` =`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` [`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`"Apple"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`, `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`"Apricot"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`, `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`"Banana"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`, `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`"Cherry"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`];`})]}),`
`,(0,n.jsx)(t.span,{className:`line`}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`@`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:`Component`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`({`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`  selector: `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`"sample-component"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`,`})]}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`  imports: [SearchInputSuggestionsComponent, ComboboxPopup, ComboboxWidget, Listbox, Option],`})}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`  template: `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:"`"})]}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`    <SearchInput suggestions #si aria-label="Fruit" [(value)]="query" />`})}),`
`,(0,n.jsx)(t.span,{className:`line`}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`    <ng-template ngComboboxPopup [combobox]="si.combobox()">`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`      <ul`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`        ngComboboxWidget`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`        ngListbox`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`        #lb="ngListbox"`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`        focusMode="activedescendant"`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`        selectionMode="explicit"`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`        [activeDescendant]="lb.activeDescendant()"`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`        (valueChange)="pick($event)">`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`        @for (fruit of matches(); track fruit) {`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`          <li ngOption [value]="fruit">{{ fruit }}</li>`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`        }`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`      </ul>`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`    </ng-template>`})}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:"  `"}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`,`})]}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`})`})}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`export`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:` class`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:` SampleComponent`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` {`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#E36209`,"--shiki-dark":`#FFAB70`},children:`  query`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:` =`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:` signal`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`(`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`""`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`);`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#E36209`,"--shiki-dark":`#FFAB70`},children:`  matches`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:` =`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:` computed`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`(() `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`=>`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#005CC5`,"--shiki-dark":`#79B8FF`},children:` FRUITS`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`.`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:`filter`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`(`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#E36209`,"--shiki-dark":`#FFAB70`},children:`fruit`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:` =>`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` fruit.`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:`toLowerCase`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`().`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:`includes`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`(`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#005CC5`,"--shiki-dark":`#79B8FF`},children:`this`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`.`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:`query`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`().`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:`toLowerCase`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`())));`})]}),`
`,(0,n.jsx)(t.span,{className:`line`}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:`  pick`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`(`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#E36209`,"--shiki-dark":`#FFAB70`},children:`values`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`:`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:` readonly`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#005CC5`,"--shiki-dark":`#79B8FF`},children:` string`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`[]) {`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`    const`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#005CC5`,"--shiki-dark":`#79B8FF`},children:` picked`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:` =`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` values.`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:`at`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`(`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`-`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#005CC5`,"--shiki-dark":`#79B8FF`},children:`1`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`);`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`    if`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` (picked) `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#005CC5`,"--shiki-dark":`#79B8FF`},children:`this`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`.query.`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:`set`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`(picked);`})]}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`  }`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`}`})})]})})})})}),`
`,(0,n.jsxs)(t.p,{children:[`The `,(0,n.jsx)(t.code,{children:`suggestions`}),` attribute is a choice made once, when the field is created: it cannot be bound or toggled afterwards.
`,(0,n.jsx)(t.code,{children:`SearchBar`}),` works the same way (`,(0,n.jsx)(t.code,{children:`SearchBarSuggestionsComponent`}),`).`]}),`
`,(0,n.jsx)(t.h2,{id:`on-a-landscape-tablet`,children:`On a landscape tablet`}),`
`,(0,n.jsx)(t.p,{children:`In landscape the on-screen keyboard of an iPad covers half of the screen, and the popup of its suggestions is left with a sliver to
show itself in. While the page is driven with a finger and the screen is landscape, the field gets a keyboard button: it puts
the keyboard away while the field keeps the focus and its popup stays open, and brings it back at the next tap. The field
opens its keyboard as usual each time it takes the focus, and a hardware keyboard types in it all the same. Nothing changes
with a mouse or on a phone held upright (and the plain field, which has no popup, never shows the button).`}),`
`,(0,n.jsxs)(t.p,{children:[`The button's accessible names are `,(0,n.jsx)(t.code,{children:`hideKeyboardLabel`}),` (default "Hide keyboard") and `,(0,n.jsx)(t.code,{children:`keyboardLabel`}),` ("Show keyboard"): pass
them translated. The behaviour comes from `,(0,n.jsx)(t.code,{children:`VirtualKeyboardDirective`}),` (`,(0,n.jsx)(t.code,{children:`input[virtualKeyboard]`}),`: `,(0,n.jsx)(t.code,{children:`applicable()`}),`, `,(0,n.jsx)(t.code,{children:`hidden()`}),`,
`,(0,n.jsx)(t.code,{children:`toggle()`}),`), which you can put on an input of your own that opens a popup.`]}),`
`,(0,n.jsx)(t.h2,{id:`options`,children:`Options`}),`
`,(0,n.jsx)(u,{type:{value:{type:`string`,default:`""`,description:`The search text (two-way binding). Also the FormValueControl<string> contract member.`},placeholder:{type:`string`,default:`"Search..."`,description:`Placeholder text of the inner input.`},disabled:{type:`boolean`,default:`false`,description:`Disables the field and dims the host.`},clearLabel:{type:`string`,default:`"Clear search"`,description:`Accessible name of the clear button. Nothing in the library translates: pass it translated.`},hotkey:{type:`string`,description:`Value written to aria-keyshortcuts — informational only, no global key listener is wired.`}}}),`
`,(0,n.jsx)(t.h2,{id:`pitfalls`,children:`Pitfalls`}),`
`,(0,n.jsxs)(i,{children:[(0,n.jsx)(r,{title:`A test on input.disabled fails on a field with suggestions`,children:(0,n.jsxs)(t.p,{children:[`Only with the `,(0,n.jsx)(t.code,{children:`suggestions`}),` attribute: the inner `,(0,n.jsx)(t.code,{children:`<input>`}),` then carries the combobox directive, which takes over
`,(0,n.jsx)(t.code,{children:`[disabled]`}),` and exposes `,(0,n.jsx)(t.code,{children:`aria-disabled="true"`}),` and `,(0,n.jsx)(t.code,{children:`readonly`}),`, while the host is dimmed and ignores the pointer. The DOM
`,(0,n.jsx)(t.code,{children:`disabled`}),` property stays `,(0,n.jsx)(t.code,{children:`false`}),`, and the field stays reachable with `,(0,n.jsx)(t.code,{children:`Tab`}),`. Assert on `,(0,n.jsx)(t.code,{children:`input.getAttribute("aria-disabled")`}),`
instead. This follows the combobox pattern, which wants a disabled field to remain focusable. Without `,(0,n.jsx)(t.code,{children:`suggestions`}),` the
field is a native input and `,(0,n.jsx)(t.code,{children:`disabled`}),` is the DOM property.`]})}),(0,n.jsx)(r,{title:`Pressing Enter doesn't submit anything`,children:(0,n.jsxs)(t.p,{children:[`Expected — `,(0,n.jsx)(t.code,{children:`SearchInput`}),` has no `,(0,n.jsx)(t.code,{children:`search`}),` output and no send button by design: submission is driven by the
surrounding form (native `,(0,n.jsx)(t.code,{children:`submit`}),`, a button, or `,(0,n.jsx)(t.code,{children:`(keydown.enter)`}),` on the input), consistent with it being "just
another field" in a larger form. A `,(0,n.jsx)(t.code,{children:`(search)`}),` written on `,(0,n.jsx)(t.code,{children:`<SearchInput>`}),` would only listen to the browser's native
`,(0,n.jsx)(t.code,{children:`search`}),` event (an `,(0,n.jsx)(t.code,{children:`Event`}),`, not text): do not use it. Reach for `,(0,n.jsx)(t.code,{children:`SearchBar`}),` when a self-contained field with its own submit is
wanted.`]})})]}),`
`,(0,n.jsx)(t.h2,{id:`whats-next`,children:`What's next`}),`
`,(0,n.jsx)(o,{children:(0,n.jsx)(a,{title:`Search Bar`,href:`/galactik/form/search-bar`,children:(0,n.jsx)(t.p,{children:`The self-contained sibling — a pill with its own clear and send controls.`})})})]})}function c(e={}){let{wrapper:t}=e.components||{};return t?(0,n.jsx)(t,{...e,children:(0,n.jsx)(s,{...e})}):s(e)}function l(e,t){throw Error(`Expected `+(t?`component`:`object`)+" `"+e+"` to be defined: you likely forgot to import, pass, or provide it.")}export{i as _markdown,c as default,r as frontmatter,a as structuredData,o as toc};