/**
 * Maintainer tool — (re)generates `patches.json`, the text patches `assistant-mode.mjs` applies to
 * bring the Assistant back into the files Mint still owns (routes, app.config, search, preview…).
 *
 * Each hunk is a pair of text blocks taken from `git diff`:
 *   - `after`  : the code as it is today (without the Assistant), with a few lines of context;
 *   - `before` : the same block as it was WITH the Assistant.
 * `enable` swaps `after` → `before`, `disable` swaps back. Because both sides are plain text, no
 * line numbers are involved and the patch survives unrelated edits elsewhere in the file.
 *
 * Usage (from the repo root):
 *   node scripts/assistant/generate-patches.mjs <ref-with-the-assistant>
 *   e.g. node scripts/assistant/generate-patches.mjs 40a87a3d
 *
 * `<ref>` is any commit where the Assistant was still wired in. Run this again whenever a patched
 * file changes in a way that breaks `npm run assistant:check`.
 *
 * ⚠️ Not enough any more on its own. Since the search field became the library's `<search-box>`, `search.ts` and
 * `search.html` no longer exist, and the "Ask AI" button is not a diff against an old commit but the
 * `ask-ai-button.ts` template plus hunks in `home.ts`, `search-all.{ts,html}`, `search-page-layout.ts` and `record-card.{ts,html}`.
 * Those hunks were written by hand: regenerating from an old ref would drop them. After a run, put them back
 * (see git history of this file) or edit `patches.json` directly.
 */
import { spawnSync } from "node:child_process";
import { readFileSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const ROOT = join(dirname(fileURLToPath(import.meta.url)), "..", "..");
const OUTPUT = join(dirname(fileURLToPath(import.meta.url)), "patches.json");

/** Files edited (not deleted) by the removal. Deleted files live in `templates/` instead. */
const FILES = [
  "src/app/app.config.ts",
  "src/app/routes.ts",
  "src/app/shell/sidebar/sidebar.ts",
  "src/core/navigation-shortcuts.ts",
  "src/pages/search/search-actions.ts",
  "src/pages/search/search-all.ts",
  "src/pages/search/search-all.html",
  "src/pages/search/search-desktop-layout.ts",
  "src/pages/search/search-desktop-layout.html",
  "src/pages/search/search-mobile-layout.ts",
  "src/pages/search/search-mobile-layout.html",
  "src/pages/search/search-layout-state.ts",
  "src/pages/search/search.ts",
  "src/pages/search/search.html",
  "src/shared/cards/card-menu.ts",
  "src/shared/cards/record/record-card.ts",
  "src/shared/cards/record/record-card.html",
  "src/shared/cards/slide/slide-card.html",
  "src/shared/preview/preview-sidebar/preview-sidebar.ts",
  "src/shared/preview/preview-sidebar/preview-sidebar.html",
  "src/shared/preview/preview-tabs/preview-tabs.ts",
  "angular.json",
  "transloco.config.ts",
  "src/styles.css",
  "src/styles/overrides/styles.css",
  "src/assets/i18n/en.json",
  "src/assets/i18n/fr.json",
  "src/assets/i18n/de.json",
  "src/assets/i18n/article/en.json",
  "src/assets/i18n/article/fr.json",
  "src/assets/i18n/article/de.json"
];

const ref = process.argv[2];
if (!ref) {
  console.error("usage: node scripts/assistant/generate-patches.mjs <ref-with-the-assistant>");
  process.exit(1);
}

const git = (...args) => {
  const { stdout, status, stderr } = spawnSync("git", args, { cwd: ROOT, encoding: "utf8", maxBuffer: 64 * 1024 * 1024 });
  if (status !== 0) throw new Error(`git ${args.join(" ")}\n${stderr}`);
  return stdout;
};

const lf = text => text.replace(/\r\n/g, "\n");
const occurrences = (text, block) => (block === "" ? 0 : text.split(block).length - 1);

/** Parses `git diff` output into `{ before, after }` text blocks (context lines on both sides). */
function parseHunks(diff) {
  const hunks = [];
  let current = null;

  for (const raw of lf(diff).split("\n")) {
    if (raw.startsWith("@@")) {
      current = { before: [], after: [] };
      hunks.push(current);
    } else if (current && !raw.startsWith("\\")) {
      const marker = raw[0];
      const line = raw.slice(1);
      if (marker === " ") {
        current.before.push(line);
        current.after.push(line);
      } else if (marker === "-") current.before.push(line);
      else if (marker === "+") current.after.push(line);
    }
  }

  return hunks.map(({ before, after }) => ({ before: before.join("\n"), after: after.join("\n") }));
}

const patches = [];

for (const file of FILES) {
  const oldText = lf(git("show", `${ref}:${file}`));
  const newText = lf(readFileSync(join(ROOT, file), "utf8"));

  // Widen the context until every block is unique on its side: an ambiguous block could not be
  // located reliably when the patch is applied.
  let hunks = [];
  for (const context of [3, 4, 6, 8, 12, 20]) {
    hunks = parseHunks(git("diff", `-U${context}`, "--no-color", "--ignore-cr-at-eol", ref, "--", file));
    const unique = hunks.every(({ before, after }) => occurrences(oldText, before) === 1 && occurrences(newText, after) === 1);
    if (unique) break;
    if (context === 20) throw new Error(`${file}: could not build unambiguous hunks`);
  }

  if (hunks.length === 0) throw new Error(`${file}: no difference with ${ref} — remove it from FILES`);
  patches.push({ file, hunks });
}

writeFileSync(OUTPUT, JSON.stringify({ patches }, null, 2) + "\n");
console.log(`${patches.length} files, ${patches.reduce((n, p) => n + p.hunks.length, 0)} hunks → ${OUTPUT}`);
