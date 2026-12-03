# Writing docs (/mint/contributing/writing-docs)



The site serves three documentations from one build: Mint's, and the two libraries' — each with its own
accent colour, derived from the first URL segment.

<Callout type="warn" title="Edit `docs/` here, never the copy in `mint-docs`">
  The source of truth for these pages is **`docs/` at the repository root**. The site lives in its own
  repository, `mint-docs`, whose sync script copies `docs/` verbatim from this one on every build.

  It is a copy, not a symlink. **Editing the copy is lost** on the next sync.
</Callout>

## The contract for a page [#the-contract-for-a-page]

<TypeTable
  type="{
  &#x22;Required frontmatter&#x22;: {
    type: &#x22;title, description, icon&#x22;,
    description:
      &#x22;title is enforced by the sync and fails the build. description and icon are enforced only by the content check — so a page without them still ships.&#x22;
  },
  &#x22;Forbidden keys&#x22;: {
    type: &#x22;the Docusaurus ones&#x22;,
    description:
      &#x22;sidebar_position, sidebar_label, sidebar_class_name, layout, parent, slug. Fumadocs ignores them silently, which is worse than rejecting them.&#x22;
  },
  &#x22;Ordering&#x22;: {
    type: &#x22;meta.json&#x22;,
    description:
      &#x22;Listed explicitly, with no spread — so a new section has to be added by hand, and a page missing from the list is still SERVED, just unreachable from the navigation.&#x22;
  },
  icon: {
    type: &#x22;a Lucide name&#x22;,
    description:
      &#x22;Resolved against Lucide's own map. An unknown name returns nothing, BY DESIGN — no error. That is why a renamed icon ships a page with no icon at all, silently.&#x22;
  }
}"
/>

## Components available without an import [#components-available-without-an-import]

`Callout`, `Cards` / `Card`, `Tabs` / `Tab`, `Steps` / `Step`, `TypeTable`, `Accordions` / `Accordion`,
`Files` / `Folder` / `File`, `InlineTOC`, `DynamicCodeBlock`, and code tabs through consecutive fences.

Diagrams are a plain ` ```mermaid ` fence: they are **rendered at build time**, with colours expressed as
CSS variables so one SVG serves both themes, and no runtime dependency. A broken diagram therefore fails
the build rather than the reader.

<Callout type="warn" title="Five components leak in from the library documentation">
  The component map's comment says it excludes the library-specific ones. The code spreads the whole set and
  then re-declares a subset — so `ApiTable`, `CodeSample`, `FilterPlayground` and the two language-selector
  components **remain usable** from a Mint page.

  No check catches that. Do not rely on them; they are not part of this contract.
</Callout>

## The checks [#the-checks]

```bash
npm run docs:check       # content + links — no install needed
npm run docs:check:api   # imports + types — needs the root node_modules
```

`check-content` runs **ten** checks, and the list is worth knowing because most of them exist for a defect
that shipped once:

<Accordions>
  <Accordion title="The ten">
    1. malformed frontmatter YAML — the build's own error names no file, which is why this exists;
    2. missing required keys;
    3. leftover Docusaurus keys;
    4. unconverted `:::` admonitions;
    5. an H1 duplicating the `title`;
    6. Docusaurus highlight markers, which Shiki renders as comments;
    7. multi-line labels in a sequence diagram;
    8. non-canonical Lucide icon names, read from the real alias table;
    9. square brackets in a mermaid node label — they truncate the label **and** lose the next node's;
    10. a double quote nested inside a double-quoted JSX attribute.
  </Accordion>

  <Accordion title="Why the last one matters more than it looks">
    `title="A red "clear all" button"` does not compile, and the failure is expensive because of *when* it
    shows: the whole page is replaced by an error boundary, and the message names a line and a column but never
    a file.

    It escapes every other check because the syntax is perfectly valid Markdown — only the JSX parser objects.
  </Accordion>

  <Accordion title="What check 8 costs to run">
    It is the only check that needs `lucide-react`, because it reads Lucide's own alias table rather than a
    hardcoded list. That package is no longer a dependency of this repository, so the icon names are **not**
    checked here unless you install it yourself (`npm i --no-save lucide-react`); the check announces that it
    skipped them instead of skipping silently.
  </Accordion>
</Accordions>

`check-links` enforces two rules: an internal link carries its `.md`/`.mdx` extension, and links are
relative except into the two library documentations.

`check-imports` confronts every named import in a code fence with the **installed** `.d.ts` surface — so it
catches a symbol that disappeared, not a signature that changed. `check-types` actually compiles each
example with `tsc`.

<Callout type="warn" title="`check-types` needs two passes, and that is not incidental">
  `tsc` suppresses **all** semantic diagnostics as soon as any file has a syntax error. With one unparsable
  example, the whole run reports nothing and looks green.

  The first pass collects syntax errors, the offending groups are excluded, and the second pass type-checks
  the rest. A single-pass version verified nothing at all — which is how it shipped.
</Callout>

## What fails the build, and what does not [#what-fails-the-build-and-what-does-not]

This is the distinction to keep, because the second list is longer.

| Fails the build                     | Only the checks see it            |
| ----------------------------------- | --------------------------------- |
| a missing `title`                   | a missing `description` or `icon` |
| an unbalanced or unknown `:::`      | a leftover Docusaurus key         |
| a Mint link the sync had to rewrite | a dead icon name                  |
| invalid frontmatter YAML            | a highlight marker                |
| an unknown MDX component            | a broken diagram label            |
| a broken link in the rendered HTML  | an import that does not exist     |
| a search-index regression           | an example that does not compile  |

<Callout type="warn" title="The publication step runs none of the checks">
  The deployment workflow runs the build only. And the three CI documentation jobs are all
  `allow_failure` — one of them manual.

  So a red check blocks nothing, and the current count is around 95 problems, all on the legacy pages. That
  is explicit debt, not an accident.
</Callout>

## Two mechanics of the dev server [#two-mechanics-of-the-dev-server]

Both cost time to rediscover:

* **adding a page file needs a sync *and* a restart** — the MDX collection index is a virtual module built
  at startup. Editing an existing page is hot-reloaded;
* **two dev servers fight over the same generated directory**, each regenerating and triggering the other's
  reload. If the log fills with reload lines, one is already running.

## What's next [#whats-next]

<Cards>
  <Card title="Verifying a change" href="/mint/contributing/verifying-a-change">
    The equivalent for application code.
  </Card>

  <Card title="Branches and releases" href="/mint/contributing/branches-and-releases">
    Where publication actually happens.
  </Card>
</Cards>
