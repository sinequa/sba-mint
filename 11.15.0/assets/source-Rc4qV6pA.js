import{r as e}from"./rolldown-runtime-XKyaHtl9.js";import{t}from"./jsx-runtime-LKYXHABd.js";var n=e(t()),r={title:`Highlighting Entities in the Preview`},i=`

# Highlighting Entities in the SBA Preview [#highlighting-entities-in-the-sba-preview]

In this chapter, you will highlight entities in the Mint document preview.

## Backend Configuration [#backend-configuration]

When indexing data, you have to set up entities for extraction, which are stored in the Sinequa index(es).

<Callout type="info">
  In the Sinequa demo server, there are multiple entities extracted for you.

  In this exercise, you will highlight two entities: *entity13*, using the column alias **exectitle**, and *entity14*, using the column alias **finance**.

  As a reminder, use of column aliases is a best practice, and they are created in the **Mint Query Web Service**.
</Callout>

Additionally, a Preview Web Service must be configured to define the highlights to display. This web service is then attached to your app.

<p align="center">
  <img src="/img/tutorial/060_highlights/preview_webservice.png" width="100%" alt="Preview Web Service" />
</p>

## Modifying the highlight.config.ts File [#modifying-the-highlightconfigts-file]

<Callout type="info" title="File location per release">
  The location of \`highlight.config.ts\` changed between releases:

  | Release                 | Path                             |
  | ----------------------- | -------------------------------- |
  | **11.13.0 and earlier** | \`src/app/highlight.config.ts\`    |
  | **11.14.0 and later**   | \`src/config/highlight.config.ts\` |

  The file structure and the \`PREVIEW_HIGHLIGHTS\` constant are identical in both locations — only the path differs.
</Callout>

### release/11.13.0 and earlier [#release11130-and-earlier]

1. Go to **src > app > highlight.config.ts**.

2. Add the following to the **PREVIEW\\_HIGHLIGHTS** constant:

   \`\`\`ts
   {
     name: 'exectitle',
     color: 'black',
     bgColor: '#F5DCD5'
   },
   {
     name: 'finance',
     color: 'black',
     bgColor: '#59ED78'
   },
   \`\`\`

3. Save your changes.

### release/11.14.0 and later [#release11140-and-later]

Starting from release 11.14.0, the configuration file was moved out of the \`app/\` folder into a dedicated \`config/\` folder to separate application configuration from Angular application code.

1. Go to **src > config > highlight.config.ts**.

2. Add the following to the **PREVIEW\\_HIGHLIGHTS** constant:

   \`\`\`ts
   {
     name: 'exectitle',
     color: 'black',
     bgColor: '#F5DCD5'
   },
   {
     name: 'finance',
     color: 'black',
     bgColor: '#59ED78'
   },
   \`\`\`

3. Save your changes.

<Callout type="info">
  If you followed the [Connecting to Sinequa tutorial](/mint/tutorial/connection), Mint should recompile automatically. If not, run the \`npm run start\` command in the terminal.
</Callout>

4. Go to your Mint application and execute a search for **Morgan Stanley**.

5. Click on the first result (anywhere other than the title) to display the HTML document preview.

<p align="center">
  <img src="/img/tutorial/060_highlights/docpreview.png" width="90%" alt="HTML document preview" />
</p>

6. In the preview panel, toggle entity higlighting on by clicking the **lightbulb icon**.

<Callout type="info">
  You should see finance terms (e.g., investment, revenue) highlighted in green:

  <p align="center">
    <img src="/img/tutorial/060_highlights/financeentities.png" width="50%" alt="Finance entities highlighted" />
  </p>

  You should also see executive titles (e.g., CEO, chief operating officer) highlighted in pink:

  <p align="center">
    <img src="/img/tutorial/060_highlights/exectitles.png" width="50%" alt="Executive Title entities highlighted" />
  </p>
</Callout>
`,a={contents:[{heading:`highlighting-entities-in-the-sba-preview`,content:`In this chapter, you will highlight entities in the Mint document preview.`},{heading:`backend-configuration`,content:`When indexing data, you have to set up entities for extraction, which are stored in the Sinequa index(es).`},{heading:`backend-configuration`,content:`In the Sinequa demo server, there are multiple entities extracted for you.`},{heading:`backend-configuration`,content:`In this exercise, you will highlight two entities: *entity13*, using the column alias **exectitle**, and *entity14*, using the column alias **finance**.`},{heading:`backend-configuration`,content:`As a reminder, use of column aliases is a best practice, and they are created in the **Mint Query Web Service**.`},{heading:`backend-configuration`,content:`Additionally, a Preview Web Service must be configured to define the highlights to display. This web service is then attached to your app.`},{heading:`modifying-the-highlightconfigts-file`,content:"The location of `highlight.config.ts` changed between releases:"},{heading:`modifying-the-highlightconfigts-file`,content:`Release`},{heading:`modifying-the-highlightconfigts-file`,content:`Path`},{heading:`modifying-the-highlightconfigts-file`,content:`**11.13.0 and earlier**`},{heading:`modifying-the-highlightconfigts-file`,content:"`src/app/highlight.config.ts`"},{heading:`modifying-the-highlightconfigts-file`,content:`**11.14.0 and later**`},{heading:`modifying-the-highlightconfigts-file`,content:"`src/config/highlight.config.ts`"},{heading:`modifying-the-highlightconfigts-file`,content:"The file structure and the `PREVIEW_HIGHLIGHTS` constant are identical in both locations — only the path differs."},{heading:`release11130-and-earlier`,content:`Go to **src > app > highlight.config.ts**.`},{heading:`release11130-and-earlier`,content:`Add the following to the **PREVIEW\\_HIGHLIGHTS** constant:`},{heading:`release11130-and-earlier`,content:`Save your changes.`},{heading:`release11140-and-later`,content:"Starting from release 11.14.0, the configuration file was moved out of the `app/` folder into a dedicated `config/` folder to separate application configuration from Angular application code."},{heading:`release11140-and-later`,content:`Go to **src > config > highlight.config.ts**.`},{heading:`release11140-and-later`,content:`Add the following to the **PREVIEW\\_HIGHLIGHTS** constant:`},{heading:`release11140-and-later`,content:`Save your changes.`},{heading:`release11140-and-later`,content:"If you followed the Connecting to Sinequa tutorial, Mint should recompile automatically. If not, run the `npm run start` command in the terminal."},{heading:`release11140-and-later`,content:`Go to your Mint application and execute a search for **Morgan Stanley**.`},{heading:`release11140-and-later`,content:`Click on the first result (anywhere other than the title) to display the HTML document preview.`},{heading:`release11140-and-later`,content:`In the preview panel, toggle entity higlighting on by clicking the **lightbulb icon**.`},{heading:`release11140-and-later`,content:`You should see finance terms (e.g., investment, revenue) highlighted in green:`},{heading:`release11140-and-later`,content:`You should also see executive titles (e.g., CEO, chief operating officer) highlighted in pink:`}],headings:[{id:`highlighting-entities-in-the-sba-preview`,content:`Highlighting Entities in the SBA Preview`},{id:`backend-configuration`,content:`Backend Configuration`},{id:`modifying-the-highlightconfigts-file`,content:`Modifying the highlight.config.ts File`},{id:`release11130-and-earlier`,content:`release/11.13.0 and earlier`},{id:`release11140-and-later`,content:`release/11.14.0 and later`}]},o=[{depth:1,url:`#highlighting-entities-in-the-sba-preview`,title:(0,n.jsx)(n.Fragment,{children:`Highlighting Entities in the SBA Preview`})},{depth:2,url:`#backend-configuration`,title:(0,n.jsx)(n.Fragment,{children:`Backend Configuration`})},{depth:2,url:`#modifying-the-highlightconfigts-file`,title:(0,n.jsx)(n.Fragment,{children:`Modifying the highlight.config.ts File`})},{depth:3,url:`#release11130-and-earlier`,title:(0,n.jsx)(n.Fragment,{children:`release/11.13.0 and earlier`})},{depth:3,url:`#release11140-and-later`,title:(0,n.jsx)(n.Fragment,{children:`release/11.14.0 and later`})}];function s(e){let t={a:`a`,code:`code`,em:`em`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,ol:`ol`,p:`p`,pre:`pre`,span:`span`,strong:`strong`,table:`table`,tbody:`tbody`,td:`td`,th:`th`,thead:`thead`,tr:`tr`,...e.components},{Callout:r}=t;return r||l(`Callout`,!0),(0,n.jsxs)(n.Fragment,{children:[(0,n.jsx)(t.h1,{id:`highlighting-entities-in-the-sba-preview`,children:`Highlighting Entities in the SBA Preview`}),`
`,(0,n.jsx)(t.p,{children:`In this chapter, you will highlight entities in the Mint document preview.`}),`
`,(0,n.jsx)(t.h2,{id:`backend-configuration`,children:`Backend Configuration`}),`
`,(0,n.jsx)(t.p,{children:`When indexing data, you have to set up entities for extraction, which are stored in the Sinequa index(es).`}),`
`,(0,n.jsxs)(r,{type:`info`,children:[(0,n.jsx)(t.p,{children:`In the Sinequa demo server, there are multiple entities extracted for you.`}),(0,n.jsxs)(t.p,{children:[`In this exercise, you will highlight two entities: `,(0,n.jsx)(t.em,{children:`entity13`}),`, using the column alias `,(0,n.jsx)(t.strong,{children:`exectitle`}),`, and `,(0,n.jsx)(t.em,{children:`entity14`}),`, using the column alias `,(0,n.jsx)(t.strong,{children:`finance`}),`.`]}),(0,n.jsxs)(t.p,{children:[`As a reminder, use of column aliases is a best practice, and they are created in the `,(0,n.jsx)(t.strong,{children:`Mint Query Web Service`}),`.`]})]}),`
`,(0,n.jsx)(t.p,{children:`Additionally, a Preview Web Service must be configured to define the highlights to display. This web service is then attached to your app.`}),`
`,(0,n.jsx)(`p`,{align:`center`,children:(0,n.jsx)(`img`,{src:`/img/tutorial/060_highlights/preview_webservice.png`,width:`100%`,alt:`Preview Web Service`})}),`
`,(0,n.jsx)(t.h2,{id:`modifying-the-highlightconfigts-file`,children:`Modifying the highlight.config.ts File`}),`
`,(0,n.jsxs)(r,{type:`info`,title:`File location per release`,children:[(0,n.jsxs)(t.p,{children:[`The location of `,(0,n.jsx)(t.code,{children:`highlight.config.ts`}),` changed between releases:`]}),(0,n.jsxs)(t.table,{children:[(0,n.jsx)(t.thead,{children:(0,n.jsxs)(t.tr,{children:[(0,n.jsx)(t.th,{children:`Release`}),(0,n.jsx)(t.th,{children:`Path`})]})}),(0,n.jsxs)(t.tbody,{children:[(0,n.jsxs)(t.tr,{children:[(0,n.jsx)(t.td,{children:(0,n.jsx)(t.strong,{children:`11.13.0 and earlier`})}),(0,n.jsx)(t.td,{children:(0,n.jsx)(t.code,{children:`src/app/highlight.config.ts`})})]}),(0,n.jsxs)(t.tr,{children:[(0,n.jsx)(t.td,{children:(0,n.jsx)(t.strong,{children:`11.14.0 and later`})}),(0,n.jsx)(t.td,{children:(0,n.jsx)(t.code,{children:`src/config/highlight.config.ts`})})]})]})]}),(0,n.jsxs)(t.p,{children:[`The file structure and the `,(0,n.jsx)(t.code,{children:`PREVIEW_HIGHLIGHTS`}),` constant are identical in both locations — only the path differs.`]})]}),`
`,(0,n.jsx)(t.h3,{id:`release11130-and-earlier`,children:`release/11.13.0 and earlier`}),`
`,(0,n.jsxs)(t.ol,{children:[`
`,(0,n.jsxs)(t.li,{children:[`
`,(0,n.jsxs)(t.p,{children:[`Go to `,(0,n.jsx)(t.strong,{children:`src > app > highlight.config.ts`}),`.`]}),`
`]}),`
`,(0,n.jsxs)(t.li,{children:[`
`,(0,n.jsxs)(t.p,{children:[`Add the following to the `,(0,n.jsx)(t.strong,{children:`PREVIEW_HIGHLIGHTS`}),` constant:`]}),`
`,(0,n.jsx)(n.Fragment,{children:(0,n.jsx)(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-light":`#24292e`,"--shiki-dark":`#e1e4e8`,"--shiki-light-bg":`#fff`,"--shiki-dark-bg":`#24292e`},tabIndex:`0`,icon:`<svg viewBox="0 0 24 24"><path d="M1.125 0C.502 0 0 .502 0 1.125v21.75C0 23.498.502 24 1.125 24h21.75c.623 0 1.125-.502 1.125-1.125V1.125C24 .502 23.498 0 22.875 0zm17.363 9.75c.612 0 1.154.037 1.627.111a6.38 6.38 0 0 1 1.306.34v2.458a3.95 3.95 0 0 0-.643-.361 5.093 5.093 0 0 0-.717-.26 5.453 5.453 0 0 0-1.426-.2c-.3 0-.573.028-.819.086a2.1 2.1 0 0 0-.623.242c-.17.104-.3.229-.393.374a.888.888 0 0 0-.14.49c0 .196.053.373.156.529.104.156.252.304.443.444s.423.276.696.41c.273.135.582.274.926.416.47.197.892.407 1.266.628.374.222.695.473.963.753.268.279.472.598.614.957.142.359.214.776.214 1.253 0 .657-.125 1.21-.373 1.656a3.033 3.033 0 0 1-1.012 1.085 4.38 4.38 0 0 1-1.487.596c-.566.12-1.163.18-1.79.18a9.916 9.916 0 0 1-1.84-.164 5.544 5.544 0 0 1-1.512-.493v-2.63a5.033 5.033 0 0 0 3.237 1.2c.333 0 .624-.03.872-.09.249-.06.456-.144.623-.25.166-.108.29-.234.373-.38a1.023 1.023 0 0 0-.074-1.089 2.12 2.12 0 0 0-.537-.5 5.597 5.597 0 0 0-.807-.444 27.72 27.72 0 0 0-1.007-.436c-.918-.383-1.602-.852-2.053-1.405-.45-.553-.676-1.222-.676-2.005 0-.614.123-1.141.369-1.582.246-.441.58-.804 1.004-1.089a4.494 4.494 0 0 1 1.47-.629 7.536 7.536 0 0 1 1.77-.201zm-15.113.188h9.563v2.166H9.506v9.646H6.789v-9.646H3.375z" fill="currentColor" /></svg>`,children:(0,n.jsxs)(t.code,{children:[(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`{`})}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:`  name`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`: `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`'exectitle'`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`,`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:`  color`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`: `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`'black'`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`,`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:`  bgColor`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`: `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`'#F5DCD5'`})]}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`},`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`{`})}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:`  name`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`: `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`'finance'`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`,`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:`  color`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`: `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`'black'`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`,`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:`  bgColor`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`: `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`'#59ED78'`})]}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`},`})})]})})}),`
`]}),`
`,(0,n.jsxs)(t.li,{children:[`
`,(0,n.jsx)(t.p,{children:`Save your changes.`}),`
`]}),`
`]}),`
`,(0,n.jsx)(t.h3,{id:`release11140-and-later`,children:`release/11.14.0 and later`}),`
`,(0,n.jsxs)(t.p,{children:[`Starting from release 11.14.0, the configuration file was moved out of the `,(0,n.jsx)(t.code,{children:`app/`}),` folder into a dedicated `,(0,n.jsx)(t.code,{children:`config/`}),` folder to separate application configuration from Angular application code.`]}),`
`,(0,n.jsxs)(t.ol,{children:[`
`,(0,n.jsxs)(t.li,{children:[`
`,(0,n.jsxs)(t.p,{children:[`Go to `,(0,n.jsx)(t.strong,{children:`src > config > highlight.config.ts`}),`.`]}),`
`]}),`
`,(0,n.jsxs)(t.li,{children:[`
`,(0,n.jsxs)(t.p,{children:[`Add the following to the `,(0,n.jsx)(t.strong,{children:`PREVIEW_HIGHLIGHTS`}),` constant:`]}),`
`,(0,n.jsx)(n.Fragment,{children:(0,n.jsx)(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-light":`#24292e`,"--shiki-dark":`#e1e4e8`,"--shiki-light-bg":`#fff`,"--shiki-dark-bg":`#24292e`},tabIndex:`0`,icon:`<svg viewBox="0 0 24 24"><path d="M1.125 0C.502 0 0 .502 0 1.125v21.75C0 23.498.502 24 1.125 24h21.75c.623 0 1.125-.502 1.125-1.125V1.125C24 .502 23.498 0 22.875 0zm17.363 9.75c.612 0 1.154.037 1.627.111a6.38 6.38 0 0 1 1.306.34v2.458a3.95 3.95 0 0 0-.643-.361 5.093 5.093 0 0 0-.717-.26 5.453 5.453 0 0 0-1.426-.2c-.3 0-.573.028-.819.086a2.1 2.1 0 0 0-.623.242c-.17.104-.3.229-.393.374a.888.888 0 0 0-.14.49c0 .196.053.373.156.529.104.156.252.304.443.444s.423.276.696.41c.273.135.582.274.926.416.47.197.892.407 1.266.628.374.222.695.473.963.753.268.279.472.598.614.957.142.359.214.776.214 1.253 0 .657-.125 1.21-.373 1.656a3.033 3.033 0 0 1-1.012 1.085 4.38 4.38 0 0 1-1.487.596c-.566.12-1.163.18-1.79.18a9.916 9.916 0 0 1-1.84-.164 5.544 5.544 0 0 1-1.512-.493v-2.63a5.033 5.033 0 0 0 3.237 1.2c.333 0 .624-.03.872-.09.249-.06.456-.144.623-.25.166-.108.29-.234.373-.38a1.023 1.023 0 0 0-.074-1.089 2.12 2.12 0 0 0-.537-.5 5.597 5.597 0 0 0-.807-.444 27.72 27.72 0 0 0-1.007-.436c-.918-.383-1.602-.852-2.053-1.405-.45-.553-.676-1.222-.676-2.005 0-.614.123-1.141.369-1.582.246-.441.58-.804 1.004-1.089a4.494 4.494 0 0 1 1.47-.629 7.536 7.536 0 0 1 1.77-.201zm-15.113.188h9.563v2.166H9.506v9.646H6.789v-9.646H3.375z" fill="currentColor" /></svg>`,children:(0,n.jsxs)(t.code,{children:[(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`{`})}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:`  name`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`: `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`'exectitle'`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`,`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:`  color`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`: `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`'black'`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`,`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:`  bgColor`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`: `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`'#F5DCD5'`})]}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`},`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`{`})}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:`  name`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`: `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`'finance'`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`,`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:`  color`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`: `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`'black'`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`,`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:`  bgColor`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`: `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`'#59ED78'`})]}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`},`})})]})})}),`
`]}),`
`,(0,n.jsxs)(t.li,{children:[`
`,(0,n.jsx)(t.p,{children:`Save your changes.`}),`
`]}),`
`]}),`
`,(0,n.jsx)(r,{type:`info`,children:(0,n.jsxs)(t.p,{children:[`If you followed the `,(0,n.jsx)(t.a,{href:`/mint/tutorial/connection`,children:`Connecting to Sinequa tutorial`}),`, Mint should recompile automatically. If not, run the `,(0,n.jsx)(t.code,{children:`npm run start`}),` command in the terminal.`]})}),`
`,(0,n.jsxs)(t.ol,{start:`4`,children:[`
`,(0,n.jsxs)(t.li,{children:[`
`,(0,n.jsxs)(t.p,{children:[`Go to your Mint application and execute a search for `,(0,n.jsx)(t.strong,{children:`Morgan Stanley`}),`.`]}),`
`]}),`
`,(0,n.jsxs)(t.li,{children:[`
`,(0,n.jsx)(t.p,{children:`Click on the first result (anywhere other than the title) to display the HTML document preview.`}),`
`]}),`
`]}),`
`,(0,n.jsx)(`p`,{align:`center`,children:(0,n.jsx)(`img`,{src:`/img/tutorial/060_highlights/docpreview.png`,width:`90%`,alt:`HTML document preview`})}),`
`,(0,n.jsxs)(t.ol,{start:`6`,children:[`
`,(0,n.jsxs)(t.li,{children:[`In the preview panel, toggle entity higlighting on by clicking the `,(0,n.jsx)(t.strong,{children:`lightbulb icon`}),`.`]}),`
`]}),`
`,(0,n.jsxs)(r,{type:`info`,children:[(0,n.jsx)(t.p,{children:`You should see finance terms (e.g., investment, revenue) highlighted in green:`}),(0,n.jsx)(`p`,{align:`center`,children:(0,n.jsx)(`img`,{src:`/img/tutorial/060_highlights/financeentities.png`,width:`50%`,alt:`Finance entities highlighted`})}),(0,n.jsx)(t.p,{children:`You should also see executive titles (e.g., CEO, chief operating officer) highlighted in pink:`}),(0,n.jsx)(`p`,{align:`center`,children:(0,n.jsx)(`img`,{src:`/img/tutorial/060_highlights/exectitles.png`,width:`50%`,alt:`Executive Title entities highlighted`})})]})]})}function c(e={}){let{wrapper:t}=e.components||{};return t?(0,n.jsx)(t,{...e,children:(0,n.jsx)(s,{...e})}):s(e)}function l(e,t){throw Error(`Expected `+(t?`component`:`object`)+" `"+e+"` to be defined: you likely forgot to import, pass, or provide it.")}export{i as _markdown,c as default,r as frontmatter,a as structuredData,o as toc};