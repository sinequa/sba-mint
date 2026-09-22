import type { Config } from "@react-router/dev/config";
import { glob } from "node:fs/promises";
import { createGetUrl, getSlugs } from "fumadocs-core/source";
import { docsRoute } from "./app/lib/shared";

const getUrl = createGetUrl(docsRoute);

// Le prefixe de deploiement, pour le ROUTAGE. Vite le reprend de son cote pour les URLs
// d'assets (voir vite.config.ts) : les deux sont necessaires, aucun ne suffit.
const basePath = (process.env.BASE_PATH ?? "").replace(/\/$/, "");

export default {
  basename: basePath === "" ? "/" : `${basePath}/`,

  // Site entierement statique servi sur un CDN (GitHub Pages) : pas de serveur
  // Node. Les loaders sont donc executes au build, pour les chemins listes ici.
  ssr: false,

  async prerender({ getStaticPaths }) {
    const paths: string[] = [];

    // Tous les chemins, les trois routes `/api/search/*` comprises — et elles meritent
    // une note, parce qu'elles ont un seuil de rupture qui explique leur nombre.
    //
    // React Router prerend une route ressource sous DEUX formes : le fichier servi,
    // et un `.data` destine a la navigation cliente. Ce `.data` n'est jamais lu — on
    // ne navigue pas *vers* une route ressource — et scripts/postbuild.mjs le
    // supprime, avec ses semblables.
    //
    // Mais il est produit avant d'etre supprime, et au-dela d'environ 7 Mo sa
    // serialisation turbo-stream echoue : erreur au message vide, emise avant toute
    // autre page, qui interrompt le prerender entier. Le loader repond 200 — rien ne
    // pointe vers l'index de recherche — et augmenter --max-old-space-size n'y change
    // rien.
    //
    // Le plafond etant PAR ROUTE, l'index est decoupe par module. Voir l'en-tete de
    // app/lib/search-index.ts pour la mesure et le cout assume ; postbuild surveille
    // la taille de chacun des trois.
    for (const path of getStaticPaths()) paths.push(path);

    // Les DEUX extensions. Mint a 6 pages en .md et 32 en .mdx, et les copies des
    // librairies sont partagees de la meme facon. Ne globber que **/*.mdx, comme
    // le fait le template, laisserait ces pages sans HTML — et une page absente
    // ne fait pas echouer le build, elle tombe juste en 404 a l'execution.
    for await (const entry of glob("**/*.{md,mdx}", { cwd: "content/docs" })) {
      // `glob` rend le separateur de l'OS, donc `mint\features\preview.mdx` sous
      // Windows, et `getSlugs` ne decoupe que sur `/`. Sans cette normalisation la
      // page devient un slug unique et le prerender echoue sur
      // « Refusing to SSR the path `/mint\search-all-layout` ». Le template
      // officiel a le meme defaut : il n'est jamais exerce sur du CI Linux.
      const slugs = getSlugs(entry.replaceAll("\\", "/"));
      paths.push(getUrl(slugs), `/llms.mdx/docs/${[...slugs, "content.md"].join("/")}`);
    }

    return paths;
  }
} satisfies Config;
