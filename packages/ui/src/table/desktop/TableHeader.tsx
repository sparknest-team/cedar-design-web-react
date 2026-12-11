"use client";
import { IconCaretUp } from "@cedar-design/icons-react/icon-caret-up";
import { IconCaretDown } from "@cedar-design/icons-react/icon-caret-down";
import { ColumnResizeHandle } from "./ColumnResizeHandle";
import { useRef, useState } from "react";
import { useLayoutEffect } from "../../_utils/use-layout-effect";
import { HeaderFilter, type FilterContent } from "./HeaderFilter";
import type { useTableFilters } from "../features/filter";
import { type ReactNode, type MouseEvent, type SyntheticEvent } from "react";
import { SelectionHeader } from "../features/selection/SelectionCells";
import type { useRowSelection } from "../features/selection/state";
import type { useTableSorting } from "../features/sort";
import { classes } from "../render/classes";
import {
  getStyle,
  getFixedCls,
  getOperationStyle,
} from "../render/cell-layout";
import type { TableCellLayout } from "../render/DataCell";
import type {
  TableColumnData,
  TableHeadRenderer,
  TableHeaderCellElementProps,
  TableHeaderCellElementRenderer,
  TableOperationColumn,
  TableRowSelection,
} from "../types";
import { getColumnLayoutKey, isTableExtraColumn } from "../extra-column";
import { buildHeaderAssociations } from "../header-association";
import { orderPhysicalColumns } from "../column-direction";
import { Tooltip } from "../../tooltip";

type Entry = {
  id: string;
  fixed?: "left" | "right";
  resizable?: boolean;
  colSpan?: number;
  rowSpan?: number;
} & ({ column: TableColumnData } | { operation: TableOperationColumn });
export function prepareHeader(
  layout: TableCellLayout,
  groups: TableColumnData[][],
  prefix: string,
) {
  const { operations, columns, direction } = layout;
  const rows = (groups.length ? groups : operations.length ? [[]] : []).map(
    (group, i) => {
      const entries: Entry[] = group.map((column, j) => ({
        column,
        resizable: !!column.dataIndex && j < group.length - 1,
        colSpan: column.colSpan,
        rowSpan: column.rowSpan,
        fixed: column.fixed,
        id: prefix + "-h-" + i + "-" + j,
      }));
      if (i === 0)
        entries.unshift(
          ...operations.map((operation, j) => ({
            operation,
            id: prefix + "-op-" + j,
            rowSpan: Math.max(1, groups.length),
            fixed: operation.fixed ? ("left" as const) : undefined,
          })),
        );
      return orderPhysicalColumns(entries, (item) => item.fixed, direction);
    },
  );
  const { headersForSpan } = buildHeaderAssociations(rows);
  const cells = orderPhysicalColumns(
    [
      ...operations.map((op, i) => ({
        index: i,
        fixed: op.fixed ? ("left" as const) : undefined,
      })),
      ...columns.map((c, i) => ({
        index: operations.length + i,
        fixed: c.fixed,
      })),
    ],
    (cell) => cell.fixed,
    direction,
  );
  const positions = new Map(cells.map((c, i) => [c.index, i]));
  return {
    rows,
    headersForSpan: (index: number, width: number) => {
      const start = positions.get(index);
      return start === undefined
        ? undefined
        : headersForSpan(start, width).join(" ") || undefined;
    },
  };
}
interface HeaderProps {
  resizeColumn?: (field: string, width: number) => void;
  filtering?: ReturnType<typeof useTableFilters>;
  filterIconAlignLeft?: boolean;
  filterSlots?: Record<string, FilterContent>;
  layout: TableCellLayout;
  grid: ReturnType<typeof prepareHeader>;
  sorting: ReturnType<typeof useTableSorting>;
  selection: ReturnType<typeof useRowSelection>;
  rowSelection?: TableRowSelection;
  renderHeader?: (column: TableColumnData) => ReactNode;
  renderHeaderCellElement?: TableHeaderCellElementRenderer;
  renderHead?: TableHeadRenderer;
  headerSlots?: Record<
    string,
    (scope: { column: TableColumnData }) => ReactNode
  >;
  renderActions?: (scope: {
    column: TableColumnData;
    dataIndex: string;
  }) => ReactNode;
  renderExtraHeader?: (column: TableColumnData) => ReactNode;
  onHeaderClick?: (
    column: TableColumnData,
    event: MouseEvent<HTMLTableCellElement>,
  ) => void;
}
function nested(event: SyntheticEvent<HTMLElement>) {
  const target = event.target as Element;
  const control = target.closest?.(
    'input,textarea,select,button,a[href],[contenteditable]:not([contenteditable="false"]),[role="button"]',
  );
  return (
    !!control &&
    control !== event.currentTarget &&
    event.currentTarget.contains(control)
  );
}
function HeaderCell({
  column,
  resizable,
  id,
  options,
}: {
  column: TableColumnData;
  id: string;
  resizable?: boolean;
  options: HeaderProps;
}) {
  const [resizing, setResizing] = useState(false);
  const { layout, sorting } = options,
    { prefix, mode, direction, columns, operations } = layout;
  const extra = isTableExtraColumn(column),
    field = column.dataIndex;
  const directions = extra ? [] : (column.sortable?.sortDirections ?? []);
  const active =
    !extra && field && sorting.sorter?.field === field
      ? sorting.sorter.direction
      : undefined;
  const next = !active
    ? directions[0]
    : active === directions[0]
      ? directions[1]
      : undefined;
  const hasActions =
    !!options.renderActions && !!field && !extra && !column.children?.length;
  const named = column.titleSlotName
    ? options.headerSlots?.[column.titleSlotName]
    : undefined;
  const title =
    extra && options.renderExtraHeader
      ? options.renderExtraHeader(column)
      : options.renderHeader
        ? options.renderHeader(column)
        : named
          ? named({ column })
          : column.slots?.title
            ? column.slots.title()
            : typeof column.title === "function"
              ? column.title()
              : column.title;
  const titleRef = useRef<HTMLSpanElement>(null);
  const [clippedTitle, setClippedTitle] = useState<string | null>(null);
  const hasTooltip = Boolean(column.ellipsis && column.tooltip);
  const tooltipOptions = typeof column.tooltip === "object" ? column.tooltip : undefined;
  useLayoutEffect(() => {
    const label = titleRef.current;
    if (!hasTooltip || !label) {
      setClippedTitle(null);
      return;
    }
    const measure = () => setClippedTitle(label.scrollWidth > label.clientWidth ? label.textContent : null);
    measure();
    const {defaultView: view, fonts} = label.ownerDocument;
    const resize = view?.ResizeObserver && new view.ResizeObserver(measure);
    const mutation = view?.MutationObserver && new view.MutationObserver(measure);
    resize?.observe(label);
    mutation?.observe(label, {attributes: true, childList: true, characterData: true, subtree: true});
    fonts?.addEventListener("loadingdone", measure);
    return () => {
      resize?.disconnect();
      mutation?.disconnect();
      fonts?.removeEventListener("loadingdone", measure);
    };
  }, [hasTooltip, title]);
  const canSort = (event: SyntheticEvent<HTMLElement>) =>
    !event.defaultPrevented && event.currentTarget.contains(event.target as Node) && !nested(event);
  const sort = (event: SyntheticEvent<HTMLElement>) => {
    if (field && canSort(event)) sorting.setSorter(field, next ?? "");
  };
  const headerContent = (
      <span
        className={classes(
          prefix + "-cell",
          prefix +
            "-cell-align-" +
            (extra
              ? "center"
              : (column.align ?? (column.children ? "center" : "start"))),
          directions.length > 0 && prefix + "-cell-with-sorter",
          !!next && prefix + "-cell-next-" + next,
          hasActions && prefix + "-cell-with-actions",
        )}
        role={directions.length ? "button" : undefined}
        tabIndex={directions.length || (clippedTitle && !tooltipOptions?.disabled) ? 0 : undefined}
        onClick={directions.length ? sort : undefined}
        onKeyDown={
          directions.length
            ? (e) => {
                if (
                  canSort(e) &&
                  (e.key === "Enter" || e.key === " ")
                ) {
                  sort(e);
                  e.preventDefault();
                }
              }
            : undefined
        }
      >
        <span className={prefix + "-th-main"}>
          <span ref={titleRef} className={classes(prefix + "-th-title", column.ellipsis && prefix + "-text-ellipsis")}>
            {title}
          </span>
          {!!directions.length && (
            <span aria-hidden="true" className={prefix + "-sorter"}>
              {(["ascend", "descend"] as const)
                .filter((d) => directions.includes(d))
                .map((d) => (
                  <span
                    key={d}
                    className={classes(
                      prefix + "-sorter-icon",
                      active === d && prefix + "-sorter-icon-active",
                    )}
                  >
                    {d === "ascend" ? <IconCaretUp /> : <IconCaretDown />}
                  </span>
                ))}
            </span>
          )}
        </span>
        {hasActions && (
          <span
            role="presentation"
            className={prefix + "-th-actions"}
            onClick={(e) => e.stopPropagation()}
          >
            {options.renderActions?.({ column, dataIndex: field })}
          </span>
        )}
      </span>
  );
  const props: TableHeaderCellElementProps = {
    id,
    scope: column.children?.length ? "colgroup" : "col",
    "data-column-key": field,
    "data-column-layout-key":
      getColumnLayoutKey(column) !== field
        ? getColumnLayoutKey(column)
        : undefined,
    colSpan: column.colSpan && column.colSpan > 1 ? column.colSpan : undefined,
    rowSpan: column.rowSpan && column.rowSpan > 1 ? column.rowSpan : undefined,
    "aria-sort":
      active === "ascend"
        ? "ascending"
        : active === "descend"
          ? "descending"
          : undefined,
    className: classes(
      prefix + "-th",
      !!active && prefix + "-col-sorted",
      resizing && prefix + "-th-resizing",
      getFixedCls(
        prefix,
        column,
        direction === "rtl" && operations.some((o) => o.fixed),
      ),
      column.cellClass,
      column.headerCellClass,
    ),
    style: {
      ...getStyle(
        column,
        { dataColumns: columns, operations },
        mode,
        direction,
      ),
      ...column.cellStyle,
      ...column.headerCellStyle,
    },
    onClick: (event) => {
      if (event.currentTarget.contains(event.target as Node)) options.onHeaderClick?.(column, event);
    },
    children: <>
      {hasTooltip
        ? <Tooltip content={clippedTitle} {...tooltipOptions} disabled={clippedTitle === null || tooltipOptions?.disabled}>
            {headerContent}
          </Tooltip>
        : headerContent}
      {column.filterable && options.filtering && (
        <HeaderFilter
          column={column}
          value={field ? options.filtering.filters[field] : undefined}
          inline={
            column.filterable.alignLeft ?? options.filterIconAlignLeft ?? false
          }
          setFilter={options.filtering.setFilter}
          namedContent={
            column.filterable.slotName
              ? options.filterSlots?.[column.filterable.slotName]
              : undefined
          }
        />
      )}
      {resizable && field && options.resizeColumn && (
        <ColumnResizeHandle key={field} column={column} field={field} direction={direction}
          resize={options.resizeColumn} setResizing={setResizing}/>
      )}
    </>,
  };
  return options.renderHeaderCellElement?.({ column, props, surface: "header" }) ?? <th {...props} />;
}
export function TableHeader(options: HeaderProps) {
  const { layout, grid, selection, rowSelection } = options,
    { operations, columns, prefix, mode, direction } = layout;
  const children = grid.rows.map((row, i) => (
    <tr key={i} className={prefix + "-tr"}>
      {row.map((entry) => {
        if ("column" in entry)
          return (
            <HeaderCell
              key={entry.id}
              column={entry.column}
              resizable={entry.resizable}
              id={entry.id}
              options={options}
            />
          );
        const op = entry.operation;
        const attrs = {
          id: entry.id,
          rowSpan:
            entry.rowSpan && entry.rowSpan > 1 ? entry.rowSpan : undefined,
          style: getOperationStyle(
            op,
            operations,
            direction,
            columns,
            mode,
          ),
          className: classes(
            op.fixed && prefix + "-col-fixed-left",
            op.isLastLeftFixed && prefix + "-col-fixed-left-last",
          ),
        };
        if (
          rowSelection &&
          (op.name === "selection-radio" ||
            op.name === "selection-checkbox")
        )
          return (
            <SelectionHeader
              key={entry.id}
              {...attrs}
              config={rowSelection}
              selection={selection}
            />
          );
        return (
          <th
            key={entry.id}
            {...attrs}
            data-operation-key={op.name}
            className={classes(
              prefix + "-th",
              prefix + "-operation",
              attrs.className,
            )}
          >
            {typeof op.title === "function" ? op.title() : op.title}
          </th>
        );
      })}
    </tr>
  ));
  return options.renderHead?.({ children }) ?? <thead>{children}</thead>;
}

export function SemanticHeader({
  grid,
  surface,
  sorter,
  indexed,
  renderHeaderCellElement,
}: {
  grid: ReturnType<typeof prepareHeader>;
  surface: "body" | "summary";
  sorter?: { field: string; direction: "ascend" | "descend" };
  indexed?: boolean;
  renderHeaderCellElement?: TableHeaderCellElementRenderer;
}) {
  return (
    <thead
      style={{
        position: "absolute",
        width: 1,
        height: 1,
        overflow: "hidden",
        clipPath: "inset(50%)",
      }}
    >
      {grid.rows.map((row, i) => (
        <tr key={i} aria-rowindex={indexed ? i + 1 : undefined}>
          {row.map((entry) => {
            const active =
              surface === "body" &&
              "column" in entry &&
              !isTableExtraColumn(entry.column) &&
              sorter?.field === entry.column.dataIndex
                ? sorter?.direction
                : undefined;
            const props: TableHeaderCellElementProps = {
              id: entry.id + "-" + surface,
              colSpan: entry.colSpan,
              rowSpan: entry.rowSpan,
              "aria-sort": active === "ascend" ? "ascending" : active === "descend" ? "descending" : undefined,
            };
            const custom = "column" in entry ? renderHeaderCellElement?.({ column: entry.column, props, surface }) : undefined;
            const label = custom?.props["aria-label"]?.trim() || undefined;
            const labelledBy = custom?.props["aria-labelledby"]?.trim() || undefined;
            return <th {...props} key={entry.id}
              aria-label={labelledBy ? undefined : label}
              aria-labelledby={labelledBy ?? (label ? undefined : entry.id)} />;
          })}
        </tr>
      ))}
    </thead>
  );
}
