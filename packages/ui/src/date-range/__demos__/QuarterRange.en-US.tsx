import { useState } from "react";

type CalendarDay = string | number | Date | null | undefined;
type CalendarSelection = CalendarDay | CalendarDay[];

export default function QuarterRange() {
  const [grouping, setGrouping] = useState<"part" | "endpoint">("part");
  const [quarters, setQuarters] = useState<CalendarSelection>(["2026-01", "2026-07"]);

  return (
    <div style={{ display: "grid", justifyItems: "start", gap: 12, maxWidth: "100%" }}>
      <div role="group" aria-label="Grouping">
        <CButton
          size="sm"
          variant={grouping === "endpoint" ? "tonal" : "text"}
          aria-pressed={grouping === "endpoint"}
          onClick={() => setGrouping("endpoint")}
        >
          By endpoint
        </CButton>
        <CButton
          size="sm"
          variant={grouping === "part" ? "tonal" : "text"}
          aria-pressed={grouping === "part"}
          onClick={() => setGrouping("part")}
        >
          Select in sequence
        </CButton>
      </div>
      <CDateRange
        aria-label="Quarter range field"
        type="quarter"
        rangeGrouping={grouping}
        value={quarters}
        onValueChange={setQuarters}
        editMode="direct"
        placeholder={["Start quarter", "End quarter"]}
      />
      <p style={{ margin: 0 }}>Committed value <output>{JSON.stringify(quarters)}</output></p>
    </div>
  );
}
