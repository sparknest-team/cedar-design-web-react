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
      <CDateRange aria-label="Select date range" value={dateRange} onValueChange={setDateRange} style={{ width: 300 }} clearable />
      <CDateRange aria-label="Select week range" type="week" value={weekRange} onValueChange={setWeekRange} style={{ width: 300 }} clearable />
      <CDateRange aria-label="Select month range" type="month" value={monthRange} onValueChange={setMonthRange} style={{ width: 300 }} clearable />
      <CDateRange aria-label="Select year range" type="year" value={yearRange} onValueChange={setYearRange} style={{ width: 300 }} clearable />
      <CDateRange aria-label="Select quarter range" type="quarter" value={quarterRange} onValueChange={setQuarterRange} style={{ width: 300 }} clearable />
    </CSpace>
  );
}
