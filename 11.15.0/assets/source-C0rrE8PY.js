import{r as e}from"./rolldown-runtime-XKyaHtl9.js";import{t}from"./jsx-runtime-LKYXHABd.js";var n=e(t()),r={title:`Introduction`},i=`

# Introduction [#introduction]

The goal of this tutorial is to explain how to get started with Mint.

A Sinequa server is available and pre-configured for you to develop and test your application, so you don't have to worry about the backend configuration. This tutorial is manageable for any Angular developer without specific knowledge about Sinequa (other than general concepts that are explained in this tutorial). Developers need an account to connect to this server, so [contact us](https://www.sinequa.com/account-request/) if you do not have one yet.

You will use \`ng serve\` to serve your application locally on your own computer (\`localhost\`), while the data will come from the remote Sinequa server.

## Prerequisites [#prerequisites]

Before you start, install the following tools:

* [NodeJs](https://nodejs.org/en/download).
* [Visual Studio Code](https://code.visualstudio.com/download).
* [Git](https://git-scm.com/downloads).

## Methodology [#methodology]

For this tutorial, we recommand using:

* **Visual Studio Code** (with the Angular workspace root opened),
* A **modern browser** (Google Chrome, Firefox) to test and inspect your app.
* Keep one (or more) terminal(s) opened in Visual Studio Code to run commands like \`ng serve\`, \`git status\` or \`ng generate component\`.
* **Git** to track changes during the different steps of the tutorial. At the end of each chapter, you should commit your changes in a \`tutorial\` branch to make it easier to track and revert changes or to return to a previous tutorial.

You might face runtime errors not detected during compilation. The only way to see these errors is to keep the **inspector** of your web browser opened with an eye on the **console**.

## Cloning the Mint Angular Workspace [#cloning-the-mint-angular-workspace]

1. Use the following command to clone the Mint Angular workspace in a folder of your choice. For example: \`c:\\dev\\sinequa\\sba\`

\`git clone https://github.com/sinequa/sba-mint.git\`

This command clones the Mint SBA into \`c:\\dev\\sinequa\\sba\\sba-mint\`

2. Within \`c:\\dev\\sinequa\\sba\\sba-mint\`, use the following command to install the dependencies with NodeJs:

\`npm install\`

Unless otherwise specified, this tutorial uses the [**Mint SBA**](/) application included in the workspace inside **src**.

## Contents [#contents]

The tutorial is divided into chapters that each deal with a Sinequa feature.

* [Updating an Angular Application](/mint/tutorial/updating)
* [Connecting to Sinequa](/mint/tutorial/connection)
* [Changing Logos and Colors](/mint/tutorial/logosandcolors)
* [Adding a Filter](/mint/tutorial/filters)
* [Tabs and Internationalization](/mint/tutorial/tabs-international)
* [Highlighting Entities in the Preview](/mint/tutorial/highlighting)
* [Modifying Preview Metadata](/mint/tutorial/preview-metadata)
* [Adding Result Metadata](/mint/tutorial/result-metadata)
* [Set Up Multi-Selector Toolbar](/mint/tutorial/setup-multi-selection)
* [Including a Filter on the Left Side](/mint/tutorial/filter-left-side)

<Callout type="info">
  You must complete the Connecting to Sinequa exercise before attempting any other exercises in this tutorial. The other exercises are independent from one another.

  Disclaimer: This tutorial was created using Mint v. 0.0.0.0 and Sinequa v. 11.13.0.1030. It is possible that changes to one or both of these may require you to modify the steps provided throughout this tutorial.
</Callout>
`,a={contents:[{heading:`introduction`,content:`The goal of this tutorial is to explain how to get started with Mint.`},{heading:`introduction`,content:`A Sinequa server is available and pre-configured for you to develop and test your application, so you don't have to worry about the backend configuration. This tutorial is manageable for any Angular developer without specific knowledge about Sinequa (other than general concepts that are explained in this tutorial). Developers need an account to connect to this server, so contact us if you do not have one yet.`},{heading:`introduction`,content:"You will use `ng serve` to serve your application locally on your own computer (`localhost`), while the data will come from the remote Sinequa server."},{heading:`prerequisites`,content:`Before you start, install the following tools:`},{heading:`prerequisites`,content:`NodeJs.`},{heading:`prerequisites`,content:`Visual Studio Code.`},{heading:`prerequisites`,content:`Git.`},{heading:`methodology`,content:`For this tutorial, we recommand using:`},{heading:`methodology`,content:`**Visual Studio Code** (with the Angular workspace root opened),`},{heading:`methodology`,content:`A **modern browser** (Google Chrome, Firefox) to test and inspect your app.`},{heading:`methodology`,content:"Keep one (or more) terminal(s) opened in Visual Studio Code to run commands like `ng serve`, `git status` or `ng generate component`."},{heading:`methodology`,content:"**Git** to track changes during the different steps of the tutorial. At the end of each chapter, you should commit your changes in a `tutorial` branch to make it easier to track and revert changes or to return to a previous tutorial."},{heading:`methodology`,content:`You might face runtime errors not detected during compilation. The only way to see these errors is to keep the **inspector** of your web browser opened with an eye on the **console**.`},{heading:`cloning-the-mint-angular-workspace`,content:"Use the following command to clone the Mint Angular workspace in a folder of your choice. For example: `c:\\dev\\sinequa\\sba`"},{heading:`cloning-the-mint-angular-workspace`,content:"`git clone https://github.com/sinequa/sba-mint.git`"},{heading:`cloning-the-mint-angular-workspace`,content:"This command clones the Mint SBA into `c:\\dev\\sinequa\\sba\\sba-mint`"},{heading:`cloning-the-mint-angular-workspace`,content:"Within `c:\\dev\\sinequa\\sba\\sba-mint`, use the following command to install the dependencies with NodeJs:"},{heading:`cloning-the-mint-angular-workspace`,content:"`npm install`"},{heading:`cloning-the-mint-angular-workspace`,content:`Unless otherwise specified, this tutorial uses the **Mint SBA** application included in the workspace inside **src**.`},{heading:`contents`,content:`The tutorial is divided into chapters that each deal with a Sinequa feature.`},{heading:`contents`,content:`Updating an Angular Application`},{heading:`contents`,content:`Connecting to Sinequa`},{heading:`contents`,content:`Changing Logos and Colors`},{heading:`contents`,content:`Adding a Filter`},{heading:`contents`,content:`Tabs and Internationalization`},{heading:`contents`,content:`Highlighting Entities in the Preview`},{heading:`contents`,content:`Modifying Preview Metadata`},{heading:`contents`,content:`Adding Result Metadata`},{heading:`contents`,content:`Set Up Multi-Selector Toolbar`},{heading:`contents`,content:`Including a Filter on the Left Side`},{heading:`contents`,content:`You must complete the Connecting to Sinequa exercise before attempting any other exercises in this tutorial. The other exercises are independent from one another.`},{heading:`contents`,content:`Disclaimer: This tutorial was created using Mint v. 0.0.0.0 and Sinequa v. 11.13.0.1030. It is possible that changes to one or both of these may require you to modify the steps provided throughout this tutorial.`}],headings:[{id:`introduction`,content:`Introduction`},{id:`prerequisites`,content:`Prerequisites`},{id:`methodology`,content:`Methodology`},{id:`cloning-the-mint-angular-workspace`,content:`Cloning the Mint Angular Workspace`},{id:`contents`,content:`Contents`}]},o=[{depth:1,url:`#introduction`,title:(0,n.jsx)(n.Fragment,{children:`Introduction`})},{depth:2,url:`#prerequisites`,title:(0,n.jsx)(n.Fragment,{children:`Prerequisites`})},{depth:2,url:`#methodology`,title:(0,n.jsx)(n.Fragment,{children:`Methodology`})},{depth:2,url:`#cloning-the-mint-angular-workspace`,title:(0,n.jsx)(n.Fragment,{children:`Cloning the Mint Angular Workspace`})},{depth:2,url:`#contents`,title:(0,n.jsx)(n.Fragment,{children:`Contents`})}];function s(e){let t={a:`a`,code:`code`,h1:`h1`,h2:`h2`,li:`li`,ol:`ol`,p:`p`,strong:`strong`,ul:`ul`,...e.components},{Callout:r}=t;return r||l(`Callout`,!0),(0,n.jsxs)(n.Fragment,{children:[(0,n.jsx)(t.h1,{id:`introduction`,children:`Introduction`}),`
`,(0,n.jsx)(t.p,{children:`The goal of this tutorial is to explain how to get started with Mint.`}),`
`,(0,n.jsxs)(t.p,{children:[`A Sinequa server is available and pre-configured for you to develop and test your application, so you don't have to worry about the backend configuration. This tutorial is manageable for any Angular developer without specific knowledge about Sinequa (other than general concepts that are explained in this tutorial). Developers need an account to connect to this server, so `,(0,n.jsx)(t.a,{href:`https://www.sinequa.com/account-request/`,children:`contact us`}),` if you do not have one yet.`]}),`
`,(0,n.jsxs)(t.p,{children:[`You will use `,(0,n.jsx)(t.code,{children:`ng serve`}),` to serve your application locally on your own computer (`,(0,n.jsx)(t.code,{children:`localhost`}),`), while the data will come from the remote Sinequa server.`]}),`
`,(0,n.jsx)(t.h2,{id:`prerequisites`,children:`Prerequisites`}),`
`,(0,n.jsx)(t.p,{children:`Before you start, install the following tools:`}),`
`,(0,n.jsxs)(t.ul,{children:[`
`,(0,n.jsxs)(t.li,{children:[(0,n.jsx)(t.a,{href:`https://nodejs.org/en/download`,children:`NodeJs`}),`.`]}),`
`,(0,n.jsxs)(t.li,{children:[(0,n.jsx)(t.a,{href:`https://code.visualstudio.com/download`,children:`Visual Studio Code`}),`.`]}),`
`,(0,n.jsxs)(t.li,{children:[(0,n.jsx)(t.a,{href:`https://git-scm.com/downloads`,children:`Git`}),`.`]}),`
`]}),`
`,(0,n.jsx)(t.h2,{id:`methodology`,children:`Methodology`}),`
`,(0,n.jsx)(t.p,{children:`For this tutorial, we recommand using:`}),`
`,(0,n.jsxs)(t.ul,{children:[`
`,(0,n.jsxs)(t.li,{children:[(0,n.jsx)(t.strong,{children:`Visual Studio Code`}),` (with the Angular workspace root opened),`]}),`
`,(0,n.jsxs)(t.li,{children:[`A `,(0,n.jsx)(t.strong,{children:`modern browser`}),` (Google Chrome, Firefox) to test and inspect your app.`]}),`
`,(0,n.jsxs)(t.li,{children:[`Keep one (or more) terminal(s) opened in Visual Studio Code to run commands like `,(0,n.jsx)(t.code,{children:`ng serve`}),`, `,(0,n.jsx)(t.code,{children:`git status`}),` or `,(0,n.jsx)(t.code,{children:`ng generate component`}),`.`]}),`
`,(0,n.jsxs)(t.li,{children:[(0,n.jsx)(t.strong,{children:`Git`}),` to track changes during the different steps of the tutorial. At the end of each chapter, you should commit your changes in a `,(0,n.jsx)(t.code,{children:`tutorial`}),` branch to make it easier to track and revert changes or to return to a previous tutorial.`]}),`
`]}),`
`,(0,n.jsxs)(t.p,{children:[`You might face runtime errors not detected during compilation. The only way to see these errors is to keep the `,(0,n.jsx)(t.strong,{children:`inspector`}),` of your web browser opened with an eye on the `,(0,n.jsx)(t.strong,{children:`console`}),`.`]}),`
`,(0,n.jsx)(t.h2,{id:`cloning-the-mint-angular-workspace`,children:`Cloning the Mint Angular Workspace`}),`
`,(0,n.jsxs)(t.ol,{children:[`
`,(0,n.jsxs)(t.li,{children:[`Use the following command to clone the Mint Angular workspace in a folder of your choice. For example: `,(0,n.jsx)(t.code,{children:`c:\\dev\\sinequa\\sba`})]}),`
`]}),`
`,(0,n.jsx)(t.p,{children:(0,n.jsx)(t.code,{children:`git clone https://github.com/sinequa/sba-mint.git`})}),`
`,(0,n.jsxs)(t.p,{children:[`This command clones the Mint SBA into `,(0,n.jsx)(t.code,{children:`c:\\dev\\sinequa\\sba\\sba-mint`})]}),`
`,(0,n.jsxs)(t.ol,{start:`2`,children:[`
`,(0,n.jsxs)(t.li,{children:[`Within `,(0,n.jsx)(t.code,{children:`c:\\dev\\sinequa\\sba\\sba-mint`}),`, use the following command to install the dependencies with NodeJs:`]}),`
`]}),`
`,(0,n.jsx)(t.p,{children:(0,n.jsx)(t.code,{children:`npm install`})}),`
`,(0,n.jsxs)(t.p,{children:[`Unless otherwise specified, this tutorial uses the `,(0,n.jsx)(t.a,{href:`/`,children:(0,n.jsx)(t.strong,{children:`Mint SBA`})}),` application included in the workspace inside `,(0,n.jsx)(t.strong,{children:`src`}),`.`]}),`
`,(0,n.jsx)(t.h2,{id:`contents`,children:`Contents`}),`
`,(0,n.jsx)(t.p,{children:`The tutorial is divided into chapters that each deal with a Sinequa feature.`}),`
`,(0,n.jsxs)(t.ul,{children:[`
`,(0,n.jsx)(t.li,{children:(0,n.jsx)(t.a,{href:`/mint/tutorial/updating`,children:`Updating an Angular Application`})}),`
`,(0,n.jsx)(t.li,{children:(0,n.jsx)(t.a,{href:`/mint/tutorial/connection`,children:`Connecting to Sinequa`})}),`
`,(0,n.jsx)(t.li,{children:(0,n.jsx)(t.a,{href:`/mint/tutorial/logosandcolors`,children:`Changing Logos and Colors`})}),`
`,(0,n.jsx)(t.li,{children:(0,n.jsx)(t.a,{href:`/mint/tutorial/filters`,children:`Adding a Filter`})}),`
`,(0,n.jsx)(t.li,{children:(0,n.jsx)(t.a,{href:`/mint/tutorial/tabs-international`,children:`Tabs and Internationalization`})}),`
`,(0,n.jsx)(t.li,{children:(0,n.jsx)(t.a,{href:`/mint/tutorial/highlighting`,children:`Highlighting Entities in the Preview`})}),`
`,(0,n.jsx)(t.li,{children:(0,n.jsx)(t.a,{href:`/mint/tutorial/preview-metadata`,children:`Modifying Preview Metadata`})}),`
`,(0,n.jsx)(t.li,{children:(0,n.jsx)(t.a,{href:`/mint/tutorial/result-metadata`,children:`Adding Result Metadata`})}),`
`,(0,n.jsx)(t.li,{children:(0,n.jsx)(t.a,{href:`/mint/tutorial/setup-multi-selection`,children:`Set Up Multi-Selector Toolbar`})}),`
`,(0,n.jsx)(t.li,{children:(0,n.jsx)(t.a,{href:`/mint/tutorial/filter-left-side`,children:`Including a Filter on the Left Side`})}),`
`]}),`
`,(0,n.jsxs)(r,{type:`info`,children:[(0,n.jsx)(t.p,{children:`You must complete the Connecting to Sinequa exercise before attempting any other exercises in this tutorial. The other exercises are independent from one another.`}),(0,n.jsx)(t.p,{children:`Disclaimer: This tutorial was created using Mint v. 0.0.0.0 and Sinequa v. 11.13.0.1030. It is possible that changes to one or both of these may require you to modify the steps provided throughout this tutorial.`})]})]})}function c(e={}){let{wrapper:t}=e.components||{};return t?(0,n.jsx)(t,{...e,children:(0,n.jsx)(s,{...e})}):s(e)}function l(e,t){throw Error(`Expected `+(t?`component`:`object`)+" `"+e+"` to be defined: you likely forgot to import, pass, or provide it.")}export{i as _markdown,c as default,r as frontmatter,a as structuredData,o as toc};