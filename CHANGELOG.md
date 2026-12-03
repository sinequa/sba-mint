# sinequa-mint

## 11.15.0-23

_Dernier build ES connu à la génération : es-11.15.0.2000 (indicatif, non garanti pour ce commit précis)._

### Patch Changes

- c694dcc: Fix the workspace document preview not scrolling to the current match when stepping through the find-in-text results with next / previous, in documents such as converted PDFs.
- 46c3f80: Use the inbox icon for the Collections sidebar entry and let the Collections and Workspaces pages use the full content width without extra padding.

## 11.15.0-22

_Dernier build ES connu à la génération : es-11.15.0.1065 (indicatif, non garanti pour ce commit précis)._

### Minor Changes

- 7452385: Auto-expand the "Sources" filter tree on the assistant page down to the applied filter: when a deep hierarchical filter (e.g. a SharePoint document library) is carried over from the search page, the chain of ancestors leading to the selected node is now opened, while every other branch stays collapsed.
- 16d639d: Show the same Settings dialog, with Personalisation and every panel, and the Agent Debug switch on every page when search and agent are both available; only the Appearance panel follows the current page.
- 16d639d: Reorder the sidebar: New chat, Search chats, Workspaces and Agent Builder come first, followed by New search, History search and Collections. The "History" entry is renamed "History search".
- 2622d4a: Add a "Show full passage" button on search result cards to expand or collapse the top passage, in addition to the SHIFT+T shortcut.

### Patch Changes

- 1407248: Log the `Search_Exit_Logout` audit event before logging out and the `Search_FirstPage` audit event on the first-page query of the home and assistant pages, as the legacy search SBA does (ES-29560).
- e1d0b5c: ES-29607: log `label.open` (`Label_Open`) in the audit when a public or private label is clicked to filter, from the result cards and the preview.
- 4591837: Show the "conversation could not be opened" message once instead of twice when opening a link to a deleted or unknown conversation. The same applies when an answer, a like or a dislike could not be saved.
- 16d639d: Highlight the "New chat" entry of the sidebar when its page is open, like the other active entries.
- 549a6c4: Fix the Agent Builder chat showing and hiding the page scrollbar while a message streams: the chat now fills the height of the page and only its own message area scrolls. A click on a document in an Agent Builder chat now opens the document preview, like in the chat page.

## 11.15.0-21

_Dernier build ES connu à la génération : es-11.15.0.1060 (indicatif, non garanti pour ce commit précis)._

### Minor Changes

- ed451d7: The Agent Builder is shown only when the licence allows it AND the `allowAgentBuilder` feature flag of the "general" custom json is `true`. An absent or `false` flag hides it, and the flag can no longer force it on without the licence. The `defaultAgent` of the "agent_builder" json is no longer checked.
- b206151: A 503 answered by the backend now opens a dedicated "Service unavailable" page, translated, with a "Try again" button, instead of only raising a toast or ending on the generic error page.
- 849b455: The content width chosen in Settings > Appearance (now "Content width") also applies to the search field of the home page and to the Collections and Workspaces pages, not only to the search results. The Workspaces pages are now centered and capped like the Collections ones. This needs the `@sinequa/atomic-angular` release that reads the `--content-max-width` variable; until then both pages keep their current width.

### Patch Changes

- ab51ca1: Contain a rendering error of the agent pages (chat, Agent Builder) to their own area: a simple message with a "Try again" button is shown instead of breaking the whole page.
- 56e875d: Show the sidebar entries of the search (New search, History, Collections) and of the agent (New chat, Search chats, saved chats) on every page when both modes are available, instead of only on their own section. The agent entries no longer disappear when leaving the chat or when the application starts elsewhere than on it.
- 2fe3f31: Fix the accessible name of the sidebar user menu button: when the sidebar is expanded, the name now comes from the visible content, so it matches what is shown (WCAG 2.5.3). It keeps its explicit label when the sidebar is collapsed and only the avatar is visible.
- 556bcf6: Keep the sidebar colours of the light theme in dark mode so it stays visually distinct from the history panel.
- ec8c6c6: Hide the "Ask follow-up" button in the workspaces document preview until its behavior is specified, instead of showing a button that does nothing.
- ab51ca1: Show the Agent Builder only when the "agent_builder" customization json defines a usable default agent for the tester instance, in addition to the license check.
- 0ab8185: Show an error message on the Assistant page when a saved chat cannot be opened (for example "An authentication is mandatory to access this endpoint" after the session timed out), instead of silently doing nothing.
- 39fef92: Fix clicking a table-of-contents link in an HTML document preview scrolling the whole application, which hid the header and left empty space under the preview.
- 526cd46: Accessibility fixes on the agent pages (RGAA QA feedback):

  - The tab title of the Agents page is "Agents" and that of the Agent Builder is "Agent Builder", the names of their sidebar entries; both read "Agent" before (RGAA 8.6).
  - The agent page has an `<h1>` naming its sidebar entry, "Agents", on the welcome screen and in a conversation (RGAA 9.1).
  - The sidebar logo is named "Logo Sinequa by Argonos", its visible text, when no sidebar logo is configured; the `general.name` fallback applies to a custom logo only (RGAA 1.1).
  - User menu: the "Agent Debug" switch is drawn after its label again, as a presentational indicator of the menu item that carries the state.
  - `@sinequa/atomic-angular` 2.24.0 and `@sinequa/galactik` 2.16.2. The Agent Builder is still shown only when the "agent_builder" json has a valid `defaultAgent`, now checked in Mint since `AppStore.isAgentBuilderAllowed` was removed from the library.

- 1101e19: Improve the contrast of the title link of the selected result card in the light theme.
- d4aeefa: Fix the untranslated "Personalisation" label in the agent settings dialog.
- 3b7d524: Stop the Workspaces page from retrying forever when the server refuses it with a 403 (for example with a license that does not grant Agent Workspace): the page now shows only "You don't have permission to do this." and a Retry button that reloads the whole page, and the background upload-status polling stops.
- 3b7d524: Stop the background upload-status polling (`agent-workspace/status`) when the user leaves the Workspaces page. Files already being sent keep uploading, and coming back to the page brings the upload tracker up to date.
- 1101e19: Improve the contrast of the description text of toasts, such as the session expiry warning, so it is readable on every toast type.
- 7669a6c: The "Sinequa" entry of the sidebar user menu now opens the Sinequa platform page on argonos.com instead of sinequa.com.
- 4635212: Include the e-mail address in the accessible name of the user menu button, so the name matches the text shown on the button.

## 11.15.0-20

_Dernier build ES connu à la génération : es-11.15.0.1050 (indicatif, non garanti pour ce commit précis)._

### Minor Changes

- c6b92cc: On the agent pages, the settings dialog now offers only Account, Personalisation and Appearance.
- 4a06e37: Add Japanese (`ja`) as a supported interface language, alongside English, French and German.
- c6b92cc: The Appearance panel of the settings offers a "Results width" choice (default or wider, on a desktop screen): the search results can grow to 1000px instead of 700px, and the choice is remembered in the browser. On the agent pages the Appearance panel is now the standard one, with the theme and the language, and the chat width picker is added under them.

### Patch Changes

- 85194ee: Remove the parent "Agent" entry from the sidebar navigation; the "New chat" and "Search chats" entries remain.
- d546b2e: Rename the bookmark icon tooltip on records to "Add to collection", as it opens the collection picker.

## 11.15.0-19

_Dernier build ES connu à la génération : es-11.15.0.1047 (indicatif, non garanti pour ce commit précis)._

### Patch Changes

- de85fb0: Remove the redundant "Navigation" heading from the top of the sidebar.
- ee78b76: Replace the default Sinequa logo with the new "Sinequa by Argonos" logo in the sidebar.
- 3a5211c: Fix the document preview opening on page 1 when an image reference from the agent answer is clicked: the preview now scrolls to the page of the image, even when the document has no page navigator.
- e4d84d4: Fix the search field not being focused after clicking its clear button (or pressing Enter or Space on it): the field now keeps the focus, so typing can resume right away, and pressing Enter on the clear button no longer opens the saved-search popover.
- f6ca01f: Update the `@sinequa/atomic-angular` and `@sinequa/galactik` libraries to their latest versions (2.20.0 and 2.13.0).
- 933e581: Style the "New collection" button of the empty Collections page as a secondary button, so it no longer competes with the primary "New collection" button of the page header when there is no collection yet.
- 29be6b2: Hide the previous/next arrows of the preview highlights when the displayed version of the document has no marker for them, and explain why in a tooltip, instead of leaving the arrows silently inactive.
- 0ecfd3b: Fix 3D (3DtoHTML / HOOPS) document previews staying blank: the off-screen skipping rule of the preview stylesheet no longer applies to previews that draw into a canvas, so the 3D model renders as soon as the preview opens.
- f6ca01f: Announce the "Press Del to delete" hint to screen readers when a quick filter has the focus in the Filters panel: the rows of the Quick Filters list are now exposed as list options, with their description.
- de85fb0: Increase the size of the links on the site map page (`/sitemap`) to `md`, so they are easier to read and to click.
- 3db7502: Show the History and Collections sidebar entries on the search home page even before a search is run, including when the search home lives at "/home".
- a87de06: Keep the select mode when switching result tabs: the documents already selected stay ticked, and the "Add to collection" and "Export" actions no longer appear over results that show no selection. The button that leaves the select mode is now labelled "Unselect all" instead of "Cancel".
- 0fe3ebf: Fix the date filter options overlapping in the filters bar popover: the custom range fields no longer cover "Before this year", and the list scrolls when the popover is short.
- 29be6b2: Show all the document metadata (last update, location, authors, labels, type) behind "More details" in the preview, and display the authors as plain text instead of tags.

## 11.15.0-18

_Dernier build ES connu à la génération : es-11.15.0.1045 (indicatif, non garanti pour ce commit précis)._

### Minor Changes

- 0fc6b44: Add the `general.features.agentHome` feature flag: when both the search and the agent are available, the root page opens the agent instead of the search. The search home page then moves to `/home`.

### Patch Changes

- f878b90: Show the History and Collections entries of the sidebar only inside the Search section, like the Agent entry does.

## 11.15.0-17

_Dernier build ES connu à la génération : es-11.15.0.1043 (indicatif, non garanti pour ce commit précis)._

### Minor Changes

- bfc85c9: ES-33873: Mint now starts in either "agent" or "search" mode. With an agent configured in the "agents" custom json and a license that allows it, only the chat and workspaces are available ("/" leads to the chat); otherwise only the search, history and collections are. The `allowSearch`, `allowAgent`, `allowWorkspaces` and `allowAgentBuilder` features of the "general" custom json override the rule (`true` shows, `false` hides).

### Patch Changes

- ae0c579: The greeting of the home page is now the `<welcome-message>` component of `@sinequa/atomic-angular` (2.18), so that the search home page and the agent share one implementation. It looks the same: the name still comes from the user profile, then the principal, in an animated gradient that follows `--home-greeting-size`, `--home-greeting-from` and `--home-greeting-to`. The texts come from the library (en, fr, de) and the `homeGreeting` and `homeGreetingAnonymous` keys are removed from the application translations.

## 11.15.0-16

_Dernier build ES connu à la génération : es-11.15.0.1043 (indicatif, non garanti pour ce commit précis)._

### Patch Changes

- b9f245c: Fix the Assistant integration kit (`npm run assistant:enable`), which could no longer restore the Assistant because its patches no longer matched the sources.
- 6b8c922: Fix the "Chats" sidebar link (Assistant kit) disappearing for good after overriding a user (or reverting the override) from the Chats page.
- 89443b5: Show the bookmark button on hover for slide (PowerPoint) result cards, like other document types.

## 11.15.0-15

_Dernier build ES connu à la génération : es-11.15.0.1042 (indicatif, non garanti pour ce commit précis)._

### Minor Changes

- ffc02a1: Add the Agent Builder: when the license makes the Agent store available (`features.isAvailable.agentStore` in `GET /api/v2/version`), an "Agent Builder" entry appears in the sidebar (shortcut `Alt+B`) and in the site map, and opens the list, chat and edit views of `@sinequa/agent-builder` at `/agents`. Without the capability, or when the request fails, nothing related to the Agent Builder is shown. The Agent Builder reads the `agent_builder` customization JSON of the application.
- 8cbb5ee: Add a "Workspaces" entry (Alt+W) to the sidebar that opens the document workspaces page, and show the keyboard shortcut of the "Agents" entry in its tooltip like the other entries.

### Patch Changes

- 51c952d: Fix the "Help" and "Administration" links, and the "back" button of the error pages, going to the root of the host instead of the path Sinequa is served under (e.g. `/sinequa` on Argonos).

## 11.15.0-14

_Dernier build ES connu à la génération : es-11.15.0.1039 (indicatif, non garanti pour ce commit précis)._

### Patch Changes

- c2a58a4: Fix the Rename and Delete confirmation prompts not showing when opened from the "Search chats" dialog.

## 11.15.0-13

_Dernier build ES connu à la génération : es-11.15.0.1038 (indicatif, non garanti pour ce commit précis)._

### Minor Changes

- c5cda01: Collections: the page uses the whole height of the window, so the preview of a document of a collection takes it too, and it no longer caps its own width (the collections manager centers its lists and leaves the whole width to the preview). The bookmark button of the result cards and of the preview header now files documents in the collections instead of the bookmarks, and closing the preview removes its `id` from the URL.
- 455789a: Add a Collections page, reachable from the sidebar (Alt+C), to manage your collections: create, open, delete and apply them to your search filters.

  Show the collection a search is scoped to as a removable chip in the filters zone of the results page, and count it in "Clear all".

- 0b4a69d: Restyle the search page's selection actions to match the new interface: "Add to collection" and "Export" are now separate buttons at the bottom right of the results, and "Add to collection" opens a panel anchored to the button instead of a dialog. One click files the selected documents, a new collection can be named in place, and once the documents are filed the panel closes and the selection mode ends.
- 8353038: Show the user's full name in the welcome message of the home page. The name comes from the user profile, then from the principal, then from the user id, instead of falling back to a bare "Welcome." when the principal has no full name.

### Patch Changes

- 758782c: Center the filters bar under the search box on the home page. The pills were shifted to the left by about 20 px, the bar now follows the window width when it grows back instead of staying collapsed into "More", and filters fade in when they come back into view.
- 946865e: Close the document preview when starting a new search, instead of leaving it open on top of the empty home page.
- 9b1345a: Show the keyboard shortcuts of the sidebar navigation entries (New search, History, Collections) in a tooltip instead of next to the labels.

## 11.15.0-12

_Dernier build ES connu à la génération : es-11.15.0.1038 (indicatif, non garanti pour ce commit précis)._

### Patch Changes

- d3a3acf: Fix the focus ring of the first search result being clipped at its top edge.
- 9ce7799: Show the "Settings" shortcut in the user menu as adjacent keys, without the "+" separator.

## 11.15.0-11

_Dernier build ES connu à la génération : es-11.15.0.1038 (indicatif, non garanti pour ce commit précis)._

### Minor Changes

- 492111b: The document preview zooms with a two-finger pinch on a touch screen (a tablet or a phone), anchored on the point between the fingers and within the same bounds as the + / - buttons, which follow it. One finger still scrolls and selects text as before, and the browser's own pinch and double-tap zoom of the page no longer fight the preview (`touch-action: pan-x pan-y`).
- 30224d7: Mint takes the touch navigation of `@sinequa/atomic-angular` 2.14.0 and `@sinequa/galactik` 2.11.0: on a tablet or a phone the focus rings and the hints that only a keyboard can use are out of sight until a keyboard is used (`provideInputModality()`), and two quick taps on a button are two presses instead of a zoom of the page (`touch-action: manipulation`). The libraries bring the rest: swipe to delete in the history, the alerts and the quick filters, sizes made for a finger, and a button that puts the on-screen keyboard away on a landscape tablet.

### Patch Changes

- 6250d20: Open the search filters panel as a floating panel of its usual width over a dimmed page, instead of a layer covering the whole results area, when there is no room for it as a column on a desktop or tablet screen. Clicking the dimmed area closes it.
- 6250d20: Keep the "Location" breadcrumb of the document preview within the preview header when the preview is narrow, instead of running past its right edge.

## 11.15.0-10

_Dernier build ES connu à la génération : es-11.15.0.1037 (indicatif, non garanti pour ce commit précis)._

### Minor Changes

- 9549a63: The document preview takes the lexiQ look: its actions no longer sit in a toolbar of icons above the document and a floating "…" button over it. The header now has the title — a link that opens the document, with the icon of its source — and, next to it, the bookmark, copy-the-link and expand buttons, and the close button. Under the title come the last update date and the location, always visible, and the authors, labels and type behind a "More details" toggle. Below the header, a bar holds the "Find text…" field — its results panel opens under it with the snippets, extracts and entities of the document, then its labels and similar documents — and, on the right, the converter, the highlights, the zoom buttons and the page navigation, which follows the page you are reading. The document sits on a grey desk like a white sheet, and the zoom buttons turn off when the zoom reaches its bounds. Expanded, the preview is two cards side by side: the document's, with its header and bar, and the results of the find field in a card of its own over the full height, in place of the old sidebar and its own search field; a toggle at the end of the bar shows or hides it, and Escape puts it away before it collapses the view. Growing into the expanded view, the document's card grows out of the panel and the results card slides in.

### Patch Changes

- 62ddc0e: Keep the search filters panel docked beside the results on narrower windows (down to about 850px with the sidebar collapsed) instead of covering the whole page with an overlay.

## 11.15.0-9

_Dernier build ES connu à la génération : es-11.15.0.1036 (indicatif, non garanti pour ce commit précis)._

### Minor Changes

- 051a388: Upgrade `@sinequa/atomic` to 2.14.0: new `apiPrefix` configuration option for servers that expose their API under a path (e.g. `/sinequa`). When neither `backendUrl` nor `apiPrefix` is configured, it is derived from the page URL (the path before `/app/` or `/app-debug/`); a trailing slash on `backendUrl` is now ignored.
- 96d4d07: Redesign the search results page after the lexiQ prototype. The filters panel, the results and the preview share the page width and fall back to an overlay or full-size sheets when a column no longer fits, and opening a preview closes the filters when there is no room for all three. The filters panel gets All / Quick Filters views (apply, save, hover card of tags, delete), a select mode with a select-all checkbox and a selection count, a "Select Filters" button with a "Clear all" counter, underlined result categories, folded applied filters, and results shown as one compact card per document with the date and the source.

  Opening the filters panel now moves the keyboard focus into it, and closing it gives the focus back to the button that opened it, in both the docked and the overlay layouts. The results feedback button is named "Feedback".

  Every result is displayed with the same card whatever its document type, as in the prototype: the components registered per document type no longer apply to the results list (they still apply to the preview).

## 11.15.0-8

_Dernier build ES connu à la génération : es-11.15.0.1034 (indicatif, non garanti pour ce commit précis)._

### Minor Changes

- 9b5cbdd: Upgrade `@sinequa/atomic` to 2.13.0 (JWT refresh header applied only when it changes and also refreshing the bearer), `@sinequa/atomic-angular` to 2.10.0 and `@sinequa/galactik` to 2.7.0: new filters bar (pill look, Tab navigation, drilldown "More" popover with resize handles), quick filters, favorite searches and history panel, a redesigned search box, a consistent select-all/clear/apply bar in every facet, a flat keyboard-key look, and a fix for document uploads (workspaceId in the tus metadata).
- 06c78ea: The home page is now the root of the application (`/`): the `/home` route is gone, and an unknown address, the former `#/home` included, ends up on `/`. The widgets pages (`/widgets/recent-searches`, `/saved-searches`, `/bookmarks`, `/collections`) are removed with their menus and their entry in the site map. "New search" starts over: it goes to the home page and empties the search text, the filters and the page, tab and sort that went with them (the Alt+N shortcut does the same). On the home page the search field is at the very middle of the page, and the greeting and the filters are placed from it, so the field stays put whatever the height of the window or whether its popup is open.
- b07177e: New home page and search field. The home page now greets the user (a mascot and "Hi, <first name>.") above a large search field, centred in the height of the page, with a row of pill filters 20px apart under it that includes a Quick Filters pill (the user's named sets of filters, applied in one click); the widgets tabs are gone. The search field (`<search-box>` from @sinequa/atomic-angular) opens a popup with two tabs, Suggestions and Saved: on the home page it is flat and replaces the filters while it is open, on the results page it is a card under the field. A star on each row saves or removes a search (Ctrl+Enter does the same from the keyboard), Shift+Tab goes up to the tabs and Tab comes back to the first row. The results page gets the same pill filters and the Quick Filters pill. The `search-input` translation scope is replaced by the library's `search-box` scope.
- b07177e: New sidebar and history panel. The sidebar now has four entries: New search (the home page), History, Workspaces (shown disabled with a "Coming soon" tag, not available yet) and Agents. History opens a panel beside the sidebar that lists the recent searches grouped by day, with an All / Favorites switch, a star to favorite a search and a button to delete one; on mobile it opens as a sheet. The navigation shortcuts move from `Alt+1` / `Alt+2` / `Alt+4` to `Alt+N` (new search), `Alt+S` (history) and `Alt+A` (agents), shown beside each entry. The recent searches, saved searches, bookmarks and collections entries no longer appear in the sidebar.

### Patch Changes

- 67f81e8: The home page greeting now rises into place when the page opens, as if it came out from behind the search field, like the welcome message of the agent page. The mascot next to the greeting is removed, and the greeting shown when the user's name is not known reads "Welcome." instead of "Hi.". The sliding gradient on the user's name, which was not being applied, works again.
- b34b220: Make the Recent searches and Saved searches lists lighter to read: rows are flat instead of boxed cards, tighter, with the time first and the tags next to the title, a calendar icon on the dates, and the whole row underlined on hover. The star and trash buttons now show a tooltip saying what a click does.
- 7920ea1: Remove the unused "Enable LLM" switch from the user menu, and label the "Agent Debug" switch with its text through `aria-labelledby` (RGAA 11.4).

## 11.15.0-7

_Dernier build ES connu à la génération : es-11.15.0.1031 (indicatif, non garanti pour ce commit précis)._

### Minor Changes

- 5950d1d: Redesign the recent searches, saved searches, bookmarks and collections pages: a vertical navigation with item counts next to two inset cards (a fixed header with filter and sort, and a list that scrolls on its own), always-visible accessible actions, an "Undo" on every removal, richer rows, loading and empty states. Collections can be reordered with Alt + arrow keys as well as by dragging.

### Patch Changes

- 54c7691: Update the Sinequa libraries (atomic-angular 2.8.0, galactik 2.5.0): the lists of bookmarks, collections, recent and saved searches get two-line rows, a tooltip on cut-off text and richer empty states, and the alerts list shows when each alert fires, has an on/off switch, can be reordered by drag and drop or with Alt + arrow keys, and offers "Undo" when an alert is deleted.
- 3abe16b: Library pages (recent searches, saved searches, bookmarks, collections): the header and the list now sit in a single inset card instead of two separate ones.
- b805f8c: Fix the main navigation being exposed twice to assistive technologies: the sidebar was wrapped in a second landmark with the same name.

## 11.15.0-6

_Dernier build ES connu à la génération : es-11.15.0.1031 (indicatif, non garanti pour ce commit précis)._

### Patch Changes

- 738ea68: Update the Sinequa libraries (atomic 2.12.0, atomic-angular 2.7.0, galactik 2.4.0): the search bar now emits the search on Enter, the menu closes with Escape and gives the focus back to its trigger, the user profile form gets defaults, typed rows and a card layout, and the did-you-mean message punctuation is aligned with Vanilla.

## 11.15.0-5

_Dernier build ES connu à la génération : es-11.15.0.1029 (indicatif, non garanti pour ce commit précis)._

### Minor Changes

- 3aa87dd: The "session about to expire" notification now has an "Extend session" button, so users can keep their session open without leaving what they are doing. The notifications are also wider on screens of 600 px and more, so their text wraps less.

### Patch Changes

- 087c96a: Send only the value in the body of user profile PATCH requests, instead of repeating the full `data`/`customData` hierarchy.
- 4ae038b: Docs tooling only: add a `deploy:ghpages` script to the docs site that publishes the static documentation and the atomic-angular demo app to the `gh-pages` branch of any GitHub repository (with `--create`, `--no-demo`, `--demo-repo` and `--dry-run`), to preview the docs before the official publication. The docs navigation gets a "Demo" link when the demo is published with the site, and the "Versions" link of such a preview targets the official site (`--versions-url`). No change to the application.
- 8acd7f3: Fix the slide card showing the source icon twice when the document has no thumbnail: the icon is now displayed only in the thumbnail placeholder, and the selection badge only shows the checkbox on hover or focus.
- 9a8afc2: Assistant reintegration kit: `npm run assistant:enable` now also binds `[allowAI]="true"` on the multi-selection bar in `search-all.html`, and `assistant:disable` removes it. Without the assistant, the bar no longer offers "Add to the AI Overview" (ES-34224). **Requires a `@sinequa/atomic-angular` version that has the `allowAI` input of `MultiSelectionToolbar`** — bump the dependency once it is released, before reintegrating the assistant.
- 95f929d: Keep the keyboard focus after a navigation (ES-32643): activating "See all" in a home widget (or any control whose page is replaced) left the focus on the page body, so the next Tab restarted from the top and a screen reader announced nothing. Once the new page is rendered, the focus now goes to the main content, unless an element already holds it. The first navigation after loading is left alone, so the skip link stays the first Tab stop.
- 95f929d: Make the skip links visible when focused (ES-32643): the global skip link and the page zone skip links ("Search query", "Filters", "Shortcuts and history") stayed clipped to 0×0 by the legacy `.sr-only` rule, so Tab from the user menu landed on invisible buttons before the search field. They now appear centered at the top edge of the window, as a tab with rounded bottom corners, and the page zone links read "Skip to: <zone>" (translated in English, French and German).

## 11.15.0-4

_Dernier build ES connu à la génération : es-11.15.0.1027 (indicatif, non garanti pour ce commit précis)._

### Patch Changes

- d3b8f70: Update the Sinequa libraries to their latest versions (atomic 2.11, atomic-angular 2.5 and galactik 2.3).
- d3b8f70: Fix the keyboard and screen reader access to the multi-selection bar: it is no longer reachable with the Tab key (nor does Enter open "Add to collection") on the home page and on every page where nothing is selected, and on the search page it is announced when the first document is selected and reachable with F6.

## 11.15.0-3

_Dernier build ES connu à la génération : es-11.15.0.1026 (indicatif, non garanti pour ce commit précis)._

### Minor Changes

- c31dcec: Warn the user shortly before the session expires, and notify them when it has, so they can save their work and sign in again. Upgrades `@sinequa/atomic` to 2.8.0 and `@sinequa/atomic-angular` to 2.1.0, which provide it.
- 5bbb16f: Rework the user menu: theme, language, profile, reset user settings, user override and keyboard shortcuts now live in a new Settings dialog (Account, Appearance and Keyboard shortcuts panels), and Administration and Help move from the sidebar into the menu. The language is no longer part of the profile form, and the keyboard-shortcuts shortcut (Alt+0 / Shift+?) opens the Settings dialog on its Keyboard shortcuts panel. The Settings entry shows its shortcut (Ctrl+, or ⌘,). Administration is now only offered to administrators. An "Enable LLM" switch is added to the menu; it has no effect yet.

### Patch Changes

- c222ac0: Fix the agent page exposing two main landmarks, so screen readers now find a single one.
- 2ac7246: Give the agent topbar an opaque, theme-aware background on `/chat`, so the conversation text no longer shows through the agent menu trigger when scrolling.
- 2ac7246: Fix unreadable tooltips in dark mode: the text was the same colour as the tooltip background.
- 4fdcaf0: Search: use galactik's `SearchBar suggestions` so the search field is announced as a combobox again after the SearchBar split in @sinequa/galactik 2.2.0.
- 9af7928: Pressing Enter on the saved-search star in the search bar now opens the "save search" dialog, like the other buttons of the bar. The search bar no longer cancels the Enter of a button projected inside it.
- 4fdcaf0: User menu: the decorative switches no longer neutralise the 44×44 touch target with `h-auto w-auto`; Galactik's `presentational` switch now does it itself. Requires `@sinequa/galactik` with the `compact` / projected-label `Switch`.

## 11.15.0-2

_Dernier build ES connu à la génération : es-11.15.0.1021 (indicatif, non garanti pour ce commit précis)._

### Minor Changes

- 93febfb: Remove the deprecated `@sinequa/assistant` library and everything built on it: the `/assistant` page and its sidebar entry, the AI Overview block and switch on `/search`, the "Ask AI" button of the search bar, the "Add to the AI Overview" entry of the result menu, and the summary/discussion tabs of the preview. Their dependencies (`@sinequa/assistant`, `@flowjs/*`, `date-fns`, `safecolor`, `prismjs`) and the `assistant` development configuration are removed, and the `Alt+3` shortcut is freed (the agent keeps `Alt+4`). The integration is not lost: `npm run assistant:enable` puts it all back (and `assistant:disable` removes it again), and `docs/mint/integration/reintegrate-assistant/index.mdx` describes every change step by step for customised forks.
- ca44c07: Preview: a single `<preview>` component now renders the document in a panel (`mode="panel"`, default) or in a side sheet (`mode="sheet"`), replacing `<sheet-previewer>`. The tab title is set from an effect instead of a computed, and the sheet and the panel share the same close, focus and region-label handling.

  The "expand" button of the preview is now always available (no `features.expandPreview` flag, no `showExpandButton` option). Expanding no longer opens a second preview in a dialog: the same surface — and the same iframe, so the document is fetched once — grows into a big centered box with a find sidebar, morphing with a view transition, and `Escape` or the same button shrinks it back.

  The preview no longer renders a tab bar when there is only one tab (the document preview): `<preview-tabs>` shows `<preview-content>` directly and the document gets that height back. The bar comes back as soon as a second tab is added (the assistant's summary and discussion).

  The preview's tooltips now use galactik's `[tooltip]` directive instead of the native `title` attribute, and the navbar's "Back" button is labelled "Close", which is what it does.

### Patch Changes

- e825f7d: Result cards: the selection checkbox is named after the document ("Select <title>") instead of the generic "Toggle document selection" (RGAA 11.2), and the "Open the preview" button exposes `aria-haspopup="dialog"`, `aria-expanded` and `aria-controls` pointing to the preview panel (RGAA 7.1).
- e825f7d: Result cards: the "Open the preview" button carries real text (visually hidden) and a tooltip instead of an `aria-label` alone, so its name survives without CSS (RGAA 10.2).
- e825f7d: Show a tooltip, on the right, on every visible entry of the collapsed sidebar, and align the "go to page" icon of the widgets entries with the "new tab" icons of Help and Administration.

  The entries used the native `title`, which a keyboard user never sees; the widgets entries carried it on an `aria-hidden` span that cannot take focus.

- e825f7d: Give the company logo the same accessible name on the sidebar and on the home page, and make the collapsed sidebar logo decorative (RGAA 1.1, 1.3, 10.2).

  Both large logos carry `alt` and `aria-label` from `injectLogoAlt()`: the `logo.alt` of the `general` administration JSON, else `Logo <general.name>` (the `logoAltNamed` translation; the fallback `@sinequa/atomic-angular` already applies to `--logo-alt-text`), else the `logoAlt` translation ("Logo"). The CSS `content: url() / "text"` alternative is dropped: it replaced the element and overrode `aria-label`, so both images were exposed as the bare name "Sinequa". The home logo had an empty `alt`. The small logo shown when the sidebar is collapsed is `aria-hidden`: the button that expands the sidebar is the informative element there. The Branding page of the documentation explains how a client renames the logo.

- e825f7d: Search page: the button that opens the filters carries real text (visually hidden) and a tooltip instead of a `title` and an `aria-label`, so its name survives without CSS (RGAA 10.2).
- e825f7d: Search page: the button that closes the side filters carries real text (visually hidden) and a tooltip instead of an `aria-label` alone, so its name survives without CSS (RGAA 10.2).
- e825f7d: Give the icon-only buttons of the search bar and of the sidebar triggers a name that survives with the stylesheets off, and a tooltip (RGAA 10.2).

  The clear and send buttons of the search bar now get their translated labels (`searchInput.clearSearch`, new `searchInput.sendSearch`) instead of the English defaults of the library. The three sidebar triggers (open, close, show/hide) hold their label in a `sr-only` span rather than an `aria-label`, so it is plain text without CSS, and show it in a tooltip.

- e825f7d: Announce the links that open a new tab: Help, Administration and "About Sinequa" (RGAA 1.1, 7.4).

  Each carries "(opens in a new window)" as `sr-only` text, and Help and Administration show the same "new tab" icon as the user menu entry.

- e825f7d: Name the preview panel in the interface language (RGAA 7.1, 8.7).

  The generic title of the preview side sheet (« Aperçu ») was read once with `transloco.translate()` inside a `computed`: when the French file was not loaded yet the panel was named « Preview », and it stayed that way after a language change. It now comes from `selectTranslate`, so it follows both.

- e825f7d: Search results are exposed as a feed of articles (galactik `RowFeed`, `role="feed"`) instead of an ARIA grid without headers, which read as a layout table (RGAA 5.3). ↑↓, PageUp, PageDown, Home and End move from one result to the next. The side filters are native `details`/`summary` disclosures, no longer wrapped in a grid.
- e825f7d: Sidebar: the "go to page" links of the widgets carry real text (hidden visually) and a tooltip instead of an `aria-label` alone, so their name survives without CSS (RGAA 10.2); the focus ring of the sidebar entries uses a light colour, readable at 3:1 on the dark sidebar in both themes (RGAA 10.7).
- e825f7d: Site map: it now mirrors the sidebar instead of reading the router. Same labels ("Search", the widgets' own names), the widgets listed under "Search" without a heading of their own, the agent only when the sidebar shows it, and no more search categories, no entry for itself, and the administration and help entries (opening another window) at the end. The links use the design system's Link. The sidebar's group labels ("Navigation", "Widgets") are translated instead of written in English in the template (RGAA 12.3).
- e825f7d: The search suggestions list draws its focus ring with the `--stroke-focus` token instead of the browser's default ring, like the other focusable elements of the app (RGAA 10.7).
- affa006: Align `@ngrx/store`, `@ngrx/signals`, `@angular-architects/ngrx-toolkit` (22) and `@tanstack/angular-virtual` (6) on Angular 22, and move to `@sinequa/atomic-angular@2.0.0-next.48`, `@sinequa/galactik@2.0.0-next.39` and `@sinequa/ui@2.0.0-next.25` so that Angular (including `@angular/aria` and `@angular/cdk`) can be on a consistent 22.2.1.
- 9a68dc5: Bump dev tooling to fix audit advisories: `oxfmt` 0.72, `oxlint` 1.87 (with `oxlint-tsgolint` 7), `lint-staged` 17, `@biomejs/biome` 2.5.15, `prettier` 3.9 and `@tailwindcss/typography` 0.5.20. No bulk reformat.
- e825f7d: Move to `@sinequa/atomic-angular@2.0.0-next.62` and `@sinequa/galactik@2.0.0-next.54`: icons take their size from `width`/`height` attributes (they stay 16 px without CSS), the `SearchBar` buttons and `SavedSearchPopover` carry a visible name and a tooltip, list items no longer truncate their text by default, and a search saved from the home page keeps its query, and the list-panel footer shows "See more" instead of its raw translation key. The "Search" button and the operator selects of the advanced-search panel no longer show their raw translation key. The advanced-search panel is translated and its fields are named: the filters are labelled by their display or by the column name marked `lang="en"`, the headings are `<h2>`, and the English defaults of galactik are passed translated in the filters, labels and workspaces screens.
- 2c38c7f: Add a "Library versions" page to the Mint reference documentation, with the version of each `@sinequa/*` library per release line (11.14 on Angular 20, 11.15 on Angular 22), the dependency diagrams and the projects deprecated on 11.15.
- e35f276: Set `--agt-page-bg` to `transparent` on `/chat`, so the masking shadow of the agent's pinned composer no longer spills a white slab with rounded corners below the inset.
- e35f276: Scope the agent demo's spacing, icon and font-size scale to the `@sinequa/agent` elements on `/chat`.
- e35f276: Define the galactik tokens that `@sinequa/agent` reads but Mint's galactik release lacks (`--stroke-neutral-base`, `--icon-l`, `--icon-2xs`, `--radius-full`, `--bg-primary-active`, `--scrim-strong`, `--blurr-*`…), so icons, borders and round shapes render on `/chat` as in the agent demo.
- e35f276: Restore the `.tooltip` styles of the `@sinequa/ui` tooltip: unstyled, it sat in the page flow and made a page scrollbar flash in next to the chat's on every hover on `/chat`.
- 3773d76: Fix the reintegration kit of the assistant: the AI Overview of `/search` is reloaded again when the query changes (text, filters, ...). The chat wrapper handed a plain field, rewritten from an effect, to the chat component; in a zoneless app the view was never marked dirty, so the new query never reached it.
- 4ad72a0: Apply `npm audit fix` (no breaking changes): patched transitive dependencies of `@angular/cli`, `@modelcontextprotocol/sdk`, `proxy-addr`, `shell-quote` and `source-map-js`. Remaining advisories (`oxfmt`/`tinypool`, `lint-staged`, `@tailwindcss/typography`, and `braces`/`micromatch`/`chokidar` via `@jsverse/transloco-scoped-libs`) need major bumps or have no upstream fix.
- 7e363e8: Lazy-load `@sinequa/agent` with the `/chat` route to bring the initial bundle back under the 5 MB budget (5.36 MB to 4.60 MB), and highlight C#, Java, Bash, YAML, Go, Rust and C++ code blocks in the agent chat.
- ca44c07: Preview: update `@sinequa/atomic-angular` to `2.0.0-next.67`. The icon of the "preview unavailable" message is centred above its text again and now sits on a tinted, rounded tile, like the icons of the document workspaces. A galactik icon is an `svg`, which Tailwind makes `display: block`, so the library's `text-center` no longer centred it; the library now lays the message out as a centred flex column.
- 518161d: Remove the deprecated `@angular/platform-browser-dynamic` dependency; the application already bootstraps with `bootstrapApplication` from `@angular/platform-browser`.
- 69ae26e: Migrate every remaining `@sinequa/ui` import (icons, `BreakpointObserverService`, `Resizable*`, `ButtonComponent`) to `@sinequa/galactik`, and move to `@sinequa/atomic-angular@2.0.0-next.49` and `@sinequa/galactik@2.0.0-next.40`, which no longer depend on `@sinequa/ui`. The `TooltipDirective` is replaced by the native `title` attribute and `Separator` by a plain `role="separator"` element. `@sinequa/ui` stays declared in `package.json` only because `@sinequa/agent@4.2.11` still imports `MenuComponent` and `cn` from it; it can be dropped once an agent release without it is published.
- e35f276: Use galactik's `FileMagnifyingGlassIcon` (a magnifier in front of a small sheet) for the `/search` entry of the sidebar, so it no longer duplicates the magnifier of the agent's "search chats" action. Requires `@sinequa/galactik` 2.0.0-next.55.
- 70a7c17: Show an exclamation mark, instead of a cross, on the icon of error toasts.

  The error icon looked like the cross of the close button, so users took it for a way to dismiss the toast. The new icon comes with `sonner-a11y` 1.1.1.

- 34d1959: Move to `@sinequa/atomic-angular@2.0.0-next.51`: the date facet's custom range is now picked in a single two-month calendar built on `vanilla-calendar-pro`, with the whole range visible and its month and weekday names following the interface language. `src/styles.css` imports `@sinequa/atomic-angular/styles/calendar.css` instead of its local datepicker copy, and `main.ts`/`main.spfx.ts` no longer register `vanillajs-datepicker` locales. `vanillajs-datepicker` stays installed only because `@sinequa/ui` — still required by `@sinequa/agent` — imports it at load time; it goes away with `@sinequa/ui`. A deployment restyles the calendar through the `--vc-*` custom properties on `date-range-calendar` (see the theming tutorial).

## 11.15.0-1

_Dernier build ES connu à la génération : es-11.15.0.1008 (indicatif, non garanti pour ce commit précis)._

### Minor Changes

- c4f09ee: ES-33410: move the document preview's search feature from a floating accordion aside panel into a popover behind a search-icon trigger in the preview actions toolbar, with tabs for extracts, entities, match locations, labels and similar documents. Fixes the accessibility issues of the previous `<details>`/`<summary>` panel.

### Patch Changes

- 311071c: Prevent the browser's implicit form submission when validating a search with the Enter key, so a page reload can never drop the active user override.
- b40ed5f: Fix the page scrollbar appearing when the preview is open by correcting the search content height offset, and open the search preview in a right-hand sheet below 1800px instead of a cramped third column.
- bffb95b: Hide the "Agent Debug" toggle on mobile and iPad viewports, where the debug popup can't open, and force debug mode off in the agent's runtime store on those viewports even if it was previously enabled on desktop.
- 5bf9ec5: Fix the sitemap's search category links, which pointed to the results page without selecting a tab: added the `t=<segment>` query param already used elsewhere for search tab navigation.
- f5961ab: Fix the search page's desktop layout height, which was wrongly subtracting the mobile fixed header's height (never present at desktop widths) instead of the sidebar-inset's own margin.
