列表页筛选项。FilterForm **不内置**输入组件，通过 `fields[].component` 直接传入组件（也可使用可选的 `fieldMap` 注册表），避免无用依赖进包。

持久化（记住筛选）由业务侧自行处理：组件只通过 `value` 与 `onValueChange` 同步值，不读写 storage。

## 基础示例

### 基础用法

在 `fields` 中直接传入组件并配置字段。宽屏会自动多列展示，超出时可展开/收起。

操作区按按钮实际宽度自适应预留列数，展开/收起与操作按钮始终保持一行，并与字段控件顶边对齐。收起时操作区位于首行右侧；展开后字段使用完整列布局，操作区位于最后一行右侧，末行空间不足时另起一行靠右。容器或按钮宽度变化时自动重新计算预留空间。单列/双列折叠默认保留一行字段和独立操作行，避免只剩按钮。展开/收起为原生按钮，支持 Tab 聚焦、Enter/空格操作并提供 `aria-expanded`。行间距默认 `16px`，可由 `gridProps.rowGap` 覆盖。

<demo src="./__demos__/FilterFormBasic.zh-CN.tsx"></demo>

```tsx
import { Input, Select, type FilterFormField } from "@cedar-design/ui-react";

const fields: FilterFormField[] = [
  { field: "keyword", label: "关键词", component: Input },
  {
    field: "status",
    label: "状态",
    component: Select,
    props: { options: [{ label: "启用", value: "enabled" }] },
  },
];
```

所有字段组件统一使用 `value` / `onValueChange` 同步值。自定义组件也应遵循该协议；其他协议可通过包装组件适配。值同步与 FilterForm 的防抖 `onChange` 通知独立，`autoEmitChange: false` 时值仍会即时同步。

### 直接放在表格上方

筛选栏和表格左边缘对齐。输入订单号或客户名称，表格会实时显示匹配的订单。

<demo src="./__demos__/OrderFiltersAboveTable.zh-CN.tsx"></demo>

### 用 Card 包裹筛选区

由 `outline` Card 提供边框、背景和内边距。选择订单状态后点击查询，或点击重置恢复全部订单。

<demo src="./__demos__/OrderFiltersInCard.zh-CN.tsx"></demo>

## 内容与展示

### 可选组件注册表

需要复用组件默认属性或使用后端 JSON schema 时，可通过 `fieldMap` 注册组件，字段的 `component` 填写注册表 key。注册表支持直接传组件或 `{ component, defaultProps }`，字段 `props` 覆盖注册表默认属性。未注册的字符串 key 不渲染。

<demo src="./__demos__/RegisteredFilterFields.zh-CN.tsx"></demo>

## 异步与动态数据

### 异步 options

选项统一通过字段 `props.options` 传入。根据状态或 `useMemo` 动态构造 `fields`，接口返回后即可更新选项。关闭折叠（`collapsible={false}`）时适合筛选项较少的场景。

<demo src="./__demos__/AsyncFilterOptions.zh-CN.tsx"></demo>
