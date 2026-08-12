import { ChangeDetectionStrategy, Component, inject, input, signal, viewChild } from "@angular/core";
import { AssistantComponent } from "@components/assistant/assistant";
import { AssistantUploadComponent } from "@components/assistant/document-upload/assistant-upload.component";
import { SheetPreviewerComponent } from "@components/preview/sheet-previewer";
import { OnRouteAttached } from "@config/custom-reuse-strategy";
import { provideTranslocoScope, TranslocoPipe } from "@jsverse/transloco";
import { SavedChatsComponent } from "@sinequa/assistant/chat";
import { SpellingCorrectionMode } from "@sinequa/atomic";
import { AggregationComponent } from "@sinequa/atomic-angular";
import { ButtonComponent } from "@sinequa/galactik";
import {
  BreakpointObserverService,
  ChevronDownIconComponent,
  ChevronUpIcon,
  cn,
  CommentsIcon,
  PlusIcon,
  SheetService,
  SidebarGroupComponent,
  SidebarGroupContentComponent,
  SidebarGroupLabelComponent,
  SidebarMenuButtonComponent,
  SidebarMenuComponent,
  SidebarService,
  SidebarTriggerComponent
} from "@sinequa/ui";
import { injectAssistantLayout } from "../../../composables/inject-assistant-layout";

@Component({
  selector: "assistant-layout, AssistantLayout",
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [
    TranslocoPipe,
    AssistantComponent,
    SavedChatsComponent,
    AssistantUploadComponent,
    ButtonComponent,
    SidebarTriggerComponent,
    SidebarGroupComponent,
    SidebarGroupLabelComponent,
    SidebarGroupContentComponent,
    SidebarMenuComponent,
    SidebarMenuButtonComponent,
    SheetPreviewerComponent,
    AggregationComponent,
    CommentsIcon,
    PlusIcon,
    ChevronUpIcon,
    ChevronDownIconComponent
  ],
  providers: [SidebarService, SheetService, provideTranslocoScope("filters")],
  template: `
        <div class="grid h-[calc(100vh-1rem)] translate-x-0 grid-cols-1 overflow-hidden transition duration-300 ease-in-out md:grid-cols-[300px_1fr]">
          <div class="scrollbar-stable scrollbar-thin hidden h-full space-y-2 overflow-y-auto pt-2 pb-2 pl-2 md:flex md:flex-col">
            <!-- tricky way to force Angular to recreate the assistant component when the principal changes -->
            @for (key of [layout.assistantKey()]; track key) {
              @if (layout.showSavedChats()) {
                <!-- height, not max-height: the inner component sizes itself off the parent
                     (h-[calc(100%-2rem)]). Both values are lengths, so the swap animates. -->
                <section [class]="cn('shrink-0 p-4 transition-[height] duration-300 ease-out', savedChatsExpanded() ? 'h-[70vh]' : 'h-56')">
                  <div class="flex items-center justify-between">
                    <h3 class="pointer-events-none flex items-center font-semibold text-(--font-primary-muted)">
                      <!-- FontAwesome is no longer loaded anywhere (see fontawesome-icons.md): the
                           former <i class="far fa-*"> rendered nothing at all -->
                      <comments-icon class="me-1" />
                      {{ 'assistant.saved-chats' | transloco }}
                    </h3>
                    <div class="flex items-center">
                      @let expandLabel = (savedChatsExpanded() ? 'assistant.collapse-saved-chats' : 'assistant.expand-saved-chats') | transloco;
                      <button
                        variant="tertiary"
                        [iconOnly]="true"
                        size="sm"
                        [title]="expandLabel"
                        [attr.aria-label]="expandLabel"
                        [attr.aria-expanded]="savedChatsExpanded()"
                        (click)="savedChatsExpanded.set(!savedChatsExpanded())">
                        @if (savedChatsExpanded()) {
                          <chevron-up-icon />
                        } @else {
                          <chevron-down-icon />
                        }
                      </button>
                      <button
                        variant="tertiary"
                        [iconOnly]="true"
                        size="sm"
                        [title]="'assistant.new-discussion' | transloco"
                        [attr.aria-label]="'assistant.new-discussion' | transloco"
                        (click)="layout.startNewChat()">
                        <plus-icon />
                      </button>
                    </div>
                  </div>
                  <!-- height of the saved chat component is 100% of the parent's height - 2rem (padding).
                       scrollbar-stable reserves the gutter so the list does not shift sideways when
                       expanding makes the scrollbar appear or disappear. -->
                  <sq-saved-chats-v3
                    class="block h-[calc(100%-2rem)] scrollbar-stable scrollbar-thin overflow-y-auto"
                    [instanceId]="layout.instanceId()"
                    (load)="layout.handleLoadSavedChat($event)">
                  </sq-saved-chats-v3>
                </section>
              }
            }
            <section class="grow">
              <Aggregation #treepath name="Sources" column="treepath" showFiltersCount [collapsible]="true" class="p-4" />
            </section>
            <!-- tricky way to force Angular to recreate the assistant component when the principal changes -->
            @for (key of [layout.assistantKey()]; track key) {
              @if (layout.showDocumentUploader()) {
                <assistant-upload [instanceId]="layout.instanceId()" />
              }
            }
          </div>
          @if (layout.query()) {
            <div class="overflow-hidden">
              <sidebar-trigger class="mt-2 ml-1 md:hidden" />

              <Assistant
                class="inline"
                [query]="layout.query()"
                [instanceId]="layout.instanceId()"
                (onReady)="layout.handleReady($event)"
                (onConnection)="layout.handleConnection($event)" />
            </div>
          }
        </div>

        @let isMobile = breakpointObserverService.isMobile();
        @if (isMobile) {
          <sidebar-group slot="sidebar-extras">
            <sidebar-group-label>Assistant</sidebar-group-label>
            <sidebar-group-content>
              <sidebar-menu>
                <sidebar-menu-button (click)="layout.startNewChat(); sheetService.toggle()">
                  <plus-icon />
                  <span sr-only>{{ 'assistant.new-discussion' | transloco }}</span>
                </sidebar-menu-button>
              </sidebar-menu>
            </sidebar-group-content>
          </sidebar-group>
        }
    <sheet-previewer />
  `,
  styles: [
    `
      :host {
        display: flex;
        flex-direction: column;
        height: 100%;
        color: var(--color-foreground);
      }
    `
  ]
})
export class AssistantLayoutComponent implements OnRouteAttached {
  readonly cn = cn;
  readonly chat = viewChild(AssistantComponent);

  /** Taller saved-chats list, to see more of them at once. Local to the page, not persisted. */
  readonly savedChatsExpanded = signal(false);

  readonly breakpointObserverService = inject(BreakpointObserverService);
  readonly sidebarService = inject(SidebarService);
  readonly sheetService = inject(SheetService);

  readonly q = input<string>();
  readonly t = input<string>();
  readonly b = input<string>();
  readonly s = input<string>();
  readonly f = input<string>();
  readonly n = input<string>();
  readonly c = input<SpellingCorrectionMode>();

  protected readonly layout = injectAssistantLayout(this.chat, {
    q: this.q,
    t: this.t,
    b: this.b,
    s: this.s,
    f: this.f,
    n: this.n,
    c: this.c
  });

  onRouteAttached() {
    this.layout.onRouteAttached();
  }
}
