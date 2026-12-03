/*
  Overrides for the Assistant chat (@sinequa/assistant/chat).

  Colours go through the library's own --ast-* theming variables wherever it exposes one: the lib
  reads them with built-in Sinequa-blue fallbacks, so setting them here is what aligns the chat with
  the app theme. Only where no variable exists do we reach for its internal class names.
*/
/*
  Theming contract of the library, mapped onto galactik tokens.

  This sits on :root and not on sq-chat-v3 because several of the library's components render
  OUTSIDE the chat element (sq-saved-chats-v3, its dialogs, the reference tooltips) and would not
  inherit a chat-scoped value — they kept falling back to the library's built-in Sinequa orange.

  The dark block is a separate ruleset, and repeats EVERY variable rather than only the ones whose
  value changes. That is not redundancy: the library ships its own `.dark { … }` overriding 20 of
  them with an orange (#ffa258) accent, injected at runtime after this sheet, so a variable left out
  here falls back to that orange. `:root.dark` (0,2,0) outranks `.dark` (0,1,0) whatever the order.

  Most entries below point at a *semantic* galactik token, which flips on its own through
  styles/tokens/galactik-tokens-dark.css — those are copied verbatim into the dark block. Only the handful
  aimed at a raw primitive need a real dark value.
*/
:root {
  --ast-primary-color: var(--bg-primary-base);
  --ast-primary-bg: var(--almond-100);

  --ast-secondary-color: var(--pink-950);
  --ast-secondary-bg: var(--almond-50);

  --ast-action-buttons-color: var(--font-primary-base);
  --ast-action-buttons-hover-color: var(--bg-primary-base);

  --ast-input-bg: var(--bg-neutral-white);
  --ast-input-color: var(--font-primary-base);
  --ast-muted-color: var(--font-neutral-muted);

  /* list hovers use the same token as galactik's own ListItem and MenuItem, so hovering an
     uploaded document or a saved chat looks like hovering any other list in the app */
  --ast-uploaded-doc-hover-background: var(--bg-primary-lighter);
  --ast-reference-expanded-hover-bg: var(--bg-neutral-white);
  --ast-reference-passages-color: var(--font-primary-base);
  --ast-reference-icon-color: var(--font-primary-base);
  --ast-reference-icon-active-color: var(--bg-primary-base);
  --ast-reference-background-color: var(--pink-200);
  --ast-message-reference-color: var(--cyan-950);
  --ast-saved-chat-hover-background: var(--bg-primary-lighter);

  --ast-message-table-border-color: var(--stroke-neutral-disabled);
  --ast-message-table-tr-bg: var(--bg-neutral-white);
  --ast-message-table-tr-border-color: var(--stroke-neutral-disabled);

  /* the library falls back to raw yellow/red for these */
  --ast-warning-bg: var(--bg-warning-lightest);
  --ast-warning-color: var(--font-warning-base);
  --ast-error-bg: var(--bg-error-lightest);
  --ast-error-color: var(--font-error-base);
  --ast-report-bg: var(--bg-neutral-white);

  /* 24px action buttons (--ast-size-5 is the library's own scale). Not part of the library's own
     `.dark` block, so it needs no dark counterpart. */
  --ast-size-5: 1.5rem;
}

:root.dark {
  --ast-primary-color: var(--bg-primary-base);
  /* the five values below are the only ones that really change: their light form is a primitive,
     which by definition does not flip. Chosen as the mirror shade of the same ramp. */
  --ast-primary-bg: var(--almond-900);

  --ast-secondary-color: var(--pink-100);
  --ast-secondary-bg: var(--almond-950);

  --ast-action-buttons-color: var(--font-primary-base);
  --ast-action-buttons-hover-color: var(--bg-primary-base);

  --ast-input-bg: var(--bg-neutral-white);
  --ast-input-color: var(--font-primary-base);
  --ast-muted-color: var(--font-neutral-muted);

  --ast-uploaded-doc-hover-background: var(--bg-primary-lighter);
  --ast-reference-expanded-hover-bg: var(--bg-neutral-white);
  --ast-reference-passages-color: var(--font-primary-base);
  --ast-reference-icon-color: var(--font-primary-base);
  --ast-reference-icon-active-color: var(--bg-primary-base);
  --ast-reference-background-color: var(--pink-800);
  --ast-message-reference-color: var(--cyan-100);
  --ast-saved-chat-hover-background: var(--bg-primary-lighter);

  --ast-message-table-border-color: var(--stroke-neutral-disabled);
  --ast-message-table-tr-bg: var(--bg-neutral-white);
  --ast-message-table-tr-border-color: var(--stroke-neutral-disabled);

  --ast-warning-bg: var(--bg-warning-lightest);
  --ast-warning-color: var(--font-warning-base);
  --ast-error-bg: var(--bg-error-lightest);
  --ast-error-color: var(--font-error-base);
  --ast-report-bg: var(--bg-neutral-white);
}

/* The loading spinner's own selector, restated outside sq-chat-v3 because @keyframes cannot nest
   inside a plain selector block. See the .spinner-grow rule below for why this exists. */
@keyframes mint-spinner-rotation {
  0% {
    transform: rotate(0deg);
  }
  100% {
    transform: rotate(360deg);
  }
}

sq-chat-v3 {
  ul {
    scrollbar-width: thin;
    padding: 0;
  }

  sq-chat-message {
    /* the collapsed "sources" summary and its list: the lib leaves them muted grey, too faint
       against the message background */
    summary.text-muted,
    summary.text-muted + ul {
      color: var(--font-primary-base);

      .text-success {
        color: var(--font-success-base);
      }
    }
  }

  /* La limite visible du champ de saisie est ici, pas sur le textarea : celui-ci n'a pas de bordure
     du tout (mesurée à 0 px), c'est ce conteneur qui la porte. --stroke-neutral-disabled est un token
     d'état désactivé sur un champ actif, et il mesure 2.21:1 en clair et 1.5:1 en sombre, là où RGAA
     3.3 demande 3:1. --stroke-primary-muted donne 6.52:1 et 3.71:1. */
  div.ast-input-container {
    border: 1px solid var(--stroke-primary-muted);

    /* Le focus se marque sur le conteneur, pas sur le textarea.
       C'est ce conteneur qui EST le champ à l'écran : la zone de saisie et les boutons qui
       l'accompagnent (pièce jointe, envoi, réglages) tiennent dedans, et le textarea n'en occupe
       qu'une partie sans bordure propre. Un anneau posé sur le textarea seul cerne donc un fragment de
       ce que l'utilisateur voit comme un unique composant.

       `:focus-within` et non `:focus` : le textarea garde le focus réel, le conteneur ne le prend
       jamais. Il n'a d'ailleurs pas de tabindex, et il ne doit pas en avoir — un arrêt de tabulation de
       plus dans le champ n'apporterait rien.

       Pas de `:focus-visible` ici : cette pseudo-classe n'a pas d'équivalent « within », et un champ de
       saisie affiche son indicateur au clic comme au clavier de toute façon — c'est le comportement
       natif d'un textarea. */
    &:focus-within {
      outline: 2px solid var(--stroke-focus);
      outline-offset: 2px;
    }

    /* L'anneau du textarea est retiré, sinon il y en a deux imbriqués. Écrit en CSS explicite et non
       via une variante Tailwind : deux pseudo-classes de même spécificité se départagent à l'ordre
       d'apparition, et l'ordre des variantes n'est pas décidé dans ce fichier (même raison que la
       règle `.form-control` de bootstrap-to-tailwind.css, qui reste la bonne pour tous les autres
       champs). La bordure de focus, elle, est conservée : elle marque le champ actif à l'intérieur du
       composant, ce que l'anneau extérieur ne dit pas. */
    .form-control:focus-visible {
      outline: none;
    }
  }

  /* Message text colour — the only reason we still target the lib's internal classes: it sets the
     bubble background and font-weight from variables, but never the text colour.
     `--font-secondary-pressed` is the semantic token whose light value IS --almond-950, so the
     colour flips on its own in dark mode and needs no override further down. */
  .message-user .message-content,
  .message-assistant .message-content {
    color: var(--font-secondary-pressed);
  }

  .message-assistant .message-content strong {
    color: var(--font-primary-base);
    font-weight: 600;
  }

  table {
    color: var(--font-primary-base);
  }

  .references li {
    list-style: none;
  }

  .sq-chat-message-actions {
    /* Purely local: sits just above this message's own bubble/text below it, nothing else — not
       a real app-level overlay. Library default is z-index:999, hard-coded high enough to punch
       through every floating panel in the app (the /assistant ipad drawer, the mobile nav sidebar
       sheet). None of the app's overlay z-indexes is the right fit here — this never needs to
       compete with a real overlay, so a small literal value that only beats normal in-flow content
       is deliberate.
       !important: ChatMessageComponent's styles are Angular view-encapsulated — the library's own
       compiled selector carries a [_ngcontent-*] attribute, which out-specifies a plain nested
       selector here regardless of nesting depth. */
    z-index: 1 !important;
  }

  .sq-chat-message-actions button:hover {
    transform: scale(1.25);
  }

  /* The library's own precompiled CSS reads undefined --bs-spinner-* custom properties (grepped:
     none of --bs-spinner-width/-height/-vertical-align/-animation-speed/-animation-name are
     defined anywhere in this codebase) — every declaration that reads one is invalid at
     computed-value time, so width/height/animation all revert to their initial value (auto/none)
     until this rule wins. That is the glitch: on first paint the spinner briefly stretches to the
     width of its container (auto, on an inline-block with no intrinsic size) before shrinking to
     its real size once this override is in effect. --bg-primary-base matches the accent this file
     already uses for the chat's primary colour (see --ast-primary-color above).
     display:block + margin-inline:auto restate the markup's own "mx-auto d-block" classes, which
     are otherwise dead here: Tailwind only emits utility CSS for classes it finds while scanning
     this repo's own source, never for Bootstrap classes baked into the library's precompiled HTML
     (same reason bootstrap-to-tailwind.css exists) — without this the spinner stays inline-level
     and left-aligned inside its container.
     !important: same view-encapsulation reason as .sq-chat-message-actions above. */
  .spinner-grow {
    width: 16px !important;
    height: 16px !important;
    border: 3px solid var(--bg-primary-base) !important;
    border-bottom-color: transparent !important;
    border-radius: 50% !important;
    display: block !important;
    margin-inline: auto !important;
    box-sizing: border-box !important;
    animation: mint-spinner-rotation 1s linear infinite !important;
  }

  @media (max-width: 48rem) {
    .user-input {
      margin-bottom: 1.6875rem;
    }

    .issue-report {
      margin-bottom: 1.6875rem;
    }

    .reference-tooltip {
      width: 100vw;
    }
  }
}

/*
  Styles for the custom <sq-document-list> component: bootstrap alerts, which have no Tailwind
  equivalent, wired onto the semantic tokens.
*/
sq-document-list {
  .alert {
    border-radius: var(--radius-xs);
    padding: 0.5rem 1rem;

    &.alert-warning {
      background-color: var(--bg-warning-lightest);
      color: var(--font-warning-base);
      border: 1px solid var(--stroke-warning-muted);
    }
    &.alert-danger {
      background-color: var(--bg-error-lightest);
      color: var(--font-error-base);
      border: 1px solid var(--stroke-error-muted);
    }
  }
}

/*
  Two orange spots the library hardcodes instead of exposing a variable, so they need a selector.
  Unlayered: the library's own rules are injected at runtime, after the linked stylesheet.
*/
/* The library styles this as `.file-upload-container .upload-btn` (0,2,0) with
   ViewEncapsulation.None, and injects it at runtime — so a bare `.upload-btn` loses on source
   order at equal specificity. Prefixing with the host element wins without !important. */
sq-document-upload .file-upload-container .upload-btn {
  /* was a blue -> pink -> orange gradient */
  background: var(--bg-primary-base);
  color: var(--font-neutral-white);

  &:hover {
    background: var(--bg-primary-hovered);
  }
}

/* the date group heading above the uploaded files is a hardcoded #a9a9a9 */
sq-document-upload .file-upload-container .file-list h6 {
  color: var(--font-primary-muted);
}

/* checked checkboxes: the lib sets --bs-form-check-checked-* to #ff854a on the element itself,
   so we need the extra type selector to outrank it */
input.form-check-input {
  --bs-form-check-checked-bg-color: var(--bg-primary-base);
  --bs-form-check-checked-border-color: var(--bg-primary-base);
}

.sq-floating-scroll {
  position: relative !important;
  bottom: initial !important;
  right: initial !important;
  padding: 0;

  .btn {
    position: absolute;
    right: 50%;
    text-align: center;
    bottom: 75px;
    background-color: var(--bg-neutral-base) !important;
    color: var(--font-neutral-muted) !important;
  }
}

/* The chat's dark text colours used to be restated here, because galactik had no dark tokens. It has
   now (styles/tokens/galactik-tokens-dark.css) and every colour above goes through a semantic token, so
   those overrides are gone — one of them was even inverted, repainting the collapsed "sources"
   summary in sage-700 on a dark background. Only this one remains, since it is a layout decision
   and not a colour: the library paints an opaque upload panel that clashes with a dark page. */
.dark {
  sq-document-upload {
    .file-upload-container,
    .dropzone {
      background-color: transparent !important;
    }
  }

  /* The debug table (sq-debug-message / sq-debug-message-details) hardcodes light row backgrounds
     (#fff / #f2f8fe / #f08080) and #ccc borders in its encapsulated styles, but inherits the text
     colour: in dark mode the light font token lands on a white row. Re-point rows, borders and text
     at semantic tokens. `.dark sq-debug-message .x` (0,2,1) beats the library's `.x[_ngcontent-…]`
     (0,2,0), so no !important is needed. Light mode is unchanged. */
  sq-debug-message {
    color: var(--font-primary-base);

    .table-root,
    .table-row,
    .list-name,
    .kv-key,
    .kv-value {
      border-color: var(--stroke-neutral-base);
    }

    .row-even {
      background-color: var(--bg-neutral-white);
    }

    .row-odd {
      background-color: var(--bg-neutral-base);
    }

    .row-error {
      background-color: color-mix(in srgb, #f08080 35%, var(--bg-neutral-white));
    }
  }
}

pre[class*="language-"] {
  width: 100%;
}

/* "Available updates" dialog (@sinequa/assistant DialogUpdatesComponent), opened on top of the
   assistant when the default configuration changed. */
sq-dialog-updates > dialog {
  /* Tailwind's preflight resets every margin to 0, which cancels the UA `margin: auto` that centres
     a modal <dialog> — without this it sits in the top-left corner of the window. */
  margin: auto;

  /* The library hard-codes `w-24` on "See no more" and "Update"; with the .btn padding and
     `white-space: nowrap` the labels overflow their box and run into the neighbouring button.
     Let each button size to its label, and wrap the row when translations are long. */
  .btn {
    width: auto;
  }

  .justify-end {
    flex-wrap: wrap;
  }
}
