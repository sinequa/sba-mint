---
"sinequa-mint": patch
---

Fix the reintegration kit of the assistant: the AI Overview of `/search` is reloaded again when the query changes (text, filters, ...). The chat wrapper handed a plain field, rewritten from an effect, to the chat component; in a zoneless app the view was never marked dirty, so the new query never reached it.
