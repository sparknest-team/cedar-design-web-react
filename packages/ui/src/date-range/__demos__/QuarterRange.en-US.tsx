import { useState } from "react";

type CalendarDay = string | number | Date | null | undefined;
type CalendarSelection = CalendarDay | CalendarDay[];

export default function QuarterRange() {
  const [grouping, setGrouping] = useState<"endpoint" | "part">("part");
  const [quarters, setQuarters] = useState<CalendarSelection>(["2026-01", "2026-07"]);

  return (
    <div style={{ display: "grid", justifyItems: "start", gap: 12, maxWidth: "100%" }}>
      <CRadioGroup
        variant="enclosed"
        size="sm"
        aria-label="Range grouping"
        value={grouping}
        options={[
          { label: "By endpoint", value: "endpoint" },
          { label: "Select in sequence", value: "part" },
        ]}
        onValueChange={(next) => setGrouping(next === "endpoint" ? "endpoint" : "part")}
      />
      <CDateRange
        aria-label="Quarter range"
        type="quarter"
        rangeGrouping={grouping}
        value={quarters}
        onValueChange={setQuarters}
      />
    </div>
  );
}
