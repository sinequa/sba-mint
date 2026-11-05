---
"sinequa-mint": minor
---

Redesign the search results page after the lexiQ prototype. The filters panel, the results and the preview share the page width and fall back to an overlay or full-size sheets when a column no longer fits, and opening a preview closes the filters when there is no room for all three. The filters panel gets All / Quick Filters views (apply, save, hover card of tags, delete), a select mode with a select-all checkbox and a selection count, a "Select Filters" button with a "Clear all" counter, underlined result categories, folded applied filters, and results shown as one compact card per document with the date and the source.

Opening the filters panel now moves the keyboard focus into it, and closing it gives the focus back to the button that opened it, in both the docked and the overlay layouts. The results feedback button is named "Feedback".

Every result is displayed with the same card whatever its document type, as in the prototype: the components registered per document type no longer apply to the results list (they still apply to the preview).
