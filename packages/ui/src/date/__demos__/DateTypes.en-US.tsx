import { useState } from "react";

type CalendarDay = string | number | Date | null | undefined;
type CalendarSelection = CalendarDay | CalendarDay[];

export default function DateTypes() {
  const [date, setDate] = useState<CalendarSelection>();
  const [week, setWeek] = useState<CalendarSelection>();
  const [month, setMonth] = useState<CalendarSelection>();
  const [year, setYear] = useState<CalendarSelection>();
  const [quarter, setQuarter] = useState<CalendarSelection>();

  return (
    <CSpace direction="column" style={{ width: "100%" }}>
      <CDate aria-label="Select date" value={date} onChange={setDate} style={{ width: 200 }} clearable />
      <CDate aria-label="Select week" type="week" value={week} onChange={setWeek} style={{ width: 200 }} clearable />
      <CDate aria-label="Select month" type="month" value={month} onChange={setMonth} style={{ width: 200 }} clearable />
      <CDate aria-label="Select year" type="year" value={year} onChange={setYear} style={{ width: 200 }} clearable />
      <CDate aria-label="Select quarter" type="quarter" value={quarter} onChange={setQuarter} style={{ width: 200 }} clearable />
    </CSpace>
  );
}
