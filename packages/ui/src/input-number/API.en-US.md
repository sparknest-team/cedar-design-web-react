## API

Import `InputNumber`, `InputNumberProps`, `InputNumberInstance`, and `InputNumberHandle` from `@cedar-design/ui-react/input-number`. The stylesheet is `@cedar-design/ui-react/input-number/style`.

### InputNumber Props

| Prop | Description | Type | Default |
| --- | --- | --- | --- |
| `value` | Controlled numeric model value. | `InputNumberValue` (`number \| null \| undefined`) | - |
| `defaultValue` | Initial uncontrolled numeric value. | `number` | - |
| `min` | Minimum commit bound. Intermediate text may remain while typing; committed values are normalized to effective bounds and precision. | `number` | `-Infinity` |
| `max` | Maximum commit bound. | `number` | `Infinity` |
| `step` | Positive step increment/decrement size. | `number` | `1` |
| `precision` | Decimal precision (integer `0–100`) used when rounding and formatting committed values. | `number` | - |
| `formatter` | Formats normalized numeric text for display; while processing input, the edit is discarded if this callback synchronously replaces the value, locks the field, or unmounts it. | `(text: string) => string` | - |
| `parser` | Converts entered display text back into numeric text; while processing input, the edit is discarded if this callback synchronously replaces the value, locks the field, or unmounts it. | `(text: string) => string` | - |
| `mode` | Step control layout: `'embed'` and `'button'` render step buttons, while `'input'` renders a plain field without step buttons. | `'embed' \| 'button' \| 'input'` | `'embed'` |
| `incrementButton` | Shows or hides the increment step button. | `boolean` | `true` |
| `decrementButton` | Shows or hides the decrement step button. | `boolean` | `true` |
| `press` | Enables hold-to-repeat on step buttons. Hold-to-repeat tracks the initiating pointer; disabling an enclosing `fieldset` ends the hold, requiring a fresh press after re-enabling. | `boolean` | `true` |
| `disableInput` | Restricts manual typing while keeping step buttons active. | `boolean` | `false` |
| `disableIncrement` | Disables stepping upward independently. | `boolean` | `false` |
| `disableDecrement` | Disables stepping downward independently. | `boolean` | `false` |
| `readOnly` | Marks the field read-only; inherits group or form state when omitted. | `boolean` | - |
| `disabled` | Disables the whole field; step buttons evaluate the value and limits in effect after focusing the field. | `boolean` | - |
| `clearable` | Enables the clear action on editable non-empty fields. | `boolean` | `false` |
| `emptyValue` | Value emitted upon clearing, or a factory computing it; a direct clear is cancelled if the factory synchronously replaces the value, locks the field, or unmounts it. | `InputNumberValue \| (() => InputNumberValue)` | - |
| `emptyValues` | Values treated as empty. | `readonly unknown[]` | - |
| `modelEvent` | Selects whether model updates fire on `'change'` or live `'input'`. | `'change' \| 'input'` | `'change'` |
| `editMode` | `'direct'` edits in place; `'click'` and `'dblclick'` edit a draft in a popup and publish on confirmation (confirming immediately after consecutive steps commits the latest draft). | `'direct' \| 'click' \| 'dblclick'` | `'direct'` |
| `open` | Controlled visibility of the deferred popup editor. | `boolean` | - |
| `defaultOpen` | Initial uncontrolled visibility of the deferred popup editor. | `boolean` | `false` |
| `popupContainer` | Mount target for the deferred popup editor (`false` mounts inline). | `PopupContainer` | - |
| `beforeCommit` | Commit guard returning a boolean or `Promise`, or calling `done`; a denied commit can be retried. | `(payload: { value: InputNumberValue; previousValue: InputNumberValue }, done: BeforeHookDone, context: { signal: AbortSignal }) => BeforeHookResult` | - |
| `readPretty` | Enables read-pretty presentation. | `boolean` | - |
| `emptyText` | Fallback text displayed for empty values in `readPretty` mode. | `string` | - |
| `size` | Field size. | `'xs' \| 'sm' \| 'md' \| 'lg' \| 'xl'` | - |
| `variant` | Field visual variant. | `'filled' \| 'outline' \| 'standard'` | - |
| `hint` | Enables floating hint presentation. | `boolean` | - |
| `status` | Semantic status color; inherits FormItem / Form when omitted and preserves default appearance | `SemanticStatus`<br>`'default' \| 'primary' \| 'secondary' \| 'tertiary' \| 'info' \| 'success' \| 'warning' \| 'danger'` | `undefined` |
| `loading` | Displays loading feedback. | `boolean` | `false` |
| `loadingMode` | Loading indicator style. | `'default' \| 'line'` | `'default'` |
| `placeholder` | Input placeholder text. | `string` | - |
| `instanceRef` | Exposes `InputNumberHandle` (`focus`, `blur`, `select`, and `inputRef`). | `Ref<InputNumberHandle>` | - |

### InputNumber Slots

| Prop | Parameters / Type | Description |
| --- | --- | --- |
| `prefix` | `ReactNode` | Leading content inside the input decorator. |
| `suffix` | `ReactNode` | Trailing content inside the input decorator. |
| `plus` | `ReactNode` | Custom content inside the increment step control. |
| `minus` | `ReactNode` | Custom content inside the decrement step control. |
| `prepend` | `ReactNode` | Content rendered outside before the field. |
| `append` | `ReactNode` | Content rendered outside after the field. |
| `renderClearIcon` | `(scope: InputClearIconScope) => ReactNode` | Custom clear button renderer. |
| `renderRead` | `(value: InputNumberValue, text: string) => ReactNode` | Custom `readPretty` renderer receiving the numeric value and formatted text. |

### InputNumber Events

| Callback | Parameters | Description |
| --- | --- | --- |
| `onValueChange` | `(value: InputNumberValue) => void` | Emits updated model values. |
| `onInput` | `(value: InputNumberValue, text: string, event: Event) => void` | Fires during typing with the parsed number, raw display text, and event. |
| `onChange` | `(value: InputNumberValue, event: Event) => void` | Fires on model updates with the numeric value and event. |
| `onCommit` | `(value: InputNumberValue, event: Event) => void` | Fires when a value is normalized, approved by `beforeCommit`, and committed. |
| `onStep` | `(value: number, direction: 'plus' \| 'minus', event: Event) => void` | Fires after a successful step with the new number, step direction, and event. |
| `onCommitError` | `(error: unknown) => void` | Reports `beforeCommit` guard exceptions or rejections in direct mode. |
| `onClear` | `(event: Event) => void` | Fires when the clear button clears the field. |
| `onOpenChange` | `(open: boolean) => void` | Fires when deferred popup editor visibility changes. |
| `onFocus` | `(event: FocusEvent<HTMLInputElement>) => void` | Fires when the native input gains focus. |
| `onBlur` | `(event: FocusEvent<HTMLInputElement>) => void` | Fires when the native input loses focus. |
| `onKeyDown` | `(event: KeyboardEvent<HTMLInputElement>) => void` | Fires on keydown inside the native input. |

### InputNumber Methods

`ref` (`InputNumberInstance`, `HTMLInputElement`) points to the native `<input>` element. `instanceRef` (`InputNumberHandle`, which also exposes read-only `inputRef`) provides the imperative methods below.

| Method | Signature | Description |
| --- | --- | --- |
| `focus` | `(options?: FocusOptions) => void` | Focuses the input (requesting a collapsed deferred editor to open first). |
| `blur` | `() => void` | Blurs the input. |
| `select` | `() => void` | Selects all text in the input. |

## Types

```ts
import {
  InputNumber,
  inputNumberModelEvents,
  type InputNumberEmits,
  type InputNumberExpose,
  type InputNumberFormatter,
  type InputNumberHandle,
  type InputNumberInstance,
  type InputNumberMode,
  type InputNumberModelEvent,
  type InputNumberParser,
  type InputNumberProps,
  type InputNumberSize,
  type InputNumberSlots,
  type InputNumberValue,
  type InputNumberVariant,
} from '@cedar-design/ui-react'
```

```ts
export type InputNumberHandle = InputHandle
export type InputNumberInstance = HTMLInputElement
export type InputNumberMode = NonNullable<InputNumberProps["mode"]>
export type InputNumberModelEvent = NonNullable<InputNumberProps["modelEvent"]>
export type InputNumberSize = NonNullable<InputNumberProps["size"]>
export type InputNumberVariant = NonNullable<InputNumberProps["variant"]>
export type InputNumberFormatter = NonNullable<InputNumberProps["formatter"]>
export type InputNumberParser = NonNullable<InputNumberProps["parser"]>
```

## CSS Variables

Use `--c-input-number-*` for number-input styling and FieldDecorator `--c-field-*` variables for shared field appearance.

<!-- component-css-variables:start -->

Use these variables to customize the component. Defaults may vary by the selector condition shown. Each variable applies to the corresponding size, variant and interaction states.

<div class="token-reference-table" style="max-width: 100%; overflow-x: auto;">

| Variable                                               | Default / condition                    | Affected styles                                                                                                                                                                                                        |
| ------------------------------------------------------ | -------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `--c-input-number-addon-background-color`              | `var(--c-sys-color-surface-muted)`     | `background`                                                                                                                                                                                                           |
| `--c-input-number-addon-border-color`                  | `var(--c-sys-color-border-default)`    | `border`                                                                                                                                                                                                               |
| `--c-input-number-addon-color`                         | `var(--c-sys-color-content-primary)`   | `color`                                                                                                                                                                                                                |
| `--c-input-number-border-radius`                       | `var(--c-field-border-radius)`         | `border-end-end-radius`, `border-end-start-radius`, `border-start-end-radius`, `border-start-start-radius`                                                                                                             |
| `--c-input-number-border-width`                        | `1px`                                  | `border`, `border-bottom`, `border-end-end-radius`, `border-end-start-radius`, `border-inline-end`, `border-inline-start`, `border-start-end-radius`, `border-start-start-radius`, `border-top`, `margin-inline-start` |
| `--c-input-number-caret-color`                         | `var(--c-field-caret-color)`           | `caret-color`                                                                                                                                                                                                          |
| `--c-input-number-size-lg-step-button-width`           | `var(--c-sys-control-height-lg)`       | `width`                                                                                                                                                                                                                |
| `--c-input-number-size-md-step-button-width`           | `var(--c-sys-control-height-md)`       | `width`                                                                                                                                                                                                                |
| `--c-input-number-size-sm-step-button-width`           | `var(--c-sys-control-height-sm)`       | `width`                                                                                                                                                                                                                |
| `--c-input-number-size-xl-step-button-width`           | `var(--c-sys-control-height-xl)`       | `width`                                                                                                                                                                                                                |
| `--c-input-number-size-xs-step-button-width`           | `var(--c-sys-control-height-xs)`       | `width`                                                                                                                                                                                                                |
| `--c-input-number-step-button-active-background-color` | `var(--c-sys-color-state-selected)`    | `background`                                                                                                                                                                                                           |
| `--c-input-number-step-button-background-color`        | `var(--c-sys-color-surface-muted)`     | `background`                                                                                                                                                                                                           |
| `--c-input-number-step-button-border-color`            | `var(--c-sys-color-border-subtle)`     | `border-inline-end`, `border-inline-start`, `border-top`                                                                                                                                                               |
| `--c-input-number-step-button-color`                   | `var(--c-sys-color-content-secondary)` | `color`                                                                                                                                                                                                                |
| `--c-input-number-step-button-disabled-color`          | `var(--c-sys-color-content-disabled)`  | `color`                                                                                                                                                                                                                |
| `--c-input-number-step-button-hover-background-color`  | `var(--c-sys-color-state-hover)`       | `background`                                                                                                                                                                                                           |
| `--c-input-number-step-button-icon-size`               | `14px`                                 | `font-size`                                                                                                                                                                                                            |
| `--c-input-number-step-button-transition-duration`     | `0.2s`                                 | `transition`                                                                                                                                                                                                           |
| `--c-input-number-step-button-width`                   | `var(--c-sys-control-height-md)`       | `width`                                                                                                                                                                                                                |

</div>

Apply overrides to the rendered component root or the actual popup ancestor. For example, add the following class to that element and replace the value as needed:

```css
.component-theme {
  --c-input-number-addon-background-color: var(--c-sys-color-surface-muted);
}
```

Explicit inline styles and props that write the same CSS property take precedence over stylesheet defaults. When rendered through a Portal, ordinary CSS variables inherit from the actual DOM mount location. When using ThemeProvider, follow its local-theme and popup configuration rules. Override the component variable directly for local styling; root-level aliases are not recalculated merely because a descendant system variable changes. Internal variables are not public APIs.

<!-- component-css-variables:end -->
