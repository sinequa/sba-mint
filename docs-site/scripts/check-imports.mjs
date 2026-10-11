#!/usr/bin/env node
/**
 * Confronte les imports des exemples de la documentation a l'API reelle des librairies
 * INSTALLEES.
 *
 * La cible est inversee par rapport au script du meme nom dans la documentation
 * d'@sinequa/atomic. Une librairie verifie ses exemples contre sa propre surface
 * publique ; Mint n'exporte rien, mais consomme cinq librairies qui bougent. C'est
 * exactement la que cette documentation pourrira : un `MenuComponent` retire en 1.0.21,
 * une signature de `PrincipalStore` changee, et une page qui enseigne un symbole
 * inexistant sans que rien n'echoue — ni le build du site, ni la compilation de Mint,
 * puisqu'un exemple de documentation n'est compile par personne.
 *
 * Ce que ce script attrape : un symbole importe qui n'est plus exporte. Ce qu'il
 * n'attrape pas : un changement de signature sous un nom stable, et le comportement a
 * l'execution. Le premier est l'affaire de check-types.mjs, le second d'une verification
 * a la main.
 *
 * Les points d'entree ne sont PAS codes en dur : ils sont lus dans le champ `exports` du
 * package.json de chaque librairie, donc ils ne peuvent pas deriver. Les declarations
 * publiees (`.d.ts`) font foi, et non les sources — celles-ci ne sont pas dans ce depot.
 *
 * Sans dependance, mais exige un `npm install` a la racine : il lit node_modules.
 *
 * Usage: node docs-site/scripts/check-imports.mjs [--json]
 */

import { existsSync, readFileSync, readdirSync } from "node:fs";
import { dirname, join, relative, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const HERE = dirname(fileURLToPath(import.meta.url));
const REPO = resolve(HERE, "..", "..");
const DOCS_DIR = join(REPO, "docs");
const MODULES_DIR = join(REPO, "node_modules");

/** Les librairies dont les exemples de cette documentation importent des symboles. */
const PACKAGES = ["@sinequa/atomic", "@sinequa/atomic-angular", "@sinequa/galactik", "@sinequa/agent", "@sinequa/assistant"];

/** `mint/tutorial` est gele : ses exemples ne sont pas notre affaire pour l'instant. */
const FROZEN = ["mint/tutorial"];

const PAGE_EXT = /\.mdx?$/;

// --- la surface publique des librairies --------------------------------------

/** Le fichier de declarations d'une entree du champ `exports`, quelle que soit sa forme. */
function typesOf(entry) {
  if (typeof entry === "string") return entry;
  if (!entry || typeof entry !== "object") return undefined;
  if (typeof entry.types === "string") return entry.types;
  // Une condition imbriquee (`import`, `default`, `node`...) : on prend la premiere qui
  // designe un fichier de types.
  for (const value of Object.values(entry)) {
    const found = typesOf(value);
    if (found?.endsWith(".d.ts")) return found;
  }
  return undefined;
}

/**
 * Les points d'entree d'une librairie, du specificateur vers son `.d.ts`.
 *
 * Lus dans `exports`, avec repli sur `types` / `typings` pour un paquet qui n'en declare
 * pas — ce qui reste courant.
 */
function entryPointsOf(name) {
  const dir = join(MODULES_DIR, ...name.split("/"));
  const manifestPath = join(dir, "package.json");
  if (!existsSync(manifestPath)) return {};

  const manifest = JSON.parse(readFileSync(manifestPath, "utf8"));
  const found = {};

  for (const [subpath, entry] of Object.entries(manifest.exports ?? {})) {
    if (subpath.includes("*") || subpath === "./package.json") continue;
    const types = typesOf(entry);
    if (!types?.endsWith(".d.ts")) continue;
    const specifier = subpath === "." ? name : `${name}/${subpath.slice(2)}`;
    found[specifier] = join(dir, types);
  }

  if (Object.keys(found).length === 0) {
    const fallback = manifest.types ?? manifest.typings;
    if (fallback) found[name] = join(dir, fallback);
  }

  return found;
}

const EXPORT_BLOCK = /export\s+(?:type\s+)?\{([^}]*)\}/g;
const EXPORT_STAR = /export\s+\*\s+from\s*["']([^"']+)["']/g;
const EXPORT_DECLARED = /export\s+(?:declare\s+)?(?:abstract\s+)?(?:async\s+)?(?:function\s*\*?|const|let|var|class|interface|type|enum)\s+([A-Za-z_$][\w$]*)/g;

/** Resout `./x` en `./x.d.ts` ou `./x/index.d.ts`. */
function resolveDeclaration(from, specifier) {
  const base = resolve(dirname(from), specifier);
  for (const candidate of [`${base}.d.ts`, join(base, "index.d.ts"), base]) {
    if (existsSync(candidate) && candidate.endsWith(".d.ts")) return candidate;
  }
  return undefined;
}

/**
 * Tous les noms qu'un fichier de declarations expose, en suivant les re-exports.
 *
 * Deux formes coexistent chez @sinequa, et il faut les deux : `@sinequa/atomic` publie un
 * barrel de `export * from "./x"` a resoudre en cascade, tandis que les paquets construits
 * par ng-packagr (atomic-angular, galactik) publient un unique fichier aplati de
 * 17 000 lignes termine par un seul `export { ... }`.
 */
function exportsOf(file, seen = new Set()) {
  if (!file || seen.has(file) || !existsSync(file)) return new Set();
  seen.add(file);

  const source = readFileSync(file, "utf8");
  const names = new Set();

  for (const match of source.matchAll(EXPORT_BLOCK)) {
    for (const part of match[1].split(",")) {
      const name = part.trim().replace(/^type\s+/, "");
      if (name === "") continue;
      // `A as B` expose B.
      const alias = /\s+as\s+([A-Za-z_$][\w$]*)$/.exec(name);
      names.add(alias ? alias[1] : name);
    }
  }

  for (const match of source.matchAll(EXPORT_DECLARED)) names.add(match[1]);

  for (const match of source.matchAll(EXPORT_STAR)) {
    for (const name of exportsOf(resolveDeclaration(file, match[1]), seen)) names.add(name);
  }

  return names;
}

// --- les imports des exemples ------------------------------------------------

const IMPORT_NAMED = /import\s+(?:type\s+)?\{([^}]*)\}\s*from\s*["']([^"']+)["']/g;
const IMPORT_DEFAULT = /import\s+(?:type\s+)?([A-Za-z_$][\w$]*)\s*(?:,\s*\{([^}]*)\})?\s*from\s*["']([^"']+)["']/g;

/**
 * Les blocs de code d'une page, avec leur premiere ligne.
 *
 * Une fence dont la ligne d'info contient `partial` est un fragment d'illustration : elle
 * est exclue, comme dans la documentation d'atomic. C'est le seul moyen d'ecrire un
 * extrait sans imports sans faire echouer le controle.
 */
function codeBlocks(source) {
  const lines = source.split(/\r?\n/);
  const blocks = [];
  let current = null;

  for (const [index, line] of lines.entries()) {
    const marker = /^\s*(`{3,})(.*)$/.exec(line);

    if (current) {
      if (marker && marker[1].length >= current.fence.length) {
        if (!current.partial) blocks.push(current);
        current = null;
      } else {
        current.lines.push({ text: line, line: index + 1 });
      }
      continue;
    }

    if (marker) {
      const info = marker[2].trim();
      current = { fence: marker[1], partial: /\bpartial\b/.test(info), lines: [] };
    }
  }

  return blocks;
}

/** Distance de Levenshtein, pour suggerer le nom le plus proche. */
function distance(a, b) {
  const rows = Array.from({ length: b.length + 1 }, (_, i) => [i, ...Array(a.length).fill(0)]);
  for (let j = 1; j <= a.length; j++) rows[0][j] = j;

  for (let i = 1; i <= b.length; i++) {
    for (let j = 1; j <= a.length; j++) {
      const cost = a[j - 1] === b[i - 1] ? 0 : 1;
      rows[i][j] = Math.min(rows[i - 1][j] + 1, rows[i][j - 1] + 1, rows[i - 1][j - 1] + cost);
    }
  }

  return rows[b.length][a.length];
}

function closest(name, candidates) {
  let best;
  let bestScore = Infinity;
  for (const candidate of candidates) {
    const score = distance(name, candidate);
    if (score < bestScore) {
      bestScore = score;
      best = candidate;
    }
  }
  // Au-dela d'un tiers de la longueur, la suggestion desinforme plus qu'elle n'aide.
  return bestScore <= Math.max(2, Math.ceil(name.length / 3)) ? best : undefined;
}

function findPages(dir) {
  const found = [];
  for (const entry of readdirSync(dir, { withFileTypes: true })) {
    const full = join(dir, entry.name);
    if (entry.isDirectory()) found.push(...findPages(full));
    else if (PAGE_EXT.test(entry.name)) found.push(full);
  }
  return found.sort();
}

function isFrozen(page) {
  return FROZEN.some(prefix => page === prefix || page.startsWith(`${prefix}/`));
}

function main() {
  const asJson = process.argv.includes("--json");

  if (!existsSync(MODULES_DIR)) {
    console.error(`node_modules introuvable a la racine : ${MODULES_DIR}\nCe controle lit les declarations publiees — lancer npm install d'abord.`);
    process.exit(1);
  }

  /** specificateur -> ensemble des noms exportes. */
  const surface = new Map();
  const missingPackages = [];

  for (const name of PACKAGES) {
    const entries = entryPointsOf(name);
    if (Object.keys(entries).length === 0) {
      missingPackages.push(name);
      continue;
    }
    for (const [specifier, declaration] of Object.entries(entries)) {
      surface.set(specifier, exportsOf(declaration));
    }
  }

  const problems = [];
  let imports = 0;
  let checkedPages = 0;

  for (const file of findPages(DOCS_DIR)) {
    const page = relative(DOCS_DIR, file).replaceAll("\\", "/");
    if (isFrozen(page)) continue;
    checkedPages++;

    for (const block of codeBlocks(readFileSync(file, "utf8"))) {
      const text = block.lines.map(entry => entry.text).join("\n");
      const firstLine = block.lines[0]?.line ?? 1;

      for (const pattern of [IMPORT_NAMED, IMPORT_DEFAULT]) {
        for (const match of text.matchAll(pattern)) {
          const specifier = pattern === IMPORT_NAMED ? match[2] : match[3];
          const known = surface.get(specifier);
          if (!known) continue;

          const named = (pattern === IMPORT_NAMED ? match[1] : (match[2] ?? "")).replace(/\/\/.*$/gm, "").split(/,|\r?\n/);
          // Un import par defaut n'est pas un nom exporte : on ne le controle pas.
          for (const part of named) {
            const raw = part.trim().replace(/^type\s+/, "");
            if (raw === "") continue;
            const symbol = raw.split(/\s+as\s+/)[0].trim();
            if (symbol === "") continue;

            imports++;
            if (known.has(symbol)) continue;

            const suggestion = closest(symbol, known);
            problems.push({ page, line: firstLine, specifier, symbol, suggestion });
          }
        }
      }
    }
  }

  if (asJson) {
    console.log(JSON.stringify({ imports, pages: checkedPages, problems }, null, 2));
    process.exit(problems.length === 0 ? 0 : 1);
  }

  for (const name of missingPackages) {
    console.warn(`ATTENTION : ${name} n'est pas installe, ses imports ne sont pas controles.`);
  }

  if (problems.length === 0) {
    console.log(`Les ${imports} import(s) de librairie resolvent, sur ${checkedPages} page(s) controlee(s).`);
    process.exit(0);
  }

  for (const { page, line, specifier, symbol, suggestion } of problems) {
    const hint = suggestion ? ` — vouliez-vous \`${suggestion}\` ?` : "";
    console.error(`${page}:${line}: \`${symbol}\` n'est pas exporte par \`${specifier}\`${hint}`);
  }
  console.error(`\n${problems.length} import(s) fautif(s) sur ${imports}.`);
  process.exit(1);
}

main();
