"use client";
import dayjs, { type Dayjs } from "dayjs";
import { forwardRef, useImperativeHandle, useState } from "react";
import { Button } from "../button";
import { useConfig } from "../config-provider/context";
import { scopedDate, scopeDateOptions } from "../date/date-locale";
import { useI18n } from "../locale/runtime";
import { calendarDefault } from "../locale/defaults/calendar";
import { datePickerDefault } from "../locale/defaults/date-picker";

const calendarLocale = { ...calendarDefault, ...datePickerDefault };
import { RadioGroup } from "../radio";
import { positiveLength } from "../_utils/size-length";
import { CalendarMonth } from "./CalendarMonth";
import { CalendarYear } from "./CalendarYear";
import { useCalendarCells } from "./use-calendar-cells";
import { withPropsDefaults } from "../_utils/with-props-defaults";
import { calendarProps, type CalendarProps, type CalendarMode, type CalendarInstance } from "./props";

const CalendarControl = forwardRef<CalendarInstance, CalendarProps>(function Calendar({
  value, defaultValue, mode: controlledMode, defaultMode = "month", modes = ["month", "year"],
  panel, panelWidth, panelTodayBtn, isWeek, dayStartOfWeek = 0, allowSelect = true,
  onChange, onPanelChange, onModeChange, renderCell, renderHeader, className, style, dir, ...attrs
}, ref) {
  const { t, locale } = useI18n(calendarLocale);
  const config = useConfig();
  const direction = dir ?? config.dir;
  const [selection, setSelection] = useState(() => {
    const initial = dayjs(defaultValue);
    return initial.isValid() ? initial : dayjs();
  });
  const [localMode, setLocalMode] = useState<CalendarMode>(defaultMode);
  const mode = controlledMode ?? localMode;
  const dateOptions = scopeDateOptions({}, locale, dayStartOfWeek);
  const stamp = value?.getTime();
  const validValue = stamp !== undefined && Number.isFinite(stamp);
  const selected = scopedDate(validValue ? stamp : selection, dateOptions);
  const [pageTime, setPageTime] = useState(() => selected.valueOf());
  const [previous, setPrevious] = useState(stamp);
  if (!Object.is(stamp, previous)) {
    setPrevious(stamp);
    if (validValue) setPageTime(stamp);
  }
  const page = scopedDate(pageTime, dateOptions);
  function changePage(next: Dayjs) {
    setPageTime(next.valueOf());
    onPanelChange?.(next.toDate());
  }
  function select(next: Dayjs) {
    if (!allowSelect) return;
    setSelection(next);
    onChange?.(next.toDate());
    changePage(next);
  }
  const { root, cellProps } = useCalendarCells({page, mode, panel, allowSelect, onSelect: select, onPageChange: changePage});
  useImperativeHandle(ref, () => root.current!, [root]);
  const View = mode === "year" ? CalendarYear : CalendarMonth;
  const classes = ["c-calendar", `c-calendar-mode-${mode}`, panel && "c-calendar-panel",
    direction === "rtl" && "c-calendar-rtl", className].filter(Boolean).join(" ");
  function navigate(step: -1 | 1) {
    const name = step < 0 ? "previous" : "next";
    const unit = mode === "year" ? "Year" : "Month";
    return <button type="button" className="c-calendar-header-icon" aria-label={t(`datePicker.${name}${unit}`)}
      onClick={() => changePage(page.add(step, mode))}>
      <svg className={`c-icon c-icon-${step < 0 ? "left" : "right"}`} aria-hidden="true"
        width="1em" height="1em" viewBox="0 0 48 48" fill="none" stroke="currentColor" strokeWidth={4}>
        <path d={step < 0 ? "M32 8.4 16.444 23.956 32 39.513" : "m16 39.513 15.556-15.557L16 8.4"}/>
      </svg>
    </button>;
  }
  return <div {...attrs} ref={root} dir={direction} className={classes}
    style={panel && panelWidth !== undefined ? {width:positiveLength(panelWidth, ""), ...style} : style}>
    <div className="c-calendar-header">
      <div className="c-calendar-header-left">
        {navigate(-1)}
        <div className="c-calendar-header-value">{renderHeader ? renderHeader({year:page.year(), month:page.month()+1})
          : page.format(t(mode === "year" ? "calendar.formatYear" : "calendar.formatMonth"))}</div>
        {navigate(1)}
        <Button size="sm" disabled={!allowSelect} onClick={() => select(dayjs())}>{t("datePicker.today")}</Button>
      </div>
      <div className="c-calendar-header-right"><RadioGroup value={mode} size="sm" variant="enclosed"
        options={modes.map(item => ({value:item,label:t(`datePicker.view.${item}`)}))}
        onChange={next => {
          if (next !== "month" && next !== "year") return;
          if (controlledMode === undefined) setLocalMode(next);
          onModeChange?.(next);
        }}/></div>
    </div>
    <div className="c-calendar-body"><View {...{page,value:selected,panel,isWeek,dayStartOfWeek,renderCell,cellProps}}/></div>
    {panel && panelTodayBtn && <div className="c-calendar-footer-btn-wrapper">
      <button type="button" disabled={!allowSelect} onClick={() => select(dayjs())}>{t("calendar.today")}</button>
    </div>}
  </div>;
});

export const Calendar = withPropsDefaults<CalendarProps, CalendarInstance>(CalendarControl, calendarProps);
