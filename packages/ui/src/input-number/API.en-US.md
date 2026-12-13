## InputNumber API

Import `InputNumber`, `InputNumberProps`, `InputNumberInstance`, and `InputNumberHandle` from `@cedar-design/ui-react/input-number`. The stylesheet is `@cedar-design/ui-react/input-number/style`.

### InputNumber Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `value` | `InputNumberValue` (`number \| null \| undefined`) | - | Controlled numeric model value. |
| `defaultValue` | `number` | - | Initial uncontrolled numeric value. |
| `min` | `number` | `-Infinity` | Minimum commit bound. Intermediate text may remain while typing; committed values are normalized to effective bounds and precision. |
| `max` | `number` | `Infinity` | Maximum commit bound. |
| `step` | `number` | `1` | Positive step increment/decrement size. |
| `precision` | `number` | - | Decimal precision (integer `0–100`) used when rounding and formatting committed values. |
| `formatter` | `(text: string) => string` | - | Formats normalized numeric text for display; while processing input, the edit is discarded if this callback synchronously replaces the value, locks the field, or unmounts it. |
| `parser` | `(text: string) => string` | - | Converts entered display text back into numeric text; while processing input, the edit is discarded if this callback synchronously replaces the value, locks the field, or unmounts it. |
| `mode` | `'embed' \| 'button' \| 'input'` | `'embed'` | Step control layout: `'embed'` and `'button'` render step buttons, while `'input'` renders a plain field without step buttons. |
| `incrementButton` | `boolean` | `true` | Shows or hides the increment step button. |
| `decrementButton` | `boolean` | `true` | Shows or hides the decrement step button. |
| `press` | `boolean` | `true` | Enables hold-to-repeat on step buttons. Hold-to-repeat tracks the initiating pointer; disabling an enclosing `fieldset` ends the hold, requiring a fresh press after re-enabling. |
| `disableInput` | `boolean` | `false` | Restricts manual typing while keeping step buttons active. |
| `disableIncrement` | `boolean` | `false` | Disables stepping upward independently. |
| `disableDecrement` | `boolean` | `false` | Disables stepping downward independently. |
| `readOnly` | `boolean` | - | Marks the field read-only; inherits group or form state when omitted. |
| `disabled` | `boolean` | - | Disables the whole field; step buttons evaluate the value and limits in effect after focusing the field. |
| `clearable` | `boolean` | `false` | Enables the clear action on editable non-empty fields. |
| `emptyValue` | `InputNumberValue \| (() => InputNumberValue)` | - | Value emitted upon clearing, or a factory computing it; a direct clear is cancelled if the factory synchronously replaces the value, locks the field, or unmounts it. |
| `emptyValues` | `readonly unknown[]` | - | Values treated as empty. |
| `modelEvent` | `'change' \| 'input'` | `'change'` | Selects whether model updates fire on `'change'` or live `'input'`. |
| `editMode` | `'direct' \| 'click' \| 'dblclick'` | `'direct'` | `'direct'` edits in place; `'click'` and `'dblclick'` edit a draft in a popup and publish on confirmation (confirming immediately after consecutive steps commits the latest draft). |
| `open` | `boolean` | - | Controlled visibility of the deferred popup editor. |
| `defaultOpen` | `boolean` | `false` | Initial uncontrolled visibility of the deferred popup editor. |
| `popupContainer` | `PopupContainer` | - | Mount target for the deferred popup editor (`false` mounts inline). |
| `beforeCommit` | `(payload: { value: InputNumberValue; previousValue: InputNumberValue }, done: BeforeHookDone, context: { signal: AbortSignal }) => BeforeHookResult` | - | Commit guard returning a boolean or `Promise`, or calling `done`; a denied commit can be retried. |
| `readPretty` | `boolean` | - | Enables read-pretty presentation. |
| `emptyText` | `string` | - | Fallback text displayed for empty values in `readPretty` mode. |
| `size` | `'xs' \| 'sm' \| 'md' \| 'lg' \| 'xl'` | - | Field size. |
| `variant` | `'filled' \| 'outline' \| 'standard'` | - | Field visual variant. |
| `hint` | `boolean` | - | Enables floating hint presentation. |
| `error` | `boolean` | - | Displays error styling on the field. |
| `status` | `SemanticStatus` | `undefined` | Semantic status color; inherits FormItem / Form when omitted and preserves default appearance |
| `loading` | `boolean` | `false` | Displays loading feedback. |
| `loadingMode` | `'default' \| 'line'` | `'default'` | Loading indicator style. |
| `placeholder` | `string` | - | Input placeholder text. |
| `instanceRef` | `Ref<InputNumberHandle>` | - | Exposes `InputNumberHandle` (`focus`, `blur`, `select`, and `inputRef`). |

### Render Props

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

### Event Callbacks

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

### Instance Methods

`ref` (`InputNumberInstance`, `HTMLInputElement`) points to the native `<input>` element. `instanceRef` (`InputNumberHandle`, which also exposes read-only `inputRef`) provides the imperative methods below.

| Method | Signature | Description |
| --- | --- | --- |
| `focus` | `(options?: FocusOptions) => void` | Focuses the input (requesting a collapsed deferred editor to open first). |
| `blur` | `() => void` | Blurs the input. |
| `select` | `() => void` | Selects all text in the input. |
