import { useState } from "react";

type CalendarDay = string | number | Date | null | undefined;
type CalendarSelection = CalendarDay | CalendarDay[];

export default function DateRangeYear() {
  const [value, setValue] = useState<CalendarSelection>();

  return <CDateRange aria-label="Select year range" type="year" value={value} onValueChange={setValue} style={{ width: 300 }} clearable />;
}
