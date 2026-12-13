## TreeSelect API

Import `TreeSelect`, `TreeSelectProps`, `TreeSelectValue`, `TreeSelectLabelValue`, `TreeSelectInstance`, `TreeSelectTreeOptions`, `TreeSelectTriggerOptions`, `TreeSelectTriggerScope`, `TreeSelectNodeStatus`, and `TreeSelectReadScope` from `@cedar-design/ui-react/tree-select`. The component stylesheet is `@cedar-design/ui-react/tree-select/style`.

The virtual dropdown reveals the active row when opened, when virtualization is enabled, or when that row moves in the options. An update that preserves its position respects manual scrolling. The field exposes the active descendant (`aria-activedescendant`) while its row is mounted.

Disabling an enclosing native `fieldset` closes the direct menu, including a menu mounted outside it. In both direct and popup editing, disabling the `fieldset` aborts root data requests and prevents new ones, including calls to `refresh()`. An uncontrolled menu can be opened again after the `fieldset` is re-enabled, and the first `legend` remains interactive.

### Value Model and Tree Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `value` | `TreeSelectValue` | `-` | Controlled selection (single key, key array, or `{ value, label }` object/array); changing a controlled value to `undefined` clears the selection and returns to local ownership. |
| `defaultValue` | `TreeSelectValue` | `-` | Initial selection in uncontrolled mode. |
| `data` | `readonly TreeNodeData[] \| OptionsLoader<TreeNodeData>` | `[]` | Tree node array or an async root loader `(query, { signal })` (supports server-side filtering). |
| `fieldNames` | `TreeFieldNames` | `{}` | Map application fields for `value`, `label`, `children`, `disabled`, `isLeaf`, and checkbox/icon fields. |
| `loadMore` | `(node: TreeNodeData) => Promise<void>` | `-` | Load descendants asynchronously; keyboard actions leave the branch's expansion state unchanged while its children load, navigation can continue after a successful load, and successful branch loads refresh local matches (including when the loader mutates the existing node record). |
| `multiple` | `boolean` | `false` | Enable multiple node selection. |
| `treeCheckable` | `boolean` | `false` | Enable multiple selection with tree checkboxes. |
| `treeCheckStrictly` | `boolean` | `false` | Treat parent and child checkboxes independently without cascade propagation. |
| `treeCheckedStrategy` | `'all' \| 'parent' \| 'child'` | `'all'` | Strategy for reporting checked keys. |
| `selectable` | `SelectableType \| 'leaf'` | `true` | Restrict selectable nodes; pass `'leaf'` to select leaves only (clicking parent branches toggles expansion), or supply a boolean or predicate. |
| `labelInValue` | `boolean` | `false` | Represent selected items as `{ value, label }` objects (`TreeSelectLabelValue`). |
| `fallbackOption` | `boolean \| ((key: TreeNodeValue) => TreeNodeData)` | `true` | Display a fallback label or synthesized `TreeNodeData` when a selected value is missing from the candidate tree. |
| `treeProps` | `TreeSelectTreeOptions` | `-` | Optional nested `Tree` settings such as `showLine`, expansion, and `virtualListProps`; the top-level `TreeSelect` owns candidates, size, selection, and selection events. |
| `size` | `'xs' \| 'sm' \| 'md' \| 'lg' \| 'xl'` | `'md'` | Control and tree size (inherits from form context when omitted). |

### Search, Dropdown, and Field Editing Props

**Clear search** in the popup editor resets the query and focuses the search input while preserving selected nodes; remote data reloads with the empty query.

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `filterable` | `boolean` | `false` (`true` when `multiple`) | Enable search input filtering. |
| `inputValue` | `string` | `-` | Controlled search query string. |
| `defaultInputValue` | `string` | `''` | Initial search query in uncontrolled mode. |
| `retainInputValue` | `boolean` | `false` | Keep the search query after selection or when closing/reopening a popup; by default, selection or an actual popup close clears the query. In direct mode, a list reopened by `onInputValueChange` after selection stays open with its own query. |
| `searchFields` | `readonly ('label' \| 'value')[]` | `['label']` | Node fields matched by default local filtering. |
| `caseSensitive` | `boolean` | `false` | Perform case-sensitive default local search matching. |
| `filterTreeNode` | `(query: string, node: TreeNodeData) => boolean` | `-` | Custom predicate for local tree node filtering. |
| `disableFilter` | `boolean` | `false` | Disable client-side filtering (disabled automatically for remote root loaders unless `filterTreeNode` is provided). |
| `open` | `boolean` | `-` | Controlled dropdown or popup editor visibility. In direct mode, dismissing the menu immediately disables selection, checking, and expansion from its old tree; if the owner keeps a controlled menu open, later interactions work normally. |
| `defaultOpen` | `boolean` | `false` | Initial open state in uncontrolled mode. |
| `openTriggerTarget` | `'field' \| 'icon'` | `'field'` | Element region that opens the dropdown or popup editor on click. |
| `popupContainer` | `string \| HTMLElement \| false` | `-` | Mounting container set at the top level, or `false` for inline mounting. |
| `triggerProps` | `TreeSelectTriggerOptions` | `-` | Nested presentation and positioning options forwarded to `Trigger` in direct mode. |
| `dropdownClassName` | `string \| string[]` | `-` | Custom class name(s) applied to the dropdown panel. |
| `dropdownStyle` | `CSSProperties` | `-` | Custom inline style applied to the dropdown panel. |
| `scrollbar` | `boolean \| ListScrollbarProps` | `true` | Wrap the dropdown tree in `Scrollbar` or configure scrollbar props. |
| `showHeaderOnEmpty` | `boolean` | `false` | Keep `header` visible when there are no matching nodes. |
| `showFooterOnEmpty` | `boolean` | `false` | Keep `footer` visible when there are no matching nodes. |
| `placeholder` | `string` | `-` | Placeholder shown when no selection is present. |
| `variant` | `'filled' \| 'outline' \| 'standard'` | `'outline'` | Field surface variant; inherits `InputGroup` when omitted and falls back to `'outline'`. |
| `maxTagCount` | `number` | `-` | Maximum number of selected tags rendered before collapsing remaining items into a `+N` tag. |
| `loading` | `boolean` | `false` | Display loading state (combined with remote root loader activity). |
| `loadingMode` | `'default' \| 'line'` | `'default'` | Loading indicator display style. |
| `error` | `boolean` | `-` | Display validation error state (inherits from form context when omitted). |
| `status` | `SemanticStatus` | `undefined` | Semantic status color; inherits FormItem / Form when omitted and preserves default appearance |
| `disabled` | `boolean` | `-` | Disable interaction (inherits from form context when omitted). |
| `readOnly` | `boolean` | `-` | Make the field read-only (inherits from form context when omitted). |
| `readPretty` | `boolean` | `-` | Render the read-only presentation view (inherits from form context when omitted). |
| `clearable` | `boolean` | `false` | Show a clear button when removable selections exist. |
| `emptyValue` | `TreeSelectValue \| (() => TreeSelectValue \| undefined)` | `-` | Value committed when clearing. In direct editing, the current clear is cancelled if a function `emptyValue` synchronously replaces the selection, disables the field, or removes it. |
| `emptyValues` | `readonly unknown[]` | `[undefined, null, '']` | Values treated as empty for selection filtering and form state. |
| `emptyText` | `string` | `'-'` | Fallback text displayed in `readPretty` mode when empty. |
| `editMode` | `'direct' \| 'click' \| 'dblclick'` | `'direct'` | Editing mode: defaults to an anchored dropdown tree (`'direct'`); use `'click'` or `'dblclick'` for delayed popup editing where removing tags and selecting tree nodes update the same draft. |
| `needConfirm` | `boolean` | `!!multiple` | Require explicit confirmation in delayed popup editing (defaults to `true` for multiple selection and `false` for single selection). |
| `beforeCommit` | `CommitGuard<TreeSelectValue \| undefined>` | `-` | Commit guard for delayed popup editing; rejecting a draft blocks submission and restores rejected immediate selections. |

### Render Props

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

### Event Callbacks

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

### Instance Methods

Access `TreeSelectInstance` (aliased as `TreeSelectExpose`) via `ref`:

| Method | Signature | Description |
| --- | --- | --- |
| `focus` | `() => void` | Focus the field (or request opening/focusing the popup editor in delayed editing modes). |
| `blur` | `() => void` | Blur the field or active popup editor. |
| `refresh` | `() => Promise<void>` | Asynchronously reload root candidate data (resolves immediately without starting a request while disabled by a `fieldset`). |
