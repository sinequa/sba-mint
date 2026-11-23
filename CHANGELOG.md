# sinequa-mint

## 11.14.0-10

_Dernier build ES connu à la génération : es-11.14.0.2204 (indicatif, non garanti pour ce commit précis)._

### Patch Changes

- f01a629: Upgrade `@sinequa/atomic` to 2.16.0, `@sinequa/atomic-angular` to 1.21.0 and `@sinequa/ui` to 1.5.2 (facet filters, user profile private data, source icons dark mode, auth page slots and several fixes).
- 0ab8185: Show an error message on the Assistant page when a saved chat cannot be opened (for example "An authentication is mandatory to access this endpoint" after the session timed out), instead of silently doing nothing.
- 0b50831: Fix clicking a table-of-contents link in an HTML document preview scrolling the whole application, which hid the header and left empty space under the preview.

## 11.14.0-9

_Dernier build ES connu à la génération : es-11.14.0.2199 (indicatif, non garanti pour ce commit précis)._

### Patch Changes

- 3a5211c: Fix the document preview opening on page 1 when an image reference from the agent answer is clicked: the preview now scrolls to the page of the image, even when the document has no page navigator.
- 7a13e31: Fix the search field not being focused after clicking its clear button (or pressing Enter or Space on it): the field now keeps the focus, so typing can resume right away, and pressing Enter on the clear button no longer risks opening the saved-search popover.

## 11.14.0-8

_Dernier build ES connu à la génération : es-11.14.0.2197 (indicatif, non garanti pour ce commit précis)._

### Patch Changes

- 40f8dda: Center the assistant "Available updates" dialog and stop its buttons from overlapping.
- e727de8: Fix 3D (3DtoHTML / HOOPS) document previews staying blank: the off-screen skipping rule of the preview stylesheet no longer applies to previews that draw into a canvas, so the 3D model renders as soon as the preview opens.

## 11.14.0-7

_Dernier build ES connu à la génération : es-11.14.0.2196 (indicatif, non garanti pour ce commit précis)._

### Patch Changes

- e0393db: Fix the bookmark button tooltip in the document preview showing the raw `bookmark.bookmarkDocument` key instead of its translation.
- 6be3911: Fix unreadable chat titles in the "Search chats" dialog in dark mode.
- 6be3911: Fix the Rename and Delete confirmation prompts not showing when opened from the "Search chats" dialog.
- 28d8722: Fix the "Chats" sidebar link disappearing for good after overriding a user (or reverting the override) from the Chats page.
- 03bea46: Show the bookmark button on hover for slide (PowerPoint) result cards, like other document types.

## 11.14.0-6

_Dernier build ES connu à la génération : es-11.14.0.2193 (indicatif, non garanti pour ce commit précis)._

### Patch Changes

- df31055: Fix the assistant's debug table being unreadable in dark mode (white text on white rows).
- 6e41968: Fix the document preview losing the reader's page when switching to the Markdown conversion: the Markdown now opens on the page the reader was on (or the cited passage's page), and the page being read in Markdown is remembered so that switching back to an HTML conversion lands on the same page.

## 11.14.0-5

_Dernier build ES connu à la génération : es-11.14.0.2191 (indicatif, non garanti pour ce commit précis)._

### Patch Changes

- cf79653: Fix the preview entity navigation that could not reach the last occurrences of an entity value ("Unable to navigate to the next occurrence of …"). Navigation and the occurrence counter now use the occurrences actually highlighted in the document (bump `@sinequa/atomic-angular` to 1.19.3).
- ff6a52c: Bump `@sinequa/atomic` to 2.15.0 and `@sinequa/atomic-angular` to 1.19.4. Fixes the tab counts that were lost when a tree aggregation node is opened, and the deletion/saving of custom user-profile properties that have no stored value. The JWT refresh now also refreshes the bearer token, the user profile client handles bare-value responses, and APIs served under a path prefix are supported through the new `apiPrefix` option.

## 11.14.0-4

_Dernier build ES connu à la génération : es-11.14.0.2180 (indicatif, non garanti pour ce commit précis)._

### Patch Changes

- 087c96a: Send only the value in the body of user profile PATCH requests, instead of repeating the full `data`/`customData` hierarchy.
- ac6c06a: Fix the slide card showing the source icon twice when the document has no thumbnail: the icon is now displayed only in the thumbnail placeholder, and the selection badge only shows the checkbox on hover.
- ac6c06a: Fix custom source logos (`iconPath`) being displayed at their native size: upgrade `@sinequa/atomic-angular` to 1.18.2, which sizes them from the surrounding font size.

## 11.14.0-3

_Dernier build ES connu à la génération : es-11.14.0.2176 (indicatif, non garanti pour ce commit précis)._

### Patch Changes

- 5a18f35: Fix the user override still being lost when launching a search by clicking the send button (or the clear / saved-search buttons): the search form no longer submits natively, so the page no longer reloads after navigating to the results.

## 11.14.0-2

_Dernier build ES connu à la génération : es-11.14.0.2169 (indicatif, non garanti pour ce commit précis)._

### Patch Changes

- d58ab56: Fix the broken visual rendering of the new Agent page by loading the Galactik design tokens in both light and dark themes.
- 212eafd: Fix the Agent page prompt dialogs (delete saved chat, rename, like, dislike) being displayed at the top-left of the screen without a backdrop: import `@sinequa/agent/css/utilities.css` so the `agt-*` utilities are defined.

## 11.14.0-1

_Dernier build ES connu à la génération : es-11.14.0.2154 (indicatif, non garanti pour ce commit précis)._

### Minor Changes

- 33ad3f9: Add mouse pan (middle-click drag) and zoom (Ctrl/Cmd+wheel, anchored under the cursor) to the document preview. Also fixes a pre-existing bug where the preview's horizontal scrollbar could disappear and the document could get stuck unscrollable left/right past a certain zoom level.

### Patch Changes

- fffa62e: Hide the "Agent Debug" toggle on mobile and iPad viewports, where the debug popup can't open, and force debug mode off in the agent's runtime store on those viewports even if it was previously enabled on desktop.
- 6ea62fd: Fix the user override being lost when launching a search with the Enter key: the page no longer reloads after navigating to the results.
