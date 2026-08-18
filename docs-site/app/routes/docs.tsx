import type { Route } from "./+types/docs";
import { useParams } from "react-router";
import { DocsView, preloadDocsPage } from "@/components/docs-view";

// Toutes les pages sauf la racine. La vue et le preload sont partages avec
// routes/home.tsx — voir app/routes.ts pour la raison.
//
// LE LOADER NE RENVOIE RIEN, ET C'EST CE QUI DECIDE DE LA TAILLE DU SITE.
//
// Le template officiel en declare un qui renvoie `source.serializePageTree(...)`.
// React Router ecrit alors un fichier `.data` par route prerendue, et l'arbre de
// navigation — le meme pour les 233 pages — se retrouve recopie dans chacun. Mesure
// faite sur ce corpus : 232 fichiers de 45 Ko, soit 10,1 Mo, avec 250 occurrences de
// « atomic-angular » dans le `.data` d'une seule page. C'est, sous un autre nom, le
// poste qui avait fait echouer la tentative sous Next : 607 URLs, 236 Ko par page,
// 547 Mo d'export.
//
// Rien de cela n'a besoin du loader. En mode `ssr: false`, `source` est deja dans le
// graphe client — la collection est generee au build par la macro fumadocs-mdx — donc
// l'arbre est lu depuis un chunk JS partage, charge une fois pour tout le site, et les
// slugs viennent de l'URL. Le loader ne sert qu'au preload, et renvoie null : les
// `.data` restent, puisqu'ils servent la navigation cliente, mais ne portent plus que
// l'enveloppe, quelques dizaines d'octets par page au lieu de 45 Ko.
export async function loader({ params }: Route.LoaderArgs) {
  await preloadDocsPage(slugsOf(params["*"]));
  return null;
}

function slugsOf(splat: string | undefined) {
  return (splat ?? "").split("/").filter(v => v.length > 0);
}

export default function Page() {
  return <DocsView slugs={slugsOf(useParams()["*"])} />;
}
