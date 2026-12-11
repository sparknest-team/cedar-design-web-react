import { type ComponentRef, useRef, useState } from "react";

type CalendarDay = string | number | Date | null | undefined;
type CalendarSelection = CalendarDay | CalendarDay[];

export default function DateRangeSelectedSummary() {
  const field = useRef<ComponentRef<typeof CDateRange>>(null);
  const [value, setValue] = useState<CalendarSelection>(["2026-12-10", "2026-12-15"]);
  const summary = Array.isArray(value) && value.length ? value.join(" 至 ") : "未选择日期";

  return (
    <CSpace align="center" wrap>
      <CDateRange ref={field} editMode="direct" rangeGrouping="endpoint" aria-label="配送日期"
        openTriggerTarget="icon" value={value} onValueChange={setValue} format="YYYY-MM-DD" valueFormat="YYYY-MM-DD"
        renderSelected={() => <strong role="status">{summary}</strong>} />
      <CButton size="sm" variant="outline" onClick={() => field.current?.focus(1)}>聚焦结束日期</CButton>
    </CSpace>
  );
}
