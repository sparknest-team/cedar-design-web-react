## InputTag API

Import `InputTag`, `InputTagProps`, and `InputTagInstance` from `@cedar-design/ui-react/input-tag`. The stylesheet is `@cedar-design/ui-react/input-tag/style`.

### InputTag Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `value` | `InputTagValue` (`InputTagItem \| InputTagItem[] \| null`) | - | Controlled tag value accepting strings, numbers, or `TagData` objects (as an array in `multiple` mode). |
| `defaultValue` | `InputTagValue` | - | Initial uncontrolled value (`[]` when `multiple` is `true`, `null` otherwise). |
| `multiple` | `boolean` | `true` | Stores an array of tags when `true`, or a single tag item when `false`. |
| `inputValue` | `string` | - | Controlled query or entry text managed independently of selected tags. |
| `defaultInputValue` | `string` | `""` | Initial uncontrolled query or entry text. |
| `retainInputValue` | `boolean \| { create?: boolean; blur?: boolean }` | `false` | Retains the input text after tag creation and/or on blur. |
| `uniqueValue` | `boolean` | `false` | Prevents duplicate tag values when `true`. |
| `maxTagCount` | `number` | `0` | Maximum visible tag count (non-negative integer); collapses display only without restricting stored values (`0` shows all). |
| `tagNowrap` | `boolean` | `false` | Prevents selected tags from wrapping onto multiple lines. |
| `clearable` | `boolean` | `false` | Enables the clear button when non-empty and editable. |
| `emptyValue` | `InputTagValue \| (() => InputTagValue)` | - | Resulting value on clear, or a factory computing it; if the clear callback or factory synchronously replaces the value, locks the field, or removes it, the pending clear is cancelled. |
| `emptyValues` | `readonly unknown[]` | - | Values treated as empty. |
| `options` | `readonly InputTagOption[] \| InputTagOptionsLoader` | - | Option array or async loader receiving `(query, { signal })`. Disabling an enclosing native `fieldset` cancels queued and running searches and prevents selecting stale candidates. |
| `minSearchLength` | `number` | `1` | Minimum character count required to trigger candidate search (non-negative integer). |
| `searchDelay` | `number` | `250` | Debounce delay in milliseconds before candidate search runs (finite non-negative number). |
| `autoCommitSingle` | `boolean` | `false` | Auto-commits when search resolves to a single enabled option. Rapid arrow keys advance from the latest highlight while skipping disabled options, and dismissed candidates ignore queued `Enter` or pointer activation. |
| `fieldNames` | `InputTagFieldNames` | - | Maps custom property keys for `value`, `label`, `closable`, `disabled`, and `tagProps`. |
| `cachedOptions` | `ReadonlyMap<string \| number, TagData>` | - | Cached option metadata map used to resolve labels for selected values. |
| `fallbackOption` | `(value: string \| number) => TagData \| null \| undefined` | - | Supplies fallback `TagData` when a selected value is absent from `options` and `cachedOptions`. |
| `formatLabel` | `(data: TagData) => string` | - | Formats a `TagData` record into its plain-text label. |
| `editMode` | `'direct' \| 'click' \| 'dblclick'` | `'direct'` | `'direct'` edits in place; `'click'` and `'dblclick'` edit a draft in a popup and publish on confirmation. The candidate list scrolls during keyboard navigation, selected tags can be confirmed while candidates are open, and consecutive removals delete the clicked occurrences. Cancelling the editor discards queued input, paste, and key events as well as selection, removal, and clear actions. |
| `open` | `boolean` | - | Controlled visibility of the deferred popup editor. |
| `defaultOpen` | `boolean` | `false` | Initial uncontrolled visibility of the deferred popup editor. |
| `popupContainer` | `PopupContainer` | - | Mount target for the deferred popup editor (`false` renders inline). |
| `beforeCommit` | `CommitGuard<InputTagValue>` | - | Commit guard receiving `{ value, previousValue }`, `done`, and `{ signal }`; return a boolean, return a `Promise`, or call `done`. |
| `readPretty` | `boolean` | - | Enables read-pretty presentation. |
| `emptyText` | `string` | - | Fallback text shown for empty values in `readPretty` mode. |
| `size` | `'xs' \| 'sm' \| 'md' \| 'lg' \| 'xl'` | - | Field size. |
| `variant` | `'filled' \| 'outline' \| 'standard'` | - | Field visual variant. |
| `hint` | `boolean` | - | Enables floating hint presentation. |
| `line` | `boolean` | `true` | Controls focus underline visibility. |
| `error` | `boolean` | - | Displays error styling on the field. |
| `loading` | `boolean` | `false` | Displays loading feedback. |
| `loadingMode` | `'default' \| 'line'` | `'default'` | Loading indicator style. |
| `textColor` | `string` | - | Custom field text color. |
| `focusColor` | `string` | - | Custom focused accent color. |
| `blurColor` | `string` | - | Custom unfocused border or line color. |
| `placeholder` | `string` | - | Input placeholder text. |
| `disabled` | `boolean` | - | Disables the field; inherits group or form state when omitted. |
| `readOnly` | `boolean` | - | Makes the field read-only; inherits group or form state when omitted. |

### Render Props

| Prop | Parameters / Type | Description |
| --- | --- | --- |
| `renderLabel` | `(data: TagData) => ReactNode` | Customizes the content rendered inside each selected tag. |
| `prefix` | `ReactNode` | Leading adornment inside the field. |
| `suffix` | `ReactNode` | Trailing adornment inside the field. |
| `renderClearIcon` | `(scope: InputClearIconScope) => ReactNode` | Custom clear button renderer. |
| `renderRead` | `(scope: { value: InputTagValue; text: string }) => ReactNode` | Custom `readPretty` renderer receiving `{ value, text }`. |

### Event Callbacks

| Callback | Parameters | Description |
| --- | --- | --- |
| `onValueChange` | `(value: InputTagValue) => void` | Emits committed tag model updates. |
| `onChange` | `(value: InputTagValue, event: Event) => void` | Emits committed tag model updates along with the originating native event. |
| `onInputValueChange` | `(text: string, event: Event) => void` | Fires when the query or entry text changes. |
| `onPressEnter` | `(text: string, event: KeyboardEvent) => void` | Fires when `Enter` confirms entry text. |
| `onRemove` | `(value: string \| number \| undefined, event: Event) => void` | Fires when a tag is removed, receiving its value and the native event. |
| `onKeyDown` | `(event: KeyboardEvent<HTMLInputElement>) => void` | Fires on keydown. If a key or confirmation callback updates suggestions, the original key uses the latest record; if the highlighted suggestion is removed, press `Enter` again to select from current suggestions. |
| `onClear` | `(event: Event) => void` | Fires when the clear button is activated. |
| `onSearch` | `(query: string) => void` | Observes candidate search queries. |
| `onLoadError` | `(error: unknown) => void` | Observes failures from an async `options` loader. |
| `onSelect` | `(value: string \| number, option: InputTagCandidate) => void` | Fires after a candidate is selected, receiving its value and candidate record. |
| `onOpenChange` | `(open: boolean) => void` | Fires when deferred popup editor visibility changes. |
| `onFocus` | `(event: FocusEvent<HTMLInputElement>) => void` | Fires when the input gains focus. |
| `onBlur` | `(event: FocusEvent<HTMLInputElement>) => void` | Fires when the input loses focus. |

### Instance Methods

Access imperative controls via `ref` (`InputTagInstance`, which also exposes read-only `inputRef: HTMLInputElement | undefined`).

| Method | Signature | Description |
| --- | --- | --- |
| `focus` | `() => void` | Focuses the input; in deferred modes, `focus()` can request that a collapsed editor open. |
| `blur` | `() => void` | Blurs the active input. |
