## Table API

从 `@cedar-design/ui-react/table` 导入 `Table`、`TableColumn`、`defineTableConfig` 及相关类型，从 `@cedar-design/ui-react/table/style` 导入表格样式。

当 React `Activity` 隐藏表格时，尚未完成的子行异步加载会失效；恢复显示后会清理旧的加载状态，允许用户重新展开并加载子行，旧请求保留的回调不会写入恢复后的行。

### Table 属性

| 属性 | 类型 | 默认值 | 说明 |
| --- | --- | --- | --- |
| `columns` | `TableColumnData[]` | `[]` | 表格列配置数组。若子元素中包含声明式 `Table.Column`，优先使用声明式列。 |
| `data` | `TableData[]` | `[]` | 表格数据记录数组。 |
| `rowKey` | `string` | `'key'` | 数据记录唯一键字段名；每条记录需提供唯一的字符串或数字键值。 |
| `tableLayout` | `'auto' \| 'fixed'` | `'fixed'` | 表格列宽布局模式（存在 `maxHeight` 或 `ellipsis` 列时固定使用 `'fixed'`）。 |
| `fit` | `boolean` | `true` | 是否让未指定固定宽度的弹性列自动分配剩余可用宽度。 |
| `columnResizable` | `boolean` | `false` | 固定布局下是否允许拖拽调整列宽，并通过 `onColumnResize` 通知请求宽度。 |
| `height` | `number \| string` | `-` | 约束内部滚动视口高度，数字表示像素。 |
| `maxHeight` | `number \| string` | `-` | 约束内部滚动视口最大高度，数字表示像素；与 `height` 同时传入时由 `maxHeight` 限制上限。 |
| `stickyHeader` | `boolean \| number` | `false` | 布尔值开启相对于外部滚动容器的粘性表头；数字表示顶部像素偏移（`0` 也会启用）。 |
| `stickyPagination` | `boolean \| number` | `false` | 布尔值开启相对于外部滚动容器的粘性分页栏；数字表示底部像素偏移（`0` 也会启用）。 |
| `scrollbar` | `boolean \| ScrollbarProps` | `true` | 配置内置滚动条，传 `false` 时使用浏览器原生滚动条。 |
| `virtualListProps` | `VirtualViewportOptions` | `-` | 虚拟滚动行配置，支持 `height`、`threshold`、`estimatedSize`、`fixedSize` 和 `buffer`。 |
| `showHeader` | `boolean` | `true` | 是否显示表头。 |
| `size` | `'xs' \| 'sm' \| 'md' \| 'lg' \| 'xl'` | `'md'` | 表格密度尺寸。 |
| `bordered` | `boolean \| TableBorder` | `true` | 是否显示外框与单元格边框，或通过 `TableBorder` 按区域细分控制。 |
| `stripe` | `boolean` | `false` | 是否开启奇偶行斑马纹。 |
| `hoverable` | `boolean` | `true` | 是否开启数据行悬停高亮反馈。 |
| `loading` | `boolean \| Omit<LoadingProps, 'children'>` | `false` | 控制表格加载等待反馈，支持布尔值或 `Loading` 配置对象。 |
| `dir` | `'ltr' \| 'rtl'` | `-` | 表格排版方向；未设置时继承全局 `ConfigProvider` 方向。 |
| `rowClass` | `ClassName \| ((record: TableData, rowIndex: number) => ClassName)` | `-` | 自定义数据行类名或按行计算类名函数。 |
| `rowEvents` | `(record: TableData, rowIndex: number) => HTMLAttributes<HTMLTableRowElement>` | `-` | 为数据行注入原生 `<tr>` 事件与属性。 |
| `cellEvents` | `(record: TableData, column: TableColumnData) => TdHTMLAttributes<HTMLTableCellElement>` | `-` | 为数据单元格注入原生 `<td>` 事件与属性。 |
| `filterIconAlignLeft` | `boolean` | `false` | 表头筛选图标是否靠左对齐。 |
| `components` | `TableComponents` | `-` | 通过 `components.operations` 调整或替换内置拖拽手柄列、展开列和选择列的顺序与配置。 |
| `extraColumn` | `boolean \| TableExtraColumnConfig` | `false` | 开启并配置独立渲染的业务扩展列（默认宽 `28px`、固定在右侧）。 |
| `spanMethod` | `(scope: { record: TableData; column: TableColumnData \| TableOperationColumn; rowIndex: number; columnIndex: number }) => { rowspan?: number; colspan?: number } \| void` | `-` | 数据单元格合并计算函数。 |
| `spanAll` | `boolean` | `false` | 是否将内置操作列一并纳入单元格合并列索引计算。 |
| `summary` | `boolean \| ((scope: { columns: TableColumnData[]; data: TableData[] }) => TableData[])` | `-` | 传 `true` 自动汇总数值列，或传入函数返回自定义汇总行记录数组。 |
| `summaryText` | `string` | `'Summary'` | 自动汇总模式下首列显示的合计文案。 |
| `summarySpanMethod` | `TableSpanMethod` | `-` | 汇总行单元格合并计算函数。 |
| `rowSelection` | `TableRowSelection` | `-` | 开启复选（`'checkbox'`）或单选（`'radio'`）行选择配置。开启 `onlyCurrent` 时将选择限制在当前页，页码变更被接受后会先清空旧页选择，再处理新页的选择操作。 |
| `selectedKeys` | `TableRowKey[]` | `-` | 受控的已选行键列表（优先级高于 `rowSelection.selectedRowKeys`）。 |
| `defaultSelectedKeys` | `TableRowKey[]` | `-` | 非受控初始已选行键列表，在初始化时复制独立副本。 |
| `expandable` | `TableExpandable` | `-` | 可展开行配置（列宽、标题、固定状态、详情渲染函数等）。 |
| `expandedKeys` | `TableRowKey[]` | `-` | 受控的已展开行键列表（优先级高于 `expandable.expandedRowKeys`）。 |
| `defaultExpandedKeys` | `TableRowKey[]` | `-` | 非受控初始已展开行键列表，在初始化时复制独立副本。 |
| `defaultExpandAllRows` | `boolean` | `false` | 初始化时是否默认展开当前所有行。 |
| `indentSize` | `number` | `16` | 树形子行的每层缩进像素宽度。 |
| `showEmptyTree` | `boolean` | `false` | 子数组为空时是否仍保留树形展开占位。 |
| `hideExpandButtonOnEmpty` | `boolean` | `false` | 展开详情内容为空时是否隐藏展开按钮。 |
| `loadMore` | `(record: TableData, done: (children?: TableData[]) => void) => void` | `-` | 延迟异步加载树形子行；子行加载失败后，重新操作展开按钮可再次重试加载。 |
| `draggable` | `TableDraggable` | `-` | 行拖拽排序配置（设置 `type` 为 `'row'` 或 `'handle'`）。拖动期间翻页会按当前预览顺序返回数据；仅当松开时源行与目标行仍处于同一父节点下且顺序实际发生变化，才会报告新顺序。 |
| `pagination` | `boolean \| TablePaginationConfig` | `true` | 默认启用分页；传 `false` 直接展示全部传入记录，也可传入配置页码、每页条数、远程 `total` 或 `container` 挂载目标（接受 DOM 元素或 CSS 选择器，移动分页栏会保留其中的交互状态与页码）。内置分页器使用表格当前接受的每页条数处理翻页与跳页。 |
| `rowNumber` | `boolean \| object` | `-` | 预留行号列配置。 |

### Table 渲染属性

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
| `renderHead` | `TableHeadRenderer` | 用回调提供的属性替换原生 `<thead>` 元素，自定义结构需保留表头语义。 |
| `renderHeaderCellElement` | `TableHeaderCellElementRenderer` | 用回调提供的 `{ column, props, surface }` 替换原生 `<th>` 元素，自定义结构需保留表头关联属性。 |
| `renderBody` | `TableBodyRenderer` | 用回调提供的属性替换原生 `<tbody>` 元素。 |
| `renderRow` | `TableRowRenderer` | 用回调提供的 `{ record, rowIndex, props }` 替换原生 `<tr>` 元素，需保留行语义。 |
| `renderCellElement` | `TableCellElementRenderer` | 用回调提供的 `{ record, column, rowIndex, props }` 替换原生 `<td>` 元素，需保留表头关联属性。 |
| `headerSlots` | `Record<string, (scope: { column: TableColumnData }) => ReactNode>` | 按列 `titleSlotName` 映射的表头插槽渲染表。 |
| `cellSlots` | `Record<string, (scope: { record: TableData; column: TableColumnData; rowIndex: number }) => ReactNode>` | 按列 `slotName` 映射的数据单元格插槽渲染表。 |
| `filterSlots` | `Record<string, NonNullable<TableFilterable['renderContent']>>` | 按列 `filterable.slotName` 映射的自定义筛选面板渲染表。 |

### Table 事件回调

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

### Table 实例方法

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

### TableColumnData 列属性

| 属性 | 类型 | 默认值 | 说明 |
| --- | --- | --- | --- |
| `dataIndex` | `string` | `-` | 数据字段路径，支持点号与数组下标访问嵌套属性。 |
| `children` | `TableColumnData[]` | `-` | 分组表头子列配置数组。 |
| `width` | `number` | `-` | 固定像素列宽；设置后不参与弹性剩余空间分配。 |
| `minWidth` | `number` | `80` | 最小像素列宽；未设置 `width` 的弹性列按 `minWidth` 比例分配剩余宽度。 |
| `align` | `'left' \| 'center' \| 'right'` | `-` | 列内容水平对齐方式。 |
| `fixed` | `'left' \| 'right'` | `-` | 将列固定在物理左侧或右侧边缘。 |
| `ellipsis` | `boolean` | `false` | 是否对溢出单元格长文本进行单行省略截断。 |
| `tooltip` | `boolean \| Record<string, unknown>` | `false` | 省略截断时是否开启提示浮层（也可传入 `Tooltip` 属性对象）。鼠标悬停或键盘聚焦被截断的表头可查看完整标题；可排序表头使用同一个焦点站位同时支持显示提示与执行排序。 |
| `sortable` | `TableSortable` | `-` | 列排序配置（`sortDirections`、`sorter`、`sortOrder`、`defaultSortOrder`）。本地排序先于本地分页执行；服务端排序可通过受控 `sortOrder` 配合 `onSorterChange` 管理。比较器需自行根据 `extra.direction` 处理升降序，传 `sorter: true` 可关闭内部排序。 |
| `filterable` | `TableFilterable` | `-` | 列筛选配置（`filters`、`filter`、`multiple`、`filteredValue`、`defaultFilteredValue`、`renderContent`、`icon`、`triggerProps`、`alignLeft`）。本地筛选先于本地分页执行；服务端筛选可通过受控 `filteredValue` 配合 `onFilterChange` 管理。 |
| `slotName` | `string` | `-` | 关联 `Table` 上 `cellSlots` 的插槽键名。 |
| `titleSlotName` | `string` | `-` | 关联 `Table` 上 `headerSlots` 的表头插槽键名。 |
| `cellClass` | `ClassName` | `-` | 同时作用于该列表头与表体单元格的类名。 |
| `headerCellClass` | `ClassName` | `-` | 作用于该列表头单元格的类名。 |
| `bodyCellClass` | `ClassName \| ((record: TableData) => ClassName)` | `-` | 作用于该列数据单元格的类名或按行计算函数。 |
| `summaryCellClass` | `ClassName \| ((record: TableData) => ClassName)` | `-` | 作用于该列汇总行单元格的类名或按行计算函数。 |
| `cellStyle` | `CSSProperties` | `-` | 同时作用于该列表头与表体单元格的内联样式。 |
| `headerCellStyle` | `CSSProperties` | `-` | 作用于该列表头单元格的内联样式。 |
| `bodyCellStyle` | `CSSProperties \| ((record: TableData) => CSSProperties)` | `-` | 作用于该列数据单元格的内联样式或按行计算函数。 |
| `summaryCellStyle` | `CSSProperties \| ((record: TableData) => CSSProperties)` | `-` | 作用于该列汇总行单元格的内联样式或按行计算函数。 |

### TableColumnData 渲染属性

| 属性 | 参数 / 类型 | 说明 |
| --- | --- | --- |
| `title` | `string \| (() => ReactNode)` | 列标题文案或标题渲染函数。 |
| `render` | `(data: { record: TableData; column: TableColumnData; rowIndex: number }) => ReactNode` | 根据当前行记录、列配置与行索引渲染该列单元格的 React 节点。 |

### Table.Column 渲染属性

声明式列组件 `Table.Column`（或具名导出的 `TableColumn`）除接受上述全部 `TableColumnData` 列属性外，还支持以下声明式渲染属性：

| 属性 | 参数 / 类型 | 说明 |
| --- | --- | --- |
| `children` | `ReactNode` | 嵌套子级 `Table.Column` 以声明分组表头。 |
| `renderTitle` | `() => ReactNode` | 自定义该列表头标题节点。 |
| `renderCell` | `(scope: { record: TableData; column: TableColumnData; rowIndex: number }) => ReactNode` | 自定义该列数据单元格节点。 |

### 表格结构子组件

使用原生语义结构组合自定义表格时，各结构子组件的 `ref` 分别指向对应的原生表格 DOM 节点：

| 子组件 | 实例引用类型 | 说明 |
| --- | --- | --- |
| `Table.Thead` | `TheadInstance`（`HTMLTableSectionElement`） | 原生 `<thead>` 表头分组结构组件（也可导入 `Thead`）。 |
| `Table.Tbody` | `TbodyInstance`（`HTMLTableSectionElement`） | 原生 `<tbody>` 表体分组结构组件（也可导入 `Tbody`）。 |
| `Table.Tr` | `TrInstance`（`HTMLTableRowElement`） | 原生 `<tr>` 表格行组件（支持 `expand`、`empty`、`checked` 状态修饰，也可导入 `Tr`）。 |
| `Table.Th` | `ThInstance`（`HTMLTableCellElement`） | 原生 `<th>` 表头单元格组件（支持根据 `column` 计算固定列偏移，也可导入 `Th`）。 |
| `Table.Td` | `TdInstance`（`HTMLTableCellElement`） | 原生 `<td>` 数据单元格组件（支持根据 `column` 与 `record` 渲染单元格，也可导入 `Td`）。 |

### TableCore 属性

从 `@cedar-design/ui-react/table/core` 导入轻量表格 `TableCore` 及 `TableCoreProps`、`TableCoreColumn`、`TableCoreData`、`TableCoreInstance` 等类型，从 `@cedar-design/ui-react/table/core/style` 导入样式。`TableCore` 专注于原生行、分组与固定列、列宽分配及自定义渲染。

| 属性 | 类型 | 默认值 | 说明 |
| --- | --- | --- | --- |
| `columns` | `TableCoreColumn[]` | `[]` | 轻量表格列配置（支持分组 `children`、固定列 `fixed`、`width`、`minWidth`、`ellipsis` 与列级 `render`）。 |
| `data` | `TableCoreData[]` | `[]` | 轻量表格数据行数组。 |
| `rowKey` | `string` | `'key'` | 行唯一键字段名。 |
| `size` | `'xs' \| 'sm' \| 'md' \| 'lg' \| 'xl'` | `'md'` | 表格密度尺寸。 |
| `tableLayout` | `'fixed' \| 'auto'` | `'fixed'` | 表格布局模式。 |
| `fit` | `boolean` | `true` | 是否按比例分配可用宽度。 |
| `height` | `number \| string` | `-` | 滚动视口固定高度。 |
| `maxHeight` | `number \| string` | `-` | 滚动视口最大高度。 |
| `stickyHeader` | `boolean` | `true` | 是否启用粘性表头。 |
| `showHeader` | `boolean` | `true` | 是否显示表头。 |
| `bordered` | `boolean` | `true` | 是否显示边框。 |
| `stripe` | `boolean` | `false` | 是否显示斑马纹。 |
| `hoverable` | `boolean` | `true` | 是否启用悬停高亮。 |
| `loading` | `boolean` | `false` | 是否显示加载状态。 |

### TableCore 渲染属性

| 属性 | 参数 / 类型 | 说明 |
| --- | --- | --- |
| `renderHeader` | `(scope: TableCoreHeaderScope) => ReactNode` | 全局表头单元格渲染函数（`scope` 为 `{ column }`）。 |
| `renderCell` | `(scope: TableCoreCellScope) => ReactNode` | 全局数据单元格渲染函数（`scope` 为 `{ record, column, rowIndex }`）。 |
| `headerSlots` | `Record<string, (scope: TableCoreHeaderScope) => ReactNode>` | 按 `titleSlotName` 映射的表头渲染字典。 |
| `cellSlots` | `Record<string, (scope: TableCoreCellScope) => ReactNode>` | 按 `slotName` 映射的数据单元格渲染字典。 |
| `empty` | `ReactNode` | 空数据占位内容。 |
| `footer` | `ReactNode` | 表格页脚内容。 |

### TableCore 事件回调

| 事件 | 参数 | 说明 |
| --- | --- | --- |
| `onRowClick` | `(record: TableCoreData, event: MouseEvent<HTMLTableRowElement>) => void` | 点击数据行时触发。 |
| `onCellClick` | `(record: TableCoreData, column: TableCoreColumn, event: MouseEvent<HTMLTableCellElement>) => void` | 点击数据单元格时触发。 |
| `onHeaderClick` | `(column: TableCoreColumn, event: MouseEvent<HTMLTableCellElement>) => void` | 点击表头单元格时触发。 |

### TableCore 实例方法

`TableCore` 的 `ref`（类型 `TableCoreInstance`）提供以下方法：

| 方法 | 参数 / 返回值 | 说明 |
| --- | --- | --- |
| `scrollTo` | `(options: ScrollToOptions) => void` | 使用原生 `ScrollToOptions` 滚动轻量表格的内部视口。 |

### 类型化配置与特性子路径

- `defineTableConfig<Row>(config: TypedTableConfig<Row>): TableProps`：针对业务记录类型 `Row` 提供强类型的 `dataIndex` 嵌套路径（最多 5 层）、`rowKey`、排序器、筛选器与渲染回调类型校验，原样返回可直接传给 `Table` 的配置对象。
- `@cedar-design/ui-react/table/features/sort`：独立导入表格排序状态契约（`useTableSorting` 等）；子路径 `@cedar-design/ui-react/table/features/sort/client` 提供本地客户端排序数据处理函数。
- `@cedar-design/ui-react/table/features/filter`：独立导入表格筛选状态契约（`useTableFilters` 等）；子路径 `@cedar-design/ui-react/table/features/filter/client` 提供本地客户端筛选数据处理函数。
