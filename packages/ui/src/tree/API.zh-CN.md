## API

从 `@cedar-design/ui-react/tree` 导入 `Tree` 及公开类型（`TreeProps`、`TreeInstance`、`TreeNodeData`、`TreeFieldNames`、`TreeNodeStatus`、`TreeNodeValue`、`TreeFilterNode`、`TreeLoadMore`、`TreeSelectableType`、`TreeCheckableType`、`TreeCheckedStrategy`、`TreeDropPosition`）。按需加载样式时导入 `@cedar-design/ui-react/tree/style`。

`Activity` 隐藏时会使进行中的节点加载失效，隐藏期间保留的展开操作不会启动新加载。恢复显示后可以重新展开节点触发加载，旧请求迟到的失败不会向恢复后的树报错。

根容器同时支持透传原生 `HTMLAttributes<HTMLDivElement>` 属性。

### Tree Props

| 属性 | 说明 | 类型 | 默认值 |
| --- | --- | --- | --- |
| `data` | 嵌套树节点数据；请为各节点提供稳定的字符串或数字标识（`TreeNodeValue`）。异步追加子节点时需更新 `data`。 | `readonly TreeNodeData[]` | `[]` |
| `fieldNames` | 自定义节点字段映射，支持映射 `value`、`label`、`children`、`disabled`、`isLeaf`、`disableCheckbox`、`checkable`、`icon`。 | `TreeFieldNames` | `{}` |
| `size` | 树节点尺寸（`ComponentSize`）。 | `'xs' \| 'sm' \| 'md' \| 'lg' \| 'xl'` | `'md'` |
| `showLine` | 是否显示层级连接线。 | `boolean` | `false` |
| `blockNode` | 节点标题区是否占满整行宽度。 | `boolean` | `false` |
| `animation` | 分支展开与收起时是否启用过渡动画。 | `boolean` | `true` |
| `virtualListProps` | 虚拟滚动配置；项目唯一标识（`itemKey`）由树内部管理。 | `Omit<ListVirtualListProps, 'itemKey'>` | `-` |
| `loadMore` | 异步加载非叶节点的子节点（`TreeLoadMore`）；提供该属性后叶节点由 `isLeaf` 标记决定。 | `(node: TreeNodeData) => Promise<void>` | `-` |
| `searchValue` | 当前搜索关键词（按节点标签不区分大小写匹配，并保留匹配项祖先路径）。 | `string` | `''` |
| `filterTreeNode` | 自定义节点筛选判断函数（`TreeFilterNode`），匹配项及其祖先路径保持可见。 | `(node: TreeNodeData) => boolean` | `-` |
| `selectable` | 是否启用节点点击选择，支持布尔值或节点判断函数（`TreeSelectableType`）。 | `boolean \| ((node: TreeNodeData, info: { level: number; isLeaf: boolean }) => boolean)` | `true` |
| `multiple` | 是否允许选择多个节点。 | `boolean` | `false` |
| `selectedValues` | 受控的选中节点值数组。 | `TreeNodeValue[]` | `-` |
| `defaultSelectedValues` | 非受控模式下的初始选中节点值数组。 | `TreeNodeValue[]` | `[]` |
| `disableSelectActionOnly` | 开启后，禁用选择的节点仅停用选择行为，仍保留普通节点样式。 | `boolean` | `false` |
| `actionOnNodeClick` | 设为 `'expand'` 时，点击节点行可同时展开或收起对应分支。 | `'expand'` | `-` |
| `checkable` | 是否显示节点复选框，支持布尔值或节点判断函数（`TreeCheckableType`）。 | `boolean \| ((node: TreeNodeData, info: { level: number; isLeaf: boolean }) => boolean)` | `false` |
| `checkedValues` | 受控的勾选节点值数组。 | `TreeNodeValue[]` | `-` |
| `defaultCheckedValues` | 非受控模式下的初始勾选节点值数组。 | `TreeNodeValue[]` | `[]` |
| `halfCheckedValues` | `checkStrictly` 为 `true` 时受控指定的半选节点值数组。 | `TreeNodeValue[]` | `-` |
| `checkStrictly` | 是否关闭父子节点勾选关联，使父子节点独立勾选。 | `boolean` | `false` |
| `onlyCheckLeaf` | 初始化或同步勾选状态时是否仅按叶节点计算父级关联勾选。 | `boolean` | `false` |
| `checkedStrategy` | 勾选结果回传键值策略（`TreeCheckedStrategy`）：返回全部已勾选节点、仅合并父节点或仅返回叶节点。 | `'all' \| 'parent' \| 'child'` | `'all'` |
| `expandedValues` | 受控的展开节点值数组。 | `TreeNodeValue[]` | `-` |
| `defaultExpandedValues` | 非受控模式下的初始展开节点值数组。 | `TreeNodeValue[]` | `-` |
| `defaultExpandAll` | 未指定 `defaultExpandedValues` 时是否在初始化时默认展开全部含有子节点的分支。 | `boolean` | `true` |
| `defaultExpandSelected` | `defaultExpandAll` 为 `false` 时，初始化是否自动展开初始选中节点的祖先路径。 | `boolean` | `false` |
| `defaultExpandChecked` | `defaultExpandAll` 为 `false` 时，初始化是否自动展开初始勾选节点的祖先路径。 | `boolean` | `false` |
| `autoExpandParent` | 使用 `defaultExpandedValues` 初始化时是否自动展开这些节点的全部祖先路径。 | `boolean` | `true` |
| `draggable` | 是否开启树节点拖拽（也可由单个节点的 `TreeNodeData.draggable` 覆盖）。 | `boolean` | `false` |
| `allowDrop` | 校验候选落点是否允许释放；`dropPosition` 的 `-1`、`0`、`1` 分别表示目标节点之前、内部和之后。若在 `allowDrop` 执行期间同步替换源节点或目标节点，本次释放会被取消。 | `(target: { dropNode: TreeNodeData; dropPosition: TreeDropPosition }) => boolean` | `-` |

### Tree Slots

| 属性 | 参数 / 类型 | 说明 |
| --- | --- | --- |
| `renderLabel` | `(node: TreeNodeData, status: TreeNodeStatus) => ReactNode` | 自定义节点标题文本内容。 |
| `renderExtra` | `(node: TreeNodeData, status: TreeNodeStatus) => ReactNode` | 自定义节点标题右侧的尾部附加内容；尾部操作可独立点击，不会触发节点选择。 |
| `renderIcon` | `(scope: TreeNodeStatus & { node: TreeNodeData }) => ReactNode` | 自定义节点前缀图标（节点数据自身提供 `icon` 时优先使用节点 `icon`）。 |
| `renderSwitcherIcon` | `(node: TreeNodeData, status: TreeNodeStatus) => ReactNode` | 自定义分支展开/收起切换图标。 |
| `renderLoadingIcon` | `(node: TreeNodeData, status: TreeNodeStatus) => ReactNode` | 自定义异步加载中的节点切换区图标。 |
| `renderDragIcon` | `(scope: TreeNodeStatus & { node: TreeNodeData }) => ReactNode` | 自定义可拖拽节点的拖拽手柄图标（节点数据提供 `dragIcon` 时优先使用节点 `dragIcon`）。 |

### Tree Events

| 事件 | 参数 | 说明 |
| --- | --- | --- |
| `onSelect` | `(keys: TreeNodeValue[], info: { selected?: boolean; node?: TreeNodeData; selectedNodes: TreeNodeData[]; e?: Event }) => void` | 节点选择状态变化时触发，携带最新选中键值与对应的原始节点列表。 |
| `onCheck` | `(keys: TreeNodeValue[], info: { checked?: boolean; node?: TreeNodeData; checkedNodes: TreeNodeData[]; halfCheckedValues: TreeNodeValue[]; halfCheckedNodes: TreeNodeData[]; e?: Event }) => void` | 复选框勾选变化时触发，携带按 `checkedStrategy` 过滤后的勾选键值、对应节点及半选信息。 |
| `onExpand` | `(keys: TreeNodeValue[], info: { expanded?: boolean; node?: TreeNodeData; expandedNodes: TreeNodeData[]; e?: Event }) => void` | 分支展开或收起时触发，携带最新展开节点键值与原始节点列表。 |
| `onLoadError` | `(error: unknown, node: TreeNodeData) => void` | `loadMore` 异步加载节点失败时触发，连同对应的原始节点通知。 |
| `onDrop` | `(info: { e: DragEvent; dragNode: TreeNodeData; dropNode: TreeNodeData; dropPosition: TreeDropPosition }) => void` | 拖拽释放生效时触发，收到原生事件、源节点、目标节点及位置（`-1` 之前、`0` 内部、`1` 之后）；每次拖拽最多受理一次放置。 |
| `onDragStart` | `(e: DragEvent, node: TreeNodeData) => void` | 节点开始拖拽时触发。 |
| `onDragOver` | `(e: DragEvent, node: TreeNodeData) => void` | 拖拽经过目标节点时触发。 |
| `onDragLeave` | `(e: DragEvent, node: TreeNodeData) => void` | 拖拽离开目标节点时触发。 |
| `onDragEnd` | `(e: DragEvent, node: TreeNodeData) => void` | 节点拖拽结束时触发。 |

### Tree Methods

通过 `ref` 获取 `TreeInstance`。受控模式下调用变更方法会触发对应事件回调，受控调用方可接受事件返回的新值：

| 方法 | 参数 / 返回值 | 说明 |
| --- | --- | --- |
| `scrollIntoView` | `(options: Omit<ListScrollOptions, 'key'> & { value?: TreeNodeValue }) => void` | 在虚拟滚动模式下按节点 `value` 及对齐配置滚动到目标节点。 |
| `checkNode` | `(keys: TreeNodeValue \| TreeNodeValue[], checked?: boolean, onlyCheckLeaf?: boolean) => void` | 请求勾选或取消勾选指定节点（`checked` 默认为 `true`）。 |
| `checkAll` | `(checked?: boolean) => void` | 请求勾选或取消勾选全部可勾选节点（`checked` 默认为 `true`）。 |
| `selectNode` | `(keys: TreeNodeValue \| TreeNodeValue[], selected?: boolean) => void` | 请求选中或取消选中指定可选节点（`selected` 默认为 `true`）。 |
| `selectAll` | `(selected?: boolean) => void` | 请求选中或取消选中全部可选节点（单选模式下仅选中首个可选节点，`selected` 默认为 `true`）。 |
| `expandNode` | `(keys: TreeNodeValue \| TreeNodeValue[], expanded?: boolean) => void` | 请求展开或收起指定分支（`expanded` 默认为 `true`）；仅展开已提供子节点数据（`children` 为数组）的分支，尚未加载的分支仍可通过展开按钮请求加载。 |
| `expandAll` | `(expanded?: boolean) => void` | 请求展开或收起全部已提供子节点数据的分支（`expanded` 默认为 `true`）。 |
| `getCheckedNodes` | `(options?: { checkedStrategy?: TreeCheckedStrategy; includeHalfChecked?: boolean }) => TreeNodeData[]` | 读取已勾选的原始数据节点列表，可覆盖 `checkedStrategy` 或包含半选节点。 |
| `getHalfCheckedNodes` | `() => TreeNodeData[]` | 读取当前处于半选状态的原始数据节点列表。 |
| `getSelectedNodes` | `() => TreeNodeData[]` | 读取当前选中的原始数据节点列表。 |
| `getExpandedNodes` | `() => TreeNodeData[]` | 读取当前展开的原始数据节点列表。 |

### TreeNodeData Props

`TreeNodeData` 支持附加任意业务字段（可通过 `fieldNames` 映射）：

| 属性 | 说明 | 类型 | 默认值 |
| --- | --- | --- | --- |
| `value` | 节点唯一标识（`TreeNodeValue`）。 | `string \| number` | `-` |
| `label` | 节点显示标签文本。 | `string` | `-` |
| `children` | 子节点数组。 | `readonly TreeNodeData[]` | `-` |
| `disabled` | 是否禁用当前节点。 | `boolean` | `false` |
| `isLeaf` | 在启用 `loadMore` 懒加载时显式标记是否为叶节点。 | `boolean` | `-` |
| `selectable` | 覆盖当前节点是否允许被选中。 | `boolean` | `-` |
| `checkable` | 覆盖当前节点是否显示复选框。 | `boolean` | `-` |
| `disableCheckbox` | 是否单独禁用当前节点的复选框交互。 | `boolean` | `false` |
| `draggable` | 覆盖当前节点是否可拖拽及作为拖拽落点。 | `boolean` | `-` |

### TreeNodeData Slots

各节点渲染函数接收当前节点的 `TreeNodeStatus`（包含 `loading`、`checked`、`selected`、`indeterminate`、`expanded`、`isLeaf`）：

| 属性 | 参数 / 类型 | 说明 |
| --- | --- | --- |
| `icon` | `(status: TreeNodeStatus) => ReactNode` | 自定义当前节点的前缀图标。 |
| `switcherIcon` | `(status: TreeNodeStatus) => ReactNode` | 自定义当前节点的展开/收起切换图标。 |
| `loadingIcon` | `(status: TreeNodeStatus) => ReactNode` | 自定义当前节点异步加载时的切换区图标。 |
| `dragIcon` | `(status: TreeNodeStatus) => ReactNode` | 自定义当前节点的拖拽手柄图标。 |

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

## 阅读方向与键盘交互

`Tree` 自动继承外层容器或 `ConfigProvider` 的阅读方向（`dir`），层级缩进、连接线（`showLine`）与展开切换箭头均随阅读方向排布。键盘活动焦点与节点选中状态（`selectedValues`）相互独立：`ArrowUp` / `ArrowDown` 在可见且未禁用的节点间移动活动焦点，`Home` / `End` 跳至首尾可用可见节点；LTR 方向下 `ArrowRight` 展开收起分支或进入首个子节点、`ArrowLeft` 收起已展开分支或返回父节点，RTL 方向下左右键功能互换。按 `Enter` 执行节点选中；按 `Space` 时若当前节点可勾选则优先切换复选框状态，否则执行节点选中。

键盘导航自动跳过 `disabled` 节点，树根容器通过 `aria-activedescendant` 暴露当前活动节点，并在开启 `virtualListProps` 虚拟滚动期间将 DOM 焦点稳定保持在树根节点上（若活动节点因滚动暂时卸载会临时移除该引用，待重新挂载后恢复）。展开/收起分支、搜索筛选（`searchValue` / `filterTreeNode`）或删减数据节点后会自动修正活动焦点节点。拖拽释放位置 `dropPosition`（`-1` 之前、`0` 内部、`1` 之后）仍由指针纵向位置决定，不因 RTL 反转。在 `TreeSelect` 内部嵌套使用时，键盘焦点由外层组合框输入控件统一托管。

节点复选框仅作为勾选状态的视觉呈现控件，不单独进入 `Tab` 键焦点序列；键盘用户通过 `Space` 切换活动节点的勾选状态，鼠标或触控点击复选框仍可直接切换勾选并将焦点保留在树容器上。每个树节点的 `aria-checked` 准确反映已勾选（`true`）、未勾选（`false`）或半选（`mixed`）状态。

## CSS Variables

<!-- component-css-variables:start -->

通过以下变量定制组件外观。默认值随表中注明的主题或选择器条件变化；变量仅在对应的尺寸、变体和交互状态下生效。

<div class="token-reference-table" style="max-width: 100%; overflow-x: auto;">

| 变量 | 默认值／条件 | 影响的样式 |
| --- | --- | --- |
| `--c-tree-checkbox-margin-right` | `var(--c-spacing-5)` | `margin-inline-end` |
| `--c-tree-custom-icon-margin-right` | `var(--c-spacing-5)` | `margin-inline-end` |
| `--c-tree-drag-icon-color` | `var(--c-sys-color-content-brand)` | `color` |
| `--c-tree-drag-icon-spacing-right` | `var(--c-sys-space-5)` | `inset-inline-end` |
| `--c-tree-drag-icon-spacing-text` | `var(--c-spacing-22)` | `margin-inline-start` |
| `--c-tree-draggable-gap-background-color` | `var(--c-primary-6)` | `background-color` |
| `--c-tree-draggable-gap-height` | `2px` | `border-radius`, `bottom`, `height`, `margin-top`, `top` |
| `--c-tree-focus-outline-width` | `2px` | 组件样式 |
| `--c-tree-loading-icon-color` | `var(--c-sys-color-content-brand)` | `color` |
| `--c-tree-node-border-radius` | `var(--c-sys-radius-sm)` | `border-radius` |
| `--c-tree-showline-line-background-color` | `var(--c-color-neutral-3)` | `border-left` |
| `--c-tree-showline-line-spacing-vertical` | `var(--c-sys-space-2)` | `bottom`, `top` |
| `--c-tree-showline-line-style` | `solid` | `border-left` |
| `--c-tree-showline-line-width` | `var(--c-sys-border-width)` | `border-left`, `width` |
| `--c-tree-showline-plus-icon-background-color` | `var(--c-sys-color-fill-subtle)` | `background` |
| `--c-tree-showline-plus-icon-border-radius` | `var(--c-sys-radius-sm)` | `border-radius` |
| `--c-tree-showline-plus-icon-stroke` | `2px` | `height`, `margin-left`, `margin-top`, `width` |
| `--c-tree-showline-plus-icon-width` | `6px` | `height`, `margin-left`, `margin-top`, `width` |
| `--c-tree-showline-switcher-icon-size` | `14px` | `bottom`, `height`, `inset-inline-end`, `padding-inline-start`, `top`, `width` |
| `--c-tree-size-expand-icon-background-color-hover` | `var(--c-size-4)` | `height`, `padding-inline-start`, `width` |
| `--c-tree-size-lg-font-size` | `var(--c-sys-font-size-md)` | `font-size` |
| `--c-tree-size-lg-icon-size` | `var(--c-size-3)` | `font-size`, `padding-inline-start`, `width` |
| `--c-tree-size-lg-line-height` | `var(--c-size-lg)` | `bottom`, `height`, `line-height`, `top` |
| `--c-tree-size-lg-title-padding-vertical` | `10px` | `padding-bottom`, `padding-top` |
| `--c-tree-size-md-font-size` | `var(--c-sys-font-size-md)` | `font-size` |
| `--c-tree-size-md-icon-size` | `var(--c-size-3)` | `font-size`, `padding-inline-start`, `width` |
| `--c-tree-size-md-line-height` | `var(--c-size-md)` | `bottom`, `height`, `line-height`, `top` |
| `--c-tree-size-md-title-padding-vertical` | `8px` | `padding` |
| `--c-tree-size-sm-font-size` | `var(--c-sys-font-size-md)` | `font-size` |
| `--c-tree-size-sm-icon-size` | `var(--c-size-3)` | `font-size`, `padding-inline-start`, `width` |
| `--c-tree-size-sm-line-height` | `var(--c-size-sm)` | `bottom`, `height`, `line-height`, `top` |
| `--c-tree-size-sm-title-padding-vertical` | `6px` | `padding-bottom`, `padding-top` |
| `--c-tree-size-xl-font-size` | `var(--c-sys-font-size-lg)` | `font-size` |
| `--c-tree-size-xl-icon-size` | `var(--c-size-4)` | `font-size`, `padding-inline-start`, `width` |
| `--c-tree-size-xl-line-height` | `var(--c-size-xl)` | `bottom`, `height`, `line-height`, `top` |
| `--c-tree-size-xl-title-padding-vertical` | `12px` | `padding-bottom`, `padding-top` |
| `--c-tree-size-xs-font-size` | `var(--c-sys-font-size-xs)` | `font-size` |
| `--c-tree-size-xs-icon-size` | `var(--c-size-3)` | `font-size`, `padding-inline-start`, `width` |
| `--c-tree-size-xs-line-height` | `var(--c-size-xs)` | `bottom`, `height`, `line-height`, `top` |
| `--c-tree-size-xs-title-padding-vertical` | `2px` | `padding-bottom`, `padding-top` |
| `--c-tree-switcher-icon-color` | `var(--c-sys-color-content-secondary)` | `background-color`, `color` |
| `--c-tree-switcher-icon-margin-right` | `var(--c-spacing-5)` | `margin-inline-end` |
| `--c-tree-title-background-color-dragging` | `var(--c-sys-color-surface-muted)` | `background-color` |
| `--c-tree-title-background-color-highlight` | `var(--c-sys-color-state-selected)` | `background-color` |
| `--c-tree-title-background-color-hover` | `var(--c-sys-color-fill-subtle)` | `background-color` |
| `--c-tree-title-padding-horizontal` | `var(--c-sys-space-2)` | `margin-inline-start`, `padding-inline-end`, `padding-inline-start` |
| `--c-tree-title-text-color` | `var(--c-sys-color-content-primary)` | `color` |
| `--c-tree-title-text-color-active` | `var(--c-sys-color-action-primary)` | `color` |
| `--c-tree-title-text-color-active-disabled` | `var(--c-color-primary-light-3)` | `color` |
| `--c-tree-title-text-color-disabled` | `var(--c-sys-color-content-decorative)` | `color` |
| `--c-tree-title-text-color-dragging` | `var(--c-sys-color-content-decorative)` | `color` |
| `--c-tree-title-text-color-highlight` | `var(--c-sys-color-content-primary)` | `color` |
| `--c-tree-title-text-color-hover` | `var(--c-sys-color-content-primary)` | `color` |

</div>

将覆盖设置在组件实际根节点或弹层真实挂载祖先上。例如给该元素添加下列 class，再按需替换变量值：

```css
.component-theme {
  --c-tree-drag-icon-color: var(--c-sys-color-content-brand);
}
```

显式行内样式及直接写入同一 CSS 属性的 Props 优先于样式表默认值。通过 Portal 挂载到外部容器后，普通 CSS 变量按实际 DOM 挂载位置继承；使用 ThemeProvider 时，请遵循其局部主题与弹层配置规则。局部定制请直接覆盖组件变量；仅修改后代的 system 变量不会重新计算从根继承的组件别名。内部变量不属于公共 API。

<!-- component-css-variables:end -->
