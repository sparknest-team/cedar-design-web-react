## Table API

Import `Table`, `TableColumn`, `defineTableConfig`, and their types from `@cedar-design/ui-react/table`. Import `@cedar-design/ui-react/table/style` for the table styles.

When React `Activity` hides a table, pending child-row loads are retired. Restoring the table clears their loading indicator so the row can be expanded and loaded again, and results retained by an older load cannot populate the restored row.

### Table Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `columns` | `TableColumnData[]` | `[]` | Array of column configurations. Declarative `Table.Column` children take precedence when present. |
| `data` | `TableData[]` | `[]` | Array of data records to display. |
| `rowKey` | `string` | `'key'` | Property name used as the unique row key; each record must have a unique string or number key. |
| `tableLayout` | `'auto' \| 'fixed'` | `'fixed'` | Column sizing algorithm (falls back to `'fixed'` when `maxHeight` or an `ellipsis` column is present). |
| `fit` | `boolean` | `true` | Distributes remaining available width proportionally across flexible columns. |
| `columnResizable` | `boolean` | `false` | Enables interactive column resizing in fixed layouts and reports requested widths via `onColumnResize`. |
| `height` | `number \| string` | `-` | Constrains the internal scrolling viewport height; numbers represent pixels. |
| `maxHeight` | `number \| string` | `-` | Constrains the maximum height of the internal scrolling viewport; numbers represent pixels, and `maxHeight` caps `height` when both are provided. |
| `stickyHeader` | `boolean \| number` | `false` | A boolean enables sticky header positioning relative to the outer scroll context; a number (including `0`) sets the top pixel offset. |
| `stickyPagination` | `boolean \| number` | `false` | A boolean enables sticky pagination positioning relative to the outer scroll context; a number (including `0`) sets the bottom pixel offset. |
| `scrollbar` | `boolean \| ScrollbarProps` | `true` | Configures the custom scrollbar, or set `false` to use native browser scrolling. |
| `virtualListProps` | `VirtualViewportOptions` | `-` | Virtual row scrolling options accepting `height`, `threshold`, `estimatedSize`, `fixedSize`, and `buffer`. |
| `showHeader` | `boolean` | `true` | Controls header visibility. |
| `size` | `'xs' \| 'sm' \| 'md' \| 'lg' \| 'xl'` | `'md'` | Table density size. |
| `bordered` | `boolean \| TableBorder` | `true` | Enables outer and cell borders, or fine-grained border flags via `TableBorder`. |
| `stripe` | `boolean` | `false` | Enables alternating row stripes. |
| `hoverable` | `boolean` | `true` | Enables row hover feedback. |
| `loading` | `boolean \| Omit<LoadingProps, 'children'>` | `false` | Waiting feedback controlled by a boolean or `Loading` options object. |
| `dir` | `'ltr' \| 'rtl'` | `-` | Text and column layout direction; inherits from `ConfigProvider` when omitted. |
| `rowClass` | `ClassName \| ((record: TableData, rowIndex: number) => ClassName)` | `-` | Custom class name or per-row class resolver for body rows. |
| `rowEvents` | `(record: TableData, rowIndex: number) => HTMLAttributes<HTMLTableRowElement>` | `-` | Supplies native `<tr>` attributes and event handlers per row. |
| `cellEvents` | `(record: TableData, column: TableColumnData) => TdHTMLAttributes<HTMLTableCellElement>` | `-` | Supplies native `<td>` attributes and event handlers per cell. |
| `filterIconAlignLeft` | `boolean` | `false` | Aligns header filter icons to the left. |
| `components` | `TableComponents` | `-` | Reorders or replaces the built-in drag, expand, and selection columns via `components.operations`. |
| `extraColumn` | `boolean \| TableExtraColumnConfig` | `false` | Enables a separately rendered trailing business column (`28px` default width, fixed to the right edge by default). |
| `spanMethod` | `(scope: { record: TableData; column: TableColumnData \| TableOperationColumn; rowIndex: number; columnIndex: number }) => { rowspan?: number; colspan?: number } \| void` | `-` | Merges body data cells across rows or columns. |
| `spanAll` | `boolean` | `false` | Includes built-in operation columns in `spanMethod` column index calculations. |
| `summary` | `boolean \| ((scope: { columns: TableColumnData[]; data: TableData[] }) => TableData[])` | `-` | Pass `true` for automatic numeric totals, or a function returning custom summary row records. |
| `summaryText` | `string` | `'Summary'` | Label shown in the first column when `summary` is `true`. |
| `summarySpanMethod` | `TableSpanMethod` | `-` | Cell span resolver for summary rows. |
| `rowSelection` | `TableRowSelection` | `-` | Enables `'checkbox'` or `'radio'` selection. Setting `onlyCurrent` limits selection to the current page; after a page change is accepted, the table clears the previous page's selection before applying actions on the new page. |
| `selectedKeys` | `TableRowKey[]` | `-` | Controlled selected row keys (takes precedence over `rowSelection.selectedRowKeys`). |
| `defaultSelectedKeys` | `TableRowKey[]` | `-` | Initial selected row keys in uncontrolled mode; copied at initialization. |
| `expandable` | `TableExpandable` | `-` | Configures expandable rows, expander column width/title, and detail rendering. |
| `expandedKeys` | `TableRowKey[]` | `-` | Controlled expanded row keys (takes precedence over `expandable.expandedRowKeys`). |
| `defaultExpandedKeys` | `TableRowKey[]` | `-` | Initial expanded row keys in uncontrolled mode; copied at initialization. |
| `defaultExpandAllRows` | `boolean` | `false` | Expands all rows initially on mount. |
| `indentSize` | `number` | `16` | Indentation width in pixels per tree nesting level. |
| `showEmptyTree` | `boolean` | `false` | Preserves tree indentation placeholders when `children` is empty. |
| `hideExpandButtonOnEmpty` | `boolean` | `false` | Hides the expand button when a row has no expandable detail content. |
| `loadMore` | `(record: TableData, done: (children?: TableData[]) => void) => void` | `-` | Lazily loads deferred child rows; activate the expander again to retry after a failed load. |
| `draggable` | `TableDraggable` | `-` | Row drag-and-drop configuration (`type` set to `'row'` or `'handle'`). Pagination during a drag reports the visible drag preview; a drop reports a new order only when source and target still belong to the same sibling list and the order changes. |
| `pagination` | `boolean \| TablePaginationConfig` | `true` | Enabled by default. Pass `false` to display all supplied rows directly, or configure page state, page size, remote `total`, and `container` (an element or CSS selector; moving the footer preserves live pager content and page state). The built-in pager uses the page size currently accepted by the table for page navigation and jumps. |
| `rowNumber` | `boolean \| object` | `-` | Reserved configuration for row numbering. |

### Table Render Props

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
| `renderHead` | `TableHeadRenderer` | Replaces the native `<thead>` element using the supplied props while preserving header semantics. |
| `renderHeaderCellElement` | `TableHeaderCellElementRenderer` | Replaces native `<th>` elements using `{ column, props, surface }`; preserve header association attributes in custom markup. |
| `renderBody` | `TableBodyRenderer` | Replaces the native `<tbody>` element using the supplied props. |
| `renderRow` | `TableRowRenderer` | Replaces native `<tr>` elements using `{ record, rowIndex, props }` while preserving row semantics. |
| `renderCellElement` | `TableCellElementRenderer` | Replaces native `<td>` elements using `{ record, column, rowIndex, props }` while preserving header associations. |
| `headerSlots` | `Record<string, (scope: { column: TableColumnData }) => ReactNode>` | Named header renderers keyed by column `titleSlotName`. |
| `cellSlots` | `Record<string, (scope: { record: TableData; column: TableColumnData; rowIndex: number }) => ReactNode>` | Named cell renderers keyed by column `slotName`. |
| `filterSlots` | `Record<string, NonNullable<TableFilterable['renderContent']>>` | Named filter dropdown renderers keyed by `filterable.slotName`. |

### Table Event Callbacks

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

### Table Instance Methods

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

### TableColumnData Column Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `dataIndex` | `string` | `-` | Field path into `TableData`; supports dot and bracket notation for nested values. |
| `children` | `TableColumnData[]` | `-` | Nested child column definitions for grouped headers. |
| `width` | `number` | `-` | Fixed column width in pixels; excluded from flexible width distribution. |
| `minWidth` | `number` | `80` | Minimum width in pixels for flexible columns; columns without `width` share remaining space proportionally by `minWidth`. |
| `align` | `'left' \| 'center' \| 'right'` | `-` | Horizontal cell alignment. |
| `fixed` | `'left' \| 'right'` | `-` | Pins the column to the physical left or right edge. |
| `ellipsis` | `boolean` | `false` | Truncates overflowing single-line text with an ellipsis. |
| `tooltip` | `boolean \| Record<string, unknown>` | `false` | Enables a tooltip hint for truncated text (or passes `Tooltip` props). A clipped header reveals its full title on hover or keyboard focus; a sortable header shares the same focus stop for both the tooltip hint and sorting. |
| `sortable` | `TableSortable` | `-` | Column sorting configuration (`sortDirections`, `sorter`, `sortOrder`, `defaultSortOrder`). Client rules run before local pagination; use controlled `sortOrder` and `onSorterChange` for server-side data. Custom `sorter` comparators must respect `extra.direction` directly; pass `sorter: true` to disable built-in client sorting. |
| `filterable` | `TableFilterable` | `-` | Column filtering configuration (`filters`, `filter`, `multiple`, `filteredValue`, `defaultFilteredValue`, `renderContent`, `icon`, `triggerProps`, `alignLeft`). Client rules run before local pagination; use controlled `filteredValue` and `onFilterChange` for server-side data. |
| `slotName` | `string` | `-` | Slot key matching an entry in `Table`'s `cellSlots`. |
| `titleSlotName` | `string` | `-` | Slot key matching an entry in `Table`'s `headerSlots`. |
| `cellClass` | `ClassName` | `-` | Custom class applied to both header and body cells in this column. |
| `headerCellClass` | `ClassName` | `-` | Custom class applied to the header cell. |
| `bodyCellClass` | `ClassName \| ((record: TableData) => ClassName)` | `-` | Custom class or per-row class resolver for body cells. |
| `summaryCellClass` | `ClassName \| ((record: TableData) => ClassName)` | `-` | Custom class or per-row class resolver for summary cells. |
| `cellStyle` | `CSSProperties` | `-` | Inline style applied to both header and body cells in this column. |
| `headerCellStyle` | `CSSProperties` | `-` | Inline style applied to the header cell. |
| `bodyCellStyle` | `CSSProperties \| ((record: TableData) => CSSProperties)` | `-` | Inline style or per-row style resolver for body cells. |
| `summaryCellStyle` | `CSSProperties \| ((record: TableData) => CSSProperties)` | `-` | Inline style or per-row style resolver for summary cells. |

### TableColumnData Render Props

| Prop | Parameters / Type | Description |
| --- | --- | --- |
| `title` | `string \| (() => ReactNode)` | Column header label text or render function. |
| `render` | `(data: { record: TableData; column: TableColumnData; rowIndex: number }) => ReactNode` | Renders a React node for cells in this column using the row record, column, and row index. |

### Table.Column Render Props

`Table.Column` (`TableColumn`) accepts all `TableColumnData` column props above for declarative column definitions, along with:

| Prop | Parameters / Type | Description |
| --- | --- | --- |
| `children` | `ReactNode` | Nested `Table.Column` declarations for grouped headers. |
| `renderTitle` | `() => ReactNode` | Custom header title renderer for the declared column. |
| `renderCell` | `(scope: { record: TableData; column: TableColumnData; rowIndex: number }) => ReactNode` | Custom body cell renderer for the declared column. |

### Table Structure Subcomponents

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

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `columns` | `TableCoreColumn[]` | `[]` | Core column definitions supporting `children`, `fixed`, `width`, `minWidth`, `ellipsis`, and column `render`. |
| `data` | `TableCoreData[]` | `[]` | Array of row records. |
| `rowKey` | `string` | `'key'` | Property name used as the unique row key. |
| `size` | `'xs' \| 'sm' \| 'md' \| 'lg' \| 'xl'` | `'md'` | Table density size. |
| `tableLayout` | `'fixed' \| 'auto'` | `'fixed'` | Table layout mode. |
| `fit` | `boolean` | `true` | Distributes remaining width across flexible columns. |
| `height` | `number \| string` | `-` | Fixed height of the scrollable viewport. |
| `maxHeight` | `number \| string` | `-` | Maximum height of the scrollable viewport. |
| `stickyHeader` | `boolean` | `true` | Keeps the header sticky within the scroll viewport. |
| `showHeader` | `boolean` | `true` | Controls header visibility. |
| `bordered` | `boolean` | `true` | Enables table borders. |
| `stripe` | `boolean` | `false` | Enables alternating row stripes. |
| `hoverable` | `boolean` | `true` | Enables row hover feedback. |
| `loading` | `boolean` | `false` | Displays a loading overlay. |

### TableCore Render Props

| Prop | Parameters / Type | Description |
| --- | --- | --- |
| `renderHeader` | `(scope: TableCoreHeaderScope) => ReactNode` | Custom header cell renderer (`scope` is `{ column }`). |
| `renderCell` | `(scope: TableCoreCellScope) => ReactNode` | Custom body cell renderer (`scope` is `{ record, column, rowIndex }`). |
| `headerSlots` | `Record<string, (scope: TableCoreHeaderScope) => ReactNode>` | Named header renderers keyed by `titleSlotName`. |
| `cellSlots` | `Record<string, (scope: TableCoreCellScope) => ReactNode>` | Named cell renderers keyed by `slotName`. |
| `empty` | `ReactNode` | Custom empty-state content. |
| `footer` | `ReactNode` | Custom footer content. |

### TableCore Event Callbacks

| Callback | Parameters | Description |
| --- | --- | --- |
| `onRowClick` | `(record: TableCoreData, event: MouseEvent<HTMLTableRowElement>) => void` | Called when a body row is clicked. |
| `onCellClick` | `(record: TableCoreData, column: TableCoreColumn, event: MouseEvent<HTMLTableCellElement>) => void` | Called when a body cell is clicked. |
| `onHeaderClick` | `(column: TableCoreColumn, event: MouseEvent<HTMLTableCellElement>) => void` | Called when a header cell is clicked. |

### TableCore Instance Methods

A `TableCoreInstance` `ref` on `TableCore` exposes:

| Method | Signature | Description |
| --- | --- | --- |
| `scrollTo` | `(options: ScrollToOptions) => void` | Scrolls the core table viewport using native `ScrollToOptions`. |

### Typed Configuration and Feature Subpaths

- `defineTableConfig<Row>(config: TypedTableConfig<Row>): TableProps`: Validates strongly typed nested `dataIndex` paths (up to 5 levels), `rowKey`, sorters, filters, and row callbacks against business record type `Row`, returning the configuration object directly for `Table`.
- `@cedar-design/ui-react/table/features/sort`: Standalone sorting state contract (`useTableSorting`); `@cedar-design/ui-react/table/features/sort/client` exposes local client-side sorting helpers.
- `@cedar-design/ui-react/table/features/filter`: Standalone filtering state contract (`useTableFilters`); `@cedar-design/ui-react/table/features/filter/client` exposes local client-side filtering helpers.
