import { useState } from "react";

type CalendarDay = string | number | Date | null | undefined;
type CalendarSelection = CalendarDay | CalendarDay[];

export default function DateSelectionLimits() {
  const [limited, setLimited] = useState(true);
  const [fieldValue, setFieldValue] = useState<CalendarSelection>("2025-02-12");
  const [panelValue, setPanelValue] = useState<CalendarSelection>("2025-02-12");
  const [week, setWeek] = useState<0 | 1 | 6>(1);

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
      <p>Only February 2025 is selectable. Removing the limit keeps the selected value.</p>
      <CCheckbox checked={limited} onValueChange={(next) => setLimited(next === true)}>
        Enable date limits
      </CCheckbox>
      <CRadioGroup
        variant="enclosed"
        size="sm"
        aria-label="First day of week"
        value={week}
        options={[
          { label: "Start on Sunday", value: 0 },
          { label: "Start on Monday", value: 1 },
          { label: "Start on Saturday", value: 6 },
        ]}
        onValueChange={(next) => {
          if (next === 0 || next === 1 || next === 6) setWeek(next);
        }}
      />
      <div>
        <p>Use datePickerProps to configure the calendar within the field.</p>
        <CDate
          aria-label="Choose a date"
          min={limited ? "2025-02-01" : undefined}
          max={limited ? "2025-02-28" : undefined}
          value={fieldValue}
          onValueChange={setFieldValue}
          datePickerProps={{ dayStartOfWeek: week }}
          placeholder="Choose a date"
        />
      </div>
      <div>
        <p>Standalone panel: embedded directly in the page without open.</p>
        <CDatePicker
          min={limited ? "2025-02-01" : undefined}
          max={limited ? "2025-02-28" : undefined}
          value={panelValue}
          onValueChange={setPanelValue}
          dayStartOfWeek={week}
          disableConfirm={false}
        />
        <p>Saved: {String(panelValue ?? "")}</p>
      </div>
    </div>
  );
}
