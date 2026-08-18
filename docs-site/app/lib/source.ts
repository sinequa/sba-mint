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

export async function getLLMText(page: (typeof source)["$inferPage"]) {
  const processed = await page.data.getText("processed");

  return `# ${page.data.title} (${page.url})

${processed}`;
}
