## API

Import `TreeSelect`, `TreeSelectProps`, `TreeSelectValue`, `TreeSelectLabelValue`, `TreeSelectInstance`, `TreeSelectTreeOptions`, `TreeSelectTriggerOptions`, `TreeSelectTriggerScope`, `TreeSelectNodeStatus`, and `TreeSelectReadSlotProps` from `@cedar-design/ui-react/tree-select`. The component stylesheet is `@cedar-design/ui-react/tree-select/style`.

The virtual dropdown reveals the active row when opened, when virtualization is enabled, or when that row moves in the options. An update that preserves its position respects manual scrolling. The field exposes the active descendant (`aria-activedescendant`) while its row is mounted.

Disabling an enclosing native `fieldset` closes the direct menu, including a menu mounted outside it. In both direct and popup editing, disabling the `fieldset` aborts root data requests and prevents new ones, including calls to `refresh()`. An uncontrolled menu can be opened again after the `fieldset` is re-enabled, and the first `legend` remains interactive.

### TreeSelect Props

| Prop | Description | Type | Default |
| --- | --- | --- | --- |
| `value` | Controlled selection (single key, key array, or `{ value, label }` object/array); changing a controlled value to `undefined` clears the selection and returns to local ownership. | `TreeSelectValue` | `-` |
| `defaultValue` | Initial selection in uncontrolled mode. | `TreeSelectValue` | `-` |
| `data` | Tree node array or an async root loader `(query, { signal })` (supports server-side filtering). | `readonly TreeNodeData[] \| OptionsLoader<TreeNodeData>` | `[]` |
| `fieldNames` | Map application fields for `value`, `label`, `children`, `disabled`, `isLeaf`, and checkbox/icon fields. | `TreeFieldNames` | `{}` |
| `loadMore` | Load descendants asynchronously; keyboard actions leave the branch's expansion state unchanged while its children load, navigation can continue after a successful load, and successful branch loads refresh local matches (including when the loader mutates the existing node record). | `(node: TreeNodeData) => Promise<void>` | `-` |
| `multiple` | Enable multiple node selection. | `boolean` | `false` |
| `treeCheckable` | Enable multiple selection with tree checkboxes. | `boolean` | `false` |
| `treeCheckStrictly` | Treat parent and child checkboxes independently without cascade propagation. | `boolean` | `false` |
| `treeCheckedStrategy` | Strategy for reporting checked keys. | `'all' \| 'parent' \| 'child'` | `'all'` |
| `selectable` | Restrict selectable nodes; pass `'leaf'` to select leaves only (clicking parent branches toggles expansion), or supply a boolean or predicate. | `TreeSelectableType \| 'leaf'` | `true` |
| `labelInValue` | Represent selected items as `{ value, label }` objects (`TreeSelectLabelValue`). | `boolean` | `false` |
| `fallbackOption` | Display a fallback label or synthesized `TreeNodeData` when a selected value is missing from the candidate tree. | `boolean \| ((key: TreeNodeValue) => TreeNodeData)` | `true` |
| `treeProps` | Optional nested `Tree` settings such as `showLine`, expansion, and `virtualListProps`; the top-level `TreeSelect` owns candidates, size, selection, and selection events. | `TreeSelectTreeOptions` | `-` |
| `size` | Control and tree size (inherits from form context when omitted). | `'xs' \| 'sm' \| 'md' \| 'lg' \| 'xl'` | `'md'` |

**Clear search** in the popup editor resets the query and focuses the search input while preserving selected nodes; remote data reloads with the empty query.

| Prop | Description | Type | Default |
| --- | --- | --- | --- |
| `filterable` | Enable search input filtering. | `boolean` | `false` (`true` when `multiple`) |
| `inputValue` | Controlled search query string. | `string` | `-` |
| `defaultInputValue` | Initial search query in uncontrolled mode. | `string` | `''` |
| `retainInputValue` | Keep the search query after selection or when closing/reopening a popup; by default, selection or an actual popup close clears the query. In direct mode, a list reopened by `onInputValueChange` after selection stays open with its own query. | `boolean` | `false` |
| `searchFields` | Node fields matched by default local filtering. | `readonly ('label' \| 'value')[]` | `['label']` |
| `caseSensitive` | Perform case-sensitive default local search matching. | `boolean` | `false` |
| `filterTreeNode` | Custom predicate for local tree node filtering. | `(query: string, node: TreeNodeData) => boolean` | `-` |
| `disableFilter` | Disable client-side filtering (disabled automatically for remote root loaders unless `filterTreeNode` is provided). | `boolean` | `false` |
| `open` | Controlled dropdown or popup editor visibility. In direct mode, dismissing the menu immediately disables selection, checking, and expansion from its old tree; if the owner keeps a controlled menu open, later interactions work normally. | `boolean` | `-` |
| `defaultOpen` | Initial open state in uncontrolled mode. | `boolean` | `false` |
| `openTriggerTarget` | Element region that opens the dropdown or popup editor on click. | `'field' \| 'icon'` | `'field'` |
| `popupContainer` | Mounting container set at the top level, or `false` for inline mounting. | `string \| HTMLElement \| false` | `-` |
| `triggerProps` | Nested presentation and positioning options forwarded to `Trigger` in direct mode. | `TreeSelectTriggerOptions` | `-` |
| `dropdownClassName` | Custom class name(s) applied to the dropdown panel. | `string \| string[]` | `-` |
| `dropdownStyle` | Custom inline style applied to the dropdown panel. | `CSSProperties` | `-` |
| `scrollbar` | Wrap the dropdown tree in `Scrollbar` or configure scrollbar props. | `boolean \| ListScrollbarProps` | `true` |
| `showHeaderOnEmpty` | Keep `header` visible when there are no matching nodes. | `boolean` | `false` |
| `showFooterOnEmpty` | Keep `footer` visible when there are no matching nodes. | `boolean` | `false` |
| `placeholder` | Placeholder shown when no selection is present. | `string` | `-` |
| `variant` | Field surface variant; inherits `InputGroup` when omitted and falls back to `'outline'`. | `'filled' \| 'outline' \| 'standard'` | `'outline'` |
| `maxTagCount` | Maximum number of selected tags rendered before collapsing remaining items into a `+N` tag. | `number` | `-` |
| `loading` | Display loading state (combined with remote root loader activity). | `boolean` | `false` |
| `loadingMode` | Loading indicator display style. | `'default' \| 'line'` | `'default'` |
| `status` | Semantic status color; inherits FormItem / Form when omitted and preserves default appearance | `SemanticStatus`<br>`'default' \| 'primary' \| 'secondary' \| 'tertiary' \| 'info' \| 'success' \| 'warning' \| 'danger'` | `undefined` |
| `disabled` | Disable interaction (inherits from form context when omitted). | `boolean` | `-` |
| `readOnly` | Make the field read-only (inherits from form context when omitted). | `boolean` | `-` |
| `readPretty` | Render the read-only presentation view (inherits from form context when omitted). | `boolean` | `-` |
| `clearable` | Show a clear button when removable selections exist. | `boolean` | `false` |
| `emptyValue` | Value committed when clearing. In direct editing, the current clear is cancelled if a function `emptyValue` synchronously replaces the selection, disables the field, or removes it. | `TreeSelectValue \| (() => TreeSelectValue \| undefined)` | `-` |
| `emptyValues` | Values treated as empty for selection filtering and form state. | `readonly unknown[]` | `[undefined, null, '']` |
| `emptyText` | Fallback text displayed in `readPretty` mode when empty. | `string` | `'-'` |
| `editMode` | Editing mode: defaults to an anchored dropdown tree (`'direct'`); use `'click'` or `'dblclick'` for delayed popup editing where removing tags and selecting tree nodes update the same draft. | `'direct' \| 'click' \| 'dblclick'` | `'direct'` |
| `needConfirm` | Require explicit confirmation in delayed popup editing (defaults to `true` for multiple selection and `false` for single selection). | `boolean` | `!!multiple` |
| `beforeCommit` | Commit guard for delayed popup editing; rejecting a draft blocks submission and restores rejected immediate selections. | `CommitGuard<TreeSelectValue \| undefined>` | `-` |

### TreeSelect Slots

| Prop | Parameters / Type | Description |
| --- | --- | --- |
| `prefix` | `ReactNode` | Leading prefix node inside the field control. |
| `suffix` | `ReactNode` | Trailing suffix node inside the field control. |
| `loadingIcon` | `ReactNode` | Custom loading indicator icon in the field control. |
| `header` | `ReactNode` | Header content rendered above the dropdown tree. |
| `footer` | `ReactNode` | Footer content rendered below the dropdown tree. |
| `empty` | `ReactNode` | Custom empty state content when no tree nodes match. |
| `renderLoader` | `() => ReactNode` | Custom loader content rendered inside the dropdown while `loading` is active. |
| `renderClearIcon` | `(scope: InputClearIconScope) => ReactNode` | Custom renderer for the field clear button. |
| `renderArrowIcon` | `(scope: { focus: boolean; menuOpen: boolean }) => ReactNode` | Custom dropdown arrow indicator. |
| `renderSearchIcon` | `() => ReactNode` | Custom search icon shown when a filterable dropdown is open. |
| `renderSelected` | `() => ReactNode` | Custom renderer replacing the entire selected value display inside the control. |
| `renderLabel` | `(item: TreeSelectLabelValue) => ReactNode` | Custom label renderer for an individual selected item or tag. |
| `renderTreeLabel` | `(node: TreeNodeData, status: TreeSelectNodeStatus) => ReactNode` | Custom tree row label renderer (falls back to the node's default `label` when returning `null` or `undefined`). |
| `renderTreeExtra` | `(node: TreeNodeData, status: TreeSelectNodeStatus) => ReactNode` | Trailing content rendered next to a tree node label; actions next to the label can be clicked independently of node selection. |
| `renderTrigger` | `(scope: TreeSelectTriggerScope) => ReactElement` | Custom trigger element renderer; spread the supplied `scope.triggerProps` onto the focusable trigger element. |
| `renderRead` | `(scope: { value: TreeSelectValue \| undefined; text: string }) => ReactNode` | Custom renderer for the `readPretty` view. |

### TreeSelect Events

| Callback | Parameters | Description |
| --- | --- | --- |
| `onValueChange` | `(value: TreeSelectValue \| undefined) => void` | Fired when a selection value is committed. |
| `onChange` | `(value: TreeSelectValue \| undefined) => void` | Fired when a selection value is committed (called right after `onValueChange`). |
| `onInputValueChange` | `(query: string) => void` | Fired whenever the search query string updates. |
| `onSearch` | `(query: string) => void` | Fired when user input initiates a search query. |
| `onOpenChange` | `(open: boolean) => void` | Fired when dropdown or popup editor visibility changes are requested. |
| `onClear` | `() => void` | Fired when clearing the selection completes. |
| `onLoadError` | `(error: unknown, node?: TreeNodeData) => void` | Reports root loader or descendant `loadMore` errors; descendant errors include the target `node`. |
| `onKeyDown` | `KeyboardEventHandler<HTMLInputElement>` | Handles keys from the standard input. If `Enter` removes or disables the active node or reopens the tree, pressing `Enter` again selects from the current nodes; a node updated under the same key uses the latest record. |
| `onBlur` | `FocusEventHandler<HTMLInputElement>` | Fired when the internal combobox input blurs. |

### TreeSelect Methods

Access `TreeSelectInstance` (aliased as `TreeSelectExpose`) via `ref`:

| Method | Signature | Description |
| --- | --- | --- |
| `focus` | `() => void` | Focus the field (or request opening/focusing the popup editor in delayed editing modes). |
| `blur` | `() => void` | Blur the field or active popup editor. |
| `refresh` | `() => Promise<void>` | Asynchronously reload root candidate data (resolves immediately without starting a request while disabled by a `fieldset`). |

## Types

```ts
import {
  TreeSelect,
  type TreeSelectEmits,
  type TreeSelectExpose,
  type TreeSelectInstance,
  type TreeSelectLabelValue,
  type TreeSelectNodeStatus,
  type TreeSelectProps,
  type TreeSelectReadSlotProps,
  type TreeSelectSlots,
  type TreeSelectTreeOptions,
  type TreeSelectTriggerOptions,
  type TreeSelectTriggerScope,
  type TreeSelectValue,
  type TreeSelectVariant,
} from '@cedar-design/ui-react'
```

```ts
export type TreeSelectReadSlotProps = Parameters<NonNullable<import("./TreeSelect").TreeSelectProps["renderRead"]>>[0]
export type TreeSelectVariant = (typeof treeSelectVariants)[number]
export type TreeSelectValue = null | TreeNodeValue | TreeNodeValue[] | TreeSelectLabelValue | TreeSelectLabelValue[]
```

## CSS Variables

<!-- component-css-variables:start -->

Use these variables to customize the component. Defaults may vary by the selector condition shown. Each variable applies to the corresponding size, variant and interaction states.

<div class="token-reference-table" style="max-width: 100%; overflow-x: auto;">

| Variable                                         | Default / condition                          | Affected styles                                       |
| ------------------------------------------------ | -------------------------------------------- | ----------------------------------------------------- |
| `--c-tree-select-highlight-font-weight`          | `var(--c-sys-font-weight-medium)`            | `font-weight`                                         |
| `--c-tree-select-option-background-color-active` | `var(--c-sys-color-fill-subtle)`                      | `background`                                          |
| `--c-tree-select-option-border-radius`           | `var(--c-select-popup-option-border-radius)` | `border-radius`                                       |
| `--c-tree-select-popup-padding-left`             | `var(--c-select-popup-padding-horizontal)`   | `padding-inline-start`                                |
| `--c-tree-select-popup-padding-right`            | `var(--c-select-popup-padding-horizontal)`   | `padding-inline-end`                                  |
| `--c-tree-select-popup-padding-vertical`         | `var(--c-select-popup-padding-vertical)`     | `padding`, `padding-block-end`, `padding-block-start` |

</div>

Apply overrides to the rendered component root or the actual popup ancestor. For example, add the following class to that element and replace the value as needed:

```css
.component-theme {
  --c-tree-select-option-background-color-active: var(--c-sys-color-fill-subtle);
}
```

Explicit inline styles and props that write the same CSS property take precedence over stylesheet defaults. When rendered through a Portal, ordinary CSS variables inherit from the actual DOM mount location. When using ThemeProvider, follow its local-theme and popup configuration rules. Override the component variable directly for local styling; root-level aliases are not recalculated merely because a descendant system variable changes. Internal variables are not public APIs.

<!-- component-css-variables:end -->
