## 基础示例

### 基本用法

为每个节点赋予全局唯一的 `value`，`label` 为该节点显示的内容。

<demo src="./__demos__/TreeDemo.zh-CN.tsx"></demo>

## 外观与布局

### 树节点密度与连接线

比较节点尺寸、整行占位和连接线；选择策略、拖拽与异步子节点保持独立。

<demo src="./__demos__/Density.zh-CN.tsx"></demo>

## 节点选择与状态

### 多选

为 `CTree` 设置 `multiple` 属性可以启用多选。

<demo src="./__demos__/MultipleSelection.zh-CN.tsx"></demo>

### 带复选框的树

为 `CTree` 添加 `checkable` 属性即可使树具有复选框功能，也支持通过 `checkStrictly` 取消父子节点关联。

<demo src="./__demos__/CheckableTree.zh-CN.tsx"></demo>

### 受控选择与展开

`selectedValues`、`checkedValues`、`expandedValues` 属性均可受控，可在对应的 `onSelect` / `onCheck` / `onExpand` 回调中自行控制更新。

<demo src="./__demos__/ControlledTree.zh-CN.tsx"></demo>

### 设置回填方式

为 `CTree` 设置 `checkedStrategy` 可以定制勾选时的回填方式。

<demo src="./__demos__/CheckedStrategies.zh-CN.tsx"></demo>

## 节点内容定制

### 定制节点图标

节点图标可以通过 `renderIcon` 全局指定，也可以通过节点的 `icon` 属性单独指定。

<demo src="./__demos__/NodeIcon.zh-CN.tsx"></demo>

### 定制组件图标

节点的切换器图标支持在 `CTree` 的 `renderSwitcherIcon` 与节点的 `switcherIcon` 两个维度上定制，其中节点配置优先级较高。

<demo src="./__demos__/CustomIcons.zh-CN.tsx"></demo>

### 定制额外节点

`CTree` 提供了 `renderExtra` 回调，可以在节点右侧定制额外操作，并支持函数形式的 `checkable` 与 `selectable`。

<demo src="./__demos__/RenderExtra.zh-CN.tsx"></demo>

### 自定义字段名称

通过 `fieldNames` 可以自定义 `data` 中的字段名映射。

<demo src="./__demos__/FieldNames.zh-CN.tsx"></demo>

## 搜索与拖拽

### 搜索树

通过 `searchValue` 按节点标签进行不区分大小写的搜索，并保留匹配节点的祖先路径。

<demo src="./__demos__/SearchTree.zh-CN.tsx"></demo>

### 搜索与筛选

`searchValue` 与 `filterTreeNode` 同时传入时取交集，满足条件的节点及其祖先路径会被保留。

<demo src="./__demos__/SearchFilterTree.zh-CN.tsx"></demo>

### 拖拽

拖到节点中部可移入该分支，拖到上缘或下缘可在同级节点之间插入。打开复选框后，「制定计划」的复选框不可用，「审核变更」不显示复选框。

<demo src="./__demos__/TreeDragDemo.zh-CN.tsx"></demo>

## 异步与虚拟滚动

### 动态加载

先尝试批量展开，再点工程部的展开按钮加载子节点。用同一个实例再次批量展开，即可读到新加载的分支。

<demo src="./__demos__/TreeLoadDemo.zh-CN.tsx"></demo>

### 虚拟列表

通过指定 `virtualListProps` 来开启虚拟列表，在大量数据时获得高性能表现。

<demo src="./__demos__/TreeVirtualDemo.zh-CN.tsx"></demo>

## 更多示例

### 受控选中与节点操作

使用按钮展开目录并选中库存。可多选节点，也可单独查看详情。详情操作保留当前选中项。

<demo src="./__demos__/ControlledDirectory.zh-CN.tsx"></demo>

### 查找并展示可选树节点

组合树工具函数检索可选择节点并同步树选中状态。

<demo src="./__demos__/TreeUtilityDirectory.zh-CN.tsx"></demo>

### 搜索与自定义字段

组合 `fieldNames`、`searchValue` 与 `renderExtra` 检索自定义字段目录。

<demo src="./__demos__/SearchDirectory.zh-CN.tsx"></demo>

### 节点加载失败后重试

节点异步加载失败时触发 `onLoadError` 通知，再次展开节点即可重试。

<demo src="./__demos__/TreeLoadRetry.zh-CN.tsx"></demo>
