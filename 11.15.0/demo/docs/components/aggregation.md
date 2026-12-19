# Aggregation

Aggregation components display faceted search filters: tree navigation, flat list, date ranges, and a filters bar. All read from `AggregationsStore` and `AppStore`.

This page is about what the facets have in common. The flat list has a page of its own, [Aggregation List](/components/aggregation-list), for what only concerns it: the selection and its events, the counts, "Load more", distribution facets, long labels, the search highlight and the keyboard. The tree and the date facets have theirs too: [Aggregation Tree](/components/aggregation-tree), [Aggregation Date](/components/aggregation-date).

## Demo

<demo-aggregation-basic></demo-aggregation-basic>

```html
<filters-bar />

<filter-button name="Authors" column="author" />
<filter-button name="Folders" column="folder" />

<aggregation-tree name="Sources" column="source" [expandedLevel]="1" />
<aggregation-tree name="Folders" column="folder" />
<aggregation-list name="Authors" column="author" />
<aggregation-date name="Modified" column="modified" />
```

```typescript
aggregationsStore = inject(AggregationsStore);
appStore = inject(AppStore);

constructor() {
  this.appStore.update({
    columnMap: {
      modified: { name: 'modified', eType: EngineType.date } as CCColumn
    }
  });
  this.aggregationsStore.update(AGGREGATIONS_MOCK);
}
```

## Height

The scroll area of a list, a tree or a date facet adapts to the height its host is given. There is no built-in cap and no `--scroll-height` variable any more:

- **Bounded host** (`h-*`, or a parent with a definite height): the list area fills the room left under the header and the search box, and scrolls internally. Every value (or folder) stays reachable, even in a container shorter than the content.
- **Capped host** (`max-h-*`): the facet grows with its content up to the cap, then scrolls.
- **Unbounded host**: the facet takes the height of its content.

The bound applies to the whole facet (header and search box included), not only to the list.

### Playground

Pick how the facets are bounded and drag the slider: the facets follow live, and the code below always reflects the current setting. The last row is the generic `<aggregation>`, which follows the same rules.

<demo-aggregation-height-playground></demo-aggregation-height-playground>

### Bounded host, shorter than the content

The list area shrinks and scrolls; the last value / folder stays reachable.

<demo-aggregation-height-short></demo-aggregation-height-short>

```html
<aggregation-list class="h-40" name="Authors" column="author" />
<aggregation-tree class="h-40" name="Folders" column="folder" />
<aggregation-date class="h-40" name="Modified" column="modified" />
```

### Bounded host, taller than the content

The host keeps its height; the list area fills the room under the header.

<demo-aggregation-height-tall></demo-aggregation-height-tall>

```html
<aggregation-list class="h-128" name="Authors" column="author" />
<aggregation-tree class="h-128" name="Folders" column="folder" />
<aggregation-date class="h-128" name="Modified" column="modified" />
```

### Capped host

The facet grows with its content up to the cap, then the list area scrolls.

<demo-aggregation-height-capped></demo-aggregation-height-capped>

```html
<aggregation-list class="max-h-60" name="Authors" column="author" />
<aggregation-tree class="max-h-60" name="Folders" column="folder" />
<aggregation-date class="max-h-60" name="Modified" column="modified" />
```

### Bounded parent

The facet inherits the bound of its container: no class on the facet itself.

<demo-aggregation-height-parent></demo-aggregation-height-parent>

```html
<div class="h-56">
  <aggregation-list name="Authors" column="author" />
</div>
```

### Unbounded host

The facet takes the height of its content.

<demo-aggregation-height-unbounded></demo-aggregation-height-unbounded>

```html
<aggregation-list name="Authors" column="author" />
<aggregation-tree name="Folders" column="folder" />
<aggregation-date name="Modified" column="modified" />
```

### Generic `<aggregation>`

`<aggregation>` picks list, tree or date from the data and follows the same rules.

<demo-aggregation-height-generic></demo-aggregation-height-generic>

```html
<aggregation class="h-60" name="Authors" column="author" />
<aggregation class="h-60" name="Folders" column="folder" />
<aggregation class="h-60" name="Modified" column="modified" />
```

### Migrating from `--scroll-height`

The variable is no longer read: replace `[--scroll-height:20rem]` with a `max-h-*` (or `h-*`) on the facet itself.

## Collapsible

<demo-aggregation-collapsible></demo-aggregation-collapsible>

```html
<!-- Expanded by default -->
<aggregation-tree class="w-[200px]" name="Sources" column="source" [collapsible]="true" />
<aggregation-list class="w-[200px]" name="Authors" column="author" [collapsible]="true" />
<aggregation-date class="w-[280px]" name="Modified" column="modified" [collapsible]="true" />

<!-- Collapsed by default -->
<aggregation-tree class="w-[200px]" name="Sources" column="source" [collapsible]="true" [collapsed]="true" />
<aggregation-list class="w-[200px]" name="Authors" column="author" [collapsible]="true" [collapsed]="true" />
<aggregation-date class="w-[280px]" name="Modified" column="modified" [collapsible]="true" [collapsed]="true" />
```

## Custom range alignment

The **From** / **To** fields of the custom range option sit right after the radio button, side by side when the facet is wide enough and stacked (and aligned with each other) when it is not — they are never pushed to the far right of the row. The range itself is picked in a two-month calendar — see [Aggregation Date](/components/aggregation-date).

<demo-aggregation-custom-range></demo-aggregation-custom-range>

```html
<!-- narrow and wide facets: the custom range fields stay next to the radio -->
<aggregation-date class="w-[280px]" name="Modified" column="modified" />
<aggregation-date class="w-[480px]" name="Modified" column="modified" />
```

## URL synchronization (`syncUrl`)

Applying or clearing a filter **always** updates the store — results refresh and filter badges update either way. With `[syncUrl]="false"`, the **URL is left untouched**: no browser-history entry, not shareable by link, not restored on refresh. Toggle the switch, apply a filter, and watch the two readouts diverge.

<demo-aggregation-sync-url></demo-aggregation-sync-url>

```html
<!-- default: applying a filter pushes it into the URL -->
<aggregation-list name="Authors" column="author" />

<!-- store-only: the filter is applied but the URL is left untouched -->
<aggregation-list name="Authors" column="author" [syncUrl]="false" />
```

## Instant apply on click (`quickFilter`)

With the `quickFilter` feature flag enabled, clicking an item's **label** (not just its checkbox) selects it and immediately applies the filter — no separate "Apply" click needed. Clicking the checkbox itself still only toggles the selection either way. Toggle the flag off and clicking the label just selects, same as the checkbox.

<demo-aggregation-quick-filter></demo-aggregation-quick-filter>

```html
<!-- appStore.general()?.features?.quickFilter — works the same on the list and the tree -->
<aggregation-list name="Authors" column="author" />
<aggregation-tree name="Sources" column="source" [expandedLevel]="1" />
```

```typescript
appStore = inject(AppStore);

constructor() {
  this.appStore.update({ data: { general: { features: { quickFilter: true } } } });
}
```

## Apply on select (`[applyOnSelect]`)

The per-instance counterpart of the `quickFilter` flag, and it covers **every** selection gesture, not just the label: clicking the row, clicking the checkbox, or pressing Space/Enter on the focused item applies the filter straight away.

The two are independent — `applyOnSelect` works with the flag off, and with both on a single click must still apply **once**. The counter below is there to prove it: click a label with both toggles on and it must go up by one, not two.

<demo-aggregation-apply-on-select></demo-aggregation-apply-on-select>

```html
<aggregation-list name="Authors" column="author" [applyOnSelect]="true" />
<aggregation-tree name="Sources" column="source" [applyOnSelect]="true" />
```

Worth knowing: the facet's own search box is **kept** across an apply triggered this way (so several values can be ticked in a row — an explicit Apply still clears it), `Select all` / `Unselect all` still go through the Apply button, and every tick issues a query — hence the `false` default.

## Controlled mode

When you pass `[query]`, `[aggregation]`, or `[selection]`, the component switches to **controlled mode**: it sources everything from the inputs, keeps its own internal state, and never reads nor writes the shared stores or the URL. Changes surface only through `(selectionChange)` (round-trip into `[selection]`) and `(filtersChange)` (a ready-to-use structured `Filter`). Both lists below receive the **same** aggregation object and still keep independent selections. The tree uses `paths` (`"/A/B/*"`), the date uses `option`/`range` and emits **live** at selection time by default — set `emitOn="apply"` to defer the date to an Apply button like list/tree.

<demo-aggregation-controlled></demo-aggregation-controlled>

```html
<!-- controlled: host-owned data + selection; changes surface only via the outputs -->
<aggregation-list
  name="Languages" column="language"
  [aggregation]="languagesAggregation"
  [selection]="selection()"
  [query]="agentQuery"
  (selectionChange)="selection.set($event)"
  (filtersChange)="applyToQuery($event)" />

<!-- tree: selection = { kind: "paths", paths: ["/A/B/*"] } -->
<aggregation-tree
  name="Departments" column="treepath"
  [aggregation]="departmentsTree"
  [selection]="treeSelection()"
  [query]="agentQuery"
  (selectionChange)="treeSelection.set($event)" />

<!-- date: radio list — emits live at selection time by default (no apply click).
     selection = { kind: "option", option } (preset) or { kind: "range", from, to } -->
<aggregation-date
  name="Modified" column="modified"
  [aggregation]="modifiedAggregation"
  [selection]="dateSelection()"
  [query]="agentQuery"
  (selectionChange)="dateSelection.set($event)" />

<!-- emitOn="apply": defer emissions to an Apply button, like list/tree -->
<aggregation-date
  name="Modified" column="modified"
  emitOn="apply"
  [aggregation]="modifiedAggregation"
  [selection]="dateSelection()"
  [query]="agentQuery"
  (selectionChange)="dateSelection.set($event)"
  (filtersChange)="applyToQuery($event)" />
```

```typescript
// filtersChange is a structured Filter (undefined on clear) — pass it straight through
applyToQuery(filters: Filter | undefined) {
  fetchQuery({ ...this.agentQuery, filters });
}
```

## Controlled header label (`display` & `<label>`)

In controlled mode the facet header follows the host-supplied `display` on the `[aggregation]` object — a per-instance, per-language label the raw aggregation _name_ could never provide. Switch the language below: the three headers update live while the aggregation `name` stays untouched. Precedence is **app custom-JSON > host `display` > `name`**; the date uses the `created` column on purpose (absent from the app customJSON, so the host owns its label — `modified` would let the app display win). For custom _markup_ in the header, project a `<label>`: list and tree now relay the slot into `AggregationPanel`, in parity with the date. A projected `<label>` wins over the `display` fallback, and the accessible names of the facet (list, tree, date group, "Search in …") follow it.

<demo-aggregation-header-label></demo-aggregation-header-label>

```html title="display.component.html"
<!-- per-language header label: set `display` on the controlled aggregation object.
     Build it as a computed/field (stable reference) — a new reference reseeds the instance,
     and an inline `{ ...agg, display }` literal also trips the excess-property check. -->
<aggregation-list
  class="w-60 rounded-(--radius-md) border border-(--layer-page-edge) p-2 max-h-[200px]"
  name="Languages" column="language" [searchable]="false" [showFiltersCount]="true"
  [aggregation]="labelledLanguages()"
  [query]="queryList"
  [selection]="listSelection()"
  (selectionChange)="listSelection.set($event)" />
<aggregation-tree
  class="w-60 rounded-(--radius-md) border border-(--layer-page-edge) p-2 max-h-[200px]"
  name="Departments" column="treepath" [searchable]="false" [showFiltersCount]="true"
  [aggregation]="labelledDepartments()"
  [query]="queryTree"
  [selection]="treeSelection()"
  (selectionChange)="treeSelection.set($event)" />
<aggregation-date
  class="w-70 rounded-(--radius-md) border border-(--layer-page-edge) p-2"
  name="Created" column="created"
  [aggregation]="labelledCreated()"
  [query]="queryDate"
  [selection]="dateSelection()"
  (selectionChange)="dateSelection.set($event)" />
```

```html title="projected-label.component.html"
<!-- custom markup: project a <label> — it wins over the display fallback, and the accessible
     names of the facet follow it. Use the plain aggregation objects here. -->
<aggregation-list
  class="w-60 rounded-(--radius-md) border border-(--layer-page-edge) p-2 max-h-[200px]"
  name="Languages" column="language" [searchable]="false"
  [aggregation]="list"
  [query]="queryList"
  [selection]="labelListSelection()"
  (selectionChange)="labelListSelection.set($event)">
  <label class="flex grow items-center gap-1.5 overflow-auto">
    <span class="grid size-4 place-items-center shrink-0 rounded bg-blue-600 text-[10px] font-bold text-white">L</span>
    <span class="font-semibold truncate text-blue-700">Languages (custom)</span>
  </label>
</aggregation-list>
<aggregation-tree
  class="w-60 rounded-(--radius-md) border border-(--layer-page-edge) p-2 max-h-[200px]"
  name="Departments" column="treepath" [searchable]="false"
  [aggregation]="tree"
  [query]="queryTree"
  [selection]="labelTreeSelection()"
  (selectionChange)="labelTreeSelection.set($event)">
  <label class="flex grow items-center gap-1.5 overflow-auto">
    <span class="grid size-4 place-items-center shrink-0 rounded bg-purple-600 text-[10px] font-bold text-white">D</span>
    <span class="font-semibold truncate text-purple-700">Departments (custom)</span>
  </label>
</aggregation-tree>
<aggregation-date
  class="w-70 rounded-(--radius-md) border border-(--layer-page-edge) p-2"
  name="Created" column="created"
  [aggregation]="created"
  [query]="queryDate"
  [selection]="labelDateSelection()"
  (selectionChange)="labelDateSelection.set($event)">
  <label class="flex grow items-center gap-1.5 overflow-auto">
    <span class="grid size-4 place-items-center shrink-0 rounded bg-amber-600 text-[10px] font-bold text-white">C</span>
    <span class="font-semibold truncate text-amber-700">Created (custom)</span>
  </label>
</aggregation-date>
```

```typescript title="header-label.component.ts"
// from the aggregations.ts tab
readonly list = CONTROLLED_LIST;
readonly tree = CONTROLLED_TREE;
readonly created = CONTROLLED_CREATED;

readonly lang = signal<"en" | "fr" | "de">("fr");
private readonly labels = {
  Languages: { en: "Languages", fr: "Langues", de: "Sprachen" },
  Departments: { en: "Departments", fr: "Départements", de: "Abteilungen" },
  Created: { en: "Created date", fr: "Date de création", de: "Erstellungsdatum" }
};

// stable, typed, and reseeds only when the language actually changes
readonly labelledLanguages = computed(() => ({ ...this.list, display: this.labels.Languages[this.lang()] }));
readonly labelledDepartments = computed(() => ({ ...this.tree, display: this.labels.Departments[this.lang()] }));
readonly labelledCreated = computed(() => ({ ...this.created, display: this.labels.Created[this.lang()] }));

readonly queryList: Query = { name: "agent-query-header-list", text: "" };
readonly queryTree: Query = { name: "agent-query-header-tree", text: "" };
readonly queryDate: Query = { name: "agent-query-header-date", text: "" };

readonly listSelection = signal<AggregationSelection>({ kind: "values", values: [] });
readonly treeSelection = signal<AggregationSelection>({ kind: "paths", paths: [] });
readonly dateSelection = signal<AggregationSelection>({ kind: "range" });
// same shapes for labelListSelection, labelTreeSelection and labelDateSelection
```

```typescript title="aggregations.ts"
// the host-owned aggregation objects, minimal: name, column, isTree and the items (no `display`, the component adds it)
import type { Aggregation } from "@sinequa/atomic";

export const CONTROLLED_LIST: Aggregation = {
  name: "Languages",
  column: "language",
  isTree: false,
  items: [
    { value: "en", display: "English", count: 540 },
    { value: "fr", display: "French", count: 320 },
    { value: "de", display: "German", count: 180 }
  ]
};
// tree: `$path` and `$level` on every node, `hasChildren` and nested `items`
export const CONTROLLED_TREE: Aggregation = {
  name: "Departments",
  column: "treepath",
  isTree: true,
  items: [
    {
      display: "Engineering", value: "engineering", $path: "Engineering", count: 240, hasChildren: true, $level: 1,
      items: [
        { display: "Frontend", value: "frontend", $path: "Engineering/Frontend", count: 120, hasChildren: false, $level: 2, items: [] },
        { display: "Backend", value: "backend", $path: "Engineering/Backend", count: 95, hasChildren: false, $level: 2, items: [] }
      ]
    },
    { display: "Legal", value: "legal", $path: "Legal", count: 40, hasChildren: false, $level: 1, items: [] }
  ]
};
// date: preset options (the custom range is always offered on top of them)
export const CONTROLLED_CREATED: Aggregation = {
  name: "Created",
  column: "created",
  isTree: false,
  items: [
    { display: "Today", value: "today", count: 12 },
    { display: "This week", value: "this-week", count: 87 },
    { display: "This month", value: "this-month", count: 342 }
  ]
};
```

## Header label override (`displayName`)

`displayName` sets the header label of one facet, as you give it. It wins over the filters customization JSON (`display`) and over the `name` fallback. It is **not translated**: the text shows as is, with no Transloco or `syslang` lookup. Without `displayName`, the facet behaves as before.

`<aggregation>` hands it to the list, tree or date facet it renders as the header label, so the same rules apply as for a projected `<label>`: the facet icon is replaced along with the title, and the accessible names follow the label. The list, the tree and the date radio group are named by the header (`aria-labelledby`), and the "Search in …" texts of the magnifier and of the search field use its text. That holds for any projected `<label>` on `<aggregation-list>`, `<aggregation-tree>` and `<aggregation-date>`, headless facets included (the label is then kept hidden to name the body). A projected `<label>` on those facets wins over `displayName`; to customize a header, project a `<label>`. `<aggregation>` itself projects no `<label>`: use `displayName` there for a plain text, and for custom markup use `<aggregation-list>`, `<aggregation-tree>` or `<aggregation-date>` directly.

<demo-aggregation-display-name></demo-aggregation-display-name>

```html
<aggregation name="Authors" column="author" displayName="Written by" />
<aggregation name="Folders" column="folder" displayName="Shared drives" />
<aggregation name="Modified" column="modified" displayName="Last edited" />
```

## Items without a `display`

Some aggregations, such as the languages, serve items that only carry a `value` (`en`, `fr`) and no `display`. The filter button labels the selection with the first value, like any other filter: select one language and it reads `en`, select a second one and it reads `en +1` — not the aggregation name (`Languages +1`).

<demo-aggregation-no-display></demo-aggregation-no-display>

```html
<filter-button name="Languages" column="language" />
<aggregation-list name="Languages" column="language" />
```

```typescript
// items carry a value only — no `display`
const languages: Aggregation = {
  name: "Languages",
  column: "language",
  isTree: false,
  items: [{ value: "en", count: 540 }, { value: "fr", count: 320 }, { value: "de", count: 180 }]
};
```

## Custom item template (`aggregationItem`)

Project an `<ng-template aggregationItem>` to own the item's **content/label** region. The component keeps the checkbox, click-to-select, count, virtualization and — for the tree — the chevron, indentation and children recursion. The typed context exposes `item`, `name`, `count`, `selected`, `field`, `searchText` (plus `level` / `expanded` / `hasChildren` for the tree). The same directive works on the `<Aggregation>` wrapper (relayed to the active sub-component).

<demo-aggregation-item-template></demo-aggregation-item-template>

```html
<aggregation-list name="Authors" column="author">
  <ng-template aggregationItem let-item let-name="name" let-count="count" let-selected="selected">
    <span class="dot" [class]="selected ? 'on' : 'off'"></span>
    <span class="grow" [class.font-semibold]="selected">{{ name }}</span>
    <span class="badge">{{ count }}</span>
  </ng-template>
</aggregation-list>

<!-- tree: same directive, context adds level / expanded / hasChildren -->
<aggregation-tree name="Sources" column="source" expandedLevel="2">
  <ng-template aggregationItem let-node let-name="name" let-level="level" let-hasChildren="hasChildren">
    <span class="grow">{{ name }}</span>
    @if (hasChildren) { <span>L{{ level }}</span> }
  </ng-template>
</aggregation-tree>

<!-- also works on the <Aggregation> wrapper (relayed to the active sub-component) -->
<Aggregation name="Authors" column="author">
  <ng-template aggregationItem let-name="name" let-count="count">…</ng-template>
</Aggregation>
```

## Announcing a state on a row (`[itemDescription]`)

Each row carries an `aria-label` (its name), and that label replaces whatever the row renders in its accessible name: a "not applied yet" mark drawn inside an `aggregationItem` template, `sr-only` included, is never read by a screen reader. `itemDescription` takes a callback `(item, { selected, level? }) => string | null | undefined`; a non-empty result is exposed through `aria-describedby` on the row (the `option` of a list, the `treeitem` of a tree) and announced after its name. Signals read by the callback are tracked. It does not apply to the date variant.

In controlled mode the facet keeps its ticks to itself until **Apply**: the host's `selection` is the _applied_ set, so a checked row outside it is pending. Tick a row without applying and inspect its `aria-describedby` (or listen with a screen reader).

<demo-aggregation-item-description-list></demo-aggregation-item-description-list>

```typescript
protected readonly describe: AggregationItemDescription = (item, { selected }) => {
  const applied = this.selection();
  const isApplied = applied.kind === "values" && applied.values.includes(String(item.value));
  return selected && !isApplied ? "Selected, not applied yet" : null;
};
```

```html
<aggregation-list
  name="Languages" column="language"
  [aggregation]="list"
  [query]="query"
  [selection]="selection()"
  [itemDescription]="describe"
  (selectionChange)="selection.set($event)" />
```

On a tree the callback also receives the node's `level`:

<demo-aggregation-item-description-tree></demo-aggregation-item-description-tree>

```typescript
protected readonly describe: AggregationItemDescription = (item, { selected, level }) => {
  const applied = this.selection();
  const path = `/${(item as { $path?: string }).$path}/*`;
  const isApplied = applied.kind === "paths" && applied.paths.includes(path);
  return selected && !isApplied ? `Level ${level}, selected, not applied yet` : null;
};
```

```html
<aggregation-tree
  name="Departments" column="treepath" expandedLevel="2" [searchable]="false"
  [aggregation]="tree"
  [query]="query"
  [selection]="selection()"
  [itemDescription]="describe"
  (selectionChange)="selection.set($event)" />
```

## Hiding the checkbox (`[showCheckbox]="false"`)

With `[showCheckbox]="false"` the per-item checkbox is not rendered. Selection still toggles on row click — convey it yourself from the `selected` context. Works on the list, the tree (chevron/indentation kept) and the `<Aggregation>` wrapper.

<demo-aggregation-no-checkbox></demo-aggregation-no-checkbox>

```html
<aggregation-list name="Authors" column="author" [showCheckbox]="false">
  <ng-template aggregationItem let-name="name" let-count="count" let-selected="selected">
    <span [class.font-semibold]="selected">{{ selected ? '✓ ' : '' }}{{ name }}</span>
    <span class="ml-auto">{{ count }}</span>
  </ng-template>
</aggregation-list>
```

## Empty and missing aggregations

A **missing** aggregation — no entry in the store, a misconfiguration — always **removes itself from the layout** (`display: none`), unconditionally. An aggregation that **resolves to zero items** is a different, legitimate state: it keeps a dimmed, non-expandable header by default, and only vanishes when you opt in with `hideWhenEmpty`. Toggle the switches: with `hideWhenEmpty` on, the "Languages" facet in the first column also vanishes when served zero items, and "Authors" slides up with **no phantom gap** left behind (the column is a `flex flex-col gap-2`).

Two exemptions keep a facet the user can still act on regardless of `hideWhenEmpty`: a **date** aggregation with no bucket, whose custom range stays usable (a date facet has no "resolved but empty" state at all, so `hideWhenEmpty` has no effect on it), and any facet carrying an **applied filter** — it matters for trees, whose applied paths are not merged back into their items.

<demo-aggregation-hide-empty></demo-aggregation-hide-empty>

```html
<!-- hidden with hideWhenEmpty; dimmed header without -->
<aggregation-list name="Languages" column="language" [aggregation]="{ items: [] }" [hideWhenEmpty]="true" />

<!-- always hidden: no such aggregation in the store, hideWhenEmpty or not -->
<aggregation-list name="DoesNotExist" column="nope" />

<!-- visible: a date facet keeps its custom range without a single bucket -->
<aggregation-date name="Modified" column="modified" [aggregation]="{ items: [] }" />

<!-- visible: a filtered tree, even with zero nodes, hideWhenEmpty or not -->
<aggregation-tree name="Departments" column="treepath"
  [aggregation]="{ isTree: true, items: [] }"
  [selection]="{ kind: 'paths', paths: ['/Engineering/*'] }"
  [hideWhenEmpty]="true" />
```

## The list on its own

Some behaviours only concern the flat list, and are on the [Aggregation List](/components/aggregation-list) page: "Load more" (in the default mode, in controlled mode and in a `FilterButton` popover), distribution facets, long labels, re-applying the search highlight, and disabled items with the keyboard navigation of the list.
