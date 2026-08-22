import { createFromSource } from "fumadocs-core/search/server";
import { source } from "@/lib/source";

// L'index de recherche exporte, et ce fichier est le seul endroit qui decide de sa
// taille. Il en a un PLAFOND DUR, qui n'est pas le sien : React Router prerend chaque
// route ressource sous deux formes, le fichier servi et un `.data` destine a la
// navigation cliente. Ce `.data` n'est jamais lu — on ne navigue pas *vers* une route
// ressource — et scripts/postbuild.mjs le supprime. Mais il est produit avant d'etre
// supprime, et vers 7 Mo sa serialisation turbo-stream echoue : erreur au message vide,
// emise avant toute autre page, qui interrompt le prerender entier. Rien dans l'erreur
// ne mentionne la recherche.
//
// Le moteur est ZBSearch depuis fumadocs-core 16.14 (« Replace Orama with ZBSearch ») ;
// @orama/orama n'est plus dans l'arbre. Meme forme de donnees, autre paquet.
//
// Ce que Fumadocs conseille pour un gros corpus est une recherche hebergee — Orama Cloud,
// Algolia. Ce site est un export statique servi par GitHub Pages : pas de serveur, donc
// pas cette voie. Les leviers sont donc locaux, et trois sont appliques ci-dessous.
//
// Mesures sur ce corpus (220 pages) : 6,59 Mo avant, 4,29 Mo apres.
//
// CE QUE CELA COUTE, mesure et non suppose. Le JEU de resultats est inchange : memes
// nombres de reponses, memes pages, memes comptes par module. Ce qui peut bouger est
// l'ORDRE des resultats a score egal — restreindre le schema change la forme de l'arbre
// radix, et `groupBy` departage alors autrement. Verifie sur le corpus d'atomic, ou une
// requete sur cinq voit deux pages ex aequo echanger leurs places. Ni regression de
// pertinence, ni amelioration : arbitraire dans les deux sens.
//
// Et le levier responsable n'est pas celui qu'on croit : c'est le schema, pas les
// identifiants courts — verifie en rebuildant sans eux, l'ordre bouge pareil. Y renoncer
// ne rachete donc aucune stabilite d'ordre, et couterait 1,26 Mo sur ce corpus.

/**
 * Un identifiant court et stable pour une page.
 *
 * `buildDocuments` de fumadocs derive TOUT de l'`id` rendu ici : la page recoit
 * `{ id, page_id: id }` et chacun de ses fragments `${id}-${n}`. Rendre l'URL, comme le
 * defaut, la recopie donc dans quatre endroits de l'index — `id`, `page_id`,
 * `internalDocumentIDStore` et les frequences de `page_id`. Un jeton court y economise
 * 1,26 Mo a lui seul.
 *
 * Un hachage et non un compteur : il ne depend pas de l'ordre de parcours, donc l'index
 * est reproductible d'un build a l'autre.
 *
 * PIEGE, verifie : l'invariant `page.id === page.page_id` est porteur. `searchAdvanced`
 * groupe par `page_id` et resout la page par `getByID`. Deux compteurs independants pour
 * les documents et les pages suffisent a faire collisionner un `page_id` avec l'`id` d'un
 * autre document : le filtre par tag rend alors des resultats du mauvais module, SANS
 * erreur. D'ou la detection de collision ci-dessous, qui leve plutot que de laisser
 * passer.
 */
const ids = new Map<string, string>();

function shortId(url: string): string {
  const existing = ids.get(url);
  if (existing) return existing;

  // FNV-1a 32 bits, en base 36. Court, sans dependance, et suffisamment disperse pour
  // quelques centaines de pages.
  let hash = 0x811c9dc5;
  for (let index = 0; index < url.length; index++) {
    hash ^= url.charCodeAt(index);
    hash = Math.imul(hash, 0x01000193) >>> 0;
  }

  const id = hash.toString(36);
  for (const [other, taken] of ids) {
    if (taken === id) {
      throw new Error(
        `Collision d'identifiant de recherche entre ${other} et ${url} (${id}).\nAllonger shortId : une collision fait remonter des resultats du mauvais module, en silence.`
      );
    }
  }

  ids.set(url, id);
  return id;
}

/**
 * Le schema, restreint aux champs reellement interroges.
 *
 * Celui de fumadocs est code en dur et declare `url`, `type` et `embeddings` en plus de
 * ceux-ci. Or `searchAdvanced` n'interroge que `content` : ces trois champs etaient donc
 * tokenises dans l'arbre radix pour rien — 1,63 Mo d'index pour des champs que personne
 * ne cherche. Les retirer du schema ne les retire pas des DONNEES : le magasin de
 * documents les conserve, donc le dialogue navigue toujours vers la bonne `url` et
 * distingue toujours un titre d'un paragraphe.
 *
 * `page_id` reste `"string"` et ce n'est pas negociable : `searchAdvanced` groupe dessus,
 * et le passer en `enum` leve « Invalid groupBy property "page_id" ».
 *
 * Cette surcharge n'est PAS documentee : elle tient a l'ordre d'etalement de `createDB`,
 * ou `...rest` passe apres `schema: advancedSchema`. D'ou le controle en dur dans
 * scripts/postbuild.mjs, qui echoue si une mise a jour de fumadocs la rend inoperante —
 * sans quoi l'index regrossirait en silence jusqu'a retrouver le mur des 7 Mo.
 */
const SEARCHABLE_SCHEMA = {
  content: "string",
  page_id: "string",
  breadcrumbs: "string[]",
  tags: "enum[]",
  locale: "enum"
} as const;

const server = createFromSource(source, {
  language: "english",

  // Le tri est desactive, et l'economie n'est pas anecdotique : sur ce corpus les
  // donnees de tri pesaient 2,12 Mo des 8,37 Mo de l'index exporte, pour des
  // champs qui ne servent jamais de clef de tri — la recherche rend ses resultats
  // par pertinence.
  //
  // L'option traverse `createFromSource` : createDB repand tout ce qu'il ne
  // consomme pas dans l'appel `create()` du moteur.
  sort: { enabled: false },

  // Meme voie d'etalement que `sort`, mais hors des options typees : `SharedOptions`
  // n'expose pas `schema`, d'ou la conversion.
  ...({ schema: SEARCHABLE_SCHEMA } as object),

  // Un tag par module, pour que le dialogue puisse filtrer par onglet et qu'une
  // page ne remonte pas plusieurs fois.
  async buildIndex(page) {
    // La collection est declaree `async: true`, donc `structuredData` n'est pas
    // une valeur mais une fonction — et sur certaines pages elle n'est disponible
    // qu'apres `load()`. Le passer brut donne « data.headings is not iterable ».
    // Meme resolution que buildIndexDefault de fumadocs-core.
    const raw = page.data.structuredData;
    const structuredData = typeof raw === "function" ? await raw() : (raw ?? (await page.data.load()).structuredData);

    return {
      // Court : voir shortId. `url` reste l'URL reelle, c'est elle que le dialogue suit.
      id: shortId(page.url),
      url: page.url,
      title: page.data.title,
      description: page.data.description,
      structuredData,
      tag: page.slugs[0] ?? "mint"
    };
  }
});

export async function loader() {
  return server.staticGET();
}
