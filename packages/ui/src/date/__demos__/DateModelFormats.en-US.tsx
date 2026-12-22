import { useState } from "react";

type CalendarDay = string | number | Date | null | undefined;
type CalendarSelection = CalendarDay | CalendarDay[];

export default function DateModelFormats() {
  const [timestamp, setTimestamp] = useState<CalendarSelection>(() => new Date(2026, 8, 15).getTime());
  const [objectValue, setObjectValue] = useState<CalendarSelection>(() => new Date(2026, 8, 16));

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
      <CDate
        aria-label="Timestamp"
        value={timestamp}
        onValueChange={setTimestamp}
        valueFormat="timestamp"
        format="DD/MM/YYYY"
      />
      <p style={{ margin: 0 }}>Timestamp: {String(timestamp ?? "")}</p>
      <CDate
        aria-label="Date object"
        value={objectValue}
        onValueChange={setObjectValue}
        valueFormat="Date"
        format="MMM D, YYYY"
      />
      <p style={{ margin: 0 }}>Date object: {String(objectValue ?? "")}</p>
    </div>
  );
}
