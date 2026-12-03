import{r as e}from"./rolldown-runtime-XKyaHtl9.js";import{t}from"./jsx-runtime-LKYXHABd.js";var n=e(t()),r={title:`Including a Filter on the Left Side`},i=`

# Including a Filter on the Left Side [#including-a-filter-on-the-left-side]

In this chapter, you will add a Sources filter on the left side.

There may be times when you want the content of a filter to be visible at all times. For example, you may want the Sources to always be displayed and filterable without having to click on a filter button.

One option is to add the filter on the left side so that it is visible and usable as you search.

<Callout type="info">
  If you are using your own Sinequa instance, you should modify these values for your own selected metadata.
</Callout>

First, you will need to import the AggregationComponent into the search-all component so that it can be used in your filter.

1. Go to **src** > **app** > **pages** > **search** > **all** > **search-all.component.ts**.

2. At about line 11 (line numbers are subject to change), look for the following **import statement**:

\`\`\`
import { AggregationsStore, AppStore, DidYouMeanComponent... SponsoredResultsComponent, UserSettingsStore } from 
'@sinequa/atomic-angular';
\`\`\`

3. After **UserSettingsStore**, add a **comma** followed by **AggregationComponent**.

4. Then go to about line 51 (line numbers are subject to change), and you should find an **imports array*&#x2A; inside of the **@Component** decorator:

<p align="center">
  <img src="/img/tutorial/100_filter-left-side/componentdecorator.png" width="30%" alt="Component Decorator" />
</p>

5. After the last item in this array (it was **CardSkeleton** in this image but it could change over time), add a **comma** followed by **AggregationComponent**.

This allows the **AggregationComponent** to be used inside the template of **search-all** component.

6. Go to **src** > **app** > **pages** > **search** > **all** > **search-all.component.html**.

At the top, you should see a &#x2A;*\`<main>\`** element:

<p align="center">
  <img src="/img/tutorial/100_filter-left-side/mainsearchall.png" width="80%" alt="Code showing main element" />
</p>

7. Add a line space before the \`<main>\` element and paste the following above the \`<main>\` element:

\`\`\`
<div class="mt-4 ml-14">
  <div class="sticky top-20">
    <div [class]="cn('relative ml-5 hidden h-full p-4 opacity-0 lg:block', drawerOpened() ? 'animate-slide-out' : 'animate-slide-in opacity-100')">
      <Aggregation name="Sources" column="treepath" [showCount]="true" />
    </div>
  </div>
</div>
\`\`\`

<p align="center">
  <img src="/img/tutorial/100_filter-left-side/leftfiltercodeadded.png" width="70%" alt="Shows addition of source filter code before main element" />
</p>

<Callout type="info">
  This code block uses spacing (\`ml-14\`, \`mt-4\`), makes the filter sticky as you scroll (\`sticky top-20\`), and conditionally shows or hides it based on whether the preview panel is opened or closed.
</Callout>

8. Save your changes.

<Callout type="info">
  If you followed the [Connection to the Sinequa demo server tutorial](/mint/tutorial/connection), Mint should recompile automatically. If not, execute the npm run start command in the terminal.
</Callout>

9. Go to your Mint application and search for **assisstant**.

<p align="center">
  <img src="/img/tutorial/100_filter-left-side/leftfilteradded.png" width="90%" alt="Source filter added on left" />
</p>

You should now see a **Sources filter** on the left side of Mint.

<Callout type="info">
  In the provided screenshot, the branches have been expanded manually. Your Sources filter will initially display collapsed branches.
</Callout>
`,a={contents:[{heading:`including-a-filter-on-the-left-side`,content:`In this chapter, you will add a Sources filter on the left side.`},{heading:`including-a-filter-on-the-left-side`,content:`There may be times when you want the content of a filter to be visible at all times. For example, you may want the Sources to always be displayed and filterable without having to click on a filter button.`},{heading:`including-a-filter-on-the-left-side`,content:`One option is to add the filter on the left side so that it is visible and usable as you search.`},{heading:`including-a-filter-on-the-left-side`,content:`If you are using your own Sinequa instance, you should modify these values for your own selected metadata.`},{heading:`including-a-filter-on-the-left-side`,content:`First, you will need to import the AggregationComponent into the search-all component so that it can be used in your filter.`},{heading:`including-a-filter-on-the-left-side`,content:`Go to **src** > **app** > **pages** > **search** > **all** > **search-all.component.ts**.`},{heading:`including-a-filter-on-the-left-side`,content:`At about line 11 (line numbers are subject to change), look for the following **import statement**:`},{heading:`including-a-filter-on-the-left-side`,content:`After **UserSettingsStore**, add a **comma** followed by **AggregationComponent**.`},{heading:`including-a-filter-on-the-left-side`,content:`Then go to about line 51 (line numbers are subject to change), and you should find an **imports array*&#x2A; inside of the **@Component** decorator:`},{heading:`including-a-filter-on-the-left-side`,content:`After the last item in this array (it was **CardSkeleton** in this image but it could change over time), add a **comma** followed by **AggregationComponent**.`},{heading:`including-a-filter-on-the-left-side`,content:`This allows the **AggregationComponent** to be used inside the template of **search-all** component.`},{heading:`including-a-filter-on-the-left-side`,content:`Go to **src** > **app** > **pages** > **search** > **all** > **search-all.component.html**.`},{heading:`including-a-filter-on-the-left-side`,content:"At the top, you should see a &#x2A;*`<main>`** element:"},{heading:`including-a-filter-on-the-left-side`,content:"Add a line space before the `<main>` element and paste the following above the `<main>` element:"},{heading:`including-a-filter-on-the-left-side`,content:"This code block uses spacing (`ml-14`, `mt-4`), makes the filter sticky as you scroll (`sticky top-20`), and conditionally shows or hides it based on whether the preview panel is opened or closed."},{heading:`including-a-filter-on-the-left-side`,content:`Save your changes.`},{heading:`including-a-filter-on-the-left-side`,content:`If you followed the Connection to the Sinequa demo server tutorial, Mint should recompile automatically. If not, execute the npm run start command in the terminal.`},{heading:`including-a-filter-on-the-left-side`,content:`Go to your Mint application and search for **assisstant**.`},{heading:`including-a-filter-on-the-left-side`,content:`You should now see a **Sources filter** on the left side of Mint.`},{heading:`including-a-filter-on-the-left-side`,content:`In the provided screenshot, the branches have been expanded manually. Your Sources filter will initially display collapsed branches.`}],headings:[{id:`including-a-filter-on-the-left-side`,content:`Including a Filter on the Left Side`}]},o=[{depth:1,url:`#including-a-filter-on-the-left-side`,title:(0,n.jsx)(n.Fragment,{children:`Including a Filter on the Left Side`})}];function s(e){let t={a:`a`,code:`code`,h1:`h1`,li:`li`,ol:`ol`,p:`p`,pre:`pre`,span:`span`,strong:`strong`,...e.components},{Callout:r}=t;return r||l(`Callout`,!0),(0,n.jsxs)(n.Fragment,{children:[(0,n.jsx)(t.h1,{id:`including-a-filter-on-the-left-side`,children:`Including a Filter on the Left Side`}),`
`,(0,n.jsx)(t.p,{children:`In this chapter, you will add a Sources filter on the left side.`}),`
`,(0,n.jsx)(t.p,{children:`There may be times when you want the content of a filter to be visible at all times. For example, you may want the Sources to always be displayed and filterable without having to click on a filter button.`}),`
`,(0,n.jsx)(t.p,{children:`One option is to add the filter on the left side so that it is visible and usable as you search.`}),`
`,(0,n.jsx)(r,{type:`info`,children:(0,n.jsx)(t.p,{children:`If you are using your own Sinequa instance, you should modify these values for your own selected metadata.`})}),`
`,(0,n.jsx)(t.p,{children:`First, you will need to import the AggregationComponent into the search-all component so that it can be used in your filter.`}),`
`,(0,n.jsxs)(t.ol,{children:[`
`,(0,n.jsxs)(t.li,{children:[`
`,(0,n.jsxs)(t.p,{children:[`Go to `,(0,n.jsx)(t.strong,{children:`src`}),` > `,(0,n.jsx)(t.strong,{children:`app`}),` > `,(0,n.jsx)(t.strong,{children:`pages`}),` > `,(0,n.jsx)(t.strong,{children:`search`}),` > `,(0,n.jsx)(t.strong,{children:`all`}),` > `,(0,n.jsx)(t.strong,{children:`search-all.component.ts`}),`.`]}),`
`]}),`
`,(0,n.jsxs)(t.li,{children:[`
`,(0,n.jsxs)(t.p,{children:[`At about line 11 (line numbers are subject to change), look for the following `,(0,n.jsx)(t.strong,{children:`import statement`}),`:`]}),`
`]}),`
`]}),`
`,(0,n.jsx)(n.Fragment,{children:(0,n.jsx)(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-light":`#24292e`,"--shiki-dark":`#e1e4e8`,"--shiki-light-bg":`#fff`,"--shiki-dark-bg":`#24292e`},tabIndex:`0`,icon:`<svg viewBox="0 0 24 24"><path d="M 6,1 C 4.354992,1 3,2.354992 3,4 v 16 c 0,1.645008 1.354992,3 3,3 h 12 c 1.645008,0 3,-1.354992 3,-3 V 8 7 A 1.0001,1.0001 0 0 0 20.707031,6.2929687 l -5,-5 A 1.0001,1.0001 0 0 0 15,1 h -1 z m 0,2 h 7 v 3 c 0,1.645008 1.354992,3 3,3 h 3 v 11 c 0,0.564129 -0.435871,1 -1,1 H 6 C 5.4358712,21 5,20.564129 5,20 V 4 C 5,3.4358712 5.4358712,3 6,3 Z M 15,3.4140625 18.585937,7 H 16 C 15.435871,7 15,6.5641288 15,6 Z" fill="currentColor" /></svg>`,children:(0,n.jsxs)(t.code,{children:[(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{children:`import { AggregationsStore, AppStore, DidYouMeanComponent... SponsoredResultsComponent, UserSettingsStore } from `})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{children:`'@sinequa/atomic-angular';`})})]})})}),`
`,(0,n.jsxs)(t.ol,{start:`3`,children:[`
`,(0,n.jsxs)(t.li,{children:[`
`,(0,n.jsxs)(t.p,{children:[`After `,(0,n.jsx)(t.strong,{children:`UserSettingsStore`}),`, add a `,(0,n.jsx)(t.strong,{children:`comma`}),` followed by `,(0,n.jsx)(t.strong,{children:`AggregationComponent`}),`.`]}),`
`]}),`
`,(0,n.jsxs)(t.li,{children:[`
`,(0,n.jsxs)(t.p,{children:[`Then go to about line 51 (line numbers are subject to change), and you should find an `,(0,n.jsx)(t.strong,{children:`imports array`}),` inside of the `,(0,n.jsx)(t.strong,{children:`@Component`}),` decorator:`]}),`
`]}),`
`]}),`
`,(0,n.jsx)(`p`,{align:`center`,children:(0,n.jsx)(`img`,{src:`/img/tutorial/100_filter-left-side/componentdecorator.png`,width:`30%`,alt:`Component Decorator`})}),`
`,(0,n.jsxs)(t.ol,{start:`5`,children:[`
`,(0,n.jsxs)(t.li,{children:[`After the last item in this array (it was `,(0,n.jsx)(t.strong,{children:`CardSkeleton`}),` in this image but it could change over time), add a `,(0,n.jsx)(t.strong,{children:`comma`}),` followed by `,(0,n.jsx)(t.strong,{children:`AggregationComponent`}),`.`]}),`
`]}),`
`,(0,n.jsxs)(t.p,{children:[`This allows the `,(0,n.jsx)(t.strong,{children:`AggregationComponent`}),` to be used inside the template of `,(0,n.jsx)(t.strong,{children:`search-all`}),` component.`]}),`
`,(0,n.jsxs)(t.ol,{start:`6`,children:[`
`,(0,n.jsxs)(t.li,{children:[`Go to `,(0,n.jsx)(t.strong,{children:`src`}),` > `,(0,n.jsx)(t.strong,{children:`app`}),` > `,(0,n.jsx)(t.strong,{children:`pages`}),` > `,(0,n.jsx)(t.strong,{children:`search`}),` > `,(0,n.jsx)(t.strong,{children:`all`}),` > `,(0,n.jsx)(t.strong,{children:`search-all.component.html`}),`.`]}),`
`]}),`
`,(0,n.jsxs)(t.p,{children:[`At the top, you should see a `,(0,n.jsx)(t.strong,{children:(0,n.jsx)(t.code,{children:`<main>`})}),` element:`]}),`
`,(0,n.jsx)(`p`,{align:`center`,children:(0,n.jsx)(`img`,{src:`/img/tutorial/100_filter-left-side/mainsearchall.png`,width:`80%`,alt:`Code showing main element`})}),`
`,(0,n.jsxs)(t.ol,{start:`7`,children:[`
`,(0,n.jsxs)(t.li,{children:[`Add a line space before the `,(0,n.jsx)(t.code,{children:`<main>`}),` element and paste the following above the `,(0,n.jsx)(t.code,{children:`<main>`}),` element:`]}),`
`]}),`
`,(0,n.jsx)(n.Fragment,{children:(0,n.jsx)(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-light":`#24292e`,"--shiki-dark":`#e1e4e8`,"--shiki-light-bg":`#fff`,"--shiki-dark-bg":`#24292e`},tabIndex:`0`,icon:`<svg viewBox="0 0 24 24"><path d="M 6,1 C 4.354992,1 3,2.354992 3,4 v 16 c 0,1.645008 1.354992,3 3,3 h 12 c 1.645008,0 3,-1.354992 3,-3 V 8 7 A 1.0001,1.0001 0 0 0 20.707031,6.2929687 l -5,-5 A 1.0001,1.0001 0 0 0 15,1 h -1 z m 0,2 h 7 v 3 c 0,1.645008 1.354992,3 3,3 h 3 v 11 c 0,0.564129 -0.435871,1 -1,1 H 6 C 5.4358712,21 5,20.564129 5,20 V 4 C 5,3.4358712 5.4358712,3 6,3 Z M 15,3.4140625 18.585937,7 H 16 C 15.435871,7 15,6.5641288 15,6 Z" fill="currentColor" /></svg>`,children:(0,n.jsxs)(t.code,{children:[(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{children:`<div class="mt-4 ml-14">`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{children:`  <div class="sticky top-20">`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{children:`    <div [class]="cn('relative ml-5 hidden h-full p-4 opacity-0 lg:block', drawerOpened() ? 'animate-slide-out' : 'animate-slide-in opacity-100')">`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{children:`      <Aggregation name="Sources" column="treepath" [showCount]="true" />`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{children:`    </div>`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{children:`  </div>`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{children:`</div>`})})]})})}),`
`,(0,n.jsx)(`p`,{align:`center`,children:(0,n.jsx)(`img`,{src:`/img/tutorial/100_filter-left-side/leftfiltercodeadded.png`,width:`70%`,alt:`Shows addition of source filter code before main element`})}),`
`,(0,n.jsx)(r,{type:`info`,children:(0,n.jsxs)(t.p,{children:[`This code block uses spacing (`,(0,n.jsx)(t.code,{children:`ml-14`}),`, `,(0,n.jsx)(t.code,{children:`mt-4`}),`), makes the filter sticky as you scroll (`,(0,n.jsx)(t.code,{children:`sticky top-20`}),`), and conditionally shows or hides it based on whether the preview panel is opened or closed.`]})}),`
`,(0,n.jsxs)(t.ol,{start:`8`,children:[`
`,(0,n.jsx)(t.li,{children:`Save your changes.`}),`
`]}),`
`,(0,n.jsx)(r,{type:`info`,children:(0,n.jsxs)(t.p,{children:[`If you followed the `,(0,n.jsx)(t.a,{href:`/mint/tutorial/connection`,children:`Connection to the Sinequa demo server tutorial`}),`, Mint should recompile automatically. If not, execute the npm run start command in the terminal.`]})}),`
`,(0,n.jsxs)(t.ol,{start:`9`,children:[`
`,(0,n.jsxs)(t.li,{children:[`Go to your Mint application and search for `,(0,n.jsx)(t.strong,{children:`assisstant`}),`.`]}),`
`]}),`
`,(0,n.jsx)(`p`,{align:`center`,children:(0,n.jsx)(`img`,{src:`/img/tutorial/100_filter-left-side/leftfilteradded.png`,width:`90%`,alt:`Source filter added on left`})}),`
`,(0,n.jsxs)(t.p,{children:[`You should now see a `,(0,n.jsx)(t.strong,{children:`Sources filter`}),` on the left side of Mint.`]}),`
`,(0,n.jsx)(r,{type:`info`,children:(0,n.jsx)(t.p,{children:`In the provided screenshot, the branches have been expanded manually. Your Sources filter will initially display collapsed branches.`})})]})}function c(e={}){let{wrapper:t}=e.components||{};return t?(0,n.jsx)(t,{...e,children:(0,n.jsx)(s,{...e})}):s(e)}function l(e,t){throw Error(`Expected `+(t?`component`:`object`)+" `"+e+"` to be defined: you likely forgot to import, pass, or provide it.")}export{i as _markdown,c as default,r as frontmatter,a as structuredData,o as toc};