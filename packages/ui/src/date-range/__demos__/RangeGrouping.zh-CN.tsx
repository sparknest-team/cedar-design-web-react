import { useState } from "react";

type CalendarDay = string | number | Date | null | undefined;
type CalendarSelection = CalendarDay | CalendarDay[];

export default function RangeGrouping() {
  const [grouping, setGrouping] = useState<"endpoint" | "part">("part");
  const [withTime, setWithTime] = useState(false);
  const [dates, setDates] = useState<CalendarSelection>(["2026-12-02", "2026-12-05"]);
  const [datesWithTime, setDatesWithTime] = useState<CalendarSelection>([
    "2026-12-02 09:00:00",
    "2026-12-05 18:00:00",
  ]);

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
      <CCheckbox checked={withTime} onValueChange={(checked) => setWithTime(checked === true)}>
        包含时间
      </CCheckbox>
      {withTime ? (
        <CDateRange
          key="time-field"
          aria-label="日期时间范围"
          value={datesWithTime}
          onValueChange={setDatesWithTime}
          rangeGrouping={grouping}
          showTime
        />
      ) : (
        <CDateRange
          key="date-field"
          aria-label="日期范围"
          value={dates}
          onValueChange={setDates}
          rangeGrouping={grouping}
        />
      )}
    </div>
  );
}
