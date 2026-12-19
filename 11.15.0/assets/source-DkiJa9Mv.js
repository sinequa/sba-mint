import{r as e}from"./rolldown-runtime-XKyaHtl9.js";import{t}from"./jsx-runtime-LKYXHABd.js";var n=e(t()),r={title:`User settings`,description:`The signal store that persists a signed-in user's preferences — language, theme, bookmarks, recent and saved searches, baskets, alerts — to the backend.`,icon:`Settings`},i=`

\`UserSettingsStore\` holds the parts of a user's experience that outlive one session — recent searches,
bookmarks, saved searches, baskets, alerts, language and assistant preferences — and keeps them synced with the
backend on every mutation.

## Minimal example [#minimal-example]

<CodeSample id="user-settings-basic" title="Initialize once, read a preference">
  <Lang value="angular">
    \`\`\`ts title="app.component.ts"
    import { Component, inject, OnInit } from "@angular/core";
    import { UserSettingsStore } from "@sinequa/atomic-angular";

    @Component({
      selector: "app-root",
      template: \`<p>{{ userSettings.language() }}</p>\`,
    })
    export class AppComponent implements OnInit {
      protected readonly userSettings = inject(UserSettingsStore);

      async ngOnInit() {
        await this.userSettings.initialize();
      }
    }
    \`\`\`
  </Lang>
</CodeSample>

Every mutation method (\`bookmark()\`, \`createAlert()\`, \`updateLanguage()\`, …) both patches the store and
persists the change to the backend API in the same call — there is no separate "save" step, and a signal read
anywhere in the app reflects the change immediately.

## Options [#options]

<TypeTable
  type="{
  &#x22;initialize()&#x22;: { type: &#x22;(): Promise<void>&#x22;, description: &#x22;Fetches user settings from the backend and patches the store. Call once, typically at bootstrap.&#x22; },
  &#x22;reset()&#x22;: { type: &#x22;(): Promise<void>&#x22;, description: &#x22;Resets the store to its initial (empty) state.&#x22; },
  &#x22;bookmark(article, queryName?)&#x22;: { type: &#x22;(article: Article, queryName?: string): Promise<void>&#x22;, description: &#x22;Adds an article to bookmarks, if not already bookmarked.&#x22; },
  &#x22;unbookmark(id)&#x22;: { type: &#x22;(id: string): Promise<void>&#x22; },
  &#x22;isBookmarked(article)&#x22;: { type: &#x22;(article: Partial<Article>): boolean&#x22; },
  &#x22;toggleBookmark(article)&#x22;: { type: &#x22;(article: Article): Promise<void>&#x22; },
  &#x22;addCurrentSearch(queryParams)&#x22;: { type: &#x22;(queryParams: QueryParams): Promise<void>&#x22;, description: &#x22;Adds the current search to recent searches.&#x22; },
  &#x22;deleteRecentSearch(index)&#x22;: { type: &#x22;(index: number): Promise<void>&#x22; },
  &#x22;updateSavedSearches(list)&#x22;: { type: &#x22;(list: UserSettings['savedSearches']): Promise<void>&#x22;, description: &#x22;Replaces the saved searches (audited as SavedQuery_Add, with the first saved search name in \`savedQuery\`).&#x22; },
  &#x22;deleteSavedSearch(index)&#x22;: { type: &#x22;(index: number): Promise<void>&#x22;, description: &#x22;Deletes a saved search by its index (audited as SavedQuery_Delete, with the saved search name in \`query\`, like VanillaSearch).&#x22; },
  &#x22;createBasket(basket)&#x22;: { type: &#x22;(basket: Basket): Promise<boolean>&#x22; },
  &#x22;updateBasket(basket, index)&#x22;: { type: &#x22;(basket: Basket, index: number): Promise<void>&#x22; },
  &#x22;addToBasket(name, ids)&#x22;: { type: &#x22;(name: string, ids: string | string[]): Promise<void>&#x22; },
  &#x22;removeFromBasket(name, ids)&#x22;: { type: &#x22;(name: string, ids: string | string[]): Promise<void>&#x22;, description: &#x22;Takes the ids out of the collection (audited as Basket_RemoveDoc). Used by the detail of the collections manager.&#x22; },
  &#x22;deleteBasket(index)&#x22;: { type: &#x22;(index: number): Promise<void>&#x22; },
  &#x22;createAlert(alert)&#x22;: { type: &#x22;(alert: Alert): Promise<void>&#x22; },
  &#x22;updateAlert(alert, index)&#x22;: { type: &#x22;(alert: Alert, index: number): Promise<void>&#x22; },
  &#x22;deleteAlert(index)&#x22;: { type: &#x22;(index: number): Promise<void>&#x22; },
  &#x22;updateLanguage(language)&#x22;: { type: &#x22;(language: UserSettings['language']): Promise<void>&#x22;, description: &#x22;Also applied through Transloco by the callers that expose a language picker — see User profile.&#x22; },
  &#x22;updateAssistantSettings(settings)&#x22;: { type: &#x22;(settings: UserSettings['assistants']): Promise<void>&#x22; },
  &#x22;updateAssistantCollapsed(collapsed)&#x22;: { type: &#x22;(collapsed: UserSettings['collapseAssistant']): Promise<void>&#x22; },
}"
/>

Every mutator that logs activity also accepts an optional \`auditEvents\` parameter, forwarded to the audit
interceptor.

## Pitfalls [#pitfalls]

<Accordions>
  <Accordion title="A newly-created basket or alert doesn't show up until a manual refresh">
    It should not need one — every mutation both patches the store and awaits the backend \`PATCH\`. If a UI reads a
    **different** signal store than the one just mutated (a component-local copy, or a stale \`getState()\` snapshot
    taken before the \`await\`), it will not see the update. Read the mutated slice directly off \`UserSettingsStore\`.
  </Accordion>
</Accordions>

## What's next [#whats-next]

<Cards>
  <Card title="User profile" href="/atomic-angular/reference/user-profile">
    The current user's profile data, editable one property at a time.
  </Card>
</Cards>
`,a={contents:[{heading:void 0,content:`\`UserSettingsStore\` holds the parts of a user's experience that outlive one session — recent searches,
bookmarks, saved searches, baskets, alerts, language and assistant preferences — and keeps them synced with the
backend on every mutation.`},{heading:`minimal-example`,content:'Every mutation method (`bookmark()`, `createAlert()`, `updateLanguage()`, …) both patches the store and\npersists the change to the backend API in the same call — there is no separate "save" step, and a signal read\nanywhere in the app reflects the change immediately.'},{heading:`options`,content:`<TypeTable
  type="{
  &#x22;initialize()&#x22;: { type: &#x22;(): Promise<void>&#x22;, description: &#x22;Fetches user settings from the backend and patches the store. Call once, typically at bootstrap.&#x22; },
  &#x22;reset()&#x22;: { type: &#x22;(): Promise<void>&#x22;, description: &#x22;Resets the store to its initial (empty) state.&#x22; },
  &#x22;bookmark(article, queryName?)&#x22;: { type: &#x22;(article: Article, queryName?: string): Promise<void>&#x22;, description: &#x22;Adds an article to bookmarks, if not already bookmarked.&#x22; },
  &#x22;unbookmark(id)&#x22;: { type: &#x22;(id: string): Promise<void>&#x22; },
  &#x22;isBookmarked(article)&#x22;: { type: &#x22;(article: Partial<Article>): boolean&#x22; },
  &#x22;toggleBookmark(article)&#x22;: { type: &#x22;(article: Article): Promise<void>&#x22; },
  &#x22;addCurrentSearch(queryParams)&#x22;: { type: &#x22;(queryParams: QueryParams): Promise<void>&#x22;, description: &#x22;Adds the current search to recent searches.&#x22; },
  &#x22;deleteRecentSearch(index)&#x22;: { type: &#x22;(index: number): Promise<void>&#x22; },
  &#x22;updateSavedSearches(list)&#x22;: { type: &#x22;(list: UserSettings['savedSearches']): Promise<void>&#x22;, description: &#x22;Replaces the saved searches (audited as SavedQuery_Add, with the first saved search name in \`savedQuery\`).&#x22; },
  &#x22;deleteSavedSearch(index)&#x22;: { type: &#x22;(index: number): Promise<void>&#x22;, description: &#x22;Deletes a saved search by its index (audited as SavedQuery_Delete, with the saved search name in \`query\`, like VanillaSearch).&#x22; },
  &#x22;createBasket(basket)&#x22;: { type: &#x22;(basket: Basket): Promise<boolean>&#x22; },
  &#x22;updateBasket(basket, index)&#x22;: { type: &#x22;(basket: Basket, index: number): Promise<void>&#x22; },
  &#x22;addToBasket(name, ids)&#x22;: { type: &#x22;(name: string, ids: string | string[]): Promise<void>&#x22; },
  &#x22;removeFromBasket(name, ids)&#x22;: { type: &#x22;(name: string, ids: string | string[]): Promise<void>&#x22;, description: &#x22;Takes the ids out of the collection (audited as Basket_RemoveDoc). Used by the detail of the collections manager.&#x22; },
  &#x22;deleteBasket(index)&#x22;: { type: &#x22;(index: number): Promise<void>&#x22; },
  &#x22;createAlert(alert)&#x22;: { type: &#x22;(alert: Alert): Promise<void>&#x22; },
  &#x22;updateAlert(alert, index)&#x22;: { type: &#x22;(alert: Alert, index: number): Promise<void>&#x22; },
  &#x22;deleteAlert(index)&#x22;: { type: &#x22;(index: number): Promise<void>&#x22; },
  &#x22;updateLanguage(language)&#x22;: { type: &#x22;(language: UserSettings['language']): Promise<void>&#x22;, description: &#x22;Also applied through Transloco by the callers that expose a language picker — see User profile.&#x22; },
  &#x22;updateAssistantSettings(settings)&#x22;: { type: &#x22;(settings: UserSettings['assistants']): Promise<void>&#x22; },
  &#x22;updateAssistantCollapsed(collapsed)&#x22;: { type: &#x22;(collapsed: UserSettings['collapseAssistant']): Promise<void>&#x22; },
}"
/>`},{heading:`options`,content:"Every mutator that logs activity also accepts an optional `auditEvents` parameter, forwarded to the audit\ninterceptor."},{heading:`pitfalls`,content:"It should not need one — every mutation both patches the store and awaits the backend `PATCH`. If a UI reads a\n**different** signal store than the one just mutated (a component-local copy, or a stale `getState()` snapshot\ntaken before the `await`), it will not see the update. Read the mutated slice directly off `UserSettingsStore`."},{heading:`whats-next`,content:`The current user's profile data, editable one property at a time.`}],headings:[{id:`minimal-example`,content:`Minimal example`},{id:`options`,content:`Options`},{id:`pitfalls`,content:`Pitfalls`},{id:`whats-next`,content:`What's next`}]},o=[{depth:2,url:`#minimal-example`,title:(0,n.jsx)(n.Fragment,{children:`Minimal example`})},{depth:2,url:`#options`,title:(0,n.jsx)(n.Fragment,{children:`Options`})},{depth:2,url:`#pitfalls`,title:(0,n.jsx)(n.Fragment,{children:`Pitfalls`})},{depth:2,url:`#whats-next`,title:(0,n.jsx)(n.Fragment,{children:`What's next`})}];function s(e){let t={code:`code`,h2:`h2`,p:`p`,pre:`pre`,span:`span`,strong:`strong`,...e.components},{Accordion:r,Accordions:i,Card:a,Cards:o,CodeSample:s,Lang:c,TypeTable:u}=t;return r||l(`Accordion`,!0),i||l(`Accordions`,!0),a||l(`Card`,!0),o||l(`Cards`,!0),s||l(`CodeSample`,!0),c||l(`Lang`,!0),u||l(`TypeTable`,!0),(0,n.jsxs)(n.Fragment,{children:[(0,n.jsxs)(t.p,{children:[(0,n.jsx)(t.code,{children:`UserSettingsStore`}),` holds the parts of a user's experience that outlive one session — recent searches,
bookmarks, saved searches, baskets, alerts, language and assistant preferences — and keeps them synced with the
backend on every mutation.`]}),`
`,(0,n.jsx)(t.h2,{id:`minimal-example`,children:`Minimal example`}),`
`,(0,n.jsx)(s,{id:`user-settings-basic`,title:`Initialize once, read a preference`,children:(0,n.jsx)(c,{value:`angular`,children:(0,n.jsx)(n.Fragment,{children:(0,n.jsx)(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-light":`#24292e`,"--shiki-dark":`#e1e4e8`,"--shiki-light-bg":`#fff`,"--shiki-dark-bg":`#24292e`},tabIndex:`0`,title:`app.component.ts`,icon:`<svg viewBox="0 0 24 24"><path d="M1.125 0C.502 0 0 .502 0 1.125v21.75C0 23.498.502 24 1.125 24h21.75c.623 0 1.125-.502 1.125-1.125V1.125C24 .502 23.498 0 22.875 0zm17.363 9.75c.612 0 1.154.037 1.627.111a6.38 6.38 0 0 1 1.306.34v2.458a3.95 3.95 0 0 0-.643-.361 5.093 5.093 0 0 0-.717-.26 5.453 5.453 0 0 0-1.426-.2c-.3 0-.573.028-.819.086a2.1 2.1 0 0 0-.623.242c-.17.104-.3.229-.393.374a.888.888 0 0 0-.14.49c0 .196.053.373.156.529.104.156.252.304.443.444s.423.276.696.41c.273.135.582.274.926.416.47.197.892.407 1.266.628.374.222.695.473.963.753.268.279.472.598.614.957.142.359.214.776.214 1.253 0 .657-.125 1.21-.373 1.656a3.033 3.033 0 0 1-1.012 1.085 4.38 4.38 0 0 1-1.487.596c-.566.12-1.163.18-1.79.18a9.916 9.916 0 0 1-1.84-.164 5.544 5.544 0 0 1-1.512-.493v-2.63a5.033 5.033 0 0 0 3.237 1.2c.333 0 .624-.03.872-.09.249-.06.456-.144.623-.25.166-.108.29-.234.373-.38a1.023 1.023 0 0 0-.074-1.089 2.12 2.12 0 0 0-.537-.5 5.597 5.597 0 0 0-.807-.444 27.72 27.72 0 0 0-1.007-.436c-.918-.383-1.602-.852-2.053-1.405-.45-.553-.676-1.222-.676-2.005 0-.614.123-1.141.369-1.582.246-.441.58-.804 1.004-1.089a4.494 4.494 0 0 1 1.47-.629 7.536 7.536 0 0 1 1.77-.201zm-15.113.188h9.563v2.166H9.506v9.646H6.789v-9.646H3.375z" fill="currentColor" /></svg>`,children:(0,n.jsxs)(t.code,{children:[(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`import`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` { Component, inject, OnInit } `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`from`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:` "@angular/core"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`;`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`import`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` { UserSettingsStore } `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`from`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:` "@sinequa/atomic-angular"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`;`})]}),`
`,(0,n.jsx)(t.span,{className:`line`}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`@`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:`Component`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`({`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`  selector: `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`"app-root"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`,`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`  template: `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:"`<p>{{ userSettings.language() }}</p>`"}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`,`})]}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`})`})}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`export`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:` class`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:` AppComponent`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:` implements`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:` OnInit`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` {`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`  protected`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:` readonly`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#E36209`,"--shiki-dark":`#FFAB70`},children:` userSettings`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:` =`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:` inject`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`(UserSettingsStore);`})]}),`
`,(0,n.jsx)(t.span,{className:`line`}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`  async`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:` ngOnInit`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`() {`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`    await`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#005CC5`,"--shiki-dark":`#79B8FF`},children:` this`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`.userSettings.`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:`initialize`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`();`})]}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`  }`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`}`})})]})})})})}),`
`,(0,n.jsxs)(t.p,{children:[`Every mutation method (`,(0,n.jsx)(t.code,{children:`bookmark()`}),`, `,(0,n.jsx)(t.code,{children:`createAlert()`}),`, `,(0,n.jsx)(t.code,{children:`updateLanguage()`}),`, …) both patches the store and
persists the change to the backend API in the same call — there is no separate "save" step, and a signal read
anywhere in the app reflects the change immediately.`]}),`
`,(0,n.jsx)(t.h2,{id:`options`,children:`Options`}),`
`,(0,n.jsx)(u,{type:{"initialize()":{type:`(): Promise<void>`,description:`Fetches user settings from the backend and patches the store. Call once, typically at bootstrap.`},"reset()":{type:`(): Promise<void>`,description:`Resets the store to its initial (empty) state.`},"bookmark(article, queryName?)":{type:`(article: Article, queryName?: string): Promise<void>`,description:`Adds an article to bookmarks, if not already bookmarked.`},"unbookmark(id)":{type:`(id: string): Promise<void>`},"isBookmarked(article)":{type:`(article: Partial<Article>): boolean`},"toggleBookmark(article)":{type:`(article: Article): Promise<void>`},"addCurrentSearch(queryParams)":{type:`(queryParams: QueryParams): Promise<void>`,description:`Adds the current search to recent searches.`},"deleteRecentSearch(index)":{type:`(index: number): Promise<void>`},"updateSavedSearches(list)":{type:`(list: UserSettings['savedSearches']): Promise<void>`,description:"Replaces the saved searches (audited as SavedQuery_Add, with the first saved search name in `savedQuery`)."},"deleteSavedSearch(index)":{type:`(index: number): Promise<void>`,description:"Deletes a saved search by its index (audited as SavedQuery_Delete, with the saved search name in `query`, like VanillaSearch)."},"createBasket(basket)":{type:`(basket: Basket): Promise<boolean>`},"updateBasket(basket, index)":{type:`(basket: Basket, index: number): Promise<void>`},"addToBasket(name, ids)":{type:`(name: string, ids: string | string[]): Promise<void>`},"removeFromBasket(name, ids)":{type:`(name: string, ids: string | string[]): Promise<void>`,description:`Takes the ids out of the collection (audited as Basket_RemoveDoc). Used by the detail of the collections manager.`},"deleteBasket(index)":{type:`(index: number): Promise<void>`},"createAlert(alert)":{type:`(alert: Alert): Promise<void>`},"updateAlert(alert, index)":{type:`(alert: Alert, index: number): Promise<void>`},"deleteAlert(index)":{type:`(index: number): Promise<void>`},"updateLanguage(language)":{type:`(language: UserSettings['language']): Promise<void>`,description:`Also applied through Transloco by the callers that expose a language picker — see User profile.`},"updateAssistantSettings(settings)":{type:`(settings: UserSettings['assistants']): Promise<void>`},"updateAssistantCollapsed(collapsed)":{type:`(collapsed: UserSettings['collapseAssistant']): Promise<void>`}}}),`
`,(0,n.jsxs)(t.p,{children:[`Every mutator that logs activity also accepts an optional `,(0,n.jsx)(t.code,{children:`auditEvents`}),` parameter, forwarded to the audit
interceptor.`]}),`
`,(0,n.jsx)(t.h2,{id:`pitfalls`,children:`Pitfalls`}),`
`,(0,n.jsx)(i,{children:(0,n.jsx)(r,{title:`A newly-created basket or alert doesn't show up until a manual refresh`,children:(0,n.jsxs)(t.p,{children:[`It should not need one — every mutation both patches the store and awaits the backend `,(0,n.jsx)(t.code,{children:`PATCH`}),`. If a UI reads a
`,(0,n.jsx)(t.strong,{children:`different`}),` signal store than the one just mutated (a component-local copy, or a stale `,(0,n.jsx)(t.code,{children:`getState()`}),` snapshot
taken before the `,(0,n.jsx)(t.code,{children:`await`}),`), it will not see the update. Read the mutated slice directly off `,(0,n.jsx)(t.code,{children:`UserSettingsStore`}),`.`]})})}),`
`,(0,n.jsx)(t.h2,{id:`whats-next`,children:`What's next`}),`
`,(0,n.jsx)(o,{children:(0,n.jsx)(a,{title:`User profile`,href:`/atomic-angular/reference/user-profile`,children:(0,n.jsx)(t.p,{children:`The current user's profile data, editable one property at a time.`})})})]})}function c(e={}){let{wrapper:t}=e.components||{};return t?(0,n.jsx)(t,{...e,children:(0,n.jsx)(s,{...e})}):s(e)}function l(e,t){throw Error(`Expected `+(t?`component`:`object`)+" `"+e+"` to be defined: you likely forgot to import, pass, or provide it.")}export{i as _markdown,c as default,r as frontmatter,a as structuredData,o as toc};