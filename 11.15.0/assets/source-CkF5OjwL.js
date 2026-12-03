import{r as e}from"./rolldown-runtime-XKyaHtl9.js";import{t}from"./jsx-runtime-LKYXHABd.js";var n=e(t()),r={title:`Tabs and Internationalization`},i=`

# Updating Tab Internationalization [#updating-tab-internationalization]

In this chapter, you will learn about tabs and internationalization in Mint.

## Tabs [#tabs]

Tabs distribute results where each tab uses metadata from the same column in the structured part of the Sinequa index.

In the Sinequa administration interface, they are configured in the **Mint Query Web Service**.

<p align="center">
  <img src="/img/tutorial/050_tabs-international/tabs_queryws.png" width="90%" alt="Default Tabs in Query Web Service" />
</p>

<Callout type="info">
  This exercise will use the Sinequa demo server, which has three tabs configured based on the available collections: **All**, **Wikipedia**, and **Sinequa**.

  <p align="center">
    <img src="/img/tutorial/050_tabs-international/mint_training_query_tabs.png" width="90%" alt="Default Tabs in Query Web Service" />
  </p>

  If you are using your own Sinequa instance, you will need to adjust this exercise to use the tabs you have defined in the **Mint Query Web Service**,
</Callout>

## Internationalization [#internationalization]

Out-of-the-box, Mint is configured for English and French. Users can select their language of choice. To do so, click the **Person** in the upper right corner, go to **Select languge**, and choose your preferred language.

<p align="center">
  <img src="/img/tutorial/050_tabs-international/language_selection.png" width="50%" alt="Language Selection" />
</p>

The labels in the Mint application can be internationalized to display in different languages. While Mint initially includes *English* and *French*, other languages can be added as well, which will be explored later in this tutorial

In **src** > **assets** > **i18n**, there are multiple folders that include **en.json** and **fr.json** files.

In these files are objects with key / value pairs (with the values being strings).

The objects and keys are the same in the en.json and fr.json files, but the string values are translated into the specific language.

These objects and keys are referenced in the web services and in the Mint application code instead of hard coding string values throughout the Mint application.

For example, in the **Mint Query Web Service** on the Sinequa demo server, the tabs are defined as:

<p align="center">
  <img src="/img/tutorial/050_tabs-international/mint_training_query_tabs.png" width="90%" alt="Default Tabs in Query Web Service" />
</p>

Notice the **Tab title** field includes the following values:

\`\`\`
tab.all
tab.docs
tab.wiki
\`\`\`

These are the keys that need to be modified in the **en.json** and **fr.json** found in the root of the i18n folder so that the tab labels are internationalized and can be easily changed from one language to another by the end user.

Because they are not currently configured correctly in the Mint application, the object.key references are displayed as the tab labels instead of string values:

<p align="center">
  <img src="/img/tutorial/050_tabs-international/tabs_notinternational.png" width="80%" alt="Default Tabs in Query Web Service" />
</p>

<Callout type="info">
  In the **Vanilla Search** sample application, you were required to use the syntax: \`msg#object.key\`. This is *NOT* required in Mint.
</Callout>

## Updating the Language Dictionaries [#updating-the-language-dictionaries]

1. In your Mint workspace, navigate to **src** > **assets** > **i18n**.

2. Open the **en.json** file found in the root of i18n.

Notice the list of objects and keys.

<p align="center">
  <img src="/img/tutorial/050_tabs-international/en_json_keys_1.png" width="30%" alt="English JSON File" />
</p>

3. Modify the following keys:

\`\`\`
  "tab":{
  "all": "All Results",
  "wiki": "Wikipedia",
  "docs": "Sinequa"
  },
\`\`\`

4. Open the **fr.json** file.

5. Modify the following keys:

\`\`\`
  "tab":{
  "all": "Tous les Résultats",
  "wiki": "Wikipédia",
  "docs": "Sinequa"
  },
\`\`\`

6. Save your changes.

<Callout type="info">
  If you followed the [Connecting to Sinequa tutorial](/mint/tutorial/connection), Mint should recompile automatically. If not, execute the \`npm run start\` command in the terminal.
</Callout>

7. Go to your Mint application and search for **technology**.

<p align="center">
  <img src="/img/tutorial/050_tabs-international/tabs_updated.png" width="90%" alt="Tabs with Labels" />
</p>

You should now see string values for the tab labels.

## Adding a New Language [#adding-a-new-language]

In this section, you will add German as a third language.

<Callout type="info">
  You will only internationalize select labels in Mint. Feel free to translate the values for the additional keys into German as well.
</Callout>

1. In your Mint workspace, go to **src** > **assets** > **i18n**.

2. Create a new file named **de.json**.

   You would then translate the string values into the appropriate language and those values in the new JSON file.

3. Copy the following, and paste it into the **de.json** file:

   \`\`\`
    {
    "tab":{
    	"all": "Alle Ergebnisse",
    	"wiki": "Wikipedia",
    	"docs": "Sinequa"
    	}
    }
   \`\`\`

4. Go to **src** > **app**, and open the **app.config.ts** file.

5. Scroll down to the \`provideTransloco()\` method.

<p align="center">
  <img src="/img/tutorial/050_tabs-international/provideTransloco.png" width="60%" alt="provideTransloco Method" />
</p>

<Callout type="info">
  Transloco is an Angular i18n library that lets you translate content into different languages and switch between them easily in runtime. The \`provideTransloco\` method defines the information needed to translate the labels in Mint to different languages.
</Callout>

6. In the \`provideTransloco()\` method, find the \`availableLangs\` property, and edit it as follows:

\`availableLangs: ['en', 'fr', 'de']\`

7. Go to **src** > **app** > **components** > **user-menu** and open the **user-menu.html** file.

8. Find the following code block:

\`\`\`
 <MenuContent position="bottom-start" class="min-w-fit">
    <menu position="left-start" className="dropdown-content max-w-40">
      <menuitem>
        <span class="grow">{{ 'userMenu.selectLanguage' | transloco }}</span>
        <ChevronRight class="size-4" />
      </menuitem>

      <MenuContent position="left-start" class="max-w-40">
        <menuitem (click)="changeLanguage('en')" class="justify-between">
          <span>{{ 'userMenu.english' | transloco }}</span>
          <FlagEnglish class="size-4" />
        </menuitem>

        <menuitem (click)="changeLanguage('fr')" class="justify-between">
          <span>{{ 'userMenu.french' | transloco }}</span>
          <FlagFrench class="size-4" />
        </menuitem>
      </MenuContent>
    </menu>
\`\`\`

<Callout type="info">
  This displays the **Select language** menu item as well as the language options that will be available for the end user.
</Callout>

9. Below the **menutitem** that adds the *French* language, add the following code block:

\`\`\`
<menuitem (click)="changeLanguage('de')" class="justify-between">
<span>{{ 'userMenu.german' | transloco }}</span>
</menuitem>
\`\`\`

This action adds **German** to the **Select language** option in the user menu.

<Callout type="info">
  In the Select language menu, the German flag will not be displayed as it is beyond the scope of this tutorial.

  If you wanted to include a German flag, you could use [Font Awesome icons](https://fontawesome.com/icons).

  The English and French flag icons are configured as components found in **node\\_modules*&#x2A; > **@sinequa** > **ui** > **components** > **icons**.
</Callout>

10. Go to **sba-mint** > **transloco.config.ts**.

11. In the **const config: TranslocoGlobalConfig*&#x2A;, add &#x2A;'de'* to the *langs* array.

12. Go to **src** > **assets** > **i18n** > **user-menu**.

This folder contains two JSON files specific to the internationalization of the user menu.

13. Open the **en.json** file and add the following key:

\`\`\`
"german": "German",
\`\`\`

14. Open the **fr.json** file and add the following key:

\`\`\`
"german": "Allemande",
\`\`\`

15. Create a new file in the user-menu folder name **de.json** and add the following:

\`\`\`
	{
	  "aboutSinequa": "Über Sinequa",
	  "administration": "Verwaltung",
	  "contactAdmin": "Administrator kontaktieren",
	  "english": "Englisch",
	  "french": "Franzose",
	  "german": "Deutsch",
	  "overrideUser": "Benutzer überschreiben",
	  "resetUserSettings": "Benutzereinstellungen zurücksetzen",
	  "revertOverride": "Außerkraftsetzungsbenutzer zurücksetzen",
	  "selectLanguage": "Sprache auswählen",
	  "help": "Help"
	}
\`\`\`

<Callout type="info">
  All keys in German were translated using an automatic translation tool. Please excuse any errors.
</Callout>

16. For each folder in **i18n**, create a copy of the **en.json file** and rename the copy **de.json**.

<p align="center">
  <img src="/img/tutorial/050_tabs-international/i18n_folder_de.png" width="30%" alt="de.json files in various i18n subfolders" />
</p>

<Callout type="info">
  Here you are simply creating copies of the en.json files and renaming them de.json to simplify this tutorial. Without German versions of these files, an error will occur in Mint, and the German language will not be available.

  Feel free to translate the values for the additional keys into German as well.
</Callout>

17. Save your changes.

<Callout type="info">
  If you followed the [Connecting to Sinequa tutorial](/mint/tutorial/connection), Mint should recompile automatically. If not, run the \`npm run start\` command in the terminal.
</Callout>

18. Go to your Mint application and search for **technology**.

19. Click on the person icon in the top right to access the user menu and click **Select language**.

<p align="center">
  <img src="/img/tutorial/050_tabs-international/language_selection_add_german.png" width="50%" alt="Language Selection including German" />
</p>

You should now see **German** as an option under **Select language**.

20. Select **German**.

<p align="center">
  <img src="/img/tutorial/050_tabs-international/tabs_german.png" width="100%" alt="Tabs in German" />
</p>

The tabs should (and a few other labels) will be displayed in German.

<Callout type="info">
  This tutorial only introduces the concept of internationalization. Additional keys would need to be translated into German for the other labels in Mint to be displayed appropriately.
</Callout>
`,a={contents:[{heading:`updating-tab-internationalization`,content:`In this chapter, you will learn about tabs and internationalization in Mint.`},{heading:`tabs`,content:`Tabs distribute results where each tab uses metadata from the same column in the structured part of the Sinequa index.`},{heading:`tabs`,content:`In the Sinequa administration interface, they are configured in the **Mint Query Web Service**.`},{heading:`tabs`,content:`This exercise will use the Sinequa demo server, which has three tabs configured based on the available collections: **All**, **Wikipedia**, and **Sinequa**.`},{heading:`tabs`,content:`If you are using your own Sinequa instance, you will need to adjust this exercise to use the tabs you have defined in the **Mint Query Web Service**,`},{heading:`internationalization`,content:`Out-of-the-box, Mint is configured for English and French. Users can select their language of choice. To do so, click the **Person** in the upper right corner, go to **Select languge**, and choose your preferred language.`},{heading:`internationalization`,content:`The labels in the Mint application can be internationalized to display in different languages. While Mint initially includes *English* and *French*, other languages can be added as well, which will be explored later in this tutorial`},{heading:`internationalization`,content:`In **src** > **assets** > **i18n**, there are multiple folders that include **en.json** and **fr.json** files.`},{heading:`internationalization`,content:`In these files are objects with key / value pairs (with the values being strings).`},{heading:`internationalization`,content:`The objects and keys are the same in the en.json and fr.json files, but the string values are translated into the specific language.`},{heading:`internationalization`,content:`These objects and keys are referenced in the web services and in the Mint application code instead of hard coding string values throughout the Mint application.`},{heading:`internationalization`,content:`For example, in the **Mint Query Web Service** on the Sinequa demo server, the tabs are defined as:`},{heading:`internationalization`,content:`Notice the **Tab title** field includes the following values:`},{heading:`internationalization`,content:`These are the keys that need to be modified in the **en.json** and **fr.json** found in the root of the i18n folder so that the tab labels are internationalized and can be easily changed from one language to another by the end user.`},{heading:`internationalization`,content:`Because they are not currently configured correctly in the Mint application, the object.key references are displayed as the tab labels instead of string values:`},{heading:`internationalization`,content:"In the **Vanilla Search** sample application, you were required to use the syntax: `msg#object.key`. This is *NOT* required in Mint."},{heading:`updating-the-language-dictionaries`,content:`In your Mint workspace, navigate to **src** > **assets** > **i18n**.`},{heading:`updating-the-language-dictionaries`,content:`Open the **en.json** file found in the root of i18n.`},{heading:`updating-the-language-dictionaries`,content:`Notice the list of objects and keys.`},{heading:`updating-the-language-dictionaries`,content:`Modify the following keys:`},{heading:`updating-the-language-dictionaries`,content:`Open the **fr.json** file.`},{heading:`updating-the-language-dictionaries`,content:`Modify the following keys:`},{heading:`updating-the-language-dictionaries`,content:`Save your changes.`},{heading:`updating-the-language-dictionaries`,content:"If you followed the Connecting to Sinequa tutorial, Mint should recompile automatically. If not, execute the `npm run start` command in the terminal."},{heading:`updating-the-language-dictionaries`,content:`Go to your Mint application and search for **technology**.`},{heading:`updating-the-language-dictionaries`,content:`You should now see string values for the tab labels.`},{heading:`adding-a-new-language`,content:`In this section, you will add German as a third language.`},{heading:`adding-a-new-language`,content:`You will only internationalize select labels in Mint. Feel free to translate the values for the additional keys into German as well.`},{heading:`adding-a-new-language`,content:`In your Mint workspace, go to **src** > **assets** > **i18n**.`},{heading:`adding-a-new-language`,content:`Create a new file named **de.json**.`},{heading:`adding-a-new-language`,content:`You would then translate the string values into the appropriate language and those values in the new JSON file.`},{heading:`adding-a-new-language`,content:`Copy the following, and paste it into the **de.json** file:`},{heading:`adding-a-new-language`,content:`Go to **src** > **app**, and open the **app.config.ts** file.`},{heading:`adding-a-new-language`,content:"Scroll down to the `provideTransloco()` method."},{heading:`adding-a-new-language`,content:"Transloco is an Angular i18n library that lets you translate content into different languages and switch between them easily in runtime. The `provideTransloco` method defines the information needed to translate the labels in Mint to different languages."},{heading:`adding-a-new-language`,content:"In the `provideTransloco()` method, find the `availableLangs` property, and edit it as follows:"},{heading:`adding-a-new-language`,content:"`availableLangs: ['en', 'fr', 'de']`"},{heading:`adding-a-new-language`,content:`Go to **src** > **app** > **components** > **user-menu** and open the **user-menu.html** file.`},{heading:`adding-a-new-language`,content:`Find the following code block:`},{heading:`adding-a-new-language`,content:`This displays the **Select language** menu item as well as the language options that will be available for the end user.`},{heading:`adding-a-new-language`,content:`Below the **menutitem** that adds the *French* language, add the following code block:`},{heading:`adding-a-new-language`,content:`This action adds **German** to the **Select language** option in the user menu.`},{heading:`adding-a-new-language`,content:`In the Select language menu, the German flag will not be displayed as it is beyond the scope of this tutorial.`},{heading:`adding-a-new-language`,content:`If you wanted to include a German flag, you could use Font Awesome icons.`},{heading:`adding-a-new-language`,content:`The English and French flag icons are configured as components found in **node\\_modules*&#x2A; > **@sinequa** > **ui** > **components** > **icons**.`},{heading:`adding-a-new-language`,content:`Go to **sba-mint** > **transloco.config.ts**.`},{heading:`adding-a-new-language`,content:`In the **const config: TranslocoGlobalConfig*&#x2A;, add &#x2A;'de'* to the *langs* array.`},{heading:`adding-a-new-language`,content:`Go to **src** > **assets** > **i18n** > **user-menu**.`},{heading:`adding-a-new-language`,content:`This folder contains two JSON files specific to the internationalization of the user menu.`},{heading:`adding-a-new-language`,content:`Open the **en.json** file and add the following key:`},{heading:`adding-a-new-language`,content:`Open the **fr.json** file and add the following key:`},{heading:`adding-a-new-language`,content:`Create a new file in the user-menu folder name **de.json** and add the following:`},{heading:`adding-a-new-language`,content:`All keys in German were translated using an automatic translation tool. Please excuse any errors.`},{heading:`adding-a-new-language`,content:`For each folder in **i18n**, create a copy of the **en.json file** and rename the copy **de.json**.`},{heading:`adding-a-new-language`,content:`Here you are simply creating copies of the en.json files and renaming them de.json to simplify this tutorial. Without German versions of these files, an error will occur in Mint, and the German language will not be available.`},{heading:`adding-a-new-language`,content:`Feel free to translate the values for the additional keys into German as well.`},{heading:`adding-a-new-language`,content:`Save your changes.`},{heading:`adding-a-new-language`,content:"If you followed the Connecting to Sinequa tutorial, Mint should recompile automatically. If not, run the `npm run start` command in the terminal."},{heading:`adding-a-new-language`,content:`Go to your Mint application and search for **technology**.`},{heading:`adding-a-new-language`,content:`Click on the person icon in the top right to access the user menu and click **Select language**.`},{heading:`adding-a-new-language`,content:`You should now see **German** as an option under **Select language**.`},{heading:`adding-a-new-language`,content:`Select **German**.`},{heading:`adding-a-new-language`,content:`The tabs should (and a few other labels) will be displayed in German.`},{heading:`adding-a-new-language`,content:`This tutorial only introduces the concept of internationalization. Additional keys would need to be translated into German for the other labels in Mint to be displayed appropriately.`}],headings:[{id:`updating-tab-internationalization`,content:`Updating Tab Internationalization`},{id:`tabs`,content:`Tabs`},{id:`internationalization`,content:`Internationalization`},{id:`updating-the-language-dictionaries`,content:`Updating the Language Dictionaries`},{id:`adding-a-new-language`,content:`Adding a New Language`}]},o=[{depth:1,url:`#updating-tab-internationalization`,title:(0,n.jsx)(n.Fragment,{children:`Updating Tab Internationalization`})},{depth:2,url:`#tabs`,title:(0,n.jsx)(n.Fragment,{children:`Tabs`})},{depth:2,url:`#internationalization`,title:(0,n.jsx)(n.Fragment,{children:`Internationalization`})},{depth:2,url:`#updating-the-language-dictionaries`,title:(0,n.jsx)(n.Fragment,{children:`Updating the Language Dictionaries`})},{depth:2,url:`#adding-a-new-language`,title:(0,n.jsx)(n.Fragment,{children:`Adding a New Language`})}];function s(e){let t={a:`a`,code:`code`,em:`em`,h1:`h1`,h2:`h2`,li:`li`,ol:`ol`,p:`p`,pre:`pre`,span:`span`,strong:`strong`,...e.components},{Callout:r}=t;return r||l(`Callout`,!0),(0,n.jsxs)(n.Fragment,{children:[(0,n.jsx)(t.h1,{id:`updating-tab-internationalization`,children:`Updating Tab Internationalization`}),`
`,(0,n.jsx)(t.p,{children:`In this chapter, you will learn about tabs and internationalization in Mint.`}),`
`,(0,n.jsx)(t.h2,{id:`tabs`,children:`Tabs`}),`
`,(0,n.jsx)(t.p,{children:`Tabs distribute results where each tab uses metadata from the same column in the structured part of the Sinequa index.`}),`
`,(0,n.jsxs)(t.p,{children:[`In the Sinequa administration interface, they are configured in the `,(0,n.jsx)(t.strong,{children:`Mint Query Web Service`}),`.`]}),`
`,(0,n.jsx)(`p`,{align:`center`,children:(0,n.jsx)(`img`,{src:`/img/tutorial/050_tabs-international/tabs_queryws.png`,width:`90%`,alt:`Default Tabs in Query Web Service`})}),`
`,(0,n.jsxs)(r,{type:`info`,children:[(0,n.jsxs)(t.p,{children:[`This exercise will use the Sinequa demo server, which has three tabs configured based on the available collections: `,(0,n.jsx)(t.strong,{children:`All`}),`, `,(0,n.jsx)(t.strong,{children:`Wikipedia`}),`, and `,(0,n.jsx)(t.strong,{children:`Sinequa`}),`.`]}),(0,n.jsx)(`p`,{align:`center`,children:(0,n.jsx)(`img`,{src:`/img/tutorial/050_tabs-international/mint_training_query_tabs.png`,width:`90%`,alt:`Default Tabs in Query Web Service`})}),(0,n.jsxs)(t.p,{children:[`If you are using your own Sinequa instance, you will need to adjust this exercise to use the tabs you have defined in the `,(0,n.jsx)(t.strong,{children:`Mint Query Web Service`}),`,`]})]}),`
`,(0,n.jsx)(t.h2,{id:`internationalization`,children:`Internationalization`}),`
`,(0,n.jsxs)(t.p,{children:[`Out-of-the-box, Mint is configured for English and French. Users can select their language of choice. To do so, click the `,(0,n.jsx)(t.strong,{children:`Person`}),` in the upper right corner, go to `,(0,n.jsx)(t.strong,{children:`Select languge`}),`, and choose your preferred language.`]}),`
`,(0,n.jsx)(`p`,{align:`center`,children:(0,n.jsx)(`img`,{src:`/img/tutorial/050_tabs-international/language_selection.png`,width:`50%`,alt:`Language Selection`})}),`
`,(0,n.jsxs)(t.p,{children:[`The labels in the Mint application can be internationalized to display in different languages. While Mint initially includes `,(0,n.jsx)(t.em,{children:`English`}),` and `,(0,n.jsx)(t.em,{children:`French`}),`, other languages can be added as well, which will be explored later in this tutorial`]}),`
`,(0,n.jsxs)(t.p,{children:[`In `,(0,n.jsx)(t.strong,{children:`src`}),` > `,(0,n.jsx)(t.strong,{children:`assets`}),` > `,(0,n.jsx)(t.strong,{children:`i18n`}),`, there are multiple folders that include `,(0,n.jsx)(t.strong,{children:`en.json`}),` and `,(0,n.jsx)(t.strong,{children:`fr.json`}),` files.`]}),`
`,(0,n.jsx)(t.p,{children:`In these files are objects with key / value pairs (with the values being strings).`}),`
`,(0,n.jsx)(t.p,{children:`The objects and keys are the same in the en.json and fr.json files, but the string values are translated into the specific language.`}),`
`,(0,n.jsx)(t.p,{children:`These objects and keys are referenced in the web services and in the Mint application code instead of hard coding string values throughout the Mint application.`}),`
`,(0,n.jsxs)(t.p,{children:[`For example, in the `,(0,n.jsx)(t.strong,{children:`Mint Query Web Service`}),` on the Sinequa demo server, the tabs are defined as:`]}),`
`,(0,n.jsx)(`p`,{align:`center`,children:(0,n.jsx)(`img`,{src:`/img/tutorial/050_tabs-international/mint_training_query_tabs.png`,width:`90%`,alt:`Default Tabs in Query Web Service`})}),`
`,(0,n.jsxs)(t.p,{children:[`Notice the `,(0,n.jsx)(t.strong,{children:`Tab title`}),` field includes the following values:`]}),`
`,(0,n.jsx)(n.Fragment,{children:(0,n.jsx)(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-light":`#24292e`,"--shiki-dark":`#e1e4e8`,"--shiki-light-bg":`#fff`,"--shiki-dark-bg":`#24292e`},tabIndex:`0`,icon:`<svg viewBox="0 0 24 24"><path d="M 6,1 C 4.354992,1 3,2.354992 3,4 v 16 c 0,1.645008 1.354992,3 3,3 h 12 c 1.645008,0 3,-1.354992 3,-3 V 8 7 A 1.0001,1.0001 0 0 0 20.707031,6.2929687 l -5,-5 A 1.0001,1.0001 0 0 0 15,1 h -1 z m 0,2 h 7 v 3 c 0,1.645008 1.354992,3 3,3 h 3 v 11 c 0,0.564129 -0.435871,1 -1,1 H 6 C 5.4358712,21 5,20.564129 5,20 V 4 C 5,3.4358712 5.4358712,3 6,3 Z M 15,3.4140625 18.585937,7 H 16 C 15.435871,7 15,6.5641288 15,6 Z" fill="currentColor" /></svg>`,children:(0,n.jsxs)(t.code,{children:[(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{children:`tab.all`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{children:`tab.docs`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{children:`tab.wiki`})})]})})}),`
`,(0,n.jsxs)(t.p,{children:[`These are the keys that need to be modified in the `,(0,n.jsx)(t.strong,{children:`en.json`}),` and `,(0,n.jsx)(t.strong,{children:`fr.json`}),` found in the root of the i18n folder so that the tab labels are internationalized and can be easily changed from one language to another by the end user.`]}),`
`,(0,n.jsx)(t.p,{children:`Because they are not currently configured correctly in the Mint application, the object.key references are displayed as the tab labels instead of string values:`}),`
`,(0,n.jsx)(`p`,{align:`center`,children:(0,n.jsx)(`img`,{src:`/img/tutorial/050_tabs-international/tabs_notinternational.png`,width:`80%`,alt:`Default Tabs in Query Web Service`})}),`
`,(0,n.jsx)(r,{type:`info`,children:(0,n.jsxs)(t.p,{children:[`In the `,(0,n.jsx)(t.strong,{children:`Vanilla Search`}),` sample application, you were required to use the syntax: `,(0,n.jsx)(t.code,{children:`msg#object.key`}),`. This is `,(0,n.jsx)(t.em,{children:`NOT`}),` required in Mint.`]})}),`
`,(0,n.jsx)(t.h2,{id:`updating-the-language-dictionaries`,children:`Updating the Language Dictionaries`}),`
`,(0,n.jsxs)(t.ol,{children:[`
`,(0,n.jsxs)(t.li,{children:[`
`,(0,n.jsxs)(t.p,{children:[`In your Mint workspace, navigate to `,(0,n.jsx)(t.strong,{children:`src`}),` > `,(0,n.jsx)(t.strong,{children:`assets`}),` > `,(0,n.jsx)(t.strong,{children:`i18n`}),`.`]}),`
`]}),`
`,(0,n.jsxs)(t.li,{children:[`
`,(0,n.jsxs)(t.p,{children:[`Open the `,(0,n.jsx)(t.strong,{children:`en.json`}),` file found in the root of i18n.`]}),`
`]}),`
`]}),`
`,(0,n.jsx)(t.p,{children:`Notice the list of objects and keys.`}),`
`,(0,n.jsx)(`p`,{align:`center`,children:(0,n.jsx)(`img`,{src:`/img/tutorial/050_tabs-international/en_json_keys_1.png`,width:`30%`,alt:`English JSON File`})}),`
`,(0,n.jsxs)(t.ol,{start:`3`,children:[`
`,(0,n.jsx)(t.li,{children:`Modify the following keys:`}),`
`]}),`
`,(0,n.jsx)(n.Fragment,{children:(0,n.jsx)(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-light":`#24292e`,"--shiki-dark":`#e1e4e8`,"--shiki-light-bg":`#fff`,"--shiki-dark-bg":`#24292e`},tabIndex:`0`,icon:`<svg viewBox="0 0 24 24"><path d="M 6,1 C 4.354992,1 3,2.354992 3,4 v 16 c 0,1.645008 1.354992,3 3,3 h 12 c 1.645008,0 3,-1.354992 3,-3 V 8 7 A 1.0001,1.0001 0 0 0 20.707031,6.2929687 l -5,-5 A 1.0001,1.0001 0 0 0 15,1 h -1 z m 0,2 h 7 v 3 c 0,1.645008 1.354992,3 3,3 h 3 v 11 c 0,0.564129 -0.435871,1 -1,1 H 6 C 5.4358712,21 5,20.564129 5,20 V 4 C 5,3.4358712 5.4358712,3 6,3 Z M 15,3.4140625 18.585937,7 H 16 C 15.435871,7 15,6.5641288 15,6 Z" fill="currentColor" /></svg>`,children:(0,n.jsxs)(t.code,{children:[(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{children:`  "tab":{`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{children:`  "all": "All Results",`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{children:`  "wiki": "Wikipedia",`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{children:`  "docs": "Sinequa"`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{children:`  },`})})]})})}),`
`,(0,n.jsxs)(t.ol,{start:`4`,children:[`
`,(0,n.jsxs)(t.li,{children:[`
`,(0,n.jsxs)(t.p,{children:[`Open the `,(0,n.jsx)(t.strong,{children:`fr.json`}),` file.`]}),`
`]}),`
`,(0,n.jsxs)(t.li,{children:[`
`,(0,n.jsx)(t.p,{children:`Modify the following keys:`}),`
`]}),`
`]}),`
`,(0,n.jsx)(n.Fragment,{children:(0,n.jsx)(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-light":`#24292e`,"--shiki-dark":`#e1e4e8`,"--shiki-light-bg":`#fff`,"--shiki-dark-bg":`#24292e`},tabIndex:`0`,icon:`<svg viewBox="0 0 24 24"><path d="M 6,1 C 4.354992,1 3,2.354992 3,4 v 16 c 0,1.645008 1.354992,3 3,3 h 12 c 1.645008,0 3,-1.354992 3,-3 V 8 7 A 1.0001,1.0001 0 0 0 20.707031,6.2929687 l -5,-5 A 1.0001,1.0001 0 0 0 15,1 h -1 z m 0,2 h 7 v 3 c 0,1.645008 1.354992,3 3,3 h 3 v 11 c 0,0.564129 -0.435871,1 -1,1 H 6 C 5.4358712,21 5,20.564129 5,20 V 4 C 5,3.4358712 5.4358712,3 6,3 Z M 15,3.4140625 18.585937,7 H 16 C 15.435871,7 15,6.5641288 15,6 Z" fill="currentColor" /></svg>`,children:(0,n.jsxs)(t.code,{children:[(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{children:`  "tab":{`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{children:`  "all": "Tous les Résultats",`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{children:`  "wiki": "Wikipédia",`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{children:`  "docs": "Sinequa"`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{children:`  },`})})]})})}),`
`,(0,n.jsxs)(t.ol,{start:`6`,children:[`
`,(0,n.jsx)(t.li,{children:`Save your changes.`}),`
`]}),`
`,(0,n.jsx)(r,{type:`info`,children:(0,n.jsxs)(t.p,{children:[`If you followed the `,(0,n.jsx)(t.a,{href:`/mint/tutorial/connection`,children:`Connecting to Sinequa tutorial`}),`, Mint should recompile automatically. If not, execute the `,(0,n.jsx)(t.code,{children:`npm run start`}),` command in the terminal.`]})}),`
`,(0,n.jsxs)(t.ol,{start:`7`,children:[`
`,(0,n.jsxs)(t.li,{children:[`Go to your Mint application and search for `,(0,n.jsx)(t.strong,{children:`technology`}),`.`]}),`
`]}),`
`,(0,n.jsx)(`p`,{align:`center`,children:(0,n.jsx)(`img`,{src:`/img/tutorial/050_tabs-international/tabs_updated.png`,width:`90%`,alt:`Tabs with Labels`})}),`
`,(0,n.jsx)(t.p,{children:`You should now see string values for the tab labels.`}),`
`,(0,n.jsx)(t.h2,{id:`adding-a-new-language`,children:`Adding a New Language`}),`
`,(0,n.jsx)(t.p,{children:`In this section, you will add German as a third language.`}),`
`,(0,n.jsx)(r,{type:`info`,children:(0,n.jsx)(t.p,{children:`You will only internationalize select labels in Mint. Feel free to translate the values for the additional keys into German as well.`})}),`
`,(0,n.jsxs)(t.ol,{children:[`
`,(0,n.jsxs)(t.li,{children:[`
`,(0,n.jsxs)(t.p,{children:[`In your Mint workspace, go to `,(0,n.jsx)(t.strong,{children:`src`}),` > `,(0,n.jsx)(t.strong,{children:`assets`}),` > `,(0,n.jsx)(t.strong,{children:`i18n`}),`.`]}),`
`]}),`
`,(0,n.jsxs)(t.li,{children:[`
`,(0,n.jsxs)(t.p,{children:[`Create a new file named `,(0,n.jsx)(t.strong,{children:`de.json`}),`.`]}),`
`,(0,n.jsx)(t.p,{children:`You would then translate the string values into the appropriate language and those values in the new JSON file.`}),`
`]}),`
`,(0,n.jsxs)(t.li,{children:[`
`,(0,n.jsxs)(t.p,{children:[`Copy the following, and paste it into the `,(0,n.jsx)(t.strong,{children:`de.json`}),` file:`]}),`
`,(0,n.jsx)(n.Fragment,{children:(0,n.jsx)(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-light":`#24292e`,"--shiki-dark":`#e1e4e8`,"--shiki-light-bg":`#fff`,"--shiki-dark-bg":`#24292e`},tabIndex:`0`,icon:`<svg viewBox="0 0 24 24"><path d="M 6,1 C 4.354992,1 3,2.354992 3,4 v 16 c 0,1.645008 1.354992,3 3,3 h 12 c 1.645008,0 3,-1.354992 3,-3 V 8 7 A 1.0001,1.0001 0 0 0 20.707031,6.2929687 l -5,-5 A 1.0001,1.0001 0 0 0 15,1 h -1 z m 0,2 h 7 v 3 c 0,1.645008 1.354992,3 3,3 h 3 v 11 c 0,0.564129 -0.435871,1 -1,1 H 6 C 5.4358712,21 5,20.564129 5,20 V 4 C 5,3.4358712 5.4358712,3 6,3 Z M 15,3.4140625 18.585937,7 H 16 C 15.435871,7 15,6.5641288 15,6 Z" fill="currentColor" /></svg>`,children:(0,n.jsxs)(t.code,{children:[(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{children:` {`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{children:` "tab":{`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{children:` 	"all": "Alle Ergebnisse",`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{children:` 	"wiki": "Wikipedia",`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{children:` 	"docs": "Sinequa"`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{children:` 	}`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{children:` }`})})]})})}),`
`]}),`
`,(0,n.jsxs)(t.li,{children:[`
`,(0,n.jsxs)(t.p,{children:[`Go to `,(0,n.jsx)(t.strong,{children:`src`}),` > `,(0,n.jsx)(t.strong,{children:`app`}),`, and open the `,(0,n.jsx)(t.strong,{children:`app.config.ts`}),` file.`]}),`
`]}),`
`,(0,n.jsxs)(t.li,{children:[`
`,(0,n.jsxs)(t.p,{children:[`Scroll down to the `,(0,n.jsx)(t.code,{children:`provideTransloco()`}),` method.`]}),`
`]}),`
`]}),`
`,(0,n.jsx)(`p`,{align:`center`,children:(0,n.jsx)(`img`,{src:`/img/tutorial/050_tabs-international/provideTransloco.png`,width:`60%`,alt:`provideTransloco Method`})}),`
`,(0,n.jsx)(r,{type:`info`,children:(0,n.jsxs)(t.p,{children:[`Transloco is an Angular i18n library that lets you translate content into different languages and switch between them easily in runtime. The `,(0,n.jsx)(t.code,{children:`provideTransloco`}),` method defines the information needed to translate the labels in Mint to different languages.`]})}),`
`,(0,n.jsxs)(t.ol,{start:`6`,children:[`
`,(0,n.jsxs)(t.li,{children:[`In the `,(0,n.jsx)(t.code,{children:`provideTransloco()`}),` method, find the `,(0,n.jsx)(t.code,{children:`availableLangs`}),` property, and edit it as follows:`]}),`
`]}),`
`,(0,n.jsx)(t.p,{children:(0,n.jsx)(t.code,{children:`availableLangs: ['en', 'fr', 'de']`})}),`
`,(0,n.jsxs)(t.ol,{start:`7`,children:[`
`,(0,n.jsxs)(t.li,{children:[`
`,(0,n.jsxs)(t.p,{children:[`Go to `,(0,n.jsx)(t.strong,{children:`src`}),` > `,(0,n.jsx)(t.strong,{children:`app`}),` > `,(0,n.jsx)(t.strong,{children:`components`}),` > `,(0,n.jsx)(t.strong,{children:`user-menu`}),` and open the `,(0,n.jsx)(t.strong,{children:`user-menu.html`}),` file.`]}),`
`]}),`
`,(0,n.jsxs)(t.li,{children:[`
`,(0,n.jsx)(t.p,{children:`Find the following code block:`}),`
`]}),`
`]}),`
`,(0,n.jsx)(n.Fragment,{children:(0,n.jsx)(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-light":`#24292e`,"--shiki-dark":`#e1e4e8`,"--shiki-light-bg":`#fff`,"--shiki-dark-bg":`#24292e`},tabIndex:`0`,icon:`<svg viewBox="0 0 24 24"><path d="M 6,1 C 4.354992,1 3,2.354992 3,4 v 16 c 0,1.645008 1.354992,3 3,3 h 12 c 1.645008,0 3,-1.354992 3,-3 V 8 7 A 1.0001,1.0001 0 0 0 20.707031,6.2929687 l -5,-5 A 1.0001,1.0001 0 0 0 15,1 h -1 z m 0,2 h 7 v 3 c 0,1.645008 1.354992,3 3,3 h 3 v 11 c 0,0.564129 -0.435871,1 -1,1 H 6 C 5.4358712,21 5,20.564129 5,20 V 4 C 5,3.4358712 5.4358712,3 6,3 Z M 15,3.4140625 18.585937,7 H 16 C 15.435871,7 15,6.5641288 15,6 Z" fill="currentColor" /></svg>`,children:(0,n.jsxs)(t.code,{children:[(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{children:` <MenuContent position="bottom-start" class="min-w-fit">`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{children:`    <menu position="left-start" className="dropdown-content max-w-40">`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{children:`      <menuitem>`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{children:`        <span class="grow">{{ 'userMenu.selectLanguage' | transloco }}</span>`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{children:`        <ChevronRight class="size-4" />`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{children:`      </menuitem>`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{children:`      <MenuContent position="left-start" class="max-w-40">`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{children:`        <menuitem (click)="changeLanguage('en')" class="justify-between">`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{children:`          <span>{{ 'userMenu.english' | transloco }}</span>`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{children:`          <FlagEnglish class="size-4" />`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{children:`        </menuitem>`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{children:`        <menuitem (click)="changeLanguage('fr')" class="justify-between">`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{children:`          <span>{{ 'userMenu.french' | transloco }}</span>`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{children:`          <FlagFrench class="size-4" />`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{children:`        </menuitem>`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{children:`      </MenuContent>`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{children:`    </menu>`})})]})})}),`
`,(0,n.jsx)(r,{type:`info`,children:(0,n.jsxs)(t.p,{children:[`This displays the `,(0,n.jsx)(t.strong,{children:`Select language`}),` menu item as well as the language options that will be available for the end user.`]})}),`
`,(0,n.jsxs)(t.ol,{start:`9`,children:[`
`,(0,n.jsxs)(t.li,{children:[`Below the `,(0,n.jsx)(t.strong,{children:`menutitem`}),` that adds the `,(0,n.jsx)(t.em,{children:`French`}),` language, add the following code block:`]}),`
`]}),`
`,(0,n.jsx)(n.Fragment,{children:(0,n.jsx)(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-light":`#24292e`,"--shiki-dark":`#e1e4e8`,"--shiki-light-bg":`#fff`,"--shiki-dark-bg":`#24292e`},tabIndex:`0`,icon:`<svg viewBox="0 0 24 24"><path d="M 6,1 C 4.354992,1 3,2.354992 3,4 v 16 c 0,1.645008 1.354992,3 3,3 h 12 c 1.645008,0 3,-1.354992 3,-3 V 8 7 A 1.0001,1.0001 0 0 0 20.707031,6.2929687 l -5,-5 A 1.0001,1.0001 0 0 0 15,1 h -1 z m 0,2 h 7 v 3 c 0,1.645008 1.354992,3 3,3 h 3 v 11 c 0,0.564129 -0.435871,1 -1,1 H 6 C 5.4358712,21 5,20.564129 5,20 V 4 C 5,3.4358712 5.4358712,3 6,3 Z M 15,3.4140625 18.585937,7 H 16 C 15.435871,7 15,6.5641288 15,6 Z" fill="currentColor" /></svg>`,children:(0,n.jsxs)(t.code,{children:[(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{children:`<menuitem (click)="changeLanguage('de')" class="justify-between">`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{children:`<span>{{ 'userMenu.german' | transloco }}</span>`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{children:`</menuitem>`})})]})})}),`
`,(0,n.jsxs)(t.p,{children:[`This action adds `,(0,n.jsx)(t.strong,{children:`German`}),` to the `,(0,n.jsx)(t.strong,{children:`Select language`}),` option in the user menu.`]}),`
`,(0,n.jsxs)(r,{type:`info`,children:[(0,n.jsx)(t.p,{children:`In the Select language menu, the German flag will not be displayed as it is beyond the scope of this tutorial.`}),(0,n.jsxs)(t.p,{children:[`If you wanted to include a German flag, you could use `,(0,n.jsx)(t.a,{href:`https://fontawesome.com/icons`,children:`Font Awesome icons`}),`.`]}),(0,n.jsxs)(t.p,{children:[`The English and French flag icons are configured as components found in `,(0,n.jsx)(t.strong,{children:`node_modules`}),` > `,(0,n.jsx)(t.strong,{children:`@sinequa`}),` > `,(0,n.jsx)(t.strong,{children:`ui`}),` > `,(0,n.jsx)(t.strong,{children:`components`}),` > `,(0,n.jsx)(t.strong,{children:`icons`}),`.`]})]}),`
`,(0,n.jsxs)(t.ol,{start:`10`,children:[`
`,(0,n.jsxs)(t.li,{children:[`
`,(0,n.jsxs)(t.p,{children:[`Go to `,(0,n.jsx)(t.strong,{children:`sba-mint`}),` > `,(0,n.jsx)(t.strong,{children:`transloco.config.ts`}),`.`]}),`
`]}),`
`,(0,n.jsxs)(t.li,{children:[`
`,(0,n.jsxs)(t.p,{children:[`In the `,(0,n.jsx)(t.strong,{children:`const config: TranslocoGlobalConfig`}),`, add `,(0,n.jsx)(t.em,{children:`'de'`}),` to the `,(0,n.jsx)(t.em,{children:`langs`}),` array.`]}),`
`]}),`
`,(0,n.jsxs)(t.li,{children:[`
`,(0,n.jsxs)(t.p,{children:[`Go to `,(0,n.jsx)(t.strong,{children:`src`}),` > `,(0,n.jsx)(t.strong,{children:`assets`}),` > `,(0,n.jsx)(t.strong,{children:`i18n`}),` > `,(0,n.jsx)(t.strong,{children:`user-menu`}),`.`]}),`
`]}),`
`]}),`
`,(0,n.jsx)(t.p,{children:`This folder contains two JSON files specific to the internationalization of the user menu.`}),`
`,(0,n.jsxs)(t.ol,{start:`13`,children:[`
`,(0,n.jsxs)(t.li,{children:[`Open the `,(0,n.jsx)(t.strong,{children:`en.json`}),` file and add the following key:`]}),`
`]}),`
`,(0,n.jsx)(n.Fragment,{children:(0,n.jsx)(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-light":`#24292e`,"--shiki-dark":`#e1e4e8`,"--shiki-light-bg":`#fff`,"--shiki-dark-bg":`#24292e`},tabIndex:`0`,icon:`<svg viewBox="0 0 24 24"><path d="M 6,1 C 4.354992,1 3,2.354992 3,4 v 16 c 0,1.645008 1.354992,3 3,3 h 12 c 1.645008,0 3,-1.354992 3,-3 V 8 7 A 1.0001,1.0001 0 0 0 20.707031,6.2929687 l -5,-5 A 1.0001,1.0001 0 0 0 15,1 h -1 z m 0,2 h 7 v 3 c 0,1.645008 1.354992,3 3,3 h 3 v 11 c 0,0.564129 -0.435871,1 -1,1 H 6 C 5.4358712,21 5,20.564129 5,20 V 4 C 5,3.4358712 5.4358712,3 6,3 Z M 15,3.4140625 18.585937,7 H 16 C 15.435871,7 15,6.5641288 15,6 Z" fill="currentColor" /></svg>`,children:(0,n.jsx)(t.code,{children:(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{children:`"german": "German",`})})})})}),`
`,(0,n.jsxs)(t.ol,{start:`14`,children:[`
`,(0,n.jsxs)(t.li,{children:[`Open the `,(0,n.jsx)(t.strong,{children:`fr.json`}),` file and add the following key:`]}),`
`]}),`
`,(0,n.jsx)(n.Fragment,{children:(0,n.jsx)(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-light":`#24292e`,"--shiki-dark":`#e1e4e8`,"--shiki-light-bg":`#fff`,"--shiki-dark-bg":`#24292e`},tabIndex:`0`,icon:`<svg viewBox="0 0 24 24"><path d="M 6,1 C 4.354992,1 3,2.354992 3,4 v 16 c 0,1.645008 1.354992,3 3,3 h 12 c 1.645008,0 3,-1.354992 3,-3 V 8 7 A 1.0001,1.0001 0 0 0 20.707031,6.2929687 l -5,-5 A 1.0001,1.0001 0 0 0 15,1 h -1 z m 0,2 h 7 v 3 c 0,1.645008 1.354992,3 3,3 h 3 v 11 c 0,0.564129 -0.435871,1 -1,1 H 6 C 5.4358712,21 5,20.564129 5,20 V 4 C 5,3.4358712 5.4358712,3 6,3 Z M 15,3.4140625 18.585937,7 H 16 C 15.435871,7 15,6.5641288 15,6 Z" fill="currentColor" /></svg>`,children:(0,n.jsx)(t.code,{children:(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{children:`"german": "Allemande",`})})})})}),`
`,(0,n.jsxs)(t.ol,{start:`15`,children:[`
`,(0,n.jsxs)(t.li,{children:[`Create a new file in the user-menu folder name `,(0,n.jsx)(t.strong,{children:`de.json`}),` and add the following:`]}),`
`]}),`
`,(0,n.jsx)(n.Fragment,{children:(0,n.jsx)(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-light":`#24292e`,"--shiki-dark":`#e1e4e8`,"--shiki-light-bg":`#fff`,"--shiki-dark-bg":`#24292e`},tabIndex:`0`,icon:`<svg viewBox="0 0 24 24"><path d="M 6,1 C 4.354992,1 3,2.354992 3,4 v 16 c 0,1.645008 1.354992,3 3,3 h 12 c 1.645008,0 3,-1.354992 3,-3 V 8 7 A 1.0001,1.0001 0 0 0 20.707031,6.2929687 l -5,-5 A 1.0001,1.0001 0 0 0 15,1 h -1 z m 0,2 h 7 v 3 c 0,1.645008 1.354992,3 3,3 h 3 v 11 c 0,0.564129 -0.435871,1 -1,1 H 6 C 5.4358712,21 5,20.564129 5,20 V 4 C 5,3.4358712 5.4358712,3 6,3 Z M 15,3.4140625 18.585937,7 H 16 C 15.435871,7 15,6.5641288 15,6 Z" fill="currentColor" /></svg>`,children:(0,n.jsxs)(t.code,{children:[(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{children:`	{`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{children:`	  "aboutSinequa": "Über Sinequa",`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{children:`	  "administration": "Verwaltung",`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{children:`	  "contactAdmin": "Administrator kontaktieren",`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{children:`	  "english": "Englisch",`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{children:`	  "french": "Franzose",`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{children:`	  "german": "Deutsch",`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{children:`	  "overrideUser": "Benutzer überschreiben",`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{children:`	  "resetUserSettings": "Benutzereinstellungen zurücksetzen",`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{children:`	  "revertOverride": "Außerkraftsetzungsbenutzer zurücksetzen",`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{children:`	  "selectLanguage": "Sprache auswählen",`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{children:`	  "help": "Help"`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{children:`	}`})})]})})}),`
`,(0,n.jsx)(r,{type:`info`,children:(0,n.jsx)(t.p,{children:`All keys in German were translated using an automatic translation tool. Please excuse any errors.`})}),`
`,(0,n.jsxs)(t.ol,{start:`16`,children:[`
`,(0,n.jsxs)(t.li,{children:[`For each folder in `,(0,n.jsx)(t.strong,{children:`i18n`}),`, create a copy of the `,(0,n.jsx)(t.strong,{children:`en.json file`}),` and rename the copy `,(0,n.jsx)(t.strong,{children:`de.json`}),`.`]}),`
`]}),`
`,(0,n.jsx)(`p`,{align:`center`,children:(0,n.jsx)(`img`,{src:`/img/tutorial/050_tabs-international/i18n_folder_de.png`,width:`30%`,alt:`de.json files in various i18n subfolders`})}),`
`,(0,n.jsxs)(r,{type:`info`,children:[(0,n.jsx)(t.p,{children:`Here you are simply creating copies of the en.json files and renaming them de.json to simplify this tutorial. Without German versions of these files, an error will occur in Mint, and the German language will not be available.`}),(0,n.jsx)(t.p,{children:`Feel free to translate the values for the additional keys into German as well.`})]}),`
`,(0,n.jsxs)(t.ol,{start:`17`,children:[`
`,(0,n.jsx)(t.li,{children:`Save your changes.`}),`
`]}),`
`,(0,n.jsx)(r,{type:`info`,children:(0,n.jsxs)(t.p,{children:[`If you followed the `,(0,n.jsx)(t.a,{href:`/mint/tutorial/connection`,children:`Connecting to Sinequa tutorial`}),`, Mint should recompile automatically. If not, run the `,(0,n.jsx)(t.code,{children:`npm run start`}),` command in the terminal.`]})}),`
`,(0,n.jsxs)(t.ol,{start:`18`,children:[`
`,(0,n.jsxs)(t.li,{children:[`
`,(0,n.jsxs)(t.p,{children:[`Go to your Mint application and search for `,(0,n.jsx)(t.strong,{children:`technology`}),`.`]}),`
`]}),`
`,(0,n.jsxs)(t.li,{children:[`
`,(0,n.jsxs)(t.p,{children:[`Click on the person icon in the top right to access the user menu and click `,(0,n.jsx)(t.strong,{children:`Select language`}),`.`]}),`
`]}),`
`]}),`
`,(0,n.jsx)(`p`,{align:`center`,children:(0,n.jsx)(`img`,{src:`/img/tutorial/050_tabs-international/language_selection_add_german.png`,width:`50%`,alt:`Language Selection including German`})}),`
`,(0,n.jsxs)(t.p,{children:[`You should now see `,(0,n.jsx)(t.strong,{children:`German`}),` as an option under `,(0,n.jsx)(t.strong,{children:`Select language`}),`.`]}),`
`,(0,n.jsxs)(t.ol,{start:`20`,children:[`
`,(0,n.jsxs)(t.li,{children:[`Select `,(0,n.jsx)(t.strong,{children:`German`}),`.`]}),`
`]}),`
`,(0,n.jsx)(`p`,{align:`center`,children:(0,n.jsx)(`img`,{src:`/img/tutorial/050_tabs-international/tabs_german.png`,width:`100%`,alt:`Tabs in German`})}),`
`,(0,n.jsx)(t.p,{children:`The tabs should (and a few other labels) will be displayed in German.`}),`
`,(0,n.jsx)(r,{type:`info`,children:(0,n.jsx)(t.p,{children:`This tutorial only introduces the concept of internationalization. Additional keys would need to be translated into German for the other labels in Mint to be displayed appropriately.`})})]})}function c(e={}){let{wrapper:t}=e.components||{};return t?(0,n.jsx)(t,{...e,children:(0,n.jsx)(s,{...e})}):s(e)}function l(e,t){throw Error(`Expected `+(t?`component`:`object`)+" `"+e+"` to be defined: you likely forgot to import, pass, or provide it.")}export{i as _markdown,c as default,r as frontmatter,a as structuredData,o as toc};