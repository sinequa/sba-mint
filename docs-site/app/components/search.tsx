"use client";
import {
  SearchDialog,
  SearchDialogClose,
  SearchDialogContent,
  SearchDialogHeader,
  SearchDialogIcon,
  SearchDialogInput,
  SearchDialogList,
  SearchDialogOverlay,
  type SharedProps
} from "fumadocs-ui/components/dialog/search";
import { useDocsSearch } from "fumadocs-core/search/client";
import { staticClient } from "fumadocs-core/search/client/orama-static";
import type { SearchClient } from "fumadocs-core/search/client";
import type { SortedResult } from "fumadocs-core/search";
import { useI18n } from "fumadocs-ui/contexts/i18n";
import { useMemo } from "react";

// Le dialogue interroge TROIS index, un par documentation, et recompose lui-meme la
// liste. Le decoupage est impose par un plafond de taille par route ressource : voir
// l'en-tete de app/lib/search-index.ts, qui porte la mesure et le raisonnement.
//
// `useDocsSearch` ne prend qu'un client, mais le contrat d'un client est minuscule —
// `{ deps, search(query) }` — donc trois clients s'enveloppent sans rien reimplementer
// du moteur.

const MODULES = ["mint", "atomic", "atomic-angular", "galactik"] as const;

/** Le prefixe de deploiement, cote navigateur. Vite le fournit ; il vaut "/" en local. */
const BASE = import.meta.env.BASE_URL ?? "/";

/**
 * Decoupe une liste de resultats en groupes de page.
 *
 * `searchAdvanced` rend une liste PLATE ou chaque entree `type: "page"` ouvre un groupe,
 * suivie de ses fragments correspondants. Entrelacer element par element melangerait donc
 * les fragments d'une page avec le titre d'une autre. On entrelace des groupes.
 */
function groupByPage(results: SortedResult[]): SortedResult[][] {
  const groups: SortedResult[][] = [];

  for (const result of results) {
    if (result.type === "page" || groups.length === 0) groups.push([result]);
    else groups[groups.length - 1].push(result);
  }

  return groups;
}

/**
 * Entrelace les groupes des trois modules par rang.
 *
 * C'est le compromis assume du decoupage : `searchAdvanced` ne rend AUCUN score — il jette
 * la pertinence avant de retourner —, donc refusionner par pertinence est impossible sans
 * reimplementer la recherche. Le rang est ce qui reste.
 *
 * Prendre le meilleur de chaque module, puis le deuxieme de chaque, etc. garantit que la
 * meilleure reponse de chaque documentation est visible sans faire defiler, ce qui sur un
 * site a trois paquets est defendable en soi. Ce n'est pas l'ordre qu'un index unique
 * aurait produit, et il ne faut pas le presenter comme tel.
 */
function interleave(lists: SortedResult[][]): SortedResult[] {
  const groups = lists.map(groupByPage);
  const merged: SortedResult[] = [];

  for (let rank = 0; rank < Math.max(...groups.map(g => g.length), 0); rank++) {
    for (const list of groups) {
      const group = list[rank];
      if (group) merged.push(...group);
    }
  }

  return merged;
}

export default function DefaultSearchDialog(props: SharedProps) {
  const { locale } = useI18n();

  // Memoise sur la locale : `staticClient` met en cache la base chargee par URL, mais
  // recreer les trois objets a chaque rendu ferait repartir le hook `useDocsSearch` a
  // chaque fois, son tableau de dependances portant le client.
  const client = useMemo<SearchClient>(() => {
    const clients = MODULES.map(module =>
      staticClient({ from: `${BASE.replace(/\/$/, "")}/api/search/${module}`, locale })
    );

    return {
      deps: [locale],
      async search(query: string) {
        // Les trois requetes en parallele. Un index qui echoue a se charger ne doit pas
        // priver le lecteur des deux autres : `staticClient` leve sur une reponse non ok,
        // donc on isole chaque promesse.
        const settled = await Promise.allSettled(clients.map(c => c.search(query)));

        const lists = settled.map(outcome => {
          if (outcome.status === "fulfilled") return outcome.value;
          console.error("[search] un index n'a pas pu etre interroge", outcome.reason);
          return [];
        });

        return interleave(lists);
      }
    };
  }, [locale]);

  const { search, setSearch, query } = useDocsSearch({ client });

  return (
    <SearchDialog search={search} onSearchChange={setSearch} isLoading={query.isLoading} {...props}>
      <SearchDialogOverlay />
      <SearchDialogContent>
        <SearchDialogHeader>
          <SearchDialogIcon />
          <SearchDialogInput />
          <SearchDialogClose />
        </SearchDialogHeader>
        <SearchDialogList items={query.data !== "empty" ? query.data : null} />
      </SearchDialogContent>
    </SearchDialog>
  );
}
