对于文件夹、分类目录、组织架构等层级较多的内容，树可以清楚显示它们的层级关系，并具有展开、收起、选择等交互功能。

## 基础示例

### 基础用法

为每个节点赋予全局唯一的 `value`（必填项），`label` 为该节点显示的内容。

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

为 `CTree` 添加 `checkable` 属性即可使树具有复选框功能，支持通过 `defaultCheckedValues` 指定默认勾选节点，或通过 `checkStrictly` 取消父子节点关联。

<demo src="./__demos__/CheckableTree.zh-CN.tsx"></demo>

### 双向绑定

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

节点的切换器与加载图标支持在 `CTree`（如 `renderSwitcherIcon`、`renderLoadingIcon`）与节点属性（`switcherIcon`、`loadingIcon`）两个维度上定制，其中节点配置优先级较高。

<demo src="./__demos__/CustomIcons.zh-CN.tsx"></demo>

### 定制额外节点

`CTree` 提供了 `renderExtra` 回调，可以在节点右侧定制额外内容，并支持函数形式的 `checkable` 与 `selectable`。

<demo src="./__demos__/RenderExtra.zh-CN.tsx"></demo>

### 自定义 data 的字段名称

通过 `fieldNames` 可以自定义 `data` 中的字段名映射。

<demo src="./__demos__/FieldNames.zh-CN.tsx"></demo>

## 搜索与拖拽

### 搜索树

通过 `searchValue` 按节点标签进行不区分大小写的搜索，并保留匹配节点的祖先路径。

<demo src="./__demos__/SearchTree.zh-CN.tsx"></demo>

### 搜索与筛选

`searchValue` 对 `label`（或 `fieldNames.label` 映射字段）执行不区分大小写的包含匹配；`filterTreeNode` 提供额外的节点筛选，两者同时传入时取交集。匹配节点的祖先保留以维持层级。筛选不会修改展开状态：如果匹配节点位于收起的分支中，需要先展开对应祖先才能看到它。

<demo src="./__demos__/SearchFilterTree.zh-CN.tsx"></demo>

TreeSelect 的搜索、远程候选和大小写规则由 TreeSelect 自身管理，不受此处独立 Tree 的搜索配置替代。

### 拖拽

拖到节点中部可移入该分支，拖到上缘或下缘可在同级节点之间插入。打开复选框后，「制定计划」的复选框不可用，「审核变更」不显示复选框。

<demo src="./__demos__/TreeDragDemo.zh-CN.tsx"></demo>

## 异步与虚拟滚动

### 动态加载

`loadMore(node)` 是业务提供的异步加载函数。节点等待时标记 `aria-busy`；失败后停止等待并通过 `onLoadError(error, node)` 通知，可再次展开节点重试。旧节点、已替换加载函数或卸载后的过期请求不更新节点，也不发过期错误。业务函数负责更新自己的数据。

<demo src="./__demos__/TreeLoadDemo.zh-CN.tsx"></demo>

### 虚拟列表

通过指定 `virtualListProps` 来开启虚拟列表，在大量数据时获得高性能表现。

<demo src="./__demos__/TreeVirtualDemo.zh-CN.tsx"></demo>
