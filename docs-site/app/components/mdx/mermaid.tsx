// Le diagramme est deja un SVG quand il arrive ici : lib/remark-mermaid-svg.ts l'a rendu
// au build. Ce composant n'a donc plus qu'a le poser dans le document.
//
// C'est tout l'interet de faire le rendu dans remark plutot que dans un composant : le
// moteur ne part pas au navigateur, et ce fichier n'importe plus ni `mermaid`, ni
// `next-themes`, ni `use`. Il ne reste aucun etat, donc aucune hydratation a rater.
//
// `chart` porte la source mermaid. Elle n'est pas rendue ici : elle existe pour la sortie
// markdown de la page — celle du bouton « copier » et de l'alimentation LLM — ou
// `getLLMText` la restitue en bloc de code. Declaree pour dire qu'elle est attendue, et
// ignoree sciemment.
export function Mermaid({ svg }: { svg: string; chart?: string }) {
  return (
    <div
      // Un diagramme large defile dans sa propre boite plutot que d'elargir la page.
      className="my-6 overflow-x-auto [&>svg]:mx-auto [&>svg]:h-auto [&>svg]:max-w-full"
      // Le SVG vient de notre propre contenu, rendu par notre propre build.
      dangerouslySetInnerHTML={{ __html: svg }}
    />
  );
}
