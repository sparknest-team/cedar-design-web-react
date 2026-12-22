import { useState } from "react";
import type { TimeRangeModelValue } from "@cedar-design/ui-react/time-range";

export default function TimeBounds() {
  const [value, setValue] = useState<TimeRangeModelValue>(["10:30:38", "10:31:02"]);
  const [narrow, setNarrow] = useState(false);
  const min = narrow ? "10:30:40" : "10:30:38";

  return (
    <CSpace direction="column" size={12} style={{ width: "100%" }}>
      <p>包含边界：10:30:38–10:31:02。收紧边界不会改写已有模型，但越界值无法确认。</p>
      <CCheckbox checked={narrow} onValueChange={(next) => setNarrow(next === true)}>
        将下限调整为 10:30:40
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
