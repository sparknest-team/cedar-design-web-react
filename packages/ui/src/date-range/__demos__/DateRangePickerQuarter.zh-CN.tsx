import { useState } from "react";

type CalendarDay = string | number | Date | null | undefined;
type CalendarSelection = CalendarDay | CalendarDay[];

export default function DateRangePickerQuarter() {
  const [grouping, setGrouping] = useState<"endpoint" | "part">("part");
  const [quarters, setQuarters] = useState<CalendarSelection>(["2026-01", "2026-07"]);

  return (
    <div style={{ display: "grid", justifyItems: "start", gap: 12, maxWidth: "100%" }}>
      <CRadioGroup
        variant="enclosed"
        size="sm"
        aria-label="范围分组"
        value={grouping}
        options={[
          { label: "按起止", value: "endpoint" },
          { label: "依次选起止", value: "part" },
        ]}
        onValueChange={(next) => setGrouping(next === "endpoint" ? "endpoint" : "part")}
      />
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
