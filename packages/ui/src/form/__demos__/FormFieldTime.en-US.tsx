import { useState } from "react";
import type { FormFieldEditMode } from "@cedar-design/ui-react/form";
import type { TimeModelValue } from "@cedar-design/ui-react/time";
import type { TimeRangeModelValue } from "@cedar-design/ui-react/time-range";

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

export default function FormFieldTime() {
  const [editMode, setEditMode] = useState<FormFieldEditMode>("direct");
  const [model, setModel] = useState<{
    time: TimeModelValue;
    times: TimeRangeModelValue;
  }>({
    time: "09:30",
    times: ["09:30", "18:00"],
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
        <CFormItem field="time" label="Time">
          <CTime
            value={model.time}
            format="HH:mm"
            onValueChange={time => setModel(previous => ({ ...previous, time }))}
          />
        </CFormItem>
        <CFormItem field="times" label="Time range">
          <CTimeRange
            value={model.times}
            format="HH:mm"
            onValueChange={times => setModel(previous => ({ ...previous, times }))}
          />
        </CFormItem>
      </CForm>
      <pre aria-label="Current model" style={outputStyle}>{JSON.stringify(model, null, 2)}</pre>
    </CSpace>
  );
}
