import { useState } from "react";
import type { TimeRangeModelValue } from "@cedar-design/ui-react/time-range";

export default function TimeRangeStateLab() {
  const [disabled, setDisabled] = useState(false);
  const [readOnly, setReadOnly] = useState(false);
  const [value, setValue] = useState<TimeRangeModelValue>(["09:30", "18:00"]);

  return (
    <CSpace direction="column" size={16}>
      <CSpace wrap>
        <CCheckbox checked={disabled} onChange={(next) => setDisabled(next === true)}>disabled</CCheckbox>
        <CCheckbox checked={readOnly} onChange={(next) => setReadOnly(next === true)}>readonly</CCheckbox>
      </CSpace>
      <CTimeRange
        value={value}
        onChange={setValue}
        format="HH:mm"
        disabled={disabled}
        readOnly={readOnly}
      />
    </CSpace>
  );
}
