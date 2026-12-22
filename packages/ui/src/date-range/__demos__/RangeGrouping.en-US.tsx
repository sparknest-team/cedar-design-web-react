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
        aria-label="Range grouping"
        value={grouping}
        options={[
          { label: "By endpoint", value: "endpoint" },
          { label: "Select in sequence", value: "part" },
        ]}
        onValueChange={(next) => setGrouping(next === "endpoint" ? "endpoint" : "part")}
      />
      <CCheckbox checked={withTime} onValueChange={(checked) => setWithTime(checked === true)}>
        Include time
      </CCheckbox>
      {withTime ? (
        <CDateRange
          key="time-field"
          aria-label="Date-time range"
          value={datesWithTime}
          onValueChange={setDatesWithTime}
          rangeGrouping={grouping}
          showTime
        />
      ) : (
        <CDateRange
          key="date-field"
          aria-label="Date range"
          value={dates}
          onValueChange={setDates}
          rangeGrouping={grouping}
        />
      )}
    </div>
  );
}
