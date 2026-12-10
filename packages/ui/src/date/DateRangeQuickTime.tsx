"use client";
import type { DatePoint } from "./time-zone";
import { useLayoutEffect } from "../_utils/use-layout-effect";
import { useRef } from "react";
import { timeColumnKeyboard } from "./DateTimeColumns";
import { observeTimeColumnLayout } from "../time/scroll-column";
import { isDateDisabled } from "./date-rules";
import { outputDateValue, resolveDateClock, type DateSide, type DateValue } from "./date-value";
import type { DatePanelOptions } from "./use-date-panel";

interface Props {
  date: DatePoint;
  current?: DatePoint;
  scrollClock: DatePoint;
  side: DateSide;
  label: string;
  blocked: boolean;
  options: DatePanelOptions;
  select: (value: DateValue) => boolean;
}

export function DateRangeQuickTime({date, current, scrollClock, side, label, blocked, options, select}: Props) {
  const column = useRef<HTMLDivElement>(null);
  const step = options.timePickerProps?.step;
  const slots = Array.from({length: 48}, (_, index) => {
    const hour = Math.floor(index / 2);
    const minute = index % 2 * 30;
    const text = String(hour).padStart(2, "0") + ":" + String(minute).padStart(2, "0");
    const point = resolveDateClock(current ?? date, text + ":00", options);
    const disabled = blocked || !point || point.hour() !== hour || hour % (step?.hour || 1) !== 0 ||
      minute % (step?.minute || 1) !== 0 || isDateDisabled(point.toDate(), options, side);
    return {text, point, disabled, selected: !!current && !!point && current.isSame(point.valueOf(), "second")};
  }).filter(slot => !slot.disabled || !options.timePickerProps?.hideDisabledOptions);

  const clock = scrollClock.format("HH:mm");
  const anchor = slots.find(slot => slot.text >= clock) ?? slots.at(-1);
  const index = anchor ? slots.indexOf(anchor) : -1;
  const anchorText = anchor?.text;
  useLayoutEffect(() => {
    if (!anchorText) return;
    const root = column.current;
    const row = root?.querySelectorAll<HTMLElement>('[role="option"]')[index];
    if (!root || !row) return;
    const align = () => { root.scrollTop += row.getBoundingClientRect().top - root.getBoundingClientRect().top; };
    align();
    return observeTimeColumnLayout(root, row, align);
  }, [anchorText, index, side, clock]);

  return <div ref={column} className="c-range-quick-time c-timepicker-column" onKeyDown={timeColumnKeyboard}>
    <ul role="listbox" aria-label={label}>
      {slots.map(({text, point, disabled, selected}) =>
        <li key={text} role="option" tabIndex={disabled ? -1 : 0} aria-disabled={disabled} aria-selected={selected}
          className={["c-timepicker-cell", disabled && "c-timepicker-cell-disabled", selected && "c-timepicker-cell-selected"].filter(Boolean).join(" ")}
          onClick={() => { if (!disabled && point) select(outputDateValue(point.toDate(), options)); }}>
          <div className="c-timepicker-cell-inner">{text}</div>
        </li>)}
    </ul>
  </div>;
}
