# TableColumnManager 列管理器

从 `@cedar-design/ui-react/table-column-manager` 引入默认组件和 `useTableColumnManager`，并引入同一入口下的 `/style`。与 Table 一起使用时，也要引入 Table 的样式。

将表格的初始列传给 Hook 的 `defaultColumns`，将可选列目录传给 `columnDefinitions`。表格使用 `manager.columns`，列管理器接收 `manager.managerProps` 和 `manager.managerRef`。调用 `manager.open()` 时，抽屉从当前表格复制列配置。确认会应用编辑，取消会保留表格原状。在 Table 的 `renderActions` 中渲染 `manager.HeaderAction`，并传入 `column` 和 `manager.columnActions(dataIndex)`，即可从表头插入、改名、冻结和删除列。

| 接口 | 用法 |
| --- | --- |
| value、defaultValue、onChange | 独立使用列管理器时，以 ColumnManagerItem 数组控制已选列或设置初始值。 |
| inline、open、onOpenChange | inline 将穿梭框放在页面中。使用抽屉时，通过 open 管理显示状态。 |
| onConfirm | 返回包含 columns、version、items、layout 的结果。 |
| options、loadOptions、remoteSearch、fallbackItem | 设置本地候选、加载目录、搜索候选，以及为目录之外的选中项提供名称。onLoadError 的第二个参数区分 catalog 和 search。 |
| manager.state、restore、resetToDefault | 保存 state 到业务存储；用 await manager.restore(saved) 恢复，或调用 resetToDefault() 重置。 |
| columnSource | search 接收 {keyword} 并返回含 items 的一页结果；resolve 接收缺失的 dataIndex 数组，返回对应定义。 |
| handleColumnResize | 接收 dataIndex 和像素宽度，将用户调整的列宽纳入持久化状态。 |

在默认列上设置 `manager.required` 可锁定必选列。持久化数据使用轻量列定义；自定义渲染函数由当前列、默认列注册表或 `createColumn` 提供。

## 完整示例

- [配置订单表格列](__demos__/ColumnManagerDemo.zh-CN.tsx)

Hook 返回的组件绑定类型为 `TableColumnManagerBindings`，实例类型为 `TableColumnManagerExposed`。`getEditInitialValues` 返回的 `EditColumnState` 包含列标题与分组标题。`InsertColumnContext` 指定参照列和插入方向。
