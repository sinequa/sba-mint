import { Component, inject, signal } from "@angular/core";
import { Router } from "@angular/router";
import { TranslocoService } from "@jsverse/transloco";
import { getState } from "@ngrx/signals";
import { AuditEventType } from "@sinequa/atomic";
import { AppStore, AuditService, QueryParamsStore, QueryService } from "@sinequa/atomic-angular";
import { AutocompleteComponent } from "./autocomplete/autocomplete.component";
import { SearchComponent } from "./search.component";

/**
 * Search component with autocomplete functionality.
 * It captures user input and triggers search actions based on debounced input, validated input, or selected autocomplete suggestions.
 * - On debounced input, it updates the search text signal.
 * - On validated input (e.g., pressing Enter), it navigates to the search results page with the current search text and filters.
 * - On selecting an autocomplete suggestion, it navigates to the search results page with the selected text.
 *
 * Both paths log the same audit events as the legacy search SBA (ES-29560): `Search_Autocomplete` when a
 * suggestion is picked, then `Search_Text` for the search it runs.
 *
 * Usage:
 * ```html
 * <app-search-with-autocomplete></app-search-with-autocomplete>
 * ```
 *
 */
@Component({
  selector: "search-with-autocomplete",
  imports: [SearchComponent, AutocompleteComponent],
  template: `
    <app-search (debounced)="searchText.set($event)" (validated)="search($event)" (selected)="selected($event)">
      <app-autocomplete [text]="searchText()" />
    </app-search>
  `
})
export class SearchWithAutocompleteComponent {
  readonly queryParamsStore = inject(QueryParamsStore);
  readonly queryService = inject(QueryService);
  readonly auditService = inject(AuditService);
  readonly appStore = inject(AppStore);
  readonly transloco = inject(TranslocoService);
  readonly router = inject(Router);

  readonly searchText = signal<string>("");

  search(text: string): void {
    const { filters } = getState(this.queryParamsStore);
    // Picked up by the search the navigation below triggers (`QueryService.search`), in place of its
    // default `Search_Text` event which only carries the query text.
    this.queryService.audit = this.searchTextAuditEvent(text);
    this.router.navigate(["/search"], { queryParams: { q: text, f: JSON.stringify(filters) } });
  }

  selected(element: HTMLElement | null): void {
    const display = element?.getAttribute("data-text");
    if (display) {
      this.auditService.notify({
        type: AuditEventType.Search_AutoComplete,
        detail: { display, category: element?.getAttribute("data-category") ?? undefined }
      });
    }
    this.search(display || this.searchText());
  }

  private searchTextAuditEvent(text: string) {
    const query = this.queryParamsStore.getQuery();
    const queryName = query.name || this.appStore.getDefaultQuery()?.name;
    const ccquery = queryName ? this.appStore.getQueryByName(queryName) : undefined;
    return {
      type: AuditEventType.Search_Text,
      detail: {
        querytext: text,
        language: this.transloco.getActiveLang(),
        neuralsearch: !!ccquery?.isNeural && query.neuralSearch !== false
      }
    };
  }
}
