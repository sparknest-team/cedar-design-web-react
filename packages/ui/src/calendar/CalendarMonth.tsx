import dayjs, { type Dayjs } from "dayjs";
import weekOfYear from "dayjs/plugin/weekOfYear.js";
import type { HTMLAttributes, ReactNode } from "react";
import { useI18n } from "../locale/runtime";
import { calendarDefault } from "../locale/defaults/calendar";

dayjs.extend(weekOfYear);

const weekdays = ["sunday", "monday", "tuesday", "wednesday", "thursday", "friday", "saturday"];

interface MonthProps {
  page: Dayjs;
  value: Dayjs;
  panel?: boolean;
  yearView?: boolean;
  isWeek?: boolean;
  dayStartOfWeek?: 0 | 1;
  cellProps: (time: Dayjs, current: boolean) => HTMLAttributes<HTMLDivElement>;
  renderCell?: (date: { year: number; month: number; date: number }) => ReactNode;
}

export function CalendarMonth({
  page, value, panel, yearView, isWeek, dayStartOfWeek = 0, renderCell, cellProps,
}: MonthProps) {
  const { t } = useI18n(calendarDefault);
  const start = page.startOf("month");
  const first = start.subtract((start.day() - dayStartOfWeek + 7) % 7, "day");
  const headings = [...weekdays.slice(dayStartOfWeek), ...weekdays.slice(0, dayStartOfWeek)];
  if (isWeek) headings.unshift("self");
  const today = dayjs();
  return <div className={yearView ? "c-calendar-month-cell" : "c-calendar-month"}>
    <div className="c-calendar-week-list">{headings.map(key =>
      <div key={key} className="c-calendar-week-list-item">
        {t(`calendar.week.${panel || yearView ? "short" : "long"}.${key}`)}
      </div>)}</div>
    <div className="c-calendar-month-cell-body">{Array.from({ length: 6 }, (_, rowIndex) => {
      const row = first.add(rowIndex * 7, "day");
      const days = Array.from({ length: 7 }, (_, i) => row.add(i, "day"));
      const selectedWeek = value.week() === row.week() && days.some(time => time.isSame(value, "month"));
      return <div key={rowIndex} className={isWeek ? "c-calendar-month-row c-calendar-row-week" : "c-calendar-month-row"}>
        {isWeek && <div className={`c-calendar-cell c-calendar-cell-week${selectedWeek ? " c-calendar-cell-selected-week c-calendar-cell-in-range" : ""}`}>
          <div className="c-calendar-date"><div className="c-calendar-date-value">{row.week()}</div></div>
        </div>}
        {days.map(time => {
          const current = time.isSame(page, "month");
          const classes = ["c-calendar-cell"];
          if (current) classes.push("c-calendar-cell-in-view");
          if (time.isSame(today, "day")) classes.push("c-calendar-cell-today");
          if (time.isSame(value, "day")) classes.push("c-calendar-cell-selected");
          const {onClick, ...keyboard} = cellProps(time, current);
          return <div key={time.date()} className={classes.join(" ")} onClick={isWeek ? onClick : undefined}>
            <div className="c-calendar-date" {...keyboard} onClick={isWeek ? undefined : onClick}>
              <div className="c-calendar-date-value">{panel ? time.date() : <div className="c-calendar-date-circle">{time.date()}</div>}</div>
              {renderCell?.({year: time.year(), month: time.month() + 1, date: time.date()})}
            </div>
          </div>;
        })}
      </div>;
    })}</div>
  </div>;
}
