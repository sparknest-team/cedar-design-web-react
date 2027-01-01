"use client";
import type { DatePoint } from "./time-zone";
import { useEffect, useRef, useState, type KeyboardEvent, type ReactNode } from "react";
import { IconArrowLeft } from "@cedar-design/icons-react/icon-arrow-left";
import { IconLeft } from "@cedar-design/icons-react/icon-left";
import { IconRight } from "@cedar-design/icons-react/icon-right";
import { IconArrowRight } from "@cedar-design/icons-react/icon-arrow-right";
import dayjs from "dayjs";
import utc from "dayjs/plugin/utc.js";
import { anchorDirection } from "../trigger/anchor-direction";
import { DatePeriodColumns, MONTH_KEYS, ScrollSelectColumn, type ScrollOptionItem } from "./DatePeriodColumns";
import { DateTimeBar } from "./DateTimeBar";
import { resolveDefaultDateClock, timeColumnKeyboard } from "./DateTimeColumns";
import { useI18n } from "../locale/runtime";
import { datePickerDefault } from "../locale/defaults/date-picker";
import { isCalendarDateDisabled } from "./date-rules";
import { outputDateValue, parseDateValue } from "./date-value";
import type { DatePanelOptions } from "./use-date-panel";
import {
  calendarPeriodStart,
  calendarGridLayout,
} from "./calendar-grid-layout";
import type { DateSelection } from "./use-date-selection";

dayjs.extend(utc);
const DEFAULT_START_YEAR = 1901;
const DEFAULT_END_YEAR = 2100;
const weekdays = [
  "sunday",
  "monday",
  "tuesday",
  "wednesday",
  "thursday",
  "friday",
  "saturday",
];
function scheduleMidnight(midnight: DatePoint | undefined, refresh: () => void) {
  const delay = midnight
    ? Math.max(1, midnight.valueOf() - Date.now())
    : 3600000;
  const timer = setTimeout(refresh, delay);
  return () => clearTimeout(timer);
}
function moveFocus(event: KeyboardEvent<HTMLDivElement>, columns: number) {
  if (
    event.defaultPrevented ||
    event.altKey ||
    event.ctrlKey ||
    event.metaKey ||
    event.nativeEvent.isComposing ||
    event.keyCode === 229
  )
    return;
  const target = event.target as HTMLElement;
  const cell = target.closest<HTMLElement>("[data-temporal-cell]");
  if (
    !cell ||
    (target !== cell &&
      target.closest("input,textarea,select,[contenteditable]"))
  )
    return;
  const buttons = Array.from(
    event.currentTarget.querySelectorAll<HTMLButtonElement>(
      "[data-temporal-cell]",
    ),
  );
  const from = buttons.findIndex((button) => button === cell);
  if (from < 0) return;
  const rtl = anchorDirection(cell) === "rtl";
  let step: number,
    min = 0,
    max = buttons.length - 1,
    next: number;
  switch (event.key) {
    case "ArrowDown":
      step = columns;
      break;
    case "ArrowUp":
      step = -columns;
      break;
    case "ArrowLeft":
      step = rtl ? 1 : -1;
      break;
    case "ArrowRight":
      step = rtl ? -1 : 1;
      break;
    case "End":
    case "Home":
      min = Math.floor(from / columns) * columns;
      max = Math.min(max, min + columns - 1);
      step = event.key === "Home" ? 1 : -1;
      break;
    default:
      return;
  }
  next = event.key === "Home" ? min : event.key === "End" ? max : from + step;
  event.preventDefault();
  event.stopPropagation();
  while (next >= min && next <= max) {
    if (!buttons[next]!.matches(":disabled, [aria-disabled=true]")) {
      buttons[next]!.focus();
      return;
    }
    next += step;
  }
}
export interface GridProps {
  hideClock?: boolean;
  rangeIndex?: number;
  onRangeIndexChange?: (index: number) => void;
  rangePanel?: {
    side: "start" | "end";
    selectDate?: (value: import("./date-value").DateValue) => boolean;
    selectTime: (value: import("./date-value").DateValue) => boolean;
    clockIndex: number;
    navigateHeader: (day: dayjs.Dayjs) => void;
    shiftViewport: (months: number) => boolean;
    clockFallback?: DatePoint;
    readClock?: () => DatePoint | undefined;
    preview?: readonly string[];
    hover: (text?: string) => void;
    datePlaceholder?: string;
    timePlaceholder?: string;
    onActivate?: () => void;
  };
  options: DatePanelOptions;
  value: DateSelection;
  readValue: () => DateSelection;
  pickerValue: DateSelection;
  readPickerValue: () => DateSelection;
  blocked: boolean;
  canInteract?: () => boolean;
  showCurrent?: boolean;
  dateRender?: (scope: { date: Date; type?: "start" | "end" }) => ReactNode;
  select: (value: DateSelection) => boolean;
  navigate: (value: DateSelection) => boolean;
}
export function DateGrid(props: GridProps) {
  const sideKey = props.options.rangeGrouping === "endpoint" ? "endpoint" : (props.rangePanel?.side ?? "");
  return <CalendarGrid key={(props.options.type ?? "date") + sideKey} {...props} />;
}
function CalendarGrid({
  options,
  value,
  readValue,
  pickerValue,
  readPickerValue,
  rangePanel,
  blocked,
  canInteract,
  showCurrent,
  dateRender,
  hideClock,
  select,
  navigate,
}: GridProps) {
  const { t } = useI18n(datePickerDefault);
  const picker = parseDateValue(
    Array.isArray(pickerValue) ? pickerValue[0] : pickerValue,
    options,
  );
  const [clock, setClock] = useState(() => new Date());
  const now = parseDateValue(clock, options);
  const todayLabel = now?.format("YYYY-MM-DD");
  const zone = options.timeZone;
  useEffect(() => {
    if (!todayLabel) return;
    const tomorrow = dayjs.utc(todayLabel).add(1, "day").format("YYYY-MM-DD");
    const midnight = parseDateValue(tomorrow, {
      valueFormat: "YYYY-MM-DD",
      timeZone: zone,
    });
    return scheduleMidnight(midnight, () => setClock(new Date()));
  }, [clock, todayLabel, zone]);

  const titleWrapperRef = useRef<HTMLSpanElement>(null);
  const headerButtonRef = useRef<HTMLButtonElement>(null);
  const [headerOpen, setHeaderOpen] = useState(false);

  useEffect(() => {
    if (!headerOpen) return;
    const el = titleWrapperRef.current;
    const doc = el?.ownerDocument ?? document;
    function onPointerDown(event: MouseEvent) {
      const wrapper = titleWrapperRef.current;
      if (!wrapper) return;
      const path = typeof event.composedPath === "function" ? event.composedPath() : undefined;
      const inside = path ? path.includes(wrapper) : wrapper.contains(event.target as Node);
      if (!inside) setHeaderOpen(false);
    }
    doc.addEventListener("mousedown", onPointerDown, true);
    return () => doc.removeEventListener("mousedown", onPointerDown, true);
  }, [headerOpen]);

  function civil(day: Pick<DatePoint, "format">) {
    return parseDateValue(day.format("YYYY-MM-DD"), {
      ...options,
      valueFormat: "YYYY-MM-DD",
    });
  }
  function move(day: dayjs.Dayjs) {
    const date = civil(day);
    if (!blocked && date) navigate(outputDateValue(date.toDate(), options));
  }

  const values = Array.isArray(value) ? value : value == null ? [] : [value];
  const sideIndex = rangePanel?.side === "end" ? 1 : 0;
  const sideLocked = Boolean(Array.isArray(options.disabled) && options.disabled[sideIndex]);
  const sideBlocked = blocked || sideLocked;

  if (options.type === "year" || options.type === "month" || options.type === "quarter") {
    const pickerFallback = picker ?? now;
    if (!pickerFallback) return null;
    return (
      <DatePeriodColumns
        mode={options.type}
        options={options}
        value={rangePanel ? values[sideIndex] : values[0]}
        allValues={values}
        pickerPoint={pickerFallback}
        side={rangePanel?.side}
        blocked={sideBlocked}
        select={rangePanel?.selectDate ?? select}
        navigate={(day) => {
          if (rangePanel) rangePanel.navigateHeader(day);
          else move(day);
        }}
      />
    );
  }

  // Enumerate civil labels in UTC; parse each cell separately in the configured zone.
  const month = dayjs
    .utc((picker ?? now)?.format("YYYY-MM-DD"))
    .startOf("month");
  const viewType = options.type === "week" ? "week" : "date";
  const weekStart = Math.max((options.dayStartOfWeek ?? 0) % 7, 0);
  const layout = calendarGridLayout(month, viewType, weekStart);
  const periodLabel = (point?: DatePoint) =>
    point &&
    calendarPeriodStart(point, viewType, weekStart).format("YYYY-MM-DD");
  const labels = values.map((part) =>
    periodLabel(parseDateValue(part, options)),
  );
  const endpointMode = rangePanel && options.rangeGrouping === "endpoint";
  const rangeLabels = endpointMode
    ? []
    : rangePanel?.preview ?? labels.filter((label): label is string => !!label).sort();
  const rangeClass = rangePanel?.preview
    ? "c-picker-cell-hover-"
    : "c-picker-cell-";
  const calendarSide = rangePanel && options.rangeGrouping !== "endpoint"
    ? (rangePanel.clockIndex === 1 ? "end" : "start")
    : rangePanel?.side;
  const selectedClock = parseDateValue(values[sideIndex], options);
  const calendarClock = parseDateValue(
    values[rangePanel?.clockIndex ?? 0],
    options,
  ) ?? rangePanel?.clockFallback;
  const clockDay = selectedClock ?? now;

  function shiftViewport(delta: number) {
    const viewport = readPickerValue();
    const current = parseDateValue(Array.isArray(viewport) ? viewport[0] : viewport, options);
    const first = current ? dayjs.utc(current.format("YYYY-MM-01")) : month;
    move(first.add(delta, "month"));
  }

  function jumpHeaderTo(next: dayjs.Dayjs) {
    if (blocked) return;
    if (rangePanel) {
      rangePanel.navigateHeader(next);
      return;
    }
    if (picker) {
      const date = next.date(Math.min(picker.date(), next.daysInMonth()));
      const format = "YYYY-MM-DD HH:mm:ss.SSS";
      const updated = parseDateValue(
        date.format("YYYY-MM-DD") + " " + picker.format("HH:mm:ss.SSS"),
        { ...options, valueFormat: format },
      );
      if (updated && !updated.isSame(picker.valueOf(), "month")) {
        navigate(outputDateValue(updated.toDate(), options));
      }
    } else {
      move(next);
    }
  }

  function buildDayCandidate(day: dayjs.Dayjs, targetSideIndex: number, targetSide?: "start" | "end") {
    const text = day.format("YYYY-MM-DD");
    const point = civil(day);
    const startPoint =
      layout.name === "week"
        ? civil(calendarPeriodStart(day, "week", weekStart))
        : point;
    if (!startPoint) return undefined;
    const endpointClock = parseDateValue(values[targetSideIndex], options);
    const currentClock = options.showTime
      ? (targetSide === rangePanel?.side && rangePanel ? endpointClock : rangePanel?.readClock?.() ?? calendarClock)
      : undefined;
    const seedClock = currentClock ?? resolveDefaultDateClock(options, targetSide ?? calendarSide);
    let merged: DatePoint | undefined = startPoint;
    if (seedClock) {
      const format = "YYYY-MM-DD HH:mm:ss.SSS";
      const dateTime = text + " " + seedClock.format("HH:mm:ss.SSS");
      const instant = currentClock && parseDateValue(currentClock.valueOf(), options);
      merged =
        instant?.format(format) === dateTime
          ? instant
          : parseDateValue(dateTime, { ...options, valueFormat: format });
    }
    return merged && outputDateValue(merged.toDate(), options);
  }

  const isCjkLocale = t("datePicker.month.short.January").endsWith("月");
  const currentYear = month.year();
  const currentMonth = month.month() + 1;
  const headerLabelText = isCjkLocale
    ? `${currentYear}年 ${currentMonth}月`
    : `${t("datePicker.month.short." + MONTH_KEYS[month.month()]!)} ${currentYear}`;

  const isHeaderPopoverOpen = headerOpen && !blocked;
  const minYear = Math.min(DEFAULT_START_YEAR, currentYear);
  const maxYear = Math.max(DEFAULT_END_YEAR, currentYear);
  const headerYearItems: ScrollOptionItem[] = [];
  if (isHeaderPopoverOpen) {
    for (let y = minYear; y <= maxYear; y++) {
      headerYearItems.push({ value: y, label: String(y) });
    }
  }
  const headerMonthItems: ScrollOptionItem[] = isHeaderPopoverOpen
    ? MONTH_KEYS.map((key, idx) => ({
        value: idx + 1,
        label: isCjkLocale ? String(idx + 1) : t(`datePicker.month.short.${key}`),
      }))
    : [];

  return (
    <div className={"c-panel-" + layout.name}>
      {options.showTime && !hideClock && layout.name === "date" && clockDay && (
        <DateTimeBar
          options={options}
          selectedPoint={selectedClock}
          clockDay={clockDay}
          readValue={() => {
            const current = readValue();
            return Array.isArray(current) ? current[sideIndex] : current;
          }}
          side={rangePanel?.side}
          blocked={sideBlocked}
          canInteract={canInteract}
          datePlaceholder={rangePanel?.datePlaceholder}
          timePlaceholder={rangePanel?.timePlaceholder}
          onActivate={rangePanel?.onActivate}
          onSelectDate={(day) => {
            const candidate = buildDayCandidate(day, sideIndex, rangePanel?.side);
            if (candidate === undefined) return;
            if (rangePanel) {
              rangePanel.navigateHeader(day.startOf("month"));
              (rangePanel.selectDate ?? select)(candidate);
            } else {
              move(day);
              select(candidate);
            }
          }}
          onSelectTime={rangePanel?.selectTime ?? select}
        />
      )}
      <div className={"c-panel-" + layout.name + "-inner"}>
        <div className="c-picker-header">
          {layout.moves.map((delta) => {
            if (
              options.rangeGrouping !== "endpoint" && ((rangePanel?.side === "start" && delta > 0) ||
              (rangePanel?.side === "end" && delta < 0))
            )
              return null;
            if (!delta)
              return (
                <span
                  key={0}
                  ref={titleWrapperRef}
                  className="c-picker-header-title"
                  aria-live="polite"
                  onKeyDown={(e) => {
                    if (e.key === "Escape" && isHeaderPopoverOpen) {
                      e.preventDefault();
                      e.stopPropagation();
                      setHeaderOpen(false);
                      headerButtonRef.current?.focus({ preventScroll: true });
                    }
                  }}
                >
                  <button
                    ref={headerButtonRef}
                    type="button"
                    className={["c-picker-header-label", isHeaderPopoverOpen && "is-open"].filter(Boolean).join(" ")}
                    disabled={blocked}
                    aria-expanded={isHeaderPopoverOpen}
                    aria-haspopup="dialog"
                    onClick={() => {
                      if (!blocked && canInteract?.() !== false) setHeaderOpen((prev) => !prev);
                    }}
                  >
                    {headerLabelText}
                  </button>
                  {isHeaderPopoverOpen && (
                    <div
                      className="c-picker-header-popover"
                      role="dialog"
                      aria-label={headerLabelText}
                      onKeyDown={timeColumnKeyboard}
                    >
                      <ScrollSelectColumn
                        label="Years"
                        items={headerYearItems}
                        active={currentYear}
                        hasSelection
                        blocked={blocked}
                        onSelect={(y) => jumpHeaderTo(month.year(y))}
                      />
                      <ScrollSelectColumn
                        label="Months"
                        items={headerMonthItems}
                        active={currentMonth}
                        hasSelection
                        blocked={blocked}
                        onSelect={(m) => jumpHeaderTo(month.month(m - 1))}
                      />
                    </div>
                  )}
                </span>
              );
            const key = delta < 0 ? "previous" : "next";
            return (
              <button
                key={delta}
                className="c-picker-header-icon"
                type="button"
                disabled={blocked}
                aria-label={t(
                  "datePicker." +
                    key +
                    (Math.abs(delta) === 1
                      ? "Month"
                      : "Year"),
                )}
                onClick={() => {
                  if (rangePanel) rangePanel.shiftViewport(delta);
                  else shiftViewport(delta);
                }}
              >
                {delta <= -12
                  ? <IconArrowLeft />
                  : delta === -1
                    ? <IconLeft />
                    : delta === 1
                      ? <IconRight />
                      : <IconArrowRight />}
              </button>
            );
          })}
        </div>
        <div className="c-picker-week-list">
          {weekdays.map((_, i) => {
            const key = weekdays[(weekStart + i) % 7];
            return (
              <div key={key} className="c-picker-week-list-item">
                {t("datePicker.week.short." + key)}
              </div>
            );
          })}
        </div>
        <div
          className="c-picker-body"
          onKeyDown={(event) => moveFocus(event, layout.columns)}
        >
          {Array.from({ length: layout.rows }, (_, row) => (
            <div
              key={row}
              className={
                layout.name === "week"
                  ? "c-picker-row c-picker-row-week"
                  : "c-picker-row"
              }
            >
              {Array.from({ length: layout.columns }, (_, col) => {
                const index = row * layout.columns + col;
                const day = layout.cell(index),
                  text = day.format("YYYY-MM-DD"),
                  point = civil(day);
                const period = periodLabel(day)!;
                const chosen = endpointMode ? labels[sideIndex] === period : labels.includes(period),
                  inView = layout.inView(index),
                  today = showCurrent !== false && text === todayLabel;
                const label = day.date();
                const disabled =
                  blocked ||
                  !point ||
                  isCalendarDateDisabled(
                    point.toDate(),
                    options,
                    calendarSide,
                  );
                function choose() {
                  if (!point || disabled) return;
                  const startPoint =
                    layout.name === "week"
                      ? civil(calendarPeriodStart(day, "week", weekStart))
                      : point;
                  if (!startPoint) return;
                  const currentClock = options.showTime ? rangePanel?.readClock?.() ?? calendarClock : undefined;
                  const seedClock = currentClock ?? resolveDefaultDateClock(options, calendarSide);
                  let merged: DatePoint | undefined = startPoint;
                  if (seedClock) {
                    const format = "YYYY-MM-DD HH:mm:ss.SSS";
                    const dateTime = text + " " + seedClock.format("HH:mm:ss.SSS");
                    const instant = currentClock && parseDateValue(currentClock.valueOf(), options);
                    // Re-selecting the same civil time preserves an instant in a repeated hour.
                    merged = instant?.format(format) === dateTime
                      ? instant
                      : parseDateValue(dateTime, { ...options, valueFormat: format });
                  }
                  if (!merged) return;
                  const candidate = outputDateValue(merged.toDate(), options);
                  if (!inView && !rangePanel) move(day);
                  select(
                    !rangePanel && options.multiple
                      ? chosen
                        ? values.filter((_, i) => labels[i] !== period)
                        : [...values, candidate]
                      : candidate,
                  );
                }
                const classes = [
                  "c-picker-cell",
                  inView && "c-picker-cell-in-view",
                  (!rangePanel || endpointMode) && chosen && "c-picker-cell-selected",
                  rangePanel &&
                    inView &&
                    rangeLabels[0] === period &&
                    rangeClass + "range-start",
                  rangePanel &&
                    inView &&
                    rangeLabels[1] === period &&
                    rangeClass + "range-end",
                  rangePanel &&
                    inView &&
                    rangeLabels[0] &&
                    rangeLabels[1] &&
                    period >= rangeLabels[0] &&
                    period <= rangeLabels[1] &&
                    rangeClass + "in-range",
                  today && "c-picker-cell-today",
                  disabled && "c-picker-cell-disabled",
                ]
                  .filter(Boolean)
                  .join(" ");
                return (
                  <button
                    key={text}
                    type="button"
                    className={classes}
                    data-temporal-cell=""
                    aria-label={text}
                    aria-pressed={chosen}
                    aria-current={today ? "date" : undefined}
                    disabled={disabled}
                    onMouseEnter={
                      rangePanel
                        ? () => rangePanel.hover(disabled ? undefined : period)
                        : undefined
                    }
                    onClick={choose}
                  >
                    {dateRender && point ? (
                      dateRender(rangePanel ? { date: point.toDate(), type: calendarSide } : { date: point.toDate() })
                    ) : (
                      <span className="c-picker-date">
                        <span className="c-picker-date-value">{label}</span>
                      </span>
                    )}
                  </button>
                );
              })}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
