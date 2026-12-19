# Authentication (/atomic/auth)



You do not pick how users sign in — the server does, and it announces it. Your job is smaller than it looks:
call `login()`, and render either a loader or a credentials form depending on what came back.

```ts title="the whole of it, most of the time" partial
await client.initializeConfig(); // asks the server how it authenticates
await client.auth.login();       // does it
```

Everything below exists because that pair behaves differently per deployment, and because sessions expire.

## Which mode is yours? [#which-mode-is-yours]

```mermaid
flowchart TB
  start(["How does the server authenticate?"]) --> q1{"Is a provider<br/>configured?"}
  q1 -->|"OAuth / OIDC"| oauth["<b>oauth</b><br/>full-page redirect"]
  q1 -->|"SAML"| saml["<b>saml</b><br/>full-page redirect"]
  q1 -->|"no"| q2{"Does the transport<br/>authenticate itself?"}
  q2 -->|"Windows / IIS,<br/>reverse proxy, SPFx"| sso["<b>sso</b><br/>nothing to render"]
  q2 -->|"no"| q3{"Is there a browser?"}
  q3 -->|"no — server to server"| bearer["<b>bearer</b><br/>a configured token"]
  q3 -->|"yes"| creds["<b>credentials</b><br/>a username and password form"]
```

If you cannot answer the first question, that is the normal case: leave the mode alone and
[let it be detected](/atomic/auth/auto-detect).

## The modes [#the-modes]

| Mode                                      | Sign-in                                                                                            | What your interface renders                          |
| ----------------------------------------- | -------------------------------------------------------------------------------------------------- | ---------------------------------------------------- |
| [`credentials`](/atomic/auth/credentials) | Username and password posted to the server                                                         | A form. `login()` with no arguments returns `false`. |
| [`sso`](/atomic/auth/sso)                 | The transport authenticates every request — Windows integrated auth, a reverse proxy, an SPFx host | Nothing. A loader at most.                           |
| [`oauth`](/atomic/auth/oauth-saml)        | Full-page redirect to an identity provider, and back                                               | A loader; the page is left.                          |
| [`saml`](/atomic/auth/oauth-saml)         | The same, with a SAML provider                                                                     | A loader; the page is left.                          |
| [`bearer`](/atomic/auth/bearer)           | A configured access token sent on every request                                                    | Nothing — usually there is no interface.             |
| [`unknown`](/atomic/auth/auto-detect)     | Not resolved yet: the default                                                                      | Wait. It becomes one of the above.                   |

One predicate covers the rendering decision, and it exists so nobody has to enumerate that list again:

```ts title="loader or form?" partial
import { isExternalAuthMode } from "@sinequa/atomic";

// true for sso, oauth, saml and bearer — every mode that needs no form.
if (isExternalAuthMode(client.config.authMode)) showLoader();
else showCredentialsForm();
```

`unknown` is deliberately **not** external: treating an unresolved mode as formless risks a loader with no way
out.

## Declaring it explicitly [#declaring-it-explicitly]

When you know, say so — an explicit mode other than `unknown` always wins over what the server announces:

```ts title="taking the decision away from detection" partial
import { AuthMode } from "@sinequa/atomic";

client.configure({ authMode: AuthMode.sso() });
client.configure({ authMode: AuthMode.oauth("my-provider") });
client.configure({ authMode: AuthMode.bearer(token) });
client.configure({ authMode: AuthMode.bearer(token, { sessionCookie: false }) });
client.configure({ authMode: AuthMode.credentials() });
```

Declaring `credentials` is also an optimisation: `initializeConfig()` then makes **no** pre-login request, since
a form needs nothing from the server.

## What to read next [#what-to-read-next]

<Cards>
  <Card title="How it works" href="/atomic/auth/how-it-works">
    The cookie, the CSRF token, and why an active session never expires under the user. Read this before the
    per-mode pages.
  </Card>

  <Card title="Session lifecycle" href="/atomic/auth/session">
    Knowing whether you are signed in, signing out, and the events that report both.
  </Card>

  <Card title="Handling a 401" href="/atomic/auth/handling-401">
    Recovering an expired session — and the deadlock the naive version produces.
  </Card>

  <Card title="Auto-detection" href="/atomic/auth/auto-detect">
    What happens when you leave the mode alone, and how it resolves.
  </Card>
</Cards>

### Per mode [#per-mode]

<Cards>
  <Card title="Username and password" href="/atomic/auth/credentials" />

  <Card title="Windows and proxy SSO" href="/atomic/auth/sso" />

  <Card title="OAuth and SAML" href="/atomic/auth/oauth-saml" />

  <Card title="Bearer token" href="/atomic/auth/bearer" />
</Cards>
