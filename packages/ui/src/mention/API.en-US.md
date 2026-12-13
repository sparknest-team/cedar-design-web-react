## Mention API

Import `Mention`, `MentionProps`, and `MentionInstance` from `@cedar-design/ui-react/mention`. The stylesheet is `@cedar-design/ui-react/mention/style`.

Disabling an enclosing native `fieldset` dismisses suggestions and cancels queued or running candidate requests in both direct and deferred editing; entered text remains available in direct editing, calling `refresh()` while disabled skips the request, and controls inside the first `legend` remain interactive.

### Mention Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `value` | `string \| null` | - | Controlled full mention text string or cleared value. |
| `defaultValue` | `string` | `""` | Initial uncontrolled mention text. |
| `type` | `'input' \| 'textarea'` | `'input'` | Selects a single-line input or multiline textarea control. |
| `prefix` | `string \| string[]` | `'@'` | One or more trigger prefixes that start a mention query. |
| `split` | `string` | `' '` | Separator character surrounding plain-text mentions. |
| `atomic` | `boolean` | `false` | Inserts, highlights, and edits mentions as atomic entity tokens. |
| `fallbackOption` | `(value: MentionTokenValue) => { label?: string } \| null \| undefined` | - | Supplies a fallback display label by token ID when an atomic mention's label is absent from `options`. |
| `options` | `MentionOptions` (`readonly SelectOption[] \| OptionsLoader<SelectOption>`) | - | Local candidate array or async loader receiving `(query, { signal })`. |
| `searchDelay` | `number` | `0` | Debounce delay in milliseconds before search queries run (finite non-negative number). |
| `minSearchLength` | `number` | `0` | Minimum query length before suggestions trigger (non-negative integer). |
| `autoCommitSingle` | `boolean` | `false` | Automatically inserts a single enabled result while the caret remains at the active query. |
| `editMode` | `'direct' \| 'click' \| 'dblclick'` | `'direct'` | Editing mode; in the popup editor, suggestions appear below the field and the draft can be confirmed while the list is open. After cancelling, queued text edits cannot update the draft or start a search, and queued keyboard or pointer actions cannot select a candidate. |
| `open` | `boolean` | - | Controlled open state of the deferred popup editor. |
| `defaultOpen` | `boolean` | `false` | Initial uncontrolled open state of the deferred popup editor. |
| `openTriggerTarget` | `'field' \| 'icon'` | `'field'` | Pointer target that opens the deferred editor. |
| `popupContainer` | `PopupContainer` | - | Mount target for suggestions or the deferred editor (`false` renders inline). |
| `beforeCommit` | `CommitGuard<string \| null>` | - | Deferred edit guard returning a boolean or `Promise`, or calling `done`; use `context.signal` to cancel async work. |
| `readPretty` | `boolean` | - | Enables read-pretty presentation. |
| `emptyText` | `string` | - | Fallback text displayed for empty values in `readPretty` mode. |
| `emptyValues` | `readonly unknown[]` | - | Values treated as empty. |
| `clearable` | `boolean` | `false` | Enables the clear button. |
| `emptyValue` | `string \| null \| (() => string \| null)` | - | Value written when clearing the field. |
| `disabled` | `boolean` | - | Disables the field; inherits form state when omitted. |
| `size` | `'xs' \| 'sm' \| 'md' \| 'lg' \| 'xl'` | `'md'` | Field size; inherits `InputGroup` or form size when omitted. |
| `variant` | `'filled' \| 'outline' \| 'standard'` | `'outline'` | Field surface variant; inherits `InputGroup` when omitted and falls back to `'outline'`. |
| `status` | `SemanticStatus` | `undefined` | Semantic status color; inherits FormItem / Form when omitted and preserves default appearance |
| `error` | `boolean` | - | Explicit error state; inherits form validation state when omitted. |
| `readOnly` | `boolean` | - | Makes the field read-only; inherits form state when omitted. |
| `loading` | `boolean` | `false` | Displays loading state on the field. |
| `placeholder` | `string` | - | Input placeholder text. |
| `aria-label` | `string` | - | Accessible label for the field. |

### Render Props

| Prop | Parameters / Type | Description |
| --- | --- | --- |
| `renderOption` | `(info: OptionInfo) => ReactNode` | Customizes the rendering of each candidate option row. |
| `renderRead` | `(scope: { value: string \| null; text: string }) => ReactNode` | Custom `readPretty` renderer receiving `{ value, text }`. |
| `leading` | `ReactNode` | Leading adornment node inside the field. |
| `suffix` | `ReactNode` | Trailing adornment node inside the field. |
| `renderClearIcon` | `(scope: InputClearIconScope) => ReactNode` | Custom clear button renderer. |

### Event Callbacks

`Escape` dismisses open suggestions while preserving entered text, and keyboard or pointer actions can only commit a suggestion belonging to the current query.

| Callback | Parameters | Description |
| --- | --- | --- |
| `onValueChange` | `(value: string \| null) => void` | Receives the updated mention text string or cleared value. |
| `onChange` | `(value: string \| null) => void` | Receives the updated mention text string or cleared value alongside `onValueChange`. |
| `onSearch` | `(text: string, prefix: string) => void` | Fires when a mention query triggers, receiving the query string and matched prefix. |
| `onSelect` | `(value: OptionInfo['value']) => void` | Fires after a candidate is inserted, receiving the selected option value. |
| `onKeyDown` | `(event: KeyboardEvent<HTMLInputElement \| HTMLTextAreaElement>) => void` | Fires on keydown. When `Enter` updates suggestions synchronously, it uses the latest record for the original candidate; if that candidate is removed or the update would select a different candidate, press `Enter` again to select from the updated list. During IME composition, `Enter` keeps its native composition behavior. |
| `onLoadError` | `(error: unknown) => void` | Handles errors from an async `options` loader; errors thrown or returned as a rejected promise by `onLoadError` itself are reported separately without blocking future retries. |
| `onClear` | `(event: Event) => void` | Fires when the clear button resets the field. |
| `onOpenChange` | `(open: boolean) => void` | Fires when deferred popup editor visibility changes. |
| `onFocus` | `(event: FocusEvent<HTMLInputElement \| HTMLTextAreaElement>) => void` | Fires when the control gains focus. |
| `onBlur` | `(event: FocusEvent<HTMLInputElement \| HTMLTextAreaElement>) => void` | Fires when the control loses focus. |

### Instance Methods

Access imperative controls via `ref` (`MentionInstance` / `MentionExpose`).

| Method | Signature | Description |
| --- | --- | --- |
| `focus` | `() => void` | Focuses the mention input or textarea. |
| `blur` | `() => void` | Blurs the mention input or textarea. |
| `refresh` | `() => Promise<void>` | Retries loading the most recent query (including after suggestions have closed; skipped while disabled). |
