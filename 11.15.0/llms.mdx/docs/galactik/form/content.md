# Form (/galactik/form)



Every control in this section wraps a real native element (`<input>`, `<textarea>`, or the accessible
`@angular/aria` combobox/listbox primitives for `Select`) and drives its visual state from CSS reading that
native element — never from a JavaScript class toggle. Most also implement one of Angular Signal Forms'
control contracts (`FormValueControl` or `FormCheckboxControl`), so `[formField]` works alongside plain
two-way binding.

<Callout title="Naming collisions with @sinequa/ui">
  Several of these components share a selector and a bound-property name with an equivalent still exported by
  `@sinequa/ui` (the library galactik replaces) — but with a different implementation underneath. Each page's
  Pitfalls section calls out the specific difference; always check the import path when in doubt.
</Callout>

## What's next [#whats-next]

<Cards>
  <Card title="Checkbox" href="/galactik/form/checkbox">
    Independent on/off selection, with an indeterminate visual state.
  </Card>

  <Card title="Radio" href="/galactik/form/radio">
    Exclusive selection within a native-name group.
  </Card>

  <Card title="Switch" href="/galactik/form/switch">
    An on/off track-and-thumb toggle.
  </Card>

  <Card title="Input" href="/galactik/form/input">
    A single-line text field with icon slots and a character counter.
  </Card>

  <Card title="Textarea" href="/galactik/form/textarea">
    The multi-line sibling, with content-driven auto-sizing.
  </Card>

  <Card title="Search Input" href="/galactik/form/search-input">
    A search field styled to blend into a form.
  </Card>

  <Card title="Search Bar" href="/galactik/form/search-bar">
    A self-contained pill search field with clear and send controls.
  </Card>

  <Card title="Select" href="/galactik/form/select">
    A single- or multiple-choice dropdown over a fixed, synchronous options list.
  </Card>

  <Card title="Autocomplete" href="/galactik/form/autocomplete">
    The async, backend-searched sibling of Select: multi-selection as chips — labels, facets, people.
  </Card>

  <Card title="Tag Input" href="/galactik/form/tag-input">
    A free-text field that turns what is typed into removable tags.
  </Card>
</Cards>
