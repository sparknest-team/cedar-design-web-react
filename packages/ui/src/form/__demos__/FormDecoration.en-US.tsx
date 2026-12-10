import { useId, useState } from "react";

export default function FormDecoration() {
  const demoId = useId();
  const [model, setModel] = useState({ name: "", notes: "" });

  return (
    <CForm model={model} layout="vertical">
      <CFormItem
        field="name"
        label="Public name"
        required
        showColon
        tooltip="Your name appears on your profile."
        htmlFor={`${demoId}-name`}
      >
        <CInput
          id={`${demoId}-name`}
          value={model.name}
          placeholder="Enter a public name"
          onValueChange={name => setModel(previous => ({ ...previous, name: name ?? "" }))}
        />
      </CFormItem>
      <CFormItem
        field="notes"
        labelComponent="div"
        contentFlex={false}
        label={<span id={`${demoId}-notes-label`}>Notes</span>}
      >
        <div style={{ display: "grid", gap: 8 }}>
          <CInput
            aria-labelledby={`${demoId}-notes-label`}
            value={model.notes}
            placeholder="Custom content layout"
            onValueChange={notes => setModel(previous => ({ ...previous, notes: notes ?? "" }))}
          />
          <small>Set contentFlex=false and arrange the layout in your application.</small>
        </div>
      </CFormItem>
    </CForm>
  );
}
