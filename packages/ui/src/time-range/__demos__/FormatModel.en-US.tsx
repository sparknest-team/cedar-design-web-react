import { useState } from "react";
import type { TimeRangeModelValue } from "@cedar-design/ui-react/time-range";

export default function FormatModel() {
  const [range, setRange] = useState<TimeRangeModelValue>(() => [
    new Date(2026, 8, 23, 23, 30),
    new Date(2026, 8, 24, 0, 30).getTime(),
  ]);
  const [literal, setLiteral] = useState<TimeRangeModelValue>(["Time 09:30", "Time 18:00"]);

  return (
    <CSpace direction="column" style={{ width: "100%" }}>
      <p>Date objects and timestamps display in local time; confirming a selection returns formatted strings.</p>
      <CTimeRange
        value={range}
        onValueChange={setRange}
        editMode="direct"
        inputEditable
        format="hh:mm A"
        rangeGrouping="endpoint"
        showNextDay
        placeholder={["Start time", "End time"]}
        style={{ width: "100%", maxWidth: 360 }}
      />
      <span>Current model: <output>{range?.map((value) => (value instanceof Date ? value.toLocaleTimeString("en-US") : value)).join(" / ")}</output></span>
      <CTimeRange
        value={literal}
        onValueChange={setLiteral}
        editMode="direct"
        inputEditable
        format="[Time] HH:mm"
        placeholder={["Start time with literal text", "End time with literal text"]}
        style={{ width: "100%", maxWidth: 360 }}
      />
      <span>Literal format: <output>{literal?.join(" / ")}</output></span>
    </CSpace>
  );
}
