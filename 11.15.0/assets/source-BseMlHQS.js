import{r as e}from"./rolldown-runtime-XKyaHtl9.js";import{t}from"./jsx-runtime-LKYXHABd.js";var n=e(t()),r={title:`Connecting to Sinequa`},i=`

# Connecting to Sinequa [#connecting-to-sinequa]

In this chapter, you will learn how to connect the [**Mint**](/) app to the Sinequa demo server. The URL of this server is:\\
\`https://su-sba.demo.sinequa.com\` and the name of the app configured on the server is \`training-mint\`. Additionally, the app is secured with the OAuth protocol. The name of the identity provider is \`identity-dev\`.

The backend is preconfigured so you can serve the Mint application by executing \`npm run start\` in a terminal in Visual Studio Code.

<Callout type="info">
  Regarding npm run start, **start** is defined in the package.json file in *scripts*. By default, executing this command will run *ng serve*.

  Additional scripts are also provided in the package.json file.
</Callout>

1. In Visual Studio Code, open a Terminal (e.g., Terminal > New Terminal).

2. Change directories and clone the Mint Angular workspace into a folder of your choice:

\`git clone https://github.com/sinequa/sba-mint.git\`

3. Change directories to the \`sba-mint\` folder (e.g., cd .\\sba-mint) and execute the following command to install dependencies with NodeJs:

\`npm install\`

<Callout type="info">
  This may take several minutes.
</Callout>

4. Add the \`sba-mint\` repository to Visual Studio Code (e.g., File > Add Folder to Workspace).

5. Position yourself at the root of \`sba-mint\` (for example: \`c:\\dev\\sba-mint\`), and run the following command:

\`npm run start\`

The process ends with the following messages:

\`\`\`
...
Application bundle generation complete. [6.016 seconds]

Watch mode enabled. Watching for file changes...
NOTE: Raw file sizes do not reflect development server per-request transformations.
  ➜  Local:   https://localhost:4200/
  ➜  Local:   https://localhost.localdomain:4200/
  ➜  Local:   https://lvh.me:4200/
  ➜  Local:   https://vite.lvh.me:4200/
  ➜  press h + enter to show help
\`\`\`

6. Navigate to [https://localhost:4200](https://localhost:4200) with your usual web browser.

<Callout type="info">
  If you are prompted with an unsecure certicate prompt, click on **Advanced**\\\`\\*\\* >\\
  **Proceed to localhost**.
</Callout>

The following login page displays:

<p align="center">
  <img src="/img/tutorial/020_connection/sinequa_login_screen.png" width="30%" alt="Login screen" />
</p>

<Callout type="info">
  If you do not have credentials, send a request to [https://www.sinequa.com/account-request/](https://www.sinequa.com/account-request/).
</Callout>

7. Enter your credentials.

You are redirected to the search homepage. You can start your search.
`,a={contents:[{heading:`connecting-to-sinequa`,content:"In this chapter, you will learn how to connect the **Mint** app to the Sinequa demo server. The URL of this server is:\\\n`https://su-sba.demo.sinequa.com` and the name of the app configured on the server is `training-mint`. Additionally, the app is secured with the OAuth protocol. The name of the identity provider is `identity-dev`."},{heading:`connecting-to-sinequa`,content:"The backend is preconfigured so you can serve the Mint application by executing `npm run start` in a terminal in Visual Studio Code."},{heading:`connecting-to-sinequa`,content:`Regarding npm run start, **start** is defined in the package.json file in *scripts*. By default, executing this command will run *ng serve*.`},{heading:`connecting-to-sinequa`,content:`Additional scripts are also provided in the package.json file.`},{heading:`connecting-to-sinequa`,content:`In Visual Studio Code, open a Terminal (e.g., Terminal > New Terminal).`},{heading:`connecting-to-sinequa`,content:`Change directories and clone the Mint Angular workspace into a folder of your choice:`},{heading:`connecting-to-sinequa`,content:"`git clone https://github.com/sinequa/sba-mint.git`"},{heading:`connecting-to-sinequa`,content:"Change directories to the `sba-mint` folder (e.g., cd .\\sba-mint) and execute the following command to install dependencies with NodeJs:"},{heading:`connecting-to-sinequa`,content:"`npm install`"},{heading:`connecting-to-sinequa`,content:`This may take several minutes.`},{heading:`connecting-to-sinequa`,content:"Add the `sba-mint` repository to Visual Studio Code (e.g., File > Add Folder to Workspace)."},{heading:`connecting-to-sinequa`,content:"Position yourself at the root of `sba-mint` (for example: `c:\\dev\\sba-mint`), and run the following command:"},{heading:`connecting-to-sinequa`,content:"`npm run start`"},{heading:`connecting-to-sinequa`,content:`The process ends with the following messages:`},{heading:`connecting-to-sinequa`,content:`Navigate to https\\://localhost:4200 with your usual web browser.`},{heading:`connecting-to-sinequa`,content:`If you are prompted with an unsecure certicate prompt, click on **Advanced**\\\`\\*\\* >\\
**Proceed to localhost**.`},{heading:`connecting-to-sinequa`,content:`The following login page displays:`},{heading:`connecting-to-sinequa`,content:`If you do not have credentials, send a request to https\\://www\\.sinequa.com/account-request/.`},{heading:`connecting-to-sinequa`,content:`Enter your credentials.`},{heading:`connecting-to-sinequa`,content:`You are redirected to the search homepage. You can start your search.`}],headings:[{id:`connecting-to-sinequa`,content:`Connecting to Sinequa`}]},o=[{depth:1,url:`#connecting-to-sinequa`,title:(0,n.jsx)(n.Fragment,{children:`Connecting to Sinequa`})}];function s(e){let t={a:`a`,br:`br`,code:`code`,em:`em`,h1:`h1`,li:`li`,ol:`ol`,p:`p`,pre:`pre`,span:`span`,strong:`strong`,...e.components},{Callout:r}=t;return r||l(`Callout`,!0),(0,n.jsxs)(n.Fragment,{children:[(0,n.jsx)(t.h1,{id:`connecting-to-sinequa`,children:`Connecting to Sinequa`}),`
`,(0,n.jsxs)(t.p,{children:[`In this chapter, you will learn how to connect the `,(0,n.jsx)(t.a,{href:`/`,children:(0,n.jsx)(t.strong,{children:`Mint`})}),` app to the Sinequa demo server. The URL of this server is:`,(0,n.jsx)(t.br,{}),`
`,(0,n.jsx)(t.code,{children:`https://su-sba.demo.sinequa.com`}),` and the name of the app configured on the server is `,(0,n.jsx)(t.code,{children:`training-mint`}),`. Additionally, the app is secured with the OAuth protocol. The name of the identity provider is `,(0,n.jsx)(t.code,{children:`identity-dev`}),`.`]}),`
`,(0,n.jsxs)(t.p,{children:[`The backend is preconfigured so you can serve the Mint application by executing `,(0,n.jsx)(t.code,{children:`npm run start`}),` in a terminal in Visual Studio Code.`]}),`
`,(0,n.jsxs)(r,{type:`info`,children:[(0,n.jsxs)(t.p,{children:[`Regarding npm run start, `,(0,n.jsx)(t.strong,{children:`start`}),` is defined in the package.json file in `,(0,n.jsx)(t.em,{children:`scripts`}),`. By default, executing this command will run `,(0,n.jsx)(t.em,{children:`ng serve`}),`.`]}),(0,n.jsx)(t.p,{children:`Additional scripts are also provided in the package.json file.`})]}),`
`,(0,n.jsxs)(t.ol,{children:[`
`,(0,n.jsxs)(t.li,{children:[`
`,(0,n.jsx)(t.p,{children:`In Visual Studio Code, open a Terminal (e.g., Terminal > New Terminal).`}),`
`]}),`
`,(0,n.jsxs)(t.li,{children:[`
`,(0,n.jsx)(t.p,{children:`Change directories and clone the Mint Angular workspace into a folder of your choice:`}),`
`]}),`
`]}),`
`,(0,n.jsx)(t.p,{children:(0,n.jsx)(t.code,{children:`git clone https://github.com/sinequa/sba-mint.git`})}),`
`,(0,n.jsxs)(t.ol,{start:`3`,children:[`
`,(0,n.jsxs)(t.li,{children:[`Change directories to the `,(0,n.jsx)(t.code,{children:`sba-mint`}),` folder (e.g., cd .\\sba-mint) and execute the following command to install dependencies with NodeJs:`]}),`
`]}),`
`,(0,n.jsx)(t.p,{children:(0,n.jsx)(t.code,{children:`npm install`})}),`
`,(0,n.jsx)(r,{type:`info`,children:(0,n.jsx)(t.p,{children:`This may take several minutes.`})}),`
`,(0,n.jsxs)(t.ol,{start:`4`,children:[`
`,(0,n.jsxs)(t.li,{children:[`
`,(0,n.jsxs)(t.p,{children:[`Add the `,(0,n.jsx)(t.code,{children:`sba-mint`}),` repository to Visual Studio Code (e.g., File > Add Folder to Workspace).`]}),`
`]}),`
`,(0,n.jsxs)(t.li,{children:[`
`,(0,n.jsxs)(t.p,{children:[`Position yourself at the root of `,(0,n.jsx)(t.code,{children:`sba-mint`}),` (for example: `,(0,n.jsx)(t.code,{children:`c:\\dev\\sba-mint`}),`), and run the following command:`]}),`
`]}),`
`]}),`
`,(0,n.jsx)(t.p,{children:(0,n.jsx)(t.code,{children:`npm run start`})}),`
`,(0,n.jsx)(t.p,{children:`The process ends with the following messages:`}),`
`,(0,n.jsx)(n.Fragment,{children:(0,n.jsx)(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-light":`#24292e`,"--shiki-dark":`#e1e4e8`,"--shiki-light-bg":`#fff`,"--shiki-dark-bg":`#24292e`},tabIndex:`0`,icon:`<svg viewBox="0 0 24 24"><path d="M 6,1 C 4.354992,1 3,2.354992 3,4 v 16 c 0,1.645008 1.354992,3 3,3 h 12 c 1.645008,0 3,-1.354992 3,-3 V 8 7 A 1.0001,1.0001 0 0 0 20.707031,6.2929687 l -5,-5 A 1.0001,1.0001 0 0 0 15,1 h -1 z m 0,2 h 7 v 3 c 0,1.645008 1.354992,3 3,3 h 3 v 11 c 0,0.564129 -0.435871,1 -1,1 H 6 C 5.4358712,21 5,20.564129 5,20 V 4 C 5,3.4358712 5.4358712,3 6,3 Z M 15,3.4140625 18.585937,7 H 16 C 15.435871,7 15,6.5641288 15,6 Z" fill="currentColor" /></svg>`,children:(0,n.jsxs)(t.code,{children:[(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{children:`...`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{children:`Application bundle generation complete. [6.016 seconds]`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{children:`Watch mode enabled. Watching for file changes...`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{children:`NOTE: Raw file sizes do not reflect development server per-request transformations.`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{children:`  ➜  Local:   https://localhost:4200/`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{children:`  ➜  Local:   https://localhost.localdomain:4200/`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{children:`  ➜  Local:   https://lvh.me:4200/`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{children:`  ➜  Local:   https://vite.lvh.me:4200/`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{children:`  ➜  press h + enter to show help`})})]})})}),`
`,(0,n.jsxs)(t.ol,{start:`6`,children:[`
`,(0,n.jsxs)(t.li,{children:[`Navigate to `,(0,n.jsx)(t.a,{href:`https://localhost:4200`,children:`https://localhost:4200`}),` with your usual web browser.`]}),`
`]}),`
`,(0,n.jsx)(r,{type:`info`,children:(0,n.jsxs)(t.p,{children:[`If you are prompted with an unsecure certicate prompt, click on `,(0,n.jsx)(t.strong,{children:`Advanced`}),"`** >",(0,n.jsx)(t.br,{}),`
`,(0,n.jsx)(t.strong,{children:`Proceed to localhost`}),`.`]})}),`
`,(0,n.jsx)(t.p,{children:`The following login page displays:`}),`
`,(0,n.jsx)(`p`,{align:`center`,children:(0,n.jsx)(`img`,{src:`/img/tutorial/020_connection/sinequa_login_screen.png`,width:`30%`,alt:`Login screen`})}),`
`,(0,n.jsx)(r,{type:`info`,children:(0,n.jsxs)(t.p,{children:[`If you do not have credentials, send a request to `,(0,n.jsx)(t.a,{href:`https://www.sinequa.com/account-request/`,children:`https://www.sinequa.com/account-request/`}),`.`]})}),`
`,(0,n.jsxs)(t.ol,{start:`7`,children:[`
`,(0,n.jsx)(t.li,{children:`Enter your credentials.`}),`
`]}),`
`,(0,n.jsx)(t.p,{children:`You are redirected to the search homepage. You can start your search.`})]})}function c(e={}){let{wrapper:t}=e.components||{};return t?(0,n.jsx)(t,{...e,children:(0,n.jsx)(s,{...e})}):s(e)}function l(e,t){throw Error(`Expected `+(t?`component`:`object`)+" `"+e+"` to be defined: you likely forgot to import, pass, or provide it.")}export{i as _markdown,c as default,r as frontmatter,a as structuredData,o as toc};