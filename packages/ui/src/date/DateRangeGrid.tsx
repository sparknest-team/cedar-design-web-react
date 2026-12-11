"use client";
import type { DatePoint } from "./time-zone";
import { IconCalendar } from "@cedar-design/icons-react/icon-calendar";
import { IconClockCircle } from "@cedar-design/icons-react/icon-clock-circle";
import { RangeEndpointSwitch } from "../_components/picker-field/RangeEndpointSwitch";
import { RangeClockPanel } from "../time/RangeClockPanel";
import { moveRangeFocus } from "../time/TimeColumns";
import { useLayoutEffect } from "../_utils/use-layout-effect";
import { Fragment, useRef, useState, type ReactNode } from "react";
import dayjs from "dayjs";
import { calendarPeriodStart } from "./calendar-grid-layout";
import { DateGrid, type GridProps } from "./DateGrid";
import { DateTimeColumns, resolveDefaultDateClock } from "./DateTimeColumns";
import { DateRangeQuickTime } from "./DateRangeQuickTime";
import { Button } from "../button";
import { useI18n } from "../locale";
import { formatDateValue, outputDateValue, parseDateValue } from "./date-value";
import type { DateSelection } from "./use-date-selection";
import { normalizeDateRange } from "./normalize-date-range";

function usePendingRangeIndex(active: number, onChange?: (index: number) => void) {
  const index = useRef(active);
  useLayoutEffect(() => { index.current = active; });
  return {
    readIndex: () => index.current,
    activate(next: number) {
      index.current = next;
      onChange?.(next);
    },
  };
}

export function DateRangeGrid(props: GridProps & { feedback?: ReactNode }) {
  const { value, readValue, pickerValue, options, select, navigate } = props;
  function readParts() {
    const value = readValue();
    return Array.isArray(value) ? value : [];
  }
  const [clockView, setClockView] = useState(false);
  const { i18nMessage, t } = useI18n();
  const parts = Array.isArray(value) ? value : [];
  const locked = Array.isArray(options.disabled) ? options.disabled : [];
  const first = parseDateValue(parts[0], options),
    last = parseDateValue(parts[1], options);
  const [mountedAt] = useState(() => new Date());
  const [lastClocks, setLastClocks] = useState(() => [first?.valueOf(), last?.valueOf()]);
  const mountedClock = dayjs(mountedAt);
  const clockChanged = (point: DatePoint | undefined, index: number) =>
    point && point.valueOf() !== lastClocks[index];
  if (clockChanged(first, 0) || clockChanged(last, 1)) {
    setLastClocks([first?.valueOf() ?? lastClocks[0], last?.valueOf() ?? lastClocks[1]]);
  }
  function clockFallback(index: number) {
    const remembered = parseDateValue(lastClocks[index], options);
    const seed = resolveDefaultDateClock(options, index === 0 ? "start" : "end");
    return remembered ?? (seed ? undefined : mountedClock);
  }
  const pending =
    first && !last
      ? calendarPeriodStart(first, options.type, options.dayStartOfWeek).format(
          "YYYY-MM-DD",
        )
      : undefined;
  const [hover, setHover] = useState<{ anchor: string; day: string }>();
  const preview =
    pending && hover?.anchor === pending
      ? [pending, hover.day].sort()
      : undefined;
  function pick(day: DateSelection) {
    if (day == null || Array.isArray(day)) return false;
    setHover(undefined);
    const [start, end] = readParts();
    if (locked[0]) return select([start, day]);
    if (locked[1]) return select([day, end]);
    const choosingEnd = readIndex() === 1;
    const next = choosingEnd
      ? normalizeDateRange([start, day], {...options, exchangeTime: options.exchangeTime ?? false})
      : [day];
    const accepted = select(next);
    if (accepted) activate(choosingEnd ? 0 : 1);
    return accepted;
  }
  const viewport = Array.isArray(pickerValue) ? pickerValue : [pickerValue];
  function readHeaders(values: DateSelection) {
    return (Array.isArray(values) ? values : [values])
      .slice(0, 2)
      .map((part) => parseDateValue(part, options))
      .filter((point) => !!point)
      .sort((a, b) => a.valueOf() - b.valueOf());
  }
  const headers = readHeaders(viewport);
  const left = headers[0] ?? parseDateValue(mountedAt, options);
  const right = headers[1];
  if (!left) return null;
  // Move the visible civil months together, including when the caller leaves a gap.
  const span =
    options.type === "year"
      ? 120
      : options.type === "month" || options.type === "quarter"
        ? 12
        : 1;
  function page(date: NonNullable<typeof left>) {
    const month = dayjs.utc(date.format("YYYY-MM-01"));
    if (span === 1) return month;
    const year = month.startOf("year");
    return span === 120 ? year.subtract(year.year() % 10, "year") : year;
  }
  function visibleMonths(start: NonNullable<typeof left>, end: typeof right) {
    const first = page(start);
    const minimumRight = first.add(span, "month");
    const last = end && page(end);
    return [first, last?.isAfter(minimumRight) ? last : minimumRight];
  }
  function model(text: string) {
    const point = parseDateValue(text, {
      ...options,
      valueFormat: "YYYY-MM-DD",
    });
    return point && outputDateValue(point.toDate(), options);
  }
  const months = visibleMonths(left, right);
  function navigateHeader(index: number, target: dayjs.Dayjs) {
    if (months[index]!.isSame(target, span === 1 ? "month" : "year")) return;
    const first = index === 0 ? target : target.subtract(span, "month");
    navigate([model(first.format("YYYY-MM-DD")), model(first.add(span, "month").format("YYYY-MM-DD"))]);
  }
  function navigateMonths(base: typeof months, delta: number) {
    return navigate(base.map(month => model(month.add(delta, "month").format("YYYY-MM-DD"))));
  }
  function move(index: number, day: DateSelection) {
    if (Array.isArray(day)) return false;
    const to = parseDateValue(day, options);
    if (!to) return false;
    const delta = dayjs
      .utc(to.format("YYYY-MM-01"))
      .diff(months[index], "month");
    return navigateMonths(months, delta);
  }
  function shiftViewport(delta: number) {
    const [first, last] = readHeaders(props.readPickerValue());
    return navigateMonths(first ? visibleMonths(first, last) : months, delta);
  }
  function editPartTime(index: number, time: import("./date-value").DateValue) {
    const [startValue, endValue] = readParts();
    const next = [startValue, endValue];
    next[index] = time;
    const canSwap = !locked.some(Boolean);
    const start = parseDateValue(next[0], options);
    const end = parseDateValue(next[1], options);
    const swapFocus = canSwap && options.exchangeTime !== false && start && end && start.isAfter(end.valueOf());
    const accepted = select(canSwap ? normalizeDateRange(next, options) : next);
    if (accepted) activate(swapFocus ? 1 - index : index);
    return accepted;
  }
  const requested = props.rangeIndex ?? 0;
  const active = locked[requested] && !locked[1-requested] ? 1-requested : requested;
  const {readIndex, activate: setRangeIndex} = usePendingRangeIndex(active, props.onRangeIndexChange);
  function canChangeView() {
    return props.canInteract?.() !== false;
  }
  function activate(index: number) {
    if (canChangeView()) setRangeIndex(index);
  }
  function readClock() {
    const index = readIndex();
    return parseDateValue(readParts()[index], options) ?? clockFallback(index);
  }
  const label = (index: number) => options.showTime
    ? t(index === 0 ? "datePicker.startTime" : "datePicker.endTime")
    : i18nMessage.datePicker.rangePlaceholder[options.type ?? "date"][index];
  const endpoints = [first, last];
  const clockFormat = options.timePickerProps?.format || "HH:mm:ss";
  function summaryDate(index: number) {
    const point = endpoints[index];
    if (!point) return "";
    if (options.type === "quarter") return point.format("YYYY-[Q]Q");
    return options.showTime ? point.format("YYYY-MM-DD") : formatDateValue(parts[index], options);
  }
  const current = endpoints[active];
  const switchValues = endpoints.map((point, index) => clockView ? summaryDate(index) : point?.format(clockFormat));
  const switchValue = options.rangeGrouping === "endpoint"
    ? switchValues[active]
    : switchValues.some(Boolean) ? switchValues.map(value => value || "—").join(" – ") : undefined;
  const switchAction = clockView
    ? i18nMessage.datePicker.selectDate ?? t("datePicker.placeholder.date")
    : t("datePicker.selectTime");
  const footer = (options.showTime || props.feedback) && (
    <div className="c-grouped-date-current c-grouped-date-clock">
      {props.feedback && <div className="c-grouped-date-feedback">{props.feedback}</div>}
      {options.showTime && <Button variant="tonal" status="primary"
        aria-label={switchValue ? switchAction + " " + switchValue : switchAction}
        icon={clockView ? <IconCalendar /> : <IconClockCircle />} onClick={() => {
          if (!canChangeView()) return;
          setHover(undefined);
          setClockView(view => !view);
        }}>
        {switchValue || switchAction}
      </Button>}
    </div>
  );
  function clockPanel(index: number, selectTime: (time: import("./date-value").DateValue) => boolean) {
    const point = endpoints[index];
    const disabled = props.blocked || !!locked[index];
    return <RangeClockPanel label={label(index)} clock={point?.format(clockFormat)} active={active===index}
      showTitle={options.rangeGrouping!=="endpoint"} disabled={disabled} onActivate={()=>activate(index)}>
      <DateTimeColumns current={point ?? left} selected={!!point} readValue={() => readParts()[index]} options={options} overlayScrollbar
        side={index === 0 ? "start" : "end"} blocked={disabled} select={selectTime}/>
    </RangeClockPanel>;
  }
  if (options.rangeGrouping === "endpoint") {
    const blocked = props.blocked || !!locked[active];
    function editEndpoint(day: DateSelection) {
      if (Array.isArray(day) || blocked) return false;
      const [startValue, endValue] = readParts();
      const next = [startValue, endValue];
      next[active] = day;
      return select(next);
    }
    const clockDay = current ?? left;
    const side = active === 0 ? "start" : "end";
    const remembered = clockFallback(active);
    const scrollClock = current ?? remembered ?? resolveDefaultDateClock(options, side) ?? mountedClock;
    return <div className="c-picker-range-container c-picker-range-container-panel-only">
      <div className="c-picker-range-panel-wrapper">
        <RangeEndpointSwitch active={active} onActivate={activate}
          endpoint={index => ({
            description: label(index),
            value: summaryDate(index) || "—",
            disabled: props.blocked || !!locked[index],
          })}/>
        {clockView && options.showTime ? <div className="c-grouped-time-columns c-timepicker-range-wrapper">
          {clockPanel(active, editEndpoint)}
        </div> : <div className={options.showTime && (options.type ?? "date") === "date" ? "c-picker-range-wrapper c-range-calendar-with-time" : "c-picker-range-wrapper"}>
          <DateGrid {...props} pickerValue={viewport[0]} blocked={blocked} hideClock select={editEndpoint}
            navigate={day => move(0,day)} rangePanel={{side, clockIndex:active, clockFallback:remembered, navigateHeader: day => navigateHeader(0, day), shiftViewport, selectTime:editEndpoint, hover:()=>{}}}/>
          {options.showTime && (options.type ?? "date") === "date" &&
            <DateRangeQuickTime date={clockDay} current={current} scrollClock={scrollClock} label={label(active)} side={side}
              blocked={blocked} options={options} select={editEndpoint}/>}
        </div>}
        {footer}
      </div>
    </div>;
  }
  return (
    <div className="c-picker-range-container c-picker-range-container-panel-only">
      <div className="c-picker-range-panel-wrapper">
        {options.showTime && clockView ? <div className="c-grouped-time-columns c-timepicker-range-wrapper" onKeyDown={moveRangeFocus}>
          {months.map((_, index) => <Fragment key={index}>
            {index === 1 && <span className="c-timepicker-range-separator">{t("datePicker.rangeSeparator")}</span>}
            {clockPanel(index, time => editPartTime(index, time))}
          </Fragment>)}
        </div> : <div className="c-picker-range">
          <div
            className="c-picker-range-wrapper"
            onMouseLeave={() => setHover(undefined)}
          >
            {months.map((month, index) => (
              <DateGrid
                {...props}
                key={index}
                hideClock
                pickerValue={model(month.format("YYYY-MM-DD"))}
                rangePanel={{
                  side: index === 0 ? "start" : "end",
                  navigateHeader: day => navigateHeader(index, day),
                  shiftViewport,
                  clockIndex: active,
                  selectTime: time => editPartTime(index, time),
                  readClock,
                  preview,
                  hover: (day) =>
                    setHover(
                      pending && day ? { anchor: pending, day } : undefined,
                    ),
                }}
                select={pick}
                navigate={(day) => move(index, day)}
              />
            ))}
          </div>
        </div>}
        {footer}
      </div>
    </div>
  );
}
