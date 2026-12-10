"use client";
import { useEffect, useRef, type ComponentProps, type MouseEvent } from "react";
import type { TableBody } from "./TableBody";
import type { TableData, TableColumnData } from "../types";

type RowHandler = (
  record: TableData,
  event: MouseEvent<HTMLTableRowElement>,
) => void;
type CellHandler = (
  record: TableData,
  column: TableColumnData,
  event: MouseEvent<HTMLTableCellElement>,
) => void;
export interface TableInteractionEvents {
  onRowClick?: RowHandler;
  onRowDoubleClick?: RowHandler;
  onRowContextMenu?: RowHandler;
  onCellClick?: CellHandler;
  onCellDoubleClick?: CellHandler;
  onCellContextMenu?: CellHandler;
  onCellMouseEnter?: CellHandler;
  onCellMouseLeave?: CellHandler;
}

export function useTableEvents(
  props: TableInteractionEvents &
    Pick<ComponentProps<typeof TableBody>, "rowEvents" | "cellEvents">,
) {
  const timers = useRef<
    Partial<Record<"enter" | "leave", ReturnType<typeof setTimeout>>>
  >({});
  useEffect(() => {
    const active = timers.current;
    return () => {
      clearTimeout(active.enter);
      clearTimeout(active.leave);
    };
  }, []);
  function delay(
    type: "enter" | "leave",
    handler: CellHandler | undefined,
    row: TableData,
    column: TableColumnData,
    event: MouseEvent<HTMLTableCellElement>,
  ) {
    clearTimeout(timers.current[type]);
    if (handler)
      timers.current[type] = setTimeout(() => handler(row, column, event), 30);
  }
  return {
    row(record: TableData, index: number) {
      const attrs = props.rowEvents?.(record, index);
      return {
        ...attrs,
        onClick: (event: MouseEvent<HTMLTableRowElement>) => {
          attrs?.onClick?.(event);
          props.onRowClick?.(record, event);
        },
        onDoubleClick: (event: MouseEvent<HTMLTableRowElement>) => {
          attrs?.onDoubleClick?.(event);
          props.onRowDoubleClick?.(record, event);
        },
        onContextMenu: (event: MouseEvent<HTMLTableRowElement>) => {
          attrs?.onContextMenu?.(event);
          props.onRowContextMenu?.(record, event);
        },
      };
    },
    cell(record: TableData, column: TableColumnData) {
      const attrs = props.cellEvents?.(record, column);
      return {
        ...attrs,
        onClick: (event: MouseEvent<HTMLTableCellElement>) => {
          attrs?.onClick?.(event);
          props.onCellClick?.(record, column, event);
        },
        onDoubleClick: (event: MouseEvent<HTMLTableCellElement>) => {
          attrs?.onDoubleClick?.(event);
          props.onCellDoubleClick?.(record, column, event);
        },
        onContextMenu: (event: MouseEvent<HTMLTableCellElement>) => {
          attrs?.onContextMenu?.(event);
          props.onCellContextMenu?.(record, column, event);
        },
        onMouseEnter: (event: MouseEvent<HTMLTableCellElement>) => {
          attrs?.onMouseEnter?.(event);
          delay("enter", props.onCellMouseEnter, record, column, event);
        },
        onMouseLeave: (event: MouseEvent<HTMLTableCellElement>) => {
          attrs?.onMouseLeave?.(event);
          delay("leave", props.onCellMouseLeave, record, column, event);
        },
      };
    },
  };
}
