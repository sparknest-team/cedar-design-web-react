## 基础示例

### 基础用法

<demo src="__demos__/BasicOrders.zh-CN.tsx"></demo>

### 轻量表格与独立排序筛选

通过 TableCore 的独立入口渲染数据。点击排序按钮切换耗时顺序，勾选后只显示待办项。

<demo src="__demos__/CoreDeliveryChecklist.zh-CN.tsx"></demo>

### 空数据

<demo src="__demos__/EmptyOrders.zh-CN.tsx"></demo>

## 列宽、布局与固定列

### 列宽配置场景

<demo src="__demos__/AdaptiveColumns.zh-CN.tsx"></demo>

### 固定列

<demo src="__demos__/FrozenOrderColumns.zh-CN.tsx"></demo>

### 分组表头与固定列

<demo src="__demos__/GroupedFrozenOrders.zh-CN.tsx"></demo>

### 布局、自适应与拖拽调宽

<demo src="__demos__/ResizableOrderColumns.zh-CN.tsx"></demo>

### 自动滚动与高度设置

<demo src="__demos__/AutomaticOrderScroll.zh-CN.tsx"></demo>

## 表头与列结构

### 分组表头

<demo src="__demos__/GroupedOrderHeaders.zh-CN.tsx"></demo>

### 文本省略和提示

<demo src="__demos__/OrderTrackingTooltip.zh-CN.tsx"></demo>

聚焦或悬停截断的运单号表头可查看完整标题。按 Enter 排序，或按 Tab 前往筛选按钮。用分隔条加宽该列，直到标题完整显示。

### 单元格合并

<demo src="__demos__/MergeDeliveryZones.zh-CN.tsx"></demo>

### 总结行

<demo src="__demos__/TableSummary.zh-CN.tsx"></demo>

### 自定义单元格与本页小计

<demo src="__demos__/CustomCell.zh-CN.tsx"></demo>

## 滚动与粘性定位

### 纵向滚动（height）

<demo src="__demos__/OrderScroll.zh-CN.tsx"></demo>

### 流体高度（max-height）

<demo src="__demos__/FluidOrderHeight.zh-CN.tsx"></demo>

### 固定列 + 固定表头

<demo src="__demos__/FrozenOrders.zh-CN.tsx"></demo>

### 表头吸顶（页面滚动）

<demo src="__demos__/StickyOrderHeader.zh-CN.tsx"></demo>

### 分页吸底（页面滚动）

<demo src="__demos__/StickyOrderPager.zh-CN.tsx"></demo>

### 粘性表头、分页与横向滚动条

切换分页内容与挂载位置，检查翻页时表头和横向滚动条的位置。

<demo src="__demos__/StickyOrderLayout.zh-CN.tsx"></demo>

### 只替换分页内容，保留 Table 的吸底布局

使用自定义控件设置页码和每页行数。表格负责切分数据，并在分页栏上方保留同步的横向滚动条。

<demo src="./__demos__/ManagedTablePagination.zh-CN.tsx"></demo>

### 分页挂载到外部容器

先翻页并填写备注，再把分页栏移到表格内部、外部元素或选择器指定的位置。页码和备注随分页栏一起移动。

<demo src="./__demos__/ExternalTablePagination.zh-CN.tsx"></demo>

## 选择与数据交互

### 行选择器

<demo src="__demos__/CrossPageOrders.zh-CN.tsx"></demo>

### 行选择器（单选框）

<demo src="__demos__/SelectOneOrder.zh-CN.tsx"></demo>

### 展开行

<demo src="__demos__/ExpandOrderDetails.zh-CN.tsx"></demo>

### 树形数据展示

<demo src="__demos__/DeliveryTree.zh-CN.tsx"></demo>

### 排序和筛选

<demo src="__demos__/FilterAndSortOrders.zh-CN.tsx"></demo>

### 可拖拽表格

<demo src="__demos__/DragOrderRow.zh-CN.tsx"></demo>

### 拖拽锚点

<demo src="__demos__/DragOrderHandle.zh-CN.tsx"></demo>

### 可编辑表格

<demo src="__demos__/EditOrderDestinations.zh-CN.tsx"></demo>

### 排序与分页

<demo src="__demos__/PaginatedOrders.zh-CN.tsx"></demo>

## 列管理与渲染定制

### 自定义表头 / 列管理

<demo src="__demos__/ManageOrderColumns.zh-CN.tsx"></demo>

### 保存与恢复列布局

<demo src="__demos__/SaveOrderColumns.zh-CN.tsx"></demo>

### 自定义筛选菜单

<demo src="__demos__/OrderAmountFilter.zh-CN.tsx"></demo>

### 自定义渲染

<demo src="__demos__/DeclaredOrderColumns.zh-CN.tsx"></demo>

### 自定义表格元素

<demo src="__demos__/CustomTableElements.zh-CN.tsx"></demo>

### 自定义表头元素

<demo src="__demos__/CustomHeader.zh-CN.tsx"></demo>

### 自定义行

<demo src="__demos__/CustomRow.zh-CN.tsx"></demo>

### 自定义表体

<demo src="__demos__/CustomBody.zh-CN.tsx"></demo>

## 异步与大数据

### 子树懒加载

<demo src="__demos__/LoadDeliveryBranches.zh-CN.tsx"></demo>

### 异步目录

<demo src="__demos__/SearchOrderColumns.zh-CN.tsx"></demo>

### 虚拟列表

<demo src="__demos__/VirtualInventoryDemo.zh-CN.tsx"></demo>

## 业务组合

### 关联业务行与列类型

<demo src="__demos__/TypedShipmentConfig.zh-CN.tsx"></demo>

### 任务筛选与数据联动

<demo src="__demos__/ShipmentWorkbench.zh-CN.tsx"></demo>

### 表格属性

<demo src="__demos__/ToggleTableAttributes.zh-CN.tsx"></demo>

### 轻量入口与功能组合

<demo src="__demos__/ComposeOrderTables.zh-CN.tsx"></demo>

### 配送检查清单

<demo src="__demos__/DeliveryChecklistDemo.zh-CN.tsx"></demo>

## 加载与等待

### 手动加载

<demo src="__demos__/LoadingOrders.zh-CN.tsx"></demo>

### 原生表格内容的加载状态

<demo src="__demos__/NativeOrderLoading.zh-CN.tsx"></demo>
