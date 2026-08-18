// Finalise et verifie build/client. Trois roles, dans cet ordre :
//
//   1. `.nojekyll`, sans quoi GitHub Pages fait tourner Jekyll et refuse de servir
//      les chemins commencant par un underscore — dont `__spa-fallback.html`, qui
//      est le fallback de toute URL non prerendue.
//   2. Supprime les `.data` des routes ressource. React Router prerend chaque
//      route ressource deux fois : sous sa forme servie, et sous une forme `.data`
//      destinee a la navigation cliente. Or on ne navigue jamais *vers* une route
//      ressource, donc cette seconde copie n'est jamais lue. Sur ce corpus elle
//      pesait 11,1 Mo, dont 9 Mo pour le seul `api/search.data`, doublon exact de
//      l'index de recherche.
//   3. Verifie que tous les liens internes du HTML resolvent. C'est ce qui remplace
//      le `onBrokenLinks: 'throw'` de Docusaurus, et la raison pour laquelle ce
//      script sort en erreur.

import { existsSync, mkdirSync, readFileSync, renameSync, rmSync, statSync, writeFileSync } from "node:fs";
import { readdir } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";

const here = path.dirname(fileURLToPath(import.meta.url));
const root = path.resolve(here, "..");
const OUT = path.join(root, "build", "client");

// Injecte par la CI (ex. /sba-mint pour GitHub Pages). Vide en local.
const basePath = (process.env.BASE_PATH ?? "").replace(/\/$/, "");

if (!existsSync(OUT)) {
  console.error(`[postbuild] ${path.relative(root, OUT)} est absent — lancer le build d'abord.`);
  process.exit(1);
}

async function walk(dir, base = dir) {
  const out = [];
  for (const entry of await readdir(dir, { withFileTypes: true })) {
    const abs = path.join(dir, entry.name);
    if (entry.isDirectory()) out.push(...(await walk(abs, base)));
    else out.push(path.relative(base, abs).replaceAll("\\", "/"));
  }
  return out;
}

// --- 0. aplatir le dossier du base path ---------------------------------------

// Vite et React Router ne s'accordent pas sur ce qu'est la racine de build/client
// quand un base path est en jeu, et il faut choisir.
//
// Vite, avec `base: "/sba-mint/"`, ecrit les assets a la racine de build/client et les
// reference en `/sba-mint/assets/…` : il considere donc que build/client EST ce qui est
// servi sous /sba-mint/. React Router, avec `basename: "/sba-mint/"`, ecrit les pages
// prerendues sous build/client/sba-mint/ : il considere que build/client est la racine
// du domaine. Publier tel quel donne des pages en /sba-mint/sba-mint/… et des assets
// introuvables.
//
// On tranche pour la lecture de Vite, qui est celle de GitHub Pages : l'artefact publie
// est servi sous /sba-mint/. Le contenu du sous-dossier remonte donc d'un niveau. Sans
// base path, rien de tout cela ne se produit et cette etape ne fait rien.
if (basePath !== "") {
  const nested = path.join(OUT, basePath.replace(/^\//, ""));
  if (existsSync(nested)) {
    // A sauver AVANT de remonter quoi que ce soit.
    //
    // Avec un basename, React Router n'ecrit pas de `__spa-fallback.html` : c'est
    // l'`index.html` que Vite laisse a la racine qui joue ce role, et la page `/`
    // prerendue va l'ecraser dans une seconde. Sans cette copie, la forme deployee
    // perd son fallback — donc son 404.html, donc sa page « introuvable » — alors
    // qu'un build local en a un.
    const viteShell = path.join(OUT, "index.html");
    if (existsSync(viteShell)) {
      writeFileSync(path.join(OUT, "__spa-fallback.html"), readFileSync(viteShell));
    }

    let moved = 0;
    for (const rel of await walk(nested)) {
      const from = path.join(nested, rel);
      const to = path.join(OUT, rel);
      mkdirSync(path.dirname(to), { recursive: true });
      renameSync(from, to);
      moved++;
    }
    rmSync(nested, { recursive: true, force: true });
    console.log(`[postbuild] base path "${basePath}" : ${moved} fichier(s) remontes a la racine de l'artefact`);
  }
}

const files = await walk(OUT);

// --- 1. .nojekyll et 404.html -------------------------------------------------

writeFileSync(path.join(OUT, ".nojekyll"), "");

// GitHub Pages sert `404.html` pour toute URL qu'il ne trouve pas. Sans ce fichier,
// une adresse erronee affiche la page 404 generique de GitHub plutot que celle du
// site. On y met le fallback SPA, qui amorce l'application : le routeur reconnait
// alors l'URL comme inconnue et rend NotFound, avec la navigation autour.
//
// C'est aussi ce qui rattrape une page qui aurait echappe au prerender.
{
  const fallback = path.join(OUT, "__spa-fallback.html");
  if (existsSync(fallback)) {
    writeFileSync(path.join(OUT, "404.html"), readFileSync(fallback));
  } else {
    console.warn("[postbuild] ATTENTION : __spa-fallback.html absent, pas de 404.html genere.");
  }
}

// --- 1bis. garde-fou sur la taille de l'index de recherche ---------------------

// Ce seuil garde un echec dont le message est vide, et qui coute cher a diagnostiquer.
//
// React Router prerend chaque route ressource sous deux formes : le fichier servi, et
// un `.data` pour la navigation cliente. Au-dela d'environ 7 Mo, la serialisation
// turbo-stream de ce `.data` echoue — sans message, avant toute autre page, ce qui
// interrompt le prerender entier apres un seul fichier ecrit. Le loader, lui,
// repond 200 : rien dans l'erreur ne pointe vers l'index de recherche, et
// augmenter --max-old-space-size ne change rien.
//
// L'index tient aujourd'hui a 6,40 Mo grace a `sort: { enabled: false }` dans
// app/routes/search.ts, qui retire 2 Mo de donnees de tri jamais utilisees. S'il
// repasse au-dessus, le prochain levier est `buildIndex` : indexer les titres et
// les en-tetes plutot que chaque paragraphe.
const SEARCH_INDEX_WARN_MB = 6.5;
{
  const index = path.join(OUT, "api", "search");
  if (existsSync(index)) {
    const mb = statSync(index).size / 1048576;
    if (mb > SEARCH_INDEX_WARN_MB) {
      console.warn(
        `[postbuild] ATTENTION : api/search fait ${mb.toFixed(2)} Mo (seuil ${SEARCH_INDEX_WARN_MB} Mo).\n` +
          `            Vers 7 Mo le prerender echoue sans message. Voir le commentaire ci-dessus.`
      );
    }
  }
}

// --- 2. les .data inutiles ----------------------------------------------------

// Un `.data` de route ressource se reconnait a la presence du fichier servi juste
// a cote, sans le suffixe. Un `.data` de page n'a pas d'equivalent (la page est un
// dossier avec index.html), donc la regle ne peut pas l'emporter par accident.
let pruned = 0;
let prunedBytes = 0;
for (const rel of files) {
  if (!rel.endsWith(".data")) continue;
  const served = rel.slice(0, -".data".length);
  if (!files.includes(served)) continue;
  const abs = path.join(OUT, rel);
  prunedBytes += statSync(abs).size;
  rmSync(abs);
  pruned++;
}
if (pruned > 0) {
  console.log(`[postbuild] ${pruned} fichier(s) .data de route ressource supprime(s), ${(prunedBytes / 1048576).toFixed(2)} Mo`);
}

// Les `.data` de page sont normaux : ils servent la navigation cliente, et le loader
// de la route existe pour precharger le corps MDX. Ce qui compte est leur POIDS.
//
// Ils font une quarantaine d'octets parce que le loader renvoie `null`. Qu'ils
// grossissent signifie qu'un loader s'est remis a renvoyer des donnees — et la
// premiere candidate est l'arbre de navigation, identique pour les 233 pages, qui
// pesait 45 Ko par fichier dans le template d'origine.
//
// Le seuil est bas exprès : entre 42 octets et 2 Ko il n'y a pas de zone grise.
const PAGE_DATA_WARN_BYTES = 2048;
{
  const pageData = (await walk(OUT)).filter(rel => rel.endsWith(".data"));
  if (pageData.length > 0) {
    const bytes = pageData.reduce((sum, rel) => sum + statSync(path.join(OUT, rel)).size, 0);
    const average = bytes / pageData.length;
    console.log(`[postbuild] ${pageData.length} fichier(s) .data de page, ${Math.round(average)} octets en moyenne`);
    if (average > PAGE_DATA_WARN_BYTES) {
      console.warn(
        `[postbuild] ATTENTION : ${Math.round(average)} octets par .data, au-dela du seuil de ${PAGE_DATA_WARN_BYTES}.\n` +
          `            Un loader renvoie des donnees. Voir le commentaire en tete de app/routes/docs.tsx.`
      );
    }
  }
}

// --- 3. verification des liens ------------------------------------------------

const present = new Set(await walk(OUT));

/**
 * Retire le base path d'une URL, pour la ramener au referentiel de l'artefact.
 *
 * A faire UNE fois, et avant tout le reste : les liens du HTML portent le prefixe
 * (`/sba-mint/theme`) alors que l'artefact, comme la liste des liens morts connus,
 * raisonne en chemins nus (`/theme`). Ne le retirer que dans `isServed` avait fait
 * echouer la comparaison avec cette liste.
 */
function stripBase(pathname) {
  if (basePath === "") return pathname;
  if (pathname === basePath) return "/";
  if (pathname.startsWith(`${basePath}/`)) return pathname.slice(basePath.length);
  return pathname;
}

/** Un chemin d'URL, deja denue du base path, est-il servi par cette sortie ? */
function isServed(pathname) {
  let rel = pathname.replace(/^\//, "");
  if (rel === "") rel = "index.html";

  return (
    present.has(rel) ||
    present.has(`${rel}/index.html`) ||
    present.has(`${rel}.html`) ||
    // trailing slash
    present.has(`${rel.replace(/\/$/, "")}/index.html`)
  );
}

// Liens morts connus, et qui ne nous appartiennent pas.
//
// Ces deux-la sont des defauts de la source de sba-atomic-angular : un dossier y est
// reference comme s'il etait une page (`components/filters` est un dossier contenant
// `filters.md`, `theme` un dossier contenant `theme.mdx`). Les corriger demande une
// merge request sur cet autre depot.
//
// Ils sont listes plutot que le controle desactive : tout NOUVEAU lien mort fait
// toujours echouer le build, y compris dans ces memes fichiers.
const KNOWN_BROKEN = new Set(["/atomic-angular/changelog/components/filters", "/theme"]);

const broken = new Map();
const htmlFiles = [...present].filter(rel => rel.endsWith(".html"));

for (const rel of htmlFiles) {
  const html = readFileSync(path.join(OUT, rel), "utf8");
  for (const match of html.matchAll(/(?:href|src)="([^"]+)"/g)) {
    const raw = match[1];
    // Externe, ancre pure, donnee inline, ou protocole : hors perimetre.
    if (!raw.startsWith("/") || raw.startsWith("//")) continue;
    const pathname = stripBase(raw.split("#")[0].split("?")[0]);
    if (pathname === "" || isServed(pathname) || KNOWN_BROKEN.has(pathname)) continue;
    if (!broken.has(pathname)) broken.set(pathname, new Set());
    broken.get(pathname).add(rel);
  }
}

// --- rapport de taille --------------------------------------------------------

const byExt = new Map();
let totalBytes = 0;
for (const rel of await walk(OUT)) {
  const size = statSync(path.join(OUT, rel)).size;
  totalBytes += size;
  const ext = path.extname(rel) || "(sans extension)";
  const acc = byExt.get(ext) ?? { count: 0, bytes: 0 };
  byExt.set(ext, { count: acc.count + 1, bytes: acc.bytes + size });
}

console.log(`[postbuild] ${path.relative(root, OUT)} : ${(totalBytes / 1048576).toFixed(2)} Mo`);
for (const [ext, { count, bytes }] of [...byExt.entries()].sort((a, b) => b[1].bytes - a[1].bytes)) {
  console.log(`             ${ext.padEnd(16)} ${String(count).padStart(5)} fichiers ${(bytes / 1048576).toFixed(2).padStart(8)} Mo`);
}

if (broken.size > 0) {
  console.error(`\n[postbuild] ${broken.size} lien(s) interne(s) casse(s) :`);
  for (const [pathname, sources] of [...broken.entries()].sort()) {
    const from = [...sources].slice(0, 3).join(", ");
    const more = sources.size > 3 ? ` (+${sources.size - 3})` : "";
    console.error(`  ${pathname}\n    depuis ${from}${more}`);
  }
  process.exit(1);
}

console.log("[postbuild] aucun lien interne casse.");
