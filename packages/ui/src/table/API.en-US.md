## API

Import `Table`, `TableColumn`, `defineTableConfig`, and their types from `@cedar-design/ui-react/table`. Import `@cedar-design/ui-react/table/style` for the table styles.

When React `Activity` hides a table, pending child-row loads are retired. Restoring the table clears their loading indicator so the row can be expanded and loaded again, and results retained by an older load cannot populate the restored row.

### Table Props

| Prop | Description | Type | Default |
| --- | --- | --- | --- |
| `columns` | Array of column configurations. Declarative `Table.Column` children take precedence when present. | `TableColumnData[]` | `[]` |
| `data` | Array of data records to display. | `TableData[]` | `[]` |
| `rowKey` | Property name used as the unique row key; each record must have a unique string or number key. | `string` | `'key'` |
| `tableLayout` | Column sizing algorithm (falls back to `'fixed'` when `maxHeight` or an `ellipsis` column is present). | `'auto' \| 'fixed'` | `'fixed'` |
| `fit` | Distributes remaining available width proportionally across flexible columns. | `boolean` | `true` |
| `columnResizable` | Enables interactive column resizing in fixed layouts and reports requested widths via `onColumnResize`. | `boolean` | `false` |
| `height` | Constrains the internal scrolling viewport height; numbers represent pixels. | `number \| string` | `-` |
| `maxHeight` | Constrains the maximum height of the internal scrolling viewport; numbers represent pixels, and `maxHeight` caps `height` when both are provided. | `number \| string` | `-` |
| `stickyHeader` | A boolean enables sticky header positioning relative to the outer scroll context; a number (including `0`) sets the top pixel offset. | `boolean \| number` | `false` |
| `stickyPagination` | A boolean enables sticky pagination positioning relative to the outer scroll context; a number (including `0`) sets the bottom pixel offset. | `boolean \| number` | `false` |
| `scrollbar` | Configures the custom scrollbar, or set `false` to use native browser scrolling. | `boolean \| ScrollbarProps` | `true` |
| `virtualListProps` | Virtual row scrolling options accepting `height`, `threshold`, `estimatedSize`, `fixedSize`, and `buffer`. | `VirtualViewportOptions` | `-` |
| `showHeader` | Controls header visibility. | `boolean` | `true` |
| `size` | Table density size. | `'xs' \| 'sm' \| 'md' \| 'lg' \| 'xl'` | `'md'` |
| `bordered` | Enables outer and cell borders, or fine-grained border flags via `TableBorder`. | `boolean \| TableBorder` | `true` |
| `stripe` | Enables alternating row stripes. | `boolean` | `false` |
| `hoverable` | Enables row hover feedback. | `boolean` | `true` |
| `loading` | Waiting feedback controlled by a boolean or `Loading` options object. | `boolean \| Omit<LoadingProps, 'children'>` | `false` |
| `dir` | Text and column layout direction; inherits from `ConfigProvider` when omitted. | `'ltr' \| 'rtl'` | `-` |
| `rowClass` | Custom class name or per-row class resolver for body rows. | `ClassName \| ((record: TableData, rowIndex: number) => ClassName)` | `-` |
| `rowEvents` | Supplies native `<tr>` attributes and event handlers per row. | `(record: TableData, rowIndex: number) => HTMLAttributes<HTMLTableRowElement>` | `-` |
| `cellEvents` | Supplies native `<td>` attributes and event handlers per cell. | `(record: TableData, column: TableColumnData) => TdHTMLAttributes<HTMLTableCellElement>` | `-` |
| `filterIconAlignLeft` | Aligns header filter icons to the left. | `boolean` | `false` |
| `components` | Reorders or replaces the built-in drag, expand, and selection columns via `components.operations`. | `TableComponents` | `-` |
| `extraColumn` | Enables a separately rendered trailing business column (`28px` default width, fixed to the right edge by default). | `boolean \| TableExtraColumnConfig` | `false` |
| `spanMethod` | Merges body data cells across rows or columns. | `(scope: { record: TableData; column: TableColumnData \| TableOperationColumn; rowIndex: number; columnIndex: number }) => { rowspan?: number; colspan?: number } \| void` | `-` |
| `spanAll` | Includes built-in operation columns in `spanMethod` column index calculations. | `boolean` | `false` |
| `summary` | Pass `true` for automatic numeric totals, or a function returning custom summary row records. | `boolean \| ((scope: { columns: TableColumnData[]; data: TableData[] }) => TableData[])` | `-` |
| `summaryText` | Label shown in the first column when `summary` is `true`. | `string` | `'Summary'` |
| `summarySpanMethod` | Cell span resolver for summary rows. | `TableSpanMethod` | `-` |
| `rowSelection` | Enables `'checkbox'` or `'radio'` selection. Setting `onlyCurrent` limits selection to the current page; after a page change is accepted, the table clears the previous page's selection before applying actions on the new page. | `TableRowSelection` | `-` |
| `selectedKeys` | Controlled selected row keys (takes precedence over `rowSelection.selectedRowKeys`). | `TableRowKey[]` | `-` |
| `defaultSelectedKeys` | Initial selected row keys in uncontrolled mode; copied at initialization. | `TableRowKey[]` | `-` |
| `expandable` | Configures expandable rows, expander column width/title, and detail rendering. | `TableExpandable` | `-` |
| `expandedKeys` | Controlled expanded row keys (takes precedence over `expandable.expandedRowKeys`). | `TableRowKey[]` | `-` |
| `defaultExpandedKeys` | Initial expanded row keys in uncontrolled mode; copied at initialization. | `TableRowKey[]` | `-` |
| `defaultExpandAllRows` | Expands all rows initially on mount. | `boolean` | `false` |
| `indentSize` | Indentation width in pixels per tree nesting level. | `number` | `16` |
| `showEmptyTree` | Preserves tree indentation placeholders when `children` is empty. | `boolean` | `false` |
| `hideExpandButtonOnEmpty` | Hides the expand button when a row has no expandable detail content. | `boolean` | `false` |
| `loadMore` | Lazily loads deferred child rows; activate the expander again to retry after a failed load. | `(record: TableData, done: (children?: TableData[]) => void) => void` | `-` |
| `draggable` | Row drag-and-drop configuration (`type` set to `'row'` or `'handle'`). Pagination during a drag reports the visible drag preview; a drop reports a new order only when source and target still belong to the same sibling list and the order changes. | `TableDraggable` | `-` |
| `pagination` | Enabled by default. Pass `false` to display all supplied rows directly, or configure page state, page size, remote `total`, and `container` (an element or CSS selector; moving the footer preserves live pager content and page state). The built-in pager uses the page size currently accepted by the table for page navigation and jumps. | `boolean \| TablePaginationConfig` | `true` |
| `rowNumber` | Reserved configuration for row numbering. | `boolean \| object` | `-` |

### Table Slots

| Prop | Parameters / Type | Description |
| --- | --- | --- |
| `children` | `ReactNode` | Declarative `Table.Column` elements or custom markup built with `Table.Thead`, `Table.Tbody`, `Table.Tr`, `Table.Th`, and `Table.Td`. |
| `empty` | `ReactNode` | Custom React node displayed when there are no rows. |
| `footer` | `ReactNode` | Custom React node rendered in the table footer. |
| `paginationLeft` | `ReactNode` | Content placed to the left of the pager inside the pagination footer. |
| `paginationRight` | `ReactNode` | Content placed to the right of the pager inside the pagination footer. |
| `dragHandleIcon` | `ReactNode` | Custom icon for the drag handle when `draggable.type === 'handle'`. |
| `renderCell` | `(scope: { record: TableData; column: TableColumnData; rowIndex: number }) => ReactNode` | Fallback cell content renderer using the row record, column, and row index. |
| `renderHeader` | `(column: TableColumnData) => ReactNode` | Custom header title renderer. |
| `renderActions` | `(scope: { column: TableColumnData; dataIndex: string }) => ReactNode` | Renders trailing header cell actions (such as column manager menus). |
| `renderExtraHeader` | `(column: TableColumnData) => ReactNode` | Renders header content for `extraColumn`. |
| `renderExtraCell` | `(scope: { record: TableData; column: TableColumnData; rowIndex: number }) => ReactNode` | Renders body cell content for `extraColumn`. |
| `renderSummaryCell` | `(scope: { record: TableData; column: TableColumnData; rowIndex: number }) => ReactNode` | Custom renderer for summary row cells. |
| `renderExpandRow` | `(record: TableData) => ReactNode` | Renders detail content for an expanded row. |
| `renderExpandIcon` | `(expanded: boolean, record: TableData) => ReactNode` | Custom renderer for the row expander icon. |
| `renderPagination` | `(scope: TablePaginationSlotProps) => ReactNode` | Replaces just the pager within the table-managed footer; `scope` provides `{ page, pageSize, total, onChange, onPageSizeChange }`. |
| `renderHead` | `(props: HTMLAttributes<HTMLTableSectionElement>) => ReactElement` | Replaces the native `<thead>` element using the supplied props while preserving header semantics. |
| `renderHeaderCellElement` | `(scope: TableHeaderCellElementProps) => ReactNode` | Replaces native `<th>` elements using `{ column, props, surface }`; preserve header association attributes in custom markup. |
| `renderBody` | `(props: HTMLAttributes<HTMLTableSectionElement>) => ReactElement` | Replaces the native `<tbody>` element using the supplied props. |
| `renderRow` | `(scope: { record: TableData; rowIndex: number; props: HTMLAttributes<HTMLTableRowElement> }) => ReactElement` | Replaces native `<tr>` elements using `{ record, rowIndex, props }` while preserving row semantics. |
| `renderCellElement` | `(scope: { record: TableData; column: TableColumnData; rowIndex: number; props: TdHTMLAttributes<HTMLTableCellElement> }) => ReactElement` | Replaces native `<td>` elements using `{ record, column, rowIndex, props }` while preserving header associations. |
| `headerSlots` | `Record<string, (scope: { column: TableColumnData }) => ReactNode>` | Named header renderers keyed by column `titleSlotName`. |
| `cellSlots` | `Record<string, (scope: { record: TableData; column: TableColumnData; rowIndex: number }) => ReactNode>` | Named cell renderers keyed by column `slotName`. |
| `filterSlots` | `Record<string, NonNullable<TableFilterable['renderContent']>>` | Named filter dropdown renderers keyed by `filterable.slotName`. |

### Table Events

Each callback that receives selected or expanded key arrays gets its own copy. If a selection or expansion callback initiates another selection or expand/collapse action, the newer action takes precedence and pending notifications from the earlier action stop. Filter values passed to `onFilterChange` and `onChange` are also independent copies; if a filter or sorter callback invokes an instance method to change the same criterion, the newer operation supersedes any remaining updates and notifications from the earlier one.

| Callback | Parameters | Description |
| --- | --- | --- |
| `onChange` | `(current: TableData[], extra: TableChangeExtra, sorted: TableDataWithRaw[]) => void` | Reports the current page of original records, the pagination/sorter/filter/drag details in `extra`, and the full ordered result. |
| `onPageChange` | `(page: number) => void` | Called when the active page changes; update `pagination` to accept controlled updates. |
| `onPageSizeChange` | `(pageSize: number) => void` | Called when the page size changes; update `pagination` to accept controlled updates. |
| `onSorterChange` | `(field: string, direction: 'ascend' \| 'descend' \| '', effective: Sorter \| undefined) => void` | Called when column sorting changes; update `sortable.sortOrder` on the column for controlled sorting. |
| `onFilterChange` | `(field: string, requested: string[], effective: Record<string, string[]>) => void` | Called with copied filter arrays when column filters change; update `filterable.filteredValue` for controlled filtering. |
| `onColumnResize` | `(dataIndex: string, width: number) => void` | Reports the column `dataIndex` and requested pixel width (clamped to at least 40px) during column resizing. |
| `onSelect` | `(keys: TableRowKey[], key: TableRowKey, record: TableData) => void` | Called when an individual row is selected or deselected; `keys` is an independent copy. |
| `onSelectAll` | `(checked: boolean) => void` | Called when the header select-all control toggles. |
| `onSelectionChange` | `(keys: TableRowKey[]) => void` | Called with a copied key array whenever the selection set changes. |
| `onSelectedKeysChange` | `(keys: TableRowKey[]) => void` | Called with a copied key array to synchronize controlled `selectedKeys`. |
| `onExpand` | `(key: TableRowKey, record: TableData) => void` | Called when a single row's expander is toggled. |
| `onExpandedChange` | `(keys: TableRowKey[]) => void` | Called with a copied key array whenever expanded rows change. |
| `onExpandedKeysChange` | `(keys: TableRowKey[]) => void` | Called with a copied key array to synchronize controlled `expandedKeys`. |
| `onHeaderClick` | `(column: TableColumnData, event: MouseEvent<HTMLTableCellElement>) => void` | Called when a header cell is clicked. |
| `onRowClick` | `(record: TableData, event: MouseEvent<HTMLTableRowElement>) => void` | Receives the original record and the React row click event. |
| `onRowDoubleClick` | `(record: TableData, event: MouseEvent<HTMLTableRowElement>) => void` | Receives the original record and the React row double-click event. |
| `onRowContextMenu` | `(record: TableData, event: MouseEvent<HTMLTableRowElement>) => void` | Receives the original record and the React row context-menu event. |
| `onCellClick` | `(record: TableData, column: TableColumnData, event: MouseEvent<HTMLTableCellElement>) => void` | Receives the original record, column definition, and React cell click event. |
| `onCellDoubleClick` | `(record: TableData, column: TableColumnData, event: MouseEvent<HTMLTableCellElement>) => void` | Receives the original record, column definition, and React cell double-click event. |
| `onCellContextMenu` | `(record: TableData, column: TableColumnData, event: MouseEvent<HTMLTableCellElement>) => void` | Receives the original record, column definition, and React cell context-menu event. |
| `onCellMouseEnter` | `(record: TableData, column: TableColumnData, event: MouseEvent<HTMLTableCellElement>) => void` | Receives the original record, column definition, and React cell mouse-enter event. |
| `onCellMouseLeave` | `(record: TableData, column: TableColumnData, event: MouseEvent<HTMLTableCellElement>) => void` | Receives the original record, column definition, and React cell mouse-leave event. |

### Table Methods

A `TableInstance` `ref` on `Table` exposes the commands below:

| Method | Signature | Description |
| --- | --- | --- |
| `select` | `(keys: TableRowKey \| TableRowKey[], checked?: boolean) => void` | Updates selected row keys through the active selection configuration (`checked` defaults to `true`). |
| `selectAll` | `(checked?: boolean) => void` | Selects or deselects all eligible rows (`checked` defaults to `true`). |
| `expand` | `(keys: TableRowKey \| TableRowKey[], expanded?: boolean) => void` | Updates expansion state for one or more specified row keys (`expanded` defaults to `true`). |
| `expandAll` | `(expanded?: boolean) => void` | Expands or collapses all expandable rows (`expanded` defaults to `true`). |
| `clearFilters` | `(fields?: string \| string[]) => void` | Clears active filters across all columns or the specified column key(s). |
| `resetFilters` | `(fields?: string \| string[]) => void` | Restores filters to `defaultFilteredValue` across all columns or the specified column key(s). |
| `clearSorters` | `() => void` | Clears active sorting. |
| `resetSorters` | `() => void` | Restores sorting to the initial `defaultSortOrder`. |

### TableColumnData Slots

| Prop | Parameters / Type | Description |
| --- | --- | --- |
| `title` | `string \| (() => ReactNode)` | Column header label text or render function. |
| `render` | `(data: { record: TableData; column: TableColumnData; rowIndex: number }) => ReactNode` | Renders a React node for cells in this column using the row record, column, and row index. |

### TableColumn Slots

`Table.Column` (`TableColumn`) accepts all `TableColumnData` column props above for declarative column definitions, along with:

| Prop | Parameters / Type | Description |
| --- | --- | --- |
| `children` | `ReactNode` | Nested `Table.Column` declarations for grouped headers. |
| `renderTitle` | `() => ReactNode` | Custom header title renderer for the declared column. |
| `renderCell` | `(scope: { record: TableData; column: TableColumnData; rowIndex: number }) => ReactNode` | Custom body cell renderer for the declared column. |

### TableComponents

Compose custom tables with native header, body, row, and cell primitives; each structure component forwards its `ref` to the corresponding native DOM node:

| Subcomponent | Ref Instance Type | Description |
| --- | --- | --- |
| `Table.Thead` | `TheadInstance` (`HTMLTableSectionElement`) | Native `<thead>` section component (also exported as `Thead`). |
| `Table.Tbody` | `TbodyInstance` (`HTMLTableSectionElement`) | Native `<tbody>` section component (also exported as `Tbody`). |
| `Table.Tr` | `TrInstance` (`HTMLTableRowElement`) | Native `<tr>` row component supporting `expand`, `empty`, and `checked` modifiers (also exported as `Tr`). |
| `Table.Th` | `ThInstance` (`HTMLTableCellElement`) | Native `<th>` header cell component supporting `column` sticky-offset styling (also exported as `Th`). |
| `Table.Td` | `TdInstance` (`HTMLTableCellElement`) | Native `<td>` data cell component supporting `column` and `record` rendering (also exported as `Td`). |

### TableCore Props

Import the lightweight `TableCore` component and `TableCoreProps`, `TableCoreColumn`, `TableCoreData`, and `TableCoreInstance` from `@cedar-design/ui-react/table/core`, and import its styles from `@cedar-design/ui-react/table/core/style`. `TableCore` configures native rows, grouped and fixed columns, width distribution, and custom rendering independently of the full `Table`.

| Prop | Description | Type | Default |
| --- | --- | --- | --- |
| `columns` | Core column definitions supporting `children`, `fixed`, `width`, `minWidth`, `ellipsis`, and column `render`. | `TableCoreColumn[]` | `[]` |
| `data` | Array of row records. | `TableCoreData[]` | `[]` |
| `rowKey` | Property name used as the unique row key. | `string` | `'key'` |
| `size` | Table density size. | `'xs' \| 'sm' \| 'md' \| 'lg' \| 'xl'` | `'md'` |
| `tableLayout` | Table layout mode. | `'fixed' \| 'auto'` | `'fixed'` |
| `fit` | Distributes remaining width across flexible columns. | `boolean` | `true` |
| `height` | Fixed height of the scrollable viewport. | `number \| string` | `-` |
| `maxHeight` | Maximum height of the scrollable viewport. | `number \| string` | `-` |
| `stickyHeader` | Keeps the header sticky within the scroll viewport. | `boolean` | `true` |
| `showHeader` | Controls header visibility. | `boolean` | `true` |
| `bordered` | Enables table borders. | `boolean` | `true` |
| `stripe` | Enables alternating row stripes. | `boolean` | `false` |
| `hoverable` | Enables row hover feedback. | `boolean` | `true` |
| `loading` | Displays a loading overlay. | `boolean` | `false` |

### TableCore Slots

| Prop | Parameters / Type | Description |
| --- | --- | --- |
| `renderHeader` | `(scope: TableCoreHeaderScope) => ReactNode` | Custom header cell renderer (`scope` is `{ column }`). |
| `renderCell` | `(scope: TableCoreCellScope) => ReactNode` | Custom body cell renderer (`scope` is `{ record, column, rowIndex }`). |
| `headerSlots` | `Record<string, (scope: TableCoreHeaderScope) => ReactNode>` | Named header renderers keyed by `titleSlotName`. |
| `cellSlots` | `Record<string, (scope: TableCoreCellScope) => ReactNode>` | Named cell renderers keyed by `slotName`. |
| `empty` | `ReactNode` | Custom empty-state content. |
| `footer` | `ReactNode` | Custom footer content. |

### TableCore Events

| Callback | Parameters | Description |
| --- | --- | --- |
| `onRowClick` | `(record: TableCoreData, event: MouseEvent<HTMLTableRowElement>) => void` | Called when a body row is clicked. |
| `onCellClick` | `(record: TableCoreData, column: TableCoreColumn, event: MouseEvent<HTMLTableCellElement>) => void` | Called when a body cell is clicked. |
| `onHeaderClick` | `(column: TableCoreColumn, event: MouseEvent<HTMLTableCellElement>) => void` | Called when a header cell is clicked. |

### TableCore Methods

A `TableCoreInstance` `ref` on `TableCore` exposes:

| Method | Signature | Description |
| --- | --- | --- |
| `scrollTo` | `(options: ScrollToOptions) => void` | Scrolls the core table viewport using native `ScrollToOptions`. |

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

| Prop | Description | Type | Default |
| --- | --- | --- | --- |
| `dataIndex` | Field path into `TableData`; supports dot and bracket notation for nested values. | `string` | `-` |
| `children` | Nested child column definitions for grouped headers. | `TableColumnData[]` | `-` |
| `width` | Fixed column width in pixels; excluded from flexible width distribution. | `number` | `-` |
| `minWidth` | Minimum width in pixels for flexible columns; columns without `width` share remaining space proportionally by `minWidth`. | `number` | `80` |
| `align` | Horizontal cell alignment. | `'left' \| 'center' \| 'right'` | `-` |
| `fixed` | Pins the column to the physical left or right edge. | `'left' \| 'right'` | `-` |
| `ellipsis` | Truncates overflowing single-line text with an ellipsis. | `boolean` | `false` |
| `tooltip` | Enables a tooltip hint for truncated text (or passes `Tooltip` props). A clipped header reveals its full title on hover or keyboard focus; a sortable header shares the same focus stop for both the tooltip hint and sorting. | `boolean \| Record<string, unknown>` | `false` |
| `sortable` | Column sorting configuration (`sortDirections`, `sorter`, `sortOrder`, `defaultSortOrder`). Client rules run before local pagination; use controlled `sortOrder` and `onSorterChange` for server-side data. Custom `sorter` comparators must respect `extra.direction` directly; pass `sorter: true` to disable built-in client sorting. | `TableSortable` | `-` |
| `filterable` | Column filtering configuration (`filters`, `filter`, `multiple`, `filteredValue`, `defaultFilteredValue`, `renderContent`, `icon`, `triggerProps`, `alignLeft`). Client rules run before local pagination; use controlled `filteredValue` and `onFilterChange` for server-side data. | `TableFilterable` | `-` |
| `slotName` | Slot key matching an entry in `Table`'s `cellSlots`. | `string` | `-` |
| `titleSlotName` | Slot key matching an entry in `Table`'s `headerSlots`. | `string` | `-` |
| `cellClass` | Custom class applied to both header and body cells in this column. | `ClassName` | `-` |
| `headerCellClass` | Custom class applied to the header cell. | `ClassName` | `-` |
| `bodyCellClass` | Custom class or per-row class resolver for body cells. | `ClassName \| ((record: TableData) => ClassName)` | `-` |
| `summaryCellClass` | Custom class or per-row class resolver for summary cells. | `ClassName \| ((record: TableData) => ClassName)` | `-` |
| `cellStyle` | Inline style applied to both header and body cells in this column. | `CSSProperties` | `-` |
| `headerCellStyle` | Inline style applied to the header cell. | `CSSProperties` | `-` |
| `bodyCellStyle` | Inline style or per-row style resolver for body cells. | `CSSProperties \| ((record: TableData) => CSSProperties)` | `-` |
| `summaryCellStyle` | Inline style or per-row style resolver for summary cells. | `CSSProperties \| ((record: TableData) => CSSProperties)` | `-` |

### Feature Subpaths

- `@cedar-design/ui-react/table/features/sort`: Standalone sorting state contract (`useTableSorting`); `@cedar-design/ui-react/table/features/sort/client` exposes local client-side sorting helpers.
- `@cedar-design/ui-react/table/features/filter`: Standalone filtering state contract (`useTableFilters`); `@cedar-design/ui-react/table/features/filter/client` exposes local client-side filtering helpers.

## Optional business-row type configuration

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

// Spread directly onto <Table {...config} />
```

Spread `config` directly onto `<Table {...config} />` without `as any` casts in column renderers, sorters, or filters. Existing `TableData`, `TableColumnData`, `TableProps`, and component props remain unchanged. Type validation happens on the `defineTableConfig<Row>(...)` input while returning `TableProps` for `Table`; at runtime `defineTableConfig` returns the exact input object reference without cloning rows or columns, altering sort/filter behavior, or wrapping components.

| Associated scope | Strong-typing rules |
| --- | --- |
| `data` / `columns` | Share the same business `Row` type; tree `children` rows recursively use the same `Row` shape |
| `dataIndex` | Validates top-level keys and nested paths such as `profile.city`, `tags[0].label`, and `tags.0.label` up to 5 levels deep; dynamic strings or deeper paths continue to use standard `TableProps` |
| `render` / `sortable` / `filterable` | `record`, comparator arguments, and filter predicates receive `Row`, including nested `children` columns inside grouped headers |
| Row callbacks | Per-row cell class/style resolvers, `rowClass`, `expandable`, `loadMore`, `spanMethod`, `summarySpanMethod`, and custom summary callbacks all receive `Row` |
| `rowKey` | Must explicitly name a top-level `Row` property whose value is `string \| number` (nested paths are not accepted here) |
| `summary` | May be omitted, `false`, or a custom function returning complete `TypedTableRow<Row>[]` rows; automatic `summary: true` rows are not guaranteed to match `Row`, so `TypedTableConfig` rejects `true` (standard `TableProps` still supports it) |

Business row interfaces normally **should not** `extends TableData` explicitly (`TableData`'s index signature widens `keyof` and weakens property typo checks); declare an ordinary TypeScript `interface` and let generic constraints check compatibility with reserved `Table` metadata. Compile-time types do not validate runtime payload integrity or unique IDs from backend responses.

Type association covers only the configuration object passed to `defineTableConfig`: `cellSlots`, generic table callbacks, and custom `components` overrides on `Table` do not become `Row`-generic, and subsequent mutations to the returned `TableProps` object are not checked against `Row`. When row arrays update via React state or props, call `defineTableConfig<Row>({ ... })` during render or wrap it in `useMemo(() => defineTableConfig<Row>({ ... }), [rows])`.

Automatic summary rows (`summary={true}`) may contain label strings, totals, and missing properties, so `render({ record })` cannot assume a complete `User` record. Use standard `TableProps` when automatic summaries or heterogeneous tree rows are needed; provide complete business rows when using a custom `summary` function with `defineTableConfig`. Runtime `Table` behavior is identical across both entry points.

## Reading direction and scrolling

`Table` inherits the nearest DOM or `ConfigProvider` `dir`, and an explicit `dir` prop applies immediately during initial server rendering (SSR). Switching `dir` at runtime preserves mounted cell DOM nodes and their internal input state. Ordinary columns follow reading order while explicit `fixed: 'left' | 'right'` columns stay on their physical sides; internal stable partitioning into frozen zones never mutates the supplied `columns`, `data`, or column indices. Multi-level grouped headers spanning across frozen boundaries split into aligned header segments. Omitted `align` defaults to inline-start alignment, whereas explicit `'left'` and `'right'` remain physical.

Header, body, summary, and sticky horizontal scrollbar viewports synchronize through a non-negative distance from inline-start, normalizing negative native RTL `scrollLeft` values. Changing direction preserves that logical scroll offset and clamps it to the new viewport range, and vertical virtual-row positioning never disturbs horizontal scroll distance. Portal-mounted sticky pagination and sticky scrollbars inherit the source table's reading direction.

Column resize handles support direction-aware mouse/touch dragging and `ArrowLeft` / `ArrowRight` keyboard resizing in `10px` steps (`50px` with `Shift`, and `Home` jumps to the `40px` minimum width), subject to fixed table layout. The sticky scrollbar also supports `ArrowLeft` / `ArrowRight` and `Home` / `End` keys, batching layout measurements per animation frame and cleaning up listeners on unmount. Changing reading direction never alters row selection, sorting, filtering, or pagination state, nor does it emit column-resize callbacks.

Lazy tree-child caches (`loadMore(record, done)`) are stored in a `WeakMap` keyed by the source row object reference paired with its `rowKey` value, so reusing a key on a new row object never inherits stale cached children. Replacing row objects, `rowKey`, or `loadMore` invalidates old tasks and caches, and unmounting invalidates pending cell callbacks. Calling `done()` with no arguments ends the loading state without caching children so expanding again retries; `done([])` caches an empty child list, and only the first completion per task takes effect. If `loadMore` throws synchronously or returns a rejected `Promise`, the loading state is released via `done()` before the error or rejection propagates (fulfilled `Promise` values are ignored and cannot substitute for `done(children)`). `Promise` values returned by notification callbacks such as `onExpand` are never treated as async loader tasks.

## CSS Variables

<!-- component-css-variables:start -->

Use these variables to customize the component. Defaults may vary by the selector condition shown. Each variable applies to the corresponding size, variant and interaction states.

<div class="token-reference-table" style="max-width: 100%; overflow-x: auto;">

| Variable                                               | Default / condition                                    | Affected styles                                                                                                                  |
| ------------------------------------------------------ | ------------------------------------------------------ | -------------------------------------------------------------------------------------------------------------------------------- |
| `--c-table-body-background-color`                      | `var(--c-sys-color-surface-default)`                                  | `background`, `background-color`                                                                                                 |
| `--c-table-body-cell-background-color`                 | `var(--c-sys-color-surface-default)`                                  | `background-color`                                                                                                               |
| `--c-table-body-cell-text-color`                       | `var(--c-gray-10)`                                     | `color`                                                                                                                          |
| `--c-table-body-min-height`                            | `40px`                                                 | `min-height`                                                                                                                     |
| `--c-table-body-row-background-color-active`           | `var(--c-sys-color-surface-muted)`                                | `background-color`                                                                                                               |
| `--c-table-body-row-active-dark-background-color`      | `var(--c-color-neutral-2)`                             | `background-color`                                                                                                               |
| `--c-table-body-row-background-color-hover`            | `var(--c-sys-color-surface-muted)`                                | `background`, `background-color`                                                                                                 |
| `--c-table-body-sorted-cell-background-color`          | `var(--c-sys-color-surface-muted)`                                | `background-color`                                                                                                               |
| `--c-table-body-stripe-row-background-color`           | `var(--c-sys-color-surface-muted)`                                | `background`, `background-color`                                                                                                 |
| `--c-table-border-color`                               | `var(--c-sys-color-border-default)`                    | `border`, `border-bottom`, `border-inline-end`, `border-inline-start`, `border-left`, `border-right`, `border-top`, `box-shadow` |
| `--c-table-border-radius`                              | `var(--c-sys-surface-card-border-radius)`                     | `border-radius`, `border-top-left-radius`, `border-top-right-radius`                                                             |
| `--c-table-border-style`                               | `solid`                                                | `border`, `border-bottom`, `border-inline-end`, `border-inline-start`, `border-top`                                              |
| `--c-table-border-width`                               | `var(--c-sys-surface-card-border-width)`               | `border`, `border-bottom`, `border-inline-end`, `border-inline-start`, `border-top`, `bottom`, `box-shadow`, `margin`            |
| `--c-table-column-handle-right`                        | `-4px`                                                 | `inset-inline-end`                                                                                                               |
| `--c-table-column-handle-width`                        | `8px`                                                  | `width`                                                                                                                          |
| `--c-table-column-insert-empty-font-size`              | `14px`                                                 | `font-size`                                                                                                                      |
| `--c-table-column-insert-empty-line-height`            | `22px`                                                 | `line-height`                                                                                                                    |
| `--c-table-column-insert-empty-text-color`             | `var(--c-sys-color-content-tertiary)`                                | `color`                                                                                                                          |
| `--c-table-column-insert-group-margin-top`             | `16px`                                                 | `margin-top`                                                                                                                     |
| `--c-table-column-insert-group-title-font-size`        | `12px`                                                 | `font-size`                                                                                                                      |
| `--c-table-column-insert-group-title-line-height`      | `20px`                                                 | `line-height`                                                                                                                    |
| `--c-table-column-insert-group-title-margin-bottom`    | `8px`                                                  | `margin-bottom`                                                                                                                  |
| `--c-table-column-insert-group-title-text-color`       | `var(--c-sys-color-content-tertiary)`                                | `color`                                                                                                                          |
| `--c-table-column-insert-item-min-height`              | `32px`                                                 | `min-height`                                                                                                                     |
| `--c-table-column-insert-max-height`                   | `calc(100vh - 160px)`                                  | `max-height`                                                                                                                     |
| `--c-table-column-insert-padding`                      | `16px 20px`                                            | `padding`                                                                                                                        |
| `--c-table-drag-handle-col-width`                      | `40px`                                                 | `max-width`, `min-width`, `width`                                                                                                |
| `--c-table-editable-body-cell-border-color`            | `var(--c-color-white)`                                 | `border`                                                                                                                         |
| `--c-table-empty-height`                               | `240px`                                                | `height`                                                                                                                         |
| `--c-table-empty-image-size`                           | `48px`                                                 | `font-size`, `height`, `width`                                                                                                   |
| `--c-table-expand-button-border-radius`                | `2px`                                                  | `border-radius`                                                                                                                  |
| `--c-table-expand-button-font-size`                    | `12px`                                                 | `font-size`                                                                                                                      |
| `--c-table-expand-button-margin-right`                 | `var(--c-sys-space-2)`                                 | `margin-inline-end`                                                                                                              |
| `--c-table-expand-button-size`                         | `14px`                                                 | `height`, `line-height`, `width`                                                                                                 |
| `--c-table-expand-content-background-color`            | `var(--c-sys-color-surface-muted)`                                | `background-color`                                                                                                               |
| `--c-table-expand-content-background-color-hover`      | `var(--c-sys-color-surface-muted)`                                | `background-color`                                                                                                               |
| `--c-table-expand-icon-background-color`               | `var(--c-color-neutral-3)`                             | `background-color`                                                                                                               |
| `--c-table-expand-icon-border-color`                   | `transparent`                                          | `border`                                                                                                                         |
| `--c-table-expand-icon-border-width`                   | `var(--c-sys-border-width)`                            | `border`                                                                                                                         |
| `--c-table-expand-icon-col-width`                      | `40px`                                                 | `max-width`, `min-width`, `width`                                                                                                |
| `--c-table-expand-icon-color`                          | `var(--c-sys-color-content-secondary)`                                | `color`                                                                                                                          |
| `--c-table-expand-icon-background-color-hover`         | `var(--c-color-neutral-4)`                             | `background-color`                                                                                                               |
| `--c-table-expand-icon-border-color-hover`             | `transparent`                                          | `border-color`                                                                                                                   |
| `--c-table-expand-icon-color-hover`                    | `var(--c-sys-color-content-primary)`                                | `color`                                                                                                                          |
| `--c-table-expand-loading-icon-color`                  | `var(--c-sys-color-content-brand)`                     | `color`                                                                                                                          |
| `--c-table-extra-column-icon-color`                    | `var(--c-sys-color-content-secondary)`                                | `color`                                                                                                                          |
| `--c-table-extra-column-icon-color-hover`              | `var(--c-sys-color-content-primary)`                                | `color`                                                                                                                          |
| `--c-table-filters-bottom-gap`                         | `8px`                                                  | `margin-inline-end`                                                                                                              |
| `--c-table-filters-bottom-height`                      | `38px`                                                 | `height`                                                                                                                         |
| `--c-table-filters-bottom-line-height`                 | `38px`                                                 | `line-height`                                                                                                                    |
| `--c-table-filters-bottom-padding`                     | `0 12px`                                               | `padding`                                                                                                                        |
| `--c-table-filters-icon-font-size`                     | `16px`                                                 | `font-size`                                                                                                                      |
| `--c-table-filters-icon-background-color-hover`        | `var(--c-sys-color-fill-strong)`                                | `background`                                                                                                                     |
| `--c-table-filters-item-font-size`                     | `14px`                                                 | `font-size`                                                                                                                      |
| `--c-table-filters-item-height`                        | `32px`                                                 | `height`                                                                                                                         |
| `--c-table-filters-item-line-height`                   | `32px`                                                 | `line-height`                                                                                                                    |
| `--c-table-filters-item-padding`                       | `0 12px`                                               | `padding`                                                                                                                        |
| `--c-table-filters-list-padding`                       | `4px 0`                                                | `padding`                                                                                                                        |
| `--c-table-filters-popup-background-color`             | `var(--c-sys-color-surface-overlay)`                                  | `background`                                                                                                                     |
| `--c-table-filters-popup-border-color`                 | `var(--c-color-neutral-3)`                             | `border`                                                                                                                         |
| `--c-table-filters-popup-border-radius`                | `var(--c-sys-radius-md)`                               | `border-radius`                                                                                                                  |
| `--c-table-filters-popup-box-shadow`                   | `var(--c-shadow1-down)`                                | `box-shadow`                                                                                                                     |
| `--c-table-filters-popup-max-height`                   | `200px`                                                | `max-height`                                                                                                                     |
| `--c-table-filters-popup-min-width`                    | `100px`                                                | `min-width`                                                                                                                      |
| `--c-table-filters-text-height`                        | `34px`                                                 | `height`                                                                                                                         |
| `--c-table-filters-text-line-height`                   | `32px`                                                 | `line-height`                                                                                                                    |
| `--c-table-filters-text-max-width`                     | `160px`                                                | `max-width`                                                                                                                      |
| `--c-table-filters-text-padding-left`                  | `10px`                                                 | `padding-inline-start`                                                                                                           |
| `--c-table-filters-width`                              | `24px`                                                 | `width`                                                                                                                          |
| `--c-table-header-cell-action-color`                   | `var(--c-sys-color-content-tertiary)`                                | `color`                                                                                                                          |
| `--c-table-header-cell-action-color-hover`             | `var(--c-sys-color-content-primary)`                                | `color`                                                                                                                          |
| `--c-table-header-cell-action-margin-left`             | `2px`                                                  | `margin-inline-start`                                                                                                            |
| `--c-table-header-cell-background-color`               | `var(--c-color-neutral-2)`                             | `background`, `background-color`                                                                                                 |
| `--c-table-header-cell-text-color`                     | `var(--c-gray-10)`                                     | `color`                                                                                                                          |
| `--c-table-header-filters-icon-color-active`           | `var(--c-sys-color-action-primary)`                    | `color`                                                                                                                          |
| `--c-table-header-filters-icon-color`                  | `var(--c-sys-color-content-secondary)`                                | `color`                                                                                                                          |
| `--c-table-header-filters-icon-background-color-hover` | `var(--c-color-neutral-4)`                             | `background-color`                                                                                                               |
| `--c-table-header-sorted-cell-background-color`        | `var(--c-color-neutral-3)`                             | `background-color`                                                                                                               |
| `--c-table-header-sorted-cell-background-color-hover`  | `color-mix(in srgb, var(--c-gray-4) 50%, transparent)` | `background-color`                                                                                                               |
| `--c-table-header-sorter-icon-color-active`            | `var(--c-sys-color-action-primary)`                    | `color`                                                                                                                          |
| `--c-table-header-sorter-icon-color`                   | `var(--c-color-neutral-5)`                             | `color`                                                                                                                          |
| `--c-table-header-sorter-icon-down-top`                | `-3px`                                                 | `top`                                                                                                                            |
| `--c-table-header-sorter-icon-font-size`               | `12px`                                                 | `font-size`                                                                                                                      |
| `--c-table-header-sorter-icon-height`                  | `8px`                                                  | `height`, `line-height`                                                                                                          |
| `--c-table-header-sorter-icon-left`                    | `1px`                                                  | `left`                                                                                                                           |
| `--c-table-header-sorter-icon-margin-left`             | `var(--c-sys-space-4)`                                 | `margin-inline-start`                                                                                                            |
| `--c-table-header-sorter-icon-next-color`              | `var(--c-color-neutral-6)`                             | `color`                                                                                                                          |
| `--c-table-header-sorter-icon-up-top`                  | `-2px`                                                 | `top`                                                                                                                            |
| `--c-table-header-sorter-icon-width`                   | `14px`                                                 | `width`                                                                                                                          |
| `--c-table-header-text-font-weight`                    | `var(--c-sys-font-weight-medium)`                      | `font-weight`                                                                                                                    |
| `--c-table-line-height`                                | `var(--c-line-height)`                                 | `line-height`                                                                                                                    |
| `--c-table-pagination-margin`                          | `var(--c-sys-space-5)`                                 | `margin-bottom`, `margin-top`                                                                                                    |
| `--c-table-pagination-sticky-background-color`         | `var(--c-sys-color-surface-page)`                                  | `background`, `background-color`                                                                                                 |
| `--c-table-pagination-sticky-padding`                  | `12px 0`                                               | `padding`                                                                                                                        |
| `--c-table-resizing-border-color`                      | `var(--c-sys-color-action-primary)`                    | `border-inline-end-color`                                                                                                        |
| `--c-table-selection-col-width`                        | `40px`                                                 | `max-width`, `min-width`, `width`                                                                                                |
| `--c-table-shadow-left`                                | `inset 6px 0 8px -3px rgba(0, 0, 0, 0.15)`             | `box-shadow`                                                                                                                     |
| `--c-table-shadow-right`                               | `inset -6px 0 8px -3px rgba(0, 0, 0, 0.15)`            | `box-shadow`                                                                                                                     |
| `--c-table-shadow-wrapper-width`                       | `10px`                                                 | `width`                                                                                                                          |
| `--c-table-size-lg-extra-icon-font-size`               | `16px`                                                 | `font-size`                                                                                                                      |
| `--c-table-size-lg-extra-padding-horizontal`           | `var(--c-sys-space-2)`                                 | `padding`                                                                                                                        |
| `--c-table-size-lg-font-size`                          | `var(--c-table-size-md-font-size)`                     | `font-size`                                                                                                                      |
| `--c-table-size-lg-header-font-size`                   | `var(--c-table-size-md-header-font-size)`              | `font-size`                                                                                                                      |
| `--c-table-size-lg-padding-horizontal`                 | `var(--c-table-size-md-padding-horizontal)`            | `margin`, `padding`                                                                                                              |
| `--c-table-size-lg-padding-vertical`                   | `var(--c-table-size-md-padding-vertical)`              | `margin`, `padding`, `padding-block`                                                                                             |
| `--c-table-size-md-extra-icon-font-size`               | `16px`                                                 | `font-size`                                                                                                                      |
| `--c-table-size-md-extra-padding-horizontal`           | `var(--c-sys-space-2)`                                 | `padding`                                                                                                                        |
| `--c-table-size-md-font-size`                          | `var(--c-sys-font-size-md)`                            | `font-size`                                                                                                                      |
| `--c-table-size-md-header-font-size`                   | `var(--c-sys-font-size-md)`                            | `font-size`                                                                                                                      |
| `--c-table-size-md-padding-horizontal`                 | `var(--c-sys-space-6)`                                 | `margin`, `padding`                                                                                                              |
| `--c-table-size-md-padding-vertical`                   | `9px`                                                  | `margin`, `padding`, `padding-block`                                                                                             |
| `--c-table-size-sm-extra-icon-font-size`               | `14px`                                                 | `font-size`                                                                                                                      |
| `--c-table-size-sm-extra-padding-horizontal`           | `var(--c-sys-space-1)`                                 | `padding`                                                                                                                        |
| `--c-table-size-sm-font-size`                          | `var(--c-sys-font-size-md)`                            | `font-size`                                                                                                                      |
| `--c-table-size-sm-header-font-size`                   | `var(--c-sys-font-size-md)`                            | `font-size`                                                                                                                      |
| `--c-table-size-sm-padding-horizontal`                 | `var(--c-sys-space-6)`                                 | `margin`, `padding`                                                                                                              |
| `--c-table-size-sm-padding-vertical`                   | `5px`                                                  | `margin`, `padding`, `padding-block`                                                                                             |
| `--c-table-size-xs-extra-icon-font-size`               | `14px`                                                 | `font-size`                                                                                                                      |
| `--c-table-size-xs-extra-padding-horizontal`           | `var(--c-sys-space-1)`                                 | `padding`                                                                                                                        |
| `--c-table-size-xs-font-size`                          | `var(--c-sys-font-size-xs)`                            | `font-size`                                                                                                                      |
| `--c-table-size-xs-header-font-size`                   | `var(--c-sys-font-size-xs)`                            | `font-size`                                                                                                                      |
| `--c-table-size-xs-padding-horizontal`                 | `var(--c-sys-space-6)`                                 | `margin`, `padding`                                                                                                              |
| `--c-table-size-xs-padding-vertical`                   | `2px`                                                  | `margin`, `padding`, `padding-block`                                                                                             |
| `--c-table-sticky-scrollbar-height`                    | `16px`                                                 | `height`                                                                                                                         |
| `--c-table-sticky-scrollbar-opacity`                   | `0.8`                                                  | `opacity`                                                                                                                        |
| `--c-table-tfoot-background-color`                     | `var(--c-color-neutral-2)`                             | `background-color`                                                                                                               |
| `--c-table-th-actions-margin-left`                     | `8px`                                                  | `margin-inline-start`                                                                                                            |
| `--c-table-transition-duration`                        | `var(--c-sys-motion-duration-fast)`                    | `transition`                                                                                                                     |
| `--c-table-transition-timing-function`                 | `var(--c-transition-timing-function-linear)`           | `transition`                                                                                                                     |

</div>

Apply overrides to the rendered component root or the actual popup ancestor. For example, add the following class to that element and replace the value as needed:

```css
.component-theme {
  --c-table-body-cell-text-color: var(--c-gray-10);
}
```

Explicit inline styles and props that write the same CSS property take precedence over stylesheet defaults. When rendered through a Portal, ordinary CSS variables inherit from the actual DOM mount location. When using ThemeProvider, follow its local-theme and popup configuration rules. Override the component variable directly for local styling; root-level aliases are not recalculated merely because a descendant system variable changes. Internal variables are not public APIs.

<!-- component-css-variables:end -->
