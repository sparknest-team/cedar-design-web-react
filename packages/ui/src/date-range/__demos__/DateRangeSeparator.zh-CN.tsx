import { useState } from "react";

type CalendarDay = string | number | Date | null | undefined;
type CalendarSelection = CalendarDay | CalendarDay[];

export default function DateRangeSeparator() {
  const [range, setRange] = useState<CalendarSelection>();

  return (
    <CDateRange
      aria-label="选择日期范围"
      value={range}
      onValueChange={setRange}
      style={{ width: 300 }}
      separator=" 至 "
      placeholder={["开始日期", "结束日期"]}
      clearable
    />
  );
}
