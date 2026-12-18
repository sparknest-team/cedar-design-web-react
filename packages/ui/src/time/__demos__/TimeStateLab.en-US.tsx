import { useState } from "react";

type TimeValue = string | number | Date | null | undefined;

export default function TimeStateLab() {
  const [disabled, setDisabled] = useState(false);
  const [readOnly, setReadOnly] = useState(false);
  const [error, setError] = useState(false);
  const [value, setValue] = useState<TimeValue>("09:30");

  return (
    <CSpace direction="column" size={16}>
      <CSpace wrap>
        <CCheckbox checked={disabled} onValueChange={(next) => setDisabled(next === true)}>disabled</CCheckbox>
        <CCheckbox checked={readOnly} onValueChange={(next) => setReadOnly(next === true)}>readonly</CCheckbox>
        <CCheckbox checked={error} onValueChange={(next) => setError(next === true)}>error</CCheckbox>
      </CSpace>
      <CTime
        aria-label="Select time"
        value={value}
        onValueChange={setValue}
        format="HH:mm"
        disabled={disabled}
        readOnly={readOnly}
        status={error ? "danger" : undefined}
      />
    </CSpace>
  );
}
