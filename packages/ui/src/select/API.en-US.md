## Select API

Import `Select` (along with declarative subcomponents `Select.Option` / `Option` and `Select.OptGroup` / `Optgroup`) and the `SelectProps` and `SelectInstance` types from `@cedar-design/ui-react/select`. Import `@cedar-design/ui-react/select/style` when loading styles per component.

### Select Value and Editing

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `value` | `SelectValue` | - | Controlled selection managed with `onValueChange`. Numbers and strings keep separate identities; objects are matched by the key configured in `fieldNames.value`. |
| `defaultValue` | `SelectValue` | `''` (single) / `[]` (multiple) | Initial uncontrolled selection. Single selection starts at `''`; multiple selection uses an array and starts at `[]`. |
| `multiple` | `boolean` | `false` | Enables multiple selection mode. |
| `editMode` | `'direct' \| 'click' \| 'dblclick'` | `'direct'` | Editing mode. Defaults to `'direct'` for an anchored list; use `'click'` or `'dblclick'` to open a delayed popup editor. |
| `needConfirm` | `boolean` | - | Whether delayed editing requires explicit confirmation. In delayed modes, multiple selection requires confirmation by default; set `needConfirm` explicitly to override. Adding options after a clear checks the selection limit against the latest draft. |
| `beforeCommit` | `(payload: { value: SelectValue; previousValue: SelectValue }, done: (allowed?: boolean) => void, context: { signal: AbortSignal; event?: Event }) => void \| boolean \| Promise<void \| boolean>` | - | Guard executed before committing a delayed edit. Return a boolean or Promise, or call `done` for callback-based checks. A rejected edit keeps the committed value. `context.event` is the originating option activation, clear, or confirmation event that started the commit. |
| `open` | `boolean` | - | Controlled visibility of the menu or delayed editor, paired with `onOpenChange`. In direct mode, dismissing the menu immediately stops activation of its old options; when the owner keeps the controlled menu open, later interactions can select normally. |
| `defaultOpen` | `boolean` | `false` | Initial uncontrolled open state of the menu or delayed editor. |
| `openTriggerTarget` | `'field' \| 'icon'` | `'field'` | Target region that opens the menu or editor; set `'icon'` to open only from the field icon. |
| `disabled` | `boolean` | - | Disables interaction (inherits from Form when omitted). A disabled native `fieldset` closes the direct `Select` menu, including a menu mounted outside the fieldset, while a `Select` inside the first `legend` can still be used. In both direct and popup editing, disabling the fieldset cancels queued searches and aborts pending option requests. Calling `refresh()` while the fieldset is disabled does not start a request. |
| `readOnly` | `boolean` | - | Keeps the field read-only (inherits from Form when omitted). |
| `readPretty` | `boolean` | - | Renders a read-only formatted view (inherits from Form when omitted), customizable via `renderRead`. |
| `emptyText` | `string` | `'-'` | Fallback text displayed when unselected in read view (inherits from Form or defaults to `'-'`). |
| `clearable` | `boolean` | `true` | Allows clearing the current selection. A multiple clear keeps disabled selected items, including selections disabled synchronously while the clear callback runs. |
| `emptyValue` | `SelectValue \| (() => SelectValue)` | - | Value or factory producing the result of clearing. In direct mode, a function that synchronously replaces the selection, locks the field, or unmounts it cancels the current clear. In multiple mode, invalid scalar clear values fall back to `[]` and produce a warning in development. |
| `emptyValues` | `readonly unknown[]` | - | Values treated as unselected for form validation and read presentation (inherits from Form when omitted). |

In direct mode, the combobox and custom trigger use the supplied `aria-activedescendant`. In JavaScript, pass `null` to omit the attribute while keeping the listbox relationship. Omit the prop or pass `undefined` to resume tracking the built-in listbox's active option.

### Select Options and Search

In a searchable click editor, **Clear search** clears the query and returns focus to the input while preserving selected values. With a remote loader, the empty query replaces any pending search.

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `options` | `readonly SelectOption[] \| SelectOptionsLoader` | - | Array of primitives, option records (`value`, `label`, `disabled`, `tagProps`, `render(selected)`), or groups (`isGroup: true`, `label`, `options`), or a remote loader `(query, { signal }) => readonly SelectOption[] \| Promise<readonly SelectOption[]>`. |
| `fieldNames` | `Partial<Record<'value' \| 'label' \| 'disabled' \| 'tagProps' \| 'render', string>>` | - | Maps `value`, `label`, `disabled`, `tagProps`, and `render` to custom keys in your option records. |
| `filterable` | `boolean \| { retainInputValue?: boolean }` | `false` (single) / `true` (multiple) | Enables search input (enabled by default for multiple selection). Set `retainInputValue: true` in the `filterable` object to keep the direct-mode query when the menu closes. |
| `inputValue` | `string` | - | Controlled search query paired with `onInputValueChange`. |
| `defaultInputValue` | `string` | `''` | Initial uncontrolled search query. |
| `filterOption` | `boolean \| ((query: string, option: SelectOptionData) => boolean)` | - | Local filtering strategy. Enabled by default for static options; pass `false` to disable local filtering or provide a custom predicate. |
| `caseSensitive` | `boolean` | `false` | Whether default local filtering is case-sensitive. |
| `searchFields` | `readonly ('label' \| 'value')[]` | `['label']` | Option fields matched by default local filtering. Searches labels by default; include `'value'` to match option values as well. |
| `searchDelay` | `number` | `500` | Debounce delay in milliseconds for `onSearch` notifications and loader queries. Must be finite and nonnegative; invalid values produce a warning in development. |
| `creatable` | `boolean` | `false` | Offers a dynamic option created from the current search query. |
| `fallbackOption` | `boolean \| ((value: SelectOptionValue) => SelectOptionData)` | `true` | Preserves labels or supplies custom option records via `fallbackOption(value)` for selected values missing from the current options. |
| `showExtraOptions` | `boolean` | `true` | Controls whether synthesized items from `creatable` or `fallbackOption` appear in the menu. |
| `limit` | `number` | `0` | Maximum number of selected choices in multiple mode (`0` leaves the count unrestricted). Must be a nonnegative integer; invalid values produce a warning in development. |
| `showTags` | `boolean` | `true` | Displays multiple selections as `Tag` items rather than separator-joined text. |
| `maxTagCount` | `number` | `0` | Maximum number of visible tags (`0` leaves the count unrestricted). Must be a nonnegative integer; invalid values produce a warning in development. |
| `tagNowrap` | `boolean` | `false` | Prevents selected tags from wrapping onto multiple lines. |
| `separator` | `string` | `','` | Separator string used when formatting multiple selections as plain text. |
| `formatLabel` | `(data: SelectOptionData) => string` | - | Formats an option record into plain-text summary text. |
| `defaultActiveFirstOption` | `boolean` | `true` | Whether the first enabled option is highlighted on open. If an options update removes or disables the highlighted option, `Select` highlights the first enabled option and scrolls it into view; if the highlighted option remains enabled, `Select` keeps it highlighted and reveals it until the user interacts with the list. |
| `virtualListProps` | `ListVirtualListProps<OptionEntry>` | - | Activates list virtualization with the given virtual list settings. |
| `scrollbar` | `boolean \| ListScrollbarProps` | `true` | Enables or customizes the `Scrollbar` used by the non-virtualized option list. |
| `triggerProps` | `Partial<TriggerProps>` (`SelectTriggerOptions`) | - | Underlying `Trigger` options for the anchored direct menu. Use `SelectTriggerOptions` to type-check nested settings; `Select` manages visibility and disabled state. Nested `autoFitPopupWidth` and `unmountOnClose` override their top-level values. |
| `popupContainer` | `string \| HTMLElement \| false` | - | Mounting container for the menu or delayed editor popup. A defined top-level `popupContainer` takes precedence over `triggerProps.popupContainer`, including `false`. |
| `autoFitPopupWidth` | `boolean` | `true` | Matches the anchored menu width to the field width. |
| `unmountOnClose` | `boolean` | `false` | Removes anchored popup DOM content when closed. |

### Select Appearance and Layout

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `size` | `'xs' \| 'sm' \| 'md' \| 'lg' \| 'xl'` | `'md'` | Field size (inherits from Form or `ConfigProvider` when omitted). |
| `variant` | `'filled' \| 'outline' \| 'standard'` | `'outline'` | Visual field variant. |
| `placeholder` | `string` | - | Placeholder text shown when no value is selected. |
| `hint` | `boolean` | `false` | Enables floating hint presentation for the placeholder. |
| `line` | `boolean` | `true` | Renders the field bottom indicator line. |
| `error` | `boolean` | - | Applies validation error presentation (inherits from Form when omitted). |
| `textAlign` | `'left' \| 'center' \| 'right'` | - | Text alignment within the field. |
| `textColor` | `string` | - | Custom field text color. |
| `focusColor` | `string` | - | Custom accent color when focused. |
| `blurColor` | `string` | - | Custom border or line color when unfocused. |
| `loading` | `boolean` | `false` | Displays loading feedback on the field and list. |
| `loadingMode` | `'default' \| 'line'` | `'default'` | Loading indicator presentation mode. |
| `showHeaderOnEmpty` | `boolean` | `false` | Keeps `header` visible when the result list is empty. |
| `showFooterOnEmpty` | `boolean` | `false` | Keeps `footer` visible when the result list is empty. |

### Select Render Props

| Prop | Parameters / Type | Description |
| --- | --- | --- |
| `prefix` | `ReactNode` | Content placed at the start of the field. |
| `suffix` | `ReactNode` | Content placed at the end of the field. |
| `loadingIcon` | `ReactNode` | Custom loading indicator icon. |
| `header` | `ReactNode` | Custom header region above the option list. |
| `footer` | `ReactNode` | Custom footer region below the option list. |
| `renderRead` | `(scope: { value: SelectValue; text: string }) => ReactNode` | Customizes the `readPretty` view. |
| `renderOption` | `(option: SelectOptionData) => ReactNode` | Customizes each option row. Actions rendered through a Portal outside the option list keep their own focus and do not select an option. |
| `renderLabel` | `(data: SelectOptionData) => ReactNode` | Customizes the selected option label or tag content. |
| `renderTrigger` | `(scope: { value: SelectValue; text: string; open: boolean; buttonProps: ButtonHTMLAttributes<HTMLButtonElement> & { ref: Ref<HTMLButtonElement> } }) => ReactNode` | Customizes the direct trigger element. Spread the provided `buttonProps` onto your custom trigger button. |
| `renderSelected` | `() => ReactNode` | Customizes the entire selected value display inside the field. |
| `renderClearIcon` | `(scope: InputClearIconScope) => ReactNode` | Customizes the clear button. Spread the provided `buttonProps` onto your custom clear button. |
| `renderArrowIcon` | `(scope: { focus: boolean; menuOpen: boolean }) => ReactNode` | Customizes the dropdown arrow icon. |
| `renderSearchIcon` | `() => ReactNode` | Customizes the search indicator icon when filtering. |
| `renderEmpty` | `() => ReactNode` | Customizes the empty state shown when no options match. |
| `children` | `ReactNode` | Declarative `Select.Option` (`Option`) and `Select.OptGroup` (`Optgroup`) elements. |

### Select Event Callbacks

| Callback | Parameters | Description |
| --- | --- | --- |
| `onValueChange` | `(value: SelectValue) => void` | Receives a committed selection. In direct mode, if a selection callback closes and reopens the list, the new list stays open with its own search query. |
| `onChange` | `(value: SelectValue, event: Event) => void` | Receives a committed selection and the originating event after `onValueChange`. In direct mode, if a selection callback closes and reopens the list, the new list stays open with its own search query. |
| `onOpenChange` | `(value: boolean) => void` | Fired when menu or delayed editor visibility changes. |
| `onInputValueChange` | `(value: string) => void` | Fired immediately when the search query changes. |
| `onSearch` | `(query: string) => void` | Fired when a debounced search runs. |
| `onLoadError` | `(error: unknown) => void` | Fired when an async `options` loader throws or rejects. |
| `onClear` | `(event: Event) => void` | Fired when the selection is cleared. |
| `onRemove` | `(value: SelectOptionValue \| undefined) => void` | Fired when an individual selected item is removed in multiple mode. |
| `onExceedLimit` | `(value: SelectOptionValue \| undefined, event: Event) => void` | Fired when a selection attempt is blocked by `limit`. |
| `onFocus` | `(event: React.FocusEvent<HTMLInputElement>) => void` | Fired when the field receives focus. |
| `onBlur` | `(event: React.FocusEvent<HTMLInputElement>) => void` | Fired when the field loses focus. |
| `onKeyDown` | `(event: React.KeyboardEvent<HTMLInputElement>) => void` | Observes keyboard events from the field. Arrow keys continue from the latest highlight and skip disabled options. `Enter` confirms the latest highlight when keys are handled together. If `onKeyDown` synchronously replaces the highlighted option under the same key, `Enter` uses the current option value; if it removes the highlight, the next `Enter` can select the new highlight. |
| `onDropdownScroll` | `(event: Event) => void` | Fired when the dropdown option list scrolls. |
| `onDropdownReachBottom` | `(event: Event) => void` | Fired when scrolling reaches the bottom of the dropdown option list. |

### Select Instance Methods

Access `SelectInstance` via `ref`:

| Method | Signature | Description |
| --- | --- | --- |
| `focus` | `() => void` | Focuses the select input or trigger button. |
| `blur` | `() => void` | Blurs the select field or active editor. |
| `refresh` | `() => Promise<void>` | Reloads remote options asynchronously (does not start a request while an enclosing native `fieldset` is disabled). |

### Select.Option Props

Available as `Select.Option` or the named export `Option`.

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `value` | `SelectOptionValue` | - | Option value; falls back to `label` when omitted. |
| `label` | `string` | - | Plain-text option label used for searching and fallback display. |
| `disabled` | `boolean` | `false` | Disables selecting this option. |
| `tagProps` | `TagProps` | - | Props forwarded to `Tag` when displaying this option in multiple mode. |
| `index` | `number` | - | Numeric keyboard navigation order across declarative options (including across groups). Visual rows still appear in declaration order. |

### Select.Option Render Props

| Prop | Parameters / Type | Description |
| --- | --- | --- |
| `icon` | `ReactNode` | Leading icon content inside the option row. |
| `suffix` | `ReactNode` | Trailing content inside the option row. |
| `children` | `ReactNode \| ((scope: { selected: boolean }) => ReactNode)` | Option body content or render function receiving `{ selected }` (set a plain-text `label` to support searching when using a render function). |

### Select.Option Ref

`ref` (`OptionInstance`) points to the native `HTMLLIElement` (`<li>`) element.

### Select.OptGroup Props

Available as `Select.OptGroup` or the named export `Optgroup`.

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `label` | `string` | - | Plain-text group heading. |

### Select.OptGroup Render Props

| Prop | Parameters / Type | Description |
| --- | --- | --- |
| `renderLabel` | `() => ReactNode` | Custom group heading renderer taking precedence over `label`. |
| `children` | `ReactNode` | Declarative `Select.Option` elements belonging to this group. |

### Select.OptGroup Ref

`ref` (`OptgroupInstance`) points to the native `HTMLLIElement` (`<li>`) element.
