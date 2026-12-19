import{r as e}from"./rolldown-runtime-XKyaHtl9.js";import{t}from"./jsx-runtime-LKYXHABd.js";var n=e(t()),r={title:`Adding Result Metadata`},i=`

# Adding Result Metadata [#adding-result-metadata]

## Adding Result Metadata Below the Extract [#adding-result-metadata-below-the-extract]

In this chapter, you will add metadata below the extracts in each result. Specifically, these are extracted entities, so there will typically be more than one value displayed for each.

When you execute a search in Mint, the out-of-the-box results list includes an extract of the retrieved document.

<p align="center">
  <img src="/img/tutorial/080_result-metadata/results_original.png" width="70%" alt="Original results in Mint" />
</p>

For each result, you will add the **Executive Titles** and **Events** metadata, if any, below the result extract.

<Callout type="info">
  If you are using your own Sinequa instance, you should modify these values for your own selected metadata.
</Callout>

1. Go to **src** > **app** > **pages** > **search** > **all** > **search-all.component.html**.

<Callout type="info">
  <p align="center">
    <img src="/img/tutorial/080_result-metadata/searchallcomponent.png" width="70%" alt="HTML Code for SearchAllComponent" />
  </p>

  You should see code similar to this, detailing the elements that can appear on the *search* page, which displays the results of a search.
</Callout>

2. Look for the following line of code:

\`\`\`
<ng-container *ngComponentOutlet="getArticleType(article.docformat)!; inputs: { article, strategy: 'replace' }" />
\`\`\`

<Callout type="info">
  The **ngComponentOutlet** allows you to control the component creation process.

  Here, the &#x2A;getArticleType()* function retrieves the docformat (i.e., document type) for each article.

  Based on the *docformat type*, different components can be displayed for different document types.

  Each *documentType* and its components can be found in **src** > **app** > **registry** > **document-type-registry.ts**, which is where you can also add new document types and specify the components that should be displayed for those document types.

  It is also possible to add other inputs like customMetadata here as well, which is what you will do in this exercise.
</Callout>

3. Go to **src** > **app** > **pages** > **search** > **all** > **search-all.component.ts**.

4. Inside the **SearchAllComponent class**, define the following metadata property:

\`\`\`
  metadata = [
    { title: 'Executive Titles', field: 'exectitle' },
    { title: 'Events', field: 'event' }
  ];
\`\`\`

<Callout type="info">
  Each *title* will display a label for the metadata.

  The *field* uses a column alias, which is defined in the *Advanced tab* of the **Mint Query Web Service** on the Sinequa demo server.

  If you are using your own Sinequa instance, you should modify these values for your own selected metadata.
</Callout>

5. Go back to **src** > **app** > **pages** > **search** > **all** > **search-all.component.html**.

6. Modify

\`\`\`
<ng-container *ngComponentOutlet="getArticleType(article.docformat)!; inputs: { article, strategy: 'replace' }" />
\`\`\`

to include customMetadata as follows:

\`\`\`
<ng-container *ngComponentOutlet="getArticleType(article.docformat)!; inputs: { article, strategy: 'replace', customMetadata: metadata }" />
\`\`\`

7. Save your changes.

<Callout type="info">
  If you followed the [Connection to the Sinequa demo server tutorial](/mint/tutorial/connection), Mint should recompile automatically. If not, execute the npm run start command in the terminal.
</Callout>

8. Go to your Mint application and search for *Walmart*.

<p align="center">
  <img src="/img/tutorial/080_result-metadata/resultsmetadataadded.png" width="70%" alt="Metadata added to Results" />
</p>

You should now see the Executive Titles and Events metadata displayed below each result's extract.

## Adding Result Metadata Above the Extract [#adding-result-metadata-above-the-extract]

You may have noticed that some metadata displays above the extract by default.

<p align="center">
  <img src="/img/tutorial/080_result-metadata/metadataaboveextract.png" width="70%" alt="Metadata above Results" />
</p>

If you go to **src** > **app** > **components** > **cards** > **record** > **record-card.html**, you will see the default results metadata code starting at about line 28. (Note: line numbers can change over time to look at the provided image and search for similar blocks of code in this file.)

<p align="center">
  <img src="/img/tutorial/080_result-metadata/defaultresultsmetadata.png" width="70%" alt="Metadata code" />
</p>

The current default results metadata includes docformat, authors, and modified. Because of the IF statements, these metadata will only display if present for that specific result.

You can include additional metadata here above the extract such as the filename as follows:

1. Look for the closing **section** tag below these metadata code blocks.

2. Before this tag, paste the following:

\`\`\`
@if (article()['filename']) {
 <p class="flex items-baseline gap-1">
 <i class="fa fa-file"></i>
 <span class="w-max">{{ article()['filename'] }}</span>
  </p>
}
\`\`\`

3. Save your changes.

<Callout type="info">
  If you followed the [Connection to the Sinequa demo server tutorial](/mint/tutorial/connection), Mint should recompile automatically. If not, execute the npm run start command in the terminal.
</Callout>

4. Go to your Mint application and search for *connector*.

<p align="center">
  <img src="/img/tutorial/080_result-metadata/resultsmetadataddedabove.png" width="70%" alt="Metadata added above Results" />
</p>

You should now see the filename above the extract.
`,a={contents:[{heading:`adding-result-metadata-below-the-extract`,content:`In this chapter, you will add metadata below the extracts in each result. Specifically, these are extracted entities, so there will typically be more than one value displayed for each.`},{heading:`adding-result-metadata-below-the-extract`,content:`When you execute a search in Mint, the out-of-the-box results list includes an extract of the retrieved document.`},{heading:`adding-result-metadata-below-the-extract`,content:`For each result, you will add the **Executive Titles** and **Events** metadata, if any, below the result extract.`},{heading:`adding-result-metadata-below-the-extract`,content:`If you are using your own Sinequa instance, you should modify these values for your own selected metadata.`},{heading:`adding-result-metadata-below-the-extract`,content:`Go to **src** > **app** > **pages** > **search** > **all** > **search-all.component.html**.`},{heading:`adding-result-metadata-below-the-extract`,content:`You should see code similar to this, detailing the elements that can appear on the *search* page, which displays the results of a search.`},{heading:`adding-result-metadata-below-the-extract`,content:`Look for the following line of code:`},{heading:`adding-result-metadata-below-the-extract`,content:`The **ngComponentOutlet** allows you to control the component creation process.`},{heading:`adding-result-metadata-below-the-extract`,content:`Here, the &#x2A;getArticleType()* function retrieves the docformat (i.e., document type) for each article.`},{heading:`adding-result-metadata-below-the-extract`,content:`Based on the *docformat type*, different components can be displayed for different document types.`},{heading:`adding-result-metadata-below-the-extract`,content:`Each *documentType* and its components can be found in **src** > **app** > **registry** > **document-type-registry.ts**, which is where you can also add new document types and specify the components that should be displayed for those document types.`},{heading:`adding-result-metadata-below-the-extract`,content:`It is also possible to add other inputs like customMetadata here as well, which is what you will do in this exercise.`},{heading:`adding-result-metadata-below-the-extract`,content:`Go to **src** > **app** > **pages** > **search** > **all** > **search-all.component.ts**.`},{heading:`adding-result-metadata-below-the-extract`,content:`Inside the **SearchAllComponent class**, define the following metadata property:`},{heading:`adding-result-metadata-below-the-extract`,content:`Each *title* will display a label for the metadata.`},{heading:`adding-result-metadata-below-the-extract`,content:`The *field* uses a column alias, which is defined in the *Advanced tab* of the **Mint Query Web Service** on the Sinequa demo server.`},{heading:`adding-result-metadata-below-the-extract`,content:`If you are using your own Sinequa instance, you should modify these values for your own selected metadata.`},{heading:`adding-result-metadata-below-the-extract`,content:`Go back to **src** > **app** > **pages** > **search** > **all** > **search-all.component.html**.`},{heading:`adding-result-metadata-below-the-extract`,content:`Modify`},{heading:`adding-result-metadata-below-the-extract`,content:`to include customMetadata as follows:`},{heading:`adding-result-metadata-below-the-extract`,content:`Save your changes.`},{heading:`adding-result-metadata-below-the-extract`,content:`If you followed the Connection to the Sinequa demo server tutorial, Mint should recompile automatically. If not, execute the npm run start command in the terminal.`},{heading:`adding-result-metadata-below-the-extract`,content:`Go to your Mint application and search for *Walmart*.`},{heading:`adding-result-metadata-below-the-extract`,content:`You should now see the Executive Titles and Events metadata displayed below each result's extract.`},{heading:`adding-result-metadata-above-the-extract`,content:`You may have noticed that some metadata displays above the extract by default.`},{heading:`adding-result-metadata-above-the-extract`,content:`If you go to **src** > **app** > **components** > **cards** > **record** > **record-card.html**, you will see the default results metadata code starting at about line 28. (Note: line numbers can change over time to look at the provided image and search for similar blocks of code in this file.)`},{heading:`adding-result-metadata-above-the-extract`,content:`The current default results metadata includes docformat, authors, and modified. Because of the IF statements, these metadata will only display if present for that specific result.`},{heading:`adding-result-metadata-above-the-extract`,content:`You can include additional metadata here above the extract such as the filename as follows:`},{heading:`adding-result-metadata-above-the-extract`,content:`Look for the closing **section** tag below these metadata code blocks.`},{heading:`adding-result-metadata-above-the-extract`,content:`Before this tag, paste the following:`},{heading:`adding-result-metadata-above-the-extract`,content:`Save your changes.`},{heading:`adding-result-metadata-above-the-extract`,content:`If you followed the Connection to the Sinequa demo server tutorial, Mint should recompile automatically. If not, execute the npm run start command in the terminal.`},{heading:`adding-result-metadata-above-the-extract`,content:`Go to your Mint application and search for *connector*.`},{heading:`adding-result-metadata-above-the-extract`,content:`You should now see the filename above the extract.`}],headings:[{id:`adding-result-metadata`,content:`Adding Result Metadata`},{id:`adding-result-metadata-below-the-extract`,content:`Adding Result Metadata Below the Extract`},{id:`adding-result-metadata-above-the-extract`,content:`Adding Result Metadata Above the Extract`}]},o=[{depth:1,url:`#adding-result-metadata`,title:(0,n.jsx)(n.Fragment,{children:`Adding Result Metadata`})},{depth:2,url:`#adding-result-metadata-below-the-extract`,title:(0,n.jsx)(n.Fragment,{children:`Adding Result Metadata Below the Extract`})},{depth:2,url:`#adding-result-metadata-above-the-extract`,title:(0,n.jsx)(n.Fragment,{children:`Adding Result Metadata Above the Extract`})}];function s(e){let t={a:`a`,code:`code`,em:`em`,h1:`h1`,h2:`h2`,li:`li`,ol:`ol`,p:`p`,pre:`pre`,span:`span`,strong:`strong`,...e.components},{Callout:r}=t;return r||l(`Callout`,!0),(0,n.jsxs)(n.Fragment,{children:[(0,n.jsx)(t.h1,{id:`adding-result-metadata`,children:`Adding Result Metadata`}),`
`,(0,n.jsx)(t.h2,{id:`adding-result-metadata-below-the-extract`,children:`Adding Result Metadata Below the Extract`}),`
`,(0,n.jsx)(t.p,{children:`In this chapter, you will add metadata below the extracts in each result. Specifically, these are extracted entities, so there will typically be more than one value displayed for each.`}),`
`,(0,n.jsx)(t.p,{children:`When you execute a search in Mint, the out-of-the-box results list includes an extract of the retrieved document.`}),`
`,(0,n.jsx)(`p`,{align:`center`,children:(0,n.jsx)(`img`,{src:`/img/tutorial/080_result-metadata/results_original.png`,width:`70%`,alt:`Original results in Mint`})}),`
`,(0,n.jsxs)(t.p,{children:[`For each result, you will add the `,(0,n.jsx)(t.strong,{children:`Executive Titles`}),` and `,(0,n.jsx)(t.strong,{children:`Events`}),` metadata, if any, below the result extract.`]}),`
`,(0,n.jsx)(r,{type:`info`,children:(0,n.jsx)(t.p,{children:`If you are using your own Sinequa instance, you should modify these values for your own selected metadata.`})}),`
`,(0,n.jsxs)(t.ol,{children:[`
`,(0,n.jsxs)(t.li,{children:[`Go to `,(0,n.jsx)(t.strong,{children:`src`}),` > `,(0,n.jsx)(t.strong,{children:`app`}),` > `,(0,n.jsx)(t.strong,{children:`pages`}),` > `,(0,n.jsx)(t.strong,{children:`search`}),` > `,(0,n.jsx)(t.strong,{children:`all`}),` > `,(0,n.jsx)(t.strong,{children:`search-all.component.html`}),`.`]}),`
`]}),`
`,(0,n.jsxs)(r,{type:`info`,children:[(0,n.jsx)(`p`,{align:`center`,children:(0,n.jsx)(`img`,{src:`/img/tutorial/080_result-metadata/searchallcomponent.png`,width:`70%`,alt:`HTML Code for SearchAllComponent`})}),(0,n.jsxs)(t.p,{children:[`You should see code similar to this, detailing the elements that can appear on the `,(0,n.jsx)(t.em,{children:`search`}),` page, which displays the results of a search.`]})]}),`
`,(0,n.jsxs)(t.ol,{start:`2`,children:[`
`,(0,n.jsx)(t.li,{children:`Look for the following line of code:`}),`
`]}),`
`,(0,n.jsx)(n.Fragment,{children:(0,n.jsx)(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-light":`#24292e`,"--shiki-dark":`#e1e4e8`,"--shiki-light-bg":`#fff`,"--shiki-dark-bg":`#24292e`},tabIndex:`0`,icon:`<svg viewBox="0 0 24 24"><path d="M 6,1 C 4.354992,1 3,2.354992 3,4 v 16 c 0,1.645008 1.354992,3 3,3 h 12 c 1.645008,0 3,-1.354992 3,-3 V 8 7 A 1.0001,1.0001 0 0 0 20.707031,6.2929687 l -5,-5 A 1.0001,1.0001 0 0 0 15,1 h -1 z m 0,2 h 7 v 3 c 0,1.645008 1.354992,3 3,3 h 3 v 11 c 0,0.564129 -0.435871,1 -1,1 H 6 C 5.4358712,21 5,20.564129 5,20 V 4 C 5,3.4358712 5.4358712,3 6,3 Z M 15,3.4140625 18.585937,7 H 16 C 15.435871,7 15,6.5641288 15,6 Z" fill="currentColor" /></svg>`,children:(0,n.jsx)(t.code,{children:(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{children:`<ng-container *ngComponentOutlet="getArticleType(article.docformat)!; inputs: { article, strategy: 'replace' }" />`})})})})}),`
`,(0,n.jsxs)(r,{type:`info`,children:[(0,n.jsxs)(t.p,{children:[`The `,(0,n.jsx)(t.strong,{children:`ngComponentOutlet`}),` allows you to control the component creation process.`]}),(0,n.jsxs)(t.p,{children:[`Here, the `,(0,n.jsx)(t.em,{children:`getArticleType()`}),` function retrieves the docformat (i.e., document type) for each article.`]}),(0,n.jsxs)(t.p,{children:[`Based on the `,(0,n.jsx)(t.em,{children:`docformat type`}),`, different components can be displayed for different document types.`]}),(0,n.jsxs)(t.p,{children:[`Each `,(0,n.jsx)(t.em,{children:`documentType`}),` and its components can be found in `,(0,n.jsx)(t.strong,{children:`src`}),` > `,(0,n.jsx)(t.strong,{children:`app`}),` > `,(0,n.jsx)(t.strong,{children:`registry`}),` > `,(0,n.jsx)(t.strong,{children:`document-type-registry.ts`}),`, which is where you can also add new document types and specify the components that should be displayed for those document types.`]}),(0,n.jsx)(t.p,{children:`It is also possible to add other inputs like customMetadata here as well, which is what you will do in this exercise.`})]}),`
`,(0,n.jsxs)(t.ol,{start:`3`,children:[`
`,(0,n.jsxs)(t.li,{children:[`
`,(0,n.jsxs)(t.p,{children:[`Go to `,(0,n.jsx)(t.strong,{children:`src`}),` > `,(0,n.jsx)(t.strong,{children:`app`}),` > `,(0,n.jsx)(t.strong,{children:`pages`}),` > `,(0,n.jsx)(t.strong,{children:`search`}),` > `,(0,n.jsx)(t.strong,{children:`all`}),` > `,(0,n.jsx)(t.strong,{children:`search-all.component.ts`}),`.`]}),`
`]}),`
`,(0,n.jsxs)(t.li,{children:[`
`,(0,n.jsxs)(t.p,{children:[`Inside the `,(0,n.jsx)(t.strong,{children:`SearchAllComponent class`}),`, define the following metadata property:`]}),`
`]}),`
`]}),`
`,(0,n.jsx)(n.Fragment,{children:(0,n.jsx)(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-light":`#24292e`,"--shiki-dark":`#e1e4e8`,"--shiki-light-bg":`#fff`,"--shiki-dark-bg":`#24292e`},tabIndex:`0`,icon:`<svg viewBox="0 0 24 24"><path d="M 6,1 C 4.354992,1 3,2.354992 3,4 v 16 c 0,1.645008 1.354992,3 3,3 h 12 c 1.645008,0 3,-1.354992 3,-3 V 8 7 A 1.0001,1.0001 0 0 0 20.707031,6.2929687 l -5,-5 A 1.0001,1.0001 0 0 0 15,1 h -1 z m 0,2 h 7 v 3 c 0,1.645008 1.354992,3 3,3 h 3 v 11 c 0,0.564129 -0.435871,1 -1,1 H 6 C 5.4358712,21 5,20.564129 5,20 V 4 C 5,3.4358712 5.4358712,3 6,3 Z M 15,3.4140625 18.585937,7 H 16 C 15.435871,7 15,6.5641288 15,6 Z" fill="currentColor" /></svg>`,children:(0,n.jsxs)(t.code,{children:[(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{children:`  metadata = [`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{children:`    { title: 'Executive Titles', field: 'exectitle' },`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{children:`    { title: 'Events', field: 'event' }`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{children:`  ];`})})]})})}),`
`,(0,n.jsxs)(r,{type:`info`,children:[(0,n.jsxs)(t.p,{children:[`Each `,(0,n.jsx)(t.em,{children:`title`}),` will display a label for the metadata.`]}),(0,n.jsxs)(t.p,{children:[`The `,(0,n.jsx)(t.em,{children:`field`}),` uses a column alias, which is defined in the `,(0,n.jsx)(t.em,{children:`Advanced tab`}),` of the `,(0,n.jsx)(t.strong,{children:`Mint Query Web Service`}),` on the Sinequa demo server.`]}),(0,n.jsx)(t.p,{children:`If you are using your own Sinequa instance, you should modify these values for your own selected metadata.`})]}),`
`,(0,n.jsxs)(t.ol,{start:`5`,children:[`
`,(0,n.jsxs)(t.li,{children:[`
`,(0,n.jsxs)(t.p,{children:[`Go back to `,(0,n.jsx)(t.strong,{children:`src`}),` > `,(0,n.jsx)(t.strong,{children:`app`}),` > `,(0,n.jsx)(t.strong,{children:`pages`}),` > `,(0,n.jsx)(t.strong,{children:`search`}),` > `,(0,n.jsx)(t.strong,{children:`all`}),` > `,(0,n.jsx)(t.strong,{children:`search-all.component.html`}),`.`]}),`
`]}),`
`,(0,n.jsxs)(t.li,{children:[`
`,(0,n.jsx)(t.p,{children:`Modify`}),`
`]}),`
`]}),`
`,(0,n.jsx)(n.Fragment,{children:(0,n.jsx)(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-light":`#24292e`,"--shiki-dark":`#e1e4e8`,"--shiki-light-bg":`#fff`,"--shiki-dark-bg":`#24292e`},tabIndex:`0`,icon:`<svg viewBox="0 0 24 24"><path d="M 6,1 C 4.354992,1 3,2.354992 3,4 v 16 c 0,1.645008 1.354992,3 3,3 h 12 c 1.645008,0 3,-1.354992 3,-3 V 8 7 A 1.0001,1.0001 0 0 0 20.707031,6.2929687 l -5,-5 A 1.0001,1.0001 0 0 0 15,1 h -1 z m 0,2 h 7 v 3 c 0,1.645008 1.354992,3 3,3 h 3 v 11 c 0,0.564129 -0.435871,1 -1,1 H 6 C 5.4358712,21 5,20.564129 5,20 V 4 C 5,3.4358712 5.4358712,3 6,3 Z M 15,3.4140625 18.585937,7 H 16 C 15.435871,7 15,6.5641288 15,6 Z" fill="currentColor" /></svg>`,children:(0,n.jsx)(t.code,{children:(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{children:`<ng-container *ngComponentOutlet="getArticleType(article.docformat)!; inputs: { article, strategy: 'replace' }" />`})})})})}),`
`,(0,n.jsx)(t.p,{children:`to include customMetadata as follows:`}),`
`,(0,n.jsx)(n.Fragment,{children:(0,n.jsx)(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-light":`#24292e`,"--shiki-dark":`#e1e4e8`,"--shiki-light-bg":`#fff`,"--shiki-dark-bg":`#24292e`},tabIndex:`0`,icon:`<svg viewBox="0 0 24 24"><path d="M 6,1 C 4.354992,1 3,2.354992 3,4 v 16 c 0,1.645008 1.354992,3 3,3 h 12 c 1.645008,0 3,-1.354992 3,-3 V 8 7 A 1.0001,1.0001 0 0 0 20.707031,6.2929687 l -5,-5 A 1.0001,1.0001 0 0 0 15,1 h -1 z m 0,2 h 7 v 3 c 0,1.645008 1.354992,3 3,3 h 3 v 11 c 0,0.564129 -0.435871,1 -1,1 H 6 C 5.4358712,21 5,20.564129 5,20 V 4 C 5,3.4358712 5.4358712,3 6,3 Z M 15,3.4140625 18.585937,7 H 16 C 15.435871,7 15,6.5641288 15,6 Z" fill="currentColor" /></svg>`,children:(0,n.jsx)(t.code,{children:(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{children:`<ng-container *ngComponentOutlet="getArticleType(article.docformat)!; inputs: { article, strategy: 'replace', customMetadata: metadata }" />`})})})})}),`
`,(0,n.jsxs)(t.ol,{start:`7`,children:[`
`,(0,n.jsx)(t.li,{children:`Save your changes.`}),`
`]}),`
`,(0,n.jsx)(r,{type:`info`,children:(0,n.jsxs)(t.p,{children:[`If you followed the `,(0,n.jsx)(t.a,{href:`/mint/tutorial/connection`,children:`Connection to the Sinequa demo server tutorial`}),`, Mint should recompile automatically. If not, execute the npm run start command in the terminal.`]})}),`
`,(0,n.jsxs)(t.ol,{start:`8`,children:[`
`,(0,n.jsxs)(t.li,{children:[`Go to your Mint application and search for `,(0,n.jsx)(t.em,{children:`Walmart`}),`.`]}),`
`]}),`
`,(0,n.jsx)(`p`,{align:`center`,children:(0,n.jsx)(`img`,{src:`/img/tutorial/080_result-metadata/resultsmetadataadded.png`,width:`70%`,alt:`Metadata added to Results`})}),`
`,(0,n.jsx)(t.p,{children:`You should now see the Executive Titles and Events metadata displayed below each result's extract.`}),`
`,(0,n.jsx)(t.h2,{id:`adding-result-metadata-above-the-extract`,children:`Adding Result Metadata Above the Extract`}),`
`,(0,n.jsx)(t.p,{children:`You may have noticed that some metadata displays above the extract by default.`}),`
`,(0,n.jsx)(`p`,{align:`center`,children:(0,n.jsx)(`img`,{src:`/img/tutorial/080_result-metadata/metadataaboveextract.png`,width:`70%`,alt:`Metadata above Results`})}),`
`,(0,n.jsxs)(t.p,{children:[`If you go to `,(0,n.jsx)(t.strong,{children:`src`}),` > `,(0,n.jsx)(t.strong,{children:`app`}),` > `,(0,n.jsx)(t.strong,{children:`components`}),` > `,(0,n.jsx)(t.strong,{children:`cards`}),` > `,(0,n.jsx)(t.strong,{children:`record`}),` > `,(0,n.jsx)(t.strong,{children:`record-card.html`}),`, you will see the default results metadata code starting at about line 28. (Note: line numbers can change over time to look at the provided image and search for similar blocks of code in this file.)`]}),`
`,(0,n.jsx)(`p`,{align:`center`,children:(0,n.jsx)(`img`,{src:`/img/tutorial/080_result-metadata/defaultresultsmetadata.png`,width:`70%`,alt:`Metadata code`})}),`
`,(0,n.jsx)(t.p,{children:`The current default results metadata includes docformat, authors, and modified. Because of the IF statements, these metadata will only display if present for that specific result.`}),`
`,(0,n.jsx)(t.p,{children:`You can include additional metadata here above the extract such as the filename as follows:`}),`
`,(0,n.jsxs)(t.ol,{children:[`
`,(0,n.jsxs)(t.li,{children:[`
`,(0,n.jsxs)(t.p,{children:[`Look for the closing `,(0,n.jsx)(t.strong,{children:`section`}),` tag below these metadata code blocks.`]}),`
`]}),`
`,(0,n.jsxs)(t.li,{children:[`
`,(0,n.jsx)(t.p,{children:`Before this tag, paste the following:`}),`
`]}),`
`]}),`
`,(0,n.jsx)(n.Fragment,{children:(0,n.jsx)(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-light":`#24292e`,"--shiki-dark":`#e1e4e8`,"--shiki-light-bg":`#fff`,"--shiki-dark-bg":`#24292e`},tabIndex:`0`,icon:`<svg viewBox="0 0 24 24"><path d="M 6,1 C 4.354992,1 3,2.354992 3,4 v 16 c 0,1.645008 1.354992,3 3,3 h 12 c 1.645008,0 3,-1.354992 3,-3 V 8 7 A 1.0001,1.0001 0 0 0 20.707031,6.2929687 l -5,-5 A 1.0001,1.0001 0 0 0 15,1 h -1 z m 0,2 h 7 v 3 c 0,1.645008 1.354992,3 3,3 h 3 v 11 c 0,0.564129 -0.435871,1 -1,1 H 6 C 5.4358712,21 5,20.564129 5,20 V 4 C 5,3.4358712 5.4358712,3 6,3 Z M 15,3.4140625 18.585937,7 H 16 C 15.435871,7 15,6.5641288 15,6 Z" fill="currentColor" /></svg>`,children:(0,n.jsxs)(t.code,{children:[(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{children:`@if (article()['filename']) {`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{children:` <p class="flex items-baseline gap-1">`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{children:` <i class="fa fa-file"></i>`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{children:` <span class="w-max">{{ article()['filename'] }}</span>`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{children:`  </p>`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{children:`}`})})]})})}),`
`,(0,n.jsxs)(t.ol,{start:`3`,children:[`
`,(0,n.jsx)(t.li,{children:`Save your changes.`}),`
`]}),`
`,(0,n.jsx)(r,{type:`info`,children:(0,n.jsxs)(t.p,{children:[`If you followed the `,(0,n.jsx)(t.a,{href:`/mint/tutorial/connection`,children:`Connection to the Sinequa demo server tutorial`}),`, Mint should recompile automatically. If not, execute the npm run start command in the terminal.`]})}),`
`,(0,n.jsxs)(t.ol,{start:`4`,children:[`
`,(0,n.jsxs)(t.li,{children:[`Go to your Mint application and search for `,(0,n.jsx)(t.em,{children:`connector`}),`.`]}),`
`]}),`
`,(0,n.jsx)(`p`,{align:`center`,children:(0,n.jsx)(`img`,{src:`/img/tutorial/080_result-metadata/resultsmetadataddedabove.png`,width:`70%`,alt:`Metadata added above Results`})}),`
`,(0,n.jsx)(t.p,{children:`You should now see the filename above the extract.`})]})}function c(e={}){let{wrapper:t}=e.components||{};return t?(0,n.jsx)(t,{...e,children:(0,n.jsx)(s,{...e})}):s(e)}function l(e,t){throw Error(`Expected `+(t?`component`:`object`)+" `"+e+"` to be defined: you likely forgot to import, pass, or provide it.")}export{i as _markdown,c as default,r as frontmatter,a as structuredData,o as toc};