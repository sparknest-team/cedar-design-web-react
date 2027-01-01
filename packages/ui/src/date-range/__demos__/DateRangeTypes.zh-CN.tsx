import { useState } from "react";

type CalendarDay = string | number | Date | null | undefined;
type CalendarSelection = CalendarDay | CalendarDay[];

export default function DateRangeTypes() {
  const [dateRange, setDateRange] = useState<CalendarSelection>();
  const [weekRange, setWeekRange] = useState<CalendarSelection>();
  const [monthRange, setMonthRange] = useState<CalendarSelection>();
  const [yearRange, setYearRange] = useState<CalendarSelection>();
  const [quarterRange, setQuarterRange] = useState<CalendarSelection>();

  return (
    <CSpace direction="column" style={{ width: "100%" }}>
      <CDateRange aria-label="选择日期范围" value={dateRange} onChange={setDateRange} style={{ width: 300 }} clearable />
      <CDateRange aria-label="选择周范围" type="week" value={weekRange} onChange={setWeekRange} style={{ width: 300 }} clearable />
      <CDateRange aria-label="选择月份范围" type="month" value={monthRange} onChange={setMonthRange} style={{ width: 300 }} clearable />
      <CDateRange aria-label="选择年份范围" type="year" value={yearRange} onChange={setYearRange} style={{ width: 300 }} clearable />
      <CDateRange aria-label="选择季度范围" type="quarter" value={quarterRange} onChange={setQuarterRange} style={{ width: 300 }} clearable />
    </CSpace>
  );
}
