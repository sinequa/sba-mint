#!/usr/bin/env node
/**
 * Controles structurels sur les pages de Mint, pour des defauts que le build gere mal.
 *
 * 1. **Frontmatter qui n'est pas du YAML valide.** Le build echoue bien, mais sur une
 *    trace js-yaml au fond de rolldown qui ne nomme jamais le fichier — trouver laquelle
 *    des soixante pages est en cause se fait alors a la bissection.
 *
 * 2. **Clefs requises absentes.** `title` est deja garde par sync-docs.mjs. `description`
 *    et `icon` ne le sont par personne : sans elles une entree de barre laterale n'a pas
 *    de sous-titre et un resultat de recherche pas de resume, sans que rien echoue.
 *
 * 3. **Restes de Docusaurus.** `sidebar_position`, `sidebar_label`, `layout`, `parent`,
 *    `slug` : Fumadocs les ignore en silence. Un `sidebar_position` laisse la fait croire
 *    a un ordre qui n'existe pas — l'ordre vient des meta.json.
 *
 * 4. **Admonitions `:::` non converties.** Le defaut le plus visible qu'ait connu cette
 *    documentation : le contenu de Mint est recopie VERBATIM par sync-docs.mjs, qui ne
 *    passe que les librairies par `convertAdmonitions`. Un `:::tip` s'affiche donc en
 *    texte brut sur le site publie. C'est arrive, et personne ne l'a vu.
 *
 * 5. **Un H1 qui repete le titre.** Fumadocs rend deja le `title` du frontmatter : un
 *    `# Titre` en tete de page l'affiche une seconde fois.
 *
 * 6. **Marqueurs de code Docusaurus.** `// highlight-next-line`, `// add-start` : Shiki
 *    attend `// [!code highlight]`. Ceux-la ne mettent donc rien en evidence et
 *    s'affichent en commentaires litteraux, ou ils ressemblent a une instruction adressee
 *    au lecteur. Le build ne peut pas les voir — un commentaire est valide partout.
 *
 * 7. **Etiquettes multi-lignes dans un `sequenceDiagram`.** Mesure sur
 *    beautiful-mermaid 1.1.3 : 240 px de haut avec des messages d'une ligne, 240 px avec
 *    des messages de trois. La mise en page en alloue une par message, donc les suivantes
 *    se dessinent sur les fleches. Le diagramme rend, et il rend illisible. Les flowcharts
 *    grandissent (202 puis 269 px), donc `<br/>` y est valide et n'est pas signale.
 *
 *    Ce controle avait ete ecarte au premier jet, quand `mermaid` rendait cote client et
 *    gerait le retour a la ligne. Il est revenu avec sa premisse, le rendu etant passe a
 *    beautiful-mermaid au build.
 *
 * Volontairement sans dependance : tourne sur un clone nu, sans installation.
 *
 * Usage: node docs-site/scripts/check-content.mjs
 */

import { existsSync, readdirSync, readFileSync } from "node:fs";
import { dirname, join, relative, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const HERE = dirname(fileURLToPath(import.meta.url));

/** La source de la documentation de Mint, a la racine du depot. */
const DOCS_DIR = resolve(HERE, "..", "..", "docs");

/**
 * Ce qui est exclu des controles, en chemins POSIX relatifs a DOCS_DIR.
 *
 * `mint/tutorial` est gele : une autre application s'appuie sur les liens de ces
 * documents, donc ni les pages ni leur frontmatter ne bougent pour l'instant. Elles
 * portent des `sidebar_position` et des H1 redondants que ce script signalerait a juste
 * titre, et qu'on n'a pas le droit de corriger.
 */
const FROZEN = ["mint/tutorial"];

/** Clefs de frontmatter que toute page doit porter. */
const REQUIRED_KEYS = ["title", "description", "icon"];

/** Clefs que seul Docusaurus lisait. Fumadocs les ignore sans rien dire. */
const FORBIDDEN_KEYS = ["sidebar_position", "sidebar_label", "sidebar_class_name", "layout", "parent", "slug"];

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

/**
 * Controle le bloc de frontmatter sans analyseur YAML.
 *
 * Seules les fautes qui se produisent reellement dans un frontmatter de prose sont
 * couvertes : bloc absent, clef requise absente, ligne qui n'est pas `clef: valeur`, et
 * valeur ouvrant sur un guillemet qu'elle ne referme pas. Un vrai analyseur serait
 * meilleur et couterait une dependance que ce script n'a pas.
 */
function checkFrontmatter(source) {
  const problems = [];
  const match = /^---\r?\n([\s\S]*?)\r?\n---/.exec(source);

  if (!match) return [{ line: 1, message: "pas de bloc de frontmatter" }];

  const lines = match[1].split(/\r?\n/);
  const seen = new Set();

  for (const [index, line] of lines.entries()) {
    // Une ligne vide ou la continuation d'une valeur precedente n'est pas une clef.
    if (!line.trim() || /^\s/.test(line)) continue;

    const keyValue = /^([A-Za-z_][\w-]*):\s?(.*)$/.exec(line);
    if (!keyValue) {
      problems.push({ line: index + 2, message: `n'est pas une ligne \`clef: valeur\` — ${line.trim()}` });
      continue;
    }

    const [, key, value] = keyValue;
    seen.add(key);

    if (FORBIDDEN_KEYS.includes(key)) {
      problems.push({ line: index + 2, message: `\`${key}\` est une clef Docusaurus, ignoree par Fumadocs — a retirer` });
    }

    // Une valeur ouvrant sur un guillemet doit etre un scalaire entierement cite. C'est
    // la faute qui a coute une apres-midi : `description: "Plus comme ceci" — ...`.
    if (value.startsWith('"') && !/^"(?:[^"\\]|\\.)*"$/.test(value)) {
      problems.push({ line: index + 2, message: `\`${key}\` ouvre sur un guillemet sans etre un scalaire cite — YAML echouera` });
    }
  }

  for (const key of REQUIRED_KEYS) {
    if (!seen.has(key)) problems.push({ line: 1, message: `frontmatter sans \`${key}\`` });
  }

  return problems;
}

/** Le corps de la page, ligne a ligne, hors frontmatter et hors blocs de code. */
function prose(source) {
  const lines = source.split(/\r?\n/);
  const out = [];

  let index = 0;
  if (lines[0] === "---") {
    index = 1;
    while (index < lines.length && lines[index] !== "---") index++;
    index++;
  }

  let fence = null;
  for (; index < lines.length; index++) {
    const line = lines[index];
    const marker = /^[ \t]*(`{3,}|~{3,})/.exec(line);
    if (marker) {
      const char = marker[1][0];
      if (fence === null) fence = char;
      else if (fence === char) fence = null;
      continue;
    }
    if (fence !== null) continue;
    out.push({ text: line, line: index + 1 });
  }

  return out;
}

/**
 * Marqueurs de mise en evidence que seul Docusaurus comprenait.
 *
 * Fumadocs (Shiki) attend `// [!code highlight]`, `// [!code ++]`, `// [!code --]`. Un
 * `// highlight-next-line` ne met donc rien en evidence : il s'affiche en commentaire
 * litteral dans le bloc de code, ou il ressemble a une instruction adressee au lecteur.
 * Le build ne peut pas le voir — c'est un commentaire valide dans tous les langages.
 */
const DOCUSAURUS_CODE_MARKERS = /(?:^|\s)(?:\/\/|#|<!--)\s*(highlight-(?:next-line|start|end)|add-(?:start|end)|remove-(?:start|end))\b/;

/**
 * Etiquettes multi-lignes dans un `sequenceDiagram`.
 *
 * `<br>`, `<br/>`, leurs variantes echappees, et un `\n` litteral.
 */
const LINE_BREAK = /<br\s*\/?>|&lt;br\s*\/?&gt;|\\n/i;

/**
 * Un `sequenceDiagram` a exactement la meme hauteur avec des messages de trois lignes
 * qu'avec des messages d'une seule : mesure sur beautiful-mermaid 1.1.3, 240 px dans les
 * deux cas. La mise en page alloue une ligne par message, donc les lignes suivantes sont
 * dessinees par-dessus les fleches et par-dessus elles-memes. Le diagramme rend, et il rend
 * illisible — rien n'echoue, personne n'est averti.
 *
 * Les flowcharts ne sont pas concernes : mesure, 202 px puis 269 px, la mise en page grandit
 * avec l'etiquette. `<br/>` y est donc parfaitement valide et n'est pas signale.
 *
 * Ce controle avait ete ecarte au premier jet, quand les diagrammes etaient rendus par
 * `mermaid` cote client, dont la mise en page gere le retour a la ligne. Il revient avec sa
 * premisse : le rendu est passe a beautiful-mermaid, au build.
 */
function checkSequenceDiagrams(source) {
  const problems = [];
  const lines = source.split(/\r?\n/);

  let diagram = null;
  for (const [index, line] of lines.entries()) {
    if (diagram) {
      if (/^\s*```/.test(line)) {
        diagram = null;
        continue;
      }
      if (diagram.kind === undefined) diagram.kind = line.trim().split(/\s+/)[0] || "";
      if (diagram.kind !== "sequenceDiagram") continue;

      if (LINE_BREAK.test(line)) {
        problems.push({
          line: index + 1,
          message: `etiquette multi-lignes dans un sequenceDiagram — la mise en page n'alloue qu'une ligne par message, les suivantes se dessinent sur les fleches. Raccourcir, et mettre le detail dans la prose autour`
        });
      }
      continue;
    }

    if (/^\s*```mermaid\b/.test(line)) diagram = { kind: undefined };
  }

  return problems;
}

/** Les marqueurs de code, cherches DANS les fences — l'inverse de `prose`. */
function checkCodeMarkers(source) {
  const problems = [];
  const lines = source.split(/\r?\n/);

  let fence = null;
  for (const [index, line] of lines.entries()) {
    const marker = /^[ \t]*(`{3,}|~{3,})/.exec(line);
    if (marker) {
      const char = marker[1][0];
      if (fence === null) fence = char;
      else if (fence === char) fence = null;
      continue;
    }
    if (fence === null) continue;

    const found = DOCUSAURUS_CODE_MARKERS.exec(line);
    if (found) {
      problems.push({
        line: index + 1,
        message: `\`${found[1]}\` est un marqueur Docusaurus, inerte ici — il s'affichera en commentaire. Shiki attend \`[!code highlight]\`, \`[!code ++]\` ou \`[!code --]\``
      });
    }
  }

  return problems;
}

function checkBody(source) {
  const problems = [];
  const title = /^---\r?\n[\s\S]*?^title:\s*["']?(.+?)["']?\s*$/m.exec(source)?.[1]?.trim();

  for (const { text, line } of prose(source)) {
    // L'indentation est admise : les six admonitions oubliees dans la documentation de
    // Mint etaient indentees de deux espaces, imbriquees dans une liste. Ancrer sur le
    // debut de ligne strict les laissait toutes passer.
    if (/^[ \t]*:::/.test(text)) {
      problems.push({
        line,
        message: "admonition `:::` non convertie — le contenu de Mint est recopie verbatim, elle s'affichera en texte brut. Utiliser <Callout>"
      });
    }

    const h1 = /^#\s+(.+?)\s*$/.exec(text);
    if (h1 && title && h1[1].trim().toLowerCase() === title.toLowerCase()) {
      problems.push({ line, message: "le H1 repete le `title` du frontmatter, que Fumadocs rend deja" });
    }
  }

  return problems;
}

function main() {
  if (!existsSync(DOCS_DIR)) {
    console.error(`Source introuvable : ${DOCS_DIR}`);
    process.exit(1);
  }

  const problems = [];
  let checked = 0;
  let skipped = 0;

  for (const file of findPages(DOCS_DIR)) {
    const page = relative(DOCS_DIR, file).replaceAll("\\", "/");
    if (isFrozen(page)) {
      skipped++;
      continue;
    }

    checked++;
    const source = readFileSync(file, "utf8");
    for (const problem of [...checkFrontmatter(source), ...checkBody(source), ...checkCodeMarkers(source), ...checkSequenceDiagrams(source)]) {
      problems.push({ page, ...problem });
    }
  }

  const tail = skipped > 0 ? `, ${skipped} gelee(s) ignoree(s)` : "";

  if (problems.length === 0) {
    console.log(`Contenu bien forme — ${checked} page(s) controlee(s)${tail}.`);
    process.exit(0);
  }

  for (const { page, line, message } of problems) console.error(`${page}:${line}: ${message}`);
  console.error(`\n${problems.length} probleme(s) sur ${checked} page(s) controlee(s)${tail}.`);
  process.exit(1);
}

main();
