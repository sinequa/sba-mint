/**
 * Value of the `AGENT_INSTANCE_ID` token of `@sinequa/agent`. Kept out of `agent.providers.ts` so
 * the shell can name the instance (nav entry, user menu) WITHOUT importing the library, which is
 * loaded on demand with the `/chat` route.
 */
export const AGENT_INSTANCE_ID_VALUE = "chatSearchInstance";
