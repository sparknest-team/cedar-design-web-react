import { useState } from "react";

export default function InteractionStates() {
  const [value, setValue] = useState<string | number | boolean | null>("design");
  const [disabled, setDisabled] = useState(false);
  const [readOnly, setReadOnly] = useState(false);

  return <CSpace direction="column" size={16}>
    <CSpace wrap>
      <CCheckbox checked={disabled} onChange={next => setDisabled(next === true)}>disabled</CCheckbox>
      <CCheckbox checked={readOnly} onChange={next => setReadOnly(next === true)}>readOnly</CCheckbox>
    </CSpace>
    <CRadio checked={value} value="design" onChange={setValue}
      disabled={disabled} readOnly={readOnly}>Design</CRadio>
  </CSpace>;
}
