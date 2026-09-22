import type { ReactNode } from "react";

export type ApiRow = {
  /** The Sinequa REST endpoint the call reaches, e.g. `POST api/v1/query`. */
  endpoint: string;
  /** Canonical call on a client, e.g. `client.api.query.search(query)`. */
  client: string;
  /** Equivalent free function, e.g. `fetchQuery(query)`. */
  free: string;
  /** Resolved type, e.g. `Result & ResultPages`. */
  returns: string;
  note?: ReactNode;
};

/**
 * Maps endpoints to the two ways of calling them and to what comes back.
 *
 * Used by `reference/endpoints.mdx`, and by the summary table at the top of a
 * guide section — the one thing the old documentation had no equivalent of.
 *
 * **Deliberately not a table.** Four columns of monospace call signatures cannot
 * fit a documentation column: the first version was a real `<table>`, and it both
 * framed itself inside the card Fumadocs' typography already draws for tables —
 * a box inside a box — and overflowed into a horizontal scrollbar, which is the
 * worst outcome for content whose whole purpose is being scanned.
 *
 * Each entry is a stacked block instead: the endpoint and its return type on one
 * line, the two ways of calling it on the next, the caveat below. Nothing is
 * truncated, nothing scrolls, and a narrow viewport degrades by wrapping.
 *
 * `not-prose` keeps the typography plugin out of it, so every rule here is the
 * one that applies. Colours come from Fumadocs tokens only — the same file is
 * mounted by more than one site, each with its own palette.
 */
export function ApiTable({ rows }: { rows: ApiRow[] }) {
  return (
    <div className="not-prose my-6 divide-y divide-fd-border overflow-hidden rounded-lg border border-fd-border bg-fd-card">
      {rows.map((row) => (
        <div key={row.endpoint + row.client} className="px-4 py-3">
          <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
            {/* The endpoint is what the reader scans by, so it takes the host's
                primary token — whatever palette that resolves to. */}
            <code className="font-mono text-[13px] font-medium text-fd-primary">
              {row.endpoint}
            </code>
            <code className="font-mono text-[13px] text-fd-foreground">
              {row.returns}
            </code>
          </div>

          <div className="mt-1.5 flex flex-wrap items-baseline gap-x-3 gap-y-1 text-xs">
            <code className="font-mono text-fd-foreground">{row.client}</code>
            {/* Two names for one call is confusing without a cue, and a whole
                column for a five-character label was not worth it. */}
            <span className="font-mono text-fd-muted-foreground">
              <span className="select-none">free: </span>
              {row.free}
            </span>
          </div>

          {row.note ? (
            <p className="mt-1.5 text-xs text-fd-muted-foreground">{row.note}</p>
          ) : null}
        </div>
      ))}
    </div>
  );
}
