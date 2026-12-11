import { useId, useState } from "react";

type CalendarDay = string | number | Date | null | undefined;
type CalendarSelection = CalendarDay | CalendarDay[];

export default function CustomDateRangeTrigger() {
  const id = useId();
  const [value, setValue] = useState<CalendarSelection>(["2026-12-10", "2026-12-15"]);

  return <div>
    <label htmlFor={id}>配送日期</label>
    <CDateRange id={id} aria-label="配送日期" editMode="direct" rangeGrouping="endpoint"
      value={value} onValueChange={setValue} valueFormat="YYYY-MM-DD" format="YYYY-MM-DD"
      separator=" 至 " renderTrigger={({text, open, buttonProps}) =>
        <button {...buttonProps}>
          <strong>{text}</strong> <span aria-hidden="true">{open ? "▴" : "▾"}</span>
        </button>
      } />
  </div>;
}
