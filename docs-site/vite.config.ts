import { reactRouter } from "@react-router/dev/vite";
import tailwindcss from "@tailwindcss/vite";
import { defineConfig } from "vite";
import { fumadocsMdx } from "fumadocs-mdx/vite";

// Prefixe sous lequel le site est servi : /sba-mint sur GitHub Pages, vide en local.
//
// Il doit etre connu au BUILD et non au serve, parce que c'est Vite qui reecrit les
// URLs des assets. Il alimente aussi `import.meta.env.BASE_URL`, d'ou Fumadocs tire son
// propre base path — c'est ce qui prefixe le `fetch()` du client de recherche statique,
// que rien d'autre ne prefixerait.
//
// Le meme `BASE_PATH` alimente `basename` dans react-router.config.ts, pour le routage,
// et `isServed()` dans scripts/postbuild.mjs, pour la verification des liens.
const basePath = (process.env.BASE_PATH ?? "").replace(/\/$/, "");

export default defineConfig({
  base: basePath === "" ? "/" : `${basePath}/`,
  plugins: [fumadocsMdx(), tailwindcss(), reactRouter()],

  // Une adresse IPv4 litterale, et c'est ce qui rend le build deterministe.
  //
  // Le prerender de React Router demarre un serveur de previsualisation Vite et lui
  // adresse une requete par chemin, en prenant `previewServer.resolvedUrls.local[0]` —
  // soit `http://localhost:PORT` quand l'hote n'est pas fixe. Sous Windows `localhost`
  // resout en `::1` ET `127.0.0.1` ; Node tente les deux (Happy Eyeballs), et quand les
  // deux expirent il leve un `AggregateError [ETIMEDOUT]` dont le message est VIDE.
  //
  // Cote React Router cela ressort en « Prerender: Request failed for /: » sans rien
  // apres les deux points, sur le premier chemin prerendu, sans qu'aucun fichier ne soit
  // ecrit. Le discriminateur qui devrait dire « timed out » plutot que « failed » teste
  // `request.signal?.aborted` sur une Request construite SANS signal, donc toujours faux :
  // un depassement de delai se rapporte lui aussi en « failed ». Rien, dans le message,
  // ne mene ici.
  //
  // Diagnostic : un echec sur deux a six builds, toujours sur `/`, toujours sans message.
  // Ni le contenu de la page (elle n'a aucun diagramme), ni l'index de recherche (jamais
  // atteint), ni la memoire (4,3 Go de tas pour 6 Mo) n'etaient en cause.
  preview: {
    host: "127.0.0.1"
  },
  resolve: {
    tsconfigPaths: true
  },
  css: {
    // Config PostCSS inline, et vide, pour couper la recherche de fichier.
    //
    // Sans cela Vite remonte l'arborescence et trouve le `.postcssrc.json` du
    // depot, qui appartient a l'application Angular et declare
    // `@tailwindcss/postcss` — un paquet installe a la racine, pas ici. Le build
    // echouait sur « Loading PostCSS Plugin failed ».
    //
    // Ce site n'a de toute facon pas besoin de PostCSS : Tailwind passe par le
    // plugin Vite ci-dessus.
    postcss: {}
  }
});
