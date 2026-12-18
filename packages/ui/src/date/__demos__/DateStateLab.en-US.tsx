import { useState } from "react";

type CalendarDay = string | number | Date | null | undefined;
type CalendarSelection = CalendarDay | CalendarDay[];

export default function DateStateLab() {
  const [disabled, setDisabled] = useState(false);
  const [readOnly, setReadOnly] = useState(false);
  const [error, setError] = useState(false);
  const [value, setValue] = useState<CalendarSelection>("2026-10-23");

  return (
    <CSpace direction="column" size={16}>
      <CSpace wrap>
        <CCheckbox checked={disabled} onValueChange={(next) => setDisabled(next === true)}>disabled</CCheckbox>
        <CCheckbox checked={readOnly} onValueChange={(next) => setReadOnly(next === true)}>readonly</CCheckbox>
        <CCheckbox checked={error} onValueChange={(next) => setError(next === true)}>error</CCheckbox>
      </CSpace>
      <CDate
        aria-label="Select date"
        value={value}
        onValueChange={setValue}
        valueFormat="YYYY-MM-DD"
        disabled={disabled}
        readOnly={readOnly}
        status={error ? "danger" : undefined}
      />
    </CSpace>
  );
}
