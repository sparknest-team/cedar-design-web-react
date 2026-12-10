import { useState } from "react";

type CalendarDay = string | number | Date | null | undefined;
type CalendarSelection = CalendarDay | CalendarDay[];

export default function DateRangePickerQuarter() {
  const [grouping, setGrouping] = useState<"endpoint" | "part">("part");
  const [quarters, setQuarters] = useState<CalendarSelection>(["2026-01", "2026-07"]);

  return (
    <div style={{ display: "grid", justifyItems: "start", gap: 12, maxWidth: "100%" }}>
      <div>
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
          依次选起止
        </CButton>
      </div>
      <CDateRangePicker
        disableConfirm={false}
        value={quarters}
        onValueChange={setQuarters}
        type="quarter"
        rangeGrouping={grouping}
        renderExtra={() => <small>报表按自然季度汇总。</small>}
      />
    </div>
  );
}
