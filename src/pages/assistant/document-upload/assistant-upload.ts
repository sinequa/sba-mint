import { Component, input, output } from "@angular/core";
import { TranslocoPipe } from "@jsverse/transloco";

import { DocumentOverviewComponent } from "@sinequa/assistant/chat";
import { FolderOpenIcon } from "@sinequa/galactik";

import { UploadDialog } from "./upload.dialog";

@Component({
  selector: "assistant-upload, AssistantUpload",
  imports: [TranslocoPipe, DocumentOverviewComponent, FolderOpenIcon],
  template: `
    <section class="p-4">
      <div class="flex items-center gap-2 text-muted-foreground">
        <FolderOpenIcon />
        <h3 class="pointer-events-none font-semibold">
          {{ "assistant.my-documents" | transloco }}
        </h3>
      </div>

      <sq-document-overview #documentOverview [disabledUpload]="false" (onUpload)="openUploadDialog()"> </sq-document-overview>
    </section>
  `
})
export class AssistantUploadComponent {
  instanceId = input.required<string>();

  /** Emitted right before the upload dialog opens — lets a host in a floating panel (e.g. the
   * /assistant ipad drawer) close itself first, since the dialog would otherwise render underneath it. */
  onUploadDialogOpen = output<void>();

  async openUploadDialog() {
    this.onUploadDialogOpen.emit();
    await UploadDialog.call();
  }
}
