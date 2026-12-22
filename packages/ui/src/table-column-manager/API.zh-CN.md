## API

从 `@cedar-design/ui-react/table-column-manager` 导入 `TableColumnManager`、`TableColumnHeaderAction`、`useTableColumnManager` 及相关状态与工具函数。按需加载样式时导入 `@cedar-design/ui-react/table-column-manager/style`。

替换列数据源后，已保存的加载和搜索方法会读取当前最新数据源；旧数据源已发出的请求即使晚于新请求完成，也不会覆盖当前候选目录。

### TableColumnManager Props

| 属性 | 说明 | 类型 | 默认值 |
| --- | --- | --- | --- |
| `value` | 受控的已选列条目列表（包含顺序、自定义标题、冻结方向与列宽覆盖）。 | `ColumnManagerItem[]` | `-` |
| `defaultValue` | 非受控模式下的初始已选列条目列表。 | `ColumnManagerItem[]` | `[]` |
| `columns` | 当前表格列配置，用于在确认或读取结果时重建可渲染的表格列。 | `TableColumnData[]` | `[]` |
| `options` | 本地候选列定义或候选分组列表。 | `ColumnDefinitions` | `[]` |
| `loadOptions` | 异步加载候选列目录的方法。 | `() => Promise<ColumnDefinitions>` | `-` |
| `remoteSearch` | 候选目录远程搜索回调。 | `(query: string) => Promise<void>` | `-` |
| `registryColumns` | 用于查找并复用已存列渲染配置的基准表格列集合。 | `TableColumnData[]` | `-` |
| `columnDefaults` | 重建新增列或缺失列时合并的默认列属性。 | `Partial<TableColumnData>` | `-` |
| `createColumn` | 根据候选列定义自定义构建 `TableColumnData` 的工厂函数。 | `(definition: ColumnDefinition) => TableColumnData` | `-` |
| `fallbackItem` | 候选目录中未命中已存 `dataIndex` 时的兜底列定义解析函数。 | `(key: string) => ColumnDefinition \| undefined` | `-` |
| `insertAt` | 新增列的插入锚点与左右侧位置（`{ dataIndex: string; side: 'left' \| 'right' }`）。 | `ColumnManagerInsertAt` | `-` |
| `placeholder` | 候选列搜索框的占位提示文本。 | `string` | `-` |
| `inline` | 是否以内联面板形式渲染穿梭编辑器（为 `false` 时包裹在 `Drawer` 抽屉中）。 | `boolean` | `false` |
| `open` | 抽屉模式下的受控显示状态。 | `boolean` | `false` |
| `drawerTitle` | 抽屉标题（英文环境默认为 `'Customize columns'`）。 | `string` | `'自定义列'` |
| `drawerWidth` | 抽屉宽度。 | `string \| number` | `720` |
| `actionDialogs` | 插入列与编辑列操作弹窗的绑定属性，通常由 `useTableColumnManager` 返回的 `managerProps` 自动注入。 | `ColumnActionDialogsProps` | `-` |

### TableColumnManager Events

| 事件 | 参数 | 说明 |
| --- | --- | --- |
| `onValueChange` | `(items: ColumnManagerItem[]) => void` | 穿梭器编辑列顺序或显隐后首先触发，报告新的列条目列表。 |
| `onChange` | `(items: ColumnManagerItem[]) => void` | 在 `onValueChange` 之后触发，报告新的列条目列表。 |
| `onOpenChange` | `(open: boolean) => void` | 抽屉请求打开或关闭时触发。 |
| `onConfirm` | `(result: ColumnManagerResult) => void` | 点击抽屉确认按钮时触发，报告包含持久化状态与重建后表格列的 `ColumnManagerResult`。 |
| `onLoadError` | `(cause: unknown, source: 'catalog' \| 'search') => void` | `loadOptions` 加载候选目录或 `remoteSearch` 远程搜索抛出错误时触发。 |

### TableColumnManager Methods

通过 `ref`（类型 `TableColumnManagerInstance`）可调用以下方法：

| 方法 | 参数 / 返回值 | 说明 |
| --- | --- | --- |
| `getResult` | `() => ColumnManagerResult` | 根据当前编辑条目、候选目录和基准列即时生成 `ColumnManagerResult`。 |
| `resetInitialKeys` | `() => void` | 将当前已选列键列表重设为新增列插入位置的比较基线。 |
| `loadCatalog` | `() => Promise<void>` | 手动重新触发 `loadOptions` 加载候选列定义。 |

### TableColumnHeaderAction Props

`TableColumnHeaderAction` 用于在表头单元格中渲染列操作下拉菜单（插入、编辑、冻结、取消冻结与删除）。

| 属性 | 说明 | 类型 | 默认值 |
| --- | --- | --- | --- |
| `column` | 当前表头对应的列配置（用于无障碍命名与判断当前冻结状态）。 | `TableColumnData` | `-` |
| `actions` | 允许展示的菜单操作键列表。 | `readonly HeaderActionKey[]` | `['insert-left', 'insert-right', 'freeze-left', 'freeze-right', 'unfreeze', 'edit', 'delete']` |

### TableColumnHeaderAction Events

| 事件 | 参数 | 说明 |
| --- | --- | --- |
| `onInsert` | `(side: 'left' \| 'right') => void` | 选择向左或向右插入列时触发。 |
| `onFreeze` | `(side: 'left' \| 'right') => void` | 选择冻结到左侧或右侧时触发。 |
| `onUnfreeze` | `() => void` | 选择取消冻结时触发。 |
| `onEdit` | `() => void` | 选择编辑列名称与分组标题时触发。 |
| `onDelete` | `() => void` | 选择移除该列时触发。 |

### useTableColumnManager Options

`useTableColumnManager(options)` 根据默认列与候选数据源生成表格列、列管理器绑定属性和表头操作句柄。

| 属性 | 说明 | 类型 | 默认值 |
| --- | --- | --- | --- |
| `defaultColumns` | 必填，带可选 `manager.required` 必选规则的默认表格列配置。 | `ManagedTableColumn[]` | `-` |
| `headerActions` | 表头操作菜单启用项列表。 | `readonly HeaderActionKey[]` | `defaultHeaderActions` |
| `columnDefinitions` | 本地静态候选列定义及分组目录。 | `ColumnDefinitions` | `-` |
| `columnSource` | 远程列定义数据源（提供 `search` 搜索与 `resolve` 按 `dataIndex` 批量补全能力）。 | `ColumnDefinitionSource` | `-` |
| `columnDefaults` | 新建列时合并的默认 `TableColumnData` 属性。 | `Partial<TableColumnData>` | `-` |
| `createColumn` | 自定义由 `ColumnDefinition` 构建 `TableColumnData` 的函数。 | `(definition: ColumnDefinition) => TableColumnData` | `-` |

### useTableColumnManager Return Members

| 成员 | 类型 / 签名 | 说明 |
| --- | --- | --- |
| `columns` | `TableColumnData[]` | 当前可直接传给 `Table` 的列配置数组。 |
| `managerProps` | `TableColumnManagerBindings` | 直接透传给 `TableColumnManager` 的受控绑定属性与弹窗配置。 |
| `managerRef` | `{ current: TableColumnManagerInstance \| null }` | 绑定到 `TableColumnManager` 的实例引用。 |
| `state` | `ColumnManagerState` | 当前可持久化的带版本布局状态（含 `version`、`items` 及可选 `layout`）。 |
| `open` | `() => void` | 同步当前状态为草稿并打开列管理抽屉。 |
| `close` | `() => void` | 关闭列管理抽屉。 |
| `confirm` | `(result?: ColumnManagerResult) => void` | 应用给定的 `ColumnManagerResult`（未传时从 `managerRef` 读取）并关闭抽屉。 |
| `restore` | `(state: unknown) => Promise<void>` | 校验、补全远程列定义并恢复持久化列状态。 |
| `resetToDefault` | `() => void` | 将表格列与列宽重置回 `defaultColumns` 初始布局。 |
| `handleColumnResize` | `(dataIndex: string, width: number) => void` | 配合 `Table` 的 `onColumnResize` 记录用户拖拽后的列宽覆盖。 |
| `headerActions` | `readonly HeaderActionKey[]` | 当前生效的表头操作菜单键列表。 |
| `columnActions` | `(dataIndex: string) => TableColumnManagerHeaderActionBindings` | 生成指定列的 `TableColumnHeaderAction` 事件绑定对象。 |
| `openInsert` | `(dataIndex: string, side: 'left' \| 'right') => void` | 打开锚定在指定列左侧或右侧的插入列弹窗。 |
| `openEdit` | `(dataIndex: string) => void` | 打开指定列的列名与一级分组标题编辑弹窗。 |

## Types

```ts
import {
  COLUMN_MANAGER_STATE_VERSION,
  TableColumnManager,
  useTableColumnManager,
  TableColumnHeaderAction,
  applyInsertAt,
  applyInsertToLayout,
  applyColumnEdit,
  applyColumnFixed,
  buildColumnsFromState,
  buildColumnsResult,
  findLeafColumn,
  flattenCatalog,
  flattenTableColumns,
  getColumnEditInitialValues,
  getLeafGroupTitles,
  groupKeyFromTitle,
  layoutFromColumns,
  mapLeafColumns,
  mergeLayoutByAdjacentGroupTitles,
  normalizeColumnManagerState,
  stateFromCatalog,
  stateFromColumns,
  type ColumnCatalog,
  type ColumnCatalogGroup,
  type ColumnCatalogItem,
  type ColumnDefinition,
  type ColumnDefinitionGroup,
  type ColumnDefinitions,
  type ColumnDefinitionSearchParams,
  type ColumnDefinitionSearchResult,
  type ColumnDefinitionSource,
  type ColumnEditInput,
  type ColumnManagerDefaultState,
  type ColumnManagerInsertAt,
  type ColumnManagerItem,
  type ColumnManagerLayoutNode,
  type ColumnManagerMeta,
  type ColumnManagerResult,
  type ColumnManagerState,
  type EditColumnState,
  type HeaderActionKey,
  type InsertColumnContext,
  type ManagedTableColumn,
  type TableColumnManagerBindings,
  type TableColumnManagerDrawerProps,
  type TableColumnManagerExpose,
  type TableColumnManagerHeaderActionBindings,
  type TableColumnManagerInstance,
  type TableColumnManagerProps,
  type UseTableColumnManagerOptions,
  type UseTableColumnManagerReturn,
} from '@cedar-design/ui-react'
```

### State Types and Helpers

| 导出项 | 类型 / 签名 | 说明 |
| --- | --- | --- |
| `ColumnManagerState` | `{ version: 2; items: ColumnManagerItem[]; layout?: ColumnManagerLayoutNode[] }` | 带版本号的持久化列状态，保存有序叶子列及可选顶层分组布局快照。 |
| `ColumnManagerResult` | `ColumnManagerState & { columns: TableColumnData[] }` | 列管理计算结果，在 `ColumnManagerState` 基础上包含重建后的 `TableColumnData[]`。 |
| `normalizeColumnManagerState` | `(params: { state: unknown; catalog: ColumnDefinitions; defaultState?: ColumnManagerDefaultState }) => ColumnManagerState` | 校验并规范化外部持久化状态，自动补全缺失的 `required` 必选列并按左冻结、常规、右冻结排序。 |
| `stateFromColumns` | `(columns: TableColumnData[], catalog?: ColumnDefinitions, options?: { widthKeys?: ReadonlySet<string> }) => ColumnManagerState` | 从当前表格列配置提取持久化 `ColumnManagerState`。 |
| `buildColumnsFromState` | `(params) => TableColumnData[]` | 根据持久化状态、候选目录和基准列直接重建可渲染的 `TableColumnData[]`。 |
| `buildColumnsResult` | `(params) => ColumnManagerResult` | 重建可渲染列并同时返回规范化后的 `ColumnManagerResult`。 |
| `flattenCatalog` | `(catalog?: ColumnDefinitions) => ColumnDefinition[]` | 展平候选目录分组，按顺序返回所有候选叶子列定义。 |
| `flattenTableColumns` | `(columns?: TableColumnData[]) => TableColumnData[]` | 递归展开分组表头，按顺序返回所有带 `dataIndex` 的叶子数据列。 |
| `applyColumnEdit` | `(params: { columns: TableColumnData[]; catalog: ColumnDefinitions; edit: ColumnEditInput }) => ColumnManagerResult` | 更新指定列的名称与一级分组标题（相邻同名分组自动合并）并返回新结果。 |
| `applyColumnFixed` | `(params: { items: ColumnManagerItem[]; dataIndex: string; fixed?: 'left' \| 'right' }) => ColumnManagerItem[]` | 设置或取消指定列的左右冻结状态，并按冻结区规则重排叶子列顺序。 |
| `applyInsertAt` | `(resultKeys: string[], prevKeys: string[], insertAt?: ColumnManagerInsertAt) => string[]` | 将本轮新增的列键插入到锚点列的左侧或右侧位置。 |
| `TableColumnManagerProps` | `interface` | `TableColumnManager` 组件的属性类型。 |
| `TableColumnManagerInstance` | `interface` | `TableColumnManager` 组件的 `ref` 实例类型。 |
| `UseTableColumnManagerOptions` | `interface` | `useTableColumnManager` Hook 的入参配置类型。 |
| `UseTableColumnManagerReturn` | `type` | `useTableColumnManager` Hook 的返回值类型。 |

## CSS Variables

<!-- component-css-variables:start -->

本组件未声明独立的公共 CSS 变量。请使用本页公开的配置与布局入口。 组合控件的外观复用 `checkbox`、`dialog`、`drawer`、`input`、`menu`、`transfer` 的公共变量；共享变量可能同时影响同一 DOM 子树中的其他控件。

内部自定义属性与测量中间值属于实现细节，不作为业务定制 API。

<!-- component-css-variables:end -->
