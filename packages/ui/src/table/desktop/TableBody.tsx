"use client";
import { IconDragDotVertical } from "@cedar-design/icons-react/icon-drag-dot-vertical";
import { IconPlus } from "@cedar-design/icons-react/icon-plus";
import { IconMinus } from "@cedar-design/icons-react/icon-minus";
import { notifyService } from "../../_utils/notify-service";
import type { UIEventHandler } from "react";
import {
  VirtualViewport,
  type VirtualViewportOptions,
} from "../features/virtual/VirtualViewport";
import { createVirtualRowPlan } from "../features/virtual/row-plan";
import {
  useMemo,
  type ReactNode,
  type HTMLAttributes,
  type TdHTMLAttributes,
} from "react";
import { useI18n } from "../../locale/runtime";
import { filterFormDefault } from "../../locale/defaults/filter-form";
import { tableDefault } from "../../locale/defaults/table";

const tableBodyLocale = { ...tableDefault, ...filterFormDefault };
import { Empty } from "../../empty";
import { useConfig } from "../../config-provider/context";
import { SelectionCell } from "../features/selection/SelectionCells";
import type { useRowSelection } from "../features/selection/state";
import type { useExpand } from "../features/expansion/state";
import {
  useCellLoad,
  type useLazyData,
} from "../features/expansion/use-lazy-data";
import type { VirtualRowPositions } from "../features/virtual/row-plan";
import {
  buildCellSpans,
  type TableSpanMethod,
} from "../features/span/cell-spans";
import {
  DataCell,
  type TableCellLayout,
  type CellScope,
} from "../render/DataCell";
import { classes } from "../render/classes";
import { getOperationStyle } from "../render/cell-layout";
import { isTableExtraColumn } from "../extra-column";
import { orderPhysicalColumns } from "../column-direction";
import type {
  TableData,
  TableBodyRenderer,
  TableCellElementRenderer,
  TableRowRenderer,
  TableDataWithRaw,
  TableColumnData,
  TableRowSelection,
  TableExpandable,
} from "../types";

import type { useRowDrag } from "../features/drag/use-row-drag";
interface BodyProps {
  drag?: ReturnType<typeof useRowDrag>;
  dragHandleIcon?: ReactNode;
  rows: TableDataWithRaw[];
  layout: TableCellLayout;
  rowSelection?: TableRowSelection;
  selection: ReturnType<typeof useRowSelection>;
  expansion: ReturnType<typeof useExpand>;
  lazy: ReturnType<typeof useLazyData>;
  expandable?: TableExpandable;
  renderExpandRow?: (record: TableData) => ReactNode;
  renderExpandIcon?: (expanded: boolean, record: TableData) => ReactNode;
  showEmptyTree?: boolean;
  indentSize?: number;
  spanAll?: boolean;
  spanMethod?: TableSpanMethod;
  empty?: ReactNode;
  renderBody?: TableBodyRenderer;
  renderRow?: TableRowRenderer;
  viewportWidth?: number;
  positions?: VirtualRowPositions;
  headersForSpan: (logicalIndex: number, colSpan: number) => string | undefined;
  renderCell?: (scope: CellScope) => ReactNode;
  renderCellElement?: TableCellElementRenderer;
  cellSlots?: Record<string, (scope: CellScope) => ReactNode>;
  rowClass?:
    | TableColumnData["cellClass"]
    | ((record: TableData, index: number) => TableColumnData["cellClass"]);
  rowEvents?: (
    record: TableData,
    index: number,
  ) => HTMLAttributes<HTMLTableRowElement>;
  cellEvents?: (
    record: TableData,
    column: TableColumnData,
  ) => TdHTMLAttributes<HTMLTableCellElement>;
  sortField?: string;
  resizingField?: string;
}
export function detailFor(
  record: TableDataWithRaw,
  render?: BodyProps["renderExpandRow"],
  expandable?: TableExpandable,
) {
  if (record.expand)
    return typeof record.expand === "function"
      ? record.expand()
      : record.expand;
  if (render) return render(record.raw);
  return expandable?.expandedRowRender?.(record.raw);
}
function EmptyRow({ body, index }: { body: BodyProps; index?: number }) {
  const config = useConfig(),
    { layout } = body;
  return (
    <tr
      className={layout.prefix + "-tr " + layout.prefix + "-tr-empty"}
      aria-rowindex={index}
    >
      <td
        className={layout.prefix + "-td"}
        colSpan={Math.max(1, layout.columns.length + layout.operations.length)}
      >
        {body.empty ?? config.renderEmpty?.({ component: "table" }) ?? (
          <Empty />
        )}
      </td>
    </tr>
  );
}
function prepareBody(
  body: Pick<BodyProps, "rows" | "layout" | "spanMethod" | "spanAll">,
) {
  const { operations, columns, direction } = body.layout;
  const order = orderPhysicalColumns(
    [
      ...operations.map((op, index) => ({
        index,
        fixed: op.fixed ? ("left" as const) : undefined,
      })),
      ...columns.map((column, index) => ({
        index: index + operations.length,
        fixed: column.fixed,
      })),
    ],
    (item) => item.fixed,
    direction,
  );
  const spans = buildCellSpans(
    body.rows,
    columns,
    operations,
    Boolean(body.spanAll),
    body.spanMethod,
  );
  return { order, spans };
}
interface RowProps {
  allowDrag?: boolean;
  body: BodyProps;
  grid: ReturnType<typeof prepareBody>;
  record: TableDataWithRaw;
  rowIndex: number;
  indent: number;
}
function BodyRow({
  body,
  grid,
  record,
  rowIndex,
  indent,
  allowDrag = true,
}: RowProps) {
  const { layout, expansion, selection, positions } = body;
  const { columns, operations, prefix } = layout;
  const { i18nMessage } = useI18n(tableBodyLocale);
  const pending = useCellLoad(
    record.raw,
    record.key,
    record.isLeaf,
    record.raw.children ?? body.lazy.getLazyChildren(record.raw),
    body.lazy,
  );
  const expanded = expansion.expandedRowKeys.includes(record.key);
  const detail = positions?.details.has(record.key)
    ? positions.details.get(record.key)
    : detailFor(record, body.renderExpandRow, body.expandable);
  const events = body.rowEvents?.(record.raw, rowIndex);
  function expandButton(tree: boolean) {
    if (tree && pending.isLoading)
      return <span className={prefix + "-loading"} aria-busy="true" />;
    const label = expanded
      ? (i18nMessage.table?.collapseRow ?? i18nMessage.filterForm?.collapseMore)
      : (i18nMessage.table?.expandRow ?? i18nMessage.filterForm?.expandMore);
    return (
      <button
        type="button"
        className={prefix + "-expand-btn"}
        aria-label={label}
        aria-expanded={expanded}
        onClick={(e) => {
          e.stopPropagation();
          expansion.handleExpand(record.key, record.raw);
          if (tree) notifyService(e.currentTarget.ownerDocument, pending.load);
        }}
      >
        {body.renderExpandIcon
          ? body.renderExpandIcon(expanded, record.raw)
          : (body.expandable?.icon?.(expanded, record.raw) ?? (
              expanded ? <IconMinus aria-hidden="true" /> : <IconPlus aria-hidden="true" />
            ))}
      </button>
    );
  }
  const props = {
    ...events,
    ...(body.drag?.mode === "row" ? body.drag.sourceEvents(record, allowDrag) : {}),
    ...(allowDrag ? body.drag?.targetEvents(record) : {}),
    "aria-rowindex": positions?.indices.get(record.key),
    className: classes(
      prefix + "-tr",
      body.drag?.mode === "row" && prefix + "-tr-draggable",
      body.drag?.source === record.raw && prefix + "-tr-drag",
      !!body.rowSelection &&
        selection.selectedRowKeys.includes(record.key) &&
        prefix + "-tr-checked",
      typeof body.rowClass === "function"
        ? body.rowClass(record.raw, rowIndex)
        : body.rowClass,
      events?.className,
    ),
    children: grid.order.map(({ index }) => {
      const span = grid.spans(record, index);
      if (!span) return null;
      const attrs = {
        rowSpan: span.rowSpan > 1 ? span.rowSpan : undefined,
        colSpan: span.colSpan > 1 ? span.colSpan : undefined,
        headers: body.headersForSpan(index, span.colSpan),
      };
      const op = operations[index];
      if (op) {
        const style = getOperationStyle(
          op,
          operations,
          layout.direction,
          columns,
          layout.mode,
        );
        const fixed = classes(
          op.fixed && prefix + "-col-fixed-left",
          op.isLastLeftFixed && prefix + "-col-fixed-left-last",
        );
        if (
          !op.render &&
          body.rowSelection &&
          (op.name === "selection-checkbox" ||
            op.name === "selection-radio")
        )
          return (
            <SelectionCell
              key={op.name}
              {...attrs}
              style={style}
              className={fixed}
              {...{ record, selection }}
              config={body.rowSelection}
            />
          );
        return (
          <td
            key={op.name}
            {...attrs}
            {...(body.drag?.mode === "handle" && op.name === "drag-handle"
              ? body.drag.sourceEvents(record, allowDrag)
              : {})}
            data-operation-key={op.name}
            className={classes(
              prefix + "-td",
              prefix + "-operation",
              prefix + "-" + op.name,
              fixed,
            )}
            style={style}
          >
            {op.render
              ? op.render(record.raw)
              : op.name === "expand" && detail
                ? expandButton(false)
                : op.name === "drag-handle"
                  ? (body.dragHandleIcon ?? (
                      <IconDragDotVertical aria-hidden="true" />
                    ))
                  : null}
          </td>
        );
      }
      const first = index === operations.length,
        column = columns[index - operations.length];
      return (
        <DataCell
          key={index}
          {...attrs}
          {...body.cellEvents?.(record.raw, column)}
          {...{ layout, record, column, rowIndex }}
          renderCell={body.renderCell}
          renderCellElement={body.renderCellElement}
          cellSlots={body.cellSlots}
          sorted={
            !isTableExtraColumn(column) &&
            !!column.dataIndex &&
            body.sortField === column.dataIndex
          }
          resizing={
            !!column.dataIndex && body.resizingField === column.dataIndex
          }
          indent={first ? indent - (record.hasSubtree ? 20 : 0) : undefined}
          expandButton={
            first && record.hasSubtree ? expandButton(true) : undefined
          }
        />
      );
    }),
  };
  return (
    <>
      {body.renderRow ? body.renderRow({ record: record.raw, rowIndex, props }) : <tr {...props} />}
      {expanded &&
        (record.hasSubtree ? (
          record.children?.length === 0 && body.showEmptyTree ? (
            <EmptyRow
              body={body}
              index={positions?.extraIndices.get(record.key)}
            />
          ) : (
            record.children?.map((child, index) => (
              <BodyRow
                key={child.key}
                allowDrag={allowDrag && body.drag?.source !== record.raw}
                {...{ body, grid }}
                record={child}
                rowIndex={index}
                indent={indent + (body.indentSize ?? 16)}
              />
            ))
          )
        ) : detail ? (
          <tr
            className={prefix + "-tr " + prefix + "-tr-expand"}
            aria-rowindex={positions?.extraIndices.get(record.key)}
          >
            <DataCell
              {...{ layout, record, rowIndex }}
              column={{}}
              colSpan={Math.max(1, operations.length + columns.length)}
              fixedExpandWidth={
                columns.some((c) => c.fixed) ||
                operations.some((op) => op.fixed)
                  ? body.viewportWidth
                  : undefined
              }
            >
              {detail}
            </DataCell>
          </tr>
        ) : null)}
    </>
  );
}
export function TableBody(body: BodyProps): ReactNode {
  const { rows, layout, spanMethod, spanAll } = body;
  const grid = useMemo(
    () => prepareBody({ rows, layout, spanMethod, spanAll }),
    [rows, layout, spanMethod, spanAll],
  );
  const indent = rows.some((r) => r.hasSubtree) ? 20 : 0;
  const children = rows.length ? rows.map((record, rowIndex) => (
    <BodyRow key={record.key} {...{ body, grid, record, rowIndex, indent }} />
  )) : <EmptyRow body={body} />;
  return body.renderBody ? body.renderBody({ children }) : <tbody>{children}</tbody>;
}

export function VirtualTableBody({
  scrollbar,
  body,
  options,
  maxHeight,
  headerRows,
  tableRef,
  tableStyle,
  renderHeader,
  onScroll,
}: {
  body: BodyProps;
  scrollbar?: import("./TableScrollViewport").TableScrollViewportProps["scrollbar"];
  options: VirtualViewportOptions;
  maxHeight?: number | string;
  headerRows: number;
  tableRef?: import("react").Ref<HTMLTableElement>;
  tableStyle?: import("react").CSSProperties;
  renderHeader: (positions?: VirtualRowPositions) => ReactNode;
  onScroll?: UIEventHandler<HTMLDivElement>;
}) {
  const {
    rows,
    layout,
    spanAll,
    spanMethod,
    renderExpandRow,
    expandable,
    showEmptyTree,
    renderBody,
    renderRow,
  } = body;
  const grid = useMemo(
    () => prepareBody({ rows, layout, spanAll, spanMethod }),
    [rows, layout, spanAll, spanMethod],
  );
  const keys = body.expansion.expandedRowKeys;
  const plan = useMemo(
    () =>
      createVirtualRowPlan({
        virtual: { threshold: options.threshold },
        records: rows,
        headerRows,
        customBody: !!renderBody,
        customRow: !!renderRow,
        expandedRowKeys: keys,
        showEmptyTree: !!showEmptyTree,
        hasExpandSlot: !!renderExpandRow,
        hasDetailRenderer: !!expandable?.expandedRowRender,
        renderExpandContent: (record) =>
          detailFor(record, renderExpandRow, expandable),
      }),
    [
      options.threshold,
      rows,
      headerRows,
      renderBody,
      renderRow,
      keys,
      showEmptyTree,
      renderExpandRow,
      expandable,
    ],
  );
  const indent = rows.some((row) => row.hasSubtree) ? 20 : 0;
  return (
    <VirtualViewport
      {...options}
      scrollbar={scrollbar}
      maxHeight={maxHeight}
      rows={rows}
      plan={plan}
      rowGroups={grid.spans.rowGroups}
      headerRows={headerRows}
      prefix={layout.prefix}
      colSpan={layout.operations.length + layout.columns.length}
      tableRef={tableRef}
      tableStyle={tableStyle}
      renderHeader={renderHeader}
      renderBody={renderBody}
      onScroll={onScroll}
      renderRow={(record, rowIndex, positions) => (
        <BodyRow
          body={{ ...body, positions }}
          {...{ grid, record, rowIndex, indent }}
        />
      )}
    />
  );
}
