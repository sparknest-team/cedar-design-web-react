## API

Import `Select` (along with declarative subcomponents `Select.Option` / `Option` and `Select.OptGroup` / `Optgroup`) and the `SelectProps` and `SelectInstance` types from `@cedar-design/ui-react/select`. Import `@cedar-design/ui-react/select/style` when loading styles per component.

### Select Props

| Prop | Description | Type | Default |
| --- | --- | --- | --- |
| `value` | Controlled selection managed with `onValueChange`. Numbers and strings keep separate identities; objects are matched by the key configured in `fieldNames.value`. | `SelectValue` | - |
| `defaultValue` | Initial uncontrolled selection. Single selection starts at `''`; multiple selection uses an array and starts at `[]`. | `SelectValue` | `''` (single) / `[]` (multiple) |
| `multiple` | Enables multiple selection mode. | `boolean` | `false` |
| `editMode` | Editing mode. Defaults to `'direct'` for an anchored list; use `'click'` or `'dblclick'` to open a delayed popup editor. | `'direct' \| 'click' \| 'dblclick'` | `'direct'` |
| `needConfirm` | Whether delayed editing requires explicit confirmation. In delayed modes, multiple selection requires confirmation by default; set `needConfirm` explicitly to override. Adding options after a clear checks the selection limit against the latest draft. | `boolean` | - |
| `beforeCommit` | Guard executed before committing a delayed edit. Return a boolean or Promise, or call `done` for callback-based checks. A rejected edit keeps the committed value. `context.event` is the originating option activation, clear, or confirmation event that started the commit. | `(payload: { value: SelectValue; previousValue: SelectValue }, done: (allowed?: boolean) => void, context: { signal: AbortSignal; event?: Event }) => void \| boolean \| Promise<void \| boolean>` | - |
| `open` | Controlled visibility of the menu or delayed editor, paired with `onOpenChange`. In direct mode, dismissing the menu immediately stops activation of its old options; when the owner keeps the controlled menu open, later interactions can select normally. | `boolean` | - |
| `defaultOpen` | Initial uncontrolled open state of the menu or delayed editor. | `boolean` | `false` |
| `openTriggerTarget` | Target region that opens the menu or editor; set `'icon'` to open only from the field icon. | `'field' \| 'icon'` | `'field'` |
| `disabled` | Disables interaction (inherits from Form when omitted). A disabled native `fieldset` closes the direct `Select` menu, including a menu mounted outside the fieldset, while a `Select` inside the first `legend` can still be used. In both direct and popup editing, disabling the fieldset cancels queued searches and aborts pending option requests. Calling `refresh()` while the fieldset is disabled does not start a request. | `boolean` | - |
| `readOnly` | Keeps the field read-only (inherits from Form when omitted). | `boolean` | - |
| `readPretty` | Renders a read-only formatted view (inherits from Form when omitted), customizable via `renderRead`. | `boolean` | - |
| `emptyText` | Fallback text displayed when unselected in read view (inherits from Form or defaults to `'-'`). | `string` | `'-'` |
| `clearable` | Allows clearing the current selection. A multiple clear keeps disabled selected items, including selections disabled synchronously while the clear callback runs. | `boolean` | `true` |
| `emptyValue` | Value or factory producing the result of clearing. In direct mode, a function that synchronously replaces the selection, locks the field, or unmounts it cancels the current clear. In multiple mode, invalid scalar clear values fall back to `[]` and produce a warning in development. | `SelectValue \| (() => SelectValue)` | - |
| `emptyValues` | Values treated as unselected for form validation and read presentation (inherits from Form when omitted). | `readonly unknown[]` | - |

In direct mode, the combobox and custom trigger use the supplied `aria-activedescendant`. In JavaScript, pass `null` to omit the attribute while keeping the listbox relationship. Omit the prop or pass `undefined` to resume tracking the built-in listbox's active option.

In a searchable click editor, **Clear search** clears the query and returns focus to the input while preserving selected values. With a remote loader, the empty query replaces any pending search.

| Prop | Description | Type | Default |
| --- | --- | --- | --- |
| `options` | Array of primitives, option records (`value`, `label`, `disabled`, `tagProps`, `render(selected)`), or groups (`isGroup: true`, `label`, `options`), or a remote loader `(query, { signal }) => readonly SelectOption[] \| Promise<readonly SelectOption[]>`. | `readonly SelectOption[] \| SelectOptionsLoader` | - |
| `fieldNames` | Maps `value`, `label`, `disabled`, `tagProps`, and `render` to custom keys in your option records. | `Partial<Record<'value' \| 'label' \| 'disabled' \| 'tagProps' \| 'render', string>>` | - |
| `filterable` | Enables search input (enabled by default for multiple selection). Set `retainInputValue: true` in the `filterable` object to keep the direct-mode query when the menu closes. | `boolean \| { retainInputValue?: boolean }` | `false` (single) / `true` (multiple) |
| `inputValue` | Controlled search query paired with `onInputValueChange`. | `string` | - |
| `defaultInputValue` | Initial uncontrolled search query. | `string` | `''` |
| `filterOption` | Local filtering strategy. Enabled by default for static options; pass `false` to disable local filtering or provide a custom predicate. | `boolean \| ((query: string, option: SelectOptionData) => boolean)` | - |
| `caseSensitive` | Whether default local filtering is case-sensitive. | `boolean` | `false` |
| `searchFields` | Option fields matched by default local filtering. Searches labels by default; include `'value'` to match option values as well. | `readonly ('label' \| 'value')[]` | `['label']` |
| `searchDelay` | Debounce delay in milliseconds for `onSearch` notifications and loader queries. Must be finite and nonnegative; invalid values produce a warning in development. | `number` | `500` |
| `creatable` | Offers a dynamic option created from the current search query. | `boolean` | `false` |
| `fallbackOption` | Preserves labels or supplies custom option records via `fallbackOption(value)` for selected values missing from the current options. | `boolean \| ((value: SelectOptionValue) => SelectOptionData)` | `true` |
| `showExtraOptions` | Controls whether synthesized items from `creatable` or `fallbackOption` appear in the menu. | `boolean` | `true` |
| `limit` | Maximum number of selected choices in multiple mode (`0` leaves the count unrestricted). Must be a nonnegative integer; invalid values produce a warning in development. | `number` | `0` |
| `showTags` | Displays multiple selections as `Tag` items rather than separator-joined text. | `boolean` | `true` |
| `maxTagCount` | Maximum number of visible tags (`0` leaves the count unrestricted). Must be a nonnegative integer; invalid values produce a warning in development. | `number` | `0` |
| `tagNowrap` | Prevents selected tags from wrapping onto multiple lines. | `boolean` | `false` |
| `separator` | Separator string used when formatting multiple selections as plain text. | `string` | `','` |
| `formatLabel` | Formats an option record into plain-text summary text. | `(data: SelectOptionData) => string` | - |
| `defaultActiveFirstOption` | Whether the first enabled option is highlighted on open. If an options update removes or disables the highlighted option, `Select` highlights the first enabled option and scrolls it into view; if the highlighted option remains enabled, `Select` keeps it highlighted and reveals it until the user interacts with the list. | `boolean` | `true` |
| `virtualListProps` | Activates list virtualization with the given virtual list settings. | `ListVirtualListProps<OptionEntry>` | - |
| `scrollbar` | Enables or customizes the `Scrollbar` used by the non-virtualized option list. | `boolean \| ListScrollbarProps` | `true` |
| `triggerProps` | Underlying `Trigger` options for the anchored direct menu. Use `SelectTriggerOptions` to type-check nested settings; `Select` manages visibility and disabled state. Nested `autoFitPopupWidth` and `unmountOnClose` override their top-level values. | `Partial<TriggerProps>` (`SelectTriggerOptions`) | - |
| `popupContainer` | Mounting container for the menu or delayed editor popup. A defined top-level `popupContainer` takes precedence over `triggerProps.popupContainer`, including `false`. | `string \| HTMLElement \| false` | - |
| `autoFitPopupWidth` | Matches the anchored menu width to the field width. | `boolean` | `true` |
| `unmountOnClose` | Removes anchored popup DOM content when closed. | `boolean` | `false` |

| Prop | Description | Type | Default |
| --- | --- | --- | --- |
| `size` | Field size (inherits from Form or `ConfigProvider` when omitted). | `'xs' \| 'sm' \| 'md' \| 'lg' \| 'xl'` | `'md'` |
| `variant` | Visual field variant. | `'filled' \| 'outline' \| 'standard'` | `'outline'` |
| `placeholder` | Placeholder text shown when no value is selected. | `string` | - |
| `hint` | Enables floating hint presentation for the placeholder. | `boolean` | `false` |
| `status` | Semantic status color; inherits FormItem / Form when omitted and preserves default appearance | `SemanticStatus`<br>`'default' \| 'primary' \| 'secondary' \| 'tertiary' \| 'info' \| 'success' \| 'warning' \| 'danger'` | `undefined` |
| `textAlign` | Text alignment within the field. | `'left' \| 'center' \| 'right'` | - |
| `loading` | Displays loading feedback on the field and list. | `boolean` | `false` |
| `loadingMode` | Loading indicator presentation mode. | `'default' \| 'line'` | `'default'` |
| `showHeaderOnEmpty` | Keeps `header` visible when the result list is empty. | `boolean` | `false` |
| `showFooterOnEmpty` | Keeps `footer` visible when the result list is empty. | `boolean` | `false` |

### Select Slots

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

### Select Events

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

### Select Methods

Access `SelectInstance` via `ref`:

| Method | Signature | Description |
| --- | --- | --- |
| `focus` | `() => void` | Focuses the select input or trigger button. |
| `blur` | `() => void` | Blurs the select field or active editor. |
| `refresh` | `() => Promise<void>` | Reloads remote options asynchronously (does not start a request while an enclosing native `fieldset` is disabled). |

### SelectOption Props

Available as `Select.Option` or the named export `Option`.

| Prop | Description | Type | Default |
| --- | --- | --- | --- |
| `value` | Option value; falls back to `label` when omitted. | `SelectOptionValue` | - |
| `label` | Plain-text option label used for searching and fallback display. | `string` | - |
| `disabled` | Disables selecting this option. | `boolean` | `false` |
| `tagProps` | Props forwarded to `Tag` when displaying this option in multiple mode. | `TagProps` | - |
| `index` | Numeric keyboard navigation order across declarative options (including across groups). Visual rows still appear in declaration order. | `number` | - |

### SelectOption Slots

| Prop | Parameters / Type | Description |
| --- | --- | --- |
| `icon` | `ReactNode` | Leading icon content inside the option row. |
| `suffix` | `ReactNode` | Trailing content inside the option row. |
| `children` | `ReactNode \| ((scope: { selected: boolean }) => ReactNode)` | Option body content or render function receiving `{ selected }` (set a plain-text `label` to support searching when using a render function). |

### SelectOption Methods

`ref` (`OptionInstance`) points to the native `HTMLLIElement` (`<li>`) element.

### SelectOptGroup Props

Available as `Select.OptGroup` or the named export `Optgroup`.

| Prop | Description | Type | Default |
| --- | --- | --- | --- |
| `label` | Plain-text group heading. | `string` | - |

### SelectOptGroup Slots

| Prop | Parameters / Type | Description |
| --- | --- | --- |
| `renderLabel` | `() => ReactNode` | Custom group heading renderer taking precedence over `label`. |
| `children` | `ReactNode` | Declarative `Select.Option` elements belonging to this group. |

### SelectOptGroup Methods

`ref` (`OptgroupInstance`) points to the native `HTMLLIElement` (`<li>`) element.

## Types

```ts
import {
  Select,
  Option,
  Optgroup,
  type OptgroupInstance,
  type OptgroupProps,
  type OptionInstance,
  type OptionProps,
  type OptionSearchField,
  type SelectEditMode,
  type SelectEmits,
  type SelectEmptyValue,
  type SelectExpose,
  type SelectFieldNames,
  type SelectFilterOption,
  type SelectInstance,
  type SelectOption,
  type SelectOptionData,
  type SelectOptionGroup,
  type SelectOptionsLoader,
  type SelectOptionTagProps,
  type SelectProps,
  type SelectSlots,
  type SelectTriggerOptions,
} from '@cedar-design/ui-react'
```

```ts
export type SelectEmptyValue = SelectValue | (() => SelectValue)
export type OptionSearchField = "label" | "value"
export type SelectOptionTagProps = TagProps
export type SelectOption = string | number | boolean | SelectOptionData | SelectOptionGroup
export type SelectFieldNames = Partial<Record<"value" | "label" | "disabled" | "tagProps" | "render", string>>
export type SelectFilterOption = boolean | ((query: string, option: SelectOptionData) => boolean)
export type SelectEditMode = NonNullable<SelectProps["editMode"]>
export type OptionInstance = HTMLLIElement
export type OptgroupInstance = HTMLLIElement
export type SelectOptionsLoader = OptionsLoader<SelectOption>
```

## Loading options through a function prop

Pass an `(query, { signal }) => ...` loader directly to `options` without extra async-data hooks. `options` continues to accept static arrays, and an explicit array (including `[]`) is treated as a local option source. The component manages loading state, stale-result isolation, and `AbortSignal` cancellation internally; `onLoadError` reports loader failures, and `refresh()` on `ref` (`SelectInstance`) retries the active query. A loader function may accept only `query` and omit the second context argument.

`filterable` enables entering a search query, while `filterOption` controls only local matching and never sends network requests. With an `options` loader, remote results are not locally filtered a second time by default; with a static array, built-in local matching is enabled by default, so most callers do not need to configure `filterOption`.

```tsx
<Select value={value} onValueChange={setValue} options={loadOptions} filterable />
```

In single-select mode, `emptyValue` accepts an explicit `null` (or `() => null`) so clearing publishes `null` unchanged; omitting `emptyValue` preserves the default empty value. The UI renders `null` as unselected blank state without converting ordinary empty-string search input into `null`. In confirmation popup editing (`needConfirm`), clearing updates the draft first and commits upon confirmation; without confirmation, clearing commits directly.

Cancellable guards such as `beforeCommit` follow the `(payload, done, context)` contract: commit payloads provide `{ value, previousValue }`, and `context` supplies `signal` (`AbortSignal`) plus the optional originating `event`. Return a `boolean` or `Promise<boolean | void>`, or invoke `done()` / `done(false)`; synchronous `void` waits for `done`, `Promise<void>` fulfillment allows the commit, and only the first completion takes effect. Pending guards manage loading and disabled controls automatically, invalidate stale results upon cancellation, and do not expose internal action-button refs.

In direct mode (`editMode="direct"`), `focus()` on `ref` focuses the native input or trigger button. In deferred mode, `focus()` focuses the field trigger without opening when closed, and targets the active popup editor control when open. `blur()` blurs the current input or editor without reopening or simulating selection.

`SelectInstance` / `SelectExpose` (along with `PeopleSelectInstance` / `PeopleSelectExpose` for `PeopleSelect`) are exported from both the package root and component subpaths. `refresh()` returns `Promise<void>` and reloads function-based `options` using the active query protocol; it does not represent completion of form saving or business mutations. `SelectEditMode` is exported consistently from both the package root and `@cedar-design/ui-react/select`.

### Selection actions during loading

While manual `loading={true}` or an in-flight `options` request is active, `Select` preserves its existing value and pauses option selection, clearing, and tag removal. Blocked interactions neither invoke change callbacks nor update the model. Search input remains editable (`disabled` and `readOnly` are not altered—set them explicitly if typing should also be blocked).

In deferred popup editing, clearing and confirmation inside the popup are unavailable while loading, whereas cancelling and closing remain active. Normal selection resumes once both manual `loading` and the active request finish, while continuing to respect disabled options. (Free-text fields such as `Input` and `AutoComplete` still allow typing and clearing while `loading`.)

Pass custom business metadata on option records via `options` or object `value` entries. In `multiple` mode, `emptyValue` accepts arrays, `null` / `undefined`, and values listed in `emptyValues`; factory functions execute only during an actual clear with no retained disabled tags, and invalid scalar results emit a development warning and fall back to `[]` without publishing an invalid scalar.

## CSS Variables

<!-- component-css-variables:start -->

Use these variables to customize the component. Defaults may vary by the selector condition shown. Each variable applies to the corresponding size, variant and interaction states.

<div class="token-reference-table" style="max-width: 100%; overflow-x: auto;">

| Variable                                                  | Default / condition                               | Affected styles                                                        |
| --------------------------------------------------------- | ------------------------------------------------- | ---------------------------------------------------------------------- |
| `--c-select-popup-backdrop-filter`                        | `var(--c-sys-backdrop-filter-popup)`              | `backdrop-filter`                                                      |
| `--c-select-popup-background-color`                       | `var(--c-sys-color-surface-overlay)`              | `background-color`                                                     |
| `--c-select-popup-border-color`                           | `var(--c-sys-popup-border-color)`                 | `border`, `border-bottom`, `border-top`                                |
| `--c-select-popup-border-radius`                          | `var(--c-sys-popup-border-radius)`                       | `border-radius`                                                        |
| `--c-select-popup-border-width`                           | `var(--c-sys-popup-border-width)`                 | `border`                                                               |
| `--c-select-popup-box-shadow`                             | `var(--c-sys-popup-shadow)`                       | `box-shadow`                                                           |
| `--c-select-popup-font-size`                              | `var(--c-sys-font-size-md)`                       | `font-size`                                                            |
| `--c-select-popup-group-title-font-size`                  | `var(--c-sys-font-size-xs)`                       | `font-size`                                                            |
| `--c-select-popup-group-title-height`                     | `20px`                                            | `line-height`                                                          |
| `--c-select-popup-group-title-padding-horizontal`         | `var(--c-select-popup-option-padding-horizontal)` | `padding`                                                              |
| `--c-select-popup-group-title-padding-top`                | `var(--c-sys-space-4)`                            | `margin-top`                                                           |
| `--c-select-popup-group-title-text-color`                 | `var(--c-sys-color-content-secondary)`            | `color`                                                                |
| `--c-select-popup-loading-min-height`                     | `50px`                                            | `min-height`                                                           |
| `--c-select-popup-max-height`                             | `200px`                                           | `max-height`                                                           |
| `--c-select-popup-option-background-color`                | `transparent`                                     | `background-color`                                                     |
| `--c-select-popup-option-background-color-disabled`       | `transparent`                                     | `background-color`                                                     |
| `--c-select-popup-option-background-color-hover`          | `var(--c-sys-option-background-color-hover)`            | `background-color`                                                     |
| `--c-select-popup-option-background-color-selected`       | `var(--c-sys-option-background-color-selected)`         | `background`, `background-color`                                       |
| `--c-select-popup-option-background-color-selected-hover` | `var(--c-sys-option-background-color-selected)`         | `background`, `background-color`                                       |
| `--c-select-popup-option-border-radius`                   | `var(--c-sys-option-border-radius)`                      | `border-radius`                                                        |
| `--c-select-popup-option-check-color`                     | `var(--c-sys-color-content-accent)`               | `color`                                                                |
| `--c-select-popup-option-check-gap`                       | `var(--c-sys-space-4)`                            | `margin-inline-start`                                                  |
| `--c-select-popup-option-check-size`                      | `var(--c-sys-font-size-md)`                       | `height`, `width`                                                      |
| `--c-select-popup-option-font-weight-selected`            | `var(--c-sys-font-weight-medium)`                 | `font-weight`                                                          |
| `--c-select-popup-option-height`                          | `36px`                                            | `line-height`, `min-height`                                            |
| `--c-select-popup-option-icon-margin-right`               | `var(--c-sys-space-4)`                            | `margin-inline-end`                                                    |
| `--c-select-popup-option-padding-horizontal`              | `var(--c-sys-space-4)`                            | `padding`, `padding-inline`                                            |
| `--c-select-popup-option-suffix-icon-margin-left`         | `var(--c-sys-space-5)`                            | `margin-inline-start`                                                  |
| `--c-select-popup-option-text-color`                      | `var(--c-sys-color-content-primary)`              | `color`                                                                |
| `--c-select-popup-option-text-color-disabled`             | `var(--c-sys-color-content-disabled)`             | `color`                                                                |
| `--c-select-popup-option-text-color-hover`                | `var(--c-sys-color-content-primary)`              | `color`                                                                |
| `--c-select-popup-option-text-color-selected`             | `var(--c-sys-color-action-primary)`               | `color`                                                                |
| `--c-select-popup-padding-horizontal`                     | `0`                                               | `padding-inline`, `padding-inline-end`, `padding-inline-start`         |
| `--c-select-popup-padding-vertical`                       | `var(--c-sys-space-2)`                            | `padding`, `padding-block`, `padding-block-end`, `padding-block-start` |

</div>

Apply overrides to the rendered component root or the actual popup ancestor. For example, add the following class to that element and replace the value as needed:

```css
.component-theme {
  --c-select-popup-border-color: var(--c-sys-popup-border-color);
}
```

Explicit inline styles and props that write the same CSS property take precedence over stylesheet defaults. When rendered through a Portal, ordinary CSS variables inherit from the actual DOM mount location. When using ThemeProvider, follow its local-theme and popup configuration rules. Override the component variable directly for local styling; root-level aliases are not recalculated merely because a descendant system variable changes. Internal variables are not public APIs.

<!-- component-css-variables:end -->
