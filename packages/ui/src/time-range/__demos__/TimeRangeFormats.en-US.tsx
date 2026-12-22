import { useState } from "react";
import type { TimeRangeModelValue } from "@cedar-design/ui-react/time-range";

export default function TimeRangeFormats() {
  const [range, setRange] = useState<TimeRangeModelValue>(["09:30", "18:00"]);
  const [literalRange, setLiteralRange] = useState<TimeRangeModelValue>(["Time 09:30", "Time 18:00"]);
  const [rangeSeconds, setRangeSeconds] = useState<TimeRangeModelValue>(["09:30:20", "18:00:00"]);
  const [overnight, setOvernight] = useState<TimeRangeModelValue>(["11:30:00 pm", "12:30:00 am"]);

  return (
    <div style={{ display: "grid", gap: 24, minWidth: 0, maxWidth: "100%" }}>
      <section style={{ minWidth: 0, maxWidth: "100%" }}>
        <h4 style={{ margin: "0 0 12px", fontSize: 14 }}>format</h4>
        <CSpace direction="column">
          <CTimeRange value={range} onValueChange={setRange} format="HH:mm" style={{ width: "100%", maxWidth: 360 }} clearable />
          <CTimeRange value={literalRange} onValueChange={setLiteralRange} format="[Time] HH:mm" style={{ width: "100%", maxWidth: 360 }} clearable />
          <CTimeRange value={rangeSeconds} onValueChange={setRangeSeconds} format="HH:mm:ss" style={{ width: "100%", maxWidth: 360 }} clearable />
        </CSpace>
      </section>
      <section style={{ minWidth: 0, maxWidth: "100%" }}>
        <h4 style={{ margin: "0 0 12px", fontSize: 14 }}>ampm</h4>
        <CSpace direction="column" size={12} style={{ width: "100%" }}>
          <p>Toggle each endpoint separately using AM/PM; 12 AM is midnight, 12 PM is noon.</p>
          <CTimeRange value={overnight} onValueChange={setOvernight} use12Hours showNextDay style={{ width: "100%", maxWidth: 360 }} />
          <span>Current value: {overnight === undefined ? "undefined" : JSON.stringify(overnight)}</span>
        </CSpace>
      </section>
    </div>
  );
}
