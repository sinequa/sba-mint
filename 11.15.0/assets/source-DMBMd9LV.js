import{r as e}from"./rolldown-runtime-XKyaHtl9.js";import{t}from"./jsx-runtime-LKYXHABd.js";var n=e(t()),r={title:`Adding a Filter`},i=`

# Default Filters [#default-filters]

The Mint application includes buttons that allow the user to filter results.

<p align="center">
  <img src="/img/tutorial/040_filters/filters.png" width="50%" alt="Default Filters" />
</p>

Multiple filter buttons display by default and a **More filters** button allows the end user to access additional filters as well.

The filters are based on *aggregations* configured in the **mint\\_query** web service in the Sinequa administration interface.

<p align="center">
  <img src="/img/tutorial/040_filters/mint_aggregations.png" width="70%" alt="Mint Aggregations" />
</p>

The default filters use the following aggregations:

* Dates
* Sources
* People
* Companies
* Places
* Authors
* Sizes
* Formats
* Languages
* Concepts

<Callout type="info">
  The *filter buttons* appears in the Mint UI in the **same order** as the aggregations found in the *mint\\_query web service*. If you wish to reorder the filter buttons, you simply need to reorder the aggregations in your mint\\_query web service.
</Callout>

# Modifying the Default Filters [#modifying-the-default-filters]

In the latest version of Mint, filters are no longer configured in the Mint workspace.

To add, delete, or modify filters, you must have access to the Sinequa administration interface.

<Callout type="info">
  You do not have access to the Sinequa demo server administration interface. Therefore, you would need to connect your Mint application to your own Sinequa server if you wanted to modify the filters in Mint.
</Callout>

Here are the basic steps to modify the filters in the latest version of Mint:

1. In the administration interface, go to **Search-Based Applications** > **Apps**.

2. Click on your App.

3. Go to the **Customization (JSON) tab**.

<p align="center">
  <img src="/img/tutorial/040_filters/customization_json.png" width="70%" alt="Customization (JSON) tab in App" />
</p>

4. Click on the pencil icon to edit the **filters** file.

<p align="center">
  <img src="/img/tutorial/040_filters/edit_filters.png" width="70%" alt="Customization (JSON) tab in App" />
</p>

You will see a JSON in which the filters are defined:

\`\`\`
[
     {
        "column": "authors",
        "icon": "far fa-user",
        "display": "column.authors"
    },
    {
        "column": "company",
        "icon": "far fa-buildings",
        "display": "column.companies"
    },
    {
        "column": "modified",
        "icon": "far fa-calendar-day",
        "display": "Date"
    },
    {
        "column": "size",
        "icon": "fa-regular fa-arrow-up-right-and-arrow-down-left-from-center",
        "display": "column.sizes"
    },
    {
        "column": "doctype",
        "icon": "far fa-file"
    },
    {
        "column": "geo",
        "icon": "far fa-location-dot",
        "display": "column.geos"
    },
    {
        "column": "documentlanguages",
        "icon": "far fa-language",
        "display": "column.documentlanguages"
    },
    {
        "column": "concepts",
        "icon": "fa-solid fa-lightbulb-on"
    },
    {
        "column": "person",
        "icon": "far fa-user",
        "display": "column.persons"
    },
    {
        "column": "docformat",
        "icon": "far fa-file"
    },
    {
        "column": "treepath",
        "icon": "far fa-code-fork"
    }
]
\`\`\`

5. Replace this JSON with the following:

\`\`\`
[
    {
        "column": "modified",
        "icon": "far fa-calendar-day",
        "display": "Date"
    },
    {
        "column": "docformat",
        "icon": "far fa-file"
    },
    {
        "column": "treepath",
        "icon": "far fa-code-fork"
    }
]
\`\`\`

6. Save your changes, go to your Mint application, and search for **network**.

<p align="center">
  <img src="/img/tutorial/040_filters/updated_filters.png" width="70%" alt="Updated Filters" />
</p>

There should now be different filters available.

<Callout type="info">
  As a reminder, the *filter buttons* appears in the Mint UI in the **same order** as the aggregations found in the *mint\\_query web service*. If you wish to reorder the filters, you simply need to reorder the aggregations in your mint\\_query web service.
</Callout>

For more information about filters in Mint, see the [**Filters and facets**](/mint/search/filters-and-facets) documentation page.
`,a={contents:[{heading:`default-filters`,content:`The Mint application includes buttons that allow the user to filter results.`},{heading:`default-filters`,content:`Multiple filter buttons display by default and a **More filters** button allows the end user to access additional filters as well.`},{heading:`default-filters`,content:`The filters are based on *aggregations* configured in the **mint\\_query** web service in the Sinequa administration interface.`},{heading:`default-filters`,content:`The default filters use the following aggregations:`},{heading:`default-filters`,content:`Dates`},{heading:`default-filters`,content:`Sources`},{heading:`default-filters`,content:`People`},{heading:`default-filters`,content:`Companies`},{heading:`default-filters`,content:`Places`},{heading:`default-filters`,content:`Authors`},{heading:`default-filters`,content:`Sizes`},{heading:`default-filters`,content:`Formats`},{heading:`default-filters`,content:`Languages`},{heading:`default-filters`,content:`Concepts`},{heading:`default-filters`,content:`The *filter buttons* appears in the Mint UI in the **same order** as the aggregations found in the *mint\\_query web service*. If you wish to reorder the filter buttons, you simply need to reorder the aggregations in your mint\\_query web service.`},{heading:`modifying-the-default-filters`,content:`In the latest version of Mint, filters are no longer configured in the Mint workspace.`},{heading:`modifying-the-default-filters`,content:`To add, delete, or modify filters, you must have access to the Sinequa administration interface.`},{heading:`modifying-the-default-filters`,content:`You do not have access to the Sinequa demo server administration interface. Therefore, you would need to connect your Mint application to your own Sinequa server if you wanted to modify the filters in Mint.`},{heading:`modifying-the-default-filters`,content:`Here are the basic steps to modify the filters in the latest version of Mint:`},{heading:`modifying-the-default-filters`,content:`In the administration interface, go to **Search-Based Applications** > **Apps**.`},{heading:`modifying-the-default-filters`,content:`Click on your App.`},{heading:`modifying-the-default-filters`,content:`Go to the **Customization (JSON) tab**.`},{heading:`modifying-the-default-filters`,content:`Click on the pencil icon to edit the **filters** file.`},{heading:`modifying-the-default-filters`,content:`You will see a JSON in which the filters are defined:`},{heading:`modifying-the-default-filters`,content:`Replace this JSON with the following:`},{heading:`modifying-the-default-filters`,content:`Save your changes, go to your Mint application, and search for **network**.`},{heading:`modifying-the-default-filters`,content:`There should now be different filters available.`},{heading:`modifying-the-default-filters`,content:`As a reminder, the *filter buttons* appears in the Mint UI in the **same order** as the aggregations found in the *mint\\_query web service*. If you wish to reorder the filters, you simply need to reorder the aggregations in your mint\\_query web service.`},{heading:`modifying-the-default-filters`,content:`For more information about filters in Mint, see the **Filters and facets** documentation page.`}],headings:[{id:`default-filters`,content:`Default Filters`},{id:`modifying-the-default-filters`,content:`Modifying the Default Filters`}]},o=[{depth:1,url:`#default-filters`,title:(0,n.jsx)(n.Fragment,{children:`Default Filters`})},{depth:1,url:`#modifying-the-default-filters`,title:(0,n.jsx)(n.Fragment,{children:`Modifying the Default Filters`})}];function s(e){let t={a:`a`,code:`code`,em:`em`,h1:`h1`,li:`li`,ol:`ol`,p:`p`,pre:`pre`,span:`span`,strong:`strong`,ul:`ul`,...e.components},{Callout:r}=t;return r||l(`Callout`,!0),(0,n.jsxs)(n.Fragment,{children:[(0,n.jsx)(t.h1,{id:`default-filters`,children:`Default Filters`}),`
`,(0,n.jsx)(t.p,{children:`The Mint application includes buttons that allow the user to filter results.`}),`
`,(0,n.jsx)(`p`,{align:`center`,children:(0,n.jsx)(`img`,{src:`/img/tutorial/040_filters/filters.png`,width:`50%`,alt:`Default Filters`})}),`
`,(0,n.jsxs)(t.p,{children:[`Multiple filter buttons display by default and a `,(0,n.jsx)(t.strong,{children:`More filters`}),` button allows the end user to access additional filters as well.`]}),`
`,(0,n.jsxs)(t.p,{children:[`The filters are based on `,(0,n.jsx)(t.em,{children:`aggregations`}),` configured in the `,(0,n.jsx)(t.strong,{children:`mint_query`}),` web service in the Sinequa administration interface.`]}),`
`,(0,n.jsx)(`p`,{align:`center`,children:(0,n.jsx)(`img`,{src:`/img/tutorial/040_filters/mint_aggregations.png`,width:`70%`,alt:`Mint Aggregations`})}),`
`,(0,n.jsx)(t.p,{children:`The default filters use the following aggregations:`}),`
`,(0,n.jsxs)(t.ul,{children:[`
`,(0,n.jsx)(t.li,{children:`Dates`}),`
`,(0,n.jsx)(t.li,{children:`Sources`}),`
`,(0,n.jsx)(t.li,{children:`People`}),`
`,(0,n.jsx)(t.li,{children:`Companies`}),`
`,(0,n.jsx)(t.li,{children:`Places`}),`
`,(0,n.jsx)(t.li,{children:`Authors`}),`
`,(0,n.jsx)(t.li,{children:`Sizes`}),`
`,(0,n.jsx)(t.li,{children:`Formats`}),`
`,(0,n.jsx)(t.li,{children:`Languages`}),`
`,(0,n.jsx)(t.li,{children:`Concepts`}),`
`]}),`
`,(0,n.jsx)(r,{type:`info`,children:(0,n.jsxs)(t.p,{children:[`The `,(0,n.jsx)(t.em,{children:`filter buttons`}),` appears in the Mint UI in the `,(0,n.jsx)(t.strong,{children:`same order`}),` as the aggregations found in the `,(0,n.jsx)(t.em,{children:`mint_query web service`}),`. If you wish to reorder the filter buttons, you simply need to reorder the aggregations in your mint_query web service.`]})}),`
`,(0,n.jsx)(t.h1,{id:`modifying-the-default-filters`,children:`Modifying the Default Filters`}),`
`,(0,n.jsx)(t.p,{children:`In the latest version of Mint, filters are no longer configured in the Mint workspace.`}),`
`,(0,n.jsx)(t.p,{children:`To add, delete, or modify filters, you must have access to the Sinequa administration interface.`}),`
`,(0,n.jsx)(r,{type:`info`,children:(0,n.jsx)(t.p,{children:`You do not have access to the Sinequa demo server administration interface. Therefore, you would need to connect your Mint application to your own Sinequa server if you wanted to modify the filters in Mint.`})}),`
`,(0,n.jsx)(t.p,{children:`Here are the basic steps to modify the filters in the latest version of Mint:`}),`
`,(0,n.jsxs)(t.ol,{children:[`
`,(0,n.jsxs)(t.li,{children:[`
`,(0,n.jsxs)(t.p,{children:[`In the administration interface, go to `,(0,n.jsx)(t.strong,{children:`Search-Based Applications`}),` > `,(0,n.jsx)(t.strong,{children:`Apps`}),`.`]}),`
`]}),`
`,(0,n.jsxs)(t.li,{children:[`
`,(0,n.jsx)(t.p,{children:`Click on your App.`}),`
`]}),`
`,(0,n.jsxs)(t.li,{children:[`
`,(0,n.jsxs)(t.p,{children:[`Go to the `,(0,n.jsx)(t.strong,{children:`Customization (JSON) tab`}),`.`]}),`
`]}),`
`]}),`
`,(0,n.jsx)(`p`,{align:`center`,children:(0,n.jsx)(`img`,{src:`/img/tutorial/040_filters/customization_json.png`,width:`70%`,alt:`Customization (JSON) tab in App`})}),`
`,(0,n.jsxs)(t.ol,{start:`4`,children:[`
`,(0,n.jsxs)(t.li,{children:[`Click on the pencil icon to edit the `,(0,n.jsx)(t.strong,{children:`filters`}),` file.`]}),`
`]}),`
`,(0,n.jsx)(`p`,{align:`center`,children:(0,n.jsx)(`img`,{src:`/img/tutorial/040_filters/edit_filters.png`,width:`70%`,alt:`Customization (JSON) tab in App`})}),`
`,(0,n.jsx)(t.p,{children:`You will see a JSON in which the filters are defined:`}),`
`,(0,n.jsx)(n.Fragment,{children:(0,n.jsx)(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-light":`#24292e`,"--shiki-dark":`#e1e4e8`,"--shiki-light-bg":`#fff`,"--shiki-dark-bg":`#24292e`},tabIndex:`0`,icon:`<svg viewBox="0 0 24 24"><path d="M 6,1 C 4.354992,1 3,2.354992 3,4 v 16 c 0,1.645008 1.354992,3 3,3 h 12 c 1.645008,0 3,-1.354992 3,-3 V 8 7 A 1.0001,1.0001 0 0 0 20.707031,6.2929687 l -5,-5 A 1.0001,1.0001 0 0 0 15,1 h -1 z m 0,2 h 7 v 3 c 0,1.645008 1.354992,3 3,3 h 3 v 11 c 0,0.564129 -0.435871,1 -1,1 H 6 C 5.4358712,21 5,20.564129 5,20 V 4 C 5,3.4358712 5.4358712,3 6,3 Z M 15,3.4140625 18.585937,7 H 16 C 15.435871,7 15,6.5641288 15,6 Z" fill="currentColor" /></svg>`,children:(0,n.jsxs)(t.code,{children:[(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{children:`[`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{children:`     {`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{children:`        "column": "authors",`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{children:`        "icon": "far fa-user",`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{children:`        "display": "column.authors"`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{children:`    },`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{children:`    {`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{children:`        "column": "company",`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{children:`        "icon": "far fa-buildings",`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{children:`        "display": "column.companies"`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{children:`    },`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{children:`    {`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{children:`        "column": "modified",`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{children:`        "icon": "far fa-calendar-day",`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{children:`        "display": "Date"`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{children:`    },`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{children:`    {`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{children:`        "column": "size",`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{children:`        "icon": "fa-regular fa-arrow-up-right-and-arrow-down-left-from-center",`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{children:`        "display": "column.sizes"`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{children:`    },`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{children:`    {`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{children:`        "column": "doctype",`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{children:`        "icon": "far fa-file"`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{children:`    },`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{children:`    {`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{children:`        "column": "geo",`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{children:`        "icon": "far fa-location-dot",`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{children:`        "display": "column.geos"`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{children:`    },`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{children:`    {`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{children:`        "column": "documentlanguages",`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{children:`        "icon": "far fa-language",`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{children:`        "display": "column.documentlanguages"`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{children:`    },`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{children:`    {`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{children:`        "column": "concepts",`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{children:`        "icon": "fa-solid fa-lightbulb-on"`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{children:`    },`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{children:`    {`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{children:`        "column": "person",`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{children:`        "icon": "far fa-user",`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{children:`        "display": "column.persons"`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{children:`    },`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{children:`    {`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{children:`        "column": "docformat",`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{children:`        "icon": "far fa-file"`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{children:`    },`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{children:`    {`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{children:`        "column": "treepath",`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{children:`        "icon": "far fa-code-fork"`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{children:`    }`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{children:`]`})})]})})}),`
`,(0,n.jsxs)(t.ol,{start:`5`,children:[`
`,(0,n.jsx)(t.li,{children:`Replace this JSON with the following:`}),`
`]}),`
`,(0,n.jsx)(n.Fragment,{children:(0,n.jsx)(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-light":`#24292e`,"--shiki-dark":`#e1e4e8`,"--shiki-light-bg":`#fff`,"--shiki-dark-bg":`#24292e`},tabIndex:`0`,icon:`<svg viewBox="0 0 24 24"><path d="M 6,1 C 4.354992,1 3,2.354992 3,4 v 16 c 0,1.645008 1.354992,3 3,3 h 12 c 1.645008,0 3,-1.354992 3,-3 V 8 7 A 1.0001,1.0001 0 0 0 20.707031,6.2929687 l -5,-5 A 1.0001,1.0001 0 0 0 15,1 h -1 z m 0,2 h 7 v 3 c 0,1.645008 1.354992,3 3,3 h 3 v 11 c 0,0.564129 -0.435871,1 -1,1 H 6 C 5.4358712,21 5,20.564129 5,20 V 4 C 5,3.4358712 5.4358712,3 6,3 Z M 15,3.4140625 18.585937,7 H 16 C 15.435871,7 15,6.5641288 15,6 Z" fill="currentColor" /></svg>`,children:(0,n.jsxs)(t.code,{children:[(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{children:`[`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{children:`    {`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{children:`        "column": "modified",`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{children:`        "icon": "far fa-calendar-day",`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{children:`        "display": "Date"`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{children:`    },`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{children:`    {`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{children:`        "column": "docformat",`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{children:`        "icon": "far fa-file"`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{children:`    },`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{children:`    {`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{children:`        "column": "treepath",`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{children:`        "icon": "far fa-code-fork"`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{children:`    }`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{children:`]`})})]})})}),`
`,(0,n.jsxs)(t.ol,{start:`6`,children:[`
`,(0,n.jsxs)(t.li,{children:[`Save your changes, go to your Mint application, and search for `,(0,n.jsx)(t.strong,{children:`network`}),`.`]}),`
`]}),`
`,(0,n.jsx)(`p`,{align:`center`,children:(0,n.jsx)(`img`,{src:`/img/tutorial/040_filters/updated_filters.png`,width:`70%`,alt:`Updated Filters`})}),`
`,(0,n.jsx)(t.p,{children:`There should now be different filters available.`}),`
`,(0,n.jsx)(r,{type:`info`,children:(0,n.jsxs)(t.p,{children:[`As a reminder, the `,(0,n.jsx)(t.em,{children:`filter buttons`}),` appears in the Mint UI in the `,(0,n.jsx)(t.strong,{children:`same order`}),` as the aggregations found in the `,(0,n.jsx)(t.em,{children:`mint_query web service`}),`. If you wish to reorder the filters, you simply need to reorder the aggregations in your mint_query web service.`]})}),`
`,(0,n.jsxs)(t.p,{children:[`For more information about filters in Mint, see the `,(0,n.jsx)(t.a,{href:`/mint/search/filters-and-facets`,children:(0,n.jsx)(t.strong,{children:`Filters and facets`})}),` documentation page.`]})]})}function c(e={}){let{wrapper:t}=e.components||{};return t?(0,n.jsx)(t,{...e,children:(0,n.jsx)(s,{...e})}):s(e)}function l(e,t){throw Error(`Expected `+(t?`component`:`object`)+" `"+e+"` to be defined: you likely forgot to import, pass, or provide it.")}export{i as _markdown,c as default,r as frontmatter,a as structuredData,o as toc};