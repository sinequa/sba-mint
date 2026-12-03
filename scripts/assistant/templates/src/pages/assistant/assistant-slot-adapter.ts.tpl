import { ChangeDetectionStrategy, Component, input } from "@angular/core";
import { Query } from "@sinequa/atomic";
import { AssistantComponent } from "./assistant";

/**
 * Bridges `AssistantComponent`'s `(isStreaming)` output to the `onStreamingChange` callback input
 * expected by `PREVIEW_ASSISTANT_COMPONENT` (from `@sinequa/atomic-angular`) — `NgComponentOutlet`
 * only binds inputs, so the mounted component cannot expose a plain `@Output`. `AssistantComponent`
 * itself stays untouched: this is the one adapter needed for this single integration point.
 */
@Component({
  selector: "assistant-slot-adapter",
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [AssistantComponent],
  template: `<assistant [instanceId]="instanceId()" [query]="query()" [showAssistant]="showAssistant()" (isStreaming)="onStreamingChange()?.($event)" />`
})
export class AssistantSlotAdapter {
  instanceId = input.required<string>();
  query = input<Query>();
  showAssistant = input<boolean>(false);
  onStreamingChange = input<(streaming: boolean) => void>();
}
