# Tabs (/galactik/navigation/tabs)



`Tabs` is a thin styling layer over Angular's official ARIA tabs primitives (`@angular/aria/tabs`).
`TabsComponent`, `TabListComponent`, `TabComponent` and `TabPanelComponent` each apply the matching
`@angular/aria/tabs` directive as a host directive — roles, focus management, keyboard navigation and ARIA
attributes are entirely delegated to `@angular/aria`; galactik only contributes visual variants and classes.

## Minimal example [#minimal-example]

`TabsComponent` ships **no default layout classes** — always add your own
(`flex flex-col` for stacked tabs above panels, `flex flex-row` for side-by-side vertical tabs).

<CodeSample id="tabs-basic" title="Three tabs, stacked above their panels">
  <Lang value="angular">
    ```ts title="sample.component.ts"
    import { Component } from "@angular/core";
    import { TabsComponent, TabListComponent, TabComponent, TabPanelComponent } from "@sinequa/galactik";

    @Component({
      selector: "app-tabs-example",
      imports: [TabsComponent, TabListComponent, TabComponent, TabPanelComponent],
      template: `
        <Tabs class="flex flex-col">
          <TabList selectedTab="overview" (selectedTabChange)="current = $event">
            <Tab value="overview">Overview</Tab>
            <Tab value="activity">Activity</Tab>
          </TabList>

          <div class="rounded-b-md border border-t-0 p-3">
            <TabPanel value="overview">Overview panel.</TabPanel>
            <TabPanel value="activity">Activity panel.</TabPanel>
          </div>
        </Tabs>
      `,
    })
    export class TabsExampleComponent {
      current = "overview";
    }
    ```
  </Lang>
</CodeSample>

`selectedTab` on `TabList` sets the initially active tab; selection then becomes user-driven, or bind
`[(selectedTab)]` for full two-way control from the host.

## How it works [#how-it-works]

```mermaid
flowchart TD
    User -- click / arrow keys --> Tab[Tab]
    Tab -- roving focus / selection --> TabList[TabList]
    TabList -- selectionMode follow/explicit --> Pattern[("@angular/aria/tabs pattern")]
    Pattern -- updates --> SelectedTab(("selectedTab model"))
    SelectedTab -- selectedTabChange --> Host[Host component]
    Tabs[Tabs container] --> TabList
    Tabs --> TabPanel1[TabPanel]
    SelectedTab -- matches value --> TabPanel1
    TabPanel1 -- visible() true/false --> Class[["[class.hidden]"]]
    TabPanel1 -- preserveContent --> Deferred[("DeferredContentAware")]
```

`selectionMode="follow"` (default) activates a tab as soon as focus reaches it — best for stateless content.
`selectionMode="explicit"` only highlights the tab on focus; the user must press `Space`/`Enter` to activate
it — best when activation is expensive (a network fetch, a heavy render).

## Recipes [#recipes]

### Narrow containers: the list adapts [#narrow-containers-the-list-adapts]

With no `orientation`, `TabList` follows the width of **its container** (a sidebar, a dialog, a column — not the window):
horizontal while every tab fits on one row, vertical when they no longer do, and back to horizontal as soon as the
container is wide enough. Labels wrap, no tab is truncated or hidden, and `aria-orientation` and the arrow keys
(Left/Right ↔ Up/Down) always match what is drawn. Focus and selection are kept across the switch.

<CodeSample id="tabs-adaptive" title="A list that turns vertical in a narrow container">
  <Lang value="angular">
    ```ts title="adaptive-tabs.component.ts"
    import { Component } from "@angular/core";
    import { TabsComponent, TabListComponent, TabComponent, TabPanelComponent } from "@sinequa/galactik";

    @Component({
      selector: "app-adaptive-tabs",
      imports: [TabsComponent, TabListComponent, TabComponent, TabPanelComponent],
      template: `
        <Tabs class="flex flex-col gap-2">
          <TabList variant="secondary" aria-label="Case sections" selectedTab="info">
            <Tab variant="secondary" value="info">Information</Tab>
            <Tab variant="secondary" value="history">History</Tab>
            <Tab variant="secondary" value="documents">Attached documents</Tab>
          </TabList>
          <TabPanel value="info">Information panel.</TabPanel>
          <TabPanel value="history">History panel.</TabPanel>
          <TabPanel value="documents">Documents panel.</TabPanel>
        </Tabs>
      `,
    })
    export class AdaptiveTabsComponent {}
    ```
  </Lang>
</CodeSample>

Give the list an accessible name (`aria-label`). `layout="fixed"` restores the former rendering — one row, labels
truncated — for a toolbar that must stay on one line.

### Forcing an orientation [#forcing-an-orientation]

Set `orientation="vertical"` (or `"horizontal"`) on `TabList` to keep it whatever the width: the list never adapts.
For vertical tabs, switch the wrapping `Tabs` to a row layout so the list and panels sit side by side. Arrow-key
navigation switches to Up/Down. A forced horizontal list lets its labels wrap in a narrow container.

<CodeSample id="tabs-vertical" title="Vertical tabs, side by side with their panels">
  <Lang value="angular">
    ```ts title="vertical-tabs.component.ts"
    import { Component } from "@angular/core";
    import { TabsComponent, TabListComponent, TabComponent, TabPanelComponent } from "@sinequa/galactik";

    @Component({
      selector: "app-vertical-tabs",
      imports: [TabsComponent, TabListComponent, TabComponent, TabPanelComponent],
      template: `
        <Tabs class="flex flex-row">
          <TabList orientation="vertical" variant="secondary" selectedTab="general" class="min-w-40 border-r">
            <Tab variant="secondary" value="general">General</Tab>
            <Tab variant="secondary" value="advanced">Advanced</Tab>
          </TabList>

          <div class="grow p-3">
            <TabPanel value="general">General settings.</TabPanel>
            <TabPanel value="advanced">Advanced settings.</TabPanel>
          </div>
        </Tabs>
      `,
    })
    export class VerticalTabsComponent {}
    ```
  </Lang>
</CodeSample>

### Icons that fold on a narrow container [#icons-that-fold-on-a-narrow-container]

Opt in with `collapse="unselected"`: a `Tab` that starts with an icon and is not the selected one then keeps **the icon alone**
when its container is narrower than 28rem; its label stays in the DOM for screen readers, and a badge stays visible. The
selected tab keeps its label, so the row still says where you are. The default is `never` — no label is hidden, since a
folded label is only available to assistive technology: put the icon first, the label in a `<span>`.

<CodeSample id="tabs-collapse" title="Tabs that fold to their icon in a narrow container">
  <Lang value="angular">
    ```ts title="folding-tabs.component.ts"
    import { Component } from "@angular/core";
    import { TabsComponent, TabListComponent, TabComponent, TabPanelComponent, BadgeComponent, FoldersIcon, CrownIcon, EyeIcon } from "@sinequa/galactik";

    @Component({
      selector: "app-folding-tabs",
      imports: [TabsComponent, TabListComponent, TabComponent, TabPanelComponent, BadgeComponent, FoldersIcon, CrownIcon, EyeIcon],
      template: `
        <!-- the container is what the width is measured on: it is the page's job to declare one -->
        <div class="@container">
          <Tabs class="flex flex-col">
            <TabList variant="inner" selectedTab="all" collapse="unselected">
              <Tab value="all"><folders-icon /><span>All</span><Badge variant="number" size="xs">12</Badge></Tab>
              <Tab value="owned"><crown-icon /><span>Owned</span><Badge variant="number" size="xs">3</Badge></Tab>
              <Tab value="shared"><eye-icon /><span>Shared</span><Badge variant="number" size="xs">9</Badge></Tab>
            </TabList>
            <TabPanel value="all">Every workspace.</TabPanel>
            <TabPanel value="owned">The ones you own.</TabPanel>
            <TabPanel value="shared">The ones shared with you.</TabPanel>
          </Tabs>
        </div>
      `,
    })
    export class FoldingTabsComponent {}
    ```
  </Lang>
</CodeSample>

Folding needs a `@container` ancestor (Tailwind's container query): without one the query never matches and every tab keeps
its label. `collapse="never"` (the default) keeps every label; a `Tab` can override its list with its own `collapse`.
A tab folds only if its **first** child is an icon: a trailing icon, a close button for example, does not count.

### Preserving panel content, and disabled tabs [#preserving-panel-content-and-disabled-tabs]

Set `preserveContent` on a `TabPanel` to keep it mounted (merely hidden via `.hidden`) while inactive —
useful for forms that must retain user input. `softDisabled` on `TabList` (default `true`) keeps a
`disabled` tab reachable by keyboard even though it cannot be activated.

```html
<TabPanel value="form" preserveContent>
  <input placeholder="Stateful — survives tab switches" />
</TabPanel>

<Tab value="billing" disabled>Billing</Tab>
```

## Options [#options]

<TypeTable
  type="{
  &#x22;TabList.variant&#x22;: { type: '&#x22;primary&#x22; | &#x22;secondary&#x22; | &#x22;inner&#x22;', default: '&#x22;primary&#x22;', description: &#x22;Visual style, pairs with Tab's own variant.&#x22; },
  &#x22;TabList.selectionMode&#x22;: { type: '&#x22;follow&#x22; | &#x22;explicit&#x22;', default: '&#x22;follow&#x22;', description: &#x22;Whether keyboard focus auto-activates the tab.&#x22; },
  &#x22;TabList.selectedTab&#x22;: { type: &#x22;string | undefined&#x22;, description: &#x22;Model. Two-way bindable with [(selectedTab)].&#x22; },
  &#x22;TabList.softDisabled&#x22;: { type: &#x22;boolean&#x22;, default: &#x22;true&#x22;, description: &#x22;Disabled tabs remain keyboard-reachable when true.&#x22; },
  &#x22;TabList.orientation&#x22;: { type: '&#x22;horizontal&#x22; | &#x22;vertical&#x22; | undefined', description: &#x22;Forces the layout direction, the arrow-key axis and aria-orientation. Absent, the list adapts to the width of its container.&#x22; },
  &#x22;TabList.layout&#x22;: { type: '&#x22;auto&#x22; | &#x22;fixed&#x22;', default: '&#x22;auto&#x22;', description: &#x22;fixed restores the former rendering: one row, labels truncated (noTruncate exempts a tab).&#x22; },
  &#x22;Tab.value&#x22;: { type: &#x22;string&#x22;, description: &#x22;Required. Identifier matching a TabPanel.&#x22; },
  &#x22;Tab.variant&#x22;: { type: '&#x22;primary&#x22; | &#x22;secondary&#x22; | &#x22;inner&#x22;', default: '&#x22;primary&#x22;', description: &#x22;Visual style of the tab, pairs with the TabList's variant.&#x22; },
  &#x22;Tab.size&#x22;: { type: '&#x22;sm&#x22; | &#x22;md&#x22;', default: '&#x22;md&#x22;', description: &#x22;Height: sm (24px) or md (36px, 44px on a touch screen).&#x22; },
  &#x22;Tab.noTruncate&#x22;: { type: &#x22;boolean&#x22;, default: &#x22;false&#x22;, description: 'With layout=&#x22;fixed&#x22; only: keeps the label whole instead of truncating it.' },
  &#x22;TabList.collapse&#x22;: { type: '&#x22;unselected&#x22; | &#x22;never&#x22;', default: '&#x22;never&#x22;', description: &#x22;In a container narrower than 28rem, a tab that starts with an icon and is not selected keeps the icon alone (the label stays for screen readers). `never` keeps every label. Needs a `@container` ancestor.&#x22; },
  &#x22;Tab.collapse&#x22;: { type: '&#x22;unselected&#x22; | &#x22;never&#x22; | undefined', description: &#x22;Overrides the `collapse` of the `TabList` for this tab. Absent, the list decides.&#x22; },
  &#x22;TabPanel.value&#x22;: { type: &#x22;string&#x22;, description: &#x22;Required. Identifier matching a Tab.&#x22; },
  &#x22;TabPanel.preserveContent&#x22;: { type: &#x22;boolean&#x22;, default: &#x22;false&#x22;, description: &#x22;Keeps the panel rendered (hidden via .hidden) while inactive.&#x22; },
  &#x22;TabPanel.tabindex&#x22;: { type: &#x22;number | undefined&#x22;, description: &#x22;The panel's tab stop while visible (hidden: always -1). Absent, @angular/aria decides (0). Set tabindex=\&#x22;-1\&#x22; when the content is reachable on its own (listbox, form, link), so Tab does not stop on an empty panel.&#x22; },
}"
/>

`--tab-max-width` (fallback `100%`) caps a tab's label width on any ancestor. Under `layout="fixed"`, `noTruncate`
exempts a single tab from the truncation.

## Pitfalls [#pitfalls]

<Accordions>
  <Accordion title="My tabs do not fold to their icon any more">
    Folding is opt-in since the list adapts to its container: set `collapse="unselected"` on the `TabList`. It is a container query:
    it needs a `@container` ancestor (the width of the window does not count), and it only touches a `Tab` whose first child is
    an icon and whose label is a `<span>`. A folded label is only read by assistive technology, so prefer the adaptive layout.
  </Accordion>

  <Accordion title="My tabs turn vertical (or wrap) where I wanted a single row">
    With no `orientation` the list goes vertical when its tabs no longer fit on one row of their container. Set
    `orientation="horizontal"` to keep it horizontal (labels then wrap), or `layout="fixed"` for the former one-row, truncated
    rendering.
  </Accordion>

  <Accordion title="Tabs render with no spacing between the list and the panels, or panels overlap the list">
    `TabsComponent` applies **no default layout classes at all**. Always add
    `class="flex flex-col"` (stacked) or `class="flex flex-row"` (side by side) yourself.
  </Accordion>

  <Accordion title="ARIA attributes set by hand on Tabs/TabList/Tab/TabPanel have no visible effect, or conflict">
    Don't add ARIA attributes manually on any of these — the underlying `@angular/aria/tabs` host directives
    already manage `role`, `aria-controls`, `aria-labelledby`, `aria-orientation` and the roving `tabindex`.
  </Accordion>
</Accordions>

## What's next [#whats-next]

<Cards>
  <Card title="Sidebar" href="/galactik/navigation/sidebar">
    A navigation panel that composes many of the same accessibility patterns.
  </Card>

  <Card title="List" href="/galactik/display/list">
    Another @angular/aria-backed composite widget, for selecting rows instead of switching panels.
  </Card>
</Cards>
