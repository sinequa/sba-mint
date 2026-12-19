# Maintaining the assistant kit (/mint/integration/reintegrate-assistant/maintaining-the-kit)



*This section is for the people who maintain Mint, not for those who reintegrate the assistant.*

The kit is generated from the commit that removed the assistant, and it has to follow the files it
patches. The `assistant-kit-check` CI job runs `npm run assistant:check` on every merge request and
reports (without blocking) when a patched file changed in a way that hides a block.

Because the job is `allow_failure`, a red job does not stop the merge: look at it whenever a merge request
touches one of the files listed in `patches.json`, and fix the kit in the same merge request.

To regenerate the patches after such a change, from a state where the assistant is **disabled**:

```bash
node scripts/assistant/generate-patches.mjs <commit-where-the-assistant-was-wired-in>
npm run assistant:check
```

A hunk can match and still be wrong: its `before` text may name a component that no longer exists (a removed layout, an
import that moved), and `assistant:status` will not notice. So also build the enabled state, in a disposable worktree
(`git worktree add --detach <dir> HEAD`, then `npm ci`, `npm run assistant:enable`, `npm run build`).

To verify the round trip, run enable then disable on a clean tree: `git status` must be unchanged.

```bash
npm run assistant:enable -- --skip-install
npm run assistant:disable -- --skip-install
git status
```

<Callout type="warn" title="Do not regenerate blindly">
  Regenerating from the old commit also captures every change made to the patched files since then
  (a template refactor, an accessibility pass…), so `enable` would put those regions back as they
  were. When only a few hunks are reported as `missing`, edit those hunks in `patches.json` by hand
  instead (`before` and `after` must differ by the assistant only), then run the round trip above.
</Callout>

`npm run assistant:status` names the files and the hunk numbers (`#2 missing`) to edit. A hunk is `missing` when its
`after` block no longer matches the file as it is today, so start by re-reading that block against the file.
