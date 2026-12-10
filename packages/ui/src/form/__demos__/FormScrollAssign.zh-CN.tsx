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
        <CButton onClick={() => void formRef.current?.validate()}>校验并提交</CButton>
        <CButton onClick={() => formRef.current?.resetFields()}>重置</CButton>
        <CButton onClick={() => formRef.current?.scrollToField("name19")}>滚动到最后一个字段</CButton>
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
            label={`用户 ${index}`}
            rules={[{ required: true, message: "请输入名称" }]}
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
