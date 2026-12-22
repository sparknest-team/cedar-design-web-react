import { useState } from "react";

type CalendarDay = string | number | Date | null | undefined;
type CalendarSelection = CalendarDay | CalendarDay[];

export default function DateRangeEntryBoundary() {
  const [limited, setLimited] = useState(true);
  const [blockEnd20, setBlockEnd20] = useState(false);
  const [fieldValue, setFieldValue] = useState<CalendarSelection>(["2025-02-12", "2025-02-14"]);
  const [panelValue, setPanelValue] = useState<CalendarSelection>(["2025-02-12", "2025-02-14"]);

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
      <p style={{ margin: 0 }}>Only February 2025 is selectable. Removing the limits preserves the selection.</p>
      <div>
        <CButton onClick={() => setLimited((prev) => !prev)}>
          {limited ? "Remove date limits" : "Restore date limits"}
        </CButton>
      </div>
      <div>
        <p>Range field with input, popup and confirmation.</p>
        <CDateRange
          aria-label="Range field"
          min={limited ? "2025-02-01" : undefined}
          max={limited ? "2025-02-28" : undefined}
          value={fieldValue}
          onValueChange={setFieldValue}
          dayStartOfWeek={1}
        />
      </div>
      <div>
        <p>The calendar starts on Monday. Confirm to apply the draft.</p>
        <CCheckbox checked={blockEnd20} onValueChange={(next) => setBlockEnd20(next === true)}>
          Disable the 20th as an end date
        </CCheckbox>
        <CDateRangePicker
          min={limited ? "2025-02-01" : undefined}
          max={limited ? "2025-02-28" : undefined}
          value={panelValue}
          onValueChange={setPanelValue}
          dayStartOfWeek={1}
          disableConfirm={false}
          disabledDate={(date, side) => side === "end" && blockEnd20 && date.getDate() === 20}
          actions={({ confirm, disabled }) => (
            <CButton disabled={disabled} onClick={confirm}>
              Apply range
            </CButton>
          )}
        />
        <p>Committed: {Array.isArray(panelValue) ? panelValue.map((item) => String(item ?? "")).join(" ~ ") : ""}</p>
      </div>
    </div>
  );
}
