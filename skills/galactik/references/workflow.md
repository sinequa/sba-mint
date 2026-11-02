# Workflow: from a request to a Galactik screen

The procedure to follow when asked to build an interface, the review checklist to pass on the generated code, and how to verify it. `SKILL.md` has the short version of the steps.

## Contents

- The procedure
- Review checklist
- Verification commands
- What to report

## The procedure

1. **Split the request into UI needs** (a list, a filter, an action, an input, a navigation, a status…). Map each need to a component with "Choosing a component" in `SKILL.md`. No matching component (Table, Card, Toast, Alert, EmptyState, FormField, Breadcrumb, DatePicker)? **Compose it** from native elements and tokens (`composition-patterns.md`); never invent a Galactik component or input.
2. **Pick the page structure**: `Sidebar` for application navigation, `ResizablePanelGroup` for a split view, a plain header otherwise. A **settings, preferences or account screen** follows `settings-screen.md` (vertical navigation on the left, a panel of setting rows on the right) rather than `Tabs`; `Tabs` are for the sections of one page or document. Model for a data screen: `screen-example.md`. **Look at the host first**: a page routed inside an application shell that already renders a `<main>` (check the shell template) must **not** add another one: use a root `<div>` with the `h1` inside. Only a standalone page, or one that owns the whole layout like `screen-example.md`, has its own single `<main>`.
3. **Read the card of every component you use** (`components-forms.md`, `components-overlays.md`, `components-navigation-display.md`): tag, inputs with defaults, variant values, pitfalls. Import the **class**, write the **tag** (they differ: `SelectComponent` is `<SelectMenu>`, `InputComponent` is `<input-group>`, `Sheet` and `Sidebar` are PascalCase only).
4. **Apply tokens to everything that is not a component** (containers, headings, cards, empty states, spacing): `tokens-usage.md` maps each CSS property to a token and gives the state and surface recipes. No raw value anywhere.
5. **Wire the state**: `signal()` for every `model` input (`[(value)]`, `[(checked)]`…), Signal Forms for forms, `createCallable` for confirmations, `Sheet` for long panels. Plan the **empty**, **loading** (`busy`, `indicator`), **error** (`scheme="error"` plus a text message) and **disabled** states.
6. **Make it accessible**: an accessible name on every control (`accessibility.md`), landmarks (`nav` with `aria-label`, a single `main` across the host and the page), a single `h1`, `aria-current` left to the router, every built-in string translated, colour never the only signal.
7. **Verify** (below), then report.

## Review checklist

Run it on the generated code before handing it over.

- [ ] Every component class is imported from `@sinequa/galactik` and listed in the component's `imports`.
- [ ] No hexadecimal, no Tailwind palette colour (`gray-100`, `blue-500`), no shadcn utility (`bg-muted`), no primitive (`--sage-*`, `--grey-*`); `bg-(--x)`, never `bg-[var(--x)]`.
- [ ] Font sizes written `text-(length:--size-*)`; spacing and radius written with `(--spacing-*)` and `(--radius-*)`.
- [ ] The same `size` on controls aligned in a row (button, field, select); no `h-*` where `size` exists.
- [ ] Every icon-only button: `variant="tertiary"`, `[iconOnly]="true"`, `aria-label`.
- [ ] Every field has `fieldLabel`, `aria-label` or `aria-labelledby`.
- [ ] `aria-label` on a Galactik component is written `aria-label="…"` or `[aria-label]="…"`, never `[attr.aria-label]`.
- [ ] `#menu="menu"` on `Menu` refs; `<Sheet>` and `<Sidebar>` in PascalCase; `[preserveContent]="true"` on a `TabPanel`.
- [ ] Every `model` input is bound with `[(x)]` to a signal; `SelectMenu` is `null` when empty, never `undefined`.
- [ ] A `Sheet` has a `DialogTitle` or `ariaLabel`; a `Dialog` has a `DialogTitle`.
- [ ] Every helper component the page puts in its `imports` is `export`ed, also when it lives in the same file: otherwise AOT fails with `NG3004` ("symbol is not exported").
- [ ] There is exactly one `<main>` between the host shell and the page, and one `h1`.
- [ ] A form inside a `Sheet` or `Dialog` body is submitted by a footer button written `type="submit" form="<form id>"` (`examples.md`, "Form inside a Sheet"), and its state lives in the host (the body is destroyed on close).
- [ ] A status uses `scheme="success|warning|info|error"` or the `--*-<status>-*` tokens, never a hand-picked colour.
- [ ] No `dark:` variant anywhere: semantic tokens switch by themselves.
- [ ] The Sidebar has a second `sidebarTrigger` outside it for mobile, and its items are not styled as primary buttons (`variant="none"` where `ButtonComponent` is imported).
- [ ] Strings the library provides in English are translated (`closeLabel`, `clearLabel`, `noOptionsText`…).

## Verification commands

Forbidden values (adapt the paths):

```bash
rg -n "#[0-9a-fA-F]{3,8}\b|bg-\[var|text-\[var|(bg|text|border)-(gray|slate|zinc|neutral|red|blue|green|yellow)-[0-9]|bg-muted|text-muted-foreground" src
```

Every token used must exist in the token file (it prints the unknown ones; names ending in `-` or placeholders like `--x` are not tokens):

```bash
node -e '
const fs = require("fs");
const sheet = fs.readFileSync(process.argv[1], "utf8");
const declared = new Set([...sheet.matchAll(/(--[\w-]+)\s*:/g)].map(m => m[1]));
for (const file of process.argv.slice(2)) {
  const used = [...new Set([...fs.readFileSync(file, "utf8").matchAll(/\((?:length:|family-name:)?(--[a-z0-9-]+)/g)].map(m => m[1]))];
  console.log(file, used.filter(t => !declared.has(t)));
}' src/galactik-tokens.css src/app/my-page.ts
```

Type-check: `ng build` compiles the templates in AOT. A class missing from `imports`, an input that does not exist or a variant value that does not exist fails the build. If you cannot build, say so explicitly rather than implying the code was checked.

## What to report

- Files created or changed.
- The Galactik components chosen and why (one line each), and what had to be **composed** for lack of a component.
- The key tokens applied (surfaces, type, spacing).
- What was verified (checklist, tokens, build) and what was not.
- Anything in this skill that proved wrong or missing.
