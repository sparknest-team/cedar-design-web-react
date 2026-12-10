import { useState } from "react";

type CalendarDay = string | number | Date | null | undefined;
type CalendarSelection = CalendarDay | CalendarDay[];

export default function DateRangePickerEndpointLock() {
  const [value, setValue] = useState<CalendarSelection>(["2026-09-10", "2026-09-15"]);
  const [lockStart, setLockStart] = useState(true);
  const [lockEnd, setLockEnd] = useState(false);
  const [confirms, setConfirms] = useState(0);
  const [selections, setSelections] = useState(0);

  return (
    <section style={{ display: "grid", justifyItems: "start", gap: 12 }}>
      <p style={{ margin: 0 }}>
        Lock one endpoint and confirm a change to the other. Lock both to prevent selection. Changing locks preserves the draft.
      </p>
      <CSpace wrap>
        <CCheckbox checked={lockStart} onValueChange={(next) => setLockStart(next === true)}>
          Lock start
        </CCheckbox>
        <CCheckbox checked={lockEnd} onValueChange={(next) => setLockEnd(next === true)}>
          Lock end
        </CCheckbox>
      </CSpace>
      <CButton size="sm" variant="outline" onClick={() => setValue(["2026-09-18", "2026-09-22"])}>
        Set range to 18–22
      </CButton>
      <CDateRangePicker
        value={value}
        onValueChange={setValue}
        disableConfirm={false}
        disabled={[lockStart, lockEnd]}
        onSelect={() => setSelections((count) => count + 1)}
        onConfirm={() => setConfirms((count) => count + 1)}
      />
      <p role="status" style={{ margin: 0 }}>
        Selections: {selections}; Confirmations: {confirms}
      </p>
      <output>{JSON.stringify(value)}</output>
    </section>
  );
}
