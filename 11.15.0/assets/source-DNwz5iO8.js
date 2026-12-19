import{r as e}from"./rolldown-runtime-XKyaHtl9.js";import{t}from"./jsx-runtime-LKYXHABd.js";var n=e(t()),r={title:`Endpoints`,description:`Every Sinequa endpoint the library covers, the client method that reaches it, and the free function behind it.`,icon:`Table2`},i=`

Each entry is one call, three ways. The REST endpoint and its return type on the first line; below them the
**client method**, which is the form this documentation teaches, and the **free function** — the same call
running on the default client. See [The client](/atomic/core/client) for when each is appropriate.

<InlineTOC
  items="[
{ title: &#x22;Search&#x22;, url: &#x22;#search&#x22;, depth: 2 },
{ title: &#x22;Documents&#x22;, url: &#x22;#documents&#x22;, depth: 2 },
{ title: &#x22;Application configuration&#x22;, url: &#x22;#application-configuration&#x22;, depth: 2 },
{ title: &#x22;Identity&#x22;, url: &#x22;#identity&#x22;, depth: 2 },
{ title: &#x22;User data&#x22;, url: &#x22;#user-data&#x22;, depth: 2 },
{ title: &#x22;Agent Workspace&#x22;, url: &#x22;#agent-workspace&#x22;, depth: 2 },
{ title: &#x22;Authentication&#x22;, url: &#x22;#authentication&#x22;, depth: 2 },
]"
/>

## Search [#search]

<ApiTable
  rows="[
  {
    endpoint: &#x22;POST api/v1/query&#x22;,
    client: &#x22;query.search(query, audit?, intent?)&#x22;,
    free: &#x22;fetchQuery&#x22;,
    returns: &#x22;Result & ResultPages&#x22;,
    note: &#x22;The declared type is Result; the pagination fields need a cast.&#x22;,
  },
  {
    endpoint: &#x22;POST api/v1/multi&#x22;,
    client: &#x22;query.bulk(queries, mode?, audit?)&#x22;,
    free: &#x22;fetchBulkQuery&#x22;,
    returns: &#x22;Result[]&#x22;,
    note: &#x22;Positional: result i answers query i.&#x22;,
  },
  {
    endpoint: &#x22;POST api/v1/query&#x22;,
    client: &#x22;query.aggregate(agg | aggs[], query, audit?, count?)&#x22;,
    free: &#x22;fetchAggregation&#x22;,
    returns: &#x22;Aggregation | Aggregation[]&#x22;,
    note: 'action: &#x22;aggregate&#x22; — the response is an AggregateResult, not a Result.',
  },
  {
    endpoint: &#x22;POST api/v1/queryintent&#x22;,
    client: &#x22;query.intent(query)&#x22;,
    free: &#x22;fetchQueryIntent&#x22;,
    returns: &#x22;QueryIntentMatch[]&#x22;,
  },
  {
    endpoint: &#x22;POST api/v1/search.suggest&#x22;,
    client: &#x22;suggest.list(name, text, params?)&#x22;,
    free: &#x22;fetchSuggestions&#x22;,
    returns: &#x22;Suggestion[]&#x22;,
  },
  {
    endpoint: &#x22;POST api/v1/suggestfield&#x22;,
    client: &#x22;suggest.field(text, fields, query?)&#x22;,
    free: &#x22;fetchSuggestField&#x22;,
    returns: &#x22;Suggestion[]&#x22;,
  },
  {
    endpoint: &#x22;POST api/v1/search.dataset/{ws}/{name}&#x22;,
    client: &#x22;dataset.get(ws, name, params?)&#x22;,
    free: &#x22;fetchDataset&#x22;,
    returns: &#x22;Result&#x22;,
    note: &#x22;Throws on a dataset error envelope.&#x22;,
  },
  {
    endpoint: &#x22;POST api/v1/search.dataset/{ws}&#x22;,
    client: &#x22;dataset.getMany(ws, { datasets?, parameters? })&#x22;,
    free: &#x22;fetchDatasets&#x22;,
    returns: &#x22;DataSet<Result>&#x22;,
    note: &#x22;Does not throw: a failed dataset arrives as a DatasetError entry.&#x22;,
  },
  {
    endpoint: &#x22;GET api/v1/search.dataset/{ws}&#x22;,
    client: &#x22;dataset.list(ws)&#x22;,
    free: &#x22;fetchDatasetList&#x22;,
    returns: &#x22;DatasetDescription[]&#x22;,
  },
  {
    endpoint: &#x22;POST api/v1/search.queryexport&#x22;,
    client: &#x22;query.export({ model, appName, query, article? })&#x22;,
    free: &#x22;fetchQueryExport&#x22;,
    returns: &#x22;Response&#x22;,
    note: &#x22;Raw response: the body is a file.&#x22;,
  },
]"
/>

## Documents [#documents]

<ApiTable
  rows="[
  {
    endpoint: &#x22;POST api/v1/preview&#x22;,
    client: &#x22;preview.get(id, query)&#x22;,
    free: &#x22;fetchPreview&#x22;,
    returns: &#x22;PreviewData&#x22;,
  },
  {
    endpoint: &#x22;POST api/v1/doc.textchunks&#x22;,
    client: &#x22;preview.textChunks(id, locations, highlights, query, left, right)&#x22;,
    free: &#x22;fetchTextChunks&#x22;,
    returns: &#x22;{ chunks: TextChunk[] }&#x22;,
  },
  {
    endpoint: &#x22;POST api/v1/similardocuments&#x22;,
    client: &#x22;query.similarDocuments(id, queryName, signal?)&#x22;,
    free: &#x22;fetchSimilarDocuments&#x22;,
    returns: &#x22;Article[]&#x22;,
    note: &#x22;Takes an AbortSignal directly.&#x22;,
  },
  {
    endpoint: &#x22;POST api/v1/query.links&#x22;,
    client: &#x22;query.sponsoredLinks(webservice, query)&#x22;,
    free: &#x22;fetchSponsoredLinks&#x22;,
    returns: &#x22;LinkResult[]&#x22;,
  },
  {
    endpoint: &#x22;POST api/v1/labels&#x22;,
    client: &#x22;labels.get · add · remove · rename · delete · bulkAdd · bulkRemove&#x22;,
    free: &#x22;fetchLabels, labels.*&#x22;,
    returns: &#x22;string[] | void&#x22;,
    note: &#x22;publicOnly defaults to true on every one of them.&#x22;,
  },
  {
    endpoint: &#x22;GET api/v1/labels?action=getUserRights&#x22;,
    client: &#x22;labels.rights()&#x22;,
    free: &#x22;labels.getUserRights&#x22;,
    returns: &#x22;LabelsRights&#x22;,
  },
]"
/>

## Application configuration [#application-configuration]

<ApiTable
  rows="[
  {
    endpoint: &#x22;GET api/v1/app&#x22;,
    client: &#x22;app.get(appName?)&#x22;,
    free: &#x22;fetchApp&#x22;,
    returns: &#x22;CCApp&#x22;,
    note: &#x22;Large, and changes rarely: fetch once at start-up.&#x22;,
  },
  {
    endpoint: &#x22;GET api/v1/app?preLogin=true&#x22;,
    client: &#x22;app.preLogin()&#x22;,
    free: &#x22;fetchAppPreLogin&#x22;,
    returns: &#x22;CCAppPreLogin&#x22;,
  },
  {
    endpoint: &#x22;GET api/v1/app (projection)&#x22;,
    client: &#x22;app.webServices()&#x22;,
    free: &#x22;fetchWebServices&#x22;,
    returns: &#x22;CCWebService[]&#x22;,
  },
  {
    endpoint: &#x22;GET api/v1/app (projection)&#x22;,
    client: &#x22;app.queries()&#x22;,
    free: &#x22;fetchQueries&#x22;,
    returns: &#x22;CCQuery[]&#x22;,
  },
  {
    endpoint: &#x22;GET api/v1/app (projection)&#x22;,
    client: &#x22;app.rfms()&#x22;,
    free: &#x22;fetchRfms&#x22;,
    returns: &#x22;CCRFM[]&#x22;,
  },
  {
    endpoint: &#x22;GET api/v1/app (projection)&#x22;,
    client: &#x22;app.indexes()&#x22;,
    free: &#x22;fetchIndexes&#x22;,
    returns: &#x22;CCIndex[]&#x22;,
  },
  {
    endpoint: &#x22;GET api/v1/app?preLogin=true&#x22;,
    client: &#x22;client.initializeConfig()&#x22;,
    free: &#x22;initializeAppConfig&#x22;,
    returns: &#x22;CCAppPreLogin&#x22;,
    note: &#x22;Also derives backendUrl and app, and settles the auth mode.&#x22;,
  },
  {
    endpoint: &#x22;GET api/v2/version&#x22;,
    client: &#x22;version()&#x22;,
    free: &#x22;fetchVersion&#x22;,
    returns: &#x22;VersionResponse&#x22;,
  },
]"
/>

## Identity [#identity]

<ApiTable
  rows="[
  {
    endpoint: &#x22;GET api/v1/principal?action=get&#x22;,
    client: &#x22;principal.get(options?)&#x22;,
    free: &#x22;fetchPrincipal&#x22;,
    returns: &#x22;Principal&#x22;,
    note: &#x22;Accepts RequestOptions — the one typed call that does.&#x22;,
  },
  {
    endpoint: &#x22;GET api/v1/principal/list&#x22;,
    client: &#x22;principal.list({ search?, isuser?, isgroup? })&#x22;,
    free: &#x22;fetchPrincipalList&#x22;,
    returns: &#x22;Principal[]&#x22;,
  },
  {
    endpoint: &#x22;GET api/v1/principal?action=userid&#x22;,
    client: &#x22;principal.userid(id)&#x22;,
    free: &#x22;fetchPrincipalUserid&#x22;,
    returns: &#x22;Principal&#x22;,
  },
  {
    endpoint: &#x22;GET api/v1/principal/userids&#x22;,
    client: &#x22;principal.userids(ids)&#x22;,
    free: &#x22;fetchPrincipalUserids&#x22;,
    returns: &#x22;Principal[]&#x22;,
  },
  {
    endpoint: &#x22;POST api/v1/security.principal&#x22;,
    client: &#x22;principal.search({ offset, limit, search }, signal?)&#x22;,
    free: &#x22;searchPrincipals&#x22;,
    returns: &#x22;SecurityPrincipalSearchResponse&#x22;,
    note: &#x22;Paginated and cancellable — the one for a people picker.&#x22;,
  },
  {
    endpoint: &#x22;POST api/v1/security.principal (userids)&#x22;,
    client: &#x22;principal.byIds(userIds)&#x22;,
    free: &#x22;fetchPrincipalsByIds&#x22;,
    returns: &#x22;SecurityPrincipal[]&#x22;,
    note: &#x22;Resolves \`domain|id\` identities to names. Empty input skips the request; unknown ids are absent.&#x22;,
  },
]"
/>

## User data [#user-data]

<ApiTable
  rows="[
  {
    endpoint: &#x22;GET api/v1/usersettings?action=load&#x22;,
    client: &#x22;userSettings.get()&#x22;,
    free: &#x22;fetchUserSettings&#x22;,
    returns: &#x22;T&#x22;,
  },
  {
    endpoint: &#x22;POST api/v1/usersettings (save)&#x22;,
    client: &#x22;userSettings.save(settings, audit?)&#x22;,
    free: &#x22;saveUserSettings&#x22;,
    returns: &#x22;void&#x22;,
    note: &#x22;Replaces the whole object. Prefer patch.&#x22;,
  },
  {
    endpoint: &#x22;POST api/v1/usersettings (patch)&#x22;,
    client: &#x22;userSettings.patch(partial, audit?)&#x22;,
    free: &#x22;patchUserSettings&#x22;,
    returns: &#x22;T&#x22;,
    note: &#x22;Merges, and returns the merged state.&#x22;,
  },
  {
    endpoint: &#x22;POST api/v1/usersettings (save {})&#x22;,
    client: &#x22;userSettings.reset()&#x22;,
    free: &#x22;deleteUserSettings&#x22;,
    returns: &#x22;void&#x22;,
  },
  {
    endpoint: &#x22;GET api/v2/user-profile/{id}&#x22;,
    client: &#x22;userProfile.get(userId)&#x22;,
    free: &#x22;fetchUserProfile&#x22;,
    returns: &#x22;UserProfile&#x22;,
    note: &#x22;\`{ data, customData, privateCustomData }\`: no \`created\` / \`modified\`.&#x22;,
  },
  {
    endpoint: &#x22;HEAD api/v2/user-profile/{id}&#x22;,
    client: &#x22;userProfile.getTimestamps(userId)&#x22;,
    free: &#x22;fetchUserProfileTimestamps&#x22;,
    returns: &#x22;UserProfileTimestamps&#x22;,
    note: &#x22;Reads \`X-Created\` / \`X-Modified\`: the only place the dates are available.&#x22;,
  },
  {
    endpoint: &#x22;GET api/v2/user-profile/{id}/data/{prop}&#x22;,
    client: &#x22;userProfile.getData(userId, property)&#x22;,
    free: &#x22;fetchUserProfileData&#x22;,
    returns: &#x22;string | null&#x22;,
    note: &#x22;The value alone. \`null\` when not set; 404 for an unknown user or a name outside the \`data\` schema.&#x22;,
  },
  {
    endpoint: &#x22;GET api/v2/user-profile/{id}/customData/{path}&#x22;,
    client: &#x22;userProfile.getCustomData(userId, path)&#x22;,
    free: &#x22;fetchUserProfileCustomData&#x22;,
    returns: &#x22;unknown&#x22;,
    note: &#x22;The value alone, with no wrapper. \`path\` is nested (\`preferences/obj\`) or an array of segments; empty returns the whole customData. A missing path answers 404. Needs a server with hierarchical customData (11.14.0).&#x22;,
  },
  {
    endpoint: &#x22;POST api/v2/user-profile&#x22;,
    client: &#x22;userProfile.create(profile)&#x22;,
    free: &#x22;createUserProfile&#x22;,
    returns: &#x22;UserProfile&#x22;,
    note: &#x22;\`{ data, customData }\`: no \`created\`.&#x22;,
  },
  {
    endpoint: &#x22;GET api/v2/user-profile/privateCustomData/{path}&#x22;,
    client: &#x22;userProfile.getPrivateCustomData(path)&#x22;,
    free: &#x22;fetchUserProfilePrivateCustomData&#x22;,
    returns: &#x22;unknown&#x22;,
    note: &#x22;The caller's own private data (no user id); never returned by the by-id routes.&#x22;,
  },
  {
    endpoint: &#x22;PATCH api/v2/user-profile/privateCustomData/{path}&#x22;,
    client: &#x22;userProfile.patchPrivateCustomData(path, value)&#x22;,
    free: &#x22;patchUserProfilePrivateCustomData&#x22;,
    returns: &#x22;unknown&#x22;,
    note: &#x22;The body is the bare value; resolves to the stored value alone.&#x22;,
  },
  {
    endpoint: &#x22;DELETE api/v2/user-profile/privateCustomData/{path}&#x22;,
    client: &#x22;userProfile.deletePrivateCustomData(path)&#x22;,
    free: &#x22;deleteUserProfilePrivateCustomData&#x22;,
    returns: &#x22;boolean&#x22;,
  },
  {
    endpoint: &#x22;PATCH api/v2/user-profile/{id}/{cat}/{prop}&#x22;,
    client: &#x22;userProfile.patch(profile, category, property)&#x22;,
    free: &#x22;patchUserProfile&#x22;,
    returns: &#x22;unknown&#x22;,
    note: &#x22;Resolves to the value read back, alone (not a profile). A \`data\` property outside the schema answers 404. The URL is built from profile.data.id — it must be present. The body is the bare value of profile[category][property] (null when missing); the server rejects objects and arrays for \`data\`. For \`customData\`, \`property\` may be a nested path (\`preferences/obj\` or \`[\\&#x22;preferences\\&#x22;, \\&#x22;obj\\&#x22;]\`).&#x22;,
  },
  {
    endpoint: &#x22;DELETE api/v2/user-profile/{id}/{cat}/{prop}&#x22;,
    client: &#x22;userProfile.deleteProperty(profile, category, property)&#x22;,
    free: &#x22;deleteUserProfileProperty&#x22;,
    returns: &#x22;boolean&#x22;,
    note: &#x22;The server answers \`{ success, propertyName }\`; a \`data\` property outside the schema answers 404.&#x22;,
  },
  {
    endpoint: &#x22;POST api/v1/audit.notify&#x22;,
    client: &#x22;—&#x22;,
    free: &#x22;Audit.notify(events, addUrl?)&#x22;,
    returns: &#x22;AuditEvents&#x22;,
    note: &#x22;Carries noRecovery: a 401 here is never a session to repair.&#x22;,
  },
]"
/>

## Agent Workspace [#agent-workspace]

<ApiTable
  rows="[
  {
    endpoint: &#x22;POST .../search&#x22;,
    client: &#x22;workspaces.search({ query, requiredAuthLevel? })&#x22;,
    free: &#x22;searchWorkspaces&#x22;,
    returns: &#x22;Result&#x22;,
    note: &#x22;Replaces the removed workspace and documents listings. Engine errors can hide in a 200.&#x22;,
  },
  {
    endpoint: &#x22;POST .../workspace&#x22;,
    client: &#x22;workspaces.create(input)&#x22;,
    free: &#x22;createWorkspace&#x22;,
    returns: &#x22;Workspace&#x22;,
  },
  {
    endpoint: &#x22;PUT .../workspace/{id}&#x22;,
    client: &#x22;workspaces.update(id, patch)&#x22;,
    free: &#x22;updateWorkspace&#x22;,
    returns: &#x22;Workspace&#x22;,
    note: &#x22;409 while indexing. Replaces owners and readers wholesale.&#x22;,
  },
  {
    endpoint: &#x22;DELETE .../workspaces&#x22;,
    client: &#x22;workspaces.delete(ids)&#x22;,
    free: &#x22;deleteWorkspaces&#x22;,
    returns: &#x22;DeleteWorkspacesResult&#x22;,
    note: &#x22;Bulk only, and reports per id. Does not throw on partial failure.&#x22;,
  },
  {
    endpoint: &#x22;POST .../workspace/{id}/documents&#x22;,
    client: &#x22;workspaces.addDocuments(id, documents)&#x22;,
    free: &#x22;addWorkspaceDocuments&#x22;,
    returns: &#x22;WorkspaceDocument[]&#x22;,
    note: &#x22;Attaches existing documents, no file transfer. Provisional contract.&#x22;,
  },
  {
    endpoint: &#x22;DELETE .../workspace/{id}/documents&#x22;,
    client: &#x22;workspaces.deleteDocuments(id, fileIds)&#x22;,
    free: &#x22;deleteWorkspaceDocuments&#x22;,
    returns: &#x22;void&#x22;,
    note: &#x22;409 while indexing.&#x22;,
  },
  {
    endpoint: &#x22;GET api/v2/agent-workspace/status&#x22;,
    client: &#x22;workspaces.uploadStatus({ workspaceId?, initiatedBy?, skip?, take? }, options?)&#x22;,
    free: &#x22;fetchUploadStatus&#x22;,
    returns: &#x22;UploadStatusResponse&#x22;,
    note: &#x22;Reports jobs, never documents. Pass \`options.signal\` to abandon a poll.&#x22;,
  },
]"
/>

## Authentication [#authentication]

These are called for you by \`login()\` and \`logout()\`. Listed because their behaviour explains the modes.

<ApiTable
  rows="[
  {
    endpoint: &#x22;POST api/v1/security.webtoken&#x22;,
    client: &#x22;client.auth.login(credentials?)&#x22;,
    free: &#x22;requestWebTokenSession&#x22;,
    returns: &#x22;string | null&#x22;,
    note: &#x22;Returns the CSRF token; the JWT goes into an HTTP-only cookie.&#x22;,
  },
  {
    endpoint: &#x22;GET api/v1/challenge?action=getCsrfToken&#x22;,
    client: &#x22;client.auth.hasSession()&#x22;,
    free: &#x22;getCsrfToken&#x22;,
    returns: &#x22;string | null&#x22;,
    note: &#x22;suppressErrors: a 200 with no token means no session.&#x22;,
  },
  {
    endpoint: &#x22;GET api/v1/principal (the probe)&#x22;,
    client: &#x22;—&#x22;,
    free: &#x22;tryAutoAuthentication&#x22;,
    returns: &#x22;boolean&#x22;,
    note: &#x22;The ambient SSO handshake. Never throws.&#x22;,
  },
  {
    endpoint: &#x22;POST api/v1/security.oauth · .saml&#x22;,
    client: &#x22;—&#x22;,
    free: &#x22;tryOAuthAuthentication · trySAMLAuthentication&#x22;,
    returns: &#x22;{ redirectUrl }&#x22;,
    note: &#x22;Navigates away in a browser.&#x22;,
  },
  {
    endpoint: &#x22;GET api/v1/challenge?action=deleteWebTokenCookie&#x22;,
    client: &#x22;client.auth.logout()&#x22;,
    free: &#x22;logout&#x22;,
    returns: &#x22;string | undefined&#x22;,
    note: &#x22;Returns the server's logoutUrl when it gave one.&#x22;,
  },
  {
    endpoint: &#x22;POST api/v2/security/password/change&#x22;,
    client: &#x22;password.change(next, current?)&#x22;,
    free: &#x22;fetchChangePassword&#x22;,
    returns: &#x22;ChangePasswordResponse&#x22;,
    note: &#x22;Check success — a resolved promise is not success.&#x22;,
  },
  {
    endpoint: &#x22;POST api/v2/security/password/ask-reset-email&#x22;,
    client: &#x22;password.sendResetEmail(userName)&#x22;,
    free: &#x22;fetchSendPasswordResetEmail&#x22;,
    returns: &#x22;PasswordResetEmailResponse&#x22;,
    note: &#x22;Second argument is the redirect URL; required outside a browser.&#x22;,
  },
]"
/>

## Anything not listed [#anything-not-listed]

Use [the HTTP layer](/atomic/integration/http-layer): \`client.http.get\`, \`.post\`, \`.put\`, \`.patch\`, \`.del\`. An
endpoint starting with \`plugin\` gets the \`api/v1/\` prefix automatically, and \`API_ENDPOINTS\` autocompletes the
known paths while accepting any string.

## What's next [#whats-next]

<Cards>
  <Card title="The client API" href="/atomic/reference/client-api">
    The same surface grouped by namespace, with every method's parameters.
  </Card>

  <Card title="The HTTP layer" href="/atomic/integration/http-layer">
    Calling an endpoint this table does not list, and the request options the typed calls do not take.
  </Card>

  <Card title="Type map" href="/atomic/reference/types-map">
    Which family a return type belongs to, and the three declarations that are not the whole truth.
  </Card>
</Cards>
`,a={contents:[{heading:void 0,content:`Each entry is one call, three ways. The REST endpoint and its return type on the first line; below them the
**client method**, which is the form this documentation teaches, and the **free function** — the same call
running on the default client. See The client for when each is appropriate.`},{heading:`authentication`,content:"These are called for you by `login()` and `logout()`. Listed because their behaviour explains the modes."},{heading:`anything-not-listed`,content:"Use the HTTP layer: `client.http.get`, `.post`, `.put`, `.patch`, `.del`. An\nendpoint starting with `plugin` gets the `api/v1/` prefix automatically, and `API_ENDPOINTS` autocompletes the\nknown paths while accepting any string."},{heading:`whats-next`,content:`The same surface grouped by namespace, with every method's parameters.`},{heading:`whats-next`,content:`Calling an endpoint this table does not list, and the request options the typed calls do not take.`},{heading:`whats-next`,content:`Which family a return type belongs to, and the three declarations that are not the whole truth.`}],headings:[{id:`search`,content:`Search`},{id:`documents`,content:`Documents`},{id:`application-configuration`,content:`Application configuration`},{id:`identity`,content:`Identity`},{id:`user-data`,content:`User data`},{id:`agent-workspace`,content:`Agent Workspace`},{id:`authentication`,content:`Authentication`},{id:`anything-not-listed`,content:`Anything not listed`},{id:`whats-next`,content:`What's next`}]},o=[{depth:2,url:`#search`,title:(0,n.jsx)(n.Fragment,{children:`Search`})},{depth:2,url:`#documents`,title:(0,n.jsx)(n.Fragment,{children:`Documents`})},{depth:2,url:`#application-configuration`,title:(0,n.jsx)(n.Fragment,{children:`Application configuration`})},{depth:2,url:`#identity`,title:(0,n.jsx)(n.Fragment,{children:`Identity`})},{depth:2,url:`#user-data`,title:(0,n.jsx)(n.Fragment,{children:`User data`})},{depth:2,url:`#agent-workspace`,title:(0,n.jsx)(n.Fragment,{children:`Agent Workspace`})},{depth:2,url:`#authentication`,title:(0,n.jsx)(n.Fragment,{children:`Authentication`})},{depth:2,url:`#anything-not-listed`,title:(0,n.jsx)(n.Fragment,{children:`Anything not listed`})},{depth:2,url:`#whats-next`,title:(0,n.jsx)(n.Fragment,{children:`What's next`})}];function s(e){let t={a:`a`,code:`code`,h2:`h2`,p:`p`,strong:`strong`,...e.components},{ApiTable:r,Card:i,Cards:a,InlineTOC:o}=t;return r||l(`ApiTable`,!0),i||l(`Card`,!0),a||l(`Cards`,!0),o||l(`InlineTOC`,!0),(0,n.jsxs)(n.Fragment,{children:[(0,n.jsxs)(t.p,{children:[`Each entry is one call, three ways. The REST endpoint and its return type on the first line; below them the
`,(0,n.jsx)(t.strong,{children:`client method`}),`, which is the form this documentation teaches, and the `,(0,n.jsx)(t.strong,{children:`free function`}),` — the same call
running on the default client. See `,(0,n.jsx)(t.a,{href:`/atomic/core/client`,children:`The client`}),` for when each is appropriate.`]}),`
`,(0,n.jsx)(o,{items:[{title:`Search`,url:`#search`,depth:2},{title:`Documents`,url:`#documents`,depth:2},{title:`Application configuration`,url:`#application-configuration`,depth:2},{title:`Identity`,url:`#identity`,depth:2},{title:`User data`,url:`#user-data`,depth:2},{title:`Agent Workspace`,url:`#agent-workspace`,depth:2},{title:`Authentication`,url:`#authentication`,depth:2}]}),`
`,(0,n.jsx)(t.h2,{id:`search`,children:`Search`}),`
`,(0,n.jsx)(r,{rows:[{endpoint:`POST api/v1/query`,client:`query.search(query, audit?, intent?)`,free:`fetchQuery`,returns:`Result & ResultPages`,note:`The declared type is Result; the pagination fields need a cast.`},{endpoint:`POST api/v1/multi`,client:`query.bulk(queries, mode?, audit?)`,free:`fetchBulkQuery`,returns:`Result[]`,note:`Positional: result i answers query i.`},{endpoint:`POST api/v1/query`,client:`query.aggregate(agg | aggs[], query, audit?, count?)`,free:`fetchAggregation`,returns:`Aggregation | Aggregation[]`,note:`action: "aggregate" — the response is an AggregateResult, not a Result.`},{endpoint:`POST api/v1/queryintent`,client:`query.intent(query)`,free:`fetchQueryIntent`,returns:`QueryIntentMatch[]`},{endpoint:`POST api/v1/search.suggest`,client:`suggest.list(name, text, params?)`,free:`fetchSuggestions`,returns:`Suggestion[]`},{endpoint:`POST api/v1/suggestfield`,client:`suggest.field(text, fields, query?)`,free:`fetchSuggestField`,returns:`Suggestion[]`},{endpoint:`POST api/v1/search.dataset/{ws}/{name}`,client:`dataset.get(ws, name, params?)`,free:`fetchDataset`,returns:`Result`,note:`Throws on a dataset error envelope.`},{endpoint:`POST api/v1/search.dataset/{ws}`,client:`dataset.getMany(ws, { datasets?, parameters? })`,free:`fetchDatasets`,returns:`DataSet<Result>`,note:`Does not throw: a failed dataset arrives as a DatasetError entry.`},{endpoint:`GET api/v1/search.dataset/{ws}`,client:`dataset.list(ws)`,free:`fetchDatasetList`,returns:`DatasetDescription[]`},{endpoint:`POST api/v1/search.queryexport`,client:`query.export({ model, appName, query, article? })`,free:`fetchQueryExport`,returns:`Response`,note:`Raw response: the body is a file.`}]}),`
`,(0,n.jsx)(t.h2,{id:`documents`,children:`Documents`}),`
`,(0,n.jsx)(r,{rows:[{endpoint:`POST api/v1/preview`,client:`preview.get(id, query)`,free:`fetchPreview`,returns:`PreviewData`},{endpoint:`POST api/v1/doc.textchunks`,client:`preview.textChunks(id, locations, highlights, query, left, right)`,free:`fetchTextChunks`,returns:`{ chunks: TextChunk[] }`},{endpoint:`POST api/v1/similardocuments`,client:`query.similarDocuments(id, queryName, signal?)`,free:`fetchSimilarDocuments`,returns:`Article[]`,note:`Takes an AbortSignal directly.`},{endpoint:`POST api/v1/query.links`,client:`query.sponsoredLinks(webservice, query)`,free:`fetchSponsoredLinks`,returns:`LinkResult[]`},{endpoint:`POST api/v1/labels`,client:`labels.get · add · remove · rename · delete · bulkAdd · bulkRemove`,free:`fetchLabels, labels.*`,returns:`string[] | void`,note:`publicOnly defaults to true on every one of them.`},{endpoint:`GET api/v1/labels?action=getUserRights`,client:`labels.rights()`,free:`labels.getUserRights`,returns:`LabelsRights`}]}),`
`,(0,n.jsx)(t.h2,{id:`application-configuration`,children:`Application configuration`}),`
`,(0,n.jsx)(r,{rows:[{endpoint:`GET api/v1/app`,client:`app.get(appName?)`,free:`fetchApp`,returns:`CCApp`,note:`Large, and changes rarely: fetch once at start-up.`},{endpoint:`GET api/v1/app?preLogin=true`,client:`app.preLogin()`,free:`fetchAppPreLogin`,returns:`CCAppPreLogin`},{endpoint:`GET api/v1/app (projection)`,client:`app.webServices()`,free:`fetchWebServices`,returns:`CCWebService[]`},{endpoint:`GET api/v1/app (projection)`,client:`app.queries()`,free:`fetchQueries`,returns:`CCQuery[]`},{endpoint:`GET api/v1/app (projection)`,client:`app.rfms()`,free:`fetchRfms`,returns:`CCRFM[]`},{endpoint:`GET api/v1/app (projection)`,client:`app.indexes()`,free:`fetchIndexes`,returns:`CCIndex[]`},{endpoint:`GET api/v1/app?preLogin=true`,client:`client.initializeConfig()`,free:`initializeAppConfig`,returns:`CCAppPreLogin`,note:`Also derives backendUrl and app, and settles the auth mode.`},{endpoint:`GET api/v2/version`,client:`version()`,free:`fetchVersion`,returns:`VersionResponse`}]}),`
`,(0,n.jsx)(t.h2,{id:`identity`,children:`Identity`}),`
`,(0,n.jsx)(r,{rows:[{endpoint:`GET api/v1/principal?action=get`,client:`principal.get(options?)`,free:`fetchPrincipal`,returns:`Principal`,note:`Accepts RequestOptions — the one typed call that does.`},{endpoint:`GET api/v1/principal/list`,client:`principal.list({ search?, isuser?, isgroup? })`,free:`fetchPrincipalList`,returns:`Principal[]`},{endpoint:`GET api/v1/principal?action=userid`,client:`principal.userid(id)`,free:`fetchPrincipalUserid`,returns:`Principal`},{endpoint:`GET api/v1/principal/userids`,client:`principal.userids(ids)`,free:`fetchPrincipalUserids`,returns:`Principal[]`},{endpoint:`POST api/v1/security.principal`,client:`principal.search({ offset, limit, search }, signal?)`,free:`searchPrincipals`,returns:`SecurityPrincipalSearchResponse`,note:`Paginated and cancellable — the one for a people picker.`},{endpoint:`POST api/v1/security.principal (userids)`,client:`principal.byIds(userIds)`,free:`fetchPrincipalsByIds`,returns:`SecurityPrincipal[]`,note:"Resolves `domain|id` identities to names. Empty input skips the request; unknown ids are absent."}]}),`
`,(0,n.jsx)(t.h2,{id:`user-data`,children:`User data`}),`
`,(0,n.jsx)(r,{rows:[{endpoint:`GET api/v1/usersettings?action=load`,client:`userSettings.get()`,free:`fetchUserSettings`,returns:`T`},{endpoint:`POST api/v1/usersettings (save)`,client:`userSettings.save(settings, audit?)`,free:`saveUserSettings`,returns:`void`,note:`Replaces the whole object. Prefer patch.`},{endpoint:`POST api/v1/usersettings (patch)`,client:`userSettings.patch(partial, audit?)`,free:`patchUserSettings`,returns:`T`,note:`Merges, and returns the merged state.`},{endpoint:`POST api/v1/usersettings (save {})`,client:`userSettings.reset()`,free:`deleteUserSettings`,returns:`void`},{endpoint:`GET api/v2/user-profile/{id}`,client:`userProfile.get(userId)`,free:`fetchUserProfile`,returns:`UserProfile`,note:"`{ data, customData, privateCustomData }`: no `created` / `modified`."},{endpoint:`HEAD api/v2/user-profile/{id}`,client:`userProfile.getTimestamps(userId)`,free:`fetchUserProfileTimestamps`,returns:`UserProfileTimestamps`,note:"Reads `X-Created` / `X-Modified`: the only place the dates are available."},{endpoint:`GET api/v2/user-profile/{id}/data/{prop}`,client:`userProfile.getData(userId, property)`,free:`fetchUserProfileData`,returns:`string | null`,note:"The value alone. `null` when not set; 404 for an unknown user or a name outside the `data` schema."},{endpoint:`GET api/v2/user-profile/{id}/customData/{path}`,client:`userProfile.getCustomData(userId, path)`,free:`fetchUserProfileCustomData`,returns:`unknown`,note:"The value alone, with no wrapper. `path` is nested (`preferences/obj`) or an array of segments; empty returns the whole customData. A missing path answers 404. Needs a server with hierarchical customData (11.14.0)."},{endpoint:`POST api/v2/user-profile`,client:`userProfile.create(profile)`,free:`createUserProfile`,returns:`UserProfile`,note:"`{ data, customData }`: no `created`."},{endpoint:`GET api/v2/user-profile/privateCustomData/{path}`,client:`userProfile.getPrivateCustomData(path)`,free:`fetchUserProfilePrivateCustomData`,returns:`unknown`,note:`The caller's own private data (no user id); never returned by the by-id routes.`},{endpoint:`PATCH api/v2/user-profile/privateCustomData/{path}`,client:`userProfile.patchPrivateCustomData(path, value)`,free:`patchUserProfilePrivateCustomData`,returns:`unknown`,note:`The body is the bare value; resolves to the stored value alone.`},{endpoint:`DELETE api/v2/user-profile/privateCustomData/{path}`,client:`userProfile.deletePrivateCustomData(path)`,free:`deleteUserProfilePrivateCustomData`,returns:`boolean`},{endpoint:`PATCH api/v2/user-profile/{id}/{cat}/{prop}`,client:`userProfile.patch(profile, category, property)`,free:`patchUserProfile`,returns:`unknown`,note:'Resolves to the value read back, alone (not a profile). A `data` property outside the schema answers 404. The URL is built from profile.data.id — it must be present. The body is the bare value of profile[category][property] (null when missing); the server rejects objects and arrays for `data`. For `customData`, `property` may be a nested path (`preferences/obj` or `["preferences", "obj"]`).'},{endpoint:`DELETE api/v2/user-profile/{id}/{cat}/{prop}`,client:`userProfile.deleteProperty(profile, category, property)`,free:`deleteUserProfileProperty`,returns:`boolean`,note:"The server answers `{ success, propertyName }`; a `data` property outside the schema answers 404."},{endpoint:`POST api/v1/audit.notify`,client:`—`,free:`Audit.notify(events, addUrl?)`,returns:`AuditEvents`,note:`Carries noRecovery: a 401 here is never a session to repair.`}]}),`
`,(0,n.jsx)(t.h2,{id:`agent-workspace`,children:`Agent Workspace`}),`
`,(0,n.jsx)(r,{rows:[{endpoint:`POST .../search`,client:`workspaces.search({ query, requiredAuthLevel? })`,free:`searchWorkspaces`,returns:`Result`,note:`Replaces the removed workspace and documents listings. Engine errors can hide in a 200.`},{endpoint:`POST .../workspace`,client:`workspaces.create(input)`,free:`createWorkspace`,returns:`Workspace`},{endpoint:`PUT .../workspace/{id}`,client:`workspaces.update(id, patch)`,free:`updateWorkspace`,returns:`Workspace`,note:`409 while indexing. Replaces owners and readers wholesale.`},{endpoint:`DELETE .../workspaces`,client:`workspaces.delete(ids)`,free:`deleteWorkspaces`,returns:`DeleteWorkspacesResult`,note:`Bulk only, and reports per id. Does not throw on partial failure.`},{endpoint:`POST .../workspace/{id}/documents`,client:`workspaces.addDocuments(id, documents)`,free:`addWorkspaceDocuments`,returns:`WorkspaceDocument[]`,note:`Attaches existing documents, no file transfer. Provisional contract.`},{endpoint:`DELETE .../workspace/{id}/documents`,client:`workspaces.deleteDocuments(id, fileIds)`,free:`deleteWorkspaceDocuments`,returns:`void`,note:`409 while indexing.`},{endpoint:`GET api/v2/agent-workspace/status`,client:`workspaces.uploadStatus({ workspaceId?, initiatedBy?, skip?, take? }, options?)`,free:`fetchUploadStatus`,returns:`UploadStatusResponse`,note:"Reports jobs, never documents. Pass `options.signal` to abandon a poll."}]}),`
`,(0,n.jsx)(t.h2,{id:`authentication`,children:`Authentication`}),`
`,(0,n.jsxs)(t.p,{children:[`These are called for you by `,(0,n.jsx)(t.code,{children:`login()`}),` and `,(0,n.jsx)(t.code,{children:`logout()`}),`. Listed because their behaviour explains the modes.`]}),`
`,(0,n.jsx)(r,{rows:[{endpoint:`POST api/v1/security.webtoken`,client:`client.auth.login(credentials?)`,free:`requestWebTokenSession`,returns:`string | null`,note:`Returns the CSRF token; the JWT goes into an HTTP-only cookie.`},{endpoint:`GET api/v1/challenge?action=getCsrfToken`,client:`client.auth.hasSession()`,free:`getCsrfToken`,returns:`string | null`,note:`suppressErrors: a 200 with no token means no session.`},{endpoint:`GET api/v1/principal (the probe)`,client:`—`,free:`tryAutoAuthentication`,returns:`boolean`,note:`The ambient SSO handshake. Never throws.`},{endpoint:`POST api/v1/security.oauth · .saml`,client:`—`,free:`tryOAuthAuthentication · trySAMLAuthentication`,returns:`{ redirectUrl }`,note:`Navigates away in a browser.`},{endpoint:`GET api/v1/challenge?action=deleteWebTokenCookie`,client:`client.auth.logout()`,free:`logout`,returns:`string | undefined`,note:`Returns the server's logoutUrl when it gave one.`},{endpoint:`POST api/v2/security/password/change`,client:`password.change(next, current?)`,free:`fetchChangePassword`,returns:`ChangePasswordResponse`,note:`Check success — a resolved promise is not success.`},{endpoint:`POST api/v2/security/password/ask-reset-email`,client:`password.sendResetEmail(userName)`,free:`fetchSendPasswordResetEmail`,returns:`PasswordResetEmailResponse`,note:`Second argument is the redirect URL; required outside a browser.`}]}),`
`,(0,n.jsx)(t.h2,{id:`anything-not-listed`,children:`Anything not listed`}),`
`,(0,n.jsxs)(t.p,{children:[`Use `,(0,n.jsx)(t.a,{href:`/atomic/integration/http-layer`,children:`the HTTP layer`}),`: `,(0,n.jsx)(t.code,{children:`client.http.get`}),`, `,(0,n.jsx)(t.code,{children:`.post`}),`, `,(0,n.jsx)(t.code,{children:`.put`}),`, `,(0,n.jsx)(t.code,{children:`.patch`}),`, `,(0,n.jsx)(t.code,{children:`.del`}),`. An
endpoint starting with `,(0,n.jsx)(t.code,{children:`plugin`}),` gets the `,(0,n.jsx)(t.code,{children:`api/v1/`}),` prefix automatically, and `,(0,n.jsx)(t.code,{children:`API_ENDPOINTS`}),` autocompletes the
known paths while accepting any string.`]}),`
`,(0,n.jsx)(t.h2,{id:`whats-next`,children:`What's next`}),`
`,(0,n.jsxs)(a,{children:[(0,n.jsx)(i,{title:`The client API`,href:`/atomic/reference/client-api`,children:(0,n.jsx)(t.p,{children:`The same surface grouped by namespace, with every method's parameters.`})}),(0,n.jsx)(i,{title:`The HTTP layer`,href:`/atomic/integration/http-layer`,children:(0,n.jsx)(t.p,{children:`Calling an endpoint this table does not list, and the request options the typed calls do not take.`})}),(0,n.jsx)(i,{title:`Type map`,href:`/atomic/reference/types-map`,children:(0,n.jsx)(t.p,{children:`Which family a return type belongs to, and the three declarations that are not the whole truth.`})})]})]})}function c(e={}){let{wrapper:t}=e.components||{};return t?(0,n.jsx)(t,{...e,children:(0,n.jsx)(s,{...e})}):s(e)}function l(e,t){throw Error(`Expected `+(t?`component`:`object`)+" `"+e+"` to be defined: you likely forgot to import, pass, or provide it.")}export{i as _markdown,c as default,r as frontmatter,a as structuredData,o as toc};