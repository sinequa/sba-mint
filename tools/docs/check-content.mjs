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
 * 8. **Nom d'icone Lucide non canonique.** Le resolveur de app/lib/source.ts rend `undefined`
 *    sans rien dire, pour qu'une faute de frappe ne casse pas le build : la page sort donc
 *    sans icone et personne n'est averti. C'est arrive avec `Filter`, renomme `Funnel` en
 *    Lucide v1 — et le piege est plus retors qu'un renommage, puisque `Filter` reste un
 *    export nomme valide (`Funnel as Filter`) alors que l'objet `icons` interroge par le
 *    resolveur ne porte que les noms canoniques.
 *
 *    Seul controle qui a besoin de lucide-react (absent de ce depot) ; il s'annonce saute quand le
 *    paquet est absent, plutot que de se taire.
 *
 *    ANGLE MORT ASSUME : ce script ne lit que `docs/`, la source de Mint. Les copies
 *    synchronisees d'atomic et d'atomic-angular sous content/docs/ du depot mint-docs ne sont donc pas
 *    controlees — et c'est precisement ce qui a laisse passer l'`icon: Filter` d'atomic, servi
 *    sans icone sur ce site. Le corriger appartient a son depot ; l'etendre ici ferait echouer
 *    notre build sur le defaut d'un voisin, ce qui est un autre probleme.
 *
 * 9. **Crochets dans un libellé de diagramme.** Mesure : `A["Article[]"]` rend
 *    `&quot;Article[` — tronqué au crochet, guillemet parasite, ET le libellé du noeud
 *    suivant perdu. L analyseur casse la, le diagramme rend quand meme, et c est un lecteur
 *    qui le voit. Trouve un cas dans nos pages et neuf chez les voisins.
 *
 * Volontairement sans dependance : tourne sur un clone nu, sans installation.
 *
 * Usage: node tools/docs/check-content.mjs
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

/**
 * Les noms d'icones Lucide valides, ou `undefined` si le paquet n'est pas installe.
 *
 * Ce controle merite sa place au sens le plus strict : l'echec est TOTALEMENT silencieux. Le
 * resolveur de app/lib/source.ts rend `undefined` pour un nom inconnu — deliberement, pour qu'une
 * faute de frappe ne casse pas le build de toute la documentation — donc la page sort sans icone
 * et rien, nulle part, ne le signale. C'est arrive : `Filter` a ete renomme dans Lucide v1
 * (`Funnel` desormais), et la page concernee est restee sans icone jusqu'a ce qu'un lecteur le
 * remarque a l'oeil.
 *
 * Le paquet n'est pas une dependance de ce depot (il etait dans docs-site/node_modules), que ce script ne peut pas exiger sans renoncer a son
 * contrat — tourner sur un clone nu. Il est donc charge s'il est la, et le controle s'annonce
 * ignore sinon. Ignore et DIT : un controle qui se saute en silence est le defaut qu'on corrige.
 */
async function lucideIconNames() {
  try {
    const { icons } = await import("lucide-react");
    return { valid: new Set(Object.keys(icons)), aliases: lucideAliases(new Set(Object.keys(icons))) };
  } catch {
    return undefined;
  }
}

/**
 * Alias herite -> nom canonique, lu dans les declarations du paquet.
 *
 * C'est ce qui rend la suggestion sure au lieu de la deviner, et le detour vaut la peine parce que
 * le piege est plus retors qu'un simple renommage. `Filter` EXISTE toujours dans lucide-react :
 * `Funnel as Filter` en fait un export nomme, deprecie mais valide, donc
 * `import { Filter } from "lucide-react"` compile et rend. Mais l'objet `icons` ne porte que les
 * noms CANONIQUES, et c'est lui que le resolveur du site interroge — d'ou une icone absente sans
 * la moindre erreur. Un controle fonde sur « le paquet exporte-t-il ce nom ? » serait passe.
 *
 * L'autre raison de lire cette table plutot que de comparer des chaines : la proximite textuelle
 * ment ici. Pour `Filter` elle propose `ListFilter`, qui est un AUTRE dessin — des traits
 * horizontaux et non un entonnoir. Le vrai successeur est `Funnel`, et seule la table le dit.
 */
function lucideAliases(valid) {
  const map = new Map();
  try {
    const declarations = readFileSync(new URL("../node_modules/lucide-react/dist/lucide-react.d.ts", import.meta.url), "utf8");
    for (const [, canonical, exposed] of declarations.matchAll(/\b([A-Za-z0-9]+) as ([A-Za-z0-9]+)\b/g)) {
      // Les entrees identitaires sont la majorite et n'apprennent rien.
      if (canonical === exposed || !valid.has(canonical) || valid.has(exposed)) continue;
      if (!map.has(exposed)) map.set(exposed, canonical);
    }
  } catch {
    // Sans la table, on retombe sur la proximite textuelle. Degrade, pas casse.
  }
  return map;
}

function checkIcon(source, lucide) {
  if (!lucide) return [];

  const fm = /^---\r?\n([\s\S]*?)\r?\n---/.exec(source);
  if (!fm) return [];

  const declared = /^icon:\s*["']?([A-Za-z0-9_]+)["']?\s*$/m.exec(fm[1]);
  if (!declared) return [];

  const name = declared[1];
  if (lucide.valid.has(name)) return [];

  // La table d'alias d'abord : elle SAIT. La proximite textuelle seulement a defaut, et elle se
  // trompe assez souvent pour meriter d'etre annoncee comme une approximation.
  const canonical = lucide.aliases.get(name);
  const hint = canonical
    ? ` — renomme en \`${canonical}\``
    : (() => {
        const near = [...lucide.valid].filter(candidate => candidate.includes(name) || name.includes(candidate)).slice(0, 3);
        return near.length > 0 ? ` — a verifier, de nom proche : ${near.join(", ")}` : "";
      })();

  return [
    {
      line: fm[1].split(/\r?\n/).findIndex(l => l.startsWith("icon:")) + 2,
      message: `\`${name}\` n'est pas une icone Lucide canonique : la page sortira sans icone, sans erreur${hint}`
    }
  ];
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

    // Un `: ` DANS une valeur non citee : YAML y lit une mapping imbriquee et leve
    // « Nested mappings are not allowed in compact mappings ». Ce controle valide la forme
    // ligne par ligne sans parser le YAML, donc rien d'autre ne l'attrape : `clef: valeur`
    // est satisfait, et la ligne casse quand meme.
    //
    // C'est deux-points SUIVI D'UNE ESPACE qui compte, pas le caractere : une URL
    // (`https://…`) n'est pas ambigue et ne doit pas etre signalee.
    const quoted = /^(".*"|'.*')$/.test(value.trim());
    if (!quoted && /:\s/.test(value)) {
      problems.push({
        line: index + 2,
        message: `\`${key}\` contient \`: \` sans etre cite — YAML y lira une mapping imbriquee et le build echouera SANS nommer le fichier. Reformuler, ou citer la valeur entiere`
      });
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

/**
 * Un ouvrant de noeud mermaid suivi de son libellé cité : `A["…"]`, `B{"…"}`, `C[("…")]`.
 *
 * On ne regarde que l'INTERIEUR des guillemets. Une expression plus large attraperait
 * `"] --> B["`, c'est-a-dire la fermeture d'un libellé et l'ouverture du suivant, et noierait
 * le vrai defaut sous les faux positifs — mesure : 140 correspondances contre 12 reelles.
 */
const DIAGRAM_LABEL = /[[{(]+"([^"]*)"/g;

/**
 * Crochets bruts dans un libellé de diagramme.
 *
 * Mesure sur beautiful-mermaid 1.1.3 : `A["multiSelection: Article[]"]` rend
 * `&quot;multiSelection: Article[` — tronqué au crochet, avec un guillemet parasite — ET le
 * libellé du noeud suivant disparait. L'analyseur casse a cet endroit, si bien qu'un noeud
 * sort detache et mal etiquete. Le diagramme rend quand meme : rien n'echoue, et c'est un
 * lecteur qui le voit.
 *
 * L'echappement mermaid est `#91;` / `#93;`, mais dans un libellé de documentation la bonne
 * reponse est presque toujours de reformuler — « une liste d'articles » plutot que
 * `Article[]`.
 */
function checkDiagramLabels(source) {
  const problems = [];
  const lines = source.split(/\r?\n/);

  let inMermaid = false;
  for (const [index, line] of lines.entries()) {
    if (/^\s*```/.test(line)) {
      inMermaid = /^\s*```mermaid\b/.test(line);
      continue;
    }
    if (!inMermaid) continue;

    for (const match of line.matchAll(DIAGRAM_LABEL)) {
      if (!/[[\]]/.test(match[1])) continue;
      problems.push({
        line: index + 1,
        message: `crochet dans un libellé de diagramme — « ${match[1]} » sera tronqué au premier crochet, et le libellé suivant perdu. Reformuler, ou echapper en #91; / #93;`
      });
    }
  }

  return problems;
}

/**
 * Controle 10 — un guillemet double a l'interieur d'un attribut JSX entre guillemets doubles.
 *
 * `<Accordion title="A red "clear all" button">` ne compile pas : micromark s'arrete au
 * troisieme guillemet et leve « Unexpected character `"` in attribute name ». Ce qui rend ce
 * defaut couteux, c'est le MOMENT ou il se voit — la page entiere est remplacee par une
 * frontiere d'erreur, en developpement comme au build, et le message ne nomme que la ligne
 * et la colonne, jamais le fichier.
 *
 * Il echappe aux autres controles parce que la syntaxe est valide en Markdown : seul
 * l'analyseur JSX s'en plaint. Et il est facile a produire, parce qu'un titre de piege cite
 * volontiers un libelle de l'interface.
 *
 * La bonne reponse est de reformuler sans citation — un trait d'union, ou rien du tout.
 * Doubler l'echappement fonctionnerait mais rend le titre illisible a la lecture du source.
 */
function checkJsxAttributeQuotes(source) {
  const problems = [];
  const lines = source.split(/\r?\n/);

  let fence = null;
  for (const [index, line] of lines.entries()) {
    // Les fences sont exclus : un guillemet imbrique y est du code, pas du JSX.
    const marker = /^[ \t]*(`{3,}|~{3,})/.exec(line);
    if (marker) {
      const char = marker[1][0];
      if (fence === null) fence = char;
      else if (fence === char) fence = null;
      continue;
    }
    if (fence !== null) continue;

    // On ne cherche QUE dans une region de balise, a partir du premier `<Nom`. Le reste de
    // la ligne est de la prose, ou un guillemet imbrique ne veut rien dire : `role="grid" /
    // "row"` en Markdown rend parfaitement.
    //
    // C'est plus juste que de neutraliser le code en ligne, la premiere approche essayee :
    // dans un attribut JSX un backtick n'est pas un delimiteur de code, donc
    // `title="`role="status"`"` casse malgre les backticks. Retirer les spans de code
    // laissait passer exactement ce cas — un faux negatif pire que le faux positif qu'il
    // corrigeait, puisque ce controle existe pour empecher une page cassee.
    const tag = /<[A-Za-z][\w.-]*\s/.exec(line);
    if (!tag) continue;
    const region = line.slice(tag.index);

    // Un attribut ouvert par `nom="`, son contenu, puis un guillemet de trop. On ne remonte
    // pas jusqu'au guillemet fermant reel : c'est precisement ce qui est ambigu ici.
    for (const match of region.matchAll(/\b([A-Za-z_][\w-]*)="([^"]*)"([^"]*)"/g)) {
      const [, name, value, tail] = match;
      // `title="a" href="b"` est legitime : le troisieme guillemet ouvre un AUTRE attribut.
      // On ne signale donc que si ce qui suit le guillemet fermant n'est pas un nom d'attribut.
      if (/^\s*[A-Za-z_][\w-]*=$/.test(tail)) continue;
      // Et si la balise s'est refermee entre les deux, le guillemet suivant appartient a une
      // AUTRE balise : une ligne de tableau porte volontiers plusieurs elements JSX.
      if (/[<>]/.test(tail)) continue;
      problems.push({
        line: index + 1,
        message:
          "guillemet double imbrique dans l'attribut `" +
          name +
          '` — « ' +
          value +
          '"' +
          tail +
          '" » ne compile pas, et la page entiere sera remplacee par une erreur. Reformuler sans citation.'
      });
    }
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

async function main() {
  if (!existsSync(DOCS_DIR)) {
    console.error(`Source introuvable : ${DOCS_DIR}`);
    process.exit(1);
  }

  const validIcons = await lucideIconNames();
  if (!validIcons) {
    console.warn("lucide-react introuvable : les noms d icones ne sont PAS controles (npm i --no-save lucide-react pour l activer).");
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
    for (const problem of [...checkFrontmatter(source), ...checkBody(source), ...checkCodeMarkers(source), ...checkSequenceDiagrams(source), ...checkDiagramLabels(source), ...checkJsxAttributeQuotes(source), ...checkIcon(source, validIcons)]) {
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

await main();
