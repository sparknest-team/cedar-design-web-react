import { useState } from "react";
import type { TimeRangeModelValue } from "@cedar-design/ui-react/time-range";

const initial = ["22:00", "06:00"];

export default function OvernightRange() {
  const [range, setRange] = useState<TimeRangeModelValue>(initial);
  return (
    <CSpace direction="column" size={12} style={{ maxWidth: 360 }}>
      <CTimeRange
        value={range}
        onValueChange={setRange}
        editMode="direct"
        placeholder={["Start time", "End time"]}
        format="HH:mm"
        inputEditable
        showNextDay
        clearable
      />
      <output aria-label="Overnight model">{range === undefined ? "undefined" : JSON.stringify(range)}</output>
      <CButton variant="outline" onClick={() => setRange(initial)}>Reset</CButton>
    </CSpace>
  );
}
