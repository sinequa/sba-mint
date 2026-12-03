# Preview (/atomic-angular/preview)



Everything involved in showing a document once it has been selected: the preview surface itself (an iframe, or
a Markdown fallback), the action bar above it (find, zoom, pages, highlights, converter choice), a
projectable metadata header, and the small directives that turn a click or a keypress into a selection.

## What's next [#whats-next]

<Cards>
  <Card title="Preview Content" href="/atomic-angular/preview/preview-content">
    The full preview surface — load, render, zoom, page, and fall back to Markdown when needed.
  </Card>

  <Card title="Preview Actions" href="/atomic-angular/preview/preview-actions">
    The action bar above it, usable standalone for a custom preview surface.
  </Card>

  <Card title="Preview Header" href="/atomic-angular/preview/preview-header">
    A collapsible metadata panel with caller-projected rows.
  </Card>

  <Card title="Overflow Actions" href="/atomic-angular/preview/overflow-actions">
    The row of secondary actions of a document: bookmark, copy link, expand, with a "..." menu for the overflow.
  </Card>

  <Card title="Loading Dots" href="/atomic-angular/preview/loading-dots">
    Three waving dots: the loader of the preview and of the Load more button of the facets.
  </Card>

  <Card title="Preview service" href="/atomic-angular/preview/preview">
    Fetch, close, zoom and paginate — the service every preview component delegates to.
  </Card>

  <Card title="Text Chunk" href="/atomic-angular/preview/text-chunk">
    Fetch surrounding-context text chunks for a set of highlight locations.
  </Card>

  <Card title="SelectArticle" href="/atomic-angular/preview/select-article">
    Select an article on click or Enter, with a choice of four strategies.
  </Card>

  <Card title="OpenArticleOnCtrlEnter" href="/atomic-angular/preview/open-article-on-ctrl-enter">
    Open an article in a new tab on Ctrl+Enter.
  </Card>

  <Card title="ChildMarker" href="/atomic-angular/preview/child-marker">
    Mark a projected template for parent-controlled, repeatable rendering.
  </Card>
</Cards>
