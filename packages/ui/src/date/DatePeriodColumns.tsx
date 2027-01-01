"use client";
import { useRef, useState } from "react";
import dayjs from "dayjs";
import utc from "dayjs/plugin/utc.js";
import { useLayoutEffect } from "../_utils/use-layout-effect";
import { useI18n } from "../locale/runtime";
import { datePickerDefault } from "../locale/defaults/date-picker";
import { Scrollbar } from "../scrollbar";
import { alignTimeOption, scrollTimeOption } from "../time/scroll-column";
import { timeColumnKeyboard } from "./DateTimeColumns";
import { isCalendarDateDisabled } from "./date-rules";
import { outputDateValue, parseDateValue, type DateSide, type DateValue } from "./date-value";
import type { DatePoint } from "./time-zone";
import type { DatePanelOptions } from "./use-date-panel";

dayjs.extend(utc);

const DEFAULT_START_YEAR = 1901;
const DEFAULT_END_YEAR = 2100;
export const MONTH_KEYS = [
  "January",
  "February",
  "March",
  "April",
  "May",
  "June",
  "July",
  "August",
  "September",
  "October",
  "November",
  "December",
] as const;

export interface ScrollOptionItem {
  value: number;
  label: string;
  disabled?: boolean;
}

export function ScrollSelectColumn({
  label,
  items,
  active,
  hasSelection,
  blocked,
  onSelect,
}: {
  label: string;
  items: readonly ScrollOptionItem[];
  active: number | undefined;
  hasSelection: boolean;
  blocked?: boolean;
  onSelect: (value: number) => void;
}) {
  const listRef = useRef<HTMLUListElement>(null);
  const selectedIndex = hasSelection && active !== undefined ? items.findIndex((item) => item.value === active) : -1;
  const scrollTargetIndex =
    selectedIndex >= 0 ? selectedIndex : active !== undefined ? items.findIndex((item) => item.value === active) : -1;

  useLayoutEffect(() => {
    const list = listRef.current;
    const option = scrollTargetIndex >= 0 ? list?.children.item(scrollTargetIndex) : null;
    if (list?.parentElement && option) {
      return alignTimeOption(list.parentElement, option as HTMLElement, false);
    }
  }, [active, scrollTargetIndex]);

  return (
    <Scrollbar outerClass="c-timepicker-column" disableHorizontal style={{ overflow: "hidden auto" }}>
      <ul ref={listRef} role="listbox" aria-label={label}>
        {items.map((item, index) => {
          const disabled = Boolean(blocked || item.disabled);
          const chosen = index === selectedIndex;
          return (
            <li
              key={item.value}
              className={[
                "c-timepicker-cell",
                disabled && "c-timepicker-cell-disabled",
                chosen && "c-timepicker-cell-selected",
              ]
                .filter(Boolean)
                .join(" ")}
              role="option"
              tabIndex={disabled ? -1 : 0}
              aria-selected={chosen}
              aria-disabled={disabled}
              onClick={(event) => {
                if (disabled) return;
                const column = listRef.current?.parentElement;
                if (column && chosen) {
                  scrollTimeOption(column, event.currentTarget, false);
                }
                onSelect(item.value);
              }}
            >
              <div className="c-timepicker-cell-inner">{item.label}</div>
            </li>
          );
        })}
      </ul>
    </Scrollbar>
  );
}

interface PeriodColumnsProps {
  mode: "year" | "month" | "quarter";
  options: DatePanelOptions;
  value: DateValue | null | undefined;
  allValues?: readonly (DateValue | null | undefined)[];
  pickerPoint: DatePoint;
  side?: DateSide;
  blocked: boolean;
  select: (value: DateValue) => boolean;
  navigate: (day: dayjs.Dayjs) => void;
}

export function DatePeriodColumns({
  mode,
  options,
  value,
  allValues,
  pickerPoint,
  side,
  blocked,
  select,
  navigate,
}: PeriodColumnsProps) {
  const { t } = useI18n(datePickerDefault);
  const selectedPoint = parseDateValue(value, options);
  const pickerYear = pickerPoint.year();
  const selectedYear = selectedPoint?.year();

  const [browsed, setBrowsed] = useState<{ key: string; year: number } | null>(null);
  const stateKey = `${selectedYear ?? ""}:${pickerYear}`;
  const browsedYear = browsed?.key === stateKey ? browsed.year : undefined;
  const activeYear = browsedYear ?? selectedYear ?? pickerYear;

  const minPoint = parseDateValue(options.min, options);
  const maxPoint = parseDateValue(options.max, options);
  const extraYears = [DEFAULT_START_YEAR, DEFAULT_END_YEAR, pickerYear, activeYear];
  if (selectedYear !== undefined) extraYears.push(selectedYear);
  if (minPoint) extraYears.push(minPoint.year());
  if (maxPoint) extraYears.push(maxPoint.year());
  allValues?.forEach((part) => {
    const p = parseDateValue(part, options);
    if (p) extraYears.push(p.year());
  });
  const startYear = Math.min(...extraYears);
  const endYear = Math.max(...extraYears);

  const pad = (n: number) => String(n).padStart(2, "0");
  function civil(dateStr: string) {
    return parseDateValue(dateStr, { ...options, valueFormat: "YYYY-MM-DD" });
  }
  function isDisabled(dateStr: string) {
    if (blocked) return true;
    const pt = civil(dateStr);
    return !pt || isCalendarDateDisabled(pt.toDate(), options, side);
  }
  function isYearDisabled(year: number) {
    if (blocked) return true;
    if (mode === "year") return isDisabled(`${year}-01-01`);
    if (mode === "month") {
      for (let m = 1; m <= 12; m++) {
        if (!isDisabled(`${year}-${pad(m)}-01`)) return false;
      }
      return true;
    }
    for (let q = 1; q <= 4; q++) {
      if (!isDisabled(`${year}-${pad((q - 1) * 3 + 1)}-01`)) return false;
    }
    return true;
  }

  const yearItems: ScrollOptionItem[] = [];
  for (let y = startYear; y <= endYear; y++) {
    yearItems.push({
      value: y,
      label: String(y),
      disabled: isYearDisabled(y),
    });
  }

  const monthItems: ScrollOptionItem[] =
    mode === "month"
      ? MONTH_KEYS.map((key, index) => {
          const m = index + 1;
          const shortLabel = t(`datePicker.month.short.${key}`);
          const longLabel = t(`datePicker.month.long.${key}`);
          const cjkNumeric = options.abbreviation !== false && shortLabel.endsWith("月");
          return {
            value: m,
            label: cjkNumeric ? String(m) : options.abbreviation === false ? longLabel : shortLabel,
            disabled: isDisabled(`${activeYear}-${pad(m)}-01`),
          };
        })
      : [];

  const quarterItems: ScrollOptionItem[] =
    mode === "quarter"
      ? [1, 2, 3, 4].map((q) => {
          const m = (q - 1) * 3 + 1;
          return {
            value: q,
            label: `Q${q}`,
            disabled: isDisabled(`${activeYear}-${pad(m)}-01`),
          };
        })
      : [];

  const chosenMonth = selectedPoint && selectedPoint.year() === activeYear ? selectedPoint.month() + 1 : undefined;
  const chosenQuarter =
    selectedPoint && selectedPoint.year() === activeYear ? Math.floor(selectedPoint.month() / 3) + 1 : undefined;

  function commitDateStr(dateStr: string) {
    const pt = civil(dateStr);
    if (!pt || blocked || isCalendarDateDisabled(pt.toDate(), options, side)) return false;
    return select(outputDateValue(pt.toDate(), options));
  }

  function handleYearSelect(year: number) {
    if (blocked) return;
    if (mode === "year") {
      navigate(dayjs.utc(`${year}-01-01`));
      commitDateStr(`${year}-01-01`);
      return;
    }
    if (selectedPoint) {
      const m = mode === "quarter" ? Math.floor(selectedPoint.month() / 3) * 3 + 1 : selectedPoint.month() + 1;
      const dateStr = `${year}-${pad(m)}-01`;
      if (!isDisabled(dateStr)) {
        setBrowsed(null);
        navigate(dayjs.utc(dateStr));
        commitDateStr(dateStr);
        return;
      }
    }
    setBrowsed({ key: stateKey, year });
    navigate(dayjs.utc(`${year}-${pad(pickerPoint.month() + 1)}-01`));
  }

  function handleMonthSelect(month: number) {
    const dateStr = `${activeYear}-${pad(month)}-01`;
    navigate(dayjs.utc(dateStr));
    commitDateStr(dateStr);
  }

  function handleQuarterSelect(quarter: number) {
    const m = (quarter - 1) * 3 + 1;
    const dateStr = `${activeYear}-${pad(m)}-01`;
    navigate(dayjs.utc(dateStr));
    commitDateStr(dateStr);
  }

  return (
    <div className={`c-panel-${mode}`}>
      <div className={`c-panel-${mode}-inner`}>
        <div className="c-picker-period-columns" onKeyDown={timeColumnKeyboard}>
          <ScrollSelectColumn
            label="Years"
            items={yearItems}
            active={mode === "year" ? selectedYear ?? pickerYear : activeYear}
            hasSelection={mode === "year" ? selectedYear !== undefined : true}
            blocked={blocked}
            onSelect={handleYearSelect}
          />
          {mode === "month" && (
            <ScrollSelectColumn
              label="Months"
              items={monthItems}
              active={chosenMonth}
              hasSelection={chosenMonth !== undefined}
              blocked={blocked}
              onSelect={handleMonthSelect}
            />
          )}
          {mode === "quarter" && (
            <ScrollSelectColumn
              label="Quarters"
              items={quarterItems}
              active={chosenQuarter}
              hasSelection={chosenQuarter !== undefined}
              blocked={blocked}
              onSelect={handleQuarterSelect}
            />
          )}
        </div>
      </div>
    </div>
  );
}
