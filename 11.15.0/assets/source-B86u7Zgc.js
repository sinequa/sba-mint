import{r as e}from"./rolldown-runtime-XKyaHtl9.js";import{t}from"./jsx-runtime-LKYXHABd.js";var n=e(t()),r={title:`Integration`,description:`Hosting Mint inside SharePoint, what reaches the user when something fails, what the application reports to the audit log, and where it renders HTML it did not sanitise.`,icon:`Plug2`},i=`

Four subjects (plus a how-to on reintegrating the assistant) that share one thread: &#x2A;*which of the two HTTP channels a call uses.** That decides how it
authenticates under SharePoint, which mechanism reports its failure, whether its audit record is enriched,
and whether a \`fetch\` override can see it at all.

Read [Request channels](/mint/core/request-channels) first if you have not. These pages link to it
rather than re-explaining it, on purpose — it is the one piece of shared machinery here.

<Cards>
  <Card title="SharePoint Framework" href="/mint/integration/spfx">
    Support is provisioned on demand, not shipped. The script that does it, the two Angular
    configurations, and the host that lives outside this repository.
  </Card>

  <Card title="Notifications" href="/mint/integration/notifications">
    How a toast reaches the screen, the shim that lets the agent raise one without going through the
    channel, and the failures nobody hears about.
  </Card>

  <Card title="Audit" href="/mint/integration/audit">
    What Mint actually emits, by which transport — plus four decoys and one event that fires twice.
  </Card>

  <Card title="Trusted HTML" href="/mint/integration/trusted-html">
    Four places where sanitisation is deliberately turned off, where the trust boundary is, and the
    three Markdown engines that do not talk to each other.
  </Card>

  <Card title="Reintegrate the assistant" href="/mint/integration/reintegrate-assistant">
    The deprecated \`@sinequa/assistant\` is no longer shipped. How to put it back with
    \`npm run assistant:enable\`, and how to remove it again.
  </Card>
</Cards>
`,a={contents:[{heading:void 0,content:`Four subjects (plus a how-to on reintegrating the assistant) that share one thread: &#x2A;*which of the two HTTP channels a call uses.** That decides how it
authenticates under SharePoint, which mechanism reports its failure, whether its audit record is enriched,
and whether a \`fetch\` override can see it at all.`},{heading:void 0,content:`Read Request channels first if you have not. These pages link to it
rather than re-explaining it, on purpose — it is the one piece of shared machinery here.`},{heading:void 0,content:`Support is provisioned on demand, not shipped. The script that does it, the two Angular
configurations, and the host that lives outside this repository.`},{heading:void 0,content:`How a toast reaches the screen, the shim that lets the agent raise one without going through the
channel, and the failures nobody hears about.`},{heading:void 0,content:`What Mint actually emits, by which transport — plus four decoys and one event that fires twice.`},{heading:void 0,content:`Four places where sanitisation is deliberately turned off, where the trust boundary is, and the
three Markdown engines that do not talk to each other.`},{heading:void 0,content:"The deprecated `@sinequa/assistant` is no longer shipped. How to put it back with\n`npm run assistant:enable`, and how to remove it again."}],headings:[]},o=[];function s(e){let t={a:`a`,code:`code`,p:`p`,strong:`strong`,...e.components},{Card:r,Cards:i}=t;return r||l(`Card`,!0),i||l(`Cards`,!0),(0,n.jsxs)(n.Fragment,{children:[(0,n.jsxs)(t.p,{children:[`Four subjects (plus a how-to on reintegrating the assistant) that share one thread: `,(0,n.jsx)(t.strong,{children:`which of the two HTTP channels a call uses.`}),` That decides how it
authenticates under SharePoint, which mechanism reports its failure, whether its audit record is enriched,
and whether a `,(0,n.jsx)(t.code,{children:`fetch`}),` override can see it at all.`]}),`
`,(0,n.jsxs)(t.p,{children:[`Read `,(0,n.jsx)(t.a,{href:`/mint/core/request-channels`,children:`Request channels`}),` first if you have not. These pages link to it
rather than re-explaining it, on purpose — it is the one piece of shared machinery here.`]}),`
`,(0,n.jsxs)(i,{children:[(0,n.jsx)(r,{title:`SharePoint Framework`,href:`/mint/integration/spfx`,children:(0,n.jsx)(t.p,{children:`Support is provisioned on demand, not shipped. The script that does it, the two Angular
configurations, and the host that lives outside this repository.`})}),(0,n.jsx)(r,{title:`Notifications`,href:`/mint/integration/notifications`,children:(0,n.jsx)(t.p,{children:`How a toast reaches the screen, the shim that lets the agent raise one without going through the
channel, and the failures nobody hears about.`})}),(0,n.jsx)(r,{title:`Audit`,href:`/mint/integration/audit`,children:(0,n.jsx)(t.p,{children:`What Mint actually emits, by which transport — plus four decoys and one event that fires twice.`})}),(0,n.jsx)(r,{title:`Trusted HTML`,href:`/mint/integration/trusted-html`,children:(0,n.jsx)(t.p,{children:`Four places where sanitisation is deliberately turned off, where the trust boundary is, and the
three Markdown engines that do not talk to each other.`})}),(0,n.jsx)(r,{title:`Reintegrate the assistant`,href:`/mint/integration/reintegrate-assistant`,children:(0,n.jsxs)(t.p,{children:[`The deprecated `,(0,n.jsx)(t.code,{children:`@sinequa/assistant`}),` is no longer shipped. How to put it back with
`,(0,n.jsx)(t.code,{children:`npm run assistant:enable`}),`, and how to remove it again.`]})})]})]})}function c(e={}){let{wrapper:t}=e.components||{};return t?(0,n.jsx)(t,{...e,children:(0,n.jsx)(s,{...e})}):s(e)}function l(e,t){throw Error(`Expected `+(t?`component`:`object`)+" `"+e+"` to be defined: you likely forgot to import, pass, or provide it.")}export{i as _markdown,c as default,r as frontmatter,a as structuredData,o as toc};