import { EnvironmentInjector, EnvironmentProviders, inject, Injector, makeEnvironmentProviders, provideEnvironmentInitializer } from "@angular/core";
import { createCustomElement } from "@angular/elements";
import {
  AGENT_INSTANCE_ID,
  AGENT_JSON_NAME,
  AGENT_RENDERER_PLUGINS,
  AgentsStore,
  DEFAULT_RENDERER_PLUGINS,
  LoggerService,
  provideDefaultAffordance,
  provideDefaultAgentToolbarActions,
  provideDefaultDebugPresentation,
  provideDefaultEmptyComponent,
  provideDefaultErrorComponent,
  provideDefaultInputFilters,
  provideShikiHighlighterConfig,
  provideDefaultToolCardPlugins,
  provideDefaultUserToolbarActions,
  provideDefaultWelcomeComponent,
  RendererService,
  SavedChatsService,
  ShikiHighlighterService
} from "@sinequa/agent";
import { AGENT_INSTANCE_ID_VALUE } from "./agent.constants";
import { AgentRouteInjector } from "./agent-route-injector";

/**
 * The library's `provideDefaultShikiHighlighterConfig()` (languages, GitHub themes, base colors
 * remapped on the design tokens), extended with `EXTRA_SHIKI_LANGS`. The default only knows ~20
 * languages and silently renders any other one as plain text. The library does not export its
 * default config, hence the copy: keep it in line when upgrading `@sinequa/agent`.
 * Shiki loads each language as a lazy chunk, so this costs nothing to the initial bundle.
 */
const EXTRA_SHIKI_LANGS = ["csharp", "java", "bash", "yaml", "go", "rust", "cpp"];

const SHIKI_CONFIG = {
  langs: [
    "css",
    "csv",
    "html",
    "javascript",
    "json",
    "json5",
    "jsonc",
    "jsx",
    "markdown",
    "mdx",
    "python",
    "regexp",
    "sass",
    "scss",
    "sql",
    "ts-tags",
    "tsx",
    "typescript",
    "xml",
    "text",
    ...EXTRA_SHIKI_LANGS
  ],
  themes: { light: "github-light", dark: "github-dark" },
  // Only the GitHub themes' base background/foreground are remapped on the design tokens, with the
  // original colors as fallbacks. Scoped per theme because '#24292e' is github-light's foreground
  // AND github-dark's background.
  colorReplacements: {
    "github-light": {
      "#fff": "var(--bg-neutral-white, #fff)",
      "#ffffff": "var(--bg-neutral-white, #fff)",
      "#24292e": "var(--font-neutral-black, #24292e)"
    },
    "github-dark": {
      "#24292e": "var(--bg-neutral-white, #24292e)",
      "#e1e4e8": "var(--font-neutral-black, #e1e4e8)"
    }
  }
};

/**
 * The library's `provideDefaultRendererPlugins()`, made safe to provide more than once.
 *
 * The library defines its custom elements (`code-block`, `table-wrapper`, ...) in a factory, and the
 * registry is global to the page. `provideAgent()` is on both `/chat` and `/agents`, each building its
 * own injector, so visiting both would define each element twice and throw NotSupportedError. An
 * element already defined (by the first route visited) is kept as is, along with its injector: both
 * routes provide the very same services, so it renders the same.
 */
function provideDefaultRendererPluginsOnce(): EnvironmentProviders {
  return makeEnvironmentProviders([
    {
      provide: AGENT_RENDERER_PLUGINS,
      deps: [Injector],
      useFactory: (injector: Injector) => {
        for (const [name, plugin] of Object.entries(DEFAULT_RENDERER_PLUGINS)) {
          const component = (plugin as { component?: Parameters<typeof createCustomElement>[0] }).component;
          if (component && !customElements.get(name)) {
            customElements.define(name, createCustomElement(component, { injector }));
          }
        }
        return DEFAULT_RENDERER_PLUGINS;
      }
    }
  ]);
}

export interface ProvideAgentOptions {
  /**
   * Hands the injector built from these providers to the sidebar (`AgentRouteInjector`), which hosts the agent entries with it: they must
   * share the services of the chat page. Only for the `/chat` route. Published when the injector is created, which the router does when it
   * preloads the route, and never taken back: the injector of a route outlives the visit.
   */
  shareWithShell?: boolean;
}

export function provideAgent(options: ProvideAgentOptions = {}): EnvironmentProviders {
  return makeEnvironmentProviders([
    ...(options.shareWithShell
      ? [
          provideEnvironmentInitializer(() => {
            // The sidebar reads the configuration of the instance (is the list of saved chats shown?) before the chat page has registered it:
            // register it now. Idempotent, so the page registering it again later changes nothing.
            inject(AgentsStore).registerAgent(AGENT_INSTANCE_ID_VALUE, inject(AGENT_JSON_NAME));
            inject(AgentRouteInjector).injector.set(inject(EnvironmentInjector));
          })
        ]
      : []),
    { provide: AGENT_JSON_NAME, useValue: "agents" },
    { provide: AGENT_INSTANCE_ID, useValue: AGENT_INSTANCE_ID_VALUE },
    LoggerService,
    SavedChatsService,

    // These are `providedIn: 'root'` in the library, and a root service reads its tokens from the ROOT
    // injector. Since the providers below now live on the lazy `/chat` route, they would be invisible
    // to them (NG0201 "No provider found for Config for shiki syntax highlighter", or silently the
    // defaults for the renderer plugins and the affordance). Providing the classes here builds them in
    // this route's injector instead, next to the tokens they read — and keeps one instance of each
    // for the chat page and for the sidebar entries, which are created with this same injector.
    ShikiHighlighterService,
    RendererService,
    AgentsStore,

    provideEnvironmentInitializer(() => inject(RendererService)),
    // Provide default agent renderer plugins (code-block, links, references, ...)
    provideDefaultRendererPluginsOnce(),

    // Shiki highlighter configuration: the library's default one, plus a few more languages
    provideShikiHighlighterConfig(SHIKI_CONFIG),

    // Provide default tool card plugins (tool-card, tool-card-error, ...)
    provideDefaultToolCardPlugins(),

    // Provide default popup-window strategy for the debug panel
    provideDefaultDebugPresentation(),

    provideDefaultAffordance(),
    provideDefaultAgentToolbarActions(),
    provideDefaultUserToolbarActions(),
    provideDefaultWelcomeComponent(), // keep the animated-robot hero
    provideDefaultEmptyComponent(), // null (hidden) — symmetric default
    provideDefaultErrorComponent(), // null (hidden) — symmetric default
    provideDefaultInputFilters()
  ]);
}
