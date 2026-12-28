import { useState } from "react";
import type { AutoCompleteEntry } from "@cedar-design/ui-react/auto-complete";
import type { FormFieldEditMode } from "@cedar-design/ui-react/form";
import type { PeopleSelectValue } from "@cedar-design/ui-react/people-select";
import type { SelectOption } from "@cedar-design/ui-react/select";

const presentations = ["direct", "click", "dblclick"].map(value => ({ value, label: value }));

const devices: SelectOption[] = [
  {
    isGroup: true,
    label: "Frequently used devices",
    options: [
      { value: "laptop", label: "Laptop" },
      { value: "phone", label: "Phone" },
      { value: "tablet", label: "Tablet" },
    ],
  },
  {
    isGroup: true,
    label: "Other devices",
    options: [
      { value: "desktop", label: "Desktop workstation" },
      { value: "watch", label: "Smartwatch (unavailable)", disabled: true },
    ],
  },
];

const people = [
  { value: "lin", label: "Alex · Engineering" },
  { value: "chen", label: "Chen Chen · Design" },
  { value: "zhou", label: "Ning Zhou · Operations" },
];

const suggestions: AutoCompleteEntry[] = [
  {
    isGroup: true,
    label: "Engineering team",
    options: [{ value: "Engineering" }, { value: "Engineering platform" }, { value: "Engineering infrastructure" }],
  },
  {
    isGroup: true,
    label: "Partner team",
    options: [{ value: "Design" }, { value: "Operations" }, { value: "Archive team", disabled: true }],
  },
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

export default function FormFieldSelection() {
  const [editMode, setEditMode] = useState<FormFieldEditMode>("direct");
  const [model, setModel] = useState<{
    device: string;
    devices: string[];
    keyword: string | null;
    person: PeopleSelectValue;
  }>({
    device: "laptop",
    devices: ["laptop", "phone"],
    keyword: "Engineering",
    person: "lin",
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
        <CFormItem field="device" label="Select one device">
          <CSelect
            options={devices}
            filterable
            value={model.device}
            onValueChange={device => setModel(previous => ({ ...previous, device: typeof device === "string" ? device : "" }))}
          />
        </CFormItem>
        <CFormItem field="devices" label="Select multiple devices">
          <CSelect
            options={devices}
            multiple
            filterable
            limit={3}
            value={model.devices}
            onValueChange={nextDevices =>
              setModel(previous => ({
                ...previous,
                devices: Array.isArray(nextDevices) ? nextDevices.filter((item): item is string => typeof item === "string") : [],
              }))
            }
          />
        </CFormItem>
        <CFormItem field="keyword" label="Autocomplete">
          <CAutoComplete
            options={suggestions}
            clearable
            placeholder="Enter or select a team"
            value={model.keyword}
            onValueChange={keyword => setModel(previous => ({ ...previous, keyword }))}
          />
        </CFormItem>
        <CFormItem field="person" label="Staff">
          <CPeopleSelect
            options={people}
            label={people.find(item => item.value === model.person)?.label}
            clearable
            placeholder="Search people"
            value={model.person}
            onValueChange={person => setModel(previous => ({ ...previous, person }))}
          />
        </CFormItem>
      </CForm>
      <pre aria-label="Current model" style={outputStyle}>{JSON.stringify(model, null, 2)}</pre>
    </CSpace>
  );
}
