import { useState } from "react";
import { cedarZhCN } from "@cedar-design/ui-react/locale";
import type { RadioValue } from "@cedar-design/ui-react/radio";
import type { CheckboxValue } from "@cedar-design/ui-react/checkbox";

type EditMode = "direct" | "click" | "dblclick";
const presentations = [
  { value: "direct", label: "直接编辑" },
  { value: "click", label: "单击编辑" },
  { value: "dblclick", label: "双击编辑" },
];

const teams = [
  { value: "dev", label: "研发" },
  { value: "design", label: "设计" },
  { value: "ops", label: "运营" },
];

type Model = {
  enabled: boolean;
  agreed: boolean;
  teams: CheckboxValue[];
  role: RadioValue | null;
};

export default function FormFieldChoice() {
  const [editMode, setEditMode] = useState<EditMode>("direct");
  const [model, setModel] = useState<Model>({ enabled: true, agreed: true, teams: ["dev", "design"], role: "dev" });

  return (
    <CConfigProvider locale={cedarZhCN}>
      <section aria-label="布尔与选择字段">
        <CForm.Item layout="vertical" label="字段展示方式">
          <CRadioGroup aria-label="字段展示方式" options={presentations}
            variant="enclosed" size="sm" value={editMode} editMode="direct"
            onValueChange={mode => {
              if (mode === "direct" || mode === "click" || mode === "dblclick") setEditMode(mode);
            }}/>
        </CForm.Item>
        <CForm model={model} editMode={editMode}>
          <CForm.Item field="enabled" label="启用">
            <CSwitch value={model.enabled} onValueChange={enabled => setModel(previous => ({ ...previous, enabled: enabled === true }))}/>
          </CForm.Item>
          <CForm.Item field="agreed" label="确认状态">
            <CCheckbox checked={model.agreed} onValueChange={agreed => setModel(previous => ({ ...previous, agreed: agreed === true }))}>已阅读说明</CCheckbox>
          </CForm.Item>
          <CForm.Item field="teams" label="协作部门">
            <CCheckboxGroup options={teams} value={model.teams}
              onValueChange={value => setModel(previous => ({ ...previous, teams: value ?? [] }))}/>
          </CForm.Item>
          <CForm.Item field="role" label="所属部门">
            <CRadioGroup options={teams} value={model.role} onValueChange={role => setModel(previous => ({ ...previous, role }))}/>
          </CForm.Item>
        </CForm>
        <pre>{JSON.stringify(model, null, 2)}</pre>
      </section>
    </CConfigProvider>
  );
}
