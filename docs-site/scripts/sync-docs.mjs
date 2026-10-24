// Remplit content/docs/ depuis les quatre sources de documentation.
//
// Chaque module a une seule source de verite, et c'est son dossier `docs/` :
//
//   ../docs (ce depot)                                       -> content/docs/(mint)/
//   sba-atomic-js        docs/content                        -> content/docs/atomic/
//   sba-atomic-angular   projects/atomic-angular/docs/content -> content/docs/atomic-angular/
//   sba-atomic-angular   projects/galactik/docs/content       -> content/docs/galactik/
//
// Toutes les sources sont ecrites pour Fumadocs (MDX natif, frontmatter complet,
// `<Callout>`) : elles sont recopiees telles quelles. Toute transformation ici serait
// une divergence silencieuse entre ce qu'un auteur ecrit et ce que le site rend.
//
// La copie de Mint sous content/docs/ est gitignoree — la source commitee est ../docs.
// Les librairies vivent dans d'autres depots : leur copie sous content/docs/ EST
// commitee, pour que ce depot puisse builder sa documentation sans eux. D'ou deux modes :
//
//   node scripts/sync-docs.mjs          Mint seul. Lance avant chaque dev/build, hors
//                                       ligne : les librairies gardent leur copie commitee.
//   node scripts/sync-docs.mjs --libs   Mint + les librairies, recuperees sur la branche
//                                       `develop` de leur depot GitLab. On commite ensuite
//                                       le resultat.
//
// La branche `develop` sur GitLab est la source de verite des librairies, pas un clone
// voisin : un clone local est sur la branche que son proprietaire y a laissee, et
// publierait la documentation d'un travail en cours.
//
// Pour previsualiser une documentation pas encore publiee, DOCS_ATOMIC_DIR et
// DOCS_ATOMIC_ANGULAR_DIR designent la racine d'un clone local qui remplace GitLab,
// en mode --libs seulement. Un resultat obtenu ainsi ne doit pas etre commite.

import { execFileSync } from "node:child_process";
import { existsSync } from "node:fs";
import { mkdir, mkdtemp, readdir, readFile, rm, writeFile } from "node:fs/promises";
import os from "node:os";
import path from "node:path";
import { fileURLToPath } from "node:url";

const here = path.dirname(fileURLToPath(import.meta.url));
const root = path.resolve(here, ".."); // docs-site/
const repo = path.resolve(root, ".."); // le depot mint

const DEST = path.join(root, "content", "docs");
const MD_EXT = new Set([".md", ".mdx"]);

const WITH_LIBS = process.argv.includes("--libs");

// La branche des depots de librairies qui fait foi pour leur documentation.
const LIBS_BRANCH = "develop";

// Les depots des librairies. galactik est publie depuis le depot d'atomic-angular : il
// n'a pas d'entree a lui.
const REPOS = {
  atomic: {
    url: "https://gitlab.chapsvision.in/sinequa/rnd/sba-atomic-js.git",
    env: "DOCS_ATOMIC_DIR"
  },
  "atomic-angular": {
    url: "https://gitlab.chapsvision.in/sinequa/rnd/sba-atomic-angular.git",
    env: "DOCS_ATOMIC_ANGULAR_DIR"
  }
};

// `dir` est la source du module. Pour une librairie elle s'ecrit `{ repo, path }` — une
// cle de REPOS et un chemin dans ce depot —, resolue en chemin local par `resolveModules`
// une fois le depot recupere.
//
// `owns` delimite ce qu'un module a le droit d'effacer avant de recopier. Explicite,
// parce que Mint ecrit a la racine de content/docs/ : une purge par prefixe de dossier
// emporterait les copies des librairies.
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
    dir: { repo: "atomic", path: "docs/content" },
    into: "atomic",
    metas: "source",
    rootMeta: "aggregator",
    owns: rel => rel.startsWith("atomic/"),
    // Les composants MDX voyagent avec le contenu — c'est le contrat de montage enonce
    // dans docs/README.md du depot d'atomic. Sans eux ses pages ne rendent pas.
    components: {
      dir: { repo: "atomic", path: "docs/components" },
      into: path.join("app", "components", "docs", "atomic")
    }
  },
  {
    name: "atomic-angular",
    // Le CONTENU, pas la racine du paquet — meme raison que pour atomic : la racine
    // porte aussi README.md, DOCS-PLAYBOOK.md, scripts/ et typecheck/.
    dir: { repo: "atomic-angular", path: "projects/atomic-angular/docs/content" },
    into: "atomic-angular",
    metas: "source",
    rootMeta: "aggregator",
    owns: rel => rel.startsWith("atomic-angular/"),
    components: {
      dir: { repo: "atomic-angular", path: "projects/atomic-angular/docs/components" },
      into: path.join("app", "components", "docs", "atomic-angular")
    }
  },
  {
    name: "galactik",
    dir: { repo: "atomic-angular", path: "projects/galactik/docs/content" },
    into: "galactik",
    metas: "source",
    rootMeta: "aggregator",
    owns: rel => rel.startsWith("galactik/"),
    components: {
      dir: { repo: "atomic-angular", path: "projects/galactik/docs/components" },
      into: path.join("app", "components", "docs", "galactik")
    }
  }
];

// --- recuperation des librairies ---------------------------------------------

/**
 * Rend la racine locale d'un depot de librairie : un clone GitLab partiel de
 * LIBS_BRANCH, ou le clone local designe par sa variable d'environnement.
 *
 * Le clone est superficiel (`--depth 1`), sans blobs a l'avance (`--filter=blob:none`)
 * et restreint aux dossiers de documentation (`--sparse`) : quelques Mo au lieu de
 * l'historique complet. git est lance sans shell, et l'authentification passe par le
 * credential helper de l'utilisateur — aucun jeton ne transite par ce script.
 *
 * @param paths Les dossiers du depot dont les modules ont besoin.
 * @returns `{ root, origin }`, `origin` decrivant la source pour le log.
 */
function fetchRepo(key, paths, tmp) {
  const { url, env } = REPOS[key];

  const local = process.env[env];
  if (local) {
    const dir = path.resolve(local);
    if (!existsSync(dir)) throw new Error(`${env} designe un dossier introuvable : ${dir}`);
    return { root: dir, origin: `source locale ${dir} (${env}), a ne pas commiter` };
  }

  const dest = path.join(tmp, key);
  const git = args => execFileSync("git", args, { stdio: "inherit" });
  try {
    git(["clone", "--quiet", "--depth", "1", "--branch", LIBS_BRANCH, "--filter=blob:none", "--sparse", url, dest]);
    git(["-C", dest, "sparse-checkout", "set", ...paths]);
  } catch {
    throw new Error(`Impossible de recuperer la branche "${LIBS_BRANCH}" de ${url}.\n` + `Verifier que git a acces a GitLab (git ls-remote ${url}).`);
  }
  // Le commit exact, pour que le message de commit de la copie dise ce qu'elle contient.
  const sha = execFileSync("git", ["-C", dest, "rev-parse", "--short", "HEAD"], { encoding: "utf8" }).trim();
  return { root: dest, origin: `GitLab ${path.basename(url, ".git")}@${LIBS_BRANCH} (${sha})` };
}

/**
 * Les modules a synchroniser, chacun avec sa source resolue en chemin local (`src`,
 * `components.src`).
 *
 * Sans `--libs`, Mint seul. Avec, tous les depots sont recuperes AVANT qu'aucune copie
 * ne soit purgee : une branche introuvable ou un acces refuse doit laisser les copies
 * commitees intactes, pas a moitie effacees.
 */
function resolveModules(tmp) {
  const modules = MODULES.filter(mod => WITH_LIBS || typeof mod.dir === "string");

  const paths = new Map();
  for (const mod of modules) {
    for (const source of [mod.dir, mod.components?.dir]) {
      if (!source || typeof source === "string") continue;
      paths.set(source.repo, [...(paths.get(source.repo) ?? []), source.path]);
    }
  }
  const repos = new Map([...paths].map(([key, list]) => [key, fetchRepo(key, list, tmp)]));

  const resolve = source => (typeof source === "string" ? source : path.join(repos.get(source.repo).root, source.path));
  return modules.map(mod => ({
    ...mod,
    src: resolve(mod.dir),
    origin: typeof mod.dir === "string" ? null : repos.get(mod.dir.repo).origin,
    components: mod.components && { ...mod.components, src: resolve(mod.components.dir) }
  }));
}

// --- controles ----------------------------------------------------------------

/**
 * Verifie qu'un `title` est present, sans le corriger.
 *
 * On ne repare rien : la source est ecrite pour Fumadocs, donc un titre manquant
 * est un defaut a corriger la, pas a masquer ici. Sans ce controle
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

/**
 * Normalise les liens entre pages, sur l'arbre fusionne.
 *
 * Cette passe tourne APRES la copie de tous les modules, et cela n'est pas un detail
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
 *   2. Extension obsolete. Une page passee de .md a .mdx a la source laisse ses
 *      liens entrants pointer vers `foo.md`, qui cesse de resoudre.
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
 * amont survit ici. Mais SEULEMENT si la source est la — effacer sans pouvoir remplir
 * detruirait la copie commitee.
 */
async function syncComponents(mod) {
  if (!mod.components || !existsSync(mod.components.src)) return 0;

  const dest = path.join(root, mod.components.into);
  await rm(dest, { recursive: true, force: true });

  let count = 0;
  for (const rel of await walk(mod.components.src)) {
    if (!COMPONENT_EXT.has(path.extname(rel).toLowerCase())) continue;
    const to = path.join(dest, rel);
    await mkdir(path.dirname(to), { recursive: true });
    await writeFile(to, await readFile(path.join(mod.components.src, rel), "utf8"));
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
  const tmp = WITH_LIBS ? await mkdtemp(path.join(os.tmpdir(), "mint-docs-sync-")) : null;
  try {
    await sync(resolveModules(tmp));
  } finally {
    if (tmp) await rm(tmp, { recursive: true, force: true });
  }
}

async function sync(modules) {
  const report = {
    rewrittenLinks: new Map(),
    rewrittenDetails: [],
    unresolvedLinks: []
  };

  let total = 0;

  // Toutes les sources d'abord : la purge ayant lieu par module juste apres, une source
  // manquante decouverte en cours de route laisserait les copies a moitie effacees.
  for (const mod of modules) {
    if (!existsSync(mod.src)) {
      throw new Error(`Source introuvable pour "${mod.name}" : ${mod.src}${mod.origin ? ` (${mod.origin})` : ""}`);
    }
  }

  for (const mod of modules) {
    // Purge par module, et seulement de ce que ce module possede. Une purge globale
    // effacerait les copies des modules non synchronises.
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
    let metas = 0;

    for (const rel of await walk(mod.src)) {
      const ext = path.extname(rel).toLowerCase();

      // Les meta.json suivent `metas` / `rootMeta` — voir le commentaire de MODULES.
      if (ext === ".json" && path.basename(rel) === "meta.json") {
        if (mod.metas !== "source") continue;
        // Le meta.json de tete de la source, quand l'agregateur possede le sien.
        if (mod.rootMeta === "aggregator" && path.dirname(rel) === ".") continue;

        const to = path.join(DEST, mod.into, rel);
        await mkdir(path.dirname(to), { recursive: true });
        await writeFile(to, await readFile(path.join(mod.src, rel), "utf8"));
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

      const text = await readFile(path.join(mod.src, rel), "utf8");
      assertTitle(text, rel, mod.name);

      const to = path.join(DEST, mod.into, rel);
      await mkdir(path.dirname(to), { recursive: true });
      await writeFile(to, text);
      count++;
    }

    const components = await syncComponents(mod);

    const extra = `${metas > 0 ? `, ${metas} meta.json` : ""}${components > 0 ? `, ${components} composant(s)` : ""}`;
    console.log(`[sync-docs] ${mod.name}: ${mod.origin ? `${mod.origin}, ` : ""}${count} fichier(s)${extra}`);
    total += count;
  }

  const prunedDirs = await pruneEmptyDirs(DEST);
  if (prunedDirs > 0) console.log(`[sync-docs] ${prunedDirs} dossier(s) vide(s) supprime(s)`);

  // Les liens, une fois tous les modules en place : c'est le seul moment ou un lien
  // inter-module resout. Sans --libs, les copies commitees des librairies sont deja la.
  await normalizeLinks(report);

  if (!WITH_LIBS) {
    console.log("[sync-docs] librairies : copie commitee conservee (`npm run sync:libs` pour la rafraichir depuis GitLab)");
  }
  console.log(`[sync-docs] ${total} fichier(s) dans ${path.relative(root, DEST)}`);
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
  const owned = new Set(MODULES.filter(mod => typeof mod.dir === "string").map(mod => mod.into));
  const faulty = report.rewrittenDetails.filter(entry => owned.has(entry.into));
  if (faulty.length > 0) {
    const lines = faulty.map(entry => `  ${entry.rel} : ${entry.from} -> ${entry.to}`).join("\n");
    throw new Error(
      `${faulty.length} lien(s) a corriger DANS LA SOURCE :\n${lines}\n` + `Les liens entre pages s'ecrivent en relatif AVEC l'extension reelle du fichier.`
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
}

run().catch(err => {
  console.error(`[sync-docs] echec: ${err.message}`);
  process.exit(1);
});
