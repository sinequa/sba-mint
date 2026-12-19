# Welcome Message

The greeting of a landing page: "Hi, Jane." with the name in an animated gradient. The whole block — the greeting, and the icon and subtitle when you project them — rises into place when the page opens. One component serves every landing page of an application — the search home page and the empty chat of an agent.

With no input at all it speaks to the signed-in user (the full name of the user profile, then the principal's, then the user id). It renders nothing while that name is still loading, so "Welcome." never flashes before it. Every input is optional, so the component can also be handed to `ngComponentOutlet` as it is.

## Imports

```ts
import { WelcomeMessageComponent } from "@sinequa/atomic-angular";
```

## Default

<demo-welcome-default></demo-welcome-default>

```html
<welcome-message />
```

The demos below pass a `name` because this application is not signed in as a real user.

## First name only

<demo-welcome-first-name></demo-welcome-first-name>

```html
<welcome-message nameFormat="first" />
```

`nameFormat` is `full` by default.

## Anonymous

<demo-welcome-anonymous></demo-welcome-anonymous>

```html
<welcome-message name="" />
```

A user with no name gets the anonymous greeting.

## Icon, subtitle and heading

<demo-welcome-slots></demo-welcome-slots>

```html
<welcome-message nameFormat="first" headingLevel="h1">
  <span welcome-message-icon aria-hidden="true">👋</span>
  <p welcome-message-subtitle>How can I help you today?</p>
</welcome-message>
```

By default the greeting is a paragraph, so a page that already has its `<h1>` keeps a single one. Set `headingLevel` (`h1`, `h2`, `h3`) where the greeting is the page title.

## Animate the greeting only

<demo-welcome-greeting-only></demo-welcome-greeting-only>

```html
<welcome-message [animateBlock]="false">
  <span welcome-message-icon aria-hidden="true">👋</span>
  <p welcome-message-subtitle>How can I help you today?</p>
</welcome-message>
```

`animateBlock` is `true` by default: the whole block — icon, greeting and subtitle — rises together. Set it to `false` to animate the greeting alone.

## Text and gradient

<demo-welcome-custom></demo-welcome-custom>

```html
<welcome-message greeting="Good to see you," anonymousGreeting="Good to see you." />
```

```css
welcome-message {
  --welcome-message-from: #e11d48;
  --welcome-message-to: #f59e0b;
  --welcome-message-size: 2.5rem;
}
```

Under `prefers-reduced-motion` nothing moves; in forced-colors mode the name takes the system text colour. If the gradient is not painted (images disabled by an accessibility tool), the name falls back to `--font-primary-hovered`, the colour of the rest of the greeting.

## API

| Input               | Type                           | Default   | Description                                                       |
| ------------------- | ------------------------------ | --------- | ----------------------------------------------------------------- |
| `name`              | `string`                       | signed-in | Speak to this name; an empty string is the anonymous greeting.    |
| `nameFormat`        | `"full" \| "first"`            | `"full"`  | The whole name, or its first word.                                |
| `headingLevel`      | `"h1" \| "h2" \| "h3" \| "p"`  | `"p"`     | The element that holds the greeting.                              |
| `animateBlock`      | `boolean`                      | `true`    | Animate the whole block; `false` animates the greeting alone.     |
| `greeting`          | `string`                       | i18n      | Replaces the text before the name.                                |
| `anonymousGreeting` | `string`                       | i18n      | Replaces the greeting of a user with no name.                     |

Slots: `[welcome-message-icon]` (above) and `[welcome-message-subtitle]` (below). CSS variables: `--welcome-message-from`, `--welcome-message-to`, `--welcome-message-size`.
