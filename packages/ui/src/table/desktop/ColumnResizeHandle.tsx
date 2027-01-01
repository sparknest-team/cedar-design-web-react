"use client";
import { useLayoutEffect } from "../../_utils/use-layout-effect";
import { useRef, type MouseEvent } from "react";
import { beginResizeGesture, cancelResizeGesture } from "../../_utils/resize-gesture";
import { useI18n } from "../../locale/runtime";
import { tableDefault } from "../../locale/defaults/table";
import type { TableColumnData } from "../types";

interface ResizeProps {
  column: TableColumnData;
  field: string;
  direction: "ltr" | "rtl";
  resize(field: string, width: number): void;
  setResizing(active: boolean): void;
}

export function ColumnResizeHandle({column, field, direction, resize, setResizing}: ResizeProps) {
  const gesture = useRef<(() => void) | undefined>(undefined);
  const latest = useRef(resize);
  useLayoutEffect(() => { latest.current = resize; }, [resize]);
  useLayoutEffect(() => () => cancelResizeGesture(gesture), [direction]);
  const {t} = useI18n(tableDefault);
  const name = typeof column.title === "string" ? column.title : field;
  const label = t("table.resizeColumn", name);
  function begin(event: MouseEvent<HTMLSpanElement>) {
    const cell = event.currentTarget.closest("th");
    const initial = cell?.getBoundingClientRect().width;
    if (!cell || !initial) return;
    beginResizeGesture(gesture, cell, event.nativeEvent, "col-resize",
      dx => latest.current(field, initial + (direction === "rtl" ? -dx : dx)),
      () => setResizing(false), () => setResizing(true));
  }
  return <span className="c-table-column-handle" role="separator" tabIndex={0}
    aria-label={label === "table.resizeColumn" ? `Resize ${name} column` : label}
    aria-orientation="vertical" aria-valuemin={40}
    aria-valuenow={column._resizeWidth ?? column._realWidth ?? column.width}
    onMouseDown={begin} onPointerDown={begin}
    onKeyDown={event => {
      if (!["ArrowLeft", "ArrowRight", "Home"].includes(event.key)) return;
      event.preventDefault();
      const current = column._resizeWidth ?? event.currentTarget.closest("th")!.getBoundingClientRect().width;
      const grow = direction === "rtl" ? "ArrowLeft" : "ArrowRight";
      resize(field, event.key === "Home" ? 40 : current + (event.key === grow ? 1 : -1) * (event.shiftKey ? 50 : 10));
    }}/>;
}
