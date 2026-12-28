## API

Import `Tree` and public types (`TreeProps`, `TreeInstance`, `TreeNodeData`, `TreeFieldNames`, `TreeNodeStatus`, `TreeNodeValue`, `TreeFilterNode`, `TreeLoadMore`, `TreeSelectableType`, `TreeCheckableType`, `TreeCheckedStrategy`, `TreeDropPosition`) from `@cedar-design/ui-react/tree`. Load `@cedar-design/ui-react/tree/style` for on-demand styles.

`Activity` suspension retires pending node loads and ignores retained expand actions until the tree is visible again. After restoration, a new expansion can load the node. Late failures from a retired load do not report an error for the restored tree.

The root container also accepts native `HTMLAttributes<HTMLDivElement>` attributes.

### Tree Props

| Prop | Description | Type | Default |
| --- | --- | --- | --- |
| `data` | Nested tree node records; give each node a stable string or number identity (`TreeNodeValue`). Update `data` when adding lazy-loaded children. | `readonly TreeNodeData[]` | `[]` |
| `fieldNames` | Optional field name mappings for `value`, `label`, `children`, `disabled`, `isLeaf`, `disableCheckbox`, `checkable`, and `icon`. | `TreeFieldNames` | `{}` |
| `size` | Node size (`ComponentSize`). | `'xs' \| 'sm' \| 'md' \| 'lg' \| 'xl'` | `'md'` |
| `showLine` | Render connecting hierarchy lines. | `boolean` | `false` |
| `blockNode` | Expand node title areas to fill the full row width. | `boolean` | `false` |
| `animation` | Enable branch expansion and collapse transitions. | `boolean` | `true` |
| `virtualListProps` | Virtual scrolling options; item identity (`itemKey`) is managed internally by the tree. | `Omit<ListVirtualListProps, 'itemKey'>` | `-` |
| `loadMore` | Asynchronously load children for a non-leaf node (`TreeLoadMore`); leaf status is determined by `isLeaf` when `loadMore` is supplied. | `(node: TreeNodeData) => Promise<void>` | `-` |
| `searchValue` | Active search query matched case-insensitively against node labels (retaining ancestor paths). | `string` | `''` |
| `filterTreeNode` | Predicate for filtering visible nodes (`TreeFilterNode`), retaining matching nodes and their ancestors. | `(node: TreeNodeData) => boolean` | `-` |
| `selectable` | Enable node selection globally or via a per-node predicate (`TreeSelectableType`). | `boolean \| ((node: TreeNodeData, info: { level: number; isLeaf: boolean }) => boolean)` | `true` |
| `multiple` | Allow selecting multiple nodes. | `boolean` | `false` |
| `selectedValues` | Controlled selected node keys. | `TreeNodeValue[]` | `-` |
| `defaultSelectedValues` | Initial selected node keys in uncontrolled mode. | `TreeNodeValue[]` | `[]` |
| `disableSelectActionOnly` | Retain normal node styling when `selectable` is disabled on a node. | `boolean` | `false` |
| `actionOnNodeClick` | Set `'expand'` to toggle a branch when clicking its node row. | `'expand'` | `-` |
| `checkable` | Render checkboxes globally or via a per-node predicate (`TreeCheckableType`). | `boolean \| ((node: TreeNodeData, info: { level: number; isLeaf: boolean }) => boolean)` | `false` |
| `checkedValues` | Controlled checked node keys. | `TreeNodeValue[]` | `-` |
| `defaultCheckedValues` | Initial checked node keys in uncontrolled mode. | `TreeNodeValue[]` | `[]` |
| `halfCheckedValues` | Controlled half-checked node keys when `checkStrictly` is `true`. | `TreeNodeValue[]` | `-` |
| `checkStrictly` | Check parent and child nodes independently without cascade propagation. | `boolean` | `false` |
| `onlyCheckLeaf` | Derive initial or synchronized parent check states from leaf nodes only. | `boolean` | `false` |
| `checkedStrategy` | Strategy for reported checked keys (`TreeCheckedStrategy`): `'all'`, `'parent'`, or `'child'`. | `'all' \| 'parent' \| 'child'` | `'all'` |
| `expandedValues` | Controlled expanded node keys. | `TreeNodeValue[]` | `-` |
| `defaultExpandedValues` | Initial expanded node keys in uncontrolled mode. | `TreeNodeValue[]` | `-` |
| `defaultExpandAll` | Expand all branches with child nodes during initialization when `defaultExpandedValues` is omitted. | `boolean` | `true` |
| `defaultExpandSelected` | Expand ancestor paths of initially selected nodes when `defaultExpandAll` is `false`. | `boolean` | `false` |
| `defaultExpandChecked` | Expand ancestor paths of initially checked nodes when `defaultExpandAll` is `false`. | `boolean` | `false` |
| `autoExpandParent` | Automatically expand ancestor paths of `defaultExpandedValues` during initialization. | `boolean` | `true` |
| `draggable` | Enable drag-and-drop on tree nodes (can be overridden per node via `TreeNodeData.draggable`). | `boolean` | `false` |
| `allowDrop` | Validate candidate drops; `dropPosition` values `-1`, `0`, and `1` mean before, inside, and after `dropNode`. Replacing the source or target node synchronously during `allowDrop` cancels that drop. | `(target: { dropNode: TreeNodeData; dropPosition: TreeDropPosition }) => boolean` | `-` |

### Tree Slots

| Prop | Parameters / Type | Description |
| --- | --- | --- |
| `renderLabel` | `(node: TreeNodeData, status: TreeNodeStatus) => ReactNode` | Customize node label content. |
| `renderExtra` | `(node: TreeNodeData, status: TreeNodeStatus) => ReactNode` | Render trailing content next to the node label; trailing actions can be clicked independently of node selection. |
| `renderIcon` | `(scope: TreeNodeStatus & { node: TreeNodeData }) => ReactNode` | Customize the node icon (a per-node `TreeNodeData.icon` takes precedence). |
| `renderSwitcherIcon` | `(node: TreeNodeData, status: TreeNodeStatus) => ReactNode` | Customize the branch expander icon. |
| `renderLoadingIcon` | `(node: TreeNodeData, status: TreeNodeStatus) => ReactNode` | Customize the loading indicator shown in the switcher slot while `loadMore` is pending. |
| `renderDragIcon` | `(scope: TreeNodeStatus & { node: TreeNodeData }) => ReactNode` | Customize the drag handle icon on draggable nodes (a per-node `TreeNodeData.dragIcon` takes precedence). |

### Tree Events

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

### Tree Methods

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

| Prop | Description | Type | Default |
| --- | --- | --- | --- |
| `value` | Unique node key (`TreeNodeValue`). | `string \| number` | `-` |
| `label` | Display text of the node. | `string` | `-` |
| `children` | Nested child node records. | `readonly TreeNodeData[]` | `-` |
| `disabled` | Disable all interactions on this node. | `boolean` | `false` |
| `isLeaf` | Mark whether the node is a leaf when lazy loading with `loadMore`. | `boolean` | `-` |
| `selectable` | Per-node override for selection support. | `boolean` | `-` |
| `checkable` | Per-node override for checkbox visibility. | `boolean` | `-` |
| `disableCheckbox` | Disable checkbox interaction on this node independently. | `boolean` | `false` |
| `draggable` | Per-node override for drag and drop participation. | `boolean` | `-` |

### TreeNodeData Slots

Per-node renderers receive `TreeNodeStatus` (`{ loading, checked, selected, indeterminate, expanded, isLeaf }`):

| Prop | Parameters / Type | Description |
| --- | --- | --- |
| `icon` | `(status: TreeNodeStatus) => ReactNode` | Custom prefix icon renderer for this node. |
| `switcherIcon` | `(status: TreeNodeStatus) => ReactNode` | Custom branch expander icon renderer for this node. |
| `loadingIcon` | `(status: TreeNodeStatus) => ReactNode` | Custom loading icon renderer for this node while `loadMore` is running. |
| `dragIcon` | `(status: TreeNodeStatus) => ReactNode` | Custom drag handle icon renderer for this node. |

## Types

```ts
import {
  Tree,
  type TreeCheckableType,
  type TreeCheckedStrategy,
  type TreeDropPosition,
  type TreeFieldNames,
  type TreeFilterNode,
  type TreeInstance,
  type TreeLoadMore,
  type TreeNodeData,
  type TreeNodeStatus,
  type TreeNodeValue,
  type TreeProps,
  type TreeSelectableType,
} from '@cedar-design/ui-react'
```

```ts
export type TreeNodeValue = string | number
export type TreeFieldNames = Partial<Record<"value" | "label" | "children" | "disabled" | "isLeaf" | "disableCheckbox" | "checkable" | "icon", string>>
export type TreeLoadMore = (node: TreeNodeData) => Promise<void>
export type TreeFilterNode = (node: TreeNodeData) => boolean
export type TreeSelectableType = boolean | ((node: TreeNodeData, info: { level: number
export type TreeCheckableType = TreeSelectableType
export type TreeCheckedStrategy = "all" | "parent" | "child"
export type TreeDropPosition = -1 | 0 | 1
```

## Reading direction and keyboard interaction

`Tree` inherits reading direction (`dir`) from its container or `ConfigProvider`, flipping indentation, hierarchy lines (`showLine`), and branch expanders accordingly. Keyboard active focus is independent of node selection (`selectedValues`): `ArrowUp` and `ArrowDown` move across visible enabled nodes, and `Home` / `End` jump to the first and last visible enabled nodes. In LTR, `ArrowRight` expands a collapsed branch or enters its first child and `ArrowLeft` collapses an expanded branch or returns to its parent; RTL swaps `ArrowLeft` and `ArrowRight`. `Enter` selects the active node, whereas `Space` toggles a checkable node's checkbox first and otherwise selects it.

Keyboard navigation skips `disabled` nodes. The tree root identifies the active node via `aria-activedescendant` and keeps DOM focus on the root container during virtual scrolling (`virtualListProps`); if the active node scrolls out of the mounted window, `aria-activedescendant` is temporarily omitted and restored when the node remounts. Expanding, filtering (`searchValue` / `filterTreeNode`), or removing nodes reconciles the active node automatically. Drag-and-drop `dropPosition` values (`-1` before, `0` inside, `1` after) remain governed by vertical pointer position and do not reverse in RTL. When embedded inside `TreeSelect`, focus is managed by the enclosing combobox control.

Node checkboxes render check state visually without adding separate `Tab` stops; press `Space` to toggle the active node via keyboard, while pointer clicks on a checkbox toggle check state and retain tree focus. Each treeitem's `aria-checked` reflects checked (`true`), unchecked (`false`), or half-checked (`mixed`) state.

## CSS Variables

<!-- component-css-variables:start -->

Use these variables to customize the component. Defaults may vary by the selector condition shown. Each variable applies to the corresponding size, variant and interaction states.

<div class="token-reference-table" style="max-width: 100%; overflow-x: auto;">

| Variable                                           | Default / condition                 | Affected styles                                                                |
| -------------------------------------------------- | ----------------------------------- | ------------------------------------------------------------------------------ |
| `--c-tree-checkbox-margin-right`                   | `var(--c-spacing-5)`                | `margin-inline-end`                                                            |
| `--c-tree-custom-icon-margin-right`                | `var(--c-spacing-5)`                | `margin-inline-end`                                                            |
| `--c-tree-drag-icon-color`                         | `var(--c-sys-color-content-brand)`  | `color`                                                                        |
| `--c-tree-drag-icon-spacing-right`                 | `var(--c-sys-space-5)`              | `inset-inline-end`                                                             |
| `--c-tree-drag-icon-spacing-text`                  | `var(--c-spacing-22)`               | `margin-inline-start`                                                          |
| `--c-tree-draggable-gap-background-color`          | `var(--c-primary-6)`                | `background-color`                                                             |
| `--c-tree-draggable-gap-height`                    | `2px`                               | `border-radius`, `bottom`, `height`, `margin-top`, `top`                       |
| `--c-tree-focus-outline-width`                     | `2px`                               | Component styling                                                              |
| `--c-tree-loading-icon-color`                      | `var(--c-sys-color-content-brand)`  | `color`                                                                        |
| `--c-tree-node-border-radius`                      | `var(--c-sys-radius-sm)`            | `border-radius`                                                                |
| `--c-tree-showline-line-background-color`          | `var(--c-color-neutral-3)`          | `border-left`                                                                  |
| `--c-tree-showline-line-spacing-vertical`          | `var(--c-sys-space-2)`              | `bottom`, `top`                                                                |
| `--c-tree-showline-line-style`                     | `solid`                             | `border-left`                                                                  |
| `--c-tree-showline-line-width`                     | `var(--c-sys-border-width)`         | `border-left`, `width`                                                         |
| `--c-tree-showline-plus-icon-background-color`     | `var(--c-sys-color-fill-subtle)`             | `background`                                                                   |
| `--c-tree-showline-plus-icon-border-radius`        | `var(--c-sys-radius-sm)`            | `border-radius`                                                                |
| `--c-tree-showline-plus-icon-stroke`               | `2px`                               | `height`, `margin-left`, `margin-top`, `width`                                 |
| `--c-tree-showline-plus-icon-width`                | `6px`                               | `height`, `margin-left`, `margin-top`, `width`                                 |
| `--c-tree-showline-switcher-icon-size`             | `14px`                              | `bottom`, `height`, `inset-inline-end`, `padding-inline-start`, `top`, `width` |
| `--c-tree-size-expand-icon-background-color-hover` | `var(--c-size-4)`                   | `height`, `padding-inline-start`, `width`                                      |
| `--c-tree-size-lg-font-size`                       | `var(--c-sys-font-size-md)`         | `font-size`                                                                    |
| `--c-tree-size-lg-icon-size`                       | `var(--c-size-3)`                   | `font-size`, `padding-inline-start`, `width`                                   |
| `--c-tree-size-lg-line-height`                     | `var(--c-size-lg)`                  | `bottom`, `height`, `line-height`, `top`                                       |
| `--c-tree-size-lg-title-padding-vertical`          | `10px`                              | `padding-bottom`, `padding-top`                                                |
| `--c-tree-size-md-font-size`                       | `var(--c-sys-font-size-md)`         | `font-size`                                                                    |
| `--c-tree-size-md-icon-size`                       | `var(--c-size-3)`                   | `font-size`, `padding-inline-start`, `width`                                   |
| `--c-tree-size-md-line-height`                     | `var(--c-size-md)`                  | `bottom`, `height`, `line-height`, `top`                                       |
| `--c-tree-size-md-title-padding-vertical`          | `8px`                               | `padding`                                                                      |
| `--c-tree-size-sm-font-size`                       | `var(--c-sys-font-size-md)`         | `font-size`                                                                    |
| `--c-tree-size-sm-icon-size`                       | `var(--c-size-3)`                   | `font-size`, `padding-inline-start`, `width`                                   |
| `--c-tree-size-sm-line-height`                     | `var(--c-size-sm)`                  | `bottom`, `height`, `line-height`, `top`                                       |
| `--c-tree-size-sm-title-padding-vertical`          | `6px`                               | `padding-bottom`, `padding-top`                                                |
| `--c-tree-size-xl-font-size`                       | `var(--c-sys-font-size-lg)`         | `font-size`                                                                    |
| `--c-tree-size-xl-icon-size`                       | `var(--c-size-4)`                   | `font-size`, `padding-inline-start`, `width`                                   |
| `--c-tree-size-xl-line-height`                     | `var(--c-size-xl)`                  | `bottom`, `height`, `line-height`, `top`                                       |
| `--c-tree-size-xl-title-padding-vertical`          | `12px`                              | `padding-bottom`, `padding-top`                                                |
| `--c-tree-size-xs-font-size`                       | `var(--c-sys-font-size-xs)`         | `font-size`                                                                    |
| `--c-tree-size-xs-icon-size`                       | `var(--c-size-3)`                   | `font-size`, `padding-inline-start`, `width`                                   |
| `--c-tree-size-xs-line-height`                     | `var(--c-size-xs)`                  | `bottom`, `height`, `line-height`, `top`                                       |
| `--c-tree-size-xs-title-padding-vertical`          | `2px`                               | `padding-bottom`, `padding-top`                                                |
| `--c-tree-switcher-icon-color`                     | `var(--c-sys-color-content-secondary)`             | `background-color`, `color`                                                    |
| `--c-tree-switcher-icon-margin-right`              | `var(--c-spacing-5)`                | `margin-inline-end`                                                            |
| `--c-tree-title-background-color-dragging`         | `var(--c-sys-color-surface-muted)`             | `background-color`                                                             |
| `--c-tree-title-background-color-highlight`        | `var(--c-sys-color-state-selected)` | `background-color`                                                             |
| `--c-tree-title-background-color-hover`            | `var(--c-sys-color-fill-subtle)`             | `background-color`                                                             |
| `--c-tree-title-padding-horizontal`                | `var(--c-sys-space-2)`              | `margin-inline-start`, `padding-inline-end`, `padding-inline-start`            |
| `--c-tree-title-text-color`                        | `var(--c-sys-color-content-primary)`             | `color`                                                                        |
| `--c-tree-title-text-color-active`                 | `var(--c-sys-color-action-primary)` | `color`                                                                        |
| `--c-tree-title-text-color-active-disabled`        | `var(--c-color-primary-light-3)`    | `color`                                                                        |
| `--c-tree-title-text-color-disabled`               | `var(--c-sys-color-content-decorative)`             | `color`                                                                        |
| `--c-tree-title-text-color-dragging`               | `var(--c-sys-color-content-decorative)`             | `color`                                                                        |
| `--c-tree-title-text-color-highlight`              | `var(--c-sys-color-content-primary)`             | `color`                                                                        |
| `--c-tree-title-text-color-hover`                  | `var(--c-sys-color-content-primary)`             | `color`                                                                        |

</div>

Apply overrides to the rendered component root or the actual popup ancestor. For example, add the following class to that element and replace the value as needed:

```css
.component-theme {
  --c-tree-drag-icon-color: var(--c-sys-color-content-brand);
}
```

Explicit inline styles and props that write the same CSS property take precedence over stylesheet defaults. When rendered through a Portal, ordinary CSS variables inherit from the actual DOM mount location. When using ThemeProvider, follow its local-theme and popup configuration rules. Override the component variable directly for local styling; root-level aliases are not recalculated merely because a descendant system variable changes. Internal variables are not public APIs.

<!-- component-css-variables:end -->
