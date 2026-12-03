import{r as e}from"./rolldown-runtime-XKyaHtl9.js";import{t}from"./jsx-runtime-LKYXHABd.js";var n=e(t()),r={title:`Modifying Preview Metadata`},i=`

# Modifying the Preview Metadata [#modifying-the-preview-metadata]

In this chapter, you will explore how to modify the metadata that appears at the top of the document preview panel.

<p align="center">
  <img src="/img/tutorial/070_preview-metadata/preview-metadata-crop.png" width="60%" alt="Original metadata at top of preview" />
</p>

The out-of-the-box metadata that displays at the top of the preview panel in Mint includes the **location** (of the document), **authors**, **modified**, and **docformat**.

The **authors** and **modified** metadata only display if they are present in the record.

In this tutorial, you will add two additional pieces of metadata:

* **Executive Titles** (stored in entity13) using the **exectitle** column alias.
* **Financial Terms** (stored in entityt14) using the **finance** column alias.

These metadata will only display if they are present in the selected record.

<Callout type="info">
  If you are using your own Sinequa instance, you should modify these values for your own selected metadata.
</Callout>

## Modifying the preview-default.component.html File [#modifying-the-preview-defaultcomponenthtml-file]

1. Go to **src** > **components** > **preview** > **preview-header**, and open the **preview-header.html** file.

2. Locate the following:
   \`\`\`
   <div [class]="cn('w-full', headerCollapsed() && 'hidden')">
   \`\`\`

3. Within this **div**, locate the following code blocks:

   \`\`\`
   @if ((article().authors || []).length > 0)
   \`\`\`

   \`\`\`
   @if (article().modified)
   \`\`\`

<p align="center">
  <img src="/img/tutorial/070_preview-metadata/authors_modified_code.png" width="70%" alt="Default authors and modified in preview-default.component.html file" />
</p>

These blocks display the authors and modified metadata if it is present in the selected record.

<Callout type="info">
  In this case, **article** is a property of the **PreviewHeaderComponent**, computed from the record as declared in the **preview-header.ts** file.
</Callout>

4. After the \`@if (article().modified)\` block, add the following:

   \`\`\`
   @if ((article()['exectitle'] || []).length > 0) {
         <tr>
         <th>{{ 'jobTitle' | transloco }}</th>
       
         <td class="flex flex-wrap gap-2">
           <Metadata class="badge badge-sm empty:hidden" [article]="article()!" metadata="exectitle" />
         </td>
         </tr>
       }
       
       @if ((article()['finance'] || []).length > 0) {
         <tr>
         <th>{{ 'financialTerm' | transloco }}</th>
       
         <td class="flex flex-wrap gap-2">
           <Metadata class="badge badge-sm empty:hidden" [article]="article()!" metadata="finance" />
         </td>
         </tr>
       }
   \`\`\`

<Callout type="info">
  The **exectitle*&#x2A; property comes from an index signature, so it must be accessed using &#x2A;*\`['exectitle']\`**.
</Callout>

4. Save your changes.

<Callout type="info">
  If you followed the [Connecting to Sinequa tutorial](/mint/tutorial/connection), Mint should recompile automatically. If not, run the \`npm run start\` command in the terminal.
</Callout>

5. Go to your Mint application and execute a search for **finance**.

6. Click on the first result, which should be **Outline of finance**, to display the HTML document preview.

<p align="center">
  <img src="/img/tutorial/070_preview-metadata/preview_metadata_needs_json.png" width="70%" alt="Job Title and Financial Terms Metadata Displays - Needs Label Update" />
</p>

<p align="center">
  You should see the **Job Title** (exectitle) and **Financial Terms** (finance) metadata displayed at the top of the preview panel.
</p>

<Callout type="info">
  Notice that the labels for the metadata look somewhat odd. Currently, they use the references found in

  \`\`\`
   <th>{{ 'jobTitle' | transloco }}</th>
  \`\`\`

  This approach allows you to internationalize the labels in Mint.

  For a detailed explanation, see the [Tabs and Internationalization](/mint/tutorial/tabs-international) tutorial.
</Callout>

7. Go to **src** > **assets** > **i18n**, and open the **en.json** file.

8. Add the following inside the root object:

\`\`\`
"jobTitle": "Job Titles",
"financialTerm": "Financial Terms",
\`\`\`

9. Save your changes.

10. Go back to Mint and refresh.

<p align="center">
  <img src="/img/tutorial/070_preview-metadata/updated_preview_metadata.png" width="70%" alt="Job Title and Financial Terms Metadata Displays with Correct Label" />
</p>

<p align="center">
  You should see the **Job Title** and **Financial Terms** with the correct labels.
</p>
`,a={contents:[{heading:`modifying-the-preview-metadata`,content:`In this chapter, you will explore how to modify the metadata that appears at the top of the document preview panel.`},{heading:`modifying-the-preview-metadata`,content:`The out-of-the-box metadata that displays at the top of the preview panel in Mint includes the **location** (of the document), **authors**, **modified**, and **docformat**.`},{heading:`modifying-the-preview-metadata`,content:`The **authors** and **modified** metadata only display if they are present in the record.`},{heading:`modifying-the-preview-metadata`,content:`In this tutorial, you will add two additional pieces of metadata:`},{heading:`modifying-the-preview-metadata`,content:`**Executive Titles** (stored in entity13) using the **exectitle** column alias.`},{heading:`modifying-the-preview-metadata`,content:`**Financial Terms** (stored in entityt14) using the **finance** column alias.`},{heading:`modifying-the-preview-metadata`,content:`These metadata will only display if they are present in the selected record.`},{heading:`modifying-the-preview-metadata`,content:`If you are using your own Sinequa instance, you should modify these values for your own selected metadata.`},{heading:`modifying-the-preview-defaultcomponenthtml-file`,content:`Go to **src** > **components** > **preview** > **preview-header**, and open the **preview-header.html** file.`},{heading:`modifying-the-preview-defaultcomponenthtml-file`,content:`Locate the following:`},{heading:`modifying-the-preview-defaultcomponenthtml-file`,content:`Within this **div**, locate the following code blocks:`},{heading:`modifying-the-preview-defaultcomponenthtml-file`,content:`These blocks display the authors and modified metadata if it is present in the selected record.`},{heading:`modifying-the-preview-defaultcomponenthtml-file`,content:`In this case, **article** is a property of the **PreviewHeaderComponent**, computed from the record as declared in the **preview-header.ts** file.`},{heading:`modifying-the-preview-defaultcomponenthtml-file`,content:"After the `@if (article().modified)` block, add the following:"},{heading:`modifying-the-preview-defaultcomponenthtml-file`,content:"The **exectitle*&#x2A; property comes from an index signature, so it must be accessed using &#x2A;*`['exectitle']`**."},{heading:`modifying-the-preview-defaultcomponenthtml-file`,content:`Save your changes.`},{heading:`modifying-the-preview-defaultcomponenthtml-file`,content:"If you followed the Connecting to Sinequa tutorial, Mint should recompile automatically. If not, run the `npm run start` command in the terminal."},{heading:`modifying-the-preview-defaultcomponenthtml-file`,content:`Go to your Mint application and execute a search for **finance**.`},{heading:`modifying-the-preview-defaultcomponenthtml-file`,content:`Click on the first result, which should be **Outline of finance**, to display the HTML document preview.`},{heading:`modifying-the-preview-defaultcomponenthtml-file`,content:`You should see the **Job Title** (exectitle) and **Financial Terms** (finance) metadata displayed at the top of the preview panel.`},{heading:`modifying-the-preview-defaultcomponenthtml-file`,content:`Notice that the labels for the metadata look somewhat odd. Currently, they use the references found in`},{heading:`modifying-the-preview-defaultcomponenthtml-file`,content:`This approach allows you to internationalize the labels in Mint.`},{heading:`modifying-the-preview-defaultcomponenthtml-file`,content:`For a detailed explanation, see the Tabs and Internationalization tutorial.`},{heading:`modifying-the-preview-defaultcomponenthtml-file`,content:`Go to **src** > **assets** > **i18n**, and open the **en.json** file.`},{heading:`modifying-the-preview-defaultcomponenthtml-file`,content:`Add the following inside the root object:`},{heading:`modifying-the-preview-defaultcomponenthtml-file`,content:`Save your changes.`},{heading:`modifying-the-preview-defaultcomponenthtml-file`,content:`Go back to Mint and refresh.`},{heading:`modifying-the-preview-defaultcomponenthtml-file`,content:`You should see the **Job Title** and **Financial Terms** with the correct labels.`}],headings:[{id:`modifying-the-preview-metadata`,content:`Modifying the Preview Metadata`},{id:`modifying-the-preview-defaultcomponenthtml-file`,content:`Modifying the preview-default.component.html File`}]},o=[{depth:1,url:`#modifying-the-preview-metadata`,title:(0,n.jsx)(n.Fragment,{children:`Modifying the Preview Metadata`})},{depth:2,url:`#modifying-the-preview-defaultcomponenthtml-file`,title:(0,n.jsx)(n.Fragment,{children:`Modifying the preview-default.component.html File`})}];function s(e){let t={a:`a`,code:`code`,h1:`h1`,h2:`h2`,li:`li`,ol:`ol`,p:`p`,pre:`pre`,span:`span`,strong:`strong`,ul:`ul`,...e.components},{Callout:r}=t;return r||l(`Callout`,!0),(0,n.jsxs)(n.Fragment,{children:[(0,n.jsx)(t.h1,{id:`modifying-the-preview-metadata`,children:`Modifying the Preview Metadata`}),`
`,(0,n.jsx)(t.p,{children:`In this chapter, you will explore how to modify the metadata that appears at the top of the document preview panel.`}),`
`,(0,n.jsx)(`p`,{align:`center`,children:(0,n.jsx)(`img`,{src:`/img/tutorial/070_preview-metadata/preview-metadata-crop.png`,width:`60%`,alt:`Original metadata at top of preview`})}),`
`,(0,n.jsxs)(t.p,{children:[`The out-of-the-box metadata that displays at the top of the preview panel in Mint includes the `,(0,n.jsx)(t.strong,{children:`location`}),` (of the document), `,(0,n.jsx)(t.strong,{children:`authors`}),`, `,(0,n.jsx)(t.strong,{children:`modified`}),`, and `,(0,n.jsx)(t.strong,{children:`docformat`}),`.`]}),`
`,(0,n.jsxs)(t.p,{children:[`The `,(0,n.jsx)(t.strong,{children:`authors`}),` and `,(0,n.jsx)(t.strong,{children:`modified`}),` metadata only display if they are present in the record.`]}),`
`,(0,n.jsx)(t.p,{children:`In this tutorial, you will add two additional pieces of metadata:`}),`
`,(0,n.jsxs)(t.ul,{children:[`
`,(0,n.jsxs)(t.li,{children:[(0,n.jsx)(t.strong,{children:`Executive Titles`}),` (stored in entity13) using the `,(0,n.jsx)(t.strong,{children:`exectitle`}),` column alias.`]}),`
`,(0,n.jsxs)(t.li,{children:[(0,n.jsx)(t.strong,{children:`Financial Terms`}),` (stored in entityt14) using the `,(0,n.jsx)(t.strong,{children:`finance`}),` column alias.`]}),`
`]}),`
`,(0,n.jsx)(t.p,{children:`These metadata will only display if they are present in the selected record.`}),`
`,(0,n.jsx)(r,{type:`info`,children:(0,n.jsx)(t.p,{children:`If you are using your own Sinequa instance, you should modify these values for your own selected metadata.`})}),`
`,(0,n.jsx)(t.h2,{id:`modifying-the-preview-defaultcomponenthtml-file`,children:`Modifying the preview-default.component.html File`}),`
`,(0,n.jsxs)(t.ol,{children:[`
`,(0,n.jsxs)(t.li,{children:[`
`,(0,n.jsxs)(t.p,{children:[`Go to `,(0,n.jsx)(t.strong,{children:`src`}),` > `,(0,n.jsx)(t.strong,{children:`components`}),` > `,(0,n.jsx)(t.strong,{children:`preview`}),` > `,(0,n.jsx)(t.strong,{children:`preview-header`}),`, and open the `,(0,n.jsx)(t.strong,{children:`preview-header.html`}),` file.`]}),`
`]}),`
`,(0,n.jsxs)(t.li,{children:[`
`,(0,n.jsx)(t.p,{children:`Locate the following:`}),`
`,(0,n.jsx)(n.Fragment,{children:(0,n.jsx)(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-light":`#24292e`,"--shiki-dark":`#e1e4e8`,"--shiki-light-bg":`#fff`,"--shiki-dark-bg":`#24292e`},tabIndex:`0`,icon:`<svg viewBox="0 0 24 24"><path d="M 6,1 C 4.354992,1 3,2.354992 3,4 v 16 c 0,1.645008 1.354992,3 3,3 h 12 c 1.645008,0 3,-1.354992 3,-3 V 8 7 A 1.0001,1.0001 0 0 0 20.707031,6.2929687 l -5,-5 A 1.0001,1.0001 0 0 0 15,1 h -1 z m 0,2 h 7 v 3 c 0,1.645008 1.354992,3 3,3 h 3 v 11 c 0,0.564129 -0.435871,1 -1,1 H 6 C 5.4358712,21 5,20.564129 5,20 V 4 C 5,3.4358712 5.4358712,3 6,3 Z M 15,3.4140625 18.585937,7 H 16 C 15.435871,7 15,6.5641288 15,6 Z" fill="currentColor" /></svg>`,children:(0,n.jsx)(t.code,{children:(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{children:`<div [class]="cn('w-full', headerCollapsed() && 'hidden')">`})})})})}),`
`]}),`
`,(0,n.jsxs)(t.li,{children:[`
`,(0,n.jsxs)(t.p,{children:[`Within this `,(0,n.jsx)(t.strong,{children:`div`}),`, locate the following code blocks:`]}),`
`,(0,n.jsx)(n.Fragment,{children:(0,n.jsx)(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-light":`#24292e`,"--shiki-dark":`#e1e4e8`,"--shiki-light-bg":`#fff`,"--shiki-dark-bg":`#24292e`},tabIndex:`0`,icon:`<svg viewBox="0 0 24 24"><path d="M 6,1 C 4.354992,1 3,2.354992 3,4 v 16 c 0,1.645008 1.354992,3 3,3 h 12 c 1.645008,0 3,-1.354992 3,-3 V 8 7 A 1.0001,1.0001 0 0 0 20.707031,6.2929687 l -5,-5 A 1.0001,1.0001 0 0 0 15,1 h -1 z m 0,2 h 7 v 3 c 0,1.645008 1.354992,3 3,3 h 3 v 11 c 0,0.564129 -0.435871,1 -1,1 H 6 C 5.4358712,21 5,20.564129 5,20 V 4 C 5,3.4358712 5.4358712,3 6,3 Z M 15,3.4140625 18.585937,7 H 16 C 15.435871,7 15,6.5641288 15,6 Z" fill="currentColor" /></svg>`,children:(0,n.jsx)(t.code,{children:(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{children:`@if ((article().authors || []).length > 0)`})})})})}),`
`,(0,n.jsx)(n.Fragment,{children:(0,n.jsx)(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-light":`#24292e`,"--shiki-dark":`#e1e4e8`,"--shiki-light-bg":`#fff`,"--shiki-dark-bg":`#24292e`},tabIndex:`0`,icon:`<svg viewBox="0 0 24 24"><path d="M 6,1 C 4.354992,1 3,2.354992 3,4 v 16 c 0,1.645008 1.354992,3 3,3 h 12 c 1.645008,0 3,-1.354992 3,-3 V 8 7 A 1.0001,1.0001 0 0 0 20.707031,6.2929687 l -5,-5 A 1.0001,1.0001 0 0 0 15,1 h -1 z m 0,2 h 7 v 3 c 0,1.645008 1.354992,3 3,3 h 3 v 11 c 0,0.564129 -0.435871,1 -1,1 H 6 C 5.4358712,21 5,20.564129 5,20 V 4 C 5,3.4358712 5.4358712,3 6,3 Z M 15,3.4140625 18.585937,7 H 16 C 15.435871,7 15,6.5641288 15,6 Z" fill="currentColor" /></svg>`,children:(0,n.jsx)(t.code,{children:(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{children:`@if (article().modified)`})})})})}),`
`]}),`
`]}),`
`,(0,n.jsx)(`p`,{align:`center`,children:(0,n.jsx)(`img`,{src:`/img/tutorial/070_preview-metadata/authors_modified_code.png`,width:`70%`,alt:`Default authors and modified in preview-default.component.html file`})}),`
`,(0,n.jsx)(t.p,{children:`These blocks display the authors and modified metadata if it is present in the selected record.`}),`
`,(0,n.jsx)(r,{type:`info`,children:(0,n.jsxs)(t.p,{children:[`In this case, `,(0,n.jsx)(t.strong,{children:`article`}),` is a property of the `,(0,n.jsx)(t.strong,{children:`PreviewHeaderComponent`}),`, computed from the record as declared in the `,(0,n.jsx)(t.strong,{children:`preview-header.ts`}),` file.`]})}),`
`,(0,n.jsxs)(t.ol,{start:`4`,children:[`
`,(0,n.jsxs)(t.li,{children:[`
`,(0,n.jsxs)(t.p,{children:[`After the `,(0,n.jsx)(t.code,{children:`@if (article().modified)`}),` block, add the following:`]}),`
`,(0,n.jsx)(n.Fragment,{children:(0,n.jsx)(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-light":`#24292e`,"--shiki-dark":`#e1e4e8`,"--shiki-light-bg":`#fff`,"--shiki-dark-bg":`#24292e`},tabIndex:`0`,icon:`<svg viewBox="0 0 24 24"><path d="M 6,1 C 4.354992,1 3,2.354992 3,4 v 16 c 0,1.645008 1.354992,3 3,3 h 12 c 1.645008,0 3,-1.354992 3,-3 V 8 7 A 1.0001,1.0001 0 0 0 20.707031,6.2929687 l -5,-5 A 1.0001,1.0001 0 0 0 15,1 h -1 z m 0,2 h 7 v 3 c 0,1.645008 1.354992,3 3,3 h 3 v 11 c 0,0.564129 -0.435871,1 -1,1 H 6 C 5.4358712,21 5,20.564129 5,20 V 4 C 5,3.4358712 5.4358712,3 6,3 Z M 15,3.4140625 18.585937,7 H 16 C 15.435871,7 15,6.5641288 15,6 Z" fill="currentColor" /></svg>`,children:(0,n.jsxs)(t.code,{children:[(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{children:`@if ((article()['exectitle'] || []).length > 0) {`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{children:`      <tr>`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{children:`      <th>{{ 'jobTitle' | transloco }}</th>`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{children:`    `})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{children:`      <td class="flex flex-wrap gap-2">`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{children:`        <Metadata class="badge badge-sm empty:hidden" [article]="article()!" metadata="exectitle" />`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{children:`      </td>`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{children:`      </tr>`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{children:`    }`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{children:`    `})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{children:`    @if ((article()['finance'] || []).length > 0) {`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{children:`      <tr>`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{children:`      <th>{{ 'financialTerm' | transloco }}</th>`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{children:`    `})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{children:`      <td class="flex flex-wrap gap-2">`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{children:`        <Metadata class="badge badge-sm empty:hidden" [article]="article()!" metadata="finance" />`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{children:`      </td>`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{children:`      </tr>`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{children:`    }`})})]})})}),`
`]}),`
`]}),`
`,(0,n.jsx)(r,{type:`info`,children:(0,n.jsxs)(t.p,{children:[`The `,(0,n.jsx)(t.strong,{children:`exectitle`}),` property comes from an index signature, so it must be accessed using `,(0,n.jsx)(t.strong,{children:(0,n.jsx)(t.code,{children:`['exectitle']`})}),`.`]})}),`
`,(0,n.jsxs)(t.ol,{start:`4`,children:[`
`,(0,n.jsx)(t.li,{children:`Save your changes.`}),`
`]}),`
`,(0,n.jsx)(r,{type:`info`,children:(0,n.jsxs)(t.p,{children:[`If you followed the `,(0,n.jsx)(t.a,{href:`/mint/tutorial/connection`,children:`Connecting to Sinequa tutorial`}),`, Mint should recompile automatically. If not, run the `,(0,n.jsx)(t.code,{children:`npm run start`}),` command in the terminal.`]})}),`
`,(0,n.jsxs)(t.ol,{start:`5`,children:[`
`,(0,n.jsxs)(t.li,{children:[`
`,(0,n.jsxs)(t.p,{children:[`Go to your Mint application and execute a search for `,(0,n.jsx)(t.strong,{children:`finance`}),`.`]}),`
`]}),`
`,(0,n.jsxs)(t.li,{children:[`
`,(0,n.jsxs)(t.p,{children:[`Click on the first result, which should be `,(0,n.jsx)(t.strong,{children:`Outline of finance`}),`, to display the HTML document preview.`]}),`
`]}),`
`]}),`
`,(0,n.jsx)(`p`,{align:`center`,children:(0,n.jsx)(`img`,{src:`/img/tutorial/070_preview-metadata/preview_metadata_needs_json.png`,width:`70%`,alt:`Job Title and Financial Terms Metadata Displays - Needs Label Update`})}),`
`,(0,n.jsx)(`p`,{align:`center`,children:(0,n.jsxs)(t.p,{children:[`You should see the `,(0,n.jsx)(t.strong,{children:`Job Title`}),` (exectitle) and `,(0,n.jsx)(t.strong,{children:`Financial Terms`}),` (finance) metadata displayed at the top of the preview panel.`]})}),`
`,(0,n.jsxs)(r,{type:`info`,children:[(0,n.jsx)(t.p,{children:`Notice that the labels for the metadata look somewhat odd. Currently, they use the references found in`}),(0,n.jsx)(n.Fragment,{children:(0,n.jsx)(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-light":`#24292e`,"--shiki-dark":`#e1e4e8`,"--shiki-light-bg":`#fff`,"--shiki-dark-bg":`#24292e`},tabIndex:`0`,icon:`<svg viewBox="0 0 24 24"><path d="M 6,1 C 4.354992,1 3,2.354992 3,4 v 16 c 0,1.645008 1.354992,3 3,3 h 12 c 1.645008,0 3,-1.354992 3,-3 V 8 7 A 1.0001,1.0001 0 0 0 20.707031,6.2929687 l -5,-5 A 1.0001,1.0001 0 0 0 15,1 h -1 z m 0,2 h 7 v 3 c 0,1.645008 1.354992,3 3,3 h 3 v 11 c 0,0.564129 -0.435871,1 -1,1 H 6 C 5.4358712,21 5,20.564129 5,20 V 4 C 5,3.4358712 5.4358712,3 6,3 Z M 15,3.4140625 18.585937,7 H 16 C 15.435871,7 15,6.5641288 15,6 Z" fill="currentColor" /></svg>`,children:(0,n.jsx)(t.code,{children:(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{children:` <th>{{ 'jobTitle' | transloco }}</th>`})})})})}),(0,n.jsx)(t.p,{children:`This approach allows you to internationalize the labels in Mint.`}),(0,n.jsxs)(t.p,{children:[`For a detailed explanation, see the `,(0,n.jsx)(t.a,{href:`/mint/tutorial/tabs-international`,children:`Tabs and Internationalization`}),` tutorial.`]})]}),`
`,(0,n.jsxs)(t.ol,{start:`7`,children:[`
`,(0,n.jsxs)(t.li,{children:[`
`,(0,n.jsxs)(t.p,{children:[`Go to `,(0,n.jsx)(t.strong,{children:`src`}),` > `,(0,n.jsx)(t.strong,{children:`assets`}),` > `,(0,n.jsx)(t.strong,{children:`i18n`}),`, and open the `,(0,n.jsx)(t.strong,{children:`en.json`}),` file.`]}),`
`]}),`
`,(0,n.jsxs)(t.li,{children:[`
`,(0,n.jsx)(t.p,{children:`Add the following inside the root object:`}),`
`]}),`
`]}),`
`,(0,n.jsx)(n.Fragment,{children:(0,n.jsx)(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-light":`#24292e`,"--shiki-dark":`#e1e4e8`,"--shiki-light-bg":`#fff`,"--shiki-dark-bg":`#24292e`},tabIndex:`0`,icon:`<svg viewBox="0 0 24 24"><path d="M 6,1 C 4.354992,1 3,2.354992 3,4 v 16 c 0,1.645008 1.354992,3 3,3 h 12 c 1.645008,0 3,-1.354992 3,-3 V 8 7 A 1.0001,1.0001 0 0 0 20.707031,6.2929687 l -5,-5 A 1.0001,1.0001 0 0 0 15,1 h -1 z m 0,2 h 7 v 3 c 0,1.645008 1.354992,3 3,3 h 3 v 11 c 0,0.564129 -0.435871,1 -1,1 H 6 C 5.4358712,21 5,20.564129 5,20 V 4 C 5,3.4358712 5.4358712,3 6,3 Z M 15,3.4140625 18.585937,7 H 16 C 15.435871,7 15,6.5641288 15,6 Z" fill="currentColor" /></svg>`,children:(0,n.jsxs)(t.code,{children:[(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{children:`"jobTitle": "Job Titles",`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{children:`"financialTerm": "Financial Terms",`})})]})})}),`
`,(0,n.jsxs)(t.ol,{start:`9`,children:[`
`,(0,n.jsxs)(t.li,{children:[`
`,(0,n.jsx)(t.p,{children:`Save your changes.`}),`
`]}),`
`,(0,n.jsxs)(t.li,{children:[`
`,(0,n.jsx)(t.p,{children:`Go back to Mint and refresh.`}),`
`]}),`
`]}),`
`,(0,n.jsx)(`p`,{align:`center`,children:(0,n.jsx)(`img`,{src:`/img/tutorial/070_preview-metadata/updated_preview_metadata.png`,width:`70%`,alt:`Job Title and Financial Terms Metadata Displays with Correct Label`})}),`
`,(0,n.jsx)(`p`,{align:`center`,children:(0,n.jsxs)(t.p,{children:[`You should see the `,(0,n.jsx)(t.strong,{children:`Job Title`}),` and `,(0,n.jsx)(t.strong,{children:`Financial Terms`}),` with the correct labels.`]})})]})}function c(e={}){let{wrapper:t}=e.components||{};return t?(0,n.jsx)(t,{...e,children:(0,n.jsx)(s,{...e})}):s(e)}function l(e,t){throw Error(`Expected `+(t?`component`:`object`)+" `"+e+"` to be defined: you likely forgot to import, pass, or provide it.")}export{i as _markdown,c as default,r as frontmatter,a as structuredData,o as toc};