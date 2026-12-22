import { useState } from "react";

type CalendarDay = string | number | Date | null | undefined;
type CalendarSelection = CalendarDay | CalendarDay[];

export default function DateRangeLimits() {
  const [value, setValue] = useState<CalendarSelection>(["2026/09/10", "2026/09/15"]);
  const disabledDate = (date: Date, side: "start" | "end") => side === "end" && date.getDay() === 0;

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
      <CDateRange
        aria-label="日期范围限制"
        value={value}
        onValueChange={setValue}
        valueFormat="YYYY/MM/DD"
        format="DD-MM-YYYY"
        min="2026/09/01"
        max="2026/09/30"
        disabledDate={disabledDate}
      />
      <p style={{ margin: 0 }}>仅可选九月，结束日期不能是周日。请选齐两个端点；确认提交，Escape 取消草稿。</p>
      <output>{JSON.stringify(value)}</output>
    </div>
  );
}
