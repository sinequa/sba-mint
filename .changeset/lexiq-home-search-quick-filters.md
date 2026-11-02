---
"sinequa-mint": minor
---

New home page and search field. The home page now greets the user (a mascot and "Hi, <first name>.") above a large search field, centred in the height of the page, with a row of pill filters 20px apart under it that includes a Quick Filters pill (the user's named sets of filters, applied in one click); the widgets tabs are gone. The search field (`<search-box>` from @sinequa/atomic-angular) opens a popup with two tabs, Suggestions and Saved: on the home page it is flat and replaces the filters while it is open, on the results page it is a card under the field. A star on each row saves or removes a search (Ctrl+Enter does the same from the keyboard), Shift+Tab goes up to the tabs and Tab comes back to the first row. The results page gets the same pill filters and the Quick Filters pill. The `search-input` translation scope is replaced by the library's `search-box` scope.
