import { useState } from "react";
import type { ColorValue } from "@cedar-design/ui-react/color";
import type { FormFieldEditMode } from "@cedar-design/ui-react/form";
import type { InputTagValue } from "@cedar-design/ui-react/input-tag";
import type { TransferTargetItem } from "@cedar-design/ui-react/transfer";

const presentations = ["direct", "click", "dblclick"].map(value => ({ value, label: value }));
const choices = [
  { label: "Engineering", value: "dev" },
  { label: "Design", value: "design" },
  { label: "Operations", value: "ops" },
];

const outputStyle = {
  boxSizing: "border-box",
  width: "100%",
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

export default function FormFieldSpecialized() {
  const [editMode, setEditMode] = useState<FormFieldEditMode>("direct");
  const [model, setModel] = useState<{
    mention: string | null;
    color: ColorValue;
    tags: InputTagValue;
    transferred: TransferTargetItem[] | null;
  }>({
    mention: "@Design Please confirm",
    color: "#36b5ac",
    tags: ["React", "TypeScript"],
    transferred: [{ value: "dev", label: "Engineering" }],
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
        <CFormItem field="mention" label="Mention">
          <CMention
            options={["Engineering", "Design", "Operations"]}
            value={model.mention}
            onValueChange={mention => setModel(previous => ({ ...previous, mention }))}
          />
        </CFormItem>
        <CFormItem field="color" label="Color">
          <CColor
            value={model.color}
            onValueChange={color => setModel(previous => ({ ...previous, color }))}
          />
        </CFormItem>
        <CFormItem field="tags" label="Tags">
          <CInputTag
            value={model.tags}
            onValueChange={tags => setModel(previous => ({ ...previous, tags }))}
          />
        </CFormItem>
        <CFormItem field="transferred" label="Transfer selection">
          <CTransfer
            data={choices}
            value={model.transferred}
            onValueChange={transferred => setModel(previous => ({ ...previous, transferred }))}
          />
        </CFormItem>
      </CForm>
      <pre aria-label="Current model" style={outputStyle}>{JSON.stringify(model, null, 2)}</pre>
    </CSpace>
  );
}
