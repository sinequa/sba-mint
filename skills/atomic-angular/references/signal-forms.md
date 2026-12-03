# Signal Forms (Angular 22)

Contents: Rules - Submitting with FormRoot - Rule context and common wrong forms - Async validation - Templates - Shared helpers.

All forms are built on `@angular/forms/signals`: one field tree per form, rules in the `form()` schema, a real `<form [formRoot]>`. Generic Angular guidance written for **Angular 21** misses `FormRoot`, `FormOptions.submission`, `focusBoundControl()` and `errorSummary()`, and wrongly bans `null`: do not follow it on these points.

## Rules

- Never `FormsModule`/`ngModel`, `ReactiveFormsModule`, `FormControl`, `FormGroup`, `FormBuilder`.
- Model: `signal({...})`. Never `undefined` as a field value (orphans the control, runtime error `NG01902`). `null` is allowed, and required for the galactik `Select` (its empty state is `null`): type such a field `T | null`. Text inputs: `""`; numbers: `0`.
- Rules go in the schema callback of `form()`: `required`, `email`, `min`, `max`, `minLength`, `maxLength`, `pattern`, `validate`, `validateAsync`, `disabled`, `hidden`, `readonly`, `applyWhen`, `applyEach`.
- Bind with `[formField]="f.name"`. On a bound control never set `required`, `min`, `max`, `[attr.min]`, `[attr.max]`, `[value]`, `[disabled]`, `[readonly]` (the schema is the single source: `[formField]` writes `required`, `name`, `disabled`, `readonly` to the DOM, and removes a static `required` the schema does not declare). A static `value` on radio/checkbox is allowed (it identifies the option). Never read `$event.target` by hand, even for one scalar.
- Call a field to read its state: `f.name().touched()`, `f.name().value()`, `f().valid()`, `f().invalid()`. `f.name` alone is the structure; only `.length` of arrays is structural (`f.items.length`, no parentheses). Never `f.name.valid()` or `f.name.set(x)`: update the model signal (`model.update(...)`).
- Validators return `undefined` (not `null`) when valid.
- A checkbox binds to a `boolean` only; a multi-value `<select>`/`string[]` does not bind (use one checkbox per option).
- `FormState` does not exist: the type is `FieldState`.
- Do not disable the submit button on `invalid()`: it blocks Enter-submit (no actionable default button), so `submit()` never marks fields touched and errors only appear on blur.

## Submitting with FormRoot

`<form [formRoot]="f">` (`FormRoot`, selector `form[formRoot]`) sets `novalidate`, handles the `submit` event, calls `preventDefault()` and runs `submit()` on the field tree. Declare the action in the third argument of `form()` (`submission.action`, it MUST be `async`). No manual `(submit)`, `preventDefault()` or `novalidate`. `submit()` marks every field touched, then runs the action only if the form is valid. Programmatic submit: `submit(f)` (no second argument needed once `submission` is declared).

```ts
import { form, FormField, FormRoot, required, email } from "@angular/forms/signals";

@Component({
  imports: [FormRoot, FormField],
  template: `
    <form [formRoot]="f">
      <input [formField]="f.email" />
      <button type="submit">Save</button>
    </form>`,
})
export class Example {
  private readonly model = signal({ email: "" });
  protected readonly f = form(
    this.model,
    (p) => { required(p.email); email(p.email); },
    {
      name: "example", // optional: [formField] writes it as the `name` attribute of each control
      submission: {
        action: async () => this.save(),
        onInvalid: (field) => field().errorSummary()[0]?.fieldTree?.().focusBoundControl(),
      },
    },
  );
}
```

## Rule context and common wrong forms

Rule callbacks (`validate`, `disabled`, `hidden`, `applyWhen`...) receive a context object: `({ value, state, valueOf, stateOf })`. Schema paths are not signals: read other fields with `valueOf(path)` / `stateOf(path)`.

| Wrong | Right |
| --- | --- |
| `({ touched }) => touched()` | `({ state }) => state.touched()` |
| `applyWhen(p.foo, () => p.foo() === "x")` | `applyWhen(p.foo, ({ valueOf }) => valueOf(p.foo) === "x", (foo) => {...})` (3 arguments: path, condition, schema) |
| `applyEach(s.items, (item, index) => ...)` | `applyEach(s.items, (item) => ...)` (one argument) |
| `pattern(p.x, /re/, { when })` | `when` only exists on `required()` |
| `validate(s.f, { value } => ...)` | `validate(s.f, ({ value }) => ...)` |
| `submit(f, () => {...})` | `submit(f, async () => {...})` |

Nested `@for` has no `$parent`: `@for (item of f.items; track $index; let outer = $index) { @for (o of item.options; track $index) { ... outer ... } }`.

## Async validation

Use `validateAsync`, not `validate`, with `params` as a function, a `factory` returning a `resource`, and a REQUIRED `onError`:

```ts
validateAsync(s.username, {
  params: ({ value }) => value(),
  factory: (username) => resource({ params: username, loader: async ({ params }) => (await check(params)) }),
  onSuccess: (isTaken) => (isTaken ? { kind: "taken", message: "Already taken" } : undefined),
  onError: () => ({ kind: "error", message: "Validation failed" }),
});
```

In `resource()` the input option is `params` (not `request`).

## Templates

- Field label + control + error group: use the `FORM_*` class constants below.
- Show an error with `fieldShowsError(f.x)` and translate with `fieldErrorKey(f.x, "<scope>")` (translation key `<scope>.errors.<kind>`, kind defaults to `required`).

## Shared helpers (exported by `@sinequa/atomic-angular`)

`fieldShowsError(field)` (touched and invalid), `fieldErrorKey(field, scope)`, and style constants `FORM_SURFACE_CLASS`, `FORM_BARE_CLASS`, `FORM_FIELD_CLASS`, `FORM_FOOTER_CLASS`, `FORM_LABEL_CLASS`, `FORM_ERROR_CLASS`, `FORM_ALERT_CLASS` (galactik-token Tailwind classes; render the error in a `<p role="alert">`).
