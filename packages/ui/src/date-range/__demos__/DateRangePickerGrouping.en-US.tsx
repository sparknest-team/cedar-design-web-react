import { useState } from "react";

type CalendarDay = string | number | Date | null | undefined;
type CalendarSelection = CalendarDay | CalendarDay[];

export default function DateRangePickerGrouping() {
  const [grouping, setGrouping] = useState<"endpoint" | "part">("part");
  const [withTime, setWithTime] = useState(false);
  const [dates, setDates] = useState<CalendarSelection>(["2026-12-02", "2026-12-05"]);
  const [times, setTimes] = useState<CalendarSelection>(["2026-12-02 09:00:00", "2026-12-05 18:00:00"]);

  return (
    <div style={{ display: "grid", justifyItems: "start", gap: 12, maxWidth: "100%" }}>
      <div>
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
      <CCheckbox checked={withTime} onValueChange={(checked) => setWithTime(checked === true)}>
        Include time
      </CCheckbox>
      {withTime ? (
        <CDateRangePicker
          key="time-panel"
          value={times}
          onValueChange={setTimes}
          rangeGrouping={grouping}
          showTime
        />
      ) : (
        <CDateRangePicker
          key="date-panel"
          value={dates}
          onValueChange={setDates}
          rangeGrouping={grouping}
        />
      )}
    </div>
  );
}
