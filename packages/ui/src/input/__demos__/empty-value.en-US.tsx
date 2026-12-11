import { useState } from "react";
export default function InputEmptyValue() {
  const [text, setText] = useState<string | null>("Hello");
  return (
    <CSpace direction="column">
      <p>
        The clear icon produces null; Backspace to empty produces an empty
        string.
      </p>
      <CForm model={{ text }} layout="vertical">
        <CFormItem field="text" label="Keyword">
          <CInput
            value={text}
            onValueChange={setText}
            editMode="direct"
            clearable
            emptyValue={null}
          />
        </CFormItem>
      </CForm>
      <CButton onClick={() => setText("Hello")}>Restore initial value</CButton>
      <p>
        Current model: <output>{JSON.stringify(text)}</output>
      </p>
    </CSpace>
  );
}
