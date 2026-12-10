# Tree 树

左右方向键遵循当前焦点控件的阅读方向。通过 Portal 渲染且 DOM 未指定方向时，使用 ConfigProvider 提供的方向。RTL 下，左键展开分支或进入第一个子项，右键收起分支或返回父项。

从 `@cedar-design/ui-react/tree` 导入 Tree，从 `@cedar-design/ui-react/tree/style` 导入样式。每个节点通过 `value` 标识，`label` 显示名称，`children` 保存子节点。可用 `fieldNames` 映射业务字段。数字和字符串是不同的标识。

- `selectedValues` 和 `expandedValues` 支持受控用法，通过 `onSelect` 和 `onExpand` 接收新值与原始节点。非受控用法支持 `defaultSelectedValues` 和 `defaultExpandedValues`。
- `multiple` 允许多选。单选时再次选择同一节点仍保留选中。禁用节点会被键盘导航跳过。
- `defaultExpandSelected` 初始展开选中节点的祖先。`searchValue` 按名称筛选，`filterTreeNode` 可追加条件。匹配节点的祖先会保留，分支的展开状态由调用方控制。
- Tab 聚焦树，上下键移动，Home 和 End 跳至首尾。向右展开或进入子节点，向左收起或返回父节点。RTL 布局下左右键互换。Enter 或空格选择活动节点。

用 `aria-label` 或 `aria-labelledby` 为树命名。实例提供 `getSelectedNodes()`、`getExpandedNodes()`、`selectNode()`、`expandNode()`、`selectAll()` 和 `expandAll()`。

## 复选

设置 `checkable` 后，点击复选框或在活动节点上按空格即可勾选。父子节点默认联动，部分子节点勾选时父节点显示半选。禁用复选框的分支会隔开上下级的勾选操作。按 Enter 仍然选择节点。

`checkedValues` 与 `onCheck` 可构成受控状态。`checkedStrategy` 支持返回全部勾选节点（all）、最高层已勾选节点（parent）或已勾选叶子（child）。回调同时提供原始节点和半选节点。`checkStrictly` 使各节点独立，此时可以通过 `halfCheckedValues` 控制半选显示。实例提供 `checkNode()`、`checkAll()`、`getCheckedNodes()` 和 `getHalfCheckedNodes()`。

## 按需加载

传入 `loadMore(node)` 后，展开尚无子节点的分支会启动加载。将子节点写入该节点的 `children`，再让 Promise 完成。通过 `isLeaf: true` 标记无需加载的叶子，可用 `fieldNames.isLeaf` 映射业务字段。加载期间节点显示忙碌状态，重复展开共用同一次请求。失败时 `onLoadError(error, node)` 收到错误和原始节点，可以再次展开重试。替换节点对象或加载函数会使旧请求失效。

设置 `virtualListProps.height` 可启用虚拟滚动。`estimatedSize` 指定行高估值，`buffer` 指定视口两侧预渲染的行数。实例方法 `scrollIntoView({ value, align: "top" })` 可定位到展开且符合筛选条件的节点，也可传入从 0 开始的 `index`。对齐方式支持 `top`、`bottom` 和 `auto`。

开启 `draggable` 可拖动节点标题，节点自己的 `draggable` 可覆盖树的设置。标题上四分之一、中央区域、下四分之一分别对应落点 -1、0、1。用 `allowDrop({ dropNode, dropPosition })` 限制目标，在 `onDrop({ dragNode, dropNode, dropPosition, e })` 中更新数据顺序。拖放回调提供原始节点记录。可通过 `renderDragIcon` 自定义拖动图标，作用域包含原始节点与展开、选择、勾选和加载状态。

树默认展开所有已有子节点的分支。需要按选中节点初始化展开范围时，设置 `defaultExpandAll={false}` 和 `defaultExpandSelected`。开启 `showLine` 可显示层级连接线、分支加减号和叶子图标。`blockNode` 让节点标题占满剩余行宽，默认按内容宽度显示。

普通列表默认按分支实际高度展开和收起。设置 `animation={false}` 或在系统中启用减少动态效果可立即切换。收起中的子节点会立即退出交互和无障碍导航。当前虚拟列表直接更新可见行。

## 完整示例

- [部门目录](__demos__/TreeDemo.zh-CN.tsx)
- [拖动发布清单条目](__demos__/TreeDragDemo.zh-CN.tsx)
- [按需加载团队](__demos__/TreeLoadDemo.zh-CN.tsx)
- [虚拟滚动门店目录](__demos__/TreeVirtualDemo.zh-CN.tsx)

[按键查找树节点](./__demos__/TreeUtilityDirectory.zh-CN.tsx)
