import { useState } from "react";

type CalendarDay = string | number | Date | null | undefined;
type CalendarSelection = CalendarDay | CalendarDay[];

export default function DateTextEntry() {
  const [value, setValue] = useState<CalendarSelection>("2025-01-15");
  const [range, setRange] = useState<CalendarSelection>(["2025-01-15", "2025-01-20"]);
  const [panelOnly, setPanelOnly] = useState(false);

  return (
    <div>
      <p>
        Enter DD/MM/YYYY and press Enter or leave the field to save. Invalid or out-of-range input reverts to the saved
        value.
      </p>
      <CDate
        aria-label="Enter date"
        value={value}
        onValueChange={setValue}
        format="DD/MM/YYYY"
        min="2025-01-10"
        max="2025-01-25"
        inputEditable={!panelOnly}
      />
      <p>Saved value: {String(value ?? "")}</p>
      <CSwitch aria-label="Panel selection only" value={panelOnly} onValueChange={(next) => setPanelOnly(next === true)} />
      <p>Panel selection only: {String(panelOnly)}</p>
      <CDateRange
        value={range}
        onValueChange={setRange}
        format="DD/MM/YYYY"
        disabled={[true, false]}
        inputEditable={!panelOnly}
      />
      <p>Start locked. The end must be on or after the start: {JSON.stringify(range)}</p>
    </div>
  );
}
