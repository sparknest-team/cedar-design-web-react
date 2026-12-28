## API

Import `Cascader`, `CascaderPanel`, and their types from `@cedar-design/ui-react/cascader`. The component stylesheet is `@cedar-design/ui-react/cascader/style`.

In a searchable direct field, press `Enter` in the search box while the hierarchy is open to expand the current branch or select the current leaf, and press `ArrowDown` to move focus into the panel. In direct mode, pressing `Escape` inside the panel returns focus to the field once the panel closes; if the close callback moves focus to another control, that control keeps focus. Use `triggerProps.escToClose` and `triggerProps.restoreFocus` to turn off `Escape` dismissal and focus restoration independently.

**Clear search** in the popup resets the query and returns focus to the search box while keeping the selected path and replacing any queued remote search with the empty query. When a focused search result is removed or disabled, focus moves to an enabled result or returns to the search field; focus already moved to another control is preserved.

Disabling a native `fieldset` closes the direct menu (including a menu mounted outside the fieldset), aborts remote option requests, and discards pending `loadMore` results in both direct and popup editing. An uncontrolled menu can be reopened after re-enabling the fieldset, while controls inside the first `legend` remain interactive. Calling `refresh()` while the fieldset is disabled does not start a request.

### Cascader Props

| Prop | Description | Type | Default |
| --- | --- | --- | --- |
| `value` | Controlled selection value (string, number, record identified by the configured value field, or path/multi-select array). | `CascaderModel \| null` | - |
| `defaultValue` | Initial uncontrolled selection value. | `CascaderModel \| null` | - |
| `pathMode` | Saves an array from root to selection in single mode, or an array of paths in multiple mode. | `boolean` | `false` |
| `multiple` | Enables multiple selection. | `boolean` | `false` |
| `checkStrictly` | Treats parent branches and their descendants as independent choices. | `boolean` | `false` |
| `options` | Nested option tree or root loader `(query, { signal })`. Option records support `label`, `value`, `children`, `disabled`, `isLeaf`, `render`, and `tagProps`. | `readonly CascaderOption[] \| CascaderOptionsLoader` | - |
| `fieldNames` | Maps custom property keys for `label`, `value`, `children`, `disabled`, `isLeaf`, `render`, and `tagProps`. | `CascaderFieldNames` | - |
| `loadMore` | Loads child options on demand: pass children to `done(children)` on success, or call `done()` to finish without caching and allow retry. If a forward arrow key starts a load, focus moves to the first enabled child once it arrives if the branch still has focus (pressing `Enter` or `Space` on that branch preserves this move). A synchronous loader exception is reported via the option's browser window, ending the wait so it can be retried if no children were accepted, while children passed to `done` beforehand remain available. Replacing a node in a reused `options` array and rerendering discards results from the old node. | `CascaderLoader` (`(option: CascaderOption, done: (children?: readonly CascaderOption[]) => void) => void`) | - |
| `loading` | Displays manual loading state on the field. | `boolean` | `false` |
| `loadingMode` | Loading indicator style (inline spinner or bottom progress line). | `'default' \| 'line'` | `'default'` |
| `expandTrigger` | Expands branches on click or hover; hover applies to content rendered within the option. | `'click' \| 'hover'` | `'click'` |
| `expandChild` | Automatically expands existing child branches in the column panel. | `boolean` | `false` |
| `fallbackOption` | Supplies a fallback label or record for saved selections absent from the current option tree. | `boolean \| ((value: CascaderValue \| CascaderValue[]) => { value: unknown; label: string })` | `true` |
| `formatLabel` | Formats the displayed field text from the selected option path. | `(path: CascaderOption[]) => string` | - |
| `emptyValues` | Model values treated as empty, replacing any inherited form list. | `readonly unknown[]` | - |
| `emptyValue` | Result emitted when clearing the field. In direct editing, the clear is cancelled if `emptyValue` synchronously replaces the selection, disables the field, or removes it; popup editing keeps any replacement draft written during a clear callback. Multiple clearing retains disabled selected paths, including paths disabled while the clear callback runs. | `CascaderModel \| null \| undefined \| (() => CascaderModel \| null \| undefined)` | - |
| `emptyText` | Fallback text rendered for empty values in `readPretty` mode. | `string` | `'-'` |
| `editMode` | Defaults to an anchored menu (`'direct'`); use `'click'` or `'dblclick'` for delayed popup editing. | `'direct' \| 'click' \| 'dblclick'` | - |
| `needConfirm` | Requires explicit confirmation before committing delayed edits (defaults to `true` for multiple selection in delayed mode); consecutive selections and removals build on the latest draft. | `boolean` | - |
| `beforeCommit` | Guard receiving the submitted and previous values that can accept or reject saving a delayed draft. | `FormBeforeFieldCommit<CascaderModel \| null \| undefined>` | - |
| `open` | Controlled open state. Dismissed columns and search results ignore subsequent activation; if the owner keeps a controlled panel open, later interactions work normally. | `boolean` | - |
| `defaultOpen` | Initial uncontrolled open state. | `boolean` | `false` |
| `openTriggerTarget` | In direct mode, `'icon'` restricts pointer opening to the field's trailing icon. | `'field' \| 'icon'` | `'field'` |
| `filterable` | Enables search input filtering. | `boolean` | `false` |
| `inputValue` | Controlled search query string. | `string` | - |
| `defaultInputValue` | Initial uncontrolled search query string. | `string` | `""` |
| `searchDelay` | Debounce delay in milliseconds for search notifications (must be finite and non-negative; invalid values warn in development). | `number` | `500` |
| `searchFields` | Fields matched along each path during search. | `readonly ('label' \| 'value')[]` | `['label']` |
| `caseSensitive` | Makes built-in search matching case-sensitive when `true`. | `boolean` | `false` |
| `filterOption` | Custom option filter function. In direct single-select search, arrow keys skip disabled results and `Enter` selects the latest highlighted path. | `(query: string, option: CascaderOption) => boolean` | - |
| `searchOptionOnlyLabel` | Displays only the candidate's own label rather than the full ancestor path in search results. | `boolean` | `false` |
| `triggerProps` | `Trigger` options for the direct menu (typed with `CascaderTriggerOptions`); nested width and unmount settings can override top-level values. | `Partial<TriggerProps>` | - |
| `popupContainer` | Mount container for the popup; a defined top-level container (including `false` for inline rendering) takes precedence over `triggerProps.popupContainer`. | `PopupContainer` | - |
| `autoFitPopupWidth` | Matches dropdown width to the field width. | `boolean` | - |
| `unmountOnClose` | Unmounts popup content when closed. | `boolean` | `false` |
| `virtualListProps` | Virtual list options for long columns. Keyboard navigation in a virtual column moves focus when its destination mounts; moving focus elsewhere or starting a pointer interaction cancels the pending focus move. | `ListVirtualListProps<CascaderOptionInfo> & { tabIndex?: number }` | - |
| `disabled` | Disables the field; inherits group or form state when omitted. | `boolean` | - |
| `readOnly` | Makes the field read-only; inherits group or form state when omitted. | `boolean` | - |
| `readPretty` | Enables read-pretty presentation; inherits form state when omitted. | `boolean` | - |
| `size` | Field size; inherits group, form, or global configuration when omitted. | `'xs' \| 'sm' \| 'md' \| 'lg' \| 'xl'` | - |
| `variant` | Field visual variant. | `'filled' \| 'outline' \| 'standard'` | - |
| `hint` | Enables floating hint presentation. | `boolean` | - |
| `textAlign` | Horizontal text alignment inside the field. | `'left' \| 'center' \| 'right'` | - |
| `status` | Semantic status color; inherits FormItem / Form when omitted and preserves default appearance | `SemanticStatus`<br>`'default' \| 'primary' \| 'secondary' \| 'tertiary' \| 'info' \| 'success' \| 'warning' \| 'danger'` | `undefined` |
| `placeholder` | Placeholder shown when no selection is present. | `string` | - |
| `clearable` | Shows a clear button when a removable selection exists. | `boolean` | `false` |
| `showTags` | Renders multiple selections as `Tag` items; `false` renders separated text. | `boolean` | `true` |
| `maxTagCount` | Maximum visible tags in multiple mode (must be a non-negative integer; invalid values warn in development). | `number` | - |
| `tagNowrap` | Keeps multiple selection tags on a single line. | `boolean` | `false` |
| `separator` | Separator string used for multiple selection text. | `string` | - |

### Cascader Slots

| Prop | Parameters / Type | Description |
| --- | --- | --- |
| `renderOption` | `(option: CascaderOptionInfo) => ReactNode` | Renders custom content for a candidate option from its normalized `CascaderOptionInfo`. |
| `renderLabel` | `(item: CascaderTagItem) => ReactNode` | Customizes individual selected tag labels in multiple mode. |
| `renderSelected` | `() => ReactNode` | Replaces the entire selected-value area inside the field. |
| `renderRead` | `(scope: CascaderReadSlotProps) => ReactNode` | Customizes `readPretty` display, receiving `{ value, text }`. |
| `empty` | `ReactNode` | Custom empty content when there are no options or matching search results. |
| `prefix` | `ReactNode` | Prefix node inside the field. |
| `suffix` | `ReactNode` | Suffix node inside the field. |
| `loadingIcon` | `ReactNode` | Custom loading indicator node. |
| `renderClearIcon` | `(scope: ClearIconScope) => ReactNode` | Custom clear button renderer. |
| `renderArrowIcon` | `(state: { focus: boolean; menuOpen: boolean }) => ReactNode` | Custom trailing arrow icon renderer. |
| `renderSearchIcon` | `() => ReactNode` | Custom search icon renderer. |

### Cascader Events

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

### Cascader Methods

Access instance methods through `ref` (`CascaderInstance` / `CascaderExpose`).

| Method | Signature | Description |
| --- | --- | --- |
| `focus` | `() => void` | Focuses the field or active editor. |
| `blur` | `() => void` | Blurs the field or active editor. |
| `refresh` | `() => Promise<void>` | Reloads root options from an async `options` loader; no request starts while disabled by a `fieldset`. |

### CascaderPanel Props

Use the named `CascaderPanel` or `Cascader.CascaderPanel` for standalone inline column panels.

| Prop | Description | Type | Default |
| --- | --- | --- | --- |
| `options` | Nested option tree array. | `readonly CascaderOption[]` | - |
| `value` | Controlled selection value. | `CascaderModel` | - |
| `defaultValue` | Initial uncontrolled selection value. | `CascaderModel` | - |
| `multiple` | Enables multiple selection. | `boolean` | `false` |
| `pathMode` | Stores full root-to-node value paths. | `boolean` | `false` |
| `checkStrictly` | Allows independent selection of parent branches and descendants. | `boolean` | `false` |
| `expandTrigger` | Expands branches on click or hover. | `'click' \| 'hover'` | `'click'` |
| `expandChild` | Automatically expands available child branches. | `boolean` | `false` |
| `fieldNames` | Custom property mapping for option records. | `CascaderFieldNames` | - |
| `loadMore` | Lazily loads child options for a branch. | `CascaderLoader` | - |
| `virtualListProps` | Virtual list settings for long columns. | `ListVirtualListProps<CascaderOptionInfo> & { tabIndex?: number }` | - |

### CascaderPanel Slots

| Prop | Parameters / Type | Description |
| --- | --- | --- |
| `renderOption` | `(option: CascaderOptionInfo) => ReactNode` | Customizes option rendering inside panel columns. |
| `empty` | `ReactNode` | Custom empty node when no options are present. |

### CascaderPanel Events

| Callback | Parameters | Description |
| --- | --- | --- |
| `onValueChange` | `(value: CascaderModel) => void` | Emits updated selection values directly from the panel. |
| `onChange` | `(value: CascaderModel) => void` | Emits updated selection values directly from the panel. |

### CascaderPanel Methods

`ref` (`CascaderPanelInstance`, `HTMLDivElement`) forwards the standalone panel's root `div` element.

## Types

```ts
import {
  Cascader,
  CascaderPanel,
  type CascaderBaseValue,
  type CascaderEditMode,
  type CascaderEmits,
  type CascaderExpose,
  type CascaderFieldNames,
  type CascaderInstance,
  type CascaderLoader,
  type CascaderModel,
  type CascaderOption,
  type CascaderOptionInfo,
  type CascaderOptionsLoader,
  type CascaderPanelInstance,
  type CascaderPanelProps,
  type CascaderProps,
  type CascaderReadSlotProps,
  type CascaderSlots,
  type CascaderTagItem,
  type CascaderTriggerOptions,
  type CascaderValue,
} from '@cedar-design/ui-react'
```

```ts
export type CascaderPanelInstance = HTMLDivElement
export type CascaderValue = string | number | Record<string, unknown>
export type CascaderFieldNames = Partial<Record<"label"|"value"|"disabled"|"isLeaf"|"children"|"render"|"tagProps",string>>
export type CascaderEditMode = NonNullable<CascaderProps["editMode"]>
export type CascaderLoader = (option: CascaderOption, done: Done) => void
export type CascaderOptionsLoader = OptionsLoader<CascaderOption>
export type CascaderModel = CascaderValue | Choice[]
```

## CSS Variables

<!-- component-css-variables:start -->

Use these variables to customize the component. Defaults may vary by the selector condition shown. Each variable applies to the corresponding size, variant and interaction states.

<div class="token-reference-table" style="max-width: 100%; overflow-x: auto;">

| Variable                                             | Default / condition                    | Affected styles                              |
| ---------------------------------------------------- | -------------------------------------- | -------------------------------------------- |
| `--c-cascader-checkbox-background-color-hover`       | `var(--c-sys-color-fill-default)`                | `background-color`                           |
| `--c-cascader-font-item-size`                        | `var(--c-sys-font-size-md)`            | `font-size`                                  |
| `--c-cascader-item-background-color-active`          | `transparent`                          | `background`, `background-color`             |
| `--c-cascader-item-background-color-disabled`        | `transparent`                          | `background-color`                           |
| `--c-cascader-item-background-color-disabled-active` | `var(--c-sys-color-fill-subtle)`                | `background-color`                           |
| `--c-cascader-item-background-color-hover`           | `var(--c-sys-color-fill-subtle)`                | `background`, `background-color`             |
| `--c-cascader-item-check-color`                      | `var(--c-sys-color-action-primary)`    | `color`                                      |
| `--c-cascader-item-check-size`                       | `var(--c-sys-font-size-md)`            | `height`, `width`                            |
| `--c-cascader-item-icon-color`                       | `var(--c-sys-color-content-secondary)` | `color`                                      |
| `--c-cascader-item-text-color`                       | `var(--c-sys-color-content-primary)`   | `color`                                      |
| `--c-cascader-item-text-color-active`                | `var(--c-sys-color-action-primary)`    | `color`                                      |
| `--c-cascader-item-text-color-disabled`              | `var(--c-sys-color-content-disabled)`  | `color`                                      |
| `--c-cascader-item-text-color-disabled-active`       | `var(--c-sys-color-content-disabled)`  | `color`                                      |
| `--c-cascader-item-text-color-hover`                 | `var(--c-cascader-item-text-color)`    | `color`                                      |
| `--c-cascader-margin-checkbox-right`                 | `var(--c-sys-space-4)`                 | `margin-inline-end`                          |
| `--c-cascader-margin-item-icon-left`                 | `var(--c-sys-space-5)`                 | `margin-inline-start`                        |
| `--c-cascader-option-min-width`                      | `100px`                                | `min-width`                                  |
| `--c-cascader-padding-item-left`                     | `var(--c-sys-space-5)`                 | `padding-inline-end`, `padding-inline-start` |
| `--c-cascader-padding-item-right`                    | `var(--c-sys-space-5)`                 | `margin-inline-end`, `padding-inline-end`    |
| `--c-cascader-panel-column-max-height`               | `200px`                                | `max-height`                                 |
| `--c-cascader-panel-column-min-width`                | `120px`                                | `min-width`                                  |
| `--c-cascader-popup-border-radius`                   | `var(--c-sys-radius-md)`               | `border-radius`                              |
| `--c-cascader-popup-box-shadow`                      | `0 4px 10px rgba(0, 0, 0, 0.1)`        | `box-shadow`                                 |
| `--c-cascader-popup-border-color`                    | `var(--c-sys-color-fill-default)`                | `border`, `border-inline-end`, `border-top`  |
| `--c-cascader-popup-max-height`                      | `200px`                                | `height`                                     |
| `--c-cascader-popup-padding-vertical`                | `var(--c-sys-space-2)`                 | `padding`, `padding-block-end`               |
| `--c-cascader-size-item-height`                      | `36px`                                 | `height`, `line-height`                      |
| `--c-cascader-size-item-icon`                        | `12px`                                 | `height`, `width`                            |
| `--c-cascader-slide-margin`                          | `120px`                                | `margin-inline-start`                        |

</div>

Apply overrides to the rendered component root or the actual popup ancestor. For example, add the following class to that element and replace the value as needed:

```css
.component-theme {
  --c-cascader-font-item-size: var(--c-sys-font-size-md);
}
```

Explicit inline styles and props that write the same CSS property take precedence over stylesheet defaults. When rendered through a Portal, ordinary CSS variables inherit from the actual DOM mount location. When using ThemeProvider, follow its local-theme and popup configuration rules. Override the component variable directly for local styling; root-level aliases are not recalculated merely because a descendant system variable changes. Internal variables are not public APIs.

<!-- component-css-variables:end -->
