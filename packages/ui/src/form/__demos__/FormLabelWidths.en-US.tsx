import { useState } from "react";

const choices = [
  { label: "Measured labels", value: "auto" },
  { label: "Responsive columns", value: "columns" },
  { label: "Fixed width", value: "fixed" },
];

export default function FormLabelWidths() {
  const [mode, setMode] = useState<"auto" | "columns" | "fixed">("auto");
  const [showExtra, setShowExtra] = useState(true);
  const [customLabel, setCustomLabel] = useState("");
  const [model, setModel] = useState({ name: "", department: "", contact: "" });

  return (
    <div style={{ display: "grid", gap: 12, minWidth: 0, maxWidth: "100%" }}>
      <CRadioGroup
        aria-label="Label width strategy"
        options={choices}
        value={mode}
        onValueChange={next => {
          if (next === "auto" || next === "columns" || next === "fixed") setMode(next);
        }}
      />
      <p style={{ margin: 0, overflowWrap: "anywhere" }}>
        Switch label sizing with the same model. Responsive columns stack below 576px; fixed labels use 6rem, with an 8rem override on the contact field.
      </p>
      <CCheckbox checked={showExtra} onValueChange={next => setShowExtra(next === true)}>
        Show extra field
      </CCheckbox>
      <label style={{ display: "grid", gap: 4 }}>
        Change the longest label
        <CInput
          value={customLabel}
          placeholder="Contact details"
          onValueChange={value => setCustomLabel(value ?? "")}
        />
      </label>
      <CForm
        model={model}
        layout="horizontal"
        labelAlign="start"
        autoLabelWidth={mode === "auto"}
        labelColFlex={mode === "fixed" ? "6rem" : undefined}
        labelColProps={mode === "columns" ? { span: 6, xs: 24, sm: 6 } : undefined}
        wrapperColProps={mode === "columns" ? { span: 18, xs: 24, sm: 18 } : undefined}
      >
        <CFormItem field="name" label="Name">
          <CInput
            value={model.name}
            onValueChange={name => setModel(previous => ({ ...previous, name: name ?? "" }))}
          />
        </CFormItem>
        <CFormItem field="department" label="Department">
          <CInput
            value={model.department}
            onValueChange={department => setModel(previous => ({ ...previous, department: department ?? "" }))}
          />
        </CFormItem>
        {showExtra && (
          <CFormItem
            field="contact"
            label={customLabel || "Contact details"}
            labelColFlex={mode === "fixed" ? "8rem" : undefined}
          >
            <CInput
              value={model.contact}
              onValueChange={contact => setModel(previous => ({ ...previous, contact: contact ?? "" }))}
            />
          </CFormItem>
        )}
      </CForm>
      <p role="status" style={{ margin: 0, overflowWrap: "anywhere" }}>
        Current model: {JSON.stringify(model)}
      </p>
    </div>
  );
}
