import { useState } from "react";
import type { FormFieldEditMode } from "@cedar-design/ui-react/form";
import type { InputNumberValue } from "@cedar-design/ui-react/input-number";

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

export default function FormFieldText() {
  const [editMode, setEditMode] = useState<FormFieldEditMode>("direct");
  const [model, setModel] = useState<{
    name: string | null;
    notes: string | null;
    count: InputNumberValue;
    code: string | null;
  }>({
    name: "Form input example",
    notes: "Each field inherits the display and trigger settings above.",
    count: 3,
    code: "123456",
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
        <CFormItem field="name" label="Single-line text">
          <CInput
            value={model.name}
            onValueChange={name => setModel(previous => ({ ...previous, name }))}
          />
        </CFormItem>
        <CFormItem field="notes" label="Multiline text">
          <CTextarea
            value={model.notes}
            onValueChange={notes => setModel(previous => ({ ...previous, notes }))}
          />
        </CFormItem>
        <CFormItem field="count" label="Quantity">
          <CInputNumber
            min={0}
            max={100}
            value={model.count}
            onValueChange={count => setModel(previous => ({ ...previous, count }))}
          />
        </CFormItem>
        <CFormItem field="code" label="Verification code">
          <CVerificationCode
            length={6}
            value={model.code}
            onValueChange={code => setModel(previous => ({ ...previous, code }))}
          />
        </CFormItem>
      </CForm>
      <pre aria-label="Current model" style={outputStyle}>{JSON.stringify(model, null, 2)}</pre>
    </CSpace>
  );
}
