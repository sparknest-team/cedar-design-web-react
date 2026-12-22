import { useState } from "react";
import type { TimeRangeModelValue } from "@cedar-design/ui-react/time-range";

const step = { hour: 1, minute: 15, second: 10 };

export default function TimeRangeSteps() {
  const [use12Hours, setUse12Hours] = useState(false);
  const [value, setValue] = useState<TimeRangeModelValue>(["09:30:00", "17:00:00"]);

  return (
    <CSpace direction="column" size={12} style={{ width: "100%" }}>
      <p>Hour step 1, Minute step 15, Second step 10.</p>
      <CCheckbox checked={use12Hours} onValueChange={(next) => setUse12Hours(next === true)}>
        12 hour panel. The model remains HH:mm:ss
      </CCheckbox>
      <CTimeRange
        value={value}
        onValueChange={setValue}
        format="HH:mm:ss"
        use12Hours={use12Hours}
        step={step}
        style={{ width: "100%", maxWidth: 360 }}
      />
      <span>{value === undefined ? "undefined" : JSON.stringify(value)}</span>
    </CSpace>
  );
}
