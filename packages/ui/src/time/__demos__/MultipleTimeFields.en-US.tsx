import { useState } from "react";

type TimeValue = string | number | Date | null | undefined;
type TimeRangeValue = (string | number | Date | undefined)[] | null | undefined;

export default function MultipleTimeFields() {
  const [lastEvent, setLastEvent] = useState("—");
  const [readOnly, setReadOnly] = useState(false);
  const [start, setStart] = useState<TimeValue>("09:00:00");
  const [end, setEnd] = useState<TimeValue>("18:00:00");
  const [range, setRange] = useState<TimeRangeValue>(["09:00:00", "18:00:00"]);

  return (
    <CSpace direction="column" size={12} style={{ width: "100%" }}>
      <CCheckbox checked={readOnly} onValueChange={(next) => setReadOnly(next === true)}>
        Read-only fields stay focusable without opening the panel
      </CCheckbox>
      <CInput aria-label="Notes" placeholder="Pressing Enter here will not open a time panel" style={{ maxWidth: 360 }} />
      <small aria-live="polite">{lastEvent}</small>
      <div aria-live="polite">
        <div>Start model: {start === undefined ? "undefined" : String(start)}</div>
        <div>End model: {end === undefined ? "undefined" : String(end)}</div>
        <div>Range model: {range === undefined ? "undefined" : JSON.stringify(range)}</div>
      </div>
      <p>Open the fields in turn. Switching fields closes the previous panel without committing an unconfirmed draft.</p>
      <CTime
        value={start}
        onValueChange={setStart}
        readOnly={readOnly}
        editMode="direct"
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
        editMode="direct"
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
        editMode="direct"
        format="HH:mm:ss"
        placeholder={["Range start", "Range end"]}
        onFocus={() => setLastEvent("range: focus")}
        onBlur={() => setLastEvent("range: blur")}
        style={{ width: "100%", maxWidth: 360 }}
      />
    </CSpace>
  );
}
