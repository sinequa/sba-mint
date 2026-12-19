# Library versions (/mint/reference/library-versions)



Mint is built on a handful of `@sinequa/*` libraries, and the line you are on decides which major of each
one you get. The two lines in use side by side are **11.14 on Angular 20** and **11.15 on Angular 22**.

<Callout type="info" title="State as of October 2026">
  `package.json` is the source of truth. This page shows the intended pairing for each line, and 11.15 is
  still being finalised: the versions you see in the repository while it is open can lag what is listed here.
</Callout>

## Versions per release line [#versions-per-release-line]

<TypeTable
  type="{
  &#x22;@sinequa/atomic&#x22;: {
    type: &#x22;2.7.0 on both lines&#x22;,
    description: &#x22;The Sinequa client. Latest release, shared by 11.14 and 11.15.&#x22;
  },
  &#x22;@sinequa/atomic-angular&#x22;: {
    type: &#x22;1.x → 2.x&#x22;,
    description: &#x22;Latest 1.x on 11.14, latest 2.x on 11.15.&#x22;
  },
  &#x22;@sinequa/galactik&#x22;: {
    type: &#x22;— → 2.x&#x22;,
    description: &#x22;The design system. Absent on 11.14, latest 2.x on 11.15.&#x22;
  },
  &#x22;@sinequa/ui&#x22;: {
    type: &#x22;1.x → —&#x22;,
    description: &#x22;Latest 1.x on 11.14. Not part of 11.15, where galactik replaces it.&#x22;
  },
  &#x22;@sinequa/assistant&#x22;: {
    type: &#x22;4.x → 4.x (deprecated)&#x22;,
    description:
      &#x22;Latest 4.x on both lines, but deprecated on 11.15. See [Reintegrate the assistant](../integration/reintegrate-assistant/index.mdx).&#x22;
  },
  &#x22;@sinequa/agent&#x22;: {
    type: &#x22;4.x → 5.x&#x22;,
    description: &#x22;Latest 4.x on 11.14, latest 5.x on 11.15.&#x22;
  },
  &#x22;@sinequa/agent-builder&#x22;: {
    type: &#x22;4.x → 5.x&#x22;,
    description: &#x22;Follows `@sinequa/agent`: latest 4.x on 11.14, latest 5.x on 11.15.&#x22;
  }
}"
/>

## Who depends on what [#who-depends-on-what]

On **11.14**, the two assistant clients depend on `@sinequa/assistant`, while the agent clients depend on
`@sinequa/agent` and `@sinequa/agent-builder`. The assistant and agent libraries in turn depend on the
core libraries.

```mermaid
flowchart LR
  subgraph C1["Applications and clients"]
    direction TB
    M1["sba-mint"]
    GA1["sba-GenAI"]
    WC1["web-component-assistant"]
    D1["Demo"]
    AW1["Agent Web Components"]
  end
  subgraph P1["Chat libraries"]
    direction TB
    AS1["assistant 4.x"]
    AG1["agent 4.x"]
    AB1["agent-builder 4.x"]
  end
  subgraph K1["Core libraries"]
    direction TB
    A1["atomic 2.7.0"]
    AA1["atomic-angular 1.x"]
    U1["ui 1.x"]
  end
  M1 --> AS1
  M1 --> AG1
  M1 --> A1
  M1 --> AA1
  M1 --> U1
  GA1 --> AS1
  WC1 --> AS1
  D1 --> AG1
  D1 --> AB1
  AW1 --> AG1
  AW1 --> AB1
  AB1 -.-> AG1
  AS1 -.-> AG1
  AS1 -.-> A1
  AS1 -.-> AA1
  AS1 -.-> U1
  AG1 -.-> A1
  AG1 -.-> AA1
  AG1 -.-> U1
```

On **11.15**, Mint moves to galactik and drops `@sinequa/ui`. The assistant and both assistant clients are
deprecated.

```mermaid
flowchart LR
  subgraph C2["Applications and clients"]
    direction TB
    M2["sba-mint"]
    D2["Demo"]
    AW2["Agent Web Components"]
    GA2["sba-GenAI (deprecated)"]
    WC2["web-component-assistant (deprecated)"]
  end
  subgraph P2["Chat libraries"]
    direction TB
    AS2["assistant 4.x (deprecated)"]
    AG2["agent 5.x"]
    AB2["agent-builder 5.x"]
  end
  subgraph K2["Core libraries"]
    direction TB
    A2["atomic 2.7.0"]
    AA2["atomic-angular 2.x"]
    G2["galactik 2.x"]
  end
  M2 --> AG2
  M2 --> AB2
  M2 --> A2
  M2 --> AA2
  M2 --> G2
  D2 --> AS2
  D2 --> AG2
  AW2 --> AG2
  AW2 --> AB2
```

<Callout type="warn" title="Deprecated on 11.15">
  `sba-GenAI`, `web-component-assistant` and `@sinequa/assistant` are deprecated on 11.15. New work targets
  `@sinequa/agent` and `@sinequa/agent-builder`.
</Callout>

## What's next [#whats-next]

<Cards>
  <Card title="Install and run" href="/mint/start/install-and-run">
    The Node and npm versions that go with Angular 22.
  </Card>

  <Card title="Dependencies" href="/mint/contributing/dependencies">
    How these libraries are installed, and the commands that quietly undo it.
  </Card>

  <Card title="Branches and releases" href="/mint/contributing/branches-and-releases">
    The release lines these versions belong to.
  </Card>
</Cards>
