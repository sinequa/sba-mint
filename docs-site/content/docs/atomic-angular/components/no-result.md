---
title: NoResult
sidebar_class_name: update
---

The `NoResult` component is an Angular component that displays a stylized message indicating that no results were found.

## Examples

The `NoResultComponent` can be used in the template of a parent component as follows:

```html
<NoResult />
```

## Notes

- The frown icon follows the height of the title block: while the title fits on one line it is a
  square as tall as its line box (28px with Tailwind's default `text-xl`, more if the app sets a
  taller line height), and it grows up to a 40px square as soon as the title wraps (long
  translations, narrow result column, mobile). It stays square at every step — only its invisible
  box stretches.
- Nothing is exposed to tune that size: the component takes no inputs, and both the icon and its
  reserved column are internal.
