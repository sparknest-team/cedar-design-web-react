import { useState } from "react";
import type { TimeModelValue } from "@cedar-design/ui-react/time";

export default function FormatModel() {
  const [value, setValue] = useState<TimeModelValue>(() => new Date(2026, 8, 23, 13, 5, 9));
  const [timestamp, setTimestamp] = useState<TimeModelValue>(() => new Date(2026, 8, 23, 13, 5, 9).getTime());
  const [literal, setLiteral] = useState<TimeModelValue>("Time 09:30");

  return (
    <CSpace direction="column" style={{ width: "100%" }}>
      <p>Date and timestamps display in local time. Selecting returns a formatted string.</p>
      <CTime aria-label="Date object" value={value} onValueChange={setValue} format="hh:mm A" style={{ width: "100%", maxWidth: 360 }} />
      <span>Current model: {String(value ?? "")}</span>
      <CTime aria-label="Millisecond timestamp" value={timestamp} onValueChange={setTimestamp} format="HH:mm:ss" style={{ width: "100%", maxWidth: 360 }} />
      <span>Timestamp model: {String(timestamp ?? "")}</span>
      <CTime aria-label="Literal format" value={literal} onValueChange={setLiteral} format="[Time] HH:mm" style={{ width: "100%", maxWidth: 360 }} />
      <span>Literal format: {String(literal ?? "")}</span>
    </CSpace>
  );
}
