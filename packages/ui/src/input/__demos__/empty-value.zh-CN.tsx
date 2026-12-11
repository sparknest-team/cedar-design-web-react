import { useState } from "react";
export default function InputEmptyValue() {
  const [text, setText] = useState<string | null>("Hello");
  return (
    <CSpace direction="column">
      <p>点清空图标得到 null；用 Backspace 删光得到空字符串。</p>
      <CForm model={{ text }} layout="vertical">
        <CFormItem field="text" label="关键词">
          <CInput
            value={text}
            onValueChange={setText}
            editMode="direct"
            clearable
            emptyValue={null}
          />
        </CFormItem>
      </CForm>
      <CButton onClick={() => setText("Hello")}>恢复初值</CButton>
      <p>
        当前模型：<output>{JSON.stringify(text)}</output>
      </p>
    </CSpace>
  );
}
