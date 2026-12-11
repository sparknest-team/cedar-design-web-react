import { useState } from "react";

export default function FormStateLab() {
  const [disabled, setDisabled] = useState(false);
  const [readOnly, setReadOnly] = useState(false);

  return (
    <CSpace direction="column" size={16}>
      <CSpace wrap>
        <CCheckbox checked={disabled} onValueChange={checked => setDisabled(checked === true)}>
          disabled
        </CCheckbox>
        <CCheckbox checked={readOnly} onValueChange={checked => setReadOnly(checked === true)}>
          readonly
        </CCheckbox>
      </CSpace>
      <CForm layout="vertical" disabled={disabled} readOnly={readOnly}>
        <CFormItem
          label="展示状态"
          feedback
          validateStatus="warning"
          help="显式状态只控制外观，不改变实际校验结果。"
        >
          <CInput placeholder="切换上方状态" />
        </CFormItem>
      </CForm>
    </CSpace>
  );
}
