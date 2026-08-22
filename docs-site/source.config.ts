import path from "node:path";
import { remarkMermaidSvg } from "./lib/remark-mermaid-svg";
import { defineConfig } from "fumadocs-mdx/config";
import { remarkDocLinks } from "./lib/remark-doc-links";

// Options MDX **globales**. C'est le seul endroit ou les passer : l'option
// `mdxOptions` d'une collection est de type ProcessorOptions et remplace tout le
// preset (« by defining a collection-level MDX options, the default options &
// plugins will be removed »), alors que celle-ci est de type MDXPresetOptions et
// fusionne avec lui.
//
// Les collections elles-memes sont declarees par l'API macro, dans
// app/lib/source.ts — c'est la voie Vite.
export default defineConfig({
  mdxOptions: {
    // La forme fonction ajoute au preset au lieu de le remplacer. Aucun des deux n'y
    // est : remarkCodeTab, remarkImage et rehypeCode le sont, ces deux-la non.
    //
    // remarkMermaidSvg rend les diagrammes en SVG au build, avec beautiful-mermaid. Il
    // remplace `remarkMdxMermaid`, qui laissait le rendu au navigateur — et la dependance
    // `mermaid` avec lui. Voir l'en-tete de lib/remark-mermaid-svg.ts pour pourquoi c'est
    // un plugin remark et non un composant, comme le fait la documentation d'atomic.
    //
    // remarkDocLinks resout les liens relatifs entre pages en URLs de route. Il tient la
    // place de `createRelativeLink`, qui est reserve a Node et faisait donc planter chaque
    // page a l'hydratation — voir le commentaire en tete de lib/remark-doc-links.mjs.
    remarkPlugins: v => [...v, remarkMermaidSvg, [remarkDocLinks, { contentDir: path.resolve(import.meta.dirname, "content/docs"), baseUrl: "/" }]],

    remarkImageOptions: {
      // Pas d'import statique pour les images.
      //
      // Par defaut remarkImage transforme `![](/img/x.png)` en un import resolu
      // contre public/, mais les fichiers MDX sont ici des modules virtuels
      // (`...md?macro_id=app/lib/source.ts#docs`) et rolldown resout l'import
      // relatif contre cet identifiant, pas contre le fichier : le chemin calcule
      // est correct sur le disque et pourtant introuvable.
      //
      // Le desactiver aligne aussi ces images sur les 49 autres de la
      // documentation Mint, qui sont des balises `<img src="/img/...">` en JSX et
      // ne passent donc jamais par ce plugin.
      useImport: false
    }
  }
});
