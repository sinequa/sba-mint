#!/usr/bin/env node
/**
 * Compile chaque exemple de code de la documentation de Mint.
 *
 * Un lecteur copie une page dans son editeur : un exemple qui ne compile pas n'est pas un
 * exemple. Sans compilateur, le principe « un exemple complet ou pas d'exemple » est une
 * intention, pas un fait — rien dans la chaine ne verifie un exemple de documentation, ni
 * le build du site, ni celui de Mint.
 *
 * Pas de dossier `typecheck/` avec ses propres dependances, contrairement a la
 * documentation d'@sinequa/atomic : Angular et les `@sinequa/*` sont deja dans le
 * node_modules de la racine, a la version que Mint utilise reellement. Un jeu de
 * dependances separe serait une seconde verite de version, donc une source de divergence
 * entre ce que la documentation compile et ce que l'application execute.
 *
 * COMMENT UN EXEMPLE EST GROUPE. Sans le `CodeSample` d'atomic — Mint est une application
 * Angular, elle n'a qu'un langage a montrer — le groupe est **la page plus le titre de
 * section le plus proche**. Toutes les fences TypeScript titrees sous un meme `##` ou
 * `###` forment donc un projet, et le `title=` de chaque fence donne son chemin. C'est
 * une convention deja utilisee partout, il n'y a rien de nouveau a apprendre.
 *
 * Une fence dont la ligne d'info porte `partial` est un fragment d'illustration : elle est
 * exclue. C'est le seul moyen de montrer trois lignes sans les imports.
 *
 * Exige un `npm install` a la racine.
 *
 * Usage: node docs-site/scripts/check-types.mjs [--keep]
 */

import { execFileSync } from "node:child_process";
import { existsSync, mkdirSync, readdirSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { dirname, join, relative, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const HERE = dirname(fileURLToPath(import.meta.url));
const REPO = resolve(HERE, "..", "..");
const DOCS_DIR = join(REPO, "docs");

/**
 * Le harnais, DANS le depot : la resolution de module remonte les dossiers, donc
 * node_modules de la racine doit etre un ancetre de chaque projet genere. Ailleurs,
 * `@angular/core` et les `@sinequa/*` ne resolvent pas et chaque fichier signale la meme
 * erreur trompeuse.
 */
const WORK_DIR = join(REPO, ".docs-typecheck");

/** `mint/tutorial` est gele : ses exemples ne sont pas notre affaire pour l'instant. */
const FROZEN = ["mint/tutorial"];

/**
 * Les noms d'echafaudage que les pages partagent, avec leurs VRAIS types.
 *
 * Un module importe mais non defini par le groupe recoit un stub, pour qu'une page reste
 * concentree sur ce qu'elle enseigne au lieu de repeter son montage. Stubber en `any`
 * serait pire que ne pas stubber : `any` se propage, et le compilateur signale alors des
 * erreurs qui n'existent que dans le harnais.
 *
 * A completer au fil des pages ecrites.
 */
const KNOWN_STUBS = {
  // `from` fait emettre l'import du type dans le stub. Sans lui, `routes` sortait en
  // `unknown` et `provideRouter(routes)` echouait — une erreur qui n'existe que dans le
  // harnais, exactement ce que ces vrais types evitent.
  routes: { type: "Routes", from: "@angular/router" },
  appConfig: { type: "ApplicationConfig", from: "@angular/core" },
  environment: { type: "Partial<AppGlobalConfig> & { production: boolean }", from: "@sinequa/atomic", imports: ["AppGlobalConfig"] },
  queryName: { type: "string" },
  // `kind: "type"` parce que les pages l'importent comme un TYPE. Stubbe en `const`, il
  // sortait « 'Environment' refers to a value, but is being used as a type here » — une
  // erreur du harnais et non de la page, exactement ce que ces entrees existent pour eviter.
  Environment: {
    kind: "type",
    type: "Partial<AppGlobalConfig> & { production: boolean }",
    from: "@sinequa/atomic",
    imports: ["AppGlobalConfig"]
  }
};

const PAGE_EXT = /\.mdx?$/;

/** Les options de compilation, alignees sur celles de Mint. */
const COMPILER_OPTIONS = {
  target: "ESNext",
  module: "ESNext",
  moduleResolution: "bundler",
  lib: ["esnext", "dom"],
  strict: true,
  experimentalDecorators: true,
  esModuleInterop: true,
  resolveJsonModule: true,
  useDefineForClassFields: false,
  strictPropertyInitialization: false,
  noImplicitOverride: true,
  noImplicitReturns: true,
  noFallthroughCasesInSwitch: true,
  forceConsistentCasingInFileNames: true,
  noEmit: true,
  // Les declarations des librairies ne sont pas ce qu'on controle ici : sans cela, une
  // erreur dans un `.d.ts` de @sinequa noierait celles des exemples, et elle
  // n'appartiendrait pas a cette documentation.
  skipLibCheck: true,
  // Aucun `@types/*` implicite : le harnais ne teste pas un environnement de test.
  types: []
};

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

/** `src/app/foo.ts` -> vrai si la fence merite d'etre compilee. */
function isTypeScript(lang, title) {
  return /^(ts|typescript)$/i.test(lang) && /\.ts$/i.test(title);
}

/** La valeur d'un attribut `cle="valeur"` ou `cle=valeur` dans une ligne d'info de fence. */
function infoValue(info, key) {
  const quoted = new RegExp(`\\b${key}="([^"]*)"`).exec(info);
  if (quoted) return quoted[1];
  const bare = new RegExp(`\\b${key}=(\\S+)`).exec(info);
  return bare ? bare[1] : undefined;
}

/**
 * Les groupes d'exemples d'une page : un par titre de section, avec ses fichiers.
 *
 * Un groupe sans fichier TypeScript titre n'est pas rendu.
 */
function groupsOf(source) {
  const lines = source.split(/\r?\n/);
  const groups = new Map();

  let heading = "intro";
  let fence = null;

  for (const [index, line] of lines.entries()) {
    const marker = /^\s*(`{3,})(.*)$/.exec(line);

    if (fence) {
      if (marker && marker[1].length >= fence.marker.length) {
        if (fence.keep) {
          if (!groups.has(fence.heading)) groups.set(fence.heading, []);
          groups.get(fence.heading).push({ path: fence.title, body: fence.body.join("\n"), startLine: fence.startLine });
        }
        fence = null;
      } else {
        fence.body.push(line);
      }
      continue;
    }

    if (marker) {
      const info = marker[2].trim();
      const lang = /^([A-Za-z][\w-]*)/.exec(info)?.[1] ?? "";
      const title = infoValue(info, "title") ?? "";
      const partial = /\bpartial\b/.test(info);
      fence = {
        marker: marker[1],
        heading,
        title,
        keep: !partial && isTypeScript(lang, title),
        body: [],
        // La ligne du contenu, pas celle de la fence.
        startLine: index + 2
      };
      continue;
    }

    const title = /^(#{2,3})\s+(.+?)\s*$/.exec(line);
    if (title) heading = slug(title[2]);
  }

  return groups;
}

function slug(text) {
  return (
    text
      .toLowerCase()
      .replace(/`/g, "")
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/^-|-$/g, "") || "section"
  );
}

const IMPORT_FROM = /(?:^|\n)\s*import\s+(?:type\s+)?(?:[\s\S]*?)\s*from\s*["']([^"']+)["']/g;
const IMPORT_NAMES = /import\s+(?:type\s+)?\{([^}]*)\}\s*from\s*["']([^"']+)["']/g;

/**
 * Les stubs necessaires a un groupe : les modules relatifs qu'il importe sans les definir.
 */
function stubsFor(files) {
  const defined = new Set(files.map(file => file.path.replace(/\.ts$/, "")));
  const needed = new Map();

  for (const file of files) {
    const dir = dirname(file.path);

    for (const match of file.body.matchAll(IMPORT_FROM)) {
      const specifier = match[1];
      if (!specifier.startsWith(".")) continue;

      const target = join(dir, specifier).replaceAll("\\", "/").replace(/\.ts$/, "");
      if (defined.has(target)) continue;
      if (!needed.has(target)) needed.set(target, new Set());
    }

    for (const match of file.body.matchAll(IMPORT_NAMES)) {
      const specifier = match[2];
      if (!specifier.startsWith(".")) continue;
      const target = join(dir, specifier).replaceAll("\\", "/").replace(/\.ts$/, "");
      if (defined.has(target) || !needed.has(target)) continue;
      for (const part of match[1].split(",")) {
        const name = part.trim().replace(/^type\s+/, "").split(/\s+as\s+/)[0].trim();
        if (name !== "") needed.get(target).add(name);
      }
    }
  }

  const stubs = [];
  for (const [target, names] of needed) {
    const header = ["// Genere par check-types.mjs : module importe par la page, non defini par elle."];
    const imports = new Map();
    const declarations = [];

    for (const name of names) {
      const known = KNOWN_STUBS[name];
      if (!known) {
        declarations.push(`export declare const ${name}: unknown;`);
        continue;
      }

      if (known.from) {
        const wanted = known.imports ?? [known.type];
        const already = imports.get(known.from) ?? new Set();
        for (const symbol of wanted) already.add(symbol);
        imports.set(known.from, already);
      }
      declarations.push(known.kind === "type" ? `export type ${name} = ${known.type};` : `export declare const ${name}: ${known.type};`);
    }

    for (const [from, symbols] of imports) {
      header.push(`import type { ${[...symbols].join(", ")} } from "${from}";`);
    }
    if (names.size === 0) declarations.push("export {};");

    stubs.push({ path: `${target}.ts`, body: [...header, "", ...declarations].join("\n") });
  }

  return stubs;
}

const DIAGNOSTIC = /^(.+?)\((\d+),(\d+)\): (error|warning) (TS\d+): (.*)$/;

function main() {
  const keep = process.argv.includes("--keep");

  if (!existsSync(join(REPO, "node_modules", "typescript"))) {
    console.error("typescript introuvable a la racine — lancer npm install d'abord.");
    process.exit(1);
  }

  rmSync(WORK_DIR, { recursive: true, force: true });
  mkdirSync(WORK_DIR, { recursive: true });

  /** Chemin du fichier genere (relatif a WORK_DIR) -> sa provenance. */
  const origins = new Map();
  const projects = [];

  for (const file of findPages(DOCS_DIR)) {
    const page = relative(DOCS_DIR, file).replaceAll("\\", "/");
    if (isFrozen(page)) continue;

    const source = readFileSync(file, "utf8");

    for (const [heading, files] of groupsOf(source)) {
      const name = `${page.replace(PAGE_EXT, "").replaceAll("/", "__")}__${heading}`;
      const dir = join(WORK_DIR, name);

      for (const entry of [...files, ...stubsFor(files)]) {
        const target = join(dir, entry.path);
        mkdirSync(dirname(target), { recursive: true });
        writeFileSync(target, entry.body);
        if (entry.startLine !== undefined) {
          origins.set(join(name, entry.path).replaceAll("\\", "/"), { page, startLine: entry.startLine });
        }
      }

      projects.push(name);
    }
  }

  if (projects.length === 0) {
    console.log("Aucun exemple TypeScript titre a compiler.");
    process.exit(0);
  }

  /** Un `tsc` sur les groupes donnes. Rend sa sortie brute, vide si tout compile. */
  function compile(exclude = []) {
    writeFileSync(
      join(WORK_DIR, "tsconfig.json"),
      JSON.stringify({ compilerOptions: COMPILER_OPTIONS, include: ["**/*.ts"], ...(exclude.length > 0 ? { exclude } : {}) }, null, 2)
    );

    try {
      execFileSync(process.execPath, [join(REPO, "node_modules", "typescript", "bin", "tsc"), "-p", WORK_DIR], {
        cwd: REPO,
        encoding: "utf8",
        stdio: ["ignore", "pipe", "pipe"]
      });
      return "";
    } catch (error) {
      return `${error.stdout ?? ""}${error.stderr ?? ""}`;
    }
  }

  /** Les diagnostics d'une sortie de tsc, ramenes a la page qui les a produits. */
  function parse(output) {
    const found = [];
    for (const line of output.split(/\r?\n/)) {
      const match = DIAGNOSTIC.exec(line.trim());
      if (!match) continue;

      const [, file, row, column, , code, message] = match;
      const rel = relative(WORK_DIR, resolve(REPO, file)).replaceAll("\\", "/");
      const origin = origins.get(rel);
      const group = rel.split("/")[0];

      if (origin) {
        found.push({ group, page: origin.page, line: origin.startLine + Number(row) - 1, column, code, message, file: rel });
      } else {
        // Un stub genere : l'erreur est dans le harnais, pas dans la page. On la montre
        // quand meme, elle signale un stub a completer dans KNOWN_STUBS.
        found.push({ group, page: `(harnais) ${rel}`, line: Number(row), column, code, message, file: rel });
      }
    }
    return found;
  }

  // DEUX PASSES, et la seconde n'est pas un raffinement.
  //
  // `tsc` n'emet AUCUN diagnostic semantique des qu'une erreur syntaxique existe quelque part
  // dans le programme. Un seul exemple qui ne parse pas rend donc tous les autres non
  // verifies — et en silence : le script sortait vert sur une page dont le type etait faux.
  // Mesure du defaut : une erreur deliberement introduite dans un exemple valide n'etait pas
  // remontee tant qu'un autre groupe portait un TS1005.
  //
  // La premiere passe couvre tout et donne les erreurs syntaxiques. Si elle en trouve, les
  // groupes fautifs sont exclus et la seconde passe controle les types de tous les autres.
  // Les deux jeux sont ensuite fusionnes, donc rien n'est perdu : un groupe qui ne parse pas
  // garde son erreur, les autres gagnent la verification qu'ils n'avaient pas.
  const first = parse(compile());
  const syntactic = first.filter(problem => Number(problem.code.slice(2)) < 2000);
  const brokenGroups = [...new Set(syntactic.map(problem => problem.group))];

  let problems = first;
  if (brokenGroups.length > 0) {
    const second = parse(compile(brokenGroups.map(group => `${group}/**`)));
    problems = [...syntactic, ...second];
    console.warn(`${brokenGroups.length} groupe(s) ne parsent pas ; leurs types ne sont pas controles, les autres le sont en seconde passe.`);
  }

  const failed = problems.length > 0;

  if (!keep && !failed) rmSync(WORK_DIR, { recursive: true, force: true });

  if (!failed) {
    console.log(`Les exemples compilent — ${projects.length} groupe(s), ${origins.size} fichier(s).`);
    process.exit(0);
  }

  if (problems.length === 0) {
    console.error("tsc a echoue sans diagnostic reconnaissable :");
    console.error(output.trim());
    console.error(`\nLe harnais est conserve dans ${relative(REPO, WORK_DIR)} pour inspection.`);
    process.exit(1);
  }

  for (const { page, line, column, code, message } of problems) {
    console.error(`${page}:${line}:${column}: ${code} ${message}`);
  }
  console.error(`\n${problems.length} erreur(s) sur ${origins.size} fichier(s), ${projects.length} groupe(s).`);
  console.error(`Harnais conserve dans ${relative(REPO, WORK_DIR)}.`);
  process.exit(1);
}

main();
