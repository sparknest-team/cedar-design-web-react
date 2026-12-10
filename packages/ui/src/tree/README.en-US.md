# Tree

The horizontal arrow keys follow the reading direction of the focused control. In a portal with no explicit DOM direction, they follow ConfigProvider. In RTL, Left expands a branch or enters its first child, and Right collapses it or returns to its parent.

Import Tree from `@cedar-design/ui-react/tree` and its styles from `@cedar-design/ui-react/tree/style`. Each node has a unique `value`, a display `label`, and optional `children`. Use `fieldNames` to map records with different field names. Numeric and string identifiers are distinct.

- Control selection and expansion with `selectedValues` and `expandedValues`. The `onSelect` and `onExpand` callbacks receive the proposed values and original records. Use `defaultSelectedValues` and `defaultExpandedValues` for initial state.
- Enable `multiple` to toggle individual selections. In single selection mode, choosing the same node keeps it selected. Keyboard navigation skips disabled nodes.
- Use `defaultExpandSelected` to reveal initially selected nodes. Search labels with `searchValue` and apply additional criteria with `filterTreeNode`. Matching nodes retain their ancestors and respect the current expansion state.
- Tab focuses the tree. Up and Down move between nodes, and Home and End move to the first and last. Right expands or enters a branch, and Left collapses or returns to a parent. These directions reverse in RTL. Enter or Space selects the active node.

Give the tree an accessible name with `aria-label` or `aria-labelledby`. The ref exposes `getSelectedNodes()`, `getExpandedNodes()`, `selectNode()`, `expandNode()`, `selectAll()` and `expandAll()`.

## Checking nodes

Enable `checkable` to check a node with its checkbox or by pressing Space on the active item. Checking a parent checks its eligible descendants. A partially checked branch shows a mixed state. Disabled checkboxes stop propagation between branches. Enter still selects the active node.

Use `checkedValues` and `onCheck` to control the checked state. Set `checkedStrategy` to return all checked nodes (all), the highest checked nodes (parent), or checked leaves (child). The callback also includes original records and partially checked nodes. Enable `checkStrictly` to check nodes independently and use `halfCheckedValues` to control their mixed state. The ref provides `checkNode()`, `checkAll()`, `getCheckedNodes()` and `getHalfCheckedNodes()`.

## Loading branches on demand

Pass `loadMore(node)` to load children when a user opens an empty branch. Populate that record's `children` before the promise resolves. Mark terminal nodes with `isLeaf: true` or map a different field using `fieldNames.isLeaf`. A pending node exposes its busy state and repeated requests are coalesced. On failure, `onLoadError(error, node)` receives the error and original node. Open the branch again to retry. Replacing the node object or loader invalidates the old request.

Set `virtualListProps.height` to enable a scrollable window. Use `estimatedSize` for the estimated row height and `buffer` for the number of extra rows on each side. Call `scrollIntoView({ value, align: "top" })` on the ref to reach an expanded, matching node, or pass its zero-based `index`. Alignment supports `top`, `bottom` and `auto`.

Enable `draggable` to drag node titles. Individual nodes can override this setting. The top quarter, middle area and bottom quarter of the target correspond to positions -1, 0 and 1. Use `allowDrop({ dropNode, dropPosition })` to restrict targets and update the data order in `onDrop({ dragNode, dropNode, dropPosition, e })`. Drag callbacks receive the original records. Use `renderDragIcon` to customize the handle using the record and its expansion, selection, checked and loading states.

Branches with children start expanded. To reveal just the initially selected branches, set `defaultExpandAll={false}` and `defaultExpandSelected`. Enable `showLine` to draw branch connectors, plus/minus switches and leaf icons. Titles use their content width by default. Set `blockNode` to fill the remaining row width.

Regular trees animate expansion and collapse to the measured branch height. Set `animation={false}` or enable the system preference for reduced motion to switch immediately. Collapsing descendants leave keyboard and accessibility navigation as soon as collapse begins. The virtual list currently updates its visible rows immediately.

## Complete examples

- [Department directory](__demos__/TreeDemo.en-US.tsx)
- [Reorder a release checklist](__demos__/TreeDragDemo.en-US.tsx)
- [Load teams on demand](__demos__/TreeLoadDemo.en-US.tsx)
- [Virtualized store directory](__demos__/TreeVirtualDemo.en-US.tsx)

[Look up tree nodes by key](./__demos__/TreeUtilityDirectory.en-US.tsx)
