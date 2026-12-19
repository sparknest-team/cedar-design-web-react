import { useState } from "react";

type CalendarDay = string | number | Date | null | undefined;
type CalendarSelection = CalendarDay | CalendarDay[];

export default function DateQuarter() {
  const [value, setValue] = useState<CalendarSelection>();

  return <CDate aria-label="Select quarter" type="quarter" value={value} onValueChange={setValue} style={{ width: 200 }} clearable />;
}
