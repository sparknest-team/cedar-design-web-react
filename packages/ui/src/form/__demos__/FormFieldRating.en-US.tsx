import { useState } from "react";
import type { FormFieldEditMode } from "@cedar-design/ui-react/form";
import type { SliderModelValue } from "@cedar-design/ui-react/slider";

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

export default function FormFieldRating() {
  const [editMode, setEditMode] = useState<FormFieldEditMode>("direct");
  const [model, setModel] = useState<{ progress: SliderModelValue; score: number | null }>({
    progress: 40,
    score: 4,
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
        <CFormItem field="progress" label="Progress">
          <CSlider
            value={model.progress}
            onValueChange={progress => setModel(previous => ({ ...previous, progress }))}
          />
        </CFormItem>
        <CFormItem field="score" label="Rating">
          <CRate
            value={model.score}
            onValueChange={score => setModel(previous => ({ ...previous, score }))}
          />
        </CFormItem>
      </CForm>
      <pre aria-label="Current model" style={outputStyle}>{JSON.stringify(model, null, 2)}</pre>
    </CSpace>
  );
}
