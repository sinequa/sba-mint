#!/usr/bin/env node
/**
 * Verifie que chaque lien interne de la documentation de Mint pointe vers une page qui
 * existe, et respecte la convention d'ecriture des liens.
 *
 * Un lien mort echappe a tous les autres controles : le contenu est bien forme, le site
 * builde, et le lecteur recoit un 404. `docs-site/scripts/postbuild.mjs` le rattrape sur
 * la sortie reelle — c'est meilleur, et ce script ne le remplace pas. Il existe pour deux
 * raisons que postbuild n'a pas : il tourne sur un clone nu, sans installation ni build,
 * donc automatiquement en CI et en pre-commit ; et il verifie la SOURCE, la ou
 * `sync-docs.mjs` se contentait de reparer les liens de Mint en silence — c'est ainsi
 * qu'un `./flow.md` pointant vers `flow.mdx` a survecu.
 *
 * La convention, et les deux moities comptent :
 *
 * 1. **Un lien vers une page porte son extension reelle** (`.mdx`, ou `.md`). C'est
 *    `lib/remark-doc-links.ts` qui les resout en URLs de route au build, et il ne traite
 *    que ce qui ressemble a un fichier. Sans extension le href arrive intact au
 *    navigateur, qui le resout alors SOUS l'URL de la page — `/mint/core/state/errors`
 *    au lieu de `/mint/core/errors`.
 *
 * 2. **Les liens sont relatifs.** Une exception documentee : les liens vers les deux
 *    autres documentations de ce site (`/atomic/...`, `/atomic-angular/...`) ne peuvent
 *    pas etre relatifs, leur cible vivant dans un autre depot. Ceux-la sont admis ici et
 *    verifies par postbuild, sur la sortie reelle, ou ils sont verifiables.
 *
 * Volontairement sans dependance : tourne sur un clone nu, sans installation.
 *
 * Usage: node docs-site/scripts/check-links.mjs
 */

import { existsSync, readdirSync, readFileSync } from "node:fs";
import { dirname, join, relative, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const HERE = dirname(fileURLToPath(import.meta.url));
const SITE_DIR = resolve(HERE, "..");

/** La source de la documentation de Mint, a la racine du depot. */
const DOCS_DIR = resolve(SITE_DIR, "..", "docs");

/** Les fichiers servis tels quels : images, archives. */
const PUBLIC_DIR = join(SITE_DIR, "public");

/**
 * Pages exclues du controle en tant que SOURCE, mais valides en tant que CIBLE.
 *
 * `mint/tutorial` est gele — une autre application s'appuie sur ses liens — donc ses
 * propres liens ne sont pas notre affaire pour l'instant. Les nouvelles pages ont en
 * revanche parfaitement le droit d'y renvoyer.
 */
const FROZEN = ["mint/tutorial"];

/** Les prefixes des autres documentations montees par ce site. */
const SIBLING_MODULES = ["/atomic/", "/atomic-angular/"];

/** Liens markdown, images exclues. */
const MARKDOWN_LINK = /(?<!!)\[[^\]]*\]\(([^)\s]+)\)/g;
/** `href="..."` sur n'importe quel composant — Card, et tout ce qui en prend un. */
const COMPONENT_HREF = /\bhref="([^"]+)"/g;

const PAGE_EXT = /\.mdx?$/;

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

/** Les blocs de code sont retires : un lien dans un exemple n'est pas une navigation. */
function withoutCode(source) {
  const kept = [];
  let fence = null;

  for (const line of source.split(/\r?\n/)) {
    const match = /^\s*(`{3,})/.exec(line);

    if (fence) {
      if (match && match[1].length >= fence.length) fence = null;
      kept.push("");
      continue;
    }
    if (match) {
      fence = match[1];
      kept.push("");
      continue;
    }
    kept.push(line);
  }

  return kept;
}

/** Tous les liens internes d'une page, avec leur ligne. */
function linksOf(source) {
  const links = [];

  for (const [index, line] of withoutCode(source).entries()) {
    for (const pattern of [MARKDOWN_LINK, COMPONENT_HREF]) {
      for (const match of line.matchAll(pattern)) {
        const href = match[1];
        // Externe, ancre pure, courriel : hors perimetre.
        if (/^([a-z][a-z0-9+.-]*:|#)/i.test(href)) continue;
        links.push({ href, line: index + 1 });
      }
    }
  }

  return links;
}

function main() {
  if (!existsSync(DOCS_DIR)) {
    console.error(`Source introuvable : ${DOCS_DIR}`);
    process.exit(1);
  }

  const files = findPages(DOCS_DIR);
  // Les pages gelees sont dans l'ensemble des cibles : on n'en verifie pas les liens,
  // mais on a le droit d'y renvoyer.
  const pages = new Set(files.map(file => relative(DOCS_DIR, file).replaceAll("\\", "/")));

  const problems = [];
  let checked = 0;
  let sources = 0;

  for (const file of files) {
    const page = relative(DOCS_DIR, file).replaceAll("\\", "/");
    if (isFrozen(page)) continue;

    sources++;
    const dir = dirname(page);

    for (const { href, line } of linksOf(readFileSync(file, "utf8"))) {
      checked++;
      const [target, anchor] = href.split("#");

      if (target === "") continue;

      if (target.startsWith("/")) {
        // Vers une des deux autres documentations : la seule forme possible, puisque la
        // cible n'est pas dans cet arbre de sources. postbuild la verifie sur la sortie.
        if (SIBLING_MODULES.some(prefix => target.startsWith(prefix))) continue;

        // Un fichier servi tel quel — une image, une archive.
        if (existsSync(join(PUBLIC_DIR, target))) continue;

        problems.push({
          page,
          line,
          href,
          message: "lien absolu — a ecrire en relatif. Seuls /atomic/... et /atomic-angular/... peuvent l'etre, leur cible etant dans un autre depot"
        });
        continue;
      }

      if (!PAGE_EXT.test(target)) {
        problems.push({
          page,
          line,
          href,
          message: `sans extension — l'ajouter, telle qu'elle est sur le disque : ${target}.mdx${anchor ? `#${anchor}` : ""}`
        });
        continue;
      }

      // Resolu depuis la page qui porte le lien, comme un chemin de fichier.
      const resolved = join(dir, target).replaceAll("\\", "/");
      if (!pages.has(resolved)) {
        const other = resolved.replace(PAGE_EXT, resolved.endsWith(".mdx") ? ".md" : ".mdx");
        const hint = pages.has(other) ? ` — mais \`${other}\` existe` : "";
        problems.push({ page, line, href, message: `aucune page \`${resolved}\`${hint}` });
      }
    }
  }

  if (problems.length === 0) {
    console.log(`Les ${checked} lien(s) interne(s) resolvent, sur ${sources} page(s) controlee(s).`);
    process.exit(0);
  }

  const byPage = new Map();
  for (const problem of problems) {
    if (!byPage.has(problem.page)) byPage.set(problem.page, []);
    byPage.get(problem.page).push(problem);
  }

  for (const [page, pageProblems] of byPage) {
    console.error(`\n${page}`);
    for (const { line, href, message } of pageProblems) {
      console.error(`  ligne ${line}: ${href}`);
      console.error(`    ${message}`);
    }
  }

  console.error(`\n${problems.length} lien(s) fautif(s) sur ${checked}, dans ${byPage.size} page(s).`);
  process.exit(1);
}

main();
