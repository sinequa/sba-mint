import { createFromSource } from "fumadocs-core/search/server";
import { source } from "@/lib/source";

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

  // Un tag par module, pour que le dialogue puisse filtrer par onglet et qu'une
  // page ne remonte pas plusieurs fois. C'est le seul motif pour redefinir
  // buildIndex : le defaut n'en pose aucun.
  async buildIndex(page) {
    // La collection est declaree `async: true`, donc `structuredData` n'est pas
    // une valeur mais une fonction — et sur certaines pages elle n'est disponible
    // qu'apres `load()`. Le passer brut donne « data.headings is not iterable ».
    // Meme resolution que buildIndexDefault de fumadocs-core.
    const raw = page.data.structuredData;
    const structuredData = typeof raw === "function" ? await raw() : (raw ?? (await page.data.load()).structuredData);

    return {
      id: page.url,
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
