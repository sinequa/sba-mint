import { useTheme } from "next-themes";
import { use, useEffect, useId, useState } from "react";

// Repris du site Fumadocs de sba-atomic-angular, ou il tourne deja sur 39 pages.
// Deux differences avec l'original : pas de directive 'use client' (inutile hors
// Next) et le commentaire biome-ignore, remplace par une explication.
//
// `useTheme` vient de next-themes malgre l'absence de Next : c'est la
// bibliotheque que le RootProvider de fumadocs-ui utilise pour le mode sombre,
// dans toutes ses variantes de framework.
//
// `mermaid` reste en import dynamique : la bibliotheque pese plus lourd que tout
// le reste du bundle, et 94 des 233 pages seulement en ont besoin.
export function Mermaid({ chart }: { chart: string }) {
  const [mounted, setMounted] = useState(false);

  // Le rendu de mermaid depend du DOM et du theme resolu : le faire au prerender
  // produirait un SVG au mauvais theme, fige dans le HTML.
  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) return null;
  return <MermaidContent chart={chart} />;
}

const cache = new Map<string, Promise<unknown>>();

function cachePromise<T>(key: string, setPromise: () => Promise<T>): Promise<T> {
  const cached = cache.get(key);
  if (cached) return cached as Promise<T>;

  const promise = setPromise();
  cache.set(key, promise);
  return promise;
}

function MermaidContent({ chart }: { chart: string }) {
  const id = useId();
  const { resolvedTheme } = useTheme();
  const { default: mermaid } = use(cachePromise("mermaid", () => import("mermaid")));

  mermaid.initialize({
    startOnLoad: false,
    securityLevel: "loose",
    fontFamily: "inherit",
    themeCSS: "margin: 1.5rem auto 0;",
    theme: resolvedTheme === "dark" ? "dark" : "default"
  });

  // Le diagramme est passe a mermaid TEL QUEL, sans reecrire les `\n`.
  //
  // L'implementation de reference fait ici `chart.replaceAll("\\n", "\n")`, et c'est
  // destructeur : `\n` est la syntaxe mermaid du retour a la ligne DANS une etiquette.
  // `id1(("SelectionStore\n{article}"))` devenait un noeud coupe en deux. Les vrais
  // retours a la ligne du diagramme, eux, arrivent deja comme tels.
  //
  // L'echec est RATTRAPE, et ce n'est pas de la prudence de principe : sans cela une
  // erreur de mermaid remonte jusqu'a l'ErrorBoundary de root.tsx et remplace toute la
  // page par « Oops! An unexpected error occurred. » — le lecteur perd le texte a cause
  // d'un schema. Le diagramme degrade en sa propre source, qui reste lisible.
  const result = use(
    cachePromise(`${chart}-${resolvedTheme}`, () =>
      mermaid.render(id, chart).then(
        rendered => ({ ok: true as const, ...rendered }),
        (error: unknown) => ({ ok: false as const, message: error instanceof Error ? error.message : String(error) })
      )
    )
  );

  if (!result.ok) {
    return (
      <figure className="fd-mermaid-failed my-6">
        <figcaption className="text-fd-muted-foreground mb-2 text-sm">Diagram could not be rendered ({result.message}). Its source follows.</figcaption>
        <pre className="overflow-x-auto">
          <code>{chart}</code>
        </pre>
      </figure>
    );
  }

  const { svg, bindFunctions } = result;

  return (
    <div
      ref={container => {
        if (container) bindFunctions?.(container);
      }}
      // Le SVG vient de mermaid, a partir de diagrammes ecrits dans notre propre
      // documentation : la source est de confiance.
      dangerouslySetInnerHTML={{ __html: svg }}
    />
  );
}
