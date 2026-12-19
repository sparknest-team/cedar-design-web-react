## API

Import `Tree` and public types (`TreeProps`, `TreeInstance`, `TreeNodeData`, `TreeFieldNames`, `TreeNodeStatus`, `TreeNodeValue`, `TreeFilterNode`, `TreeLoadMore`, `TreeSelectableType`, `TreeCheckableType`, `TreeCheckedStrategy`, `TreeDropPosition`) from `@cedar-design/ui-react/tree`. Load `@cedar-design/ui-react/tree/style` for on-demand styles.

`Activity` suspension retires pending node loads and ignores retained expand actions until the tree is visible again. After restoration, a new expansion can load the node. Late failures from a retired load do not report an error for the restored tree.

The root container also accepts native `HTMLAttributes<HTMLDivElement>` attributes.

### Tree Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `data` | `readonly TreeNodeData[]` | `[]` | Nested tree node records; give each node a stable string or number identity (`TreeNodeValue`). Update `data` when adding lazy-loaded children. |
| `fieldNames` | `TreeFieldNames` | `{}` | Optional field name mappings for `value`, `label`, `children`, `disabled`, `isLeaf`, `disableCheckbox`, `checkable`, and `icon`. |
| `size` | `'xs' \| 'sm' \| 'md' \| 'lg' \| 'xl'` | `'md'` | Node size (`ComponentSize`). |
| `showLine` | `boolean` | `false` | Render connecting hierarchy lines. |
| `blockNode` | `boolean` | `false` | Expand node title areas to fill the full row width. |
| `animation` | `boolean` | `true` | Enable branch expansion and collapse transitions. |
| `virtualListProps` | `Omit<ListVirtualListProps, 'itemKey'>` | `-` | Virtual scrolling options; item identity (`itemKey`) is managed internally by the tree. |
| `loadMore` | `(node: TreeNodeData) => Promise<void>` | `-` | Asynchronously load children for a non-leaf node (`TreeLoadMore`); leaf status is determined by `isLeaf` when `loadMore` is supplied. |
| `searchValue` | `string` | `''` | Active search query matched case-insensitively against node labels (retaining ancestor paths). |
| `filterTreeNode` | `(node: TreeNodeData) => boolean` | `-` | Predicate for filtering visible nodes (`TreeFilterNode`), retaining matching nodes and their ancestors. |
| `selectable` | `boolean \| ((node: TreeNodeData, info: { level: number; isLeaf: boolean }) => boolean)` | `true` | Enable node selection globally or via a per-node predicate (`TreeSelectableType`). |
| `multiple` | `boolean` | `false` | Allow selecting multiple nodes. |
| `selectedValues` | `TreeNodeValue[]` | `-` | Controlled selected node keys. |
| `defaultSelectedValues` | `TreeNodeValue[]` | `[]` | Initial selected node keys in uncontrolled mode. |
| `disableSelectActionOnly` | `boolean` | `false` | Retain normal node styling when `selectable` is disabled on a node. |
| `actionOnNodeClick` | `'expand'` | `-` | Set `'expand'` to toggle a branch when clicking its node row. |
| `checkable` | `boolean \| ((node: TreeNodeData, info: { level: number; isLeaf: boolean }) => boolean)` | `false` | Render checkboxes globally or via a per-node predicate (`TreeCheckableType`). |
| `checkedValues` | `TreeNodeValue[]` | `-` | Controlled checked node keys. |
| `defaultCheckedValues` | `TreeNodeValue[]` | `[]` | Initial checked node keys in uncontrolled mode. |
| `halfCheckedValues` | `TreeNodeValue[]` | `-` | Controlled half-checked node keys when `checkStrictly` is `true`. |
| `checkStrictly` | `boolean` | `false` | Check parent and child nodes independently without cascade propagation. |
| `onlyCheckLeaf` | `boolean` | `false` | Derive initial or synchronized parent check states from leaf nodes only. |
| `checkedStrategy` | `'all' \| 'parent' \| 'child'` | `'all'` | Strategy for reported checked keys (`TreeCheckedStrategy`): `'all'`, `'parent'`, or `'child'`. |
| `expandedValues` | `TreeNodeValue[]` | `-` | Controlled expanded node keys. |
| `defaultExpandedValues` | `TreeNodeValue[]` | `-` | Initial expanded node keys in uncontrolled mode. |
| `defaultExpandAll` | `boolean` | `true` | Expand all branches with child nodes during initialization when `defaultExpandedValues` is omitted. |
| `defaultExpandSelected` | `boolean` | `false` | Expand ancestor paths of initially selected nodes when `defaultExpandAll` is `false`. |
| `defaultExpandChecked` | `boolean` | `false` | Expand ancestor paths of initially checked nodes when `defaultExpandAll` is `false`. |
| `autoExpandParent` | `boolean` | `true` | Automatically expand ancestor paths of `defaultExpandedValues` during initialization. |
| `draggable` | `boolean` | `false` | Enable drag-and-drop on tree nodes (can be overridden per node via `TreeNodeData.draggable`). |
| `allowDrop` | `(target: { dropNode: TreeNodeData; dropPosition: TreeDropPosition }) => boolean` | `-` | Validate candidate drops; `dropPosition` values `-1`, `0`, and `1` mean before, inside, and after `dropNode`. Replacing the source or target node synchronously during `allowDrop` cancels that drop. |

### Tree Render Props

| Prop | Parameters / Type | Description |
| --- | --- | --- |
| `renderLabel` | `(node: TreeNodeData, status: TreeNodeStatus) => ReactNode` | Customize node label content. |
| `renderExtra` | `(node: TreeNodeData, status: TreeNodeStatus) => ReactNode` | Render trailing content next to the node label; trailing actions can be clicked independently of node selection. |
| `renderIcon` | `(scope: TreeNodeStatus & { node: TreeNodeData }) => ReactNode` | Customize the node icon (a per-node `TreeNodeData.icon` takes precedence). |
| `renderSwitcherIcon` | `(node: TreeNodeData, status: TreeNodeStatus) => ReactNode` | Customize the branch expander icon. |
| `renderLoadingIcon` | `(node: TreeNodeData, status: TreeNodeStatus) => ReactNode` | Customize the loading indicator shown in the switcher slot while `loadMore` is pending. |
| `renderDragIcon` | `(scope: TreeNodeStatus & { node: TreeNodeData }) => ReactNode` | Customize the drag handle icon on draggable nodes (a per-node `TreeNodeData.dragIcon` takes precedence). |

### Tree Event Callbacks

| Callback | Parameters | Description |
| --- | --- | --- |
| `onSelect` | `(keys: TreeNodeValue[], info: { selected?: boolean; node?: TreeNodeData; selectedNodes: TreeNodeData[]; e?: Event }) => void` | Fired when node selection changes, reporting selected keys and original node records. |
| `onCheck` | `(keys: TreeNodeValue[], info: { checked?: boolean; node?: TreeNodeData; checkedNodes: TreeNodeData[]; halfCheckedValues: TreeNodeValue[]; halfCheckedNodes: TreeNodeData[]; e?: Event }) => void` | Fired when checkbox state changes, reporting keys filtered by `checkedStrategy` alongside half-checked keys and nodes. |
| `onExpand` | `(keys: TreeNodeValue[], info: { expanded?: boolean; node?: TreeNodeData; expandedNodes: TreeNodeData[]; e?: Event }) => void` | Fired when branches expand or collapse. |
| `onLoadError` | `(error: unknown, node: TreeNodeData) => void` | Fired when `loadMore` rejects, reporting the error with the original `node`. |
| `onDrop` | `(info: { e: DragEvent; dragNode: TreeNodeData; dropNode: TreeNodeData; dropPosition: TreeDropPosition }) => void` | Fired on an accepted drop with the native event, dragged node, target node, and position (`-1` before, `0` inside, `1` after); each drag accepts at most one drop. |
| `onDragStart` | `(e: DragEvent, node: TreeNodeData) => void` | Fired when dragging starts on a node. |
| `onDragOver` | `(e: DragEvent, node: TreeNodeData) => void` | Fired while dragging over a node. |
| `onDragLeave` | `(e: DragEvent, node: TreeNodeData) => void` | Fired when dragging leaves a node. |
| `onDragEnd` | `(e: DragEvent, node: TreeNodeData) => void` | Fired when a drag gesture ends. |

### Tree Instance Methods

Access `TreeInstance` via `ref`. In controlled mode, imperative mutation methods invoke the corresponding callbacks so controlled owners can accept the resulting payload:

| Method | Signature | Description |
| --- | --- | --- |
| `scrollIntoView` | `(options: Omit<ListScrollOptions, 'key'> & { value?: TreeNodeValue }) => void` | Scroll a virtualized tree to a node by `value` using list alignment options. |
| `checkNode` | `(keys: TreeNodeValue \| TreeNodeValue[], checked?: boolean, onlyCheckLeaf?: boolean) => void` | Request checking or unchecking specific node keys (`checked` defaults to `true`). |
| `checkAll` | `(checked?: boolean) => void` | Request checking or unchecking all checkable nodes (`checked` defaults to `true`). |
| `selectNode` | `(keys: TreeNodeValue \| TreeNodeValue[], selected?: boolean) => void` | Request selecting or deselecting specific selectable node keys (`selected` defaults to `true`). |
| `selectAll` | `(selected?: boolean) => void` | Request selecting or deselecting all selectable nodes (selects the first selectable node in single-select mode; `selected` defaults to `true`). |
| `expandNode` | `(keys: TreeNodeValue \| TreeNodeValue[], expanded?: boolean) => void` | Request expanding or collapsing specific branches (`expanded` defaults to `true`); opens only branches whose child data array is already available (use a branch's expander to trigger `loadMore`). |
| `expandAll` | `(expanded?: boolean) => void` | Request expanding or collapsing all branches whose child data is already available (`expanded` defaults to `true`). |
| `getCheckedNodes` | `(options?: { checkedStrategy?: TreeCheckedStrategy; includeHalfChecked?: boolean }) => TreeNodeData[]` | Read checked original `TreeNodeData` records, optionally overriding `checkedStrategy` or appending half-checked nodes. |
| `getHalfCheckedNodes` | `() => TreeNodeData[]` | Read half-checked original `TreeNodeData` records. |
| `getSelectedNodes` | `() => TreeNodeData[]` | Read selected original `TreeNodeData` records. |
| `getExpandedNodes` | `() => TreeNodeData[]` | Read expanded original `TreeNodeData` records. |

### TreeNodeData Props

`TreeNodeData` also allows arbitrary custom fields (mapped via `fieldNames`):

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `value` | `string \| number` | `-` | Unique node key (`TreeNodeValue`). |
| `label` | `string` | `-` | Display text of the node. |
| `children` | `readonly TreeNodeData[]` | `-` | Nested child node records. |
| `disabled` | `boolean` | `false` | Disable all interactions on this node. |
| `isLeaf` | `boolean` | `-` | Mark whether the node is a leaf when lazy loading with `loadMore`. |
| `selectable` | `boolean` | `-` | Per-node override for selection support. |
| `checkable` | `boolean` | `-` | Per-node override for checkbox visibility. |
| `disableCheckbox` | `boolean` | `false` | Disable checkbox interaction on this node independently. |
| `draggable` | `boolean` | `-` | Per-node override for drag and drop participation. |

### TreeNodeData Render Props

Per-node renderers receive `TreeNodeStatus` (`{ loading, checked, selected, indeterminate, expanded, isLeaf }`):

| Prop | Parameters / Type | Description |
| --- | --- | --- |
| `icon` | `(status: TreeNodeStatus) => ReactNode` | Custom prefix icon renderer for this node. |
| `switcherIcon` | `(status: TreeNodeStatus) => ReactNode` | Custom branch expander icon renderer for this node. |
| `loadingIcon` | `(status: TreeNodeStatus) => ReactNode` | Custom loading icon renderer for this node while `loadMore` is running. |
| `dragIcon` | `(status: TreeNodeStatus) => ReactNode` | Custom drag handle icon renderer for this node. |
