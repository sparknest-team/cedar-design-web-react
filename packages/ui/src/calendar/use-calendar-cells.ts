import { useLayoutEffect } from "../_utils/use-layout-effect";
import { useRef, useState, type HTMLAttributes } from "react";
import type { Dayjs } from "dayjs";

interface CellOptions {
  page: Dayjs;
  mode: "month" | "year";
  panel?: boolean;
  allowSelect?: boolean;
  onSelect: (value: Dayjs) => void;
  onPageChange: (value: Dayjs) => void;
}

export function useCalendarCells({page, mode, panel, allowSelect = true, onSelect, onPageChange}: CellOptions) {
  const root = useRef<HTMLDivElement>(null);
  const [focus, setFocus] = useState(page);
  const [lastPage, setLastPage] = useState(page.valueOf());
  if (lastPage !== page.valueOf()) {
    setLastPage(page.valueOf());
    setFocus(page);
  } else if (page.isValid() && !focus.isSame(page, mode)) {
    setFocus(page);
  }
  const pendingFocus = useRef<string | null>(null);
  const unit = mode === "year" && panel ? "month" : "day";
  const pattern = unit === "day" ? "YYYY-MM-DD" : "YYYY-MM";

  useLayoutEffect(() => {
    const key = pendingFocus.current;
    if (!key) return;
    pendingFocus.current = null;
    root.current?.querySelector<HTMLElement>(`[data-calendar-current][data-calendar-cell="${key}"]`)?.focus();
  });

  function cellProps(time: Dayjs, current: boolean): HTMLAttributes<HTMLDivElement> & {
    "data-calendar-cell": string; "data-calendar-current"?: string;
  } {
    const label = time.format(pattern);
    return {
      role: "button", "aria-label": label, "aria-disabled": !allowSelect || undefined,
      "data-calendar-cell": label, "data-calendar-current": current ? "" : undefined,
      tabIndex: current && time.isSame(focus, unit) ? 0 : -1,
      onFocus: (event) => {
        if (event.nativeEvent.composedPath().includes(event.currentTarget)) setFocus(time);
      },
      onClick: (event) => {
        if (allowSelect && event.nativeEvent.composedPath().includes(event.currentTarget)) onSelect(time);
      },
      onKeyDown(event) {
        if (event.defaultPrevented || event.target !== event.currentTarget || event.altKey || event.ctrlKey ||
          event.metaKey || event.nativeEvent.isComposing || event.nativeEvent.keyCode === 229) return;
        if (event.key === "Enter" || event.key === " ") {
          event.preventDefault();
          if (allowSelect) event.currentTarget.click();
          return;
        }
        const element = event.currentTarget;
        const direction = element.ownerDocument.defaultView?.getComputedStyle(element).direction ||
          element.closest("[dir]")?.getAttribute("dir");
        const horizontal = direction === "rtl" ? -1 : 1;
        const vertical = unit === "day" ? 7 : 3;
        const steps: Record<string, number> = {
          ArrowRight: horizontal, ArrowLeft: -horizontal, ArrowDown: vertical, ArrowUp: -vertical,
        };
        const step = steps[event.key];
        if (!step) return;
        event.preventDefault();
        const next = time.add(step, unit);
        pendingFocus.current = next.format(pattern);
        setFocus(next);
        if (!next.isSame(page, mode)) onPageChange(next);
      },
    };
  }
  return { root, cellProps };
}
