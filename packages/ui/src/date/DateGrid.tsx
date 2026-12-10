"use client";
import type { DatePoint } from "./time-zone";
import { useEffect, useState, type KeyboardEvent, type ReactNode } from "react";
import { IconDoubleLeft } from "@cedar-design/icons-react/icon-double-left";
import { IconLeft } from "@cedar-design/icons-react/icon-left";
import { IconRight } from "@cedar-design/icons-react/icon-right";
import { IconDoubleRight } from "@cedar-design/icons-react/icon-double-right";
import dayjs from "dayjs";
import utc from "dayjs/plugin/utc.js";
import { dateLocaleName } from "./date-locale";
import { anchorDirection } from "../trigger/anchor-direction";
import { DateTimeColumns, resolveDefaultDateClock } from "./DateTimeColumns";
import { useI18n } from "../locale";
import { isCalendarDateDisabled } from "./date-rules";
import { outputDateValue, parseDateValue } from "./date-value";
import type { DatePanelOptions } from "./use-date-panel";
import {
  calendarPeriodStart,
  calendarGridLayout,
} from "./calendar-grid-layout";
import type { DateSelection } from "./use-date-selection";

dayjs.extend(utc);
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
  onRangeIndexChange?: (index:number) => void;
  rangePanel?: {
    side: "start" | "end";
    selectTime: (value: import("./date-value").DateValue) => boolean;
    clockIndex: number;
    navigateHeader: (day: dayjs.Dayjs) => void;
    shiftViewport: (months: number) => boolean;
    clockFallback?: DatePoint;
    readClock?: () => DatePoint | undefined;
    preview?: readonly string[];
    hover: (text?: string) => void;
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
  return <CalendarGrid key={(props.options.type ?? "date") + (props.rangePanel?.side ?? "")} {...props} />;
}
function CalendarGrid({
  options,
  value,
  readValue,
  pickerValue,
  readPickerValue,
  rangePanel,
  blocked,
  showCurrent,
  dateRender,
  hideClock,
  select,
  navigate,
}: GridProps) {
  const { t } = useI18n();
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
  // Enumerate civil labels in UTC; parse each cell separately in the configured zone.
  const month = dayjs
    .utc((picker ?? now)?.format("YYYY-MM-DD"))
    .startOf("month");
  const [header, setHeader] = useState<{ mode: "year" | "month"; offset: number }>();
  const view = header ? month.add(header.offset, "month") : month;
  const viewType = header?.mode ?? options.type;
  const weekStart = Math.max((options.dayStartOfWeek ?? 0) % 7, 0);
  const layout = calendarGridLayout(view, viewType, weekStart);
  const periodLabel = (point?: DatePoint) =>
    point &&
    calendarPeriodStart(point, viewType, weekStart).format("YYYY-MM-DD");
  const daily = layout.name === "date" || layout.name === "week";
  const values = Array.isArray(value) ? value : value == null ? [] : [value];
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
  const sideIndex = rangePanel?.side === "end" ? 1 : 0;
  const calendarSide = rangePanel && options.rangeGrouping !== "endpoint"
    ? (rangePanel.clockIndex === 1 ? "end" : "start")
    : rangePanel?.side;
  const selectedClock = parseDateValue(values[sideIndex], options);
  const calendarClock = parseDateValue(
    values[rangePanel?.clockIndex ?? 0],
    options,
  ) ?? rangePanel?.clockFallback;
  const clockDay = selectedClock ?? now;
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
  function shiftViewport(delta: number) {
    const viewport = readPickerValue();
    const current = parseDateValue(Array.isArray(viewport) ? viewport[0] : viewport, options);
    const first = current ? dayjs.utc(current.format("YYYY-MM-01")) : month;
    move(first.add(delta, "month"));
  }
  return (
    <div className={"c-panel-" + layout.name}>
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
                  className="c-picker-header-title"
                  aria-live="polite"
                >
                  {layout.name === "year" ? layout.title : <>
                    <button type="button" className="c-picker-header-label" disabled={blocked}
                      onClick={() => setHeader({ mode: "year", offset: header?.offset ?? 0 })}>{view.format("YYYY")}</button>
                    {daily && <>-<button type="button" className="c-picker-header-label" disabled={blocked}
                      onClick={() => setHeader({ mode: "month", offset: header?.offset ?? 0 })}>{view.format("MM")}</button></>}
                  </>}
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
                      : Math.abs(delta) === 120
                        ? "Period"
                        : "Year"),
                )}
                onClick={() => {
                  if (rangePanel) rangePanel.shiftViewport(delta);
                  else if (header) setHeader(current => current && { ...current, offset: current.offset + delta });
                  else shiftViewport(delta);
                }}
              >
                {delta <= -12
                  ? <IconDoubleLeft />
                  : delta === -1
                    ? <IconLeft />
                    : delta === 1
                      ? <IconRight />
                      : <IconDoubleRight />}
              </button>
            );
          })}
        </div>
        {daily && (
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
        )}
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
              {layout.name === "week" && (
                <span className="c-picker-cell c-picker-cell-week">
                  <span className="c-picker-date">
                    <span className="c-picker-date-value">
                      {layout
                        .cell(row * layout.columns)
                        .locale(dateLocaleName(options))
                        .week()}
                    </span>
                  </span>
                </span>
              )}
              {Array.from({ length: layout.columns }, (_, col) => {
                const index = row * layout.columns + col;
                const day = layout.cell(index),
                  text = day.format("YYYY-MM-DD"),
                  point = civil(day);
                const period = periodLabel(day)!;
                const chosen = !header && (endpointMode ? labels[sideIndex] === period : labels.includes(period)),
                  inView = layout.inView(index),
                  today =
                    showCurrent !== false &&
                    (daily ? text === todayLabel : period === periodLabel(now));
                const label =
                  layout.name === "month"
                    ? t(
                        "datePicker.month." +
                          (options.abbreviation === false ? "long" : "short") +
                          "." +
                          day.locale("en").format("MMMM"),
                      )
                    : layout.name === "quarter"
                      ? "Q" + day.quarter()
                      : layout.name === "year"
                        ? day.year()
                        : day.date();
                const disabled =
                  blocked ||
                  !point ||
                  ((!header || !!rangePanel) && isCalendarDateDisabled(
                    point.toDate(),
                    options,
                    calendarSide,
                  ));
                function choose() {
                  if (!point || disabled) return;
                  if (header) {
                    const next = header.mode === "year" ? month.year(day.year()) : day;
                    if (rangePanel) rangePanel.navigateHeader(next);
                    else if (picker) {
                      const date = next.date(Math.min(picker.date(), next.daysInMonth()));
                      const format = "YYYY-MM-DD HH:mm:ss.SSS";
                      const updated = parseDateValue(date.format("YYYY-MM-DD") + " " + picker.format("HH:mm:ss.SSS"),
                        { ...options, valueFormat: format });
                      if (updated && !updated.isSame(picker.valueOf(), "month")) navigate(outputDateValue(updated.toDate(), options));
                    } else move(next);
                    const drillToMonth = !rangePanel && header.mode === "year" &&
                      options.type !== "month" && options.type !== "quarter";
                    setHeader(drillToMonth ? { mode: "month", offset: 0 } : undefined);
                    return;
                  }
                  const startPoint =
                    layout.name === "week"
                      ? civil(calendarPeriodStart(day, "week", weekStart))
                      : point;
                  if (!startPoint) return;
                  const currentClock = options.showTime ? rangePanel?.readClock?.() ?? calendarClock : undefined;
                  const clock = currentClock ?? resolveDefaultDateClock(options, calendarSide);
                  let merged: DatePoint | undefined = startPoint;
                  if (clock) {
                    const format = "YYYY-MM-DD HH:mm:ss.SSS";
                    const dateTime = text + " " + clock.format("HH:mm:ss.SSS");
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
                    aria-label={daily ? text : undefined}
                    aria-pressed={chosen}
                    aria-current={today ? "date" : undefined}
                    disabled={disabled}
                    onMouseEnter={
                      rangePanel && !header
                        ? () => rangePanel.hover(disabled ? undefined : period)
                        : undefined
                    }
                    onClick={choose}
                  >
                    {dateRender && point && (!header || rangePanel) ? (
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
      {!header && options.showTime && !hideClock && clockDay && (
        <div className="c-panel-date-timepicker">
          <header className="c-panel-date-timepicker-title">
            {t("datePicker.selectTime")}
          </header>
          <DateTimeColumns
            current={clockDay}
            selected={!!selectedClock}
            readValue={() => {
              const value = readValue();
              return Array.isArray(value) ? value[sideIndex] : value;
            }}
            options={options}
            side={rangePanel?.side}
            blocked={
              blocked ||
              !!(Array.isArray(options.disabled) && options.disabled[sideIndex])
            }
            select={rangePanel?.selectTime ?? select}
          />
        </div>
      )}
    </div>
  );
}
