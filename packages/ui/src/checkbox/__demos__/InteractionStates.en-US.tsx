import { useState } from "react";

export default function InteractionStates() {
  const [checked, setChecked] = useState(false);
  const [disabled, setDisabled] = useState(false);
  const [readOnly, setReadOnly] = useState(false);

  return <CSpace direction="column" size={16}>
    <CSpace wrap>
      <CCheckbox checked={disabled} onValueChange={next => setDisabled(next === true)}>disabled</CCheckbox>
      <CCheckbox checked={readOnly} onValueChange={next => setReadOnly(next === true)}>readOnly</CCheckbox>
    </CSpace>
    <CCheckbox checked={checked} onValueChange={next => setChecked(next === true)}
      disabled={disabled} readOnly={readOnly}>Accept terms</CCheckbox>
  </CSpace>;
}
