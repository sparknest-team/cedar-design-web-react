import dayjs from "dayjs";
import type { ComponentProps } from "react";
import { useI18n } from "../locale/runtime";
import { calendarDefault } from "../locale/defaults/calendar";
import { CalendarMonth } from "./CalendarMonth";

const months = ["January", "February", "March", "April", "May", "June",
  "July", "August", "September", "October", "November", "December"];

export function CalendarYear({page, panel, ...props}: Omit<ComponentProps<typeof CalendarMonth>, "yearView">) {
  const { t } = useI18n(calendarDefault);
  const columns = panel ? 3 : 4;
  const start = page.startOf("year");
  const today = dayjs();
  return <div className="c-calendar-year">
    {Array.from({length: 12 / columns}, (_, row) =>
      <div className="c-calendar-year-row" key={row}>
        {months.slice(row * columns, (row + 1) * columns).map((name, index) => {
          const time = start.month(row * columns + index);
          const classes = ["c-calendar-cell", "c-calendar-cell-in-view"];
          if (time.isSame(props.value, "month")) classes.push("c-calendar-cell-selected");
          if (time.isSame(today, panel ? "month" : "day")) classes.push("c-calendar-cell-today");
          return <div className={classes.join(" ")} key={name}>
            {panel ? <div className="c-calendar-date" {...props.cellProps(time, true)}>
              <div className="c-calendar-date-value">{t(`calendar.month.short.${name}`)}</div>
            </div> : <div className="c-calendar-month-with-days">
              <div className="c-calendar-month-title">{t(`calendar.month.long.${name}`)}</div>
              <CalendarMonth {...props} page={time} yearView/>
            </div>}
          </div>;
        })}
      </div>)}
  </div>;
}
