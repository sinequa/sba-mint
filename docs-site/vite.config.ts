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
