import { getState } from "@ngrx/signals";
import { CCApp, Query } from "@sinequa/atomic";
import { AppStore, PreviewAssistantSlot, SelectionStore } from "@sinequa/atomic-angular";
import { AssistantSlotAdapter } from "@pages/assistant/assistant-slot-adapter";

const INSTANCE_ID_SUFFIX = {
  summary: "preview-summarize-assistant",
  discussion: "preview-chatwithdoc-assistant"
} as const;

/**
 * Provides `PREVIEW_ASSISTANT_COMPONENT`. Wraps `AssistantComponent` behind `AssistantSlotAdapter`
 * (bridges its `isStreaming` output to the token's `onStreamingChange` callback input), and hides a
 * tab entirely — returns `undefined` — when the app config disallows that assistant instance.
 */
export function providePreviewAssistantSlot(appStore: InstanceType<typeof AppStore>, selectionStore: InstanceType<typeof SelectionStore>) {
  return (kind: "summary" | "discussion"): PreviewAssistantSlot | undefined => {
    const { usePrefixName = false } = appStore.general()?.features?.assistant || {};
    const suffix = INSTANCE_ID_SUFFIX[kind];
    const instanceId = usePrefixName ? `${(getState(appStore) as CCApp).name}-${suffix}` : suffix;

    if (!appStore.isAssistantAllowed(instanceId)) return undefined;

    const article = selectionStore.article?.();
    const query = {
      name: appStore.getDefaultQuery()?.name,
      text: article?.title,
      filters: { field: "id", value: article?.id, operator: "eq" }
    } as Query;

    return {
      component: AssistantSlotAdapter,
      inputs: { instanceId, query, showAssistant: false }
    };
  };
}
