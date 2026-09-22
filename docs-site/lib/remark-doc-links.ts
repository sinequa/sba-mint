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
//
// DEUX FAMILLES DE NOEUDS, et la seconde n'est pas un raffinement.
//
// Un lien markdown `[texte](./page.mdx)` est un noeud `link`. Mais un composant qui porte
// son propre `href` — `<Card href="./page.mdx">`, dont chaque section « What's next » est
// faite — est un noeud JSX, et son attribut ne ressemble a un lien pour personne. Laisse
// tel quel il arrive au navigateur, qui le resout alors SOUS l'URL de la page courante :
// `/mint/core/state/` + `./errors.mdx` donne `/mint/core/state/errors.mdx`, qui n'existe
// pas. Chaque carte est un 404, et en silence — le contenu est valide, le build passe.
//
// C'est le meme defaut qu'a rencontre la documentation de @sinequa/atomic, qui l'a corrige
// par un composant `Card` enveloppe (docs/components/resolve-href.ts, « Every "What's
// next" card was a 404 »). Le faire ici plutot que la a trois avantages : une seule passe
// au build au lieu d'un remappage de toutes les pages a chaque rendu, aucune addition au
// bundle client, et la couverture de TOUT composant portant un `href` — y compris ceux
// qu'on n'a pas pense a envelopper.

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

    /** L'URL de route d'un lien de page relatif, ou `undefined` s'il est hors perimetre. */
    const resolve = (href: unknown): string | undefined => {
      if (typeof href !== "string" || href === "") return undefined;
      // Externe, absolu, protocole, ancre pure : hors perimetre.
      if (/^([a-z]+:|\/|#)/i.test(href)) return undefined;

      const [target, hash = ""] = splitHash(href);
      if (!/\.mdx?$/i.test(target)) return undefined;

      const abs = path.resolve(dir, target);
      // Un lien qui sortirait du contenu n'est pas une page : on le laisse tel quel plutot
      // que de fabriquer une URL fausse. postbuild le signalera s'il est mort.
      const rel = path.relative(root, abs);
      if (rel.startsWith("..") || path.isAbsolute(rel)) return undefined;

      return getUrl(getSlugs(rel.replaceAll(path.sep, "/"))) + hash;
    };

    // Un seul parcours, sans filtre de type : `visit` typerait mal les noeuds MDX, qui
    // n'appartiennent pas a mdast.
    visit(tree, node => {
      const candidate = node as { type?: string; url?: string; attributes?: unknown[] };

      if (candidate.type === "link") {
        const next = resolve(candidate.url);
        if (next !== undefined) candidate.url = next;
        return;
      }

      if (candidate.type !== "mdxJsxFlowElement" && candidate.type !== "mdxJsxTextElement") return;

      for (const attribute of candidate.attributes ?? []) {
        const attr = attribute as { type?: string; name?: string; value?: unknown };
        // `mdxJsxExpressionAttribute` (un `{...spread}`) n'a pas de nom, et une valeur
        // d'attribut peut etre une expression JSX plutot qu'une chaine : dans les deux cas
        // le href n'est pas connu au build, donc on ne touche pas.
        if (attr.type !== "mdxJsxAttribute" || attr.name !== "href") continue;

        const next = resolve(attr.value);
        if (next !== undefined) attr.value = next;
      }
    });
  };
}

function splitHash(href: string): [string, string] {
  const i = href.indexOf("#");
  return i === -1 ? [href, ""] : [href.slice(0, i), href.slice(i)];
}
