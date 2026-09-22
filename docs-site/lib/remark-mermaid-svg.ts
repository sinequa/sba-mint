import { visit } from "unist-util-visit";
import { renderMermaidSVG } from "beautiful-mermaid";
import type { Root } from "mdast";

// Rend les diagrammes mermaid EN SVG, AU BUILD, dans le pipeline MDX.
//
// Ce plugin remplace `remarkMdxMermaid` — qui posait un `<Mermaid chart="...">` a rendre
// dans le navigateur — et il remplace du meme coup la dependance `mermaid` tout entiere.
// Chaque fence devient un `<Mermaid svg="...">` dont le SVG est deja calcule.
//
// POURQUOI PAS UN COMPOSANT, comme le fait la documentation d'atomic. Chez elle le rendu
// est un composant serveur Next : le moteur ne quitte jamais le serveur. Ici l'application
// est une SPA (`ssr: false`), donc le code du prerender EST le code qui s'hydrate — un
// composant appelant `renderMermaidSVG` au rendu embarquerait le moteur dans le bundle
// client, ce qui annule le gain. Le faire dans remark le tient au build, ou il doit etre.
//
// CE QUE CELA CHANGE, par rapport au rendu cote client :
//
//   - Le SVG est dans le HTML prerendu : lisible sans JavaScript, indexe par la recherche,
//     imprimable.
//   - Un diagramme casse echoue LE BUILD, en nommant le fichier. Avant, il ne se voyait
//     que dans le navigateur d'un lecteur, ce qui est la definition d'une panne
//     silencieuse.
//   - Les couleurs sont passees en VARIABLES CSS et non resolues, donc un seul SVG suit
//     les deux themes sans JavaScript et sans redessiner. C'etait la raison invoquee pour
//     rendre cote client — elle tombe.
//
// Verifie avant de basculer : les 103 diagrammes des trois modules rendent, y compris les
// 14 `sequenceDiagram` et l'unique `classDiagram`. Le commentaire du `.d.ts` sur
// « flowchart or state diagram » ne concerne que `parseMermaid`, pas ce rendu.

/**
 * Couleurs remises au moteur, qui en fait des variables CSS a l'INTERIEUR du SVG.
 *
 * Passer les tokens de Fumadocs plutot que des couleurs resolues est tout l'interet : le
 * meme fichier suit le theme clair et le theme sombre.
 */
const THEME = {
  bg: "var(--color-fd-card)",
  fg: "var(--color-fd-foreground)",
  // `--color-fd-border` est calibre pour une hairline entre deux grandes surfaces (~1,4:1)
  // et disparait comme connecteur entre deux noeuds. Or les aretes PORTENT l'information,
  // donc elles prennent le token garanti lisible, celui du texte secondaire.
  line: "var(--color-fd-muted-foreground)",
  // Le contour des noeuds recule d'un cran : toujours >= 3:1 sur la page dans les deux
  // themes, mais sans disputer l'attention aux fleches.
  border: "color-mix(in oklab, var(--color-fd-muted-foreground) 70%, var(--color-fd-border))",
  accent: "var(--color-fd-primary)",
  muted: "var(--color-fd-muted-foreground)",
  surface: "var(--color-fd-secondary)",
  font: "inherit",
  transparent: true,
  padding: 8
} as const;

/**
 * Deux corrections a la sortie du moteur, sans lesquelles le SVG est mal cite.
 *
 * 1. LE `@import` GOOGLE FONTS. Le moteur en emet un dans chaque SVG, quelle que soit
 *    l'option `font` — mesure : sans option, avec `inherit`, avec une pile systeme, il est
 *    toujours la, et aucune option ne le desactive. Consequence si on le laisse : chaque
 *    page a diagramme demande une police a fonts.googleapis.com. C'est une requete reseau
 *    par page pour rien, une documentation interne qui appelle Google, et un echec pur sur
 *    un poste sans acces direct a Internet. Avec `font: "inherit"` la famille demandee
 *    s'appelle litteralement « inherit » et n'existe pas : la requete est donc a la fois
 *    indesirable et absurde.
 *
 * 2. LA POLICE CITEE. Le moteur entoure la valeur de guillemets, donc `inherit` sort en
 *    `font-family: 'inherit', system-ui, sans-serif` : un nom de famille invalide, et le
 *    navigateur retombe sur `system-ui`. Cela fonctionne par accident. Deciter le mot-cle
 *    fait ce qu'on voulait vraiment — le texte du diagramme herite de la police de la page.
 */
function normalize(svg: string): string {
  return svg.replace(/@import\s+url\([^)]*\);?/g, "").replace(/font-family:\s*'inherit'[^;}]*/g, "font-family: inherit");
}

export function remarkMermaidSvg() {
  return (tree: Root, file: { path?: string }) => {
    const failures: string[] = [];

    visit(tree, "code", (node: { lang?: string | null; value?: string; position?: { start?: { line?: number } } }, index, parent) => {
      if (node.lang !== "mermaid" || typeof node.value !== "string") return;
      if (!parent || index === undefined) return;

      let svg: string;
      try {
        svg = normalize(renderMermaidSVG(node.value, THEME));
      } catch (error) {
        // On leve plutot que de rendre l'erreur en place, contrairement a atomic.
        // La raison est le regime de build : ici un diagramme casse doit interdire la
        // publication, pas s'afficher en rouge sur une page publiee. Le message nomme le
        // fichier et la ligne, ce que la trace du moteur ne fait pas.
        const line = node.position?.start?.line ?? "?";
        failures.push(`${file.path ?? "?"}:${line} — ${error instanceof Error ? error.message : String(error)}`);
        return;
      }

      // Le SVG voyage en attribut de chaine dans l'arbre : il n'est pas re-analyse, donc
      // ses guillemets et ses accolades n'ont pas a etre echappes a la main.
      parent.children[index] = {
        type: "mdxJsxFlowElement",
        name: "Mermaid",
        attributes: [
          { type: "mdxJsxAttribute", name: "svg", value: svg },
          // La source, gardee pour la sortie markdown de chaque page — celle du bouton
          // « copier » et de l alimentation LLM. Sans elle, ces fichiers ne contiendraient
          // plus qu un SVG echappe la ou il y avait un diagramme lisible : plus lourd et
          // moins utile. getLLMText la restitue en fence. Quelques centaines d octets
          // contre les 12 Ko du SVG, donc le cout est negligeable.
          { type: "mdxJsxAttribute", name: "chart", value: node.value }
        ],
        children: []
      } as never;
    });

    if (failures.length > 0) {
      throw new Error(`${failures.length} diagramme(s) mermaid illisible(s) :\n${failures.join("\n")}`);
    }
  };
}
