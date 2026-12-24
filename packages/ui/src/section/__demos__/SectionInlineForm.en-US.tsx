import { useState } from "react";

export default function SectionInlineForm() {
  const [model, setModel] = useState({ name: "", department: "" });

  return (
    <CForm model={model} layout="inline" editMode="direct">
      <CSection title="Member details" showMarker>
        <CFormItem field="name" label="Name">
          <CInput
            value={model.name}
            onValueChange={(name) => setModel((prev) => ({ ...prev, name: name ?? "" }))}
          />
        </CFormItem>
        <CFormItem field="department" label="Team">
          <CInput
            value={model.department}
            onValueChange={(department) =>
              setModel((prev) => ({ ...prev, department: department ?? "" }))
            }
          />
        </CFormItem>
      </CSection>
    </CForm>
  );
}
