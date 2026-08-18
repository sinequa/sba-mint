import { index, route, type RouteConfig } from "@react-router/dev/routes";

// La documentation occupe la racine du site : `docs/index.mdx` a pour slug [] donc
// pour URL "/". C'est ce qui preserve les URLs publiees par Docusaurus.
//
// Il faut DEUX entrees sur le meme composant, et le decouvrir a coute un build : un
// splat `*` seul ne matche pas le chemin exact `/`. La page etait bien prerendue en
// HTML, mais sans que son loader tourne — pas de `index.data`, donc pas de preload,
// donc 4,6 Ko de coquille vide au lieu de la page d'accueil, et aucune erreur. Les
// 232 autres pages, elles, etaient completes : le defaut ne concernait que la racine.
//
// Les routes nommees sont declarees avant le splat, qui sinon avalerait tout.
export default [
  route("api/search", "routes/search.ts"),

  // Integration LLM.
  route("llms.txt", "llms/index.ts"),
  route("llms.mdx/docs/*", "llms/mdx.ts"),

  index("routes/home.tsx"),
  route("*", "routes/docs.tsx")
] satisfies RouteConfig;
