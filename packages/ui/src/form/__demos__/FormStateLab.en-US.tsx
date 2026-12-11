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
          label="Display state"
          feedback
          validateStatus="warning"
          help="Explicit status changes the appearance independently of validation."
        >
          <CInput placeholder="Toggle the state above" />
        </CFormItem>
      </CForm>
    </CSpace>
  );
}
