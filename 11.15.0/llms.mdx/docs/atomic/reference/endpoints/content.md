# Endpoints (/atomic/reference/endpoints)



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
    note: &#x22;Resolves `domain|id` identities to names. Empty input skips the request; unknown ids are absent.&#x22;,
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
    note: &#x22;`{ data, customData, privateCustomData }`: no `created` / `modified`.&#x22;,
  },
  {
    endpoint: &#x22;HEAD api/v2/user-profile/{id}&#x22;,
    client: &#x22;userProfile.getTimestamps(userId)&#x22;,
    free: &#x22;fetchUserProfileTimestamps&#x22;,
    returns: &#x22;UserProfileTimestamps&#x22;,
    note: &#x22;Reads `X-Created` / `X-Modified`: the only place the dates are available.&#x22;,
  },
  {
    endpoint: &#x22;GET api/v2/user-profile/{id}/data/{prop}&#x22;,
    client: &#x22;userProfile.getData(userId, property)&#x22;,
    free: &#x22;fetchUserProfileData&#x22;,
    returns: &#x22;string | null&#x22;,
    note: &#x22;The value alone. `null` when not set; 404 for an unknown user or a name outside the `data` schema.&#x22;,
  },
  {
    endpoint: &#x22;GET api/v2/user-profile/{id}/customData/{path}&#x22;,
    client: &#x22;userProfile.getCustomData(userId, path)&#x22;,
    free: &#x22;fetchUserProfileCustomData&#x22;,
    returns: &#x22;unknown&#x22;,
    note: &#x22;The value alone, with no wrapper. `path` is nested (`preferences/obj`) or an array of segments; empty returns the whole customData. A missing path answers 404. Needs a server with hierarchical customData (11.14.0).&#x22;,
  },
  {
    endpoint: &#x22;POST api/v2/user-profile&#x22;,
    client: &#x22;userProfile.create(profile)&#x22;,
    free: &#x22;createUserProfile&#x22;,
    returns: &#x22;UserProfile&#x22;,
    note: &#x22;`{ data, customData }`: no `created`.&#x22;,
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
    note: &#x22;Resolves to the value read back, alone (not a profile). A `data` property outside the schema answers 404. The URL is built from profile.data.id — it must be present. The body is the bare value of profile[category][property] (null when missing); the server rejects objects and arrays for `data`. For `customData`, `property` may be a nested path (`preferences/obj` or `[\&#x22;preferences\&#x22;, \&#x22;obj\&#x22;]`).&#x22;,
  },
  {
    endpoint: &#x22;DELETE api/v2/user-profile/{id}/{cat}/{prop}&#x22;,
    client: &#x22;userProfile.deleteProperty(profile, category, property)&#x22;,
    free: &#x22;deleteUserProfileProperty&#x22;,
    returns: &#x22;boolean&#x22;,
    note: &#x22;The server answers `{ success, propertyName }`; a `data` property outside the schema answers 404.&#x22;,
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
    note: &#x22;Reports jobs, never documents. Pass `options.signal` to abandon a poll.&#x22;,
  },
]"
/>

## Authentication [#authentication]

These are called for you by `login()` and `logout()`. Listed because their behaviour explains the modes.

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

Use [the HTTP layer](/atomic/integration/http-layer): `client.http.get`, `.post`, `.put`, `.patch`, `.del`. An
endpoint starting with `plugin` gets the `api/v1/` prefix automatically, and `API_ENDPOINTS` autocompletes the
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
