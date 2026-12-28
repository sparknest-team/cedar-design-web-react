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
    name: "表单输入示例",
    notes: "每个字段都继承上方的展示与触发方式",
    count: 3,
    code: "123456",
  });

  return (
    <CSpace direction="column" align="stretch" size={16}>
      <CFormItem layout="vertical" size="sm" label="字段展示方式">
        <CRadioGroup
          aria-label="字段展示方式"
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
        <CFormItem field="name" label="单行文本">
          <CInput
            value={model.name}
            onValueChange={name => setModel(previous => ({ ...previous, name }))}
          />
        </CFormItem>
        <CFormItem field="notes" label="多行文本">
          <CTextarea
            value={model.notes}
            onValueChange={notes => setModel(previous => ({ ...previous, notes }))}
          />
        </CFormItem>
        <CFormItem field="count" label="数量">
          <CInputNumber
            min={0}
            max={100}
            value={model.count}
            onValueChange={count => setModel(previous => ({ ...previous, count }))}
          />
        </CFormItem>
        <CFormItem field="code" label="验证码">
          <CVerificationCode
            length={6}
            value={model.code}
            onValueChange={code => setModel(previous => ({ ...previous, code }))}
          />
        </CFormItem>
      </CForm>
      <pre aria-label="当前模型" style={outputStyle}>{JSON.stringify(model, null, 2)}</pre>
    </CSpace>
  );
}
