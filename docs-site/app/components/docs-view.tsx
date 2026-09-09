import { DocsLayout } from "fumadocs-ui/layouts/docs";
import type { LayoutTab } from "fumadocs-ui/layouts/shared";
import { DocsBody, DocsDescription, DocsPage, DocsTitle, MarkdownCopyButton, ViewOptionsPopover } from "fumadocs-ui/layouts/docs/page";
import { docs, getPageMarkdownUrl, source } from "@/lib/source";
import { baseOptions } from "@/lib/layout.shared";
import { gitConfig } from "@/lib/shared";
import { useMDXComponents } from "@/components/mdx";
import { use } from "react";
import NotFound from "@/routes/not-found";

// La vue est ici, et pas dans un fichier de route, parce que DEUX routes la rendent :
// la racine du site et le splat. Voir app/routes.ts pour la raison.

/**
 * Precharge le corps MDX d'une page. A appeler depuis le loader.
 *
 * Sans cela le prerender ne rend pas le contenu : le corps est charge en lazy, `use()`
 * suspend, et le prerender n'attend pas la resolution — la page sort avec une
 * frontiere Suspense vide, 4 Ko de coquille au lieu de son contenu, sans erreur.
 * C'est la reponse documentee par fumadocs-mdx : « call preload() beforehand to render
 * synchronously ».
 */
export async function preloadDocsPage(slugs: string[]) {
  const page = source.getPage(slugs);
  if (!page) throw new Response("Not found", { status: 404 });
  await docs.getPage(page.path)?.preload();
}

function Content({ path, markdownUrl }: { path: string; markdownUrl: string }) {
  const page = docs.getPage(path);
  if (!page) throw new Error(`unknown page: ${path}`);

  const { toc } = use(page.load());
  const Mdx = page.body;

  // PAS de `createRelativeLink` ici, et c'est ce qui empeche le site de planter.
  //
  // Ce composant de fumadocs-ui resout les liens relatifs au rendu, mais il est reserve a
  // Node : « `createRelativeLink` is only supported in Node.js environment ». Dans une SPA
  // prerendue le composant s'hydrate dans le navigateur, donc il leve, et l'ErrorBoundary
  // remplace CHAQUE page par « Oops! An unexpected error occurred. » — alors que le HTML
  // prerendu est parfaitement correct. Aucune verification du markup ne pouvait le voir.
  //
  // Les liens sont donc resolus au build, par lib/remark-doc-links.ts.
  const components = useMDXComponents();

  return (
    <DocsPage toc={toc}>
      <title>{page.title}</title>
      <meta name="description" content={page.description} />
      <DocsTitle>{page.title}</DocsTitle>
      <DocsDescription>{page.description}</DocsDescription>
      <div className="-mt-4 flex flex-row items-center gap-2 border-b pb-6">
        <MarkdownCopyButton markdownUrl={markdownUrl} />
        <ViewOptionsPopover
          markdownUrl={markdownUrl}
          githubUrl={`https://github.com/${gitConfig.user}/${gitConfig.repo}/blob/${gitConfig.branch}/docs/${path}`}
        />
      </div>
      <DocsBody>
        <Mdx components={components} />
      </DocsBody>
    </DocsPage>
  );
}

// Les trois modules, et le seul endroit qui les nomme.
//
// La liste est explicite plutot que deduite du premier segment : celui-ci ne vaut rien du
// tout sur /, une page qui appartient pourtant a Mint. Tout ce qui n'est pas une librairie
// est donc Mint.
const LIBRARY_MODULES: readonly string[] = ["atomic", "atomic-angular", "galactik"];

function moduleOf(slugs: string[]): string {
  const first = slugs[0];
  return first && LIBRARY_MODULES.includes(first) ? first : "mint";
}

// Une couleur par documentation, portee par l'icone de l'onglet.
//
// Les trois modules sont des dossiers `root: true`, donc `getLayoutTabs` en fait les
// entrees du selecteur. `tabMode` n'est pas passe : sa valeur par defaut est justement le
// rendu en liste deroulante en tete de sidebar, celui du site de Fumadocs. Le passer a
// `"top"` remettrait des onglets en haut de page.
//
// La couleur vient d'une variable CSS nommee d'apres le module, definie dans app.css. Le
// nom est derive de l'URL de l'onglet plutot que de son titre : l'URL est stable, le titre
// est de la prose.
/**
 * Les URLs de chaque module, pour dire a fumadocs quel onglet est actif.
 *
 * Sans cela le selecteur de documentation se VIDE sur `/`, ce qui se lit comme une
 * disparition. Reproduction : choisir « Atomic », puis « Mint ».
 *
 * `isLayoutTabActive` teste d'abord `tab.$folder`, et cherche alors une page correspondante
 * dans `$folder.children`. Or `(mint)` declare `pagesIndex`, ce qui sort sa page d'index de
 * `children` pour la porter dans `folder.index` — donc l'URL `/` ne s'y trouve JAMAIS, aucun
 * onglet n'est actif, et `SidebarTabsDropdown` rend son `placeholder`… qu'aucun appelant ne
 * fournit. D'ou un declencheur vide.
 *
 * Atomic n'a pas le probleme pour une seule raison : il liste `"index"` dans ses `pages`,
 * donc son index EST un enfant. C'est cette asymetrie qui a livre la cause.
 *
 * `urls` est la voie prevue pour ce cas — « Detect from a list of urls (when not binded to
 * page tree) » — et retirer `$folder` est sans risque : il n'est lu qu'ici, dans tout
 * fumadocs-ui.
 *
 * Effet de bord souhaitable : l'onglet actif et sa COULEUR derivent desormais de la meme
 * fonction, `moduleOf`. Les deux ne peuvent plus se contredire.
 */
const MODULE_URLS = new Map<string, Set<string>>();

for (const page of source.getPages()) {
  const module = moduleOf(page.slugs);
  let urls = MODULE_URLS.get(module);
  if (!urls) MODULE_URLS.set(module, (urls = new Set()));
  urls.add(page.url);
}


function colorByModule(option: LayoutTab): LayoutTab {
  // "/" pour Mint (groupe de dossier invisible), "/atomic", "/atomic-angular".
  const slug = moduleOf(option.url.split("/").filter(Boolean));

  return {
    ...option,
    $folder: undefined,
    urls: MODULE_URLS.get(slug),
    icon: (
      <div
        className="rounded-lg border p-1.5 md:border-transparent md:bg-transparent md:p-0 [&_svg]:size-full"
        style={{
          color: `var(--module-${slug}-color, var(--color-fd-foreground))`,
          backgroundColor: `color-mix(in oklab, var(--module-${slug}-color, transparent) 10%, transparent)`,
          borderColor: `color-mix(in oklab, var(--module-${slug}-color, transparent) 25%, transparent)`
        }}>
        {option.icon}
      </div>
    )
  };
}

export function DocsView({ slugs }: { slugs: string[] }) {
  const page = source.getPage(slugs);

  // Filet pour le fallback SPA : une URL jamais prerendue arrive ici sans que le
  // loader ait pu renvoyer un 404.
  if (!page) return <NotFound />;

  return (
    <DocsLayout
      {...baseOptions()}
      tree={source.getPageTree()}
      tabs={{ transform: colorByModule }}
      // La classe du module actif recolore toute l'interface, et pas seulement l'icone du
      // selecteur : elle surcharge `--color-fd-primary`, dont fumadocs-ui se sert pour les
      // survols de la sidebar, l'entree active, les liens et la barre du sommaire. Voir
      // app/app.css. C'est le mecanisme du site de Fumadocs, qui pose `.ui` / `.headless`.
      containerProps={{ className: `module-${moduleOf(slugs)}` }}>
      <Content path={page.path} markdownUrl={getPageMarkdownUrl(page).url} />
    </DocsLayout>
  );
}
