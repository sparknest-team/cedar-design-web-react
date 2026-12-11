import { useRef, useState } from "react";
import type { FormInstance } from "@cedar-design/ui-react/form";

export default function FormClearTrigger() {
  const formRef = useRef<FormInstance>(null);
  const [keyword, setKeyword] = useState("Cedar");

  return (
    <CForm
      ref={formRef}
      model={{ keyword }}
      layout="vertical"
      style={{ maxWidth: 360 }}
      onModelChange={next => setKeyword(String(next.keyword ?? ""))}
    >
      <CFormItem
        field="keyword"
        label="关键词"
        rules={[{ required: true, message: "请输入关键词" }]}
        validateTrigger="clear"
      >
        <CInput
          value={keyword}
          clearable
          placeholder="清空后立即校验"
          onValueChange={value => setKeyword(value ?? "")}
        />
      </CFormItem>
      <CSpace>
        <CButton onClick={() => void formRef.current?.validateField("keyword")}>主动校验</CButton>
        <CButton onClick={() => formRef.current?.resetFields()}>重置</CButton>
      </CSpace>
    </CForm>
  );
}
