## Cascader API

Import `Cascader`, `CascaderPanel`, and their types from `@cedar-design/ui-react/cascader`. The component stylesheet is `@cedar-design/ui-react/cascader/style`.

In a searchable direct field, press `Enter` in the search box while the hierarchy is open to expand the current branch or select the current leaf, and press `ArrowDown` to move focus into the panel. In direct mode, pressing `Escape` inside the panel returns focus to the field once the panel closes; if the close callback moves focus to another control, that control keeps focus. Use `triggerProps.escToClose` and `triggerProps.restoreFocus` to turn off `Escape` dismissal and focus restoration independently.

**Clear search** in the popup resets the query and returns focus to the search box while keeping the selected path and replacing any queued remote search with the empty query. When a focused search result is removed or disabled, focus moves to an enabled result or returns to the search field; focus already moved to another control is preserved.

Disabling a native `fieldset` closes the direct menu (including a menu mounted outside the fieldset), aborts remote option requests, and discards pending `loadMore` results in both direct and popup editing. An uncontrolled menu can be reopened after re-enabling the fieldset, while controls inside the first `legend` remain interactive. Calling `refresh()` while the fieldset is disabled does not start a request.

### Cascader Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `value` | `CascaderModel \| null` | - | Controlled selection value (string, number, record identified by the configured value field, or path/multi-select array). |
| `defaultValue` | `CascaderModel \| null` | - | Initial uncontrolled selection value. |
| `pathMode` | `boolean` | `false` | Saves an array from root to selection in single mode, or an array of paths in multiple mode. |
| `multiple` | `boolean` | `false` | Enables multiple selection. |
| `checkStrictly` | `boolean` | `false` | Treats parent branches and their descendants as independent choices. |
| `options` | `readonly CascaderOption[] \| CascaderOptionsLoader` | - | Nested option tree or root loader `(query, { signal })`. Option records support `label`, `value`, `children`, `disabled`, `isLeaf`, `render`, and `tagProps`. |
| `fieldNames` | `CascaderFieldNames` | - | Maps custom property keys for `label`, `value`, `children`, `disabled`, `isLeaf`, `render`, and `tagProps`. |
| `loadMore` | `CascaderLoader` (`(option: CascaderOption, done: (children?: readonly CascaderOption[]) => void) => void`) | - | Loads child options on demand: pass children to `done(children)` on success, or call `done()` to finish without caching and allow retry. If a forward arrow key starts a load, focus moves to the first enabled child once it arrives if the branch still has focus (pressing `Enter` or `Space` on that branch preserves this move). A synchronous loader exception is reported via the option's browser window, ending the wait so it can be retried if no children were accepted, while children passed to `done` beforehand remain available. Replacing a node in a reused `options` array and rerendering discards results from the old node. |
| `loading` | `boolean` | `false` | Displays manual loading state on the field. |
| `loadingMode` | `'default' \| 'line'` | `'default'` | Loading indicator style (inline spinner or bottom progress line). |
| `expandTrigger` | `'click' \| 'hover'` | `'click'` | Expands branches on click or hover; hover applies to content rendered within the option. |
| `expandChild` | `boolean` | `false` | Automatically expands existing child branches in the column panel. |
| `fallbackOption` | `boolean \| ((value: CascaderValue \| CascaderValue[]) => { value: unknown; label: string })` | `true` | Supplies a fallback label or record for saved selections absent from the current option tree. |
| `formatLabel` | `(path: CascaderOption[]) => string` | - | Formats the displayed field text from the selected option path. |
| `emptyValues` | `readonly unknown[]` | - | Model values treated as empty, replacing any inherited form list. |
| `emptyValue` | `CascaderModel \| null \| undefined \| (() => CascaderModel \| null \| undefined)` | - | Result emitted when clearing the field. In direct editing, the clear is cancelled if `emptyValue` synchronously replaces the selection, disables the field, or removes it; popup editing keeps any replacement draft written during a clear callback. Multiple clearing retains disabled selected paths, including paths disabled while the clear callback runs. |
| `emptyText` | `string` | `'-'` | Fallback text rendered for empty values in `readPretty` mode. |
| `editMode` | `'direct' \| 'click' \| 'dblclick'` | - | Defaults to an anchored menu (`'direct'`); use `'click'` or `'dblclick'` for delayed popup editing. |
| `needConfirm` | `boolean` | - | Requires explicit confirmation before committing delayed edits (defaults to `true` for multiple selection in delayed mode); consecutive selections and removals build on the latest draft. |
| `beforeCommit` | `BeforeFieldCommit<CascaderModel \| null \| undefined>` | - | Guard receiving the submitted and previous values that can accept or reject saving a delayed draft. |
| `open` | `boolean` | - | Controlled open state. Dismissed columns and search results ignore subsequent activation; if the owner keeps a controlled panel open, later interactions work normally. |
| `defaultOpen` | `boolean` | `false` | Initial uncontrolled open state. |
| `openTriggerTarget` | `'field' \| 'icon'` | `'field'` | In direct mode, `'icon'` restricts pointer opening to the field's trailing icon. |
| `filterable` | `boolean` | `false` | Enables search input filtering. |
| `inputValue` | `string` | - | Controlled search query string. |
| `defaultInputValue` | `string` | `""` | Initial uncontrolled search query string. |
| `searchDelay` | `number` | `500` | Debounce delay in milliseconds for search notifications (must be finite and non-negative; invalid values warn in development). |
| `searchFields` | `readonly ('label' \| 'value')[]` | `['label']` | Fields matched along each path during search. |
| `caseSensitive` | `boolean` | `false` | Makes built-in search matching case-sensitive when `true`. |
| `filterOption` | `(query: string, option: CascaderOption) => boolean` | - | Custom option filter function. In direct single-select search, arrow keys skip disabled results and `Enter` selects the latest highlighted path. |
| `searchOptionOnlyLabel` | `boolean` | `false` | Displays only the candidate's own label rather than the full ancestor path in search results. |
| `triggerProps` | `Partial<TriggerProps>` | - | `Trigger` options for the direct menu (typed with `CascaderTriggerOptions`); nested width and unmount settings can override top-level values. |
| `popupContainer` | `PopupContainer` | - | Mount container for the popup; a defined top-level container (including `false` for inline rendering) takes precedence over `triggerProps.popupContainer`. |
| `autoFitPopupWidth` | `boolean` | - | Matches dropdown width to the field width. |
| `unmountOnClose` | `boolean` | `false` | Unmounts popup content when closed. |
| `virtualListProps` | `ListVirtualListProps<CascaderOptionInfo> & { tabIndex?: number }` | - | Virtual list options for long columns. Keyboard navigation in a virtual column moves focus when its destination mounts; moving focus elsewhere or starting a pointer interaction cancels the pending focus move. |
| `disabled` | `boolean` | - | Disables the field; inherits group or form state when omitted. |
| `readOnly` | `boolean` | - | Makes the field read-only; inherits group or form state when omitted. |
| `readPretty` | `boolean` | - | Enables read-pretty presentation; inherits form state when omitted. |
| `size` | `'xs' \| 'sm' \| 'md' \| 'lg' \| 'xl'` | - | Field size; inherits group, form, or global configuration when omitted. |
| `variant` | `'filled' \| 'outline' \| 'standard'` | - | Field visual variant. |
| `hint` | `boolean` | - | Enables floating hint presentation. |
| `line` | `boolean` | `true` | Shows or hides the focus underline. |
| `textColor` | `string` | - | Custom field text color. |
| `focusColor` | `string` | - | Custom focused accent color. |
| `blurColor` | `string` | - | Custom unfocused border or line color. |
| `textAlign` | `'left' \| 'center' \| 'right'` | - | Horizontal text alignment inside the field. |
| `error` | `boolean` | - | Displays error styling on the field. |
| `placeholder` | `string` | - | Placeholder shown when no selection is present. |
| `clearable` | `boolean` | `false` | Shows a clear button when a removable selection exists. |
| `showTags` | `boolean` | `true` | Renders multiple selections as `Tag` items; `false` renders separated text. |
| `maxTagCount` | `number` | - | Maximum visible tags in multiple mode (must be a non-negative integer; invalid values warn in development). |
| `tagNowrap` | `boolean` | `false` | Keeps multiple selection tags on a single line. |
| `separator` | `string` | - | Separator string used for multiple selection text. |

### Cascader Render Props

| Prop | Parameters / Type | Description |
| --- | --- | --- |
| `renderOption` | `(option: CascaderOptionInfo) => ReactNode` | Renders custom content for a candidate option from its normalized `CascaderOptionInfo`. |
| `renderLabel` | `(item: CascaderTagItem) => ReactNode` | Customizes individual selected tag labels in multiple mode. |
| `renderSelected` | `() => ReactNode` | Replaces the entire selected-value area inside the field. |
| `renderRead` | `(scope: CascaderReadScope) => ReactNode` | Customizes `readPretty` display, receiving `{ value, text }`. |
| `empty` | `ReactNode` | Custom empty content when there are no options or matching search results. |
| `prefix` | `ReactNode` | Prefix node inside the field. |
| `suffix` | `ReactNode` | Suffix node inside the field. |
| `loadingIcon` | `ReactNode` | Custom loading indicator node. |
| `renderClearIcon` | `(scope: ClearIconScope) => ReactNode` | Custom clear button renderer. |
| `renderArrowIcon` | `(state: { focus: boolean; menuOpen: boolean }) => ReactNode` | Custom trailing arrow icon renderer. |
| `renderSearchIcon` | `() => ReactNode` | Custom search icon renderer. |

### Cascader Event Callbacks

| Callback | Parameters | Description |
| --- | --- | --- |
| `onValueChange` | `(value: CascaderModel \| null \| undefined) => void` | Observes committed model updates. In direct mode, if a selection callback closes and reopens the list, the new list stays open with its own search query. |
| `onChange` | `(value: CascaderModel \| null \| undefined) => void` | Fires alongside `onValueChange` when the committed selection changes. |
| `onOpenChange` | `(open: boolean) => void` | Fires when the hierarchy popup or delayed editor visibility changes. |
| `onInputValueChange` | `(value: string) => void` | Fires when the search input text changes. |
| `onSearch` | `(value: string) => void` | Fires when a search query is submitted. |
| `onClear` | `(event: MouseEvent<HTMLButtonElement>) => void` | Fires when the clear button is activated. |
| `onLoadError` | `(error: unknown) => void` | Fires when the root `options` loader throws or rejects. |
| `onKeyDown` | `(event: KeyboardEvent<HTMLElement>) => void` | Fires on keydown. In direct search, if an `Enter` handler removes or disables the active result or reopens the menu, pressing `Enter` again selects from the current results. |
| `onFocus` | `(event: FocusEvent<HTMLElement>) => void` | Fires when the field gains focus. |
| `onBlur` | `(event: FocusEvent<HTMLElement>) => void` | Fires when the field loses focus. |

### Cascader Instance Methods

Access instance methods through `ref` (`CascaderInstance` / `CascaderExpose`).

| Method | Signature | Description |
| --- | --- | --- |
| `focus` | `() => void` | Focuses the field or active editor. |
| `blur` | `() => void` | Blurs the field or active editor. |
| `refresh` | `() => Promise<void>` | Reloads root options from an async `options` loader; no request starts while disabled by a `fieldset`. |

### CascaderPanel Props

Use the named `CascaderPanel` or `Cascader.CascaderPanel` for standalone inline column panels.

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `options` | `readonly CascaderOption[]` | - | Nested option tree array. |
| `value` | `CascaderModel` | - | Controlled selection value. |
| `defaultValue` | `CascaderModel` | - | Initial uncontrolled selection value. |
| `multiple` | `boolean` | `false` | Enables multiple selection. |
| `pathMode` | `boolean` | `false` | Stores full root-to-node value paths. |
| `checkStrictly` | `boolean` | `false` | Allows independent selection of parent branches and descendants. |
| `expandTrigger` | `'click' \| 'hover'` | `'click'` | Expands branches on click or hover. |
| `expandChild` | `boolean` | `false` | Automatically expands available child branches. |
| `fieldNames` | `CascaderFieldNames` | - | Custom property mapping for option records. |
| `loadMore` | `CascaderLoader` | - | Lazily loads child options for a branch. |
| `virtualListProps` | `ListVirtualListProps<CascaderOptionInfo> & { tabIndex?: number }` | - | Virtual list settings for long columns. |

### CascaderPanel Render Props

| Prop | Parameters / Type | Description |
| --- | --- | --- |
| `renderOption` | `(option: CascaderOptionInfo) => ReactNode` | Customizes option rendering inside panel columns. |
| `empty` | `ReactNode` | Custom empty node when no options are present. |

### CascaderPanel Event Callbacks

| Callback | Parameters | Description |
| --- | --- | --- |
| `onValueChange` | `(value: CascaderModel) => void` | Emits updated selection values directly from the panel. |
| `onChange` | `(value: CascaderModel) => void` | Emits updated selection values directly from the panel. |

### CascaderPanel Ref

`ref` (`CascaderPanelInstance`, `HTMLDivElement`) forwards the standalone panel's root `div` element.
