import { useRef, useState } from "react";
import type { FormInstance } from "@cedar-design/ui-react/form";

const options = [
  { value: 1, label: "Engineering" },
  { value: 2, label: "Product" },
];

export default function FormEmptyValuesValidation() {
  const formRef = useRef<FormInstance>(null);
  const [department, setDepartment] = useState(-1);
  const [result, setResult] = useState("Not validated");

  async function validate() {
    const errors = await formRef.current?.validate();
    setResult(errors ? "Required error" : "Valid");
  }

  return (
    <CSpace direction="column">
      <p>Validate the initial -1, then select a department and validate again. Clearing restores -1.</p>
      <CForm
        ref={formRef}
        model={{ department }}
        layout="vertical"
        emptyValues={[null, undefined, -1]}
        onModelChange={next => setDepartment(typeof next.department === "number" ? next.department : -1)}
      >
        <CFormItem field="department" label="Department" required>
          <CSelect
            value={department}
            options={options}
            editMode="direct"
            clearable
            emptyValue={-1}
            onValueChange={value => setDepartment(typeof value === "number" ? value : -1)}
          />
        </CFormItem>
      </CForm>
      <CButton onClick={() => void validate()}>Validate</CButton>
      <p role="status">{result}</p>
      <p>
        Current model: <output>{String(department)}</output>
      </p>
    </CSpace>
  );
}
