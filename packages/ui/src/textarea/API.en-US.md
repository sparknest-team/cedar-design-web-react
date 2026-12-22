## API

Import `Textarea`, `TextareaProps`, `TextareaInstance`, `TextareaHandle`, `TextareaAutoSize`, `TextareaMaxLength`, `TextareaVariant`, `WordLength`, and `WordSlice` from `@cedar-design/ui-react/textarea`. The stylesheet is `@cedar-design/ui-react/textarea/style`.

### Textarea Props

| Prop | Description | Type | Default |
| --- | --- | --- | --- |
| `value` | Controlled text value. A native form reset (`form.reset()`) discards pending IME composition input. | `string \| null` | `-` |
| `defaultValue` | Initial text value in uncontrolled mode. | `string` | `''` |
| `rows` | Native row count; accepts a positive integer or numeric string. | `number \| string` | `-` |
| `autoSize` | Grows height automatically with content, optionally bounded by `minRows` and `maxRows`. | `boolean \| { minRows?: number; maxRows?: number }` | `false` |
| `resize` | Controls native vertical drag resizing. | `boolean` | `true` |
| `size` | Control size. | `'xs' \| 'sm' \| 'md' \| 'lg' \| 'xl'` | `'md'` |
| `variant` | Field decorator visual variant. | `'filled' \| 'outline' \| 'standard'` | `'outline'` |
| `disabled` | Disables the textarea. Setting `disabled` during IME composition clears uncommitted text and preserves the accepted value. | `boolean` | `false` |
| `readOnly` | Makes the textarea read-only. Setting `readOnly` during IME composition clears uncommitted text and preserves the accepted value. | `boolean` | `false` |
| `status` | Semantic status color; inherits FormItem / Form when omitted and preserves default appearance | `SemanticStatus`<br>`'default' \| 'primary' \| 'secondary' \| 'tertiary' \| 'info' \| 'success' \| 'warning' \| 'danger'` | `undefined` |
| `hint` | Enables floating hint layout. | `boolean` | `false` |
| `loading` | Displays loading feedback. | `boolean` | `false` |
| `loadingMode` | Visual mode for loading feedback. | `'default' \| 'line'` | `'default'` |
| `placeholder` | Placeholder text when empty. | `string` | `-` |
| `ariaLabel` | Shorthand accessible label prop for the textarea. | `string` | `-` |
| `aria-label` | Native accessible name attribute for the textarea. | `string` | `-` |
| `aria-describedby` | Native accessible description IDs, merged automatically with form field descriptions and errors. | `string` | `-` |
| `maxLength` | Maximum length limit; in object form, `errorOnly` keeps over-limit text and reports an error state. | `number \| { length: number; errorOnly?: boolean }` | `0` |
| `showWordLimit` | Displays the character counter. | `boolean` | `false` |
| `wordLength` | Custom character counting function. In direct editing, the edit is discarded if `wordLength` synchronously replaces the value, locks the textarea, or unmounts it. | `(value: string) => number` | `-` |
| `wordSlice` | Custom slicing function for enforcing `maxLength`. In direct editing, the edit is discarded if `wordSlice` synchronously replaces the value, locks the textarea, or unmounts it. | `(value: string, maxLength: number) => string` | `-` |
| `modelModifiers` | Text model modifiers (such as trimming whitespace). | `{ trim?: boolean }` | `{}` |
| `clearable` | Shows the clear button when non-empty. | `boolean` | `false` |
| `emptyValue` | Value or factory function applied on clear. In direct editing, a clear is cancelled if this function synchronously replaces the value, locks the textarea, or unmounts it. | `string \| null \| (() => string \| null)` | `-` |
| `emptyValues` | Values treated as empty. | `readonly unknown[]` | `[null, undefined, '']` |
| `editMode` | Editing mode: `direct` edits in place; `click` or `dblclick` opens an editor popup where `Enter` starts a new line and `Ctrl+Enter` or `Command+Enter` confirms the draft. Cancelling discards queued text events and unfinished IME composition. | `'direct' \| 'click' \| 'dblclick'` | `'direct'` |
| `open` | Controlled visibility of the delayed editor popup. | `boolean` | `-` |
| `defaultOpen` | Initial visibility of the delayed editor popup in uncontrolled mode. | `boolean` | `false` |
| `popupContainer` | Mount target for the delayed editor popup; pass `false` to mount inline. | `string \| HTMLElement \| false` | `-` |
| `beforeCommit` | Commit guard receiving `value`, `previousValue`, `done`, and an abort `signal`; return a boolean, return a Promise, or call `done`. | `(payload: { value: string \| null; previousValue: string \| null }, done: (allowed?: boolean) => void, context: { signal: AbortSignal }) => void \| boolean \| Promise<void \| boolean>` | `-` |
| `readPretty` | Enables the read-only presentation view. | `boolean` | `false` |
| `emptyText` | Fallback text displayed when empty in `readPretty` or delayed editor trigger view. | `string` | `'-'` |
| `instanceRef` | Ref receiving the imperative `TextareaHandle` (`textareaRef`, `focus`, `select`, and `blur`). | `Ref<TextareaHandle>` | `-` |

### Textarea Slots

| Prop | Parameters / Type | Description |
| --- | --- | --- |
| `prefix` | `ReactNode` | Leading content inside the field decorator. |
| `suffix` | `ReactNode` | Trailing content inside the field decorator. |
| `renderClearIcon` | `(scope: InputClearIconScope) => ReactNode` | Custom clear control renderer receiving `{ clear, buttonProps }`. |
| `renderRead` | `(value: string \| null, text: string) => ReactNode` | Custom renderer for the `readPretty` view. |

### Textarea Events

| Callback | Parameters | Description |
| --- | --- | --- |
| `onValueChange` | `(value: string \| null) => void` | Receives the updated component value. |
| `onInput` | `(event: FormEvent<HTMLTextAreaElement>) => void` | React callback for the native textarea `input` event. |
| `onChange` | `(value: string \| null, event: SyntheticEvent<HTMLElement>) => void` | Receives the updated component value and event. |
| `onCommit` | `(value: string \| null, event: SyntheticEvent<HTMLElement>) => void` | Receives the committed component value and event on blur or editor confirmation. |
| `onClear` | `(event: SyntheticEvent<HTMLButtonElement>) => void` | Called when the clear button is activated. In direct editing, synchronously replacing the value, locking, or unmounting the textarea cancels that clear. |
| `onOpenChange` | `(open: boolean) => void` | Called when the delayed editor popup requests to open or close. |
| `onFocus` | `(event: FocusEvent<HTMLTextAreaElement>) => void` | Called when the native `<textarea>` receives focus. |
| `onBlur` | `(event: FocusEvent<HTMLTextAreaElement>) => void` | Called when the native `<textarea>` loses focus. |
| `onKeyDown` | `(event: KeyboardEvent<HTMLTextAreaElement>) => void` | Called on native `<textarea>` keydown events. |

### Textarea Methods

`ref` (`TextareaInstance`, i.e., `HTMLTextAreaElement`) points directly to the mounted native `<textarea>`. `instanceRef` provides `TextareaHandle`, which exposes `readonly textareaRef: HTMLTextAreaElement | null` along with the methods below (in delayed editing modes, `focus` and `select` request opening the editor if closed):

| Method | Signature | Description |
| --- | --- | --- |
| `focus` | `(options?: FocusOptions) => void` | Focuses the native `<textarea>` element. |
| `select` | `() => void` | Selects all text inside the `<textarea>`. |
| `blur` | `() => void` | Blurs the native `<textarea>` element. |

## Types

```ts
import {
  Textarea,
  type TextareaAutoSize,
  type TextareaEmits,
  type TextareaExpose,
  type TextareaHandle,
  type TextareaInstance,
  type TextareaMaxLength,
  type TextareaProps,
  type TextareaSlots,
  type TextareaVariant,
  type WordLength,
  type WordSlice,
} from '@cedar-design/ui-react'
```

```ts
export type TextareaAutoSize = TextareaAutoSizeOptions
export type TextareaMaxLength = InputMaxLength
export type TextareaVariant = InputVariant
export type TextareaInstance = HTMLTextAreaElement
```

## CSS Variables

<!-- component-css-variables:start -->

Use these variables to customize the component. Defaults may vary by the selector condition shown. Each variable applies to the corresponding size, variant and interaction states.

<div class="token-reference-table" style="max-width: 100%; overflow-x: auto;">

| Variable                          | Default / condition                    | Affected styles                 |
| --------------------------------- | -------------------------------------- | ------------------------------- |
| `--c-textarea-caret-color`        | `var(--c-field-caret-color)`           | `caret-color`                   |
| `--c-textarea-counter-color`      | `var(--c-sys-color-content-secondary)` | `color`                         |
| `--c-textarea-counter-font-size`  | `var(--c-sys-font-size-xs)`            | `font-size`                     |
| `--c-textarea-counter-margin-top` | `var(--c-sys-space-2)`                 | `margin-block-start`            |
| `--c-textarea-font-size`          | `var(--c-sys-font-size-md)`            | `font-size`                     |
| `--c-textarea-height`             | `auto`                                 | `height`                        |
| `--c-textarea-line-height`        | `var(--c-line-height)`                 | `line-height`                   |
| `--c-textarea-min-height`         | `var(--c-sys-control-height-xl)`       | `min-height`                    |
| `--c-textarea-padding-horizontal` | `var(--c-sys-space-3)`                 | `padding`, `padding-inline-end` |
| `--c-textarea-padding-vertical`   | `var(--c-sys-space-1)`                 | `padding`                       |
| `--c-textarea-placeholder-color`  | `var(--c-sys-color-content-secondary)` | `color`                         |

</div>

Apply overrides to the rendered component root or the actual popup ancestor. For example, add the following class to that element and replace the value as needed:

```css
.component-theme {
  --c-textarea-caret-color: var(--c-field-caret-color);
}
```

Explicit inline styles and props that write the same CSS property take precedence over stylesheet defaults. When rendered through a Portal, ordinary CSS variables inherit from the actual DOM mount location. When using ThemeProvider, follow its local-theme and popup configuration rules. Override the component variable directly for local styling; root-level aliases are not recalculated merely because a descendant system variable changes. Internal variables are not public APIs.

<!-- component-css-variables:end -->
