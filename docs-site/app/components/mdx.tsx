import defaultMdxComponents from "fumadocs-ui/mdx";
import type { MDXComponents } from "mdx/types";
import { Mermaid } from "@/components/mdx/mermaid";

// `defaultMdxComponents` fournit deja Callout, Cards/Card et CodeBlockTabs, donc
// les pages n'ont rien a importer pour les utiliser. Mermaid est le seul ajout :
// remarkMdxMermaid injecte un noeud `<Mermaid>` dans l'arbre, et sans cette entree
// le prerender echoue sur « Expected component `Mermaid` to be defined ».
export function getMDXComponents(components?: MDXComponents) {
  return {
    ...defaultMdxComponents,
    Mermaid,
    ...components
  } satisfies MDXComponents;
}

export const useMDXComponents = getMDXComponents;

declare global {
  type MDXProvidedComponents = ReturnType<typeof getMDXComponents>;
}
