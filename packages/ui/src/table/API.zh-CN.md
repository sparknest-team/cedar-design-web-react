## API

从 `@cedar-design/ui-react/table` 导入 `Table`、`TableColumn`、`defineTableConfig` 及相关类型，从 `@cedar-design/ui-react/table/style` 导入表格样式。

当 React `Activity` 隐藏表格时，尚未完成的子行异步加载会失效；恢复显示后会清理旧的加载状态，允许用户重新展开并加载子行，旧请求保留的回调不会写入恢复后的行。

### Table Props

| 属性 | 说明 | 类型 | 默认值 |
| --- | --- | --- | --- |
| `columns` | 表格列配置数组。若子元素中包含声明式 `Table.Column`，优先使用声明式列。 | `TableColumnData[]` | `[]` |
| `data` | 表格数据记录数组。 | `TableData[]` | `[]` |
| `rowKey` | 数据记录唯一键字段名；每条记录需提供唯一的字符串或数字键值。 | `string` | `'key'` |
| `tableLayout` | 表格列宽布局模式（存在 `maxHeight` 或 `ellipsis` 列时固定使用 `'fixed'`）。 | `'auto' \| 'fixed'` | `'fixed'` |
| `fit` | 是否让未指定固定宽度的弹性列自动分配剩余可用宽度。 | `boolean` | `true` |
| `columnResizable` | 固定布局下是否允许拖拽调整列宽，并通过 `onColumnResize` 通知请求宽度。 | `boolean` | `false` |
| `height` | 约束内部滚动视口高度，数字表示像素。 | `number \| string` | `-` |
| `maxHeight` | 约束内部滚动视口最大高度，数字表示像素；与 `height` 同时传入时由 `maxHeight` 限制上限。 | `number \| string` | `-` |
| `stickyHeader` | 布尔值开启相对于外部滚动容器的粘性表头；数字表示顶部像素偏移（`0` 也会启用）。 | `boolean \| number` | `false` |
| `stickyPagination` | 布尔值开启相对于外部滚动容器的粘性分页栏；数字表示底部像素偏移（`0` 也会启用）。 | `boolean \| number` | `false` |
| `scrollbar` | 配置内置滚动条，传 `false` 时使用浏览器原生滚动条。 | `boolean \| ScrollbarProps` | `true` |
| `virtualListProps` | 虚拟滚动行配置，支持 `height`、`threshold`、`estimatedSize`、`fixedSize` 和 `buffer`。 | `VirtualViewportOptions` | `-` |
| `showHeader` | 是否显示表头。 | `boolean` | `true` |
| `size` | 表格密度尺寸。 | `'xs' \| 'sm' \| 'md' \| 'lg' \| 'xl'` | `'md'` |
| `bordered` | 是否显示外框与单元格边框，或通过 `TableBorder` 按区域细分控制。 | `boolean \| TableBorder` | `true` |
| `stripe` | 是否开启奇偶行斑马纹。 | `boolean` | `false` |
| `hoverable` | 是否开启数据行悬停高亮反馈。 | `boolean` | `true` |
| `loading` | 控制表格加载等待反馈，支持布尔值或 `Loading` 配置对象。 | `boolean \| Omit<LoadingProps, 'children'>` | `false` |
| `dir` | 表格排版方向；未设置时继承全局 `ConfigProvider` 方向。 | `'ltr' \| 'rtl'` | `-` |
| `rowClass` | 自定义数据行类名或按行计算类名函数。 | `ClassName \| ((record: TableData, rowIndex: number) => ClassName)` | `-` |
| `rowEvents` | 为数据行注入原生 `<tr>` 事件与属性。 | `(record: TableData, rowIndex: number) => HTMLAttributes<HTMLTableRowElement>` | `-` |
| `cellEvents` | 为数据单元格注入原生 `<td>` 事件与属性。 | `(record: TableData, column: TableColumnData) => TdHTMLAttributes<HTMLTableCellElement>` | `-` |
| `filterIconAlignLeft` | 表头筛选图标是否靠左对齐。 | `boolean` | `false` |
| `components` | 通过 `components.operations` 调整或替换内置拖拽手柄列、展开列和选择列的顺序与配置。 | `TableComponents` | `-` |
| `extraColumn` | 开启并配置独立渲染的业务扩展列（默认宽 `28px`、固定在右侧）。 | `boolean \| TableExtraColumnConfig` | `false` |
| `spanMethod` | 数据单元格合并计算函数。 | `(scope: { record: TableData; column: TableColumnData \| TableOperationColumn; rowIndex: number; columnIndex: number }) => { rowspan?: number; colspan?: number } \| void` | `-` |
| `spanAll` | 是否将内置操作列一并纳入单元格合并列索引计算。 | `boolean` | `false` |
| `summary` | 传 `true` 自动汇总数值列，或传入函数返回自定义汇总行记录数组。 | `boolean \| ((scope: { columns: TableColumnData[]; data: TableData[] }) => TableData[])` | `-` |
| `summaryText` | 自动汇总模式下首列显示的合计文案。 | `string` | `'Summary'` |
| `summarySpanMethod` | 汇总行单元格合并计算函数。 | `TableSpanMethod` | `-` |
| `rowSelection` | 开启复选（`'checkbox'`）或单选（`'radio'`）行选择配置。开启 `onlyCurrent` 时将选择限制在当前页，页码变更被接受后会先清空旧页选择，再处理新页的选择操作。 | `TableRowSelection` | `-` |
| `selectedKeys` | 受控的已选行键列表（优先级高于 `rowSelection.selectedRowKeys`）。 | `TableRowKey[]` | `-` |
| `defaultSelectedKeys` | 非受控初始已选行键列表，在初始化时复制独立副本。 | `TableRowKey[]` | `-` |
| `expandable` | 可展开行配置（列宽、标题、固定状态、详情渲染函数等）。 | `TableExpandable` | `-` |
| `expandedKeys` | 受控的已展开行键列表（优先级高于 `expandable.expandedRowKeys`）。 | `TableRowKey[]` | `-` |
| `defaultExpandedKeys` | 非受控初始已展开行键列表，在初始化时复制独立副本。 | `TableRowKey[]` | `-` |
| `defaultExpandAllRows` | 初始化时是否默认展开当前所有行。 | `boolean` | `false` |
| `indentSize` | 树形子行的每层缩进像素宽度。 | `number` | `16` |
| `showEmptyTree` | 子数组为空时是否仍保留树形展开占位。 | `boolean` | `false` |
| `hideExpandButtonOnEmpty` | 展开详情内容为空时是否隐藏展开按钮。 | `boolean` | `false` |
| `loadMore` | 延迟异步加载树形子行；子行加载失败后，重新操作展开按钮可再次重试加载。 | `(record: TableData, done: (children?: TableData[]) => void) => void` | `-` |
| `draggable` | 行拖拽排序配置（设置 `type` 为 `'row'` 或 `'handle'`）。拖动期间翻页会按当前预览顺序返回数据；仅当松开时源行与目标行仍处于同一父节点下且顺序实际发生变化，才会报告新顺序。 | `TableDraggable` | `-` |
| `pagination` | 默认启用分页；传 `false` 直接展示全部传入记录，也可传入配置页码、每页条数、远程 `total` 或 `container` 挂载目标（接受 DOM 元素或 CSS 选择器，移动分页栏会保留其中的交互状态与页码）。内置分页器使用表格当前接受的每页条数处理翻页与跳页。 | `boolean \| TablePaginationConfig` | `true` |
| `rowNumber` | 预留行号列配置。 | `boolean \| object` | `-` |

### Table Slots

| 属性 | 参数 / 类型 | 说明 |
| --- | --- | --- |
| `children` | `ReactNode` | 声明式 `Table.Column` 列定义，或使用 `Table.Thead`、`Table.Tbody` 等结构组件编写的自定义表格结构。 |
| `empty` | `ReactNode` | 无数据时的自定义空状态节点。 |
| `footer` | `ReactNode` | 表格底部页脚内容。 |
| `paginationLeft` | `ReactNode` | 分页栏左侧自定义区域内容。 |
| `paginationRight` | `ReactNode` | 分页栏右侧自定义区域内容。 |
| `dragHandleIcon` | `ReactNode` | `draggable.type === 'handle'` 时的自定义拖拽手柄图标。 |
| `renderCell` | `(scope: { record: TableData; column: TableColumnData; rowIndex: number }) => ReactNode` | 全局数据单元格内容渲染函数（列定义自身未提供 `render` 时生效）。 |
| `renderHeader` | `(column: TableColumnData) => ReactNode` | 全局表头标题渲染函数。 |
| `renderActions` | `(scope: { column: TableColumnData; dataIndex: string }) => ReactNode` | 表头单元格右侧附加操作区渲染函数（如挂载列管理操作菜单）。 |
| `renderExtraHeader` | `(column: TableColumnData) => ReactNode` | `extraColumn` 扩展列的表头内容渲染函数。 |
| `renderExtraCell` | `(scope: { record: TableData; column: TableColumnData; rowIndex: number }) => ReactNode` | `extraColumn` 扩展列的数据单元格渲染函数。 |
| `renderSummaryCell` | `(scope: { record: TableData; column: TableColumnData; rowIndex: number }) => ReactNode` | 汇总行单元格内容渲染函数。 |
| `renderExpandRow` | `(record: TableData) => ReactNode` | 可展开行的详情面板渲染函数。 |
| `renderExpandIcon` | `(expanded: boolean, record: TableData) => ReactNode` | 自定义展开与收起按钮图标渲染函数。 |
| `renderPagination` | `(scope: TablePaginationSlotProps) => ReactNode` | 仅替换表格管理的分页栏分页器内容，`scope` 提供 `{ page, pageSize, total, onChange, onPageSizeChange }`。 |
| `renderHead` | `(props: HTMLAttributes<HTMLTableSectionElement>) => ReactElement` | 用回调提供的属性替换原生 `<thead>` 元素，自定义结构需保留表头语义。 |
| `renderHeaderCellElement` | `(scope: TableHeaderCellElementProps) => ReactNode` | 用回调提供的 `{ column, props, surface }` 替换原生 `<th>` 元素，自定义结构需保留表头关联属性。 |
| `renderBody` | `(props: HTMLAttributes<HTMLTableSectionElement>) => ReactElement` | 用回调提供的属性替换原生 `<tbody>` 元素。 |
| `renderRow` | `(scope: { record: TableData; rowIndex: number; props: HTMLAttributes<HTMLTableRowElement> }) => ReactElement` | 用回调提供的 `{ record, rowIndex, props }` 替换原生 `<tr>` 元素，需保留行语义。 |
| `renderCellElement` | `(scope: { record: TableData; column: TableColumnData; rowIndex: number; props: TdHTMLAttributes<HTMLTableCellElement> }) => ReactElement` | 用回调提供的 `{ record, column, rowIndex, props }` 替换原生 `<td>` 元素，需保留表头关联属性。 |
| `headerSlots` | `Record<string, (scope: { column: TableColumnData }) => ReactNode>` | 按列 `titleSlotName` 映射的表头插槽渲染表。 |
| `cellSlots` | `Record<string, (scope: { record: TableData; column: TableColumnData; rowIndex: number }) => ReactNode>` | 按列 `slotName` 映射的数据单元格插槽渲染表。 |
| `filterSlots` | `Record<string, NonNullable<TableFilterable['renderContent']>>` | 按列 `filterable.slotName` 映射的自定义筛选面板渲染表。 |

### Table Events

接收选中键或展开键列表的回调各自获得一份独立的数组副本；若回调内部发起新的选择或展开/收起操作，以新操作为准，旧操作尚未发出的通知会停止。筛选回调和 `onChange` 同样分别收到筛选值的独立副本；若筛选或排序回调内调用实例方法再次修改同类条件，以新操作为准，旧操作尚未执行的更新和结果通知会停止。

| 事件 | 参数 | 说明 |
| --- | --- | --- |
| `onChange` | `(current: TableData[], extra: TableChangeExtra, sorted: TableDataWithRaw[]) => void` | 分页、排序、筛选或行拖拽变化时触发，通知当前页原始记录、变更详情 `extra` 以及完整有序结果。 |
| `onPageChange` | `(page: number) => void` | 页码变化时触发；受控模式下通过更新 `pagination` 配置接受新页码。 |
| `onPageSizeChange` | `(pageSize: number) => void` | 每页条数变化时触发；受控模式下通过更新 `pagination` 配置接受新条数。 |
| `onSorterChange` | `(field: string, direction: 'ascend' \| 'descend' \| '', effective: Sorter \| undefined) => void` | 列排序状态变更时触发；受控模式下通过更新对应列的 `sortable.sortOrder` 接受更新。 |
| `onFilterChange` | `(field: string, requested: string[], effective: Record<string, string[]>) => void` | 列筛选值变更时触发，接收独立的筛选值副本；受控模式下通过更新对应列的 `filterable.filteredValue` 接受更新。 |
| `onColumnResize` | `(dataIndex: string, width: number) => void` | 拖拽调整列宽时触发，通知列 `dataIndex` 与请求像素宽度（最小 40px）。 |
| `onSelect` | `(keys: TableRowKey[], key: TableRowKey, record: TableData) => void` | 用户勾选或取消单行选择框时触发，`keys` 为独立数组副本。 |
| `onSelectAll` | `(checked: boolean) => void` | 用户切换表头全选框时触发。 |
| `onSelectionChange` | `(keys: TableRowKey[]) => void` | 选中行键集合变化时触发，`keys` 为独立数组副本。 |
| `onSelectedKeysChange` | `(keys: TableRowKey[]) => void` | 选中行键集合变化时触发，用于受控同步 `selectedKeys`，`keys` 为独立数组副本。 |
| `onExpand` | `(key: TableRowKey, record: TableData) => void` | 用户点击展开或收起单行时触发。 |
| `onExpandedChange` | `(keys: TableRowKey[]) => void` | 展开行键集合变化时触发，`keys` 为独立数组副本。 |
| `onExpandedKeysChange` | `(keys: TableRowKey[]) => void` | 展开行键集合变化时触发，用于受控同步 `expandedKeys`，`keys` 为独立数组副本。 |
| `onHeaderClick` | `(column: TableColumnData, event: MouseEvent<HTMLTableCellElement>) => void` | 点击表头单元格时触发。 |
| `onRowClick` | `(record: TableData, event: MouseEvent<HTMLTableRowElement>) => void` | 点击数据行时触发，接收原始记录与 React 行鼠标事件。 |
| `onRowDoubleClick` | `(record: TableData, event: MouseEvent<HTMLTableRowElement>) => void` | 双击数据行时触发，接收原始记录与 React 行鼠标事件。 |
| `onRowContextMenu` | `(record: TableData, event: MouseEvent<HTMLTableRowElement>) => void` | 右键点击数据行时触发，接收原始记录与 React 行鼠标事件。 |
| `onCellClick` | `(record: TableData, column: TableColumnData, event: MouseEvent<HTMLTableCellElement>) => void` | 点击数据单元格时触发，接收原始记录、列定义与 React 单元格事件。 |
| `onCellDoubleClick` | `(record: TableData, column: TableColumnData, event: MouseEvent<HTMLTableCellElement>) => void` | 双击数据单元格时触发，接收原始记录、列定义与 React 单元格事件。 |
| `onCellContextMenu` | `(record: TableData, column: TableColumnData, event: MouseEvent<HTMLTableCellElement>) => void` | 右键点击数据单元格时触发，接收原始记录、列定义与 React 单元格事件。 |
| `onCellMouseEnter` | `(record: TableData, column: TableColumnData, event: MouseEvent<HTMLTableCellElement>) => void` | 指针进入数据单元格时触发，接收原始记录、列定义与 React 单元格事件。 |
| `onCellMouseLeave` | `(record: TableData, column: TableColumnData, event: MouseEvent<HTMLTableCellElement>) => void` | 指针离开数据单元格时触发，接收原始记录、列定义与 React 单元格事件。 |

### Table Methods

`Table` 的 `ref`（类型 `TableInstance`）提供以下命令方法：

| 方法 | 参数 / 返回值 | 说明 |
| --- | --- | --- |
| `select` | `(keys: TableRowKey \| TableRowKey[], checked?: boolean) => void` | 按当前行选择配置选中或取消选中一个或多个行键（`checked` 默认为 `true`）。 |
| `selectAll` | `(checked?: boolean) => void` | 批量选中或取消选中全部符合条件的可选行（`checked` 默认为 `true`）。 |
| `expand` | `(keys: TableRowKey \| TableRowKey[], expanded?: boolean) => void` | 展开或收起一个或多个指定行键（`expanded` 默认为 `true`）。 |
| `expandAll` | `(expanded?: boolean) => void` | 展开或收起全部可展开行（`expanded` 默认为 `true`）。 |
| `clearFilters` | `(fields?: string \| string[]) => void` | 清空筛选值；可传入单个或多个列 `dataIndex` 限定清空范围。 |
| `resetFilters` | `(fields?: string \| string[]) => void` | 将筛选值恢复为各列的 `defaultFilteredValue`；可传入单个或多个列 `dataIndex` 限定范围。 |
| `clearSorters` | `() => void` | 清空当前激活的列排序状态。 |
| `resetSorters` | `() => void` | 将列排序状态恢复为 `defaultSortOrder` 默认排序。 |

### TableColumnData Slots

| 属性 | 参数 / 类型 | 说明 |
| --- | --- | --- |
| `title` | `string \| (() => ReactNode)` | 列标题文案或标题渲染函数。 |
| `render` | `(data: { record: TableData; column: TableColumnData; rowIndex: number }) => ReactNode` | 根据当前行记录、列配置与行索引渲染该列单元格的 React 节点。 |

### TableColumn Slots

声明式列组件 `Table.Column`（或具名导出的 `TableColumn`）除接受上述全部 `TableColumnData` 列属性外，还支持以下声明式渲染属性：

| 属性 | 参数 / 类型 | 说明 |
| --- | --- | --- |
| `children` | `ReactNode` | 嵌套子级 `Table.Column` 以声明分组表头。 |
| `renderTitle` | `() => ReactNode` | 自定义该列表头标题节点。 |
| `renderCell` | `(scope: { record: TableData; column: TableColumnData; rowIndex: number }) => ReactNode` | 自定义该列数据单元格节点。 |

### TableComponents

使用原生语义结构组合自定义表格时，各结构子组件的 `ref` 分别指向对应的原生表格 DOM 节点：

| 子组件 | 实例引用类型 | 说明 |
| --- | --- | --- |
| `Table.Thead` | `TheadInstance`（`HTMLTableSectionElement`） | 原生 `<thead>` 表头分组结构组件（也可导入 `Thead`）。 |
| `Table.Tbody` | `TbodyInstance`（`HTMLTableSectionElement`） | 原生 `<tbody>` 表体分组结构组件（也可导入 `Tbody`）。 |
| `Table.Tr` | `TrInstance`（`HTMLTableRowElement`） | 原生 `<tr>` 表格行组件（支持 `expand`、`empty`、`checked` 状态修饰，也可导入 `Tr`）。 |
| `Table.Th` | `ThInstance`（`HTMLTableCellElement`） | 原生 `<th>` 表头单元格组件（支持根据 `column` 计算固定列偏移，也可导入 `Th`）。 |
| `Table.Td` | `TdInstance`（`HTMLTableCellElement`） | 原生 `<td>` 数据单元格组件（支持根据 `column` 与 `record` 渲染单元格，也可导入 `Td`）。 |

### TableCore Props

从 `@cedar-design/ui-react/table/core` 导入轻量表格 `TableCore` 及 `TableCoreProps`、`TableCoreColumn`、`TableCoreData`、`TableCoreInstance` 等类型，从 `@cedar-design/ui-react/table/core/style` 导入样式。`TableCore` 专注于原生行、分组与固定列、列宽分配及自定义渲染。

| 属性 | 说明 | 类型 | 默认值 |
| --- | --- | --- | --- |
| `columns` | 轻量表格列配置（支持分组 `children`、固定列 `fixed`、`width`、`minWidth`、`ellipsis` 与列级 `render`）。 | `TableCoreColumn[]` | `[]` |
| `data` | 轻量表格数据行数组。 | `TableCoreData[]` | `[]` |
| `rowKey` | 行唯一键字段名。 | `string` | `'key'` |
| `size` | 表格密度尺寸。 | `'xs' \| 'sm' \| 'md' \| 'lg' \| 'xl'` | `'md'` |
| `tableLayout` | 表格布局模式。 | `'fixed' \| 'auto'` | `'fixed'` |
| `fit` | 是否按比例分配可用宽度。 | `boolean` | `true` |
| `height` | 滚动视口固定高度。 | `number \| string` | `-` |
| `maxHeight` | 滚动视口最大高度。 | `number \| string` | `-` |
| `stickyHeader` | 是否启用粘性表头。 | `boolean` | `true` |
| `showHeader` | 是否显示表头。 | `boolean` | `true` |
| `bordered` | 是否显示边框。 | `boolean` | `true` |
| `stripe` | 是否显示斑马纹。 | `boolean` | `false` |
| `hoverable` | 是否启用悬停高亮。 | `boolean` | `true` |
| `loading` | 是否显示加载状态。 | `boolean` | `false` |

### TableCore Slots

| 属性 | 参数 / 类型 | 说明 |
| --- | --- | --- |
| `renderHeader` | `(scope: TableCoreHeaderScope) => ReactNode` | 全局表头单元格渲染函数（`scope` 为 `{ column }`）。 |
| `renderCell` | `(scope: TableCoreCellScope) => ReactNode` | 全局数据单元格渲染函数（`scope` 为 `{ record, column, rowIndex }`）。 |
| `headerSlots` | `Record<string, (scope: TableCoreHeaderScope) => ReactNode>` | 按 `titleSlotName` 映射的表头渲染字典。 |
| `cellSlots` | `Record<string, (scope: TableCoreCellScope) => ReactNode>` | 按 `slotName` 映射的数据单元格渲染字典。 |
| `empty` | `ReactNode` | 空数据占位内容。 |
| `footer` | `ReactNode` | 表格页脚内容。 |

### TableCore Events

| 事件 | 参数 | 说明 |
| --- | --- | --- |
| `onRowClick` | `(record: TableCoreData, event: MouseEvent<HTMLTableRowElement>) => void` | 点击数据行时触发。 |
| `onCellClick` | `(record: TableCoreData, column: TableCoreColumn, event: MouseEvent<HTMLTableCellElement>) => void` | 点击数据单元格时触发。 |
| `onHeaderClick` | `(column: TableCoreColumn, event: MouseEvent<HTMLTableCellElement>) => void` | 点击表头单元格时触发。 |

### TableCore Methods

`TableCore` 的 `ref`（类型 `TableCoreInstance`）提供以下方法：

| 方法 | 参数 / 返回值 | 说明 |
| --- | --- | --- |
| `scrollTo` | `(options: ScrollToOptions) => void` | 使用原生 `ScrollToOptions` 滚动轻量表格的内部视口。 |

## Types

```ts
import {
  defineTableConfig,
  Table,
  TABLE_EXTRA_COLUMN_KEY,
  resolveExtraColumnConfig,
  getExtraColumnWidth,
  DEFAULT_EXTRA_COLUMN_WIDTH,
  TableColumn,
  Thead,
  Tbody,
  Tr,
  Th,
  Td,
  type TableBorder,
  type TableChangeExtra,
  type TableColumnData,
  type TableColumnInstance,
  type TableColumnProps,
  type TableComponents,
  type TableData,
  type TableDataPath,
  type TableDraggable,
  type TableExpandable,
  type TableExtraColumnConfig,
  type TableFilterable,
  type TableFilterData,
  type TableHeaderCellElementProps,
  type TableInstance,
  type TableOperationColumn,
  type TablePaginationConfig,
  type TablePaginationSlotProps,
  type TableProps,
  type TableRowSelection,
  type TableSortable,
  type TbodyInstance,
  type TdInstance,
  type TheadInstance,
  type ThInstance,
  type TrInstance,
  type TypedTableColumn,
  type TypedTableConfig,
  type TypedTableExpandable,
  type TypedTableFilterable,
  type TypedTableRow,
  type TypedTableRowKey,
  type TypedTableSortable,
} from '@cedar-design/ui-react'
```

### TableColumnData

| 属性 | 说明 | 类型 | 默认值 |
| --- | --- | --- | --- |
| `dataIndex` | 数据字段路径，支持点号与数组下标访问嵌套属性。 | `string` | `-` |
| `children` | 分组表头子列配置数组。 | `TableColumnData[]` | `-` |
| `width` | 固定像素列宽；设置后不参与弹性剩余空间分配。 | `number` | `-` |
| `minWidth` | 最小像素列宽；未设置 `width` 的弹性列按 `minWidth` 比例分配剩余宽度。 | `number` | `80` |
| `align` | 列内容水平对齐方式。 | `'left' \| 'center' \| 'right'` | `-` |
| `fixed` | 将列固定在物理左侧或右侧边缘。 | `'left' \| 'right'` | `-` |
| `ellipsis` | 是否对溢出单元格长文本进行单行省略截断。 | `boolean` | `false` |
| `tooltip` | 省略截断时是否开启提示浮层（也可传入 `Tooltip` 属性对象）。鼠标悬停或键盘聚焦被截断的表头可查看完整标题；可排序表头使用同一个焦点站位同时支持显示提示与执行排序。 | `boolean \| Record<string, unknown>` | `false` |
| `sortable` | 列排序配置（`sortDirections`、`sorter`、`sortOrder`、`defaultSortOrder`）。本地排序先于本地分页执行；服务端排序可通过受控 `sortOrder` 配合 `onSorterChange` 管理。比较器需自行根据 `extra.direction` 处理升降序，传 `sorter: true` 可关闭内部排序。 | `TableSortable` | `-` |
| `filterable` | 列筛选配置（`filters`、`filter`、`multiple`、`filteredValue`、`defaultFilteredValue`、`renderContent`、`icon`、`triggerProps`、`alignLeft`）。本地筛选先于本地分页执行；服务端筛选可通过受控 `filteredValue` 配合 `onFilterChange` 管理。 | `TableFilterable` | `-` |
| `slotName` | 关联 `Table` 上 `cellSlots` 的插槽键名。 | `string` | `-` |
| `titleSlotName` | 关联 `Table` 上 `headerSlots` 的表头插槽键名。 | `string` | `-` |
| `cellClass` | 同时作用于该列表头与表体单元格的类名。 | `ClassName` | `-` |
| `headerCellClass` | 作用于该列表头单元格的类名。 | `ClassName` | `-` |
| `bodyCellClass` | 作用于该列数据单元格的类名或按行计算函数。 | `ClassName \| ((record: TableData) => ClassName)` | `-` |
| `summaryCellClass` | 作用于该列汇总行单元格的类名或按行计算函数。 | `ClassName \| ((record: TableData) => ClassName)` | `-` |
| `cellStyle` | 同时作用于该列表头与表体单元格的内联样式。 | `CSSProperties` | `-` |
| `headerCellStyle` | 作用于该列表头单元格的内联样式。 | `CSSProperties` | `-` |
| `bodyCellStyle` | 作用于该列数据单元格的内联样式或按行计算函数。 | `CSSProperties \| ((record: TableData) => CSSProperties)` | `-` |
| `summaryCellStyle` | 作用于该列汇总行单元格的内联样式或按行计算函数。 | `CSSProperties \| ((record: TableData) => CSSProperties)` | `-` |

### 功能子路径

- `@cedar-design/ui-react/table/features/sort`：独立导入表格排序状态契约（`useTableSorting` 等）；子路径 `@cedar-design/ui-react/table/features/sort/client` 提供本地客户端排序数据处理函数。
- `@cedar-design/ui-react/table/features/filter`：独立导入表格筛选状态契约（`useTableFilters` 等）；子路径 `@cedar-design/ui-react/table/features/filter/client` 提供本地客户端筛选数据处理函数。

## 可选的业务行类型配置

```tsx
import { defineTableConfig, Table } from '@cedar-design/ui-react'
import type { TableDataPath, TypedTableColumn, TypedTableConfig } from '@cedar-design/ui-react/table'

interface User {
  id: string
  name: string
  age: number
}

const users: User[] = [{ id: 'a', name: 'Alice', age: 20 }]
const config = defineTableConfig<User>({
  rowKey: 'id',
  data: users,
  columns: [{ dataIndex: 'age', render: ({ record }) => record.age.toFixed(0) }],
})

// 直接展开传给 <Table {...config} />
```

将 `config` 直接展开用于 `<Table {...config} />`，无需在业务列渲染或排序筛选回调中书写 `as any`。既有的 `TableData`、`TableColumnData`、`TableProps` 及组件属性保持兼容。类型校验发生在 `defineTableConfig<Row>(...)` 入参阶段，返回值为原 `TableProps`；运行时原样返回同一配置引用，不克隆数据或列定义、不改写排序筛选逻辑，也不额外包裹组件层级。

| 关联范围 | 强类型规则 |
| --- | --- |
| `data` / `columns` | 共享同一业务行类型 `Row`，树形 `children` 子行递归使用同一 `Row` 结构 |
| `dataIndex` | 静态校验顶层字段与嵌套路径（如 `profile.city`、`tags[0].label`、`tags.0.label`），最多递归 5 层业务结构；动态拼接字符串或超过 5 层的路径继续使用原宽类型配置 |
| `render` / `sortable` / `filterable` | `record`、排序比较器与筛选谓词参数均收窄为 `Row`，分组表头 `children` 子列同样保持关联 |
| 行级回调 | 单元格类与样式回调、`rowClass`、`expandable`、`loadMore`、`spanMethod`、`summarySpanMethod` 及自定义合计函数均关联 `Row` |
| `rowKey` | 必须显式指定 `Row` 中值类型为 `string \| number` 的顶层字段名（不支持嵌套路径） |
| `summary` | 可省略、传 `false`，或传入返回完整 `TypedTableRow<Row>[]` 的自定义合计函数；自动合计 `summary: true` 生成的汇总行不保证满足完整业务行结构，因此该强类型入口不接受 `true`（原 `TableProps` 仍支持） |

业务行 `interface` 通常**无需**显式 `extends TableData`（`TableData` 带有宽泛索引签名，会拓宽 `keyof` 并削弱字段拼写检查）；直接声明普通业务 `interface` 即可由泛型约束校验表格保留元数据的兼容性。TypeScript 类型仅覆盖编译期结构校验，服务端返回数据的合法性与 `rowKey` 唯一性仍需业务自行保证。

该类型关联仅覆盖传入 `defineTableConfig` 的配置对象本身：`Table` 上的 `cellSlots`、通用事件回调及 `components` 自定义元素替换不会自动变为 `Row` 泛型；返回的 `TableProps` 仍为既有宽类型，后续对返回对象的原地修改不再受 `Row` 约束。当行数据随 React 状态或 Props 更新时，请在组件渲染期间直接调用 `defineTableConfig<Row>({ ... })`，或使用 `useMemo(() => defineTableConfig<Row>({ ... }), [rows])` 派生最新配置。

自动合计行（`summary={true}`）可能包含汇总文案、计数值及缺省字段，列 `render({ record })` 若假定 `record` 为完整 `User` 可能出错；需要自动合计或异构树形子行时请直接使用常规 `TableProps`，使用 `defineTableConfig` 自定义 `summary` 函数时则需返回完整业务行结构。两种写法在运行时的 `Table` 行为完全一致。

## 阅读方向与滚动

`Table` 自动继承最近的 DOM / `ConfigProvider` `dir` 方向；显式传入 `dir` 属性时，服务端渲染（SSR）首屏即按指定方向输出。运行时动态切换 `dir` 会保留当前仍挂载的单元格 DOM 节点及其内部输入状态。普通数据列按阅读方向排列，显式声明 `fixed: 'left' | 'right'` 的冻结列保持物理左右侧；内部按左冻结区、滚动区、右冻结区做稳定分区，不会原地修改传入的 `columns`、`data` 或业务列索引。跨越冻结边界的多级分组表头会自动分段渲染以对齐下方正文列；省略 `align` 时单元格按阅读起始侧（inline-start）对齐，显式 `'left'` / `'right'` 保持物理左右对齐。

表头、表体、汇总行与吸底横向滚动条统一使用非负的「距阅读起始侧偏移量」同步横向滚动位置，自动抹平浏览器原生 RTL `scrollLeft` 负值差异。动态切换阅读方向时会保留该逻辑偏移量并按新视口可滚动范围钳制；虚拟滚动行的纵向定位不会干扰横向偏移。通过 Portal 挂载的吸底分页器与吸底滚动条会自动继承来源表格的阅读方向。

列宽拖拽手柄支持方向感知的鼠标/触控拖拽以及 `ArrowLeft` / `ArrowRight` 键盘调宽（基础步长 `10px`，按住 `Shift` 为 `50px`，`Home` 跳至最小列宽下限 `40px`；仍遵循固定表格布局下方可调宽的约束）。吸底滚动条同样支持 `ArrowLeft` / `ArrowRight` 与 `Home` / `End` 键盘控制，几何测量按动画帧合并并在组件卸载时自动清理。切换阅读方向不会改变行选择、排序、筛选或分页状态，也不会触发列宽变更回调。

异步树形子行（`loadMore(record, done)`）的懒加载缓存以 `WeakMap` 绑定在源行对象引用与当时 `rowKey` 值上，不同行对象即使复用相同键值也不会串用旧缓存；替换行对象、`rowKey` 或 `loadMore` 函数会使旧任务与对应缓存失效，组件卸载也会使未完成的单元格回调失效。调用 `done()`（不传参）表示本次未获取到子行，会结束当前行加载态并允许用户再次点击展开重试；调用 `done([])` 接受并缓存空子行数组，同一次加载任务仅首次 `done` 调用生效。若 `loadMore` 同步抛出异常或返回被拒绝的 `Promise`，组件会先调用 `done()` 释放行加载等待态，再将异常原样向上抛出/拒绝（`Promise` 的兑现返回值会被忽略，不能替代 `done(children)`）；`onExpand` 等普通通知回调返回的 `Promise` 不会被当作异步加载任务收集。

## CSS Variables

<!-- component-css-variables:start -->

通过以下变量定制组件外观。默认值随表中注明的主题或选择器条件变化；变量仅在对应的尺寸、变体和交互状态下生效。

<div class="token-reference-table" style="max-width: 100%; overflow-x: auto;">

| 变量 | 默认值／条件 | 影响的样式 |
| --- | --- | --- |
| `--c-table-body-background-color` | `var(--c-sys-color-surface-default)` | `background`, `background-color` |
| `--c-table-body-cell-background-color` | `var(--c-sys-color-surface-default)` | `background-color` |
| `--c-table-body-cell-text-color` | `var(--c-gray-10)` | `color` |
| `--c-table-body-min-height` | `40px` | `min-height` |
| `--c-table-body-row-background-color-active` | `var(--c-sys-color-surface-muted)` | `background-color` |
| `--c-table-body-row-active-dark-background-color` | `var(--c-color-neutral-2)` | `background-color` |
| `--c-table-body-row-background-color-hover` | `var(--c-sys-color-surface-muted)` | `background`, `background-color` |
| `--c-table-body-sorted-cell-background-color` | `var(--c-sys-color-surface-muted)` | `background-color` |
| `--c-table-body-stripe-row-background-color` | `var(--c-sys-color-surface-muted)` | `background`, `background-color` |
| `--c-table-border-color` | `var(--c-sys-color-border-default)` | `border`, `border-bottom`, `border-inline-end`, `border-inline-start`, `border-left`, `border-right`, `border-top`, `box-shadow` |
| `--c-table-border-radius` | `var(--c-sys-surface-card-border-radius)` | `border-radius`, `border-top-left-radius`, `border-top-right-radius` |
| `--c-table-border-style` | `solid` | `border`, `border-bottom`, `border-inline-end`, `border-inline-start`, `border-top` |
| `--c-table-border-width` | `var(--c-sys-surface-card-border-width)` | `border`, `border-bottom`, `border-inline-end`, `border-inline-start`, `border-top`, `bottom`, `box-shadow`, `margin` |
| `--c-table-column-handle-right` | `-4px` | `inset-inline-end` |
| `--c-table-column-handle-width` | `8px` | `width` |
| `--c-table-column-insert-empty-font-size` | `14px` | `font-size` |
| `--c-table-column-insert-empty-line-height` | `22px` | `line-height` |
| `--c-table-column-insert-empty-text-color` | `var(--c-sys-color-content-tertiary)` | `color` |
| `--c-table-column-insert-group-margin-top` | `16px` | `margin-top` |
| `--c-table-column-insert-group-title-font-size` | `12px` | `font-size` |
| `--c-table-column-insert-group-title-line-height` | `20px` | `line-height` |
| `--c-table-column-insert-group-title-margin-bottom` | `8px` | `margin-bottom` |
| `--c-table-column-insert-group-title-text-color` | `var(--c-sys-color-content-tertiary)` | `color` |
| `--c-table-column-insert-item-min-height` | `32px` | `min-height` |
| `--c-table-column-insert-max-height` | `calc(100vh - 160px)` | `max-height` |
| `--c-table-column-insert-padding` | `16px 20px` | `padding` |
| `--c-table-drag-handle-col-width` | `40px` | `max-width`, `min-width`, `width` |
| `--c-table-editable-body-cell-border-color` | `var(--c-color-white)` | `border` |
| `--c-table-empty-height` | `240px` | `height` |
| `--c-table-empty-image-size` | `48px` | `font-size`, `height`, `width` |
| `--c-table-expand-button-border-radius` | `2px` | `border-radius` |
| `--c-table-expand-button-font-size` | `12px` | `font-size` |
| `--c-table-expand-button-margin-right` | `var(--c-sys-space-2)` | `margin-inline-end` |
| `--c-table-expand-button-size` | `14px` | `height`, `line-height`, `width` |
| `--c-table-expand-content-background-color` | `var(--c-sys-color-surface-muted)` | `background-color` |
| `--c-table-expand-content-background-color-hover` | `var(--c-sys-color-surface-muted)` | `background-color` |
| `--c-table-expand-icon-background-color` | `var(--c-color-neutral-3)` | `background-color` |
| `--c-table-expand-icon-border-color` | `transparent` | `border` |
| `--c-table-expand-icon-border-width` | `var(--c-sys-border-width)` | `border` |
| `--c-table-expand-icon-col-width` | `40px` | `max-width`, `min-width`, `width` |
| `--c-table-expand-icon-color` | `var(--c-sys-color-content-secondary)` | `color` |
| `--c-table-expand-icon-background-color-hover` | `var(--c-color-neutral-4)` | `background-color` |
| `--c-table-expand-icon-border-color-hover` | `transparent` | `border-color` |
| `--c-table-expand-icon-color-hover` | `var(--c-sys-color-content-primary)` | `color` |
| `--c-table-expand-loading-icon-color` | `var(--c-sys-color-content-brand)` | `color` |
| `--c-table-extra-column-icon-color` | `var(--c-sys-color-content-secondary)` | `color` |
| `--c-table-extra-column-icon-color-hover` | `var(--c-sys-color-content-primary)` | `color` |
| `--c-table-filters-bottom-gap` | `8px` | `margin-inline-end` |
| `--c-table-filters-bottom-height` | `38px` | `height` |
| `--c-table-filters-bottom-line-height` | `38px` | `line-height` |
| `--c-table-filters-bottom-padding` | `0 12px` | `padding` |
| `--c-table-filters-icon-font-size` | `16px` | `font-size` |
| `--c-table-filters-icon-background-color-hover` | `var(--c-sys-color-fill-strong)` | `background` |
| `--c-table-filters-item-font-size` | `14px` | `font-size` |
| `--c-table-filters-item-height` | `32px` | `height` |
| `--c-table-filters-item-line-height` | `32px` | `line-height` |
| `--c-table-filters-item-padding` | `0 12px` | `padding` |
| `--c-table-filters-list-padding` | `4px 0` | `padding` |
| `--c-table-filters-popup-background-color` | `var(--c-sys-color-surface-overlay)` | `background` |
| `--c-table-filters-popup-border-color` | `var(--c-color-neutral-3)` | `border` |
| `--c-table-filters-popup-border-radius` | `var(--c-sys-radius-md)` | `border-radius` |
| `--c-table-filters-popup-box-shadow` | `var(--c-shadow1-down)` | `box-shadow` |
| `--c-table-filters-popup-max-height` | `200px` | `max-height` |
| `--c-table-filters-popup-min-width` | `100px` | `min-width` |
| `--c-table-filters-text-height` | `34px` | `height` |
| `--c-table-filters-text-line-height` | `32px` | `line-height` |
| `--c-table-filters-text-max-width` | `160px` | `max-width` |
| `--c-table-filters-text-padding-left` | `10px` | `padding-inline-start` |
| `--c-table-filters-width` | `24px` | `width` |
| `--c-table-header-cell-action-color` | `var(--c-sys-color-content-tertiary)` | `color` |
| `--c-table-header-cell-action-color-hover` | `var(--c-sys-color-content-primary)` | `color` |
| `--c-table-header-cell-action-margin-left` | `2px` | `margin-inline-start` |
| `--c-table-header-cell-background-color` | `var(--c-color-neutral-2)` | `background`, `background-color` |
| `--c-table-header-cell-text-color` | `var(--c-gray-10)` | `color` |
| `--c-table-header-filters-icon-color-active` | `var(--c-sys-color-action-primary)` | `color` |
| `--c-table-header-filters-icon-color` | `var(--c-sys-color-content-secondary)` | `color` |
| `--c-table-header-filters-icon-background-color-hover` | `var(--c-color-neutral-4)` | `background-color` |
| `--c-table-header-sorted-cell-background-color` | `var(--c-color-neutral-3)` | `background-color` |
| `--c-table-header-sorted-cell-background-color-hover` | `color-mix(in srgb, var(--c-gray-4) 50%, transparent)` | `background-color` |
| `--c-table-header-sorter-icon-color-active` | `var(--c-sys-color-action-primary)` | `color` |
| `--c-table-header-sorter-icon-color` | `var(--c-color-neutral-5)` | `color` |
| `--c-table-header-sorter-icon-down-top` | `-3px` | `top` |
| `--c-table-header-sorter-icon-font-size` | `12px` | `font-size` |
| `--c-table-header-sorter-icon-height` | `8px` | `height`, `line-height` |
| `--c-table-header-sorter-icon-left` | `1px` | `left` |
| `--c-table-header-sorter-icon-margin-left` | `var(--c-sys-space-4)` | `margin-inline-start` |
| `--c-table-header-sorter-icon-next-color` | `var(--c-color-neutral-6)` | `color` |
| `--c-table-header-sorter-icon-up-top` | `-2px` | `top` |
| `--c-table-header-sorter-icon-width` | `14px` | `width` |
| `--c-table-header-text-font-weight` | `var(--c-sys-font-weight-medium)` | `font-weight` |
| `--c-table-line-height` | `var(--c-line-height)` | `line-height` |
| `--c-table-pagination-margin` | `var(--c-sys-space-5)` | `margin-bottom`, `margin-top` |
| `--c-table-pagination-sticky-background-color` | `var(--c-sys-color-surface-page)` | `background`, `background-color` |
| `--c-table-pagination-sticky-padding` | `12px 0` | `padding` |
| `--c-table-resizing-border-color` | `var(--c-sys-color-action-primary)` | `border-inline-end-color` |
| `--c-table-selection-col-width` | `40px` | `max-width`, `min-width`, `width` |
| `--c-table-shadow-left` | `inset 6px 0 8px -3px rgba(0, 0, 0, 0.15)` | `box-shadow` |
| `--c-table-shadow-right` | `inset -6px 0 8px -3px rgba(0, 0, 0, 0.15)` | `box-shadow` |
| `--c-table-shadow-wrapper-width` | `10px` | `width` |
| `--c-table-size-lg-extra-icon-font-size` | `16px` | `font-size` |
| `--c-table-size-lg-extra-padding-horizontal` | `var(--c-sys-space-2)` | `padding` |
| `--c-table-size-lg-font-size` | `var(--c-table-size-md-font-size)` | `font-size` |
| `--c-table-size-lg-header-font-size` | `var(--c-table-size-md-header-font-size)` | `font-size` |
| `--c-table-size-lg-padding-horizontal` | `var(--c-table-size-md-padding-horizontal)` | `margin`, `padding` |
| `--c-table-size-lg-padding-vertical` | `var(--c-table-size-md-padding-vertical)` | `margin`, `padding`, `padding-block` |
| `--c-table-size-md-extra-icon-font-size` | `16px` | `font-size` |
| `--c-table-size-md-extra-padding-horizontal` | `var(--c-sys-space-2)` | `padding` |
| `--c-table-size-md-font-size` | `var(--c-sys-font-size-md)` | `font-size` |
| `--c-table-size-md-header-font-size` | `var(--c-sys-font-size-md)` | `font-size` |
| `--c-table-size-md-padding-horizontal` | `var(--c-sys-space-6)` | `margin`, `padding` |
| `--c-table-size-md-padding-vertical` | `9px` | `margin`, `padding`, `padding-block` |
| `--c-table-size-sm-extra-icon-font-size` | `14px` | `font-size` |
| `--c-table-size-sm-extra-padding-horizontal` | `var(--c-sys-space-1)` | `padding` |
| `--c-table-size-sm-font-size` | `var(--c-sys-font-size-md)` | `font-size` |
| `--c-table-size-sm-header-font-size` | `var(--c-sys-font-size-md)` | `font-size` |
| `--c-table-size-sm-padding-horizontal` | `var(--c-sys-space-6)` | `margin`, `padding` |
| `--c-table-size-sm-padding-vertical` | `5px` | `margin`, `padding`, `padding-block` |
| `--c-table-size-xs-extra-icon-font-size` | `14px` | `font-size` |
| `--c-table-size-xs-extra-padding-horizontal` | `var(--c-sys-space-1)` | `padding` |
| `--c-table-size-xs-font-size` | `var(--c-sys-font-size-xs)` | `font-size` |
| `--c-table-size-xs-header-font-size` | `var(--c-sys-font-size-xs)` | `font-size` |
| `--c-table-size-xs-padding-horizontal` | `var(--c-sys-space-6)` | `margin`, `padding` |
| `--c-table-size-xs-padding-vertical` | `2px` | `margin`, `padding`, `padding-block` |
| `--c-table-sticky-scrollbar-height` | `16px` | `height` |
| `--c-table-sticky-scrollbar-opacity` | `0.8` | `opacity` |
| `--c-table-tfoot-background-color` | `var(--c-color-neutral-2)` | `background-color` |
| `--c-table-th-actions-margin-left` | `8px` | `margin-inline-start` |
| `--c-table-transition-duration` | `var(--c-sys-motion-duration-fast)` | `transition` |
| `--c-table-transition-timing-function` | `var(--c-transition-timing-function-linear)` | `transition` |

</div>

将覆盖设置在组件实际根节点或弹层真实挂载祖先上。例如给该元素添加下列 class，再按需替换变量值：

```css
.component-theme {
  --c-table-body-cell-text-color: var(--c-gray-10);
}
```

显式行内样式及直接写入同一 CSS 属性的 Props 优先于样式表默认值。通过 Portal 挂载到外部容器后，普通 CSS 变量按实际 DOM 挂载位置继承；使用 ThemeProvider 时，请遵循其局部主题与弹层配置规则。局部定制请直接覆盖组件变量；仅修改后代的 system 变量不会重新计算从根继承的组件别名。内部变量不属于公共 API。

<!-- component-css-variables:end -->
