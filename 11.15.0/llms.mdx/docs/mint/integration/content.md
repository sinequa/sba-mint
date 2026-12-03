# Integration (/mint/integration)



Four subjects (plus a how-to on reintegrating the assistant) that share one thread: &#x2A;*which of the two HTTP channels a call uses.** That decides how it
authenticates under SharePoint, which mechanism reports its failure, whether its audit record is enriched,
and whether a `fetch` override can see it at all.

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
    The deprecated `@sinequa/assistant` is no longer shipped. How to put it back with
    `npm run assistant:enable`, and how to remove it again.
  </Card>
</Cards>
