import { useState } from "react";

type CalendarDay = string | number | Date | null | undefined;
type CalendarSelection = CalendarDay | CalendarDay[];

export default function DateStringValues() {
  const [date, setDate] = useState<CalendarSelection>("2026-09-10");
  const [month, setMonth] = useState<CalendarSelection>("2026-09");
  const [range, setRange] = useState<CalendarSelection>(["09-10", "10-10"]);

  return (
    <CSpace direction="column">
      <CDate aria-label="Date string" value={date} onChange={setDate} format="YYYY-MM-DD" valueFormat="YYYY-MM-DD" />
      <p>String: {JSON.stringify(date)}</p>
      <CDate aria-label="Month string" type="month" value={month} onChange={setMonth} format="YYYY-MM" valueFormat="YYYY-MM" />
      <p>Month string: {JSON.stringify(month)}</p>
      <CDateRange value={range} onChange={setRange} format="MM-DD" valueFormat="MM-DD" />
      <p>Month/day array: {JSON.stringify(range)}</p>
    </CSpace>
  );
}
