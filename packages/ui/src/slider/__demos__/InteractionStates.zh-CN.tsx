import { useState } from "react";
import type { SliderModelValue } from "@cedar-design/ui-react/slider";

export default function InteractionStates() {
  const [value, setValue] = useState<SliderModelValue>(30);
  const [disabled, setDisabled] = useState(false);
  const [readOnly, setReadOnly] = useState(false);
  const [error, setError] = useState(false);

  return <CSpace direction="column" size={16}>
    <CSpace wrap>
      <CCheckbox checked={disabled} onValueChange={next => setDisabled(next === true)}>disabled</CCheckbox>
      <CCheckbox checked={readOnly} onValueChange={next => setReadOnly(next === true)}>readonly</CCheckbox>
      <CCheckbox checked={error} onValueChange={next => setError(next === true)}>error</CCheckbox>
    </CSpace>
    <CSlider value={value} onValueChange={setValue} disabled={disabled} readOnly={readOnly} status={error ? "danger" : undefined} />
  </CSpace>;
}
