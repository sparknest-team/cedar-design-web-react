import { useState } from "react";

export default function InteractionStates() {
  const [checked, setChecked] = useState(false);
  const [disabled, setDisabled] = useState(false);
  const [readOnly, setReadOnly] = useState(false);

  return <CSpace direction="column" size={16}>
    <CSpace wrap>
      <CCheckbox checked={disabled} onChange={next => setDisabled(next === true)}>disabled</CCheckbox>
      <CCheckbox checked={readOnly} onChange={next => setReadOnly(next === true)}>readOnly</CCheckbox>
    </CSpace>
    <CCheckbox checked={checked} onChange={next => setChecked(next === true)}
      disabled={disabled} readOnly={readOnly}>Accept terms</CCheckbox>
  </CSpace>;
}
