import { createElement } from "react";
import { loader } from "fumadocs-core/source";
import { defineDocs } from "fumadocs-mdx/macro";
import { icons } from "lucide-react";
import { docsContentRoute, docsRoute } from "./shared";

export const docs = defineDocs({
  dir: "content/docs",
  docs: {
    async: true,
    postprocess: {
      includeProcessedMarkdown: true
    }
  }
});

export const source = loader({
  source: docs.toFumadocsSource(),
  baseUrl: docsRoute,

  // `icon` dans un meta.json est une CHAINE, pas un composant : un fichier JSON ne peut
  // pas porter de JSX. C'est ce resolveur qui la convertit, et sans lui les trois onglets
  // du selecteur de documentation sortent sans icone.
  //
  // Un nom inconnu rend `undefined` plutot que de lever : une faute de frappe dans un
  // meta.json ne doit pas casser le build de toute la documentation.
  icon(name) {
    if (!name) return undefined;
    const Icon = icons[name as keyof typeof icons];
    return Icon ? createElement(Icon) : undefined;
  }
});

export function getPageMarkdownUrl(page: (typeof source)["$inferPage"]) {
  const segments = [...page.slugs, "content.md"];

  return {
    segments,
    url: "/" + [page.locale, ...docsContentRoute.split("/"), ...segments].filter(Boolean).join("/")
  };
}

/**
 * Rend un `<Mermaid>` a sa forme markdown : un bloc de code mermaid.
 *
 * lib/remark-mermaid-svg.ts remplace chaque fence par un element portant le SVG rendu, et
 * la serialisation markdown de la page emporte donc ce SVG — 12 Ko echappes en entites la
 * ou il y avait cinq lignes lisibles. Ce n'est pas ce qu'on veut donner a un lecteur qui
 * clique « copier en markdown », ni a un modele : c'est plus lourd et moins utile.
 *
 * D'ou l'attribut `chart`, garde par le plugin pour cet unique usage.
 *
 * Un balayage explicite plutot qu'une expression reguliere, et ce n'est pas de la prudence
 * de principe : les guillemets du SVG voisin sont bien echappes en `&#x22;`, mais PAS ses
 * chevrons. Il contient donc des `<path … />`, et un `[\s\S]*?\/>` non gourmand s'arretait
 * au premier d'entre eux — donc avant l'attribut `chart`, donc sans rien remplacer. Le
 * serialiseur ferme l'element par un `/>` en debut de ligne, ce qui donne une borne sure.
 */
function mermaidBackToFences(markdown: string): string {
  const OPEN = "<Mermaid";
  const CLOSE = "\n/>";

  let out = "";
  let at = 0;

  for (;;) {
    const start = markdown.indexOf(OPEN, at);
    const end = start === -1 ? -1 : markdown.indexOf(CLOSE, start);
    if (start === -1 || end === -1) return out + markdown.slice(at);

    const element = markdown.slice(start, end + CLOSE.length);
    const chart = /\bchart="([^"]*)"/.exec(element)?.[1];

    out += markdown.slice(at, start);
    out +=
      chart === undefined
        ? element
        : [
            "```mermaid",
            chart
              .replace(/&#x([0-9a-f]+);/gi, (_, hex) => String.fromCodePoint(Number.parseInt(hex, 16)))
              .replace(/&lt;/g, "<")
              .replace(/&gt;/g, ">")
              .replace(/&quot;/g, '"')
              // `&amp;` en dernier, sinon il ressusciterait les entites deja converties.
              .replace(/&amp;/g, "&"),
            "```"
          ].join("\n");

    at = end + CLOSE.length;
  }
}

export async function getLLMText(page: (typeof source)["$inferPage"]) {
  const processed = mermaidBackToFences(await page.data.getText("processed"));

  return `# ${page.data.title} (${page.url})

${processed}`;
}
