import { useState } from "react";
import type { TimeRangeModelValue } from "@cedar-design/ui-react/time-range";

export default function FormatModel() {
  const [value, setValue] = useState<TimeRangeModelValue>(() => [
    new Date(2026, 8, 23, 13, 5, 9),
    new Date(2026, 8, 23, 18, 30, 0).getTime(),
  ]);
  const [literal, setLiteral] = useState<TimeRangeModelValue>(["Time 09:30", "Time 18:00"]);

  return (
    <CSpace direction="column" style={{ width: "100%" }}>
      <p>Date and timestamps display in local time. Selecting returns a formatted string.</p>
      <CTimeRange
        value={value}
        onValueChange={setValue}
        format="hh:mm A"
        style={{ width: "100%", maxWidth: 360 }}
      />
      <span>Current model: {value === undefined ? "undefined" : JSON.stringify(value)}</span>
      <CTimeRange
        value={literal}
        onValueChange={setLiteral}
        format="[Time] HH:mm"
        style={{ width: "100%", maxWidth: 360 }}
      />
      <span>Literal format: {literal === undefined ? "undefined" : JSON.stringify(literal)}</span>
    </CSpace>
  );
}
