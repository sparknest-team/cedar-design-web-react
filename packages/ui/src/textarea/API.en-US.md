## Textarea API

Import `Textarea`, `TextareaProps`, `TextareaInstance`, `TextareaHandle`, `TextareaAutoSize`, `TextareaMaxLength`, `TextareaVariant`, `WordLength`, and `WordSlice` from `@cedar-design/ui-react/textarea`. The stylesheet is `@cedar-design/ui-react/textarea/style`.

### Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `value` | `string \| null` | `-` | Controlled text value. A native form reset (`form.reset()`) discards pending IME composition input. |
| `defaultValue` | `string` | `''` | Initial text value in uncontrolled mode. |
| `rows` | `number \| string` | `-` | Native row count; accepts a positive integer or numeric string. |
| `autoSize` | `boolean \| { minRows?: number; maxRows?: number }` | `false` | Grows height automatically with content, optionally bounded by `minRows` and `maxRows`. |
| `resize` | `boolean` | `true` | Controls native vertical drag resizing. |
| `size` | `'xs' \| 'sm' \| 'md' \| 'lg' \| 'xl'` | `'md'` | Control size. |
| `variant` | `'filled' \| 'outline' \| 'standard'` | `'outline'` | Field decorator visual variant. |
| `disabled` | `boolean` | `false` | Disables the textarea. Setting `disabled` during IME composition clears uncommitted text and preserves the accepted value. |
| `readOnly` | `boolean` | `false` | Makes the textarea read-only. Setting `readOnly` during IME composition clears uncommitted text and preserves the accepted value. |
| `error` | `boolean` | `false` | Displays error styling (inherits form field validation state when omitted). |
| `hint` | `boolean` | `false` | Enables floating hint layout. |
| `line` | `boolean` | `true` | Shows the bottom indicator line. |
| `loading` | `boolean` | `false` | Displays loading feedback. |
| `loadingMode` | `'default' \| 'line'` | `'default'` | Visual mode for loading feedback. |
| `placeholder` | `string` | `-` | Placeholder text when empty. |
| `textColor` | `string` | `-` | Custom input text color. |
| `focusColor` | `string` | `-` | Custom accent color while focused. |
| `blurColor` | `string` | `-` | Custom border or line color while unfocused. |
| `ariaLabel` | `string` | `-` | Shorthand accessible label prop for the textarea. |
| `aria-label` | `string` | `-` | Native accessible name attribute for the textarea. |
| `aria-describedby` | `string` | `-` | Native accessible description IDs, merged automatically with form field descriptions and errors. |
| `maxLength` | `number \| { length: number; errorOnly?: boolean }` | `0` | Maximum length limit; in object form, `errorOnly` keeps over-limit text and reports an error state. |
| `showWordLimit` | `boolean` | `false` | Displays the character counter. |
| `wordLength` | `(value: string) => number` | `-` | Custom character counting function. In direct editing, the edit is discarded if `wordLength` synchronously replaces the value, locks the textarea, or unmounts it. |
| `wordSlice` | `(value: string, maxLength: number) => string` | `-` | Custom slicing function for enforcing `maxLength`. In direct editing, the edit is discarded if `wordSlice` synchronously replaces the value, locks the textarea, or unmounts it. |
| `modelModifiers` | `{ trim?: boolean }` | `{}` | Text model modifiers (such as trimming whitespace). |
| `clearable` | `boolean` | `false` | Shows the clear button when non-empty. |
| `emptyValue` | `string \| null \| (() => string \| null)` | `-` | Value or factory function applied on clear. In direct editing, a clear is cancelled if this function synchronously replaces the value, locks the textarea, or unmounts it. |
| `emptyValues` | `readonly unknown[]` | `[null, undefined, '']` | Values treated as empty. |
| `editMode` | `'direct' \| 'click' \| 'dblclick'` | `'direct'` | Editing mode: `direct` edits in place; `click` or `dblclick` opens an editor popup where `Enter` starts a new line and `Ctrl+Enter` or `Command+Enter` confirms the draft. Cancelling discards queued text events and unfinished IME composition. |
| `open` | `boolean` | `-` | Controlled visibility of the delayed editor popup. |
| `defaultOpen` | `boolean` | `false` | Initial visibility of the delayed editor popup in uncontrolled mode. |
| `popupContainer` | `string \| HTMLElement \| false` | `-` | Mount target for the delayed editor popup; pass `false` to mount inline. |
| `beforeCommit` | `(payload: { value: string \| null; previousValue: string \| null }, done: (allowed?: boolean) => void, context: { signal: AbortSignal }) => void \| boolean \| Promise<void \| boolean>` | `-` | Commit guard receiving `value`, `previousValue`, `done`, and an abort `signal`; return a boolean, return a Promise, or call `done`. |
| `readPretty` | `boolean` | `false` | Enables the read-only presentation view. |
| `emptyText` | `string` | `'-'` | Fallback text displayed when empty in `readPretty` or delayed editor trigger view. |
| `instanceRef` | `Ref<TextareaHandle>` | `-` | Ref receiving the imperative `TextareaHandle` (`textareaRef`, `focus`, `select`, and `blur`). |

### Render Props

| Prop | Parameters / Type | Description |
| --- | --- | --- |
| `prefix` | `ReactNode` | Leading content inside the field decorator. |
| `suffix` | `ReactNode` | Trailing content inside the field decorator. |
| `renderClearIcon` | `(scope: InputClearIconScope) => ReactNode` | Custom clear control renderer receiving `{ clear, buttonProps }`. |
| `renderRead` | `(value: string \| null, text: string) => ReactNode` | Custom renderer for the `readPretty` view. |

### Event Callbacks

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

### Instance Methods

`ref` (`TextareaInstance`, i.e., `HTMLTextAreaElement`) points directly to the mounted native `<textarea>`. `instanceRef` provides `TextareaHandle`, which exposes `readonly textareaRef: HTMLTextAreaElement | null` along with the methods below (in delayed editing modes, `focus` and `select` request opening the editor if closed):

| Method | Signature | Description |
| --- | --- | --- |
| `focus` | `(options?: FocusOptions) => void` | Focuses the native `<textarea>` element. |
| `select` | `() => void` | Selects all text inside the `<textarea>`. |
| `blur` | `() => void` | Blurs the native `<textarea>` element. |
