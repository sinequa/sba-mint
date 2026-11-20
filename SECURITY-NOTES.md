# Security notes

Why the `overrides` block in `package.json` looks the way it does, and what has to happen before
each entry can be dropped. Use this file to justify dismissing the matching Dependabot alerts.

This is the `develop` (Angular 22) branch. Its dependency tree differs enough from
`release/11.14.0` (Angular 20) that the two branches need **different** overrides — see
"Not overridden here" at the end before porting anything across.

## Root workspace: overrides kept for security

`npm audit` is at **0 vulnerabilities**. Four of the overrides are what keeps it there; each should
be removed once upstream catches up.

| Override | Reason | Remove when |
|---|---|---|
| `@hono/node-server: ">=2.0.5 <3"` | [GHSA-frvp-7c67-39w9](https://github.com/advisories/GHSA-frvp-7c67-39w9) — path traversal in `serve-static`. `@modelcontextprotocol/sdk` caps the range at `^1.19.9`, so `npm audit fix` can never reach the patched version. The flaw is unreachable in practice: the SDK only imports `serve` and `getRequestListener`, never `serve-static`. | `@modelcontextprotocol/sdk` widens its range to `^2` |
| `@modelcontextprotocol/sdk: ">=1.30.0 <2"` | Pulled in by `@angular/cli`. Pinning it to `1.30.0+` is what lets the `@hono/node-server` override above resolve to a v2 the SDK accepts. | `@angular/cli` stops shipping the MCP server, or the SDK's own range reaches a patched `@hono/node-server` unaided |
| `brace-expansion: ">=5.0.9 <6"` | [GHSA-mh99-v99m-4gvg](https://github.com/advisories/GHSA-mh99-v99m-4gvg) + [GHSA-rgw5-rvv9-x895](https://github.com/advisories/GHSA-rgw5-rvv9-x895) — DoS via unbounded expansion. Two nested `5.0.7` copies survive under `@tufjs/models` and `ignore-walk`, on which `npm audit fix` loops without ever converging. Safe: all three consumers in the tree ask for `^5.0.5` / `^5.0.8`, so `>=5.0.9` stays inside their declared range. | `@tufjs/models` and `ignore-walk` bump their `minimatch` |
| `@jsverse/transloco-scoped-libs: { "glob": "^14.0.2" }` | `@jsverse/transloco-scoped-libs@8.4.0` (the latest stable) still depends on `glob: ^10.3.3` → `minimatch@9` → `brace-expansion@2.1.2`, which has no patched release on the 2.x line. `glob@13` is not enough either: `glob` 9.0.0 – 14.0.1 ([GHSA-3g3m-2fjr-6pw4](https://github.com/advisories/GHSA-3g3m-2fjr-6pw4), `AbortSignal` cancellation bypass) and `minimatch` 7.0.0 – 11.0.0 ([GHSA-g3hv-75wg-m249](https://github.com/advisories/GHSA-g3hv-75wg-m249), DoS via globparts amplification) are both reported, and `npm audit` offers no fix because the dependent has no release that moves. `glob@14.0.2+` pulls `minimatch@^11.0.5`, both patched. Its single call site is `glob(pattern)`, whose signature is unchanged; `npm run t:extract` was run on `glob@14.0.4` and copies the same translation files. | `@jsverse/transloco-scoped-libs` ships a stable release on a patched `glob` (`9.0.0-alpha.4` pins `glob@13.0.6`, still in the reported range, and needs Node ≥ 22.18) |

### The `@angular/cli` alert has no fix of its own

`npm audit` reports `@angular/cli` as vulnerable across `20.3.14 - 20.3.33 || 21.0.5 - 22.1.3`, and
offers a downgrade to `21.0.4` — a semver-major move that is not an option here. That entry has no
advisory of its own: it is flagged purely through the
`@angular/cli → @modelcontextprotocol/sdk → @hono/node-server` chain. The two overrides above break
that chain, and the alert disappears with them. `release/11.14.0` sits in the same reported range
(`20.3.32`) and audits clean for exactly this reason.

## Not a security override: `@jsverse/transloco`

`"@jsverse/transloco": "$@jsverse/transloco"` resolves the override to whatever version the root
`dependencies` block declares. It is a **dependency-injection** safeguard, not a CVE fix: it
guarantees a single flat copy of transloco in the tree. A nested second copy means two distinct
`TranslocoService` instances and a silent DI break.

On this branch `@sinequa/atomic-angular@2.0.0-next.7` declares `@jsverse/transloco: ^8.3.0` as a
hard dependency — the same major as the host — so npm would very likely dedupe on its own. The
override makes that guarantee explicit and survives future range drift. (On `release/11.14.0` the
same entry is doing real work: `@sinequa/atomic-angular@1.10.0` there asks for `^7.6.1`.)

## Not overridden here: `vite`, `esbuild`, `piscina`

`release/11.14.0` carries `vite: ">=7.3.6 <8"`, `esbuild: ">=0.28.1 <0.29"` and
`piscina: ">=5.2.0 <6"`. **Do not port them to this branch.**

`@angular/build` pins all three to *exact* versions rather than ranges:

| | `@angular/build` | `vite` | `esbuild` | `piscina` |
|---|---|---|---|---|
| `release/11.14.0` | 20.3.32 | `7.3.6` | `0.28.1` | `5.2.0` |
| `develop` | 22.0.4 | `7.3.5` | `0.28.1` | `5.2.0` |

On `release/11.14.0` those three overrides are no-ops: Angular's own pins already land on the
required versions. Here they would become **active** and force a `vite` that
`@angular/build@22.0.4` was never validated against. None of the three is reported by `npm audit`
on this tree.

## `docs-site/`

The documentation site runs on Fumadocs and React Router. It has its own lockfile and reports
`found 0 vulnerabilities` for both its production and its development dependency trees.

### `picomatch` — CVE-2026-112366 (ES-34607, ES-34606): no upstream fix

Dependency-Track flags `picomatch` (ReDoS via single-branch repeated extglobs such as `+(*)`)
"through 4.0.7". 4.0.7 is the latest 4.x release, so **no patched version exists** and
`npm audit` does not report it. Both trees resolve `picomatch@4.0.7`; the finding stays open
until upstream ships a fix. The package only runs at build time on globs we control, so the flaw
is not reachable with untrusted input. Bump it as soon as a release newer than 4.0.7 appears.

### Audit findings fixed in the lockfile

`npm audit fix` (no `--force`) cleared 7 high findings that had crept back in: `brace-expansion`,
`compression`, `fast-uri`, `serve`, `source-map-js`, `vite` and `zod`. `fumadocs-*` itself was
never flagged.

`docusaurus/` and its separate lockfile are gone, which resolves
[GHSA-mh99-v99m-4gvg](https://github.com/advisories/GHSA-mh99-v99m-4gvg) (CVE-2026-14257),
high severity, 20 alerts — all one root cause reaching us through the `@docusaurus/*`
dependency graph. **Resolved by removal, not by an upgrade.** No upstream fix existed and none
was coming: `serve-handler@6.1.7` was the latest published version and hard-pinned
`minimatch: 3.1.5`, an exact version rather than a range, and `@docusaurus/core` still depended
on it up to 3.10.2. `minimatch@3` calls `brace-expansion` as a default function export, which
the patched 5.x releases no longer provide, so an override could not reach it either. The risk
was accepted on the grounds that it was unreachable — a build-time-only dependency, on trusted
local input. Those alerts now have no chain left to travel and can be closed as fixed rather
than dismissed.

Keeping the note rather than deleting it: an alert closed without an explanation invites the
same analysis a second time.
