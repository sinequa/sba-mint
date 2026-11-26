# Migrating and versions

Contents: [1.x to 2.x](#1x-to-2x) · [Renames and deprecations](#renames-and-deprecations) · [Behaviour changes worth checking](#behaviour-changes-worth-checking) · [Version milestones](#version-milestones) · [Free functions vs client](#free-functions-vs-client)

This skill describes 2.11.x. Check the installed version (`npm ls @sinequa/atomic`) before using a feature below its milestone.

## 1.x to 2.x

The one real break: the three overlapping booleans `useCredentials`, `useSSO`, `useSAML` became a single discriminated union, `authMode`.

```ts
// 1.x
setGlobalConfig({ useCredentials: true });
setGlobalConfig({ useSAML: true, autoSAMLProvider: "okta" });
// 2.x
setGlobalConfig({ authMode: AuthMode.credentials() });
setGlobalConfig({ authMode: AuthMode.saml("okta") }); // also: sso(), oauth(p), bearer(token), unknown()
```

- Writing the booleans through `setGlobalConfig` still works (translated into an `authMode`; an explicit `authMode` in the same call wins). No combination of booleans can yield `oauth` or `bearer`: set `authMode`.
- Reading them still works: they are non-enumerable read-only getters (`{ ...globalConfig }` does not copy them). **Assigning** one directly on `globalConfig` fails (getter without setter). `createAtomicClient` / `AtomicClientConfig` exclude them entirely.
- `AuthMode.unknown()` now really means "try SSO, then fall back to credentials" (in 1.x that branch was dead code). On fallback `authMode` becomes `credentials`.
- `initializeAppConfig()` resolves the mode from the server's pre-login response when the config declares none.

## Renames and deprecations

All still exported, all `@deprecated`: find-and-replace.

| 1.x / old                                                                                                                                                     | Use                                                                                                                                                                                                                                                      |
| ------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `getJWToken`                                                                                                                                                  | `requestWebTokenSession` (the JWT is in a cookie; the return value is the CSRF token)                                                                                                                                                                    |
| `appInitializerFn`                                                                                                                                            | `initializeAppConfig` (or `client.initializeConfig()`)                                                                                                                                                                                                   |
| `fetchSuggestQuery`                                                                                                                                           | `fetchSuggestions` (`client.api.suggest.list`)                                                                                                                                                                                                           |
| `PrincipalChangedEvent`                                                                                                                                       | `PrincipalEvent`                                                                                                                                                                                                                                         |
| `ExportDialogModel`                                                                                                                                           | `ExportQueryModel`                                                                                                                                                                                                                                       |
| `useCredentials` / `useSSO` / `useSAML`                                                                                                                       | `authMode.kind`                                                                                                                                                                                                                                          |
| `loginPath`, `createRoutes` (config keys)                                                                                                                     | nothing in `@sinequa/atomic` reads them (`@sinequa/atomic-angular` does): use `recoverFromUnauthorized` / the `unauthorized` and `sessionLost` events; keys will be dropped in the next major                                                            |
| `withRetry`, `createHeaders`, `handleResponse`, `resolveNoAutoAuthentication`                                                                                 | internal helpers; use `get/post/put/patch/del` and `RequestOptions`                                                                                                                                                                                      |
| `container*` functions, `api.containers`, `containerId` / `containerIds` / `containers[]`                                                                     | since 2.9, removed without aliases: `*Workspace*`, `api.workspaces`, `workspaceId` / `workspaceIds` / `workspaces[]`. Code reading `res.containers` silently gets `undefined`. (The 409 error code `container_locked` kept its legacy name server-side.) |
| `listWorkspaces`, `getWorkspace`, `listWorkspaceDocuments`, `api.workspaces.list/get/listDocuments`, `WorkspaceListResponse`, `WorkspaceDocumentListResponse` | removed (endpoints gone server-side): `searchWorkspaces` / `api.workspaces.search` (after `fetchWorkspaceAvailability`), filters `doctype = container` or `<workspaceIdColumn> in [id]`                                                                  |

`initializeAadHttpClient` (global SPFx registration) is not deprecated in the source; the explicit `createSpfxHttpAdapter(aadClient)` passed as `httpAdapter` to `createAtomicClient` is the preferred form.

## Behaviour changes worth checking

- Types became honest (compile errors that were latent bugs): `Result.queryIntents` is optional; `AggregateResult` is the answer of `action: "aggregate"` (do not type it `Result`); `logout()` is `Promise<string | undefined>`; `fetchQuery` / `fetchBulkQuery` return `Result & ResultPages`; `getIdFromUrl()` returns `string | undefined`; `Result.$error?` exists (never set by `@sinequa/atomic`, set by `@sinequa/atomic-angular`'s `QueryService`; on versions <= 2.11.1 its JSDoc said "Set by the client", which is wrong).
- `nextPage` / `previousPage` are `undefined` (no longer a misleading value from `NaN` math) when the response carries no pagination. A pager that compared `nextPage > page` must test for `undefined`.
- The request `locale` is `body.locale || uiLanguage || navigator.language` (the browser used to win). Set `uiLanguage` if you localise.
- `createAtomicClient` / `getDefaultClient` (2.3): the free functions run on a default client whose config **is** `globalConfig`; both APIs are two views of one state.
- `sha512()` throws without Web Crypto (plain-HTTP pages) instead of returning a weak hash (2.4): use `hashString()` for cache keys.
- `fetchPreviewUrl()` returns the rendition text (it returned nothing before 2.5); `fetchSendPasswordResetEmail()` no longer throws outside a browser when `changePasswordRedirectUrl` is given (2.5).
- `patchUserProfile()` sends the bare property value and needs a backend supporting it (older: 400) (2.11).
- Masked date aggregations (`YYYY`, `YYYY-MM`): filters cover the whole period; `Query.aggregation_overrides` asks the engine to aggregate a date column at a granularity (2.10).

## Version milestones

| Version | Added or changed                                                                                                                                                                                                                                                                                                                                      |
| ------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| 2.0.x   | `authMode`; Windows/IIS token-less SSO (2.0.5); SPFx entry point `@sinequa/atomic/spfx` (2.0.4); `legacyFilterToFilter` (2.0.6)                                                                                                                                                                                                                       |
| 2.1     | `del()` accepts a JSON body; any 2xx counts as success; `put()` sends the right `Content-Type`                                                                                                                                                                                                                                                        |
| 2.2     | Document-upload container endpoints (renamed in 2.9); `searchPrincipals()`                                                                                                                                                                                                                                                                            |
| 2.3     | `createAtomicClient`, `getDefaultClient`, `client.api.*`, `onAuthEvent`, `recoverFromUnauthorized`, `hasSession`, `isRedirectPending`, `isExternalAuthMode`, `requestWebTokenSession`, `AuthOptions`, `filter.distribution`, `AggregateResult`, `uiLanguage`, `RequestOptions` (`signal`, `noRecovery`); SPFx fallback for clients without an adapter |
| 2.4     | `setGlobalConfig({ logLevel })` applies the level; `aggregationCounts`, `resolveAggregationCount`, `aggregationHasMore`; two-argument `fetchAggregation(agg, query, audit?, count?)` works; `toSqlValue`, `hashString`; no `navigator` crash on Node 18/20                                                                                            |
| 2.5     | `getRelativeDate` / `getOffsetFromDates` report the largest fitting unit; `DidYouMeanItem.appliedChanges`; label mutations audited                                                                                                                                                                                                                    |
| 2.6     | `flattenLegacyFilterValues`                                                                                                                                                                                                                                                                                                                           |
| 2.7     | `fetchUploadStatus`, `addWorkspaceDocuments` (as `addContainerDocuments`), working `searchPrincipals`, `fetchPrincipalsByIds`                                                                                                                                                                                                                         |
| 2.8     | `sessionLost` event, `SessionLostReason`; a hook that throws synchronously counts as a refusal                                                                                                                                                                                                                                                        |
| 2.9     | Agent Workspace rename (breaking for the container API)                                                                                                                                                                                                                                                                                               |
| 2.10    | Masked dates, `getDateMask`, `getMaskedDateBounds`, `Query.aggregation_overrides`                                                                                                                                                                                                                                                                     |
| 2.11    | `patchUserProfile` bare-value PATCH; id guards and percent-encoding                                                                                                                                                                                                                                                                                   |

## Free functions vs client

Not required to migrate: the free functions keep working. Move to `createAtomicClient` when you need several backends, injected transport/storage/logger (tests, SSR, SPFx) or per-client events. A client created only to get `client.api.*` next to existing free-function code should keep the default `storagePrefix` (`""`) so both share one session.
