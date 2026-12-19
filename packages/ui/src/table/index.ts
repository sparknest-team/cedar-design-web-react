export { tableProps } from "./props";
export { Table, Table as default, Table as _TableComponent } from "./Table";
export type { TableProps, TableInstance } from "./Table";
export type { TableBodyRenderer, TableCellElementRenderer, TableRowRenderer } from "./types";
export type { TableHeadRenderer, TableHeaderCellElementProps, TableHeaderCellElementRenderer } from "./types";
export type {
  TableBorder,
  TableComponents,
  TableDraggable,
  TableChangeExtra,
  TablePaginationConfig,
  TablePaginationSlotProps,
  TableData,
  TableSortable,
  TableFilterData,
  TableFilterable,
  TableColumnData,
  TableRowSelection,
  TableExpandable,
  TableOperationColumn,
} from "./types";
export {
  TABLE_EXTRA_COLUMN_KEY,
  resolveExtraColumnConfig,
  getExtraColumnWidth,
  DEFAULT_EXTRA_COLUMN_WIDTH,
} from "./extra-column";
export type { TableExtraColumnConfig } from "./extra-column";
export * from "./typed-config";

export {
  TableColumn,
  TableColumn as _TableColumnComponent,
} from "./TableColumn";
export type { TableColumnProps, TableColumnInstance } from "./TableColumn";

export {
  Thead,
  Tbody,
  Tr,
  Th,
  Td,
  Thead as _TheadComponent,
  Tbody as _TbodyComponent,
  Tr as _TrComponent,
  Th as _ThComponent,
  Td as _TdComponent,
} from "./structure";
export type {
  TheadInstance,
  TbodyInstance,
  TrInstance,
  ThInstance,
  TdInstance,
} from "./structure";
