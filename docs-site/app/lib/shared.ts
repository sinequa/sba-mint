// Sans emoji : le titre voisine des icones Lucide monochromes dans l en-tete et la barre
// laterale, et une tasse en couleur y detonnait.
export const appName = "Mint";

// La documentation est servie a la RACINE du site, pas sous /docs : c'est ce que
// faisait Docusaurus (`routeBasePath: '/'`) et les URLs publiees en dependent —
// /mint/search/filters-and-facets, /atomic/intro, /atomic-angular/services/query.
//
// `createGetUrl('/')` et `loader({ baseUrl: '/' })` traitent ce cas sans produire
// de double slash. Verifie : [] -> "/", ["mint","search"] -> "/mint/search".
// Le doublement de slash qui avait bloque une precedente tentative venait de
// docs-overlay-fumadocs, pas de fumadocs-core, et l'adaptateur n'est plus utilise.
export const docsRoute = "/";

export const docsImageRoute = "/og/docs";
export const docsContentRoute = "/llms.mdx/docs";

export const gitConfig = {
  user: "sinequa",
  repo: "sba-mint",
  branch: "release/11.15.0"
};
