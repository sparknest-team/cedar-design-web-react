import { useRef, useState } from "react";
import type { FormInstance } from "@cedar-design/ui-react/form";

export default function FormBasic() {
  const formRef = useRef<FormInstance>(null);
  const [form, setForm] = useState({ name: "", post: "", isRead: false });

  return (
    <div>
      <CForm
        ref={formRef}
        model={form}
        onModelChange={next => setForm({
          name: String(next.name ?? ""),
          post: String(next.post ?? ""),
          isRead: next.isRead === true,
        })}
        onSubmit={() => formRef.current?.resetFields()}
      >
        <CFormItem field="name" label="City" required>
          <CSelect
            placeholder="Select a city"
            value={form.name}
            onValueChange={value => setForm(previous => ({ ...previous, name: typeof value === "string" ? value : "" }))}
          >
            <COptgroup label="Group 1">
              <COption value="Beijing">Beijing</COption>
              <COption value="Shanghai">Shanghai</COption>
            </COptgroup>
            <COption value="Guangzhou">Guangzhou</COption>
            <COption value="Disabled" disabled>Disabled</COption>
          </CSelect>
        </CFormItem>
        <CFormItem>
          <CButton htmlType="submit">Submit</CButton>
        </CFormItem>
      </CForm>
      {form.name && <p role="status">Current selection: {form.name}</p>}
    </div>
  );
}
