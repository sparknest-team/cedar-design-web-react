import { useState } from "react";
import { cedarEnUS } from "@cedar-design/ui-react/locale";
import type { SelectOption } from "@cedar-design/ui-react/select";
import type { AutoCompleteEntry } from "@cedar-design/ui-react/auto-complete";
import type { PeopleSelectValue } from "@cedar-design/ui-react/people-select";

type EditMode = "direct" | "click" | "dblclick";
const presentations = [
  { value: "direct", label: "Direct editing" },
  { value: "click", label: "Click to edit" },
  { value: "dblclick", label: "Double-click to edit" },
];

const devices: SelectOption[] = [
  { isGroup: true, label: "Frequently used devices", options: [
    { value: "laptop", label: "Laptop" },
    { value: "phone", label: "Phone" },
    { value: "tablet", label: "Tablet" },
  ] },
  { isGroup: true, label: "Other devices", options: [
    { value: "desktop", label: "Desktop workstation" },
    { value: "watch", label: "Smartwatch (unavailable)", disabled: true },
  ] },
];

const suggestions: AutoCompleteEntry[] = [
  { isGroup: true, label: "Engineering team", options: [
    { value: "Engineering" },
    { value: "Engineering platform" },
    { value: "Engineering infrastructure" },
  ] },
  { isGroup: true, label: "Partner team", options: [
    { value: "Design" },
    { value: "Operations" },
    { value: "Archive team", disabled: true },
  ] },
];

const people = [
  { value: "lin", label: "Alex Lin · Engineering" },
  { value: "chen", label: "Chen Chen · Design" },
  { value: "zhou", label: "Ning Zhou · Operations" },
];

type Model = {
  device: string;
  devices: string[];
  keyword: string | null;
  person: PeopleSelectValue;
};

export default function FormFieldSelection() {
  const [editMode, setEditMode] = useState<EditMode>("direct");
  const [model, setModel] = useState<Model>({ device: "laptop", devices: ["laptop", "phone"], keyword: "Engineering", person: "lin" });

  return (
    <CConfigProvider locale={cedarEnUS}>
      <section aria-label="Select and autocomplete fields">
        <CForm.Item layout="vertical" label="Field presentation">
          <CRadioGroup aria-label="Field presentation" options={presentations}
            variant="enclosed" size="sm" value={editMode} editMode="direct"
            onValueChange={mode => {
              if (mode === "direct" || mode === "click" || mode === "dblclick") setEditMode(mode);
            }}/>
        </CForm.Item>
        <CForm model={model} editMode={editMode}>
          <CForm.Item field="device" label="Select one device">
            <CSelect options={devices} filterable value={model.device}
              onValueChange={device => setModel(previous => ({ ...previous, device: typeof device === "string" ? device : "" }))}/>
          </CForm.Item>
          <CForm.Item field="devices" label="Select multiple devices">
            <CSelect options={devices} multiple filterable limit={3} value={model.devices}
              onValueChange={devices => setModel(previous => ({ ...previous, devices: Array.isArray(devices) ? devices.filter(item => typeof item === "string") : [] }))}/>
          </CForm.Item>
          <CForm.Item field="keyword" label="Autocomplete">
            <CAutoComplete options={suggestions} clearable placeholder="Enter or select a team"
              value={model.keyword} onValueChange={keyword => setModel(previous => ({ ...previous, keyword }))}/>
          </CForm.Item>
          <CForm.Item field="person" label="Staff">
            <CPeopleSelect options={people} clearable placeholder="Search people"
              value={model.person} onValueChange={person => setModel(previous => ({ ...previous, person }))}/>
          </CForm.Item>
        </CForm>
        <pre aria-label="Current model">{JSON.stringify(model, null, 2)}</pre>
      </section>
    </CConfigProvider>
  );
}
