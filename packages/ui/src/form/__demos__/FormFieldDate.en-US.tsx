import { useState } from "react";
import type { FormFieldEditMode } from "@cedar-design/ui-react/form";

type CalendarDay = string | number | Date | null | undefined;
type CalendarSelection = CalendarDay | CalendarDay[];

const presentations = ["direct", "click", "dblclick"].map(value => ({ value, label: value }));

const outputStyle = {
  boxSizing: "border-box",
  width: "100%",
  minWidth: 0,
  maxWidth: "100%",
  maxHeight: 240,
  margin: 0,
  padding: 12,
  overflow: "auto",
  whiteSpace: "pre-wrap",
  overflowWrap: "anywhere",
  borderRadius: 6,
  background: "var(--c-sys-color-surface-muted)",
  color: "var(--c-sys-color-content-secondary)",
  fontSize: 12,
  lineHeight: 1.6,
} as const;

export default function FormFieldDate() {
  const [editMode, setEditMode] = useState<FormFieldEditMode>("direct");
  const [model, setModel] = useState<{
    datetime: CalendarSelection;
    dateTimes: CalendarSelection;
    day: CalendarSelection;
    days: CalendarSelection;
  }>({
    datetime: "2026-10-20 09:30:00",
    dateTimes: ["2026-10-20 09:30:00", "2026-10-22 18:00:00"],
    day: "2026-10-19",
    days: ["2026-10-19", "2026-10-22"],
  });

  return (
    <CSpace direction="column" align="stretch" size={16}>
      <CFormItem layout="vertical" size="sm" label="Field presentation">
        <CRadioGroup
          aria-label="Field presentation"
          options={presentations}
          variant="enclosed"
          size="sm"
          value={editMode}
          editMode="direct"
          onValueChange={mode => {
            if (mode === "direct" || mode === "click" || mode === "dblclick") setEditMode(mode);
          }}
        />
      </CFormItem>
      <CForm model={model} editMode={editMode}>
        <CFormItem field="day" label="Date">
          <CDate
            value={model.day}
            valueFormat="YYYY-MM-DD"
            onValueChange={day => setModel(previous => ({ ...previous, day }))}
          />
        </CFormItem>
        <CFormItem field="days" label="Date range">
          <CDateRange
            value={model.days}
            valueFormat="YYYY-MM-DD"
            onValueChange={days => setModel(previous => ({ ...previous, days }))}
          />
        </CFormItem>
        <CFormItem field="datetime" label="Date and time">
          <CDate
            value={model.datetime}
            showTime
            valueFormat="YYYY-MM-DD HH:mm:ss"
            onValueChange={datetime => setModel(previous => ({ ...previous, datetime }))}
          />
        </CFormItem>
        <CFormItem field="dateTimes" label="Date and time range">
          <CDateRange
            value={model.dateTimes}
            showTime
            valueFormat="YYYY-MM-DD HH:mm:ss"
            onValueChange={dateTimes => setModel(previous => ({ ...previous, dateTimes }))}
          />
        </CFormItem>
      </CForm>
      <pre aria-label="Current model" style={outputStyle}>{JSON.stringify(model, null, 2)}</pre>
    </CSpace>
  );
}
