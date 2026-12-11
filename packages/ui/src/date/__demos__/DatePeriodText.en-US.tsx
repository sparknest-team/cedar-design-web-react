import { useState } from "react";

type CalendarDay = string | number | Date | null | undefined;
type CalendarSelection = CalendarDay | CalendarDay[];

export default function DatePeriodText() {
  const [week, setWeek] = useState<CalendarSelection>("2020-12-28");
  const [quarter, setQuarter] = useState<CalendarSelection>("2025-04");
  const [range, setRange] = useState<CalendarSelection>(["2020-12-28", "2021-01-04"]);

  return (
    <CSpace direction="column" size={12}>
      <p>Weeks begin on Monday. Enter a week with an English ordinal to submit its first day.</p>
      <CDate aria-label="Week entry" type="week" value={week} onValueChange={setWeek} datePickerProps={{ dayStartOfWeek: 1 }} />
      <p>Week: {String(week ?? "")}</p>
      <CDate aria-label="Quarter entry" type="quarter" value={quarter} onValueChange={setQuarter} />
      <p>Enter 2025-Q2 to select the first month of the quarter: {String(quarter ?? "")}</p>
      <CDateRange type="week" dayStartOfWeek={1} value={range} onValueChange={setRange} placeholder={["Start week", "End week"]} />
      <p>Week range in the order entered: {JSON.stringify(range)}</p>
    </CSpace>
  );
}
