import{r as e}from"./rolldown-runtime-XKyaHtl9.js";import{t}from"./jsx-runtime-LKYXHABd.js";var n=e(t()),r={title:`Tag Input`,description:`A free-text field that turns what is typed into removable tags — comma or Enter adds one, Backspace removes the last, duplicates are ignored.`,icon:`Tags`},i=`

\`TagInput\` collects a list of short free-text labels — keywords, categories, e-mail addresses — in one field. The tags
sit inside the field, before the text being typed. It reuses [\`InputGroup\`](/galactik/form/input)'s visual system (border,
focus, disabled and error states) and shows each tag as a [\`Tag\`](/galactik/display/tag) with a remove button.

For a choice among known options, with suggestions, use [\`Autocomplete\`](/galactik/form/autocomplete) instead: \`TagInput\`
never proposes anything and accepts any text.

## Minimal example [#minimal-example]

<CodeSample id="tag-input-basic" title="A field of tags">
  <Lang value="angular">
    \`\`\`ts title="sample.component.ts"
    import { Component, signal } from "@angular/core";
    import { TagInputComponent } from "@sinequa/galactik";

    @Component({
      selector: "sample-component",
      imports: [TagInputComponent],
      template: \`<TagInput aria-label="Tags" placeholder="Type a tag and press comma…" [(value)]="tags" />\`,
    })
    export class SampleComponent {
      tags = signal<string[]>(["design", "angular"]);
    }
    \`\`\`
  </Lang>
</CodeSample>

## How it works [#how-it-works]

\`TagInput\` is a signal forms \`FormValueControl<string[]>\`: bind it with \`[(value)]\`, or as a form field.

<CodeSample id="tag-input-form" title="As a signal forms field">
  <Lang value="angular">
    \`\`\`ts title="sample.component.ts"
    import { Component, signal } from "@angular/core";
    import { form, FormField, required } from "@angular/forms/signals";
    import { TagInputComponent } from "@sinequa/galactik";

    @Component({
      selector: "sample-component",
      imports: [TagInputComponent, FormField],
      template: \`
        <form>
          <TagInput
            aria-label="Keywords"
            [scheme]="keywords().touched() && keywords().invalid() ? 'error' : 'default'"
            [formField]="keywordsForm.keywords" />
        </form>
      \`,
    })
    export class SampleComponent {
      private readonly model = signal({ keywords: [] as string[] });
      protected readonly keywordsForm = form(this.model, path => required(path.keywords));
      protected readonly keywords = this.keywordsForm.keywords;
    }
    \`\`\`
  </Lang>
</CodeSample>

What typing does:

* **The separator** (\`,\` by default; \`separator=",;"\` gives several) and **Enter** add the tag being typed. Enter never
  submits the surrounding form.
* A tag is trimmed. An empty one is ignored, and so is a duplicate **whatever its case** — the first spelling stays.
* **Backspace** in an empty field removes the last tag. The remove button of a tag removes that one.
* **Pasting** \`a, b, c\` (or one tag per line) adds three tags.
* **Leaving the field** adds what is typed (\`addOnBlur\`, on by default), so a Save button never loses the last word.

## Options [#options]

<TypeTable
  type="{
  value: { type: &#x22;string[]&#x22;, default: &#x22;[]&#x22;, description: &#x22;The tags, in the order they were added (two-way binding). Also the FormValueControl<string[]> contract member.&#x22; },
  placeholder: { type: &#x22;string&#x22;, default: '&#x22;Add a tag…&#x22;', description: &#x22;Shown only while there is no tag.&#x22; },
  separator: { type: &#x22;string&#x22;, default: '&#x22;,&#x22;', description: &#x22;The character(s) that add the tag being typed, besides Enter.&#x22; },
  addOnBlur: { type: &#x22;boolean&#x22;, default: &#x22;true&#x22;, description: &#x22;Adds what is typed when the field loses focus.&#x22; },
  disabled: { type: &#x22;boolean&#x22;, default: &#x22;false&#x22;, description: &#x22;Disables the field and every remove button; dims the host.&#x22; },
  readonly: { type: &#x22;boolean&#x22;, default: &#x22;false&#x22;, description: &#x22;The tags stay visible but cannot be changed.&#x22; },
  scheme: { type: '&#x22;default&#x22; | &#x22;success&#x22; | &#x22;error&#x22;', default: '&#x22;default&#x22;', description: &#x22;The InputGroup colour scheme; error also sets aria-invalid on the field.&#x22; },
  size: { type: '&#x22;sm&#x22; | &#x22;md&#x22; | &#x22;lg&#x22;', default: '&#x22;md&#x22;', description: &#x22;The InputGroup size; the field grows past it when the tags wrap.&#x22; },
  &#x22;aria-label&#x22;: { type: &#x22;string&#x22;, description: &#x22;The accessible name of the group — what the tags are. Written on the element, as for SearchInput.&#x22; },
  addLabel: { type: &#x22;string&#x22;, default: '&#x22;Add a tag&#x22;', description: &#x22;The accessible name of the typing field.&#x22; },
  removeLabel: { type: &#x22;string&#x22;, default: '&#x22;Remove {tag}&#x22;', description: &#x22;The accessible name of a remove button; {tag} is replaced.&#x22; },
  addedLabel: { type: &#x22;string&#x22;, default: '&#x22;{tag} added&#x22;', description: &#x22;Announced politely after an addition; {tag} is replaced.&#x22; },
  removedLabel: { type: &#x22;string&#x22;, default: '&#x22;{tag} removed&#x22;', description: &#x22;Announced politely after a removal; {tag} is replaced.&#x22; },
}"
/>

Methods: \`commit()\` adds what is typed and clears the field, \`add(text)\` and \`remove(tag)\` do what the keyboard does,
and \`focus()\` moves the focus into the field.

Nothing in the library translates: pass the five labels translated.

## Pitfalls [#pitfalls]

<Accordions>
  <Accordion title="The last word typed is lost when the form is submitted">
    \`addOnBlur\` covers a click on a Save button, which takes the focus first. A form that submits with the field still
    focused — Enter in *another* field, or a programmatic \`submit()\` — has to call \`commit()\` first:
    \`viewChild(TagInputComponent).commit()\`.
  </Accordion>

  <Accordion title="A label with a for attribute does not name the field">
    \`[formField]\` rewrites the \`id\` of the inner input, and the host is a group, not a control. Name the field with
    \`aria-label\` (and show the visible label next to it), as the examples do.
  </Accordion>
</Accordions>

## What's next [#whats-next]

<Cards>
  <Card title="Autocomplete" href="/galactik/form/autocomplete">
    The async, backend-searched sibling, always tag-based.
  </Card>

  <Card title="Tag" href="/galactik/display/tag">
    The chip each tag is drawn with.
  </Card>
</Cards>
`,a={contents:[{heading:void 0,content:"`TagInput` collects a list of short free-text labels — keywords, categories, e-mail addresses — in one field. The tags\nsit inside the field, before the text being typed. It reuses `InputGroup`'s visual system (border,\nfocus, disabled and error states) and shows each tag as a `Tag` with a remove button."},{heading:void 0,content:"For a choice among known options, with suggestions, use `Autocomplete` instead: `TagInput`\nnever proposes anything and accepts any text."},{heading:`how-it-works`,content:"`TagInput` is a signal forms `FormValueControl<string[]>`: bind it with `[(value)]`, or as a form field."},{heading:`how-it-works`,content:`What typing does:`},{heading:`how-it-works`,content:'**The separator** (`,` by default; `separator=",;"` gives several) and **Enter** add the tag being typed. Enter never\nsubmits the surrounding form.'},{heading:`how-it-works`,content:`A tag is trimmed. An empty one is ignored, and so is a duplicate **whatever its case** — the first spelling stays.`},{heading:`how-it-works`,content:`**Backspace** in an empty field removes the last tag. The remove button of a tag removes that one.`},{heading:`how-it-works`,content:"**Pasting** `a, b, c` (or one tag per line) adds three tags."},{heading:`how-it-works`,content:"**Leaving the field** adds what is typed (`addOnBlur`, on by default), so a Save button never loses the last word."},{heading:`options`,content:`<TypeTable
  type="{
  value: { type: &#x22;string[]&#x22;, default: &#x22;[]&#x22;, description: &#x22;The tags, in the order they were added (two-way binding). Also the FormValueControl<string[]> contract member.&#x22; },
  placeholder: { type: &#x22;string&#x22;, default: '&#x22;Add a tag…&#x22;', description: &#x22;Shown only while there is no tag.&#x22; },
  separator: { type: &#x22;string&#x22;, default: '&#x22;,&#x22;', description: &#x22;The character(s) that add the tag being typed, besides Enter.&#x22; },
  addOnBlur: { type: &#x22;boolean&#x22;, default: &#x22;true&#x22;, description: &#x22;Adds what is typed when the field loses focus.&#x22; },
  disabled: { type: &#x22;boolean&#x22;, default: &#x22;false&#x22;, description: &#x22;Disables the field and every remove button; dims the host.&#x22; },
  readonly: { type: &#x22;boolean&#x22;, default: &#x22;false&#x22;, description: &#x22;The tags stay visible but cannot be changed.&#x22; },
  scheme: { type: '&#x22;default&#x22; | &#x22;success&#x22; | &#x22;error&#x22;', default: '&#x22;default&#x22;', description: &#x22;The InputGroup colour scheme; error also sets aria-invalid on the field.&#x22; },
  size: { type: '&#x22;sm&#x22; | &#x22;md&#x22; | &#x22;lg&#x22;', default: '&#x22;md&#x22;', description: &#x22;The InputGroup size; the field grows past it when the tags wrap.&#x22; },
  &#x22;aria-label&#x22;: { type: &#x22;string&#x22;, description: &#x22;The accessible name of the group — what the tags are. Written on the element, as for SearchInput.&#x22; },
  addLabel: { type: &#x22;string&#x22;, default: '&#x22;Add a tag&#x22;', description: &#x22;The accessible name of the typing field.&#x22; },
  removeLabel: { type: &#x22;string&#x22;, default: '&#x22;Remove {tag}&#x22;', description: &#x22;The accessible name of a remove button; {tag} is replaced.&#x22; },
  addedLabel: { type: &#x22;string&#x22;, default: '&#x22;{tag} added&#x22;', description: &#x22;Announced politely after an addition; {tag} is replaced.&#x22; },
  removedLabel: { type: &#x22;string&#x22;, default: '&#x22;{tag} removed&#x22;', description: &#x22;Announced politely after a removal; {tag} is replaced.&#x22; },
}"
/>`},{heading:`options`,content:"Methods: `commit()` adds what is typed and clears the field, `add(text)` and `remove(tag)` do what the keyboard does,\nand `focus()` moves the focus into the field."},{heading:`options`,content:`Nothing in the library translates: pass the five labels translated.`},{heading:`pitfalls`,content:"`addOnBlur` covers a click on a Save button, which takes the focus first. A form that submits with the field still\nfocused — Enter in *another* field, or a programmatic `submit()` — has to call `commit()` first:\n`viewChild(TagInputComponent).commit()`."},{heading:`pitfalls`,content:"`[formField]` rewrites the `id` of the inner input, and the host is a group, not a control. Name the field with\n`aria-label` (and show the visible label next to it), as the examples do."},{heading:`whats-next`,content:`The async, backend-searched sibling, always tag-based.`},{heading:`whats-next`,content:`The chip each tag is drawn with.`}],headings:[{id:`minimal-example`,content:`Minimal example`},{id:`how-it-works`,content:`How it works`},{id:`options`,content:`Options`},{id:`pitfalls`,content:`Pitfalls`},{id:`whats-next`,content:`What's next`}]},o=[{depth:2,url:`#minimal-example`,title:(0,n.jsx)(n.Fragment,{children:`Minimal example`})},{depth:2,url:`#how-it-works`,title:(0,n.jsx)(n.Fragment,{children:`How it works`})},{depth:2,url:`#options`,title:(0,n.jsx)(n.Fragment,{children:`Options`})},{depth:2,url:`#pitfalls`,title:(0,n.jsx)(n.Fragment,{children:`Pitfalls`})},{depth:2,url:`#whats-next`,title:(0,n.jsx)(n.Fragment,{children:`What's next`})}];function s(e){let t={a:`a`,code:`code`,em:`em`,h2:`h2`,li:`li`,p:`p`,pre:`pre`,span:`span`,strong:`strong`,ul:`ul`,...e.components},{Accordion:r,Accordions:i,Card:a,Cards:o,CodeSample:s,Lang:c,TypeTable:u}=t;return r||l(`Accordion`,!0),i||l(`Accordions`,!0),a||l(`Card`,!0),o||l(`Cards`,!0),s||l(`CodeSample`,!0),c||l(`Lang`,!0),u||l(`TypeTable`,!0),(0,n.jsxs)(n.Fragment,{children:[(0,n.jsxs)(t.p,{children:[(0,n.jsx)(t.code,{children:`TagInput`}),` collects a list of short free-text labels — keywords, categories, e-mail addresses — in one field. The tags
sit inside the field, before the text being typed. It reuses `,(0,n.jsx)(t.a,{href:`/galactik/form/input`,children:(0,n.jsx)(t.code,{children:`InputGroup`})}),`'s visual system (border,
focus, disabled and error states) and shows each tag as a `,(0,n.jsx)(t.a,{href:`/galactik/display/tag`,children:(0,n.jsx)(t.code,{children:`Tag`})}),` with a remove button.`]}),`
`,(0,n.jsxs)(t.p,{children:[`For a choice among known options, with suggestions, use `,(0,n.jsx)(t.a,{href:`/galactik/form/autocomplete`,children:(0,n.jsx)(t.code,{children:`Autocomplete`})}),` instead: `,(0,n.jsx)(t.code,{children:`TagInput`}),`
never proposes anything and accepts any text.`]}),`
`,(0,n.jsx)(t.h2,{id:`minimal-example`,children:`Minimal example`}),`
`,(0,n.jsx)(s,{id:`tag-input-basic`,title:`A field of tags`,children:(0,n.jsx)(c,{value:`angular`,children:(0,n.jsx)(n.Fragment,{children:(0,n.jsx)(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-light":`#24292e`,"--shiki-dark":`#e1e4e8`,"--shiki-light-bg":`#fff`,"--shiki-dark-bg":`#24292e`},tabIndex:`0`,title:`sample.component.ts`,icon:`<svg viewBox="0 0 24 24"><path d="M1.125 0C.502 0 0 .502 0 1.125v21.75C0 23.498.502 24 1.125 24h21.75c.623 0 1.125-.502 1.125-1.125V1.125C24 .502 23.498 0 22.875 0zm17.363 9.75c.612 0 1.154.037 1.627.111a6.38 6.38 0 0 1 1.306.34v2.458a3.95 3.95 0 0 0-.643-.361 5.093 5.093 0 0 0-.717-.26 5.453 5.453 0 0 0-1.426-.2c-.3 0-.573.028-.819.086a2.1 2.1 0 0 0-.623.242c-.17.104-.3.229-.393.374a.888.888 0 0 0-.14.49c0 .196.053.373.156.529.104.156.252.304.443.444s.423.276.696.41c.273.135.582.274.926.416.47.197.892.407 1.266.628.374.222.695.473.963.753.268.279.472.598.614.957.142.359.214.776.214 1.253 0 .657-.125 1.21-.373 1.656a3.033 3.033 0 0 1-1.012 1.085 4.38 4.38 0 0 1-1.487.596c-.566.12-1.163.18-1.79.18a9.916 9.916 0 0 1-1.84-.164 5.544 5.544 0 0 1-1.512-.493v-2.63a5.033 5.033 0 0 0 3.237 1.2c.333 0 .624-.03.872-.09.249-.06.456-.144.623-.25.166-.108.29-.234.373-.38a1.023 1.023 0 0 0-.074-1.089 2.12 2.12 0 0 0-.537-.5 5.597 5.597 0 0 0-.807-.444 27.72 27.72 0 0 0-1.007-.436c-.918-.383-1.602-.852-2.053-1.405-.45-.553-.676-1.222-.676-2.005 0-.614.123-1.141.369-1.582.246-.441.58-.804 1.004-1.089a4.494 4.494 0 0 1 1.47-.629 7.536 7.536 0 0 1 1.77-.201zm-15.113.188h9.563v2.166H9.506v9.646H6.789v-9.646H3.375z" fill="currentColor" /></svg>`,children:(0,n.jsxs)(t.code,{children:[(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`import`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` { Component, signal } `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`from`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:` "@angular/core"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`;`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`import`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` { TagInputComponent } `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`from`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:` "@sinequa/galactik"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`;`})]}),`
`,(0,n.jsx)(t.span,{className:`line`}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`@`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:`Component`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`({`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`  selector: `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`"sample-component"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`,`})]}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`  imports: [TagInputComponent],`})}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`  template: `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:'`<TagInput aria-label="Tags" placeholder="Type a tag and press comma…" [(value)]="tags" />`'}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`,`})]}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`})`})}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`export`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:` class`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:` SampleComponent`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` {`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#E36209`,"--shiki-dark":`#FFAB70`},children:`  tags`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:` =`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:` signal`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`<`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#005CC5`,"--shiki-dark":`#79B8FF`},children:`string`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`[]>([`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`"design"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`, `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`"angular"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`]);`})]}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`}`})})]})})})})}),`
`,(0,n.jsx)(t.h2,{id:`how-it-works`,children:`How it works`}),`
`,(0,n.jsxs)(t.p,{children:[(0,n.jsx)(t.code,{children:`TagInput`}),` is a signal forms `,(0,n.jsx)(t.code,{children:`FormValueControl<string[]>`}),`: bind it with `,(0,n.jsx)(t.code,{children:`[(value)]`}),`, or as a form field.`]}),`
`,(0,n.jsx)(s,{id:`tag-input-form`,title:`As a signal forms field`,children:(0,n.jsx)(c,{value:`angular`,children:(0,n.jsx)(n.Fragment,{children:(0,n.jsx)(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-light":`#24292e`,"--shiki-dark":`#e1e4e8`,"--shiki-light-bg":`#fff`,"--shiki-dark-bg":`#24292e`},tabIndex:`0`,title:`sample.component.ts`,icon:`<svg viewBox="0 0 24 24"><path d="M1.125 0C.502 0 0 .502 0 1.125v21.75C0 23.498.502 24 1.125 24h21.75c.623 0 1.125-.502 1.125-1.125V1.125C24 .502 23.498 0 22.875 0zm17.363 9.75c.612 0 1.154.037 1.627.111a6.38 6.38 0 0 1 1.306.34v2.458a3.95 3.95 0 0 0-.643-.361 5.093 5.093 0 0 0-.717-.26 5.453 5.453 0 0 0-1.426-.2c-.3 0-.573.028-.819.086a2.1 2.1 0 0 0-.623.242c-.17.104-.3.229-.393.374a.888.888 0 0 0-.14.49c0 .196.053.373.156.529.104.156.252.304.443.444s.423.276.696.41c.273.135.582.274.926.416.47.197.892.407 1.266.628.374.222.695.473.963.753.268.279.472.598.614.957.142.359.214.776.214 1.253 0 .657-.125 1.21-.373 1.656a3.033 3.033 0 0 1-1.012 1.085 4.38 4.38 0 0 1-1.487.596c-.566.12-1.163.18-1.79.18a9.916 9.916 0 0 1-1.84-.164 5.544 5.544 0 0 1-1.512-.493v-2.63a5.033 5.033 0 0 0 3.237 1.2c.333 0 .624-.03.872-.09.249-.06.456-.144.623-.25.166-.108.29-.234.373-.38a1.023 1.023 0 0 0-.074-1.089 2.12 2.12 0 0 0-.537-.5 5.597 5.597 0 0 0-.807-.444 27.72 27.72 0 0 0-1.007-.436c-.918-.383-1.602-.852-2.053-1.405-.45-.553-.676-1.222-.676-2.005 0-.614.123-1.141.369-1.582.246-.441.58-.804 1.004-1.089a4.494 4.494 0 0 1 1.47-.629 7.536 7.536 0 0 1 1.77-.201zm-15.113.188h9.563v2.166H9.506v9.646H6.789v-9.646H3.375z" fill="currentColor" /></svg>`,children:(0,n.jsxs)(t.code,{children:[(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`import`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` { Component, signal } `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`from`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:` "@angular/core"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`;`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`import`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` { form, FormField, required } `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`from`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:` "@angular/forms/signals"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`;`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`import`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` { TagInputComponent } `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`from`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:` "@sinequa/galactik"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`;`})]}),`
`,(0,n.jsx)(t.span,{className:`line`}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`@`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:`Component`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`({`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`  selector: `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`"sample-component"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`,`})]}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`  imports: [TagInputComponent, FormField],`})}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`  template: `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:"`"})]}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`    <form>`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`      <TagInput`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`        aria-label="Keywords"`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`        [scheme]="keywords().touched() && keywords().invalid() ? 'error' : 'default'"`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`        [formField]="keywordsForm.keywords" />`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`    </form>`})}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:"  `"}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`,`})]}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`})`})}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`export`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:` class`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:` SampleComponent`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` {`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`  private`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:` readonly`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#E36209`,"--shiki-dark":`#FFAB70`},children:` model`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:` =`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:` signal`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`({ keywords: [] `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`as`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#005CC5`,"--shiki-dark":`#79B8FF`},children:` string`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`[] });`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`  protected`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:` readonly`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#E36209`,"--shiki-dark":`#FFAB70`},children:` keywordsForm`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:` =`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:` form`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`(`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#005CC5`,"--shiki-dark":`#79B8FF`},children:`this`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`.model, `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#E36209`,"--shiki-dark":`#FFAB70`},children:`path`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:` =>`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:` required`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`(path.keywords));`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`  protected`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:` readonly`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#E36209`,"--shiki-dark":`#FFAB70`},children:` keywords`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:` =`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#005CC5`,"--shiki-dark":`#79B8FF`},children:` this`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`.keywordsForm.keywords;`})]}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`}`})})]})})})})}),`
`,(0,n.jsx)(t.p,{children:`What typing does:`}),`
`,(0,n.jsxs)(t.ul,{children:[`
`,(0,n.jsxs)(t.li,{children:[(0,n.jsx)(t.strong,{children:`The separator`}),` (`,(0,n.jsx)(t.code,{children:`,`}),` by default; `,(0,n.jsx)(t.code,{children:`separator=",;"`}),` gives several) and `,(0,n.jsx)(t.strong,{children:`Enter`}),` add the tag being typed. Enter never
submits the surrounding form.`]}),`
`,(0,n.jsxs)(t.li,{children:[`A tag is trimmed. An empty one is ignored, and so is a duplicate `,(0,n.jsx)(t.strong,{children:`whatever its case`}),` — the first spelling stays.`]}),`
`,(0,n.jsxs)(t.li,{children:[(0,n.jsx)(t.strong,{children:`Backspace`}),` in an empty field removes the last tag. The remove button of a tag removes that one.`]}),`
`,(0,n.jsxs)(t.li,{children:[(0,n.jsx)(t.strong,{children:`Pasting`}),` `,(0,n.jsx)(t.code,{children:`a, b, c`}),` (or one tag per line) adds three tags.`]}),`
`,(0,n.jsxs)(t.li,{children:[(0,n.jsx)(t.strong,{children:`Leaving the field`}),` adds what is typed (`,(0,n.jsx)(t.code,{children:`addOnBlur`}),`, on by default), so a Save button never loses the last word.`]}),`
`]}),`
`,(0,n.jsx)(t.h2,{id:`options`,children:`Options`}),`
`,(0,n.jsx)(u,{type:{value:{type:`string[]`,default:`[]`,description:`The tags, in the order they were added (two-way binding). Also the FormValueControl<string[]> contract member.`},placeholder:{type:`string`,default:`"Add a tag…"`,description:`Shown only while there is no tag.`},separator:{type:`string`,default:`","`,description:`The character(s) that add the tag being typed, besides Enter.`},addOnBlur:{type:`boolean`,default:`true`,description:`Adds what is typed when the field loses focus.`},disabled:{type:`boolean`,default:`false`,description:`Disables the field and every remove button; dims the host.`},readonly:{type:`boolean`,default:`false`,description:`The tags stay visible but cannot be changed.`},scheme:{type:`"default" | "success" | "error"`,default:`"default"`,description:`The InputGroup colour scheme; error also sets aria-invalid on the field.`},size:{type:`"sm" | "md" | "lg"`,default:`"md"`,description:`The InputGroup size; the field grows past it when the tags wrap.`},"aria-label":{type:`string`,description:`The accessible name of the group — what the tags are. Written on the element, as for SearchInput.`},addLabel:{type:`string`,default:`"Add a tag"`,description:`The accessible name of the typing field.`},removeLabel:{type:`string`,default:`"Remove {tag}"`,description:`The accessible name of a remove button; {tag} is replaced.`},addedLabel:{type:`string`,default:`"{tag} added"`,description:`Announced politely after an addition; {tag} is replaced.`},removedLabel:{type:`string`,default:`"{tag} removed"`,description:`Announced politely after a removal; {tag} is replaced.`}}}),`
`,(0,n.jsxs)(t.p,{children:[`Methods: `,(0,n.jsx)(t.code,{children:`commit()`}),` adds what is typed and clears the field, `,(0,n.jsx)(t.code,{children:`add(text)`}),` and `,(0,n.jsx)(t.code,{children:`remove(tag)`}),` do what the keyboard does,
and `,(0,n.jsx)(t.code,{children:`focus()`}),` moves the focus into the field.`]}),`
`,(0,n.jsx)(t.p,{children:`Nothing in the library translates: pass the five labels translated.`}),`
`,(0,n.jsx)(t.h2,{id:`pitfalls`,children:`Pitfalls`}),`
`,(0,n.jsxs)(i,{children:[(0,n.jsx)(r,{title:`The last word typed is lost when the form is submitted`,children:(0,n.jsxs)(t.p,{children:[(0,n.jsx)(t.code,{children:`addOnBlur`}),` covers a click on a Save button, which takes the focus first. A form that submits with the field still
focused — Enter in `,(0,n.jsx)(t.em,{children:`another`}),` field, or a programmatic `,(0,n.jsx)(t.code,{children:`submit()`}),` — has to call `,(0,n.jsx)(t.code,{children:`commit()`}),` first:
`,(0,n.jsx)(t.code,{children:`viewChild(TagInputComponent).commit()`}),`.`]})}),(0,n.jsx)(r,{title:`A label with a for attribute does not name the field`,children:(0,n.jsxs)(t.p,{children:[(0,n.jsx)(t.code,{children:`[formField]`}),` rewrites the `,(0,n.jsx)(t.code,{children:`id`}),` of the inner input, and the host is a group, not a control. Name the field with
`,(0,n.jsx)(t.code,{children:`aria-label`}),` (and show the visible label next to it), as the examples do.`]})})]}),`
`,(0,n.jsx)(t.h2,{id:`whats-next`,children:`What's next`}),`
`,(0,n.jsxs)(o,{children:[(0,n.jsx)(a,{title:`Autocomplete`,href:`/galactik/form/autocomplete`,children:(0,n.jsx)(t.p,{children:`The async, backend-searched sibling, always tag-based.`})}),(0,n.jsx)(a,{title:`Tag`,href:`/galactik/display/tag`,children:(0,n.jsx)(t.p,{children:`The chip each tag is drawn with.`})})]})]})}function c(e={}){let{wrapper:t}=e.components||{};return t?(0,n.jsx)(t,{...e,children:(0,n.jsx)(s,{...e})}):s(e)}function l(e,t){throw Error(`Expected `+(t?`component`:`object`)+" `"+e+"` to be defined: you likely forgot to import, pass, or provide it.")}export{i as _markdown,c as default,r as frontmatter,a as structuredData,o as toc};