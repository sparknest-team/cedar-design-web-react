Display and interact with hierarchical items.

## Basic examples

### Basic usage

Assign each node a globally unique `value` and a display `label`.

<demo src="./__demos__/TreeDemo.en-US.tsx"></demo>

## Appearance and layout

### Tree density and connecting lines

Compare node sizes, full-row blocks, and connecting lines independently from selection, dragging, and asynchronous nodes.

<demo src="./__demos__/Density.en-US.tsx"></demo>

## Node selection and state

### Multiple

Enable multi-selection on `CTree` with the `multiple` prop.

<demo src="./__demos__/MultipleSelection.en-US.tsx"></demo>

### Checkable

Add checkboxes before nodes with `checkable`, set initial checked nodes via `defaultCheckedValues`, and toggle `checkStrictly` to decouple parent-child check states.

<demo src="./__demos__/CheckableTree.en-US.tsx"></demo>

### Control

Control `selectedValues`, `checkedValues`, and `expandedValues` via `onSelect`, `onCheck`, and `onExpand`.

<demo src="./__demos__/ControlledTree.en-US.tsx"></demo>

### Checked Strategy

Configure how checked values are reported back using `checkedStrategy`.

<demo src="./__demos__/CheckedStrategies.en-US.tsx"></demo>

## Node customization

### Node Icon

Customize node icons globally with `renderIcon` or per node via the `icon` property.

<demo src="./__demos__/NodeIcon.en-US.tsx"></demo>

### Icons

Customize switcher and loading icons via `renderSwitcherIcon` / `renderLoadingIcon` on `CTree` or `switcherIcon` / `loadingIcon` on individual nodes, with node-level settings taking priority.

<demo src="./__demos__/CustomIcons.en-US.tsx"></demo>

### Render Extra

Use `renderExtra` to render custom node actions alongside function-based `checkable` and `selectable` rules.

<demo src="./__demos__/RenderExtra.en-US.tsx"></demo>

### Field Names

Map custom `data` property names using `fieldNames`.

<demo src="./__demos__/FieldNames.en-US.tsx"></demo>

## Search and drag

### Search

Search tree nodes by label.

<demo src="./__demos__/SearchTree.en-US.tsx"></demo>

### Search and filter

`searchValue` performs case-insensitive substring matching against `label` (or the field mapped by `fieldNames.label`); `filterTreeNode` adds custom node filtering, and passing both intersects their matches. Ancestors of matching nodes remain visible to preserve hierarchy, while expansion state stays unchanged: if a match lives inside a collapsed branch, expand its ancestor to reveal it.

<demo src="./__demos__/SearchFilter.en-US.tsx"></demo>

TreeSelect manages its own search, remote candidate loading, and case-sensitivity rules independently of standalone Tree search props.

### Draggable

Drop onto the center of a node to move an item into its branch. Drop near the top or bottom edge to reorder items at the same level. With checkboxes enabled, Prepare plan has a disabled checkbox and Review changes has no checkbox.

<demo src="./__demos__/TreeDragDemo.en-US.tsx"></demo>

## Async data and virtualization

### Load More

`loadMore(node)` is an application-provided asynchronous loader. The node sets `aria-busy` while pending; on failure, waiting stops and `onLoadError(error, node)` is called so expanding the node again retries. Stale requests for replaced nodes or loaders, or after unmount, neither update nodes nor report stale errors.

<demo src="./__demos__/TreeLoadDemo.en-US.tsx"></demo>

### Virtual

Pass `virtualListProps` to enable virtual scrolling for large tree datasets.

<demo src="./__demos__/TreeVirtualDemo.en-US.tsx"></demo>
