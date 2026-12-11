import { useState } from "react";

type CalendarDay = string | number | Date | null | undefined;
type CalendarSelection = CalendarDay | CalendarDay[];

export default function DateStringValues() {
  const [date, setDate] = useState<CalendarSelection>("2026-09-10");
  const [month, setMonth] = useState<CalendarSelection>("2026-09");
  const [range, setRange] = useState<CalendarSelection>(["09-10", "10-10"]);

  return (
    <CSpace direction="column" size={12}>
      <CDate aria-label="Date string" value={date} onValueChange={setDate} format="YYYY-MM-DD" valueFormat="YYYY-MM-DD" />
      <p>String: {JSON.stringify(date)}</p>
      <CDate aria-label="Month string" type="month" value={month} onValueChange={setMonth} format="YYYY-MM" valueFormat="YYYY-MM" />
      <p>Month string: {JSON.stringify(month)}</p>
      <CDateRange value={range} onValueChange={setRange} format="MM-DD" valueFormat="MM-DD" placeholder={["Start month-day", "End month-day"]} />
      <p>Month/day array: {JSON.stringify(range)}</p>
    </CSpace>
  );
}
