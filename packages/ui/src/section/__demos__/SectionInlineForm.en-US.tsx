import { useState } from "react";

export default function SectionInlineForm() {
  const [model, setModel] = useState({name: "", department: ""});
  const [saved, setSaved] = useState("");

  return (
    <CForm layout="inline" model={model}
      onSubmitSuccess={values => setSaved(String(values.name) + " · " + String(values.department))}>
      <CSection variant="heading-line" title="Member information" showMarker headingLevel={3}>
        <CForm.Item field="name" label="Name" required>
          <CInput value={model.name} onValueChange={name => setModel(previous => ({...previous, name: name ?? ""}))} />
        </CForm.Item>
        <CForm.Item field="department" label="Department" required>
          <CInput value={model.department} onValueChange={department => setModel(previous => ({...previous, department: department ?? ""}))} />
        </CForm.Item>
      </CSection>
      <CButton size="sm" htmlType="submit">Save member</CButton>
      <output aria-live="polite" aria-label="Saved member">{saved}</output>
    </CForm>
  );
}
