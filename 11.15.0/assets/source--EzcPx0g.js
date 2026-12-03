import{r as e}from"./rolldown-runtime-XKyaHtl9.js";import{t}from"./jsx-runtime-LKYXHABd.js";var n=e(t()),r={title:`Sidebar`,description:`An app navigation panel — collapsible to an icon rail on desktop, a native-dialog drawer below the mobile breakpoint — with no rail and no nested submenus.`,icon:`PanelLeft`},i=`

\`Sidebar\` is an app navigation panel: collapsible to icons on desktop, a native \`<dialog>\` drawer
([\`Sheet\`](/galactik/overlay/sheet)) below the mobile breakpoint. It covers the common case — no rail, no nested
submenus, no skeleton loading — with a real focusable trigger, a genuinely modal mobile drawer, and item labels
that stay in the accessibility tree once the panel goes icon-only.

## Minimal example [#minimal-example]

<CodeSample id="sidebar-basic" title="An app shell with a collapsible sidebar">
  <Lang value="angular">
    \`\`\`ts title="app-shell.component.ts"
    import { Component, signal } from "@angular/core";
    import {
      SidebarComponent,
      SidebarHeaderDirective,
      SidebarContentDirective,
      SidebarGroupDirective,
      SidebarItemDirective,
      SidebarItemLabelDirective,
      SidebarTriggerDirective,
      PanelLeftIcon,
      HouseIcon,
      FileSearchIcon,
    } from "@sinequa/galactik";

    @Component({
      selector: "app-shell",
      imports: [
        SidebarComponent,
        SidebarHeaderDirective,
        SidebarContentDirective,
        SidebarGroupDirective,
        SidebarItemDirective,
        SidebarItemLabelDirective,
        SidebarTriggerDirective,
        PanelLeftIcon,
        HouseIcon,
        FileSearchIcon,
      ],
      template: \`
        <div class="flex h-dvh">
          <Sidebar [(collapsed)]="collapsed" aria-label="Main navigation">
            <div sidebarHeader class="flex-row items-center justify-between">
              <span class="group-data-[collapsed=true]:sr-only">Sinequa</span>
              <button sidebarTrigger type="button" [attr.aria-label]="collapsed() ? 'Expand navigation' : 'Collapse navigation'">
                <PanelLeftIcon />
              </button>
            </div>
            <nav sidebarContent aria-label="Main navigation">
              <div sidebarGroup>
                <a sidebarItem routerLink="/home">
                  <HouseIcon />
                  <span sidebarItemLabel>Home</span>
                </a>
                <a sidebarItem routerLink="/search">
                  <FileSearchIcon />
                  <span sidebarItemLabel>Search</span>
                </a>
              </div>
            </nav>
          </Sidebar>
          <main class="flex-1 overflow-auto"><router-outlet /></main>
        </div>
      \`,
    })
    export class AppShellComponent {
      collapsed = signal(false);
    }
    \`\`\`
  </Lang>
</CodeSample>

## How it works [#how-it-works]

\`Sidebar\` renders as a native \`<aside>\` on desktop, and swaps to a [\`Sheet\`](/galactik/overlay/sheet) anchored to
\`side()\` below the 768px breakpoint (via [\`BreakpointObserverService\`](/galactik/integration/breakpoint-observer))
— projecting the exact same \`sidebarHeader\`/\`sidebarContent\`/\`sidebarFooter\` content either way, nothing to
branch on in application code.

<Mermaid
  svg="<svg xmlns=&#x22;http://www.w3.org/2000/svg&#x22; viewBox=&#x22;0 0 732.0288333333333 795.3999999999999&#x22; width=&#x22;732.0288333333333&#x22; height=&#x22;795.3999999999999&#x22; style=&#x22;--bg:var(--color-fd-card);--fg:var(--color-fd-foreground);--line:var(--color-fd-muted-foreground);--accent:var(--color-fd-primary);--muted:var(--color-fd-muted-foreground);--surface:var(--color-fd-secondary);--border:color-mix(in oklab, var(--color-fd-muted-foreground) 70%, var(--color-fd-border))&#x22;>
<style>
  
  text { font-family: inherit; }
  svg {
    /* Derived from --bg and --fg (overridable via --line, --accent, etc.) */
    --_text:          var(--fg);
    --_text-sec:      var(--muted, color-mix(in srgb, var(--fg) 60%, var(--bg)));
    --_text-muted:    var(--muted, color-mix(in srgb, var(--fg) 40%, var(--bg)));
    --_text-faint:    color-mix(in srgb, var(--fg) 25%, var(--bg));
    --_line:          var(--line, color-mix(in srgb, var(--fg) 50%, var(--bg)));
    --_arrow:         var(--accent, color-mix(in srgb, var(--fg) 85%, var(--bg)));
    --_node-fill:     var(--surface, color-mix(in srgb, var(--fg) 3%, var(--bg)));
    --_node-stroke:   var(--border, color-mix(in srgb, var(--fg) 20%, var(--bg)));
    --_group-fill:    var(--bg);
    --_group-hdr:     color-mix(in srgb, var(--fg) 5%, var(--bg));
    --_inner-stroke:  color-mix(in srgb, var(--fg) 12%, var(--bg));
    --_key-badge:     color-mix(in srgb, var(--fg) 10%, var(--bg));
  }
</style>
<defs>
  <marker id=&#x22;arrowhead&#x22; markerWidth=&#x22;8&#x22; markerHeight=&#x22;5&#x22; refX=&#x22;7&#x22; refY=&#x22;2.5&#x22; orient=&#x22;auto&#x22;>
    <polygon points=&#x22;0 0, 8 2.5, 0 5&#x22; fill=&#x22;var(--_arrow)&#x22; stroke=&#x22;var(--_arrow)&#x22; stroke-width=&#x22;0.75&#x22; stroke-linejoin=&#x22;round&#x22; />
  </marker>
  <marker id=&#x22;arrowhead-start&#x22; markerWidth=&#x22;8&#x22; markerHeight=&#x22;5&#x22; refX=&#x22;1&#x22; refY=&#x22;2.5&#x22; orient=&#x22;auto-start-reverse&#x22;>
    <polygon points=&#x22;8 0, 0 2.5, 8 5&#x22; fill=&#x22;var(--_arrow)&#x22; stroke=&#x22;var(--_arrow)&#x22; stroke-width=&#x22;0.75&#x22; stroke-linejoin=&#x22;round&#x22; />
  </marker>
</defs>
<polyline class=&#x22;edge&#x22; data-from=&#x22;Breakpoint&#x22; data-to=&#x22;Sidebar&#x22; data-style=&#x22;solid&#x22; data-arrow-start=&#x22;false&#x22; data-arrow-end=&#x22;true&#x22; data-label=&#x22;isMobile&#x22; points=&#x22;225.8585,58.900000000000006 225.8585,168.2&#x22; fill=&#x22;none&#x22; stroke=&#x22;var(--_line)&#x22; stroke-width=&#x22;1&#x22; marker-end=&#x22;url(#arrowhead)&#x22; />
<polyline class=&#x22;edge&#x22; data-from=&#x22;Sidebar&#x22; data-to=&#x22;Ref&#x22; data-style=&#x22;solid&#x22; data-arrow-start=&#x22;false&#x22; data-arrow-end=&#x22;true&#x22; data-label=&#x22;provides&#x22; points=&#x22;264.504,205.10000000000002 264.504,224.10000000000002 361.1068333333333,224.10000000000002 361.1068333333333,292.40000000000003 373.42025,292.40000000000003 373.42025,297.40000000000003&#x22; fill=&#x22;none&#x22; stroke=&#x22;var(--_line)&#x22; stroke-width=&#x22;1&#x22; marker-end=&#x22;url(#arrowhead)&#x22; />
<polyline class=&#x22;edge&#x22; data-from=&#x22;Trigger&#x22; data-to=&#x22;Ref&#x22; data-style=&#x22;solid&#x22; data-arrow-start=&#x22;false&#x22; data-arrow-end=&#x22;true&#x22; data-label=&#x22;injects&#x22; points=&#x22;455.08325,44.900000000000006 455.08325,224.10000000000002 426.9625833333333,224.10000000000002 426.9625833333333,292.40000000000003 422.08691666666664,292.40000000000003 422.08691666666664,297.40000000000003&#x22; fill=&#x22;none&#x22; stroke=&#x22;var(--_line)&#x22; stroke-width=&#x22;1&#x22; marker-end=&#x22;url(#arrowhead)&#x22; />
<polyline class=&#x22;edge&#x22; data-from=&#x22;Trigger&#x22; data-to=&#x22;Toggle&#x22; data-style=&#x22;solid&#x22; data-arrow-start=&#x22;false&#x22; data-arrow-end=&#x22;true&#x22; data-label=&#x22;click&#x22; points=&#x22;517.9725833333333,44.900000000000006 517.9725833333333,80.89999999999999 541.2175833333333,80.89999999999999 541.2175833333333,168.2&#x22; fill=&#x22;none&#x22; stroke=&#x22;var(--_line)&#x22; stroke-width=&#x22;1&#x22; marker-end=&#x22;url(#arrowhead)&#x22; />
<polyline class=&#x22;edge&#x22; data-from=&#x22;Toggle&#x22; data-to=&#x22;Sheet&#x22; data-style=&#x22;solid&#x22; data-arrow-start=&#x22;false&#x22; data-arrow-end=&#x22;true&#x22; data-label=&#x22;isMobile true&#x22; points=&#x22;555.37225,205.10000000000002 555.37225,210.10000000000002 632.4098333333333,210.10000000000002 632.4098333333333,297.40000000000003&#x22; fill=&#x22;none&#x22; stroke=&#x22;var(--_line)&#x22; stroke-width=&#x22;1&#x22; marker-end=&#x22;url(#arrowhead)&#x22; />
<polyline class=&#x22;edge&#x22; data-from=&#x22;Toggle&#x22; data-to=&#x22;Collapsed&#x22; data-style=&#x22;solid&#x22; data-arrow-start=&#x22;false&#x22; data-arrow-end=&#x22;true&#x22; data-label=&#x22;isMobile false&#x22; points=&#x22;527.0629166666666,205.10000000000002 527.0629166666666,486.4000000000001 450.0253333333333,486.4000000000001 450.0253333333333,575&#x22; fill=&#x22;none&#x22; stroke=&#x22;var(--_line)&#x22; stroke-width=&#x22;1&#x22; marker-end=&#x22;url(#arrowhead)&#x22; />
<polyline class=&#x22;edge&#x22; data-from=&#x22;Sidebar&#x22; data-to=&#x22;SheetComp&#x22; data-style=&#x22;solid&#x22; data-arrow-start=&#x22;false&#x22; data-arrow-end=&#x22;true&#x22; data-label=&#x22;isMobile true&#x22; points=&#x22;187.213,205.10000000000002 187.213,333.20000000000005 115.15350000000001,333.20000000000005 115.15350000000001,413.50000000000006&#x22; fill=&#x22;none&#x22; stroke=&#x22;var(--_line)&#x22; stroke-width=&#x22;1&#x22; marker-end=&#x22;url(#arrowhead)&#x22; />
<polyline class=&#x22;edge&#x22; data-from=&#x22;Sidebar&#x22; data-to=&#x22;Aside&#x22; data-style=&#x22;solid&#x22; data-arrow-start=&#x22;false&#x22; data-arrow-end=&#x22;true&#x22; data-label=&#x22;isMobile false&#x22; points=&#x22;225.8585,205.10000000000002 225.8585,413.50000000000006&#x22; fill=&#x22;none&#x22; stroke=&#x22;var(--_line)&#x22; stroke-width=&#x22;1&#x22; marker-end=&#x22;url(#arrowhead)&#x22; />
<polyline class=&#x22;edge&#x22; data-from=&#x22;SheetComp&#x22; data-to=&#x22;Content&#x22; data-style=&#x22;solid&#x22; data-arrow-start=&#x22;false&#x22; data-arrow-end=&#x22;true&#x22; points=&#x22;115.15349999999998,450.4000000000001 115.15349999999998,474.4000000000001 170.50599999999997,474.4000000000001 170.50599999999997,498.40000000000003&#x22; fill=&#x22;none&#x22; stroke=&#x22;var(--_line)&#x22; stroke-width=&#x22;1&#x22; marker-end=&#x22;url(#arrowhead)&#x22; />
<polyline class=&#x22;edge&#x22; data-from=&#x22;Aside&#x22; data-to=&#x22;Content&#x22; data-style=&#x22;solid&#x22; data-arrow-start=&#x22;false&#x22; data-arrow-end=&#x22;true&#x22; points=&#x22;225.8585,450.4000000000001 225.8585,474.4000000000001 170.50599999999997,474.4000000000001 170.50599999999997,498.40000000000003&#x22; fill=&#x22;none&#x22; stroke=&#x22;var(--_line)&#x22; stroke-width=&#x22;1&#x22; marker-end=&#x22;url(#arrowhead)&#x22; />
<polyline class=&#x22;edge&#x22; data-from=&#x22;Content&#x22; data-to=&#x22;Item&#x22; data-style=&#x22;solid&#x22; data-arrow-start=&#x22;false&#x22; data-arrow-end=&#x22;true&#x22; points=&#x22;170.50599999999997,535.3 170.50599999999997,575&#x22; fill=&#x22;none&#x22; stroke=&#x22;var(--_line)&#x22; stroke-width=&#x22;1&#x22; marker-end=&#x22;url(#arrowhead)&#x22; />
<polyline class=&#x22;edge&#x22; data-from=&#x22;Item&#x22; data-to=&#x22;RouterLinkActive&#x22; data-style=&#x22;solid&#x22; data-arrow-start=&#x22;false&#x22; data-arrow-end=&#x22;true&#x22; data-label=&#x22;aria-current&#x22; points=&#x22;170.50599999999997,611.9 170.50599999999997,736.4999999999999&#x22; fill=&#x22;none&#x22; stroke=&#x22;var(--_line)&#x22; stroke-width=&#x22;1&#x22; marker-end=&#x22;url(#arrowhead)&#x22; />
<g class=&#x22;edge-label&#x22; data-from=&#x22;Breakpoint&#x22; data-to=&#x22;Sidebar&#x22; data-label=&#x22;isMobile&#x22;>
  <rect x=&#x22;196.8585&#x22; y=&#x22;101.9&#x22; width=&#x22;57.44800000000001&#x22; height=&#x22;30.3&#x22; rx=&#x22;2&#x22; ry=&#x22;2&#x22; fill=&#x22;var(--bg)&#x22; stroke=&#x22;var(--_inner-stroke)&#x22; stroke-width=&#x22;1&#x22; />
  <text x=&#x22;225.58249999999998&#x22; y=&#x22;117.05000000000001&#x22; text-anchor=&#x22;middle&#x22; font-size=&#x22;11&#x22; font-weight=&#x22;400&#x22; fill=&#x22;var(--_text-sec)&#x22; dy=&#x22;3.8499999999999996&#x22;>isMobile</text>
</g>
<g class=&#x22;edge-label&#x22; data-from=&#x22;Sidebar&#x22; data-to=&#x22;Ref&#x22; data-label=&#x22;provides&#x22;>
  <rect x=&#x22;330.6068333333333&#x22; y=&#x22;231.10000000000002&#x22; width=&#x22;60.418000000000006&#x22; height=&#x22;30.3&#x22; rx=&#x22;2&#x22; ry=&#x22;2&#x22; fill=&#x22;var(--bg)&#x22; stroke=&#x22;var(--_inner-stroke)&#x22; stroke-width=&#x22;1&#x22; />
  <text x=&#x22;360.81583333333333&#x22; y=&#x22;246.25000000000003&#x22; text-anchor=&#x22;middle&#x22; font-size=&#x22;11&#x22; font-weight=&#x22;400&#x22; fill=&#x22;var(--_text-sec)&#x22; dy=&#x22;3.8499999999999996&#x22;>provides</text>
</g>
<g class=&#x22;edge-label&#x22; data-from=&#x22;Trigger&#x22; data-to=&#x22;Ref&#x22; data-label=&#x22;injects&#x22;>
  <rect x=&#x22;402.4625833333333&#x22; y=&#x22;231.10000000000002&#x22; width=&#x22;48.538000000000004&#x22; height=&#x22;30.3&#x22; rx=&#x22;2&#x22; ry=&#x22;2&#x22; fill=&#x22;var(--bg)&#x22; stroke=&#x22;var(--_inner-stroke)&#x22; stroke-width=&#x22;1&#x22; />
  <text x=&#x22;426.73158333333333&#x22; y=&#x22;246.25000000000003&#x22; text-anchor=&#x22;middle&#x22; font-size=&#x22;11&#x22; font-weight=&#x22;400&#x22; fill=&#x22;var(--_text-sec)&#x22; dy=&#x22;3.8499999999999996&#x22;>injects</text>
</g>
<g class=&#x22;edge-label&#x22; data-from=&#x22;Trigger&#x22; data-to=&#x22;Toggle&#x22; data-label=&#x22;click&#x22;>
  <rect x=&#x22;520.7175833333333&#x22; y=&#x22;87.9&#x22; width=&#x22;40.221999999999994&#x22; height=&#x22;30.3&#x22; rx=&#x22;2&#x22; ry=&#x22;2&#x22; fill=&#x22;var(--bg)&#x22; stroke=&#x22;var(--_inner-stroke)&#x22; stroke-width=&#x22;1&#x22; />
  <text x=&#x22;540.8285833333333&#x22; y=&#x22;103.05000000000001&#x22; text-anchor=&#x22;middle&#x22; font-size=&#x22;11&#x22; font-weight=&#x22;400&#x22; fill=&#x22;var(--_text-sec)&#x22; dy=&#x22;3.8499999999999996&#x22;>click</text>
</g>
<g class=&#x22;edge-label&#x22; data-from=&#x22;Toggle&#x22; data-to=&#x22;Sheet&#x22; data-label=&#x22;isMobile true&#x22;>
  <rect x=&#x22;592.9098333333333&#x22; y=&#x22;217.10000000000002&#x22; width=&#x22;78.23800000000001&#x22; height=&#x22;30.3&#x22; rx=&#x22;2&#x22; ry=&#x22;2&#x22; fill=&#x22;var(--bg)&#x22; stroke=&#x22;var(--_inner-stroke)&#x22; stroke-width=&#x22;1&#x22; />
  <text x=&#x22;632.0288333333333&#x22; y=&#x22;232.25000000000003&#x22; text-anchor=&#x22;middle&#x22; font-size=&#x22;11&#x22; font-weight=&#x22;400&#x22; fill=&#x22;var(--_text-sec)&#x22; dy=&#x22;3.8499999999999996&#x22;>isMobile true</text>
</g>
<g class=&#x22;edge-label&#x22; data-from=&#x22;Toggle&#x22; data-to=&#x22;Collapsed&#x22; data-label=&#x22;isMobile false&#x22;>
  <rect x=&#x22;409.0253333333333&#x22; y=&#x22;493.4000000000001&#x22; width=&#x22;81.80200000000002&#x22; height=&#x22;30.3&#x22; rx=&#x22;2&#x22; ry=&#x22;2&#x22; fill=&#x22;var(--bg)&#x22; stroke=&#x22;var(--_inner-stroke)&#x22; stroke-width=&#x22;1&#x22; />
  <text x=&#x22;449.92633333333333&#x22; y=&#x22;508.55000000000007&#x22; text-anchor=&#x22;middle&#x22; font-size=&#x22;11&#x22; font-weight=&#x22;400&#x22; fill=&#x22;var(--_text-sec)&#x22; dy=&#x22;3.8499999999999996&#x22;>isMobile false</text>
</g>
<g class=&#x22;edge-label&#x22; data-from=&#x22;Sidebar&#x22; data-to=&#x22;SheetComp&#x22; data-label=&#x22;isMobile true&#x22;>
  <rect x=&#x22;75.65350000000001&#x22; y=&#x22;340.20000000000005&#x22; width=&#x22;78.23800000000001&#x22; height=&#x22;30.3&#x22; rx=&#x22;2&#x22; ry=&#x22;2&#x22; fill=&#x22;var(--bg)&#x22; stroke=&#x22;var(--_inner-stroke)&#x22; stroke-width=&#x22;1&#x22; />
  <text x=&#x22;114.77250000000001&#x22; y=&#x22;355.35&#x22; text-anchor=&#x22;middle&#x22; font-size=&#x22;11&#x22; font-weight=&#x22;400&#x22; fill=&#x22;var(--_text-sec)&#x22; dy=&#x22;3.8499999999999996&#x22;>isMobile true</text>
</g>
<g class=&#x22;edge-label&#x22; data-from=&#x22;Sidebar&#x22; data-to=&#x22;Aside&#x22; data-label=&#x22;isMobile false&#x22;>
  <rect x=&#x22;184.8585&#x22; y=&#x22;340.20000000000005&#x22; width=&#x22;81.80200000000002&#x22; height=&#x22;30.3&#x22; rx=&#x22;2&#x22; ry=&#x22;2&#x22; fill=&#x22;var(--bg)&#x22; stroke=&#x22;var(--_inner-stroke)&#x22; stroke-width=&#x22;1&#x22; />
  <text x=&#x22;225.7595&#x22; y=&#x22;355.35&#x22; text-anchor=&#x22;middle&#x22; font-size=&#x22;11&#x22; font-weight=&#x22;400&#x22; fill=&#x22;var(--_text-sec)&#x22; dy=&#x22;3.8499999999999996&#x22;>isMobile false</text>
</g>
<g class=&#x22;edge-label&#x22; data-from=&#x22;Item&#x22; data-to=&#x22;RouterLinkActive&#x22; data-label=&#x22;aria-current&#x22;>
  <rect x=&#x22;132.50599999999997&#x22; y=&#x22;663.1999999999999&#x22; width=&#x22;75.26800000000001&#x22; height=&#x22;30.3&#x22; rx=&#x22;2&#x22; ry=&#x22;2&#x22; fill=&#x22;var(--bg)&#x22; stroke=&#x22;var(--_inner-stroke)&#x22; stroke-width=&#x22;1&#x22; />
  <text x=&#x22;170.14&#x22; y=&#x22;678.3499999999999&#x22; text-anchor=&#x22;middle&#x22; font-size=&#x22;11&#x22; font-weight=&#x22;400&#x22; fill=&#x22;var(--_text-sec)&#x22; dy=&#x22;3.8499999999999996&#x22;>aria-current</text>
</g>
<g class=&#x22;node&#x22; data-id=&#x22;Breakpoint&#x22; data-label=&#x22;BreakpointObserverService&#x22; data-shape=&#x22;cylinder&#x22;>
  <rect x=&#x22;119.6685&#x22; y=&#x22;15&#x22; width=&#x22;212.37999999999997&#x22; height=&#x22;36.900000000000006&#x22; fill=&#x22;var(--_node-fill)&#x22; stroke=&#x22;none&#x22; />
  <line x1=&#x22;119.6685&#x22; y1=&#x22;15&#x22; x2=&#x22;119.6685&#x22; y2=&#x22;51.900000000000006&#x22; stroke=&#x22;var(--_node-stroke)&#x22; stroke-width=&#x22;0.75&#x22; />
  <line x1=&#x22;332.0485&#x22; y1=&#x22;15&#x22; x2=&#x22;332.0485&#x22; y2=&#x22;51.900000000000006&#x22; stroke=&#x22;var(--_node-stroke)&#x22; stroke-width=&#x22;0.75&#x22; />
  <ellipse cx=&#x22;225.8585&#x22; cy=&#x22;51.900000000000006&#x22; rx=&#x22;106.18999999999998&#x22; ry=&#x22;7&#x22; fill=&#x22;var(--_node-fill)&#x22; stroke=&#x22;var(--_node-stroke)&#x22; stroke-width=&#x22;0.75&#x22; />
  <ellipse cx=&#x22;225.8585&#x22; cy=&#x22;15&#x22; rx=&#x22;106.18999999999998&#x22; ry=&#x22;7&#x22; fill=&#x22;var(--_node-fill)&#x22; stroke=&#x22;var(--_node-stroke)&#x22; stroke-width=&#x22;0.75&#x22; />
  <text x=&#x22;225.8585&#x22; y=&#x22;33.45&#x22; text-anchor=&#x22;middle&#x22; font-size=&#x22;13&#x22; font-weight=&#x22;500&#x22; fill=&#x22;var(--_text)&#x22; dy=&#x22;4.55&#x22;>BreakpointObserverService</text>
</g>
<g class=&#x22;node&#x22; data-id=&#x22;Sidebar&#x22; data-label=&#x22;SidebarComponent&#x22; data-shape=&#x22;rectangle&#x22;>
  <rect x=&#x22;148.5675&#x22; y=&#x22;168.2&#x22; width=&#x22;154.582&#x22; height=&#x22;36.900000000000006&#x22; rx=&#x22;0&#x22; ry=&#x22;0&#x22; fill=&#x22;var(--_node-fill)&#x22; stroke=&#x22;var(--_node-stroke)&#x22; stroke-width=&#x22;0.75&#x22; />
  <text x=&#x22;225.8585&#x22; y=&#x22;186.64999999999998&#x22; text-anchor=&#x22;middle&#x22; font-size=&#x22;13&#x22; font-weight=&#x22;500&#x22; fill=&#x22;var(--_text)&#x22; dy=&#x22;4.55&#x22;>SidebarComponent</text>
</g>
<g class=&#x22;node&#x22; data-id=&#x22;Ref&#x22; data-label=&#x22;SIDEBAR_REF&#x22; data-shape=&#x22;circle&#x22;>
  <circle cx=&#x22;397.7535833333333&#x22; cy=&#x22;370.40000000000003&#x22; r=&#x22;73&#x22; fill=&#x22;var(--_node-fill)&#x22; stroke=&#x22;var(--_node-stroke)&#x22; stroke-width=&#x22;0.75&#x22; />
  <text x=&#x22;397.7535833333333&#x22; y=&#x22;370.40000000000003&#x22; text-anchor=&#x22;middle&#x22; font-size=&#x22;13&#x22; font-weight=&#x22;500&#x22; fill=&#x22;var(--_text)&#x22; dy=&#x22;4.55&#x22;>SIDEBAR_REF</text>
</g>
<g class=&#x22;node&#x22; data-id=&#x22;Trigger&#x22; data-label=&#x22;SidebarTriggerDirective&#x22; data-shape=&#x22;rectangle&#x22;>
  <rect x=&#x22;392.1939166666667&#x22; y=&#x22;8&#x22; width=&#x22;188.66799999999995&#x22; height=&#x22;36.900000000000006&#x22; rx=&#x22;0&#x22; ry=&#x22;0&#x22; fill=&#x22;var(--_node-fill)&#x22; stroke=&#x22;var(--_node-stroke)&#x22; stroke-width=&#x22;0.75&#x22; />
  <text x=&#x22;486.52791666666667&#x22; y=&#x22;26.450000000000003&#x22; text-anchor=&#x22;middle&#x22; font-size=&#x22;13&#x22; font-weight=&#x22;500&#x22; fill=&#x22;var(--_text)&#x22; dy=&#x22;4.55&#x22;>SidebarTriggerDirective</text>
</g>
<g class=&#x22;node&#x22; data-id=&#x22;Toggle&#x22; data-label=&#x22;toggle()&#x22; data-shape=&#x22;subroutine&#x22;>
  <rect x=&#x22;498.7535833333333&#x22; y=&#x22;168.2&#x22; width=&#x22;84.928&#x22; height=&#x22;36.900000000000006&#x22; rx=&#x22;0&#x22; ry=&#x22;0&#x22; fill=&#x22;var(--_node-fill)&#x22; stroke=&#x22;var(--_node-stroke)&#x22; stroke-width=&#x22;0.75&#x22; />
  <line x1=&#x22;506.7535833333333&#x22; y1=&#x22;168.2&#x22; x2=&#x22;506.7535833333333&#x22; y2=&#x22;205.1&#x22; stroke=&#x22;var(--_node-stroke)&#x22; stroke-width=&#x22;0.75&#x22; />
  <line x1=&#x22;575.6815833333333&#x22; y1=&#x22;168.2&#x22; x2=&#x22;575.6815833333333&#x22; y2=&#x22;205.1&#x22; stroke=&#x22;var(--_node-stroke)&#x22; stroke-width=&#x22;0.75&#x22; />
  <text x=&#x22;541.2175833333333&#x22; y=&#x22;186.64999999999998&#x22; text-anchor=&#x22;middle&#x22; font-size=&#x22;13&#x22; font-weight=&#x22;500&#x22; fill=&#x22;var(--_text)&#x22; dy=&#x22;4.55&#x22;>toggle()</text>
</g>
<g class=&#x22;node&#x22; data-id=&#x22;Sheet&#x22; data-label=&#x22;Sheet.open()/close()&#x22; data-shape=&#x22;subroutine&#x22;>
  <rect x=&#x22;552.5253333333333&#x22; y=&#x22;297.40000000000003&#x22; width=&#x22;159.769&#x22; height=&#x22;36.900000000000006&#x22; rx=&#x22;0&#x22; ry=&#x22;0&#x22; fill=&#x22;var(--_node-fill)&#x22; stroke=&#x22;var(--_node-stroke)&#x22; stroke-width=&#x22;0.75&#x22; />
  <line x1=&#x22;560.5253333333333&#x22; y1=&#x22;297.40000000000003&#x22; x2=&#x22;560.5253333333333&#x22; y2=&#x22;334.30000000000007&#x22; stroke=&#x22;var(--_node-stroke)&#x22; stroke-width=&#x22;0.75&#x22; />
  <line x1=&#x22;704.2943333333333&#x22; y1=&#x22;297.40000000000003&#x22; x2=&#x22;704.2943333333333&#x22; y2=&#x22;334.30000000000007&#x22; stroke=&#x22;var(--_node-stroke)&#x22; stroke-width=&#x22;0.75&#x22; />
  <text x=&#x22;632.4098333333333&#x22; y=&#x22;315.85&#x22; text-anchor=&#x22;middle&#x22; font-size=&#x22;13&#x22; font-weight=&#x22;500&#x22; fill=&#x22;var(--_text)&#x22; dy=&#x22;4.55&#x22;>Sheet.open()/close()</text>
</g>
<g class=&#x22;node&#x22; data-id=&#x22;Collapsed&#x22; data-label=&#x22;collapsed model&#x22; data-shape=&#x22;circle&#x22;>
  <circle cx=&#x22;450.0253333333333&#x22; cy=&#x22;649.5&#x22; r=&#x22;74.5&#x22; fill=&#x22;var(--_node-fill)&#x22; stroke=&#x22;var(--_node-stroke)&#x22; stroke-width=&#x22;0.75&#x22; />
  <text x=&#x22;450.0253333333333&#x22; y=&#x22;649.5&#x22; text-anchor=&#x22;middle&#x22; font-size=&#x22;13&#x22; font-weight=&#x22;500&#x22; fill=&#x22;var(--_text)&#x22; dy=&#x22;4.55&#x22;>collapsed model</text>
</g>
<g class=&#x22;node&#x22; data-id=&#x22;SheetComp&#x22; data-label=&#x22;Sheet&#x22; data-shape=&#x22;rectangle&#x22;>
  <rect x=&#x22;77.13549999999998&#x22; y=&#x22;413.50000000000006&#x22; width=&#x22;76.036&#x22; height=&#x22;36.900000000000006&#x22; rx=&#x22;0&#x22; ry=&#x22;0&#x22; fill=&#x22;var(--_node-fill)&#x22; stroke=&#x22;var(--_node-stroke)&#x22; stroke-width=&#x22;0.75&#x22; />
  <text x=&#x22;115.15349999999998&#x22; y=&#x22;431.95000000000005&#x22; text-anchor=&#x22;middle&#x22; font-size=&#x22;13&#x22; font-weight=&#x22;500&#x22; fill=&#x22;var(--_text)&#x22; dy=&#x22;4.55&#x22;>Sheet</text>
</g>
<g class=&#x22;node&#x22; data-id=&#x22;Aside&#x22; data-label=&#x22;&lt;aside&gt;&#x22; data-shape=&#x22;rectangle&#x22;>
  <rect x=&#x22;181.17149999999998&#x22; y=&#x22;413.50000000000006&#x22; width=&#x22;89.374&#x22; height=&#x22;36.900000000000006&#x22; rx=&#x22;0&#x22; ry=&#x22;0&#x22; fill=&#x22;var(--_node-fill)&#x22; stroke=&#x22;var(--_node-stroke)&#x22; stroke-width=&#x22;0.75&#x22; />
  <text x=&#x22;225.8585&#x22; y=&#x22;431.95000000000005&#x22; text-anchor=&#x22;middle&#x22; font-size=&#x22;13&#x22; font-weight=&#x22;500&#x22; fill=&#x22;var(--_text)&#x22; dy=&#x22;4.55&#x22;>&lt;aside&gt;</text>
</g>
<g class=&#x22;node&#x22; data-id=&#x22;Content&#x22; data-label=&#x22;sidebarHeader / sidebarContent / sidebarFooter&#x22; data-shape=&#x22;subroutine&#x22;>
  <rect x=&#x22;8&#x22; y=&#x22;498.40000000000003&#x22; width=&#x22;325.01199999999994&#x22; height=&#x22;36.900000000000006&#x22; rx=&#x22;0&#x22; ry=&#x22;0&#x22; fill=&#x22;var(--_node-fill)&#x22; stroke=&#x22;var(--_node-stroke)&#x22; stroke-width=&#x22;0.75&#x22; />
  <line x1=&#x22;16&#x22; y1=&#x22;498.40000000000003&#x22; x2=&#x22;16&#x22; y2=&#x22;535.3000000000001&#x22; stroke=&#x22;var(--_node-stroke)&#x22; stroke-width=&#x22;0.75&#x22; />
  <line x1=&#x22;325.01199999999994&#x22; y1=&#x22;498.40000000000003&#x22; x2=&#x22;325.01199999999994&#x22; y2=&#x22;535.3000000000001&#x22; stroke=&#x22;var(--_node-stroke)&#x22; stroke-width=&#x22;0.75&#x22; />
  <text x=&#x22;170.50599999999997&#x22; y=&#x22;516.85&#x22; text-anchor=&#x22;middle&#x22; font-size=&#x22;13&#x22; font-weight=&#x22;500&#x22; fill=&#x22;var(--_text)&#x22; dy=&#x22;4.55&#x22;>sidebarHeader / sidebarContent / sidebarFooter</text>
</g>
<g class=&#x22;node&#x22; data-id=&#x22;Item&#x22; data-label=&#x22;SidebarItemDirective&#x22; data-shape=&#x22;rectangle&#x22;>
  <rect x=&#x22;88.02799999999996&#x22; y=&#x22;575&#x22; width=&#x22;164.95600000000002&#x22; height=&#x22;36.900000000000006&#x22; rx=&#x22;0&#x22; ry=&#x22;0&#x22; fill=&#x22;var(--_node-fill)&#x22; stroke=&#x22;var(--_node-stroke)&#x22; stroke-width=&#x22;0.75&#x22; />
  <text x=&#x22;170.50599999999997&#x22; y=&#x22;593.45&#x22; text-anchor=&#x22;middle&#x22; font-size=&#x22;13&#x22; font-weight=&#x22;500&#x22; fill=&#x22;var(--_text)&#x22; dy=&#x22;4.55&#x22;>SidebarItemDirective</text>
</g>
<g class=&#x22;node&#x22; data-id=&#x22;RouterLinkActive&#x22; data-label=&#x22;routerLinkActive&#x22; data-shape=&#x22;cylinder&#x22;>
  <rect x=&#x22;99.14299999999997&#x22; y=&#x22;743.4999999999999&#x22; width=&#x22;142.726&#x22; height=&#x22;36.900000000000006&#x22; fill=&#x22;var(--_node-fill)&#x22; stroke=&#x22;none&#x22; />
  <line x1=&#x22;99.14299999999997&#x22; y1=&#x22;743.4999999999999&#x22; x2=&#x22;99.14299999999997&#x22; y2=&#x22;780.3999999999999&#x22; stroke=&#x22;var(--_node-stroke)&#x22; stroke-width=&#x22;0.75&#x22; />
  <line x1=&#x22;241.86899999999997&#x22; y1=&#x22;743.4999999999999&#x22; x2=&#x22;241.86899999999997&#x22; y2=&#x22;780.3999999999999&#x22; stroke=&#x22;var(--_node-stroke)&#x22; stroke-width=&#x22;0.75&#x22; />
  <ellipse cx=&#x22;170.50599999999997&#x22; cy=&#x22;780.3999999999999&#x22; rx=&#x22;71.363&#x22; ry=&#x22;7&#x22; fill=&#x22;var(--_node-fill)&#x22; stroke=&#x22;var(--_node-stroke)&#x22; stroke-width=&#x22;0.75&#x22; />
  <ellipse cx=&#x22;170.50599999999997&#x22; cy=&#x22;743.4999999999999&#x22; rx=&#x22;71.363&#x22; ry=&#x22;7&#x22; fill=&#x22;var(--_node-fill)&#x22; stroke=&#x22;var(--_node-stroke)&#x22; stroke-width=&#x22;0.75&#x22; />
  <text x=&#x22;170.50599999999997&#x22; y=&#x22;761.9499999999999&#x22; text-anchor=&#x22;middle&#x22; font-size=&#x22;13&#x22; font-weight=&#x22;500&#x22; fill=&#x22;var(--_text)&#x22; dy=&#x22;4.55&#x22;>routerLinkActive</text>
</g>
</svg>"
  chart="flowchart TD
    Breakpoint[(&#x22;BreakpointObserverService&#x22;)] -- isMobile --> Sidebar[SidebarComponent]
    Sidebar -- provides --> Ref((&#x22;SIDEBAR_REF&#x22;))
    Trigger[SidebarTriggerDirective] -- injects --> Ref
    Trigger -- click --> Toggle[[&#x22;toggle()&#x22;]]
    Toggle -- isMobile true --> Sheet[[&#x22;Sheet.open()/close()&#x22;]]
    Toggle -- isMobile false --> Collapsed((&#x22;collapsed model&#x22;))
    Sidebar -- isMobile true --> SheetComp[Sheet]
    Sidebar -- isMobile false --> Aside[&#x22;&lt;aside&gt;&#x22;]
    SheetComp --> Content[[&#x22;sidebarHeader / sidebarContent / sidebarFooter&#x22;]]
    Aside --> Content
    Content --> Item[SidebarItemDirective]
    Item -- aria-current --> RouterLinkActive[(&#x22;routerLinkActive&#x22;)]"
/>

The mobile drawer starts closed, and its entire content — including a trigger placed inside \`sidebarHeader\` —
lives inside it. Below the breakpoint there is nothing on screen to open it from unless the app keeps a
**second** trigger outside the \`<Sidebar>\` (its own top bar, typically), passed the panel explicitly since it
cannot resolve \`SIDEBAR_REF\` through DI from outside:

<CodeSample id="sidebar-mobile-trigger" title="A second trigger outside the panel, for the mobile drawer">
  <Lang value="angular">
    \`\`\`html title="app-shell.component.html" partial
    <button sidebarTrigger [sidebar]="sidebar" type="button" aria-label="Open navigation">
      <BarsIcon />
    </button>

    <Sidebar #sidebar="sidebar" aria-label="Main navigation">
      <!-- sidebarHeader / sidebarContent / sidebarFooter -->
    </Sidebar>
    \`\`\`
  </Lang>
</CodeSample>

The mobile drawer reuses \`Sheet\` unmodified — focus trap, \`Escape\`-to-close, focus restoration and the
\`::backdrop\` all come from the native \`<dialog>\` + \`showModal()\` — sized to the full viewport width (a fixed
\`Sheet\` width can otherwise push the in-header trigger off-screen on a narrow phone) and painted with the same
\`--sidebar\`/\`--sidebar-foreground\` tokens as the desktop panel, so a themed app gets a matching drawer with no
extra work.

## Recipes [#recipes]

### Trailing badge and disabled item [#trailing-badge-and-disabled-item]

A trailing [\`Badge\`](/galactik/display/badge) is pinned to the end of an item and dropped automatically once the
sidebar is icon-only — there is no room next to a bare icon for a pill.

\`\`\`html
<a sidebarItem routerLink="/notifications">
  <BellIcon />
  <span sidebarItemLabel>Notifications</span>
  <badge size="xs">3</badge>
</a>

<a sidebarItem href="#" disabled>
  <CogIcon />
  <span sidebarItemLabel>Locked setting</span>
</a>
\`\`\`

\`disabled\` reflects \`aria-disabled="true"\` and sets \`tabindex="-1"\` — the same contract as
[\`Link\`](/galactik/navigation/link)'s own \`disabled\`.

### \`inset\` and \`floating\` variants [#inset-and-floating-variants]

\`variant="inset"\` draws no border or fill on \`Sidebar\` itself; the encased look comes from \`sidebarInset\` on
the app's main content wrapper instead, which supplies the surface. \`variant="floating"\` needs no companion
element — it detaches with a margin, border and shadow of its own, and reserves **no** layout space, ever,
floating on top of whatever sibling content follows it.

<CodeSample id="sidebar-inset" title="The inset variant, paired with sidebarInset">
  <Lang value="angular">
    \`\`\`html title="app-shell.component.html" partial
    <div class="flex gap-2 p-2">
      <Sidebar variant="inset" aria-label="Main navigation">
        <div sidebarHeader>Sinequa</div>
        <nav sidebarContent aria-label="Main navigation">
          <div sidebarGroup>
            <a sidebarItem routerLink="/home">
              <HouseIcon />
              <span sidebarItemLabel>Home</span>
            </a>
          </div>
        </nav>
      </Sidebar>
      <main sidebarInset>App content</main>
    </div>
    \`\`\`
  </Lang>
</CodeSample>

\`floating\`/\`inset\` collapse differently from the default \`sidebar\` variant: instead of narrowing to an icon
rail, the *whole* panel slides off-screen (and is marked \`inert\` while hidden, so its own header trigger
cannot still be reached by keyboard). An app using either variant with collapse therefore needs a **third**
trigger placed outside the \`<Sidebar>\`, shown only while \`collapsed()\` is true.

### Reading the collapsed state from a projected component [#reading-the-collapsed-state-from-a-projected-component]

A component projected inside \`sidebarHeader\`/\`sidebarContent\`/\`sidebarFooter\` reads the panel's own state by
injecting \`SIDEBAR_REF\` — the same token \`SidebarTriggerDirective\` itself resolves through.

<CodeSample id="sidebar-status" title="A status dot reflecting collapsed / expanded / mobile-open">
  <Lang value="angular">
    \`\`\`ts title="sidebar-status.component.ts"
    import { Component, computed, inject } from "@angular/core";
    import { SIDEBAR_REF } from "@sinequa/galactik";

    @Component({
      selector: "app-sidebar-status",
      template: \`<span [class]="dotClass()" aria-hidden="true" [title]="label()"></span>\`,
    })
    export class SidebarStatusComponent {
      private readonly sidebar = inject(SIDEBAR_REF, { optional: true });

      protected readonly label = computed(() => {
        const sidebar = this.sidebar;
        if (!sidebar) return "";
        if (sidebar.isMobile()) return sidebar.expanded() ? "Drawer open" : "Drawer closed";
        return sidebar.collapsed() ? "Collapsed" : "Expanded";
      });

      protected readonly dotClass = computed(() => "size-2 rounded-full bg-(--bg-neutral-muted)");
    }
    \`\`\`
  </Lang>
</CodeSample>

## Options [#options]

<TypeTable
  type="{
  collapsed: { type: &#x22;boolean&#x22;, default: &#x22;false&#x22;, description: &#x22;Collapsed/expanded, two-way bindable. No persistence of its own.&#x22; },
  side: { type: '&#x22;left&#x22; | &#x22;right&#x22;', default: '&#x22;left&#x22;', description: &#x22;Edge the panel is anchored to, desktop and mobile alike.&#x22; },
  variant: { type: '&#x22;sidebar&#x22; | &#x22;floating&#x22; | &#x22;inset&#x22;', default: '&#x22;sidebar&#x22;', description: &#x22;Visual treatment — see Recipes above.&#x22; },
  &#x22;aria-label&#x22;: { type: &#x22;string | undefined&#x22;, description: &#x22;Accessible name of the panel — the <aside>'s, and the mobile <dialog>'s only name. No default.&#x22; },
}"
/>

### \`SidebarTriggerDirective\` [#sidebartriggerdirective]

<TypeTable
  type="{
  &#x22;aria-label&#x22;: { type: &#x22;string | undefined&#x22;, description: &#x22;Accessible name of the button — usually its only one, being icon-only. No default.&#x22; },
  sidebar: { type: &#x22;SidebarRef | undefined&#x22;, description: &#x22;The <Sidebar> to control, when this button isn't projected inside one.&#x22; },
}"
/>

\`SidebarTriggerDirective\` also reflects \`aria-expanded\` on its host, bound to the resolved sidebar's
\`expanded()\` signal — a screen reader announces whether activating it opens or closes the panel, whichever
viewport applies.

### \`SIDEBAR_REF\` [#sidebar_ref]

An \`InjectionToken<SidebarRef>\` a \`<Sidebar>\` provides for anything projected into it, exposing \`collapsed\`,
\`isMobile\`, \`expanded\` (all \`Signal<boolean>\`) and \`toggle()\`/\`open()\`/\`close()\` — the last three branch on
\`isMobile()\` automatically (desktop collapse vs. the mobile drawer).

## Pitfalls [#pitfalls]

<Accordions>
  <Accordion title="A Menu/Popover/Dialog projected into the sidebar opens toward the sidebar's own edge instead of out into the page">
    Fixed in the current component, but worth knowing why it happened: \`<aside>\` used to carry an
    always-active \`translateX(0)\`. Per the CSS Transforms spec, **any** transform value other than \`none\` —
    including one that moves nothing — establishes a new containing block for \`position: fixed\`/\`absolute\`
    descendants. A \`Menu\`/\`Popover\`/\`Dialog\` projected into \`sidebarContent\`/\`sidebarFooter\` is exactly such a
    descendant, and floating-ui still measures the *real* viewport for its placement decisions — so the
    computed placement gets applied against the wrong containing block, commonly looking like it "flipped" to
    the wrong side no matter which \`placement\` was requested. If you see this with a custom fork or an older
    version, check that the transform resolves to the literal keyword \`none\` whenever no slide is in progress.
  </Accordion>

  <Accordion title="A CSS custom property the panel reads through var() never resolves">
    \`--sidebar-width\`/\`--sidebar-width-icon\` must be declared on \`SidebarComponent\`'s own host (an ancestor of
    the reserved-width slot), never only on the \`<aside>\` it visually applies to — CSS custom properties only
    ever inherit downward, and the slot \`<div>\` is \`<aside>\`'s **parent**. Declaring a variable only on a
    descendant leaves an ancestor's own \`var()\` reference unresolved. The general rule: before reading a custom
    property through \`var()\` on element A, make sure it is declared on A itself or one of A's actual ancestors.
  </Accordion>

  <Accordion title="No lowercase/kebab-case alias for Sidebar itself">
    Unlike most galactik roots, \`Sidebar\` has no \`sidebar\`/\`sidebar\` lowercase alias — \`@sinequa/ui\` also exports a
    \`SidebarComponent\` whose selector is exactly \`sidebar\`, and two components matching the same element is a
    compile error. Use the exact \`Sidebar\` PascalCase tag.
  </Accordion>
</Accordions>

## What's next [#whats-next]

<Cards>
  <Card title="Sheet" href="/galactik/overlay/sheet">
    The modal panel the mobile drawer reuses unmodified.
  </Card>

  <Card title="BreakpointObserverService" href="/galactik/integration/breakpoint-observer">
    The service that decides when Sidebar swaps to its mobile drawer.
  </Card>

  <Card title="Link" href="/galactik/navigation/link">
    The same native aria-current contract SidebarItem follows.
  </Card>
</Cards>
`,a={contents:[{heading:void 0,content:"`Sidebar` is an app navigation panel: collapsible to icons on desktop, a native `<dialog>` drawer\n(`Sheet`) below the mobile breakpoint. It covers the common case — no rail, no nested\nsubmenus, no skeleton loading — with a real focusable trigger, a genuinely modal mobile drawer, and item labels\nthat stay in the accessibility tree once the panel goes icon-only."},{heading:`how-it-works`,content:"`Sidebar` renders as a native `<aside>` on desktop, and swaps to a `Sheet` anchored to\n`side()` below the 768px breakpoint (via `BreakpointObserverService`)\n— projecting the exact same `sidebarHeader`/`sidebarContent`/`sidebarFooter` content either way, nothing to\nbranch on in application code."},{heading:`how-it-works`,content:"The mobile drawer starts closed, and its entire content — including a trigger placed inside `sidebarHeader` —\nlives inside it. Below the breakpoint there is nothing on screen to open it from unless the app keeps a\n**second** trigger outside the `<Sidebar>` (its own top bar, typically), passed the panel explicitly since it\ncannot resolve `SIDEBAR_REF` through DI from outside:"},{heading:`how-it-works`,content:"The mobile drawer reuses `Sheet` unmodified — focus trap, `Escape`-to-close, focus restoration and the\n`::backdrop` all come from the native `<dialog>` + `showModal()` — sized to the full viewport width (a fixed\n`Sheet` width can otherwise push the in-header trigger off-screen on a narrow phone) and painted with the same\n`--sidebar`/`--sidebar-foreground` tokens as the desktop panel, so a themed app gets a matching drawer with no\nextra work."},{heading:`trailing-badge-and-disabled-item`,content:"A trailing `Badge` is pinned to the end of an item and dropped automatically once the\nsidebar is icon-only — there is no room next to a bare icon for a pill."},{heading:`trailing-badge-and-disabled-item`,content:'`disabled` reflects `aria-disabled="true"` and sets `tabindex="-1"` — the same contract as\n`Link`\'s own `disabled`.'},{heading:`inset-and-floating-variants`,content:'`variant="inset"` draws no border or fill on `Sidebar` itself; the encased look comes from `sidebarInset` on\nthe app\'s main content wrapper instead, which supplies the surface. `variant="floating"` needs no companion\nelement — it detaches with a margin, border and shadow of its own, and reserves **no** layout space, ever,\nfloating on top of whatever sibling content follows it.'},{heading:`inset-and-floating-variants`,content:"`floating`/`inset` collapse differently from the default `sidebar` variant: instead of narrowing to an icon\nrail, the *whole* panel slides off-screen (and is marked `inert` while hidden, so its own header trigger\ncannot still be reached by keyboard). An app using either variant with collapse therefore needs a **third**\ntrigger placed outside the `<Sidebar>`, shown only while `collapsed()` is true."},{heading:`reading-the-collapsed-state-from-a-projected-component`,content:"A component projected inside `sidebarHeader`/`sidebarContent`/`sidebarFooter` reads the panel's own state by\ninjecting `SIDEBAR_REF` — the same token `SidebarTriggerDirective` itself resolves through."},{heading:`options`,content:`<TypeTable
  type="{
  collapsed: { type: &#x22;boolean&#x22;, default: &#x22;false&#x22;, description: &#x22;Collapsed/expanded, two-way bindable. No persistence of its own.&#x22; },
  side: { type: '&#x22;left&#x22; | &#x22;right&#x22;', default: '&#x22;left&#x22;', description: &#x22;Edge the panel is anchored to, desktop and mobile alike.&#x22; },
  variant: { type: '&#x22;sidebar&#x22; | &#x22;floating&#x22; | &#x22;inset&#x22;', default: '&#x22;sidebar&#x22;', description: &#x22;Visual treatment — see Recipes above.&#x22; },
  &#x22;aria-label&#x22;: { type: &#x22;string | undefined&#x22;, description: &#x22;Accessible name of the panel — the <aside>'s, and the mobile <dialog>'s only name. No default.&#x22; },
}"
/>`},{heading:`sidebartriggerdirective`,content:`<TypeTable
  type="{
  &#x22;aria-label&#x22;: { type: &#x22;string | undefined&#x22;, description: &#x22;Accessible name of the button — usually its only one, being icon-only. No default.&#x22; },
  sidebar: { type: &#x22;SidebarRef | undefined&#x22;, description: &#x22;The <Sidebar> to control, when this button isn't projected inside one.&#x22; },
}"
/>`},{heading:`sidebartriggerdirective`,content:"`SidebarTriggerDirective` also reflects `aria-expanded` on its host, bound to the resolved sidebar's\n`expanded()` signal — a screen reader announces whether activating it opens or closes the panel, whichever\nviewport applies."},{heading:`sidebar_ref`,content:"An `InjectionToken<SidebarRef>` a `<Sidebar>` provides for anything projected into it, exposing `collapsed`,\n`isMobile`, `expanded` (all `Signal<boolean>`) and `toggle()`/`open()`/`close()` — the last three branch on\n`isMobile()` automatically (desktop collapse vs. the mobile drawer)."},{heading:`pitfalls`,content:'Fixed in the current component, but worth knowing why it happened: `<aside>` used to carry an\nalways-active `translateX(0)`. Per the CSS Transforms spec, **any** transform value other than `none` —\nincluding one that moves nothing — establishes a new containing block for `position: fixed`/`absolute`\ndescendants. A `Menu`/`Popover`/`Dialog` projected into `sidebarContent`/`sidebarFooter` is exactly such a\ndescendant, and floating-ui still measures the *real* viewport for its placement decisions — so the\ncomputed placement gets applied against the wrong containing block, commonly looking like it "flipped" to\nthe wrong side no matter which `placement` was requested. If you see this with a custom fork or an older\nversion, check that the transform resolves to the literal keyword `none` whenever no slide is in progress.'},{heading:`pitfalls`,content:"`--sidebar-width`/`--sidebar-width-icon` must be declared on `SidebarComponent`'s own host (an ancestor of\nthe reserved-width slot), never only on the `<aside>` it visually applies to — CSS custom properties only\never inherit downward, and the slot `<div>` is `<aside>`'s **parent**. Declaring a variable only on a\ndescendant leaves an ancestor's own `var()` reference unresolved. The general rule: before reading a custom\nproperty through `var()` on element A, make sure it is declared on A itself or one of A's actual ancestors."},{heading:`pitfalls`,content:"Unlike most galactik roots, `Sidebar` has no `sidebar`/`sidebar` lowercase alias — `@sinequa/ui` also exports a\n`SidebarComponent` whose selector is exactly `sidebar`, and two components matching the same element is a\ncompile error. Use the exact `Sidebar` PascalCase tag."},{heading:`whats-next`,content:`The modal panel the mobile drawer reuses unmodified.`},{heading:`whats-next`,content:`The service that decides when Sidebar swaps to its mobile drawer.`},{heading:`whats-next`,content:`The same native aria-current contract SidebarItem follows.`}],headings:[{id:`minimal-example`,content:`Minimal example`},{id:`how-it-works`,content:`How it works`},{id:`recipes`,content:`Recipes`},{id:`trailing-badge-and-disabled-item`,content:`Trailing badge and disabled item`},{id:`inset-and-floating-variants`,content:"`inset` and `floating` variants"},{id:`reading-the-collapsed-state-from-a-projected-component`,content:`Reading the collapsed state from a projected component`},{id:`options`,content:`Options`},{id:`sidebartriggerdirective`,content:"`SidebarTriggerDirective`"},{id:`sidebar_ref`,content:"`SIDEBAR_REF`"},{id:`pitfalls`,content:`Pitfalls`},{id:`whats-next`,content:`What's next`}]},o=[{depth:2,url:`#minimal-example`,title:(0,n.jsx)(n.Fragment,{children:`Minimal example`})},{depth:2,url:`#how-it-works`,title:(0,n.jsx)(n.Fragment,{children:`How it works`})},{depth:2,url:`#recipes`,title:(0,n.jsx)(n.Fragment,{children:`Recipes`})},{depth:3,url:`#trailing-badge-and-disabled-item`,title:(0,n.jsx)(n.Fragment,{children:`Trailing badge and disabled item`})},{depth:3,url:`#inset-and-floating-variants`,title:(0,n.jsxs)(n.Fragment,{children:[(0,n.jsx)(`code`,{children:`inset`}),` and `,(0,n.jsx)(`code`,{children:`floating`}),` variants`]})},{depth:3,url:`#reading-the-collapsed-state-from-a-projected-component`,title:(0,n.jsx)(n.Fragment,{children:`Reading the collapsed state from a projected component`})},{depth:2,url:`#options`,title:(0,n.jsx)(n.Fragment,{children:`Options`})},{depth:3,url:`#sidebartriggerdirective`,title:(0,n.jsx)(n.Fragment,{children:(0,n.jsx)(`code`,{children:`SidebarTriggerDirective`})})},{depth:3,url:`#sidebar_ref`,title:(0,n.jsx)(n.Fragment,{children:(0,n.jsx)(`code`,{children:`SIDEBAR_REF`})})},{depth:2,url:`#pitfalls`,title:(0,n.jsx)(n.Fragment,{children:`Pitfalls`})},{depth:2,url:`#whats-next`,title:(0,n.jsx)(n.Fragment,{children:`What's next`})}];function s(e){let t={a:`a`,code:`code`,em:`em`,h2:`h2`,h3:`h3`,p:`p`,pre:`pre`,span:`span`,strong:`strong`,...e.components},{Accordion:r,Accordions:i,Card:a,Cards:o,CodeSample:s,Lang:c,Mermaid:u,TypeTable:d}=t;return r||l(`Accordion`,!0),i||l(`Accordions`,!0),a||l(`Card`,!0),o||l(`Cards`,!0),s||l(`CodeSample`,!0),c||l(`Lang`,!0),u||l(`Mermaid`,!0),d||l(`TypeTable`,!0),(0,n.jsxs)(n.Fragment,{children:[(0,n.jsxs)(t.p,{children:[(0,n.jsx)(t.code,{children:`Sidebar`}),` is an app navigation panel: collapsible to icons on desktop, a native `,(0,n.jsx)(t.code,{children:`<dialog>`}),` drawer
(`,(0,n.jsx)(t.a,{href:`/galactik/overlay/sheet`,children:(0,n.jsx)(t.code,{children:`Sheet`})}),`) below the mobile breakpoint. It covers the common case — no rail, no nested
submenus, no skeleton loading — with a real focusable trigger, a genuinely modal mobile drawer, and item labels
that stay in the accessibility tree once the panel goes icon-only.`]}),`
`,(0,n.jsx)(t.h2,{id:`minimal-example`,children:`Minimal example`}),`
`,(0,n.jsx)(s,{id:`sidebar-basic`,title:`An app shell with a collapsible sidebar`,children:(0,n.jsx)(c,{value:`angular`,children:(0,n.jsx)(n.Fragment,{children:(0,n.jsx)(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-light":`#24292e`,"--shiki-dark":`#e1e4e8`,"--shiki-light-bg":`#fff`,"--shiki-dark-bg":`#24292e`},tabIndex:`0`,title:`app-shell.component.ts`,icon:`<svg viewBox="0 0 24 24"><path d="M1.125 0C.502 0 0 .502 0 1.125v21.75C0 23.498.502 24 1.125 24h21.75c.623 0 1.125-.502 1.125-1.125V1.125C24 .502 23.498 0 22.875 0zm17.363 9.75c.612 0 1.154.037 1.627.111a6.38 6.38 0 0 1 1.306.34v2.458a3.95 3.95 0 0 0-.643-.361 5.093 5.093 0 0 0-.717-.26 5.453 5.453 0 0 0-1.426-.2c-.3 0-.573.028-.819.086a2.1 2.1 0 0 0-.623.242c-.17.104-.3.229-.393.374a.888.888 0 0 0-.14.49c0 .196.053.373.156.529.104.156.252.304.443.444s.423.276.696.41c.273.135.582.274.926.416.47.197.892.407 1.266.628.374.222.695.473.963.753.268.279.472.598.614.957.142.359.214.776.214 1.253 0 .657-.125 1.21-.373 1.656a3.033 3.033 0 0 1-1.012 1.085 4.38 4.38 0 0 1-1.487.596c-.566.12-1.163.18-1.79.18a9.916 9.916 0 0 1-1.84-.164 5.544 5.544 0 0 1-1.512-.493v-2.63a5.033 5.033 0 0 0 3.237 1.2c.333 0 .624-.03.872-.09.249-.06.456-.144.623-.25.166-.108.29-.234.373-.38a1.023 1.023 0 0 0-.074-1.089 2.12 2.12 0 0 0-.537-.5 5.597 5.597 0 0 0-.807-.444 27.72 27.72 0 0 0-1.007-.436c-.918-.383-1.602-.852-2.053-1.405-.45-.553-.676-1.222-.676-2.005 0-.614.123-1.141.369-1.582.246-.441.58-.804 1.004-1.089a4.494 4.494 0 0 1 1.47-.629 7.536 7.536 0 0 1 1.77-.201zm-15.113.188h9.563v2.166H9.506v9.646H6.789v-9.646H3.375z" fill="currentColor" /></svg>`,children:(0,n.jsxs)(t.code,{children:[(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`import`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` { Component, signal } `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`from`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:` "@angular/core"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`;`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`import`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` {`})]}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`  SidebarComponent,`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`  SidebarHeaderDirective,`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`  SidebarContentDirective,`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`  SidebarGroupDirective,`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`  SidebarItemDirective,`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`  SidebarItemLabelDirective,`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`  SidebarTriggerDirective,`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`  PanelLeftIcon,`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`  HouseIcon,`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`  FileSearchIcon,`})}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`} `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`from`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:` "@sinequa/galactik"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`;`})]}),`
`,(0,n.jsx)(t.span,{className:`line`}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`@`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:`Component`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`({`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`  selector: `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`"app-shell"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`,`})]}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`  imports: [`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`    SidebarComponent,`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`    SidebarHeaderDirective,`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`    SidebarContentDirective,`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`    SidebarGroupDirective,`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`    SidebarItemDirective,`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`    SidebarItemLabelDirective,`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`    SidebarTriggerDirective,`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`    PanelLeftIcon,`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`    HouseIcon,`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`    FileSearchIcon,`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`  ],`})}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`  template: `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:"`"})]}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`    <div class="flex h-dvh">`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`      <Sidebar [(collapsed)]="collapsed" aria-label="Main navigation">`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`        <div sidebarHeader class="flex-row items-center justify-between">`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`          <span class="group-data-[collapsed=true]:sr-only">Sinequa</span>`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`          <button sidebarTrigger type="button" [attr.aria-label]="collapsed() ? 'Expand navigation' : 'Collapse navigation'">`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`            <PanelLeftIcon />`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`          </button>`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`        </div>`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`        <nav sidebarContent aria-label="Main navigation">`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`          <div sidebarGroup>`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`            <a sidebarItem routerLink="/home">`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`              <HouseIcon />`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`              <span sidebarItemLabel>Home</span>`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`            </a>`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`            <a sidebarItem routerLink="/search">`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`              <FileSearchIcon />`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`              <span sidebarItemLabel>Search</span>`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`            </a>`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`          </div>`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`        </nav>`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`      </Sidebar>`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`      <main class="flex-1 overflow-auto"><router-outlet /></main>`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`    </div>`})}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:"  `"}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`,`})]}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`})`})}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`export`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:` class`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:` AppShellComponent`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` {`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#E36209`,"--shiki-dark":`#FFAB70`},children:`  collapsed`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:` =`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:` signal`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`(`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#005CC5`,"--shiki-dark":`#79B8FF`},children:`false`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`);`})]}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`}`})})]})})})})}),`
`,(0,n.jsx)(t.h2,{id:`how-it-works`,children:`How it works`}),`
`,(0,n.jsxs)(t.p,{children:[(0,n.jsx)(t.code,{children:`Sidebar`}),` renders as a native `,(0,n.jsx)(t.code,{children:`<aside>`}),` on desktop, and swaps to a `,(0,n.jsx)(t.a,{href:`/galactik/overlay/sheet`,children:(0,n.jsx)(t.code,{children:`Sheet`})}),` anchored to
`,(0,n.jsx)(t.code,{children:`side()`}),` below the 768px breakpoint (via `,(0,n.jsx)(t.a,{href:`/galactik/integration/breakpoint-observer`,children:(0,n.jsx)(t.code,{children:`BreakpointObserverService`})}),`)
— projecting the exact same `,(0,n.jsx)(t.code,{children:`sidebarHeader`}),`/`,(0,n.jsx)(t.code,{children:`sidebarContent`}),`/`,(0,n.jsx)(t.code,{children:`sidebarFooter`}),` content either way, nothing to
branch on in application code.`]}),`
`,(0,n.jsx)(u,{svg:`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 732.0288333333333 795.3999999999999" width="732.0288333333333" height="795.3999999999999" style="--bg:var(--color-fd-card);--fg:var(--color-fd-foreground);--line:var(--color-fd-muted-foreground);--accent:var(--color-fd-primary);--muted:var(--color-fd-muted-foreground);--surface:var(--color-fd-secondary);--border:color-mix(in oklab, var(--color-fd-muted-foreground) 70%, var(--color-fd-border))">
<style>
  
  text { font-family: inherit; }
  svg {
    /* Derived from --bg and --fg (overridable via --line, --accent, etc.) */
    --_text:          var(--fg);
    --_text-sec:      var(--muted, color-mix(in srgb, var(--fg) 60%, var(--bg)));
    --_text-muted:    var(--muted, color-mix(in srgb, var(--fg) 40%, var(--bg)));
    --_text-faint:    color-mix(in srgb, var(--fg) 25%, var(--bg));
    --_line:          var(--line, color-mix(in srgb, var(--fg) 50%, var(--bg)));
    --_arrow:         var(--accent, color-mix(in srgb, var(--fg) 85%, var(--bg)));
    --_node-fill:     var(--surface, color-mix(in srgb, var(--fg) 3%, var(--bg)));
    --_node-stroke:   var(--border, color-mix(in srgb, var(--fg) 20%, var(--bg)));
    --_group-fill:    var(--bg);
    --_group-hdr:     color-mix(in srgb, var(--fg) 5%, var(--bg));
    --_inner-stroke:  color-mix(in srgb, var(--fg) 12%, var(--bg));
    --_key-badge:     color-mix(in srgb, var(--fg) 10%, var(--bg));
  }
</style>
<defs>
  <marker id="arrowhead" markerWidth="8" markerHeight="5" refX="7" refY="2.5" orient="auto">
    <polygon points="0 0, 8 2.5, 0 5" fill="var(--_arrow)" stroke="var(--_arrow)" stroke-width="0.75" stroke-linejoin="round" />
  </marker>
  <marker id="arrowhead-start" markerWidth="8" markerHeight="5" refX="1" refY="2.5" orient="auto-start-reverse">
    <polygon points="8 0, 0 2.5, 8 5" fill="var(--_arrow)" stroke="var(--_arrow)" stroke-width="0.75" stroke-linejoin="round" />
  </marker>
</defs>
<polyline class="edge" data-from="Breakpoint" data-to="Sidebar" data-style="solid" data-arrow-start="false" data-arrow-end="true" data-label="isMobile" points="225.8585,58.900000000000006 225.8585,168.2" fill="none" stroke="var(--_line)" stroke-width="1" marker-end="url(#arrowhead)" />
<polyline class="edge" data-from="Sidebar" data-to="Ref" data-style="solid" data-arrow-start="false" data-arrow-end="true" data-label="provides" points="264.504,205.10000000000002 264.504,224.10000000000002 361.1068333333333,224.10000000000002 361.1068333333333,292.40000000000003 373.42025,292.40000000000003 373.42025,297.40000000000003" fill="none" stroke="var(--_line)" stroke-width="1" marker-end="url(#arrowhead)" />
<polyline class="edge" data-from="Trigger" data-to="Ref" data-style="solid" data-arrow-start="false" data-arrow-end="true" data-label="injects" points="455.08325,44.900000000000006 455.08325,224.10000000000002 426.9625833333333,224.10000000000002 426.9625833333333,292.40000000000003 422.08691666666664,292.40000000000003 422.08691666666664,297.40000000000003" fill="none" stroke="var(--_line)" stroke-width="1" marker-end="url(#arrowhead)" />
<polyline class="edge" data-from="Trigger" data-to="Toggle" data-style="solid" data-arrow-start="false" data-arrow-end="true" data-label="click" points="517.9725833333333,44.900000000000006 517.9725833333333,80.89999999999999 541.2175833333333,80.89999999999999 541.2175833333333,168.2" fill="none" stroke="var(--_line)" stroke-width="1" marker-end="url(#arrowhead)" />
<polyline class="edge" data-from="Toggle" data-to="Sheet" data-style="solid" data-arrow-start="false" data-arrow-end="true" data-label="isMobile true" points="555.37225,205.10000000000002 555.37225,210.10000000000002 632.4098333333333,210.10000000000002 632.4098333333333,297.40000000000003" fill="none" stroke="var(--_line)" stroke-width="1" marker-end="url(#arrowhead)" />
<polyline class="edge" data-from="Toggle" data-to="Collapsed" data-style="solid" data-arrow-start="false" data-arrow-end="true" data-label="isMobile false" points="527.0629166666666,205.10000000000002 527.0629166666666,486.4000000000001 450.0253333333333,486.4000000000001 450.0253333333333,575" fill="none" stroke="var(--_line)" stroke-width="1" marker-end="url(#arrowhead)" />
<polyline class="edge" data-from="Sidebar" data-to="SheetComp" data-style="solid" data-arrow-start="false" data-arrow-end="true" data-label="isMobile true" points="187.213,205.10000000000002 187.213,333.20000000000005 115.15350000000001,333.20000000000005 115.15350000000001,413.50000000000006" fill="none" stroke="var(--_line)" stroke-width="1" marker-end="url(#arrowhead)" />
<polyline class="edge" data-from="Sidebar" data-to="Aside" data-style="solid" data-arrow-start="false" data-arrow-end="true" data-label="isMobile false" points="225.8585,205.10000000000002 225.8585,413.50000000000006" fill="none" stroke="var(--_line)" stroke-width="1" marker-end="url(#arrowhead)" />
<polyline class="edge" data-from="SheetComp" data-to="Content" data-style="solid" data-arrow-start="false" data-arrow-end="true" points="115.15349999999998,450.4000000000001 115.15349999999998,474.4000000000001 170.50599999999997,474.4000000000001 170.50599999999997,498.40000000000003" fill="none" stroke="var(--_line)" stroke-width="1" marker-end="url(#arrowhead)" />
<polyline class="edge" data-from="Aside" data-to="Content" data-style="solid" data-arrow-start="false" data-arrow-end="true" points="225.8585,450.4000000000001 225.8585,474.4000000000001 170.50599999999997,474.4000000000001 170.50599999999997,498.40000000000003" fill="none" stroke="var(--_line)" stroke-width="1" marker-end="url(#arrowhead)" />
<polyline class="edge" data-from="Content" data-to="Item" data-style="solid" data-arrow-start="false" data-arrow-end="true" points="170.50599999999997,535.3 170.50599999999997,575" fill="none" stroke="var(--_line)" stroke-width="1" marker-end="url(#arrowhead)" />
<polyline class="edge" data-from="Item" data-to="RouterLinkActive" data-style="solid" data-arrow-start="false" data-arrow-end="true" data-label="aria-current" points="170.50599999999997,611.9 170.50599999999997,736.4999999999999" fill="none" stroke="var(--_line)" stroke-width="1" marker-end="url(#arrowhead)" />
<g class="edge-label" data-from="Breakpoint" data-to="Sidebar" data-label="isMobile">
  <rect x="196.8585" y="101.9" width="57.44800000000001" height="30.3" rx="2" ry="2" fill="var(--bg)" stroke="var(--_inner-stroke)" stroke-width="1" />
  <text x="225.58249999999998" y="117.05000000000001" text-anchor="middle" font-size="11" font-weight="400" fill="var(--_text-sec)" dy="3.8499999999999996">isMobile</text>
</g>
<g class="edge-label" data-from="Sidebar" data-to="Ref" data-label="provides">
  <rect x="330.6068333333333" y="231.10000000000002" width="60.418000000000006" height="30.3" rx="2" ry="2" fill="var(--bg)" stroke="var(--_inner-stroke)" stroke-width="1" />
  <text x="360.81583333333333" y="246.25000000000003" text-anchor="middle" font-size="11" font-weight="400" fill="var(--_text-sec)" dy="3.8499999999999996">provides</text>
</g>
<g class="edge-label" data-from="Trigger" data-to="Ref" data-label="injects">
  <rect x="402.4625833333333" y="231.10000000000002" width="48.538000000000004" height="30.3" rx="2" ry="2" fill="var(--bg)" stroke="var(--_inner-stroke)" stroke-width="1" />
  <text x="426.73158333333333" y="246.25000000000003" text-anchor="middle" font-size="11" font-weight="400" fill="var(--_text-sec)" dy="3.8499999999999996">injects</text>
</g>
<g class="edge-label" data-from="Trigger" data-to="Toggle" data-label="click">
  <rect x="520.7175833333333" y="87.9" width="40.221999999999994" height="30.3" rx="2" ry="2" fill="var(--bg)" stroke="var(--_inner-stroke)" stroke-width="1" />
  <text x="540.8285833333333" y="103.05000000000001" text-anchor="middle" font-size="11" font-weight="400" fill="var(--_text-sec)" dy="3.8499999999999996">click</text>
</g>
<g class="edge-label" data-from="Toggle" data-to="Sheet" data-label="isMobile true">
  <rect x="592.9098333333333" y="217.10000000000002" width="78.23800000000001" height="30.3" rx="2" ry="2" fill="var(--bg)" stroke="var(--_inner-stroke)" stroke-width="1" />
  <text x="632.0288333333333" y="232.25000000000003" text-anchor="middle" font-size="11" font-weight="400" fill="var(--_text-sec)" dy="3.8499999999999996">isMobile true</text>
</g>
<g class="edge-label" data-from="Toggle" data-to="Collapsed" data-label="isMobile false">
  <rect x="409.0253333333333" y="493.4000000000001" width="81.80200000000002" height="30.3" rx="2" ry="2" fill="var(--bg)" stroke="var(--_inner-stroke)" stroke-width="1" />
  <text x="449.92633333333333" y="508.55000000000007" text-anchor="middle" font-size="11" font-weight="400" fill="var(--_text-sec)" dy="3.8499999999999996">isMobile false</text>
</g>
<g class="edge-label" data-from="Sidebar" data-to="SheetComp" data-label="isMobile true">
  <rect x="75.65350000000001" y="340.20000000000005" width="78.23800000000001" height="30.3" rx="2" ry="2" fill="var(--bg)" stroke="var(--_inner-stroke)" stroke-width="1" />
  <text x="114.77250000000001" y="355.35" text-anchor="middle" font-size="11" font-weight="400" fill="var(--_text-sec)" dy="3.8499999999999996">isMobile true</text>
</g>
<g class="edge-label" data-from="Sidebar" data-to="Aside" data-label="isMobile false">
  <rect x="184.8585" y="340.20000000000005" width="81.80200000000002" height="30.3" rx="2" ry="2" fill="var(--bg)" stroke="var(--_inner-stroke)" stroke-width="1" />
  <text x="225.7595" y="355.35" text-anchor="middle" font-size="11" font-weight="400" fill="var(--_text-sec)" dy="3.8499999999999996">isMobile false</text>
</g>
<g class="edge-label" data-from="Item" data-to="RouterLinkActive" data-label="aria-current">
  <rect x="132.50599999999997" y="663.1999999999999" width="75.26800000000001" height="30.3" rx="2" ry="2" fill="var(--bg)" stroke="var(--_inner-stroke)" stroke-width="1" />
  <text x="170.14" y="678.3499999999999" text-anchor="middle" font-size="11" font-weight="400" fill="var(--_text-sec)" dy="3.8499999999999996">aria-current</text>
</g>
<g class="node" data-id="Breakpoint" data-label="BreakpointObserverService" data-shape="cylinder">
  <rect x="119.6685" y="15" width="212.37999999999997" height="36.900000000000006" fill="var(--_node-fill)" stroke="none" />
  <line x1="119.6685" y1="15" x2="119.6685" y2="51.900000000000006" stroke="var(--_node-stroke)" stroke-width="0.75" />
  <line x1="332.0485" y1="15" x2="332.0485" y2="51.900000000000006" stroke="var(--_node-stroke)" stroke-width="0.75" />
  <ellipse cx="225.8585" cy="51.900000000000006" rx="106.18999999999998" ry="7" fill="var(--_node-fill)" stroke="var(--_node-stroke)" stroke-width="0.75" />
  <ellipse cx="225.8585" cy="15" rx="106.18999999999998" ry="7" fill="var(--_node-fill)" stroke="var(--_node-stroke)" stroke-width="0.75" />
  <text x="225.8585" y="33.45" text-anchor="middle" font-size="13" font-weight="500" fill="var(--_text)" dy="4.55">BreakpointObserverService</text>
</g>
<g class="node" data-id="Sidebar" data-label="SidebarComponent" data-shape="rectangle">
  <rect x="148.5675" y="168.2" width="154.582" height="36.900000000000006" rx="0" ry="0" fill="var(--_node-fill)" stroke="var(--_node-stroke)" stroke-width="0.75" />
  <text x="225.8585" y="186.64999999999998" text-anchor="middle" font-size="13" font-weight="500" fill="var(--_text)" dy="4.55">SidebarComponent</text>
</g>
<g class="node" data-id="Ref" data-label="SIDEBAR_REF" data-shape="circle">
  <circle cx="397.7535833333333" cy="370.40000000000003" r="73" fill="var(--_node-fill)" stroke="var(--_node-stroke)" stroke-width="0.75" />
  <text x="397.7535833333333" y="370.40000000000003" text-anchor="middle" font-size="13" font-weight="500" fill="var(--_text)" dy="4.55">SIDEBAR_REF</text>
</g>
<g class="node" data-id="Trigger" data-label="SidebarTriggerDirective" data-shape="rectangle">
  <rect x="392.1939166666667" y="8" width="188.66799999999995" height="36.900000000000006" rx="0" ry="0" fill="var(--_node-fill)" stroke="var(--_node-stroke)" stroke-width="0.75" />
  <text x="486.52791666666667" y="26.450000000000003" text-anchor="middle" font-size="13" font-weight="500" fill="var(--_text)" dy="4.55">SidebarTriggerDirective</text>
</g>
<g class="node" data-id="Toggle" data-label="toggle()" data-shape="subroutine">
  <rect x="498.7535833333333" y="168.2" width="84.928" height="36.900000000000006" rx="0" ry="0" fill="var(--_node-fill)" stroke="var(--_node-stroke)" stroke-width="0.75" />
  <line x1="506.7535833333333" y1="168.2" x2="506.7535833333333" y2="205.1" stroke="var(--_node-stroke)" stroke-width="0.75" />
  <line x1="575.6815833333333" y1="168.2" x2="575.6815833333333" y2="205.1" stroke="var(--_node-stroke)" stroke-width="0.75" />
  <text x="541.2175833333333" y="186.64999999999998" text-anchor="middle" font-size="13" font-weight="500" fill="var(--_text)" dy="4.55">toggle()</text>
</g>
<g class="node" data-id="Sheet" data-label="Sheet.open()/close()" data-shape="subroutine">
  <rect x="552.5253333333333" y="297.40000000000003" width="159.769" height="36.900000000000006" rx="0" ry="0" fill="var(--_node-fill)" stroke="var(--_node-stroke)" stroke-width="0.75" />
  <line x1="560.5253333333333" y1="297.40000000000003" x2="560.5253333333333" y2="334.30000000000007" stroke="var(--_node-stroke)" stroke-width="0.75" />
  <line x1="704.2943333333333" y1="297.40000000000003" x2="704.2943333333333" y2="334.30000000000007" stroke="var(--_node-stroke)" stroke-width="0.75" />
  <text x="632.4098333333333" y="315.85" text-anchor="middle" font-size="13" font-weight="500" fill="var(--_text)" dy="4.55">Sheet.open()/close()</text>
</g>
<g class="node" data-id="Collapsed" data-label="collapsed model" data-shape="circle">
  <circle cx="450.0253333333333" cy="649.5" r="74.5" fill="var(--_node-fill)" stroke="var(--_node-stroke)" stroke-width="0.75" />
  <text x="450.0253333333333" y="649.5" text-anchor="middle" font-size="13" font-weight="500" fill="var(--_text)" dy="4.55">collapsed model</text>
</g>
<g class="node" data-id="SheetComp" data-label="Sheet" data-shape="rectangle">
  <rect x="77.13549999999998" y="413.50000000000006" width="76.036" height="36.900000000000006" rx="0" ry="0" fill="var(--_node-fill)" stroke="var(--_node-stroke)" stroke-width="0.75" />
  <text x="115.15349999999998" y="431.95000000000005" text-anchor="middle" font-size="13" font-weight="500" fill="var(--_text)" dy="4.55">Sheet</text>
</g>
<g class="node" data-id="Aside" data-label="&lt;aside&gt;" data-shape="rectangle">
  <rect x="181.17149999999998" y="413.50000000000006" width="89.374" height="36.900000000000006" rx="0" ry="0" fill="var(--_node-fill)" stroke="var(--_node-stroke)" stroke-width="0.75" />
  <text x="225.8585" y="431.95000000000005" text-anchor="middle" font-size="13" font-weight="500" fill="var(--_text)" dy="4.55">&lt;aside&gt;</text>
</g>
<g class="node" data-id="Content" data-label="sidebarHeader / sidebarContent / sidebarFooter" data-shape="subroutine">
  <rect x="8" y="498.40000000000003" width="325.01199999999994" height="36.900000000000006" rx="0" ry="0" fill="var(--_node-fill)" stroke="var(--_node-stroke)" stroke-width="0.75" />
  <line x1="16" y1="498.40000000000003" x2="16" y2="535.3000000000001" stroke="var(--_node-stroke)" stroke-width="0.75" />
  <line x1="325.01199999999994" y1="498.40000000000003" x2="325.01199999999994" y2="535.3000000000001" stroke="var(--_node-stroke)" stroke-width="0.75" />
  <text x="170.50599999999997" y="516.85" text-anchor="middle" font-size="13" font-weight="500" fill="var(--_text)" dy="4.55">sidebarHeader / sidebarContent / sidebarFooter</text>
</g>
<g class="node" data-id="Item" data-label="SidebarItemDirective" data-shape="rectangle">
  <rect x="88.02799999999996" y="575" width="164.95600000000002" height="36.900000000000006" rx="0" ry="0" fill="var(--_node-fill)" stroke="var(--_node-stroke)" stroke-width="0.75" />
  <text x="170.50599999999997" y="593.45" text-anchor="middle" font-size="13" font-weight="500" fill="var(--_text)" dy="4.55">SidebarItemDirective</text>
</g>
<g class="node" data-id="RouterLinkActive" data-label="routerLinkActive" data-shape="cylinder">
  <rect x="99.14299999999997" y="743.4999999999999" width="142.726" height="36.900000000000006" fill="var(--_node-fill)" stroke="none" />
  <line x1="99.14299999999997" y1="743.4999999999999" x2="99.14299999999997" y2="780.3999999999999" stroke="var(--_node-stroke)" stroke-width="0.75" />
  <line x1="241.86899999999997" y1="743.4999999999999" x2="241.86899999999997" y2="780.3999999999999" stroke="var(--_node-stroke)" stroke-width="0.75" />
  <ellipse cx="170.50599999999997" cy="780.3999999999999" rx="71.363" ry="7" fill="var(--_node-fill)" stroke="var(--_node-stroke)" stroke-width="0.75" />
  <ellipse cx="170.50599999999997" cy="743.4999999999999" rx="71.363" ry="7" fill="var(--_node-fill)" stroke="var(--_node-stroke)" stroke-width="0.75" />
  <text x="170.50599999999997" y="761.9499999999999" text-anchor="middle" font-size="13" font-weight="500" fill="var(--_text)" dy="4.55">routerLinkActive</text>
</g>
</svg>`,chart:`flowchart TD
    Breakpoint[("BreakpointObserverService")] -- isMobile --> Sidebar[SidebarComponent]
    Sidebar -- provides --> Ref(("SIDEBAR_REF"))
    Trigger[SidebarTriggerDirective] -- injects --> Ref
    Trigger -- click --> Toggle[["toggle()"]]
    Toggle -- isMobile true --> Sheet[["Sheet.open()/close()"]]
    Toggle -- isMobile false --> Collapsed(("collapsed model"))
    Sidebar -- isMobile true --> SheetComp[Sheet]
    Sidebar -- isMobile false --> Aside["&lt;aside&gt;"]
    SheetComp --> Content[["sidebarHeader / sidebarContent / sidebarFooter"]]
    Aside --> Content
    Content --> Item[SidebarItemDirective]
    Item -- aria-current --> RouterLinkActive[("routerLinkActive")]`}),`
`,(0,n.jsxs)(t.p,{children:[`The mobile drawer starts closed, and its entire content — including a trigger placed inside `,(0,n.jsx)(t.code,{children:`sidebarHeader`}),` —
lives inside it. Below the breakpoint there is nothing on screen to open it from unless the app keeps a
`,(0,n.jsx)(t.strong,{children:`second`}),` trigger outside the `,(0,n.jsx)(t.code,{children:`<Sidebar>`}),` (its own top bar, typically), passed the panel explicitly since it
cannot resolve `,(0,n.jsx)(t.code,{children:`SIDEBAR_REF`}),` through DI from outside:`]}),`
`,(0,n.jsx)(s,{id:`sidebar-mobile-trigger`,title:`A second trigger outside the panel, for the mobile drawer`,children:(0,n.jsx)(c,{value:`angular`,children:(0,n.jsx)(n.Fragment,{children:(0,n.jsx)(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-light":`#24292e`,"--shiki-dark":`#e1e4e8`,"--shiki-light-bg":`#fff`,"--shiki-dark-bg":`#24292e`},tabIndex:`0`,title:`app-shell.component.html`,icon:`<svg viewBox="0 0 24 24"><path d="M 6,1 C 4.354992,1 3,2.354992 3,4 v 16 c 0,1.645008 1.354992,3 3,3 h 12 c 1.645008,0 3,-1.354992 3,-3 V 8 7 A 1.0001,1.0001 0 0 0 20.707031,6.2929687 l -5,-5 A 1.0001,1.0001 0 0 0 15,1 h -1 z m 0,2 h 7 v 3 c 0,1.645008 1.354992,3 3,3 h 3 v 11 c 0,0.564129 -0.435871,1 -1,1 H 6 C 5.4358712,21 5,20.564129 5,20 V 4 C 5,3.4358712 5.4358712,3 6,3 Z M 15,3.4140625 18.585937,7 H 16 C 15.435871,7 15,6.5641288 15,6 Z" fill="currentColor" /></svg>`,children:(0,n.jsxs)(t.code,{children:[(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`<`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#22863A`,"--shiki-dark":`#85E89D`},children:`button`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:` sidebarTrigger`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:` [sidebar]`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`=`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`"sidebar"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:` type`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`=`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`"button"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:` aria-label`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`=`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`"Open navigation"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`>`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`  <`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#B31D28`,"--shiki-light-font-style":`italic`,"--shiki-dark":`#FDAEB7`,"--shiki-dark-font-style":`italic`},children:`BarsIcon`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` />`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`</`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#22863A`,"--shiki-dark":`#85E89D`},children:`button`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`>`})]}),`
`,(0,n.jsx)(t.span,{className:`line`}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`<`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#B31D28`,"--shiki-light-font-style":`italic`,"--shiki-dark":`#FDAEB7`,"--shiki-dark-font-style":`italic`},children:`Sidebar`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:` #sidebar`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`=`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`"sidebar"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:` aria-label`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`=`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`"Main navigation"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`>`})]}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#6A737D`,"--shiki-dark":`#6A737D`},children:`  <!-- sidebarHeader / sidebarContent / sidebarFooter -->`})}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`</`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#B31D28`,"--shiki-light-font-style":`italic`,"--shiki-dark":`#FDAEB7`,"--shiki-dark-font-style":`italic`},children:`Sidebar`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`>`})]})]})})})})}),`
`,(0,n.jsxs)(t.p,{children:[`The mobile drawer reuses `,(0,n.jsx)(t.code,{children:`Sheet`}),` unmodified — focus trap, `,(0,n.jsx)(t.code,{children:`Escape`}),`-to-close, focus restoration and the
`,(0,n.jsx)(t.code,{children:`::backdrop`}),` all come from the native `,(0,n.jsx)(t.code,{children:`<dialog>`}),` + `,(0,n.jsx)(t.code,{children:`showModal()`}),` — sized to the full viewport width (a fixed
`,(0,n.jsx)(t.code,{children:`Sheet`}),` width can otherwise push the in-header trigger off-screen on a narrow phone) and painted with the same
`,(0,n.jsx)(t.code,{children:`--sidebar`}),`/`,(0,n.jsx)(t.code,{children:`--sidebar-foreground`}),` tokens as the desktop panel, so a themed app gets a matching drawer with no
extra work.`]}),`
`,(0,n.jsx)(t.h2,{id:`recipes`,children:`Recipes`}),`
`,(0,n.jsx)(t.h3,{id:`trailing-badge-and-disabled-item`,children:`Trailing badge and disabled item`}),`
`,(0,n.jsxs)(t.p,{children:[`A trailing `,(0,n.jsx)(t.a,{href:`/galactik/display/badge`,children:(0,n.jsx)(t.code,{children:`Badge`})}),` is pinned to the end of an item and dropped automatically once the
sidebar is icon-only — there is no room next to a bare icon for a pill.`]}),`
`,(0,n.jsx)(n.Fragment,{children:(0,n.jsx)(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-light":`#24292e`,"--shiki-dark":`#e1e4e8`,"--shiki-light-bg":`#fff`,"--shiki-dark-bg":`#24292e`},tabIndex:`0`,icon:`<svg viewBox="0 0 24 24"><path d="M 6,1 C 4.354992,1 3,2.354992 3,4 v 16 c 0,1.645008 1.354992,3 3,3 h 12 c 1.645008,0 3,-1.354992 3,-3 V 8 7 A 1.0001,1.0001 0 0 0 20.707031,6.2929687 l -5,-5 A 1.0001,1.0001 0 0 0 15,1 h -1 z m 0,2 h 7 v 3 c 0,1.645008 1.354992,3 3,3 h 3 v 11 c 0,0.564129 -0.435871,1 -1,1 H 6 C 5.4358712,21 5,20.564129 5,20 V 4 C 5,3.4358712 5.4358712,3 6,3 Z M 15,3.4140625 18.585937,7 H 16 C 15.435871,7 15,6.5641288 15,6 Z" fill="currentColor" /></svg>`,children:(0,n.jsxs)(t.code,{children:[(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`<`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#22863A`,"--shiki-dark":`#85E89D`},children:`a`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:` sidebarItem`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:` routerLink`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`=`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`"/notifications"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`>`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`  <`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#B31D28`,"--shiki-light-font-style":`italic`,"--shiki-dark":`#FDAEB7`,"--shiki-dark-font-style":`italic`},children:`BellIcon`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` />`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`  <`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#22863A`,"--shiki-dark":`#85E89D`},children:`span`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:` sidebarItemLabel`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`>Notifications</`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#22863A`,"--shiki-dark":`#85E89D`},children:`span`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`>`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`  <`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#B31D28`,"--shiki-light-font-style":`italic`,"--shiki-dark":`#FDAEB7`,"--shiki-dark-font-style":`italic`},children:`badge`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:` size`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`=`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`"xs"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`>3</`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#B31D28`,"--shiki-light-font-style":`italic`,"--shiki-dark":`#FDAEB7`,"--shiki-dark-font-style":`italic`},children:`badge`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`>`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`</`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#22863A`,"--shiki-dark":`#85E89D`},children:`a`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`>`})]}),`
`,(0,n.jsx)(t.span,{className:`line`}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`<`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#22863A`,"--shiki-dark":`#85E89D`},children:`a`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:` sidebarItem`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:` href`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`=`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`"#"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:` disabled`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`>`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`  <`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#B31D28`,"--shiki-light-font-style":`italic`,"--shiki-dark":`#FDAEB7`,"--shiki-dark-font-style":`italic`},children:`CogIcon`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` />`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`  <`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#22863A`,"--shiki-dark":`#85E89D`},children:`span`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:` sidebarItemLabel`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`>Locked setting</`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#22863A`,"--shiki-dark":`#85E89D`},children:`span`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`>`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`</`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#22863A`,"--shiki-dark":`#85E89D`},children:`a`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`>`})]})]})})}),`
`,(0,n.jsxs)(t.p,{children:[(0,n.jsx)(t.code,{children:`disabled`}),` reflects `,(0,n.jsx)(t.code,{children:`aria-disabled="true"`}),` and sets `,(0,n.jsx)(t.code,{children:`tabindex="-1"`}),` — the same contract as
`,(0,n.jsx)(t.a,{href:`/galactik/navigation/link`,children:(0,n.jsx)(t.code,{children:`Link`})}),`'s own `,(0,n.jsx)(t.code,{children:`disabled`}),`.`]}),`
`,(0,n.jsxs)(t.h3,{id:`inset-and-floating-variants`,children:[(0,n.jsx)(t.code,{children:`inset`}),` and `,(0,n.jsx)(t.code,{children:`floating`}),` variants`]}),`
`,(0,n.jsxs)(t.p,{children:[(0,n.jsx)(t.code,{children:`variant="inset"`}),` draws no border or fill on `,(0,n.jsx)(t.code,{children:`Sidebar`}),` itself; the encased look comes from `,(0,n.jsx)(t.code,{children:`sidebarInset`}),` on
the app's main content wrapper instead, which supplies the surface. `,(0,n.jsx)(t.code,{children:`variant="floating"`}),` needs no companion
element — it detaches with a margin, border and shadow of its own, and reserves `,(0,n.jsx)(t.strong,{children:`no`}),` layout space, ever,
floating on top of whatever sibling content follows it.`]}),`
`,(0,n.jsx)(s,{id:`sidebar-inset`,title:`The inset variant, paired with sidebarInset`,children:(0,n.jsx)(c,{value:`angular`,children:(0,n.jsx)(n.Fragment,{children:(0,n.jsx)(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-light":`#24292e`,"--shiki-dark":`#e1e4e8`,"--shiki-light-bg":`#fff`,"--shiki-dark-bg":`#24292e`},tabIndex:`0`,title:`app-shell.component.html`,icon:`<svg viewBox="0 0 24 24"><path d="M 6,1 C 4.354992,1 3,2.354992 3,4 v 16 c 0,1.645008 1.354992,3 3,3 h 12 c 1.645008,0 3,-1.354992 3,-3 V 8 7 A 1.0001,1.0001 0 0 0 20.707031,6.2929687 l -5,-5 A 1.0001,1.0001 0 0 0 15,1 h -1 z m 0,2 h 7 v 3 c 0,1.645008 1.354992,3 3,3 h 3 v 11 c 0,0.564129 -0.435871,1 -1,1 H 6 C 5.4358712,21 5,20.564129 5,20 V 4 C 5,3.4358712 5.4358712,3 6,3 Z M 15,3.4140625 18.585937,7 H 16 C 15.435871,7 15,6.5641288 15,6 Z" fill="currentColor" /></svg>`,children:(0,n.jsxs)(t.code,{children:[(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`<`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#22863A`,"--shiki-dark":`#85E89D`},children:`div`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:` class`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`=`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`"flex gap-2 p-2"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`>`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`  <`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#B31D28`,"--shiki-light-font-style":`italic`,"--shiki-dark":`#FDAEB7`,"--shiki-dark-font-style":`italic`},children:`Sidebar`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:` variant`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`=`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`"inset"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:` aria-label`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`=`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`"Main navigation"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`>`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`    <`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#22863A`,"--shiki-dark":`#85E89D`},children:`div`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:` sidebarHeader`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`>Sinequa</`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#22863A`,"--shiki-dark":`#85E89D`},children:`div`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`>`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`    <`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#22863A`,"--shiki-dark":`#85E89D`},children:`nav`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:` sidebarContent`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:` aria-label`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`=`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`"Main navigation"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`>`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`      <`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#22863A`,"--shiki-dark":`#85E89D`},children:`div`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:` sidebarGroup`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`>`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`        <`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#22863A`,"--shiki-dark":`#85E89D`},children:`a`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:` sidebarItem`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:` routerLink`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`=`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`"/home"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`>`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`          <`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#B31D28`,"--shiki-light-font-style":`italic`,"--shiki-dark":`#FDAEB7`,"--shiki-dark-font-style":`italic`},children:`HouseIcon`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` />`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`          <`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#22863A`,"--shiki-dark":`#85E89D`},children:`span`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:` sidebarItemLabel`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`>Home</`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#22863A`,"--shiki-dark":`#85E89D`},children:`span`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`>`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`        </`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#22863A`,"--shiki-dark":`#85E89D`},children:`a`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`>`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`      </`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#22863A`,"--shiki-dark":`#85E89D`},children:`div`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`>`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`    </`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#22863A`,"--shiki-dark":`#85E89D`},children:`nav`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`>`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`  </`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#B31D28`,"--shiki-light-font-style":`italic`,"--shiki-dark":`#FDAEB7`,"--shiki-dark-font-style":`italic`},children:`Sidebar`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`>`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`  <`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#22863A`,"--shiki-dark":`#85E89D`},children:`main`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:` sidebarInset`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`>App content</`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#22863A`,"--shiki-dark":`#85E89D`},children:`main`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`>`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`</`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#22863A`,"--shiki-dark":`#85E89D`},children:`div`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`>`})]})]})})})})}),`
`,(0,n.jsxs)(t.p,{children:[(0,n.jsx)(t.code,{children:`floating`}),`/`,(0,n.jsx)(t.code,{children:`inset`}),` collapse differently from the default `,(0,n.jsx)(t.code,{children:`sidebar`}),` variant: instead of narrowing to an icon
rail, the `,(0,n.jsx)(t.em,{children:`whole`}),` panel slides off-screen (and is marked `,(0,n.jsx)(t.code,{children:`inert`}),` while hidden, so its own header trigger
cannot still be reached by keyboard). An app using either variant with collapse therefore needs a `,(0,n.jsx)(t.strong,{children:`third`}),`
trigger placed outside the `,(0,n.jsx)(t.code,{children:`<Sidebar>`}),`, shown only while `,(0,n.jsx)(t.code,{children:`collapsed()`}),` is true.`]}),`
`,(0,n.jsx)(t.h3,{id:`reading-the-collapsed-state-from-a-projected-component`,children:`Reading the collapsed state from a projected component`}),`
`,(0,n.jsxs)(t.p,{children:[`A component projected inside `,(0,n.jsx)(t.code,{children:`sidebarHeader`}),`/`,(0,n.jsx)(t.code,{children:`sidebarContent`}),`/`,(0,n.jsx)(t.code,{children:`sidebarFooter`}),` reads the panel's own state by
injecting `,(0,n.jsx)(t.code,{children:`SIDEBAR_REF`}),` — the same token `,(0,n.jsx)(t.code,{children:`SidebarTriggerDirective`}),` itself resolves through.`]}),`
`,(0,n.jsx)(s,{id:`sidebar-status`,title:`A status dot reflecting collapsed / expanded / mobile-open`,children:(0,n.jsx)(c,{value:`angular`,children:(0,n.jsx)(n.Fragment,{children:(0,n.jsx)(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-light":`#24292e`,"--shiki-dark":`#e1e4e8`,"--shiki-light-bg":`#fff`,"--shiki-dark-bg":`#24292e`},tabIndex:`0`,title:`sidebar-status.component.ts`,icon:`<svg viewBox="0 0 24 24"><path d="M1.125 0C.502 0 0 .502 0 1.125v21.75C0 23.498.502 24 1.125 24h21.75c.623 0 1.125-.502 1.125-1.125V1.125C24 .502 23.498 0 22.875 0zm17.363 9.75c.612 0 1.154.037 1.627.111a6.38 6.38 0 0 1 1.306.34v2.458a3.95 3.95 0 0 0-.643-.361 5.093 5.093 0 0 0-.717-.26 5.453 5.453 0 0 0-1.426-.2c-.3 0-.573.028-.819.086a2.1 2.1 0 0 0-.623.242c-.17.104-.3.229-.393.374a.888.888 0 0 0-.14.49c0 .196.053.373.156.529.104.156.252.304.443.444s.423.276.696.41c.273.135.582.274.926.416.47.197.892.407 1.266.628.374.222.695.473.963.753.268.279.472.598.614.957.142.359.214.776.214 1.253 0 .657-.125 1.21-.373 1.656a3.033 3.033 0 0 1-1.012 1.085 4.38 4.38 0 0 1-1.487.596c-.566.12-1.163.18-1.79.18a9.916 9.916 0 0 1-1.84-.164 5.544 5.544 0 0 1-1.512-.493v-2.63a5.033 5.033 0 0 0 3.237 1.2c.333 0 .624-.03.872-.09.249-.06.456-.144.623-.25.166-.108.29-.234.373-.38a1.023 1.023 0 0 0-.074-1.089 2.12 2.12 0 0 0-.537-.5 5.597 5.597 0 0 0-.807-.444 27.72 27.72 0 0 0-1.007-.436c-.918-.383-1.602-.852-2.053-1.405-.45-.553-.676-1.222-.676-2.005 0-.614.123-1.141.369-1.582.246-.441.58-.804 1.004-1.089a4.494 4.494 0 0 1 1.47-.629 7.536 7.536 0 0 1 1.77-.201zm-15.113.188h9.563v2.166H9.506v9.646H6.789v-9.646H3.375z" fill="currentColor" /></svg>`,children:(0,n.jsxs)(t.code,{children:[(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`import`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` { Component, computed, inject } `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`from`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:` "@angular/core"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`;`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`import`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` { SIDEBAR_REF } `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`from`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:` "@sinequa/galactik"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`;`})]}),`
`,(0,n.jsx)(t.span,{className:`line`}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`@`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:`Component`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`({`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`  selector: `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`"app-sidebar-status"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`,`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`  template: `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:'`<span [class]="dotClass()" aria-hidden="true" [title]="label()"></span>`'}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`,`})]}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`})`})}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`export`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:` class`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:` SidebarStatusComponent`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` {`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`  private`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:` readonly`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#E36209`,"--shiki-dark":`#FFAB70`},children:` sidebar`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:` =`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:` inject`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`(`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#005CC5`,"--shiki-dark":`#79B8FF`},children:`SIDEBAR_REF`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`, { optional: `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#005CC5`,"--shiki-dark":`#79B8FF`},children:`true`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` });`})]}),`
`,(0,n.jsx)(t.span,{className:`line`}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`  protected`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:` readonly`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#E36209`,"--shiki-dark":`#FFAB70`},children:` label`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:` =`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:` computed`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`(() `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`=>`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` {`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`    const`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#005CC5`,"--shiki-dark":`#79B8FF`},children:` sidebar`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:` =`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#005CC5`,"--shiki-dark":`#79B8FF`},children:` this`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`.sidebar;`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`    if`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` (`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`!`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`sidebar) `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`return`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:` ""`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`;`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`    if`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` (sidebar.`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:`isMobile`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`()) `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`return`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` sidebar.`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:`expanded`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`() `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`?`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:` "Drawer open"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:` :`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:` "Drawer closed"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`;`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`    return`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` sidebar.`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:`collapsed`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`() `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`?`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:` "Collapsed"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:` :`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:` "Expanded"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`;`})]}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`  });`})}),`
`,(0,n.jsx)(t.span,{className:`line`}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`  protected`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:` readonly`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#E36209`,"--shiki-dark":`#FFAB70`},children:` dotClass`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:` =`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:` computed`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`(() `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`=>`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:` "size-2 rounded-full bg-(--bg-neutral-muted)"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`);`})]}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`}`})})]})})})})}),`
`,(0,n.jsx)(t.h2,{id:`options`,children:`Options`}),`
`,(0,n.jsx)(d,{type:{collapsed:{type:`boolean`,default:`false`,description:`Collapsed/expanded, two-way bindable. No persistence of its own.`},side:{type:`"left" | "right"`,default:`"left"`,description:`Edge the panel is anchored to, desktop and mobile alike.`},variant:{type:`"sidebar" | "floating" | "inset"`,default:`"sidebar"`,description:`Visual treatment — see Recipes above.`},"aria-label":{type:`string | undefined`,description:`Accessible name of the panel — the <aside>'s, and the mobile <dialog>'s only name. No default.`}}}),`
`,(0,n.jsx)(t.h3,{id:`sidebartriggerdirective`,children:(0,n.jsx)(t.code,{children:`SidebarTriggerDirective`})}),`
`,(0,n.jsx)(d,{type:{"aria-label":{type:`string | undefined`,description:`Accessible name of the button — usually its only one, being icon-only. No default.`},sidebar:{type:`SidebarRef | undefined`,description:`The <Sidebar> to control, when this button isn't projected inside one.`}}}),`
`,(0,n.jsxs)(t.p,{children:[(0,n.jsx)(t.code,{children:`SidebarTriggerDirective`}),` also reflects `,(0,n.jsx)(t.code,{children:`aria-expanded`}),` on its host, bound to the resolved sidebar's
`,(0,n.jsx)(t.code,{children:`expanded()`}),` signal — a screen reader announces whether activating it opens or closes the panel, whichever
viewport applies.`]}),`
`,(0,n.jsx)(t.h3,{id:`sidebar_ref`,children:(0,n.jsx)(t.code,{children:`SIDEBAR_REF`})}),`
`,(0,n.jsxs)(t.p,{children:[`An `,(0,n.jsx)(t.code,{children:`InjectionToken<SidebarRef>`}),` a `,(0,n.jsx)(t.code,{children:`<Sidebar>`}),` provides for anything projected into it, exposing `,(0,n.jsx)(t.code,{children:`collapsed`}),`,
`,(0,n.jsx)(t.code,{children:`isMobile`}),`, `,(0,n.jsx)(t.code,{children:`expanded`}),` (all `,(0,n.jsx)(t.code,{children:`Signal<boolean>`}),`) and `,(0,n.jsx)(t.code,{children:`toggle()`}),`/`,(0,n.jsx)(t.code,{children:`open()`}),`/`,(0,n.jsx)(t.code,{children:`close()`}),` — the last three branch on
`,(0,n.jsx)(t.code,{children:`isMobile()`}),` automatically (desktop collapse vs. the mobile drawer).`]}),`
`,(0,n.jsx)(t.h2,{id:`pitfalls`,children:`Pitfalls`}),`
`,(0,n.jsxs)(i,{children:[(0,n.jsx)(r,{title:`A Menu/Popover/Dialog projected into the sidebar opens toward the sidebar's own edge instead of out into the page`,children:(0,n.jsxs)(t.p,{children:[`Fixed in the current component, but worth knowing why it happened: `,(0,n.jsx)(t.code,{children:`<aside>`}),` used to carry an
always-active `,(0,n.jsx)(t.code,{children:`translateX(0)`}),`. Per the CSS Transforms spec, `,(0,n.jsx)(t.strong,{children:`any`}),` transform value other than `,(0,n.jsx)(t.code,{children:`none`}),` —
including one that moves nothing — establishes a new containing block for `,(0,n.jsx)(t.code,{children:`position: fixed`}),`/`,(0,n.jsx)(t.code,{children:`absolute`}),`
descendants. A `,(0,n.jsx)(t.code,{children:`Menu`}),`/`,(0,n.jsx)(t.code,{children:`Popover`}),`/`,(0,n.jsx)(t.code,{children:`Dialog`}),` projected into `,(0,n.jsx)(t.code,{children:`sidebarContent`}),`/`,(0,n.jsx)(t.code,{children:`sidebarFooter`}),` is exactly such a
descendant, and floating-ui still measures the `,(0,n.jsx)(t.em,{children:`real`}),` viewport for its placement decisions — so the
computed placement gets applied against the wrong containing block, commonly looking like it "flipped" to
the wrong side no matter which `,(0,n.jsx)(t.code,{children:`placement`}),` was requested. If you see this with a custom fork or an older
version, check that the transform resolves to the literal keyword `,(0,n.jsx)(t.code,{children:`none`}),` whenever no slide is in progress.`]})}),(0,n.jsx)(r,{title:`A CSS custom property the panel reads through var() never resolves`,children:(0,n.jsxs)(t.p,{children:[(0,n.jsx)(t.code,{children:`--sidebar-width`}),`/`,(0,n.jsx)(t.code,{children:`--sidebar-width-icon`}),` must be declared on `,(0,n.jsx)(t.code,{children:`SidebarComponent`}),`'s own host (an ancestor of
the reserved-width slot), never only on the `,(0,n.jsx)(t.code,{children:`<aside>`}),` it visually applies to — CSS custom properties only
ever inherit downward, and the slot `,(0,n.jsx)(t.code,{children:`<div>`}),` is `,(0,n.jsx)(t.code,{children:`<aside>`}),`'s `,(0,n.jsx)(t.strong,{children:`parent`}),`. Declaring a variable only on a
descendant leaves an ancestor's own `,(0,n.jsx)(t.code,{children:`var()`}),` reference unresolved. The general rule: before reading a custom
property through `,(0,n.jsx)(t.code,{children:`var()`}),` on element A, make sure it is declared on A itself or one of A's actual ancestors.`]})}),(0,n.jsx)(r,{title:`No lowercase/kebab-case alias for Sidebar itself`,children:(0,n.jsxs)(t.p,{children:[`Unlike most galactik roots, `,(0,n.jsx)(t.code,{children:`Sidebar`}),` has no `,(0,n.jsx)(t.code,{children:`sidebar`}),`/`,(0,n.jsx)(t.code,{children:`sidebar`}),` lowercase alias — `,(0,n.jsx)(t.code,{children:`@sinequa/ui`}),` also exports a
`,(0,n.jsx)(t.code,{children:`SidebarComponent`}),` whose selector is exactly `,(0,n.jsx)(t.code,{children:`sidebar`}),`, and two components matching the same element is a
compile error. Use the exact `,(0,n.jsx)(t.code,{children:`Sidebar`}),` PascalCase tag.`]})})]}),`
`,(0,n.jsx)(t.h2,{id:`whats-next`,children:`What's next`}),`
`,(0,n.jsxs)(o,{children:[(0,n.jsx)(a,{title:`Sheet`,href:`/galactik/overlay/sheet`,children:(0,n.jsx)(t.p,{children:`The modal panel the mobile drawer reuses unmodified.`})}),(0,n.jsx)(a,{title:`BreakpointObserverService`,href:`/galactik/integration/breakpoint-observer`,children:(0,n.jsx)(t.p,{children:`The service that decides when Sidebar swaps to its mobile drawer.`})}),(0,n.jsx)(a,{title:`Link`,href:`/galactik/navigation/link`,children:(0,n.jsx)(t.p,{children:`The same native aria-current contract SidebarItem follows.`})})]})]})}function c(e={}){let{wrapper:t}=e.components||{};return t?(0,n.jsx)(t,{...e,children:(0,n.jsx)(s,{...e})}):s(e)}function l(e,t){throw Error(`Expected `+(t?`component`:`object`)+" `"+e+"` to be defined: you likely forgot to import, pass, or provide it.")}export{i as _markdown,c as default,r as frontmatter,a as structuredData,o as toc};