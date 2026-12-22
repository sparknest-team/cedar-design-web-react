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
      <CDate aria-label="选择日期" value={date} onValueChange={setDate} style={{ width: 200 }} clearable />
      <CDate aria-label="选择周" type="week" value={week} onValueChange={setWeek} style={{ width: 200 }} clearable />
      <CDate aria-label="选择月份" type="month" value={month} onValueChange={setMonth} style={{ width: 200 }} clearable />
      <CDate aria-label="选择年份" type="year" value={year} onValueChange={setYear} style={{ width: 200 }} clearable />
      <CDate aria-label="选择季度" type="quarter" value={quarter} onValueChange={setQuarter} style={{ width: 200 }} clearable />
    </CSpace>
  );
}
