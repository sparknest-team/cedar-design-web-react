import { useState } from "react";

type CalendarDay = string | number | Date | null | undefined;
type CalendarSelection = CalendarDay | CalendarDay[];

const initial = ["2025-02-12", "2025-02-14"];

export default function DateRangeEntryBoundary() {
  const [limited, setLimited] = useState(true);
  const [blockEnd, setBlockEnd] = useState(false);
  const [field, setField] = useState<CalendarSelection>(initial);
  const [panel, setPanel] = useState<CalendarSelection>(initial);
  const bounds = limited ? { min: "2025-02-01", max: "2025-02-28" } : {};

  return (
    <section aria-label="Date range entry and boundaries" style={{ display: "grid", gap: 16, justifyItems: "start" }}>
      <CButton onClick={() => setLimited(value => !value)}>{limited ? "Remove date limits" : "Restore date limits"}</CButton>
      <CDateRange {...bounds} dayStartOfWeek={1} valueFormat="YYYY-MM-DD" editMode="direct"
        aria-label="Date range field" value={field} onValueChange={setField} />
      <section aria-label="Standalone date range panel">
        <CCheckbox checked={blockEnd} onValueChange={value => setBlockEnd(value === true)}>Disable the 20th as an end date</CCheckbox>
        <CDateRangePicker {...bounds} dayStartOfWeek={1} valueFormat="YYYY-MM-DD" disableConfirm={false}
          rangeGrouping="part" value={panel} onValueChange={setPanel}
          disabledDate={(date, side) => blockEnd && side === "end" && date.getDate() === 20}
          actions={({ confirm, disabled }) => <CButton disabled={disabled} onClick={confirm}>Apply range</CButton>} />
        <p>Committed range <output>{Array.isArray(panel) ? panel.join(" ~ ") : ""}</output></p>
      </section>
    </section>
  );
}
