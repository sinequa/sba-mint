import{r as e}from"./rolldown-runtime-XKyaHtl9.js";import{t}from"./jsx-runtime-LKYXHABd.js";var n=e(t()),r={title:`Upload documents`,description:`Stage files, send them to a workspace as one batch over tus, and follow each one from upload to indexed — with retries and session recovery.`,icon:`Upload`},i=`

Uploading goes through \`UploadService\`: it sends the files to the tus endpoint, then follows the indexing of each
one until the document is in the workspace. \`<upload-tracker>\` shows that progress, and \`UploadDocuments\` is the
dialog that stages the files first.

## Minimal example [#minimal-example]

<CodeSample id="upload-documents-basic" title="An upload button and the tracker">
  <Lang value="angular">
    \`\`\`ts title="upload.component.ts"
    import { Component } from "@angular/core";
    import { UploadDocuments, UploadTracker, type Workspace } from "@sinequa/atomic-angular/document-workspaces";

    @Component({
      selector: "upload-example",
      imports: [UploadTracker],
      template: \`
        <button (click)="upload()">Upload documents…</button>
        <upload-tracker />
      \`,
    })
    export class UploadExample {
      /** A workspace the user can write to, e.g. the one a detail view is showing. */
      workspace!: Pick<Workspace, "id" | "name" | "currentUserRole">;

      upload() {
        void UploadDocuments.call({ workspace: this.workspace, endpoint: "/tus" });
      }
    }
    \`\`\`
  </Lang>
</CodeSample>

\`UploadDocuments.call()\` without an injector needs \`provideCallable()\` from \`@sinequa/galactik\` in the providers.
The dialog refuses to open for someone who cannot write to the workspace and ends with \`dialog-cancel\`.

## How it works [#how-it-works]

The dialog only *stages*: nothing leaves the browser until "Upload" is pressed, so the whole selection goes out as
**one** ingest job instead of each drop starting its own. Dismissing the dialog any other way discards the selection.
Two files with the same name collapse into one, because a document is addressed as \`<jobId>/<fileName>\` and two
files sharing a name inside a job would collide on the server.

<Mermaid
  svg="<svg xmlns=&#x22;http://www.w3.org/2000/svg&#x22; viewBox=&#x22;0 0 681.962 350&#x22; width=&#x22;681.962&#x22; height=&#x22;350&#x22; style=&#x22;--bg:var(--color-fd-card);--fg:var(--color-fd-foreground);--line:var(--color-fd-muted-foreground);--accent:var(--color-fd-primary);--muted:var(--color-fd-muted-foreground);--surface:var(--color-fd-secondary);--border:color-mix(in oklab, var(--color-fd-muted-foreground) 70%, var(--color-fd-border))&#x22;>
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
  <marker id=&#x22;seq-arrow&#x22; markerWidth=&#x22;8&#x22; markerHeight=&#x22;5&#x22; refX=&#x22;8&#x22; refY=&#x22;2.5&#x22; orient=&#x22;auto-start-reverse&#x22;>
    <polygon points=&#x22;0 0, 8 2.5, 0 5&#x22; fill=&#x22;var(--_arrow)&#x22; />
  </marker>
  <marker id=&#x22;seq-arrow-open&#x22; markerWidth=&#x22;8&#x22; markerHeight=&#x22;5&#x22; refX=&#x22;8&#x22; refY=&#x22;2.5&#x22; orient=&#x22;auto-start-reverse&#x22;>
    <polyline points=&#x22;0 0, 8 2.5, 0 5&#x22; fill=&#x22;none&#x22; stroke=&#x22;var(--_arrow)&#x22; stroke-width=&#x22;1&#x22; />
  </marker>
</defs>
<line class=&#x22;lifeline&#x22; data-actor=&#x22;U&#x22; x1=&#x22;70&#x22; y1=&#x22;70&#x22; x2=&#x22;70&#x22; y2=&#x22;320&#x22; stroke=&#x22;var(--_line)&#x22; stroke-width=&#x22;0.75&#x22; stroke-dasharray=&#x22;6 4&#x22; />
<line class=&#x22;lifeline&#x22; data-actor=&#x22;D&#x22; x1=&#x22;220.327&#x22; y1=&#x22;70&#x22; x2=&#x22;220.327&#x22; y2=&#x22;320&#x22; stroke=&#x22;var(--_line)&#x22; stroke-width=&#x22;0.75&#x22; stroke-dasharray=&#x22;6 4&#x22; />
<line class=&#x22;lifeline&#x22; data-actor=&#x22;S&#x22; x1=&#x22;392.089&#x22; y1=&#x22;70&#x22; x2=&#x22;392.089&#x22; y2=&#x22;320&#x22; stroke=&#x22;var(--_line)&#x22; stroke-width=&#x22;0.75&#x22; stroke-dasharray=&#x22;6 4&#x22; />
<line class=&#x22;lifeline&#x22; data-actor=&#x22;T&#x22; x1=&#x22;572.7429999999999&#x22; y1=&#x22;70&#x22; x2=&#x22;572.7429999999999&#x22; y2=&#x22;320&#x22; stroke=&#x22;var(--_line)&#x22; stroke-width=&#x22;0.75&#x22; stroke-dasharray=&#x22;6 4&#x22; />
<g class=&#x22;message&#x22; data-from=&#x22;U&#x22; data-to=&#x22;D&#x22; data-label=&#x22;drops files, presses Upload&#x22; data-line-style=&#x22;solid&#x22; data-arrow-head=&#x22;filled&#x22; data-self=&#x22;false&#x22;>
  <line x1=&#x22;70&#x22; y1=&#x22;90&#x22; x2=&#x22;220.327&#x22; y2=&#x22;90&#x22; stroke=&#x22;var(--_line)&#x22; stroke-width=&#x22;1&#x22; marker-end=&#x22;url(#seq-arrow)&#x22; />
  <text x=&#x22;145.1635&#x22; y=&#x22;80&#x22; font-size=&#x22;11&#x22; text-anchor=&#x22;middle&#x22; font-weight=&#x22;400&#x22; fill=&#x22;var(--_text-muted)&#x22; dy=&#x22;3.8499999999999996&#x22;>drops files, presses Upload</text>
</g>
<g class=&#x22;message&#x22; data-from=&#x22;D&#x22; data-to=&#x22;S&#x22; data-label=&#x22;addFiles(workspace, files, endpoint)&#x22; data-line-style=&#x22;solid&#x22; data-arrow-head=&#x22;filled&#x22; data-self=&#x22;false&#x22;>
  <line x1=&#x22;220.327&#x22; y1=&#x22;130&#x22; x2=&#x22;392.089&#x22; y2=&#x22;130&#x22; stroke=&#x22;var(--_line)&#x22; stroke-width=&#x22;1&#x22; marker-end=&#x22;url(#seq-arrow)&#x22; />
  <text x=&#x22;306.20799999999997&#x22; y=&#x22;120&#x22; font-size=&#x22;11&#x22; text-anchor=&#x22;middle&#x22; font-weight=&#x22;400&#x22; fill=&#x22;var(--_text-muted)&#x22; dy=&#x22;3.8499999999999996&#x22;>addFiles(workspace, files, endpoint)</text>
</g>
<g class=&#x22;message&#x22; data-from=&#x22;S&#x22; data-to=&#x22;T&#x22; data-label=&#x22;track(files)&#x22; data-line-style=&#x22;solid&#x22; data-arrow-head=&#x22;filled&#x22; data-self=&#x22;false&#x22;>
  <line x1=&#x22;392.089&#x22; y1=&#x22;170&#x22; x2=&#x22;572.7429999999999&#x22; y2=&#x22;170&#x22; stroke=&#x22;var(--_line)&#x22; stroke-width=&#x22;1&#x22; marker-end=&#x22;url(#seq-arrow)&#x22; />
  <text x=&#x22;482.41599999999994&#x22; y=&#x22;160&#x22; font-size=&#x22;11&#x22; text-anchor=&#x22;middle&#x22; font-weight=&#x22;400&#x22; fill=&#x22;var(--_text-muted)&#x22; dy=&#x22;3.8499999999999996&#x22;>track(files)</text>
</g>
<g class=&#x22;message&#x22; data-from=&#x22;S&#x22; data-to=&#x22;S&#x22; data-label=&#x22;tus upload, then poll the job status&#x22; data-line-style=&#x22;solid&#x22; data-arrow-head=&#x22;filled&#x22; data-self=&#x22;true&#x22;>
  <polyline points=&#x22;392.089,210 422.089,210 422.089,230 392.089,230&#x22; fill=&#x22;none&#x22; stroke=&#x22;var(--_line)&#x22; stroke-width=&#x22;1&#x22; marker-end=&#x22;url(#seq-arrow)&#x22; />
  <text x=&#x22;430.089&#x22; y=&#x22;220&#x22; font-size=&#x22;11&#x22; text-anchor=&#x22;start&#x22; font-weight=&#x22;400&#x22; fill=&#x22;var(--_text-muted)&#x22; dy=&#x22;3.8499999999999996&#x22;>tus upload, then poll the job status</text>
</g>
<g class=&#x22;message&#x22; data-from=&#x22;S&#x22; data-to=&#x22;T&#x22; data-label=&#x22;progress, indexing, done or error&#x22; data-line-style=&#x22;solid&#x22; data-arrow-head=&#x22;filled&#x22; data-self=&#x22;false&#x22;>
  <line x1=&#x22;392.089&#x22; y1=&#x22;280&#x22; x2=&#x22;572.7429999999999&#x22; y2=&#x22;280&#x22; stroke=&#x22;var(--_line)&#x22; stroke-width=&#x22;1&#x22; marker-end=&#x22;url(#seq-arrow)&#x22; />
  <text x=&#x22;482.41599999999994&#x22; y=&#x22;270&#x22; font-size=&#x22;11&#x22; text-anchor=&#x22;middle&#x22; font-weight=&#x22;400&#x22; fill=&#x22;var(--_text-muted)&#x22; dy=&#x22;3.8499999999999996&#x22;>progress, indexing, done or error</text>
</g>
<g class=&#x22;actor&#x22; data-id=&#x22;U&#x22; data-label=&#x22;User&#x22; data-type=&#x22;participant&#x22;>
  <rect x=&#x22;30&#x22; y=&#x22;30&#x22; width=&#x22;80&#x22; height=&#x22;40&#x22; rx=&#x22;4&#x22; ry=&#x22;4&#x22; fill=&#x22;var(--_node-fill)&#x22; stroke=&#x22;var(--_node-stroke)&#x22; stroke-width=&#x22;1&#x22; />
  <text x=&#x22;70&#x22; y=&#x22;50&#x22; font-size=&#x22;13&#x22; text-anchor=&#x22;middle&#x22; font-weight=&#x22;500&#x22; fill=&#x22;var(--_text)&#x22; dy=&#x22;4.55&#x22;>User</text>
</g>
<g class=&#x22;actor&#x22; data-id=&#x22;D&#x22; data-label=&#x22;UploadDocuments&#x22; data-type=&#x22;participant&#x22;>
  <rect x=&#x22;150&#x22; y=&#x22;30&#x22; width=&#x22;140.654&#x22; height=&#x22;40&#x22; rx=&#x22;4&#x22; ry=&#x22;4&#x22; fill=&#x22;var(--_node-fill)&#x22; stroke=&#x22;var(--_node-stroke)&#x22; stroke-width=&#x22;1&#x22; />
  <text x=&#x22;220.327&#x22; y=&#x22;50&#x22; font-size=&#x22;13&#x22; text-anchor=&#x22;middle&#x22; font-weight=&#x22;500&#x22; fill=&#x22;var(--_text)&#x22; dy=&#x22;4.55&#x22;>UploadDocuments</text>
</g>
<g class=&#x22;actor&#x22; data-id=&#x22;S&#x22; data-label=&#x22;UploadService&#x22; data-type=&#x22;participant&#x22;>
  <rect x=&#x22;330.654&#x22; y=&#x22;30&#x22; width=&#x22;122.86999999999999&#x22; height=&#x22;40&#x22; rx=&#x22;4&#x22; ry=&#x22;4&#x22; fill=&#x22;var(--_node-fill)&#x22; stroke=&#x22;var(--_node-stroke)&#x22; stroke-width=&#x22;1&#x22; />
  <text x=&#x22;392.089&#x22; y=&#x22;50&#x22; font-size=&#x22;13&#x22; text-anchor=&#x22;middle&#x22; font-weight=&#x22;500&#x22; fill=&#x22;var(--_text)&#x22; dy=&#x22;4.55&#x22;>UploadService</text>
</g>
<g class=&#x22;actor&#x22; data-id=&#x22;T&#x22; data-label=&#x22;UploadTrackerStore&#x22; data-type=&#x22;participant&#x22;>
  <rect x=&#x22;493.52399999999994&#x22; y=&#x22;30&#x22; width=&#x22;158.438&#x22; height=&#x22;40&#x22; rx=&#x22;4&#x22; ry=&#x22;4&#x22; fill=&#x22;var(--_node-fill)&#x22; stroke=&#x22;var(--_node-stroke)&#x22; stroke-width=&#x22;1&#x22; />
  <text x=&#x22;572.7429999999999&#x22; y=&#x22;50&#x22; font-size=&#x22;13&#x22; text-anchor=&#x22;middle&#x22; font-weight=&#x22;500&#x22; fill=&#x22;var(--_text)&#x22; dy=&#x22;4.55&#x22;>UploadTrackerStore</text>
</g>
</svg>"
  chart="sequenceDiagram
  participant U as User
  participant D as UploadDocuments
  participant S as UploadService
  participant T as UploadTrackerStore
  U->>D: drops files, presses Upload
  D->>S: addFiles(workspace, files, endpoint)
  S->>T: track(files)
  S->>S: tus upload, then poll the job status
  S->>T: progress, indexing, done or error"
/>

While a job is moving, the service matches the server's documents listing to the tracked files by job and file name
(the server names a document \`/DocUpload/DocUpload/|<containerId>/<fileName>\`, not \`<jobId>/<fileName>\`), and a file
takes the server's id as soon as the listing shows it — that is the id a delete needs. \`sent_for_indexing\` counts as
\`indexing\`, and a file completes when its job does. The workspace detail only lists documents that are indexed or
being indexed: transfers and failures stay in the tracker.

The tracker shows what the status API reports, **job by job** — never a list of files built on the client. Each job
has its upload status and percentage, and its indexing status and percentage; the only files it names are the ones
the job reports in \`errors\` and \`rejected\`, and a job with neither has no file list. Inside a workspace
(\`watch(workspaceId)\`) the tracker shows the jobs of that workspace only; on the workspaces list it shows every job,
grouped by \`workspaceName\`. A job the API stops returning (a couple of minutes after it ends) leaves the tracker.
The files this client is sending are kept on the side, only to cancel or retry them.

The tracker only reads \`UploadTrackerStore\`, so it shows whatever is in it: \`applyStatus(entries)\` takes what the
status API says, which is also how you can drive it in a test or a demo, without any network.

## Recipes [#recipes]

### Send files without the dialog [#send-files-without-the-dialog]

<CodeSample id="upload-documents-service" title="UploadService.addFiles">
  <Lang value="angular">
    \`\`\`ts title="drop.component.ts"
    import { Component, inject } from "@angular/core";
    import { UploadService } from "@sinequa/atomic-angular/document-workspaces";

    @Component({
      selector: "drop-example",
      template: \`<input type="file" multiple (change)="send($event)" />\`,
    })
    export class DropExample {
      private readonly uploads = inject(UploadService);

      send(event: Event) {
        const files = Array.from((event.target as HTMLInputElement).files ?? []);
        this.uploads.addFiles({ id: "w1", name: "Legal" }, files, { endpoint: "/tus" });
      }
    }
    \`\`\`
  </Lang>
</CodeSample>

\`addFiles\` returns the tracked id of each file, in order. \`cancel(id)\`, \`retry(id)\` and \`resumeStalled()\` act on
tracked uploads. \`watch(workspaceId)\` tells the service which workspace is open, so that the status polling is scoped
to it and starts when that workspace already holds documents that are not finished — a page reload loses every
local upload handle, and the listing is then the only way to know. \`<workspace-detail>\` calls it for the workspace it shows.

## Pitfalls [#pitfalls]

<Accordions>
  <Accordion title="The tracker shows nothing after addFiles">
    \`<upload-tracker>\` has to be in the page: the service only fills the store. \`<workspaces-shell>\` includes it;
    with the parts, add \`<upload-tracker />\` once, anywhere that stays on screen.
  </Accordion>

  <Accordion title="An upload is marked failed after the connection came back">
    Uploads retry on their own, with a back-off, and a 401 triggers a silent re-authentication before they resume.
    A failure that persists is shown with a retry button, and the connection banner says whether the library is retrying
    or the session is gone — in which case "Retry" probes the session again.
  </Accordion>
</Accordions>

## What's next [#whats-next]

<Cards>
  <Card title="List and detail" href="/atomic-angular/workspaces/list-and-detail">
    Where the upload button lives.
  </Card>
</Cards>
`,a={contents:[{heading:void 0,content:"Uploading goes through `UploadService`: it sends the files to the tus endpoint, then follows the indexing of each\none until the document is in the workspace. `<upload-tracker>` shows that progress, and `UploadDocuments` is the\ndialog that stages the files first."},{heading:`minimal-example`,content:"`UploadDocuments.call()` without an injector needs `provideCallable()` from `@sinequa/galactik` in the providers.\nThe dialog refuses to open for someone who cannot write to the workspace and ends with `dialog-cancel`."},{heading:`how-it-works`,content:`The dialog only *stages*: nothing leaves the browser until "Upload" is pressed, so the whole selection goes out as
**one** ingest job instead of each drop starting its own. Dismissing the dialog any other way discards the selection.
Two files with the same name collapse into one, because a document is addressed as \`<jobId>/<fileName>\` and two
files sharing a name inside a job would collide on the server.`},{heading:`how-it-works`,content:"While a job is moving, the service matches the server's documents listing to the tracked files by job and file name\n(the server names a document `/DocUpload/DocUpload/|<containerId>/<fileName>`, not `<jobId>/<fileName>`), and a file\ntakes the server's id as soon as the listing shows it — that is the id a delete needs. `sent_for_indexing` counts as\n`indexing`, and a file completes when its job does. The workspace detail only lists documents that are indexed or\nbeing indexed: transfers and failures stay in the tracker."},{heading:`how-it-works`,content:"The tracker shows what the status API reports, **job by job** — never a list of files built on the client. Each job\nhas its upload status and percentage, and its indexing status and percentage; the only files it names are the ones\nthe job reports in `errors` and `rejected`, and a job with neither has no file list. Inside a workspace\n(`watch(workspaceId)`) the tracker shows the jobs of that workspace only; on the workspaces list it shows every job,\ngrouped by `workspaceName`. A job the API stops returning (a couple of minutes after it ends) leaves the tracker.\nThe files this client is sending are kept on the side, only to cancel or retry them."},{heading:`how-it-works`,content:"The tracker only reads `UploadTrackerStore`, so it shows whatever is in it: `applyStatus(entries)` takes what the\nstatus API says, which is also how you can drive it in a test or a demo, without any network."},{heading:`send-files-without-the-dialog`,content:"`addFiles` returns the tracked id of each file, in order. `cancel(id)`, `retry(id)` and `resumeStalled()` act on\ntracked uploads. `watch(workspaceId)` tells the service which workspace is open, so that the status polling is scoped\nto it and starts when that workspace already holds documents that are not finished — a page reload loses every\nlocal upload handle, and the listing is then the only way to know. `<workspace-detail>` calls it for the workspace it shows."},{heading:`pitfalls`,content:"`<upload-tracker>` has to be in the page: the service only fills the store. `<workspaces-shell>` includes it;\nwith the parts, add `<upload-tracker />` once, anywhere that stays on screen."},{heading:`pitfalls`,content:`Uploads retry on their own, with a back-off, and a 401 triggers a silent re-authentication before they resume.
A failure that persists is shown with a retry button, and the connection banner says whether the library is retrying
or the session is gone — in which case "Retry" probes the session again.`},{heading:`whats-next`,content:`Where the upload button lives.`}],headings:[{id:`minimal-example`,content:`Minimal example`},{id:`how-it-works`,content:`How it works`},{id:`recipes`,content:`Recipes`},{id:`send-files-without-the-dialog`,content:`Send files without the dialog`},{id:`pitfalls`,content:`Pitfalls`},{id:`whats-next`,content:`What's next`}]},o=[{depth:2,url:`#minimal-example`,title:(0,n.jsx)(n.Fragment,{children:`Minimal example`})},{depth:2,url:`#how-it-works`,title:(0,n.jsx)(n.Fragment,{children:`How it works`})},{depth:2,url:`#recipes`,title:(0,n.jsx)(n.Fragment,{children:`Recipes`})},{depth:3,url:`#send-files-without-the-dialog`,title:(0,n.jsx)(n.Fragment,{children:`Send files without the dialog`})},{depth:2,url:`#pitfalls`,title:(0,n.jsx)(n.Fragment,{children:`Pitfalls`})},{depth:2,url:`#whats-next`,title:(0,n.jsx)(n.Fragment,{children:`What's next`})}];function s(e){let t={code:`code`,em:`em`,h2:`h2`,h3:`h3`,p:`p`,pre:`pre`,span:`span`,strong:`strong`,...e.components},{Accordion:r,Accordions:i,Card:a,Cards:o,CodeSample:s,Lang:c,Mermaid:u}=t;return r||l(`Accordion`,!0),i||l(`Accordions`,!0),a||l(`Card`,!0),o||l(`Cards`,!0),s||l(`CodeSample`,!0),c||l(`Lang`,!0),u||l(`Mermaid`,!0),(0,n.jsxs)(n.Fragment,{children:[(0,n.jsxs)(t.p,{children:[`Uploading goes through `,(0,n.jsx)(t.code,{children:`UploadService`}),`: it sends the files to the tus endpoint, then follows the indexing of each
one until the document is in the workspace. `,(0,n.jsx)(t.code,{children:`<upload-tracker>`}),` shows that progress, and `,(0,n.jsx)(t.code,{children:`UploadDocuments`}),` is the
dialog that stages the files first.`]}),`
`,(0,n.jsx)(t.h2,{id:`minimal-example`,children:`Minimal example`}),`
`,(0,n.jsx)(s,{id:`upload-documents-basic`,title:`An upload button and the tracker`,children:(0,n.jsx)(c,{value:`angular`,children:(0,n.jsx)(n.Fragment,{children:(0,n.jsx)(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-light":`#24292e`,"--shiki-dark":`#e1e4e8`,"--shiki-light-bg":`#fff`,"--shiki-dark-bg":`#24292e`},tabIndex:`0`,title:`upload.component.ts`,icon:`<svg viewBox="0 0 24 24"><path d="M1.125 0C.502 0 0 .502 0 1.125v21.75C0 23.498.502 24 1.125 24h21.75c.623 0 1.125-.502 1.125-1.125V1.125C24 .502 23.498 0 22.875 0zm17.363 9.75c.612 0 1.154.037 1.627.111a6.38 6.38 0 0 1 1.306.34v2.458a3.95 3.95 0 0 0-.643-.361 5.093 5.093 0 0 0-.717-.26 5.453 5.453 0 0 0-1.426-.2c-.3 0-.573.028-.819.086a2.1 2.1 0 0 0-.623.242c-.17.104-.3.229-.393.374a.888.888 0 0 0-.14.49c0 .196.053.373.156.529.104.156.252.304.443.444s.423.276.696.41c.273.135.582.274.926.416.47.197.892.407 1.266.628.374.222.695.473.963.753.268.279.472.598.614.957.142.359.214.776.214 1.253 0 .657-.125 1.21-.373 1.656a3.033 3.033 0 0 1-1.012 1.085 4.38 4.38 0 0 1-1.487.596c-.566.12-1.163.18-1.79.18a9.916 9.916 0 0 1-1.84-.164 5.544 5.544 0 0 1-1.512-.493v-2.63a5.033 5.033 0 0 0 3.237 1.2c.333 0 .624-.03.872-.09.249-.06.456-.144.623-.25.166-.108.29-.234.373-.38a1.023 1.023 0 0 0-.074-1.089 2.12 2.12 0 0 0-.537-.5 5.597 5.597 0 0 0-.807-.444 27.72 27.72 0 0 0-1.007-.436c-.918-.383-1.602-.852-2.053-1.405-.45-.553-.676-1.222-.676-2.005 0-.614.123-1.141.369-1.582.246-.441.58-.804 1.004-1.089a4.494 4.494 0 0 1 1.47-.629 7.536 7.536 0 0 1 1.77-.201zm-15.113.188h9.563v2.166H9.506v9.646H6.789v-9.646H3.375z" fill="currentColor" /></svg>`,children:(0,n.jsxs)(t.code,{children:[(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`import`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` { Component } `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`from`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:` "@angular/core"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`;`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`import`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` { UploadDocuments, UploadTracker, `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`type`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` Workspace } `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`from`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:` "@sinequa/atomic-angular/document-workspaces"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`;`})]}),`
`,(0,n.jsx)(t.span,{className:`line`}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`@`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:`Component`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`({`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`  selector: `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`"upload-example"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`,`})]}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`  imports: [UploadTracker],`})}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`  template: `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:"`"})]}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`    <button (click)="upload()">Upload documents…</button>`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`    <upload-tracker />`})}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:"  `"}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`,`})]}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`})`})}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`export`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:` class`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:` UploadExample`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` {`})]}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#6A737D`,"--shiki-dark":`#6A737D`},children:`  /** A workspace the user can write to, e.g. the one a detail view is showing. */`})}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#E36209`,"--shiki-dark":`#FFAB70`},children:`  workspace`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`!:`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:` Pick`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`<`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:`Workspace`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`, `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`"id"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:` |`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:` "name"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:` |`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:` "currentUserRole"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`>;`})]}),`
`,(0,n.jsx)(t.span,{className:`line`}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:`  upload`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`() {`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`    void`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` UploadDocuments.`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:`call`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`({ workspace: `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#005CC5`,"--shiki-dark":`#79B8FF`},children:`this`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`.workspace, endpoint: `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`"/tus"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` });`})]}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`  }`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`}`})})]})})})})}),`
`,(0,n.jsxs)(t.p,{children:[(0,n.jsx)(t.code,{children:`UploadDocuments.call()`}),` without an injector needs `,(0,n.jsx)(t.code,{children:`provideCallable()`}),` from `,(0,n.jsx)(t.code,{children:`@sinequa/galactik`}),` in the providers.
The dialog refuses to open for someone who cannot write to the workspace and ends with `,(0,n.jsx)(t.code,{children:`dialog-cancel`}),`.`]}),`
`,(0,n.jsx)(t.h2,{id:`how-it-works`,children:`How it works`}),`
`,(0,n.jsxs)(t.p,{children:[`The dialog only `,(0,n.jsx)(t.em,{children:`stages`}),`: nothing leaves the browser until "Upload" is pressed, so the whole selection goes out as
`,(0,n.jsx)(t.strong,{children:`one`}),` ingest job instead of each drop starting its own. Dismissing the dialog any other way discards the selection.
Two files with the same name collapse into one, because a document is addressed as `,(0,n.jsx)(t.code,{children:`<jobId>/<fileName>`}),` and two
files sharing a name inside a job would collide on the server.`]}),`
`,(0,n.jsx)(u,{svg:`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 681.962 350" width="681.962" height="350" style="--bg:var(--color-fd-card);--fg:var(--color-fd-foreground);--line:var(--color-fd-muted-foreground);--accent:var(--color-fd-primary);--muted:var(--color-fd-muted-foreground);--surface:var(--color-fd-secondary);--border:color-mix(in oklab, var(--color-fd-muted-foreground) 70%, var(--color-fd-border))">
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
  <marker id="seq-arrow" markerWidth="8" markerHeight="5" refX="8" refY="2.5" orient="auto-start-reverse">
    <polygon points="0 0, 8 2.5, 0 5" fill="var(--_arrow)" />
  </marker>
  <marker id="seq-arrow-open" markerWidth="8" markerHeight="5" refX="8" refY="2.5" orient="auto-start-reverse">
    <polyline points="0 0, 8 2.5, 0 5" fill="none" stroke="var(--_arrow)" stroke-width="1" />
  </marker>
</defs>
<line class="lifeline" data-actor="U" x1="70" y1="70" x2="70" y2="320" stroke="var(--_line)" stroke-width="0.75" stroke-dasharray="6 4" />
<line class="lifeline" data-actor="D" x1="220.327" y1="70" x2="220.327" y2="320" stroke="var(--_line)" stroke-width="0.75" stroke-dasharray="6 4" />
<line class="lifeline" data-actor="S" x1="392.089" y1="70" x2="392.089" y2="320" stroke="var(--_line)" stroke-width="0.75" stroke-dasharray="6 4" />
<line class="lifeline" data-actor="T" x1="572.7429999999999" y1="70" x2="572.7429999999999" y2="320" stroke="var(--_line)" stroke-width="0.75" stroke-dasharray="6 4" />
<g class="message" data-from="U" data-to="D" data-label="drops files, presses Upload" data-line-style="solid" data-arrow-head="filled" data-self="false">
  <line x1="70" y1="90" x2="220.327" y2="90" stroke="var(--_line)" stroke-width="1" marker-end="url(#seq-arrow)" />
  <text x="145.1635" y="80" font-size="11" text-anchor="middle" font-weight="400" fill="var(--_text-muted)" dy="3.8499999999999996">drops files, presses Upload</text>
</g>
<g class="message" data-from="D" data-to="S" data-label="addFiles(workspace, files, endpoint)" data-line-style="solid" data-arrow-head="filled" data-self="false">
  <line x1="220.327" y1="130" x2="392.089" y2="130" stroke="var(--_line)" stroke-width="1" marker-end="url(#seq-arrow)" />
  <text x="306.20799999999997" y="120" font-size="11" text-anchor="middle" font-weight="400" fill="var(--_text-muted)" dy="3.8499999999999996">addFiles(workspace, files, endpoint)</text>
</g>
<g class="message" data-from="S" data-to="T" data-label="track(files)" data-line-style="solid" data-arrow-head="filled" data-self="false">
  <line x1="392.089" y1="170" x2="572.7429999999999" y2="170" stroke="var(--_line)" stroke-width="1" marker-end="url(#seq-arrow)" />
  <text x="482.41599999999994" y="160" font-size="11" text-anchor="middle" font-weight="400" fill="var(--_text-muted)" dy="3.8499999999999996">track(files)</text>
</g>
<g class="message" data-from="S" data-to="S" data-label="tus upload, then poll the job status" data-line-style="solid" data-arrow-head="filled" data-self="true">
  <polyline points="392.089,210 422.089,210 422.089,230 392.089,230" fill="none" stroke="var(--_line)" stroke-width="1" marker-end="url(#seq-arrow)" />
  <text x="430.089" y="220" font-size="11" text-anchor="start" font-weight="400" fill="var(--_text-muted)" dy="3.8499999999999996">tus upload, then poll the job status</text>
</g>
<g class="message" data-from="S" data-to="T" data-label="progress, indexing, done or error" data-line-style="solid" data-arrow-head="filled" data-self="false">
  <line x1="392.089" y1="280" x2="572.7429999999999" y2="280" stroke="var(--_line)" stroke-width="1" marker-end="url(#seq-arrow)" />
  <text x="482.41599999999994" y="270" font-size="11" text-anchor="middle" font-weight="400" fill="var(--_text-muted)" dy="3.8499999999999996">progress, indexing, done or error</text>
</g>
<g class="actor" data-id="U" data-label="User" data-type="participant">
  <rect x="30" y="30" width="80" height="40" rx="4" ry="4" fill="var(--_node-fill)" stroke="var(--_node-stroke)" stroke-width="1" />
  <text x="70" y="50" font-size="13" text-anchor="middle" font-weight="500" fill="var(--_text)" dy="4.55">User</text>
</g>
<g class="actor" data-id="D" data-label="UploadDocuments" data-type="participant">
  <rect x="150" y="30" width="140.654" height="40" rx="4" ry="4" fill="var(--_node-fill)" stroke="var(--_node-stroke)" stroke-width="1" />
  <text x="220.327" y="50" font-size="13" text-anchor="middle" font-weight="500" fill="var(--_text)" dy="4.55">UploadDocuments</text>
</g>
<g class="actor" data-id="S" data-label="UploadService" data-type="participant">
  <rect x="330.654" y="30" width="122.86999999999999" height="40" rx="4" ry="4" fill="var(--_node-fill)" stroke="var(--_node-stroke)" stroke-width="1" />
  <text x="392.089" y="50" font-size="13" text-anchor="middle" font-weight="500" fill="var(--_text)" dy="4.55">UploadService</text>
</g>
<g class="actor" data-id="T" data-label="UploadTrackerStore" data-type="participant">
  <rect x="493.52399999999994" y="30" width="158.438" height="40" rx="4" ry="4" fill="var(--_node-fill)" stroke="var(--_node-stroke)" stroke-width="1" />
  <text x="572.7429999999999" y="50" font-size="13" text-anchor="middle" font-weight="500" fill="var(--_text)" dy="4.55">UploadTrackerStore</text>
</g>
</svg>`,chart:`sequenceDiagram
  participant U as User
  participant D as UploadDocuments
  participant S as UploadService
  participant T as UploadTrackerStore
  U->>D: drops files, presses Upload
  D->>S: addFiles(workspace, files, endpoint)
  S->>T: track(files)
  S->>S: tus upload, then poll the job status
  S->>T: progress, indexing, done or error`}),`
`,(0,n.jsxs)(t.p,{children:[`While a job is moving, the service matches the server's documents listing to the tracked files by job and file name
(the server names a document `,(0,n.jsx)(t.code,{children:`/DocUpload/DocUpload/|<containerId>/<fileName>`}),`, not `,(0,n.jsx)(t.code,{children:`<jobId>/<fileName>`}),`), and a file
takes the server's id as soon as the listing shows it — that is the id a delete needs. `,(0,n.jsx)(t.code,{children:`sent_for_indexing`}),` counts as
`,(0,n.jsx)(t.code,{children:`indexing`}),`, and a file completes when its job does. The workspace detail only lists documents that are indexed or
being indexed: transfers and failures stay in the tracker.`]}),`
`,(0,n.jsxs)(t.p,{children:[`The tracker shows what the status API reports, `,(0,n.jsx)(t.strong,{children:`job by job`}),` — never a list of files built on the client. Each job
has its upload status and percentage, and its indexing status and percentage; the only files it names are the ones
the job reports in `,(0,n.jsx)(t.code,{children:`errors`}),` and `,(0,n.jsx)(t.code,{children:`rejected`}),`, and a job with neither has no file list. Inside a workspace
(`,(0,n.jsx)(t.code,{children:`watch(workspaceId)`}),`) the tracker shows the jobs of that workspace only; on the workspaces list it shows every job,
grouped by `,(0,n.jsx)(t.code,{children:`workspaceName`}),`. A job the API stops returning (a couple of minutes after it ends) leaves the tracker.
The files this client is sending are kept on the side, only to cancel or retry them.`]}),`
`,(0,n.jsxs)(t.p,{children:[`The tracker only reads `,(0,n.jsx)(t.code,{children:`UploadTrackerStore`}),`, so it shows whatever is in it: `,(0,n.jsx)(t.code,{children:`applyStatus(entries)`}),` takes what the
status API says, which is also how you can drive it in a test or a demo, without any network.`]}),`
`,(0,n.jsx)(t.h2,{id:`recipes`,children:`Recipes`}),`
`,(0,n.jsx)(t.h3,{id:`send-files-without-the-dialog`,children:`Send files without the dialog`}),`
`,(0,n.jsx)(s,{id:`upload-documents-service`,title:`UploadService.addFiles`,children:(0,n.jsx)(c,{value:`angular`,children:(0,n.jsx)(n.Fragment,{children:(0,n.jsx)(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-light":`#24292e`,"--shiki-dark":`#e1e4e8`,"--shiki-light-bg":`#fff`,"--shiki-dark-bg":`#24292e`},tabIndex:`0`,title:`drop.component.ts`,icon:`<svg viewBox="0 0 24 24"><path d="M1.125 0C.502 0 0 .502 0 1.125v21.75C0 23.498.502 24 1.125 24h21.75c.623 0 1.125-.502 1.125-1.125V1.125C24 .502 23.498 0 22.875 0zm17.363 9.75c.612 0 1.154.037 1.627.111a6.38 6.38 0 0 1 1.306.34v2.458a3.95 3.95 0 0 0-.643-.361 5.093 5.093 0 0 0-.717-.26 5.453 5.453 0 0 0-1.426-.2c-.3 0-.573.028-.819.086a2.1 2.1 0 0 0-.623.242c-.17.104-.3.229-.393.374a.888.888 0 0 0-.14.49c0 .196.053.373.156.529.104.156.252.304.443.444s.423.276.696.41c.273.135.582.274.926.416.47.197.892.407 1.266.628.374.222.695.473.963.753.268.279.472.598.614.957.142.359.214.776.214 1.253 0 .657-.125 1.21-.373 1.656a3.033 3.033 0 0 1-1.012 1.085 4.38 4.38 0 0 1-1.487.596c-.566.12-1.163.18-1.79.18a9.916 9.916 0 0 1-1.84-.164 5.544 5.544 0 0 1-1.512-.493v-2.63a5.033 5.033 0 0 0 3.237 1.2c.333 0 .624-.03.872-.09.249-.06.456-.144.623-.25.166-.108.29-.234.373-.38a1.023 1.023 0 0 0-.074-1.089 2.12 2.12 0 0 0-.537-.5 5.597 5.597 0 0 0-.807-.444 27.72 27.72 0 0 0-1.007-.436c-.918-.383-1.602-.852-2.053-1.405-.45-.553-.676-1.222-.676-2.005 0-.614.123-1.141.369-1.582.246-.441.58-.804 1.004-1.089a4.494 4.494 0 0 1 1.47-.629 7.536 7.536 0 0 1 1.77-.201zm-15.113.188h9.563v2.166H9.506v9.646H6.789v-9.646H3.375z" fill="currentColor" /></svg>`,children:(0,n.jsxs)(t.code,{children:[(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`import`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` { Component, inject } `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`from`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:` "@angular/core"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`;`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`import`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` { UploadService } `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`from`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:` "@sinequa/atomic-angular/document-workspaces"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`;`})]}),`
`,(0,n.jsx)(t.span,{className:`line`}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`@`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:`Component`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`({`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`  selector: `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`"drop-example"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`,`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`  template: `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:'`<input type="file" multiple (change)="send($event)" />`'}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`,`})]}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`})`})}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`export`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:` class`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:` DropExample`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` {`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`  private`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:` readonly`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#E36209`,"--shiki-dark":`#FFAB70`},children:` uploads`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:` =`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:` inject`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`(UploadService);`})]}),`
`,(0,n.jsx)(t.span,{className:`line`}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:`  send`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`(`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#E36209`,"--shiki-dark":`#FFAB70`},children:`event`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`:`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:` Event`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`) {`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`    const`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#005CC5`,"--shiki-dark":`#79B8FF`},children:` files`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:` =`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` Array.`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:`from`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`((event.target `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`as`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:` HTMLInputElement`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`).files `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`??`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` []);`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#005CC5`,"--shiki-dark":`#79B8FF`},children:`    this`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`.uploads.`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:`addFiles`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`({ id: `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`"w1"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`, name: `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`"Legal"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` }, files, { endpoint: `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`"/tus"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` });`})]}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`  }`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`}`})})]})})})})}),`
`,(0,n.jsxs)(t.p,{children:[(0,n.jsx)(t.code,{children:`addFiles`}),` returns the tracked id of each file, in order. `,(0,n.jsx)(t.code,{children:`cancel(id)`}),`, `,(0,n.jsx)(t.code,{children:`retry(id)`}),` and `,(0,n.jsx)(t.code,{children:`resumeStalled()`}),` act on
tracked uploads. `,(0,n.jsx)(t.code,{children:`watch(workspaceId)`}),` tells the service which workspace is open, so that the status polling is scoped
to it and starts when that workspace already holds documents that are not finished — a page reload loses every
local upload handle, and the listing is then the only way to know. `,(0,n.jsx)(t.code,{children:`<workspace-detail>`}),` calls it for the workspace it shows.`]}),`
`,(0,n.jsx)(t.h2,{id:`pitfalls`,children:`Pitfalls`}),`
`,(0,n.jsxs)(i,{children:[(0,n.jsx)(r,{title:`The tracker shows nothing after addFiles`,children:(0,n.jsxs)(t.p,{children:[(0,n.jsx)(t.code,{children:`<upload-tracker>`}),` has to be in the page: the service only fills the store. `,(0,n.jsx)(t.code,{children:`<workspaces-shell>`}),` includes it;
with the parts, add `,(0,n.jsx)(t.code,{children:`<upload-tracker />`}),` once, anywhere that stays on screen.`]})}),(0,n.jsx)(r,{title:`An upload is marked failed after the connection came back`,children:(0,n.jsx)(t.p,{children:`Uploads retry on their own, with a back-off, and a 401 triggers a silent re-authentication before they resume.
A failure that persists is shown with a retry button, and the connection banner says whether the library is retrying
or the session is gone — in which case "Retry" probes the session again.`})})]}),`
`,(0,n.jsx)(t.h2,{id:`whats-next`,children:`What's next`}),`
`,(0,n.jsx)(o,{children:(0,n.jsx)(a,{title:`List and detail`,href:`/atomic-angular/workspaces/list-and-detail`,children:(0,n.jsx)(t.p,{children:`Where the upload button lives.`})})})]})}function c(e={}){let{wrapper:t}=e.components||{};return t?(0,n.jsx)(t,{...e,children:(0,n.jsx)(s,{...e})}):s(e)}function l(e,t){throw Error(`Expected `+(t?`component`:`object`)+" `"+e+"` to be defined: you likely forgot to import, pass, or provide it.")}export{i as _markdown,c as default,r as frontmatter,a as structuredData,o as toc};