import{r as e}from"./rolldown-runtime-XKyaHtl9.js";import{t}from"./jsx-runtime-LKYXHABd.js";var n=e(t()),r={title:`Writing docs`,description:`Where the pages really live, the frontmatter contract, the components available without an import, the ten checks, and the distinction that matters most — what fails the build and what does not.`,icon:`BookOpen`},i=`

The site serves three documentations from one build: Mint's, and the two libraries' — each with its own
accent colour, derived from the first URL segment.

<Callout type="warn" title="Edit \`docs/\` here, never the copy in \`mint-docs\`">
  The source of truth for these pages is **\`docs/\` at the repository root**. The site lives in its own
  repository, \`mint-docs\`, whose sync script copies \`docs/\` verbatim from this one on every build.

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

\`Callout\`, \`Cards\` / \`Card\`, \`Tabs\` / \`Tab\`, \`Steps\` / \`Step\`, \`TypeTable\`, \`Accordions\` / \`Accordion\`,
\`Files\` / \`Folder\` / \`File\`, \`InlineTOC\`, \`DynamicCodeBlock\`, and code tabs through consecutive fences.

Diagrams are a plain \` \`\`\`mermaid \` fence: they are **rendered at build time**, with colours expressed as
CSS variables so one SVG serves both themes, and no runtime dependency. A broken diagram therefore fails
the build rather than the reader.

<Callout type="warn" title="Five components leak in from the library documentation">
  The component map's comment says it excludes the library-specific ones. The code spreads the whole set and
  then re-declares a subset — so \`ApiTable\`, \`CodeSample\`, \`FilterPlayground\` and the two language-selector
  components **remain usable** from a Mint page.

  No check catches that. Do not rely on them; they are not part of this contract.
</Callout>

## The checks [#the-checks]

\`\`\`bash
npm run docs:check       # content + links — no install needed
npm run docs:check:api   # imports + types — needs the root node_modules
\`\`\`

\`check-content\` runs **ten** checks, and the list is worth knowing because most of them exist for a defect
that shipped once:

<Accordions>
  <Accordion title="The ten">
    1. malformed frontmatter YAML — the build's own error names no file, which is why this exists;
    2. missing required keys;
    3. leftover Docusaurus keys;
    4. unconverted \`:::\` admonitions;
    5. an H1 duplicating the \`title\`;
    6. Docusaurus highlight markers, which Shiki renders as comments;
    7. multi-line labels in a sequence diagram;
    8. non-canonical Lucide icon names, read from the real alias table;
    9. square brackets in a mermaid node label — they truncate the label **and** lose the next node's;
    10. a double quote nested inside a double-quoted JSX attribute.
  </Accordion>

  <Accordion title="Why the last one matters more than it looks">
    \`title="A red "clear all" button"\` does not compile, and the failure is expensive because of *when* it
    shows: the whole page is replaced by an error boundary, and the message names a line and a column but never
    a file.

    It escapes every other check because the syntax is perfectly valid Markdown — only the JSX parser objects.
  </Accordion>

  <Accordion title="What check 8 costs to run">
    It is the only check that needs \`lucide-react\`, because it reads Lucide's own alias table rather than a
    hardcoded list. That package is no longer a dependency of this repository, so the icon names are **not**
    checked here unless you install it yourself (\`npm i --no-save lucide-react\`); the check announces that it
    skipped them instead of skipping silently.
  </Accordion>
</Accordions>

\`check-links\` enforces two rules: an internal link carries its \`.md\`/\`.mdx\` extension, and links are
relative except into the two library documentations.

\`check-imports\` confronts every named import in a code fence with the **installed** \`.d.ts\` surface — so it
catches a symbol that disappeared, not a signature that changed. \`check-types\` actually compiles each
example with \`tsc\`.

<Callout type="warn" title="\`check-types\` needs two passes, and that is not incidental">
  \`tsc\` suppresses **all** semantic diagnostics as soon as any file has a syntax error. With one unparsable
  example, the whole run reports nothing and looks green.

  The first pass collects syntax errors, the offending groups are excluded, and the second pass type-checks
  the rest. A single-pass version verified nothing at all — which is how it shipped.
</Callout>

## What fails the build, and what does not [#what-fails-the-build-and-what-does-not]

This is the distinction to keep, because the second list is longer.

| Fails the build                     | Only the checks see it            |
| ----------------------------------- | --------------------------------- |
| a missing \`title\`                   | a missing \`description\` or \`icon\` |
| an unbalanced or unknown \`:::\`      | a leftover Docusaurus key         |
| a Mint link the sync had to rewrite | a dead icon name                  |
| invalid frontmatter YAML            | a highlight marker                |
| an unknown MDX component            | a broken diagram label            |
| a broken link in the rendered HTML  | an import that does not exist     |
| a search-index regression           | an example that does not compile  |

<Callout type="warn" title="The publication step runs none of the checks">
  The deployment workflow runs the build only. And the three CI documentation jobs are all
  \`allow_failure\` — one of them manual.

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
`,a={contents:[{heading:void 0,content:`The site serves three documentations from one build: Mint's, and the two libraries' — each with its own
accent colour, derived from the first URL segment.`},{heading:void 0,content:"The source of truth for these pages is **`docs/` at the repository root**. The site lives in its own\nrepository, `mint-docs`, whose sync script copies `docs/` verbatim from this one on every build."},{heading:void 0,content:`It is a copy, not a symlink. **Editing the copy is lost** on the next sync.`},{heading:`the-contract-for-a-page`,content:`<TypeTable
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
/>`},{heading:`components-available-without-an-import`,content:"`Callout`, `Cards` / `Card`, `Tabs` / `Tab`, `Steps` / `Step`, `TypeTable`, `Accordions` / `Accordion`,\n`Files` / `Folder` / `File`, `InlineTOC`, `DynamicCodeBlock`, and code tabs through consecutive fences."},{heading:`components-available-without-an-import`,content:"Diagrams are a plain ` ```mermaid ` fence: they are **rendered at build time**, with colours expressed as\nCSS variables so one SVG serves both themes, and no runtime dependency. A broken diagram therefore fails\nthe build rather than the reader."},{heading:`components-available-without-an-import`,content:"The component map's comment says it excludes the library-specific ones. The code spreads the whole set and\nthen re-declares a subset — so `ApiTable`, `CodeSample`, `FilterPlayground` and the two language-selector\ncomponents **remain usable** from a Mint page."},{heading:`components-available-without-an-import`,content:`No check catches that. Do not rely on them; they are not part of this contract.`},{heading:`the-checks`,content:"`check-content` runs **ten** checks, and the list is worth knowing because most of them exist for a defect\nthat shipped once:"},{heading:`the-checks`,content:`malformed frontmatter YAML — the build's own error names no file, which is why this exists;`},{heading:`the-checks`,content:`missing required keys;`},{heading:`the-checks`,content:`leftover Docusaurus keys;`},{heading:`the-checks`,content:"unconverted `:::` admonitions;"},{heading:`the-checks`,content:"an H1 duplicating the `title`;"},{heading:`the-checks`,content:`Docusaurus highlight markers, which Shiki renders as comments;`},{heading:`the-checks`,content:`multi-line labels in a sequence diagram;`},{heading:`the-checks`,content:`non-canonical Lucide icon names, read from the real alias table;`},{heading:`the-checks`,content:`square brackets in a mermaid node label — they truncate the label **and** lose the next node's;`},{heading:`the-checks`,content:`a double quote nested inside a double-quoted JSX attribute.`},{heading:`the-checks`,content:`\`title="A red "clear all" button"\` does not compile, and the failure is expensive because of *when* it
shows: the whole page is replaced by an error boundary, and the message names a line and a column but never
a file.`},{heading:`the-checks`,content:`It escapes every other check because the syntax is perfectly valid Markdown — only the JSX parser objects.`},{heading:`the-checks`,content:"It is the only check that needs `lucide-react`, because it reads Lucide's own alias table rather than a\nhardcoded list. That package is no longer a dependency of this repository, so the icon names are **not**\nchecked here unless you install it yourself (`npm i --no-save lucide-react`); the check announces that it\nskipped them instead of skipping silently."},{heading:`the-checks`,content:"`check-links` enforces two rules: an internal link carries its `.md`/`.mdx` extension, and links are\nrelative except into the two library documentations."},{heading:`the-checks`,content:"`check-imports` confronts every named import in a code fence with the **installed** `.d.ts` surface — so it\ncatches a symbol that disappeared, not a signature that changed. `check-types` actually compiles each\nexample with `tsc`."},{heading:`the-checks`,content:"`tsc` suppresses **all** semantic diagnostics as soon as any file has a syntax error. With one unparsable\nexample, the whole run reports nothing and looks green."},{heading:`the-checks`,content:`The first pass collects syntax errors, the offending groups are excluded, and the second pass type-checks
the rest. A single-pass version verified nothing at all — which is how it shipped.`},{heading:`what-fails-the-build-and-what-does-not`,content:`This is the distinction to keep, because the second list is longer.`},{heading:`what-fails-the-build-and-what-does-not`,content:`Fails the build`},{heading:`what-fails-the-build-and-what-does-not`,content:`Only the checks see it`},{heading:`what-fails-the-build-and-what-does-not`,content:"a missing `title`"},{heading:`what-fails-the-build-and-what-does-not`,content:"a missing `description` or `icon`"},{heading:`what-fails-the-build-and-what-does-not`,content:"an unbalanced or unknown `:::`"},{heading:`what-fails-the-build-and-what-does-not`,content:`a leftover Docusaurus key`},{heading:`what-fails-the-build-and-what-does-not`,content:`a Mint link the sync had to rewrite`},{heading:`what-fails-the-build-and-what-does-not`,content:`a dead icon name`},{heading:`what-fails-the-build-and-what-does-not`,content:`invalid frontmatter YAML`},{heading:`what-fails-the-build-and-what-does-not`,content:`a highlight marker`},{heading:`what-fails-the-build-and-what-does-not`,content:`an unknown MDX component`},{heading:`what-fails-the-build-and-what-does-not`,content:`a broken diagram label`},{heading:`what-fails-the-build-and-what-does-not`,content:`a broken link in the rendered HTML`},{heading:`what-fails-the-build-and-what-does-not`,content:`an import that does not exist`},{heading:`what-fails-the-build-and-what-does-not`,content:`a search-index regression`},{heading:`what-fails-the-build-and-what-does-not`,content:`an example that does not compile`},{heading:`what-fails-the-build-and-what-does-not`,content:"The deployment workflow runs the build only. And the three CI documentation jobs are all\n`allow_failure` — one of them manual."},{heading:`what-fails-the-build-and-what-does-not`,content:`So a red check blocks nothing, and the current count is around 95 problems, all on the legacy pages. That
is explicit debt, not an accident.`},{heading:`two-mechanics-of-the-dev-server`,content:`Both cost time to rediscover:`},{heading:`two-mechanics-of-the-dev-server`,content:`**adding a page file needs a sync *and* a restart** — the MDX collection index is a virtual module built
at startup. Editing an existing page is hot-reloaded;`},{heading:`two-mechanics-of-the-dev-server`,content:`**two dev servers fight over the same generated directory**, each regenerating and triggering the other's
reload. If the log fills with reload lines, one is already running.`},{heading:`whats-next`,content:`The equivalent for application code.`},{heading:`whats-next`,content:`Where publication actually happens.`}],headings:[{id:`the-contract-for-a-page`,content:`The contract for a page`},{id:`components-available-without-an-import`,content:`Components available without an import`},{id:`the-checks`,content:`The checks`},{id:`what-fails-the-build-and-what-does-not`,content:`What fails the build, and what does not`},{id:`two-mechanics-of-the-dev-server`,content:`Two mechanics of the dev server`},{id:`whats-next`,content:`What's next`}]},o=[{depth:2,url:`#the-contract-for-a-page`,title:(0,n.jsx)(n.Fragment,{children:`The contract for a page`})},{depth:2,url:`#components-available-without-an-import`,title:(0,n.jsx)(n.Fragment,{children:`Components available without an import`})},{depth:2,url:`#the-checks`,title:(0,n.jsx)(n.Fragment,{children:`The checks`})},{depth:2,url:`#what-fails-the-build-and-what-does-not`,title:(0,n.jsx)(n.Fragment,{children:`What fails the build, and what does not`})},{depth:2,url:`#two-mechanics-of-the-dev-server`,title:(0,n.jsx)(n.Fragment,{children:`Two mechanics of the dev server`})},{depth:2,url:`#whats-next`,title:(0,n.jsx)(n.Fragment,{children:`What's next`})}];function s(e){let t={code:`code`,em:`em`,h2:`h2`,li:`li`,ol:`ol`,p:`p`,pre:`pre`,span:`span`,strong:`strong`,table:`table`,tbody:`tbody`,td:`td`,th:`th`,thead:`thead`,tr:`tr`,ul:`ul`,...e.components},{Accordion:r,Accordions:i,Callout:a,Card:o,Cards:s,TypeTable:c}=t;return r||l(`Accordion`,!0),i||l(`Accordions`,!0),a||l(`Callout`,!0),o||l(`Card`,!0),s||l(`Cards`,!0),c||l(`TypeTable`,!0),(0,n.jsxs)(n.Fragment,{children:[(0,n.jsx)(t.p,{children:`The site serves three documentations from one build: Mint's, and the two libraries' — each with its own
accent colour, derived from the first URL segment.`}),`
`,(0,n.jsxs)(a,{type:`warn`,title:"Edit `docs/` here, never the copy in `mint-docs`",children:[(0,n.jsxs)(t.p,{children:[`The source of truth for these pages is `,(0,n.jsxs)(t.strong,{children:[(0,n.jsx)(t.code,{children:`docs/`}),` at the repository root`]}),`. The site lives in its own
repository, `,(0,n.jsx)(t.code,{children:`mint-docs`}),`, whose sync script copies `,(0,n.jsx)(t.code,{children:`docs/`}),` verbatim from this one on every build.`]}),(0,n.jsxs)(t.p,{children:[`It is a copy, not a symlink. `,(0,n.jsx)(t.strong,{children:`Editing the copy is lost`}),` on the next sync.`]})]}),`
`,(0,n.jsx)(t.h2,{id:`the-contract-for-a-page`,children:`The contract for a page`}),`
`,(0,n.jsx)(c,{type:{"Required frontmatter":{type:`title, description, icon`,description:`title is enforced by the sync and fails the build. description and icon are enforced only by the content check — so a page without them still ships.`},"Forbidden keys":{type:`the Docusaurus ones`,description:`sidebar_position, sidebar_label, sidebar_class_name, layout, parent, slug. Fumadocs ignores them silently, which is worse than rejecting them.`},Ordering:{type:`meta.json`,description:`Listed explicitly, with no spread — so a new section has to be added by hand, and a page missing from the list is still SERVED, just unreachable from the navigation.`},icon:{type:`a Lucide name`,description:`Resolved against Lucide's own map. An unknown name returns nothing, BY DESIGN — no error. That is why a renamed icon ships a page with no icon at all, silently.`}}}),`
`,(0,n.jsx)(t.h2,{id:`components-available-without-an-import`,children:`Components available without an import`}),`
`,(0,n.jsxs)(t.p,{children:[(0,n.jsx)(t.code,{children:`Callout`}),`, `,(0,n.jsx)(t.code,{children:`Cards`}),` / `,(0,n.jsx)(t.code,{children:`Card`}),`, `,(0,n.jsx)(t.code,{children:`Tabs`}),` / `,(0,n.jsx)(t.code,{children:`Tab`}),`, `,(0,n.jsx)(t.code,{children:`Steps`}),` / `,(0,n.jsx)(t.code,{children:`Step`}),`, `,(0,n.jsx)(t.code,{children:`TypeTable`}),`, `,(0,n.jsx)(t.code,{children:`Accordions`}),` / `,(0,n.jsx)(t.code,{children:`Accordion`}),`,
`,(0,n.jsx)(t.code,{children:`Files`}),` / `,(0,n.jsx)(t.code,{children:`Folder`}),` / `,(0,n.jsx)(t.code,{children:`File`}),`, `,(0,n.jsx)(t.code,{children:`InlineTOC`}),`, `,(0,n.jsx)(t.code,{children:`DynamicCodeBlock`}),`, and code tabs through consecutive fences.`]}),`
`,(0,n.jsxs)(t.p,{children:[`Diagrams are a plain `,(0,n.jsx)(t.code,{children:"```mermaid"}),` fence: they are `,(0,n.jsx)(t.strong,{children:`rendered at build time`}),`, with colours expressed as
CSS variables so one SVG serves both themes, and no runtime dependency. A broken diagram therefore fails
the build rather than the reader.`]}),`
`,(0,n.jsxs)(a,{type:`warn`,title:`Five components leak in from the library documentation`,children:[(0,n.jsxs)(t.p,{children:[`The component map's comment says it excludes the library-specific ones. The code spreads the whole set and
then re-declares a subset — so `,(0,n.jsx)(t.code,{children:`ApiTable`}),`, `,(0,n.jsx)(t.code,{children:`CodeSample`}),`, `,(0,n.jsx)(t.code,{children:`FilterPlayground`}),` and the two language-selector
components `,(0,n.jsx)(t.strong,{children:`remain usable`}),` from a Mint page.`]}),(0,n.jsx)(t.p,{children:`No check catches that. Do not rely on them; they are not part of this contract.`})]}),`
`,(0,n.jsx)(t.h2,{id:`the-checks`,children:`The checks`}),`
`,(0,n.jsx)(n.Fragment,{children:(0,n.jsx)(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-light":`#24292e`,"--shiki-dark":`#e1e4e8`,"--shiki-light-bg":`#fff`,"--shiki-dark-bg":`#24292e`},tabIndex:`0`,icon:`<svg viewBox="0 0 24 24"><path d="m 4,4 a 1,1 0 0 0 -0.7070312,0.2929687 1,1 0 0 0 0,1.4140625 L 8.5859375,11 3.2929688,16.292969 a 1,1 0 0 0 0,1.414062 1,1 0 0 0 1.4140624,0 l 5.9999998,-6 a 1.0001,1.0001 0 0 0 0,-1.414062 L 4.7070312,4.2929687 A 1,1 0 0 0 4,4 Z m 8,14 a 1,1 0 0 0 -1,1 1,1 0 0 0 1,1 h 8 a 1,1 0 0 0 1,-1 1,1 0 0 0 -1,-1 z" fill="currentColor" /></svg>`,children:(0,n.jsxs)(t.code,{children:[(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:`npm`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:` run`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:` docs:check`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6A737D`,"--shiki-dark":`#6A737D`},children:`       # content + links — no install needed`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:`npm`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:` run`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:` docs:check:api`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6A737D`,"--shiki-dark":`#6A737D`},children:`   # imports + types — needs the root node_modules`})]})]})})}),`
`,(0,n.jsxs)(t.p,{children:[(0,n.jsx)(t.code,{children:`check-content`}),` runs `,(0,n.jsx)(t.strong,{children:`ten`}),` checks, and the list is worth knowing because most of them exist for a defect
that shipped once:`]}),`
`,(0,n.jsxs)(i,{children:[(0,n.jsx)(r,{title:`The ten`,children:(0,n.jsxs)(t.ol,{children:[`
`,(0,n.jsx)(t.li,{children:`malformed frontmatter YAML — the build's own error names no file, which is why this exists;`}),`
`,(0,n.jsx)(t.li,{children:`missing required keys;`}),`
`,(0,n.jsx)(t.li,{children:`leftover Docusaurus keys;`}),`
`,(0,n.jsxs)(t.li,{children:[`unconverted `,(0,n.jsx)(t.code,{children:`:::`}),` admonitions;`]}),`
`,(0,n.jsxs)(t.li,{children:[`an H1 duplicating the `,(0,n.jsx)(t.code,{children:`title`}),`;`]}),`
`,(0,n.jsx)(t.li,{children:`Docusaurus highlight markers, which Shiki renders as comments;`}),`
`,(0,n.jsx)(t.li,{children:`multi-line labels in a sequence diagram;`}),`
`,(0,n.jsx)(t.li,{children:`non-canonical Lucide icon names, read from the real alias table;`}),`
`,(0,n.jsxs)(t.li,{children:[`square brackets in a mermaid node label — they truncate the label `,(0,n.jsx)(t.strong,{children:`and`}),` lose the next node's;`]}),`
`,(0,n.jsx)(t.li,{children:`a double quote nested inside a double-quoted JSX attribute.`}),`
`]})}),(0,n.jsxs)(r,{title:`Why the last one matters more than it looks`,children:[(0,n.jsxs)(t.p,{children:[(0,n.jsx)(t.code,{children:`title="A red "clear all" button"`}),` does not compile, and the failure is expensive because of `,(0,n.jsx)(t.em,{children:`when`}),` it
shows: the whole page is replaced by an error boundary, and the message names a line and a column but never
a file.`]}),(0,n.jsx)(t.p,{children:`It escapes every other check because the syntax is perfectly valid Markdown — only the JSX parser objects.`})]}),(0,n.jsx)(r,{title:`What check 8 costs to run`,children:(0,n.jsxs)(t.p,{children:[`It is the only check that needs `,(0,n.jsx)(t.code,{children:`lucide-react`}),`, because it reads Lucide's own alias table rather than a
hardcoded list. That package is no longer a dependency of this repository, so the icon names are `,(0,n.jsx)(t.strong,{children:`not`}),`
checked here unless you install it yourself (`,(0,n.jsx)(t.code,{children:`npm i --no-save lucide-react`}),`); the check announces that it
skipped them instead of skipping silently.`]})})]}),`
`,(0,n.jsxs)(t.p,{children:[(0,n.jsx)(t.code,{children:`check-links`}),` enforces two rules: an internal link carries its `,(0,n.jsx)(t.code,{children:`.md`}),`/`,(0,n.jsx)(t.code,{children:`.mdx`}),` extension, and links are
relative except into the two library documentations.`]}),`
`,(0,n.jsxs)(t.p,{children:[(0,n.jsx)(t.code,{children:`check-imports`}),` confronts every named import in a code fence with the `,(0,n.jsx)(t.strong,{children:`installed`}),` `,(0,n.jsx)(t.code,{children:`.d.ts`}),` surface — so it
catches a symbol that disappeared, not a signature that changed. `,(0,n.jsx)(t.code,{children:`check-types`}),` actually compiles each
example with `,(0,n.jsx)(t.code,{children:`tsc`}),`.`]}),`
`,(0,n.jsxs)(a,{type:`warn`,title:"`check-types` needs two passes, and that is not incidental",children:[(0,n.jsxs)(t.p,{children:[(0,n.jsx)(t.code,{children:`tsc`}),` suppresses `,(0,n.jsx)(t.strong,{children:`all`}),` semantic diagnostics as soon as any file has a syntax error. With one unparsable
example, the whole run reports nothing and looks green.`]}),(0,n.jsx)(t.p,{children:`The first pass collects syntax errors, the offending groups are excluded, and the second pass type-checks
the rest. A single-pass version verified nothing at all — which is how it shipped.`})]}),`
`,(0,n.jsx)(t.h2,{id:`what-fails-the-build-and-what-does-not`,children:`What fails the build, and what does not`}),`
`,(0,n.jsx)(t.p,{children:`This is the distinction to keep, because the second list is longer.`}),`
`,(0,n.jsxs)(t.table,{children:[(0,n.jsx)(t.thead,{children:(0,n.jsxs)(t.tr,{children:[(0,n.jsx)(t.th,{children:`Fails the build`}),(0,n.jsx)(t.th,{children:`Only the checks see it`})]})}),(0,n.jsxs)(t.tbody,{children:[(0,n.jsxs)(t.tr,{children:[(0,n.jsxs)(t.td,{children:[`a missing `,(0,n.jsx)(t.code,{children:`title`})]}),(0,n.jsxs)(t.td,{children:[`a missing `,(0,n.jsx)(t.code,{children:`description`}),` or `,(0,n.jsx)(t.code,{children:`icon`})]})]}),(0,n.jsxs)(t.tr,{children:[(0,n.jsxs)(t.td,{children:[`an unbalanced or unknown `,(0,n.jsx)(t.code,{children:`:::`})]}),(0,n.jsx)(t.td,{children:`a leftover Docusaurus key`})]}),(0,n.jsxs)(t.tr,{children:[(0,n.jsx)(t.td,{children:`a Mint link the sync had to rewrite`}),(0,n.jsx)(t.td,{children:`a dead icon name`})]}),(0,n.jsxs)(t.tr,{children:[(0,n.jsx)(t.td,{children:`invalid frontmatter YAML`}),(0,n.jsx)(t.td,{children:`a highlight marker`})]}),(0,n.jsxs)(t.tr,{children:[(0,n.jsx)(t.td,{children:`an unknown MDX component`}),(0,n.jsx)(t.td,{children:`a broken diagram label`})]}),(0,n.jsxs)(t.tr,{children:[(0,n.jsx)(t.td,{children:`a broken link in the rendered HTML`}),(0,n.jsx)(t.td,{children:`an import that does not exist`})]}),(0,n.jsxs)(t.tr,{children:[(0,n.jsx)(t.td,{children:`a search-index regression`}),(0,n.jsx)(t.td,{children:`an example that does not compile`})]})]})]}),`
`,(0,n.jsxs)(a,{type:`warn`,title:`The publication step runs none of the checks`,children:[(0,n.jsxs)(t.p,{children:[`The deployment workflow runs the build only. And the three CI documentation jobs are all
`,(0,n.jsx)(t.code,{children:`allow_failure`}),` — one of them manual.`]}),(0,n.jsx)(t.p,{children:`So a red check blocks nothing, and the current count is around 95 problems, all on the legacy pages. That
is explicit debt, not an accident.`})]}),`
`,(0,n.jsx)(t.h2,{id:`two-mechanics-of-the-dev-server`,children:`Two mechanics of the dev server`}),`
`,(0,n.jsx)(t.p,{children:`Both cost time to rediscover:`}),`
`,(0,n.jsxs)(t.ul,{children:[`
`,(0,n.jsxs)(t.li,{children:[(0,n.jsxs)(t.strong,{children:[`adding a page file needs a sync `,(0,n.jsx)(t.em,{children:`and`}),` a restart`]}),` — the MDX collection index is a virtual module built
at startup. Editing an existing page is hot-reloaded;`]}),`
`,(0,n.jsxs)(t.li,{children:[(0,n.jsx)(t.strong,{children:`two dev servers fight over the same generated directory`}),`, each regenerating and triggering the other's
reload. If the log fills with reload lines, one is already running.`]}),`
`]}),`
`,(0,n.jsx)(t.h2,{id:`whats-next`,children:`What's next`}),`
`,(0,n.jsxs)(s,{children:[(0,n.jsx)(o,{title:`Verifying a change`,href:`/mint/contributing/verifying-a-change`,children:(0,n.jsx)(t.p,{children:`The equivalent for application code.`})}),(0,n.jsx)(o,{title:`Branches and releases`,href:`/mint/contributing/branches-and-releases`,children:(0,n.jsx)(t.p,{children:`Where publication actually happens.`})})]})]})}function c(e={}){let{wrapper:t}=e.components||{};return t?(0,n.jsx)(t,{...e,children:(0,n.jsx)(s,{...e})}):s(e)}function l(e,t){throw Error(`Expected `+(t?`component`:`object`)+" `"+e+"` to be defined: you likely forgot to import, pass, or provide it.")}export{i as _markdown,c as default,r as frontmatter,a as structuredData,o as toc};