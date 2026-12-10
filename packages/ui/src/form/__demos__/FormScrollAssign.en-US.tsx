import { useRef, useState } from "react";
import type { FormInstance } from "@cedar-design/ui-react/form";

const fieldNames = Array.from({ length: 20 }, (_, index) => `name${index}`);
const initialForm = () =>
  Object.fromEntries(fieldNames.map((fieldName, index) => [fieldName, index === 7 ? "" : String(index)]));

export default function FormScrollAssign() {
  const formRef = useRef<FormInstance>(null);
  const [form, setForm] = useState<Record<string, string>>(initialForm);

  return (
    <div>
      <CSpace>
        <CButton onClick={() => void formRef.current?.validate()}>Submit</CButton>
        <CButton onClick={() => formRef.current?.resetFields()}>Reset</CButton>
        <CButton onClick={() => formRef.current?.scrollToField("name19")}>Scroll to the last field</CButton>
      </CSpace>
      <CForm
        ref={formRef}
        model={form}
        scrollToError="start"
        style={{ width: 500, height: 300, marginTop: 20, paddingRight: 16, overflow: "auto" }}
        onModelChange={next =>
          setForm(Object.fromEntries(fieldNames.map(fieldName => [fieldName, String(next[fieldName] ?? "")])))
        }
      >
        {fieldNames.map((fieldName, index) => (
          <CFormItem
            key={fieldName}
            field={fieldName}
            label={`user${index}`}
            rules={[{ required: true, message: "Name is required" }]}
          >
            <CInput
              value={form[fieldName]}
              onValueChange={value => setForm(previous => ({ ...previous, [fieldName]: value ?? "" }))}
            />
          </CFormItem>
        ))}
      </CForm>
    </div>
  );
}
