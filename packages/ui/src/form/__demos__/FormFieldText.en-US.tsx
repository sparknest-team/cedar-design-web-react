import { useState } from "react";
import { cedarEnUS } from "@cedar-design/ui-react/locale";
import type { InputNumberValue } from "@cedar-design/ui-react/input-number";

type EditMode = "direct" | "click" | "dblclick";
const presentations = [
  { value: "direct", label: "Direct editing" },
  { value: "click", label: "Click to edit" },
  { value: "dblclick", label: "Double-click to edit" },
];

type Model = {
  name: string | null;
  notes: string | null;
  count: InputNumberValue;
  code: string | null;
};

export default function FormFieldText() {
  const [editMode, setEditMode] = useState<EditMode>("direct");
  const [model, setModel] = useState<Model>({ name: "Delivery request",
    notes: "Deliver during office hours.", count: 3, code: "123456" });

  return (
    <CConfigProvider locale={cedarEnUS}>
      <section aria-label="Text and numeric fields">
        <CForm.Item layout="vertical" label="Field presentation">
          <CRadioGroup aria-label="Field presentation" options={presentations}
            variant="enclosed" size="sm" value={editMode} editMode="direct"
            onValueChange={mode => {
              if (mode === "direct" || mode === "click" || mode === "dblclick") setEditMode(mode);
            }}/>
        </CForm.Item>
        <CForm model={model} editMode={editMode}>
          <CForm.Item field="name" label="Single-line text">
            <CInput value={model.name} onValueChange={name => setModel(previous => ({ ...previous, name }))}/>
          </CForm.Item>
          <CForm.Item field="notes" label="Multiline text">
            <CTextarea value={model.notes} onValueChange={notes => setModel(previous => ({ ...previous, notes }))}/>
          </CForm.Item>
          <CForm.Item field="count" label="Quantity">
            <CInputNumber min={0} max={100} value={model.count}
              onValueChange={count => setModel(previous => ({ ...previous, count }))}/>
          </CForm.Item>
          <CForm.Item field="code" label="Verification code">
            <CVerificationCode aria-label="Six-digit verification code" length={6} value={model.code}
              onValueChange={code => setModel(previous => ({ ...previous, code }))}/>
          </CForm.Item>
        </CForm>
        <pre aria-label="Current model">{JSON.stringify(model, null, 2)}</pre>
      </section>
    </CConfigProvider>
  );
}
