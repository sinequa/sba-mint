// Library-free exports only: this barrel is reachable from the initial bundle. Everything that imports
// `@sinequa/agent-builder` is reached through the lazy `agent-builder.routes.ts`.
export { SidebarGroupAgentBuilderComponent } from "./sidebar-group-agent-builder";
