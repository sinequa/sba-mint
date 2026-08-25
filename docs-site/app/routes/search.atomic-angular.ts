import { createModuleSearch } from "@/lib/search-index";

// Une route par module. Voir app/lib/search-index.ts pour le plafond qui impose ce
// decoupage, et app/components/search.tsx pour la recomposition cote navigateur.
const server = createModuleSearch("atomic-angular");

export async function loader() {
  return server.staticGET();
}
