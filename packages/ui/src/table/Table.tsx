"use client";
import {
  forwardRef,
  useImperativeHandle,
  useId,
  useRef,
  useMemo,
  useState,
  type ComponentProps,
  type HTMLAttributes,
} from "react";
import type { ComponentSize } from "../_utils/constant";
import { useLayoutEffect } from "../_utils/use-layout-effect";
import { tableProps } from "./props";
import { withPropsDefaults } from "../_utils/with-props-defaults";
import { classes } from "./render/classes";
import { Loading, type LoadingProps } from "../loading";
import {
  getColumnLayoutKey,
  resolveExtraColumnConfig,
  getExtraColumnWidth,
  markTableExtraColumn,
  type TableExtraColumnConfig,
} from "./extra-column";
import { orderPhysicalColumns } from "./column-direction";
import { useCoreViewport } from "./layout/use-core-viewport";
import {
  updateColumnsWidth,
  DEFAULT_OPERATION_WIDTH,
} from "./hooks/use-columns-layout";
import { useConfig } from "../config-provider/context";
import { TableColumn, useDeclaredColumns, hasTableContent } from "./TableColumn";
import type { ReactNode } from "react";
import { Thead, Tbody, Tr, Th, Td, TableDirection } from "./structure";
import { SummaryRows } from "./features/summary/SummaryRows";
import { buildSummaryRows, type TableSummary } from "./features/summary/data";
import { TableBody, VirtualTableBody } from "./desktop/TableBody";
import {
  useTableEvents,
  type TableInteractionEvents,
} from "./desktop/use-table-events";
import {
  TableHeader,
  prepareHeader,
  SemanticHeader,
} from "./desktop/TableHeader";
import { TableScrollViewport, type TableScrollViewportProps } from "./desktop/TableScrollViewport";
import { StickyScrollbar } from "./desktop/StickyScrollbar";
import { TablePagination } from "./desktop/TablePagination";
import { useExpand } from "./features/expansion/state";
import {
  useLazyData,
  type TableLoadMore,
} from "./features/expansion/use-lazy-data";
import { useTableFilters } from "./features/filter";
import { copyFilters } from "./features/filter/compute";
import { useTablePage } from "./features/pagination/state";
import { pageTableRows } from "./features/pagination/compute";
import { useRowDrag } from "./features/drag/use-row-drag";
import { prepareRows, rawRow } from "./features/rows";
import { useRowSelection } from "./features/selection/state";
import { useTableSorting } from "./features/sort";
import type { VirtualViewportOptions } from "./features/virtual/VirtualViewport";
import { getGroupColumns } from "./render/columns";
import type {
  TableData,
  TableChangeExtra,
  TableComponents,
  TableDraggable,
  TableBorder,
  TableDataWithRaw,
  TableColumnData,
  TableRowKey,
  TableOperationColumn,
  TablePaginationConfig,
} from "./types";

type Selection = Omit<Parameters<typeof useRowSelection>[0], "rows" | "page">;
type Expansion = Omit<Parameters<typeof useExpand>[0], "allRowKeys">;
type Body = Pick<
  ComponentProps<typeof TableBody>,
  | "spanAll"
  | "spanMethod"
  | "empty"
  | "indentSize"
  | "showEmptyTree"
  | "renderExpandRow"
  | "renderExpandIcon"
  | "renderCell"
  | "renderCellElement"
  | "renderBody"
  | "renderRow"
  | "cellSlots"
  | "rowClass"
  | "rowEvents"
  | "cellEvents"
>;
type Header = Pick<
  ComponentProps<typeof TableHeader>,
  | "renderHeader"
  | "renderHeaderCellElement"
  | "renderHead"
  | "filterIconAlignLeft"
  | "filterSlots"
  | "headerSlots"
  | "renderActions"
  | "renderExtraHeader"
  | "onHeaderClick"
>;
type Pager = Pick<
  ComponentProps<typeof TablePagination>,
  "renderPagination" | "onPageChange" | "onPageSizeChange" | "stickyPagination"
>;

export interface TableProps
  extends
    Selection,
    Expansion,
    Body,
    Header,
    Partial<Pager>,
    TableInteractionEvents {
  loading?: boolean | Omit<LoadingProps, "children">;
  components?: TableComponents;
  columnResizable?: boolean;
  scrollbar?: TableScrollViewportProps["scrollbar"];
  onColumnResize?: (dataIndex: string, width: number) => void;
  paginationLeft?: ReactNode;
  paginationRight?: ReactNode;
  footer?: ReactNode;
  extraColumn?: boolean | TableExtraColumnConfig;
  renderExtraCell?: ComponentProps<typeof TableBody>["renderCell"];
  bordered?: boolean | TableBorder;
  stripe?: boolean;
  hoverable?: boolean;
  size?: ComponentSize;
  draggable?: TableDraggable;
  dragHandleIcon?: ReactNode;
  onChange?: (
    rows: TableData[],
    extra: TableChangeExtra,
    sorted: TableDataWithRaw[],
  ) => void;
  summary?: TableSummary;
  summaryText?: string;
  summarySpanMethod?: ComponentProps<typeof SummaryRows>["spanMethod"];
  renderSummaryCell?: ComponentProps<typeof SummaryRows>["renderCell"];
  /** Reserved for row numbering. */
  rowNumber?: boolean | object;
  children?: ReactNode;
  data?: TableData[];
  columns?: TableColumnData[];
  rowKey?: string;
  loadMore?: TableLoadMore;
  hideExpandButtonOnEmpty?: boolean;
  showHeader?: boolean;
  dir?: "ltr" | "rtl";
  stickyHeader?: boolean | number;
  height?: number | string;
  maxHeight?: number | string;
  fit?: boolean;
  tableLayout?: "auto" | "fixed";
  pagination?: boolean | TablePaginationConfig;
  virtualListProps?: VirtualViewportOptions;
  onSorterChange?: Parameters<typeof useTableSorting>[0]["onChange"];
  onFilterChange?: Parameters<typeof useTableFilters>[0]["onChange"];
  className?: string;
  style?: HTMLAttributes<HTMLDivElement>["style"];
}
const noData: TableData[] = [];
const noColumns: TableColumnData[] = [];
function hasEllipsisColumn(columns: TableColumnData[]): boolean {
  return columns.some(column =>
    column.children ? hasEllipsisColumn(column.children) : column.ellipsis,
  );
}

function collectKeys(data: TableData[], rowKey: string) {
  const result: TableRowKey[] = [];
  function visit(rows: TableData[]) {
    for (const row of rows) {
      result.push(row[rowKey]);
      if (row.children) visit(row.children);
    }
  }
  visit(data);
  return result;
}

export interface TableInstance {
  selectAll(checked?: boolean): void;
  select(key: TableRowKey | TableRowKey[], checked?: boolean): void;
  expandAll(expanded?: boolean): void;
  expand(key: TableRowKey | TableRowKey[], expanded?: boolean): void;
  resetFilters(field?: string | string[]): void;
  clearFilters(field?: string | string[]): void;
  resetSorters(): void;
  clearSorters(): void;
}

const TableRoot = forwardRef<TableInstance, TableProps>(
  function TableRoot(props, ref) {
    const {
      data = noData,
      columns: configuredColumns = noColumns,
      rowKey = "key",
      rowSelection,
      expandable,
      pagination = true,
      showHeader = true,
    } = props;
    const bodyMaxHeight =
      props.maxHeight ??
      (typeof props.height === "string" ? "100%" : props.height);
    const declarations = useDeclaredColumns(props.children);
    const columns = declarations.length ? declarations : configuredColumns;
    const tableLayout: "auto" | "fixed" = props.tableLayout === "auto" && props.maxHeight == null && !hasEllipsisColumn(columns)
      ? "auto" : "fixed";
    const config = useConfig();
    const sizing = useCoreViewport(
      tableLayout === "auto",
      props.dir ?? config.dir,
    );
    const direction = sizing.dir;
    const id = useId();
    const [columnWidths, setColumnWidths] = useState<Record<string, number>>(() => Object.create(null));
    function resizeColumn(field: string, width: number) {
      const next = Math.max(40, Math.ceil(width));
      setColumnWidths(previous => Object.assign(Object.create(null), previous, { [field]: next }));
      props.onColumnResize?.(field, next);
    }
    const stickyHeader = props.stickyHeader ?? false;
    const splitHeader =
      showHeader && (stickyHeader !== false || bodyMaxHeight != null);
    const [hovered, setHovered] = useState(false);
    const [focused, setFocused] = useState(false);
    const headerPanel = useRef<HTMLDivElement>(null);
    const displayColumns = useMemo(() => {
      const extra = resolveExtraColumnConfig(props.extraColumn);
      if (!extra.enabled) return columns;
      const width = getExtraColumnWidth(props.size, extra.width);
      const action = markTableExtraColumn<TableColumnData>({
        dataIndex: extra.dataIndex,
        title: "",
        fixed: extra.fixed,
        align: extra.align,
        width,
        cellClass: "c-table-extra-column-cell",
        headerCellClass: "c-table-extra-column-cell",
        slotName: "extra-column-cell",
        render: () => null,
        cellStyle:
          tableLayout === "auto"
            ? { width, minWidth: width, maxWidth: width }
            : undefined,
      });
      return [...columns, action];
    }, [columns, props.extraColumn, props.size, tableLayout]);
    const { layout, groupColumns, bodyWidth, hasHorizontalOverflow } =
      useMemo(() => {
        const { groupColumns, dataColumns } = getGroupColumns(
          displayColumns,
          new Map(),
          tableLayout === "fixed" ? columnWidths : Object.create(null),
          direction,
        );
        let operations: TableOperationColumn[] = [];
        const fixed = dataColumns.some((c) => !!c.fixed);
        if (props.draggable?.type === "handle")
          operations.push({
            name: "drag-handle",
            title: props.draggable.title,
            width: props.draggable.width,
            fixed: props.draggable.fixed || fixed,
          });
        if (expandable)
          operations.push({
            name: "expand",
            title: expandable.title,
            width: expandable.width,
            fixed: expandable.fixed || fixed,
          });
        if (rowSelection)
          operations.push({
            name:
              rowSelection.type === "radio"
                ? "selection-radio"
                : "selection-checkbox",
            title: rowSelection.title,
            width: rowSelection.width,
            fixed: rowSelection.fixed || fixed,
          });
        if (
          operations.at(-1)?.fixed &&
          !dataColumns.some((c) => c.fixed === "left")
        )
          operations[operations.length - 1].isLastLeftFixed = true;
        if (direction === "rtl") {
          for (const op of operations) op.isLastLeftFixed = false;
          const firstFixed = operations.find(op => op.fixed);
          if (firstFixed) firstFixed.isLastLeftFixed = true;
        }
        if (props.components?.operations) {
          operations = props.components.operations({
            dragHandle: operations.find(op => op.name === "drag-handle"),
            expand: operations.find(op => op.name === "expand"),
            selection: operations.find(op => op.name.startsWith("selection-")),
          });
        }
        const widths = updateColumnsWidth({
          containerWidth: sizing.metrics.width,
          dataColumns,
          operations,
          fit: props.fit ?? true,
        });
        if (tableLayout === "auto") {
          for (const column of dataColumns)
            column._realWidth =
              sizing.metrics.widths.get(getColumnLayoutKey(column)!) ??
              column._realWidth;
          for (const op of operations)
            op._realWidth = sizing.metrics.operationWidths.get(op.name);
        }
        return {
          ...widths,
          groupColumns,
          layout: {
            operations,
            columns: dataColumns,
            mode: tableLayout,
            direction,
            prefix: "c-table",
          },
        };
      }, [
        displayColumns,
        columnWidths,
        sizing.metrics,
        props.fit,
        props.components,
        rowSelection,
        expandable,
        props.draggable,
        tableLayout,
        direction,
      ]);
    const dataColumns = layout.columns;
    const tableStyle = { tableLayout, width: bodyWidth || undefined };
    const grid = useMemo(
      () => prepareHeader(layout, groupColumns, id),
      [layout, groupColumns, id],
    );
    const sorterRevision = useRef(0);
    const filterRevision = useRef(0);
    const sorting = useTableSorting({
      columns,
      onChange(field, direction, effective) {
        const current = ++sorterRevision.current;
        props.onSorterChange?.(field, direction, effective && { ...effective });
        if (current === sorterRevision.current) notify("sorter", { sorter: effective });
      },
    });
    const filtering = useTableFilters({
      columns,
      onChange(field, values, effective) {
        const current = ++filterRevision.current;
        props.onFilterChange?.(field, values, copyFilters(effective));
        if (current === filterRevision.current) notify("filter", { filters: effective });
      },
    });
    const page = useTablePage(
      pagination,
      props.onPageChange,
      props.onPageSizeChange,
    );
    const lazy = useLazyData(data, rowKey, props.loadMore);
    const rowOptions = {
      data,
      columns,
      rowKey,
      filters: filtering.filters,
      sorter: sorting.sorter,
      lazy: !!props.loadMore,
      getLazyChildren: lazy.getLazyChildren,
      hideExpandButtonOnEmpty: props.hideExpandButtonOnEmpty,
      pagination: !!pagination,
      page: page.page,
      pageSize: page.pageSize,
    };
    const { filtered, sorted } = prepareRows(rowOptions);
    function readSortedRows() {
      const filters = filtering.readFilters();
      const sorter = sorting.readSorter();
      return filters !== rowOptions.filters ||
        sorter?.field !== rowOptions.sorter?.field ||
        sorter?.direction !== rowOptions.sorter?.direction
        ? prepareRows({ ...rowOptions, filters, sorter }).sorted
        : sorted;
    }
    function notify(
      type: TableChangeExtra["type"],
      overrides: Partial<TableChangeExtra>,
      reordered?: TableDataWithRaw[],
    ) {
      if (!props.onChange) return;
      const extra = {
        type,
        ...page.readPagination(),
        sorter: sorting.readSorter(),
        filters: filtering.readFilters(),
        ...overrides,
      };
      const all =
        reordered ??
        drag.applyDrag(prepareRows({
          ...rowOptions,
          sorter: extra.sorter,
          filters: extra.filters ?? {},
        }).sorted);
      const current = pageTableRows(
        all,
        pagination,
        extra.page ?? page.page,
        extra.pageSize ?? page.pageSize,
      );
      props.onChange(current.map(rawRow), { ...extra, filters: copyFilters(extra.filters ?? {}) }, all);
    }
    const drag = useRowDrag(
      sorted,
      props.draggable ? (props.draggable.type ?? "row") : undefined,
      (rows, source) => notify("drag", { dragTarget: source }, rows),
      readSortedRows,
    );
    const pageRows = pageTableRows(
      drag.rows,
      pagination,
      page.page,
      page.pageSize,
    );
    const allRowKeys = useMemo(() => collectKeys(data, rowKey), [data, rowKey]);
    const expansion = useExpand({ ...props, allRowKeys });
    const selection = useRowSelection({
      ...props,
      rows: pageRows,
      page: page.page,
    }, () => {
      const { page: currentPage, pageSize: currentPageSize } = page.readPagination();
      return pageTableRows(
        drag.applyDrag(readSortedRows()), pagination, currentPage, currentPageSize,
      );
    }, () => page.readPagination().page);
    const commands = {
      selectAll: selection.selectAll,
      select: selection.select,
      expandAll: expansion.expandAll,
      expand: expansion.expand,
      resetFilters: filtering.resetFilters,
      clearFilters: filtering.clearFilters,
      resetSorters: sorting.resetSorters,
      clearSorters: sorting.clearSorters,
    };
    const currentCommands = useRef<typeof commands | null>(null);
    useLayoutEffect(() => {
      currentCommands.current = commands;
      return () => { currentCommands.current = null; };
    });
    useImperativeHandle(ref, (): TableInstance => ({
      selectAll: (checked) => currentCommands.current?.selectAll(checked),
      select: (keys, checked) => currentCommands.current?.select(keys, checked),
      expandAll: (expanded) => currentCommands.current?.expandAll(expanded),
      expand: (keys, expanded) => currentCommands.current?.expand(keys, expanded),
      resetFilters: (fields) => currentCommands.current?.resetFilters(fields),
      clearFilters: (fields) => currentCommands.current?.clearFilters(fields),
      resetSorters: () => currentCommands.current?.resetSorters(),
      clearSorters: () => currentCommands.current?.clearSorters(),
    }), []);
    const borders =
      typeof props.bordered === "object"
        ? props.bordered
        : { wrapper: props.bordered ?? true };
    const events = useTableEvents(props);
    const rootClass = classes(
      "c-table",
      (stickyHeader !== false || (props.stickyPagination ?? false) !== false) &&
        "c-table-scrollport-visible",
      "c-table-size-" + (props.size ?? "md"),
      (borders.wrapper ?? true) && "c-table-border",
      borders.cell && "c-table-border-cell",
      !borders.cell && borders.headerCell && "c-table-border-header-cell",
      !borders.cell && borders.bodyCell && "c-table-border-body-cell",
      props.stripe && "c-table-stripe",
      (props.hoverable ?? true) && "c-table-hover",
      !!drag.source && "c-table-dragging",
      !!rowSelection && "c-table-type-selection",
      !pageRows.length && "c-table-empty",
      tableLayout === "fixed" && "c-table-layout-fixed",
      props.className,
    );
    const stickyRail = pagination !== false && props.stickyPagination != null && props.stickyPagination !== false && sorted.length > 0;
    const bodyScrollbar = stickyRail
      ? { ...(typeof props.scrollbar === "object" ? props.scrollbar : {}), disableHorizontal: true }
      : props.scrollbar;
    const loading =
      typeof props.loading === "object"
        ? props.loading
        : { loading: props.loading };
    const tableFooter = props.footer != null && (
      <div className="c-table-footer">{props.footer}</div>
    );
    if (hasTableContent(props.children)) {
      return (
        <TableDirection.Provider value={direction}>
          <div
            className={rootClass}
            dir={props.dir ?? config.dir}
            style={props.style}
            aria-busy={loading.loading || undefined}
          >
            <Loading {...loading}>
              <div className="c-table-container">
                <TableScrollViewport scrollbar={props.scrollbar}
                  className={classes(
                    "c-table-content",
                    hasHorizontalOverflow && "c-table-content-scroll-x",
                  )}
                  viewportRef={sizing.viewport}
                >
                  <table
                    ref={sizing.table}
                    className="c-table-element"
                    style={tableStyle}
                  >
                    {props.children}
                  </table>
                </TableScrollViewport>
                {tableFooter}
              </div>
            </Loading>
          </div>
        </TableDirection.Provider>
      );
    }
    const header = () =>
      showHeader && (
        <TableHeader
          {...props}
          resizeColumn={props.columnResizable && tableLayout === "fixed" ? resizeColumn : undefined}
          {...{ layout, grid, sorting, selection, filtering }}
        />
      );
    const slots = props.renderExtraCell
      ? { ...props.cellSlots, "extra-column-cell": props.renderExtraCell }
      : props.cellSlots;
    const colGroup = (
      <colgroup>
        {tableLayout === "fixed" &&
          orderPhysicalColumns(
            [
              ...layout.operations.map((op) => ({
                width: op._realWidth ?? op.width ?? DEFAULT_OPERATION_WIDTH,
                fixed: op.fixed ? ("left" as const) : undefined,
              })),
              ...layout.columns.map((col) => ({
                width: col._realWidth ?? col.width,
                fixed: col.fixed,
              })),
            ],
            (entry) => entry.fixed,
            direction,
          ).map((entry, index) => <col key={index} width={entry.width} />)}
      </colgroup>
    );
    const separateSummary = !!(props.virtualListProps && pageRows.length);
    function headersFor(surface: "body" | "summary") {
      return (index: number, width: number) => {
        const ids = showHeader ? grid.headersForSpan(index, width) : undefined;
        return splitHeader || (surface === "summary" && separateSummary)
          ? ids
              ?.split(" ")
              .map((id) => id + "-" + surface)
              .join(" ")
          : ids;
      };
    }
    const bodyHeader = (indexed = false) =>
      splitHeader ? (
        <SemanticHeader
          grid={grid}
          surface="body"
          sorter={sorting.sorter}
          indexed={indexed}
          renderHeaderCellElement={props.renderHeaderCellElement}
        />
      ) : (
        header()
      );
    const body = {
      ...props,
      cellSlots: slots,
      rowEvents: events.row,
      cellEvents: events.cell,
      layout,
      rows: pageRows,
      drag,
      selection,
      expansion,
      lazy,
      sortField: sorting.sorter?.field,
      headersForSpan: headersFor("body"),
    };
    const summaryRows = buildSummaryRows(
      props.summary,
      props.summaryText ?? "Summary",
      rowKey,
      dataColumns,
      pageRows,
    );
    const footer = summaryRows.length > 0 && (
      <SummaryRows
        rows={summaryRows}
        layout={layout}
        headersForSpan={
          separateSummary
            ? headersFor("summary")
            : body.headersForSpan
        }
        spanMethod={props.summarySpanMethod}
        renderCell={props.renderSummaryCell}
        cellSlots={slots}
        rowClass={props.rowClass}
        renderRow={props.renderRow}
        renderCellElement={props.renderCellElement}
        onRowClick={props.onRowClick}
        cellEvents={events.cell}
      />
    );
    return (
      <div
        className={rootClass}
        onMouseEnter={() => setHovered(true)}
        onMouseLeave={() => setHovered(false)}
        onFocusCapture={() => setFocused(true)}
        onBlurCapture={event => setFocused(event.currentTarget.contains(event.relatedTarget))}
        dir={props.dir ?? config.dir}
        style={{
          height: typeof props.height === "string" ? props.height : undefined,
          ...props.style,
        }}
        aria-busy={loading.loading || undefined}
      >
        <Loading {...loading}>
          <div className={classes(
            "c-table-container",
            splitHeader && "c-table-split",
            typeof props.height === "string" && splitHeader && "c-table-container-fill-height",
            sizing.scrollPosition && "c-table-scroll-position-" + sizing.scrollPosition,
            (layout.columns.some(column => column.fixed === "left") || layout.operations.some(op => op.fixed)) && "c-table-has-fixed-col-left",
            layout.columns.some(column => column.fixed === "right") && "c-table-has-fixed-col-right",
          )}>
            {splitHeader && (
              <div
                className={
                  stickyHeader !== false ? "c-table-header-sticky" : undefined
                }
                style={{
                  direction: "ltr",
                  top:
                    typeof stickyHeader === "number"
                      ? stickyHeader
                      : stickyHeader
                        ? 0
                        : undefined,
                }}
              >
                <div
                  className="c-table-header"
                  ref={headerPanel}
                  dir={direction}
                  style={{
                    overflow: "hidden",
                    width: sizing.metrics.width || undefined,
                    marginLeft: sizing.metrics.leftInset || undefined,
                  }}
                >
                  <table className="c-table-element" style={tableStyle}>
                    {colGroup}
                    {header()}
                  </table>
                </div>
              </div>
            )}
            <TableScrollViewport scrollbar={props.virtualListProps && pageRows.length ? false : bodyScrollbar}
              className={classes(
                "c-table-content",
                hasHorizontalOverflow && "c-table-content-scroll-x",
              )}
              style={
                bodyMaxHeight != null &&
                !(props.virtualListProps && pageRows.length)
                  ? { maxHeight: bodyMaxHeight, overflow: "auto" }
                  : undefined
              }
              viewportRef={sizing.viewport}
              onScrollCapture={(event) => {
                const panel = headerPanel.current,
                  target = event.target;
                if (
                  panel &&
                  target instanceof event.currentTarget.ownerDocument.defaultView!.HTMLElement &&
                  (target === event.currentTarget ||
                    target.classList.contains("c-table-body"))
                )
                  panel.scrollLeft = target.scrollLeft;
              }}
            >
              {props.virtualListProps && pageRows.length ? (
                <VirtualTableBody
                  scrollbar={bodyScrollbar}
                  body={body}
                  tableRef={sizing.table}
                  tableStyle={tableStyle}
                  maxHeight={bodyMaxHeight}
                  options={props.virtualListProps}
                  headerRows={showHeader ? grid.rows.length : 0}
                  renderHeader={(positions) => (
                    <>
                      {colGroup}
                      {bodyHeader(!!positions)}
                    </>
                  )}
                />
              ) : (
                <table
                  ref={sizing.table}
                  className="c-table-element"
                  style={tableStyle}
                >
                  {colGroup}
                  {bodyHeader()}
                  <TableBody {...body} />
                  {footer}
                </table>
              )}
              {separateSummary && footer && (
                <table className="c-table-element" style={tableStyle}>
                  {colGroup}
                  {showHeader && (
                    <SemanticHeader grid={grid} surface="summary" renderHeaderCellElement={props.renderHeaderCellElement} />
                  )}
                  {footer}
                </table>
              )}
            </TableScrollViewport>
            {tableFooter}
          </div>
          <TablePagination
            pagination={pagination}
            page={page.page}
            pageSize={page.pageSize}
            readPagination={page.readPagination}
            hasRows={!!sorted.length}
            filteredTotal={filtered.length}
            dir={direction}
            scrollbar={stickyRail && <StickyScrollbar body={sizing.scrollElement} direction={direction}
              active={hovered || focused} layoutWidth={bodyWidth}/>}
            stickyPagination={props.stickyPagination}
            left={props.paginationLeft}
            right={props.paginationRight}
            renderPagination={props.renderPagination}
            onPageChange={(next) => {
              page.handlePageChange(next);
              notify("pagination", {});
            }}
            onPageSizeChange={(next) => {
              page.handlePageSizeChange(next);
              notify("pagination", {});
            }}
          />
        </Loading>
      </div>
    );
  },
);

const ConfigurableTable = withPropsDefaults<TableProps, TableInstance>(TableRoot, tableProps);
type TableComponent = typeof ConfigurableTable & {
  Column: typeof TableColumn;
  Thead: typeof Thead;
  Tbody: typeof Tbody;
  Tr: typeof Tr;
  Th: typeof Th;
  Td: typeof Td;
};
export const Table: TableComponent = Object.assign(ConfigurableTable, {
  Column: TableColumn,
  Thead,
  Tbody,
  Tr,
  Th,
  Td,
});
