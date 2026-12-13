import { useState } from "react";
import { cedarEnUS } from "@cedar-design/ui-react/locale";
import type { RadioValue } from "@cedar-design/ui-react/radio";
import type { CheckboxValue } from "@cedar-design/ui-react/checkbox";

type EditMode = "direct" | "click" | "dblclick";
const presentations = [
  { value: "direct", label: "Direct editing" },
  { value: "click", label: "Click to edit" },
  { value: "dblclick", label: "Double-click to edit" },
];

const teams = [
  { value: "dev", label: "Engineering" },
  { value: "design", label: "Design" },
  { value: "ops", label: "Operations" },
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
    <CConfigProvider locale={cedarEnUS}>
      <section aria-label="Boolean and choice fields">
        <CForm.Item layout="vertical" label="Field presentation">
          <CRadioGroup aria-label="Field presentation" options={presentations}
            variant="enclosed" size="sm" value={editMode} editMode="direct"
            onValueChange={mode => {
              if (mode === "direct" || mode === "click" || mode === "dblclick") setEditMode(mode);
            }}/>
        </CForm.Item>
        <CForm model={model} editMode={editMode}>
          <CForm.Item field="enabled" label="Enabled">
            <CSwitch value={model.enabled} onValueChange={enabled => setModel(previous => ({ ...previous, enabled: enabled === true }))}/>
          </CForm.Item>
          <CForm.Item field="agreed" label="Acknowledgement">
            <CCheckbox checked={model.agreed} onValueChange={agreed => setModel(previous => ({ ...previous, agreed: agreed === true }))}>I have read the instructions</CCheckbox>
          </CForm.Item>
          <CForm.Item field="teams" label="Collaborating teams">
            <CCheckboxGroup options={teams} value={model.teams}
              onValueChange={value => setModel(previous => ({ ...previous, teams: value ?? [] }))}/>
          </CForm.Item>
          <CForm.Item field="role" label="Department">
            <CRadioGroup options={teams} value={model.role} onValueChange={role => setModel(previous => ({ ...previous, role }))}/>
          </CForm.Item>
        </CForm>
        <pre>{JSON.stringify(model, null, 2)}</pre>
      </section>
    </CConfigProvider>
  );
}
