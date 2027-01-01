"use client";
import {classes} from "../render/classes";
import {
  forwardRef,
  useId,
  useImperativeHandle,
  type HTMLAttributes,
  type ReactNode,
  type MouseEvent,
} from "react";
import { useConfig } from "../../config-provider/context";
import { useI18n } from "../../locale/runtime";
import { emptyDefault } from "../../locale/defaults/empty";
import type { ComponentSize } from "../../_utils/constant";
import { withPropsDefaults } from "../../_utils/with-props-defaults";
import { getGroupColumns } from "../render/columns";
import { getFixedCls, getStyle } from "../render/cell-layout";
import { getColumnLayoutKey } from "../extra-column";
import { updateColumnsWidth } from "../hooks/use-columns-layout";
import { orderPhysicalColumns } from "../column-direction";
import { buildHeaderAssociations } from "../header-association";
import { useCoreViewport } from "../layout/use-core-viewport";
import type { TableColumnData, TableData } from "../types";
import { getValueByPath } from "../value-by-path";

export type TableCoreData = TableData;
export interface TableCoreColumn extends Pick<
  TableColumnData,
  | "dataIndex"
  | "title"
  | "width"
  | "minWidth"
  | "fixed"
  | "align"
  | "ellipsis"
  | "cellClass"
  | "headerCellClass"
  | "cellStyle"
  | "headerCellStyle"
  | "slotName"
  | "titleSlotName"
  | "bodyCellClass"
  | "bodyCellStyle"
> {
  children?: TableCoreColumn[];
  render?: (scope: TableCoreCellScope) => ReactNode;
}
export interface TableCoreCellScope {
  record: TableCoreData;
  column: TableCoreColumn;
  rowIndex: number;
}
export interface TableCoreHeaderScope {
  column: TableCoreColumn;
}
export interface TableCoreProps extends HTMLAttributes<HTMLDivElement> {
  columns?: TableCoreColumn[];
  data?: TableCoreData[];
  rowKey?: string;
  size?: ComponentSize;
  tableLayout?: "fixed" | "auto";
  fit?: boolean;
  height?: number | string;
  maxHeight?: number | string;
  stickyHeader?: boolean;
  showHeader?: boolean;
  bordered?: boolean;
  stripe?: boolean;
  hoverable?: boolean;
  loading?: boolean;
  renderHeader?: (scope: TableCoreHeaderScope) => ReactNode;
  renderCell?: (scope: TableCoreCellScope) => ReactNode;
  headerSlots?: Record<string, (scope: TableCoreHeaderScope) => ReactNode>;
  cellSlots?: Record<string, (scope: TableCoreCellScope) => ReactNode>;
  empty?: ReactNode;
  footer?: ReactNode;
  onRowClick?: (
    record: TableCoreData,
    event: MouseEvent<HTMLTableRowElement>,
  ) => void;
  onCellClick?: (
    record: TableCoreData,
    column: TableCoreColumn,
    event: MouseEvent<HTMLTableCellElement>,
  ) => void;
  onHeaderClick?: (
    column: TableCoreColumn,
    event: MouseEvent<HTMLTableCellElement>,
  ) => void;
}
export interface TableCoreInstance {
  scrollTo(options: ScrollToOptions): void;
}
export const tableCoreProps = {
  columns: { type: Array, default: () => [] },
  data: { type: Array, default: () => [] },
  rowKey: { type: String, default: "key" },
  size: { type: String, default: "md" },
  tableLayout: { type: String, default: "fixed" },
  fit: { type: Boolean, default: true },
  height: [Number, String],
  maxHeight: [Number, String],
  stickyHeader: { type: Boolean, default: true },
  showHeader: { type: Boolean, default: true },
  bordered: { type: Boolean, default: true },
  stripe: { type: Boolean, default: false },
  hoverable: { type: Boolean, default: true },
  loading: { type: Boolean, default: false },
};
const Core = forwardRef<TableCoreInstance, TableCoreProps>(function TableCore(
  {
    columns = [],
    data = [],
    rowKey = "key",
    size = "md",
    tableLayout = "fixed",
    fit = true,
    height,
    maxHeight,
    stickyHeader = true,
    showHeader = true,
    bordered = true,
    stripe = false,
    hoverable = true,
    loading = false,
    renderHeader,
    renderCell,
    headerSlots,
    cellSlots,
    empty,
    footer,
    onRowClick,
    onCellClick,
    onHeaderClick,
    dir,
    className,
    "aria-label": label,
    ...attrs
  },
  ref,
) {
  const config = useConfig(),
    { t } = useI18n(emptyDefault),
    prefix = (config.prefixCls ?? "c") + "-table-core";
  const {
    viewport,
    table,
    metrics,
    dir: direction,
    onScroll,
    onKeyDown,
  } = useCoreViewport(tableLayout === "auto", dir ?? config.dir);
  const id = "c-table-core-header-" + useId();
  const { dataColumns, groupColumns } = getGroupColumns(
    columns,
    new Map(),
    {},
    direction,
  );
  const { bodyWidth } = updateColumnsWidth({
    containerWidth: metrics.width,
    dataColumns,
    operations: [],
    fit,
  });
  if (tableLayout === "auto")
    for (const col of dataColumns) {
      const width = metrics.widths.get(getColumnLayoutKey(col)!);
      if (width !== undefined) col._realWidth = width;
    }
  const physical = (items: TableColumnData[]) =>
    orderPhysicalColumns(items, (c) => c.fixed, direction);
  const leaves = physical(dataColumns),
    headers = groupColumns.map(physical);
  const idFor = (i: number, j: number) => id + "-" + i + "-" + j;
  const assoc = buildHeaderAssociations(
    headers.map((row, i) =>
      row.map((c, j) => ({
        id: idFor(i, j),
        colSpan: c.colSpan,
        rowSpan: c.rowSpan,
      })),
    ),
  );
  useImperativeHandle(
    ref,
    () => ({
      scrollTo(options) {
        const el = viewport.current;
        if (!el) return;
        if (el.scrollTo) el.scrollTo(options);
        else {
          if (options.left !== undefined) el.scrollLeft = options.left;
          if (options.top !== undefined) el.scrollTop = options.top;
        }
      },
    }),
    [viewport],
  );
  function cellStyle(col: TableColumnData) {
    return {
      ...(tableLayout === "auto" && !col.children?.length
        ? { width: col.width, minWidth: col.minWidth }
        : {}),
      ...getStyle(col, { dataColumns, operations: [] }, tableLayout, direction),
      ...col.cellStyle,
    };
  }
  const cellClass = (col: TableColumnData, header: boolean) =>
    classes(
      prefix + "-cell",
      prefix +
        "-cell-align-" +
        (col.align ?? (header && col.children ? "center" : "start")),
    );
  return (
    <div
      {...attrs}
      dir={dir}
      className={classes(
        prefix,
        prefix + "-size-" + size,
        bordered && prefix + "-bordered",
        stripe && prefix + "-stripe",
        hoverable && prefix + "-hover",
        stickyHeader && prefix + "-sticky",
        className,
      )}
      aria-busy={loading || attrs["aria-busy"]}
    >
      <div
        ref={viewport}
        role="region"
        aria-label={label ?? "Table"}
        tabIndex={0}
        className={prefix + "-viewport"}
        style={{ height, maxHeight }}
        {...{ onScroll, onKeyDown }}
      >
        <table
          ref={table}
          className={prefix + "-table"}
          style={{
            tableLayout,
            width: tableLayout === "fixed" ? bodyWidth : "100%",
          }}
        >
          <colgroup>
            {tableLayout === "fixed" &&
              leaves.map((col, j) => (
                <col key={j} width={col._realWidth ?? col.width} />
              ))}
          </colgroup>
          {showHeader && (
            <thead>
              {headers.map((row, i) => (
                <tr key={i}>
                  {row.map((col, j) => {
                    const render =
                      renderHeader ??
                      (col.titleSlotName
                        ? headerSlots?.[col.titleSlotName]
                        : undefined);
                    return (
                      <th
                        key={j}
                        id={idFor(i, j)}
                        data-column-key={col.dataIndex}
                        scope={col.children?.length ? "colgroup" : "col"}
                        colSpan={col.colSpan}
                        rowSpan={col.rowSpan}
                        className={classes(
                          prefix + "-th",
                          getFixedCls(prefix, col),
                          col.cellClass,
                          col.headerCellClass,
                        )}
                        style={{
                          ...cellStyle(col),
                          ...(stickyHeader
                            ? { top: metrics.offsets[i] ?? 0 }
                            : {}),
                          ...col.headerCellStyle,
                        }}
                        onClick={(e) => onHeaderClick?.(col, e)}
                      >
                        <span className={cellClass(col, true)}>
                          <span className={prefix + "-th-main"}>
                            <span
                              className={classes(
                                prefix + "-th-title",
                                col.ellipsis && prefix + "-text-ellipsis",
                              )}
                            >
                              {render
                                ? render({ column: col })
                                : typeof col.title === "function"
                                  ? col.title()
                                  : col.title}
                            </span>
                          </span>
                        </span>
                      </th>
                    );
                  })}
                </tr>
              ))}
            </thead>
          )}
          <tbody>
            {data.length ? (
              data.map((record, rowIndex) => (
                <tr
                  className={prefix + "-tr"}
                  key={record[rowKey] ?? rowIndex}
                  onClick={(e) => onRowClick?.(record, e)}
                >
                  {leaves.map((col, j) => {
                    const render =
                      renderCell ??
                      col.render ??
                      (col.slotName ? cellSlots?.[col.slotName] : undefined);
                    return (
                      <td
                        key={getColumnLayoutKey(col)}
                        data-column-key={col.dataIndex}
                        headers={
                          showHeader
                            ? assoc.headersForSpan(j).join(" ") || undefined
                            : undefined
                        }
                        className={classes(
                          prefix + "-td",
                          getFixedCls(prefix, col),
                          col.cellClass,
                          typeof col.bodyCellClass === "function"
                            ? col.bodyCellClass(record)
                            : col.bodyCellClass,
                        )}
                        style={{
                          ...cellStyle(col),
                          ...(typeof col.bodyCellStyle === "function"
                            ? col.bodyCellStyle(record)
                            : col.bodyCellStyle),
                        }}
                        onClick={(e) => onCellClick?.(record, col, e)}
                      >
                        <span className={cellClass(col, false)}>
                          <span
                            className={classes(
                              prefix + "-td-content",
                              col.ellipsis && prefix + "-text-ellipsis",
                            )}
                          >
                            {render
                              ? render({ record, column: col, rowIndex })
                              : String(
                                  getValueByPath(record, col.dataIndex ?? "") ??
                                    "",
                                )}
                          </span>
                        </span>
                      </td>
                    );
                  })}
                </tr>
              ))
            ) : (
              <tr className={prefix + "-empty"}>
                <td colSpan={Math.max(1, leaves.length)}>
                  {empty ?? t("empty.description")}
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
      {footer != null && <div className={prefix + "-footer"}>{footer}</div>}
    </div>
  );
});
export const TableCore = withPropsDefaults<TableCoreProps, TableCoreInstance>(
  Core,
  tableCoreProps,
);
