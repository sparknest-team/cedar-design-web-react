## API

Import `Input`, `InputPassword`, `InputGroup`, `InputGroupLabel`, and their types from `@cedar-design/ui-react/input`. Import `@cedar-design/ui-react/input/style` for styles.

### Input Props

`className` and `style` apply to the outer wrapper element, while `name`, `id`, `aria-*`, `data-*`, and other native input metadata pass through to the `<input>` element. Loading or pending commit states automatically set `aria-busy`.

| Prop | Description | Type | Default |
| --- | --- | --- | --- |
| `value` | Controlled text model accepting a string or `null`; a native form reset discards pending IME composition input. | `string \| null` | - |
| `defaultValue` | Initial uncontrolled value used when `value` is omitted. | `string` | `""` |
| `type` | Native input type; `'number'` still reports a string text model. | `'text' \| 'password' \| 'number' \| 'tel' \| 'email'` | `'text'` |
| `size` | Field size; resolves from `Input`, `Input.Group`, `Form.Item`, `Form`, then `ConfigProvider` (nearest wins). | `'xs' \| 'sm' \| 'md' \| 'lg' \| 'xl'` | - |
| `variant` | Field appearance variant; nearest configured field value wins, defaulting to `'outline'`. | `'filled' \| 'outline' \| 'standard'` | - |
| `disabled` | Resolves from `Input`, `Input.Group`, then `Form.Item` and `Form`. A late composition result cannot update the value while a native `fieldset` disables the input; disabling a native `fieldset` also closes any deferred editor, discards its draft, and cancels a pending commit (controls inside the first `legend` follow the native HTML exception). | `boolean` | - |
| `readOnly` | Resolves from `Input`, `Input.Group`, then `Form.Item` and `Form`. Read-only inputs remain focusable; setting `disabled` or `readOnly` during IME composition clears uncommitted text while preserving the accepted value. | `boolean` | - |
| `status` | Semantic status color; inherits FormItem / Form when omitted and preserves default appearance | `SemanticStatus`<br>`'default' \| 'primary' \| 'secondary' \| 'tertiary' \| 'info' \| 'success' \| 'warning' \| 'danger'` | `undefined` |
| `hint` | Enables floating hint presentation (suppressed automatically when an outer form label is present). | `boolean` | - |
| `placeholder` | Native input placeholder hint. | `string` | - |
| `autoFocus` | Requests initial focus on mount. | `boolean` | `false` |
| `enterKeyHint` | Soft-keyboard Enter key label hint. | `InputHTMLAttributes<HTMLInputElement>['enterKeyHint']` | - |
| `clearable` | Shows a clear button when the field is editable and non-empty. | `boolean` | `false` |
| `emptyValue` | Value emitted when clearing the field. | `string \| null \| (() => string \| null)` | - |
| `emptyValues` | Overrides the entire inherited empty-values list for display and built-in required validation. | `readonly unknown[]` | - |
| `emptyText` | Fallback text rendered for an empty value in `readPretty` mode. | `string` | - |
| `maxLength` | A positive number limits input length; `{ length, errorOnly: true }` reports an overflow error without truncating text. | `number \| { length: number; errorOnly?: boolean }` | `0` |
| `showWordLimit` | Displays the character/word counter. | `boolean` | `false` |
| `wordLength` | Custom unit counting callback; a direct edit is discarded if it synchronously replaces the value, locks the input, or unmounts it. | `(value: string) => number` | - |
| `wordSlice` | Matching custom truncation callback; a direct edit is discarded if it synchronously replaces the value, locks the input, or unmounts it. | `(value: string, maxLength: number) => string` | - |
| `modelModifiers` | Set `{ trim: true }` to normalize leading and trailing whitespace on model updates and commits. | `{ trim?: boolean }` | `{}` |
| `loading` | Shows busy feedback while keeping the input editable. | `boolean` | `false` |
| `loadingMode` | Busy feedback style: inline spinner or bottom progress line. | `'default' \| 'line'` | `'default'` |
| `editMode` | Direct mode edits in place; `'click'` or `'dblclick'` opens a deferred popup editor. | `'direct' \| 'click' \| 'dblclick'` | `'direct'` |
| `open` | Controlled visibility of the deferred editor. | `boolean` | - |
| `defaultOpen` | Initial uncontrolled visibility of the deferred editor. | `boolean` | `false` |
| `popupContainer` | Portal mount target for the deferred editor, or `false` to render locally. | `string \| HTMLElement \| false` | - |
| `beforeCommit` | Approves or rejects a deferred draft via return value or `done(allowed)`; `context` supplies an `AbortSignal`. | `(payload: { value: string \| null; previousValue: string \| null }, done: (allowed?: boolean) => void, context: { signal: AbortSignal }) => void \| boolean \| Promise<void \| boolean>` | - |
| `readPretty` | Displays a read-only representation instead of the editor. | `boolean` | - |
| `name` | Native `name` forwarded to the `<input>` element. | `string` | - |
| `id` | Native `id` forwarded to the `<input>` element. | `string` | - |
| `ariaLabel` | CamelCase accessible label alias. | `string` | - |
| `instanceRef` | Exposes `focus()`, `blur()`, `select()`, and `inputRef`, including when a deferred editor is collapsed. | `Ref<InputHandle>` | - |

### Input Slots

| Prop | Parameters / Type | Description |
| --- | --- | --- |
| `prefix` | `ReactNode` | Content rendered before the native input; use native `<label>` or ARIA attributes when this content names or describes the field. |
| `suffix` | `ReactNode` | Content rendered after the native input; use native `<label>` or ARIA attributes when this content names or describes the field. |
| `loadingIcon` | `ReactNode` | Replaces the inline spinner when `loadingMode` is `'default'`. |
| `renderClearIcon` | `(scope: InputClearIconScope) => ReactNode` | Custom clear control renderer receiving `{ clear, buttonProps }` for an accessible button. |
| `renderRead` | `(value: string \| null) => ReactNode` | Custom `readPretty` renderer receiving the current string or `null`. |

### Input Events

Cancelling a deferred popup editor discards queued input, paste, keyboard, and composition events, including text from an unfinished IME composition.

| Callback | Parameters | Description |
| --- | --- | --- |
| `onValueChange` | `(value: string \| null) => void` | Publishes the suggested model (live as text changes in direct mode, or after confirmation in deferred mode). |
| `onChange` | `(value: string \| null, event: SyntheticEvent<HTMLInputElement> \| SyntheticEvent<HTMLButtonElement>) => void` | Reports the same model publication alongside its React event (clearing or confirming can originate from a button). |
| `onCommit` | `(value: string \| null, event: SyntheticEvent<HTMLInputElement> \| SyntheticEvent<HTMLButtonElement>) => void` | Reports committed values (blur after change, `Enter` submission, clearing, or an approved deferred draft). |
| `onInput` | `(event: FormEvent<HTMLInputElement>) => void` | Follows native input events on the field. |
| `onFocus` | `(event: FocusEvent<HTMLInputElement>) => void` | Fires when the native input gains focus. |
| `onBlur` | `(event: FocusEvent<HTMLInputElement>) => void` | Fires when the native input loses focus. |
| `onKeyDown` | `(event: KeyboardEvent<HTMLInputElement>) => void` | Fires on keydown inside the native input. |
| `onPressEnter` | `(event: KeyboardEvent<HTMLInputElement>) => void` | Dedicated notification when `Enter` is pressed. |
| `onClear` | `(event: SyntheticEvent<HTMLButtonElement>) => void` | Reports the clear action. In direct mode, the clear is cancelled if `onClear` or `emptyValue` synchronously replaces the value, disables the input, makes it read-only, or unmounts it. |
| `onClick` | `(event: MouseEvent<HTMLDivElement>) => void` | Observes clicks on the outer wrapper, including events bubbling from interactive inner controls. |
| `onOpenChange` | `(open: boolean) => void` | Fires when deferred editor visibility requests a change. |

### Input Methods

`ref` (`InputInstance`, `HTMLInputElement`) exposes the native `<input>` element. `instanceRef` (`InputHandle`, which also carries read-only `inputRef`) exposes the methods below, including when a deferred editor is collapsed.

| Method | Signature | Description |
| --- | --- | --- |
| `focus` | `(options?: FocusOptions) => void` | Focuses the input (requesting the deferred editor to open first if collapsed). |
| `blur` | `() => void` | Blurs the active input. |
| `select` | `() => void` | Selects all text in the input (requesting the deferred editor to open first if collapsed). |

### InputPassword Props

`Input.Password` and `InputPassword` accept all `Input` props (except `type`, which the password component manages) and `ref`.

| Prop | Description | Type | Default |
| --- | --- | --- | --- |
| `visibility` | Controlled password visibility; update `visibility` from the visibility callbacks in controlled mode. | `boolean` | - |
| `defaultVisibility` | Initial uncontrolled password visibility. | `boolean` | `false` |
| `visibilityToggle` | Shows or hides the visibility toggle button; the toggle button follows native disabled `fieldset` rules, including the first `legend` exception. | `boolean` | `true` |

### InputPassword Events

| Callback | Parameters | Description |
| --- | --- | --- |
| `onVisibilityChange` | `(visible: boolean) => void` | Reports requested visibility changes first when the toggle button is clicked. |
| `onVisibilityUpdate` | `(visible: boolean) => void` | Reports requested visibility changes immediately after `onVisibilityChange`. |

### InputPassword Methods

`ref` (`InputPasswordInstance`, `HTMLInputElement`) exposes the underlying native password `<input>` element.

### InputGroup Props

`Input.Group` and `InputGroup` group adjacent controls (`role="group"` by default) and supply defaults that child controls may override.

| Prop | Description | Type | Default |
| --- | --- | --- | --- |
| `size` | Default size inherited by child controls. | `'xs' \| 'sm' \| 'md' \| 'lg' \| 'xl'` | - |
| `variant` | Default visual variant inherited by child controls. | `'filled' \| 'outline' \| 'standard'` | - |
| `disabled` | Default disabled state inherited by child controls. | `boolean` | - |
| `status` | Semantic status color inherited by grouped controls | `SemanticStatus`<br>`'default' \| 'primary' \| 'secondary' \| 'tertiary' \| 'info' \| 'success' \| 'warning' \| 'danger'` | `undefined` |
| `readOnly` | Default read-only state inherited by child controls. | `boolean` | - |
| `hint` | Default floating hint setting inherited by child controls. | `boolean` | - |

### InputGroup Slots

| Prop | Parameters / Type | Description |
| --- | --- | --- |
| `children` | `ReactNode` | Grouped input controls, buttons, or `InputGroupLabel` elements. |

### InputGroup Methods

`ref` (`InputGroupInstance`, `HTMLDivElement`) points to the group root `div` element.

### InputGroupLabel Slots

`Input.GroupLabel` and `InputGroupLabel` render group label content and pass through native `span` attributes; use a native `<label>` or ARIA association when the content names an actual input field.

| Prop | Parameters / Type | Description |
| --- | --- | --- |
| `children` | `ReactNode` | Label text or adornment rendered inside the group label `span`. |

### InputGroupLabel Methods

`ref` (`InputGroupLabelInstance`, `HTMLSpanElement`) points to the group label `span` element.

## Types

```ts
import {
  InputPassword,
  InputGroup,
  InputGroupLabel,
  Input,
  type InputEmits,
  type InputExpose,
  type InputGroupInstance,
  type InputGroupLabelInstance,
  type InputGroupProps,
  type InputGroupSlots,
  type InputHandle,
  type InputInstance,
  type InputMaxLength,
  type InputPasswordEmits,
  type InputPasswordExpose,
  type InputPasswordInstance,
  type InputPasswordProps,
  type InputPasswordSlots,
  type InputProps,
  type InputSlots,
  type InputType,
  type InputVariant,
  type WordLength,
  type WordSlice,
} from '@cedar-design/ui-react'

import {
  type InputClearIconScope,
} from '@cedar-design/ui-react/input'
```

```ts
export type InputType = (typeof inputTypes)[number]
export type InputVariant = (typeof inputVariants)[number]
export type InputMaxLength = number | { length: number
export type WordLength = (value: string) => number
export type WordSlice = (value: string, maxLength: number) => string
export type InputInstance = HTMLInputElement
export type InputPasswordInstance = HTMLInputElement
export type InputGroupInstance = HTMLDivElement
export type InputGroupLabelInstance = HTMLSpanElement
export type InputPasswordSlots = InputSlots
```

## CSS Variables

`--c-field-caret-color` sets the shared caret color, defaulting to `currentColor`. `--c-input-caret-color` overrides this component and defaults to `var(--c-field-caret-color)`.

<!-- component-css-variables:start -->

Use these variables to customize the component. Defaults may vary by the selector condition shown. Each variable applies to the corresponding size, variant and interaction states.

<div class="token-reference-table" style="max-width: 100%; overflow-x: auto;">

| Variable                               | Default / condition                  | Affected styles |
| -------------------------------------- | ------------------------------------ | --------------- |
| `--c-input-caret-color`                | `var(--c-field-caret-color)`         | `caret-color`   |
| `--c-input-control-font-size`          | `inherit`                            | `font-size`     |
| `--c-input-control-height`             | `auto`                               | `height`        |
| `--c-input-control-line-height`        | `inherit`                            | `line-height`   |
| `--c-input-control-padding-horizontal` | `0`                                  | `padding`       |
| `--c-input-counter-color`              | `var(--c-field-suffix-text-color)`   | `color`         |
| `--c-input-counter-font-size`          | `12px`                               | `font-size`     |
| `--c-input-feedback-danger-color`      | `var(--c-sys-color-content-danger)`  | `color`         |
| `--c-input-feedback-duration`          | `1s`                                 | `animation`     |
| `--c-input-feedback-success-color`     | `var(--c-sys-color-content-success)` | `color`         |
| `--c-input-feedback-validating-color`  | `var(--c-sys-color-content-brand)`   | `color`         |
| `--c-input-feedback-warning-color`     | `var(--c-sys-color-content-warning)` | `color`         |

</div>

Apply overrides to the rendered component root or the actual popup ancestor. For example, add the following class to that element and replace the value as needed:

```css
.component-theme {
  --c-input-caret-color: var(--c-field-caret-color);
}
```

Explicit inline styles and props that write the same CSS property take precedence over stylesheet defaults. When rendered through a Portal, ordinary CSS variables inherit from the actual DOM mount location. When using ThemeProvider, follow its local-theme and popup configuration rules. Override the component variable directly for local styling; root-level aliases are not recalculated merely because a descendant system variable changes. Internal variables are not public APIs.

<!-- component-css-variables:end -->
