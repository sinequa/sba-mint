/**
 * Copies every `.tpl` file of this folder back to its place in the repository, without the `.tpl`
 * extension (`root/` stands for the repository root). Standalone: Node only, no dependency.
 *
 *   node scripts/assistant/templates/restore-files.mjs            restore, refusing to overwrite
 *   node scripts/assistant/templates/restore-files.mjs --force    overwrite existing files
 *
 * This only restores the files. The edits to existing files (route, sidebar, search page…) are done
 * by `npm run assistant:enable`, or by hand — see docs/mint/integration/reintegrate-assistant/index.mdx.
 */
import { copyFileSync, existsSync, mkdirSync, readdirSync } from "node:fs";
import { dirname, join, relative, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const KIT = dirname(fileURLToPath(import.meta.url));
const ROOT = resolve(KIT, "../../..");
const force = process.argv.includes("--force");

const sources = [];
const walk = dir => {
  for (const entry of readdirSync(dir, { withFileTypes: true })) {
    const full = join(dir, entry.name);
    if (entry.isDirectory()) walk(full);
    else if (entry.name.endsWith(".tpl")) sources.push(full);
  }
};
walk(KIT);

const files = sources.map(source => {
  const path = relative(KIT, source)
    .replace(/\\/g, "/")
    .replace(/\.tpl$/, "")
    .replace(/^root\//, "");
  return { source, path, destination: join(ROOT, path) };
});

const existing = files.filter(file => existsSync(file.destination));
if (existing.length && !force) {
  console.error("Nothing copied: these files already exist (use --force to overwrite):");
  existing.forEach(file => console.error(`  ${file.path}`));
  process.exit(1);
}

for (const { source, path, destination } of files) {
  mkdirSync(dirname(destination), { recursive: true });
  copyFileSync(source, destination);
  console.log(`restored ${path}`);
}
console.log(`${files.length} file(s) restored.`);
