import { useState } from "react";
import type { TimeRangeModelValue } from "@cedar-design/ui-react/time-range";

export default function TimeBounds() {
  const [value, setValue] = useState<TimeRangeModelValue>(["10:30:38", "10:31:02"]);
  const [narrow, setNarrow] = useState(false);
  const min = narrow ? "10:30:40" : "10:30:38";

  return (
    <CSpace direction="column" size={12} style={{ width: "100%" }}>
      <p>Inclusive bounds: 10:30:38–10:31:02. Tightening the bounds keeps the existing value. Out-of-range values cannot be confirmed.</p>
      <CCheckbox checked={narrow} onValueChange={(next) => setNarrow(next === true)}>
        Set minimum to 10:30:40
      </CCheckbox>
      <CTimeRange
        value={value}
        onValueChange={setValue}
        format="HH:mm:ss"
        min={min}
        max="10:31:02"
      />
      <CTimeRangePicker
        value={Array.isArray(value) ? value : undefined}
        onValueChange={setValue}
        format="HH:mm:ss"
        min={min}
        max="10:31:02"
      />
      <span>{value === undefined ? "undefined" : JSON.stringify(value)}</span>
    </CSpace>
  );
}
