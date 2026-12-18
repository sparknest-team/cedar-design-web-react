import { useState } from "react";

type CalendarDay = string | number | Date | null | undefined;
type CalendarSelection = CalendarDay | CalendarDay[];

export default function DateRangeStateLab() {
  const [readOnly, setReadOnly] = useState(false);
  const [error, setError] = useState(false);
  const [value, setValue] = useState<CalendarSelection>(["2026-10-23", "2026-10-25"]);

  return (
    <CSpace direction="column" size={16}>
      <CSpace wrap>
        <CCheckbox checked={readOnly} onValueChange={(next) => setReadOnly(next === true)}>readonly</CCheckbox>
        <CCheckbox checked={error} onValueChange={(next) => setError(next === true)}>error</CCheckbox>
      </CSpace>
      <CDateRange
        aria-label="Select date range"
        value={value}
        onValueChange={setValue}
        valueFormat="YYYY-MM-DD"
        readOnly={readOnly}
        status={error ? "danger" : undefined}
      />
    </CSpace>
  );
}
