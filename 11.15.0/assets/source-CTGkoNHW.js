import{r as e}from"./rolldown-runtime-XKyaHtl9.js";import{t}from"./jsx-runtime-LKYXHABd.js";var n=e(t()),r={title:`Updating an Angular Application`},i=`

# Updating an Angular Application [#updating-an-angular-application]

There are two main options when updating an Angular application cloned from a GitHub repository: **In-Place Editing** and **Component Duplication**.

## Editing Components "In Place" [#editing-components-in-place]

| **Pros**                                                         | **Cons**                                                      |
| ---------------------------------------------------------------- | ------------------------------------------------------------- |
| Keeps the codebase clean and avoids duplication.                 | Harder to revert changes without Git.                         |
| Git can track changes easily, making differences easier to read. | Higher risk of merge conflicts when pulling upstream changes. |
| Less maintenance burden.                                         |                                                               |

**Git Pull Implications**

* If the upstream repository has changes to the same files you modified, a conflict may occur.
* Running git pull will attempt to merge changes. If there is a conflict, Git will ask you to resolve it manually.
* Using git stash before pulling can help to temporarily save your work in case of conflicts.

## Duplicating Components [#duplicating-components]

| **Pros**                                                           | **Cons**                                                   |
| ------------------------------------------------------------------ | ---------------------------------------------------------- |
| Preserves the original component as a backup.                      | Introduces redundancy, increasing maintenance effort.      |
| Allows side-by-side comparison of old and new implementations.     | Can clutter the codebase with unused or legacy components. |
| Reduces merge conflicts since the original files remain untouched. | Requires eventual cleanup to maintain a clean codebase.    |

**Git Pull Implications**

* If you haven’t modified the original component, git pull will work smoothly with no conflicts.
* However, if upstream changes affect the old component and you later need to integrate them into your duplicate, merging efforts may be required.

## Recommendations [#recommendations]

The choice between editing a component in place or duplicating it depends on the scope of your changes and your development approach.

If your modifications are minor and must be applied to the same component, it is best to edit **in place** to maintain a clean and manageable codebase.

However, if you are undertaking a major refactor or need to experiment with a different implementation while preserving the original functionality, **duplicating** the component can be a safer approach.

Ultimately, this decision is up to the developer, based on project needs, team workflow, and personal coding preferences.

<Callout type="info">
  For this tutorial, whenever required, we will use the **in-place** editing approach.
</Callout>
`,a={contents:[{heading:`updating-an-angular-application`,content:`There are two main options when updating an Angular application cloned from a GitHub repository: **In-Place Editing** and **Component Duplication**.`},{heading:`editing-components-in-place`,content:`**Pros**`},{heading:`editing-components-in-place`,content:`**Cons**`},{heading:`editing-components-in-place`,content:`Keeps the codebase clean and avoids duplication.`},{heading:`editing-components-in-place`,content:`Harder to revert changes without Git.`},{heading:`editing-components-in-place`,content:`Git can track changes easily, making differences easier to read.`},{heading:`editing-components-in-place`,content:`Higher risk of merge conflicts when pulling upstream changes.`},{heading:`editing-components-in-place`,content:`Less maintenance burden.`},{heading:`editing-components-in-place`,content:`**Git Pull Implications**`},{heading:`editing-components-in-place`,content:`If the upstream repository has changes to the same files you modified, a conflict may occur.`},{heading:`editing-components-in-place`,content:`Running git pull will attempt to merge changes. If there is a conflict, Git will ask you to resolve it manually.`},{heading:`editing-components-in-place`,content:`Using git stash before pulling can help to temporarily save your work in case of conflicts.`},{heading:`duplicating-components`,content:`**Pros**`},{heading:`duplicating-components`,content:`**Cons**`},{heading:`duplicating-components`,content:`Preserves the original component as a backup.`},{heading:`duplicating-components`,content:`Introduces redundancy, increasing maintenance effort.`},{heading:`duplicating-components`,content:`Allows side-by-side comparison of old and new implementations.`},{heading:`duplicating-components`,content:`Can clutter the codebase with unused or legacy components.`},{heading:`duplicating-components`,content:`Reduces merge conflicts since the original files remain untouched.`},{heading:`duplicating-components`,content:`Requires eventual cleanup to maintain a clean codebase.`},{heading:`duplicating-components`,content:`**Git Pull Implications**`},{heading:`duplicating-components`,content:`If you haven’t modified the original component, git pull will work smoothly with no conflicts.`},{heading:`duplicating-components`,content:`However, if upstream changes affect the old component and you later need to integrate them into your duplicate, merging efforts may be required.`},{heading:`recommendations`,content:`The choice between editing a component in place or duplicating it depends on the scope of your changes and your development approach.`},{heading:`recommendations`,content:`If your modifications are minor and must be applied to the same component, it is best to edit **in place** to maintain a clean and manageable codebase.`},{heading:`recommendations`,content:`However, if you are undertaking a major refactor or need to experiment with a different implementation while preserving the original functionality, **duplicating** the component can be a safer approach.`},{heading:`recommendations`,content:`Ultimately, this decision is up to the developer, based on project needs, team workflow, and personal coding preferences.`},{heading:`recommendations`,content:`For this tutorial, whenever required, we will use the **in-place** editing approach.`}],headings:[{id:`updating-an-angular-application`,content:`Updating an Angular Application`},{id:`editing-components-in-place`,content:`Editing Components "In Place"`},{id:`duplicating-components`,content:`Duplicating Components`},{id:`recommendations`,content:`Recommendations`}]},o=[{depth:1,url:`#updating-an-angular-application`,title:(0,n.jsx)(n.Fragment,{children:`Updating an Angular Application`})},{depth:2,url:`#editing-components-in-place`,title:(0,n.jsx)(n.Fragment,{children:`Editing Components "In Place"`})},{depth:2,url:`#duplicating-components`,title:(0,n.jsx)(n.Fragment,{children:`Duplicating Components`})},{depth:2,url:`#recommendations`,title:(0,n.jsx)(n.Fragment,{children:`Recommendations`})}];function s(e){let t={h1:`h1`,h2:`h2`,li:`li`,p:`p`,strong:`strong`,table:`table`,tbody:`tbody`,td:`td`,th:`th`,thead:`thead`,tr:`tr`,ul:`ul`,...e.components},{Callout:r}=t;return r||l(`Callout`,!0),(0,n.jsxs)(n.Fragment,{children:[(0,n.jsx)(t.h1,{id:`updating-an-angular-application`,children:`Updating an Angular Application`}),`
`,(0,n.jsxs)(t.p,{children:[`There are two main options when updating an Angular application cloned from a GitHub repository: `,(0,n.jsx)(t.strong,{children:`In-Place Editing`}),` and `,(0,n.jsx)(t.strong,{children:`Component Duplication`}),`.`]}),`
`,(0,n.jsx)(t.h2,{id:`editing-components-in-place`,children:`Editing Components "In Place"`}),`
`,(0,n.jsxs)(t.table,{children:[(0,n.jsx)(t.thead,{children:(0,n.jsxs)(t.tr,{children:[(0,n.jsx)(t.th,{children:(0,n.jsx)(t.strong,{children:`Pros`})}),(0,n.jsx)(t.th,{children:(0,n.jsx)(t.strong,{children:`Cons`})})]})}),(0,n.jsxs)(t.tbody,{children:[(0,n.jsxs)(t.tr,{children:[(0,n.jsx)(t.td,{children:`Keeps the codebase clean and avoids duplication.`}),(0,n.jsx)(t.td,{children:`Harder to revert changes without Git.`})]}),(0,n.jsxs)(t.tr,{children:[(0,n.jsx)(t.td,{children:`Git can track changes easily, making differences easier to read.`}),(0,n.jsx)(t.td,{children:`Higher risk of merge conflicts when pulling upstream changes.`})]}),(0,n.jsxs)(t.tr,{children:[(0,n.jsx)(t.td,{children:`Less maintenance burden.`}),(0,n.jsx)(t.td,{})]})]})]}),`
`,(0,n.jsx)(t.p,{children:(0,n.jsx)(t.strong,{children:`Git Pull Implications`})}),`
`,(0,n.jsxs)(t.ul,{children:[`
`,(0,n.jsx)(t.li,{children:`If the upstream repository has changes to the same files you modified, a conflict may occur.`}),`
`,(0,n.jsx)(t.li,{children:`Running git pull will attempt to merge changes. If there is a conflict, Git will ask you to resolve it manually.`}),`
`,(0,n.jsx)(t.li,{children:`Using git stash before pulling can help to temporarily save your work in case of conflicts.`}),`
`]}),`
`,(0,n.jsx)(t.h2,{id:`duplicating-components`,children:`Duplicating Components`}),`
`,(0,n.jsxs)(t.table,{children:[(0,n.jsx)(t.thead,{children:(0,n.jsxs)(t.tr,{children:[(0,n.jsx)(t.th,{children:(0,n.jsx)(t.strong,{children:`Pros`})}),(0,n.jsx)(t.th,{children:(0,n.jsx)(t.strong,{children:`Cons`})})]})}),(0,n.jsxs)(t.tbody,{children:[(0,n.jsxs)(t.tr,{children:[(0,n.jsx)(t.td,{children:`Preserves the original component as a backup.`}),(0,n.jsx)(t.td,{children:`Introduces redundancy, increasing maintenance effort.`})]}),(0,n.jsxs)(t.tr,{children:[(0,n.jsx)(t.td,{children:`Allows side-by-side comparison of old and new implementations.`}),(0,n.jsx)(t.td,{children:`Can clutter the codebase with unused or legacy components.`})]}),(0,n.jsxs)(t.tr,{children:[(0,n.jsx)(t.td,{children:`Reduces merge conflicts since the original files remain untouched.`}),(0,n.jsx)(t.td,{children:`Requires eventual cleanup to maintain a clean codebase.`})]})]})]}),`
`,(0,n.jsx)(t.p,{children:(0,n.jsx)(t.strong,{children:`Git Pull Implications`})}),`
`,(0,n.jsxs)(t.ul,{children:[`
`,(0,n.jsx)(t.li,{children:`If you haven’t modified the original component, git pull will work smoothly with no conflicts.`}),`
`,(0,n.jsx)(t.li,{children:`However, if upstream changes affect the old component and you later need to integrate them into your duplicate, merging efforts may be required.`}),`
`]}),`
`,(0,n.jsx)(t.h2,{id:`recommendations`,children:`Recommendations`}),`
`,(0,n.jsx)(t.p,{children:`The choice between editing a component in place or duplicating it depends on the scope of your changes and your development approach.`}),`
`,(0,n.jsxs)(t.p,{children:[`If your modifications are minor and must be applied to the same component, it is best to edit `,(0,n.jsx)(t.strong,{children:`in place`}),` to maintain a clean and manageable codebase.`]}),`
`,(0,n.jsxs)(t.p,{children:[`However, if you are undertaking a major refactor or need to experiment with a different implementation while preserving the original functionality, `,(0,n.jsx)(t.strong,{children:`duplicating`}),` the component can be a safer approach.`]}),`
`,(0,n.jsx)(t.p,{children:`Ultimately, this decision is up to the developer, based on project needs, team workflow, and personal coding preferences.`}),`
`,(0,n.jsx)(r,{type:`info`,children:(0,n.jsxs)(t.p,{children:[`For this tutorial, whenever required, we will use the `,(0,n.jsx)(t.strong,{children:`in-place`}),` editing approach.`]})})]})}function c(e={}){let{wrapper:t}=e.components||{};return t?(0,n.jsx)(t,{...e,children:(0,n.jsx)(s,{...e})}):s(e)}function l(e,t){throw Error(`Expected `+(t?`component`:`object`)+" `"+e+"` to be defined: you likely forgot to import, pass, or provide it.")}export{i as _markdown,c as default,r as frontmatter,a as structuredData,o as toc};