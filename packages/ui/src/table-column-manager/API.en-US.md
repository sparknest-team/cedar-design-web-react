## API

Import `TableColumnManager`, `TableColumnHeaderAction`, `useTableColumnManager`, and related state types and helpers from `@cedar-design/ui-react/table-column-manager`. Load `@cedar-design/ui-react/table-column-manager/style` for on-demand styles.

Saved catalog reload and search methods read from the latest column source after it changes. The current catalog is retained if an in-flight request from a previous source finishes later.

### TableColumnManager Props

| Prop | Description | Type | Default |
| --- | --- | --- | --- |
| `value` | Controlled list of selected column items (preserving order, custom title, fixed side, and resized width). | `ColumnManagerItem[]` | `-` |
| `defaultValue` | Initial list of selected column items in uncontrolled mode. | `ColumnManagerItem[]` | `[]` |
| `columns` | Current table columns used to rebuild `ColumnManagerResult`. | `TableColumnData[]` | `[]` |
| `options` | Local candidate column definitions and groups. | `ColumnDefinitions` | `[]` |
| `loadOptions` | Async loader returning the candidate column catalog. | `() => Promise<ColumnDefinitions>` | `-` |
| `remoteSearch` | Remote search handler for candidate columns. | `(query: string) => Promise<void>` | `-` |
| `registryColumns` | Baseline column registry used to resolve stored columns. | `TableColumnData[]` | `-` |
| `columnDefaults` | Default `TableColumnData` properties merged into newly created or reconstructed columns. | `Partial<TableColumnData>` | `-` |
| `createColumn` | Custom factory building a `TableColumnData` from a `ColumnDefinition`. | `(definition: ColumnDefinition) => TableColumnData` | `-` |
| `fallbackItem` | Fallback resolver when a stored `dataIndex` is absent from the catalog. | `(key: string) => ColumnDefinition \| undefined` | `-` |
| `insertAt` | Insertion anchor and side (`{ dataIndex: string; side: 'left' \| 'right' }`) for newly added columns. | `ColumnManagerInsertAt` | `-` |
| `placeholder` | Placeholder text for the catalog search input. | `string` | `-` |
| `inline` | Renders the transfer editor inline instead of wrapping it in a `Drawer`. | `boolean` | `false` |
| `open` | Controlled visibility of the drawer when `inline` is `false`. | `boolean` | `false` |
| `drawerTitle` | Drawer header title (`'自定义列'` under Chinese locales). | `string` | `'Customize columns'` |
| `drawerWidth` | Width of the drawer. | `string \| number` | `720` |
| `actionDialogs` | Bindings for the insert-column and edit-column dialogs, typically supplied by `useTableColumnManager().managerProps`. | `ColumnActionDialogsProps` | `-` |

### TableColumnManager Events

| Callback | Parameters | Description |
| --- | --- | --- |
| `onValueChange` | `(items: ColumnManagerItem[]) => void` | Called first after an editor change with the updated column items. |
| `onChange` | `(items: ColumnManagerItem[]) => void` | Called after `onValueChange` with the updated column items. |
| `onOpenChange` | `(open: boolean) => void` | Reports drawer open and close requests. |
| `onConfirm` | `(result: ColumnManagerResult) => void` | Called when the drawer is confirmed with the resulting `ColumnManagerResult`. |
| `onLoadError` | `(cause: unknown, source: 'catalog' \| 'search') => void` | Observes errors thrown by `loadOptions` (`'catalog'`) or `remoteSearch` (`'search'`). |

### TableColumnManager Methods

A `ref` on `TableColumnManager` (`TableColumnManagerInstance`) exposes:

| Method | Signature | Description |
| --- | --- | --- |
| `getResult` | `() => ColumnManagerResult` | Builds and returns the current `ColumnManagerResult` from the active items, catalog, and columns. |
| `resetInitialKeys` | `() => void` | Resets the comparison baseline of initial column keys used when placing newly added columns. |
| `loadCatalog` | `() => Promise<void>` | Triggers `loadOptions` to reload candidate column definitions. |

### TableColumnHeaderAction Props

`TableColumnHeaderAction` renders a column header action menu for inserting, editing, freezing, unfreezing, and removing columns.

| Prop | Description | Type | Default |
| --- | --- | --- | --- |
| `column` | Column definition associated with the header cell (used for accessible naming and freeze-state checks). | `TableColumnData` | `-` |
| `actions` | Action keys displayed in the menu. | `readonly HeaderActionKey[]` | `['insert-left', 'insert-right', 'freeze-left', 'freeze-right', 'unfreeze', 'edit', 'delete']` |

### TableColumnHeaderAction Events

| Callback | Parameters | Description |
| --- | --- | --- |
| `onInsert` | `(side: 'left' \| 'right') => void` | Called when inserting a column to the left or right. |
| `onFreeze` | `(side: 'left' \| 'right') => void` | Called when freezing the column to the left or right edge. |
| `onUnfreeze` | `() => void` | Called when unfreezing the column. |
| `onEdit` | `() => void` | Called when opening the column title and group editor. |
| `onDelete` | `() => void` | Called when removing the column. |

### useTableColumnManager Options

`useTableColumnManager(options)` builds renderable table columns, `TableColumnManager` bindings, and header actions from `defaultColumns` and optional local or remote column definitions.

| Prop | Description | Type | Default |
| --- | --- | --- | --- |
| `defaultColumns` | Required default table columns, supporting optional `manager.required` metadata. | `ManagedTableColumn[]` | `-` |
| `headerActions` | Action keys enabled in column header menus. | `readonly HeaderActionKey[]` | `defaultHeaderActions` |
| `columnDefinitions` | Static candidate column definitions and groups. | `ColumnDefinitions` | `-` |
| `columnSource` | Remote column source providing `search` and `resolve` methods. | `ColumnDefinitionSource` | `-` |
| `columnDefaults` | Default `TableColumnData` properties merged into newly constructed columns. | `Partial<TableColumnData>` | `-` |
| `createColumn` | Custom builder creating a `TableColumnData` from a `ColumnDefinition`. | `(definition: ColumnDefinition) => TableColumnData` | `-` |

### useTableColumnManager Return Members

| Member | Type / Signature | Description |
| --- | --- | --- |
| `columns` | `TableColumnData[]` | Current renderable column definitions for `Table`. |
| `managerProps` | `TableColumnManagerBindings` | Controlled bindings and dialog props to spread onto `TableColumnManager`. |
| `managerRef` | `{ current: TableColumnManagerInstance \| null }` | Ref object to attach to `TableColumnManager`. |
| `state` | `ColumnManagerState` | Versioned persistent layout state (`version`, `items`, and optional `layout`). |
| `open` | `() => void` | Snapshots the current items as a draft and opens the column manager drawer. |
| `close` | `() => void` | Closes the column manager drawer. |
| `confirm` | `(result?: ColumnManagerResult) => void` | Applies `result` (or reads `managerRef.current?.getResult()`) and closes the drawer. |
| `restore` | `(state: unknown) => Promise<void>` | Resolves any missing remote definitions, normalizes `state`, and restores the table layout. |
| `resetToDefault` | `() => void` | Resets columns and resized widths back to `defaultColumns`. |
| `handleColumnResize` | `(dataIndex: string, width: number) => void` | Records user-resized column widths when wired to `Table`'s `onColumnResize`. |
| `headerActions` | `readonly HeaderActionKey[]` | Active list of header action keys. |
| `columnActions` | `(dataIndex: string) => TableColumnManagerHeaderActionBindings` | Builds `TableColumnHeaderAction` callback bindings for a specific column `dataIndex`. |
| `openInsert` | `(dataIndex: string, side: 'left' \| 'right') => void` | Opens the insert-column dialog anchored to `dataIndex` and `side`. |
| `openEdit` | `(dataIndex: string) => void` | Opens the edit-column dialog for `dataIndex`. |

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

| Export | Type / Signature | Description |
| --- | --- | --- |
| `ColumnManagerState` | `{ version: 2; items: ColumnManagerItem[]; layout?: ColumnManagerLayoutNode[] }` | Versioned persisted state storing ordered leaf items and optional top-level group layout. |
| `ColumnManagerResult` | `ColumnManagerState & { columns: TableColumnData[] }` | Column manager output adding reconstructed `TableColumnData[]` to `ColumnManagerState`. |
| `normalizeColumnManagerState` | `(params: { state: unknown; catalog: ColumnDefinitions; defaultState?: ColumnManagerDefaultState }) => ColumnManagerState` | Validates and normalizes persisted state, restoring any missing `required` columns and ordering left-fixed, unfixed, and right-fixed items. |
| `stateFromColumns` | `(columns: TableColumnData[], catalog?: ColumnDefinitions, options?: { widthKeys?: ReadonlySet<string> }) => ColumnManagerState` | Derives a persisted `ColumnManagerState` from current table columns. |
| `buildColumnsFromState` | `(params) => TableColumnData[]` | Reconstructs renderable `TableColumnData[]` from persisted state, catalog, and baseline columns. |
| `buildColumnsResult` | `(params) => ColumnManagerResult` | Reconstructs renderable columns and returns the full `ColumnManagerResult`. |
| `flattenCatalog` | `(catalog?: ColumnDefinitions) => ColumnDefinition[]` | Flattens catalog groups into an ordered list of leaf `ColumnDefinition` items. |
| `flattenTableColumns` | `(columns?: TableColumnData[]) => TableColumnData[]` | Flattens grouped table columns into an ordered list of leaf `TableColumnData` items. |
| `applyColumnEdit` | `(params: { columns: TableColumnData[]; catalog: ColumnDefinitions; edit: ColumnEditInput }) => ColumnManagerResult` | Applies column title and top-level group title edits (merging adjacent matching groups) and returns the rebuilt result. |
| `applyColumnFixed` | `(params: { items: ColumnManagerItem[]; dataIndex: string; fixed?: 'left' \| 'right' }) => ColumnManagerItem[]` | Applies or clears `fixed` placement on a column and reorders items across fixed zones. |
| `applyInsertAt` | `(resultKeys: string[], prevKeys: string[], insertAt?: ColumnManagerInsertAt) => string[]` | Places newly added column keys immediately to the left or right of an anchor `dataIndex`. |
| `TableColumnManagerProps` | `interface` | Public props type for `TableColumnManager`. |
| `TableColumnManagerInstance` | `interface` | Public ref instance type for `TableColumnManager`. |
| `UseTableColumnManagerOptions` | `interface` | Options type for `useTableColumnManager`. |
| `UseTableColumnManagerReturn` | `type` | Return value type for `useTableColumnManager`. |

## CSS Variables

<!-- component-css-variables:start -->

This component declares no independent public CSS variables. Use the configuration and layout APIs documented on this page. The appearance of composed controls follows the public variables of `checkbox`, `dialog`, `drawer`, `input`, `menu`, `transfer`; a shared variable can affect other controls in the same DOM subtree.

Internal custom properties and measurement values are implementation details and are not customization APIs.

<!-- component-css-variables:end -->
