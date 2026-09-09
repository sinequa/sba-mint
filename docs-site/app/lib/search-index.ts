import { createFromSource } from "fumadocs-core/search/server";
import { source } from "@/lib/source";

// L'index de recherche, UN PAR MODULE — et la raison de ce decoupage est un plafond,
// pas une preference.
//
// React Router prerend chaque route ressource sous DEUX formes : le fichier servi, et
// un `.data` destine a la navigation cliente. Ce `.data` n'est jamais lu — on ne navigue
// pas *vers* une route ressource — et scripts/postbuild.mjs le supprime. Mais il est
// produit avant d'etre supprime, et vers 7 Mo sa serialisation turbo-stream echoue :
// erreur au message vide, emise avant toute autre page, qui interrompt le prerender
// entier. Rien dans l'erreur ne mentionne la recherche.
//
// L'index unique atteignait 5,09 Mo servis pour ~6,6 Mo de `.data`, en croissance a
// chaque page ajoutee. Le plafond s'appliquant PAR ROUTE, une route par module le
// repousse durablement au lieu de le repousser d'un lot de pages.
//
// CE QUE CELA COUTE, dit franchement : le classement par pertinence n'est plus global.
// `searchAdvanced` ne rend aucun score — il jette la pertinence avant de retourner sa
// liste — donc trois listes ne peuvent pas etre refusionnees par score. Le client les
// entrelace par rang (voir app/components/search.tsx), ce qui garantit que la meilleure
// reponse de chaque documentation est visible en haut, mais ne restitue pas l'ordre
// qu'un index unique aurait produit.
//
// Le moteur est ZBSearch depuis fumadocs-core 16.14 (« Replace Orama with ZBSearch ») ;
// @orama/orama n'est plus dans l'arbre. Meme forme de donnees, autre paquet.
//
// Trois autres leviers restent appliques ci-dessous. Mesures sur le corpus complet a
// index unique : 6,59 Mo avant, 4,29 Mo apres. Le JEU de resultats etait inchange ;
// seul l'ordre a score egal bougeait, et le responsable etait le schema, pas les
// identifiants courts (verifie en rebuildant sans eux).

/** Les modules, et le seul endroit qui les nomme cote recherche. */
export const SEARCH_MODULES = ["mint", "atomic", "atomic-angular", "galactik"] as const;

export type SearchModule = (typeof SEARCH_MODULES)[number];

const LIBRARY_MODULES: readonly string[] = ["atomic", "atomic-angular", "galactik"];

/**
 * Le module d'une page, deduit de son premier segment.
 *
 * Meme regle que app/components/docs-view.tsx, et pour la meme raison : le premier
 * segment ne vaut rien du tout sur `/`, une page qui appartient pourtant a Mint. Tout
 * ce qui n'est pas une librairie est donc Mint.
 */
function moduleOf(slugs: string[]): SearchModule {
  const first = slugs[0];
  return first && LIBRARY_MODULES.includes(first) ? (first as SearchModule) : "mint";
}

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
 * est reproductible d'un build a l'autre. Le registre est partage entre les trois
 * modules, ce qui rend la detection de collision plus stricte que necessaire — et c'est
 * voulu, parce qu'un identifiant reste lisible dans les journaux d'un seul coup d'oeil.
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

/**
 * Le serveur de recherche d'un module.
 *
 * La source est enveloppee plutot que filtree en amont : `createFromSource` n'appelle que
 * `getPages()` et `getPageTree()`, et on ne restreint que le premier. Le second garde
 * l'arbre COMPLET, ce qui est necessaire — `buildBreadcrumbs` y cherche le chemin de la
 * page, et un arbre ampute rendrait des fils d'Ariane vides.
 */
export function createModuleSearch(module: SearchModule) {
  const scoped = {
    ...source,
    getPages: () => source.getPages().filter(page => moduleOf(page.slugs) === module)
  };

  return createFromSource(scoped, {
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

    // Le tag reste pose meme si chaque index est deja mono-module : le dialogue peut
    // filtrer dessus, et le retirer changerait la forme des documents pour rien.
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
        tag: module
      };
    }
  });
}
