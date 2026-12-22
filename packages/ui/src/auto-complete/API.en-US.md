## API

Import `AutoComplete`, `AutoCompleteProps`, and `AutoCompleteInstance` from `@cedar-design/ui-react/auto-complete`. The stylesheet entry is `@cedar-design/ui-react/auto-complete/style`.

In direct mode, a native form reset restores the uncontrolled default (or keeps the controlled value), closes suggestions, and replaces stale remote queries without emitting a search or value-change callback.

Disabling a native `fieldset` closes direct suggestions (including suggestions mounted outside the fieldset), cancels queued searches, and aborts pending candidate requests in both direct and popup editing. Re-enable the fieldset and press an arrow key to reopen the list; controls inside the first `legend` remain interactive per native HTML rules. Calling `refresh()` while the fieldset is disabled does not start a request.

### AutoComplete Props

| Prop | Description | Type | Default |
| --- | --- | --- | --- |
| `value` | Controlled input value. | `string \| null` | - |
| `defaultValue` | Initial uncontrolled input value. | `string` | `""` |
| `options` | Local candidate array or async loader receiving the query and `AbortSignal`. | `readonly AutoCompleteEntry[] \| ((query: string, context: { signal: AbortSignal }) => AutoCompleteEntry[] \| Promise<AutoCompleteEntry[]>)` | - |
| `fieldNames` | Maps custom property names for `value`, `label`, `disabled`, and `render` on candidate items. | `AutoCompleteFieldNames` | - |
| `filterOption` | Custom candidate filter, or `false` to disable local filtering. Defaults to enabled for arrays and disabled for async loaders. | `boolean \| ((query: string, raw: AutoCompleteOptionData) => boolean)` | - |
| `searchFields` | Candidate fields checked by the built-in local matcher. | `readonly ('label' \| 'value')[]` | `['label']` |
| `caseSensitive` | Controls whether built-in local matching is case-sensitive; custom `filterOption` callbacks take precedence. | `boolean` | `false` |
| `searchDelay` | Debounce delay in milliseconds before search notifications and remote loads fire. | `number` | `250` |
| `shouldOpen` | Decides whether suggestions may open for the current text. In direct mode, `Escape`, `Tab`, and moving focus away close the suggestion list; dismissed suggestions cannot be selected by a subsequent key or click, and arrow keys reopen the list. | `(text: string) => boolean` | `(text) => text.length > 0` |
| `editMode` | Editing mode; inherits `FormItem` / `Form` when omitted and defaults to `'direct'`. Use `'click'` or `'dblclick'` for deferred popup editing. | `'direct' \| 'click' \| 'dblclick'` | - |
| `open` | Controlled open state for the suggestion menu (direct mode) or popup editor (deferred mode). | `boolean` | - |
| `defaultOpen` | Initial uncontrolled open state. | `boolean` | `false` |
| `openTriggerTarget` | Pointer target that opens the popup. | `'field' \| 'icon'` | `'field'` |
| `needConfirm` | In deferred editing, requires explicit confirmation before committing a candidate. Dismissing the editor discards subsequent input, clear, and selection events from that editor session. Closing and reopening a remote editor resets the query, and responses from the previous draft cannot replace the reopened suggestions. | `boolean` | - |
| `beforeCommit` | Deferred edit commit guard that may return a boolean or `Promise`, or call `done`. Use `context.signal` to cancel async work. | `FormBeforeFieldCommit<string \| null>` | - |
| `popupContainer` | Mount target for the dropdown or popup editor; pass `false` for inline rendering. | `string \| HTMLElement \| (() => HTMLElement \| null \| undefined) \| false` | - |
| `triggerProps` | Passthrough `Trigger` configuration for the direct suggestion popup (typed via `AutoCompleteTriggerOptions`). | `TriggerProps` | - |
| `virtualListProps` | Virtual scrolling configuration for the candidate dropdown list. | `VirtualListProps` | - |
| `size` | Control size; inherits `InputGroup`, `FormItem`, and `ConfigProvider`, falling back to `'md'`. | `'xs' \| 'sm' \| 'md' \| 'lg' \| 'xl'` | - |
| `variant` | Visual field variant; inherits `InputGroup` and defaults to `'outline'`. | `'filled' \| 'outline' \| 'standard'` | - |
| `disabled` | Disables the field; inherits group or form state when omitted. | `boolean` | - |
| `readOnly` | Makes the field read-only; inherits group or form state when omitted. | `boolean` | - |
| `readPretty` | Enables read-pretty presentation; inherits form state when omitted. | `boolean` | - |
| `status` | Semantic status color; inherits FormItem / Form when omitted and preserves default appearance | `SemanticStatus`<br>`'default' \| 'primary' \| 'secondary' \| 'tertiary' \| 'info' \| 'success' \| 'warning' \| 'danger'` | `undefined` |
| `placeholder` | Input placeholder text. | `string` | - |
| `clearable` | Shows a clear button when editable and non-empty. | `boolean` | - |
| `emptyValue` | Override value emitted when clearing the field. | `string \| null \| (() => string \| null)` | - |
| `emptyValues` | Values treated as empty, replacing any inherited form list. | `readonly unknown[]` | - |
| `emptyText` | Fallback text displayed for empty values in `readPretty` mode. | `string` | `'-'` |
| `loading` | Displays loading feedback; remote candidate loading also marks the field busy automatically. | `boolean` | `false` |
| `loadingMode` | Loading indicator mode: inline spinner or bottom progress line. | `'default' \| 'line'` | `'default'` |
| `hint` | Enables floating hint presentation. | `boolean` | - |
| `maxLength` | Maximum character limit; candidate selection also normalizes text using this limit and custom word functions. | `number \| { length: number; errorOnly?: boolean }` | - |
| `showWordLimit` | Displays the character counter. | `boolean` | - |
| `wordLength` | Custom character counting function. | `(value: string) => number` | - |
| `wordSlice` | Custom slicing function paired with `wordLength`. | `(value: string, maxLength: number) => string` | - |
| `enterKeyHint` | Soft-keyboard Enter key hint. | `HTMLAttributes<HTMLInputElement>['enterKeyHint']` | - |
| `ariaLabel` | Accessible label for the field. | `string` | - |

### AutoComplete Slots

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

### AutoComplete Events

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

### AutoComplete Methods

Access instance methods via `ref` (`AutoCompleteInstance`). Retained method references continue to target the active control after switching `editMode`.

| Method | Signature | Description |
| --- | --- | --- |
| `focus` | `() => void` | Focuses the active input control. |
| `blur` | `() => void` | Blurs the active input control. |
| `refresh` | `() => Promise<void>` | Immediately reloads remote candidates for the newest query and replaces any queued search (including when called inside `onSearch`). Does not start a request while disabled by a `fieldset`. |

## Types

```ts
import {
  AutoComplete,
  type AutoCompleteEmits,
  type AutoCompleteEntry,
  type AutoCompleteExpose,
  type AutoCompleteFieldNames,
  type AutoCompleteFilterOption,
  type AutoCompleteGroup,
  type AutoCompleteInstance,
  type AutoCompleteOption,
  type AutoCompleteOptionData,
  type AutoCompleteOptionInfo,
  type AutoCompleteProps,
  type AutoCompleteSlots,
  type AutoCompleteTriggerOptions,
} from '@cedar-design/ui-react'
```

```ts
export type AutoCompleteOption = string | number | AutoCompleteOptionData
export type AutoCompleteEntry = AutoCompleteOption | AutoCompleteGroup
export type AutoCompleteFilterOption = boolean | ((query: string, raw: AutoCompleteOptionData) => boolean)
export type AutoCompleteFieldNames = SelectFieldNames
export type AutoCompleteTriggerOptions = SelectTriggerOptions
```

## Loading options through a function prop

Pass an `(query, { signal }) => ...` loader directly to `options` without wrapping external async-data hooks. `options` continues to accept static arrays, and an explicit array (including `[]`) is treated as a local option source. The component manages `loading`, stale-result isolation, and `AbortSignal` cancellation internally; `onLoadError` reports failures, and `refresh()` on the component `ref` retries the latest query. A loader function may accept only `query` and omit the second context parameter.

`AutoComplete` text input always supports searching; `filterOption` only controls local candidate matching and never issues network requests. Passing an `options` loader disables secondary local filtering by default, whereas passing an array enables built-in local matching, so application code rarely needs to set `filterOption`. `caseSensitive` only affects built-in local matching (`ap` matches `Apple` when `false`, and does not match when `true`) without forcing selection from the list or validating free text; a custom `filterOption` callback takes precedence, and `filterOption={false}` disables local filtering altogether.

```tsx
<AutoComplete value={text} onValueChange={setText} options={loadSuggestions} />
```

`emptyValue` accepts an explicit `null` (or `() => null`) so clearing publishes `null` unchanged; omitting `emptyValue` preserves the default empty-string behavior. The UI renders `null` as blank text without converting ordinary empty-string typing (`""`) into `null`. In confirmation popup editing (`needConfirm`), clearing updates the draft first and commits upon confirmation; without confirmation, clearing commits immediately.

The imperative `focus()` and `blur()` methods on `ref` (`AutoCompleteInstance`) are callable as soon as the component mounts. `focus()` opens an editable deferred popup editor and focuses its input once ready; `disabled`, `readOnly`, or `readPretty` fields do not open. `blur()` blurs the active input control without reopening the editor. Retained method references never bind to a stale editor; closing the popup, switching `editMode`, disabling the field, or unmounting cancels any queued focus request.

`refresh()` can retry the component-owned asynchronous `options` loader before a deferred editor opens, following the same `AbortSignal`, `loading`, and `onLoadError` protocol without opening the editor; static array sources do not issue extra requests.

## CSS Variables

<!-- component-css-variables:start -->

Use these variables to customize the component. Defaults may vary by the selector condition shown. Each variable applies to the corresponding size, variant and interaction states.

<div class="token-reference-table" style="max-width: 100%; overflow-x: auto;">

| Variable                                             | Default / condition                                      | Affected styles    |
| ---------------------------------------------------- | -------------------------------------------------------- | ------------------ |
| `--c-auto-complete-option-background-color-default`  | `var(--c-select-popup-option-background-color)`          | `background-color` |
| `--c-auto-complete-option-background-color-disabled` | `var(--c-select-popup-option-background-color-disabled)` | `background-color` |
| `--c-auto-complete-option-background-color-hover`    | `var(--c-select-popup-option-background-color-hover)`    | `background-color` |
| `--c-auto-complete-option-background-color-selected` | `var(--c-select-popup-option-background-color-selected)` | `background-color` |
| `--c-auto-complete-option-font-weight-selected`      | `var(--c-select-popup-option-font-weight-selected)`      | `font-weight`      |
| `--c-auto-complete-option-height`                    | `var(--c-select-popup-option-height)`                    | `line-height`      |
| `--c-auto-complete-option-padding-horizontal`        | `var(--c-select-popup-option-padding-horizontal)`        | `padding-inline`   |
| `--c-auto-complete-option-text-color-default`        | `var(--c-select-popup-option-text-color)`                | `color`            |
| `--c-auto-complete-option-text-color-disabled`       | `var(--c-select-popup-option-text-color-disabled)`       | `color`            |
| `--c-auto-complete-option-text-color-hover`          | `var(--c-select-popup-option-text-color-hover)`          | `color`            |
| `--c-auto-complete-option-text-color-selected`       | `var(--c-select-popup-option-text-color-selected)`       | `color`            |
| `--c-auto-complete-popup-background-color`           | `var(--c-select-popup-background-color)`                 | `background-color` |
| `--c-auto-complete-popup-border-color`               | `var(--c-select-popup-border-color)`                     | `border`           |
| `--c-auto-complete-popup-border-radius`              | `var(--c-select-popup-border-radius)`                    | `border-radius`    |
| `--c-auto-complete-popup-box-shadow`                 | `var(--c-select-popup-box-shadow)`                       | `box-shadow`       |
| `--c-auto-complete-popup-font-size`                  | `var(--c-select-popup-font-size)`                        | `font-size`        |
| `--c-auto-complete-popup-max-height`                 | `var(--c-select-popup-max-height)`                       | `max-height`       |
| `--c-auto-complete-popup-padding-vertical`           | `var(--c-select-popup-padding-vertical)`                 | `padding-block`    |

</div>

Apply overrides to the rendered component root or the actual popup ancestor. For example, add the following class to that element and replace the value as needed:

```css
.component-theme {
  --c-auto-complete-option-padding-horizontal: var(--c-select-popup-option-padding-horizontal);
}
```

Explicit inline styles and props that write the same CSS property take precedence over stylesheet defaults. When rendered through a Portal, ordinary CSS variables inherit from the actual DOM mount location. When using ThemeProvider, follow its local-theme and popup configuration rules. Override the component variable directly for local styling; root-level aliases are not recalculated merely because a descendant system variable changes. Internal variables are not public APIs.

<!-- component-css-variables:end -->
