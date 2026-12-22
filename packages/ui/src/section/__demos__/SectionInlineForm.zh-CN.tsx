import { useState } from "react";

export default function SectionInlineForm() {
  const [model, setModel] = useState({name: "", department: ""});
  const [saved, setSaved] = useState("");

  return (
    <CForm layout="inline" model={model}
      onSubmitSuccess={values => setSaved(String(values.name) + " · " + String(values.department))}>
      <CSection variant="heading-line" title="成员信息" showMarker headingLevel={3}>
        <CForm.Item field="name" label="姓名" required>
          <CInput value={model.name} onValueChange={name => setModel(previous => ({...previous, name: name ?? ""}))} />
        </CForm.Item>
        <CForm.Item field="department" label="部门" required>
          <CInput value={model.department} onValueChange={department => setModel(previous => ({...previous, department: department ?? ""}))} />
        </CForm.Item>
      </CSection>
      <CButton size="sm" htmlType="submit">保存成员</CButton>
      <output aria-live="polite" aria-label="已保存的成员">{saved}</output>
    </CForm>
  );
}
