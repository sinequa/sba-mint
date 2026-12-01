import { inject } from "@angular/core";
import { getState } from "@ngrx/signals";
import { AuditEvent, AuditEventType, LegacyFilter } from "@sinequa/atomic";
import { AppStore, QueryParamsStore, QueryService } from "@sinequa/atomic-angular";

/**
 * Returns a function that applies the filter emitted by a `<Metadata>` click.
 *
 * When the clicked metadata is a public or private label, the resulting search is audited
 * as `Label_Open` (`label.open`), as VanillaSearch did, instead of the default `Search_Text`.
 *
 * Must be called in an injection context (field initializer or constructor).
 */
export function injectMetadataFilter(): (filter: LegacyFilter) => void {
  const appStore = inject(AppStore);
  const queryParamsStore = inject(QueryParamsStore);
  const queryService = inject(QueryService);

  return (filter: LegacyFilter) => {
    const audit = labelOpenAudit(filter, appStore.getLabels());
    if (!audit) {
      queryParamsStore.updateFilter(filter);
      return;
    }

    // The search triggered by the navigation (fetchServerPage) reads `queryService.audit`.
    const { filters } = getState(queryParamsStore);
    queryService.audit = audit;
    queryParamsStore.updateFilter(filter, audit);

    // Label already filtered: no navigation, no search. Don't let the audit leak into the next search.
    if (getState(queryParamsStore).filters === filters) {
      queryService.audit = undefined;
    }
  };
}

function labelOpenAudit(filter: LegacyFilter, labels: { public: string; private: string }): AuditEvent | undefined {
  const field = filter.field?.toLowerCase();
  if (!field || !filter.value) return undefined;

  const isPublic = !!labels.public && field === labels.public.toLowerCase();
  const isPrivate = !!labels.private && field === labels.private.toLowerCase();
  if (!isPublic && !isPrivate) return undefined;

  return {
    type: AuditEventType.Label_Open,
    detail: {
      label: filter.value,
      public: isPublic
    }
  };
}
