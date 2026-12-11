import { useState } from "react";

type TimeValue = string | number | Date | null | undefined;

export default function TimeFormats() {
  const [date, setDate] = useState<TimeValue>(() => new Date(2026, 8, 23, 13, 5, 9));
  const [timestamp, setTimestamp] = useState<TimeValue>(() => new Date(2026, 8, 23, 13, 5, 9).getTime());
  const [literal, setLiteral] = useState<TimeValue>("Time 09:30");

  return (
    <CSpace direction="column" style={{ width: "100%" }}>
      <p>Date objects and timestamps display in local time; confirming a selection returns a formatted string.</p>
      <CTime aria-label="Date object" value={date} onValueChange={setDate}
        editMode="direct" inputEditable format="hh:mm A" style={{ width: "100%", maxWidth: 360 }} />
      <span>Current model: <output aria-label="Date object">{date instanceof Date ? date.toLocaleTimeString("en-US") : String(date ?? "")}</output></span>
      <CTime aria-label="Millisecond timestamp" value={timestamp} onValueChange={setTimestamp}
        editMode="direct" inputEditable format="HH:mm:ss" style={{ width: "100%", maxWidth: 360 }} />
      <span>Timestamp model: <output aria-label="Millisecond timestamp">{String(timestamp ?? "")}</output></span>
      <CTime aria-label="Time with literal text" value={literal} onValueChange={setLiteral}
        editMode="direct" inputEditable format="[Time] HH:mm" style={{ width: "100%", maxWidth: 360 }} />
      <span>Literal format: <output aria-label="Time with literal text">{String(literal ?? "")}</output></span>
    </CSpace>
  );
}
