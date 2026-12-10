import { useState } from "react";

type CalendarDay = string | number | Date | null | undefined;
type CalendarSelection = CalendarDay | CalendarDay[];

export default function DateRangeShowTime() {
  const [grouping, setGrouping] = useState<"endpoint" | "part">("endpoint");
  const [range, setRange] = useState<CalendarSelection>();

  return (
    <div style={{ display: "grid", justifyItems: "start", gap: 12 }}>
      <div role="group" aria-label="范围分组">
        <CButton
          size="sm"
          variant={grouping === "endpoint" ? "tonal" : "text"}
          aria-pressed={grouping === "endpoint"}
          onClick={() => setGrouping("endpoint")}
        >
          按起止
        </CButton>
        <CButton
          size="sm"
          variant={grouping === "part" ? "tonal" : "text"}
          aria-pressed={grouping === "part"}
          onClick={() => setGrouping("part")}
        >
          按日期和时间
        </CButton>
      </div>
      <CDateRange
        aria-label="日期时间范围"
        value={range}
        onValueChange={setRange}
        rangeGrouping={grouping}
        style={{ width: 380, maxWidth: "100%" }}
        showTime
        format="YYYY-MM-DD HH:mm:ss"
        clearable
      />
      <p role="status" aria-label="日期时间范围的绑定值">
        {range === undefined ? "undefined" : JSON.stringify(range)}
      </p>
    </div>
  );
}
