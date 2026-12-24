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
      <CButton onClick={() => setLimited((prev) => !prev)}>
        {limited ? "Remove date limits" : "Restore date limits"}
      </CButton>
      <CSpace wrap>
        <CButton onClick={() => setWeek(0)}>Start on Sunday</CButton>
        <CButton onClick={() => setWeek(1)}>Start on Monday</CButton>
        <CButton onClick={() => setWeek(6)}>Start on Saturday</CButton>
      </CSpace>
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
