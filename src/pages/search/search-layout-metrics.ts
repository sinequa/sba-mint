/*
 * Sizes of the /search columns, in one place: `search-all.ts` decides from them whether a column or a sheet fits, and
 * `search-page-layout.ts` publishes them as CSS variables, so the markup never repeats a width.
 */

/**
 * What each column needs, in pixels, to stay usable. The page switches between a column and a sheet
 * from these, measured on the page's own width (see `SearchAllComponent.pageWidth`).
 *
 * The results come first: they are the page, and never go below `LIST_MIN_WIDTH`. The filters panel is
 * a fixed column; the preview takes what is left but is of no use under `PREVIEW_MIN_WIDTH`.
 *
 * Worked out from the lexiQ prototype, which has no rule of its own between 768px and a very wide
 * screen: there the columns simply squeeze each other, and the results fall to ~60px with both panels
 * open at 769px. These minima are what keeps that from happening.
 */
export const LIST_MIN_WIDTH = 560;
/**
 * The least the results column needs when the filters panel is docked beside it and nothing else is. Lower than
 * `LIST_MIN_WIDTH` on purpose: that one also has to leave room for the preview, whereas here the panel is the only
 * side column, so the page stays docked on a small laptop or a tablet instead of covering everything with an overlay.
 */
export const LIST_MIN_WIDTH_WITH_FILTERS = 440;
export const FILTERS_WIDTH = 312;
export const PREVIEW_MIN_WIDTH = 400;
export const COLUMN_GAP = 16;
/** The results column never grows past this: what the page has beyond it is empty margin. */
export const LIST_MAX_WIDTH = 700;
/** The same, for a user who picked the wider results in the settings (see `SearchWidth`). */
export const LIST_MAX_WIDTH_WIDE = 1000;
/** The collections and workspaces pages cap and center their content at this width (the former `max-w-4xl` of the collections). */
export const CONTENT_MAX_WIDTH = 896;
/** The same, for a user who picked the wider content in the settings (see `SearchWidth`). */
export const CONTENT_MAX_WIDTH_WIDE = 1152;
/** The search field and the filters of the home page (`/`): it is the same field as the search page, so it widens with it. */
export const HOME_MAX_WIDTH = 720;
/** The same, for a user who picked the wider content in the settings (see `SearchWidth`). */
export const HOME_MAX_WIDTH_WIDE = 960;
