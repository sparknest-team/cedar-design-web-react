import { useState } from "react";

type RangeSelection = string | number | Date | (string | number | Date | null | undefined)[] | null | undefined;

const disabledDay = (date: Date) => date.getFullYear() === 2027 && date.getMonth() === 0 && date.getDate() === 1;
const disabledMonth = (date: Date) => date.getFullYear() === 2026 && date.getMonth() === 11;
const disabledYear = (date: Date) => date.getFullYear() === 2100;

export default function FormFieldRangeBoundaries() {
  const [model, setModel] = useState<{
    days: RangeSelection;
    months: RangeSelection;
    years: RangeSelection;
  }>({
    days: ["2026-12-29", "2027-01-03"],
    months: ["2026-11", "2027-02"],
    years: ["2098", "2102"],
  });

  return (
    <CSpace direction="column" size={16}>
      <CForm
        model={model}
        onModelChange={next => setModel({
          days: next.days as RangeSelection,
          months: next.months as RangeSelection,
          years: next.years as RangeSelection,
        })}
      >
        <CFormItem field="days" label="Dates across months">
          <CDateRange
            value={model.days}
            valueFormat="YYYY-MM-DD"
            disabledDate={disabledDay}
            onValueChange={days => setModel(previous => ({ ...previous, days }))}
          />
        </CFormItem>
        <CFormItem field="months" label="Months across years">
          <CDateRange
            value={model.months}
            type="month"
            valueFormat="YYYY-MM"
            disabledDate={disabledMonth}
            onValueChange={months => setModel(previous => ({ ...previous, months }))}
          />
        </CFormItem>
        <CFormItem field="years" label="Years across pages">
          <CDateRange
            value={model.years}
            type="year"
            valueFormat="YYYY"
            disabledDate={disabledYear}
            onValueChange={years => setModel(previous => ({ ...previous, years }))}
          />
        </CFormItem>
      </CForm>
      <pre style={{ boxSizing: "border-box", width: "100%", maxHeight: 240, margin: 0, padding: 12, overflow: "auto", whiteSpace: "pre-wrap", overflowWrap: "anywhere", borderRadius: 6, background: "var(--c-sys-color-surface-muted)", color: "var(--c-sys-color-content-secondary)", fontSize: 12, lineHeight: 1.6 }}>
        {JSON.stringify(model, null, 2)}
      </pre>
    </CSpace>
  );
}
