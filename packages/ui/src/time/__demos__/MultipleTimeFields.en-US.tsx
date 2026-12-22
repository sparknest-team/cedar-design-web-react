import { useState } from "react";
import type { TimeModelValue } from "@cedar-design/ui-react/time";
import type { TimeRangeModelValue } from "@cedar-design/ui-react/time-range";

export default function MultipleTimeFields() {
  const [lastEvent, setLastEvent] = useState("—");
  const [readOnly, setReadOnly] = useState(false);
  const [start, setStart] = useState<TimeModelValue>("09:00:00");
  const [end, setEnd] = useState<TimeModelValue>("18:00:00");
  const [range, setRange] = useState<TimeRangeModelValue>(["09:00:00", "18:00:00"]);

  return (
    <CSpace direction="column" size={12} style={{ width: "100%" }}>
      <CCheckbox checked={readOnly} onValueChange={(next) => setReadOnly(next === true)}>
        Readonly fields remain focusable
      </CCheckbox>
      <CInput aria-label="Notes" placeholder="Press Enter here to keep the time panel closed" />
      <small aria-live="polite">{lastEvent}</small>
      <div aria-live="polite">
        <div>Start model: {start === undefined ? "undefined" : String(start)}</div>
        <div>End model: {end === undefined ? "undefined" : String(end)}</div>
        <div>Range model: {range === undefined ? "undefined" : JSON.stringify(range)}</div>
      </div>
      <p>Click the fields in turn. Opening a new panel closes the previous one and discards its unconfirmed draft.</p>
      <CTime
        value={start}
        onValueChange={setStart}
        readOnly={readOnly}
        aria-label="Start time"
        placeholder="Start time"
        format="HH:mm:ss"
        onFocus={() => setLastEvent("start: focus")}
        onBlur={() => setLastEvent("start: blur")}
        style={{ width: "100%", maxWidth: 360 }}
      />
      <CTime
        value={end}
        onValueChange={setEnd}
        readOnly={readOnly}
        aria-label="End time"
        placeholder="End time"
        format="HH:mm:ss"
        onFocus={() => setLastEvent("end: focus")}
        onBlur={() => setLastEvent("end: blur")}
        style={{ width: "100%", maxWidth: 360 }}
      />
      <CTimeRange
        value={range}
        onValueChange={setRange}
        readOnly={readOnly}
        format="HH:mm:ss"
        onFocus={() => setLastEvent("range: focus")}
        onBlur={() => setLastEvent("range: blur")}
        style={{ width: "100%", maxWidth: 360 }}
      />
    </CSpace>
  );
}
