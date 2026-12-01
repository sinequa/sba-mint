import { inject } from "@angular/core";
import { Aggregation, flattenLegacyFilterValues, Query, TreeAggregation, TreeAggregationNode, warn } from "@sinequa/atomic";
import { AggregationsService, QueryParamsStore } from "@sinequa/atomic-angular";
import { firstValueFrom } from "rxjs";

/**
 * ES-33174: lazily loads the ancestors of the tree nodes selected by the active filters, so the
 * filter tree shows *where* the filter is applied instead of staying collapsed.
 *
 * Why this is needed: a tree aggregation (e.g. `treepath`) is lazy — the server only returns its
 * first level(s). When a deep filter like `/Sharepoint/MySite/MyDocLib/*` is carried over to a page
 * whose aggregations come from an unfiltered query (the assistant page's first-page query), the
 * selected node is simply not in the loaded tree. atomic-angular's `enrichAggregation()` already
 * marks the selected node and opens its parents (`selectNode` + `openParentNodes`), but only for
 * nodes that are present — so nothing gets expanded.
 *
 * This fills the gap: for every selected path, the chain of ancestors is fetched with the same
 * "open" query a user click would send (shallowest first, a node only exists once its parent is
 * loaded). Only the branch leading to the selection is loaded — never the whole tree — which keeps
 * it cheap on high-cardinality trees (one request per ancestor level, deduplicated across paths).
 * Every loaded ancestor is flagged `$opened`; the selected node itself stays collapsed. Selection
 * marking and parent opening are then left to `enrichAggregation()` when the store is updated.
 *
 * Returns a function that mutates the given aggregations in place and resolves to `true` when at
 * least one node was loaded/opened (i.e. the caller should push the aggregations to the store again).
 */
export function injectExpandSelectedTreePaths() {
  const aggregationsService = inject(AggregationsService);
  const queryParamsStore = inject(QueryParamsStore);

  return async function expandSelectedTreePaths(aggregations: Aggregation[] | undefined, query: Partial<Query>): Promise<boolean> {
    let changed = false;

    for (const aggregation of aggregations ?? []) {
      if (!aggregation.isTree || !aggregation.items?.length) continue;
      const tree = aggregation as TreeAggregation;

      const filter = queryParamsStore.getFilter({ field: tree.column, name: tree.name });
      if (!filter) continue;

      for (const path of ancestorPaths(flattenLegacyFilterValues([filter]))) {
        const node = findNodeByPath(tree.items, path);
        // Not loaded (beyond the aggregation's item count, or a stale filter): its descendants
        // cannot be reached either — skip, the deeper paths will be skipped the same way.
        if (!node) continue;

        if (node.items?.length) {
          if (!node.$opened) {
            node.$opened = true;
            changed = true;
          }
          continue;
        }

        if (!node.hasChildren) continue;

        try {
          // Same "open" query the tree component sends on a user click, run guard-free (plain
          // fetchQuery) so it never publishes into QueryService's app-wide result signal.
          await firstValueFrom(aggregationsService.open(query, tree, node, { guardFree: true }));
          // `open()` swaps the node for the freshly loaded one (flagged `$opened`) in place.
          changed = true;
        } catch (err) {
          warn(`Could not expand the "${tree.name}" filter tree to "${path}":`, err);
          break;
        }
      }
    }

    return changed;
  };
}

/**
 * The `$path` of every strict ancestor of the selected tree values (`"/A/B/C/*"` → `"A"`, `"A/B"`),
 * deduplicated and sorted shallowest first. Values that are not tree paths are ignored.
 */
export function ancestorPaths(values: string[]): string[] {
  const paths = new Set<string>();
  for (const value of values) {
    if (typeof value !== "string" || !value.startsWith("/") || !value.endsWith("/*")) continue;
    const segments = value.slice(1, -2).split("/").filter(Boolean);
    for (let i = 1; i < segments.length; i++) {
      paths.add(segments.slice(0, i).join("/"));
    }
  }
  return [...paths].sort((a, b) => a.split("/").length - b.split("/").length);
}

function findNodeByPath(items: TreeAggregationNode[] | undefined, path: string): TreeAggregationNode | undefined {
  for (const item of items ?? []) {
    if (item.$path === path) return item;
    // Only descend into the matching branch: `$path` is the `/`-joined chain of values.
    if (item.items?.length && item.$path && path.startsWith(`${item.$path}/`)) {
      const found = findNodeByPath(item.items, path);
      if (found) return found;
    }
  }
  return undefined;
}
