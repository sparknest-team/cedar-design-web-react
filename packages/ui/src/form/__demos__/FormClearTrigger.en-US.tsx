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
        label="Keyword"
        rules={[{ required: true, message: "Enter a keyword" }]}
        validateTrigger="clear"
      >
        <CInput
          value={keyword}
          clearable
          placeholder="Validate immediately after clearing"
          onValueChange={value => setKeyword(value ?? "")}
        />
      </CFormItem>
      <CSpace>
        <CButton onClick={() => void formRef.current?.validateField("keyword")}>Validate</CButton>
        <CButton onClick={() => formRef.current?.resetFields()}>Reset</CButton>
      </CSpace>
    </CForm>
  );
}
