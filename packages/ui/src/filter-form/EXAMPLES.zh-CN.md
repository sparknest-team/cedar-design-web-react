## 基本示例

### 项目筛选

按地区、状态、负责人、关键词和时间范围组合筛选，点击搜索查看条件，或点击重置清空条件。

<demo src="./__demos__/FilterFormDemo.zh-CN.tsx"></demo>

### 直接放在表格上方

输入订单号或客户名称，表格会立即更新。

<demo src="./__demos__/OrderFiltersAboveTable.zh-CN.tsx"></demo>

### 用卡片包裹筛选区

选择订单状态后点击查询。重置会清空草稿并恢复全部订单。

<demo src="./__demos__/OrderFiltersInCard.zh-CN.tsx"></demo>

## 字段与内容

### 注册字段组件

通过 `fieldMap` 里的名称复用组件和默认属性。关键词字段覆盖注册的占位文案。

<demo src="./__demos__/RegisteredFilterFields.zh-CN.tsx"></demo>

## 异步数据

### 异步加载选项

加载分类和标签后可选择条件并查询。加载期间仍可输入名称。

<demo src="./__demos__/AsyncFilterOptions.zh-CN.tsx"></demo>

### 返回缓存的筛选表单

隐藏筛选表单，送达排队结果，再重新显示表单。查询草稿保持原样。编辑可见字段后按 Enter 提交。此示例使用 React 19.2 的 Activity。

<demo src="./__demos__/CachedFilterForm.zh-CN.tsx"></demo>
