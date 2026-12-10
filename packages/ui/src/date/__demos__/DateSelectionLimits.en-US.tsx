import { useState } from "react";

type CalendarDay = string | number | Date | null | undefined;
type CalendarSelection = CalendarDay | CalendarDay[];

export default function DateSelectionLimits() {
  const [limited, setLimited] = useState(true);
  const [firstDay, setFirstDay] = useState<0 | 1 | 6>(1);
  const [fieldValue, setFieldValue] = useState<CalendarSelection>("2025-02-12");
  const [panelValue, setPanelValue] = useState<CalendarSelection>("2025-02-12");
  const bounds = limited ? { min: "2025-02-01", max: "2025-02-28" } : {};

  return (
    <CSpace direction="column" size={16}>
      <p>Allow only February 2025; changing limits or the first day of the week keeps committed dates unchanged.</p>
      <CSpace wrap>
        <CButton onClick={() => setLimited((prev) => !prev)}>
          {limited ? "Remove date limits" : "Restore date limits"}
        </CButton>
        <CButton variant={firstDay === 0 ? "tonal" : "outline"} onClick={() => setFirstDay(0)}>Start on Sunday</CButton>
        <CButton variant={firstDay === 1 ? "tonal" : "outline"} onClick={() => setFirstDay(1)}>Start on Monday</CButton>
        <CButton variant={firstDay === 6 ? "tonal" : "outline"} onClick={() => setFirstDay(6)}>Start on Saturday</CButton>
      </CSpace>
      <section aria-label="Appointment date field">
        <p>Field: owns input and popup state; pass panel presentation options through datePickerProps.</p>
        <CDate
          {...bounds}
          aria-label="Appointment date field"
          placeholder="Select date"
          editMode="direct"
          value={fieldValue}
          onValueChange={setFieldValue}
          datePickerProps={{ dayStartOfWeek: firstDay }}
        />
        <p>Committed value: <output>{JSON.stringify(fieldValue)}</output></p>
      </section>
      <section aria-label="Standalone date panel">
        <p>Standalone panel: embedded directly in the page; selections update a draft until confirmed.</p>
        <CDatePicker
          {...bounds}
          value={panelValue}
          onValueChange={setPanelValue}
          dayStartOfWeek={firstDay}
          disableConfirm={false}
        />
        <p>Committed value: <output>{JSON.stringify(panelValue)}</output></p>
      </section>
    </CSpace>
  );
}
