sq-saved-chats-v3 {
  scrollbar-width: thin;

  /* chat v3 modal overrides */
  /* center the modal in the screen */
  dialog {
    margin: auto;

    button {
      cursor: pointer;

      &.btn-danger {
        /* make the delete button red */
        background-color: var(--bg-error-base);
        color: var(--font-neutral-white);
        &:hover {
          background-color: oklch(from var(--bg-error-base) l c h / 0.75);
        }
      }
    }
  }
}

/* Not scoped to `.dark` any more: `--bg-neutral-white` and `--font-primary-base` are galactik
   semantic tokens, so the same two declarations are correct in both themes. While these were
   hardcoded to #ffffff / #0f172a, these rules — which only ran under `.dark` — painted the dialogs
   white on a dark page, the most visible dark-mode defect of this component. */
sq-saved-chats-v3 {
  dialog {
    border: none;
    background-color: var(--bg-neutral-white);
    color: var(--font-primary-base);
  }
}

/* `.dark` sits on <html>, so these could never match from inside sq-saved-chats-v3 —
   they used to be nested in it and were dead. */
sq-dialog-delete-saved-chat > dialog,
sq-dialog-rename-saved-chat > dialog {
  background: var(--bg-neutral-white);
  color: var(--font-primary-base);
}
