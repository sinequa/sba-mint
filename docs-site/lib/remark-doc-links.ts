import path from "node:path";
import { visit } from "unist-util-visit";
import { createGetUrl, getSlugs } from "fumadocs-core/source";
import type { Root } from "mdast";

// Resout les liens relatifs entre pages en URLs de route, AU BUILD.
//
// C'est le remplacant de `createRelativeLink`, qui ne peut pas servir ici. Ce composant
// resout les liens au rendu, et il est reserve a Node : « `createRelativeLink` is only
// supported in Node.js environment ». En SSR cela passe, le composant ne s'executant que
// sur le serveur. Dans une SPA prerendue il s'hydrate dans le navigateur et leve — chaque
// page sortait alors remplacee par « Oops! An unexpected error occurred. » de
// l'ErrorBoundary. Le HTML prerendu, lui, etait correct : seule une verification dans un
// vrai navigateur pouvait le montrer.
//
// Le faire ici est meilleur que de contourner : la transformation est deterministe, elle
// n'a besoin que du chemin du fichier et des memes regles de slug que le reste du site, et
// elle laisse les sources en liens relatifs — la forme qu'un editeur sait suivre et qu'un
// verificateur de liens sait valider.

/**
 * @param {object} options
 * @param {string} options.contentDir  racine du contenu, en absolu
 * @param {string} options.baseUrl     base des routes, ex. "/"
 */
export function remarkDocLinks({ contentDir, baseUrl = "/" }: { contentDir: string; baseUrl?: string }) {
  const getUrl = createGetUrl(baseUrl);
  const root = path.resolve(contentDir);

  return (tree: Root, file: { path?: string }) => {
    // Sans chemin de fichier, aucune resolution relative n'est possible : on ne devine pas.
    if (!file.path) return;
    const dir = path.dirname(path.resolve(file.path));

    visit(tree, "link", (node: { url?: string }) => {
      const href = node.url;
      if (typeof href !== "string" || href === "") return;
      // Externe, absolu, protocole, ancre pure : hors perimetre.
      if (/^([a-z]+:|\/|#)/i.test(href)) return;

      const [target, hash = ""] = splitHash(href);
      if (!/\.mdx?$/i.test(target)) return;

      const abs = path.resolve(dir, target);
      // Un lien qui sortirait du contenu n'est pas une page : on le laisse tel quel plutot
      // que de fabriquer une URL fausse. postbuild le signalera s'il est mort.
      const rel = path.relative(root, abs);
      if (rel.startsWith("..") || path.isAbsolute(rel)) return;

      node.url = getUrl(getSlugs(rel.replaceAll(path.sep, "/"))) + hash;
    });
  };
}

function splitHash(href: string): [string, string] {
  const i = href.indexOf("#");
  return i === -1 ? [href, ""] : [href.slice(0, i), href.slice(i)];
}
