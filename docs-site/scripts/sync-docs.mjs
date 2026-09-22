// Remplit content/docs/ depuis les trois sources de documentation.
//
// Chaque module a une seule source de verite, et c'est son dossier `docs/` :
//
//   ../docs                                          -> content/docs/          (Mint)
//   ../../atomic/docs                                -> content/docs/atomic/
//   ../../atomic-angular/projects/atomic-angular/docs -> content/docs/atomic-angular/
//
// Mint est recopie tel quel : ses pages ont deja ete converties a la source
// (`<Callout>`, plus de useBaseUrl, plus de @theme), donc toute transformation
// ici serait une divergence silencieuse entre ce qu'un auteur ecrit et ce que le
// site rend. Sa copie sous content/docs/ est gitignoree — la source commitee est
// ../docs.
//
// Les deux librairies vivent dans d'autres depots et publient encore leur propre
// site Fumadocs, qui lit la syntaxe `:::`. On ne touche donc pas a leurs sources :
// la conversion se fait ici, a la copie. Leur copie sous content/docs/ EST
// commitee, pour que ce depot puisse builder sa documentation sans avoir les deux
// autres a cote.
//
// Les meta.json ne sont jamais ni ecrits ni supprimes par ce script.

import { existsSync } from "node:fs";
import { mkdir, readdir, readFile, rm, writeFile } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";

const here = path.dirname(fileURLToPath(import.meta.url));
const root = path.resolve(here, ".."); // docs-site/
const repo = path.resolve(root, ".."); // le depot mint
const siblings = path.resolve(repo, ".."); // C:\dev

const DEST = path.join(root, "content", "docs");
const MD_EXT = new Set([".md", ".mdx"]);

// `owns` delimite ce qu'un module a le droit d'effacer avant de recopier. Explicite,
// parce que Mint ecrit a la racine de content/docs/ : une purge par prefixe de dossier
// emporterait les copies des deux librairies.
//
// `required` distingue une source dont l'absence est un defaut d'une source dont
// l'absence est normale. `docs/` est dans ce depot. Les deux librairies sont dans
// d'autres depots, absents d'un runner CI, et leur copie commitee prend le relais.
//
// `transform` dit si la source a besoin de la couche de compatibilite Docusaurus
// (`:::`, useBaseUrl, titre a deviner, extension a promouvoir). Elle n'a plus qu'UN
// consommateur, atomic-angular, et disparaitra avec la reecriture de sa documentation.
//
// `metas` dit d'ou vient la navigation, et c'est ce qui decide si la purge efface les
// meta.json ou les epargne :
//
//   "source"     — ils viennent de la source et font autorite. La purge les efface avec
//                  les pages, sinon le meta.json d'une section supprimee survit et
//                  Fumadocs rend un dossier vide.
//   "aggregator" — ils sont ecrits et maintenus ici, a la main, parce qu'on ne controle
//                  pas le depot d'origine. La purge les epargne.
//
// `rootMeta` traite a part le meta.json de TETE, celui qui porte `root: true`, `icon` et
// `description` : c'est lui qui fait l'onglet du selecteur de documentation et sa
// couleur. Pour une librairie, ces trois valeurs sont une decision de ce site et pas de
// la librairie — donc "aggregator", meme quand ses meta.json de section viennent de la
// source. Sa liste `pages`, en revanche, doit etre reecrite a la main quand la librairie
// reorganise ses sections. Une ligne par reecriture, et c'est le prix de ne pas laisser
// une librairie decider de la presentation de cet onglet.
const MODULES = [
  {
    name: "mint",
    dir: path.join(repo, "docs"),
    // `(mint)` est un GROUPE de dossier : les parentheses le rendent invisible dans les
    // slugs. `(mint)/index.mdx` a donc pour URL `/`, et `(mint)/mint/**` donne `/mint/**`
    // — les URLs publiees sont preservees a l'identique.
    //
    // Ce detour existe pour que Mint soit un dossier `root: true` comme les deux
    // librairies, donc un onglet du selecteur de documentation. C'est exactement ce que
    // fait le site de Fumadocs avec son groupe `(framework)`. Poser le contenu de Mint
    // en vrac a la racine, comme avant, le laissait hors de tout onglet : les deux
    // librairies rendaient alors en simples dossiers pliables au milieu des sections
    // de Mint, et aucun selecteur n'apparaissait.
    into: "(mint)",
    transform: false,
    required: true,
    metas: "source",
    // Mint est dans ce depot : son meta.json de tete EST celui de l'agregateur.
    rootMeta: "source",
    owns: rel => rel.startsWith("(mint)/")
  },
  {
    name: "atomic",
    // Le CONTENU, pas la racine du paquet de documentation. Celle-ci porte aussi
    // `README.md`, `DOCS-PLAYBOOK.md`, `scripts/` et `typecheck/` : viser la racine
    // publierait le playbook comme une page et poserait l'arbre sous `atomic/content/`.
    dir: path.join(siblings, "atomic", "docs", "content"),
    into: "atomic",
    // Plus de transformation : ses pages sont du MDX natif Fumadocs, frontmatter complet
    // et `<Callout>` ecrits a la source. Meme regime que Mint, `assertTitle` compris.
    transform: false,
    required: false,
    metas: "source",
    rootMeta: "aggregator",
    owns: rel => rel.startsWith("atomic/"),
    // Les composants MDX voyagent avec le contenu — c'est le contrat de montage enonce
    // dans docs/README.md du depot d'atomic. Sans eux ses pages ne rendent pas.
    components: {
      dir: path.join(siblings, "atomic", "docs", "components"),
      into: path.join("app", "components", "docs", "atomic")
    }
  },
  {
    name: "atomic-angular",
    // Le CONTENU, pas la racine du paquet — meme raison que pour atomic : la racine
    // porte aussi README.md, DOCS-PLAYBOOK.md, scripts/ et typecheck/.
    dir: path.join(siblings, "atomic-angular", "projects", "atomic-angular", "docs", "content"),
    into: "atomic-angular",
    // Plus de transformation depuis la reecriture de sa documentation au format
    // DOCS-PLAYBOOK.md (MDX natif, frontmatter complet) — meme regime que atomic.
    transform: false,
    required: false,
    metas: "source",
    rootMeta: "aggregator",
    owns: rel => rel.startsWith("atomic-angular/"),
    components: {
      dir: path.join(siblings, "atomic-angular", "projects", "atomic-angular", "docs", "components"),
      into: path.join("app", "components", "docs", "atomic-angular")
    }
  },
  {
    name: "galactik",
    dir: path.join(siblings, "atomic-angular", "projects", "galactik", "docs", "content"),
    into: "galactik",
    transform: false,
    required: false,
    metas: "source",
    rootMeta: "aggregator",
    owns: rel => rel.startsWith("galactik/"),
    components: {
      dir: path.join(siblings, "atomic-angular", "projects", "galactik", "docs", "components"),
      into: path.join("app", "components", "docs", "galactik")
    }
  }
];

// --- transformations, appliquees aux seules sources des librairies ------------

/** "filter-button" -> "Filter Button" */
function titleFromName(name) {
  return name
    .replace(/[-_]+/g, " ")
    .replace(/\s+/g, " ")
    .trim()
    .replace(/\b\w/g, c => c.toUpperCase());
}

/**
 * Verifie qu'un `title` est present, sans le corriger.
 *
 * Pour Mint on ne repare rien : la source est ecrite pour Fumadocs, donc un titre
 * manquant est un defaut a corriger la, pas a masquer ici. Sans ce controle
 * l'erreur ressort en validation zod au fond de rolldown, sur un chemin dans
 * content/docs/ que personne n'edite — au lieu du fichier fautif.
 */
function assertTitle(content, rel, moduleName) {
  const fm = content.match(/^---\r?\n([\s\S]*?)\r?\n---/);
  if (fm && /^title\s*:\s*\S/m.test(fm[1])) return;
  throw new Error(
    `${moduleName}/${rel} n'a pas de "title" en frontmatter.\n` + `Fumadocs l'exige. Ajouter le frontmatter dans la source, pas dans content/docs/.`
  );
}

/** Fumadocs exige un `title`. Le derive du premier H1, sinon du nom de fichier. */
function ensureTitle(content, fileName) {
  const fm = content.match(/^---\n([\s\S]*?)\n---/);
  if (fm && /^title\s*:/m.test(fm[1])) return content;

  const h1 = content.match(/^#\s+(.+?)\s*$/m);
  const title = (h1 ? h1[1] : titleFromName(fileName)).replace(/"/g, '\\"');

  if (fm) return content.replace(/^---\n/, `---\ntitle: "${title}"\n`);
  return `---\ntitle: "${title}"\n---\n\n${content}`;
}

/**
 * Retire l'API Docusaurus.
 *
 * Les chemins d'images restent root-relative : Fumadocs les resout en imports
 * statiques contre public/, et le framework prefixe le base path au serve. Les
 * prefixer ici casserait la resolution et doublerait le prefixe.
 */
function stripDocusaurus(content) {
  return content
    .split("\n")
    .filter(line => !/^\s*import\s+.*from\s+['"]@(docusaurus|theme)\/.+['"];?\s*$/.test(line))
    .join("\n")
    .replace(/src=\{\s*useBaseUrl\(\s*(['"])([^'"]*)\1\s*\)\s*\}/g, (_m, _q, p) => `src="/${p.replace(/^\/+/, "")}"`)
    .replace(/useBaseUrl\(\s*(['"])([^'"]*)\1\s*\)/g, (_m, q, p) => `${q}/${p.replace(/^\/+/, "")}${q}`);
}

/**
 * Reecrit les commentaires HTML en commentaires MDX, en prose uniquement.
 *
 * MDX ne connait pas le commentaire HTML : il lit `<!` comme le debut d'une balise
 * et echoue sur « Unexpected character `!` ». Un fichier promu en .mdx doit donc
 * voir ses commentaires de prose reecrits en accolade-etoile.
 *
 * Obligatoirement fence-aware, et c'est tout l'enjeu : les sources de
 * atomic-angular contiennent 23 commentaires HTML, dont 22 sont a l'interieur
 * d'exemples de template Angular, ou ils sont du contenu a preserver tel quel. Le
 * seul en prose est le marqueur `<!-- fumadocs:filter-playground -->` de atomic,
 * garde ici comme commentaire pour le jour ou le widget sera porte.
 */
function htmlCommentsToMdx(content) {
  const lines = content.split("\n");
  let inFence = false;
  let marker = null;
  return lines
    .map(line => {
      const fence = line.match(/^[ \t]*(`{3,}|~{3,})/);
      if (fence) {
        const ch = fence[1][0];
        if (!inFence) {
          inFence = true;
          marker = ch;
        } else if (ch === marker) {
          inFence = false;
          marker = null;
        }
        return line;
      }
      if (inFence) return line;
      return line.replace(/<!--([\s\S]*?)-->/g, (_m, body) => `{/*${body}*/}`);
    })
    .join("\n");
}

// Shiki ne connait que de vraies langues ; `ascii` sort en erreur.
const FENCE_LANG_ALIASES = { ascii: "text" };

function normalizeFences(content) {
  return content.replace(/^(\s*)(```|~~~)([a-zA-Z][\w-]*)/gm, (match, indent, fence, lang) => {
    const alias = FENCE_LANG_ALIASES[lang.toLowerCase()];
    return alias ? `${indent}${fence}${alias}` : match;
  });
}

// Docusaurus -> Fumadocs. `idea` correspond exactement a :::tip. Fumadocs n'a pas
// de type neutre, donc `note` se replie sur `info`.
const CALLOUT_TYPES = {
  note: "info",
  info: "info",
  important: "info",
  tip: "idea",
  warning: "warn",
  warn: "warn",
  caution: "warn",
  danger: "error",
  success: "success"
};

/**
 * Un chemin de changelog, dans la source d'une librairie.
 *
 * Deux formes selon le depot : un fichier `changelog.md` a la racine
 * (atomic-angular) ou un dossier `changelogs/` (atomic). Les deux sont exclus de la
 * copie — voir le commentaire au point d'appel.
 */
function isChangelog(rel) {
  const p = rel.replaceAll("\\", "/").toLowerCase();
  return p.startsWith("changelogs/") || p.includes("/changelogs/") || /(^|\/)changelog\.mdx?$/.test(p);
}

/** Rend un titre d'admonition en attribut JSX, en preservant le code inline. */
function renderCalloutTitle(title) {
  if (!/`[^`]+`/.test(title)) return `title="${title.replace(/"/g, "&quot;")}"`;
  const jsx = title
    .split(/(`[^`]+`)/)
    .filter(part => part !== "")
    .map(part => (part.startsWith("`") && part.endsWith("`") ? `<code>${part.slice(1, -1)}</code>` : part.replace(/[{}<>]/g, c => `{'${c}'}`)))
    .join("");
  return `title={<>${jsx}</>}`;
}

/**
 * `:::type[Titre]` / `:::type Titre` -> `<Callout type="..." title="...">`.
 *
 * remarkAdmonition ferait ce travail, mais c'est une couche de compatibilite
 * Docusaurus et plus rien ici n'est Docusaurus. Le convertir a la copie donne un
 * content/docs/ homogene et retire le plugin de la config.
 *
 * MDX ne parse le markdown dans un bloc JSX que separe par des lignes vides, d'ou
 * celles ajoutees autour du corps. Fence-aware : un `:::` dans un bloc de code
 * n'est pas une admonition.
 */
function convertAdmonitions(content, report) {
  const lines = content.split("\n");
  const out = [];
  let inFence = false;
  let marker = null;
  let depth = 0;

  for (const line of lines) {
    const fence = line.match(/^[ \t]*(`{3,}|~{3,})/);
    if (fence) {
      const ch = fence[1][0];
      if (!inFence) {
        inFence = true;
        marker = ch;
      } else if (ch === marker) {
        inFence = false;
        marker = null;
      }
      out.push(line);
      continue;
    }
    if (inFence) {
      out.push(line);
      continue;
    }

    if (depth > 0 && /^:::[ \t]*$/.test(line)) {
      if (out.length > 0 && out[out.length - 1].trim() !== "") out.push("");
      out.push("</Callout>");
      depth--;
      continue;
    }

    const open = line.match(/^:::([a-zA-Z]+)[ \t]*(.*)$/);
    if (open) {
      const type = CALLOUT_TYPES[open[1].toLowerCase()];
      if (!type) {
        report.unknownTypes.add(open[1].toLowerCase());
        out.push(line);
        continue;
      }
      // Trim d'abord : `:::note   ` a un titre vide, pas un titre.
      let rest = open[2].trim();
      if (rest.startsWith("[") && rest.endsWith("]")) rest = rest.slice(1, -1).trim();

      const attrs = [`type="${type}"`];
      if (rest !== "") {
        attrs.push(renderCalloutTitle(rest));
        report.titled++;
      }
      out.push(`<Callout ${attrs.join(" ")}>`);
      out.push("");
      depth++;
      report.callouts++;
      continue;
    }

    out.push(line);
  }

  if (depth !== 0) report.unbalanced.push(report.currentFile);
  return out.join("\n");
}

/**
 * Un fichier a besoin de l'extension .mdx si et seulement si sa prose contient du
 * JSX. fumadocs-mdx choisit le parseur sur la seule extension
 * (`endsWith('.mdx') ? 'mdx' : 'md'`, code en dur) : en mode .md une expression
 * {...} est echappee et un composant n'est pas resolu.
 *
 * Le code inline est exclu du test, sinon une phrase mentionnant `<div>` suffirait
 * a faire basculer un fichier.
 */
function needsMdx(content) {
  const lines = content.split("\n");
  let i = 0;
  if (lines[0] === "---") {
    i = 1;
    while (i < lines.length && lines[i] !== "---") i++;
    i++;
  }
  let inFence = false;
  let marker = null;
  for (; i < lines.length; i++) {
    const fence = lines[i].match(/^[ \t]*(`{3,}|~{3,})/);
    if (fence) {
      const ch = fence[1][0];
      if (!inFence) {
        inFence = true;
        marker = ch;
      } else if (ch === marker) {
        inFence = false;
        marker = null;
      }
      continue;
    }
    if (inFence) continue;
    const text = lines[i].replace(/`[^`]*`/g, "");
    if (/^[ \t]*(import|export)[ \t]/.test(text)) return true;
    if (/\{[^}]*\}/.test(text)) return true;
    if (/<\/?[A-Z][A-Za-z0-9]*/.test(text)) return true;
  }
  return false;
}

/**
 * Normalise les liens entre pages, sur l'arbre fusionne.
 *
 * Cette passe tourne APRES la copie des trois modules, et cela n'est pas un detail
 * d'implementation : certains liens ne resolvent que dans l'arbre fusionne. Ainsi
 * `atomic-angular/services/principal.md` pointe vers `../../atomic/api/principal`,
 * qui n'existe pas dans son propre depot mais bien dans content/docs/.
 *
 * Trois corrections, toutes destinees a rendre le lien traitable par
 * `createRelativeLink` — lequel ne reecrit un href que s'il commence par `./` ou
 * `../` ET resout vers un fichier existant, et le laisse passer en silence sinon :
 *
 *   1. Extension absente. `[routes](routes)` ou `../api/app` : sans extension le
 *      resolveur ne trouve aucun fichier. On la complete si elle existe sur disque.
 *   2. Extension obsolete. La synchronisation promeut en .mdx tout fichier
 *      contenant du JSX — 80 des 195 pages des librairies — et un lien vers
 *      `foo.md` cesse de resoudre.
 *   3. Prefixe absent. Un chemin nu est deja relatif en markdown, donc le prefixer
 *      par `./` ne change pas le sens et le rend traitable.
 *
 * Un lien qu'on ne sait pas resoudre est laisse tel quel et compte : c'est
 * scripts/postbuild.mjs qui tranche, en verifiant la sortie reelle.
 */
async function normalizeLinks(report) {
  const all = new Set((await walk(DEST)).map(rel => rel.replaceAll("\\", "/")));

  for (const rel of all) {
    const ext = path.extname(rel).toLowerCase();
    if (!MD_EXT.has(ext)) continue;

    const dir = path.posix.dirname(rel);
    const raw = await readFile(path.join(DEST, rel), "utf8");

    const out = raw.replace(/\]\(([^)#\s]+)(#[^)\s]*)?\)/g, (match, target, hash = "") => {
      // Externe, absolu, ou pointant vers autre chose qu'une page : hors perimetre.
      if (/^(https?:|mailto:|\/)/.test(target)) return match;
      const targetExt = path.extname(target).toLowerCase();
      if (targetExt !== "" && !MD_EXT.has(targetExt)) return match;

      const base = targetExt === "" ? target : target.slice(0, -targetExt.length);
      const resolvedBase = path.posix.normalize(path.posix.join(dir, base));

      // Quelle extension existe reellement dans l'arbre fusionne ?
      const found = [".mdx", ".md"].find(e => all.has(`${resolvedBase}${e}`));
      if (!found) {
        report.unresolvedLinks.push(`${rel} -> ${target}`);
        return match;
      }

      let next = `${base}${found}`;
      if (!next.startsWith("./") && !next.startsWith("../")) next = `./${next}`;
      if (next === target) return match;

      report.rewrittenLinks.set(rel.split("/")[0], (report.rewrittenLinks.get(rel.split("/")[0]) ?? 0) + 1);
      report.rewrittenDetails.push({ into: rel.split("/")[0], rel, from: target, to: next });
      return `](${next}${hash})`;
    });

    if (out !== raw) await writeFile(path.join(DEST, rel), out);
  }
}

// --- parcours ----------------------------------------------------------------

async function walk(dir, base = dir) {
  const result = [];
  if (!existsSync(dir)) return result;
  for (const entry of await readdir(dir, { withFileTypes: true })) {
    const abs = path.join(dir, entry.name);
    if (entry.isDirectory()) result.push(...(await walk(abs, base)));
    else result.push(path.relative(base, abs));
  }
  return result;
}

const COMPONENT_EXT = new Set([".ts", ".tsx"]);

/**
 * Recopie les composants MDX qui voyagent avec le contenu d'un module.
 *
 * C'est la seconde moitie du contrat de montage d'une documentation portable : ses pages
 * utilisent des composants qui lui appartiennent, et un hote qui ne les enregistre pas
 * rend une page vide sans rien signaler. Les recopier plutot que les importer par-dessus
 * la frontiere du projet evite d'etendre la racine de Vite au dossier voisin.
 *
 * Miroir, comme le contenu : on efface avant de remplir, sinon un composant supprime en
 * amont survit ici. Mais SEULEMENT si la source est la — sur un runner CI qui ne clone que
 * ce depot, effacer sans pouvoir remplir detruirait la copie commitee.
 */
async function syncComponents(mod) {
  if (!mod.components || !existsSync(mod.components.dir)) return 0;

  const dest = path.join(root, mod.components.into);
  await rm(dest, { recursive: true, force: true });

  let count = 0;
  for (const rel of await walk(mod.components.dir)) {
    if (!COMPONENT_EXT.has(path.extname(rel).toLowerCase())) continue;
    const to = path.join(dest, rel);
    await mkdir(path.dirname(to), { recursive: true });
    await writeFile(to, await readFile(path.join(mod.components.dir, rel), "utf8"));
    count++;
  }
  return count;
}

/**
 * Supprime les dossiers devenus vides sous `dir`, en profondeur d'abord.
 *
 * La purge efface des fichiers, pas des dossiers : quand une librairie reorganise ses
 * sections, les anciennes restent en dossiers vides. Sans consequence pour Fumadocs, qui
 * n'y trouve aucune page — mais git a suivi leur contenu, et un `content/docs/atomic/api/`
 * vide a cote d'un `start/` plein est exactement le genre de trace qu'on lit comme un
 * oubli. Basculer atomic sur sa nouvelle arborescence en a laisse sept d'un coup.
 *
 * @returns Le nombre de dossiers supprimes.
 */
async function pruneEmptyDirs(dir) {
  if (!existsSync(dir)) return 0;

  let removed = 0;
  for (const entry of await readdir(dir, { withFileTypes: true })) {
    if (!entry.isDirectory()) continue;
    const child = path.join(dir, entry.name);
    removed += await pruneEmptyDirs(child);
    if ((await readdir(child)).length === 0) {
      await rm(child, { recursive: true, force: true });
      removed++;
    }
  }
  return removed;
}

async function run() {
  const report = {
    callouts: 0,
    titled: 0,
    unknownTypes: new Set(),
    unbalanced: [],
    currentFile: "",
    rewrittenLinks: new Map(),
    rewrittenDetails: [],
    unresolvedLinks: []
  };

  let total = 0;
  const skipped = [];

  for (const mod of MODULES) {
    // Une source de librairie absente n'est pas une erreur : on garde la copie
    // commitee.
    //
    // C'est la raison d'etre de content/docs/{atomic,atomic-angular} dans git. Un
    // runner CI ne clone que ce depot, donc les deux voisins n'y sont pas, et le
    // build de la documentation doit passer quand meme. L'echec, ici, ne serait pas
    // seulement un echec : la purge ayant lieu par module juste apres, il faudrait
    // qu'elle n'ait pas encore eu lieu — d'ou l'ordre.
    if (!existsSync(mod.dir)) {
      if (mod.required) {
        throw new Error(`Source introuvable pour "${mod.name}" : ${mod.dir}\n` + `Elle est dans ce depot, son absence est donc un vrai probleme.`);
      }
      skipped.push(mod.name);
      continue;
    }

    // Purge par module, et seulement de ce que ce module possede. Une purge globale
    // effacerait les copies des modules absents.
    //
    // Les meta.json en font partie quand ils viennent de la source (`metas: "source"`),
    // et c'est necessaire : sans cela le meta.json d'une section supprimee survit, et
    // Fumadocs rend un dossier vide dans la navigation. C'est ce qui serait arrive en
    // basculant atomic sur sa nouvelle arborescence, dont trois sections disparaissent.
    for (const rel of await walk(DEST)) {
      const posix = rel.replaceAll("\\", "/");
      if (!mod.owns(posix)) continue;

      if (MD_EXT.has(path.extname(rel).toLowerCase())) {
        await rm(path.join(DEST, rel));
        continue;
      }

      if (path.basename(rel) === "meta.json" && mod.metas === "source") {
        // Celui de tete est epargne quand il appartient a l'agregateur : il n'est pas
        // recopie ensuite, donc l'effacer le perdrait pour de bon.
        const isRootMeta = posix === `${mod.into}/meta.json`;
        if (isRootMeta && mod.rootMeta === "aggregator") continue;
        await rm(path.join(DEST, rel));
      }
    }

    let count = 0;
    let renamed = 0;
    let metas = 0;

    for (const rel of await walk(mod.dir)) {
      const ext = path.extname(rel).toLowerCase();

      // Les meta.json suivent `metas` / `rootMeta` — voir le commentaire de MODULES.
      //
      // La navigation vit a cote de la copie que git suit. Pour Mint et pour atomic elle
      // vient de la source, qui est ecrite pour Fumadocs. Pour atomic-angular elle est
      // encore maintenue ici, a la main, en attendant sa reecriture.
      if (ext === ".json" && path.basename(rel) === "meta.json") {
        if (mod.metas !== "source") continue;
        // Le meta.json de tete de la source, quand l'agregateur possede le sien.
        if (mod.rootMeta === "aggregator" && path.dirname(rel) === ".") continue;

        const to = path.join(DEST, mod.into, rel);
        await mkdir(path.dirname(to), { recursive: true });
        await writeFile(to, await readFile(path.join(mod.dir, rel), "utf8"));
        metas++;
        continue;
      }

      if (!MD_EXT.has(ext)) continue;

      // Les changelogs ne sont pas recopies.
      //
      // Ils vivent dans les depots des librairies, ou ils sont ecrits par changesets a
      // chaque publication : la copie ici etait perimee des la version suivante, et rien
      // dans ce depot ne peut la rafraichir. Le site renvoyait donc un historique faux,
      // ce qui est pire que pas d'historique du tout. La reference reste le depot de la
      // librairie et ses releases.
      if (isChangelog(rel)) continue;

      const raw = await readFile(path.join(mod.dir, rel), "utf8");
      let text = raw;
      let outRel = rel;

      if (mod.transform) {
        report.currentFile = `${mod.name}/${rel}`;
        const fileName = path.basename(rel, ext);
        // CRLF d'abord : sinon `(.*)$` echoue devant un \r et la detection
        // d'admonition passe a cote.
        text = raw.replace(/\r\n?/g, "\n");
        text = normalizeFences(convertAdmonitions(stripDocusaurus(ensureTitle(text, fileName)), report));

        // L'extension se decide AVANT de reecrire les commentaires : celle-ci
        // introduit des `{`, et faite d'abord elle promouvrait en .mdx tout
        // fichier portant un commentaire HTML, y compris ceux ou il est valide.
        const asMdx = ext === ".mdx" || needsMdx(text);
        if (asMdx) {
          if (ext === ".md") {
            outRel = `${rel.slice(0, -ext.length)}.mdx`;
            renamed++;
          }
          text = htmlCommentsToMdx(text);
        }
      } else {
        assertTitle(text, rel, mod.name);
      }

      const to = path.join(DEST, mod.into, outRel);
      await mkdir(path.dirname(to), { recursive: true });
      await writeFile(to, text);
      count++;
    }

    const components = await syncComponents(mod);

    const suffix = mod.transform ? `, ${renamed} passe(s) en .mdx` : ` (copie telle quelle)${metas > 0 ? `, ${metas} meta.json` : ""}`;
    const extra = components > 0 ? `, ${components} composant(s)` : "";
    console.log(`[sync-docs] ${mod.name}: ${count} fichier(s)${suffix}${extra}`);
    total += count;
  }

  const prunedDirs = await pruneEmptyDirs(DEST);
  if (prunedDirs > 0) console.log(`[sync-docs] ${prunedDirs} dossier(s) vide(s) supprime(s)`);

  // 3. Les liens, une fois les trois modules en place : c'est le seul moment ou un
  //    lien inter-module resout.
  await normalizeLinks(report);

  if (skipped.length > 0) {
    console.log(`[sync-docs] ${skipped.join(", ")} : source absente, la copie commitee est conservee`);
  }
  console.log(`[sync-docs] ${total} fichier(s) dans ${path.relative(root, DEST)}`);
  if (report.callouts > 0) {
    console.log(`[sync-docs] ${report.callouts} admonition(s) converties, dont ${report.titled} titree(s)`);
  }
  if (report.rewrittenLinks.size > 0) {
    const parts = [...report.rewrittenLinks.entries()].map(([into, n]) => `${into}: ${n}`);
    console.log(`[sync-docs] liens normalises — ${parts.join(", ")}`);
  }

  // Bloquant pour les modules dont la source est dans ce depot.
  //
  // Reparer un lien en silence le laisse faux a la source : la personne suivante qui le
  // suit dans son editeur tombe sur un fichier inexistant, et le compteur affiche
  // ci-dessus n'est lu par personne — c'est exactement comme cela qu'un `./flow.md`
  // pointant vers `flow.mdx` a survecu. Pour les librairies la reparation reste un
  // service rendu : on ne peut pas corriger leur depot depuis ici.
  const owned = new Set(MODULES.filter(mod => mod.required).map(mod => mod.into));
  const faulty = report.rewrittenDetails.filter(entry => owned.has(entry.into));
  if (faulty.length > 0) {
    const lines = faulty.map(entry => `  ${entry.rel} : ${entry.from} -> ${entry.to}`).join("\n");
    throw new Error(
      `${faulty.length} lien(s) a corriger DANS LA SOURCE :\n${lines}\n` +
        `Les liens entre pages s'ecrivent en relatif AVEC l'extension reelle du fichier.`
    );
  }
  if (report.unresolvedLinks.length > 0) {
    // Non bloquant : la sortie reelle est ce qui tranche, et postbuild la verifie.
    // Mais un lien non resolu ici finit presque toujours en lien mort la-bas.
    console.warn(`[sync-docs] ${report.unresolvedLinks.length} lien(s) non resolu(s) :`);
    for (const link of report.unresolvedLinks.slice(0, 10)) console.warn(`             ${link}`);
    if (report.unresolvedLinks.length > 10) {
      console.warn(`             (+${report.unresolvedLinks.length - 10})`);
    }
  }
  if (report.unknownTypes.size > 0) {
    throw new Error(
      `Type(s) d'admonition inconnu(s) : ${[...report.unknownTypes].join(", ")}.\n` +
        `Laisses tels quels ils s'afficheraient en texte brut. Completer CALLOUT_TYPES.`
    );
  }
  if (report.unbalanced.length > 0) {
    throw new Error(`Admonition non fermee dans : ${report.unbalanced.join(", ")}`);
  }
}

run().catch(err => {
  console.error(`[sync-docs] echec: ${err.message}`);
  process.exit(1);
});
