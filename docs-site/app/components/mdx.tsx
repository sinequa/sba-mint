import { Accordion, Accordions } from "fumadocs-ui/components/accordion";
import { DynamicCodeBlock } from "fumadocs-ui/components/dynamic-codeblock";
import { File, Files, Folder } from "fumadocs-ui/components/files";
import { InlineTOC } from "fumadocs-ui/components/inline-toc";
import { Step, Steps } from "fumadocs-ui/components/steps";
import { Tab, Tabs } from "fumadocs-ui/components/tabs";
import { TypeTable } from "fumadocs-ui/components/type-table";
import defaultMdxComponents from "fumadocs-ui/mdx";
import type { MDXComponents } from "mdx/types";
import { Mermaid } from "@/components/mdx/mermaid";
// Recopies depuis le paquet de documentation de chaque librairie par scripts/sync-docs.mjs.
import { atomicDocsComponents } from "@/components/docs/atomic/mdx-components";
import { atomicAngularDocsComponents } from "@/components/docs/atomic-angular/mdx-components";
import { galactikDocsComponents } from "@/components/docs/galactik/mdx-components";

// `defaultMdxComponents` fournit deja Callout, Cards/Card et CodeBlockTabs, donc
// les pages n'ont rien a importer pour les utiliser.
//
// Le reste vient du gabarit de page : chaque guide ferme sur des `Cards`, expose ses
// options en `TypeTable` et ses pieges en `Accordions`. Ces deux-la sont la raison de
// cette liste — une table d'options en prose est illisible, et une section de pieges
// depliee rend la page impossible a survoler. `Tabs`, `Steps`, `Files`, `InlineTOC` et
// `DynamicCodeBlock` completent le meme gabarit.
//
// La liste est volontairement celle d'`atomicDocsComponents`, moins ce qui est propre a
// une librairie (`ApiTable`, `FilterPlayground`) et moins le selecteur de langage : Mint
// est une application Angular, elle n'a qu'un langage a montrer. Les exemples
// multi-fichiers passent donc par les onglets de code (`tab="..."` sur des fences
// consecutives), que `remarkCodeTab` cable deja dans le preset.
//
// Deliberement absents : `ImageZoom`, qui exige une feuille de style de plus pour une
// documentation qui n'a presque pas de captures, et `GithubInfo`, qui interroge le reseau
// au rendu — un site exporte statiquement ne peut pas le garder vrai.
//
// Mermaid est le seul ajout hors fumadocs-ui : remarkMdxMermaid injecte un noeud
// `<Mermaid>` dans l'arbre, et sans cette entree le prerender echoue sur « Expected
// component `Mermaid` to be defined ».
export function getMDXComponents(components?: MDXComponents) {
  return {
    ...defaultMdxComponents,
    // Les composants qui voyagent avec le contenu de chaque librairie : leur selecteur de
    // langage (mono-langage pour atomic-angular/galactik, qui masquent le picker),
    // atomic's ApiTable/FilterPlayground, plus les memes composants fumadocs-ui que
    // ci-dessous. Etale avant eux, donc ce fichier reste l'arbitre en cas de collision —
    // et apres les valeurs par defaut, pour qu'il ne puisse pas ecraser Callout ni Cards.
    ...atomicDocsComponents,
    ...atomicAngularDocsComponents,
    ...galactikDocsComponents,
    Accordion,
    Accordions,
    DynamicCodeBlock,
    File,
    Files,
    Folder,
    InlineTOC,
    Mermaid,
    Step,
    Steps,
    Tab,
    Tabs,
    TypeTable,
    ...components
  } satisfies MDXComponents;
}

export const useMDXComponents = getMDXComponents;

declare global {
  type MDXProvidedComponents = ReturnType<typeof getMDXComponents>;
}
