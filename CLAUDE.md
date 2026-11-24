# Mint — conventions for Claude Code

## Branch naming

Kebab-case, with the Jira ticket number right after the `type/` prefix (not at the end):

```
fix/ES-30542-ipad-preview-floating-box       # correct
fix/ipad-preview-floating-box-ES-30542       # wrong — ticket must come first
```

## Merge requests

- **Title**: `ES-XXXXX #done type(scope): description`, or `#noJiraCheck` when there is no ticket.
- **Upmerge MR** (branch `upmerge/<TICKET>-on-release-X.Y.Z`, opened to clear a `forward-conflict-blocked`
  check): keep the usual title and add `#upmerge` at the end, e.g.
  `ES-28520 #done fix(saved-searches): keep the collection when opening a saved search (upmerge on 11.14.0) #upmerge`.
- **Title and description in English.** One reviewer per MR.

## Lint / format (oxlint + oxfmt)

"No bulk reformat" only means: don't reformat files you're not otherwise touching (no drive-by
whole-repo/whole-directory sweeps — most of the codebase isn't oxfmt-clean yet, see `.oxfmtrc.json`).

Running `oxfmt` on a file you're genuinely editing for the task at hand is fine, even if that file
wasn't oxfmt-clean and the formatter ends up rewriting the whole file. No need to revert or hand-edit
around it — `lint-staged` will do the same on commit via the pre-commit hook.

See README.md's "Windows setup" section for the `core.autocrlf` prerequisite — without it, Windows
checkouts fight the repo's LF convention and can reintroduce CRLF (ES-33695).

## Changesets

Every MR into `release/11.14.0` that changes actual application behavior — not pure config/tooling/
docs, not something unrelated to the app — needs a `.changeset/<name>.md` file, same rule as
`atomic`/`atomic-angular`. The `changeset-check` CI job blocks the MR otherwise.

`npm run changeset` is interactive, so create the file by hand instead: see
[`CONTRIBUTING-changesets.md`](CONTRIBUTING-changesets.md) for the exact format, the bump-type
guidance, and the `#skip-changeset` MR-title escape hatch for MRs that don't need one.
