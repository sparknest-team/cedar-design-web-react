import { useState } from "react";
import type { CheckboxValue } from "@cedar-design/ui-react/checkbox";
import type { FormFieldEditMode } from "@cedar-design/ui-react/form";
import type { RadioValue } from "@cedar-design/ui-react/radio";

const presentations = ["direct", "click", "dblclick"].map(value => ({ value, label: value }));
const choices = [
  { label: "研发", value: "dev" },
  { label: "设计", value: "design" },
  { label: "运营", value: "ops" },
];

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

export default function FormFieldChoice() {
  const [editMode, setEditMode] = useState<FormFieldEditMode>("direct");
  const [model, setModel] = useState<{
    enabled: boolean;
    agreed: boolean;
    teams: CheckboxValue[];
    role: RadioValue | null;
  }>({
    enabled: true,
    agreed: true,
    teams: ["dev", "design"],
    role: "dev",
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
        <CFormItem field="enabled" label="启用">
          <CSwitch
            value={model.enabled}
            onValueChange={enabled => setModel(previous => ({ ...previous, enabled: enabled === true }))}
          />
        </CFormItem>
        <CFormItem field="agreed" label="确认状态">
          <CCheckbox
            checked={model.agreed}
            onValueChange={agreed => setModel(previous => ({ ...previous, agreed: agreed === true }))}
          >
            已阅读说明
          </CCheckbox>
        </CFormItem>
        <CFormItem field="teams" label="协作部门">
          <CCheckboxGroup
            options={choices}
            value={model.teams}
            onValueChange={teams => setModel(previous => ({ ...previous, teams: teams ?? [] }))}
          />
        </CFormItem>
        <CFormItem field="role" label="所属部门">
          <CRadioGroup
            options={choices}
            value={model.role}
            onValueChange={role => setModel(previous => ({ ...previous, role }))}
          />
        </CFormItem>
      </CForm>
      <pre aria-label="当前模型" style={outputStyle}>{JSON.stringify(model, null, 2)}</pre>
    </CSpace>
  );
}
