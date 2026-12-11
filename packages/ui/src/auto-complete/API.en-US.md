## AutoComplete API

Import `AutoComplete`, `AutoCompleteProps`, and `AutoCompleteInstance` from `@cedar-design/ui-react/auto-complete`. The stylesheet entry is `@cedar-design/ui-react/auto-complete/style`.

In direct mode, a native form reset restores the uncontrolled default (or keeps the controlled value), closes suggestions, and replaces stale remote queries without emitting a search or value-change callback.

Disabling a native `fieldset` closes direct suggestions (including suggestions mounted outside the fieldset), cancels queued searches, and aborts pending candidate requests in both direct and popup editing. Re-enable the fieldset and press an arrow key to reopen the list; controls inside the first `legend` remain interactive per native HTML rules. Calling `refresh()` while the fieldset is disabled does not start a request.

### AutoComplete Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `value` | `string \| null` | - | Controlled input value. |
| `defaultValue` | `string` | `""` | Initial uncontrolled input value. |
| `options` | `readonly AutoCompleteEntry[] \| ((query: string, context: { signal: AbortSignal }) => AutoCompleteEntry[] \| Promise<AutoCompleteEntry[]>)` | - | Local candidate array or async loader receiving the query and `AbortSignal`. |
| `fieldNames` | `AutoCompleteFieldNames` | - | Maps custom property names for `value`, `label`, `disabled`, and `render` on candidate items. |
| `filterOption` | `boolean \| ((query: string, raw: AutoCompleteOptionData) => boolean)` | - | Custom candidate filter, or `false` to disable local filtering. Defaults to enabled for arrays and disabled for async loaders. |
| `searchFields` | `readonly ('label' \| 'value')[]` | `['label']` | Candidate fields checked by the built-in local matcher. |
| `caseSensitive` | `boolean` | `false` | Controls whether built-in local matching is case-sensitive; custom `filterOption` callbacks take precedence. |
| `searchDelay` | `number` | `250` | Debounce delay in milliseconds before search notifications and remote loads fire. |
| `shouldOpen` | `(text: string) => boolean` | `(text) => text.length > 0` | Decides whether suggestions may open for the current text. In direct mode, `Escape`, `Tab`, and moving focus away close the suggestion list; dismissed suggestions cannot be selected by a subsequent key or click, and arrow keys reopen the list. |
| `editMode` | `'direct' \| 'click' \| 'dblclick'` | - | Editing mode; inherits `FormItem` / `Form` when omitted and defaults to `'direct'`. Use `'click'` or `'dblclick'` for deferred popup editing. |
| `open` | `boolean` | - | Controlled open state for the suggestion menu (direct mode) or popup editor (deferred mode). |
| `defaultOpen` | `boolean` | `false` | Initial uncontrolled open state. |
| `openTriggerTarget` | `'field' \| 'icon'` | `'field'` | Pointer target that opens the popup. |
| `needConfirm` | `boolean` | - | In deferred editing, requires explicit confirmation before committing a candidate. Dismissing the editor discards subsequent input, clear, and selection events from that editor session. Closing and reopening a remote editor resets the query, and responses from the previous draft cannot replace the reopened suggestions. |
| `beforeCommit` | `BeforeFieldCommit<string \| null>` | - | Deferred edit commit guard that may return a boolean or `Promise`, or call `done`. Use `context.signal` to cancel async work. |
| `popupContainer` | `string \| HTMLElement \| (() => HTMLElement \| null \| undefined) \| false` | - | Mount target for the dropdown or popup editor; pass `false` for inline rendering. |
| `triggerProps` | `TriggerProps` | - | Passthrough `Trigger` configuration for the direct suggestion popup (typed via `AutoCompleteTriggerOptions`). |
| `virtualListProps` | `VirtualListProps` | - | Virtual scrolling configuration for the candidate dropdown list. |
| `size` | `'xs' \| 'sm' \| 'md' \| 'lg' \| 'xl'` | - | Control size; inherits `InputGroup`, `FormItem`, and `ConfigProvider`, falling back to `'md'`. |
| `variant` | `'filled' \| 'outline' \| 'standard'` | - | Visual field variant; inherits `InputGroup` and defaults to `'outline'`. |
| `disabled` | `boolean` | - | Disables the field; inherits group or form state when omitted. |
| `readOnly` | `boolean` | - | Makes the field read-only; inherits group or form state when omitted. |
| `readPretty` | `boolean` | - | Enables read-pretty presentation; inherits form state when omitted. |
| `error` | `boolean` | - | Displays error styling on the field. |
| `placeholder` | `string` | - | Input placeholder text. |
| `clearable` | `boolean` | - | Shows a clear button when editable and non-empty. |
| `emptyValue` | `string \| null \| (() => string \| null)` | - | Override value emitted when clearing the field. |
| `emptyValues` | `readonly unknown[]` | - | Values treated as empty, replacing any inherited form list. |
| `emptyText` | `string` | `'-'` | Fallback text displayed for empty values in `readPretty` mode. |
| `loading` | `boolean` | `false` | Displays loading feedback; remote candidate loading also marks the field busy automatically. |
| `loadingMode` | `'default' \| 'line'` | `'default'` | Loading indicator mode: inline spinner or bottom progress line. |
| `hint` | `boolean` | - | Enables floating hint presentation. |
| `line` | `boolean` | `true` | Shows or hides the focus underline. |
| `textColor` | `string` | - | Custom input text color. |
| `focusColor` | `string` | - | Custom accent color while focused. |
| `blurColor` | `string` | - | Custom border/underline color while unfocused. |
| `maxLength` | `number \| { length: number; errorOnly?: boolean }` | - | Maximum character limit; candidate selection also normalizes text using this limit and custom word functions. |
| `showWordLimit` | `boolean` | - | Displays the character counter. |
| `wordLength` | `(value: string) => number` | - | Custom character counting function. |
| `wordSlice` | `(value: string, maxLength: number) => string` | - | Custom slicing function paired with `wordLength`. |
| `enterKeyHint` | `HTMLAttributes<HTMLInputElement>['enterKeyHint']` | - | Soft-keyboard Enter key hint. |
| `ariaLabel` | `string` | - | Accessible label for the field. |

### Render Props

| Prop | Parameters / Type | Description |
| --- | --- | --- |
| `renderOption` | `(option: AutoCompleteOptionInfo) => ReactNode` | Customizes the rendering of each candidate row. |
| `renderEmpty` | `() => ReactNode` | Customizes the empty state when no candidates match. |
| `footer` | `ReactNode` | Custom footer content at the bottom of the candidate list. |
| `prefix` | `ReactNode` | Prefix content rendered before the native input. |
| `suffix` | `ReactNode` | Suffix content rendered after the native input. |
| `loadingIcon` | `ReactNode` | Custom inline loading indicator node. |
| `renderClearIcon` | `(scope: ClearIconScope) => ReactNode` | Custom clear button renderer. |
| `renderRead` | `(scope: { value: string \| null; text: string }) => ReactNode` | Custom `readPretty` renderer receiving the committed value and fallback display text. |

### Event Callbacks

| Callback | Parameters | Description |
| --- | --- | --- |
| `onValueChange` | `(value: string \| null) => void` | Emits the proposed model value on direct edits or after deferred confirmation. |
| `onInput` | `(value: string, event: Event) => void` | Fires on native text input changes. |
| `onChange` | `(value: string \| null, event: Event) => void` | Fires with the updated value and underlying event when the component value changes. |
| `onCommit` | `(value: string \| null, event: Event) => void` | Reports committed values (blur after change, `Enter`, candidate selection, clear, or approved deferred commit). |
| `onSearch` | `(query: string, event: Event) => void` | Reports the search query when search is triggered. |
| `onSelect` | `(value: string, option: AutoCompleteOptionInfo, event: Event) => void` | Fires when a candidate is selected, receiving the normalized value, option info, and event. |
| `onClear` | `(event: MouseEvent<HTMLElement>) => void` | Fires when the clear control is activated. |
| `onOpenChange` | `(open: boolean) => void` | Fires when the suggestion popup or deferred editor visibility changes. |
| `onLoadError` | `(error: unknown) => void` | Fires when the async `options` loader throws or rejects. |
| `onKeyDown` | `(event: KeyboardEvent<HTMLInputElement>) => void` | Observes keys before the field handles them. If the callback replaces the highlighted suggestion under the same value, `Enter` uses the updated record; if the suggestion disappears, press `Enter` again to choose the new highlight. During IME composition, `Enter` keeps its native composition behavior. |
| `onFocus` | `(event: FocusEvent<HTMLInputElement>) => void` | Fires when the input gains focus. |
| `onBlur` | `(event: FocusEvent<HTMLInputElement>) => void` | Fires when the input loses focus. |
| `onDropdownScroll` | `(event: Event) => void` | Fires when the suggestion dropdown scrolls. |
| `onDropdownReachBottom` | `(event: Event) => void` | Fires when the suggestion dropdown scrolls to the bottom. |

### Instance Methods

Access instance methods via `ref` (`AutoCompleteInstance`). Retained method references continue to target the active control after switching `editMode`.

| Method | Signature | Description |
| --- | --- | --- |
| `focus` | `() => void` | Focuses the active input control. |
| `blur` | `() => void` | Blurs the active input control. |
| `refresh` | `() => Promise<void>` | Immediately reloads remote candidates for the newest query and replaces any queued search (including when called inside `onSearch`). Does not start a request while disabled by a `fieldset`. |
