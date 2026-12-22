import { useState } from "react";
import type { TimeModelValue } from "@cedar-design/ui-react/time";

export default function TimeStateLab() {
  const [disabled, setDisabled] = useState(false);
  const [readOnly, setReadOnly] = useState(false);
  const [value, setValue] = useState<TimeModelValue>("09:30");

  return (
    <CSpace direction="column" size={16}>
      <CSpace wrap>
        <CCheckbox checked={disabled} onValueChange={(next) => setDisabled(next === true)}>disabled</CCheckbox>
        <CCheckbox checked={readOnly} onValueChange={(next) => setReadOnly(next === true)}>readonly</CCheckbox>
      </CSpace>
      <CTime
        aria-label="Select time"
        value={value}
        onValueChange={setValue}
        format="HH:mm"
        disabled={disabled}
        readOnly={readOnly}
      />
    </CSpace>
  );
}
