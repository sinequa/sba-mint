---
title: debouncedSignal()
sidebar_label: Debounced Signal
description: Create a debounced signal that updates its value after a specified timeout.
sidebar_class_name: deprecated
---

:::warning Deprecated
`debouncedSignal` is deprecated in favor of Angular 22's built-in [`debounced()`](https://angular.dev/guide/signals/debounced) signal function (`@angular/core`, `@experimental` since v22). It covers the same need natively, so it has no maintenance burden on our side. Note it returns a `Resource<T>`, not a plain `Signal<T>` — read the debounced value via `.value()` instead of calling it directly. `debouncedSignal` will be removed in a future major release once all internal usages have migrated. Do not use it in new code — see [Migration](#migration) below.
:::

The `debouncedSignal` function creates a debounced signal that updates its value after a specified timeout.

### Parameters

| Parameter     | Type          | Default | Description                                                   |
|---------------|---------------|---------|---------------------------------------------------------------|
| `input`       | `Signal<T>`   | N/A     | The input signal whose value will be debounced.               |
| `timeOutMs`   | `number`      | `0`     | The debounce timeout in milliseconds. Defaults to 0.          |

#### Returns

| Type        | Description                                                   |
|-------------|---------------------------------------------------------------|
| `Signal<T>` | A new signal that updates its value after the specified debounce timeout. |

## Basic Usages

### Signal

```typescript
import { Component, signal, effect } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { debouncedSignal } from '@sinequa/atomic-angular';

@Component({
  selector: 'app-debounced-example',
  imports: [FormsModule],
  template: `
    <input [ngModel]="input()" (ngModelChange)="input.set($event)" />
    <p>Debounced value: {{ debounced() }}</p>
  `,
})
export class DebouncedExampleComponent {
  input = signal('');
  debounced = debouncedSignal(this.input, 1000);

  constructor() {
    effect(() => {
      console.log(this.debounced());
      // Logs the debounced input value after 1 second of inactivity.
    });
  }
}
```

### Model Signal

```typescript
import { Component, signal, effect } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { debouncedSignal } from '@sinequa/atomic-angular';

@Component({
  selector: 'app-debounced-example',
  imports: [FormsModule],
  template: `
    <input [(ngModel)]="input" />
    <p>Debounced value: {{ debounced() }}</p>
  `,
})
export class DebouncedExampleComponent {
  input = model('');
  debounced = debouncedSignal(this.input, 1000);

  constructor() {
    effect(() => {
      console.log(this.debounced());
      // Logs the debounced input value after 1 second of inactivity.
    });
  }
}
```

## Migration

Angular 22's [`debounced()`](https://angular.dev/guide/signals/debounced) replaces `debouncedSignal`. The key difference: `debounced()` returns a `Resource<T>`, not a plain `Signal<T>` — read the debounced value via `.value()` instead of calling it directly.

```typescript title="before-and-after.component.ts"
// Before — our own implementation, returns a plain Signal<T>
import { Component, effect, signal } from '@angular/core';
import { debouncedSignal } from '@sinequa/atomic-angular';

@Component({ /* ... */ })
export class BeforeComponent {
  input = signal('');
  debouncedInput = debouncedSignal(this.input, 300);

  constructor() {
    effect(() => {
      console.log(this.debouncedInput()); // plain signal read
    });
  }
}

// After — Angular 22's debounced(), returns a Resource<T>
import { Component, debounced, effect, signal } from '@angular/core';

@Component({ /* ... */ })
export class AfterComponent {
  input = signal('');
  debouncedInput = debounced(() => this.input(), 300);

  constructor() {
    effect(() => {
      console.log(this.debouncedInput.value()); // Resource read via `.value()`
    });
  }
}
```

See `MultiSelectLabelsComponent` (`projects/atomic-angular/features/labels/multiselect-labels.ts`) for a real usage of `debounced()` feeding a `resource()`'s `params()`.
