# Access and people (/atomic-angular/access)



Two components of `@sinequa/atomic-angular` deal with people. `<principal-picker>` searches the directory and
hands back the people picked. `<manage-access>` builds on it: a whole "Manage access" block — owners, readers, a
public switch — that edits two plain lists of ids. Neither knows what it is attached to: a workspace, an agent, a
skill or an upload can use them the same way.

```mermaid
flowchart TD
  MA["manage-access"] --> PP["principal-picker"]
  MA --> RM["role-menu"]
  PP --> PD["PrincipalDirectory"]
  PD --> API["searchPrincipals / fetchPrincipalsByIds"]
```

<Cards>
  <Card title="Manage access" href="/atomic-angular/access/manage-access">
    Owners, readers, make public, custom switches, injected principals.
  </Card>
</Cards>
