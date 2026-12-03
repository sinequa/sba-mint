# Complete screen example

A real screen that assembles fifteen Galactik components and uses tokens for everything else: a collapsible `Sidebar`, a search field (`SearchInput`), a quick filter (`ToggleGroup`), a list of cards (`RowFeed`) with `Tag`, `Avatar`, an actions `Menu` and a `Tooltip`, a composed empty state, and a filters panel (`Sheet`) with `SelectMenu`, `Checkbox` and `Switch`.

**Checked on 2026-11-01**: this code compiles (AOT build of the Angular 22 demo application, templates type-checked) and every token it uses exists in `assets/galactik-tokens.css`. Take it as the model of what a generated interface looks like: everything interactive is a Galactik component, and the layout is Tailwind written in tokens.

## Contents

- What to notice
- The code

## What to notice

- **Page**: `bg-(--layer-page-layer) text-(--layer-page-font)` on the host; it switches to dark by itself.
- **Heading**: `text-(length:--size-3xl) font-(--weight-semibold) text-(--font-primary-dark)`.
- **Spacing**: everything in `--spacing-*`; the row card uses `p-(--spacing-md)` and `gap-(--spacing-md)`.
- **Secondary text**: `text-(length:--size-sm) text-(--font-neutral-muted)`.
- **Status**: no hand-picked colour, a `Tag` with `scheme="success"` or `"warning"`.
- **Icon in a slot**: `size-(--icon-xl)`, colour from a token (`text-(--font-primary-muted)`).
- **Empty state**: a tile `bg-(--bg-primary-lighter)` with `rounded-(--radius-md)`, inside a frame `border-(--layer-page-edge) rounded-(--radius-lg)`. For a richer one, see "Empty state" in `composition-patterns.md`.
- **Icon-only buttons**: `variant="tertiary" [iconOnly]="true"` with an `aria-label` (and a `tooltip`).
- **Landmarks and names**: `<Sidebar [aria-label]>` as a binding, `<nav sidebarContent aria-label>`, `aria-current="page"` on the current item, `ariaLabel` on the `RowFeed`, `fieldLabel` on the `SelectMenu`, `aria-labelledby` on the `Switch`.
- **Sheet**: a `DialogTitle` in the `SheetHeader`, a translated `closeLabel`, and a `SheetFooter` with cancel (`secondary`) then apply (`primary`).
- **Mobile**: this example has no second `sidebarTrigger` outside the `Sidebar`; a real app needs one (see "Sidebar" in `components-navigation-display.md`).

## The code

```ts
import { ChangeDetectionStrategy, Component, computed, signal } from "@angular/core";
import {
  AvatarComponent,
  AvatarFallbackComponent,
  BadgeComponent,
  ButtonComponent,
  CheckboxComponent,
  EllipsisVerticalIcon,
  FileTextIcon,
  FilterIcon,
  FolderIcon,
  HouseIcon,
  InboxIcon,
  MenuComponent,
  MenuContentComponent,
  MenuItemComponent,
  MenuTriggerDirective,
  PanelLeftIcon,
  PlusIcon,
  SearchInputComponent,
  SelectComponent,
  SheetBodyComponent,
  SheetComponent,
  SheetFooterComponent,
  SheetHeaderComponent,
  DialogTitleComponent,
  SidebarComponent,
  SidebarContentDirective,
  SidebarGroupDirective,
  SidebarGroupLabelDirective,
  SidebarHeaderDirective,
  SidebarItemDirective,
  SidebarItemLabelDirective,
  SidebarTriggerDirective,
  SwitchComponent,
  TagComponent,
  ToggleGroupComponent,
  ToggleItemComponent,
  TooltipDirective,
  CheckIcon,
  RowFeedComponent
} from "@sinequa/galactik";

interface Doc {
  id: string;
  title: string;
  kind: "report" | "contract";
  status: "published" | "draft";
  owner: string;
}

const DOCS: Doc[] = [
  { id: "1", title: "Q3 report", kind: "report", status: "published", owner: "JD" },
  { id: "2", title: "Supplier contract", kind: "contract", status: "draft", owner: "AM" }
];

@Component({
  selector: "documents-page",
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [
    AvatarComponent,
    AvatarFallbackComponent,
    BadgeComponent,
    ButtonComponent,
    CheckboxComponent,
    CheckIcon,
    DialogTitleComponent,
    EllipsisVerticalIcon,
    FileTextIcon,
    FilterIcon,
    FolderIcon,
    HouseIcon,
    InboxIcon,
    MenuComponent,
    MenuContentComponent,
    MenuItemComponent,
    MenuTriggerDirective,
    PanelLeftIcon,
    PlusIcon,
    RowFeedComponent,
    SearchInputComponent,
    SelectComponent,
    SheetBodyComponent,
    SheetComponent,
    SheetFooterComponent,
    SheetHeaderComponent,
    SidebarComponent,
    SidebarContentDirective,
    SidebarGroupDirective,
    SidebarGroupLabelDirective,
    SidebarHeaderDirective,
    SidebarItemDirective,
    SidebarItemLabelDirective,
    SidebarTriggerDirective,
    SwitchComponent,
    TagComponent,
    ToggleGroupComponent,
    ToggleItemComponent,
    TooltipDirective
  ],
  host: { class: "flex h-dvh bg-(--layer-page-layer) text-(--layer-page-font)" },
  template: `
    <Sidebar [(collapsed)]="collapsed" [aria-label]="'Main navigation'">
      <div sidebarHeader class="flex-row items-center justify-between">
        <span class="truncate font-(--weight-semibold) group-data-[collapsed=true]:sr-only">Documents</span>
        <button sidebarTrigger type="button" variant="tertiary" [iconOnly]="true" size="sm" [aria-label]="collapsed() ? 'Expand the navigation' : 'Collapse the navigation'">
          <PanelLeftIcon />
        </button>
      </div>
      <nav sidebarContent aria-label="Main navigation">
        <div sidebarGroup>
          <span sidebarGroupLabel>Library</span>
          <a sidebarItem href="#" aria-current="page" (click)="$event.preventDefault()"><HouseIcon /><span sidebarItemLabel>All documents</span></a>
          <a sidebarItem href="#" (click)="$event.preventDefault()"><FolderIcon /><span sidebarItemLabel>Folders</span></a>
          <a sidebarItem href="#" (click)="$event.preventDefault()"><InboxIcon /><span sidebarItemLabel>Inbox</span><badge size="xs">3</badge></a>
        </div>
      </nav>
    </Sidebar>

    <main class="flex min-w-0 flex-1 flex-col gap-(--spacing-xl) overflow-y-auto p-(--spacing-xl)">
      <header class="flex flex-wrap items-center justify-between gap-(--spacing-md)">
        <h1 class="text-(length:--size-3xl) font-(--weight-semibold) text-(--font-primary-dark)">All documents</h1>
        <div class="flex items-center gap-(--spacing-2xs)">
          <button variant="secondary" size="md" (click)="filters.open()"><FilterIcon /> Filters</button>
          <button variant="primary" size="md"><PlusIcon /> New document</button>
        </div>
      </header>

      <div class="flex flex-wrap items-center gap-(--spacing-md)">
        <SearchInput class="w-80" aria-label="Search documents" placeholder="Search documents…" clearLabel="Clear search" [(value)]="query" />
        <ToggleGroup aria-label="Status" [(value)]="status">
          <Toggle value="all">All</Toggle>
          <Toggle value="published">Published</Toggle>
          <Toggle value="draft">Draft</Toggle>
        </ToggleGroup>
      </div>

      @if (visible().length) {
        <row-feed [items]="visible()" ariaLabel="Documents" [trackBy]="byId">
          <ng-template let-doc>
            <div class="flex items-center gap-(--spacing-md) p-(--spacing-md)">
              <FileTextIcon class="size-(--icon-xl) text-(--font-primary-muted)" />
              <div class="flex min-w-0 flex-1 flex-col">
                <span class="truncate font-(--weight-semibold) text-(--font-neutral-base)">{{ doc.title }}</span>
                <span class="text-(length:--size-sm) text-(--font-neutral-muted)">{{ doc.kind }}</span>
              </div>
              <tag size="sm" [scheme]="doc.status === 'published' ? 'success' : 'warning'">{{ doc.status }}</tag>
              <avatar size="small"><AvatarFallback>{{ doc.owner }}</AvatarFallback></avatar>
              <button variant="tertiary" [iconOnly]="true" size="sm" [aria-label]="'Actions for ' + doc.title" tooltip="Actions" [menuTrigger]="menu">
                <EllipsisVerticalIcon />
              </button>
            </div>
          </ng-template>
        </row-feed>
      } @else {
        <div class="flex flex-col items-center gap-(--spacing-2xs) rounded-(--radius-lg) border border-(--layer-page-edge) p-(--spacing-2xl) text-center">
          <span class="rounded-(--radius-md) bg-(--bg-primary-lighter) p-(--spacing-xs) text-(--font-primary-base)"><InboxIcon class="size-(--icon-2xl)" /></span>
          <p class="font-(--weight-semibold)">No document matches</p>
          <p class="text-(length:--size-sm) text-(--font-neutral-muted)">Clear the filters or create a document.</p>
          <button variant="primary" size="md">New document</button>
        </div>
      }

      <menu #menu="menu" (itemSelected)="lastAction.set($event)">
        <MenuContent>
          <MenuItem value="open">Open</MenuItem>
          <MenuItem value="delete">Delete</MenuItem>
        </MenuContent>
      </menu>
    </main>

    <Sheet #filters="sheet" side="right" size="md">
      <SheetHeader closeLabel="Close the filters"><DialogTitle>Filters</DialogTitle></SheetHeader>
      <SheetBody class="flex flex-col gap-(--spacing-md)">
        <SelectMenu [options]="kinds" [(value)]="kind" fieldLabel="Type" placeholder="Any type">
          <ng-template #selectOption let-option let-selected="selected">
            <span class="select-option-body"><span class="select-option-label">{{ option }}</span></span>
            @if (selected) { <check-icon class="select-option-check" /> }
          </ng-template>
        </SelectMenu>
        <checkbox [(checked)]="mine">Only my documents</checkbox>
        <div class="flex items-center justify-between gap-(--spacing-md)">
          <span id="notify-label">Notify me of changes</span>
          <switch [(checked)]="notify" aria-labelledby="notify-label" />
        </div>
      </SheetBody>
      <SheetFooter>
        <button variant="secondary" size="md" (click)="filters.close()">Cancel</button>
        <button variant="primary" size="md" (click)="filters.close()">Apply</button>
      </SheetFooter>
    </Sheet>
  `
})
export class DocumentsPage {
  protected readonly collapsed = signal(false);
  protected readonly query = signal("");
  protected readonly status = signal<string[]>(["all"]);
  protected readonly kinds = ["report", "contract"];
  protected readonly kind = signal<string | null>(null);
  protected readonly mine = signal(false);
  protected readonly notify = signal(true);
  protected readonly lastAction = signal<string | null>(null);

  protected readonly byId = (doc: Doc) => doc.id;

  protected readonly visible = computed(() => {
    const q = this.query().toLowerCase();
    const status = this.status()[0] ?? "all";
    const kind = this.kind();
    return DOCS.filter(d => d.title.toLowerCase().includes(q) && (status === "all" || d.status === status) && (!kind || d.kind === kind));
  });
}
```
