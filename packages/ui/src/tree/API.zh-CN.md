## API

从 `@cedar-design/ui-react/tree` 导入 `Tree` 及公开类型（`TreeProps`、`TreeInstance`、`TreeNodeData`、`TreeFieldNames`、`TreeNodeStatus`、`TreeNodeValue`、`TreeFilterNode`、`TreeLoadMore`、`TreeSelectableType`、`TreeCheckableType`、`TreeCheckedStrategy`、`TreeDropPosition`）。按需加载样式时导入 `@cedar-design/ui-react/tree/style`。

`Activity` 隐藏时会使进行中的节点加载失效，隐藏期间保留的展开操作不会启动新加载。恢复显示后可以重新展开节点触发加载，旧请求迟到的失败不会向恢复后的树报错。

根容器同时支持透传原生 `HTMLAttributes<HTMLDivElement>` 属性。

### Tree 属性

| 属性 | 类型 | 默认值 | 说明 |
| --- | --- | --- | --- |
| `data` | `readonly TreeNodeData[]` | `[]` | 嵌套树节点数据；请为各节点提供稳定的字符串或数字标识（`TreeNodeValue`）。异步追加子节点时需更新 `data`。 |
| `fieldNames` | `TreeFieldNames` | `{}` | 自定义节点字段映射，支持映射 `value`、`label`、`children`、`disabled`、`isLeaf`、`disableCheckbox`、`checkable`、`icon`。 |
| `size` | `'xs' \| 'sm' \| 'md' \| 'lg' \| 'xl'` | `'md'` | 树节点尺寸（`ComponentSize`）。 |
| `showLine` | `boolean` | `false` | 是否显示层级连接线。 |
| `blockNode` | `boolean` | `false` | 节点标题区是否占满整行宽度。 |
| `animation` | `boolean` | `true` | 分支展开与收起时是否启用过渡动画。 |
| `virtualListProps` | `Omit<ListVirtualListProps, 'itemKey'>` | `-` | 虚拟滚动配置；项目唯一标识（`itemKey`）由树内部管理。 |
| `loadMore` | `(node: TreeNodeData) => Promise<void>` | `-` | 异步加载非叶节点的子节点（`TreeLoadMore`）；提供该属性后叶节点由 `isLeaf` 标记决定。 |
| `searchValue` | `string` | `''` | 当前搜索关键词（按节点标签不区分大小写匹配，并保留匹配项祖先路径）。 |
| `filterTreeNode` | `(node: TreeNodeData) => boolean` | `-` | 自定义节点筛选判断函数（`TreeFilterNode`），匹配项及其祖先路径保持可见。 |
| `selectable` | `boolean \| ((node: TreeNodeData, info: { level: number; isLeaf: boolean }) => boolean)` | `true` | 是否启用节点点击选择，支持布尔值或节点判断函数（`TreeSelectableType`）。 |
| `multiple` | `boolean` | `false` | 是否允许选择多个节点。 |
| `selectedValues` | `TreeNodeValue[]` | `-` | 受控的选中节点值数组。 |
| `defaultSelectedValues` | `TreeNodeValue[]` | `[]` | 非受控模式下的初始选中节点值数组。 |
| `disableSelectActionOnly` | `boolean` | `false` | 开启后，禁用选择的节点仅停用选择行为，仍保留普通节点样式。 |
| `actionOnNodeClick` | `'expand'` | `-` | 设为 `'expand'` 时，点击节点行可同时展开或收起对应分支。 |
| `checkable` | `boolean \| ((node: TreeNodeData, info: { level: number; isLeaf: boolean }) => boolean)` | `false` | 是否显示节点复选框，支持布尔值或节点判断函数（`TreeCheckableType`）。 |
| `checkedValues` | `TreeNodeValue[]` | `-` | 受控的勾选节点值数组。 |
| `defaultCheckedValues` | `TreeNodeValue[]` | `[]` | 非受控模式下的初始勾选节点值数组。 |
| `halfCheckedValues` | `TreeNodeValue[]` | `-` | `checkStrictly` 为 `true` 时受控指定的半选节点值数组。 |
| `checkStrictly` | `boolean` | `false` | 是否关闭父子节点勾选关联，使父子节点独立勾选。 |
| `onlyCheckLeaf` | `boolean` | `false` | 初始化或同步勾选状态时是否仅按叶节点计算父级关联勾选。 |
| `checkedStrategy` | `'all' \| 'parent' \| 'child'` | `'all'` | 勾选结果回传键值策略（`TreeCheckedStrategy`）：返回全部已勾选节点、仅合并父节点或仅返回叶节点。 |
| `expandedValues` | `TreeNodeValue[]` | `-` | 受控的展开节点值数组。 |
| `defaultExpandedValues` | `TreeNodeValue[]` | `-` | 非受控模式下的初始展开节点值数组。 |
| `defaultExpandAll` | `boolean` | `true` | 未指定 `defaultExpandedValues` 时是否在初始化时默认展开全部含有子节点的分支。 |
| `defaultExpandSelected` | `boolean` | `false` | `defaultExpandAll` 为 `false` 时，初始化是否自动展开初始选中节点的祖先路径。 |
| `defaultExpandChecked` | `boolean` | `false` | `defaultExpandAll` 为 `false` 时，初始化是否自动展开初始勾选节点的祖先路径。 |
| `autoExpandParent` | `boolean` | `true` | 使用 `defaultExpandedValues` 初始化时是否自动展开这些节点的全部祖先路径。 |
| `draggable` | `boolean` | `false` | 是否开启树节点拖拽（也可由单个节点的 `TreeNodeData.draggable` 覆盖）。 |
| `allowDrop` | `(target: { dropNode: TreeNodeData; dropPosition: TreeDropPosition }) => boolean` | `-` | 校验候选落点是否允许释放；`dropPosition` 的 `-1`、`0`、`1` 分别表示目标节点之前、内部和之后。若在 `allowDrop` 执行期间同步替换源节点或目标节点，本次释放会被取消。 |

### Tree 渲染属性

| 属性 | 参数 / 类型 | 说明 |
| --- | --- | --- |
| `renderLabel` | `(node: TreeNodeData, status: TreeNodeStatus) => ReactNode` | 自定义节点标题文本内容。 |
| `renderExtra` | `(node: TreeNodeData, status: TreeNodeStatus) => ReactNode` | 自定义节点标题右侧的尾部附加内容；尾部操作可独立点击，不会触发节点选择。 |
| `renderIcon` | `(scope: TreeNodeStatus & { node: TreeNodeData }) => ReactNode` | 自定义节点前缀图标（节点数据自身提供 `icon` 时优先使用节点 `icon`）。 |
| `renderSwitcherIcon` | `(node: TreeNodeData, status: TreeNodeStatus) => ReactNode` | 自定义分支展开/收起切换图标。 |
| `renderLoadingIcon` | `(node: TreeNodeData, status: TreeNodeStatus) => ReactNode` | 自定义异步加载中的节点切换区图标。 |
| `renderDragIcon` | `(scope: TreeNodeStatus & { node: TreeNodeData }) => ReactNode` | 自定义可拖拽节点的拖拽手柄图标（节点数据提供 `dragIcon` 时优先使用节点 `dragIcon`）。 |

### Tree 事件回调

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

### Tree 实例方法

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

### TreeNodeData 属性

`TreeNodeData` 支持附加任意业务字段（可通过 `fieldNames` 映射）：

| 属性 | 类型 | 默认值 | 说明 |
| --- | --- | --- | --- |
| `value` | `string \| number` | `-` | 节点唯一标识（`TreeNodeValue`）。 |
| `label` | `string` | `-` | 节点显示标签文本。 |
| `children` | `readonly TreeNodeData[]` | `-` | 子节点数组。 |
| `disabled` | `boolean` | `false` | 是否禁用当前节点。 |
| `isLeaf` | `boolean` | `-` | 在启用 `loadMore` 懒加载时显式标记是否为叶节点。 |
| `selectable` | `boolean` | `-` | 覆盖当前节点是否允许被选中。 |
| `checkable` | `boolean` | `-` | 覆盖当前节点是否显示复选框。 |
| `disableCheckbox` | `boolean` | `false` | 是否单独禁用当前节点的复选框交互。 |
| `draggable` | `boolean` | `-` | 覆盖当前节点是否可拖拽及作为拖拽落点。 |

### TreeNodeData 渲染属性

各节点渲染函数接收当前节点的 `TreeNodeStatus`（包含 `loading`、`checked`、`selected`、`indeterminate`、`expanded`、`isLeaf`）：

| 属性 | 参数 / 类型 | 说明 |
| --- | --- | --- |
| `icon` | `(status: TreeNodeStatus) => ReactNode` | 自定义当前节点的前缀图标。 |
| `switcherIcon` | `(status: TreeNodeStatus) => ReactNode` | 自定义当前节点的展开/收起切换图标。 |
| `loadingIcon` | `(status: TreeNodeStatus) => ReactNode` | 自定义当前节点异步加载时的切换区图标。 |
| `dragIcon` | `(status: TreeNodeStatus) => ReactNode` | 自定义当前节点的拖拽手柄图标。 |
