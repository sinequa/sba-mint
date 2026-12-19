# Finding principals (/atomic/users/security-principals)



When a user has to pick *people* — the owners of a workspace, the readers of a resource, somebody to
impersonate — you need a directory lookup, not a document search.

```ts title="one call" partial
const { principals, pagination } = await client.api.principal.search({
  offset: 0,
  limit: 20,
  search: "ali",
});
```

<Callout title="Concept — a security principal">
  A user *or* a group. Both can hold rights, so both appear in the same results, distinguished by `isGroup`. A
  picker that only offers users cannot express "everyone in Legal may read this".
</Callout>

## What comes back [#what-comes-back]

<TypeTable
  type="{
  principals: {
    type: &#x22;SecurityPrincipal[]&#x22;,
    description: &#x22;The matches. Each carries id, name, longName, userId and isGroup.&#x22;,
  },
  pagination: {
    type: &#x22;{ offset, limit, total }&#x22;,
    description: &#x22;Enough to render 'showing 20 of 143' and to page through — unusual, and welcome.&#x22;,
  },
  groups: { type: &#x22;string[]&#x22;, description: &#x22;Group names touched by the search.&#x22; },
  methodresult: { type: &#x22;string&#x22;, description: &#x22;The server's own status for the call.&#x22; },
}"
/>

## A people picker [#a-people-picker]

Same discipline as [autocomplete](/atomic/search/autocomplete): debounce, and cancel. This call takes an
`AbortSignal` directly, which makes cancellation clean.

<CodeSample id="principals-picker" title="Debounced, cancelled, users and groups together">
  <Lang value="js">
    ```ts title="src/people-picker.ts"
    import { createAtomicClient } from "@sinequa/atomic";
    import type { SecurityPrincipal } from "@sinequa/atomic";

    const client = createAtomicClient({
      app: "<your-app>",
      backendUrl: "https://<your-sinequa-server>",
    });

    await client.initializeConfig();
    await client.auth.login();

    let timer: ReturnType<typeof setTimeout> | undefined;
    let inFlight: AbortController | undefined;

    export function onInput(
      text: string,
      render: (principals: SecurityPrincipal[], total: number) => void,
    ) {
      clearTimeout(timer);
      // The user keeps typing: abandon the request that is already out.
      inFlight?.abort();

      if (text.length < 2) {
        render([], 0);
        return;
      }

      timer = setTimeout(async () => {
        inFlight = new AbortController();

        try {
          const response = await client.api.principal.search(
            { offset: 0, limit: 20, search: text },
            inFlight.signal,
          );

          render(response.principals, response.pagination.total);
        } catch (error) {
          // An abort is the expected outcome of typing, not a failure to report.
          if (error instanceof DOMException && error.name === "AbortError") return;
          throw error;
        }
      }, 200);
    }

    /** Groups and users are both selectable; label them so the choice is informed. */
    export function label(principal: SecurityPrincipal) {
      return `${principal.isGroup ? "Group" : "User"}: ${principal.longName || principal.name}`;
    }
    ```
  </Lang>

  <Lang value="angular">
    ```ts title="src/app/people-picker.component.ts"
    import { ChangeDetectionStrategy, Component, inject, output, resource, signal } from "@angular/core";
    import type { SecurityPrincipal } from "@sinequa/atomic";
    import { SINEQUA } from "./sinequa";

    @Component({
      selector: "app-people-picker",
      changeDetection: ChangeDetectionStrategy.OnPush,
      template: `
        <input
          [value]="text()"
          (input)="text.set(value($event))"
          role="combobox"
          aria-autocomplete="list"
          aria-label="Find a user or group"
        />

        @if (found.value(); as response) {
          <p>{{ response.principals.length }} of {{ response.pagination.total }}</p>

          <ul role="listbox">
            @for (principal of response.principals; track principal.id) {
              <li role="option" [attr.aria-selected]="false">
                <button type="button" (click)="picked.emit(principal)">
                  {{ principal.isGroup ? 'Group' : 'User' }}:
                  {{ principal.longName || principal.name }}
                </button>
              </li>
            }
          </ul>
        }
      `,
    })
    export class PeoplePickerComponent {
      private readonly client = inject(SINEQUA);

      readonly text = signal("");
      readonly picked = output<SecurityPrincipal>();

      readonly found = resource({
        params: () => ({ search: this.text() }),
        loader: ({ params, abortSignal }) => {
          if (params.search.length < 2) {
            return Promise.resolve({
              principals: [],
              pagination: { offset: 0, limit: 0, total: 0 },
              groups: [],
              methodresult: "",
            });
          }

          // `resource` aborts the previous load, and this call takes the signal.
          return this.client.api.principal.search(
            { offset: 0, limit: 20, search: params.search },
            abortSignal,
          );
        },
      });

      value(event: Event) {
        return (event.target as HTMLInputElement).value;
      }
    }
    ```
  </Lang>

  <Lang value="react">
    ```tsx title="src/PeoplePicker.tsx"
    import type { SecurityPrincipal } from "@sinequa/atomic";
    import { useEffect, useState } from "react";
    import { ready, sinequa } from "./sinequa";

    export function PeoplePicker({ onPick }: { onPick: (principal: SecurityPrincipal) => void }) {
      const [text, setText] = useState("");
      const [principals, setPrincipals] = useState<SecurityPrincipal[]>([]);
      const [total, setTotal] = useState(0);

      useEffect(() => {
        if (text.length < 2) {
          setPrincipals([]);
          setTotal(0);
          return;
        }

        // Debounce, then cancel: the user keeps typing while a request is out.
        const controller = new AbortController();
        const timer = setTimeout(() => {
          ready
            .then(() =>
              sinequa.api.principal.search({ offset: 0, limit: 20, search: text }, controller.signal),
            )
            .then((response) => {
              setPrincipals(response.principals);
              setTotal(response.pagination.total);
            })
            .catch((error: unknown) => {
              // An abort is the expected outcome of typing, not a failure.
              if (error instanceof DOMException && error.name === "AbortError") return;
              throw error;
            });
        }, 200);

        return () => {
          clearTimeout(timer);
          controller.abort();
        };
      }, [text]);

      return (
        <>
          <input
            value={text}
            onChange={(event) => setText(event.target.value)}
            role="combobox"
            aria-autocomplete="list"
            aria-label="Find a user or group"
          />

          <p>
            {principals.length} of {total}
          </p>

          <ul role="listbox">
            {principals.map((principal) => (
              <li key={principal.id} role="option" aria-selected={false}>
                <button type="button" onClick={() => onPick(principal)}>
                  {principal.isGroup ? "Group" : "User"}: {principal.longName || principal.name}
                </button>
              </li>
            ))}
          </ul>
        </>
      );
    }
    ```
  </Lang>
</CodeSample>

## Which lookup to use [#which-lookup-to-use]

Three calls touch principals, and they are not interchangeable:

| Call                  | Endpoint                  | For                                                                        |
| --------------------- | ------------------------- | -------------------------------------------------------------------------- |
| `principal.search`    | `security.principal`      | **Search-as-you-type.** Paginated, cancellable, users and groups.          |
| `principal.list`      | `principal/list`          | Browsing, with `isuser`/`isgroup` filters. Different response shape.       |
| `principal.byIds`     | `security.principal`      | Resolving `domain\|id` identities (a workspace's owners/readers) to names. |
| `principal.userid(s)` | `principal?action=userid` | Resolving identifiers you already hold.                                    |

For a picker, `search` is the one: it is the only one with pagination and an `AbortSignal`.

## Pitfalls [#pitfalls]

<Accordions>
  <Accordion title="Using principal.list for a picker">
    It targets a different endpoint with a different response shape — no `pagination`, no abort signal. It works for
    browsing a directory; it does not give you the total count a picker wants, and it cannot be cancelled cleanly.

    `principal.search` was added precisely for this case; `list` remains for the other one.
  </Accordion>

  <Accordion title="Filtering groups out of the results">
    Groups hold rights too. A picker that hides them forces users to add people one by one where "everyone in Legal"
    was the intent — and the list drifts out of date as the team changes.

    Show both, labelled by `isGroup`.
  </Accordion>

  <Accordion title="A suggestion list showing matches for what was typed three characters ago">
    Type six characters and six requests are in flight, answering in any order. The list then shows matches for a
    prefix while the box reads something else.

    The signal is supported natively here, so there is no reason not to.
  </Accordion>

  <Accordion title="Storing the display name instead of the id">
    `name` and `longName` change — people marry, groups get renamed. Rights must be stored against `id`, and the
    name resolved for display when needed.
  </Accordion>

  <Accordion title="Twenty matches of a hundred and forty-three, with nothing saying so">
    The response tells you how many matched, and a picker that shows twenty of a hundred and forty-three without saying so
    leads users to believe their colleague is absent. Show the count, and page when it matters.
  </Accordion>
</Accordions>

## What's next [#whats-next]

<Cards>
  <Card title="Agent Workspace" href="/atomic/integration/agent-workspace">
    Workspaces, whose owners and readers are principals.
  </Card>

  <Card title="Impersonation" href="/atomic/users/impersonation">
    Picking a user to act as.
  </Card>

  <Card title="Autocomplete" href="/atomic/search/autocomplete">
    The same debounce-and-cancel discipline, for search terms.
  </Card>
</Cards>
