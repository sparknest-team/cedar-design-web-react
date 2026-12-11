## Basic examples

### Basic usage

Assign each node a globally unique `value` and a display `label`.

<demo src="./__demos__/TreeDemo.en-US.tsx"></demo>

## Appearance and layout

### Tree density and connecting lines

Compare node sizes, full-row blocks, and connecting lines independently from selection, dragging, and async loading.

<demo src="./__demos__/Density.en-US.tsx"></demo>

## Node selection and state

### Multiple

Enable multi-selection on `CTree` with the `multiple` prop.

<demo src="./__demos__/MultipleSelection.en-US.tsx"></demo>

### Checkable

Add checkboxes before nodes with `checkable`, and toggle `checkStrictly` to decouple parent-child check states.

<demo src="./__demos__/CheckableTree.en-US.tsx"></demo>

### Controlled selection and expansion

Control `selectedValues`, `checkedValues`, and `expandedValues` via `onSelect`, `onCheck`, and `onExpand`.

<demo src="./__demos__/ControlledTree.en-US.tsx"></demo>

### Checked strategy

Configure how checked values are reported back using `checkedStrategy`.

<demo src="./__demos__/CheckedStrategies.en-US.tsx"></demo>

## Node customization

### Node icon

Customize node icons globally with `renderIcon` or per node via the `icon` property.

<demo src="./__demos__/NodeIcon.en-US.tsx"></demo>

### Switcher icons

Customize switcher icons via `renderSwitcherIcon` on `CTree` or `switcherIcon` on individual nodes, with node-level settings taking priority.

<demo src="./__demos__/CustomIcons.en-US.tsx"></demo>

### Render extra

Use `renderExtra` to render custom node actions, alongside function-based `checkable` and `selectable` rules.

<demo src="./__demos__/RenderExtra.en-US.tsx"></demo>

### Field names

Map custom data property names using `fieldNames`.

<demo src="./__demos__/FieldNames.en-US.tsx"></demo>

## Search and drag

### Search

Filter nodes case-insensitively by label via `searchValue` while retaining matched ancestors.

<demo src="./__demos__/SearchTree.en-US.tsx"></demo>

### Search and filter

When both `searchValue` and `filterTreeNode` are provided, only nodes matching both conditions and their ancestors remain visible.

<demo src="./__demos__/SearchFilterTree.en-US.tsx"></demo>

### Draggable

Drop onto the center of a node to move an item into its branch. Drop near the top or bottom edge to reorder items at the same level. With checkboxes enabled, Prepare plan has a disabled checkbox and Review changes has no checkbox.

<demo src="./__demos__/TreeDragDemo.en-US.tsx"></demo>

## Async data and virtualization

### Load more

Try expanding all branches, then open Engineering to load its children. Run the same command again to read the newly loaded branch from the saved instance.

<demo src="./__demos__/TreeLoadDemo.en-US.tsx"></demo>

### Virtual list

Pass `virtualListProps` to enable virtual scrolling for large tree datasets.

<demo src="./__demos__/TreeVirtualDemo.en-US.tsx"></demo>

## Additional examples

### Controlled selection and node actions

Use the button to reveal Inventory and update the controlled selection. Select multiple nodes or open a node's details. The details action keeps the current selection.

<demo src="./__demos__/ControlledDirectory.en-US.tsx"></demo>

### Look up selectable nodes

Combine tree utility helpers to inspect selectable nodes and synchronize selection state.

<demo src="./__demos__/TreeUtilityDirectory.en-US.tsx"></demo>

### Search with custom fields

Combine `fieldNames`, `searchValue`, and `renderExtra` to search a custom-field directory.

<demo src="./__demos__/SearchDirectory.en-US.tsx"></demo>

### Retry a failed branch load

Emit `onLoadError` when an async branch load fails and allow retrying by expanding the node again.

<demo src="./__demos__/TreeLoadRetry.en-US.tsx"></demo>
