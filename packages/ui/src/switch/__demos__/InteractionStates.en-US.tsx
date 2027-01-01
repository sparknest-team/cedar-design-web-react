import { useState } from "react";

export default function InteractionStates() {
  const [value, setValue] = useState(false);
  const [disabled, setDisabled] = useState(false);
  const [readOnly, setReadOnly] = useState(false);
  return <CSpace direction="column" size={16}>
    <CSpace wrap>
      <CCheckbox checked={disabled} onChange={next => setDisabled(next === true)}>disabled</CCheckbox>
      <CCheckbox checked={readOnly} onChange={next => setReadOnly(next === true)}>readonly</CCheckbox>
    </CSpace>
    <CSwitch aria-label="Interaction state" value={value} onChange={next => setValue(next === true)} disabled={disabled} readOnly={readOnly} />
  </CSpace>;
}
