import { useState } from "react";

type CalendarDay = string | number | Date | null | undefined;
type CalendarSelection = CalendarDay | CalendarDay[];

export default function QuarterRange() {
  const [grouping, setGrouping] = useState<"part" | "endpoint">("part");
  const [quarters, setQuarters] = useState<CalendarSelection>(["2026-01", "2026-07"]);

  return (
    <div style={{ display: "grid", justifyItems: "start", gap: 12, maxWidth: "100%" }}>
      <div role="group" aria-label="分组方式">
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
      <CDateRange
        aria-label="季度范围字段"
        type="quarter"
        rangeGrouping={grouping}
        value={quarters}
        onValueChange={setQuarters}
        editMode="direct"
        placeholder={["开始季度", "结束季度"]}
      />
      <p style={{ margin: 0 }}>已提交值 <output>{JSON.stringify(quarters)}</output></p>
    </div>
  );
}
