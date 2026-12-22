import { useState } from "react";

type CalendarDay = string | number | Date | null | undefined;
type CalendarSelection = CalendarDay | CalendarDay[];

export default function DateRangeExample() {
  const [range, setRange] = useState<CalendarSelection>();

  return <CDateRange aria-label="Select date range" value={range} onValueChange={setRange} style={{ width: 300 }} clearable />;
}
