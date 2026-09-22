import { afterNextRender, Component, viewChild } from "@angular/core";
import { TranslocoPipe } from "@jsverse/transloco";
import { DocumentListComponent, DocumentUploadComponent } from "@sinequa/assistant/chat";
import {
  ButtonComponent,
  createCallable,
  DialogBodyComponent,
  DialogComponent,
  DialogContentComponent,
  DialogFooterComponent,
  DialogHeaderComponent,
  type DialogResult,
  DialogTitleComponent,
  injectCallRef
} from "@sinequa/galactik";
import { FolderOpenIcon, SyncIcon, TrashIcon } from "@sinequa/ui";

@Component({
  selector: "upload-dialog",
  imports: [
    TranslocoPipe,
    DocumentUploadComponent,
    DocumentListComponent,
    ButtonComponent,
    DialogComponent,
    DialogContentComponent,
    DialogHeaderComponent,
    DialogTitleComponent,
    DialogBodyComponent,
    DialogFooterComponent,
    FolderOpenIcon,
    SyncIcon,
    TrashIcon
  ],
  template: `
    <div dialog #uploadDialog="dialog" (closed)="call.end($event)">
      <!-- size="md" (520px) matches the sm:max-w-lg the @sinequa/ui modal used to apply;
           galactik's default size is 400px. The body has to sit in the DialogBody slot: the
           modal skin carries its padding, scroll and full width on the .modal-body class, and
           the surface itself is items-start, so a direct child gets none of it. -->
      <DialogContent size="md">
        <DialogHeader>
          <DialogTitle>{{ "assistant.upload" | transloco }}</DialogTitle>
        </DialogHeader>

        <DialogBody class="gap-4">
          <sq-document-upload #sqDocumentUpload />

          <div class="rounded-2xl border border-(--stroke-neutral-disabled) p-4 shadow">
            <div class="flex items-center text-(--font-primary-muted)">
              <h3 class="pointer-events-none grow text-sm font-semibold">
                <FolderOpenIcon class="me-1" />
                {{ "assistant.uploaded" | transloco }}
              </h3>
              <!-- galactik has no "ghost" variant: tertiary + iconOnly is its icon-button pairing -->
              <button
                variant="tertiary"
                [iconOnly]="true"
                size="sm"
                [title]="'assistant.refresh' | transloco"
                [attr.aria-label]="'assistant.refresh' | transloco">
                <SyncIcon />
              </button>
              <button
                variant="tertiary"
                [iconOnly]="true"
                size="sm"
                [title]="'assistant.delete-all' | transloco"
                [attr.aria-label]="'assistant.delete-all' | transloco"
                (click)="documentList?.deleteAllDocuments()">
                <TrashIcon />
              </button>
            </div>
            <sq-document-list #documentList></sq-document-list>
          </div>
        </DialogBody>

        <DialogFooter>
          <button variant="secondary" (click)="uploadDialog.close()">
            {{ "close" | transloco }}
          </button>
        </DialogFooter>
      </DialogContent>
    </div>
  `,
  host: {
    class: "block fixed z-1000"
  }
})
export class UploadDialogComponent {
  protected readonly call = injectCallRef<void, DialogResult>();
  readonly dialog = viewChild<DialogComponent>(DialogComponent);

  constructor() {
    // `createCallable` only mounts the instance — unlike `DialogService.open()` it calls
    // nothing on it — so the dialog has to open itself once its view exists.
    afterNextRender(() => this.dialog()?.open());
  }
}

export const UploadDialog = createCallable<void, DialogResult>(UploadDialogComponent);
