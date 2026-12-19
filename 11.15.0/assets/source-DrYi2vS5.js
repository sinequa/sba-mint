import{r as e}from"./rolldown-runtime-XKyaHtl9.js";import{t}from"./jsx-runtime-LKYXHABd.js";var n=e(t()),r={title:`Access and people`,description:`Pick users and groups, and manage who owns or reads an item — standalone components, not tied to any feature.`,icon:`Users`},i=`

Two components of \`@sinequa/atomic-angular\` deal with people. \`<principal-picker>\` searches the directory and
hands back the people picked. \`<manage-access>\` builds on it: a whole "Manage access" block — owners, readers, a
public switch — that edits two plain lists of ids. Neither knows what it is attached to: a workspace, an agent, a
skill or an upload can use them the same way.

<Mermaid
  svg="<svg xmlns=&#x22;http://www.w3.org/2000/svg&#x22; viewBox=&#x22;0 0 350.941 310.70000000000005&#x22; width=&#x22;350.941&#x22; height=&#x22;310.70000000000005&#x22; style=&#x22;--bg:var(--color-fd-card);--fg:var(--color-fd-foreground);--line:var(--color-fd-muted-foreground);--accent:var(--color-fd-primary);--muted:var(--color-fd-muted-foreground);--surface:var(--color-fd-secondary);--border:color-mix(in oklab, var(--color-fd-muted-foreground) 70%, var(--color-fd-border))&#x22;>
<style>
  
  text { font-family: inherit; }
  svg {
    /* Derived from --bg and --fg (overridable via --line, --accent, etc.) */
    --_text:          var(--fg);
    --_text-sec:      var(--muted, color-mix(in srgb, var(--fg) 60%, var(--bg)));
    --_text-muted:    var(--muted, color-mix(in srgb, var(--fg) 40%, var(--bg)));
    --_text-faint:    color-mix(in srgb, var(--fg) 25%, var(--bg));
    --_line:          var(--line, color-mix(in srgb, var(--fg) 50%, var(--bg)));
    --_arrow:         var(--accent, color-mix(in srgb, var(--fg) 85%, var(--bg)));
    --_node-fill:     var(--surface, color-mix(in srgb, var(--fg) 3%, var(--bg)));
    --_node-stroke:   var(--border, color-mix(in srgb, var(--fg) 20%, var(--bg)));
    --_group-fill:    var(--bg);
    --_group-hdr:     color-mix(in srgb, var(--fg) 5%, var(--bg));
    --_inner-stroke:  color-mix(in srgb, var(--fg) 12%, var(--bg));
    --_key-badge:     color-mix(in srgb, var(--fg) 10%, var(--bg));
  }
</style>
<defs>
  <marker id=&#x22;arrowhead&#x22; markerWidth=&#x22;8&#x22; markerHeight=&#x22;5&#x22; refX=&#x22;7&#x22; refY=&#x22;2.5&#x22; orient=&#x22;auto&#x22;>
    <polygon points=&#x22;0 0, 8 2.5, 0 5&#x22; fill=&#x22;var(--_arrow)&#x22; stroke=&#x22;var(--_arrow)&#x22; stroke-width=&#x22;0.75&#x22; stroke-linejoin=&#x22;round&#x22; />
  </marker>
  <marker id=&#x22;arrowhead-start&#x22; markerWidth=&#x22;8&#x22; markerHeight=&#x22;5&#x22; refX=&#x22;1&#x22; refY=&#x22;2.5&#x22; orient=&#x22;auto-start-reverse&#x22;>
    <polygon points=&#x22;8 0, 0 2.5, 8 5&#x22; fill=&#x22;var(--_arrow)&#x22; stroke=&#x22;var(--_arrow)&#x22; stroke-width=&#x22;0.75&#x22; stroke-linejoin=&#x22;round&#x22; />
  </marker>
</defs>
<polyline class=&#x22;edge&#x22; data-from=&#x22;MA&#x22; data-to=&#x22;PP&#x22; data-style=&#x22;solid&#x22; data-arrow-start=&#x22;false&#x22; data-arrow-end=&#x22;true&#x22; points=&#x22;219.56,44.900000000000006 219.56,68.9 146.42349999999996,68.9 146.42349999999996,92.9&#x22; fill=&#x22;none&#x22; stroke=&#x22;var(--_line)&#x22; stroke-width=&#x22;1&#x22; marker-end=&#x22;url(#arrowhead)&#x22; />
<polyline class=&#x22;edge&#x22; data-from=&#x22;MA&#x22; data-to=&#x22;RM&#x22; data-style=&#x22;solid&#x22; data-arrow-start=&#x22;false&#x22; data-arrow-end=&#x22;true&#x22; points=&#x22;219.56,44.900000000000006 219.56,68.9 292.69649999999996,68.9 292.69649999999996,177.8&#x22; fill=&#x22;none&#x22; stroke=&#x22;var(--_line)&#x22; stroke-width=&#x22;1&#x22; marker-end=&#x22;url(#arrowhead)&#x22; />
<polyline class=&#x22;edge&#x22; data-from=&#x22;PP&#x22; data-to=&#x22;PD&#x22; data-style=&#x22;solid&#x22; data-arrow-start=&#x22;false&#x22; data-arrow-end=&#x22;true&#x22; points=&#x22;146.42349999999996,129.8 146.42349999999996,177.8&#x22; fill=&#x22;none&#x22; stroke=&#x22;var(--_line)&#x22; stroke-width=&#x22;1&#x22; marker-end=&#x22;url(#arrowhead)&#x22; />
<polyline class=&#x22;edge&#x22; data-from=&#x22;PD&#x22; data-to=&#x22;API&#x22; data-style=&#x22;solid&#x22; data-arrow-start=&#x22;false&#x22; data-arrow-end=&#x22;true&#x22; points=&#x22;146.42349999999996,214.70000000000002 146.42349999999996,262.70000000000005&#x22; fill=&#x22;none&#x22; stroke=&#x22;var(--_line)&#x22; stroke-width=&#x22;1&#x22; marker-end=&#x22;url(#arrowhead)&#x22; />
<g class=&#x22;node&#x22; data-id=&#x22;MA&#x22; data-label=&#x22;manage-access&#x22; data-shape=&#x22;rectangle&#x22;>
  <rect x=&#x22;151.5315&#x22; y=&#x22;8&#x22; width=&#x22;136.057&#x22; height=&#x22;36.900000000000006&#x22; rx=&#x22;0&#x22; ry=&#x22;0&#x22; fill=&#x22;var(--_node-fill)&#x22; stroke=&#x22;var(--_node-stroke)&#x22; stroke-width=&#x22;0.75&#x22; />
  <text x=&#x22;219.56&#x22; y=&#x22;26.450000000000003&#x22; text-anchor=&#x22;middle&#x22; font-size=&#x22;13&#x22; font-weight=&#x22;500&#x22; fill=&#x22;var(--_text)&#x22; dy=&#x22;4.55&#x22;>manage-access</text>
</g>
<g class=&#x22;node&#x22; data-id=&#x22;PP&#x22; data-label=&#x22;principal-picker&#x22; data-shape=&#x22;rectangle&#x22;>
  <rect x=&#x22;78.39499999999995&#x22; y=&#x22;92.9&#x22; width=&#x22;136.05700000000002&#x22; height=&#x22;36.900000000000006&#x22; rx=&#x22;0&#x22; ry=&#x22;0&#x22; fill=&#x22;var(--_node-fill)&#x22; stroke=&#x22;var(--_node-stroke)&#x22; stroke-width=&#x22;0.75&#x22; />
  <text x=&#x22;146.42349999999996&#x22; y=&#x22;111.35000000000001&#x22; text-anchor=&#x22;middle&#x22; font-size=&#x22;13&#x22; font-weight=&#x22;500&#x22; fill=&#x22;var(--_text)&#x22; dy=&#x22;4.55&#x22;>principal-picker</text>
</g>
<g class=&#x22;node&#x22; data-id=&#x22;RM&#x22; data-label=&#x22;role-menu&#x22; data-shape=&#x22;rectangle&#x22;>
  <rect x=&#x22;242.45199999999997&#x22; y=&#x22;177.8&#x22; width=&#x22;100.489&#x22; height=&#x22;36.900000000000006&#x22; rx=&#x22;0&#x22; ry=&#x22;0&#x22; fill=&#x22;var(--_node-fill)&#x22; stroke=&#x22;var(--_node-stroke)&#x22; stroke-width=&#x22;0.75&#x22; />
  <text x=&#x22;292.69649999999996&#x22; y=&#x22;196.25&#x22; text-anchor=&#x22;middle&#x22; font-size=&#x22;13&#x22; font-weight=&#x22;500&#x22; fill=&#x22;var(--_text)&#x22; dy=&#x22;4.55&#x22;>role-menu</text>
</g>
<g class=&#x22;node&#x22; data-id=&#x22;PD&#x22; data-label=&#x22;PrincipalDirectory&#x22; data-shape=&#x22;rectangle&#x22;>
  <rect x=&#x22;70.61449999999996&#x22; y=&#x22;177.8&#x22; width=&#x22;151.618&#x22; height=&#x22;36.900000000000006&#x22; rx=&#x22;0&#x22; ry=&#x22;0&#x22; fill=&#x22;var(--_node-fill)&#x22; stroke=&#x22;var(--_node-stroke)&#x22; stroke-width=&#x22;0.75&#x22; />
  <text x=&#x22;146.42349999999996&#x22; y=&#x22;196.25&#x22; text-anchor=&#x22;middle&#x22; font-size=&#x22;13&#x22; font-weight=&#x22;500&#x22; fill=&#x22;var(--_text)&#x22; dy=&#x22;4.55&#x22;>PrincipalDirectory</text>
</g>
<g class=&#x22;node&#x22; data-id=&#x22;API&#x22; data-label=&#x22;searchPrincipals / fetchPrincipalsByIds&#x22; data-shape=&#x22;rectangle&#x22;>
  <rect x=&#x22;8&#x22; y=&#x22;262.70000000000005&#x22; width=&#x22;276.8469999999999&#x22; height=&#x22;36.900000000000006&#x22; rx=&#x22;0&#x22; ry=&#x22;0&#x22; fill=&#x22;var(--_node-fill)&#x22; stroke=&#x22;var(--_node-stroke)&#x22; stroke-width=&#x22;0.75&#x22; />
  <text x=&#x22;146.42349999999996&#x22; y=&#x22;281.15000000000003&#x22; text-anchor=&#x22;middle&#x22; font-size=&#x22;13&#x22; font-weight=&#x22;500&#x22; fill=&#x22;var(--_text)&#x22; dy=&#x22;4.55&#x22;>searchPrincipals / fetchPrincipalsByIds</text>
</g>
</svg>"
  chart="flowchart TD
  MA[&#x22;manage-access&#x22;] --> PP[&#x22;principal-picker&#x22;]
  MA --> RM[&#x22;role-menu&#x22;]
  PP --> PD[&#x22;PrincipalDirectory&#x22;]
  PD --> API[&#x22;searchPrincipals / fetchPrincipalsByIds&#x22;]"
/>

<Cards>
  <Card title="Manage access" href="/atomic-angular/access/manage-access">
    Owners, readers, make public, custom switches, injected principals.
  </Card>
</Cards>
`,a={contents:[{heading:void 0,content:'Two components of `@sinequa/atomic-angular` deal with people. `<principal-picker>` searches the directory and\nhands back the people picked. `<manage-access>` builds on it: a whole "Manage access" block — owners, readers, a\npublic switch — that edits two plain lists of ids. Neither knows what it is attached to: a workspace, an agent, a\nskill or an upload can use them the same way.'},{heading:void 0,content:`Owners, readers, make public, custom switches, injected principals.`}],headings:[]},o=[];function s(e){let t={code:`code`,p:`p`,...e.components},{Card:r,Cards:i,Mermaid:a}=t;return r||l(`Card`,!0),i||l(`Cards`,!0),a||l(`Mermaid`,!0),(0,n.jsxs)(n.Fragment,{children:[(0,n.jsxs)(t.p,{children:[`Two components of `,(0,n.jsx)(t.code,{children:`@sinequa/atomic-angular`}),` deal with people. `,(0,n.jsx)(t.code,{children:`<principal-picker>`}),` searches the directory and
hands back the people picked. `,(0,n.jsx)(t.code,{children:`<manage-access>`}),` builds on it: a whole "Manage access" block — owners, readers, a
public switch — that edits two plain lists of ids. Neither knows what it is attached to: a workspace, an agent, a
skill or an upload can use them the same way.`]}),`
`,(0,n.jsx)(a,{svg:`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 350.941 310.70000000000005" width="350.941" height="310.70000000000005" style="--bg:var(--color-fd-card);--fg:var(--color-fd-foreground);--line:var(--color-fd-muted-foreground);--accent:var(--color-fd-primary);--muted:var(--color-fd-muted-foreground);--surface:var(--color-fd-secondary);--border:color-mix(in oklab, var(--color-fd-muted-foreground) 70%, var(--color-fd-border))">
<style>
  
  text { font-family: inherit; }
  svg {
    /* Derived from --bg and --fg (overridable via --line, --accent, etc.) */
    --_text:          var(--fg);
    --_text-sec:      var(--muted, color-mix(in srgb, var(--fg) 60%, var(--bg)));
    --_text-muted:    var(--muted, color-mix(in srgb, var(--fg) 40%, var(--bg)));
    --_text-faint:    color-mix(in srgb, var(--fg) 25%, var(--bg));
    --_line:          var(--line, color-mix(in srgb, var(--fg) 50%, var(--bg)));
    --_arrow:         var(--accent, color-mix(in srgb, var(--fg) 85%, var(--bg)));
    --_node-fill:     var(--surface, color-mix(in srgb, var(--fg) 3%, var(--bg)));
    --_node-stroke:   var(--border, color-mix(in srgb, var(--fg) 20%, var(--bg)));
    --_group-fill:    var(--bg);
    --_group-hdr:     color-mix(in srgb, var(--fg) 5%, var(--bg));
    --_inner-stroke:  color-mix(in srgb, var(--fg) 12%, var(--bg));
    --_key-badge:     color-mix(in srgb, var(--fg) 10%, var(--bg));
  }
</style>
<defs>
  <marker id="arrowhead" markerWidth="8" markerHeight="5" refX="7" refY="2.5" orient="auto">
    <polygon points="0 0, 8 2.5, 0 5" fill="var(--_arrow)" stroke="var(--_arrow)" stroke-width="0.75" stroke-linejoin="round" />
  </marker>
  <marker id="arrowhead-start" markerWidth="8" markerHeight="5" refX="1" refY="2.5" orient="auto-start-reverse">
    <polygon points="8 0, 0 2.5, 8 5" fill="var(--_arrow)" stroke="var(--_arrow)" stroke-width="0.75" stroke-linejoin="round" />
  </marker>
</defs>
<polyline class="edge" data-from="MA" data-to="PP" data-style="solid" data-arrow-start="false" data-arrow-end="true" points="219.56,44.900000000000006 219.56,68.9 146.42349999999996,68.9 146.42349999999996,92.9" fill="none" stroke="var(--_line)" stroke-width="1" marker-end="url(#arrowhead)" />
<polyline class="edge" data-from="MA" data-to="RM" data-style="solid" data-arrow-start="false" data-arrow-end="true" points="219.56,44.900000000000006 219.56,68.9 292.69649999999996,68.9 292.69649999999996,177.8" fill="none" stroke="var(--_line)" stroke-width="1" marker-end="url(#arrowhead)" />
<polyline class="edge" data-from="PP" data-to="PD" data-style="solid" data-arrow-start="false" data-arrow-end="true" points="146.42349999999996,129.8 146.42349999999996,177.8" fill="none" stroke="var(--_line)" stroke-width="1" marker-end="url(#arrowhead)" />
<polyline class="edge" data-from="PD" data-to="API" data-style="solid" data-arrow-start="false" data-arrow-end="true" points="146.42349999999996,214.70000000000002 146.42349999999996,262.70000000000005" fill="none" stroke="var(--_line)" stroke-width="1" marker-end="url(#arrowhead)" />
<g class="node" data-id="MA" data-label="manage-access" data-shape="rectangle">
  <rect x="151.5315" y="8" width="136.057" height="36.900000000000006" rx="0" ry="0" fill="var(--_node-fill)" stroke="var(--_node-stroke)" stroke-width="0.75" />
  <text x="219.56" y="26.450000000000003" text-anchor="middle" font-size="13" font-weight="500" fill="var(--_text)" dy="4.55">manage-access</text>
</g>
<g class="node" data-id="PP" data-label="principal-picker" data-shape="rectangle">
  <rect x="78.39499999999995" y="92.9" width="136.05700000000002" height="36.900000000000006" rx="0" ry="0" fill="var(--_node-fill)" stroke="var(--_node-stroke)" stroke-width="0.75" />
  <text x="146.42349999999996" y="111.35000000000001" text-anchor="middle" font-size="13" font-weight="500" fill="var(--_text)" dy="4.55">principal-picker</text>
</g>
<g class="node" data-id="RM" data-label="role-menu" data-shape="rectangle">
  <rect x="242.45199999999997" y="177.8" width="100.489" height="36.900000000000006" rx="0" ry="0" fill="var(--_node-fill)" stroke="var(--_node-stroke)" stroke-width="0.75" />
  <text x="292.69649999999996" y="196.25" text-anchor="middle" font-size="13" font-weight="500" fill="var(--_text)" dy="4.55">role-menu</text>
</g>
<g class="node" data-id="PD" data-label="PrincipalDirectory" data-shape="rectangle">
  <rect x="70.61449999999996" y="177.8" width="151.618" height="36.900000000000006" rx="0" ry="0" fill="var(--_node-fill)" stroke="var(--_node-stroke)" stroke-width="0.75" />
  <text x="146.42349999999996" y="196.25" text-anchor="middle" font-size="13" font-weight="500" fill="var(--_text)" dy="4.55">PrincipalDirectory</text>
</g>
<g class="node" data-id="API" data-label="searchPrincipals / fetchPrincipalsByIds" data-shape="rectangle">
  <rect x="8" y="262.70000000000005" width="276.8469999999999" height="36.900000000000006" rx="0" ry="0" fill="var(--_node-fill)" stroke="var(--_node-stroke)" stroke-width="0.75" />
  <text x="146.42349999999996" y="281.15000000000003" text-anchor="middle" font-size="13" font-weight="500" fill="var(--_text)" dy="4.55">searchPrincipals / fetchPrincipalsByIds</text>
</g>
</svg>`,chart:`flowchart TD
  MA["manage-access"] --> PP["principal-picker"]
  MA --> RM["role-menu"]
  PP --> PD["PrincipalDirectory"]
  PD --> API["searchPrincipals / fetchPrincipalsByIds"]`}),`
`,(0,n.jsx)(i,{children:(0,n.jsx)(r,{title:`Manage access`,href:`/atomic-angular/access/manage-access`,children:(0,n.jsx)(t.p,{children:`Owners, readers, make public, custom switches, injected principals.`})})})]})}function c(e={}){let{wrapper:t}=e.components||{};return t?(0,n.jsx)(t,{...e,children:(0,n.jsx)(s,{...e})}):s(e)}function l(e,t){throw Error(`Expected `+(t?`component`:`object`)+" `"+e+"` to be defined: you likely forgot to import, pass, or provide it.")}export{i as _markdown,c as default,r as frontmatter,a as structuredData,o as toc};