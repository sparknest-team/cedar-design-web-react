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
        <CFormItem field="name" label="所在城市" required>
          <CSelect
            placeholder="请选择城市"
            value={form.name}
            onValueChange={value => setForm(previous => ({ ...previous, name: typeof value === "string" ? value : "" }))}
          >
            <COptgroup label="华北与华东">
              <COption value="北京">北京</COption>
              <COption value="上海">上海</COption>
            </COptgroup>
            <COption value="广州">广州</COption>
            <COption value="暂不可选" disabled>暂不可选</COption>
          </CSelect>
        </CFormItem>
        <CFormItem>
          <CButton htmlType="submit">提交</CButton>
        </CFormItem>
      </CForm>
      {form.name && <p role="status">当前选择：{form.name}</p>}
    </div>
  );
}
