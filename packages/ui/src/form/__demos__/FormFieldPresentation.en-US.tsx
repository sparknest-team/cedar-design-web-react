import { useState } from "react";
import type { FormFieldEditMode } from "@cedar-design/ui-react/form";
import type { SelectProps } from "@cedar-design/ui-react/select";

const modeOptions = [
  { label: "direct", value: "direct" },
  { label: "click", value: "click" },
  { label: "dblclick", value: "dblclick" },
];

const deviceOptions = [
  { value: 1, label: "Engineering equipment" },
  { value: 2, label: "Design equipment" },
  { value: 3, label: "Operations equipment" },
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
  background: "var(--c-color-fill-1)",
  color: "var(--c-color-text-2)",
  fontSize: 12,
  lineHeight: 1.6,
} as const;

export default function FormFieldPresentation() {
  const [editMode, setEditMode] = useState<FormFieldEditMode>("direct");
  const [readPretty, setReadPretty] = useState(false);
  const [status, setStatus] = useState("");
  const [form, setForm] = useState<{
    name: string;
    deviceIds: number[];
    note: string;
    summary: string;
  }>({
    name: "Direct editing by default",
    deviceIds: [2],
    note: "This field always uses direct editing.",
    summary: "Read-only display",
  });

  const presentationHint = readPretty
    ? "Shows saved values. The field override below keeps readPretty=false so it stays editable."
    : editMode === "direct"
      ? "Edit to update the model immediately. Selecting a device requires no extra confirmation."
      : "Open the editor to make changes. Confirm to update the model or cancel to discard.";

  return (
    <CSpace direction="column" align="stretch" size={16}>
      <CFormItem layout="vertical" size="sm" label="Form Presentation">
        <CRadioGroup
          aria-label="Form Presentation"
          value={editMode}
          options={modeOptions}
          variant="enclosed"
          size="sm"
          onValueChange={value => {
            if (value === "direct" || value === "click" || value === "dblclick") setEditMode(value);
          }}
        />
      </CFormItem>
      <CSpace wrap>
        <CCheckbox checked={readPretty} onValueChange={checked => setReadPretty(checked === true)}>
          Reading readPretty
        </CCheckbox>
      </CSpace>
      <p>
        {presentationHint}
        <br />
        Maximum selections: 3 devices. Filter options directly inside the select field.
      </p>
      <CForm
        model={form}
        editMode={editMode}
        readPretty={readPretty}
        onModelChange={next => setForm({
          name: String(next.name ?? ""),
          deviceIds: Array.isArray(next.deviceIds) ? next.deviceIds.filter((item): item is number => typeof item === "number") : [],
          note: String(next.note ?? ""),
          summary: String(next.summary ?? ""),
        })}
        onSubmitSuccess={() => setStatus("Form submitted")}
        onSubmitFailed={() => setStatus("Finish editing or correct the validation errors.")}
      >
        <CFormItem field="name" label="Name" rules={[{ required: true, message: "Name cannot be empty" }]}>
          <CInput
            value={form.name}
            placeholder="Enter name"
            clearable
            onValueChange={name => setForm(previous => ({ ...previous, name: name ?? "" }))}
          />
        </CFormItem>
        <CFormItem field="deviceIds" label="Device" rules={[{ type: "array", required: true, message: "Select a device" }]}>
          <CSelect
            value={form.deviceIds as SelectProps["value"]}
            options={deviceOptions}
            multiple
            filterable
            limit={3}
            placeholder="Search devices"
            onValueChange={deviceIds =>
              setForm(previous => ({
                ...previous,
                deviceIds: Array.isArray(deviceIds) ? deviceIds.filter((item): item is number => typeof item === "number") : [],
              }))
            }
          />
        </CFormItem>
        <CFormItem field="note" label="Field override direct" editMode="direct" readPretty={false}>
          <CInput
            value={form.note}
            onValueChange={note => setForm(previous => ({ ...previous, note: note ?? "" }))}
          />
        </CFormItem>
        <CFormItem field="summary" label="Fixed readPretty" readPretty>
          <CInput
            value={form.summary}
            onValueChange={summary => setForm(previous => ({ ...previous, summary: summary ?? "" }))}
          />
        </CFormItem>
        <CButton htmlType="submit">Submit form</CButton>
      </CForm>
      <pre style={outputStyle} role="status">
        Current model: {JSON.stringify(form)}
      </pre>
      {status && <p role="status">{status}</p>}
    </CSpace>
  );
}
