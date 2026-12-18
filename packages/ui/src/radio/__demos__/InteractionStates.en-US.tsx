import { useState } from "react";

export default function InteractionStates() {
  const [value, setValue] = useState<string | number | boolean | null>("design");
  const [disabled, setDisabled] = useState(false);
  const [readOnly, setReadOnly] = useState(false);
  const [error, setError] = useState(false);

  return <CSpace direction="column" size={16}>
    <CSpace wrap>
      <CCheckbox checked={disabled} onValueChange={next => setDisabled(next === true)}>disabled</CCheckbox>
      <CCheckbox checked={readOnly} onValueChange={next => setReadOnly(next === true)}>readonly</CCheckbox>
      <CCheckbox checked={error} onValueChange={next => setError(next === true)}>error</CCheckbox>
    </CSpace>
    <CRadio modelValue={value} value="design" onValueChange={setValue}
      disabled={disabled} readOnly={readOnly} status={error ? "danger" : undefined}>Design</CRadio>
  </CSpace>;
}
