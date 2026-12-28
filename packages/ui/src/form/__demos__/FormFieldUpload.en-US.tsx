import { useState } from "react";
import type { FormFieldEditMode } from "@cedar-design/ui-react/form";
import type { UploadFileItem } from "@cedar-design/ui-react/upload";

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

export default function FormFieldUpload() {
  const [editMode, setEditMode] = useState<FormFieldEditMode>("direct");
  const [model, setModel] = useState<{ attachments: UploadFileItem[] }>({ attachments: [] });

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
        <CFormItem field="attachments" label="Attachment">
          <CUpload
            autoUpload={false}
            value={model.attachments}
            onValueChange={attachments => setModel(previous => ({ ...previous, attachments }))}
          />
        </CFormItem>
      </CForm>
      <pre aria-label="Current model" style={outputStyle}>
        {JSON.stringify(
          { attachments: model.attachments.map(({ uid, name, status }) => ({ uid, name, status })) },
          null,
          2,
        )}
      </pre>
    </CSpace>
  );
}
