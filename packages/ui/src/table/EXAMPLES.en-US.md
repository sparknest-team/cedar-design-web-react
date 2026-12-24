Display, organize, and act on structured tabular datasets with sorting, filtering, row selection, expandable trees, pinned columns, virtual scrolling, and remote data workflows.

The active sorted column exposes ascending or descending order through `aria-sort`, while inputs and buttons inside custom headers retain their own keyboard and click behavior. Default row selection controls include the row key in their accessible names, and the select-all control uses a localized label unless overridden by an explicit selection column title.

When `height`, `stickyHeader`, or `virtualListProps` splits the table into multiple native table elements, data and summary tables render semantic headers in the same table and associate cells through `headers`. Structural child components (`CThead`, `CTbody`, `CTr`, `CTh`, `CTd`) as well as custom empty, footer, and summary renderers update dynamically as props and children change.

## Basic examples

### Basic usage

Pass `columns` and `data` to render a table. The table fills its container by default and scrolls horizontally when column widths exceed available space.

<demo src="./__demos__/BasicOrders.en-US.tsx"></demo>

### Empty State

Display an empty prompt when `data` is empty, and customize guidance with the `empty` prop.

<demo src="./__demos__/EmptyOrders.en-US.tsx"></demo>

## Column widths, layout and fixed columns

### Column width scenarios

Container width and column widths are configured separately: use `style={{ width }}` on the table container and `columns[].width` / `minWidth` on individual columns without `scroll.x` or `scroll.y`. Switch between `100%`, `480px`, and `360px` to observe width recalculation and horizontal overflow.

| Configuration | Distribution with default `tableLayout="fixed"`, `fit={true}` |
| --- | --- |
| No column width | Each column starts at `80px` and shares remaining space proportionally |
| `minWidth` | Base width of a flexible column; overflow preserves this width |
| `width` plus flexible columns | Explicit widths remain exact; flexible columns share remaining space in proportion to their base widths |
| Every column has `width` | Preserve widths on overflow; proportionally enlarge ordinary data columns when they do not fill the container |
| `fit={false}` | Still fill the container; distribute remaining space proportionally across ordinary data columns |
| Selection / extra columns | Preserve selection operation width; exclude the extra column from proportional expansion |

<demo src="./__demos__/AdaptiveColumns.en-US.tsx"></demo>

### Fixed columns

Set `fixed: 'left'` or `fixed: 'right'` on a column. Explicit widths are recommended, and horizontal overflow is detected automatically.

<demo src="./__demos__/FrozenOrderColumns.en-US.tsx"></demo>

### Grouped headers with fixed columns

Configure fixed positions on leaf columns. Mark a whole group as fixed only when all of its leaf columns belong to the same fixed side.

<demo src="./__demos__/GroupedFrozenOrders.en-US.tsx"></demo>

### Layout, sizing and column resizing

Compare the same columns by switching `tableLayout`, `fit`, grouped headers, `columnResizable`, and container width in one table.

<demo src="./__demos__/ResizableOrderColumns.en-US.tsx"></demo>

### Automatic scrolling and height

Horizontal overflow follows computed total column width and available container width. Use `height` for a fixed body height or `maxHeight` for a shrinking body that scrolls when needed. Without either constraint, the page or outer container owns vertical scrolling. Sticky positioning is controlled separately by `stickyHeader` and `stickyPagination`. With horizontal overflow and sticky pagination enabled, hovering over `CTable` or focusing inside `CTable` reveals the synchronized bottom scrollbar.

See the next section for height, header, and pagination combinations.

## Headers and column structure

### Columns Children

Nest `children` inside `columns` to group multi-level table headers.

<demo src="./__demos__/GroupedOrderHeaders.en-US.tsx"></demo>

### Ellipsis And Tooltip

Enable `ellipsis` to truncate overflowing cell text, and add `tooltip` to show the full content when truncated.

<demo src="./__demos__/OrderTrackingTooltip.en-US.tsx"></demo>

### Span Method

Merge cells with `spanMethod`, and set `spanAll` when operation columns should be included in the column index calculation.

<demo src="./__demos__/MergeDeliveryZones.en-US.tsx"></demo>

### Summary

Enable footer summary rows with `summary`, customize the leading label via `summaryText`, or supply a callback and `renderSummaryCell` for multi-row summaries.

<demo src="./__demos__/TableSummary.en-US.tsx"></demo>

## Scrolling and sticky positioning

### Scroll

Set `height` to fix the header and scroll the table body vertically.

<demo src="./__demos__/OrderScroll.en-US.tsx"></demo>

### Fluid Height

Set `maxHeight` so the table shrinks when content is short, scrolls vertically once exceeded, and enforces `tableLayout="fixed"`.

<demo src="./__demos__/FluidOrderHeight.en-US.tsx"></demo>

### Fixed Column And Header

Combine `height` with left and right `fixed` columns to keep both the header and pinned columns visible while scrolling.

<demo src="./__demos__/FrozenOrders.en-US.tsx"></demo>

### Sticky Header

`stickyHeader` sticks the table header relative to the page or outer scroll container; pass a number to specify the top offset in pixels.

<demo src="./__demos__/StickyOrderHeader.en-US.tsx"></demo>

### Sticky Panation

`stickyPagination` sticks the pagination bar to the bottom of the page or outer scroll container; pass a number to specify the bottom offset in pixels.

<demo src="./__demos__/StickyOrderPager.en-US.tsx"></demo>

### Sticky header, pagination and horizontal scrolling

`stickyHeader` and `stickyPagination` stick relative to the page or outer scroll container; numeric `0` enables sticky positioning with zero offset, distinct from constraining internal body scroll via `height` or `maxHeight`. Avoid wrapping ancestors in `overflow: hidden` so sticky positioning remains active.

Built-in sticky pagination keeps a synchronized horizontal rail above the pager inside the sticky footer when columns overflow horizontally. Pass `pagination={false}` when the application manages slicing and external pagination layout directly.

<demo src="./__demos__/StickyOrderLayout.en-US.tsx"></demo>

### Replace pagination content inside the managed footer

`renderPagination` receives `{ page, pageSize, total, onChange, onPageSizeChange }`. Return a custom pagination component to replace the built-in `CPagination` widget while `CTable` continues managing data slicing and the scrollbar-above-pagination sticky footer layout. Keep custom pager elements in normal flow inside the footer rather than applying `position: fixed`; pass `pagination={false}` to opt out of built-in pagination completely.

```tsx
<CTable
  data={rows}
  columns={columns}
  stickyHeader
  stickyPagination
  pagination={{ pageSize: 20 }}
  renderPagination={(pager) => (
    <BusinessPagination
      page={pager.page}
      pageSize={pager.pageSize}
      total={pager.total}
      onChange={pager.onChange}
    />
  )}
/>
```

`--c-table-sticky-scrollbar-height` sets the minimum horizontal rail height (`16px` by default) while reserving native scrollbar clearance.

### Mount pagination externally

`pagination.container` accepts a CSS selector or `HTMLElement`; omitting it keeps the footer inside `CTable`. Only Portal placement changes: page state, data slicing, callbacks, and the sticky horizontal rail remain managed by `CTable` without separate pagination state. Keep the external host inside the same scroll context and use `display: contents` when sharing sticky boundaries. `pagination={false}` still disables built-in pagination and slicing entirely.

```tsx
<>
  <CTable
    data={rows}
    columns={columns}
    stickyHeader={0}
    stickyPagination={0}
    pagination={{ pageSize: 10, total: 500, container: "#table-pagination" }}
  />
  <div id="table-pagination" style={{ display: "contents" }} />
</>
```

## Selection and data interaction

### Row Selection

Enable checkbox selection via `rowSelection` and control selected row keys across pages or on the current page with `selectedKeys` and `onSelectedKeysChange`.

<demo src="./__demos__/CrossPageOrders.en-US.tsx"></demo>

### Row Selection Single

Set `rowSelection={{ type: 'radio' }}` to enable single-row radio selection.

<demo src="./__demos__/SelectOneOrder.en-US.tsx"></demo>

### Expandable

Configure expandable detail rows with `expandable` (or `renderExpandRow`) and row `expand` content.

<demo src="./__demos__/ExpandOrderDetails.en-US.tsx"></demo>

### Tree Children

Rows containing `children` render as a tree table; toggle `rowSelection.checkStrictly` to control whether parent and child selections are independent.

<demo src="./__demos__/DeliveryTree.en-US.tsx"></demo>

### Sort And Filter

Configure `sortable` and `filterable` on columns, and toggle `filterIconAlignLeft` to align filter icons next to header titles.

<demo src="./__demos__/FilterAndSortOrders.en-US.tsx"></demo>

### Droppable Table

Enable row drag-and-drop reordering with `draggable={{}}` and update row order in `onChange`.

<demo src="./__demos__/DragOrderRow.en-US.tsx"></demo>

### Droppable Anchor

Use `draggable={{ type: 'handle', width: 40 }}` to reorder rows via a dedicated drag handle column.

<demo src="./__demos__/DragOrderHandle.en-US.tsx"></demo>

### Editable Form

Render controlled inputs and cascading selects inside column `render` callbacks to build an editable table.

<demo src="./__demos__/EditOrderDestinations.en-US.tsx"></demo>

## Column management and rendering

### Column Manager Basic

`CTable` is decoupled from column management and composes with `CTableColumnManager` through extension props:

- `extraColumn`: trailing action column (28px wide by default, customizable via `extraColumn={{ width }}`) rendered with `renderExtraHeader` / `renderExtraCell`.
- `renderActions`: trailing action slot inside header cells.
- Controlled `columns` + `onColumnResize`: update column order, visibility, and resized widths externally.

Basic composition:

<demo src="./__demos__/ManageOrderColumns.en-US.tsx"></demo>

Custom triggers and local persistence: use `useTableColumnManager` to manage columns with custom triggers, local storage persistence, and one-click reset to default columns.

<demo src="./__demos__/SaveOrderColumns.en-US.tsx"></demo>

### Custom Filter

Customize filter popup content and trigger icons through `filterable.renderContent` and `filterable.icon`.

<demo src="./__demos__/OrderAmountFilter.en-US.tsx"></demo>

### Custom Rendering

Customize column cells with `columns[].render` or declare grouped and custom-rendered columns declaratively with `<CTable.Column>`.

<demo src="./__demos__/DeclaredOrderColumns.en-US.tsx"></demo>

### Customize Table Elements

Customize row and cell elements through `renderRow` and `cellEvents` while preserving internal header associations and interaction handlers.

<demo src="./__demos__/CustomTableElements.en-US.tsx"></demo>

## Async and large datasets

### Load More

Enable lazy subtree loading with `loadMore`. Mark leaf nodes without children using `isLeaf: true` and pass loaded child rows to `done(children)`.

<demo src="./__demos__/LoadDeliveryBranches.en-US.tsx"></demo>

### Column Manager Async

Load available column definitions asynchronously in `CTableColumnManager` using `loadOptions`.

<demo src="./__demos__/SearchOrderColumns.en-US.tsx"></demo>

### Virtual List Props

Pass `virtualListProps` to enable virtual scrolling for large datasets alongside fixed columns and row selection.

<demo src="./__demos__/VirtualInventoryDemo.en-US.tsx"></demo>

## Business workflows

### Typed Config

Use `defineTableConfig<User>` to bind row data, nested `dataIndex` paths, cell renderers, sorters, and filters to your business row interface.

<demo src="./__demos__/TypedShipmentConfig.en-US.tsx"></demo>

### Task Workbench

Search tasks or departments, filter by status, and mark tasks complete while keeping summary metrics and table results synchronized.

<demo src="./__demos__/ShipmentWorkbench.en-US.tsx"></demo>

### Form Attribute

Toggle borders, hover feedback, striping, row selection, select-all, loading, header visibility, and empty state interactively.

<demo src="./__demos__/ToggleTableAttributes.en-US.tsx"></demo>

### Lightweight entry and capability composition

Compose standalone `CTableCore`, paginated current-page summaries, and virtual rows independently while toggling layout, page, reading direction, or data.

<demo src="./__demos__/ComposeOrderTables.en-US.tsx"></demo>

## Loading and waiting

### Manual loading

Boolean or object `loading` works identically in data mode and structural child mode (`CThead` / `CTbody` / `CTr` / `CTh` / `CTd`), preserving mounted rows and input drafts across loading transitions.

<demo src="./__demos__/LoadingOrders.en-US.tsx"></demo>
