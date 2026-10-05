// Library-free exports only: this barrel is reachable from the initial bundle. Everything that
// imports `@sinequa/agent` (layout, providers, pages, sidebar actions/history) is reached through the
// lazy `agent.routes.ts` or through `AgentSidebarSlotComponent`.
export { AGENT_INSTANCE_ID_VALUE } from "./agent.constants";
export { AgentSidebarSlotComponent } from "./agent-sidebar-slot";
export { SidebarGroupAgentComponent } from "./sidebar-group-agent";
