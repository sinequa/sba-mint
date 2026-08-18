import { DocsView, preloadDocsPage } from "@/components/docs-view";

// La racine du site, `/`, servie par `docs/index.mdx` — dont le slug est [].
//
// Une route a part entiere, et non le splat de routes/docs.tsx : un splat `*` seul ne
// matche pas le chemin exact `/`. La page etait bien prerendue en HTML, mais sans que
// son loader tourne, donc sans preload — 4,6 Ko de coquille vide au lieu de la page
// d'accueil, et aucune erreur pour le signaler. Les 232 autres pages, elles, etaient
// completes : le defaut ne touchait que la racine, ce qui le rend facile a manquer.
export async function loader() {
  await preloadDocsPage([]);
  return null;
}

export default function Home() {
  return <DocsView slugs={[]} />;
}
