import { useState } from "react";

type CalendarDay = string | number | Date | null | undefined;
type CalendarSelection = CalendarDay | CalendarDay[];

export default function DatePeriodText() {
  const [week, setWeek] = useState<CalendarSelection>("2020-12-28");
  const [quarter, setQuarter] = useState<CalendarSelection>("2025-04");
  const [range, setRange] = useState<CalendarSelection>(["2020-12-28", "2021-01-04"]);

  return (
    <CSpace direction="column" size={12}>
      <p>周一起始，可手输 2020-53周，提交为该周起始日。</p>
      <CDate aria-label="周手输" type="week" value={week} onValueChange={setWeek} datePickerProps={{ dayStartOfWeek: 1 }} />
      <p>周模型：{String(week ?? "")}</p>
      <CDate aria-label="季度手输" type="quarter" value={quarter} onValueChange={setQuarter} />
      <p>输入 2025-Q2，模型为季度首月：{String(quarter ?? "")}</p>
      <CDateRange type="week" dayStartOfWeek={1} value={range} onValueChange={setRange} placeholder={["开始周", "结束周"]} />
      <p>周范围不自动交换手输端点：{JSON.stringify(range)}</p>
    </CSpace>
  );
}
